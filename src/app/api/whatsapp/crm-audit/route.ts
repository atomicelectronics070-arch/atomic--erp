export const dynamic = 'force-dynamic';

import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { isAdministrativeUser } from '@/lib/auth/crmAccess';

const AUDIT_AUTHOR_ID = 'CRM_SECURITY_AUDIT';
const ALLOWED_EVENTS = new Set([
    'COPY_PHONE_BUTTON',
    'COPY_PHONE_SELECT',
    'OPEN_WA_LINK',
    'CLICK_TEL_LINK',
]);

export interface CrmAuditPayload {
    event: string;
    userId: string | null;
    userName: string;
    userEmail: string;
    userRole: string;
    contactName: string;
    phone: string;
    copiedText: string;
    ip: string;
    userAgent: string;
}

export async function POST(req: Request) {
    try {
        const session = await getServerSession(authOptions);
        if (!session?.user) {
            return NextResponse.json({ error: 'No autenticado' }, { status: 401 });
        }

        const body = await req.json().catch(() => ({}));
        const eventType = String(body?.event || '').toUpperCase();
        if (!ALLOWED_EVENTS.has(eventType)) {
            return NextResponse.json({ error: 'Evento inválido' }, { status: 400 });
        }

        const rawConvId = body?.conversationId ? String(body.conversationId) : '';
        const rawPhone = String(body?.phone || '').replace(/\D/g, '').slice(0, 20);
        const copiedText = String(body?.copiedText || '').trim().slice(0, 140);
        const contactName = String(body?.contactName || '').trim().slice(0, 120);

        // Resolve a valid WAConversation ID for FK integrity
        let targetConvId: string | null = null;
        let resolvedContactName = contactName;
        let resolvedPhone = rawPhone;

        if (rawConvId) {
            const conv = await prisma.wAConversation.findUnique({
                where: { id: rawConvId },
                include: { contact: { select: { name: true, whatsappId: true } } },
            });
            if (conv) {
                targetConvId = conv.id;
                if (!resolvedContactName) resolvedContactName = conv.contact?.name || '';
                if (!resolvedPhone) resolvedPhone = String(conv.contact?.whatsappId || '').replace(/\D/g, '');
            }
        }

        // If user copied a phone from sidebar/message without matching activeChat, match by phone digits
        if (!targetConvId && rawPhone.length >= 7) {
            const tail = rawPhone.slice(-9);
            const matched = await prisma.wAConversation.findFirst({
                where: { contact: { whatsappId: { contains: tail } } },
                include: { contact: { select: { name: true, whatsappId: true } } },
                orderBy: { lastMessageAt: 'desc' },
            });
            if (matched) {
                targetConvId = matched.id;
                if (!resolvedContactName) resolvedContactName = matched.contact?.name || '';
                if (!resolvedPhone) resolvedPhone = String(matched.contact?.whatsappId || '').replace(/\D/g, '');
            }
        }

        // Fallback to any existing conversation so non-matched clipboard selections are never dropped silently
        if (!targetConvId) {
            const fallback = await prisma.wAConversation.findFirst({
                select: { id: true },
                orderBy: { lastMessageAt: 'desc' },
            });
            if (!fallback) {
                return NextResponse.json({ ok: false, reason: 'no_conversation' }, { status: 200 });
            }
            targetConvId = fallback.id;
        }

        const user = session.user as any;
        const ipHeader = req.headers.get('x-forwarded-for') || req.headers.get('x-real-ip') || '';
        const ip = ipHeader.split(',')[0].trim().slice(0, 64);
        const userAgent = (req.headers.get('user-agent') || '').slice(0, 160);

        const payload: CrmAuditPayload = {
            event: eventType,
            userId: user.id || null,
            userName: String(user.name || 'Usuario').slice(0, 120),
            userEmail: String(user.email || '').toLowerCase().slice(0, 120),
            userRole: String(user.role || '').slice(0, 80),
            contactName: resolvedContactName || 'Desconocido',
            phone: resolvedPhone,
            copiedText,
            ip,
            userAgent,
        };

        await prisma.wANote.create({
            data: {
                conversationId: targetConvId,
                authorId: AUDIT_AUTHOR_ID,
                content: JSON.stringify(payload),
            },
        });

        return NextResponse.json({ ok: true });
    } catch (e: any) {
        return NextResponse.json({ error: e?.message || 'Error interno' }, { status: 500 });
    }
}

