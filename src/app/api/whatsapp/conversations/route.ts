export const dynamic = 'force-dynamic';
import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { parseRetryMetadata } from '@/lib/whatsapp/auto-retry';
import { extractPautaFromMessage, MAX_BOT_ITERATIONS, SalesSessionState } from '@/lib/whatsapp/salesSpecialist';
import { classifyChatByArea } from '@/lib/whatsapp/crmCategories';

export async function GET(req: Request) {
    try {
        const { searchParams } = new URL(req.url);
        const status = searchParams.get('status');

        const whereClause: any = {
            contact: {
                NOT: [
                    { whatsappId: { contains: '969043453' } },
                    { whatsappId: '593969043453' },
                    { whatsappId: '0969043453' }
                ]
            }
        };

        if (status === 'TRASH') {
            whereClause.status = 'TRASH';
        } else if (status && status !== 'ALL') {
            whereClause.status = status;
        } else if (status !== 'ALL') {
            whereClause.status = { not: 'TRASH' };
        }

        const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);

        const [conversations, trashCount, messages30dCount] = await Promise.all([
            prisma.wAConversation.findMany({
                where: whereClause,
                include: {
                    contact: true,
                    owner: { select: { name: true, id: true } },
                    tags: true,
                    notes: {
                        where: { authorId: 'ATOMIC_SALES_BOT_STATE' },
                        take: 1,
                        orderBy: { createdAt: 'desc' },
                    },
                    messages: {
                        take: 40,
                        orderBy: { createdAt: 'desc' }
                    }
                },
                orderBy: [{ lastMessageAt: 'desc' }, { updatedAt: 'desc' }]
            }),
            prisma.wAConversation.count({
                where: {
                    status: 'TRASH',
                    contact: {
                        NOT: [
                            { whatsappId: { contains: '969043453' } },
                            { whatsappId: '593969043453' },
                            { whatsappId: '0969043453' }
                        ]
                    }
                }
            }),
            prisma.wAMessage.count({
                where: {
                    createdAt: { gte: thirtyDaysAgo },
                    conversation: {
                        contact: {
                            NOT: [
                                { whatsappId: { contains: '969043453' } },
                                { whatsappId: '593969043453' },
                                { whatsappId: '0969043453' }
                            ]
                        }
                    }
                }
            })
        ]);

        // Server-side cleanup of legacy / empty message bodies, ad headlines & specialist bot summaries
        const sanitized = conversations.map(conv => {
            const rawMessages = conv.messages || [];
            let isFromAd = conv.status === 'LEAD_PAUTA';
            let adHeadline = '';
            let failedMessage: any = null;

            let botSummary = '';
            let botTurnCount = 0;
            let presentationSlug: string | null = null;
            const stateNote = (conv as any).notes?.[0];
            if (stateNote?.content) {
                try {
                    const parsedState = JSON.parse(stateNote.content) as Partial<SalesSessionState>;
                    botTurnCount = parsedState.turnCount || 0;
                    presentationSlug = parsedState.presentationSlug || null;
                    const parts = [
                        parsedState.need ? `Busca: ${parsedState.need}` : null,
                        parsedState.quantityHint ? `Cant: ${parsedState.quantityHint}` : null,
                        parsedState.location ? `Ubic: ${parsedState.location}${parsedState.isQuito ? ' (Visita GRATIS)' : ''}` : null,
                        parsedState.targetDate ? `Fecha: ${parsedState.targetDate}` : null,
                        parsedState.cedulaRuc ? `CI/RUC: ${parsedState.cedulaRuc}` : null,
                        `Turno ${botTurnCount}/${MAX_BOT_ITERATIONS}`,
                    ].filter(Boolean);
                    botSummary = parts.join(' · ');
                } catch (_) {}
            }

            const cleanedMessages = rawMessages.map(m => {
                let cleanBody = m.body || '';
                let cleanType = m.type || 'text';
                let retryMeta = null;
                
                if (m.status === 'FAILED') {
                    const parsed = parseRetryMetadata(m.errorMessage);
                    const remainingSec = parsed.nextRetryAt > Date.now() 
                        ? Math.ceil((parsed.nextRetryAt - Date.now()) / 1000) 
                        : 0;

                    retryMeta = {
                        attempt: parsed.attempt,
                        maxAttempts: parsed.maxAttempts,
                        nextRetryAt: parsed.nextRetryAt,
                        remainingSec,
                        cleanError: parsed.cleanError
                    };

                    if (!failedMessage) {
                        failedMessage = {
                            ...m,
                            retryMeta,
                            errorMessage: parsed.cleanError || m.errorMessage
                        };
                    }
                }

                if (cleanBody.includes('[PAUTA_META:')) {
                    isFromAd = true;
                    const extractedPauta = extractPautaFromMessage(cleanBody);
                    if (!adHeadline) {
                        adHeadline = extractedPauta?.effectiveTopic || extractedPauta?.headline || '';
                    }
                }

                if (cleanBody === '[Mensaje unsupported]' || cleanType === 'unsupported') {
                    cleanBody = '📢 Lead de Anuncio publicitario (Meta)';
                    cleanType = 'text';
                    isFromAd = true;
                } else if (!cleanBody.trim() && !m.mediaUrl) {
                    cleanBody = '👋 Cliente inició la conversación';
                }

                return {
                    ...m,
                    body: cleanBody,
                    type: cleanType,
                    retryMeta,
                    errorMessage: retryMeta ? retryMeta.cleanError : m.errorMessage
                };
            });

            const isBotActive = conv.status !== 'MANUAL' && conv.status !== 'TRASH' && botTurnCount < MAX_BOT_ITERATIONS;
            const latestMsgDate = rawMessages[0]?.createdAt;
            const effectiveLastActivityAt = conv.lastMessageAt || latestMsgDate || conv.updatedAt || conv.createdAt;
            const tagNames = (conv.tags || []).map((t: any) => t.name);
            const rawInboundFull = rawMessages
                .filter((m: any) => String(m.direction).toUpperCase() === 'INBOUND')
                .map((m: any) => m.body || '')
                .join(' ');
            const rawAllFull = rawMessages.map((m: any) => m.body || '').join(' ');
            const areaCategory = classifyChatByArea({
                status: conv.status,
                adHeadline,
                botSummary,
                presentationSlug,
                tagNames,
                inboundText: rawInboundFull,
                rawText: rawAllFull,
            });

            return {
                ...conv,
                lastActivityAt: effectiveLastActivityAt,
                presentationSlug,
                tagNames,
                areaCategory,
                isFromAd,
                adHeadline,
                botSummary,
                botTurnCount,
                isBotActive,
                hasFailedMessage: Boolean(failedMessage),
                failedMessage,
                messages: cleanedMessages
            };
        });

        const response = NextResponse.json(sanitized);
        response.headers.set('X-Trash-Count', trashCount.toString());
        response.headers.set('X-Messages-30d-Count', messages30dCount.toString());
        return response;
    } catch (e: any) {
        return NextResponse.json({ error: e.message }, { status: 500 });
    }
}

