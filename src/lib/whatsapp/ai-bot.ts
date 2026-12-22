import axios from 'axios';
import { prisma } from '@/lib/prisma';
import { sendWhatsAppMessage, sendWhatsAppMedia, sanitizeToE164 } from '@/lib/whatsapp/service';
import { formatRetryMetadata } from '@/lib/whatsapp/auto-retry';
import { detectArticleAndCategory } from '@/lib/whatsapp/pauta-assets';
import {
    MAX_BOT_ITERATIONS,
    SalesSessionState,
    CatalogProductHit,
    createFreshSalesState,
    stripMetaPrefix,
    extractPautaFromMessage,
    isTechnicianApplicationIntent,
    isSalesEmploymentIntent,
    searchLiveCatalogProducts,
    extractStateFromConversation,
    detectDeviation,
    determineNextSlot,
    composeDeterministicSpecialistReply,
} from '@/lib/whatsapp/salesSpecialist';

export const BOT_STATE_AUTHOR_ID = 'ATOMIC_SALES_BOT_STATE';
export const BOT_SENDER_ID = 'ATOMIC_SALES_SPECIALIST_V3';

export type CrmCategoryKey =
    | 'residencial'
    | 'empresarial'
    | 'consolas'
    | 'soporte'
    | 'sin_especificar'
    | 'envios'
    | 'tecnicos'
    | 'empleo'
    | 'general';

export interface CrmClassificationResult {
    roleType: 'CLIENTE' | 'TECNICO_AFILIADO' | 'EMPLEO';
    category: CrmCategoryKey;
}

const CRM_TAG_META: Record<string, { color: string }> = {
    CLIENTE: { color: '#10B981' },
    TECNICO_AFILIADO: { color: '#F97316' },
    EMPLEO: { color: '#EC4899' },
    CITA_PENDIENTE: { color: '#06B6D4' },
    SOLICITA_ASESOR: { color: '#EF4444' },
    PROFORMA_LISTA: { color: '#22C55E' },
    CLIENTE_VIP: { color: '#8B5CF6' },
    BOT_MAX_20: { color: '#F59E0B' },
    'CAT:RESIDENCIAL': { color: '#3B82F6' },
    'CAT:EMPRESARIAL': { color: '#6366F1' },
    'CAT:CONSOLAS': { color: '#A855F7' },
    'CAT:SOPORTE': { color: '#EF4444' },
    'CAT:ENVIOS': { color: '#06B6D4' },
    'CAT:SIN_ESPECIFICAR': { color: '#64748B' },
    'CAT:TECNICOS': { color: '#F97316' },
    'CAT:EMPLEO': { color: '#EC4899' },
    'CAT:GENERAL': { color: '#0EA5E9' },
};

// In-memory circuit breaker for dead/expired external LLM endpoints so webhook never stalls
const UNHEALTHY_PROVIDER_UNTIL = new Map<string, number>();

function isProviderHealthy(name: string): boolean {
    const until = UNHEALTHY_PROVIDER_UNTIL.get(name) || 0;
    return Date.now() >= until;
}

function markProviderUnhealthy(name: string, minutes = 15) {
    UNHEALTHY_PROVIDER_UNTIL.set(name, Date.now() + minutes * 60 * 1000);
}

/**
 * Clasificación para CRM (Ventas ATOMIC + Técnicos Afiliados + Reclutamiento/Empleo)
 */
