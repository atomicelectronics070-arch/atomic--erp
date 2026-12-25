export const dynamic = 'force-dynamic';

import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

const CHECKLIST_AUTHOR_ID = 'CLIENT_CHECKLIST_STATE';

export async function GET(req: Request) {
    try {
        const session = await getServerSession(authOptions);
        if (!session?.user) {
            return NextResponse.json({ error: 'No autenticado' }, { status: 401 });
        }

        const url = new URL(req.url);
        const conversationId = (url.searchParams.get('conversationId') || '').trim();
        if (!conversationId) {
            return NextResponse.json({ error: 'conversationId requerido' }, { status: 400 });
        }

        const note = await prisma.wANote.findFirst({
            where: { conversationId, authorId: CHECKLIST_AUTHOR_ID },
            orderBy: { createdAt: 'desc' },
        });

        let data: { items: Record<string, boolean>; route: string; updatedByName?: string; updatedAt?: string } = {
            items: {},
            route: '',
        };
        if (note?.content) {
            try {
                const parsed = JSON.parse(note.content);
                data = {
                    items: parsed.items && typeof parsed.items === 'object' ? parsed.items : {},
                    route: typeof parsed.route === 'string' ? parsed.route : '',
                    updatedByName: parsed.updatedByName || '',
                    updatedAt: parsed.updatedAt || note.createdAt.toISOString(),
                };
            } catch {
                // Keep empty default
            }
        }

        return NextResponse.json({ ok: true, ...data });
    } catch (e: any) {
        console.error('client-checklist GET error:', e);
        return NextResponse.json({ error: e?.message || 'Error interno' }, { status: 500 });
    }
}

export async function POST(req: Request) {
    try {
        const session = await getServerSession(authOptions);
        if (!session?.user) {
            return NextResponse.json({ error: 'No autenticado' }, { status: 401 });
        }

        const body = await req.json().catch(() => null);
        const conversationId = String(body?.conversationId || '').trim();
        if (!conversationId) {
            return NextResponse.json({ error: 'conversationId requerido' }, { status: 400 });
        }

        const conv = await prisma.wAConversation.findUnique({
            where: { id: conversationId },
            select: { id: true },
        });
        if (!conv) {
            return NextResponse.json({ error: 'Conversación no encontrada' }, { status: 404 });
        }

        const user = session.user as any;
        const rawItems = body?.items && typeof body.items === 'object' ? body.items : {};
        const sanitizedItems: Record<string, boolean> = {};
        for (const [k, v] of Object.entries(rawItems)) {
            if (typeof k === 'string' && k.length < 60) {
                sanitizedItems[k] = Boolean(v);
            }
        }

        const nowIso = new Date().toISOString();
        const payload = {
            items: sanitizedItems,
            route: String(body?.route || '').slice(0, 40),
            updatedByName: String(user.name || user.email || 'Asesor').slice(0, 100),
            updatedAt: nowIso,
        };

        const existing = await prisma.wANote.findFirst({
            where: { conversationId, authorId: CHECKLIST_AUTHOR_ID },
            orderBy: { createdAt: 'desc' },
        });

        if (existing) {
            await prisma.wANote.update({
                where: { id: existing.id },
                data: { content: JSON.stringify(payload), createdAt: new Date() },
            });
        } else {
            await prisma.wANote.create({
                data: {
                    conversationId,
                    authorId: CHECKLIST_AUTHOR_ID,
                    content: JSON.stringify(payload),
                },
            });
        }

        return NextResponse.json({ ok: true, updatedAt: nowIso });
    } catch (e: any) {
        console.error('client-checklist POST error:', e);
        return NextResponse.json({ error: e?.message || 'Error interno' }, { status: 500 });
    }
}
