export const dynamic = 'force-dynamic';

import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

const SIG_PREFIX = 'OFFICE_SIG:';

export async function POST(req: Request) {
    try {
        const session = await getServerSession(authOptions);
        if (!session?.user) {
            return NextResponse.json({ error: 'No autenticado' }, { status: 401 });
        }
        const user = session.user as any;
        const fromId = String(user.id || user.email);
        const body = await req.json().catch(() => null);
        const toId = String(body?.toId || '').trim();
        const type = String(body?.type || '').trim();
        if (!toId || !type || !body?.payload) {
            return NextResponse.json({ error: 'Datos incompletos' }, { status: 400 });
        }

        const nowMs = Date.now();
        const rand = Math.random().toString(36).slice(2, 8);
        const key = `${SIG_PREFIX}${toId}:${nowMs}_${rand}`;
        const value = JSON.stringify({
            fromId,
            fromName: String(user.name || user.email || 'Asesor'),
            type,
            payload: body.payload,
            atMs: nowMs,
        });
        if (value.length > 40000) {
            return NextResponse.json({ error: 'Signal payload demasiado grande' }, { status: 413 });
        }

        await prisma.systemSetting.create({
            data: { key, value, description: `WebRTC signal ${fromId} -> ${toId}` },
        });
        return NextResponse.json({ ok: true });
    } catch (e: any) {
        console.error('oficina signal POST error:', e);
        return NextResponse.json({ error: e?.message || 'Error interno' }, { status: 500 });
    }
}

export async function GET() {
    try {
        const session = await getServerSession(authOptions);
        if (!session?.user) {
            return NextResponse.json({ error: 'No autenticado' }, { status: 401 });
        }
        const user = session.user as any;
        const myId = String(user.id || user.email);
        const rows = await prisma.systemSetting.findMany({
            where: { key: { startsWith: `${SIG_PREFIX}${myId}:` } },
            orderBy: { updatedAt: 'asc' },
            take: 50,
        });

        const nowMs = Date.now();
        const messages: any[] = [];
        const deleteKeys: string[] = [];

        for (const r of rows) {
            deleteKeys.push(r.key);
            try {
                const parsed = JSON.parse(r.value);
                if (nowMs - Number(parsed.atMs || 0) <= 60000) {
                    messages.push(parsed);
                }
            } catch {
                // drop malformed
            }
        }

        if (deleteKeys.length > 0) {
            await prisma.systemSetting.deleteMany({ where: { key: { in: deleteKeys } } });
        }

        // Light opportunistic pruning of stale signals across all users
        const staleCutoff = new Date(nowMs - 120000);
        await prisma.systemSetting.deleteMany({
            where: { key: { startsWith: SIG_PREFIX }, updatedAt: { lt: staleCutoff } },
        });

        return NextResponse.json({ ok: true, messages });
    } catch (e: any) {
        console.error('oficina signal GET error:', e);
        return NextResponse.json({ error: e?.message || 'Error interno' }, { status: 500 });
    }
}