export function classifyMessageForCrm(fullText: string): CrmClassificationResult {
    const pauta = extractPautaFromMessage(fullText);
    const topicLow = (pauta?.effectiveTopic || '').toLowerCase();
    const cleanText = stripMetaPrefix(fullText).toLowerCase().trim();

    if (
        topicLow.startsWith('afiliación técnicos') ||
        cleanText.includes('afiliación técnicos') ||
        isTechnicianApplicationIntent(fullText)
    ) {
        return { roleType: 'TECNICO_AFILIADO', category: 'tecnicos' };
    }

    if (
        topicLow.startsWith('empleo y reclutamiento') ||
        cleanText.includes('empleo y reclutamiento') ||
        isSalesEmploymentIntent(fullText)
    ) {
        return { roleType: 'EMPLEO', category: 'empleo' };
    }

    const isGreetingOnly = /^(hola|buenas|buen d[ií]a|buenas tardes|buenas noches|informaci[oó]n|info|saludos|que tal|qu[eé] tal|ayuda|precio|precios|cat[aá]logo|catalogo)\.?$/i.test(
        cleanText
    );
    const hasProductSignal = /(c[aá]mara|camarta|videoportero|portero|citofon|ditec|barrera|antena|antihurto|torniquet|cerco|generador|solar|panel|laptop|macbook|iphone|apple|samsung|xiaomi|poco|redmi|honor|tablet|ipad|servidor|monitor|rtx|repuesto|pantalla|parlante|barra|consola|ps4|ps5|xbox|nintendo|mando|cocina|encimera|horno|campana|m[aá]rmol|wpc|cerradura|biom[eé]tric|software|erp|tienda en l[ií]nea|bot|ia\b|mayorista|garant[ií]a|soporte|reparaci[oó]n|env[ií]o|quito|guayaquil|cita|visita)/i.test(
        cleanText
    );

    if (!cleanText || isGreetingOnly || (cleanText.length < 24 && !hasProductSignal)) {
        return { roleType: 'CLIENTE', category: 'sin_especificar' };
    }

    if (/(playstation|ps4|ps5|xbox|nintendo|switch|consola|consolas|pandora|mando|dualsense|dualshock|gamepad|videojuego|joystick|logitech g29|silla gamer|barra de sonido)/i.test(cleanText)) {
        return { roleType: 'CLIENTE', category: 'consolas' };
    }

    if (/(garant[ií]a|da[ñn]o|falla|no funciona|roto|reparaci[oó]n|averiado|soporte t[eé]cnico|mantenimiento)/i.test(cleanText)) {
        return { roleType: 'CLIENTE', category: 'soporte' };
    }

    if (/(empresa|local|negocio|bodega|oficina|antena|antihurto|torniquete|barrera|ditec|control de acceso|sucursal|mayorista|distribuci[oó]n|servidor|software|erp|tienda en l[ií]nea|agente ia|edificio|generador industrial|nuc)/i.test(cleanText)) {
        return { roleType: 'CLIENTE', category: 'empresarial' };
    }

    if (/(c[aá]mara|camarta|videoportero|portero|citofono|citofon[ií]a|hogar|casa|conjunto|residencial|alarma|cerco|apartamento|departamento|cerradura|cocina|encimera|horno|campana|m[aá]rmol|wpc|dom[oó]tica|l[aá]mpara|iluminaci[oó]n)/i.test(cleanText)) {
        return { roleType: 'CLIENTE', category: 'residencial' };
    }

    if (/(env[ií]o|servientrega|domicilio|quito|guayaquil|cuenca|ambato|machala|manta|portoviejo|loja|ibarra|santo domingo|entrega|sector)/i.test(cleanText)) {
        return { roleType: 'CLIENTE', category: 'envios' };
    }

    return { roleType: 'CLIENTE', category: 'general' };
}

async function persistCrmClassification(
    conversationId: string,
    classification: CrmClassificationResult,
    extraTags: string[] = []
) {
    try {
        const categoryTagName = `CAT:${classification.category.toUpperCase()}`;
        const desiredTagNames = Array.from(new Set([classification.roleType, categoryTagName, ...extraTags]));

        const existingConv = await prisma.wAConversation.findUnique({
            where: { id: conversationId },
            include: { tags: true },
        });
        if (!existingConv) return;

        // Disconnect stale role/category tags cleanly
        const staleTagIds = existingConv.tags
            .filter(
                (t) =>
                    (t.name === 'CLIENTE' ||
                        t.name === 'TECNICO_AFILIADO' ||
                        t.name === 'EMPLEO' ||
                        t.name === 'CAT:POSTULANTE' ||
                        t.name.startsWith('CAT:')) &&
                    !desiredTagNames.includes(t.name)
            )
            .map((t) => ({ id: t.id }));

        const tagRecords = await Promise.all(
            desiredTagNames.map((name) =>
                prisma.wATag.upsert({
                    where: { name },
                    update: {},
                    create: {
                        name,
                        color: CRM_TAG_META[name]?.color || '#3B82F6',
                    },
                })
            )
        );

        let nextStatus = existingConv.status;
        if (existingConv.status === 'AUTO_REGISTER' || existingConv.status === 'NEW') {
            nextStatus = 'OPEN';
        }

        await prisma.wAConversation.update({
            where: { id: conversationId },
            data: {
                status: nextStatus,
                priority:
                    classification.category === 'empresarial' || extraTags.includes('CITA_PENDIENTE')
                        ? 'HIGH'
                        : existingConv.priority,
                tags: {
                    ...(staleTagIds.length > 0 ? { disconnect: staleTagIds } : {}),
                    connect: tagRecords.map((t) => ({ id: t.id })),
                },
            },
        });
    } catch (e: any) {
        console.warn('[ATOMIC_SALES_BOT_TAG_WARN]', e?.message || e);
    }
}

async function loadBotSessionState(conversationId: string): Promise<{
    noteId: string | null;
    state: SalesSessionState | null;
}> {
    try {
        const note = await prisma.wANote.findFirst({
            where: { conversationId, authorId: BOT_STATE_AUTHOR_ID },
            orderBy: { createdAt: 'desc' },
        });
        if (!note || !note.content) return { noteId: null, state: null };
        const parsed = JSON.parse(note.content) as SalesSessionState;
        return { noteId: note.id, state: parsed };
    } catch {
        return { noteId: null, state: null };
    }
}

async function saveBotSessionState(
    conversationId: string,
    noteId: string | null,
    state: SalesSessionState
) {
    try {
        const serialized = JSON.stringify(state);
        if (noteId) {
            await prisma.wANote.update({
                where: { id: noteId },
                data: { content: serialized },
            });
        } else {
            await prisma.wANote.create({
                data: {
                    conversationId,
                    authorId: BOT_STATE_AUTHOR_ID,
                    content: serialized,
                },
            });
        }
    } catch (e: any) {
        console.warn('[ATOMIC_BOT_STATE_SAVE_WARN]', e?.message || e);
    }
}

