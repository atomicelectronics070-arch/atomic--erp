export const dynamic = 'force-dynamic';

import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

const CARD_AUTHOR_ID = 'CLIENT_CARD_STATE';

export interface ClientCardData {
    name: string;
    cedula: string;
    email: string;
    city: string;
    address: string;
    category: string;
    requirement: string;
    status: string;
    nextStep: string;
    nextFollowUpDate: string;
    mapsUrl: string;
    appliesRetention: 'NO' | 'SI' | 'POR_VALIDAR';
    affiliatedAtomic: 'NO' | 'SI';
    notes: string;
    updatedByName?: string;
    updatedAt?: string;
}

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

        const conv = await prisma.wAConversation.findUnique({
            where: { id: conversationId },
            include: {
                contact: { include: { client: true } },
                notes: {
                    where: { authorId: CARD_AUTHOR_ID },
                    orderBy: { createdAt: 'desc' },
                    take: 1,
                },
            },
        });

        if (!conv) {
            return NextResponse.json({ error: 'Conversación no encontrada' }, { status: 404 });
        }

        let state: Partial<ClientCardData> = {};
        if (conv.notes[0]?.content) {
            try {
                state = JSON.parse(conv.notes[0].content);
            } catch {
                state = {};
            }
        }

        const client = conv.contact?.client;
        const card: ClientCardData = {
            name: state.name ?? client?.name ?? conv.contact?.name ?? '',
            cedula: state.cedula ?? client?.cedula ?? '',
            email: state.email ?? client?.email ?? '',
            city: state.city ?? client?.city ?? '',
            address: state.address ?? client?.address ?? '',
            category: state.category ?? client?.category ?? 'GENERAL',
            requirement: state.requirement ?? client?.requirement ?? '',
            status: state.status ?? client?.status ?? 'PROSPECTO',
            nextStep: state.nextStep ?? client?.pendientes ?? '',
            nextFollowUpDate: state.nextFollowUpDate ?? '',
            mapsUrl: state.mapsUrl ?? '',
            appliesRetention: state.appliesRetention ?? 'POR_VALIDAR',
            affiliatedAtomic: state.affiliatedAtomic ?? 'NO',
            notes: state.notes ?? '',
            updatedByName: state.updatedByName ?? '',
            updatedAt: state.updatedAt ?? (conv.notes[0]?.createdAt?.toISOString() || ''),
        };

        return NextResponse.json({
            ok: true,
            phone: conv.contact?.whatsappId || '',
            card,
        });
    } catch (e: any) {
        console.error('client-card GET error:', e);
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
        const rawCard = body?.card || {};
        if (!conversationId) {
            return NextResponse.json({ error: 'conversationId requerido' }, { status: 400 });
        }

        const conv = await prisma.wAConversation.findUnique({
            where: { id: conversationId },
            include: { contact: true },
        });
        if (!conv || !conv.contact) {
            return NextResponse.json({ error: 'Conversación no encontrada' }, { status: 404 });
        }

        const user = session.user as any;
        const nowIso = new Date().toISOString();
        const clean = (v: any, max = 300) => String(v ?? '').trim().slice(0, max);

        const card: ClientCardData = {
            name: clean(rawCard.name, 140),
            cedula: clean(rawCard.cedula, 30),
            email: clean(rawCard.email, 140),
            city: clean(rawCard.city, 100),
            address: clean(rawCard.address, 260),
            category: clean(rawCard.category || 'GENERAL', 60),
            requirement: clean(rawCard.requirement, 600),
            status: clean(rawCard.status || 'PROSPECTO', 50),
            nextStep: clean(rawCard.nextStep, 400),
            nextFollowUpDate: clean(rawCard.nextFollowUpDate, 20),
            mapsUrl: clean(rawCard.mapsUrl, 400),
            appliesRetention: ['SI', 'NO', 'POR_VALIDAR'].includes(rawCard.appliesRetention)
                ? rawCard.appliesRetention
                : 'POR_VALIDAR',
            affiliatedAtomic: rawCard.affiliatedAtomic === 'SI' ? 'SI' : 'NO',
            notes: clean(rawCard.notes, 2000),
            updatedByName: clean(user.name || user.email || 'Asesor', 100),
            updatedAt: nowIso,
        };

        // Upsert single WANote row per conversationId (zero row bloat on autosave)
        const existingNote = await prisma.wANote.findFirst({
            where: { conversationId, authorId: CARD_AUTHOR_ID },
            orderBy: { createdAt: 'desc' },
        });

        if (existingNote) {
            await prisma.wANote.update({
                where: { id: existingNote.id },
                data: { content: JSON.stringify(card), createdAt: new Date() },
            });
        } else {
            await prisma.wANote.create({
                data: {
                    conversationId,
                    authorId: CARD_AUTHOR_ID,
                    content: JSON.stringify(card),
                },
            });
        }

        // Sync core fields into Client CRM table cleanly
        if (card.name || card.cedula || card.email || card.city || card.requirement) {
            const parts = (card.name || conv.contact.name || 'Cliente').trim().split(/\s+/);
            const firstName = parts[0] || '';
            const lastName = parts.slice(1).join(' ') || '';

            await prisma.client.upsert({
                where: { waContactId: conv.contact.id },
                update: {
                    name: card.name || conv.contact.name || conv.contact.whatsappId,
                    firstName: firstName || undefined,
                    lastName: lastName || undefined,
                    cedula: card.cedula || undefined,
                    email: card.email || undefined,
                    city: card.city || undefined,
                    address: card.address || undefined,
                    category: card.category || 'GENERAL',
                    requirement: card.requirement || undefined,
                    status: card.status || 'PROSPECTO',
                    pendientes: card.nextStep || undefined,
                    lastContact: new Date(),
                },
                create: {
                    name: card.name || conv.contact.name || conv.contact.whatsappId,
                    firstName,
                    lastName,
                    cedula: card.cedula || null,
                    email: card.email || null,
                    phone: conv.contact.whatsappId,
                    city: card.city || null,
                    address: card.address || null,
                    category: card.category || 'GENERAL',
                    requirement: card.requirement || null,
                    status: card.status || 'PROSPECTO',
                    pendientes: card.nextStep || null,
                    source: 'WHATSAPP',
                    salespersonId: user.id,
                    waContactId: conv.contact.id,
                },
            });

            // Keep contact display name fresh if edited
            if (card.name && card.name !== conv.contact.name) {
                await prisma.wAContact.update({
                    where: { id: conv.contact.id },
                    data: { name: card.name },
                });
            }
        }

        return NextResponse.json({ ok: true, updatedAt: nowIso });
    } catch (e: any) {
        console.error('client-card POST error:', e);
        return NextResponse.json({ error: e?.message || 'Error interno' }, { status: 500 });
    }
}