export async function PATCH(req: Request) {
    try {
        const body = await req.json();
        const { conversationId, action } = body;

        if (!conversationId) {
            return NextResponse.json({ error: 'conversationId es requerido' }, { status: 400 });
        }

        if (action === 'trash') {
            const updated = await prisma.wAConversation.update({
                where: { id: conversationId },
                data: { status: 'TRASH' }
            });
            return NextResponse.json({ success: true, conversation: updated, message: 'Chat movido a la papelera' });
        }

        if (action === 'restore') {
            const updated = await prisma.wAConversation.update({
                where: { id: conversationId },
                data: { status: 'OPEN' }
            });
            return NextResponse.json({ success: true, conversation: updated, message: 'Chat restaurado con éxito' });
        }

        return NextResponse.json({ error: 'Acción no válida' }, { status: 400 });
    } catch (e: any) {
        return NextResponse.json({ error: e.message }, { status: 500 });
    }
}

export async function DELETE(req: Request) {
    try {
        const { searchParams } = new URL(req.url);
        const conversationId = searchParams.get('id');
        const emptyTrash = searchParams.get('emptyTrash') === 'true';

        if (emptyTrash) {
            const trashConvs = await prisma.wAConversation.findMany({
                where: { status: 'TRASH' },
                select: { id: true }
            });
            const ids = trashConvs.map(c => c.id);
            if (ids.length > 0) {
                await prisma.wAMessage.deleteMany({ where: { conversationId: { in: ids } } });
                await prisma.wANote.deleteMany({ where: { conversationId: { in: ids } } });
                await prisma.wAAssignment.deleteMany({ where: { conversationId: { in: ids } } });
                await prisma.wAConversation.deleteMany({ where: { id: { in: ids } } });
            }
            return NextResponse.json({ success: true, count: ids.length, message: 'Papelera vaciada completamente' });
        }

        if (!conversationId) {
            return NextResponse.json({ error: 'id de conversación es requerido' }, { status: 400 });
        }

        await prisma.wAMessage.deleteMany({ where: { conversationId } });
        await prisma.wANote.deleteMany({ where: { conversationId } });
        await prisma.wAAssignment.deleteMany({ where: { conversationId } });
        await prisma.wAConversation.delete({ where: { id: conversationId } });

        return NextResponse.json({ success: true, message: 'Chat eliminado permanentemente' });
    } catch (e: any) {
        return NextResponse.json({ error: e.message }, { status: 500 });
    }
}