async function loadReturningClientProfile(whatsappId: string): Promise<{
    isReturningClient: boolean;
    savedCity: string | null;
    savedCedula: string | null;
}> {
    try {
        const contact = await prisma.wAContact.findUnique({
            where: { whatsappId },
            select: {
                client: {
                    select: { purchaseCount: true, city: true, cedula: true },
                },
            },
        });
        if (!contact?.client) return { isReturningClient: false, savedCity: null, savedCedula: null };
        return {
            isReturningClient: (contact.client.purchaseCount || 0) > 0,
            savedCity: contact.client.city || null,
            savedCedula: contact.client.cedula || null,
        };
    } catch {
        return { isReturningClient: false, savedCity: null, savedCedula: null };
    }
}

async function notifyTeamHotLead(params: {
    conversationId: string;
    contactName: string;
    whatsappId: string;
    reason: 'ASESOR_SOLICITADO' | 'PROFORMA_LISTA' | 'CITA_CONCRETADA';
    state: SalesSessionState;
}) {
    try {
        const cutoff = new Date(Date.now() - 45 * 60 * 1000);
        const recentAlert = await prisma.notification.findFirst({
            where: {
                relatedId: params.conversationId,
                type: 'WHATSAPP_HOT_LEAD',
                createdAt: { gte: cutoff },
            },
            select: { id: true },
        });
        if (recentAlert) return;

        const staffUsers = await prisma.user.findMany({
            where: {
                isActive: true,
                role: { in: ['ADMIN', 'MANAGEMENT', 'COORDINATOR', 'SALESPERSON'] },
            },
            take: 8,
            select: { id: true },
        });
        if (staffUsers.length === 0) return;

        const titleMap = {
            ASESOR_SOLICITADO: '🔴 Cliente WhatsApp pide Asesor',
            PROFORMA_LISTA: '🧾 Datos SRI listos para Proforma',
            CITA_CONCRETADA: '📅 Cita / Lead Caliente WhatsApp',
        };
        const msg = [
            `${params.contactName || params.whatsappId}`,
            params.state.need ? `Busca: ${params.state.need.slice(0, 75)}` : null,
            params.state.location ? `Ubic: ${params.state.location}` : null,
            params.state.targetDate ? `Fecha: ${params.state.targetDate}` : null,
            params.state.cedulaRuc ? `RUC/CI: ${params.state.cedulaRuc}` : null,
        ]
            .filter(Boolean)
            .join(' · ');

        await prisma.notification.createMany({
            data: staffUsers.map((u) => ({
                userId: u.id,
                title: titleMap[params.reason],
                message: msg.slice(0, 240),
                type: 'WHATSAPP_HOT_LEAD',
                relatedId: params.conversationId,
                isRead: false,
            })),
        });
    } catch {
        // Non-blocking alert
    }
}

async function syncQualifiedLeadToCrm(params: {
    whatsappId: string;
    contactName: string;
    state: SalesSessionState;
}) {
    if (!params.state.need && !params.state.cedulaRuc) return;
    if (!params.state.location && !params.state.targetDate && !params.state.cedulaRuc && !params.state.humanHandoffRequested) return;
    try {
        const contact = await prisma.wAContact.findUnique({
            where: { whatsappId: params.whatsappId },
            select: { id: true },
        });
        if (!contact) return;

        const cleanPhone = sanitizeToE164(params.whatsappId);
        const reqSummary = [
            `[BOT VENTAS] Interés: ${params.state.need || 'Por confirmar'}`,
            params.state.quantityHint ? `Cantidad: ${params.state.quantityHint} u.` : null,
            params.state.location ? `Ubicación: ${params.state.location}` : null,
            params.state.targetDate ? `Fecha destinada: ${params.state.targetDate}` : null,
            params.state.appointmentStage !== 'NONE'
                ? `Cita: ${params.state.appointmentStage}${params.state.isQuito ? ' (Visita GRATIS Quito)' : ''}`
                : null,
        ]
            .filter(Boolean)
            .join(' | ');

        const pendingAction = params.state.humanHandoffRequested
            ? 'Atender solicitud directa de asesor humano'
            : params.state.cedulaRuc
            ? `Emitir proforma SRI (CI/RUC: ${params.state.cedulaRuc})`
            : params.state.appointmentStage === 'CONFIRMED_FOR_HUMAN'
            ? 'Confirmar horario de cita presencial / envío'
            : undefined;

        const nextClientStatus = params.state.cedulaRuc
            ? 'COTIZANDO'
            : params.state.appointmentStage === 'CONFIRMED_FOR_HUMAN'
            ? 'CITA_PENDIENTE'
            : 'PROSPECTO';

        const existingClient = await prisma.client.findUnique({
            where: { waContactId: contact.id },
            select: { id: true },
        });

        if (existingClient) {
            await prisma.client.update({
                where: { id: existingClient.id },
                data: {
                    city: params.state.location || undefined,
                    cedula: params.state.cedulaRuc || undefined,
                    email: params.state.email || undefined,
                    lat: params.state.gpsLat ?? undefined,
                    lng: params.state.gpsLng ?? undefined,
                    pendientes: pendingAction,
                    requirement: reqSummary.slice(0, 480),
                    status: nextClientStatus,
                    lastContact: new Date(),
                },
            });
            return;
        }

        const fallbackUser = await prisma.user.findFirst({
            where: { isActive: true },
            select: { id: true },
        });
        if (!fallbackUser) return;

        await prisma.client.create({
            data: {
                name: params.contactName && params.contactName !== 'Cliente WhatsApp' ? params.contactName : `WhatsApp ${cleanPhone}`,
                phone: cleanPhone,
                city: params.state.location || 'Ecuador',
                cedula: params.state.cedulaRuc || undefined,
                email: params.state.email || undefined,
                lat: params.state.gpsLat ?? undefined,
                lng: params.state.gpsLng ?? undefined,
                pendientes: pendingAction,
                requirement: reqSummary.slice(0, 480),
                status: nextClientStatus,
                source: 'WHATSAPP_BOT_ESPECIALISTA',
                category: (params.state.presentationSlug || 'GENERAL').toUpperCase(),
                waContactId: contact.id,
                salespersonId: fallbackUser.id,
            },
        });
    } catch {
        // Non-blocking CRM enrichment
    }
}

