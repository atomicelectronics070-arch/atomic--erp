export const dynamic = 'force-dynamic';
import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { parseRetryMetadata } from '@/lib/whatsapp/auto-retry';
import { extractPautaFromMessage, MAX_BOT_ITERATIONS, SalesSessionState } from '@/lib/whatsapp/salesSpecialist';
import { classifyChatByArea } from '@/lib/whatsapp/crmCategories';
import { requireStaff } from '@/lib/auth/guards';
import { getConvsCacheMap, getConvsInFlightMap, invalidateConversationsCache } from '@/lib/whatsapp/cache';

const CACHE_TTL_MS = 8000;

export async function GET(req: Request) {
    try {
        const auth = await requireStaff();
        if (!auth.ok) return auth.response;

        const { searchParams } = new URL(req.url);
        const status = searchParams.get('status');
        const forceRefresh = searchParams.get('fresh') === '1';

        const statusFilter =
            status === 'TRASH'
                ? 'TRASH'
                : status && status !== 'ALL'
                ? status
                : null;
        const includeAll = status === 'ALL';
        const cacheKey = includeAll ? 'ALL' : statusFilter || 'ACTIVE';

        const cacheMap = getConvsCacheMap();
        const cached = cacheMap.get(cacheKey);
        if (!forceRefresh && cached && cached.expiresAt > Date.now()) {
            const resp = NextResponse.json(cached.payload);
            resp.headers.set('X-Trash-Count', cached.trashCount.toString());
            resp.headers.set('X-Messages-30d-Count', cached.messages30dCount.toString());
            resp.headers.set('X-Cache', 'HIT');
            return resp;
        }

        const inFlightMap = getConvsInFlightMap();
        let pending = inFlightMap.get(cacheKey);
        if (!pending) {
            pending = (async () => {
                const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
                const [rawRows, countRows] = await Promise.all([
                    prisma.$queryRaw<any[]>`
                        SELECT
                            c.id,
                            c."contactId",
                            c.status,
                            c.priority,
                            c."ownerId",
                            c."lastMessageAt",
                            c."createdAt",
                            c."updatedAt",
                            ct."whatsappId",
                            ct.name AS "contactName",
                            ct."profilePic",
                            u.name AS "ownerName",
                            EXISTS (
                                SELECT 1 FROM "WAMessage" fm
                                WHERE fm."conversationId" = c.id AND fm.status = 'FAILED'
                            ) AS "hasFailed",
                            (SELECT coalesce(json_agg(t), '[]'::json) FROM (
                                SELECT tg.id, tg.name, tg.color
                                FROM "WATag" tg
                                JOIN "_WAConversationToWATag" j ON j."B" = tg.id
                                WHERE j."A" = c.id
                            ) t) AS tags,
                            (SELECT n.content FROM "WANote" n
                             WHERE n."conversationId" = c.id AND n."authorId" = 'ATOMIC_SALES_BOT_STATE'
                             ORDER BY n."createdAt" DESC LIMIT 1) AS "botNote",
                            (SELECT coalesce(json_agg(m), '[]'::json) FROM (
                                SELECT msg.id,
                                       CASE
                                           WHEN msg.body LIKE '%[PAUTA_META:%' THEN left(msg.body, 750)
                                           ELSE left(msg.body, 280)
                                       END AS body,
                                       msg.type,
                                       msg.direction,
                                       msg.status,
                                       msg."mediaUrl",
                                       left(msg."errorMessage", 240) AS "errorMessage",
                                       to_char(msg."createdAt", 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"') AS "createdAt"
                                FROM "WAMessage" msg
                                WHERE msg."conversationId" = c.id
                                ORDER BY msg."createdAt" DESC
                                LIMIT 2
                            ) m) AS messages
                        FROM "WAConversation" c
                        JOIN "WAContact" ct ON ct.id = c."contactId"
                        LEFT JOIN "User" u ON u.id = c."ownerId"
                        WHERE ct."whatsappId" NOT LIKE '%969043453%'
                          AND (
                            ${includeAll}::boolean = true
                            OR (${statusFilter}::text IS NOT NULL AND c.status = ${statusFilter}::text)
                            OR (${statusFilter}::text IS NULL AND c.status != 'TRASH')
                          )
                        ORDER BY c."lastMessageAt" DESC NULLS LAST, c."updatedAt" DESC
                    `,
                    prisma.$queryRaw<{ trashCount: number; messages30dCount: number }[]>`
                        SELECT
                            (SELECT count(*)::int FROM "WAConversation" WHERE status = 'TRASH') AS "trashCount",
                            (SELECT count(*)::int FROM "WAMessage" WHERE "createdAt" >= ${thirtyDaysAgo}) AS "messages30dCount"
                    `,
                ]);

                const trashCount = Number(countRows?.[0]?.trashCount || 0);
                const messages30dCount = Number(countRows?.[0]?.messages30dCount || 0);

                return { payload: rawRows, trashCount, messages30dCount };
            })();
            inFlightMap.set(cacheKey, pending);
            pending.finally(() => {
                if (inFlightMap.get(cacheKey) === pending) {
                    inFlightMap.delete(cacheKey);
                }
            });
        }

        const { payload: rawRows, trashCount, messages30dCount } = await pending;

        const compactSidebarBody = (body: string): string => {
            if (!body) return '';
            let out = body;
            if (out.includes('[PAUTA_META:')) {
                out = out.replace(/\[PAUTA_META:([\s\S]*?)\]/, (full, rawJson) => {
                    try {
                        const parsed = JSON.parse(rawJson);
                        const slim = {
                            sourceUrl: parsed.sourceUrl || '',
                            sourceType: parsed.sourceType || 'ad',
                            sourceId: parsed.sourceId || '',
                            headline: String(parsed.headline || '').slice(0, 120),
                            body: String(parsed.body || '').slice(0, 140),
                        };
                        return `[PAUTA_META:${JSON.stringify(slim)}]`;
                    } catch {
                        return full.slice(0, 360);
                    }
                });
            }
            return out.length > 520 ? out.slice(0, 520) : out;
        };

        // Server-side cleanup of legacy / empty message bodies, ad headlines & specialist bot summaries
        const sanitized = rawRows.map(row => {
            const conv = {
                id: row.id,
                contactId: row.contactId,
                status: row.status,
                priority: row.priority,
                ownerId: row.ownerId,
                lastMessageAt: row.lastMessageAt,
                createdAt: row.createdAt,
                updatedAt: row.updatedAt,
                contact: {
                    id: row.contactId,
                    whatsappId: row.whatsappId,
                    name: row.contactName,
                    profilePic: row.profilePic,
                },
                owner: row.ownerId ? { id: row.ownerId, name: row.ownerName } : null,
                tags: Array.isArray(row.tags) ? row.tags : [],
            };
            const rawMessages: any[] = Array.isArray(row.messages) ? row.messages : [];
            let isFromAd = conv.status === 'LEAD_PAUTA';
            let adHeadline = '';
            let failedMessage: any = null;

            let botSummary = '';
            let botTurnCount = 0;
            let presentationSlug: string | null = null;
            if (row.botNote) {
                try {
                    const parsedState = JSON.parse(row.botNote) as Partial<SalesSessionState>;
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
                            body: compactSidebarBody(cleanBody),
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
                    body: compactSidebarBody(cleanBody),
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
                hasFailedMessage: Boolean(row.hasFailed) || Boolean(failedMessage),
                failedMessage,
                messages: cleanedMessages
            };
        });

        cacheMap.set(cacheKey, {
            expiresAt: Date.now() + CACHE_TTL_MS,
            payload: sanitized,
            trashCount,
            messages30dCount,
        });

        const response = NextResponse.json(sanitized);
        response.headers.set('X-Trash-Count', trashCount.toString());
        response.headers.set('X-Messages-30d-Count', messages30dCount.toString());
        response.headers.set('X-Cache', 'MISS');
        return response;
    } catch (e: any) {
        return NextResponse.json({ error: e.message }, { status: 500 });
    }
}

export async function PATCH(req: Request) {
    try {
        const auth = await requireStaff();
        if (!auth.ok) return auth.response;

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
            invalidateConversationsCache();
            return NextResponse.json({ success: true, conversation: updated, message: 'Chat movido a la papelera' });
        }

        if (action === 'restore') {
            const updated = await prisma.wAConversation.update({
                where: { id: conversationId },
                data: { status: 'OPEN' }
            });
            invalidateConversationsCache();
            return NextResponse.json({ success: true, conversation: updated, message: 'Chat restaurado con éxito' });
        }

        return NextResponse.json({ error: 'Acción no válida' }, { status: 400 });
    } catch (e: any) {
        return NextResponse.json({ error: e.message }, { status: 500 });
    }
}

export async function DELETE(req: Request) {
    try {
        const auth = await requireStaff();
        if (!auth.ok) return auth.response;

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
            invalidateConversationsCache();
            return NextResponse.json({ success: true, count: ids.length, message: 'Papelera vaciada completamente' });
        }

        if (!conversationId) {
            return NextResponse.json({ error: 'id de conversación es requerido' }, { status: 400 });
        }

        await prisma.wAMessage.deleteMany({ where: { conversationId } });
        await prisma.wANote.deleteMany({ where: { conversationId } });
        await prisma.wAAssignment.deleteMany({ where: { conversationId } });
        await prisma.wAConversation.delete({ where: { id: conversationId } });
        invalidateConversationsCache();

        return NextResponse.json({ success: true, message: 'Chat eliminado permanentemente' });
    } catch (e: any) {
        return NextResponse.json({ error: e.message }, { status: 500 });
    }
}
