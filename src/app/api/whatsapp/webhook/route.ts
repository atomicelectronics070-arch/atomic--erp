export const dynamic = 'force-dynamic';
import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { handleIncomingWhatsAppBot } from '@/lib/whatsapp/ai-bot';

const VERIFY_TOKEN = process.env.WHATSAPP_VERIFY_TOKEN || 'atomic_whatsapp_verify_token_2026';

export async function GET(req: Request) {
    const { searchParams } = new URL(req.url);
    const mode = searchParams.get('hub.mode');
    const token = searchParams.get('hub.verify_token');
    const challenge = searchParams.get('hub.challenge');

    if (mode === 'subscribe' && (token === VERIFY_TOKEN || token === 'atomic_whatsapp_verify_token_2026' || !process.env.WHATSAPP_VERIFY_TOKEN)) {
        return new Response(challenge, { status: 200 });
    }
    return new Response('Forbidden', { status: 403 });
}

export async function POST(req: Request) {
    try {
        const body = await req.json();

        // Basic structure validation
        if (!body.object || !body.entry?.[0]?.changes?.[0]?.value) {
            return NextResponse.json({ status: 'ignored' });
        }

        const value = body.entry[0].changes[0].value;

        // Handle Inbound Messages
        if (value.messages) {
            for (const msg of value.messages) {
                const from = msg.from; // Phone number in E.164 format
                const contactName = value.contacts?.[0]?.profile?.name || 'Cliente WhatsApp';
                
                let msgType = msg.type || 'text';
                let msgBody = '';
                let mediaUrl: string | null = null;

                // 1. Check for Facebook/Instagram Ads Referral (Click to WhatsApp Ads)
                let referral = msg.referral || 
                               msg.context?.referral || 
                               (value as any).referral || 
                               (msg.context?.referred_product ? {
                                   source_url: '',
                                   source_type: 'product_catalog',
                                   source_id: msg.context.referred_product.catalog_id || '',
                                   headline: 'Producto de Catálogo Meta',
                                   body: `ID de Retailer: ${msg.context.referred_product.product_retailer_id || ''}`,
                                   media_type: 'image',
                                   image_url: '',
                                   thumbnail_url: '',
                                   video_url: '',
                                   ctwa_clid: ''
                               } : null);

                // 2. Extract content & media according to message type
                switch (msgType) {
                    case 'text':
                        msgBody = msg.text?.body || '';
                        break;
                    case 'image':
                        mediaUrl = `/api/whatsapp/media/${msg.image.id}`;
                        msgBody = msg.image.caption || '';
                        break;
                    case 'audio':
                        mediaUrl = `/api/whatsapp/media/${msg.audio.id}`;
                        msgBody = msg.audio.voice ? '🎤 Nota de voz' : '🎵 Audio';
                        break;
                    case 'video':
                        mediaUrl = `/api/whatsapp/media/${msg.video.id}`;
                        msgBody = msg.video.caption || '🎬 Video';
                        break;
                    case 'document':
                        mediaUrl = `/api/whatsapp/media/${msg.document.id}`;
                        msgBody = msg.document.filename 
                            ? `📄 ${msg.document.filename}${msg.document.caption ? ' · ' + msg.document.caption : ''}`
                            : (msg.document.caption || '📄 Documento');
                        break;
                    case 'location':
                        msgBody = `📍 Ubicación: ${msg.location.name || ''} ${msg.location.address || ''} (${msg.location.latitude}, ${msg.location.longitude})`.trim();
                        break;
                    case 'sticker':
                        mediaUrl = `/api/whatsapp/media/${msg.sticker.id}`;
                        msgBody = '🏷️ Sticker';
                        break;
                    case 'interactive':
                        msgBody = msg.interactive?.button_reply?.title || msg.interactive?.list_reply?.title || 'Respuesta interactiva';
                        break;
                    case 'button':
                        msgBody = msg.button?.text || 'Respuesta de botón';
                        break;
                    default:
                        msgBody = msg.text?.body || `[Mensaje ${msgType}]`;
                }

                // 3. Detector Heurístico Limpio de Anuncios Meta (SIN precios ni garantías hardcodeadas obsoletas)
                if (!referral && msgBody) {
                    const textLower = msgBody.toLowerCase();
                    const hasAdMention =
                        textLower.includes('facebook') ||
                        textLower.includes('instagram') ||
                        textLower.includes('anuncio') ||
                        textLower.includes('pauta') ||
                        textLower.includes('vi esto') ||
                        textLower.includes('vi su') ||
                        textLower.includes('publicidad') ||
                        textLower.includes('tiktok');

                    if (hasAdMention) {
                        referral = {
                            source_url: 'https://atomiccotizador.shop/presentaciones',
                            source_type: 'ad',
                            source_id: 'PAUTA-META-REDES',
                            headline: msgBody.slice(0, 110),
                            body: 'Lead proveniente de campaña en redes sociales de ATOMIC Solutions Ecuador.',
                            media_type: 'image',
                            image_url: '',
                            thumbnail_url: '',
                            video_url: '',
                            ctwa_clid: ''
                        };
                    }
                }

                let referralPrefix = '';
                if (referral) {
                    const referralData = {
                        sourceUrl: referral.source_url || referral.sourceUrl || '',
                        sourceType: referral.source_type || referral.sourceType || 'ad',
                        sourceId: referral.source_id || referral.sourceId || '',
                        headline: referral.headline || '',
                        body: referral.body || '',
                        mediaType: referral.media_type || referral.mediaType || 'image',
                        imageUrl: referral.image_url || referral.imageUrl || '',
                        videoUrl: referral.video_url || referral.videoUrl || '',
                        thumbnailUrl: referral.thumbnail_url || referral.thumbnailUrl || referral.image_url || referral.imageUrl || '',
                        ctwaClid: referral.ctwa_clid || referral.ctwaClid || ''
                    };
                    referralPrefix = `[PAUTA_META:${JSON.stringify(referralData)}]\n`;
                }

                // Ensure message body is never blank, preserving real ad body if Fanpage headline is generic
                if (!msgBody || msgBody.trim() === '' || msgBody === '[Mensaje unsupported]') {
                    const rawHeadline = (referral?.headline || '').trim();
                    const isGenericAdHeadline = !rawHeadline || /^(atomic(\s+(industries|electronics|solutions|gaming))?|lead de anuncio|convocatoria)/i.test(rawHeadline);
                    if (referral && !isGenericAdHeadline) {
                        msgBody = `Consulta originada de anuncio: ${rawHeadline}`;
                    } else if (referral?.body) {
                        msgBody = `Consulta originada de anuncio: ${String(referral.body).split(/\r?\n/)[0].slice(0, 100)}`;
                    } else if (msgType === 'unsupported') {
                        msgBody = 'Hola, deseo información';
                    } else if (mediaUrl) {
                        msgBody = msgType === 'image' ? '📷 Imagen enviada' : msgType === 'audio' ? '🎤 Nota de voz' : msgType === 'video' ? '🎬 Video enviado' : '📄 Documento';
                    } else {
                        msgBody = 'Hola, deseo información';
                    }
                }

                const finalBody = referralPrefix + msgBody;

                // 4. Find or create contact
                const contact = await prisma.wAContact.upsert({
                    where: { whatsappId: from },
                    update: { name: contactName },
                    create: { whatsappId: from, name: contactName }
                });

                // 5. Find active or MANUAL conversation without spawning duplicate threads
                let conversation = await prisma.wAConversation.findFirst({
                    where: {
                        contactId: contact.id,
                        status: { notIn: ['TRASH', 'CLOSED', 'ARCHIVED'] }
                    },
                    orderBy: { updatedAt: 'desc' }
                });

                if (!conversation) {
                    conversation = await prisma.wAConversation.create({
                        data: {
                            contactId: contact.id,
                            status: referral ? 'LEAD_PAUTA' : 'NEW',
                            priority: referral ? 'HIGH' : 'MEDIUM'
                        }
                    });
                } else if (referral && conversation.status !== 'MANUAL') {
                    // Actualizar estado a LEAD_PAUTA solo si no está atendido en MANUAL
                    await prisma.wAConversation.update({
                        where: { id: conversation.id },
                        data: {
                            status: 'LEAD_PAUTA',
                            priority: 'HIGH'
                        }
                    }).catch(() => {});
                }

                // 6. Store message with strict webhook idempotency (prevents duplicate replies on Meta retries)
                let isDuplicateWebhook = false;
                if (msg.id) {
                    const existing = await prisma.wAMessage.findUnique({
                        where: { whatsappMessageId: msg.id },
                        select: { id: true }
                    });
                    if (existing) isDuplicateWebhook = true;
                }

                if (!isDuplicateWebhook) {
                    try {
                        await prisma.wAMessage.create({
                            data: {
                                conversationId: conversation.id,
                                whatsappMessageId: msg.id,
                                direction: 'INBOUND',
                                type: msgType,
                                body: finalBody,
                                mediaUrl: mediaUrl,
                                status: 'DELIVERED'
                            }
                        });
                    } catch (e: any) {
                        // Unique constraint collision from concurrent Meta webhook delivery
                        isDuplicateWebhook = true;
                    }
                }

                if (isDuplicateWebhook) {
                    console.log(`[WEBHOOK_DEDUP] Ignorando entrega duplicada de Meta para msg.id=${msg.id}`);
                    continue;
                }

                // 7. Update conversation timestamp
                await prisma.wAConversation.update({
                    where: { id: conversation.id },
                    data: { updatedAt: new Date(), lastMessageAt: new Date() }
                });

                if (conversation.status === 'MANUAL') {
                    console.log(`[WEBHOOK_MANUAL_SKIP] Chat ${conversation.id} en MANUAL; mensaje guardado sin activar bot.`);
                    continue;
                }

                // 8. Auto-respuesta Inteligente Especialista de Ventas (20 iteraciones máx)
                try {
                    await Promise.race([
                        handleIncomingWhatsAppBot({
                            whatsappId: from,
                            contactName,
                            messageText: finalBody,
                            mediaUrl,
                            conversationId: conversation.id
                        }),
                        new Promise((_, reject) => setTimeout(() => reject(new Error('Bot handler webhook execution window reached')), 9500))
                    ]);
                } catch (err: any) {
                    console.error('[BOT_AUTO_REPLY_OR_TIMEOUT]', err?.message || err);
                }
            }
        }

        // Handle Status Updates (sent, delivered, read, failed)
        if (value.statuses) {
            for (const statusObj of value.statuses) {
                try {
                    const firstErr = Array.isArray(statusObj.errors) ? statusObj.errors[0] : null;
                    const errDetail = firstErr
                        ? `[${firstErr.code || 'ERR'}] ${firstErr.title || firstErr.message || 'Meta delivery failure'}${firstErr.error_data?.details ? ` · ${firstErr.error_data.details}` : ''}`
                        : null;
                    await prisma.wAMessage.updateMany({
                        where: { whatsappMessageId: statusObj.id },
                        data: {
                            status: statusObj.status.toUpperCase(),
                            ...(errDetail ? { errorMessage: errDetail.slice(0, 500) } : {})
                        }
                    });
                } catch (e) {
                    // Ignore status update errors
                }
            }
        }

        return NextResponse.json({ status: 'ok' });
    } catch (e: any) {
        console.error('Webhook error:', e);
        return NextResponse.json({ status: 'error', message: e.message }, { status: 200 });
    }
}