function validateLlmSalesReply(reply: string, dbProducts: CatalogProductHit[]): boolean {
    if (!reply || reply.trim().length < 18 || reply.length > 980) return false;
    const low = reply.toLowerCase();

    // Forbidden corrupted/hallucinated or legally risky contractual outputs
    if (
        low.includes('chat.whatsapp.com') ||
        low.includes('plan laboral') ||
        low.includes('sueldo') ||
        low.includes('como modelo de lenguaje') ||
        low.includes('no tengo acceso a') ||
        low.includes('garantía de por vida') ||
        low.includes('garantía de 10 años') ||
        low.includes('magia instalada')
    ) {
        return false;
    }

    // Check price hallucinations: every $ amount quoted by LLM must match a real DB product price (or PVP*1.15)
    const dollarMatches = reply.match(/\$\s*(\d+(?:[.,]\d{1,2})?)/g) || [];
    if (dollarMatches.length > 0) {
        if (dbProducts.length === 0) return false;
        const validPrices = dbProducts.flatMap((p) => [p.price, Math.round(p.price * 1.15 * 100) / 100]);
        for (const rawDollar of dollarMatches) {
            const num = parseFloat(rawDollar.replace(/[^\d.]/g, '').replace(',', '.'));
            if (isNaN(num)) continue;
            const matched = validPrices.some((vp) => Math.abs(vp - num) <= 0.5);
            if (!matched) return false;
        }
    }

    return true;
}

async function tryHealthyLlmSpecialist(params: {
    systemPrompt: string;
    userPrompt: string;
    dbProducts: CatalogProductHit[];
}): Promise<string | null> {
    const { systemPrompt, userPrompt, dbProducts } = params;
    const deadlineAt = Date.now() + 3600;
    const remTimeout = () => Math.max(800, deadlineAt - Date.now());

    // 1. OpenAI (gpt-4o-mini)
    const openaiKey = process.env.OPENAI_API_KEY?.trim();
    if (openaiKey && isProviderHealthy('openai') && Date.now() < deadlineAt) {
        try {
            const res = await axios.post(
                'https://api.openai.com/v1/chat/completions',
                {
                    model: 'gpt-4o-mini',
                    messages: [
                        { role: 'system', content: systemPrompt },
                        { role: 'user', content: userPrompt },
                    ],
                    temperature: 0.35,
                    max_tokens: 260,
                },
                { headers: { Authorization: `Bearer ${openaiKey}` }, timeout: Math.min(2400, remTimeout()) }
            );
            const candidate = res.data?.choices?.[0]?.message?.content?.trim();
            if (candidate && validateLlmSalesReply(candidate, dbProducts)) return candidate;
        } catch (err: any) {
            const st = err?.response?.status;
            if (st === 401 || st === 403 || st === 429) markProviderUnhealthy('openai', 15);
        }
    }

    // 2. Google Gemini (gemini-2.5-flash)
    const geminiKey = (process.env.GEMINI_API_KEY || process.env.GOOGLE_GEMINI_API_KEY || process.env.GOOGLE_API_KEY)?.trim();
    if (geminiKey && geminiKey !== 'your_gemini_api_key_here' && isProviderHealthy('gemini') && Date.now() < deadlineAt) {
        try {
            const res = await axios.post(
                `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${geminiKey}`,
                {
                    systemInstruction: { parts: [{ text: systemPrompt }] },
                    contents: [{ role: 'user', parts: [{ text: userPrompt }] }],
                    generationConfig: { temperature: 0.35, maxOutputTokens: 260 },
                },
                { timeout: Math.min(2400, remTimeout()) }
            );
            const candidate = res.data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
            if (candidate && validateLlmSalesReply(candidate, dbProducts)) return candidate;
        } catch (err: any) {
            const st = err?.response?.status;
            if (st === 400 || st === 401 || st === 403) markProviderUnhealthy('gemini', 15);
        }
    }

    // 3. DeepSeek
    const deepseekKey = process.env.DEEPSEEK_API_KEY?.trim();
    if (deepseekKey && isProviderHealthy('deepseek') && Date.now() < deadlineAt) {
        try {
            const res = await axios.post(
                'https://api.deepseek.com/v1/chat/completions',
                {
                    model: 'deepseek-chat',
                    messages: [
                        { role: 'system', content: systemPrompt },
                        { role: 'user', content: userPrompt },
                    ],
                    temperature: 0.35,
                    max_tokens: 260,
                },
                { headers: { Authorization: `Bearer ${deepseekKey}` }, timeout: Math.min(2400, remTimeout()) }
            );
            const candidate = res.data?.choices?.[0]?.message?.content?.trim();
            if (candidate && validateLlmSalesReply(candidate, dbProducts)) return candidate;
        } catch (err: any) {
            const st = err?.response?.status;
            if (st === 401 || st === 402 || st === 403) markProviderUnhealthy('deepseek', 15);
        }
    }

    // 4. NVIDIA NIM (only if explicit NVIDIA_API_KEY + active non-retired model works)
    const nvidiaKey = process.env.NVIDIA_API_KEY?.trim();
    const nvidiaModel = process.env.NVIDIA_CHAT_MODEL?.trim();
    if (nvidiaKey && nvidiaModel && isProviderHealthy('nvidia') && Date.now() < deadlineAt) {
        try {
            const res = await axios.post(
                'https://integrate.api.nvidia.com/v1/chat/completions',
                {
                    model: nvidiaModel,
                    messages: [
                        { role: 'system', content: systemPrompt },
                        { role: 'user', content: userPrompt },
                    ],
                    temperature: 0.35,
                    max_tokens: 260,
                },
                { headers: { Authorization: `Bearer ${nvidiaKey}` }, timeout: Math.min(2200, remTimeout()) }
            );
            const candidate = res.data?.choices?.[0]?.message?.content?.trim();
            if (candidate && validateLlmSalesReply(candidate, dbProducts)) return candidate;
        } catch (err: any) {
            const st = err?.response?.status;
            if (st === 401 || st === 403 || st === 404 || st === 410) markProviderUnhealthy('nvidia', 20);
        }
    }

    return null;
}