export async function GET(req: Request) {
    try {
        const session = await getServerSession(authOptions);
        if (!session?.user) {
            return NextResponse.json({ error: 'No autenticado' }, { status: 401 });
        }

        // Strict admin-only viewer
        if (!isAdministrativeUser(session.user as any)) {
            return NextResponse.json({ error: 'No autorizado' }, { status: 403 });
        }

        const { searchParams } = new URL(req.url);
        const days = Math.min(90, Math.max(1, Number(searchParams.get('days') || '14')));
        const emailFilter = (searchParams.get('email') || '').trim().toLowerCase();
        const since = new Date(Date.now() - days * 24 * 60 * 60 * 1000);

        const notes = await prisma.wANote.findMany({
            where: {
                authorId: AUDIT_AUTHOR_ID,
                createdAt: { gte: since },
            },
            orderBy: { createdAt: 'desc' },
            take: 400,
        });

        const events: Array<{
            id: string;
            createdAt: string;
            conversationId: string;
            event: string;
            userName: string;
            userEmail: string;
            userRole: string;
            contactName: string;
            phone: string;
            copiedText: string;
            ip: string;
        }> = [];

        const userMap = new Map<string, {
            userEmail: string;
            userName: string;
            userRole: string;
            totalEvents: number;
            phonesSet: Set<string>;
            byEvent: Record<string, number>;
            lastEventAt: string;
        }>();

        for (const n of notes) {
            let p: Partial<CrmAuditPayload> = {};
            try {
                p = JSON.parse(n.content);
            } catch {
                continue;
            }
            const email = String(p.userEmail || 'desconocido').toLowerCase();
            if (emailFilter && email !== emailFilter) continue;

            const item = {
                id: n.id,
                createdAt: n.createdAt.toISOString(),
                conversationId: n.conversationId,
                event: String(p.event || 'UNKNOWN'),
                userName: String(p.userName || email),
                userEmail: email,
                userRole: String(p.userRole || ''),
                contactName: String(p.contactName || '—'),
                phone: String(p.phone || ''),
                copiedText: String(p.copiedText || ''),
                ip: String(p.ip || ''),
            };
            events.push(item);

            if (!userMap.has(email)) {
                userMap.set(email, {
                    userEmail: email,
                    userName: item.userName,
                    userRole: item.userRole,
                    totalEvents: 0,
                    phonesSet: new Set<string>(),
                    byEvent: {},
                    lastEventAt: item.createdAt,
                });
            }
            const agg = userMap.get(email)!;
            agg.totalEvents++;
            if (item.phone) agg.phonesSet.add(item.phone);
            agg.byEvent[item.event] = (agg.byEvent[item.event] || 0) + 1;
        }

        const summaryByUser = Array.from(userMap.values())
            .map(u => ({
                userEmail: u.userEmail,
                userName: u.userName,
                userRole: u.userRole,
                totalEvents: u.totalEvents,
                uniquePhones: u.phonesSet.size,
                byEvent: u.byEvent,
                lastEventAt: u.lastEventAt,
            }))
            .sort((a, b) => b.totalEvents - a.totalEvents);

        return NextResponse.json({
            days,
            totalEvents: events.length,
            summaryByUser,
            events,
        });
    } catch (e: any) {
        return NextResponse.json({ error: e?.message || 'Error interno' }, { status: 500 });
    }
}
