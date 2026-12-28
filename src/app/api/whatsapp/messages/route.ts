export const dynamic = 'force-dynamic';
import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireStaff } from '@/lib/auth/guards';
import { sendWhatsAppMessage, sendWhatsAppMedia, sanitizeToE164 } from '@/lib/whatsapp/service';
import { formatRetryMetadata } from '@/lib/whatsapp/auto-retry';
import { invalidateConversationsCache } from '@/lib/whatsapp/cache';

export async function GET(req: Request) {
    try {
        const auth = await requireStaff();
        if (!auth.ok) return auth.response;

        const { searchParams } = new URL(req.url);
        const conversationId = (searchParams.get('conversationId') || '').trim();
        if (!conversationId) {
            return NextResponse.json({ error: 'conversationId requerido' }, { status: 400 });
        }

        const rows = await prisma.wAMessage.findMany({
            where: { conversationId },
            orderBy: { createdAt: 'desc' },
            take: 200,
            select: {
                id: true,
                body: true,
                type: true,
                direction: true,
                status: true,
                mediaUrl: true,
                errorMessage: true,
                createdAt: true,
            },
        });

        return NextResponse.json(rows.reverse());
    } catch (error: any) {
        return NextResponse.json({ error: error?.message || 'Error al cargar mensajes' }, { status: 500 });
    }
}

export async function POST(req: Request) {
    try {
        const auth = await requireStaff();
        if (!auth.ok) return auth.response;
        const session = auth.session;

        const body = await req.json();
        const { conversationId, text = '', type = 'text', mediaUrl, filename } = body;

        const conversation = await prisma.wAConversation.findUnique({
            where: { id: conversationId },
            include: { contact: true }
        });

        if (!conversation) return NextResponse.json({ error: 'Conversación no encontrada' }, { status: 404 });

        // Ensure recipient phone is sanitized to E.164 (593...)
        const rawPhone = conversation.contact.whatsappId;
        const e164Phone = sanitizeToE164(rawPhone);

        // Update contact in DB if raw phone was not in E.164
        if (rawPhone !== e164Phone) {
            try {
                await prisma.wAContact.update({
                    where: { id: conversation.contact.id },
                    data: { whatsappId: e164Phone }
                });
            } catch (e) {
                // Ignore if unique constraint collision occurs
            }
        }

        // 1. Send via Meta API (either rich media or text)
        let waMsgId = `out-${Date.now()}`;
        let metaResponsePayload: any = null;
        let messageStatus = 'SENT';
        let messageError: string | null = null;

        try {
            if (mediaUrl) {
                metaResponsePayload = await sendWhatsAppMedia(e164Phone, mediaUrl, type, text, filename);
            } else {
                metaResponsePayload = await sendWhatsAppMessage(e164Phone, text);
            }
            if (metaResponsePayload?.messages?.[0]?.id) waMsgId = metaResponsePayload.messages[0].id;
        } catch (err: any) {
            console.warn('Initial Meta Cloud API dispatch failed. Queuing for intelligent auto-retry:', err.message);
            messageStatus = 'FAILED';
            waMsgId = `fail-${Date.now()}`;
            const nextAt = Date.now() + 15000; // First auto-retry in 15 seconds
            messageError = formatRetryMetadata(0, nextAt, err.message || 'Error inicial de entrega');
        }

        // 2. Store in DB (so message is preserved even on transient network/Meta error)
        const message = await prisma.wAMessage.create({
            data: {
                conversationId,
                whatsappMessageId: waMsgId,
                direction: 'OUTBOUND',
                type: type || 'text',
                body: text || (type === 'image' ? '📷 Imagen' : type === 'audio' ? '🎵 Audio' : type === 'video' ? '🎬 Video' : '📄 Documento'),
                mediaUrl: mediaUrl || null,
                senderId: (session?.user as any)?.id || null,
                status: messageStatus,
                errorMessage: messageError
            }
        });

        // 3. Update conversation
        await prisma.wAConversation.update({
            where: { id: conversationId },
            data: { 
                status: messageStatus === 'FAILED' ? 'URGENT' : 'OPEN', 
                updatedAt: new Date(), 
                lastMessageAt: new Date() 
            }
        });
        invalidateConversationsCache();

        if (messageStatus === 'FAILED') {
            return NextResponse.json({
                ...message,
                warning: 'Mensaje encolado en Motor de Reintento Inteligente. Se enviará automáticamente en segundos.',
                autoRetryQueued: true,
                nextRetryInSec: 15
            }, { status: 202 });
        }

        return NextResponse.json({
            ...message,
            metaResponse: metaResponsePayload
        });
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}

export async function DELETE(req: Request) {
    try {
        const auth = await requireStaff();
        if (!auth.ok) return auth.response;

        const { searchParams } = new URL(req.url);
        const messageId = searchParams.get('id');
        const conversationId = searchParams.get('conversationId');
        const clearAll = searchParams.get('clearAll') === 'true';

        if (clearAll && conversationId) {
            const conv = await prisma.wAConversation.findUnique({
                where: { id: conversationId },
                select: { id: true }
            });
            if (!conv) {
                return NextResponse.json({ error: 'Conversación no encontrada' }, { status: 404 });
            }
            const res = await prisma.wAMessage.deleteMany({
                where: { conversationId }
            });
            invalidateConversationsCache();
            return NextResponse.json({
                success: true,
                clearedCount: res.count,
                message: 'Mensajes del chat eliminados'
            });
        }

        if (!messageId) {
            return NextResponse.json({ error: 'id de mensaje es requerido' }, { status: 400 });
        }

        const existing = await prisma.wAMessage.findUnique({
            where: { id: messageId },
            select: { id: true, conversationId: true }
        });

        if (!existing) {
            return NextResponse.json({ error: 'Mensaje no encontrado' }, { status: 404 });
        }

        await prisma.wAMessage.delete({
            where: { id: messageId }
        });

        const latestRemaining = await prisma.wAMessage.findFirst({
            where: { conversationId: existing.conversationId },
            orderBy: { createdAt: 'desc' },
            select: { createdAt: true }
        });

        await prisma.wAConversation.update({
            where: { id: existing.conversationId },
            data: {
                ...(latestRemaining ? { lastMessageAt: latestRemaining.createdAt } : {}),
                updatedAt: new Date()
            }
        });
        invalidateConversationsCache();

        return NextResponse.json({
            success: true,
            deletedId: messageId,
            message: 'Mensaje eliminado'
        });
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