export async function handleIncomingWhatsAppBot(params: {
    whatsappId: string;
    contactName: string;
    messageText: string;
    mediaUrl?: string | null;
    conversationId: string;
}) {
    const { whatsappId, contactName, messageText, conversationId } = params;

    try {
        const currentConv = await prisma.wAConversation.findUnique({
            where: { id: conversationId },
            include: { tags: true },
        });

        if (
            !currentConv ||
            currentConv.status === 'MANUAL' ||
            currentConv.status === 'TRASH' ||
            currentConv.tags?.some((t) => t.name === 'BOT_OFF' || t.name === 'BOT_MAX_20')
        ) {
            console.log(`[SALES_BOT_STOPPED] Chat ${conversationId} silenciado o atendido manualmente.`);
            return null;
        }

        // 1. Load persistent session state, recent conversation messages & returning client history
        const [{ noteId, state: loadedState }, recentMessages, returningProfile] = await Promise.all([
            loadBotSessionState(conversationId),
            prisma.wAMessage.findMany({
                where: { conversationId },
                orderBy: { createdAt: 'desc' },
                take: 25,
            }),
            loadReturningClientProfile(whatsappId),
        ]);

        // Prevent duplicate burst replies if concurrent webhooks land within <1.8s
        const nowMs = Date.now();
        const recentBurstReply = recentMessages.find(
            (m) =>
                m.direction === 'OUTBOUND' &&
                m.status !== 'FAILED' &&
                (m.senderId === BOT_SENDER_ID || (m.senderId || '').startsWith('KAREN_SALES')) &&
                nowMs - new Date(m.createdAt).getTime() < 1800
        );
        if (recentBurstReply) {
            console.log(`[SALES_BOT_BURST_GUARD] Omitiendo respuesta simultánea en chat ${conversationId}.`);
            return null;
        }

        // Reconcile actual bot turns sent during current cycle
        const cycleFloor = loadedState?.cycleId ? new Date(loadedState.cycleId - 2000) : new Date(0);
        const actualBotTurnsInCycle = recentMessages.filter(
            (m) =>
                m.direction === 'OUTBOUND' &&
                m.status !== 'FAILED' &&
                m.createdAt >= cycleFloor &&
                (m.senderId === BOT_SENDER_ID || (m.senderId || '').startsWith('KAREN_SALES'))
        ).length;

        const baseState = loadedState || createFreshSalesState(Date.now());
        if (!baseState.cedulaRuc && returningProfile.savedCedula) {
            baseState.cedulaRuc = returningProfile.savedCedula;
        }
        baseState.turnCount = Math.max(baseState.turnCount || 0, actualBotTurnsInCycle);

        // Enforce strict 20-iteration maximum
        if (baseState.turnCount >= MAX_BOT_ITERATIONS) {
            await prisma.wAConversation.update({
                where: { id: conversationId },
                data: { status: 'MANUAL' },
            }).catch(() => {});
            await persistCrmClassification(conversationId, { roleType: 'CLIENTE', category: 'general' }, ['BOT_MAX_20']);
            console.log(`[SALES_BOT_LIMIT_REACHED] Chat ${conversationId} alcanzó ${MAX_BOT_ITERATIONS} iteraciones.`);
            return null;
        }

        const nextTurn = baseState.turnCount + 1;

        // 2. Extract and lock multi-turn sales state (need, location, targetDate, billing, handoff)
        const extracted = extractStateFromConversation(baseState, recentMessages, messageText);
        const state = extracted.state;
        const deviation = detectDeviation(messageText);

        if (deviation.type !== 'NONE') {
            state.offTopicStrikes = (state.offTopicStrikes || 0) + 1;
        } else {
            state.offTopicStrikes = 0;
        }

        // Classify strictly as sales CLIENTE + category
        const historyContextForClass = [state.need || '', stripMetaPrefix(messageText)].join(' ');
        const classification = classifyMessageForCrm(historyContextForClass);
        const extraTags: string[] = [];
        if (state.appointmentStage === 'REQUESTED' || state.appointmentStage === 'CONFIRMED_FOR_HUMAN') {
            extraTags.push('CITA_PENDIENTE');
        }
        if (state.humanHandoffRequested) {
            extraTags.push('SOLICITA_ASESOR');
        }
        if (state.cedulaRuc) {
            extraTags.push('PROFORMA_LISTA');
        }
        if (returningProfile.isReturningClient) {
            extraTags.push('CLIENTE_VIP');
        }
        if (nextTurn >= MAX_BOT_ITERATIONS) {
            extraTags.push('BOT_MAX_20');
        }

        await persistCrmClassification(conversationId, classification, extraTags);

        const needLow = (state.need || '').toLowerCase();
        const isRecruitmentFlow =
            needLow.startsWith('afiliación técnicos') ||
            needLow.startsWith('empleo y reclutamiento');
        const effectiveDeviation =
            isRecruitmentFlow && (deviation.type === 'EMPLOYMENT' || deviation.type === 'OFF_TOPIC')
                ? { type: 'NONE' as const }
                : deviation;

        // 3. Query real PostgreSQL products preserving active topic across turns (zero hallucination!)
        const activeSearchText =
            !isRecruitmentFlow && effectiveDeviation.type === 'NONE'
                ? state.needQuery || stripMetaPrefix(messageText)
                : '';
        const dbProducts = activeSearchText
            ? await searchLiveCatalogProducts(activeSearchText, { preferCheapest: extracted.wantsCheaperOptions })
            : [];

        const nextSlot = determineNextSlot(state);
        const liveInventoryText =
            dbProducts.length > 0
                ? dbProducts
                      .map((p) => {
                          const disp = p.stock > 0 ? `Disponible inmediato (${p.stock} u.)` : 'Bajo pedido inmediato';
                          return `- ${p.name} | PVP: $${p.price.toFixed(2)} USD | ${disp}`;
                      })
                      .join('\n')
                : 'Sin coincidencia exacta por nombre (NO inventar precios ni modelos; indicar disponibilidad inmediata vs bajo pedido inmediato y ofrecer revisión en cita).';

        const orderedHistory = recentMessages
            .slice(0, 10)
            .reverse()
            .map((m) => `${m.direction === 'INBOUND' ? 'Cliente' : 'Especialista ATOMIC'}: ${stripMetaPrefix(m.body || '')}`)
            .join('\n');

        // 4. Construct focused Pure-Seller LLM System Prompt (if a healthy external LLM key is active)
        const systemPrompt = `Eres el Especialista Comercial de Ventas de ATOMIC Solutions Ecuador (matriz en Quito Norte, Sector El Labrador; web: https://atomiccotizador.shop/presentaciones).
ROL ÚNICO Y ESTRICTO: Eres ÚNICAMENTE VENDEDOR ESPECIALISTA. PROHIBIDO hablar de empleos, reclutamiento, tareas personales, bromas, política, temas ajenos o charlas de amistad.

ESTADO ACTUAL DE LA CONVERSACIÓN:
- Iteración actual: ${nextTurn} de máximo ${MAX_BOT_ITERATIONS}.
- Necesidad exacta capturada: ${state.need || 'PENDIENTE'}
- Ubicación capturada: ${state.location || 'PENDIENTE'} ${state.isQuito ? '(En Quito)' : ''}
- Fecha destinada: ${state.targetDate || 'PENDIENTE'}
- Desvío detectado en este mensaje: ${effectiveDeviation.type}
- Próximo objetivo obligatorio ahora: ${nextSlot}

REGLAS IRROMPIBLES:
1. CERO ALUCINACIONES: Usa SOLO precios reales de la lista VERIFICADA BD abajo. Si no está en la lista, NO inventes precios ni características.
2. DISPONIBILIDAD REAL: Aclara con naturalidad que manejamos productos TOTALMENTE DISPONIBLES para entrega inmediata y otros BAJO PEDIDO INMEDIATO.
3. PROCESO Y CITA PRESENCIAL: Explica brevemente nuestro proceso (definir requerimiento y disponibilidad -> acordar cita presencial para revisar y asesorar mejor -> entrega/instalación) y recuerda que la VISITA PRESENCIAL DENTRO DE QUITO ES GRATIS.
4. DESVÍOS / SALIDAS: Si el cliente sale del tema (vende usados, pide empleo, bromea, alucina precios imposibles), redirige amable y firmemente en 1 línea hacia la asesoría comercial de ATOMIC.
5. OPCIONES MIENTRAS AVANZAS: Cierra siempre con 1 pregunta clara acorde al objetivo (${nextSlot}) y ofrece 2-3 opciones rápidas numeradas (1️⃣ 2️⃣ 3️⃣) para facilitar su respuesta.
6. BREVEDAD DE WHATSAPP: Máximo 5 a 7 líneas claras, cálido, natural, sin repetir textualmente lo que ya respondiste en turnos anteriores.

PRODUCTOS VERIFICADOS EN BASE DE DATOS:
${liveInventoryText}`;

        let botReply: string | null = null;

        // Prioritize crisp deterministic specialist flow on turn 20, deviations, explicit human handoff, billing data, negative closing, or recruitment
        if (
            nextTurn < MAX_BOT_ITERATIONS &&
            effectiveDeviation.type === 'NONE' &&
            !extracted.humanHandoffNow &&
            !extracted.isClosingNegative &&
            !extracted.justCapturedBilling &&
            !isRecruitmentFlow
        ) {
            botReply = await tryHealthyLlmSpecialist({
                systemPrompt,
                userPrompt: `Historial reciente:\n${orderedHistory}\n\nMensaje actual de ${contactName}:\n"${stripMetaPrefix(messageText)}"`,
                dbProducts,
            });
        }

        if (!botReply) {
            botReply = composeDeterministicSpecialistReply({
                contactName,
                currentMessage: messageText,
                state,
                nextTurn,
                products: dbProducts,
                deviation: effectiveDeviation,
                justCapturedNeed: extracted.justCapturedNeed,
                justCapturedLocation: extracted.justCapturedLocation,
                justCapturedDate: extracted.justCapturedDate,
                wantsAppointmentNow: extracted.wantsAppointmentNow,
                justCapturedBilling: extracted.justCapturedBilling,
                humanHandoffNow: extracted.humanHandoffNow,
                isClosingNegative: extracted.isClosingNegative,
                wantsCheaperOptions: extracted.wantsCheaperOptions,
                isReturningClient: returningProfile.isReturningClient,
            });
        }

        // Prevent sending exact duplicate reply back-to-back
        const lastBotMsg = recentMessages.find((m) => m.direction === 'OUTBOUND' && m.status !== 'FAILED');
        if (lastBotMsg && lastBotMsg.body && lastBotMsg.body.trim() === botReply.trim()) {
            botReply = composeDeterministicSpecialistReply({
                contactName,
                currentMessage: `${messageText} ${state.preferredOptionHint || ''}`,
                state: { ...state, processExplained: true, availabilityExplained: true },
                nextTurn,
                products: dbProducts,
                deviation: effectiveDeviation,
                justCapturedNeed: false,
                justCapturedLocation: extracted.justCapturedLocation,
                justCapturedDate: extracted.justCapturedDate,
                wantsAppointmentNow: !isRecruitmentFlow,
                justCapturedBilling: extracted.justCapturedBilling,
                humanHandoffNow: extracted.humanHandoffNow,
                isClosingNegative: extracted.isClosingNegative,
                wantsCheaperOptions: extracted.wantsCheaperOptions,
                isReturningClient: returningProfile.isReturningClient,
            });
        }

        // 5. Persist updated session state, CRM lead profile & real dashboard hot-lead alerts
        const updatedState: SalesSessionState = {
            ...state,
            turnCount: nextTurn,
            processExplained:
                state.processExplained ||
                /proceso|1\)|1️⃣/i.test(botReply),
            availabilityExplained:
                state.availabilityExplained ||
                /disponible|bajo pedido/i.test(botReply),
            lastReplySignature: botReply.slice(0, 80),
            updatedAt: Date.now(),
        };

        const alertReason: 'ASESOR_SOLICITADO' | 'PROFORMA_LISTA' | 'CITA_CONCRETADA' | null =
            state.humanHandoffRequested
                ? 'ASESOR_SOLICITADO'
                : extracted.justCapturedBilling && state.cedulaRuc
                ? 'PROFORMA_LISTA'
                : state.appointmentStage === 'CONFIRMED_FOR_HUMAN'
                ? 'CITA_CONCRETADA'
                : null;

        await Promise.all([
            saveBotSessionState(conversationId, noteId, updatedState),
            syncQualifiedLeadToCrm({ whatsappId, contactName, state: updatedState }),
            ...(alertReason
                ? [
                      notifyTeamHotLead({
                          conversationId,
                          contactName,
                          whatsappId,
                          reason: alertReason,
                          state: updatedState,
                      }),
                  ]
                : []),
        ]);

        // Attach official image when product/ad topic is captured or user asks for a photo, with safe text fallback
        const cleanLow = stripMetaPrefix(messageText).toLowerCase();
        const pautaInfo = extractPautaFromMessage(messageText);
        const detectedAsset =
            !isRecruitmentFlow && effectiveDeviation.type === 'NONE'
                ? detectArticleAndCategory({
                      headline: pautaInfo?.headline,
                      body: pautaInfo?.body,
                      messagesText: `${cleanLow} ${extracted.justCapturedNeed ? state.need || '' : ''}`,
                  })
                : { id: undefined, imagePath: undefined };
        const targetImagePath = detectedAsset.imagePath || null;
        const alreadySentImageInChat = recentMessages.some((m) => m.direction === 'OUTBOUND' && m.mediaUrl === targetImagePath);
        const shouldSendImage = Boolean(
            nextTurn <= 4 &&
                targetImagePath &&
                (!alreadySentImageInChat || /foto|imagen|mu[eé]strame/i.test(cleanLow)) &&
                (extracted.justCapturedNeed || /foto|imagen|mu[eé]strame/i.test(cleanLow)) &&
                [
                    'cercos-electricos',
                    'camaras-hogar',
                    'camaras-exterior',
                    'portero-multifuncion',
                    'videoporteros-citofonia',
                    'barreras-ditec',
                    'antenas-antihurto',
                    'consolas-gaming',
                    'smartphones-computacion',
                    'generadores-energia',
                    'luminarias-iluminacion',
                    'cargadores-wallbox-ev',
                    'scooters-electricos',
                    'mantenimiento-generadores',
                    'torniquetes-acceso',
                    'importacion-repuestos',
                    'desarrollo-sistemas-ia',
                ].includes(detectedAsset.id || '')
        );

        try {
            let sentType = 'text';
            let sentMediaUrl: string | null = null;

            if (shouldSendImage && targetImagePath && botReply.length <= 950) {
                try {
                    await sendWhatsAppMedia(whatsappId, targetImagePath, 'image', botReply);
                    sentType = 'image';
                    sentMediaUrl = targetImagePath;
                } catch (mediaErr: any) {
                    console.warn('[SALES_BOT_MEDIA_FALLBACK_TO_TEXT]', mediaErr?.message || mediaErr);
                    await sendWhatsAppMessage(whatsappId, botReply);
                }
            } else {
                await sendWhatsAppMessage(whatsappId, botReply);
            }

            await prisma.wAMessage.create({
                data: {
                    conversationId,
                    whatsappMessageId: `bot-${Date.now()}`,
                    direction: 'OUTBOUND',
                    type: sentType,
                    mediaUrl: sentMediaUrl,
                    body: botReply,
                    status: 'SENT',
                    senderId: BOT_SENDER_ID,
                },
            });

            // Auto-handoff to human advisor after Turn 20, explicit advisor request (with need), ready SRI billing data, or >4 spam strikes
            const shouldFreezeToHuman =
                nextTurn >= MAX_BOT_ITERATIONS ||
                state.offTopicStrikes >= 4 ||
                state.humanHandoffRequested ||
                Boolean(extracted.justCapturedBilling && state.cedulaRuc && state.need && state.location);
            await prisma.wAConversation.update({
                where: { id: conversationId },
                data: {
                    updatedAt: new Date(),
                    lastMessageAt: new Date(),
                    ...(shouldFreezeToHuman ? { status: 'MANUAL' } : {}),
                },
            }).catch(() => {});

            console.log(
                `[SALES_SPECIALIST_OK] ${whatsappId} | Turn ${nextTurn}/${MAX_BOT_ITERATIONS} | Slot=${nextSlot} | Need="${state.need || '-'}" | Loc="${state.location || '-'}"`
            );
        } catch (sendErr: any) {
            const errMsg = sendErr?.response?.data?.error?.message || sendErr?.message || 'Error al entregar por WhatsApp';
            console.error(`[SALES_BOT_SEND_FAILED] ${whatsappId}:`, errMsg);

            await prisma.wAMessage.create({
                data: {
                    conversationId,
                    whatsappMessageId: `bot-failed-${Date.now()}`,
                    direction: 'OUTBOUND',
                    type: shouldSendImage ? 'image' : 'text',
                    mediaUrl: shouldSendImage ? targetImagePath : null,
                    body: botReply,
                    status: 'FAILED',
                    errorMessage: formatRetryMetadata(0, Date.now() + 15000, errMsg),
                    senderId: BOT_SENDER_ID,
                },
            }).catch(() => {});
        }

        return botReply;
    } catch (error: any) {
        console.error('[SALES_BOT_CRITICAL_ERR]', error?.response?.data || error?.message);
        try {
            const emergencyReply =
                '¡Hola! Gracias por escribir a *ATOMIC Solutions Ecuador*. Cuéntanos *exactamente qué equipo o solución necesitas*, compártenos tu *ubicación* (recuerda que la *visita presencial dentro de Quito es GRATIS*) y si tienes una *fecha destinada*, para asesorarte mejor y confirmar disponibilidad inmediata o bajo pedido inmediato.';
            await sendWhatsAppMessage(whatsappId, emergencyReply);
            await prisma.wAMessage.create({
                data: {
                    conversationId,
                    whatsappMessageId: `bot-emergency-${Date.now()}`,
                    direction: 'OUTBOUND',
                    type: 'text',
                    body: emergencyReply,
                    status: 'SENT',
                    senderId: `${BOT_SENDER_ID}_FALLBACK`,
                },
            });
            return emergencyReply;
        } catch {
            return null;
        }
    }
}
