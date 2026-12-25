export const dynamic = 'force-dynamic';

import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { isAdministrativeUser } from '@/lib/auth/crmAccess';
import {
    quitoDateKey,
    readOfficeTranscript,
    writeOfficeTranscript,
    OfficeTranscriptEntry,
} from '@/lib/oficina/storage';

export async function GET(req: Request) {
    try {
        const session = await getServerSession(authOptions);
        if (!session?.user) {
            return NextResponse.json({ error: 'No autenticado' }, { status: 401 });
        }
        const user = session.user as any;
        const userId = String(user.id || user.email);
        const isAdmin = isAdministrativeUser(user);

        const url = new URL(req.url);
        const reqDate = (url.searchParams.get('date') || '').trim();
        const dateKey = /^\d{4}-\d{2}-\d{2}$/.test(reqDate) ? reqDate : quitoDateKey();

        const allEntries = await readOfficeTranscript(dateKey);
        // Privacy: Admins see SALA + all ESCRITORIO branches; advisors see SALA + only their own ESCRITORIO lines
        const entries = isAdmin
            ? allEntries
            : allEntries.filter((e) => e.mode === 'TRONCO' || e.userId === userId);

        return NextResponse.json({
            ok: true,
            date: dateKey,
            entries,
            count: entries.length,
        });
    } catch (e: any) {
        console.error('oficina transcript GET error:', e);
        return NextResponse.json({ error: e?.message || 'Error interno' }, { status: 500 });
    }
}

export async function POST(req: Request) {
    try {
        const session = await getServerSession(authOptions);
        if (!session?.user) {
            return NextResponse.json({ error: 'No autenticado' }, { status: 401 });
        }
        const user = session.user as any;
        const userId = String(user.id || user.email);
        const userName = String(user.name || user.email || 'Asesor').slice(0, 100);

        const body = await req.json().catch(() => ({}));
        const rawText = String(body?.text || '').replace(/\s+/g, ' ').trim();
        if (!rawText) {
            return NextResponse.json({ error: 'Texto vacío' }, { status: 400 });
        }
        const text = rawText.slice(0, 1000);
        const mode: 'TRONCO' | 'RAMA' = body?.mode === 'RAMA' ? 'RAMA' : 'TRONCO';
        const clientLabel = mode === 'RAMA'
            ? String(body?.clientLabel || '').trim().slice(0, 100) || undefined
            : undefined;

        const dateKey = quitoDateKey();
        const nowMs = Date.now();
        const entry: OfficeTranscriptEntry = {
            id: `tr_${nowMs}_${Math.random().toString(36).slice(2, 7)}`,
            userId,
            userName,
            mode,
            clientLabel,
            text,
            timestamp: new Date(nowMs).toISOString(),
        };

        const existing = await readOfficeTranscript(dateKey);
        existing.push(entry);
        await writeOfficeTranscript(dateKey, existing);

        return NextResponse.json({ ok: true, entry });
    } catch (e: any) {
        console.error('oficina transcript POST error:', e);
        return NextResponse.json({ error: e?.message || 'Error interno' }, { status: 500 });
    }
}

export async function DELETE(req: Request) {
    try {
        const session = await getServerSession(authOptions);
        if (!session?.user) {
            return NextResponse.json({ error: 'No autenticado' }, { status: 401 });
        }
        if (!isAdministrativeUser(session.user as any)) {
            return NextResponse.json({ error: 'Solo administración puede limpiar transcripciones' }, { status: 403 });
        }
        const url = new URL(req.url);
        const reqDate = (url.searchParams.get('date') || '').trim();
        const dateKey = /^\d{4}-\d{2}-\d{2}$/.test(reqDate) ? reqDate : quitoDateKey();

        await writeOfficeTranscript(dateKey, []);
        return NextResponse.json({ ok: true, date: dateKey });
    } catch (e: any) {
        console.error('oficina transcript DELETE error:', e);
        return NextResponse.json({ error: e?.message || 'Error interno' }, { status: 500 });
    }
}
