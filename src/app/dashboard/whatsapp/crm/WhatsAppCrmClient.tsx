"use client"

import { useState, useEffect, useCallback, useRef } from "react"
import { useSession } from "next-auth/react"
import {
    MessageSquare, Send, Search, User, Phone, CheckCheck,
    Sparkles, Plus, ExternalLink, ShieldCheck, Tag, RefreshCw, ChevronLeft,
    Settings, Image as ImageIcon, ShoppingBag, Download, Check, Save, X, Globe, Mail, MapPin,
    Volume2, Mic, Film, FileText, Megaphone, Eye, Key, AlertCircle, Copy, Paperclip, Loader2,
    UserCheck, UserPlus, Lock, Users, Filter, CheckCircle2, Flame, Bot, Zap, Bell, Camera, Upload, Palette, Trash2, RotateCcw, Smile,
    Menu, PanelLeftClose, PanelLeftOpen, ChevronDown, GripVertical
} from "lucide-react"
import { hasCrmAccess } from "@/lib/auth/crmAccess"
import { CRM_AREA_CATEGORIES, CRM_AREA_CATEGORY_MAP, classifyChatByArea, CrmAreaCategoryId } from "@/lib/whatsapp/crmCategories"
import ClientCardModal from "@/components/crm/ClientCardModal"
import ChatChecklistModal from "@/components/crm/ChatChecklistModal"

interface ReferralData {
    sourceUrl?: string
    sourceType?: string
    sourceId?: string
    headline?: string
    body?: string
    mediaType?: string
    imageUrl?: string
    videoUrl?: string
    thumbnailUrl?: string
    ctwaClid?: string
}

interface MessageItem {
    id: string
    text: string
    sender: "me" | "them"
    time: string
    type: string
    mediaUrl?: string | null
    referral?: ReferralData | null
    status?: string
    errorMessage?: string | null
    createdAt?: string
}

interface Chat {
    id: string
    name: string
    phone: string
    lastMessage: string
    time: string
    lastActivityAt?: string
    botSummary?: string
    presentationSlug?: string | null
    tagNames?: string[]
    areaCategory?: CrmAreaCategoryId | null
    unread: number
    status: string
    isFromAd?: boolean
    adHeadline?: string
    isBotActive?: boolean
    hasFailedMessage?: boolean
    failedMessage?: {
        id: string
        body: string
        errorMessage?: string | null
        createdAt?: string
    } | null
    ownerId?: string | null
    ownerName?: string | null
    profilePic?: string | null
    messages: MessageItem[]
}

function formatPhoneNumber(phone: string = ''): string {
    const clean = phone.replace(/\D/g, '');
    if (!clean) return phone;
    if (clean.startsWith('593') && clean.length === 12) {
        return `+593 ${clean.slice(3, 5)} ${clean.slice(5, 8)} ${clean.slice(8)}`;
    }
    if (clean.startsWith('09') && clean.length === 10) {
        return `+593 ${clean.slice(1, 3)} ${clean.slice(3, 6)} ${clean.slice(6)}`;
    }
    if (clean.length > 8) {
        return `+${clean.slice(0, 3)} ${clean.slice(3, 6)} ${clean.slice(6)}`;
    }
    return clean ? `+${clean}` : phone;
}

const WA_DOODLE_DARK_BG = `url("data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='280' height='280' viewBox='0 0 280 280' fill='none' stroke='%238696a0' stroke-width='1.2' stroke-opacity='0.065' stroke-linecap='round' stroke-linejoin='round'><path d='M28 40c8-10 24-4 22 9-1 9-12 14-20 9l-8 3 3-8c-2-4-1-9 3-13z'/><circle cx='115' cy='46' r='11'/><path d='M110 46l3 3 7-7'/><rect x='185' y='30' width='22' height='32' rx='4'/><line x1='193' y1='57' x2='199' y2='57'/><path d='M248 56c-6-6-6-15 0-21 5 2 9 7 9 13s-4 11-9 8z'/><path d='M55 118l14-14 8 8-14 14-11 3 3-11z'/><path d='M132 108c4-5 12-5 16 0 3 4 2 10-2 14l-14 12-14-12c-4-4-5-10-2-14 4-5 12-5 16 0z'/><circle cx='215' cy='118' r='13'/><circle cx='210' cy='115' r='1.5'/><circle cx='220' cy='115' r='1.5'/><path d='M209 122c3 3 9 3 12 0'/><path d='M32 195h26l-4 18H36l-4-18z'/><path d='M39 195v-4a6 6 0 0 1 12 0v4'/><path d='M115 190l18 9-18 9 4-9-4-9z'/><path d='M188 184a12 12 0 1 1-9 18l-7 2 2-7a12 12 0 0 1 14-13z'/><path d='M242 190l7-7a5 5 0 0 1 7 7l-11 11a3 3 0 0 1-4-4l9-9'/><circle cx='60' cy='252' r='10'/><path d='M60 246v6l4 2'/><path d='M145 244l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1 3-6z'/><path d='M218 242h20v16l-6-4h-14v-12z'/></svg>`
)}")`;

const WA_DOODLE_LIGHT_BG = `url("data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='280' height='280' viewBox='0 0 280 280' fill='none' stroke='%2354656f' stroke-width='1.2' stroke-opacity='0.09' stroke-linecap='round' stroke-linejoin='round'><path d='M28 40c8-10 24-4 22 9-1 9-12 14-20 9l-8 3 3-8c-2-4-1-9 3-13z'/><circle cx='115' cy='46' r='11'/><path d='M110 46l3 3 7-7'/><rect x='185' y='30' width='22' height='32' rx='4'/><line x1='193' y1='57' x2='199' y2='57'/><path d='M248 56c-6-6-6-15 0-21 5 2 9 7 9 13s-4 11-9 8z'/><path d='M55 118l14-14 8 8-14 14-11 3 3-11z'/><path d='M132 108c4-5 12-5 16 0 3 4 2 10-2 14l-14 12-14-12c-4-4-5-10-2-14 4-5 12-5 16 0z'/><circle cx='215' cy='118' r='13'/><circle cx='210' cy='115' r='1.5'/><circle cx='220' cy='115' r='1.5'/><path d='M209 122c3 3 9 3 12 0'/><path d='M32 195h26l-4 18H36l-4-18z'/><path d='M39 195v-4a6 6 0 0 1 12 0v4'/><path d='M115 190l18 9-18 9 4-9-4-9z'/><path d='M188 184a12 12 0 1 1-9 18l-7 2 2-7a12 12 0 0 1 14-13z'/><path d='M242 190l7-7a5 5 0 0 1 7 7l-11 11a3 3 0 0 1-4-4l9-9'/><circle cx='60' cy='252' r='10'/><path d='M60 246v6l4 2'/><path d='M145 244l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1 3-6z'/><path d='M218 242h20v16l-6-4h-14v-12z'/></svg>`
)}")`;

function WhatsAppLogoIcon({ className = "w-6 h-6" }: { className?: string }) {
    return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
            <path
                fill="#25D366"
                d="M24 4C12.95 4 4 12.95 4 24c0 3.53.92 6.84 2.53 9.72L4 44l10.56-2.48A19.9 19.9 0 0 0 24 44c11.05 0 20-8.95 20-20S35.05 4 24 4z"
            />
            <path
                fill="#FFFFFF"
                d="M34.26 29.59c-.56-.28-3.32-1.64-3.83-1.82-.51-.19-.89-.28-1.26.28-.38.56-1.45 1.82-1.78 2.2-.33.38-.65.42-1.21.14-.56-.28-2.36-.87-4.5-2.78-1.66-1.48-2.79-3.31-3.12-3.87-.33-.56-.03-.86.25-1.14.25-.25.56-.65.84-.98.28-.33.37-.56.56-.93.19-.38.09-.7-.05-.98-.14-.28-1.26-3.04-1.73-4.16-.45-1.09-.91-.94-1.26-.96-.33-.02-.7-.02-1.07-.02-.38 0-.98.14-1.49.7-.51.56-1.96 1.92-1.96 4.68s2.01 5.42 2.29 5.8c.28.37 3.95 6.03 9.57 8.46 1.34.58 2.38.92 3.19 1.18 1.34.43 2.56.37 3.53.22 1.08-.16 3.32-1.36 3.79-2.67.47-1.31.47-2.43.33-2.67-.14-.24-.52-.38-1.08-.66z"
            />
        </svg>
    );
}

function getChatFullText(chat: Chat): string {
    return [
        chat.lastMessage || '',
        chat.adHeadline || '',
        ...chat.messages.map(m => m.text || '')
    ].join(' ').toLowerCase();
}

// 1. ¿El último mensaje es del cliente y aún no ha sido respondido?
function isUnanswered(chat: Chat): boolean {
    if (!chat.messages || chat.messages.length === 0) return true;
    const lastMsg = chat.messages[chat.messages.length - 1];
    return lastMsg.sender === 'them';
}

// 2. ¿Alta intención de compra? (Precios, cotización, proforma, comprar, datos de cuenta, envío)
function hasHighPurchaseIntent(chat: Chat): boolean {
    const text = getChatFullText(chat);
    return /(cu[aá]nto cuesta|precio|precios|proforma|cotiza|cotizaci[oó]n|quiero comprar|disponible|stock|d[oó]nde est[aá]n|cuenta bancaria|transferencia|env[ií]o a domicilio|quiero uno|me interesa comprar|hacen env[ií]os|costo|valor)/i.test(text);
}

const THIRTY_DAYS_MS = 30 * 24 * 60 * 60 * 1000;

function getChatActivityTimestamp(chat: Chat): number {
    if (chat.lastActivityAt) {
        const ts = new Date(chat.lastActivityAt).getTime();
        if (!Number.isNaN(ts)) return ts;
    }
    const lastMsg = chat.messages && chat.messages.length > 0 ? chat.messages[chat.messages.length - 1] : null;
    if (lastMsg?.createdAt) {
        const ts = new Date(lastMsg.createdAt).getTime();
        if (!Number.isNaN(ts)) return ts;
    }
    return Date.now();
}

function isChatInLast30Days(chat: Chat, nowMs: number): boolean {
    return getChatActivityTimestamp(chat) >= nowMs - THIRTY_DAYS_MS;
}

function getRetargetingDates(chat: Chat): string[] {
    const tags = chat.tagNames || [];
    return tags
        .map((t) => {
            const m = /^RETARGETING:(\d{4}-\d{2}-\d{2})$/.exec(t);
            return m ? m[1] : null;
        })
        .filter((d): d is string => Boolean(d))
        .sort((a, b) => b.localeCompare(a));
}

function isRetargetingChat(chat: Chat): boolean {
    return Boolean(chat.tagNames?.some((t) => t === 'RETARGETING' || t.startsWith('RETARGETING:')));
}

// 3. Categoría temática canónica (Áreas / Presentación de Áreas + Empleo + Técnico)
function categorizarChat(chat: Chat): CrmAreaCategoryId | null {
    if (chat.areaCategory !== undefined) {
        return chat.areaCategory;
    }
    const adSourceIds = chat.messages
        .map(m => m.referral?.sourceId)
        .filter((s): s is string => Boolean(s));
    const referralTexts = chat.messages
        .map(m => [m.referral?.headline || '', m.referral?.body || ''].join(' '))
        .join(' ');
    return classifyChatByArea({
        status: chat.status,
        adHeadline: [chat.adHeadline || '', referralTexts].join(' ').trim(),
        botSummary: chat.botSummary,
        presentationSlug: chat.presentationSlug,
        tagNames: chat.tagNames,
        adSourceIds,
        inboundText: chat.messages.filter(m => m.sender === 'them').map(m => m.text || '').join(' '),
        rawText: [chat.lastMessage || '', ...chat.messages.map(m => m.text || '')].join(' '),
    });
}

function parseMessageBody(rawBody: string = '', rawMediaUrl?: string | null, rawType: string = 'text') {
    let cleanText = rawBody || '';
    let referral: ReferralData | null = null;
    let type = rawType || 'text';

    // 1. Extract [PAUTA_META:...]
    if (cleanText.includes('[PAUTA_META:')) {
        const match = cleanText.match(/\[PAUTA_META:([\s\S]*?)\]\n?/);
        if (match && match[1]) {
            try {
                referral = JSON.parse(match[1]);
                cleanText = cleanText.replace(match[0], '').trim();
            } catch (e) {
                // Ignore JSON parse error
            }
        }
    }

    // 2. Extract raw JSON if stored directly
    if (!referral && cleanText.startsWith('{') && cleanText.endsWith('}')) {
        try {
            const parsed = JSON.parse(cleanText);
            if (parsed.headline || parsed.sourceUrl || parsed.sourceType || parsed.imageUrl || parsed.thumbnailUrl || parsed.source_url) {
                referral = parsed;
                cleanText = parsed.body || parsed.headline || '';
            }
        } catch (e) {}
    }

    // Normalize referral keys (snake_case -> camelCase)
    if (referral) {
        if ((referral as any).image_url && !referral.imageUrl) referral.imageUrl = (referral as any).image_url;
        if ((referral as any).thumbnail_url && !referral.thumbnailUrl) referral.thumbnailUrl = (referral as any).thumbnail_url;
        if ((referral as any).source_url && !referral.sourceUrl) referral.sourceUrl = (referral as any).source_url;
        if ((referral as any).source_type && !referral.sourceType) referral.sourceType = (referral as any).source_type;
        if ((referral as any).source_id && !referral.sourceId) referral.sourceId = (referral as any).source_id;
        if ((referral as any).ctwa_clid && !referral.ctwaClid) referral.ctwaClid = (referral as any).ctwa_clid;
    }

    // 3. Normalize unsupported or empty text
    if (type === 'unsupported' || cleanText === '[Mensaje unsupported]' || cleanText.includes('[Mensaje unsupported]')) {
        cleanText = cleanText.replace(/\[Mensaje unsupported\]/g, '').trim();
        if (!cleanText) {
            cleanText = '📢 Mensaje interactivo / Botón de anuncio publicitario';
        }
    }

    // 4. If message originated from an ad referral and cleanText is blank, supply descriptive text
    if (referral && !cleanText) {
        cleanText = referral.headline
            ? `📢 Lead de Pauta: ${referral.headline}`
            : '📢 Lead originado de Pauta de Meta';
    }

    // 5. Default fallback if body is completely empty and no media
    if (!cleanText && !rawMediaUrl && !referral) {
        cleanText = '👋 Cliente inició la conversación';
    }

    return { cleanText, referral, mediaUrl: rawMediaUrl, type };
}

export default function WhatsAppCrmClient({ isAdmin = false }: { isAdmin?: boolean } = {}) {
    const { data: session } = useSession()
    const [chats, setChats] = useState<Chat[]>([])
    const [activeChatId, setActiveChatId] = useState<string>("")
    const [inputText, setInputText] = useState("")
    const [searchQuery, setSearchQuery] = useState("")
    const [loading, setLoading] = useState(true)

    // Auto-scroll refs
    const messagesEndRef = useRef<HTMLDivElement>(null)
    const messagesContainerRef = useRef<HTMLDivElement>(null)
    const prevMessagesCountRef = useRef<number>(0)
    const hasInteractedRef = useRef<boolean>(false)
    const userClosedChatRef = useRef<boolean>(false)

    // Silent CRM Security Audit (copy button, manual phone selection copy, wa.me & tel clicks)
    const lastBtnCopyAtRef = useRef<number>(0)
    const activeChatIdRef = useRef<string>("")
    const chatsRef = useRef<Chat[]>([])
    activeChatIdRef.current = activeChatId
    chatsRef.current = chats

    const [isAuditModalOpen, setIsAuditModalOpen] = useState(false)
    const [isClientCardOpen, setIsClientCardOpen] = useState(false)
    const [isChatChecklistOpen, setIsChatChecklistOpen] = useState(false)
    const [chatChecklistBadge, setChatChecklistBadge] = useState<{ convId: string; done: number; total: number } | null>(null)
    const isFetchingConvsRef = useRef(false)
    const [convsError, setConvsError] = useState<string | null>(null)
    const [messagesLoading, setMessagesLoading] = useState(false)
    const [messagesError, setMessagesError] = useState<string | null>(null)
    const fullMsgsByConvRef = useRef<Record<string, MessageItem[]>>({})
    const [auditLoading, setAuditLoading] = useState(false)
    const [auditData, setAuditData] = useState<{
        days: number;
        totalEvents: number;
        summaryByUser: Array<{
            userEmail: string;
            userName: string;
            userRole: string;
            totalEvents: number;
            uniquePhones: number;
            byEvent: Record<string, number>;
            lastEventAt: string;
        }>;
        events: Array<{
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
        }>;
    } | null>(null)
    const [auditFilterEmail, setAuditFilterEmail] = useState<string>("")

    const logCrmAudit = useCallback((
        event: 'COPY_PHONE_BUTTON' | 'COPY_PHONE_SELECT' | 'OPEN_WA_LINK' | 'CLICK_TEL_LINK',
        meta?: { conversationId?: string; contactName?: string; phone?: string; copiedText?: string }
    ) => {
        try {
            const payload = JSON.stringify({
                event,
                conversationId: meta?.conversationId || '',
                contactName: meta?.contactName || '',
                phone: meta?.phone || '',
                copiedText: meta?.copiedText || '',
            })
            if (typeof navigator !== 'undefined' && typeof navigator.sendBeacon === 'function') {
                const blob = new Blob([payload], { type: 'application/json' })
                const ok = navigator.sendBeacon('/api/whatsapp/crm-audit', blob)
                if (ok) return
            }
            fetch('/api/whatsapp/crm-audit', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: payload,
                keepalive: true,
            }).catch(() => {})
        } catch {
            // Silent fail: never interrupt CRM workflow
        }
    }, [])

    const fetchCrmAudit = useCallback(async (days = 14) => {
        if (!isAdmin) return
        setAuditLoading(true)
        try {
            const res = await fetch(`/api/whatsapp/crm-audit?days=${days}`, { cache: 'no-store' })
            if (res.ok) {
                const data = await res.json()
                setAuditData(data)
            }
        } catch {
            // ignore
        } finally {
            setAuditLoading(false)
        }
    }, [isAdmin])

    useEffect(() => {
        const onCopy = () => {
            try {
                // Skip duplicate right after clicking the explicit Copy Phone button
                if (Date.now() - lastBtnCopyAtRef.current < 450) return
                const sel = typeof window !== 'undefined' ? (window.getSelection()?.toString() || '').trim() : ''
                if (!sel) return
                const digits = sel.replace(/\D/g, '')
                // Trigger whenever copied selection looks like a phone number (>= 7 digits)
                if (digits.length < 7) return
                const phoneMatch = sel.match(/(?:\+?\d[\d\s\-().]{6,}\d)/)
                const extractedPhone = phoneMatch ? phoneMatch[0].replace(/\D/g, '') : digits.slice(0, 15)
                const currentActive = chatsRef.current.find(c => c.id === activeChatIdRef.current)
                const tail = extractedPhone.slice(-9)
                const matchedChat = chatsRef.current.find(c => c.phone.replace(/\D/g, '').includes(tail)) || currentActive
                logCrmAudit('COPY_PHONE_SELECT', {
                    conversationId: matchedChat?.id || '',
                    contactName: matchedChat?.name || '',
                    phone: extractedPhone || matchedChat?.phone || '',
                    copiedText: sel.slice(0, 140),
                })
            } catch {
                // silent
            }
        }
        document.addEventListener('copy', onCopy)
        return () => document.removeEventListener('copy', onCopy)
    }, [logCrmAudit])

    // Synthesized Sound Alerts via Web Audio API (Zero external assets needed)
    const playIncomingSound = useCallback(() => {
        try {
            const AudioCtx = window.AudioContext || (window as any).webkitAudioContext
            if (!AudioCtx) return
            const ctx = new AudioCtx()
            if (ctx.state === 'suspended') {
                ctx.resume().catch(() => {})
            }

            const now = ctx.currentTime
            // Tone 1
            const osc1 = ctx.createOscillator()
            const gain1 = ctx.createGain()
            osc1.type = 'sine'
            osc1.frequency.setValueAtTime(587.33, now) // D5
            osc1.frequency.exponentialRampToValueAtTime(880, now + 0.12) // A5
            gain1.gain.setValueAtTime(0.15, now)
            gain1.gain.exponentialRampToValueAtTime(0.001, now + 0.25)
            osc1.connect(gain1)
            gain1.connect(ctx.destination)
            osc1.start(now)
            osc1.stop(now + 0.25)

            // Tone 2 (pleasant bell chime)
            const osc2 = ctx.createOscillator()
            const gain2 = ctx.createGain()
            osc2.type = 'sine'
            osc2.frequency.setValueAtTime(1174.66, now + 0.1) // D6
            gain2.gain.setValueAtTime(0.12, now + 0.1)
            gain2.gain.exponentialRampToValueAtTime(0.0001, now + 0.35)
            osc2.connect(gain2)
            gain2.connect(ctx.destination)
            osc2.start(now + 0.1)
            osc2.stop(now + 0.35)
        } catch (e) {
            // Audio context not allowed until user interacts
        }
    }, [])

    const playOutgoingSound = useCallback(() => {
        try {
            const AudioCtx = window.AudioContext || (window as any).webkitAudioContext
            if (!AudioCtx) return
            const ctx = new AudioCtx()
            if (ctx.state === 'suspended') {
                ctx.resume().catch(() => {})
            }

            const now = ctx.currentTime
            const osc = ctx.createOscillator()
            const gain = ctx.createGain()
            osc.type = 'triangle'
            osc.frequency.setValueAtTime(440, now) // A4
            osc.frequency.exponentialRampToValueAtTime(880, now + 0.15) // A5
            gain.gain.setValueAtTime(0.12, now)
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18)
            osc.connect(gain)
            gain.connect(ctx.destination)
            osc.start(now)
            osc.stop(now + 0.18)
        } catch (e) {
            // Audio context
        }
    }, [])

    // Track user gesture to permit Web Audio autoplay
    useEffect(() => {
        const unlockAudio = () => {
            hasInteractedRef.current = true
            window.removeEventListener('click', unlockAudio)
            window.removeEventListener('keydown', unlockAudio)
        }
        window.addEventListener('click', unlockAudio)
        window.addEventListener('keydown', unlockAudio)
        return () => {
            window.removeEventListener('click', unlockAudio)
            window.removeEventListener('keydown', unlockAudio)
        }
    }, [])

    // 🎨 Sistema de Temas Visuales: Sincronizado GLOBALMENTE con todo el ERP Atomic
    type CrmThemeId = 'whatsapp-dark' | 'whatsapp-light' | 'cyber-emerald' | 'midnight-sapphire' | 'deep-slate' | 'amethyst-glass';
    const CRM_TO_ERP_THEME: Record<CrmThemeId, string> = {
        'whatsapp-dark': 'whatsapp-dark',
        'whatsapp-light': 'whatsapp-light',
        'cyber-emerald': 'emerald-matrix',
        'midnight-sapphire': 'cyber-neon',
        'deep-slate': 'oled-black',
        'amethyst-glass': 'midnight-purple',
    };
    const ERP_TO_CRM_THEME: Record<string, CrmThemeId> = {
        'whatsapp-dark': 'whatsapp-dark',
        'whatsapp-light': 'whatsapp-light',
        'ticketmaster-white': 'whatsapp-light',
        'blanco-tomate': 'whatsapp-light',
        'white': 'whatsapp-light',
        'emerald-matrix': 'cyber-emerald',
        'cyber-neon': 'midnight-sapphire',
        'oled-black': 'deep-slate',
        'midnight-purple': 'amethyst-glass',
    };

    const [crmTheme, setCrmTheme] = useState<CrmThemeId>('whatsapp-dark');
    const [themeMenuOpen, setThemeMenuOpen] = useState(false);
    const [isEmojiBarOpen, setIsEmojiBarOpen] = useState(false);

    // 📐 Límites redimensionables (estilo WhatsApp Business Desktop) + menú hamburguesa de chats
    const workspaceRef = useRef<HTMLDivElement | null>(null);
    const chatsDropdownRef = useRef<HTMLDivElement | null>(null);
    const [chatListWidth, setChatListWidth] = useState<number>(380);
    const [isChatListCollapsed, setIsChatListCollapsed] = useState<boolean>(false);
    const [chatWindowMaxWidth, setChatWindowMaxWidth] = useState<number | null>(null);
    const [activeResize, setActiveResize] = useState<'list' | 'chat' | null>(null);
    const [chatsDropdownOpen, setChatsDropdownOpen] = useState<boolean>(false);
    const [quickChatSearch, setQuickChatSearch] = useState<string>('');

    const applyGlobalTheme = useCallback((th: CrmThemeId, emitEvent = true) => {
        const erpTheme = CRM_TO_ERP_THEME[th] || 'whatsapp-dark';
        try {
            localStorage.setItem('atomic_crm_theme_v2', th);
            localStorage.setItem('atomic_theme', erpTheme);
        } catch (_) {}
        if (typeof document !== 'undefined') {
            document.documentElement.setAttribute('data-theme', erpTheme);
        }
        if (emitEvent && typeof window !== 'undefined') {
            window.dispatchEvent(new CustomEvent('theme-changed', { detail: erpTheme }));
        }
    }, []);

    useEffect(() => {
        try {
            const savedCrm = localStorage.getItem('atomic_crm_theme_v2') as CrmThemeId;
            const savedErp = localStorage.getItem('atomic_theme');
            let initial: CrmThemeId = 'whatsapp-dark';
            if (savedCrm && Object.prototype.hasOwnProperty.call(CRM_TO_ERP_THEME, savedCrm)) {
                initial = savedCrm;
            } else if (savedErp && ERP_TO_CRM_THEME[savedErp]) {
                initial = ERP_TO_CRM_THEME[savedErp];
            }
            setCrmTheme(initial);
            applyGlobalTheme(initial, true);

            const savedListW = Number(localStorage.getItem('atomic_crm_list_width') || '');
            if (Number.isFinite(savedListW) && savedListW >= 240 && savedListW <= 760) {
                setChatListWidth(savedListW);
            }
            if (localStorage.getItem('atomic_crm_list_collapsed') === '1') {
                setIsChatListCollapsed(true);
            }
            const savedChatW = Number(localStorage.getItem('atomic_crm_chat_width') || '');
            if (Number.isFinite(savedChatW) && savedChatW >= 460 && savedChatW <= 2600) {
                setChatWindowMaxWidth(savedChatW);
            }
        } catch (_) {}

        const onExternalTheme = (e: any) => {
            const nextErp = String(e?.detail || '');
            const mapped = ERP_TO_CRM_THEME[nextErp];
            if (mapped) setCrmTheme(mapped);
        };
        window.addEventListener('theme-changed', onExternalTheme);
        return () => window.removeEventListener('theme-changed', onExternalTheme);
    }, [applyGlobalTheme]);

    const handleChangeTheme = (th: CrmThemeId) => {
        setCrmTheme(th);
        applyGlobalTheme(th, true);
    };

    const toggleChatListCollapsed = useCallback(() => {
        setIsChatListCollapsed((prev) => {
            const next = !prev;
            try { localStorage.setItem('atomic_crm_list_collapsed', next ? '1' : '0'); } catch (_) {}
            return next;
        });
    }, []);

    // Pointer drag handlers for resizable chat list & chat window boundaries (accounts for html zoom: 0.75)
    const startResize = useCallback((target: 'list' | 'chat', e: React.MouseEvent) => {
        e.preventDefault();
        const startX = e.clientX;
        const startListW = chatListWidth;
        const containerRect = workspaceRef.current?.getBoundingClientRect();
        const zoom = (typeof window !== 'undefined' ? parseFloat(getComputedStyle(document.documentElement).zoom) : 1) || 1;
        const logicalContainerW = containerRect ? containerRect.width / zoom : 1400;
        const currentChatW = chatWindowMaxWidth ?? Math.max(520, logicalContainerW - (isChatListCollapsed ? 0 : chatListWidth));

        setActiveResize(target);
        document.body.style.cursor = 'col-resize';
        document.body.style.userSelect = 'none';

        const onMove = (ev: MouseEvent) => {
            const dx = (ev.clientX - startX) / zoom;
            if (target === 'list') {
                const maxW = Math.max(420, Math.min(760, Math.floor(logicalContainerW * 0.6)));
                const nextW = Math.round(Math.max(240, Math.min(maxW, startListW + dx)));
                setChatListWidth(nextW);
                try { localStorage.setItem('atomic_crm_list_width', String(nextW)); } catch (_) {}
            } else {
                const availableW = Math.max(480, logicalContainerW - (isChatListCollapsed ? 0 : chatListWidth));
                const nextChatW = Math.round(Math.max(460, Math.min(availableW, currentChatW + dx)));
                if (nextChatW >= availableW - 14) {
                    setChatWindowMaxWidth(null);
                    try { localStorage.removeItem('atomic_crm_chat_width'); } catch (_) {}
                } else {
                    setChatWindowMaxWidth(nextChatW);
                    try { localStorage.setItem('atomic_crm_chat_width', String(nextChatW)); } catch (_) {}
                }
            }
        };

        const onUp = () => {
            setActiveResize(null);
            document.body.style.cursor = '';
            document.body.style.userSelect = '';
            window.removeEventListener('mousemove', onMove);
            window.removeEventListener('mouseup', onUp);
        };

        window.addEventListener('mousemove', onMove);
        window.addEventListener('mouseup', onUp);
    }, [chatListWidth, chatWindowMaxWidth, isChatListCollapsed]);

    // Close direct chats dropdown on outside click or Escape
    useEffect(() => {
        if (!chatsDropdownOpen) return;
        const onDocClick = (e: MouseEvent) => {
            if (chatsDropdownRef.current && !chatsDropdownRef.current.contains(e.target as Node)) {
                setChatsDropdownOpen(false);
            }
        };
        const onEsc = (e: KeyboardEvent) => {
            if (e.key === 'Escape') setChatsDropdownOpen(false);
        };
        document.addEventListener('mousedown', onDocClick);
        window.addEventListener('keydown', onEsc);
        return () => {
            document.removeEventListener('mousedown', onDocClick);
            window.removeEventListener('keydown', onEsc);
        };
    }, [chatsDropdownOpen]);

    // Diccionario de configuración visual de temas
    const THEMES_CONFIG: Record<CrmThemeId, {
        name: string;
        tag: string;
        dot: string;
        isLight?: boolean;
        bgRoot: string;
        headerBg: string;
        sidebarBg: string;
        tabsBg: string;
        tabActive: string;
        tabInactive: string;
        searchBg: string;
        chatCardActive: string;
        chatCardHover: string;
        chatMainBg: string;
        chatHeaderBg: string;
        messageIn: string;
        messageOut: string;
        bubbleOutHex: string;
        bubbleInHex: string;
        textPrimary: string;
        textSecondary: string;
        rowDivider: string;
        accentColor: string;
        inputBarBg: string;
        inputFieldBg: string;
    }> = {
        'whatsapp-dark': {
            name: 'WhatsApp Oscuro',
            tag: 'Oficial Web 2026',
            dot: 'bg-[#00a884]',
            isLight: false,
            bgRoot: 'bg-[#111b21]',
            headerBg: 'bg-[#202c33] border-[#222e35]',
            sidebarBg: 'bg-[#111b21] border-[#222e35]',
            tabsBg: 'bg-[#111b21] border-[#222e35]',
            tabActive: 'bg-[#0a332c] text-[#00a884] font-semibold',
            tabInactive: 'bg-[#202c33] text-[#8696a0] hover:text-[#e9edef] hover:bg-[#2a3942]',
            searchBg: 'bg-[#202c33] border-transparent focus-within:bg-[#202c33]',
            chatCardActive: 'bg-[#2a3942]',
            chatCardHover: 'hover:bg-[#202c33]',
            chatMainBg: 'bg-[#0b141a]',
            chatHeaderBg: 'bg-[#202c33] border-[#222e35]',
            messageIn: 'bg-[#202c33] text-[#e9edef] shadow-[0_1px_0.5px_rgba(11,20,26,0.2)]',
            messageOut: 'bg-[#005c4b] text-[#e9edef] shadow-[0_1px_0.5px_rgba(11,20,26,0.2)]',
            bubbleOutHex: '#005c4b',
            bubbleInHex: '#202c33',
            textPrimary: 'text-[#e9edef]',
            textSecondary: 'text-[#8696a0]',
            rowDivider: 'border-[#222e35]',
            accentColor: '#00a884',
            inputBarBg: 'bg-[#202c33] border-[#222e35]',
            inputFieldBg: 'bg-[#2a3942] text-[#e9edef] placeholder-[#8696a0]'
        },
        'whatsapp-light': {
            name: 'WhatsApp Claro',
            tag: 'Clásico Beige / Blanco',
            dot: 'bg-[#25d366]',
            isLight: true,
            bgRoot: 'bg-[#f0f2f5]',
            headerBg: 'bg-[#f0f2f5] border-[#d1d7db]',
            sidebarBg: 'bg-white border-[#e9edef]',
            tabsBg: 'bg-white border-[#e9edef]',
            tabActive: 'bg-[#e7fce3] text-[#008069] font-semibold',
            tabInactive: 'bg-[#f0f2f5] text-[#54656f] hover:bg-[#e9edef] hover:text-[#111b21]',
            searchBg: 'bg-[#f0f2f5] border-transparent focus-within:bg-[#f0f2f5]',
            chatCardActive: 'bg-[#f0f2f5]',
            chatCardHover: 'hover:bg-[#f5f6f6]',
            chatMainBg: 'bg-[#efeae2]',
            chatHeaderBg: 'bg-[#f0f2f5] border-[#d1d7db]',
            messageIn: 'bg-white text-[#111b21] shadow-[0_1px_0.5px_rgba(11,20,26,0.13)]',
            messageOut: 'bg-[#d9fdd3] text-[#111b21] shadow-[0_1px_0.5px_rgba(11,20,26,0.13)]',
            bubbleOutHex: '#d9fdd3',
            bubbleInHex: '#ffffff',
            textPrimary: 'text-[#111b21]',
            textSecondary: 'text-[#667781]',
            rowDivider: 'border-[#e9edef]',
            accentColor: '#008069',
            inputBarBg: 'bg-[#f0f2f5] border-[#d1d7db]',
            inputFieldBg: 'bg-white text-[#111b21] placeholder-[#667781]'
        },
        'cyber-emerald': {
            name: 'Cyber Emerald',
            tag: 'Moda Neo-Tech',
            dot: 'bg-emerald-400',
            bgRoot: 'bg-[#060b10]',
            headerBg: 'bg-[#0b151f]/95 border-emerald-500/15',
            sidebarBg: 'bg-[#081018]/90 border-emerald-500/10',
            tabsBg: 'bg-[#070e16]/80 border-emerald-500/10',
            tabActive: 'bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-black shadow-lg shadow-emerald-500/25',
            tabInactive: 'bg-slate-900/60 text-slate-300 hover:text-white hover:bg-slate-800/80 border border-slate-800/60',
            searchBg: 'bg-slate-900/70 border-slate-800 focus-within:border-emerald-500/50',
            chatCardActive: 'bg-[#10232c]',
            chatCardHover: 'hover:bg-slate-900/50',
            chatMainBg: 'bg-[#060b10]',
            chatHeaderBg: 'bg-[#0b151f]/95 border-emerald-500/15 shadow-sm',
            messageIn: 'bg-[#0e1b26] text-[#e9edef] shadow-sm',
            messageOut: 'bg-[#005c4b] text-[#e9edef] shadow-md',
            bubbleOutHex: '#005c4b',
            bubbleInHex: '#0e1b26',
            textPrimary: 'text-slate-100',
            textSecondary: 'text-slate-400',
            rowDivider: 'border-slate-800/60',
            accentColor: '#10b981',
            inputBarBg: 'bg-[#0b151f]/95 border-emerald-500/15',
            inputFieldBg: 'bg-slate-900/90 text-white placeholder-slate-400'
        },
        'midnight-sapphire': {
            name: 'Midnight Sapphire',
            tag: 'Deep Blue SaaS',
            dot: 'bg-cyan-400',
            bgRoot: 'bg-[#050b16]',
            headerBg: 'bg-[#081326]/95 border-cyan-500/20',
            sidebarBg: 'bg-[#071020]/90 border-cyan-500/15',
            tabsBg: 'bg-[#060d1a]/80 border-cyan-500/10',
            tabActive: 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-black shadow-lg shadow-cyan-500/25',
            tabInactive: 'bg-slate-900/60 text-slate-300 hover:text-white hover:bg-slate-800/80 border border-slate-800/60',
            searchBg: 'bg-slate-900/70 border-slate-800 focus-within:border-cyan-500/50',
            chatCardActive: 'bg-[#0f223d]',
            chatCardHover: 'hover:bg-slate-900/50',
            chatMainBg: 'bg-[#050b16]',
            chatHeaderBg: 'bg-[#081326]/95 border-cyan-500/20 shadow-sm',
            messageIn: 'bg-[#0c1b33] text-[#e9edef] shadow-sm',
            messageOut: 'bg-[#0e4f70] text-[#e9edef] shadow-md',
            bubbleOutHex: '#0e4f70',
            bubbleInHex: '#0c1b33',
            textPrimary: 'text-slate-100',
            textSecondary: 'text-slate-400',
            rowDivider: 'border-slate-800/60',
            accentColor: '#06b6d4',
            inputBarBg: 'bg-[#081326]/95 border-cyan-500/20',
            inputFieldBg: 'bg-slate-900/90 text-white placeholder-slate-400'
        },
        'deep-slate': {
            name: 'Obsidian Minimal',
            tag: 'Minimalista Studio',
            dot: 'bg-slate-300',
            bgRoot: 'bg-[#090b0e]',
            headerBg: 'bg-[#111419]/95 border-slate-800',
            sidebarBg: 'bg-[#0d1014]/90 border-slate-800/80',
            tabsBg: 'bg-[#0a0c0f]/80 border-slate-800/60',
            tabActive: 'bg-slate-100 text-slate-950 font-black shadow-md',
            tabInactive: 'bg-slate-900/60 text-slate-300 hover:text-white hover:bg-slate-800/80 border border-slate-800/60',
            searchBg: 'bg-slate-900/70 border-slate-800 focus-within:border-slate-500',
            chatCardActive: 'bg-[#1f242c]',
            chatCardHover: 'hover:bg-slate-800/30',
            chatMainBg: 'bg-[#090b0e]',
            chatHeaderBg: 'bg-[#111419]/95 border-slate-800 shadow-sm',
            messageIn: 'bg-[#161a20] text-[#e9edef] shadow-sm',
            messageOut: 'bg-[#2b333f] text-[#e9edef] shadow-md',
            bubbleOutHex: '#2b333f',
            bubbleInHex: '#161a20',
            textPrimary: 'text-slate-100',
            textSecondary: 'text-slate-400',
            rowDivider: 'border-slate-800/60',
            accentColor: '#cbd5e1',
            inputBarBg: 'bg-[#111419]/95 border-slate-800',
            inputFieldBg: 'bg-slate-900/90 text-white placeholder-slate-400'
        },
        'amethyst-glass': {
            name: 'Neon Amethyst',
            tag: 'Gamer / Discord VIP',
            dot: 'bg-fuchsia-400',
            bgRoot: 'bg-[#090611]',
            headerBg: 'bg-[#120a22]/95 border-fuchsia-500/20',
            sidebarBg: 'bg-[#0d071a]/90 border-fuchsia-500/15',
            tabsBg: 'bg-[#0a0515]/80 border-fuchsia-500/10',
            tabActive: 'bg-gradient-to-r from-fuchsia-500 to-indigo-600 text-white font-black shadow-lg shadow-fuchsia-500/25',
            tabInactive: 'bg-slate-900/60 text-slate-300 hover:text-white hover:bg-slate-800/80 border border-slate-800/60',
            searchBg: 'bg-slate-900/70 border-slate-800 focus-within:border-fuchsia-500/50',
            chatCardActive: 'bg-[#22133e]',
            chatCardHover: 'hover:bg-slate-900/50',
            chatMainBg: 'bg-[#090611]',
            chatHeaderBg: 'bg-[#120a22]/95 border-fuchsia-500/20 shadow-sm',
            messageIn: 'bg-[#1a0f30] text-[#e9edef] shadow-sm',
            messageOut: 'bg-[#581c87] text-[#e9edef] shadow-md',
            bubbleOutHex: '#581c87',
            bubbleInHex: '#1a0f30',
            textPrimary: 'text-slate-100',
            textSecondary: 'text-slate-400',
            rowDivider: 'border-slate-800/60',
            accentColor: '#d946ef',
            inputBarBg: 'bg-[#120a22]/95 border-fuchsia-500/20',
            inputFieldBg: 'bg-slate-900/90 text-white placeholder-slate-400'
        }
    };

    const currentTheme = THEMES_CONFIG[crmTheme] || THEMES_CONFIG['whatsapp-dark'];
    const isLightTheme = Boolean(currentTheme.isLight);

    // Papelera & Métrica 30 días State
    const [trashCount, setTrashCount] = useState<number>(0);
    const [messages30dCount, setMessages30dCount] = useState<number>(0);

    // Envío Masivo & Generador IA de Plantillas Meta
    const [isBroadcastModalOpen, setIsBroadcastModalOpen] = useState(false);
    const [broadcastTab, setBroadcastTab] = useState<'BROADCAST' | 'AI_OPTIMIZER'>('BROADCAST');
    const [broadcastData, setBroadcastData] = useState<any>(null);
    const [broadcastLoading, setBroadcastLoading] = useState(false);
    const [selectedBroadcastSegment, setSelectedBroadcastSegment] = useState<string>('ALL');
    const [selectedBroadcastTemplateId, setSelectedBroadcastTemplateId] = useState<string>('videoportero');
    const [customBroadcastBody, setCustomBroadcastBody] = useState<string>('');
    const [isSendingBroadcast, setIsSendingBroadcast] = useState(false);
    const [broadcastResult, setBroadcastResult] = useState<any>(null);

    // AI Meta Template Optimizer State
    const [aiPromptText, setAiPromptText] = useState<string>('');
    const [aiCategory, setAiCategory] = useState<'MARKETING' | 'UTILITY'>('MARKETING');
    const [isOptimizingTemplate, setIsOptimizingTemplate] = useState(false);
    const [optimizedTemplateResult, setOptimizedTemplateResult] = useState<any>(null);

    // CRM Tabs Filter: Actual (último mes), Histórico (>1 mes hacia atrás) y vistas operativas
    type CrmTabType = 'ACTUAL' | 'HISTORICAL' | 'UNANSWERED' | 'HOT_LEADS' | 'MY_LEADS' | 'ALL_WHATSAPP' | 'PAUTAS' | 'RETARGETINGS' | 'FAILED' | 'AUTO_REGISTER' | 'TRASH';
    const [activeCrmTab, setActiveCrmTab] = useState<CrmTabType>('ALL_WHATSAPP')
    const [selectedRetargetingDate, setSelectedRetargetingDate] = useState<string>('ALL')

    type CrmCategoryType = 'all' | CrmAreaCategoryId;
    const [activeCategory, setActiveCategory] = useState<CrmCategoryType>('all')
    const [systemAdvisors, setSystemAdvisors] = useState<any[]>([])

    // Ref para el buscador de atajo rápido con "/"
    const searchInputRef = useRef<HTMLInputElement>(null)

    // Touch Swipe Gestures en Móvil para retroceder
    const touchStartXRef = useRef<number | null>(null)
    const touchStartYRef = useRef<number | null>(null)

    // Intelligent Retry & Resuscitate State
    const [isRetrying, setIsRetrying] = useState(false)
    const [retrySuccessMsg, setRetrySuccessMsg] = useState<string | null>(null)
    const [copiedPhone, setCopiedPhone] = useState(false)
    const [deletingMsgId, setDeletingMsgId] = useState<string | null>(null)
    const [isClearingMessages, setIsClearingMessages] = useState(false)
    const [autoRetryCountdown, setAutoRetryCountdown] = useState<number>(15)
    const isRetryingRef = useRef(false)
    isRetryingRef.current = isRetrying

    // Papelera Handlers
    const handleTrashChat = async (convId?: string) => {
        const id = convId || activeChat?.id;
        if (!id) return;
        if (!confirm('¿Mover este chat a la papelera? No recibirá mensajes automáticos del bot mientras esté allí.')) return;
        try {
            const res = await fetch('/api/whatsapp/conversations', {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ conversationId: id, action: 'trash' })
            });
            if (res.ok) {
                setActiveChatId('');
                await fetchConversations();
            } else {
                const err = await res.json();
                alert(`Error: ${err.error || 'No se pudo mover a papelera'}`);
            }
        } catch (e: any) {
            alert(`Error: ${e.message}`);
        }
    };

    const handleRestoreChat = async (convId?: string) => {
        const id = convId || activeChat?.id;
        if (!id) return;
        try {
            const res = await fetch('/api/whatsapp/conversations', {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ conversationId: id, action: 'restore' })
            });
            if (res.ok) {
                await fetchConversations();
                alert('Chat restaurado a la bandeja activa.');
            } else {
                const err = await res.json();
                alert(`Error: ${err.error || 'No se pudo restaurar'}`);
            }
        } catch (e: any) {
            alert(`Error: ${e.message}`);
        }
    };

    const handlePermanentDeleteChat = async (convId?: string) => {
        const id = convId || activeChat?.id;
        if (!id) return;
        if (!confirm('⚠️ ¿ELIMINAR DEFINITIVAMENTE este chat y todos sus mensajes? Esta acción NO se puede deshacer.')) return;
        try {
            const res = await fetch(`/api/whatsapp/conversations?id=${id}`, {
                method: 'DELETE'
            });
            if (res.ok) {
                setActiveChatId('');
                await fetchConversations();
                alert('Chat eliminado permanentemente.');
            } else {
                const err = await res.json();
                alert(`Error: ${err.error || 'No se pudo eliminar'}`);
            }
        } catch (e: any) {
            alert(`Error: ${e.message}`);
        }
    };

    const handleEmptyTrash = async () => {
        if (!confirm('⚠️ ¿Estás seguro de VACIAR LA PAPELERA COMPLETAMENTE? Se eliminarán todos los chats y mensajes en ella.')) return;
        try {
            const res = await fetch('/api/whatsapp/conversations?emptyTrash=true', {
                method: 'DELETE'
            });
            if (res.ok) {
                setActiveChatId('');
                await fetchConversations();
                alert('Papelera vaciada con éxito.');
            } else {
                const err = await res.json();
                alert(`Error: ${err.error || 'No se pudo vaciar la papelera'}`);
            }
        } catch (e: any) {
            alert(`Error: ${e.message}`);
        }
    };

    const handleDeleteMessage = async (messageId: string) => {
        if (!messageId || deletingMsgId) return;
        if (!confirm('¿Eliminar este mensaje del CRM? Esta acción no se puede deshacer.')) return;
        setDeletingMsgId(messageId);
        try {
            const res = await fetch(`/api/whatsapp/messages?id=${encodeURIComponent(messageId)}`, {
                method: 'DELETE'
            });
            if (res.ok) {
                setChats(prev => prev.map(c => {
                    if (c.id !== activeChat?.id) return c;
                    const remaining = c.messages.filter(m => m.id !== messageId);
                    const last = remaining[remaining.length - 1];
                    const failed = remaining.find(m => m.status === 'FAILED');
                    return {
                        ...c,
                        messages: remaining,
                        lastMessage: last ? (last.text || 'Mensaje') : 'Sin mensajes',
                        time: last ? last.time : c.time,
                        hasFailedMessage: Boolean(failed),
                        failedMessage: failed ? { id: failed.id, body: failed.text, errorMessage: failed.errorMessage } : null
                    };
                }));
            } else {
                const err = await res.json().catch(() => ({}));
                alert(`Error: ${err.error || 'No se pudo eliminar el mensaje'}`);
            }
        } catch (e: any) {
            alert(`Error: ${e.message}`);
        } finally {
            setDeletingMsgId(null);
        }
    };

    const handleClearChatMessages = async (convId?: string) => {
        const id = convId || activeChat?.id;
        if (!id || isClearingMessages) return;
        if (!confirm('⚠️ ¿Vaciar TODOS los mensajes de este chat? El contacto permanecerá guardado en tu CRM.')) return;
        setIsClearingMessages(true);
        try {
            const res = await fetch(`/api/whatsapp/messages?conversationId=${encodeURIComponent(id)}&clearAll=true`, {
                method: 'DELETE'
            });
            if (res.ok) {
                setChats(prev => prev.map(c => {
                    if (c.id !== id) return c;
                    return {
                        ...c,
                        messages: [],
                        lastMessage: 'Sin mensajes',
                        hasFailedMessage: false,
                        failedMessage: null
                    };
                }));
            } else {
                const err = await res.json().catch(() => ({}));
                alert(`Error: ${err.error || 'No se pudieron eliminar los mensajes'}`);
            }
        } catch (e: any) {
            alert(`Error: ${e.message}`);
        } finally {
            setIsClearingMessages(false);
        }
    };

    // Broadcast Handlers
    const fetchBroadcastData = async () => {
        setBroadcastLoading(true);
        try {
            const res = await fetch('/api/whatsapp/broadcast');
            if (res.ok) {
                const data = await res.json();
                setBroadcastData(data);
                if (data.trashCount !== undefined) setTrashCount(data.trashCount);
                if (data.templates && data.templates.length > 0 && !customBroadcastBody) {
                    setCustomBroadcastBody(data.templates[0].body);
                    setSelectedBroadcastTemplateId(data.templates[0].id);
                }
            }
        } catch (e) {
            console.error('Error fetching broadcast data:', e);
        } finally {
            setBroadcastLoading(false);
        }
    };

    const handleOptimizeTemplateWithAI = async () => {
        if (!aiPromptText.trim()) {
            alert('Por favor escribe un borrador o idea de tu mensaje para que la IA lo optimice.');
            return;
        }
        setIsOptimizingTemplate(true);
        setOptimizedTemplateResult(null);
        try {
            const res = await fetch('/api/whatsapp/templates/optimize', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    promptText: aiPromptText,
                    category: aiCategory
                })
            });
            const data = await res.json();
            if (res.ok && data.success) {
                setOptimizedTemplateResult(data);
            } else {
                alert(`Error: ${data.error || 'No se pudo optimizar la plantilla'}`);
            }
        } catch (e: any) {
            alert(`Error de conexión: ${e.message}`);
        } finally {
            setIsOptimizingTemplate(false);
        }
    };

    const handleApplyOptimizedTemplateToBroadcast = () => {
        if (!optimizedTemplateResult) return;
        setCustomBroadcastBody(optimizedTemplateResult.body);
        setBroadcastTab('BROADCAST');
        alert('✨ Plantilla aprobada por IA aplicada a la ventana de Envío Masivo.');
    };

    const handleSendBroadcast = async () => {
        if (!customBroadcastBody.trim()) {
            alert('Debes redactar o seleccionar una plantilla para el envío.');
            return;
        }
        const recipientCount = broadcastData?.segments?.[selectedBroadcastSegment] ?? broadcastData?.totalEligible ?? 0;
        const estimatedBudget = (recipientCount * (broadcastData?.metaPricePerMessageUsd || 0.038)).toFixed(2);

        if (!confirm(`📢 CONFIRMACIÓN DE ENVÍO MASIVO:

• Destinatarios: ${recipientCount} contactos (${selectedBroadcastSegment})
• Presupuesto Estimado Meta: ~${estimatedBudget} USD

¿Deseas iniciar el envío masivo en este momento?`)) {
            return;
        }

        setIsSendingBroadcast(true);
        setBroadcastResult(null);
        try {
            const res = await fetch('/api/whatsapp/broadcast', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    templateId: selectedBroadcastTemplateId,
                    customBody: customBroadcastBody,
                    segment: selectedBroadcastSegment,
                    confirmed: true
                })
            });
            const data = await res.json();
            if (res.ok && data.success) {
                setBroadcastResult(data);
                await fetchConversations();
            } else {
                alert(`⚠️ Error en el envío: ${data.error || data.message || 'Error desconocido'}`);
            }
        } catch (e: any) {
            alert(`Error: ${e.message}`);
        } finally {
            setIsSendingBroadcast(false);
        }
    };

    // Re-engagement & Apology State
    const [isReengageModalOpen, setIsReengageModalOpen] = useState(false)
    const [reengageLoading, setReengageLoading] = useState(false)
    const [reengageSending, setReengageSending] = useState(false)
    const [reengageData, setReengageData] = useState<{
        clientFirstName: string;
        detectedArticle: string;
        suggestedImage?: string;
        messageText: string;
    } | null>(null)
    const [reengageCustomText, setReengageCustomText] = useState("")
    const [reengageIncludeImage, setReengageIncludeImage] = useState(true)

    // Karen Agent Modal & Live State
    const [karenModalOpen, setKarenModalOpen] = useState(false)
    const [karenAuditData, setKarenAuditData] = useState<any>(null)
    const [karenLoading, setKarenLoading] = useState(false)
    const [karenChatInput, setKarenChatInput] = useState("")
    const [karenChatLog, setKarenChatLog] = useState<Array<{ sender: 'karen' | 'user'; text: string }>>([
        { sender: 'karen', text: '¡Hola Juan! Soy Karen, Jefa de Mensajería y Auditoría de ATOMIC. Estoy monitoreando todos los chats en tiempo real. ¿En qué te puedo asesorar hoy?' }
    ])

    const fetchKarenAudit = useCallback(async () => {
        try {
            const res = await fetch('/api/karen/audit')
            if (res.ok) {
                const data = await res.json()
                setKarenAuditData(data)
            }
        } catch (_) {}
    }, [])

    useEffect(() => {
        fetchKarenAudit()
        const interval = setInterval(() => {
            if (typeof document === 'undefined' || !document.hidden) {
                fetchKarenAudit()
            }
        }, 45000)
        return () => clearInterval(interval)
    }, [fetchKarenAudit])

    const handleKarenCommand = async (commandText: string) => {
        if (!commandText.trim()) return
        const text = commandText.trim()
        setKarenChatLog(prev => [...prev, { sender: 'user', text }])
        setKarenChatInput("")
        setKarenLoading(true)
        try {
            const res = await fetch('/api/karen/command', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ command: text })
            })
            const data = await res.json()
            if (data.reply) {
                setKarenChatLog(prev => [...prev, { sender: 'karen', text: data.reply }])
            }
            fetchKarenAudit()
        } catch (err: any) {
            setKarenChatLog(prev => [...prev, { sender: 'karen', text: 'Error de conexión al consultar con Karen.' }])
        } finally {
            setKarenLoading(false)
        }
    }

    const handleSetKarenMode = async (mode: 'AUTOMATIC' | 'MANUAL' | 'AWAITING_APPROVAL') => {
        try {
            const res = await fetch('/api/karen/command', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ mode })
            })
            if (res.ok) {
                fetchKarenAudit()
            }
        } catch (_) {}
    }

    // Roles permitted to assign leads: Administrativos, Coordinación, Kevin y usuarios con acceso CRM (ej. Mariela Becerra)
    const userRole = (session?.user as any)?.role?.toUpperCase() || ''
    const userArea = ((session?.user as any)?.area || '').toUpperCase()
    const canAssignLeads =
        hasCrmAccess(session?.user as any) ||
        userRole.includes('JEFE_TECNICO') ||
        userRole.includes('JEFE TECNICO') ||
        userRole.includes('TECHNICAL_CHIEF') ||
        userRole.includes('TALLER') ||
        userArea.includes('SUPERVIS') ||
        userArea.includes('COORD') ||
        userArea.includes('TECNIC')

    // Advisor Assignment State
    const [assignModalOpen, setAssignModalOpen] = useState(false)
    const [chatToAssign, setChatToAssign] = useState<Chat | null>(null)
    const [advisorInput, setAdvisorInput] = useState("")
    const [assigningLoading, setAssigningLoading] = useState(false)

    // Media Zoom / Lightbox State
    const [previewImageUrl, setPreviewImageUrl] = useState<string | null>(null)
    const [previewVideoUrl, setPreviewVideoUrl] = useState<string | null>(null)
    const [failedMedia, setFailedMedia] = useState<Record<string, boolean>>({})

    // Media Outbound Attachment State
    const fileInputRef = useRef<HTMLInputElement>(null)
    const [pendingAttachment, setPendingAttachment] = useState<{
        url: string;
        mediaType: 'image' | 'audio' | 'video' | 'document';
        filename: string;
        size?: number;
    } | null>(null)
    const [isUploadingAttachment, setIsUploadingAttachment] = useState(false)

    // WhatsApp Settings & Profile Modal State
    const [isSettingsModalOpen, setIsSettingsModalOpen] = useState(false)
    const [activeSettingsTab, setActiveSettingsTab] = useState<'profile' | 'credentials' | 'catalog' | 'manual'>('credentials')
    const [settingsSaving, setSettingsSaving] = useState(false)
    const [settingsMessage, setSettingsMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null)

    // WhatsApp Commerce & Catalog State
    const [catalogSettings, setCatalogSettings] = useState<{
        isCatalogVisible: boolean;
        isCartEnabled: boolean;
        catalogId: string;
        totalProducts: number;
        feedUrl: string;
        metaError: string | null;
        linkedCatalogs: any[];
    }>({
        isCatalogVisible: true,
        isCartEnabled: true,
        catalogId: '',
        totalProducts: 0,
        feedUrl: 'https://atomiccotizador.shop/api/whatsapp/catalog?format=csv',
        metaError: null,
        linkedCatalogs: []
    })
    const [catalogLoading, setCatalogLoading] = useState(false)
    const [sendingCatalog, setSendingCatalog] = useState(false)

    const fetchCatalogSettings = async () => {
        try {
            setCatalogLoading(true)
            const res = await fetch('/api/whatsapp/commerce')
            if (res.ok) {
                const data = await res.json()
                setCatalogSettings({
                    isCatalogVisible: data.isCatalogVisible ?? true,
                    isCartEnabled: data.isCartEnabled ?? true,
                    catalogId: data.catalogId || '',
                    totalProducts: data.totalProducts || 0,
                    feedUrl: data.feedUrl || 'https://atomiccotizador.shop/api/whatsapp/catalog?format=csv',
                    metaError: data.metaError || null,
                    linkedCatalogs: data.linkedCatalogs || []
                })
            }
        } catch (_) {}
        finally {
            setCatalogLoading(false)
        }
    }

    const handleSaveCatalogSettings = async (e?: React.FormEvent) => {
        if (e) e.preventDefault()
        setSettingsSaving(true)
        setSettingsMessage(null)
        try {
            const res = await fetch('/api/whatsapp/commerce', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    isCatalogVisible: catalogSettings.isCatalogVisible,
                    isCartEnabled: catalogSettings.isCartEnabled,
                    catalogId: catalogSettings.catalogId
                })
            })
            const data = await res.json()
            if (res.ok && data.success) {
                setSettingsMessage({
                    type: 'success',
                    text: '¡Ajustes de catálogo y carrito actualizados con éxito en Meta WhatsApp Cloud API!'
                })
                fetchCatalogSettings()
            } else {
                setSettingsMessage({
                    type: 'error',
                    text: data.error || 'Error al actualizar catálogo en Meta'
                })
            }
        } catch (err: any) {
            setSettingsMessage({ type: 'error', text: err.message || 'Error de conexión' })
        } finally {
            setSettingsSaving(false)
        }
    }

    const handleSendCatalogToClient = async () => {
        if (!activeChat) return
        if (!confirm(`¿Deseas enviar el Catálogo Oficial interactivo a ${activeChat.name}?`)) return
        setSendingCatalog(true)
        try {
            const res = await fetch('/api/whatsapp/catalog/send', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    conversationId: activeChat.id,
                    phone: activeChat.phone
                })
            })
            const data = await res.json()
            if (res.ok && data.success) {
                playOutgoingSound()
                fetchConversations()
            } else {
                alert(`⚠️ Error enviando catálogo: ${data.error || 'Verifica que la cuenta de WhatsApp tenga un catálogo conectado en Meta.'}`)
            }
        } catch (err: any) {
            alert(`⚠️ Error de red: ${err.message}`)
        } finally {
            setSendingCatalog(false)
        }
    }

    // Credentials State
    const [credPhoneId, setCredPhoneId] = useState('')
    const [credToken, setCredToken] = useState('')
    const [credStatus, setCredStatus] = useState<'IDLE' | 'TESTING' | 'SUCCESS' | 'ERROR'>('IDLE')
    const [credTestResult, setCredTestResult] = useState<string | null>(null)

    // Credentials Protection (Contraseña Maestra 123456)
    const [isCredentialsUnlocked, setIsCredentialsUnlocked] = useState(false)
    const [credentialsPinInput, setCredentialsPinInput] = useState('')
    const [credentialsPinError, setCredentialsPinError] = useState(false)

    const [profileData, setProfileData] = useState({
        about: 'Tecnología, Industria y Hogar',
        description: 'Importación y Comercialización de Equipos Tecnológicos, Industriales y de Hogar.',
        email: 'ventas@atomic.com.ec',
        websites: 'https://atomiccotizador.shop/web',
        address: 'Quito, Ecuador',
        profile_picture_url: ''
    })
    const [avatarKey, setAvatarKey] = useState(Date.now())
    const [photoPreview, setPhotoPreview] = useState<string | null>(null)
    const [photoBase64, setPhotoBase64] = useState<string | null>(null)
    const photoFileInputRef = useRef<HTMLInputElement>(null)

    const handlePhotoFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        if (file.size > 5 * 1024 * 1024) {
            alert('⚠️ La imagen seleccionada no debe superar los 5MB.');
            return;
        }

        const reader = new FileReader();
        reader.onloadend = () => {
            const base64 = reader.result as string;
            setPhotoPreview(base64);
            setPhotoBase64(base64);
        };
        reader.readAsDataURL(file);
    };

    const [isSyncingPhoto, setIsSyncingPhoto] = useState(false);

    const handleSyncMetaPhoto = async () => {
        setIsSyncingPhoto(true);
        setSettingsMessage(null);
        try {
            const res = await fetch('/api/whatsapp/profile/sync', { method: 'POST' });
            const data = await res.json();
            if (res.ok && data.success) {
                setSettingsMessage({
                    type: 'success',
                    text: data.message || '¡Foto de perfil sincronizada con éxito en Meta WhatsApp Cloud API!'
                });
                setAvatarKey(Date.now());
                if (data.updatedProfile?.profile_picture_url) {
                    setProfileData(prev => ({ ...prev, profile_picture_url: data.updatedProfile.profile_picture_url }));
                }
            } else {
                setSettingsMessage({
                    type: 'error',
                    text: data.error || 'Error al sincronizar foto con Meta Cloud API'
                });
            }
        } catch (err: any) {
            setSettingsMessage({ type: 'error', text: err.message || 'Error de conexión con el servidor' });
        } finally {
            setIsSyncingPhoto(false);
        }
    };

    const fetchWithTimeoutRetry = useCallback(async (
        url: string,
        timeoutMs = 15000,
        retries = 2
    ): Promise<Response> => {
        let lastErr: any = null;
        for (let attempt = 0; attempt <= retries; attempt++) {
            const ctrl = new AbortController();
            const timer = setTimeout(() => ctrl.abort(), timeoutMs);
            try {
                const res = await fetch(url, { signal: ctrl.signal, cache: 'no-store' });
                clearTimeout(timer);
                if ([502, 503, 504].includes(res.status) && attempt < retries) {
                    await new Promise((r) => setTimeout(r, 1500 * (attempt + 1)));
                    continue;
                }
                return res;
            } catch (err: any) {
                clearTimeout(timer);
                lastErr = err;
                if (attempt < retries) {
                    await new Promise((r) => setTimeout(r, 1500 * (attempt + 1)));
                    continue;
                }
            }
        }
        throw lastErr || new Error('Timeout de red');
    }, []);

    const fetchConversations = useCallback(async () => {
        if (isFetchingConvsRef.current) return;
        isFetchingConvsRef.current = true;
        try {
            const url = activeCrmTab === 'TRASH' ? '/api/whatsapp/conversations?status=TRASH' : '/api/whatsapp/conversations';
            const res = await fetchWithTimeoutRetry(url, 18000, 2);
            if (!res.ok) {
                if ([502, 503, 504].includes(res.status) && chatsRef.current.length > 0) {
                    // Transient gateway hiccup — keep existing loaded chats silently
                    return;
                }
                const errText = await res.text().catch(() => '');
                setConvsError(`Error cargando chats (HTTP ${res.status})${errText ? ': ' + errText.slice(0, 90) : ''}`);
                return;
            }
            setConvsError(null);
            const tHeader = res.headers.get('X-Trash-Count');
            if (tHeader !== null) setTrashCount(parseInt(tHeader, 10) || 0);
            const m30Header = res.headers.get('X-Messages-30d-Count');
            if (m30Header !== null) {
                setMessages30dCount(parseInt(m30Header, 10) || 0);
            }
            const data = await res.json();
            if (Array.isArray(data)) {
                const formattedChats: Chat[] = data
                    .filter((conv: any) => {
                        const rawId = (conv.contact?.whatsappId || '').replace(/\D/g, '');
                        return !rawId.endsWith('969043453');
                    })
                    .map((conv: any) => {
                        const rawMessages = conv.messages || [];
                        let isFromAd = conv.status === 'LEAD_PAUTA' || Boolean(conv.isFromAd);
                        let adHeadline = conv.adHeadline || '';

                        const parsedMessages: MessageItem[] = rawMessages.map((m: any) => {
                            const { cleanText, referral, mediaUrl, type } = parseMessageBody(m.body, m.mediaUrl, m.type);
                            if (referral) {
                                isFromAd = true;
                                if (referral.headline) adHeadline = referral.headline;
                            }
                            return {
                                id: m.id,
                                text: cleanText,
                                sender: m.direction === 'OUTBOUND' ? 'me' : 'them',
                                time: new Date(m.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                                type: type || 'text',
                                mediaUrl: mediaUrl,
                                referral: referral,
                                status: m.status,
                                errorMessage: m.errorMessage || null,
                                createdAt: m.createdAt
                            };
                        }).reverse();

                        // Merge with full lazy-loaded messages if already opened so sidebar refresh never shrinks or truncates active chat
                        const cachedFull = fullMsgsByConvRef.current[conv.id];
                        let mergedMessages = parsedMessages;
                        if (cachedFull && cachedFull.length > 0) {
                            const mapById = new Map<string, MessageItem>();
                            for (const pm of cachedFull) mapById.set(pm.id, pm);
                            for (const pm of parsedMessages) {
                                const existing = mapById.get(pm.id);
                                if (!existing) {
                                    mapById.set(pm.id, pm);
                                } else if (pm.status !== existing.status || pm.errorMessage !== existing.errorMessage) {
                                    mapById.set(pm.id, { ...existing, status: pm.status, errorMessage: pm.errorMessage });
                                }
                            }
                            mergedMessages = Array.from(mapById.values()).sort((a, b) =>
                                String(a.createdAt || '').localeCompare(String(b.createdAt || ''))
                            );
                        }

                        const lastMsg = rawMessages[0];
                        const lastParsed = lastMsg ? parseMessageBody(lastMsg.body, lastMsg.mediaUrl, lastMsg.type) : null;

                        let lastMessageDisplay = 'Sin mensajes';
                        if (lastParsed) {
                            if (lastParsed.type === 'image') lastMessageDisplay = '📷 Imagen' + (lastParsed.cleanText ? ': ' + lastParsed.cleanText : '');
                            else if (lastParsed.type === 'audio') lastMessageDisplay = '🎤 Nota de voz';
                            else if (lastParsed.type === 'video') lastMessageDisplay = '🎬 Video';
                            else if (lastParsed.type === 'document') lastMessageDisplay = '📄 Documento';
                            else if (lastParsed.referral) lastMessageDisplay = `📢 Pauta: ${lastParsed.referral.headline || 'Anuncio Meta'}`;
                            else lastMessageDisplay = lastParsed.cleanText || 'Mensaje';
                        }

                        const hasFailedMessage = Boolean(conv.hasFailedMessage) || mergedMessages.some(m => m.status === 'FAILED');

                        return {
                            id: conv.id,
                            name: conv.contact?.name || conv.contact?.whatsappId || 'Cliente WhatsApp',
                            phone: conv.contact?.whatsappId || '',
                            lastMessage: lastMessageDisplay,
                            time: lastMsg ? new Date(lastMsg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '',
                            lastActivityAt: conv.lastActivityAt || conv.lastMessageAt || lastMsg?.createdAt || conv.updatedAt || conv.createdAt,
                            botSummary: conv.botSummary || '',
                            presentationSlug: conv.presentationSlug || null,
                            tagNames: Array.isArray(conv.tagNames) ? conv.tagNames : [],
                            areaCategory: conv.areaCategory ?? null,
                            unread: 0,
                            status: conv.status || 'NEW',
                            isFromAd: isFromAd || conv.status === 'LEAD_PAUTA',
                            adHeadline: adHeadline,
                            isBotActive: typeof conv.isBotActive === 'boolean' ? conv.isBotActive : conv.status !== 'MANUAL',
                            hasFailedMessage: hasFailedMessage,
                            failedMessage: conv.failedMessage || (hasFailedMessage ? mergedMessages.find(m => m.status === 'FAILED') : null),
                            ownerId: conv.ownerId || conv.owner?.id || null,
                            ownerName: conv.owner?.name || null,
                            profilePic: conv.contact?.profilePic || null,
                            messages: mergedMessages
                        };
                    });

                setChats(formattedChats);
                if (formattedChats.length > 0 && !activeChatIdRef.current && !userClosedChatRef.current && window.innerWidth >= 768) {
                    setActiveChatId(formattedChats[0].id);
                }
            }
        } catch (e: any) {
            console.error('Error fetching conversations:', e);
            if (chatsRef.current.length === 0) {
                setConvsError(`Sin conexión con chats: ${e?.name === 'AbortError' ? 'el servidor está despertando (intenta nuevamente)' : (e?.message || 'error de red')}`);
            }
        } finally {
            isFetchingConvsRef.current = false;
            setLoading(false);
        }
    }, [activeCrmTab, fetchWithTimeoutRetry]);

    const fetchWhatsAppProfile = async () => {
        try {
            const res = await fetch('/api/whatsapp/profile');
            if (res.ok) {
                const data = await res.json();
                if (data.profile) {
                    setProfileData({
                        about: data.profile.about || 'Tecnología, Industria y Hogar',
                        description: data.profile.description || 'Importación y Comercialización de Equipos Tecnológicos, Industriales y de Hogar.',
                        email: data.profile.email || 'ventas@atomic.com.ec',
                        websites: Array.isArray(data.profile.websites) ? data.profile.websites.join(', ') : (data.profile.websites || 'https://atomiccotizador.shop/web'),
                        address: data.profile.address || 'Quito, Ecuador',
                        profile_picture_url: data.profile.profile_picture_url || ''
                    });
                }
            }
        } catch (e) {
            console.error('Error fetching profile:', e);
        }
    };

    const fetchCredentials = async () => {
        try {
            const res = await fetch('/api/whatsapp/config');
            if (res.ok) {
                const settings = await res.json();
                if (Array.isArray(settings)) {
                    const tokenObj = settings.find((s: any) => s.key === 'WHATSAPP_TOKEN');
                    const phoneIdObj = settings.find((s: any) => s.key === 'WHATSAPP_PHONE_NUMBER_ID');
                    if (tokenObj?.value) setCredToken(tokenObj.value);
                    if (phoneIdObj?.value) setCredPhoneId(phoneIdObj.value);
                }
            }
        } catch (e) {
            console.error('Error fetching credentials:', e);
        }
    };

    const fetchAdvisors = async () => {
        try {
            const res = await fetch('/api/whatsapp/assign');
            if (res.ok) {
                const data = await res.json();
                if (data.advisors) setSystemAdvisors(data.advisors);
            }
        } catch (e) {
            console.error('Error fetching advisors:', e);
        }
    };

    // Load auxiliary metadata ONCE on mount (never re-fired on every chat click!)
    useEffect(() => {
        fetchWhatsAppProfile();
        fetchCredentials();
        fetchAdvisors();
        fetchCatalogSettings();
    }, []);

    // Load & poll conversations cleanly (depends only on activeCrmTab!)
    useEffect(() => {
        fetchConversations();
        const interval = setInterval(() => {
            if (typeof document === 'undefined' || !document.hidden) {
                fetchConversations();
            }
        }, 25000);
        return () => clearInterval(interval);
    }, [fetchConversations]);

    // Resilient lazy-loader for full message history (up to 200 msgs)
    const loadActiveMessages = useCallback(async (convId: string) => {
        if (!convId) return;
        const cached = fullMsgsByConvRef.current[convId];
        if (!cached || cached.length === 0) {
            setMessagesLoading(true);
        }
        setMessagesError(null);
        try {
            const res = await fetchWithTimeoutRetry(`/api/whatsapp/messages?conversationId=${encodeURIComponent(convId)}`, 15000, 2);
            if (!res.ok) {
                if (activeChatIdRef.current === convId) {
                    setMessagesError(`No se pudieron cargar los mensajes (HTTP ${res.status}).`);
                }
                return;
            }
            const rows = await res.json();
            if (!Array.isArray(rows)) return;
            // Never wipe non-empty cached messages with an unexpected empty payload
            if (rows.length === 0 && cached && cached.length > 0) return;

            const parsed: MessageItem[] = rows.map((m: any) => {
                const { cleanText, referral, mediaUrl, type } = parseMessageBody(m.body, m.mediaUrl, m.type);
                return {
                    id: m.id,
                    text: cleanText,
                    sender: m.direction === 'OUTBOUND' ? 'me' : 'them',
                    time: new Date(m.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                    type: type || 'text',
                    mediaUrl: mediaUrl,
                    referral: referral,
                    status: m.status,
                    errorMessage: m.errorMessage || null,
                    createdAt: m.createdAt,
                };
            });
            fullMsgsByConvRef.current[convId] = parsed;
            setChats((prev) =>
                prev.map((c) => (c.id === convId ? { ...c, messages: parsed } : c))
            );
            if (activeChatIdRef.current === convId) {
                setMessagesError(null);
            }
        } catch (err: any) {
            if (activeChatIdRef.current === convId) {
                setMessagesError(
                    err?.name === 'AbortError'
                        ? 'Tiempo agotado cargando mensajes. Reintenta en unos segundos.'
                        : 'Sin conexión al cargar el historial de mensajes.'
                );
            }
        } finally {
            if (activeChatIdRef.current === convId) {
                setMessagesLoading(false);
            }
        }
    }, [fetchWithTimeoutRetry]);

    useEffect(() => {
        if (!activeChatId) return;
        loadActiveMessages(activeChatId);
    }, [activeChatId, loadActiveMessages]);

    const activeChat = chats.find(c => c.id === activeChatId) || null;

    // Auto-scroll to latest message when conversation opens or new message arrives
    useEffect(() => {
        const scrollToBottom = (behavior: ScrollBehavior = 'auto') => {
            if (messagesContainerRef.current) {
                messagesContainerRef.current.scrollTop = messagesContainerRef.current.scrollHeight;
            }
            if (messagesEndRef.current) {
                messagesEndRef.current.scrollIntoView({ behavior });
            }
        };

        const currentMsgCount = activeChat?.messages?.length || 0;

        // If message count increased
        if (currentMsgCount > prevMessagesCountRef.current) {
            // Check if last message was inbound from client
            const lastMsg = activeChat?.messages?.[currentMsgCount - 1];
            if (prevMessagesCountRef.current > 0 && lastMsg && lastMsg.sender === 'them') {
                playIncomingSound();
            }
            scrollToBottom(prevMessagesCountRef.current === 0 ? 'auto' : 'smooth');
        } else {
            scrollToBottom('auto');
        }

        prevMessagesCountRef.current = currentMsgCount;
    }, [activeChatId, activeChat?.messages?.length, playIncomingSound]);

    // Retroceso 10x más profundo y profesional: sincronizado con el historial del navegador
    const handleBackToChats = useCallback(() => {
        userClosedChatRef.current = true;
        setActiveChatId('');
        if (typeof window !== 'undefined' && window.location.hash) {
            window.history.pushState(null, '', window.location.pathname + window.location.search);
        }
    }, []);

    // Handle chat selection (Con deep-linking en URL hash para soportar botón Atrás del teléfono)
    const handleSelectChat = useCallback((chat: Chat) => {
        userClosedChatRef.current = false;
        setActiveChatId(chat.id);
        if (typeof window !== 'undefined' && window.location.hash !== `#chat-${chat.id}`) {
            window.history.pushState({ chatId: chat.id }, '', `#chat-${chat.id}`);
        }
    }, []);

    // Sincronización bidireccional con el botón "Atrás" físico / nativo del navegador o celular
    useEffect(() => {
        const onPopState = () => {
            const hash = window.location.hash;
            if (hash.startsWith('#chat-')) {
                const id = hash.replace('#chat-', '');
                setActiveChatId(id);
                userClosedChatRef.current = false;
            } else {
                setActiveChatId('');
                userClosedChatRef.current = true;
            }
        };

        window.addEventListener('popstate', onPopState);

        // Si ya hay un hash en la URL al cargar
        if (window.location.hash.startsWith('#chat-')) {
            const initialId = window.location.hash.replace('#chat-', '');
            setActiveChatId(initialId);
            userClosedChatRef.current = false;
        }

        return () => window.removeEventListener('popstate', onPopState);
    }, []);

    // Gestos Táctiles Swipe-to-Back en Móviles (Deslizar desde el borde izquierdo hacia la derecha)
    const handleTouchStart = (e: React.TouchEvent) => {
        const touch = e.touches[0];
        if (touch.clientX < 60) {
            touchStartXRef.current = touch.clientX;
            touchStartYRef.current = touch.clientY;
        } else {
            touchStartXRef.current = null;
        }
    };

    const handleTouchEnd = (e: React.TouchEvent) => {
        if (touchStartXRef.current === null) return;
        const touch = e.changedTouches[0];
        const deltaX = touch.clientX - touchStartXRef.current;
        const deltaY = Math.abs(touch.clientY - (touchStartYRef.current || 0));

        if (deltaX > 75 && deltaY < 80) {
            if (navigator?.vibrate) navigator.vibrate(15);
            handleBackToChats();
        }
        touchStartXRef.current = null;
    };

    // Auto-asignación silenciosa en background al responder sin interrumpir el flujo
    const handleSilentAutoAssign = async (conversationId: string, advisorName: string) => {
        if (!advisorName.trim()) return;
        setChats(prev => prev.map(c => c.id === conversationId ? { ...c, ownerName: advisorName.trim() } : c));
        try {
            await fetch('/api/whatsapp/assign', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    conversationId,
                    action: 'ASSIGN',
                    advisorName: advisorName.trim()
                })
            });
        } catch (_) {}
    };

    // Confirm advisor assignment in DB (Actualización síncrona en memoria para evitar dobles peticiones)
    const handleConfirmAssign = async () => {
        if (!chatToAssign || !advisorInput.trim()) return;
        const finalName = advisorInput.trim();
        setAssigningLoading(true);
        // Actualizar el estado local inmediatamente
        setChats(prev => prev.map(c => c.id === chatToAssign.id ? { ...c, ownerName: finalName } : c));
        try {
            const res = await fetch('/api/whatsapp/assign', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    conversationId: chatToAssign.id,
                    action: 'ASSIGN',
                    advisorName: finalName
                })
            });
            if (res.ok) {
                setAssignModalOpen(false);
                fetchConversations();
            } else {
                alert('⚠️ Error al asignar el asesor al chat.');
            }
        } catch (e: any) {
            console.error('Error assigning chat:', e);
            alert(`⚠️ Error de red al asignar: ${e.message}`);
        } finally {
            setAssigningLoading(false);
        }
    };

    // ═══════════════════════════════════════════════════════════
    // HANDLERS: REACTIVACIÓN Y DISCULPA INTELIGENTE POR ARTÍCULO
    // ═══════════════════════════════════════════════════════════
    const handleOpenReengageModal = async () => {
        if (!activeChat) return;
        setIsReengageModalOpen(true);
        setReengageLoading(true);
        setReengageData(null);
        try {
            const res = await fetch(`/api/whatsapp/reengage?conversationId=${activeChat.id}`);
            const data = await res.json();
            if (res.ok && data.success) {
                setReengageData(data);
                setReengageCustomText(data.messageText);
                setReengageIncludeImage(Boolean(data.suggestedImage));
            } else {
                alert(`⚠️ Error al cargar sugerencia: ${data.error || 'No se pudo conectar'}`);
            }
        } catch (e: any) {
            alert(`⚠️ Error: ${e.message}`);
        } finally {
            setReengageLoading(false);
        }
    };

    const handleSendReengage = async () => {
        if (!activeChat || !reengageCustomText.trim()) return;
        setReengageSending(true);
        try {
            const res = await fetch('/api/whatsapp/reengage', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    conversationId: activeChat.id,
                    customMessage: reengageCustomText.trim(),
                    includeImage: reengageIncludeImage
                })
            });
            const data = await res.json();
            if (res.ok && data.success) {
                playOutgoingSound();
                setIsReengageModalOpen(false);
                setRetrySuccessMsg(`🎉 ${data.message || 'Mensaje de reactivación enviado con éxito'}`);
                setTimeout(() => setRetrySuccessMsg(null), 5000);
                if (!activeChat.ownerName && session?.user?.name) {
                    setChats(prev => prev.map(c => c.id === activeChat.id ? { ...c, ownerName: session.user?.name || null } : c));
                }
                fetchConversations();
            } else {
                alert(`⚠️ Error al enviar reactivación: ${data.error || 'Fallo de entrega'}`);
            }
        } catch (e: any) {
            alert(`⚠️ Error de red: ${e.message}`);
        } finally {
            setReengageSending(false);
        }
    };

    // ===============================================================
    // HANDLER: SWITCH ON / OFF DEL BOT POR CHAT INDIVIDUAL
    // ===============================================================
    const [togglingBot, setTogglingBot] = useState(false);

    const handleToggleChatBot = async () => {
        if (!activeChat || togglingBot) return;
        setTogglingBot(true);
        const currentActive = activeChat.isBotActive ?? (activeChat.status !== 'MANUAL');
        const nextActive = !currentActive;

        // Actualización optimista inmediata en la UI
        setChats(prev => prev.map(c => c.id === activeChat.id ? {
            ...c,
            isBotActive: nextActive,
            status: nextActive ? 'OPEN' : 'MANUAL'
        } : c));

        try {
            const res = await fetch('/api/whatsapp/toggle-bot', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    conversationId: activeChat.id,
                    botActive: nextActive
                })
            });

            const data = await res.json();
            if (!res.ok) {
                // Revertir en caso de error
                setChats(prev => prev.map(c => c.id === activeChat.id ? {
                    ...c,
                    isBotActive: currentActive,
                    status: currentActive ? 'OPEN' : 'MANUAL'
                } : c));
                alert('⚠️ Error: ' + (data.error || 'No se pudo cambiar el estado del bot.'));
            }
        } catch (err) {
            console.error('Error toggling bot:', err);
            // Revertir
            setChats(prev => prev.map(c => c.id === activeChat.id ? {
                ...c,
                isBotActive: currentActive,
                status: currentActive ? 'OPEN' : 'MANUAL'
            } : c));
            alert('⚠️ Error de conexión al cambiar estado del bot.');
        } finally {
            setTogglingBot(false);
        }
    };

    const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;
        setIsUploadingAttachment(true);
        try {
            const formData = new FormData();
            formData.append('file', file);
            const res = await fetch('/api/whatsapp/media/upload', { method: 'POST', body: formData });
            if (res.ok) {
                const data = await res.json();
                setPendingAttachment({ url: data.url, mediaType: data.mediaType, filename: data.filename, size: data.size });
            } else {
                alert('⚠️ Error al subir el archivo. Intenta de nuevo.');
            }
        } catch (err: any) {
            alert(`⚠️ Error: ${err.message}`);
        } finally {
            setIsUploadingAttachment(false);
            if (fileInputRef.current) fileInputRef.current.value = '';
        }
    };

    const handleSendMessage = async () => {
        if ((!inputText.trim() && !pendingAttachment) || !activeChat) return;
        const text = inputText;
        const attachment = pendingAttachment;
        setInputText("");
        setPendingAttachment(null);

        // Auto-asignación silenciosa al enviar mensaje si el chat estaba libre
        if (!activeChat.ownerName && session?.user?.name) {
            handleSilentAutoAssign(activeChat.id, session.user.name);
        }

        try {
            const body: any = { conversationId: activeChat.id };
            if (attachment) {
                body.mediaUrl = attachment.url;
                body.type = attachment.mediaType;
                body.filename = attachment.filename;
                if (text.trim()) body.text = text;
            } else {
                body.text = text;
                body.type = 'text';
            }
            const res = await fetch('/api/whatsapp/messages', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(body)
            });
            if (res.ok) {
                playOutgoingSound();
                fetchConversations();
            } else {
                const errorData = await res.json();
                const errText = errorData.error || '';
                const isAuthError = errText.toLowerCase().includes('authenticat') ||
                                    errText.toLowerCase().includes('token') ||
                                    errText.toLowerCase().includes('oauth') ||
                                    errText.toLowerCase().includes('190') ||
                                    errText.toLowerCase().includes('expired');

                if (isAuthError) {
                    alert(`⚠️ Error de Autenticación Meta WhatsApp:\n\n${errText}\n\n👉 A continuación se abrirá el panel de Configuración > Credenciales para que puedas pegar y guardar tu nuevo Token Permanente.`);
                    setActiveSettingsTab('credentials');
                    setIsSettingsModalOpen(true);
                } else {
                    alert(`⚠️ Error de entrega de Meta WhatsApp API:\n\n${errText || 'No se pudo despachar el mensaje. Verifica que el Token de WhatsApp esté activo.'}`);
                }
            }
        } catch (e: any) {
            console.error('Error sending message:', e);
            alert(`⚠️ Error de red al enviar mensaje: ${e.message}`);
        }
    };

    const handleSaveProfile = async (e: React.FormEvent) => {
        e.preventDefault();
        setSettingsSaving(true);
        setSettingsMessage(null);

        try {
            const res = await fetch('/api/whatsapp/profile', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    about: profileData.about,
                    description: profileData.description,
                    email: profileData.email,
                    websites: profileData.websites.split(',').map(s => s.trim()),
                    address: profileData.address,
                    profile_picture_url: profileData.profile_picture_url,
                    profile_picture_base64: photoBase64 || undefined
                })
            });

            const data = await res.json();
            if (res.ok) {
                const feedbackText = data.metaPictureMessage
                    ? `¡Perfil y foto guardados! ${data.metaPictureMessage}`
                    : '¡Perfil de WhatsApp actualizado exitosamente en Meta!';
                setSettingsMessage({ type: 'success', text: feedbackText });
                setAvatarKey(Date.now());
                if (data.avatarUrl) {
                    setProfileData(prev => ({ ...prev, profile_picture_url: data.avatarUrl }));
                }
                setPhotoBase64(null);
                setPhotoPreview(null);
            } else {
                setSettingsMessage({ type: 'error', text: data.error || 'Error al actualizar perfil' });
            }
        } catch (err: any) {
            setSettingsMessage({ type: 'error', text: err.message || 'Error de conexión' });
        } finally {
            setSettingsSaving(false);
        }
    };

    const handleUnlockCredentials = (e: React.FormEvent) => {
        e.preventDefault();
        if (credentialsPinInput.trim() === '123456') {
            setIsCredentialsUnlocked(true);
            setCredentialsPinError(false);
            setCredentialsPinInput('');
        } else {
            setCredentialsPinError(true);
        }
    };

    const handleSaveCredentials = async () => {
        if (!isCredentialsUnlocked) {
            alert('⚠️ Debes desbloquear con la contraseña de seguridad (123456) para guardar cambios.');
            return;
        }
        setSettingsSaving(true);
        setSettingsMessage(null);
        try {
            if (credToken.trim()) {
                await fetch('/api/whatsapp/config', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ key: 'WHATSAPP_TOKEN', value: credToken.trim() })
                });
            }
            if (credPhoneId.trim()) {
                await fetch('/api/whatsapp/config', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ key: 'WHATSAPP_PHONE_NUMBER_ID', value: credPhoneId.trim() })
                });
            }
            setSettingsMessage({ type: 'success', text: '¡Token y Phone ID guardados correctamente en la base de datos!' });
        } catch (e: any) {
            setSettingsMessage({ type: 'error', text: e.message || 'Error guardando credenciales' });
        } finally {
            setSettingsSaving(false);
        }
    };

    const handleTestConnection = async () => {
        setCredStatus('TESTING');
        setCredTestResult(null);
        try {
            const res = await fetch('/api/whatsapp-test');
            const data = await res.json();
            if (res.ok && data.success) {
                setCredStatus('SUCCESS');
                setCredTestResult('✅ Conexión exitosa con Meta Cloud API. El token y el número están activos.');
            } else {
                setCredStatus('ERROR');
                setCredTestResult(`❌ Error de validación Meta: ${data.error || 'Token inválido o expirado'}`);
            }
        } catch (e: any) {
            setCredStatus('ERROR');
            setCredTestResult(`❌ Error de red: ${e.message}`);
        }
    };

    // ═══════════════════════════════════════════════════════════
    // INTELLIGENT RETRY & RESUSCITATE CHAT HANDLERS
    // ═══════════════════════════════════════════════════════════
    const handleCopyPhone = (phone: string) => {
        const clean = phone.replace(/\D/g, '');
        lastBtnCopyAtRef.current = Date.now();
        logCrmAudit('COPY_PHONE_BUTTON', {
            conversationId: activeChat?.id || '',
            contactName: activeChat?.name || '',
            phone: clean,
            copiedText: clean,
        });
        if (!navigator?.clipboard) return;
        navigator.clipboard.writeText(clean);
        setCopiedPhone(true);
        setTimeout(() => setCopiedPhone(false), 2000);
    };

    const handleSaveContactPhoto = async (phone: string, photoUrl: string) => {
        try {
            const res = await fetch('/api/whatsapp/contact-photo', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ phone, profilePic: photoUrl.trim() || null })
            });
            if (res.ok) {
                setChats(prev => prev.map(c => c.phone === phone ? { ...c, profilePic: photoUrl.trim() || null } : c));
            } else {
                alert('No se pudo guardar la foto de perfil en el servidor.');
            }
        } catch (err) {
            console.error('Error guardando foto de contacto:', err);
            alert('Error de conexión al guardar foto.');
        }
    };

    const handleRetryFailedMessage = async (messageId?: string, isAuto = false) => {
        if (!activeChat) return;
        setIsRetrying(true);
        setRetrySuccessMsg(null);
        try {
            const res = await fetch('/api/whatsapp/auto-retry', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    conversationId: activeChat.id,
                    messageId: messageId,
                    force: true
                })
            });
            const data = await res.json();
            if (res.ok && data.success) {
                playOutgoingSound();
                setRetrySuccessMsg('✅ ¡Envío reportado correcto por Meta WhatsApp! Mensaje entregado con éxito.');
                setTimeout(() => setRetrySuccessMsg(null), 5000);
                await fetchConversations();
            } else {
                if (!isAuto) {
                    alert(`⚠️ Error al reintentar: ${data.error || data.data?.errorMessage || 'No se pudo reenviar el mensaje.'}`);
                }
                await fetchConversations();
            }
        } catch (e: any) {
            if (!isAuto) {
                alert(`⚠️ Error de red al reintentar: ${e.message}`);
            }
        } finally {
            setIsRetrying(false);
        }
    };

    // ═══════════════════════════════════════════════════════════
    // MOTOR DE REINTENTO INTELIGENTE EN VIVO (CLIENT-SIDE DAEMON)
    // ═══════════════════════════════════════════════════════════
    useEffect(() => {
        if (!activeChat || !activeChat.hasFailedMessage) {
            return;
        }

        const failedMsg: any = activeChat.failedMessage;
        const meta = failedMsg?.retryMeta;

        if (meta && typeof meta.remainingSec === 'number' && meta.remainingSec > 0) {
            setAutoRetryCountdown(meta.remainingSec);
        } else {
            setAutoRetryCountdown(15);
        }

        const timer = setInterval(() => {
            setAutoRetryCountdown(prev => {
                if (prev <= 1) {
                    if (!isRetryingRef.current) {
                        console.log('[AUTO_RETRY_TICKER] Temporizador cumplido. Reintentando mensaje fallido en Meta...');
                        handleRetryFailedMessage(failedMsg?.id, true);
                    }
                    return 20; // reset mientras procesa
                }
                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(timer);
    }, [activeChatId, activeChat?.hasFailedMessage, activeChat?.failedMessage?.id]);

    // ═══════════════════════════════════════════════════════════
    // ESCÁNER GLOBAL DE FONDO: RESCATE INTELIGENTE DE TODOS LOS CHATS
    // ═══════════════════════════════════════════════════════════
    useEffect(() => {
        const globalRescueTimer = setInterval(async () => {
            if (typeof document !== 'undefined' && document.hidden) return;
            const hasAnyFailed = chatsRef.current.some(c => c.hasFailedMessage);
            if (!hasAnyFailed) return;

            try {
                const res = await fetch('/api/whatsapp/auto-retry', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ force: false })
                });
                if (res.ok) {
                    const data = await res.json();
                    if (data.succeeded > 0) {
                        playOutgoingSound();
                        fetchConversations();
                    }
                }
            } catch (_) {}
        }, 25000);

        return () => clearInterval(globalRescueTimer);
    }, [playOutgoingSound, fetchConversations]);

    const handleResuscitateChat = async () => {
        if (!activeChat) return;
        setIsRetrying(true);
        setRetrySuccessMsg(null);
        try {
            const res = await fetch('/api/whatsapp/retry', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    conversationId: activeChat.id,
                    action: 'resuscitate_chat'
                })
            });
            const data = await res.json();
            if (res.ok && data.success) {
                playOutgoingSound();
                setRetrySuccessMsg('🤖 ¡Chat resucitado! La IA ha generado y enviado una respuesta inteligente al cliente.');
                setTimeout(() => setRetrySuccessMsg(null), 4000);
                await fetchConversations();
            } else {
                alert(`⚠️ Error al resucitar chat: ${data.error || 'No se pudo generar respuesta.'}`);
            }
        } catch (e: any) {
            alert(`⚠️ Error de red: ${e.message}`);
        } finally {
            setIsRetrying(false);
        }
    };

    const handleSendTemplateWindow = async (templateName: string = 'hello_world') => {
        if (!activeChat) return;
        if (!confirm(`¿Deseas enviar la plantilla oficial de Meta "${templateName}" para reabrir la ventana de conversación de 24 horas?`)) return;
        setIsRetrying(true);
        try {
            const res = await fetch('/api/whatsapp/retry', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    conversationId: activeChat.id,
                    action: 'send_template',
                    templateName
                })
            });
            const data = await res.json();
            if (res.ok && data.success) {
                playOutgoingSound();
                alert(`✅ Plantilla enviada con éxito. La ventana de 24h está activa nuevamente.`);
                await fetchConversations();
            } else {
                alert(`⚠️ Error al enviar plantilla: ${data.error || 'Verifica la plantilla en Meta Business Manager.'}`);
            }
        } catch (e: any) {
            alert(`⚠️ Error: ${e.message}`);
        } finally {
            setIsRetrying(false);
        }
    };

    // Current user identification for "MIS LEADS"
    const currentUserId = (session?.user as any)?.id || ''
    const currentUserName = session?.user?.name || ''

    const isMyLead = (chat: Chat) => {
        // Chat directly assigned to me
        if (chat.ownerId && chat.ownerId === currentUserId) return true
        if (chat.ownerName && currentUserName && chat.ownerName.trim().toLowerCase() === currentUserName.trim().toLowerCase()) return true
        // Or if I have replied in this chat (contains outbound message sent by me)
        const hasMyReply = chat.messages.some(m => m.sender === 'me')
        if (hasMyReply) return true
        return false
    }

    const isAutoRegister = (chat: Chat) => {
        if (chat.status === 'AUTO_REGISTER' || chat.status === 'REGISTRO_AUTOMATICO') return true
        const textDump = chat.messages.map(m => (m.text || '').toLowerCase()).join(' ')
        return (
            textDump.includes('código de verificación') ||
            textDump.includes('codigo de verificacion') ||
            textDump.includes('código de trabajador') ||
            textDump.includes('codigo de trabajador') ||
            textDump.includes('quiero registrarme') ||
            textDump.includes('ayúdame a generar') ||
            textDump.includes('ayudame a generar') ||
            textDump.includes('prop-2026-') ||
            textDump.includes('propuesta comercial generada con éxito') ||
            textDump.includes('propuesta comercial') ||
            chat.messages.some(m => m.status === 'BOT_ATOMIC_BRAIN')
        )
    }

    const isFailedChat = (chat: Chat) => {
        return Boolean(chat.hasFailedMessage) || chat.messages.some(m => m.status === 'FAILED')
    }

    const nowMs = Date.now();
    const nonTrashChats = chats.filter(c => c.status !== 'TRASH');
    const activeMonthChats = nonTrashChats.filter(c => isChatInLast30Days(c, nowMs));
    const historicalChats = nonTrashChats.filter(c => !isChatInLast30Days(c, nowMs));

    const actualMonthCount = activeMonthChats.length;
    const historicalCount = historicalChats.length;
    const unansweredCount = activeMonthChats.filter(c => isUnanswered(c)).length;
    const hotLeadsCount = activeMonthChats.filter(c => hasHighPurchaseIntent(c)).length;
    const autoRegisterCount = activeMonthChats.filter(c => isAutoRegister(c) || categorizarChat(c) === 'empleo').length;
    const failedCount = nonTrashChats.filter(c => isFailedChat(c)).length;
    const pautasCount = activeMonthChats.filter(c => c.isFromAd && !isAutoRegister(c)).length;
    const myLeadsCount = activeMonthChats.filter(c => isMyLead(c) && !isAutoRegister(c)).length;
    const allWhatsAppCount = activeMonthChats.filter(c => !isAutoRegister(c)).length;

    const retargetingChats = nonTrashChats.filter(isRetargetingChat);
    const retargetingCount = retargetingChats.length;
    const retargetingDateOptions = Array.from(
        retargetingChats.reduce((acc, chat) => {
            for (const d of getRetargetingDates(chat)) {
                acc.set(d, (acc.get(d) || 0) + 1);
            }
            return acc;
        }, new Map<string, number>())
    )
        .map(([date, count]) => ({ date, count }))
        .sort((a, b) => b.date.localeCompare(a.date));

    const filteredChatsBeforeCategory = chats.filter(c => {
        // Tab filter
        if (activeCrmTab === 'TRASH') {
            return c.status === 'TRASH';
        }
        if (c.status === 'TRASH') return false;

        const inCurrentMonth = isChatInLast30Days(c, nowMs);

        if (activeCrmTab === 'RETARGETINGS') {
            if (!isRetargetingChat(c)) return false;
            if (selectedRetargetingDate !== 'ALL') {
                const dates = getRetargetingDates(c);
                if (!dates.includes(selectedRetargetingDate)) return false;
            }
        } else if (activeCrmTab === 'HISTORICAL') {
            if (inCurrentMonth) return false;
        } else if (activeCrmTab === 'ACTUAL') {
            if (!inCurrentMonth) return false;
        } else if (activeCrmTab === 'UNANSWERED') {
            if (!inCurrentMonth || !isUnanswered(c)) return false
        } else if (activeCrmTab === 'HOT_LEADS') {
            if (!inCurrentMonth || !hasHighPurchaseIntent(c)) return false
        } else if (activeCrmTab === 'AUTO_REGISTER') {
            if (!inCurrentMonth || (!isAutoRegister(c) && categorizarChat(c) !== 'empleo')) return false
        } else if (activeCrmTab === 'MY_LEADS') {
            if (!inCurrentMonth || !isMyLead(c) || isAutoRegister(c)) return false
        } else if (activeCrmTab === 'PAUTAS') {
            if (!inCurrentMonth || !c.isFromAd || isAutoRegister(c)) return false
        } else if (activeCrmTab === 'FAILED') {
            if (!isFailedChat(c)) return false
        } else if (activeCrmTab === 'ALL_WHATSAPP') {
            if (!inCurrentMonth || isAutoRegister(c)) return false
        }

        // Search query filter
        const q = searchQuery.toLowerCase().trim()
        if (!q) return true
        return (
            c.name.toLowerCase().includes(q) ||
            c.phone.includes(q) ||
            (c.ownerName && c.ownerName.toLowerCase().includes(q)) ||
            (c.adHeadline && c.adHeadline.toLowerCase().includes(q)) ||
            c.messages.some(m => m.text && m.text.toLowerCase().includes(q))
        )
    });

    const filteredChats = filteredChatsBeforeCategory.filter(c => {
        // Category filter (únicamente Áreas / Presentación de Áreas + Empleo + Técnico)
        if (activeCategory === 'all') return true;
        return categorizarChat(c) === activeCategory;
    });

    // Atajo global de teclado para retroceso y navegación profesional
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                if (previewImageUrl) {
                    setPreviewImageUrl(null);
                } else if (activeChatId) {
                    handleBackToChats();
                }
            }
            if (e.key === '/' && document.activeElement?.tagName !== 'INPUT' && document.activeElement?.tagName !== 'TEXTAREA') {
                e.preventDefault();
                searchInputRef.current?.focus();
            }
            if (e.altKey && (e.key === 'ArrowUp' || e.key === 'ArrowDown')) {
                e.preventDefault();
                if (!filteredChats || filteredChats.length === 0) return;
                const currentIndex = filteredChats.findIndex(c => c.id === activeChatId);
                if (e.key === 'ArrowUp' && currentIndex > 0) {
                    handleSelectChat(filteredChats[currentIndex - 1]);
                } else if (e.key === 'ArrowDown' && currentIndex < filteredChats.length - 1) {
                    handleSelectChat(filteredChats[currentIndex + 1]);
                }
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [activeChatId, previewImageUrl, filteredChats, handleBackToChats, handleSelectChat]);

    return (
        <div className={`w-full h-full ${currentTheme.bgRoot} ${currentTheme.textPrimary} flex flex-col font-sans transition-colors duration-200 relative overflow-hidden selection:bg-[#00a884] selection:text-[#111b21]`}>

            {/* Header Superior Unificado (Atomic ERP + WhatsApp Business Desktop) */}
            <div className={`px-2.5 sm:px-4 h-[52px] border-b ${currentTheme.headerBg} flex justify-between items-center shrink-0 z-30 gap-2`}>
                <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
                    {/* ☰ Menú Hamburguesa del Ecosistema ERP (se abre ENCIMA de WhatsApp) */}
                    <button
                        type="button"
                        onClick={() => window.dispatchEvent(new Event('toggle-erp-sidebar'))}
                        className={`w-8 h-8 rounded-lg border flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
                            isLightTheme
                                ? 'bg-white hover:bg-[#e9edef] border-[#d1d7db] text-[#111b21]'
                                : 'bg-[#2a3942] hover:bg-[#374751] border-[#374751] text-[#e9edef]'
                        }`}
                        title="Abrir / Cerrar menú principal Atomic ERP"
                        aria-label="Abrir menú principal Atomic ERP"
                    >
                        <Menu size={16} />
                    </button>

                    {/* Toggle Lista Lateral de Chats (Desktop) */}
                    <button
                        type="button"
                        onClick={toggleChatListCollapsed}
                        className={`hidden md:flex w-8 h-8 rounded-lg border items-center justify-center shrink-0 transition-colors cursor-pointer ${
                            isLightTheme
                                ? 'bg-white hover:bg-[#e9edef] border-[#d1d7db] text-[#54656f]'
                                : 'bg-[#2a3942] hover:bg-[#374751] border-[#374751] text-[#aebac1] hover:text-white'
                        }`}
                        title={isChatListCollapsed ? "Mostrar panel lateral de chats" : "Ocultar panel lateral de chats"}
                    >
                        {isChatListCollapsed ? <PanelLeftOpen size={15} /> : <PanelLeftClose size={15} />}
                    </button>

                    {/* ☰ Menú Desplegable Hamburguesa Directo de Chats */}
                    <div className="relative" ref={chatsDropdownRef}>
                        <button
                            type="button"
                            onClick={() => setChatsDropdownOpen((prev) => !prev)}
                            className={`h-8 px-2 sm:px-2.5 rounded-lg border flex items-center gap-1.5 text-xs font-semibold shrink-0 transition-colors cursor-pointer ${
                                chatsDropdownOpen
                                    ? 'bg-[#00a884] border-[#00a884] text-[#111b21]'
                                    : isLightTheme
                                    ? 'bg-white hover:bg-[#e9edef] border-[#d1d7db] text-[#111b21]'
                                    : 'bg-[#2a3942] hover:bg-[#374751] border-[#374751] text-[#e9edef]'
                            }`}
                            title="Menú desplegable rápido de chats"
                        >
                            <MessageSquare size={13} />
                            <span className="hidden sm:inline">Chats</span>
                            <ChevronDown size={12} className={`transition-transform ${chatsDropdownOpen ? 'rotate-180' : ''}`} />
                        </button>

                        {chatsDropdownOpen && (
                            <div
                                className={`absolute left-0 top-10 z-50 w-[300px] sm:w-[330px] border rounded-xl shadow-2xl overflow-hidden animate-in fade-in slide-in-from-top-2 duration-150 ${
                                    isLightTheme ? 'bg-white border-[#d1d7db]' : 'bg-[#202c33] border-[#374751]'
                                }`}
                            >
                                <div className={`p-2 border-b space-y-2 ${isLightTheme ? 'border-[#e9edef] bg-[#f0f2f5]' : 'border-[#2a3942] bg-[#111b21]'}`}>
                                    <div className="flex items-center justify-between px-1">
                                        <span className={`text-[11px] font-bold uppercase tracking-wider ${currentTheme.textSecondary}`}>
                                            Acceso rápido a Chats ({filteredChats.length})
                                        </span>
                                        <button
                                            type="button"
                                            onClick={() => setChatsDropdownOpen(false)}
                                            className={`p-0.5 rounded ${currentTheme.textSecondary} hover:text-[#00a884] cursor-pointer`}
                                        >
                                            <X size={13} />
                                        </button>
                                    </div>
                                    <div className={`relative flex items-center rounded-lg h-8 px-2.5 ${isLightTheme ? 'bg-white border border-[#d1d7db]' : 'bg-[#202c33] border border-[#2a3942]'}`}>
                                        <Search size={13} className={`${currentTheme.textSecondary} shrink-0 mr-2`} />
                                        <input
                                            type="text"
                                            value={quickChatSearch}
                                            onChange={(e) => setQuickChatSearch(e.target.value)}
                                            placeholder="Buscar cliente o número..."
                                            autoFocus
                                            className={`w-full bg-transparent text-xs focus:outline-none ${currentTheme.textPrimary}`}
                                        />
                                        {quickChatSearch && (
                                            <button type="button" onClick={() => setQuickChatSearch('')} className={`${currentTheme.textSecondary} cursor-pointer`}>
                                                <X size={12} />
                                            </button>
                                        )}
                                    </div>
                                    <div className="flex gap-1 overflow-x-auto scrollbar-none pb-0.5">
                                        {([
                                            { id: 'UNANSWERED', label: `Sin resp. (${unansweredCount})` },
                                            { id: 'ALL_WHATSAPP', label: `Entrantes (${allWhatsAppCount})` },
                                            { id: 'HOT_LEADS', label: `Alta int. (${hotLeadsCount})` },
                                            { id: 'RETARGETINGS', label: `Retargetings (${retargetingCount})` },
                                            { id: 'MY_LEADS', label: `Míos (${myLeadsCount})` },
                                        ] as const).map((tab) => (
                                            <button
                                                key={tab.id}
                                                type="button"
                                                onClick={() => setActiveCrmTab(tab.id)}
                                                className={`shrink-0 px-2 py-0.5 rounded-full text-[10px] font-semibold cursor-pointer ${
                                                    activeCrmTab === tab.id ? currentTheme.tabActive : currentTheme.tabInactive
                                                }`}
                                            >
                                                {tab.label}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div className="max-h-[320px] overflow-y-auto divide-y divide-black/5">
                                    {filteredChats
                                        .filter((c) => {
                                            const q = quickChatSearch.trim().toLowerCase();
                                            if (!q) return true;
                                            return c.name.toLowerCase().includes(q) || c.phone.includes(q);
                                        })
                                        .slice(0, 15)
                                        .map((c) => {
                                            const selected = c.id === activeChatId;
                                            return (
                                                <button
                                                    key={c.id}
                                                    type="button"
                                                    onClick={() => {
                                                        handleSelectChat(c);
                                                        setChatsDropdownOpen(false);
                                                    }}
                                                    className={`w-full px-3 py-2 flex items-center gap-2.5 text-left transition-colors cursor-pointer ${
                                                        selected ? currentTheme.chatCardActive : currentTheme.chatCardHover
                                                    }`}
                                                >
                                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                                                        isLightTheme ? 'bg-[#dfe5e7] text-[#54656f]' : 'bg-[#6a7175]/40 text-[#e9edef]'
                                                    }`}>
                                                        {c.name.charAt(0).toUpperCase()}
                                                    </div>
                                                    <div className="min-w-0 flex-1">
                                                        <div className="flex items-center justify-between gap-1">
                                                            <span className={`text-xs font-semibold truncate ${currentTheme.textPrimary}`}>{c.name}</span>
                                                            <span className={`text-[9.5px] shrink-0 ${currentTheme.textSecondary}`}>{c.time}</span>
                                                        </div>
                                                        <p className={`text-[10.5px] truncate ${currentTheme.textSecondary}`}>{c.lastMessage}</p>
                                                    </div>
                                                </button>
                                            );
                                        })}
                                    {filteredChats.length === 0 && (
                                        <div className={`p-4 text-center text-xs ${currentTheme.textSecondary}`}>Sin chats en este filtro</div>
                                    )}
                                </div>

                                <div className={`p-2 border-t flex items-center justify-between gap-2 ${isLightTheme ? 'border-[#e9edef] bg-[#f0f2f5]' : 'border-[#2a3942] bg-[#111b21]'}`}>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            toggleChatListCollapsed();
                                            setChatsDropdownOpen(false);
                                        }}
                                        className={`flex-1 py-1.5 rounded-lg text-[11px] font-semibold cursor-pointer ${
                                            isLightTheme ? 'bg-white border border-[#d1d7db] text-[#111b21] hover:bg-[#e9edef]' : 'bg-[#2a3942] text-[#e9edef] hover:bg-[#374751]'
                                        }`}
                                    >
                                        {isChatListCollapsed ? 'Mostrar lista lateral' : 'Ocultar lista lateral'}
                                    </button>
                                    {(chatListWidth !== 380 || chatWindowMaxWidth !== null) && (
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setChatListWidth(380);
                                                setChatWindowMaxWidth(null);
                                                try {
                                                    localStorage.removeItem('atomic_crm_list_width');
                                                    localStorage.removeItem('atomic_crm_chat_width');
                                                } catch (_) {}
                                                setChatsDropdownOpen(false);
                                            }}
                                            className="px-2.5 py-1.5 rounded-lg text-[10.5px] font-semibold bg-[#00a884]/15 text-[#00a884] hover:bg-[#00a884]/25 cursor-pointer"
                                        >
                                            Restablecer ancho
                                        </button>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>

                    <WhatsAppLogoIcon className="w-6 h-6 sm:w-7 sm:h-7 shrink-0 ml-0.5" />
                    <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
                        <h1 className={`text-[14px] sm:text-[15px] font-semibold tracking-tight truncate ${currentTheme.textPrimary}`}>
                            WhatsApp
                        </h1>
                        <span className={`hidden lg:inline-flex items-center gap-1.5 text-[10px] font-semibold px-2 py-0.5 rounded-full ${isLightTheme ? 'bg-[#e7fce3] text-[#008069]' : 'bg-[#00a884]/15 text-[#00a884]'}`}>
                            <span className={`w-1.5 h-1.5 rounded-full ${currentTheme.dot}`} />
                            ATOMIC Business
                        </span>
                        <span className={`hidden 2xl:inline-flex text-[10px] ${currentTheme.textSecondary} items-center gap-1`}>
                            · Meta Cloud API
                        </span>
                        <span
                            className={`hidden sm:inline-flex items-center gap-1 text-[10.5px] font-normal px-2 py-0.5 rounded-full shrink-0 ${
                                isLightTheme
                                    ? 'bg-black/[0.045] text-[#54656f]'
                                    : 'bg-white/[0.05] text-[#8696a0]'
                            }`}
                            title="Mensajes gestionados en los últimos 30 días"
                        >
                            <span className="font-mono font-medium tabular-nums">
                                {messages30dCount.toLocaleString()}
                            </span>
                            <span className="hidden md:inline">msgs (30d)</span>
                            <span className="md:hidden">· 30d</span>
                        </span>
                    </div>
                </div>

                <div className="flex items-center gap-1.5 sm:gap-2">
                    {/* Selector de Tema GLOBAL (cambia WhatsApp + todo el sistema ERP) */}
                    <div className="relative">
                        <button
                            type="button"
                            onClick={() => setThemeMenuOpen(!themeMenuOpen)}
                            className={`h-8 px-2.5 rounded-full border transition-all text-xs flex items-center gap-1.5 font-medium cursor-pointer ${
                                isLightTheme
                                    ? 'bg-white hover:bg-[#e9edef] border-[#d1d7db] text-[#54656f]'
                                    : 'bg-[#2a3942] hover:bg-[#374751] border-[#374751] text-[#d1d7db]'
                            }`}
                            title="Cambiar tema global (WhatsApp + Atomic ERP)"
                        >
                            <Palette size={13} className="text-[#00a884]" />
                            <span className="hidden md:inline">{currentTheme.name}</span>
                        </button>

                        {themeMenuOpen && (
                            <>
                            <div className="fixed inset-0 z-40" onClick={() => setThemeMenuOpen(false)} />
                            <div
                                className={`absolute right-0 top-10 z-50 w-64 border rounded-xl p-2 shadow-2xl space-y-1 animate-in fade-in slide-in-from-top-2 duration-150 ${
                                    isLightTheme ? 'bg-white border-[#d1d7db]' : 'bg-[#233138] border-[#374751]'
                                }`}
                            >
                                <div className={`text-[10px] font-semibold uppercase tracking-wider px-2 py-1 border-b flex items-center justify-between ${
                                    isLightTheme ? 'text-[#54656f] border-[#e9edef]' : 'text-[#8696a0] border-[#2a3942]'
                                }`}>
                                    <span>Tema Global · ERP + WA</span>
                                    <span className="text-[9px] text-[#00a884]">Sincronizado</span>
                                </div>
                                {Object.entries(THEMES_CONFIG).map(([thId, th]) => (
                                    <button
                                        key={thId}
                                        type="button"
                                        onClick={() => {
                                            handleChangeTheme(thId as CrmThemeId);
                                            setThemeMenuOpen(false);
                                        }}
                                        className={`w-full p-2 rounded-lg text-left transition-all flex items-center justify-between text-xs cursor-pointer ${
                                            crmTheme === thId
                                                ? (isLightTheme ? 'bg-[#f0f2f5] text-[#111b21] font-semibold' : 'bg-[#2a3942] text-[#e9edef] font-semibold')
                                                : (isLightTheme ? 'text-[#54656f] hover:bg-[#f5f6f6]' : 'text-[#8696a0] hover:text-[#e9edef] hover:bg-[#2a3942]/60')
                                        }`}
                                    >
                                        <div className="flex items-center gap-2.5">
                                            <span className={`w-3 h-3 rounded-full ${th.dot} shrink-0`} />
                                            <div>
                                                <div className={`text-xs leading-tight ${isLightTheme ? 'text-[#111b21]' : 'text-[#e9edef]'}`}>{th.name}</div>
                                                <div className={`text-[10px] leading-tight ${isLightTheme ? 'text-[#667781]' : 'text-[#8696a0]'}`}>{th.tag}</div>
                                            </div>
                                        </div>
                                        {crmTheme === thId && <Check size={14} className="text-[#00a884]" />}
                                    </button>
                                ))}
                            </div>
                            </>
                        )}
                    </div>

                    {/* Bot Agente Karen: Jefa de Mensajería & Auditoría */}
                    <button
                        onClick={() => { setKarenModalOpen(true); fetchKarenAudit(); }}
                        className={`h-8 py-0.5 px-2.5 rounded-full border transition-all text-xs flex items-center gap-2 cursor-pointer ${
                            isLightTheme
                                ? 'bg-white hover:bg-[#e9edef] border-[#d1d7db] text-[#111b21]'
                                : 'bg-[#2a3942] hover:bg-[#374751] border-[#374751] text-[#e9edef]'
                        }`}
                        title="Abrir Auditoría & Control de Karen (Jefa de Mensajería)"
                    >
                        <div className="relative">
                            <img
                                src={`/api/karen-avatar?t=${avatarKey}`}
                                alt="Karen"
                                className="w-6 h-6 rounded-full object-cover"
                            />
                            <div className={`absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full border-2 ${isLightTheme ? 'border-white' : 'border-[#202c33]'} ${
                                karenAuditData?.karen?.mode === 'MANUAL' ? 'bg-rose-500' :
                                karenAuditData?.karen?.mode === 'AWAITING_APPROVAL' ? 'bg-amber-400' : 'bg-[#25d366]'
                            }`} />
                        </div>
                        <div className="text-left hidden sm:block">
                            <span className="font-semibold text-xs block leading-tight">Karen</span>
                        </div>
                    </button>

                    {/* Botón Envío Masivo & IA Meta */}
                    <button
                        onClick={() => { setIsBroadcastModalOpen(true); fetchBroadcastData(); }}
                        className={`h-8 px-2.5 sm:px-3 rounded-full border transition-all text-xs flex items-center gap-1.5 cursor-pointer font-medium ${
                            isLightTheme
                                ? 'bg-white hover:bg-[#e9edef] border-[#d1d7db] text-[#008069]'
                                : 'bg-[#2a3942] hover:bg-[#374751] border-[#374751] text-[#00a884]'
                        }`}
                        title="Envío Masivo de Mensajes & Creador de Plantillas Aprobables por Meta"
                    >
                        <Megaphone size={14} />
                        <span className="hidden lg:inline">Difusión</span>
                    </button>

                    <a
                        href="/dashboard/oficina"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`h-8 px-2.5 sm:px-3 rounded-full border transition-all text-xs flex items-center gap-1.5 font-semibold ${
                            isLightTheme
                                ? 'bg-emerald-50 hover:bg-emerald-100 border-emerald-300 text-emerald-800'
                                : 'bg-emerald-500/15 hover:bg-emerald-500/25 border-emerald-400/40 text-emerald-300'
                        }`}
                        title="Abrir Oficina Virtual Always-On (Switch TRONCO ↔ RAMA + Grabación Multitrack)"
                    >
                        <Mic size={14} />
                        <span className="hidden lg:inline">Oficina</span>
                    </a>

                    {isAdmin && (
                        <button
                            type="button"
                            onClick={() => { setIsAuditModalOpen(true); fetchCrmAudit(14); }}
                            className={`h-8 px-2.5 sm:px-3 rounded-full border transition-all text-xs flex items-center gap-1.5 cursor-pointer font-semibold ${
                                isLightTheme
                                    ? 'bg-amber-50 hover:bg-amber-100 border-amber-300 text-amber-800'
                                    : 'bg-amber-500/15 hover:bg-amber-500/25 border-amber-400/40 text-amber-300'
                            }`}
                            title="Monitor de copias de números y clics en wa.me / llamadas (Solo Administración)"
                        >
                            <Eye size={14} />
                            <span className="hidden lg:inline">Auditoría</span>
                        </button>
                    )}

                    <button
                        onClick={() => setIsSettingsModalOpen(true)}
                        className={`h-8 px-2.5 rounded-full border transition-colors text-xs flex items-center gap-1.5 font-medium cursor-pointer ${
                            isLightTheme
                                ? 'bg-white hover:bg-[#e9edef] border-[#d1d7db] text-[#54656f]'
                                : 'bg-[#2a3942] hover:bg-[#374751] border-[#374751] text-[#aebac1] hover:text-white'
                        }`}
                        title="Ajustes & Token Meta Cloud API"
                    >
                        <Settings size={14} /> <span className="hidden xl:inline">Ajustes</span>
                    </button>

                    <button
                        onClick={fetchConversations}
                        className={`w-8 h-8 rounded-full border flex items-center justify-center transition-colors cursor-pointer ${
                            isLightTheme
                                ? 'bg-white hover:bg-[#e9edef] border-[#d1d7db] text-[#54656f]'
                                : 'bg-[#2a3942] hover:bg-[#374751] border-[#374751] text-[#aebac1] hover:text-white'
                        }`}
                        title="Actualizar chats"
                    >
                        <RefreshCw size={14} className={loading ? 'animate-spin text-[#00a884]' : ''} />
                    </button>

                    {activeChat && (
                        <a
                            href={`https://wa.me/${activeChat.phone.replace(/\D/g, '')}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => logCrmAudit('OPEN_WA_LINK', {
                                conversationId: activeChat.id,
                                contactName: activeChat.name,
                                phone: activeChat.phone.replace(/\D/g, ''),
                                copiedText: `wa.me/${activeChat.phone.replace(/\D/g, '')}`,
                            })}
                            className="h-8 bg-[#00a884] hover:bg-[#06cf9c] text-[#111b21] font-semibold text-xs px-3 rounded-full transition-colors flex items-center gap-1.5 cursor-pointer"
                            title="Abrir este número en WhatsApp Web oficial"
                        >
                            <ExternalLink size={13} /> <span className="hidden md:inline">wa.me</span>
                        </a>
                    )}
                </div>
            </div>

            {/* Main Chat Interface (límites arrastrables estilo WhatsApp Business Desktop) */}
            <div
                ref={workspaceRef}
                style={{
                    '--crm-list-w': `${chatListWidth}px`,
                    '--crm-chat-max-w': chatWindowMaxWidth ? `${chatWindowMaxWidth}px` : 'none',
                } as React.CSSProperties}
                className={`flex-1 flex overflow-hidden relative ${isLightTheme ? 'bg-[#e6e9ec]' : 'bg-[#080f14]'}`}
            >

                {/* Left Sidebar: Chat List (WhatsApp Web Layout · Redimensionable & Colapsable) */}
                <div className={`w-full ${isChatListCollapsed ? 'md:hidden' : 'md:w-[var(--crm-list-w,380px)]'} border-r ${currentTheme.sidebarBg} flex flex-col shrink-0 transition-colors duration-200 ${activeChatId ? (isChatListCollapsed ? 'hidden' : 'hidden md:flex') : 'flex'}`}>

                    {/* WhatsApp Sidebar Title Row */}
                    <div className="px-4 pt-3 pb-1.5 flex items-center justify-between">
                        <h2 className={`text-[21px] font-bold tracking-tight ${currentTheme.textPrimary}`}>
                            Chats
                        </h2>
                        <span className={`text-[11px] font-medium ${currentTheme.textSecondary}`}>
                            {filteredChats.length} {filteredChats.length === 1 ? 'chat' : 'chats'}
                        </span>
                    </div>

                    {/* Search Bar Estilo WhatsApp Web (Pill Rectangular #202c33 / #f0f2f5) */}
                    <div className="px-3 py-1.5">
                        <div className={`relative flex items-center rounded-lg h-[36px] ${currentTheme.searchBg}`}>
                            <Search size={15} className={`absolute left-3.5 ${currentTheme.textSecondary} pointer-events-none`} />
                            <input
                                ref={searchInputRef}
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder={
                                    activeCrmTab === 'UNANSWERED' ? "Buscar en sin responder..." :
                                    activeCrmTab === 'HOT_LEADS' ? "Buscar en alta intención..." :
                                    activeCrmTab === 'ACTUAL' ? "Buscar en Todo (Actual - último mes)..." :
                                    activeCrmTab === 'HISTORICAL' ? "Buscar en Histórico (>1 mes atrás)..." :
                                    activeCrmTab === 'MY_LEADS' ? "Buscar en mis chats..." :
                                    activeCrmTab === 'PAUTAS' ? "Buscar en pautas Meta..." :
                                    activeCrmTab === 'RETARGETINGS' ? "Buscar en Retargetings..." :
                                    activeCrmTab === 'FAILED' ? "Buscar en fallos..." :
                                    activeCrmTab === 'AUTO_REGISTER' ? "Buscar en empleo..." :
                                    "Buscar un chat o iniciar uno nuevo ( / )"
                                }
                                className={`w-full bg-transparent pl-10 pr-12 py-1.5 text-[13px] focus:outline-none ${currentTheme.textPrimary} ${isLightTheme ? 'placeholder-[#667781]' : 'placeholder-[#8696a0]'}`}
                            />
                            {searchQuery ? (
                                <button
                                    type="button"
                                    onClick={() => setSearchQuery('')}
                                    className={`absolute right-2.5 p-1 rounded-full cursor-pointer ${currentTheme.textSecondary} hover:text-[#00a884]`}
                                    title="Limpiar búsqueda"
                                >
                                    <X size={14} />
                                </button>
                            ) : (
                                <kbd className={`absolute right-3 text-[10px] font-mono px-1.5 py-0.5 rounded pointer-events-none ${isLightTheme ? 'bg-white text-[#667781]' : 'bg-[#2a3942] text-[#8696a0]'}`}>
                                    /
                                </kbd>
                            )}
                        </div>
                    </div>

                    {/* CRM View Tabs: Cápsulas redondeadas con auto-centrado suave al hacer clic */}
                    <div className={`px-3 py-1.5 ${currentTheme.tabsBg}`}>
                        <div
                            className="flex items-center gap-1.5 overflow-x-auto pb-0.5 scrollbar-hide scroll-smooth"
                            onClickCapture={(e) => {
                                const btn = (e.target as HTMLElement)?.closest('button');
                                if (btn) {
                                    btn.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
                                }
                            }}
                        >
                            {/* SIN RESPONDER */}
                            <button
                                type="button"
                                onClick={() => setActiveCrmTab('UNANSWERED')}
                                className={`h-7 px-3 rounded-full text-[12px] transition-all flex items-center gap-1.5 shrink-0 cursor-pointer ${
                                    activeCrmTab === 'UNANSWERED'
                                        ? currentTheme.tabActive
                                        : unansweredCount > 0
                                        ? (isLightTheme ? 'bg-amber-100 text-amber-800 font-medium' : 'bg-[#2b2210] text-amber-300 font-medium')
                                        : currentTheme.tabInactive
                                }`}
                                title="Mensajes del cliente esperando respuesta urgente"
                            >
                                <span>Sin responder</span>
                                <span className={`text-[10px] px-1.5 rounded-full font-semibold ${
                                    activeCrmTab === 'UNANSWERED'
                                        ? (isLightTheme ? 'bg-[#008069] text-white' : 'bg-[#00a884] text-[#111b21]')
                                        : unansweredCount > 0
                                        ? 'bg-amber-500 text-black'
                                        : (isLightTheme ? 'bg-black/10 text-[#54656f]' : 'bg-white/10 text-[#8696a0]')
                                }`}>
                                    {unansweredCount}
                                </span>
                            </button>

                            {/* ENTRANTES */}
                            <button
                                type="button"
                                onClick={() => setActiveCrmTab('ALL_WHATSAPP')}
                                className={`h-7 px-3 rounded-full text-[12px] transition-colors flex items-center gap-1.5 shrink-0 cursor-pointer ${
                                    activeCrmTab === 'ALL_WHATSAPP' ? currentTheme.tabActive : currentTheme.tabInactive
                                }`}
                                title="Todos los chats entrantes"
                            >
                                <span>Entrantes</span>
                                <span className={`text-[10px] opacity-80`}>{allWhatsAppCount}</span>
                            </button>

                            {/* ALTA INTENCIÓN */}
                            <button
                                type="button"
                                onClick={() => setActiveCrmTab('HOT_LEADS')}
                                className={`h-7 px-3 rounded-full text-[12px] transition-all flex items-center gap-1.5 shrink-0 cursor-pointer ${
                                    activeCrmTab === 'HOT_LEADS'
                                        ? currentTheme.tabActive
                                        : currentTheme.tabInactive
                                }`}
                                title="Clientes con alta intención de compra (precio, proforma, stock o cuenta)"
                            >
                                <Flame size={12} className={hotLeadsCount > 0 ? "text-orange-400" : ""} />
                                <span>Alta intención</span>
                                <span className="text-[10px] opacity-80">{hotLeadsCount}</span>
                            </button>

                            {/* MIS CHATS */}
                            <button
                                type="button"
                                onClick={() => setActiveCrmTab('MY_LEADS')}
                                className={`h-7 px-3 rounded-full text-[12px] transition-colors flex items-center gap-1.5 shrink-0 cursor-pointer ${
                                    activeCrmTab === 'MY_LEADS' ? currentTheme.tabActive : currentTheme.tabInactive
                                }`}
                                title="Mis Contactos y asignados"
                            >
                                <span>Mis chats</span>
                                <span className="text-[10px] opacity-80">{myLeadsCount}</span>
                            </button>

                            {/* PAUTAS META */}
                            <button
                                type="button"
                                onClick={() => setActiveCrmTab('PAUTAS')}
                                className={`h-7 px-3 rounded-full text-[12px] transition-colors flex items-center gap-1.5 shrink-0 cursor-pointer ${
                                    activeCrmTab === 'PAUTAS' ? currentTheme.tabActive : currentTheme.tabInactive
                                }`}
                                title="Leads de Pautas Publicitarias Meta"
                            >
                                <span>Pautas</span>
                                <span className="text-[10px] opacity-80">{pautasCount}</span>
                            </button>

                            {/* RETARGETINGS */}
                            <button
                                type="button"
                                onClick={() => setActiveCrmTab('RETARGETINGS')}
                                className={`h-7 px-3 rounded-full text-[12px] transition-all flex items-center gap-1.5 shrink-0 cursor-pointer ${
                                    activeCrmTab === 'RETARGETINGS'
                                        ? 'bg-violet-600 text-white font-semibold shadow-sm'
                                        : isLightTheme
                                        ? 'bg-violet-50 text-violet-700 hover:bg-violet-100 border border-violet-200 font-medium'
                                        : 'bg-violet-500/15 text-violet-300 hover:bg-violet-500/25 border border-violet-500/30 font-medium'
                                }`}
                                title="Apartado especial de campañas de Retargeting por fecha"
                            >
                                <Megaphone size={11} />
                                <span>Retargetings</span>
                                <span className={`text-[10px] px-1.5 rounded-full font-semibold ${
                                    activeCrmTab === 'RETARGETINGS'
                                        ? 'bg-white/20 text-white'
                                        : isLightTheme
                                        ? 'bg-violet-200 text-violet-800'
                                        : 'bg-violet-500/30 text-violet-200'
                                }`}>
                                    {retargetingCount}
                                </span>
                            </button>

                            {/* TODO (ACTUAL) — Último Mes (30 días) */}
                            <button
                                type="button"
                                onClick={() => setActiveCrmTab('ACTUAL')}
                                className={`h-7 px-3 rounded-full text-[12px] transition-colors flex items-center gap-1.5 shrink-0 cursor-pointer ${
                                    activeCrmTab === 'ACTUAL' ? currentTheme.tabActive : currentTheme.tabInactive
                                }`}
                                title="Todos los chats del mes actual (últimos 30 días)"
                            >
                                <span>Todo (Actual) ({actualMonthCount})</span>
                            </button>

                            {/* HISTÓRICO — De 1 mes hacia atrás en infinito */}
                            <button
                                type="button"
                                onClick={() => setActiveCrmTab('HISTORICAL')}
                                className={`h-7 px-3 rounded-full text-[12px] transition-colors flex items-center gap-1.5 shrink-0 cursor-pointer ${
                                    activeCrmTab === 'HISTORICAL' ? currentTheme.tabActive : currentTheme.tabInactive
                                }`}
                                title="Todos los chats anteriores a 1 mes hacia atrás en histórico"
                            >
                                <span>Histórico</span>
                                <span className="text-[10px] opacity-80">{historicalCount}</span>
                            </button>

                            {/* FALLOS */}
                            <button
                                type="button"
                                onClick={() => setActiveCrmTab('FAILED')}
                                className={`h-7 px-3 rounded-full text-[12px] transition-colors flex items-center gap-1.5 shrink-0 cursor-pointer ${
                                    activeCrmTab === 'FAILED' ? 'bg-rose-600 text-white font-semibold' : failedCount > 0 ? 'bg-rose-950/70 text-rose-300' : currentTheme.tabInactive
                                }`}
                                title="Chats con mensajes fallidos que necesitan reintento o rescate"
                            >
                                <AlertCircle size={12} />
                                <span>Fallos</span>
                                <span className="text-[10px] opacity-90">{failedCount}</span>
                            </button>

                            {/* PAPELERA */}
                            <button
                                type="button"
                                onClick={() => setActiveCrmTab('TRASH')}
                                className={`h-7 px-3 rounded-full text-[12px] transition-colors flex items-center gap-1.5 shrink-0 cursor-pointer ${
                                    activeCrmTab === 'TRASH' ? 'bg-red-600 text-white font-semibold' : currentTheme.tabInactive
                                }`}
                                title="Papelera de reciclaje de chats eliminados"
                            >
                                <Trash2 size={12} />
                                <span>Papelera</span>
                                {trashCount > 0 && <span className="text-[10px] font-semibold">{trashCount}</span>}
                            </button>

                            {/* EMPLEO */}
                            <button
                                type="button"
                                onClick={() => setActiveCrmTab('AUTO_REGISTER')}
                                className={`h-7 px-3 rounded-full text-[12px] transition-colors flex items-center gap-1.5 shrink-0 cursor-pointer ${
                                    activeCrmTab === 'AUTO_REGISTER' ? currentTheme.tabActive : currentTheme.tabInactive
                                }`}
                                title="Postulantes a Empleo y Registros"
                            >
                                <span>Empleo</span>
                                <span className="text-[10px] opacity-80">{autoRegisterCount}</span>
                            </button>
                        </div>
                    </div>

                    {/* Desplegable dedicado de Retargetings por Fecha */}
                    <div className={`px-3 pb-1.5 ${currentTheme.tabsBg} flex items-center gap-2`}>
                        <div className={`flex-1 flex items-center gap-2 h-7 px-2.5 rounded-lg border text-[11px] ${
                            activeCrmTab === 'RETARGETINGS'
                                ? (isLightTheme ? 'bg-violet-50 border-violet-300 text-violet-900' : 'bg-violet-950/50 border-violet-500/40 text-violet-200')
                                : (isLightTheme ? 'bg-[#f8fafc] border-[#e2e8f0] text-[#475569]' : 'bg-[#182229] border-[#2a3942] text-[#aebac1]')
                        }`}>
                            <span className="font-semibold shrink-0 flex items-center gap-1">
                                <Megaphone size={11} className={activeCrmTab === 'RETARGETINGS' ? 'text-violet-400' : 'text-[#00a884]'} />
                                Retargetings:
                            </span>
                            <select
                                aria-label="Filtrar apartado Retargetings por fecha"
                                value={activeCrmTab === 'RETARGETINGS' ? selectedRetargetingDate : ''}
                                onChange={(e) => {
                                    const val = e.target.value;
                                    if (!val) {
                                        if (activeCrmTab === 'RETARGETINGS') {
                                            setActiveCrmTab('ALL_WHATSAPP');
                                            setSelectedRetargetingDate('ALL');
                                        }
                                        return;
                                    }
                                    setActiveCrmTab('RETARGETINGS');
                                    setSelectedRetargetingDate(val);
                                }}
                                className={`flex-1 bg-transparent text-[11px] font-medium focus:outline-none cursor-pointer truncate ${
                                    isLightTheme ? 'text-[#111b21]' : 'text-[#e9edef]'
                                }`}
                            >
                                <option value="" className={isLightTheme ? 'bg-white text-[#111b21]' : 'bg-[#202c33] text-[#e9edef]'}>
                                    {retargetingCount > 0 ? `Seleccionar lote (${retargetingCount} contactos)` : 'Sin retargetings enviados'}
                                </option>
                                <option value="ALL" className={isLightTheme ? 'bg-white text-[#111b21]' : 'bg-[#202c33] text-[#e9edef]'}>
                                    Todos los Retargetings ({retargetingCount})
                                </option>
                                {retargetingDateOptions.map((grp) => (
                                    <option key={grp.date} value={grp.date} className={isLightTheme ? 'bg-white text-[#111b21]' : 'bg-[#202c33] text-[#e9edef]'}>
                                        Retargeting fecha {grp.date} ({grp.count})
                                    </option>
                                ))}
                            </select>
                            {activeCrmTab === 'RETARGETINGS' && (
                                <button
                                    type="button"
                                    onClick={() => {
                                        setActiveCrmTab('ALL_WHATSAPP');
                                        setSelectedRetargetingDate('ALL');
                                    }}
                                    className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-violet-500/20 hover:bg-violet-500/35 shrink-0 cursor-pointer"
                                    title="Salir de Retargetings"
                                >
                                    ✕
                                </button>
                            )}
                        </div>
                    </div>

                    {/* Filtro por Categoría de Chat (auto-centrado suave al seleccionar) */}
                    <div
                        className={`px-3 pb-2 border-b ${currentTheme.rowDivider} ${currentTheme.tabsBg} flex gap-1.5 overflow-x-auto shrink-0 scrollbar-hide scroll-smooth`}
                        onClickCapture={(e) => {
                            const btn = (e.target as HTMLElement)?.closest('button');
                            if (btn) {
                                btn.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
                            }
                        }}
                    >
                        {([
                            { id: 'all' as const, label: '✦ Todas' },
                            ...CRM_AREA_CATEGORIES.map((cat) => ({
                                id: cat.id,
                                label: `${cat.icon} ${cat.label}`,
                            })),
                        ]).map(cat => {
                            const count = cat.id === 'all'
                                ? filteredChatsBeforeCategory.length
                                : filteredChatsBeforeCategory.filter(c => categorizarChat(c) === cat.id).length;
                            return (
                                <button
                                    key={cat.id}
                                    onClick={() => setActiveCategory(cat.id)}
                                    className={`shrink-0 flex items-center gap-1 text-[10.5px] font-medium px-2.5 py-0.5 rounded-full transition-all cursor-pointer ${
                                        activeCategory === cat.id
                                            ? currentTheme.tabActive
                                            : currentTheme.tabInactive
                                    }`}
                                >
                                    <span>{cat.label}</span>
                                    {count > 0 && (
                                        <span className="text-[9.5px] opacity-75 font-mono">
                                            {count}
                                        </span>
                                    )}
                                </button>
                            );
                        })}
                    </div>

                    {/* Chat List Items: Filas planas full-width idénticas a WhatsApp Web */}
                    <div className="flex-1 overflow-y-auto scrollbar-thin">
                        {convsError && (
                            <div className="m-2.5 p-2.5 rounded-xl bg-rose-950/50 border border-rose-500/40 text-rose-200 text-[11px] flex items-center justify-between gap-2">
                                <span className="truncate">{convsError}</span>
                                <button
                                    type="button"
                                    onClick={() => { setConvsError(null); fetchConversations(); }}
                                    className="px-2 py-1 rounded bg-rose-500/25 hover:bg-rose-500/40 font-bold shrink-0 cursor-pointer"
                                >
                                    Reintentar
                                </button>
                            </div>
                        )}
                        {loading && chats.length === 0 ? (
                            <div className={`p-8 text-center text-xs ${currentTheme.textSecondary}`}>Cargando chats de WhatsApp...</div>
                        ) : filteredChats.length === 0 ? (
                            <div className="p-8 text-center space-y-2">
                                <div className={`w-11 h-11 rounded-full flex items-center justify-center mx-auto ${isLightTheme ? 'bg-[#f0f2f5] text-[#667781]' : 'bg-[#202c33] text-[#8696a0]'}`}>
                                    {activeCrmTab === 'MY_LEADS' ? <UserCheck size={20} /> : <MessageSquare size={20} />}
                                </div>
                                <p className={`text-xs font-semibold ${currentTheme.textPrimary}`}>
                                    {activeCrmTab === 'MY_LEADS' ? 'No tienes contactos asignados o respondidos aún' : 'No se encontraron chats'}
                                </p>
                                {activeCrmTab === 'MY_LEADS' && (
                                    <p className={`text-[11px] max-w-[220px] mx-auto ${currentTheme.textSecondary}`}>
                                        Ve a la pestaña <strong>Entrantes</strong> para responder o asignarte una conversación.
                                    </p>
                                )}
                            </div>
                        ) : (
                            filteredChats.map(chat => {
                                const isSelected = activeChatId === chat.id;
                                const cat = categorizarChat(chat);
                                const unanswered = isUnanswered(chat);
                                const hotLead = hasHighPurchaseIntent(chat);
                                const botActive = (chat.isBotActive ?? chat.status !== 'MANUAL');
                                const lastMsg = chat.messages && chat.messages.length > 0 ? chat.messages[chat.messages.length - 1] : null;
                                const hasBadgeAlert = chat.unread > 0 || unanswered;

                                return (
                                    <button
                                        key={chat.id}
                                        onClick={() => handleSelectChat(chat)}
                                        className={`w-full pl-3.5 pr-3 text-left transition-colors duration-100 flex items-center gap-3 cursor-pointer relative group ${
                                            isSelected
                                                ? currentTheme.chatCardActive
                                                : currentTheme.chatCardHover
                                        }`}
                                    >
                                        {/* Avatar Circular WhatsApp (49px x 49px) */}
                                        <div className="relative shrink-0 py-2.5">
                                            <div className={`w-12 h-12 rounded-full flex items-center justify-center font-semibold text-base overflow-hidden ${
                                                chat.hasFailedMessage
                                                    ? 'bg-rose-900/70 text-rose-200'
                                                    : isLightTheme
                                                    ? 'bg-[#dfe5e7] text-[#54656f]'
                                                    : 'bg-[#6a7175]/35 text-[#cfd7da]'
                                            }`}>
                                                {chat.profilePic ? (
                                                    <img
                                                        src={chat.profilePic}
                                                        alt={chat.name}
                                                        className="w-full h-full object-cover"
                                                        onError={(e) => {
                                                            (e.target as HTMLElement).style.display = 'none';
                                                        }}
                                                    />
                                                ) : (
                                                    chat.name.charAt(0).toUpperCase()
                                                )}
                                            </div>

                                            {/* Indicador sutil de estado en la esquina */}
                                            {chat.hasFailedMessage ? (
                                                <span className="absolute bottom-2.5 right-0 w-4 h-4 rounded-full bg-rose-600 border-2 border-[#111b21] flex items-center justify-center text-[8px]" title="Fallo de Envío">
                                                    !
                                                </span>
                                            ) : botActive ? (
                                                <span className={`absolute bottom-2.5 right-0 w-3 h-3 rounded-full bg-[#25d366] border-2 ${isLightTheme ? 'border-white' : 'border-[#111b21]'}`} title="Bot IA Activo" />
                                            ) : null}
                                        </div>

                                        {/* Contenido del chat con separador inferior indentado estilo WhatsApp */}
                                        <div className={`flex-1 min-w-0 py-2.5 border-b ${currentTheme.rowDivider}`}>
                                            {/* Fila 1: Nombre del contacto + Hora (verde WhatsApp si sin leer) */}
                                            <div className="flex items-center justify-between gap-2 mb-0.5">
                                                <h3 className={`text-[15px] truncate leading-tight ${
                                                    hasBadgeAlert ? `${currentTheme.textPrimary} font-semibold` : `${currentTheme.textPrimary} font-normal`
                                                }`}>
                                                    {chat.name}
                                                </h3>
                                                <span className={`text-[11.5px] shrink-0 ${
                                                    hasBadgeAlert
                                                        ? (isLightTheme ? 'text-[#00a884] font-semibold' : 'text-[#00a884] font-semibold')
                                                        : currentTheme.textSecondary
                                                }`}>
                                                    {chat.time}
                                                </span>
                                            </div>

                                            {/* Fila 2: Check doble azul WhatsApp + Teléfono + Preview + Badge circular verde #00a884 */}
                                            <div className="flex items-center justify-between gap-2 mb-1">
                                                <div className={`text-[13px] truncate flex-1 flex items-center gap-1 leading-snug ${currentTheme.textSecondary}`}>
                                                    {lastMsg?.sender === 'me' && !chat.hasFailedMessage && (
                                                        <CheckCheck size={15} className="text-[#53bdeb] shrink-0" />
                                                    )}
                                                    {chat.hasFailedMessage && (
                                                        <AlertCircle size={13} className="text-rose-400 shrink-0" />
                                                    )}
                                                    <span className="truncate">
                                                        <span className="font-mono text-[11px] opacity-80 mr-1">{formatPhoneNumber(chat.phone)} ·</span>
                                                        {chat.lastMessage || 'Sin mensajes'}
                                                    </span>
                                                </div>
                                                {chat.unread > 0 ? (
                                                    <span className="min-w-[20px] h-5 px-1.5 rounded-full bg-[#00a884] text-[#111b21] font-semibold text-[11px] flex items-center justify-center shrink-0">
                                                        {chat.unread}
                                                    </span>
                                                ) : unanswered ? (
                                                    <span className="w-2.5 h-2.5 rounded-full bg-[#00a884] shrink-0" title="Sin responder" />
                                                ) : null}
                                            </div>

                                            {/* Fila 3: Etiquetas CRM discretas y compactas */}
                                            <div className="flex items-center gap-1.5 flex-nowrap overflow-x-hidden text-[10px]">
                                                {unanswered && (
                                                    <span className={`px-1.5 py-0.2 rounded font-medium shrink-0 ${isLightTheme ? 'bg-amber-100 text-amber-800' : 'bg-amber-500/15 text-amber-300'}`}>
                                                        Sin Responder
                                                    </span>
                                                )}
                                                {hotLead && (
                                                    <span className={`px-1.5 py-0.2 rounded font-medium shrink-0 ${isLightTheme ? 'bg-orange-100 text-orange-800' : 'bg-orange-500/15 text-orange-300'}`}>
                                                        🔥 Alta Intención
                                                    </span>
                                                )}
                                                {cat && CRM_AREA_CATEGORY_MAP[cat] && (
                                                    <span className={`px-1.5 py-0.2 rounded shrink-0 ${isLightTheme ? 'bg-[#f0f2f5] text-[#54656f]' : 'bg-[#202c33] text-[#8696a0]'}`}>
                                                        {CRM_AREA_CATEGORY_MAP[cat].icon} {CRM_AREA_CATEGORY_MAP[cat].shortLabel}
                                                    </span>
                                                )}
                                                {chat.isFromAd && (
                                                    <span className={`px-1.5 py-0.2 rounded truncate max-w-[90px] shrink-0 ${isLightTheme ? 'bg-blue-50 text-blue-700' : 'bg-[#182229] text-[#53bdeb]'}`} title={chat.adHeadline || 'Pauta Meta'}>
                                                        📢 {chat.adHeadline || 'Pauta'}
                                                    </span>
                                                )}
                                                {isRetargetingChat(chat) && (
                                                    <span className={`px-1.5 py-0.2 rounded shrink-0 font-medium ${isLightTheme ? 'bg-violet-100 text-violet-800' : 'bg-violet-500/20 text-violet-300'}`} title="Incluido en campaña de Retargeting">
                                                        🎯 {getRetargetingDates(chat)[0] ? `Retargeting ${getRetargetingDates(chat)[0]}` : 'Retargeting'}
                                                    </span>
                                                )}
                                                <span className={`px-1.5 py-0.2 rounded shrink-0 flex items-center gap-0.5 ${
                                                    botActive
                                                        ? (isLightTheme ? 'text-[#008069]' : 'text-[#00a884]')
                                                        : currentTheme.textSecondary
                                                }`}>
                                                    <Bot size={9} />
                                                    <span>{botActive ? 'Bot' : 'Manual'}</span>
                                                </span>
                                                <span
                                                    onClick={(e) => {
                                                        if (!canAssignLeads) return;
                                                        e.stopPropagation();
                                                        setChatToAssign(chat);
                                                        setAdvisorInput(chat.ownerName || "");
                                                        setAssignModalOpen(true);
                                                    }}
                                                    className={`ml-auto px-1.5 py-0.2 rounded shrink-0 flex items-center gap-1 transition-colors ${
                                                        chat.ownerName
                                                            ? (isLightTheme ? 'bg-[#e7fce3] text-[#008069]' : 'bg-[#202c33] text-[#53bdeb]')
                                                            : currentTheme.textSecondary
                                                    } ${canAssignLeads ? 'cursor-pointer hover:underline' : ''}`}
                                                    title={canAssignLeads ? "Clic para asignar o cambiar asesor" : undefined}
                                                >
                                                    <UserCheck size={9} />
                                                    <span className="truncate max-w-[65px]">
                                                        {chat.ownerName ? chat.ownerName.split(' ')[0] : 'Libre'}
                                                    </span>
                                                </span>
                                            </div>
                                        </div>
                                    </button>
                                );
                            })
                        )}
                    </div>
                </div>

                {/* Divisor arrastrable entre Lista de Chats y Ventana de Chat */}
                {!isChatListCollapsed && (
                    <div
                        role="separator"
                        aria-orientation="vertical"
                        aria-label="Redimensionar lista de chats"
                        title="Arrastra para ajustar el ancho de los chats · Doble clic para restablecer"
                        onMouseDown={(e) => startResize('list', e)}
                        onDoubleClick={() => {
                            setChatListWidth(380);
                            try { localStorage.removeItem('atomic_crm_list_width'); } catch (_) {}
                        }}
                        className={`hidden md:flex w-[7px] -ml-[3px] -mr-[4px] z-20 cursor-col-resize items-center justify-center group shrink-0 select-none ${
                            activeResize === 'list' ? 'bg-[#00a884]/25' : 'hover:bg-[#00a884]/15'
                        } transition-colors`}
                    >
                        <div className={`w-[2px] h-14 rounded-full transition-all ${
                            activeResize === 'list'
                                ? 'bg-[#00a884] h-24'
                                : isLightTheme
                                ? 'bg-[#b8c4cb] group-hover:bg-[#008069]'
                                : 'bg-[#3b4a54] group-hover:bg-[#00a884]'
                        }`} />
                    </div>
                )}

                {/* Right Main Chat Area (WhatsApp Web Canvas + Doodle Wallpaper · Límite derecho arrastrable) */}
                <div
                    onTouchStart={handleTouchStart}
                    onTouchEnd={handleTouchEnd}
                    className={`flex-1 min-w-0 lg:max-w-[var(--crm-chat-max-w,none)] flex flex-col ${currentTheme.chatMainBg} relative overflow-hidden transition-colors duration-200 ${chatWindowMaxWidth !== null ? (isLightTheme ? 'lg:border-r lg:border-[#c9d2d8] lg:shadow-lg' : 'lg:border-r lg:border-[#2a3942] lg:shadow-2xl') : ''} ${!activeChatId ? (isChatListCollapsed ? 'flex' : 'hidden md:flex') : 'flex'}`}
                >
                    {/* Fondo Wallpaper Oficial con Doodles de WhatsApp */}
                    <div
                        className="absolute inset-0 pointer-events-none z-0"
                        style={{
                            backgroundImage: isLightTheme ? WA_DOODLE_LIGHT_BG : WA_DOODLE_DARK_BG,
                            backgroundRepeat: 'repeat',
                            backgroundSize: '280px 280px',
                        }}
                    />

                    {activeChat ? (
                        <>
                            {/* Chat Header Estilo WhatsApp Web (#202c33 / #f0f2f5) + Barra CRM */}
                            <div className={`relative z-10 px-3 sm:px-4 py-2 border-b ${currentTheme.chatHeaderBg} flex flex-col gap-1.5 shrink-0`}>

                                {/* Nivel Superior: Avatar, Nombre + Subtítulo Teléfono, Acciones */}
                                <div className="flex items-center justify-between gap-2">
                                    <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                                        {/* Botón Volver (Móvil / Esc) */}
                                        <button
                                            type="button"
                                            onClick={handleBackToChats}
                                            className={`md:hidden flex items-center gap-0.5 p-1.5 rounded-full shrink-0 cursor-pointer ${
                                                isLightTheme ? 'text-[#54656f] hover:bg-[#e9edef]' : 'text-[#aebac1] hover:bg-[#2a3942]'
                                            }`}
                                            title="Volver a la lista de chats (Esc)"
                                        >
                                            <ChevronLeft size={20} />
                                        </button>

                                        {/* Botón Mostrar Lista de Chats (Desktop cuando está oculta) */}
                                        {isChatListCollapsed && (
                                            <button
                                                type="button"
                                                onClick={toggleChatListCollapsed}
                                                className={`hidden md:flex items-center justify-center p-1.5 rounded-lg shrink-0 cursor-pointer ${
                                                    isLightTheme ? 'text-[#54656f] hover:bg-[#e9edef]' : 'text-[#aebac1] hover:bg-[#2a3942]'
                                                }`}
                                                title="Abrir lista lateral de chats"
                                            >
                                                <PanelLeftOpen size={17} />
                                            </button>
                                        )}

                                        {/* Avatar Circular WhatsApp 40px */}
                                        <div className="relative shrink-0">
                                            <div
                                                onClick={() => {
                                                    if (activeChat.profilePic) {
                                                        setPreviewImageUrl(activeChat.profilePic);
                                                    }
                                                }}
                                                className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold text-sm overflow-hidden ${
                                                    activeChat.profilePic ? 'cursor-zoom-in hover:opacity-90' : ''
                                                } ${
                                                    activeChat.hasFailedMessage
                                                        ? 'bg-rose-900/80 text-rose-200'
                                                        : isLightTheme
                                                        ? 'bg-[#dfe5e7] text-[#54656f]'
                                                        : 'bg-[#6a7175]/40 text-[#e9edef]'
                                                }`}
                                                title={activeChat.profilePic ? "Clic para ampliar foto de perfil" : activeChat.name}
                                            >
                                                {activeChat.profilePic ? (
                                                    <img
                                                        src={activeChat.profilePic}
                                                        alt={activeChat.name}
                                                        className="w-full h-full object-cover"
                                                        onError={(e) => {
                                                            (e.target as HTMLElement).style.display = 'none';
                                                        }}
                                                    />
                                                ) : (
                                                    activeChat.name.charAt(0).toUpperCase()
                                                )}
                                            </div>
                                            {activeChat.hasFailedMessage ? (
                                                <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-rose-600 border-2 border-[#202c33] flex items-center justify-center text-[8px] text-white" title="Fallo de Envío">
                                                    !
                                                </span>
                                            ) : activeChat.isFromAd ? (
                                                <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-[#00a884] border-2 border-[#202c33] flex items-center justify-center text-[8px]" title="Lead de Pauta">
                                                    📢
                                                </span>
                                            ) : null}
                                        </div>

                                        {/* Nombre del Contacto + Teléfono/Estado estilo WhatsApp */}
                                        <div className="min-w-0">
                                            <div className="flex items-center gap-1.5">
                                                <h2 className={`text-[15px] font-medium truncate ${currentTheme.textPrimary}`}>
                                                    {activeChat.name}
                                                </h2>
                                                {activeChat.hasFailedMessage && (
                                                    <span className="bg-rose-600/20 text-rose-400 text-[9px] font-semibold px-1.5 py-0.5 rounded-full shrink-0">
                                                        Fallo envío
                                                    </span>
                                                )}
                                                {activeChat.isFromAd && (
                                                    <span className={`text-[9px] font-semibold px-1.5 py-0.5 rounded-full shrink-0 ${
                                                        isLightTheme ? 'bg-blue-100 text-blue-700' : 'bg-[#182229] text-[#53bdeb]'
                                                    }`}>
                                                        Pauta Meta
                                                    </span>
                                                )}
                                            </div>
                                            <div className={`text-[11.5px] flex items-center gap-2 truncate ${currentTheme.textSecondary}`}>
                                                <span className="font-mono">{formatPhoneNumber(activeChat.phone)}</span>
                                                <button
                                                    type="button"
                                                    onClick={() => handleCopyPhone(activeChat.phone)}
                                                    className="hover:text-[#00a884] transition-colors cursor-pointer inline-flex items-center"
                                                    title="Copiar número"
                                                >
                                                    {copiedPhone ? <Check size={11} className="text-[#00a884]" /> : <Copy size={11} />}
                                                </button>
                                                <a
                                                    href={`tel:${activeChat.phone.replace(/\D/g, "")}`}
                                                    onClick={() => logCrmAudit('CLICK_TEL_LINK', {
                                                        conversationId: activeChat.id,
                                                        contactName: activeChat.name,
                                                        phone: activeChat.phone.replace(/\D/g, ""),
                                                        copiedText: `tel:${activeChat.phone.replace(/\D/g, "")}`,
                                                    })}
                                                    className="hover:text-[#00a884] transition-colors inline-flex items-center"
                                                    title="Llamar teléfono"
                                                >
                                                    <Phone size={11} />
                                                </a>
                                                <button
                                                    type="button"
                                                    onClick={() => {
                                                        const url = prompt('Ingresa la URL de la foto de perfil para este contacto:', activeChat.profilePic || '');
                                                        if (url !== null) {
                                                            handleSaveContactPhoto(activeChat.phone, url);
                                                        }
                                                    }}
                                                    className="hover:text-[#00a884] transition-colors inline-flex items-center cursor-pointer"
                                                    title="Actualizar foto de perfil"
                                                >
                                                    <Camera size={11} />
                                                </button>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Toolbar de Acciones WhatsApp + CRM */}
                                    <div className="flex items-center gap-1.5 shrink-0">
                                        {activeChat.hasFailedMessage && (
                                            <button
                                                onClick={() => handleRetryFailedMessage(activeChat.failedMessage?.id, false)}
                                                disabled={isRetrying}
                                                className="h-8 bg-amber-500 hover:bg-amber-400 text-black font-semibold text-xs px-2.5 rounded-full transition-all flex items-center gap-1 cursor-pointer disabled:opacity-50"
                                                title="Motor de reintento inteligente activo"
                                            >
                                                {isRetrying ? <Loader2 size={13} className="animate-spin" /> : <RefreshCw size={13} />}
                                                <span className="hidden sm:inline">{isRetrying ? 'Reintentando...' : `${autoRetryCountdown}s`}</span>
                                            </button>
                                        )}

                                        {/* Switch ON / OFF del Bot IA */}
                                        <button
                                            onClick={handleToggleChatBot}
                                            disabled={togglingBot}
                                            className={`h-8 font-medium text-xs px-2.5 rounded-full transition-all flex items-center gap-1.5 cursor-pointer border ${
                                                (activeChat.isBotActive ?? activeChat.status !== 'MANUAL')
                                                    ? (isLightTheme ? 'bg-[#e7fce3] border-[#00a884]/40 text-[#008069]' : 'bg-[#0a332c] border-[#00a884]/40 text-[#00a884]')
                                                    : (isLightTheme ? 'bg-rose-50 border-rose-200 text-rose-700' : 'bg-rose-950/60 border-rose-500/40 text-rose-300')
                                            }`}
                                            title={(activeChat.isBotActive ?? activeChat.status !== 'MANUAL')
                                                ? 'El Bot IA está ACTIVO para este chat. Haz clic para pausarlo y tomar atención manual.'
                                                : 'El Bot IA está PAUSADO (Atención Manual). Haz clic para reactivar el Bot automático.'}
                                        >
                                            {togglingBot ? (
                                                <Loader2 size={13} className="animate-spin" />
                                            ) : (
                                                <Bot size={13} />
                                            )}
                                            <span className="hidden sm:inline">
                                                {(activeChat.isBotActive ?? activeChat.status !== 'MANUAL') ? 'Bot ON' : 'Manual'}
                                            </span>
                                        </button>

                                        {/* Botón Flotante Ficha del Cliente (Auto-guardado) */}
                                        <button
                                            type="button"
                                            onClick={() => setIsClientCardOpen(true)}
                                            className={`h-8 font-medium text-xs px-2.5 rounded-full transition-all flex items-center gap-1 cursor-pointer border ${
                                                isLightTheme
                                                    ? 'bg-sky-50 border-sky-200 text-sky-700 hover:bg-sky-100'
                                                    : 'bg-sky-950/60 border-sky-500/40 text-sky-300 hover:bg-sky-900/60'
                                            }`}
                                            title="Abrir Ficha del Cliente (guardado automático, sin botón Guardar)"
                                        >
                                            <FileText size={13} />
                                            <span className="hidden md:inline">Ficha</span>
                                        </button>

                                        {/* Icono Mini Visto — Checklist de Atención por Chat (Auto-guardado) */}
                                        <button
                                            type="button"
                                            onClick={() => setIsChatChecklistOpen(true)}
                                            className={`h-8 w-8 rounded-full transition-all flex items-center justify-center cursor-pointer border relative ${
                                                isLightTheme
                                                    ? 'bg-emerald-50 border-emerald-200 text-emerald-700 hover:bg-emerald-100'
                                                    : 'bg-emerald-950/60 border-emerald-500/40 text-emerald-300 hover:bg-emerald-900/60'
                                            }`}
                                            title="Abrir Checklist de Atención de este chat (auto-guardado)"
                                        >
                                            <CheckCircle2 size={15} />
                                            {chatChecklistBadge && chatChecklistBadge.convId === activeChat.id && (
                                                <span className="absolute -top-1.5 -right-1.5 text-[8.5px] font-extrabold bg-emerald-500 text-slate-950 rounded-full px-1 leading-tight shadow">
                                                    {chatChecklistBadge.done}
                                                </span>
                                            )}
                                        </button>

                                        {/* Reactivar con Disculpa */}
                                        <button
                                            onClick={handleOpenReengageModal}
                                            className={`h-8 font-medium text-xs px-2.5 rounded-full transition-all flex items-center gap-1.5 cursor-pointer border ${
                                                isLightTheme
                                                    ? 'bg-white hover:bg-[#e9edef] border-[#d1d7db] text-[#54656f]'
                                                    : 'bg-[#2a3942] hover:bg-[#374751] border-[#374751] text-[#d1d7db]'
                                            }`}
                                            title="Reactivar chat con disculpa personalizada según el artículo consultado"
                                        >
                                            <Sparkles size={13} className="text-[#00a884]" />
                                            <span className="hidden lg:inline">Reactivar</span>
                                        </button>

                                        {/* WhatsApp Web Oficial */}
                                        <a
                                            href={`https://wa.me/${activeChat.phone.replace(/\D/g, '')}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            onClick={() => logCrmAudit('OPEN_WA_LINK', {
                                                conversationId: activeChat.id,
                                                contactName: activeChat.name,
                                                phone: activeChat.phone.replace(/\D/g, ''),
                                                copiedText: `wa.me/${activeChat.phone.replace(/\D/g, '')}`,
                                            })}
                                            className="h-8 bg-[#00a884] hover:bg-[#06cf9c] text-[#111b21] font-semibold text-xs px-2.5 rounded-full transition-colors flex items-center gap-1 cursor-pointer"
                                            title="Abrir en WhatsApp Web oficial"
                                        >
                                            <ExternalLink size={13} />
                                            <span className="hidden xl:inline">WA Web</span>
                                        </a>

                                        {/* Papelera / Vaciar mensajes / Restaurar */}
                                        {activeChat.status === 'TRASH' ? (
                                            <>
                                                <button
                                                    onClick={() => handleRestoreChat()}
                                                    className="h-8 bg-[#00a884] hover:bg-[#06cf9c] text-[#111b21] font-semibold text-xs px-2.5 rounded-full transition-all flex items-center gap-1 cursor-pointer"
                                                    title="Restaurar chat a la bandeja activa"
                                                >
                                                    <RotateCcw size={13} />
                                                    <span className="hidden sm:inline">Restaurar</span>
                                                </button>
                                                <button
                                                    onClick={() => handlePermanentDeleteChat()}
                                                    className="w-8 h-8 bg-red-600/20 hover:bg-red-600/40 text-red-400 rounded-full flex items-center justify-center transition-all cursor-pointer"
                                                    title="Eliminar definitivamente este chat"
                                                >
                                                    <Trash2 size={14} />
                                                </button>
                                            </>
                                        ) : (
                                            <>
                                                {activeChat.messages.length > 0 && (
                                                    <button
                                                        type="button"
                                                        onClick={() => handleClearChatMessages()}
                                                        disabled={isClearingMessages}
                                                        className={`h-8 px-2.5 rounded-full flex items-center gap-1 text-xs font-medium transition-colors cursor-pointer disabled:opacity-40 ${
                                                            isLightTheme
                                                                ? 'text-rose-600 hover:bg-rose-50 border border-rose-200/80'
                                                                : 'text-rose-300 hover:bg-rose-500/15 border border-rose-500/30'
                                                        }`}
                                                        title="Eliminar todos los mensajes de este chat (mantiene el contacto)"
                                                    >
                                                        <Trash2 size={13} />
                                                        <span className="hidden md:inline">Vaciar mensajes</span>
                                                    </button>
                                                )}
                                                <button
                                                    onClick={() => handleTrashChat()}
                                                    className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                                                        isLightTheme
                                                            ? 'text-[#54656f] hover:bg-rose-50 hover:text-rose-600'
                                                            : 'text-[#8696a0] hover:bg-[#2a3942] hover:text-rose-400'
                                                    }`}
                                                    title="Mover este chat a la papelera"
                                                >
                                                    <Trash2 size={15} />
                                                </button>
                                            </>
                                        )}
                                    </div>
                                </div>

                                {/* Nivel Inferior Discreto: Categoría, Estado y Asesor */}
                                <div className={`flex items-center justify-between gap-2 flex-wrap pt-1.5 border-t ${currentTheme.rowDivider}`}>
                                    <div className="flex items-center gap-1.5 flex-wrap">
                                        {(() => {
                                            const activeCat = categorizarChat(activeChat);
                                            const meta = activeCat ? CRM_AREA_CATEGORY_MAP[activeCat] : null;
                                            if (!meta) return null;
                                            return (
                                                <span className={`text-[10.5px] font-medium px-2 py-0.5 rounded-full ${
                                                    isLightTheme ? 'bg-white text-[#54656f] border border-[#d1d7db]' : 'bg-[#111b21] text-[#aebac1]'
                                                }`}>
                                                    {meta.icon} {meta.label}
                                                </span>
                                            );
                                        })()}

                                        {isUnanswered(activeChat) && (
                                            <span className={`px-2 py-0.5 rounded-full text-[10.5px] font-medium ${
                                                isLightTheme ? 'bg-amber-100 text-amber-800' : 'bg-amber-500/15 text-amber-300'
                                            }`}>
                                                ⏳ Esperando respuesta
                                            </span>
                                        )}
                                        {hasHighPurchaseIntent(activeChat) && (
                                            <span className={`px-2 py-0.5 rounded-full text-[10.5px] font-medium ${
                                                isLightTheme ? 'bg-orange-100 text-orange-800' : 'bg-orange-500/15 text-orange-300'
                                            }`}>
                                                🔥 Alta Intención
                                            </span>
                                        )}
                                    </div>

                                    {/* Estado de Asignación de Asesor */}
                                    <div className="flex items-center gap-1.5">
                                        <span className={`text-[10.5px] ${currentTheme.textSecondary}`}>Asesor:</span>
                                        {activeChat.ownerName ? (
                                            <button
                                                onClick={() => {
                                                    if (!canAssignLeads) return;
                                                    setChatToAssign(activeChat);
                                                    setAdvisorInput(activeChat.ownerName || "");
                                                    setAssignModalOpen(true);
                                                }}
                                                className={`inline-flex items-center gap-1 text-[11px] font-medium px-2.5 py-0.5 rounded-full ${
                                                    isLightTheme ? 'bg-[#e7fce3] text-[#008069]' : 'bg-[#111b21] text-[#53bdeb]'
                                                } ${canAssignLeads ? 'hover:opacity-80 cursor-pointer' : ''}`}
                                                title={canAssignLeads ? "Clic para reasignar asesor" : undefined}
                                            >
                                                <UserCheck size={11} />
                                                <span>{activeChat.ownerName}</span>
                                            </button>
                                        ) : (
                                            <button
                                                onClick={() => {
                                                    setChatToAssign(activeChat);
                                                    setAdvisorInput("");
                                                    setAssignModalOpen(true);
                                                }}
                                                className={`inline-flex items-center gap-1 text-[11px] font-medium px-2.5 py-0.5 rounded-full cursor-pointer ${
                                                    isLightTheme ? 'bg-amber-100 text-amber-800 hover:bg-amber-200' : 'bg-amber-500/15 text-amber-300 hover:bg-amber-500/25'
                                                }`}
                                                title="Asignar asesor a este chat"
                                            >
                                                <UserPlus size={11} />
                                                <span>Asignar asesor</span>
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* Chat Messages Stream con Doodle Canvas */}
                            <div ref={messagesContainerRef} className="relative z-10 flex-1 px-3 sm:px-8 md:px-12 lg:px-16 py-4 overflow-y-auto space-y-1.5 scroll-smooth">

                                {/* Burbuja de Sistema Oficial WhatsApp (Cifrado / Cloud API) */}
                                <div className="flex justify-center mb-3">
                                    <div className={`px-3.5 py-1.5 rounded-lg text-[11px] text-center max-w-md shadow-sm flex items-center gap-1.5 ${
                                        isLightTheme
                                            ? 'bg-[#ffeecd] text-[#54656f]'
                                            : 'bg-[#182229] text-[#ffd279]'
                                    }`}>
                                        <Lock size={11} className="shrink-0" />
                                        <span>Mensajes gestionados con WhatsApp Cloud API Oficial · ATOMIC Business</span>
                                    </div>
                                </div>

                                {/* 🗑️ BANNER DE CHAT EN PAPELERA */}
                                {activeChat.status === 'TRASH' && (
                                    <div className="p-3 bg-red-950/70 border border-red-500/50 rounded-xl flex items-center justify-between gap-3 text-red-100 text-xs mb-3 backdrop-blur-sm">
                                        <div className="flex items-center gap-2">
                                            <Trash2 size={15} className="text-red-400 shrink-0" />
                                            <span>
                                                <strong>Chat en Papelera:</strong> El bot automático está pausado. Restáuralo para continuar.
                                            </span>
                                        </div>
                                        <div className="flex items-center gap-2 shrink-0">
                                            <button
                                                onClick={() => handleRestoreChat()}
                                                className="px-2.5 py-1 bg-[#00a884] hover:bg-[#06cf9c] text-[#111b21] rounded-lg font-semibold text-xs flex items-center gap-1 cursor-pointer"
                                            >
                                                <RotateCcw size={12} /> Restaurar
                                            </button>
                                            <button
                                                onClick={() => handlePermanentDeleteChat()}
                                                className="px-2.5 py-1 bg-red-700 hover:bg-red-600 text-white rounded-lg font-semibold text-xs flex items-center gap-1 cursor-pointer"
                                            >
                                                <Trash2 size={12} /> Eliminar
                                            </button>
                                        </div>
                                    </div>
                                )}

                                {/* ⚠️ BANNER DE ALERTA DE FALLO EN EL ENVÍO & MOTOR DE REINTENTO INTELIGENTE */}
                                {activeChat.hasFailedMessage && (
                                    <div className="p-3.5 bg-[#1f1610]/95 border border-amber-500/50 rounded-xl space-y-2.5 text-white mb-3 shadow-md">
                                        <div className="flex items-start justify-between gap-3 flex-wrap sm:flex-nowrap">
                                            <div className="flex items-center gap-2.5">
                                                <div className="w-9 h-9 rounded-full bg-amber-500/20 flex items-center justify-center text-amber-300 shrink-0">
                                                    <RefreshCw size={17} className={isRetrying ? "animate-spin text-amber-300" : "text-amber-400"} />
                                                </div>
                                                <div>
                                                    <div className="flex items-center gap-2 flex-wrap">
                                                        <h3 className="text-xs sm:text-sm font-bold text-amber-200">
                                                            Motor de Reintento Inteligente Activo
                                                        </h3>
                                                        <span className="text-[10px] font-mono bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded-full">
                                                            {isRetrying ? '⚡ Conectando con Meta...' : `⏱️ Auto-reintento en ${autoRetryCountdown}s`}
                                                        </span>
                                                    </div>
                                                    <p className="text-[11px] text-slate-300 mt-0.5">
                                                        Meta rechazó o demoró la entrega. Reintentando automáticamente.
                                                    </p>
                                                </div>
                                            </div>
                                        </div>

                                        {activeChat.failedMessage?.errorMessage && (
                                            <div className="p-2 bg-[#111b21] border border-amber-500/30 rounded-lg text-[11px] font-mono text-amber-300 flex items-start justify-between gap-2">
                                                <div>
                                                    <strong className="text-amber-200">Motivo:</strong> {activeChat.failedMessage.errorMessage}
                                                </div>
                                            </div>
                                        )}

                                        <div className="flex flex-wrap items-center gap-2">
                                            <button
                                                onClick={() => handleRetryFailedMessage(activeChat.failedMessage?.id, false)}
                                                disabled={isRetrying}
                                                className="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-black font-semibold text-xs transition-all flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                                            >
                                                {isRetrying ? <Loader2 size={13} className="animate-spin" /> : <RefreshCw size={13} />}
                                                <span>Reintentar Ahora</span>
                                            </button>

                                            <button
                                                onClick={handleResuscitateChat}
                                                disabled={isRetrying}
                                                className="px-3 py-1.5 rounded-lg bg-[#00a884] hover:bg-[#06cf9c] text-[#111b21] font-semibold text-xs transition-all flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                                            >
                                                {isRetrying ? <Loader2 size={13} className="animate-spin" /> : <Bot size={13} />}
                                                <span>Resucitar con IA</span>
                                            </button>

                                            <button
                                                onClick={() => handleSendTemplateWindow('hello_world')}
                                                disabled={isRetrying}
                                                className="px-3 py-1.5 rounded-lg bg-[#202c33] hover:bg-[#2a3942] text-slate-200 font-medium text-xs transition-all flex items-center gap-1.5 cursor-pointer"
                                                title="Si la ventana de 24 horas de Meta expiró, envía una plantilla oficial para reabrirla"
                                            >
                                                <span>📲 Reabrir Ventana 24h</span>
                                            </button>
                                        </div>

                                        {retrySuccessMsg && (
                                            <div className="p-2 rounded-lg bg-[#0a332c] text-xs font-medium text-[#00a884]">
                                                {retrySuccessMsg}
                                            </div>
                                        )}
                                    </div>
                                )}

                                {/* 📢 BANNER DESTACADO DE PAUTA PUBLICITARIA SI EL LEAD PROVIENE DE ANUNCIO */}
                                {activeChat.isFromAd && (
                                    <div className="flex justify-center mb-3">
                                        <div className={`px-3.5 py-2 rounded-xl text-xs flex items-center gap-2.5 shadow-sm max-w-xl ${
                                            isLightTheme
                                                ? 'bg-white/95 border border-[#d1d7db] text-[#111b21]'
                                                : 'bg-[#182229]/95 border border-[#2a3942] text-[#e9edef]'
                                        }`}>
                                            <div className="p-1.5 rounded-full bg-[#00a884]/15 text-[#00a884] shrink-0">
                                                <Megaphone size={13} />
                                            </div>
                                            <div className="min-w-0">
                                                <span className="text-[10px] font-semibold uppercase tracking-wide text-[#00a884] block">
                                                    Lead de Pauta Facebook / Instagram Ads
                                                </span>
                                                <p className="text-[11.5px] font-medium truncate">
                                                    {activeChat.adHeadline ? `Campaña: "${activeChat.adHeadline}"` : 'Campaña Click-to-WhatsApp en vivo'}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {messagesLoading && activeChat.messages.length === 0 ? (
                                    <div className={`text-center text-xs py-10 ${currentTheme.textSecondary}`}>
                                        Cargando historial de mensajes...
                                    </div>
                                ) : activeChat.messages.length === 0 ? (
                                    <div className="text-center py-10 space-y-2">
                                        <div className={`text-xs ${currentTheme.textSecondary}`}>
                                            {messagesError || 'No hay mensajes en este chat.'}
                                        </div>
                                        {messagesError && (
                                            <button
                                                type="button"
                                                onClick={() => activeChatId && loadActiveMessages(activeChatId)}
                                                className="px-3 py-1.5 rounded-lg bg-[#00a884] text-white text-xs font-bold hover:opacity-90 cursor-pointer"
                                            >
                                                Reintentar carga
                                            </button>
                                        )}
                                    </div>
                                ) : (
                                    <>
                                        {messagesError && (
                                            <div className="mx-auto max-w-md mb-2 px-3 py-1.5 rounded-lg bg-amber-500/15 border border-amber-500/40 text-amber-200 text-[11px] flex items-center justify-between gap-2">
                                                <span>{messagesError}</span>
                                                <button
                                                    type="button"
                                                    onClick={() => activeChatId && loadActiveMessages(activeChatId)}
                                                    className="font-bold underline shrink-0 cursor-pointer"
                                                >
                                                    Reintentar
                                                </button>
                                            </div>
                                        )}
                                        {activeChat.messages.map((msg, msgIdx) => {
                                        const isMe = msg.sender === 'me';
                                        const prevMsg = msgIdx > 0 ? activeChat.messages[msgIdx - 1] : null;
                                        const showTail = !prevMsg || prevMsg.sender !== msg.sender;

                                        return (
                                            <div
                                                key={msg.id}
                                                className={`group/msg flex ${isMe ? 'justify-end' : 'justify-start'} ${showTail ? 'mt-2' : 'mt-0.5'}`}
                                            >
                                                <div className={`relative max-w-[86%] sm:max-w-[74%] lg:max-w-[66%] rounded-lg px-2.5 pt-1.5 pb-1.5 text-[13.5px] leading-[19px] space-y-1.5 ${
                                                    isMe
                                                        ? `${currentTheme.messageOut} ${showTail ? 'rounded-tr-none' : ''}`
                                                        : `${currentTheme.messageIn} ${showTail ? 'rounded-tl-none' : ''}`
                                                }`}>
                                                    {/* Cola triangular auténtica de burbuja WhatsApp */}
                                                    {showTail && (
                                                        <svg
                                                            viewBox="0 0 8 13"
                                                            width="8"
                                                            height="13"
                                                            className={`absolute top-0 ${isMe ? '-right-[7px]' : '-left-[7px] -scale-x-100'}`}
                                                            style={{ color: isMe ? currentTheme.bubbleOutHex : currentTheme.bubbleInHex }}
                                                            aria-hidden="true"
                                                        >
                                                            <path
                                                                opacity="0.13"
                                                                fill="#000000"
                                                                d="M5.188 1H0v11.193l6.467-8.625C7.526 2.156 6.958 1 5.188 1z"
                                                            />
                                                            <path
                                                                fill="currentColor"
                                                                d="M5.188 0H0v11.193l6.467-8.625C7.526 1.156 6.958 0 5.188 0z"
                                                            />
                                                        </svg>
                                                    )}

                                                    {/* 📢 PREVIEW CARD: ATRIBUCIÓN DE ANUNCIO FACEBOOK ADS */}
                                                    {msg.referral && (
                                                        <div className={`p-2.5 rounded-lg space-y-1.5 ${
                                                            isLightTheme ? 'bg-black/5 text-[#111b21]' : 'bg-black/25 text-[#e9edef]'
                                                        }`}>
                                                            <div className="flex items-center justify-between border-b border-white/10 pb-1">
                                                                <span className="flex items-center gap-1 text-[10px] font-semibold tracking-wide text-[#00a884] uppercase">
                                                                    <Megaphone size={11} /> {msg.referral.sourceType === 'ad' ? 'Anuncio Facebook Ads' : 'Post Meta'}
                                                                </span>
                                                                {msg.referral.sourceId && (
                                                                    <span className="text-[9px] font-mono opacity-70">
                                                                        ID: {msg.referral.sourceId}
                                                                    </span>
                                                                )}
                                                            </div>

                                                            <div className="flex gap-2.5 items-start">
                                                                {(msg.referral.thumbnailUrl || msg.referral.imageUrl) ? (
                                                                    <img
                                                                        src={msg.referral.thumbnailUrl || msg.referral.imageUrl}
                                                                        alt="Miniatura del Anuncio"
                                                                        referrerPolicy="no-referrer"
                                                                        onError={(e) => {
                                                                            (e.target as HTMLElement).style.display = 'none';
                                                                        }}
                                                                        className="w-14 h-14 rounded-md object-cover shrink-0 bg-black/20"
                                                                    />
                                                                ) : (
                                                                    <div className="w-11 h-11 rounded-md bg-[#00a884]/15 flex items-center justify-center shrink-0 text-[#00a884]">
                                                                        <Megaphone size={16} />
                                                                    </div>
                                                                )}
                                                                <div className="min-w-0 flex-1">
                                                                    <h4 className="font-semibold text-xs leading-snug">
                                                                        {msg.referral.headline || 'Campaña Publicitaria de Meta'}
                                                                    </h4>
                                                                    <p className="text-[11px] opacity-80 line-clamp-2 mt-0.5">
                                                                        {msg.referral.body || 'Lead captado vía Click-to-WhatsApp'}
                                                                    </p>
                                                                </div>
                                                            </div>

                                                            {msg.referral.sourceUrl && (
                                                                <a
                                                                    href={msg.referral.sourceUrl}
                                                                    target="_blank"
                                                                    rel="noopener noreferrer"
                                                                    className="inline-flex items-center gap-1 text-[10.5px] font-medium text-[#53bdeb] hover:underline pt-0.5"
                                                                >
                                                                    <span>Ver anuncio</span> <ExternalLink size={10} />
                                                                </a>
                                                            )}
                                                        </div>
                                                    )}

                                                    {/* 📷 IMAGEN ADJUNTA */}
                                                    {msg.type === 'image' && msg.mediaUrl && (
                                                        <div
                                                            onClick={() => setPreviewImageUrl(msg.mediaUrl || null)}
                                                            className="relative rounded-md overflow-hidden cursor-pointer group bg-black/20"
                                                        >
                                                            <img
                                                                src={msg.mediaUrl}
                                                                alt="Imagen enviada por cliente"
                                                                className="max-h-72 w-full object-contain group-hover:scale-[1.01] transition-transform duration-200"
                                                                loading="lazy"
                                                            />
                                                            <div className="absolute inset-0 bg-black/35 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                                                <span className="bg-black/75 text-white text-[10px] font-semibold px-2.5 py-1 rounded-full flex items-center gap-1">
                                                                    <Eye size={12} /> Ver imagen
                                                                </span>
                                                            </div>
                                                        </div>
                                                    )}

                                                    {/* 🎤 AUDIO / NOTA DE VOZ */}
                                                    {msg.type === 'audio' && msg.mediaUrl && (
                                                        <div className={`p-2 rounded-md space-y-1.5 min-w-[230px] ${
                                                            isLightTheme ? 'bg-black/5' : 'bg-black/25'
                                                        }`}>
                                                            <div className="flex items-center justify-between text-[10px] font-medium text-[#00a884]">
                                                                <div className="flex items-center gap-1.5">
                                                                    <Mic size={13} />
                                                                    <span>Mensaje de voz</span>
                                                                </div>
                                                                <a
                                                                    href={msg.mediaUrl}
                                                                    target="_blank"
                                                                    rel="noopener noreferrer"
                                                                    className="opacity-70 hover:opacity-100 p-0.5 rounded flex items-center"
                                                                    title="Descargar audio"
                                                                >
                                                                    <Download size={12} />
                                                                </a>
                                                            </div>
                                                            <audio
                                                                controls
                                                                className="w-full h-8 rounded accent-[#00a884]"
                                                                preload="metadata"
                                                            >
                                                                <source src={msg.mediaUrl} type="audio/ogg; codecs=opus" />
                                                                <source src={msg.mediaUrl} type="audio/aac" />
                                                                <source src={msg.mediaUrl} type="audio/mpeg" />
                                                                Tu navegador no soporta reproducción directa de audio.
                                                            </audio>
                                                        </div>
                                                    )}

                                                    {/* 🎬 VIDEO INTERACTIVO CON REPRODUCTOR Y LIGHTBOX */}
                                                    {msg.type === 'video' && msg.mediaUrl && (
                                                        <div className="space-y-1.5">
                                                            {failedMedia[msg.id] ? (
                                                                <div className="p-2.5 bg-amber-950/80 border border-amber-500/40 rounded-lg space-y-1.5 text-amber-200">
                                                                    <div className="flex items-center gap-1.5 text-xs font-semibold text-amber-300">
                                                                        <AlertCircle size={14} />
                                                                        <span>Video no disponible · Token expirado</span>
                                                                    </div>
                                                                    <button
                                                                        type="button"
                                                                        onClick={() => {
                                                                            setActiveSettingsTab('credentials');
                                                                            setIsSettingsModalOpen(true);
                                                                        }}
                                                                        className="px-2.5 py-1 bg-amber-500 hover:bg-amber-400 text-black font-semibold text-[10px] rounded-md transition-all flex items-center gap-1 cursor-pointer"
                                                                    >
                                                                        <Key size={11} /> Configurar Token
                                                                    </button>
                                                                </div>
                                                            ) : (
                                                                <>
                                                                    <div className="relative rounded-md overflow-hidden bg-black group">
                                                                        <video
                                                                            controls
                                                                            playsInline
                                                                            preload="metadata"
                                                                            src={msg.mediaUrl}
                                                                            onError={() => setFailedMedia(prev => ({ ...prev, [msg.id]: true }))}
                                                                            className="max-h-72 w-full object-contain bg-black"
                                                                        />
                                                                    </div>
                                                                    <div className="flex items-center gap-1.5">
                                                                        <button
                                                                            type="button"
                                                                            onClick={() => setPreviewVideoUrl(msg.mediaUrl || null)}
                                                                            className="flex-1 py-1 px-2.5 bg-black/25 hover:bg-black/40 text-xs font-medium rounded-md flex items-center justify-center gap-1 transition-all cursor-pointer"
                                                                        >
                                                                            <Film size={12} /> <span>Ampliar video</span>
                                                                        </button>
                                                                        <a
                                                                            href={msg.mediaUrl}
                                                                            target="_blank"
                                                                            rel="noopener noreferrer"
                                                                            className="py-1 px-2.5 bg-black/25 hover:bg-black/40 rounded-md flex items-center justify-center transition-all cursor-pointer"
                                                                            title="Descargar video original"
                                                                        >
                                                                            <Download size={12} />
                                                                        </a>
                                                                    </div>
                                                                </>
                                                            )}
                                                        </div>
                                                    )}

                                                    {/* 📄 DOCUMENTO */}
                                                    {msg.type === 'document' && msg.mediaUrl && (
                                                        <a
                                                            href={msg.mediaUrl}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            className={`p-2.5 rounded-md flex items-center justify-between gap-3 transition-colors ${
                                                                isLightTheme ? 'bg-black/5 hover:bg-black/10' : 'bg-black/25 hover:bg-black/35'
                                                            }`}
                                                        >
                                                            <div className="flex items-center gap-2.5 min-w-0">
                                                                <FileText size={20} className="text-[#00a884] shrink-0" />
                                                                <div className="min-w-0">
                                                                    <span className="font-medium text-xs truncate block">{msg.text || 'Documento adjunto'}</span>
                                                                    <span className="text-[10px] opacity-70">Clic para abrir / descargar</span>
                                                                </div>
                                                            </div>
                                                            <Download size={15} className="opacity-70 shrink-0" />
                                                        </a>
                                                    )}

                                                    {/* TEXTO DEL MENSAJE (O CAPTION O FALLBACK) */}
                                                    {msg.text && msg.type !== 'document' ? (
                                                        <p className="whitespace-pre-wrap break-words">{msg.text}</p>
                                                    ) : !msg.mediaUrl && !msg.referral ? (
                                                        <p className="opacity-75 italic">👋 Cliente inició conversación</p>
                                                    ) : null}

                                                    {/* ⚠️ ALERTA INLINE Y REINTENTO SI EL MENSAJE FALLÓ */}
                                                    {msg.status === 'FAILED' && (
                                                        <div className="mt-1.5 p-2 bg-[#3b1219] border border-rose-500/50 rounded-md flex items-center justify-between gap-2 text-rose-200">
                                                            <div className="flex items-center gap-1.5 text-[10.5px] font-semibold">
                                                                <AlertCircle size={13} className="text-rose-400 shrink-0" />
                                                                <span>Reintentando en {autoRetryCountdown}s</span>
                                                            </div>
                                                            <button
                                                                onClick={() => handleRetryFailedMessage(msg.id, false)}
                                                                disabled={isRetrying}
                                                                className="px-2 py-0.5 bg-amber-500 hover:bg-amber-400 text-black text-[10px] font-semibold rounded transition-colors flex items-center gap-1 cursor-pointer disabled:opacity-50"
                                                                title="Reintentar este mensaje ahora"
                                                            >
                                                                <RefreshCw size={10} className={isRetrying ? 'animate-spin' : ''} />
                                                                <span>Reintentar ya</span>
                                                            </button>
                                                        </div>
                                                    )}

                                                    {/* TIMESTAMP & DOBLE CHECK AZUL OFICIAL WHATSAPP */}
                                                    <div className={`text-[10.5px] flex items-center justify-end gap-1 leading-none pt-0.5 ${
                                                        msg.status === 'FAILED'
                                                            ? 'text-rose-400 font-semibold'
                                                            : isLightTheme
                                                            ? 'text-[#667781]'
                                                            : isMe
                                                            ? 'text-[#ffffff99]'
                                                            : 'text-[#8696a0]'
                                                    }`}>
                                                        <span>{msg.time}</span>
                                                        {msg.status === 'FAILED' ? (
                                                            <AlertCircle size={11} className="text-rose-400" />
                                                        ) : isMe ? (
                                                            <CheckCheck size={14} className="text-[#53bdeb]" />
                                                        ) : null}
                                                        <button
                                                            type="button"
                                                            onClick={() => handleDeleteMessage(msg.id)}
                                                            disabled={deletingMsgId === msg.id}
                                                            title="Eliminar este mensaje"
                                                            aria-label="Eliminar mensaje"
                                                            className="ml-1 opacity-55 sm:opacity-0 sm:group-hover/msg:opacity-100 focus:opacity-100 hover:text-rose-400 transition-opacity cursor-pointer disabled:opacity-30"
                                                        >
                                                            <Trash2 size={11} />
                                                        </button>
                                                    </div>

                                                </div>
                                            </div>
                                        );
                                    })}
                                    </>
                                )}
                                <div ref={messagesEndRef} />
                            </div>

                            {/* Attachment Preview Chip */}
                            {pendingAttachment && (
                                <div className={`relative z-10 px-4 py-2 border-t flex items-center justify-between ${currentTheme.inputBarBg}`}>
                                    <div className="flex items-center gap-2.5">
                                        {pendingAttachment.mediaType === 'image' ? (
                                            <img src={pendingAttachment.url} alt="Adjunto" className="w-10 h-10 rounded-lg object-cover border border-[#00a884]/40" />
                                        ) : (
                                            <div className="w-10 h-10 rounded-lg bg-[#00a884]/15 flex items-center justify-center text-[#00a884]">
                                                <FileText size={18} />
                                            </div>
                                        )}
                                        <div>
                                            <p className={`text-xs font-medium truncate max-w-[220px] ${currentTheme.textPrimary}`}>{pendingAttachment.filename}</p>
                                            <p className="text-[10px] text-[#00a884] font-semibold uppercase">{pendingAttachment.mediaType}</p>
                                        </div>
                                    </div>
                                    <button
                                        onClick={() => setPendingAttachment(null)}
                                        className={`p-1.5 rounded-full transition-colors cursor-pointer ${
                                            isLightTheme ? 'text-[#54656f] hover:bg-black/5 hover:text-rose-600' : 'text-[#8696a0] hover:bg-[#2a3942] hover:text-rose-400'
                                        }`}
                                        title="Quitar archivo"
                                    >
                                        <X size={15} />
                                    </button>
                                </div>
                            )}

                            {/* Barra rápida de emojis estilo WhatsApp Web */}
                            {isEmojiBarOpen && (
                                <div className={`relative z-10 px-4 py-2 border-t flex items-center gap-1.5 overflow-x-auto scrollbar-none ${currentTheme.inputBarBg}`}>
                                    {['😊', '👋', '✅', '📦', '⚡', '🙏', '👍', '📍', '💳', '🔥', '🎉', '💬'].map((em) => (
                                        <button
                                            key={em}
                                            type="button"
                                            onClick={() => setInputText((prev) => `${prev}${em}`)}
                                            className={`w-8 h-8 rounded-full text-base flex items-center justify-center shrink-0 transition-transform hover:scale-110 cursor-pointer ${
                                                isLightTheme ? 'hover:bg-black/5' : 'hover:bg-[#2a3942]'
                                            }`}
                                        >
                                            {em}
                                        </button>
                                    ))}
                                    <button
                                        type="button"
                                        onClick={() => setIsEmojiBarOpen(false)}
                                        className={`ml-auto p-1 rounded-full cursor-pointer ${currentTheme.textSecondary}`}
                                        title="Cerrar emojis"
                                    >
                                        <X size={14} />
                                    </button>
                                </div>
                            )}

                            {/* Chat Input Bar Idéntica a WhatsApp Web */}
                            <div className={`relative z-10 px-2.5 sm:px-4 py-2 border-t ${currentTheme.inputBarBg} flex items-center gap-1 sm:gap-2 shrink-0`}>
                                <input
                                    type="file"
                                    ref={fileInputRef}
                                    onChange={handleFileSelect}
                                    className="hidden"
                                    accept="image/*,video/*,audio/*,.pdf,.doc,.docx"
                                />
                                <button
                                    type="button"
                                    onClick={() => setIsEmojiBarOpen((prev) => !prev)}
                                    className={`w-9 h-9 rounded-full flex items-center justify-center transition-colors cursor-pointer shrink-0 ${
                                        isEmojiBarOpen
                                            ? 'text-[#00a884] bg-[#00a884]/10'
                                            : isLightTheme
                                            ? 'text-[#54656f] hover:bg-black/5'
                                            : 'text-[#8696a0] hover:text-[#e9edef] hover:bg-[#2a3942]'
                                    }`}
                                    title="Insertar emoji"
                                >
                                    <Smile size={20} />
                                </button>
                                <button
                                    type="button"
                                    onClick={() => fileInputRef.current?.click()}
                                    disabled={isUploadingAttachment}
                                    className={`w-9 h-9 rounded-full flex items-center justify-center transition-colors cursor-pointer disabled:opacity-40 shrink-0 ${
                                        isLightTheme
                                            ? 'text-[#54656f] hover:bg-black/5'
                                            : 'text-[#8696a0] hover:text-[#e9edef] hover:bg-[#2a3942]'
                                    }`}
                                    title="Adjuntar imagen, audio o documento"
                                >
                                    {isUploadingAttachment ? <Loader2 size={18} className="animate-spin text-[#00a884]" /> : <Paperclip size={19} />}
                                </button>
                                <button
                                    type="button"
                                    onClick={handleSendCatalogToClient}
                                    disabled={sendingCatalog}
                                    className={`w-9 h-9 rounded-full flex items-center justify-center transition-colors cursor-pointer disabled:opacity-40 shrink-0 ${
                                        isLightTheme
                                            ? 'text-[#54656f] hover:text-[#008069] hover:bg-black/5'
                                            : 'text-[#8696a0] hover:text-[#00a884] hover:bg-[#2a3942]'
                                    }`}
                                    title="Enviar Catálogo Oficial de Productos a este cliente por WhatsApp"
                                >
                                    {sendingCatalog ? <Loader2 size={18} className="animate-spin text-[#00a884]" /> : <ShoppingBag size={18} />}
                                </button>
                                <input
                                    type="text"
                                    value={inputText}
                                    onChange={(e) => setInputText(e.target.value)}
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter') {
                                            setIsEmojiBarOpen(false);
                                            handleSendMessage();
                                        }
                                    }}
                                    placeholder={
                                        pendingAttachment
                                            ? "Añadir un comentario..."
                                            : (!activeChat.ownerName
                                                ? "Escribe un mensaje (se te asignará al enviar)..."
                                                : "Escribe un mensaje")
                                    }
                                    className={`flex-1 ${currentTheme.inputFieldBg} rounded-lg px-3.5 py-2.5 text-[14px] focus:outline-none transition-colors`}
                                />
                                <button
                                    onClick={() => {
                                        setIsEmojiBarOpen(false);
                                        handleSendMessage();
                                    }}
                                    disabled={(!inputText.trim() && !pendingAttachment) || isUploadingAttachment}
                                    className={`w-10 h-10 rounded-full flex items-center justify-center transition-all cursor-pointer shrink-0 ${
                                        (inputText.trim() || pendingAttachment) && !isUploadingAttachment
                                            ? 'bg-[#00a884] hover:bg-[#06cf9c] text-[#111b21] shadow-sm'
                                            : (isLightTheme ? 'text-[#54656f] opacity-50' : 'text-[#8696a0] opacity-50')
                                    }`}
                                    title="Enviar mensaje"
                                >
                                    <Send size={18} />
                                </button>
                            </div>
                        </>
                    ) : (
                        <div className="relative z-10 flex-1 flex flex-col items-center justify-center p-6 text-center max-w-2xl mx-auto space-y-6">
                            <div className="relative flex flex-col items-center">
                                <div className={`w-20 h-20 rounded-full flex items-center justify-center shadow-sm mb-3 ${
                                    isLightTheme ? 'bg-white border border-[#d1d7db]' : 'bg-[#202c33] border border-[#2a3942]'
                                }`}>
                                    <WhatsAppLogoIcon className="w-11 h-11" />
                                </div>
                            </div>

                            <div className="space-y-1.5">
                                <h3 className={`text-2xl font-light tracking-tight ${currentTheme.textPrimary}`}>
                                    WhatsApp Business · ATOMIC
                                </h3>
                                <p className={`text-[13px] max-w-md mx-auto leading-relaxed ${currentTheme.textSecondary}`}>
                                    Envía y recibe mensajes al instante, gestiona pautas de Meta Ads y atiende clientes desde una interfaz oficial sincronizada.
                                </p>
                            </div>

                            {/* Tarjetas de Métricas Rápidas en Vivo */}
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 w-full">
                                <div
                                    onClick={() => setActiveCrmTab('UNANSWERED')}
                                    className={`p-3 rounded-xl border transition-all cursor-pointer text-left group ${
                                        isLightTheme
                                            ? 'bg-white/95 border-[#d1d7db] hover:border-amber-400'
                                            : 'bg-[#202c33]/95 border-[#2a3942] hover:border-amber-500/50'
                                    }`}
                                >
                                    <div className="flex items-center justify-between text-amber-400 mb-1">
                                        <Bell size={14} />
                                        <span className={`text-[10px] font-mono ${currentTheme.textSecondary} group-hover:text-amber-400`}>Ver</span>
                                    </div>
                                    <div className={`text-xl font-semibold ${currentTheme.textPrimary}`}>{unansweredCount}</div>
                                    <div className={`text-[11px] ${currentTheme.textSecondary}`}>Sin responder</div>
                                </div>

                                <div
                                    onClick={() => setActiveCrmTab('HOT_LEADS')}
                                    className={`p-3 rounded-xl border transition-all cursor-pointer text-left group ${
                                        isLightTheme
                                            ? 'bg-white/95 border-[#d1d7db] hover:border-orange-400'
                                            : 'bg-[#202c33]/95 border-[#2a3942] hover:border-orange-500/50'
                                    }`}
                                >
                                    <div className="flex items-center justify-between text-orange-400 mb-1">
                                        <Flame size={14} />
                                        <span className={`text-[10px] font-mono ${currentTheme.textSecondary} group-hover:text-orange-400`}>Ver</span>
                                    </div>
                                    <div className={`text-xl font-semibold ${currentTheme.textPrimary}`}>{hotLeadsCount}</div>
                                    <div className={`text-[11px] ${currentTheme.textSecondary}`}>Alta intención</div>
                                </div>

                                <div
                                    onClick={() => setActiveCrmTab('PAUTAS')}
                                    className={`p-3 rounded-xl border transition-all cursor-pointer text-left group ${
                                        isLightTheme
                                            ? 'bg-white/95 border-[#d1d7db] hover:border-[#00a884]'
                                            : 'bg-[#202c33]/95 border-[#2a3942] hover:border-[#53bdeb]/50'
                                    }`}
                                >
                                    <div className="flex items-center justify-between text-[#53bdeb] mb-1">
                                        <Megaphone size={14} />
                                        <span className={`text-[10px] font-mono ${currentTheme.textSecondary} group-hover:text-[#53bdeb]`}>Ver</span>
                                    </div>
                                    <div className={`text-xl font-semibold ${currentTheme.textPrimary}`}>{pautasCount}</div>
                                    <div className={`text-[11px] ${currentTheme.textSecondary}`}>Pautas Meta</div>
                                </div>

                                <div
                                    onClick={() => setActiveCrmTab('MY_LEADS')}
                                    className={`p-3 rounded-xl border transition-all cursor-pointer text-left group ${
                                        isLightTheme
                                            ? 'bg-white/95 border-[#d1d7db] hover:border-[#00a884]'
                                            : 'bg-[#202c33]/95 border-[#2a3942] hover:border-[#00a884]/60'
                                    }`}
                                >
                                    <div className="flex items-center justify-between text-[#00a884] mb-1">
                                        <UserCheck size={14} />
                                        <span className={`text-[10px] font-mono ${currentTheme.textSecondary} group-hover:text-[#00a884]`}>Ver</span>
                                    </div>
                                    <div className={`text-xl font-semibold ${currentTheme.textPrimary}`}>{myLeadsCount}</div>
                                    <div className={`text-[11px] ${currentTheme.textSecondary}`}>Mis chats</div>
                                </div>
                            </div>

                            {/* Acciones Rápidas */}
                            {filteredChats.length > 0 && (
                                <button
                                    type="button"
                                    onClick={() => handleSelectChat(filteredChats[0])}
                                    className="px-5 py-2.5 rounded-full bg-[#00a884] hover:bg-[#06cf9c] text-[#111b21] font-semibold text-xs transition-all shadow-sm flex items-center gap-2 cursor-pointer"
                                >
                                    <Zap size={14} /> <span>Abrir chat: {filteredChats[0].name}</span>
                                </button>
                            )}

                            {/* Cheat-Sheet de Atajos + Sello Oficial WhatsApp */}
                            <div className={`pt-4 border-t ${currentTheme.rowDivider} w-full space-y-2.5`}>
                                <div className={`flex items-center justify-center gap-5 text-[11px] font-mono flex-wrap ${currentTheme.textSecondary}`}>
                                    <span className="flex items-center gap-1.5">
                                        <kbd className={`px-1.5 py-0.5 rounded font-semibold ${isLightTheme ? 'bg-white border border-[#d1d7db] text-[#111b21]' : 'bg-[#202c33] border border-[#2a3942] text-[#e9edef]'}`}>Esc</kbd>
                                        <span>Volver</span>
                                    </span>
                                    <span className="flex items-center gap-1.5">
                                        <kbd className={`px-1.5 py-0.5 rounded font-semibold ${isLightTheme ? 'bg-white border border-[#d1d7db] text-[#111b21]' : 'bg-[#202c33] border border-[#2a3942] text-[#e9edef]'}`}>/</kbd>
                                        <span>Buscar</span>
                                    </span>
                                    <span className="flex items-center gap-1.5">
                                        <kbd className={`px-1.5 py-0.5 rounded font-semibold ${isLightTheme ? 'bg-white border border-[#d1d7db] text-[#111b21]' : 'bg-[#202c33] border border-[#2a3942] text-[#e9edef]'}`}>Alt + ↑/↓</kbd>
                                        <span>Navegar chats</span>
                                    </span>
                                </div>
                                <p className={`text-[11px] flex items-center justify-center gap-1.5 ${currentTheme.textSecondary}`}>
                                    <Lock size={11} /> Conectado de forma segura mediante Meta Cloud API Oficial
                                </p>
                            </div>
                        </div>
                    )}

                </div>

                {/* Divisor arrastrable del borde derecho de la Ventana de Chat (Desktop) */}
                <div
                    role="separator"
                    aria-orientation="vertical"
                    aria-label="Redimensionar ventana de chat"
                    title="Arrastra para ajustar el ancho de la ventana de chat · Doble clic para ocupar todo el ancho"
                    onMouseDown={(e) => startResize('chat', e)}
                    onDoubleClick={() => {
                        setChatWindowMaxWidth(null);
                        try { localStorage.removeItem('atomic_crm_chat_width'); } catch (_) {}
                    }}
                    className={`hidden lg:flex w-[8px] -ml-[4px] z-20 cursor-col-resize items-center justify-center group shrink-0 select-none ${
                        activeResize === 'chat' ? 'bg-[#00a884]/25' : 'hover:bg-[#00a884]/15'
                    } transition-colors`}
                >
                    <GripVertical
                        size={12}
                        className={`transition-colors ${
                            activeResize === 'chat'
                                ? 'text-[#00a884]'
                                : isLightTheme
                                ? 'text-[#9aa7b0] group-hover:text-[#008069]'
                                : 'text-[#4c5c66] group-hover:text-[#00a884]'
                        }`}
                    />
                </div>

                {chatWindowMaxWidth !== null && (
                    <div
                        className={`hidden lg:flex flex-1 min-w-[60px] flex-col items-center justify-center text-center p-4 select-none ${
                            isLightTheme ? 'text-[#667781]' : 'text-[#8696a0]'
                        }`}
                    >
                        <button
                            type="button"
                            onClick={() => {
                                setChatWindowMaxWidth(null);
                                try { localStorage.removeItem('atomic_crm_chat_width'); } catch (_) {}
                            }}
                            className={`px-3 py-1.5 rounded-full text-[11px] font-medium border transition-colors cursor-pointer ${
                                isLightTheme
                                    ? 'bg-white hover:bg-[#f0f2f5] border-[#d1d7db] text-[#54656f]'
                                    : 'bg-[#111b21] hover:bg-[#202c33] border-[#2a3942] text-[#aebac1]'
                            }`}
                        >
                            Expandir ventana completa
                        </button>
                    </div>
                )}

            </div>

            {/* ═════════════════════════════════════════════════════════════ */}
            {/* 🔍 MODAL: LIGHTBOX / ZOOM DE IMAGEN                           */}
            {/* ═════════════════════════════════════════════════════════════ */}
            {previewImageUrl && (
                <div
                    onClick={() => setPreviewImageUrl(null)}
                    className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-md flex items-center justify-center p-4 cursor-pointer"
                >
                    <div className="relative max-w-4xl max-h-[90vh] w-full flex flex-col items-center">
                        <button
                            onClick={() => setPreviewImageUrl(null)}
                            className="absolute -top-10 right-0 text-white hover:text-rose-400 font-bold text-xs bg-slate-800/80 px-3 py-1.5 rounded-lg flex items-center gap-1"
                        >
                            <X size={16} /> Cerrar vista previa
                        </button>
                        <img
                            src={previewImageUrl}
                            alt="Vista previa en alta resolución"
                            className="max-h-[85vh] w-auto object-contain rounded-xl border border-white/20 shadow-2xl"
                        />
                        <a
                            href={previewImageUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="mt-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs px-4 py-2 rounded-xl flex items-center gap-2 shadow-lg"
                        >
                            <Download size={14} /> Descargar Imagen Original
                        </a>
                    </div>
                </div>
            )}

            {/* ═════════════════════════════════════════════════════════════ */}
            {/* 🎬 MODAL: LIGHTBOX / REPRODUCTOR DE VIDEO EN ALTA DEFINICIÓN  */}
            {/* ═════════════════════════════════════════════════════════════ */}
            {previewVideoUrl && (
                <div
                    onClick={() => setPreviewVideoUrl(null)}
                    className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-md flex items-center justify-center p-4 cursor-pointer"
                >
                    <div
                        onClick={(e) => e.stopPropagation()}
                        className="relative max-w-4xl max-h-[90vh] w-full flex flex-col items-center cursor-default"
                    >
                        <button
                            onClick={() => setPreviewVideoUrl(null)}
                            className="absolute -top-10 right-0 text-white hover:text-rose-400 font-bold text-xs bg-slate-800/90 px-3 py-1.5 rounded-lg flex items-center gap-1 cursor-pointer"
                        >
                            <X size={16} /> Cerrar reproductor
                        </button>
                        <video
                            controls
                            autoPlay
                            playsInline
                            src={previewVideoUrl}
                            className="max-h-[75vh] w-full object-contain rounded-2xl border border-cyan-500/30 shadow-2xl bg-black"
                        />
                        <div className="mt-3 flex items-center gap-3">
                            <a
                                href={previewVideoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs px-4 py-2 rounded-xl flex items-center gap-2 shadow-lg"
                            >
                                <Download size={14} /> Descargar Video MP4
                            </a>
                            <a
                                href={previewVideoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs px-4 py-2 rounded-xl flex items-center gap-2 border border-slate-700 shadow-lg"
                            >
                                <ExternalLink size={14} /> Abrir en nueva pestaña
                            </a>
                        </div>
                    </div>
                </div>
            )}

            {/* ═════════════════════════════════════════════════════════════ */}
            {/* ⚙️ MODAL: AJUSTES, TOKEN & PERFIL DE WHATSAPP BUSINESS       */}
            {/* ═════════════════════════════════════════════════════════════ */}
            {/* MODAL ENVÍO MASIVO & ASISTENTE IA DE PLANTILLAS META */}
            {isBroadcastModalOpen && (
                <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-4">
                    <div className="bg-[#0b131f] border border-cyan-500/40 rounded-3xl max-w-4xl w-full p-5 sm:p-7 max-h-[92vh] overflow-y-auto relative animate-in fade-in zoom-in duration-200 shadow-2xl">

                        {/* Cabecera del Modal */}
                        <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-5">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-500/20 text-slate-950 font-black">
                                    <Megaphone size={20} />
                                </div>
                                <div>
                                    <h2 className="text-lg sm:text-xl font-black text-white flex items-center gap-2">
                                        Envío Masivo & IA de Plantillas Meta
                                        <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/30">
                                            Cloud API 2026
                                        </span>
                                    </h2>
                                    <p className="text-xs text-slate-400">
                                        Campañas oficiales de WhatsApp con estimación de presupuesto y optimización de aprobación Facebook.
                                    </p>
                                </div>
                            </div>
                            <button
                                onClick={() => setIsBroadcastModalOpen(false)}
                                className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white flex items-center justify-center font-bold cursor-pointer transition-colors"
                            >
                                ✕
                            </button>
                        </div>

                        {/* Selector de Pestañas del Modal */}
                        <div className="flex gap-2 p-1.5 rounded-2xl bg-slate-900/80 border border-white/10 mb-6">
                            <button
                                onClick={() => setBroadcastTab('BROADCAST')}
                                className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer ${
                                    broadcastTab === 'BROADCAST'
                                        ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 font-black shadow-md'
                                        : 'text-slate-400 hover:text-white'
                                }`}
                            >
                                <Megaphone size={14} />
                                <span>1. Envío Masivo & Presupuesto Meta</span>
                            </button>
                            <button
                                onClick={() => setBroadcastTab('AI_OPTIMIZER')}
                                className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer ${
                                    broadcastTab === 'AI_OPTIMIZER'
                                        ? 'bg-gradient-to-r from-fuchsia-500 to-indigo-600 text-white font-black shadow-md'
                                        : 'text-slate-400 hover:text-white'
                                }`}
                            >
                                <Sparkles size={14} className="text-amber-300" />
                                <span>2. ✨ Generador IA de Plantillas (Meta Aprobación)</span>
                            </button>
                        </div>

                        {/* PESTAÑA 1: ENVÍO MASIVO & PRESUPUESTO */}
                        {broadcastTab === 'BROADCAST' && (
                            <div className="space-y-6">
                                {/* Segmentación de Audiencia */}
                                <div>
                                    <label className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-300 mb-2 flex items-center justify-between">
                                        <span>Seleccionar Segmento de Audiencia</span>
                                        <span className="text-cyan-400 text-[11px] font-sans">
                                            Total elegibles: {broadcastData?.totalEligible ?? '...'} contactos
                                        </span>
                                    </label>
                                    <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-2">
                                        {[
                                            { id: 'ALL', label: 'Todos', icon: '🌐', count: broadcastData?.segments?.ALL ?? broadcastData?.totalEligible ?? 0 },
                                            ...CRM_AREA_CATEGORIES.map((cat) => ({
                                                id: cat.id.toUpperCase(),
                                                label: cat.shortLabel,
                                                icon: cat.icon,
                                                count: broadcastData?.segments?.[cat.id.toUpperCase()] ?? 0,
                                            })),
                                            { id: 'UNANSWERED', label: 'Sin Responder', icon: '⏳', count: broadcastData?.segments?.UNANSWERED ?? 0 },
                                        ].map(seg => (
                                            <button
                                                key={seg.id}
                                                type="button"
                                                onClick={() => setSelectedBroadcastSegment(seg.id)}
                                                className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                                                    selectedBroadcastSegment === seg.id
                                                        ? 'bg-cyan-500/15 border-cyan-400 ring-1 ring-cyan-400/40'
                                                        : 'bg-white/[0.02] border-white/10 hover:border-white/20'
                                                }`}
                                            >
                                                <div className="text-sm">{seg.icon}</div>
                                                <div className="text-xs font-bold text-white mt-1">{seg.label}</div>
                                                <div className="text-[10px] text-cyan-400 font-mono font-bold">{seg.count} contactos</div>
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* Calculadora de Presupuesto Meta Cloud API */}
                                <div className="p-4 rounded-2xl bg-gradient-to-r from-blue-950/40 via-cyan-950/40 to-slate-900 border border-cyan-500/30">
                                    <div className="flex items-center justify-between mb-3 border-b border-white/10 pb-2">
                                        <span className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-300 flex items-center gap-1.5">
                                            <ShieldCheck size={14} /> Presupuesto Meta Business Cloud API
                                        </span>
                                        <span className="text-[10px] font-mono text-slate-400">
                                            Tarifa Estándar Ecuador / Latam
                                        </span>
                                    </div>
                                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
                                        <div className="p-2.5 rounded-xl bg-white/5 border border-white/5">
                                            <span className="text-[10px] text-slate-400 block">Destinatarios</span>
                                            <strong className="text-sm sm:text-base font-black text-white">
                                                {broadcastData?.segments?.[selectedBroadcastSegment] ?? broadcastData?.totalEligible ?? 0}
                                            </strong>
                                        </div>
                                        <div className="p-2.5 rounded-xl bg-white/5 border border-white/5">
                                            <span className="text-[10px] text-slate-400 block">Costo / Conversación</span>
                                            <strong className="text-sm sm:text-base font-black text-cyan-300">
                                                ${broadcastData?.metaPricePerMessageUsd ?? 0.038} USD
                                            </strong>
                                        </div>
                                        <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30">
                                            <span className="text-[10px] text-cyan-300 font-bold block">Presupuesto Estimado</span>
                                            <strong className="text-base sm:text-lg font-black text-emerald-400">
                                                ${(((broadcastData?.segments?.[selectedBroadcastSegment] ?? broadcastData?.totalEligible ?? 0) * (broadcastData?.metaPricePerMessageUsd ?? 0.038))).toFixed(2)} USD
                                            </strong>
                                        </div>
                                        <div className="p-2.5 rounded-xl bg-white/5 border border-white/5">
                                            <span className="text-[10px] text-slate-400 block">Tasa de Entrega</span>
                                            <strong className="text-sm sm:text-base font-black text-cyan-400">
                                                ~98.5%
                                            </strong>
                                        </div>
                                    </div>
                                </div>

                                {/* Selector de Plantillas Pre-Aprobadas */}
                                <div>
                                    <label className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-300 mb-2">
                                        Plantillas Pre-Aprobadas Oficiales
                                    </label>
                                    <div className="flex flex-wrap gap-2 mb-3">
                                        {(broadcastData?.templates || []).map((tpl: any) => (
                                            <button
                                                key={tpl.id}
                                                type="button"
                                                onClick={() => {
                                                    setSelectedBroadcastTemplateId(tpl.id);
                                                    setCustomBroadcastBody(tpl.body);
                                                }}
                                                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer border ${
                                                    selectedBroadcastTemplateId === tpl.id
                                                        ? 'bg-cyan-500 text-slate-950 border-cyan-400 font-black shadow-sm'
                                                        : 'bg-white/5 text-slate-300 border-white/10 hover:border-white/20'
                                                }`}
                                            >
                                                {tpl.title}
                                            </button>
                                        ))}
                                    </div>

                                    {/* Editor de Texto del Mensaje */}
                                    <div className="space-y-1.5">
                                        <div className="flex items-center justify-between text-[11px] text-slate-400">
                                            <span>Cuerpo del Mensaje (usa <code>{`{{1}}`}</code> para el nombre del cliente):</span>
                                            <span>{customBroadcastBody.length} caracteres</span>
                                        </div>
                                        <textarea
                                            rows={6}
                                            value={customBroadcastBody}
                                            onChange={(e) => setCustomBroadcastBody(e.target.value)}
                                            placeholder="Redacta el mensaje masivo..."
                                            className="w-full bg-[#070e17] border border-white/15 rounded-2xl p-3.5 text-xs text-slate-100 placeholder-slate-600 focus:outline-none focus:border-cyan-500 transition-colors font-sans"
                                        />
                                    </div>
                                </div>

                                {/* Vista Previa en Mockup WhatsApp */}
                                <div className="p-4 rounded-2xl bg-[#0b141a] border border-[#202c33] max-w-lg mx-auto shadow-inner">
                                    <div className="flex items-center justify-between text-[10px] text-slate-400 pb-2 border-b border-[#202c33] mb-3">
                                        <span className="flex items-center gap-1">
                                            <Phone size={10} className="text-emerald-400" /> Vista Previa en Celular del Cliente
                                        </span>
                                        <span>ATOMIC Electronics (Oficial)</span>
                                    </div>
                                    <div className="bg-[#005c4b] text-[#e9edef] rounded-2xl rounded-tr-none p-3.5 text-xs shadow space-y-2 whitespace-pre-wrap leading-relaxed">
                                        <div>{customBroadcastBody.replace(/\{\{1\}\}/g, 'Carlos')}</div>
                                        <div className="flex items-center justify-end gap-1 text-[9px] text-slate-300 font-mono">
                                            <span>10:30 AM</span>
                                            <CheckCheck size={12} className="text-cyan-300" />
                                        </div>
                                    </div>
                                </div>

                                {/* Resultado de Envío si se ejecutó */}
                                {broadcastResult && (
                                    <div className="p-4 rounded-2xl bg-emerald-950/40 border border-emerald-500/40 text-emerald-200 text-xs">
                                        <h4 className="font-bold text-emerald-300 mb-1 flex items-center gap-1.5">
                                            <CheckCircle2 size={16} /> Envío Masivo Ejecutado Exitosamente
                                        </h4>
                                        <p>{broadcastResult.message}</p>
                                    </div>
                                )}

                                {/* Botón de Disparo Masivo */}
                                <div className="pt-2 border-t border-white/10 flex items-center justify-between flex-wrap gap-3">
                                    <div className="text-xs text-slate-400">
                                        <strong className="text-white">Doble Confirmación:</strong> El sistema pedirá validación final antes de emitir los mensajes por Meta API.
                                    </div>
                                    <button
                                        type="button"
                                        disabled={isSendingBroadcast}
                                        onClick={handleSendBroadcast}
                                        className="px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-black text-sm flex items-center gap-2 shadow-lg shadow-emerald-500/20 cursor-pointer disabled:opacity-50 transition-all"
                                    >
                                        {isSendingBroadcast ? (
                                            <>
                                                <Loader2 size={16} className="animate-spin" />
                                                <span>Disparando Campaña...</span>
                                            </>
                                        ) : (
                                            <>
                                                <Send size={16} />
                                                <span>Iniciar Envío Masivo</span>
                                            </>
                                        )}
                                    </button>
                                </div>
                            </div>
                        )}

                        {/* PESTAÑA 2: GENERADOR IA DE PLANTILLAS PARA APROBACIÓN META */}
                        {broadcastTab === 'AI_OPTIMIZER' && (
                            <div className="space-y-6">
                                <div className="p-4 rounded-2xl bg-gradient-to-r from-fuchsia-950/30 to-indigo-950/30 border border-fuchsia-500/30">
                                    <h3 className="text-sm font-bold text-fuchsia-300 flex items-center gap-2 mb-1">
                                        <Sparkles size={16} className="text-amber-300" />
                                        Optimizador de Políticas Meta Cloud API (Facebook)
                                    </h3>
                                    <p className="text-xs text-slate-300 leading-relaxed">
                                        Escribe tu borrador en lenguaje común. El motor IA de ATOMIC lo depura, elimina términos de spam, inserta la estructura de variables requerida por Meta y añade la cláusula legal de opt-out para garantizar una aprobación del 99% sin bloqueos.
                                    </p>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {/* Panel Izquierdo: Entrada de Borrador */}
                                    <div className="space-y-3">
                                        <div>
                                            <label className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-300 mb-1.5">
                                                1. Escribe tu Idea o Borrador Libre
                                            </label>
                                            <textarea
                                                rows={5}
                                                value={aiPromptText}
                                                onChange={(e) => setAiPromptText(e.target.value)}
                                                placeholder="Ej: Hola te vendo videoporteros a 285 dolares con 2 pantallas y envio gratis a todo el Ecuador, respondeme ya si te interesa para separartelo."
                                                className="w-full bg-[#070e17] border border-white/15 rounded-2xl p-3.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-fuchsia-500 transition-colors"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-300 mb-1.5">
                                                2. Categoría Meta Deseada
                                            </label>
                                            <div className="grid grid-cols-2 gap-2">
                                                <button
                                                    type="button"
                                                    onClick={() => setAiCategory('MARKETING')}
                                                    className={`p-2.5 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                                                        aiCategory === 'MARKETING'
                                                            ? 'bg-fuchsia-500/20 border-fuchsia-400 text-fuchsia-200'
                                                            : 'bg-white/[0.02] border-white/10 text-slate-400 hover:text-white'
                                                    }`}
                                                >
                                                    📣 MARKETING (Ofertas / Catálogo)
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={() => setAiCategory('UTILITY')}
                                                    className={`p-2.5 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                                                        aiCategory === 'UTILITY'
                                                            ? 'bg-blue-500/20 border-blue-400 text-blue-200'
                                                            : 'bg-white/[0.02] border-white/10 text-slate-400 hover:text-white'
                                                    }`}
                                                >
                                                    ⚙️ UTILITY (Avisos / Cuentas)
                                                </button>
                                            </div>
                                        </div>

                                        <button
                                            type="button"
                                            disabled={isOptimizingTemplate}
                                            onClick={handleOptimizeTemplateWithAI}
                                            className="w-full py-3 rounded-xl bg-gradient-to-r from-fuchsia-500 to-indigo-600 hover:from-fuchsia-400 hover:to-indigo-500 text-white font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-fuchsia-500/20 cursor-pointer disabled:opacity-50 transition-all"
                                        >
                                            {isOptimizingTemplate ? (
                                                <>
                                                    <Loader2 size={16} className="animate-spin" />
                                                    <span>Analizando Políticas de Meta...</span>
                                                </>
                                            ) : (
                                                <>
                                                    <Sparkles size={16} />
                                                    <span>✨ Optimizar con IA para Aprobación Meta</span>
                                                </>
                                            )}
                                        </button>
                                    </div>

                                    {/* Panel Derecho: Resultado y Checklist de Aprobación */}
                                    <div className="space-y-3">
                                        <label className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-300">
                                            Resultado Estructurado Meta Business
                                        </label>

                                        {optimizedTemplateResult ? (
                                            <div className="p-4 rounded-2xl bg-[#070e17] border border-fuchsia-500/40 space-y-3 text-xs">
                                                {/* Score de Aprobación */}
                                                <div className="flex items-center justify-between pb-2 border-b border-white/10">
                                                    <span className="font-bold text-white flex items-center gap-1.5">
                                                        <ShieldCheck size={14} className="text-emerald-400" />
                                                        Score de Aprobabilidad Meta:
                                                    </span>
                                                    <span className="text-sm font-black text-emerald-400 font-mono">
                                                        {optimizedTemplateResult.approvalScore ?? 98}% ALTO
                                                    </span>
                                                </div>

                                                {/* Checklist */}
                                                <div className="space-y-1">
                                                    {(optimizedTemplateResult.complianceChecklist || []).map((c: any, idx: number) => (
                                                        <div key={idx} className="flex items-center gap-1.5 text-[11px] text-slate-300">
                                                            <CheckCircle2 size={12} className="text-emerald-400 shrink-0" />
                                                            <span>{c.item}</span>
                                                        </div>
                                                    ))}
                                                </div>

                                                {/* Plantilla Estructurada */}
                                                <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1.5 text-[11px]">
                                                    <div>
                                                        <span className="text-slate-500 font-mono">HEADER: </span>
                                                        <strong className="text-cyan-300">{optimizedTemplateResult.header}</strong>
                                                    </div>
                                                    <div className="text-slate-200 whitespace-pre-wrap font-sans">
                                                        {optimizedTemplateResult.body}
                                                    </div>
                                                    <div>
                                                        <span className="text-slate-500 font-mono">FOOTER: </span>
                                                        <span className="text-slate-400 italic">{optimizedTemplateResult.footer}</span>
                                                    </div>
                                                    <div className="pt-1 flex gap-1.5 flex-wrap">
                                                        {(optimizedTemplateResult.buttons || []).map((b: string, i: number) => (
                                                            <span key={i} className="px-2 py-0.5 rounded-lg bg-white/10 text-slate-300 text-[10px] font-bold border border-white/10">
                                                                🔘 {b}
                                                            </span>
                                                        ))}
                                                    </div>
                                                </div>

                                                {/* Botón Aplicar a Envío Masivo */}
                                                <button
                                                    type="button"
                                                    onClick={handleApplyOptimizedTemplateToBroadcast}
                                                    className="w-full py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer shadow-md transition-all"
                                                >
                                                    <Check size={14} /> Usar Esta Plantilla en el Envío Masivo
                                                </button>
                                            </div>
                                        ) : (
                                            <div className="p-8 rounded-2xl bg-white/[0.02] border border-white/5 text-center text-slate-500 text-xs space-y-2">
                                                <Bot size={24} className="mx-auto text-slate-600" />
                                                <p>Ingresa tu borrador a la izquierda y pulsa el botón para generar la plantilla lista para Facebook.</p>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        )}

                    </div>
                </div>
            )}

            {isSettingsModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-3">
                    <div
                        onClick={() => {
                            setIsSettingsModalOpen(false);
                            setIsCredentialsUnlocked(false);
                            setCredentialsPinInput('');
                            setCredentialsPinError(false);
                            setSettingsMessage(null);
                        }}
                        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
                    />

                    <div className="relative z-10 w-full max-w-2xl bg-slate-900 text-white rounded-2xl p-5 md:p-6 shadow-2xl border border-slate-700 max-h-[90vh] overflow-y-auto space-y-4">

                        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                            <div className="flex items-center gap-2">
                                <div className="p-2 rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                                    <Settings size={18} />
                                </div>
                                <div>
                                    <h3 className="font-black text-sm md:text-base text-white uppercase">Ajustes & Configuración WhatsApp Cloud API</h3>
                                    <p className="text-[10px] text-slate-400">Tokens de acceso, identificadores de Meta y perfil comercial</p>
                                </div>
                            </div>
                            <button
                                onClick={() => {
                                    setIsSettingsModalOpen(false);
                                    setIsCredentialsUnlocked(false);
                                    setCredentialsPinInput('');
                                    setCredentialsPinError(false);
                                    setSettingsMessage(null);
                                }}
                                className="p-1.5 rounded-full bg-slate-800 text-slate-400 hover:text-white cursor-pointer"
                            >
                                <X size={16} />
                            </button>
                        </div>

                        {/* TABS SELECTOR */}
                        <div className="flex border-b border-slate-800 gap-2">
                            <button
                                onClick={() => setActiveSettingsTab('profile')}
                                className={`px-4 py-2 text-xs font-bold transition-all border-b-2 cursor-pointer ${
                                    activeSettingsTab === 'profile'
                                        ? 'border-emerald-500 text-emerald-400 bg-emerald-500/10 rounded-t-lg'
                                        : 'border-transparent text-slate-400 hover:text-white'
                                }`}
                            >
                                🏢 Perfil Comercial
                            </button>
                            <button
                                onClick={() => setActiveSettingsTab('credentials')}
                                className={`px-4 py-2 text-xs font-bold transition-all border-b-2 cursor-pointer ${
                                    activeSettingsTab === 'credentials'
                                        ? 'border-emerald-500 text-emerald-400 bg-emerald-500/10 rounded-t-lg'
                                        : 'border-transparent text-slate-400 hover:text-white'
                                }`}
                            >
                                🔑 Token & Conexión Meta
                            </button>
                            <button
                                onClick={() => { setActiveSettingsTab('catalog'); fetchCatalogSettings(); }}
                                className={`px-4 py-2 text-xs font-bold transition-all border-b-2 cursor-pointer ${
                                    activeSettingsTab === 'catalog'
                                        ? 'border-cyan-500 text-cyan-400 bg-cyan-500/10 rounded-t-lg'
                                        : 'border-transparent text-slate-400 hover:text-white'
                                }`}
                            >
                                🛍️ Catálogo & Tienda
                            </button>
                            <button
                                onClick={() => setActiveSettingsTab('manual')}
                                className={`px-4 py-2 text-xs font-bold transition-all border-b-2 cursor-pointer ${
                                    activeSettingsTab === 'manual'
                                        ? 'border-amber-500 text-amber-400 bg-amber-500/10 rounded-t-lg'
                                        : 'border-transparent text-slate-400 hover:text-white'
                                }`}
                            >
                                📖 Guía Token Permanente (Meta)
                            </button>
                        </div>

                        {settingsMessage && (
                            <div className={`p-3 rounded-xl text-xs font-bold flex items-center gap-2 ${
                                settingsMessage.type === 'success'
                                    ? 'bg-emerald-950/80 text-emerald-300 border border-emerald-500/30'
                                    : 'bg-red-950/80 text-red-300 border border-red-500/30'
                            }`}>
                                {settingsMessage.type === 'success' ? <Check size={16} /> : <X size={16} />}
                                <span>{settingsMessage.text}</span>
                            </div>
                        )}

                        {/* TAB 1: PERFIL */}
                        {activeSettingsTab === 'profile' && (
                            <form onSubmit={handleSaveProfile} className="space-y-4 text-xs">
                                {/* SECCIÓN FOTO DE PERFIL OFICIAL WHATSAPP BUSINESS (ATOMIC) */}
                                <div className="p-4 bg-slate-900/90 rounded-2xl border border-cyan-500/30 space-y-3">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <span className="text-xs font-bold text-white flex items-center gap-1.5">
                                                <Camera size={14} className="text-cyan-400" /> Foto Oficial de Perfil WhatsApp Business (ATOMIC)
                                            </span>
                                            <p className="text-[10px] text-slate-400">
                                                Logo oficial de ATOMIC sincronizado con Meta Cloud API (+593 96 322 6319). Esta imagen la ven tus clientes en WhatsApp.
                                            </p>
                                        </div>
                                        <span className="text-[9px] font-mono px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/30">
                                            1:1 Cuadrada • PNG / JPG
                                        </span>
                                    </div>

                                    <div className="flex flex-col sm:flex-row items-center gap-4 pt-1">
                                        <div className="relative group shrink-0">
                                            <div className="w-20 h-20 rounded-2xl overflow-hidden border-2 border-cyan-400 shadow-md shadow-cyan-950/60 bg-slate-950 flex items-center justify-center">
                                                <img
                                                    src={photoPreview || profileData.profile_picture_url || `/api/whatsapp-avatar?t=${avatarKey}`}
                                                    alt="WhatsApp Profile Preview"
                                                    className="w-full h-full object-cover"
                                                    onError={(e) => {
                                                        (e.target as HTMLImageElement).src = `/api/whatsapp-avatar?t=${avatarKey}`;
                                                    }}
                                                />
                                            </div>
                                            <button
                                                type="button"
                                                onClick={() => photoFileInputRef.current?.click()}
                                                className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl flex flex-col items-center justify-center text-white text-[10px] font-bold cursor-pointer"
                                                title="Cambiar foto de WhatsApp"
                                            >
                                                <Camera size={18} className="mb-0.5 text-cyan-300" />
                                                <span>Cambiar</span>
                                            </button>
                                        </div>

                                        <div className="flex-1 space-y-2 w-full">
                                            <input
                                                type="file"
                                                ref={photoFileInputRef}
                                                onChange={handlePhotoFileChange}
                                                accept="image/png,image/jpeg,image/webp"
                                                className="hidden"
                                            />
                                            <div className="flex flex-wrap items-center gap-2">
                                                <button
                                                    type="button"
                                                    onClick={() => photoFileInputRef.current?.click()}
                                                    className="px-3 py-1.5 rounded-xl bg-cyan-600/20 hover:bg-cyan-600/30 border border-cyan-500/40 text-cyan-300 font-bold text-xs flex items-center gap-1.5 transition-all cursor-pointer shadow-sm"
                                                >
                                                    <Upload size={13} /> <span>Subir foto desde PC</span>
                                                </button>
                                                <button
                                                    type="button"
                                                    disabled={isSyncingPhoto}
                                                    onClick={handleSyncMetaPhoto}
                                                    className="px-3 py-1.5 rounded-xl bg-emerald-600/25 hover:bg-emerald-600/40 border border-emerald-500/40 text-emerald-300 font-bold text-xs flex items-center gap-1.5 transition-all cursor-pointer shadow-sm"
                                                    title="Forzar sincronización inmediata de la foto con Meta WhatsApp (+593 96 322 6319)"
                                                >
                                                    {isSyncingPhoto ? <Loader2 size={13} className="animate-spin" /> : <RefreshCw size={13} />}
                                                    <span>{isSyncingPhoto ? 'Sincronizando con Meta...' : '⚡ Sincronizar Foto con WhatsApp Meta Ahora'}</span>
                                                </button>
                                                {photoPreview && (
                                                    <button
                                                        type="button"
                                                        onClick={() => { setPhotoPreview(null); setPhotoBase64(null); }}
                                                        className="px-2.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs flex items-center gap-1 cursor-pointer"
                                                    >
                                                        <X size={12} /> Descartar
                                                    </button>
                                                )}
                                                {photoPreview && (
                                                    <span className="text-[10px] text-emerald-400 font-medium flex items-center gap-1">
                                                        <Check size={11} /> Nueva imagen lista para guardar
                                                    </span>
                                                )}
                                            </div>

                                            <div>
                                                <label className="block text-[10px] text-slate-400 mb-0.5 font-medium">O especificar URL directa de imagen:</label>
                                                <input
                                                    type="url"
                                                    value={profileData.profile_picture_url}
                                                    onChange={(e) => {
                                                        setProfileData({ ...profileData, profile_picture_url: e.target.value });
                                                        if (!photoBase64) setPhotoPreview(e.target.value);
                                                    }}
                                                    placeholder="https://atomiccotizador.shop/images/logo.png"
                                                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-white placeholder-slate-600"
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-3 bg-slate-950 p-4 rounded-xl border border-slate-800">
                                    <div>
                                        <label className="block text-[11px] text-slate-400 mb-1 font-medium">Estado / Eslogan Corto:</label>
                                        <input
                                            type="text"
                                            value={profileData.about}
                                            onChange={(e) => setProfileData({ ...profileData, about: e.target.value })}
                                            placeholder="Tecnología, Industria y Hogar"
                                            className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-[11px] text-slate-400 mb-1 font-medium">Descripción Completa de la Empresa:</label>
                                        <textarea
                                            rows={2}
                                            value={profileData.description}
                                            onChange={(e) => setProfileData({ ...profileData, description: e.target.value })}
                                            placeholder="Importación y Comercialización de Equipos Tecnológicos..."
                                            className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white"
                                        />
                                    </div>

                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                        <div>
                                            <label className="block text-[11px] text-slate-400 mb-1 font-medium">Correo de Ventas:</label>
                                            <input
                                                type="email"
                                                value={profileData.email}
                                                onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                                                placeholder="ventas@atomic.com.ec"
                                                className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-[11px] text-slate-400 mb-1 font-medium">Sitio Web Oficial:</label>
                                            <input
                                                type="text"
                                                value={profileData.websites}
                                                onChange={(e) => setProfileData({ ...profileData, websites: e.target.value })}
                                                placeholder="https://atomiccotizador.shop/web"
                                                className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white"
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-[11px] text-slate-400 mb-1 font-medium">Dirección Física:</label>
                                        <input
                                            type="text"
                                            value={profileData.address}
                                            onChange={(e) => setProfileData({ ...profileData, address: e.target.value })}
                                            placeholder="Quito, Ecuador"
                                            className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white"
                                        />
                                    </div>

                                    <div className="pt-2">
                                        <button
                                            type="submit"
                                            disabled={settingsSaving}
                                            className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl flex items-center justify-center gap-2 cursor-pointer"
                                        >
                                            <Save size={14} /> <span>Guardar en Meta WhatsApp</span>
                                        </button>
                                    </div>
                                </div>
                            </form>
                        )}

                        {/* TAB 2: CREDENCIALES & TOKEN (PROTEGIDO CON CONTRASEÑA 123456) */}
                        {activeSettingsTab === 'credentials' && (
                            <div className="space-y-4 text-xs">
                                {!isCredentialsUnlocked ? (
                                    <form onSubmit={handleUnlockCredentials} className="p-6 bg-slate-950 rounded-2xl border border-slate-800 text-center space-y-4 max-w-md mx-auto my-4 shadow-xl">
                                        <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-400 flex items-center justify-center mx-auto shadow-inner">
                                            <Lock size={24} />
                                        </div>
                                        <div>
                                            <h4 className="text-sm font-black text-white uppercase tracking-wider">Acceso Protegido con Contraseña</h4>
                                            <p className="text-[11px] text-slate-400 mt-1">
                                                Introduce la contraseña de seguridad para visualizar, cambiar o probar el Token de WhatsApp:
                                            </p>
                                        </div>

                                        <div className="space-y-2">
                                            <input
                                                type="password"
                                                value={credentialsPinInput}
                                                onChange={(e) => {
                                                    setCredentialsPinInput(e.target.value);
                                                    setCredentialsPinError(false);
                                                }}
                                                placeholder="Introduce la contraseña (ej. 123456)"
                                                className={`w-full bg-slate-900 border rounded-xl px-4 py-2.5 text-center text-sm font-mono tracking-widest text-white placeholder-slate-500 focus:outline-none transition-colors ${
                                                    credentialsPinError ? 'border-rose-500 ring-1 ring-rose-500' : 'border-slate-800 focus:border-amber-500'
                                                }`}
                                                autoFocus
                                            />
                                            {credentialsPinError && (
                                                <p className="text-[10px] text-rose-400 font-bold">
                                                    ⚠️ Contraseña incorrecta. Acceso denegado.
                                                </p>
                                            )}
                                        </div>

                                        <button
                                            type="submit"
                                            className="w-full py-2.5 bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-slate-950 font-black rounded-xl text-xs flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-amber-950/40"
                                        >
                                            <Key size={14} /> <span>Desbloquear Configuración</span>
                                        </button>
                                    </form>
                                ) : (
                                    <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-3 animate-in fade-in duration-200">
                                        <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                                            <div className="flex items-center gap-2 text-emerald-400 font-bold">
                                                <Key size={16} />
                                                <span>Configuración de Tokens & Identificador Meta (Desbloqueado)</span>
                                            </div>
                                            <button
                                                type="button"
                                                onClick={() => setIsCredentialsUnlocked(false)}
                                                className="text-[10px] text-slate-400 hover:text-white flex items-center gap-1 cursor-pointer bg-slate-900 px-2.5 py-1 rounded-lg border border-slate-800"
                                                title="Volver a bloquear pestaña"
                                            >
                                                <Lock size={12} /> Bloquear
                                            </button>
                                        </div>
                                        <p className="text-[11px] text-slate-400">
                                            Token Permanente de Usuario del Sistema vinculado a Meta Cloud API.
                                        </p>

                                        <div>
                                            <label className="block text-[11px] text-slate-300 font-bold mb-1">
                                                📱 WHATSAPP PHONE NUMBER ID:
                                            </label>
                                            <input
                                                type="text"
                                                value={credPhoneId}
                                                onChange={(e) => setCredPhoneId(e.target.value)}
                                                placeholder="Ej. 1215685301622232"
                                                className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-xs font-mono text-white"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-[11px] text-slate-300 font-bold mb-1">
                                                🔑 WHATSAPP ACCESS TOKEN (Bearer Token):
                                            </label>
                                            <textarea
                                                rows={3}
                                                value={credToken}
                                                onChange={(e) => setCredToken(e.target.value)}
                                                placeholder="EAA..."
                                                className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-xs font-mono text-emerald-300"
                                            />
                                        </div>

                                        <div className="flex flex-wrap gap-2 pt-2">
                                            <button
                                                type="button"
                                                onClick={handleSaveCredentials}
                                                disabled={settingsSaving}
                                                className="flex-1 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl flex items-center justify-center gap-2 cursor-pointer"
                                            >
                                                <Save size={14} /> <span>Guardar Credenciales</span>
                                            </button>

                                            <button
                                                type="button"
                                                onClick={handleTestConnection}
                                                disabled={credStatus === 'TESTING'}
                                                className="px-4 py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl flex items-center justify-center gap-2 cursor-pointer"
                                            >
                                                <RefreshCw size={14} className={credStatus === 'TESTING' ? 'animate-spin' : ''} />
                                                <span>Probar Conexión</span>
                                            </button>
                                        </div>

                                        {credTestResult && (
                                            <div className={`p-3 rounded-xl text-xs font-mono font-bold ${
                                                credStatus === 'SUCCESS' ? 'bg-emerald-950/80 text-emerald-300 border border-emerald-500/40' : 'bg-rose-950/80 text-rose-300 border border-rose-500/40'
                                            }`}>
                                                {credTestResult}
                                            </div>
                                        )}
                                    </div>
                                )}
                            </div>
                        )}

                        {/* TAB: CATÁLOGO DE PRODUCTOS & TIENDA WHATSAPP CLOUD API */}
                        {activeSettingsTab === 'catalog' && (
                            <div className="space-y-4 text-xs">
                                {/* Banner de Estado General */}
                                <div className="p-4 bg-gradient-to-r from-slate-950 via-cyan-950/30 to-slate-950 rounded-2xl border border-cyan-500/30 space-y-2">
                                    <div className="flex items-center justify-between flex-wrap gap-2">
                                        <div className="flex items-center gap-2">
                                            <div className="p-2 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
                                                <ShoppingBag size={18} />
                                            </div>
                                            <div>
                                                <h4 className="text-sm font-black text-white uppercase tracking-wider">
                                                    Catálogo & Tienda Oficial en WhatsApp
                                                </h4>
                                                <p className="text-[11px] text-slate-300">
                                                    Muestra el icono de tienda 🛍️ en el perfil de WhatsApp (+593 96 322 6319) y sincroniza los productos con Meta.
                                                </p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <span className={`text-[10px] font-mono px-2.5 py-1 rounded-full font-bold border ${
                                                catalogSettings.isCatalogVisible
                                                    ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                                                    : 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                                            }`}>
                                                {catalogSettings.isCatalogVisible ? '● Catálogo Visible en WhatsApp' : '○ Catálogo Oculto'}
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                {/* Formulario de Activación en Meta */}
                                <form onSubmit={handleSaveCatalogSettings} className="p-4 bg-slate-950 rounded-2xl border border-slate-800 space-y-4">
                                    <div className="border-b border-slate-800 pb-2 flex items-center justify-between">
                                        <div>
                                            <h5 className="font-bold text-white text-xs uppercase flex items-center gap-1.5">
                                                <Zap size={14} className="text-cyan-400" /> Control de Comercio en Meta Cloud API
                                            </h5>
                                            <p className="text-[10px] text-slate-400 mt-0.5">
                                                Configura el endpoint oficial <code className="text-cyan-300 font-mono">whatsapp_commerce_settings</code> de Meta.
                                            </p>
                                        </div>
                                        <button
                                            type="button"
                                            onClick={fetchCatalogSettings}
                                            disabled={catalogLoading}
                                            className="px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-400 hover:text-white text-[10px] font-mono flex items-center gap-1 cursor-pointer"
                                        >
                                            <RefreshCw size={11} className={catalogLoading ? 'animate-spin' : ''} /> Consultar Meta
                                        </button>
                                    </div>

                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                        {/* Switch Visibilidad Catálogo */}
                                        <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 space-y-2 flex flex-col justify-between">
                                            <div>
                                                <div className="flex items-center justify-between">
                                                    <span className="font-bold text-white text-xs">Visibilidad del Catálogo</span>
                                                    <span className="text-[10px] font-mono text-cyan-400">is_catalog_visible</span>
                                                </div>
                                                <p className="text-[10px] text-slate-400 mt-1">
                                                    Muestra el icono de tienda (Storefront) en el perfil de WhatsApp de ATOMIC y en la barra superior de los chats.
                                                </p>
                                            </div>
                                            <button
                                                type="button"
                                                onClick={() => setCatalogSettings(prev => ({ ...prev, isCatalogVisible: !prev.isCatalogVisible }))}
                                                className={`w-full py-2 px-3 rounded-lg font-bold text-xs transition-all flex items-center justify-center gap-2 cursor-pointer ${
                                                    catalogSettings.isCatalogVisible
                                                        ? 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-md shadow-emerald-950'
                                                        : 'bg-slate-800 hover:bg-slate-700 text-slate-400'
                                                }`}
                                            >
                                                {catalogSettings.isCatalogVisible ? <Check size={14} /> : <X size={14} />}
                                                <span>{catalogSettings.isCatalogVisible ? 'Catálogo Visible (Activo)' : 'Hacer Visible'}</span>
                                            </button>
                                        </div>

                                        {/* Switch Carrito de Compras */}
                                        <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 space-y-2 flex flex-col justify-between">
                                            <div>
                                                <div className="flex items-center justify-between">
                                                    <span className="font-bold text-white text-xs">Carrito de Compras</span>
                                                    <span className="text-[10px] font-mono text-cyan-400">is_cart_enabled</span>
                                                </div>
                                                <p className="text-[10px] text-slate-400 mt-1">
                                                    Permite a los clientes armar pedidos y enviarte carritos de compra directamente desde el chat de WhatsApp.
                                                </p>
                                            </div>
                                            <button
                                                type="button"
                                                onClick={() => setCatalogSettings(prev => ({ ...prev, isCartEnabled: !prev.isCartEnabled }))}
                                                className={`w-full py-2 px-3 rounded-lg font-bold text-xs transition-all flex items-center justify-center gap-2 cursor-pointer ${
                                                    catalogSettings.isCartEnabled
                                                        ? 'bg-cyan-600 hover:bg-cyan-500 text-white shadow-md shadow-cyan-950'
                                                        : 'bg-slate-800 hover:bg-slate-700 text-slate-400'
                                                }`}
                                            >
                                                {catalogSettings.isCartEnabled ? <Check size={14} /> : <X size={14} />}
                                                <span>{catalogSettings.isCartEnabled ? 'Carrito Habilitado' : 'Habilitar Carrito'}</span>
                                            </button>
                                        </div>
                                    </div>

                                    {/* Input Catalog ID de Meta */}
                                    <div className="space-y-1.5 pt-1">
                                        <label className="text-[11px] font-bold text-slate-300 flex items-center justify-between">
                                            <span>Meta Commerce Catalog ID (Opcional):</span>
                                            <span className="text-[10px] font-mono text-slate-500">Facebook Business Manager</span>
                                        </label>
                                        <div className="flex gap-2">
                                            <input
                                                type="text"
                                                value={catalogSettings.catalogId}
                                                onChange={(e) => setCatalogSettings(prev => ({ ...prev, catalogId: e.target.value }))}
                                                placeholder="Ej: ID del Catálogo creado en Meta Commerce Manager"
                                                className="flex-1 bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-xs font-mono text-white placeholder-slate-600 focus:outline-none focus:border-cyan-500"
                                            />
                                        </div>
                                        <p className="text-[10px] text-slate-500">
                                            Si tienes un catálogo creado en Meta Commerce Manager, pega su ID aquí para vincularlo directamente con este número.
                                        </p>
                                    </div>

                                    <div className="pt-2">
                                        <button
                                            type="submit"
                                            disabled={settingsSaving}
                                            className="w-full py-2.5 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-bold rounded-xl flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-cyan-950/40"
                                        >
                                            {settingsSaving ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />}
                                            <span>⚡ Guardar y Activar en Meta Cloud API (+593 96 322 6319)</span>
                                        </button>
                                    </div>
                                </form>

                                {/* Sección: Sincronización Automática de Productos con el ERP */}
                                <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 space-y-3">
                                    <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                                        <div className="flex items-center gap-2 font-bold text-emerald-400">
                                            <ShoppingBag size={16} />
                                            <span>Data Feed Automático de Productos (Desde el ERP)</span>
                                        </div>
                                        <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                                            {catalogSettings.totalProducts} Productos Activos
                                        </span>
                                    </div>

                                    <p className="text-[11px] text-slate-300 leading-relaxed">
                                        Meta Commerce Manager requiere una fuente de datos (Data Feed) para cargar los productos automáticamente a WhatsApp con fotos, precios y stock.
                                    </p>

                                    <div className="p-3 bg-slate-900 rounded-xl border border-slate-800 space-y-2">
                                        <label className="text-[10px] uppercase font-bold text-slate-400 block">
                                            URL del Feed CSV para Meta Commerce Manager:
                                        </label>
                                        <div className="flex items-center gap-2">
                                            <input
                                                type="text"
                                                readOnly
                                                value={catalogSettings.feedUrl}
                                                className="flex-1 bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs font-mono text-cyan-300 select-all"
                                            />
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    navigator.clipboard.writeText(catalogSettings.feedUrl);
                                                    alert('📋 URL del Feed de Productos copiada al portapapeles');
                                                }}
                                                className="px-3 py-1.5 bg-cyan-600/20 hover:bg-cyan-600/30 border border-cyan-500/40 text-cyan-300 rounded-lg text-xs font-bold flex items-center gap-1 cursor-pointer"
                                            >
                                                <Copy size={12} /> Copiar
                                            </button>
                                            <a
                                                href="/api/whatsapp/catalog?format=csv"
                                                download="whatsapp-catalog-meta-feed.csv"
                                                className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white rounded-lg text-xs font-bold flex items-center gap-1 cursor-pointer"
                                            >
                                                <Download size={12} /> CSV
                                            </a>
                                        </div>
                                    </div>

                                    {/* Pasos para conectar en Meta */}
                                    <div className="p-3 bg-slate-900/60 rounded-xl border border-slate-800 space-y-2">
                                        <span className="text-[10px] uppercase font-bold text-amber-300 block">
                                            📌 Pasos para conectar tus productos en Meta Commerce Manager:
                                        </span>
                                        <ol className="text-[11px] text-slate-400 space-y-1.5 list-decimal pl-4">
                                            <li>Abre <a href="https://business.facebook.com/commerce_manager" target="_blank" rel="noopener noreferrer" className="text-cyan-400 underline font-medium">Meta Commerce Manager</a> y selecciona o crea un Catálogo de Productos.</li>
                                            <li>En el menú lateral, ve a <strong>Catálogo &gt; Fuentes de datos &gt; Data feed</strong>.</li>
                                            <li>Selecciona <strong>Usar una URL</strong>, pega el enlace de arriba (<code className="text-cyan-300 font-mono">/api/whatsapp/catalog?format=csv</code>) y programa sincronización automática.</li>
                                            <li>Meta importará automáticamente tus <strong>{catalogSettings.totalProducts} productos</strong> con fotos, precios y enlaces a WhatsApp.</li>
                                        </ol>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* TAB 3: GUÍA PASO A PASO PARA TOKEN PERMANENTE */}
                        {activeSettingsTab === 'manual' && (
                            <div className="space-y-4 text-xs">
                                <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-4">
                                    <div className="flex items-center gap-2 text-amber-400 font-bold border-b border-slate-800 pb-2">
                                        <Megaphone size={16} />
                                        <span>Manual Paso a Paso: Cómo Generar el Token Permanente (Sin Expiración) en Meta</span>
                                    </div>

                                    <div className="space-y-3 text-slate-300">
                                        <div className="p-3 bg-slate-900/80 rounded-xl border border-slate-800 space-y-1.5">
                                            <div className="flex items-center gap-2 font-bold text-cyan-300">
                                                <span className="w-5 h-5 rounded-full bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-[10px] text-cyan-300">1</span>
                                                <span>Ingresar a Meta for Developers</span>
                                            </div>
                                            <p className="text-[11px] text-slate-400 pl-7">
                                                Abre <a href="https://business.facebook.com/settings/system-users" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:underline font-bold">Meta Business Suite &gt; Configuración del Negocio &gt; Usuarios del Sistema</a>.
                                            </p>
                                        </div>

                                        <div className="p-3 bg-slate-900/80 rounded-xl border border-slate-800 space-y-1.5">
                                            <div className="flex items-center gap-2 font-bold text-cyan-300">
                                                <span className="w-5 h-5 rounded-full bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-[10px] text-cyan-300">2</span>
                                                <span>Crear un Usuario del Sistema</span>
                                            </div>
                                            <p className="text-[11px] text-slate-400 pl-7">
                                                Haz clic en <strong>Agregar</strong>, ponle de nombre <code className="bg-slate-950 px-1 py-0.5 rounded text-amber-300 font-mono">Atomic ERP Bot</code> y asígnale el rol de <strong>Administrador</strong>.
                                            </p>
                                        </div>

                                        <div className="p-3 bg-slate-900/80 rounded-xl border border-slate-800 space-y-1.5">
                                            <div className="flex items-center gap-2 font-bold text-cyan-300">
                                                <span className="w-5 h-5 rounded-full bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-[10px] text-cyan-300">3</span>
                                                <span>Asignar Activos a la App de WhatsApp</span>
                                            </div>
                                            <p className="text-[11px] text-slate-400 pl-7">
                                                Haz clic en <strong>Asignar activos</strong>, selecciona <strong>Apps</strong> &gt; tu App de WhatsApp Cloud &gt; activa <strong>Control Total / Administrar App</strong> y guarda.
                                            </p>
                                        </div>

                                        <div className="p-3 bg-slate-900/80 rounded-xl border border-slate-800 space-y-1.5">
                                            <div className="flex items-center gap-2 font-bold text-cyan-300">
                                                <span className="w-5 h-5 rounded-full bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-[10px] text-cyan-300">4</span>
                                                <span>Generar Token Permanente</span>
                                            </div>
                                            <p className="text-[11px] text-slate-400 pl-7">
                                                Haz clic en el botón <strong>Generar nuevo token</strong>, selecciona tu App y marca estrictamente los siguientes permisos:
                                            </p>
                                            <div className="flex flex-wrap gap-1.5 pl-7 pt-1">
                                                <span className="px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-500/40 font-mono text-[10px]">whatsapp_business_management</span>
                                                <span className="px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-500/40 font-mono text-[10px]">whatsapp_business_messaging</span>
                                            </div>
                                        </div>

                                        <div className="p-3 bg-slate-900/80 rounded-xl border border-slate-800 space-y-1.5">
                                            <div className="flex items-center gap-2 font-bold text-cyan-300">
                                                <span className="w-5 h-5 rounded-full bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-[10px] text-cyan-300">5</span>
                                                <span>Copiar y Pegar en la pestaña Token</span>
                                            </div>
                                            <p className="text-[11px] text-slate-400 pl-7">
                                                Copia el token generado (<code className="bg-slate-950 px-1 py-0.5 rounded text-emerald-400 font-mono">EAA...</code>) y pégalo en la pestaña <strong>Token & Conexión Meta</strong>. Este token nunca caduca y mantendrá activas todas las fotos, videos, audios y atribución de pautas de forma permanente.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                    </div>
                </div>
            )}

            {/* ═════════════════════════════════════════════════════════════ */}
            {/* 🤝 MODAL: REACTIVACIÓN & DISCULPA INTELIGENTE SEGÚN ARTÍCULO  */}
            {/* ═════════════════════════════════════════════════════════════ */}
            {isReengageModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    <div
                        onClick={() => setIsReengageModalOpen(false)}
                        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
                    />
                    <div className="relative z-10 bg-[#111b21] border border-[#2a3942] rounded-2xl max-w-xl w-full p-5 shadow-2xl text-white space-y-4">
                        <div className="flex items-center justify-between border-b border-[#202c33] pb-3">
                            <div className="flex items-center gap-2.5">
                                <div className="p-2 rounded-xl bg-cyan-950/80 border border-cyan-500/40 text-cyan-300">
                                    <Sparkles size={18} />
                                </div>
                                <div>
                                    <h2 className="text-sm md:text-base font-black text-white">
                                        Reactivar Chat con Disculpa Inteligente
                                    </h2>
                                    <p className="text-[11px] text-slate-400">
                                        Genera una disculpa empática y seguimiento automático según el artículo del cliente
                                    </p>
                                </div>
                            </div>
                            <button
                                onClick={() => setIsReengageModalOpen(false)}
                                className="p-1 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer"
                            >
                                <X size={18} />
                            </button>
                        </div>

                        {reengageLoading ? (
                            <div className="py-12 flex flex-col items-center justify-center space-y-3">
                                <Loader2 size={32} className="animate-spin text-cyan-400" />
                                <p className="text-xs text-slate-400">Analizando historial y detectando artículo de interés...</p>
                            </div>
                        ) : reengageData ? (
                            <div className="space-y-4">
                                {/* Pills de Datos Detectados */}
                                <div className="grid grid-cols-2 gap-2 text-xs">
                                    <div className="p-2.5 rounded-xl bg-[#202c33] border border-[#2a3942]">
                                        <span className="text-[10px] text-slate-400 font-bold block uppercase">Cliente Detectado</span>
                                        <span className="font-black text-emerald-400 text-sm truncate block">{reengageData.clientFirstName}</span>
                                    </div>
                                    <div className="p-2.5 rounded-xl bg-[#202c33] border border-[#2a3942]">
                                        <span className="text-[10px] text-slate-400 font-bold block uppercase">Artículo / Interés</span>
                                        <span className="font-black text-cyan-300 text-xs truncate block" title={reengageData.detectedArticle}>
                                            {reengageData.detectedArticle}
                                        </span>
                                    </div>
                                </div>

                                {/* Checkbox para adjuntar foto oficial si existe */}
                                {reengageData.suggestedImage && (
                                    <label className="flex items-center gap-2 p-2.5 rounded-xl bg-[#1a2332] border border-cyan-500/30 cursor-pointer">
                                        <input
                                            type="checkbox"
                                            checked={reengageIncludeImage}
                                            onChange={(e) => setReengageIncludeImage(e.target.checked)}
                                            className="w-4 h-4 rounded text-cyan-500 focus:ring-0"
                                        />
                                        <div className="text-xs">
                                            <span className="font-bold text-cyan-200">Adjuntar foto oficial del producto</span>
                                            <span className="text-[10px] text-slate-400 block">{reengageData.suggestedImage}</span>
                                        </div>
                                    </label>
                                )}

                                {/* Editor de Mensaje con Variantes Rápidas */}
                                <div className="space-y-1.5">
                                    <div className="flex items-center justify-between gap-2 flex-wrap">
                                        <label className="text-[11px] font-bold text-slate-300 block">
                                            Mensaje que se enviará por WhatsApp (puedes editarlo):
                                        </label>
                                        <div className="flex items-center gap-1.5 flex-wrap">
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    const name = reengageData.clientFirstName === 'amig@' ? '¡Hola! Qué gusto saludarte 👋' : `¡Hola ${reengageData.clientFirstName}! Qué gusto saludarte 👋`;
                                                    setReengageCustomText(`${name}\n\nTe ofrecemos una sincera disculpa por la demora involuntaria en responderte estos días; tuvimos un inconveniente técnico temporal con nuestra plataforma de mensajería que nos impidió responderte oportunamente. Afortunadamente el sistema ya está 100% restablecido y operativo.\n\nEstuvimos revisando tu consulta sobre *${reengageData.detectedArticle}*. Nos interesa mucho ayudarte con la mejor asesoría técnica y precio directo de fábrica:\n\n¿Cómo podemos ayudarte hoy con tu requerimiento? Cuéntanos qué dudas o inquietudes tienes, o si deseas que te compartamos la cotización formal y ficha técnica de inmediato. 🤝`);
                                                }}
                                                className="px-2 py-0.5 rounded-lg bg-cyan-950 border border-cyan-500/40 text-[10px] font-bold text-cyan-300 hover:bg-cyan-900 cursor-pointer"
                                                title="Variante explicando el problema técnico"
                                            >
                                                🛠️ Problema Técnico
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    const name = reengageData.clientFirstName === 'amig@' ? '¡Hola! Qué gusto saludarte 👋' : `¡Hola ${reengageData.clientFirstName}! Qué gusto saludarte 👋`;
                                                    setReengageCustomText(`${name}\n\nTe pedimos una disculpa por el retraso en responderte estos días, tuvimos un volumen extraordinario de solicitudes en nuestro sistema de atención comercial.\n\nRevisando tu requerimiento sobre *${reengageData.detectedArticle}*, queremos darte prioridad inmediata.\n\n¿Cómo podemos ayudarte hoy? ¿Deseas que te enviemos precios de distribuidor y disponibilidad ahora mismo? 🤝`);
                                                }}
                                                className="px-2 py-0.5 rounded-lg bg-[#202c33] border border-[#2a3942] text-[10px] font-bold text-slate-300 hover:text-white cursor-pointer"
                                                title="Variante por alta demanda comercial"
                                            >
                                                📈 Alta Demanda
                                            </button>
                                        </div>
                                    </div>
                                    <textarea
                                        value={reengageCustomText}
                                        onChange={(e) => setReengageCustomText(e.target.value)}
                                        rows={6}
                                        className="w-full bg-[#202c33] border border-[#2a3942] rounded-xl p-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 resize-none font-sans leading-relaxed"
                                    />
                                </div>

                                {/* Acciones */}
                                <div className="flex items-center justify-end gap-2 pt-2 border-t border-[#202c33]">
                                    <button
                                        type="button"
                                        onClick={() => setIsReengageModalOpen(false)}
                                        className="px-4 py-2 rounded-xl bg-[#202c33] hover:bg-[#2a3942] text-slate-300 text-xs font-bold transition-colors cursor-pointer"
                                    >
                                        Cancelar
                                    </button>
                                    <button
                                        type="button"
                                        onClick={handleSendReengage}
                                        disabled={reengageSending || !reengageCustomText.trim()}
                                        className="px-5 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-black text-xs transition-all flex items-center gap-2 shadow-lg cursor-pointer disabled:opacity-50"
                                    >
                                        {reengageSending ? <Loader2 size={14} className="animate-spin" /> : <Send size={14} />}
                                        <span>Enviar Disculpa & Reactivar Lead</span>
                                    </button>
                                </div>
                            </div>
                        ) : null}
                    </div>
                </div>
            )}
            {assignModalOpen && chatToAssign && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    <div
                        onClick={() => setAssignModalOpen(false)}
                        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
                    />
                    <div className="relative z-10 w-full max-w-md bg-slate-900 border border-slate-700 rounded-3xl p-6 shadow-2xl space-y-4 text-white">
                        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                            <div className="flex items-center gap-2 text-cyan-400 font-black text-sm">
                                <UserCheck size={18} />
                                <span>Asignar Asesor para Atención</span>
                            </div>
                            <button
                                onClick={() => setAssignModalOpen(false)}
                                className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 cursor-pointer"
                            >
                                <X size={16} />
                            </button>
                        </div>

                        <p className="text-xs text-slate-300 leading-relaxed">
                            Para responder a <span className="font-bold text-white">{chatToAssign.name}</span> ({chatToAssign.phone}), indica o edita el nombre del asesor responsable de esta atención:
                        </p>

                        <div className="space-y-3">
                            {/* Selector rápido si existen asesores registrados en el sistema */}
                            {systemAdvisors.length > 0 && (
                                <div className="space-y-1.5">
                                    <label className="text-[10px] font-bold uppercase tracking-wider text-cyan-400 flex items-center justify-between">
                                        <span>Seleccionar Asesor del Equipo</span>
                                        <span className="text-[9px] text-slate-500 font-normal">({systemAdvisors.length} disponibles)</span>
                                    </label>
                                    <div className="grid grid-cols-2 gap-1.5 max-h-36 overflow-y-auto p-1 bg-slate-950 rounded-xl border border-slate-800">
                                        {systemAdvisors.map((adv: any) => {
                                            const isSelected = advisorInput.trim().toLowerCase() === (adv.name || adv.email).trim().toLowerCase()
                                            return (
                                                <button
                                                    key={adv.id}
                                                    type="button"
                                                    onClick={() => setAdvisorInput(adv.name || adv.email)}
                                                    className={`p-2 rounded-lg text-left text-[11px] font-bold transition-all flex items-center gap-1.5 cursor-pointer border ${
                                                        isSelected
                                                            ? 'bg-cyan-500/20 border-cyan-500 text-cyan-200'
                                                            : 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700 hover:text-white'
                                                    }`}
                                                >
                                                    <div className="w-5 h-5 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-[9px] text-cyan-400 shrink-0 font-bold">
                                                        {(adv.name || 'A').charAt(0).toUpperCase()}
                                                    </div>
                                                    <div className="min-w-0 flex-1">
                                                        <p className="truncate leading-tight">{adv.name || adv.email}</p>
                                                        <p className="text-[8px] text-slate-500 font-mono truncate">{adv.role || 'VENTAS'}</p>
                                                    </div>
                                                </button>
                                            )
                                        })}
                                    </div>
                                </div>
                            )}

                            <div className="space-y-1.5">
                                <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                                    O escribe el nombre manualmente
                                </label>
                                <input
                                    type="text"
                                    value={advisorInput}
                                    onChange={(e) => setAdvisorInput(e.target.value)}
                                    onKeyDown={(e) => e.key === 'Enter' && handleConfirmAssign()}
                                    placeholder="Ej: Carlos Mendoza / Stefany Álvarez"
                                    className="w-full bg-slate-950 border border-slate-700 focus:border-cyan-500 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none font-medium"
                                    autoFocus
                                />
                                <p className="text-[10px] text-slate-500 leading-snug">
                                    💡 Este chat quedará registrado y en los demás perfiles se mostrará la etiqueta <strong>"Asignado a: {advisorInput || '...'}"</strong> en tiempo real.
                                </p>
                            </div>
                        </div>

                        <div className="flex gap-2.5 pt-2">
                            <button
                                type="button"
                                onClick={() => setAssignModalOpen(false)}
                                className="flex-1 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold transition-all cursor-pointer"
                            >
                                Cancelar / Solo Ver
                            </button>
                            <button
                                type="button"
                                onClick={handleConfirmAssign}
                                disabled={!advisorInput.trim() || assigningLoading}
                                className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-cyan-600 to-emerald-600 hover:from-cyan-500 hover:to-emerald-500 text-white text-xs font-bold transition-all shadow-lg shadow-cyan-950/50 cursor-pointer disabled:opacity-50 flex items-center justify-center gap-1.5"
                            >
                                {assigningLoading ? <Loader2 size={14} className="animate-spin" /> : <Check size={14} />}
                                <span>{canAssignLeads ? 'Asignar Lead' : 'Confirmar y Atender'}</span>
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* MODAL KAREN: JEFA DE MENSAJERÍA & AUDITORÍA EN VIVO */}
            {karenModalOpen && (
                <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-3 md:p-6 animate-in fade-in duration-200">
                    <div className="bg-slate-950 border border-cyan-500/30 rounded-3xl w-full max-w-4xl max-h-[92vh] flex flex-col shadow-[0_0_50px_rgba(6,182,212,0.25)] overflow-hidden">

                        {/* Header */}
                        <div className="p-4 md:p-6 bg-gradient-to-r from-slate-950 via-cyan-950/40 to-slate-950 border-b border-cyan-500/20 flex items-center justify-between">
                            <div className="flex items-center gap-3.5">
                                <div className="relative group">
                                    <img
                                        src={`/api/karen-avatar?t=${avatarKey}`}
                                        alt="Karen"
                                        className="w-14 h-14 rounded-2xl object-cover border-2 border-cyan-400 shadow-lg shadow-cyan-950/50"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setActiveSettingsTab('profile');
                                            setIsSettingsModalOpen(true);
                                        }}
                                        className="absolute inset-0 bg-black/60 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-cyan-300 cursor-pointer"
                                        title="Cambiar foto de perfil en Ajustes"
                                    >
                                        <Camera size={16} />
                                    </button>
                                    <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-slate-950 ${
                                        karenAuditData?.karen?.mode === 'MANUAL' ? 'bg-rose-500' :
                                        karenAuditData?.karen?.mode === 'AWAITING_APPROVAL' ? 'bg-amber-400' : 'bg-emerald-400'
                                    }`} />
                                </div>
                                <div>
                                    <div className="flex items-center gap-2">
                                        <h2 className="text-lg md:text-xl font-black text-white tracking-tight flex items-center gap-2">
                                            Karen <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40">Jefa de Mensajería & IA</span>
                                        </h2>
                                    </div>
                                    <p className="text-xs text-slate-300 mt-0.5">Auditoría inteligente en vivo, discernimiento de leads y enlace directo con Juan (0969043453)</p>
                                </div>
                            </div>

                            <button
                                onClick={() => setKarenModalOpen(false)}
                                className="p-2 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-800 transition-colors cursor-pointer"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        {/* Body Container */}
                        <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-5">

                            {/* Semáforo de Control */}
                            <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3">
                                <div className="flex items-center justify-between flex-wrap gap-2">
                                    <div className="flex items-center gap-2">
                                        <div className="p-1.5 rounded-lg bg-cyan-500/10 text-cyan-400">
                                            <Zap size={16} />
                                        </div>
                                        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300">Semáforo de Operación de Karen</h3>
                                    </div>
                                    <span className="text-[11px] font-mono text-slate-400">
                                        Estado actual: <span className="font-bold text-white uppercase">{karenAuditData?.karen?.mode || 'AUTOMATIC'}</span>
                                    </span>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                                    <button
                                        type="button"
                                        onClick={() => handleSetKarenMode('AUTOMATIC')}
                                        className={`p-3 rounded-xl border text-left transition-all cursor-pointer flex items-center gap-3 ${
                                            karenAuditData?.karen?.mode === 'AUTOMATIC' || !karenAuditData?.karen?.mode
                                                ? 'bg-[#0c2a1e] border-2 border-emerald-500 text-emerald-200'
                                                : 'bg-slate-950/40 border-slate-800 hover:border-slate-700 text-slate-400'
                                        }`}
                                    >
                                        <span className="text-2xl">🟢</span>
                                        <div>
                                            <div className="text-xs font-black text-white">Automático</div>
                                            <div className="text-[10px] text-slate-400 leading-tight">Karen responde, filtra y atiende en tiempo real</div>
                                        </div>
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() => handleSetKarenMode('AWAITING_APPROVAL')}
                                        className={`p-3 rounded-xl border text-left transition-all cursor-pointer flex items-center gap-3 ${
                                            karenAuditData?.karen?.mode === 'AWAITING_APPROVAL'
                                                ? 'bg-[#2a2114] border-2 border-amber-500 text-amber-200'
                                                : 'bg-slate-950/40 border-slate-800 hover:border-slate-700 text-slate-400'
                                        }`}
                                    >
                                        <span className="text-2xl">🟡</span>
                                        <div>
                                            <div className="text-xs font-black text-white">Autorización</div>
                                            <div className="text-[10px] text-slate-400 leading-tight">Consulta contexto y pide OK a Juan antes de enviar</div>
                                        </div>
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() => handleSetKarenMode('MANUAL')}
                                        className={`p-3 rounded-xl border text-left transition-all cursor-pointer flex items-center gap-3 ${
                                            karenAuditData?.karen?.mode === 'MANUAL'
                                                ? 'bg-[#3b1219] border-2 border-rose-500 text-rose-200'
                                                : 'bg-slate-950/40 border-slate-800 hover:border-slate-700 text-slate-400'
                                        }`}
                                    >
                                        <span className="text-2xl">🔴</span>
                                        <div>
                                            <div className="text-xs font-black text-white">Manual</div>
                                            <div className="text-[10px] text-slate-400 leading-tight">WhatsApp 100% humano, bot silenciado</div>
                                        </div>
                                    </button>
                                </div>
                            </div>

                            {/* Métricas Auditoría & Discernimiento */}
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                                <div className="p-3.5 rounded-2xl bg-slate-900/60 border border-slate-800 text-center">
                                    <span className="text-[10px] font-mono uppercase text-slate-400 block">Total Chats Auditados</span>
                                    <span className="text-xl md:text-2xl font-black text-white block mt-1">{chats.length}</span>
                                    <span className="text-[9px] text-emerald-400 font-medium">100% en vigilancia</span>
                                </div>

                                <div className="p-3.5 rounded-2xl bg-slate-900/60 border border-cyan-500/20 text-center">
                                    <span className="text-[10px] font-mono uppercase text-cyan-300 block">Registro Automático</span>
                                    <span className="text-xl md:text-2xl font-black text-cyan-400 block mt-1">{autoRegisterCount}</span>
                                    <span className="text-[9px] text-slate-400 font-medium">Cotiz. y postulaciones</span>
                                </div>

                                <div className="p-3.5 rounded-2xl bg-slate-900/60 border border-amber-500/20 text-center">
                                    <span className="text-[10px] font-mono uppercase text-amber-300 block">Chats Sin Catalogar</span>
                                    <span className="text-xl md:text-2xl font-black text-amber-400 block mt-1">
                                        {karenAuditData?.karen?.uncatalogedChats?.length || 0}
                                    </span>
                                    <span className="text-[9px] text-slate-400 font-medium">Identificados por Karen</span>
                                </div>

                                <div className="p-3.5 rounded-2xl bg-slate-900/60 border border-rose-500/20 text-center">
                                    <span className="text-[10px] font-mono uppercase text-rose-300 block">Oportunidades Hot</span>
                                    <span className="text-xl md:text-2xl font-black text-rose-400 block mt-1 flex items-center justify-center gap-1">
                                        <Flame size={18} className="text-rose-500" />
                                        {karenAuditData?.karen?.hotOpportunities?.length || 0}
                                    </span>
                                    <span className="text-[9px] text-slate-400 font-medium">Alta probabilidad</span>
                                </div>
                            </div>

                            {/* Alerta de Inactividad y Despacho a Juan */}
                            <div className="p-4 rounded-2xl bg-gradient-to-r from-blue-950/40 via-cyan-950/30 to-slate-900 border border-blue-500/30 flex items-start gap-3">
                                <div className="p-2 rounded-xl bg-blue-500/20 text-cyan-300 shrink-0 mt-0.5">
                                    <Bell size={18} />
                                </div>
                                <div className="space-y-1">
                                    <div className="text-xs font-black text-white flex items-center gap-2">
                                        Línea de Auditoría Directa con Juan (WhatsApp: 0969043453)
                                        <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-[9px] px-2 py-0.2 rounded-full font-bold">Activo</span>
                                    </div>
                                    <p className="text-[11px] text-slate-300 leading-relaxed">
                                        • <strong>Alerta de Inactividad:</strong> Si pasan 2 horas sin mensajes entrantes, Karen escribe automáticamente al WhatsApp de Juan: <em>&quot;Juan, activa las pautas Juan, no hay mensajes en las últimas horas.&quot;</em><br />
                                        • <strong>Alerta de Ráfagas:</strong> Cada 5 minutos con mensajes continuos, Karen reporta el desglose de leads atendidos (contratación, registro, ventas).<br />
                                        • <strong>Oportunidades Hot:</strong> Notifica de inmediato ante intención firme de compra.
                                    </p>
                                </div>
                            </div>

                            {/* Chat Directo & Consola de Órdenes con Karen */}
                            <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-3">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <Bot size={16} className="text-cyan-400" />
                                        <h3 className="text-xs font-bold uppercase tracking-wider text-white">Consola y Diálogo Ejecutivo con Karen</h3>
                                    </div>
                                    <span className="text-[10px] font-mono text-cyan-400">Motor LLM de Discernimiento</span>
                                </div>

                                {/* Chat Logs */}
                                <div className="h-52 overflow-y-auto bg-slate-950/70 rounded-xl p-3 space-y-2.5 border border-slate-800/80">
                                    {karenChatLog.map((log, idx) => (
                                        <div
                                            key={idx}
                                            className={`flex gap-2.5 ${log.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                                        >
                                            {log.sender === 'karen' && (
                                                <img
                                                    src={`/api/karen-avatar?t=${avatarKey}`}
                                                    alt="Karen"
                                                    className="w-6 h-6 rounded-full object-cover shrink-0 mt-0.5 border border-cyan-400"
                                                />
                                            )}
                                            <div className={`p-2.5 rounded-2xl max-w-[85%] text-xs leading-relaxed ${
                                                log.sender === 'user'
                                                    ? 'bg-cyan-600 text-white rounded-br-none'
                                                    : 'bg-slate-800 text-slate-200 border border-slate-700/80 rounded-bl-none'
                                            }`}>
                                                {log.text}
                                            </div>
                                        </div>
                                    ))}
                                    {karenLoading && (
                                        <div className="flex items-center gap-2 text-cyan-400 text-xs py-1">
                                            <Loader2 size={14} className="animate-spin" />
                                            <span>Karen está analizando el CRM...</span>
                                        </div>
                                    )}
                                </div>

                                {/* Quick command chips */}
                                <div className="flex flex-wrap gap-1.5 pt-1">
                                    <button
                                        type="button"
                                        onClick={() => handleKarenCommand("¿Cómo van los mensajes y el flujo de leads hoy?")}
                                        className="text-[10px] bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white px-2.5 py-1 rounded-lg border border-slate-700 transition-colors cursor-pointer"
                                    >
                                        📊 ¿Cómo van los mensajes hoy?
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => handleKarenCommand("¿De qué trata ese chat sin catalogar?")}
                                        className="text-[10px] bg-amber-950/50 hover:bg-amber-900/60 text-amber-300 px-2.5 py-1 rounded-lg border border-amber-500/30 transition-colors cursor-pointer"
                                    >
                                        🔍 ¿De qué trata el chat sin catalogar?
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => handleKarenCommand("Dame las sugerencias estratégicas y promo de esta semana")}
                                        className="text-[10px] bg-cyan-950/50 hover:bg-cyan-900/60 text-cyan-300 px-2.5 py-1 rounded-lg border border-cyan-500/30 transition-colors cursor-pointer"
                                    >
                                        💡 Recomendación y Promo semanal
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => handleKarenCommand("🟢")}
                                        className="text-[10px] bg-emerald-950/50 hover:bg-emerald-900/60 text-emerald-300 px-2.5 py-1 rounded-lg border border-emerald-500/30 transition-colors cursor-pointer"
                                    >
                                        🟢 Auto
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => handleKarenCommand("🟡")}
                                        className="text-[10px] bg-amber-950/50 hover:bg-amber-900/60 text-amber-300 px-2.5 py-1 rounded-lg border border-amber-500/30 transition-colors cursor-pointer"
                                    >
                                        🟡 Pedir autorización
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => handleKarenCommand("🔴")}
                                        className="text-[10px] bg-rose-950/50 hover:bg-rose-900/60 text-rose-300 px-2.5 py-1 rounded-lg border border-rose-500/30 transition-colors cursor-pointer"
                                    >
                                        🔴 Manual
                                    </button>
                                </div>

                                {/* Form Input */}
                                <form
                                    onSubmit={(e) => {
                                        e.preventDefault()
                                        handleKarenCommand(karenChatInput)
                                    }}
                                    className="flex gap-2"
                                >
                                    <input
                                        type="text"
                                        value={karenChatInput}
                                        onChange={(e) => setKarenChatInput(e.target.value)}
                                        placeholder="Escribe una instrucción a Karen (ej: 'envía tal mensaje a tal persona', '¿cómo van las pautas?', etc.)"
                                        className="flex-1 bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
                                    />
                                    <button
                                        type="submit"
                                        disabled={!karenChatInput.trim() || karenLoading}
                                        className="px-4 py-2 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 disabled:opacity-50 text-white rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shadow-md shadow-cyan-950"
                                    >
                                        <Send size={13} />
                                        <span>Enviar</span>
                                    </button>
                                </form>
                            </div>

                        </div>
                    </div>
                </div>
            )}

            {/* BOTÓN FLOTANTE KAREN: JEFA DE MENSAJERÍA & AUDITORÍA EN VIVO (Solo escritorio; en móvil ya está arriba en la barra) */}
            <div className="hidden lg:flex fixed bottom-5 right-16 z-40 items-center gap-3">
                {/* Badge informativo / Tooltip visible */}
                <div
                    onClick={() => { setKarenModalOpen(true); fetchKarenAudit(); }}
                    className="hidden sm:flex items-center gap-2 bg-slate-950/90 border border-cyan-500/40 backdrop-blur-md px-3.5 py-1.5 rounded-full shadow-[0_0_20px_rgba(6,182,212,0.3)] cursor-pointer hover:border-cyan-400 transition-all hover:scale-105"
                >
                    <span className="relative flex h-2.5 w-2.5">
                        <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
                            karenAuditData?.karen?.mode === 'MANUAL' ? 'bg-rose-400' :
                            karenAuditData?.karen?.mode === 'AWAITING_APPROVAL' ? 'bg-amber-400' : 'bg-emerald-400'
                        }`} />
                        <span className={`relative inline-flex rounded-full h-2.5 w-2.5 ${
                            karenAuditData?.karen?.mode === 'MANUAL' ? 'bg-rose-500' :
                            karenAuditData?.karen?.mode === 'AWAITING_APPROVAL' ? 'bg-amber-400' : 'bg-emerald-400'
                        }`} />
                    </span>
                    <span className="text-[11px] font-black text-white tracking-wide">
                        Karen <span className="text-cyan-400 font-mono text-[10px] font-normal">• Jefa de Mensajería</span>
                    </span>
                </div>

                {/* Avatar Flotante Interactivo */}
                <button
                    type="button"
                    onClick={() => { setKarenModalOpen(true); fetchKarenAudit(); }}
                    className="relative group p-1 rounded-full bg-slate-950/95 border-2 border-cyan-400 hover:border-cyan-300 shadow-[0_0_25px_rgba(6,182,212,0.45)] hover:shadow-[0_0_35px_rgba(6,182,212,0.7)] transition-all cursor-pointer hover:scale-110 active:scale-95"
                    title="Abrir Asistente Karen (Jefa de Mensajería & Auditoría)"
                >
                    <div className="w-13 h-13 sm:w-15 sm:h-15 rounded-full overflow-hidden border border-cyan-500/50">
                        <img
                            src={`/api/karen-avatar?t=${avatarKey}`}
                            alt="Karen Jefa de Mensajería"
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                        />
                    </div>

                    {/* Indicador de Estado Semáforo */}
                    <span className={`absolute bottom-0.5 right-0.5 w-4 h-4 rounded-full border-2 border-slate-950 shadow-md ${
                        karenAuditData?.karen?.mode === 'MANUAL' ? 'bg-rose-500' :
                        karenAuditData?.karen?.mode === 'AWAITING_APPROVAL' ? 'bg-amber-400' : 'bg-emerald-400'
                    }`} />
                </button>
            </div>

            {/* Ventanas Flotantes Auto-Guardado: Ficha del Cliente & Checklist de Atención */}
            <ClientCardModal
                open={isClientCardOpen}
                conversationId={activeChat?.id || null}
                fallbackName={activeChat?.name}
                phone={activeChat?.phone}
                onClose={() => setIsClientCardOpen(false)}
            />
            <ChatChecklistModal
                open={isChatChecklistOpen}
                conversationId={activeChat?.id || null}
                contactName={activeChat?.name}
                onClose={() => setIsChatChecklistOpen(false)}
                onProgressChange={(done, total) => {
                    if (activeChat?.id) {
                        setChatChecklistBadge({ convId: activeChat.id, done, total })
                    }
                }}
            />

            {/* Admin-Only CRM Copy / Extraction Audit Modal */}
            {isAdmin && isAuditModalOpen && (
                <div className="fixed inset-0 z-[120] bg-black/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6">
                    <div className={`w-full max-w-4xl max-h-[88vh] rounded-2xl border shadow-2xl flex flex-col overflow-hidden ${
                        isLightTheme ? 'bg-white border-slate-200 text-slate-900' : 'bg-[#111b21] border-[#2a3942] text-[#e9edef]'
                    }`}>
                        <div className={`px-5 py-4 border-b flex items-center justify-between gap-3 ${
                            isLightTheme ? 'border-slate-200 bg-slate-50' : 'border-[#2a3942] bg-[#202c33]'
                        }`}>
                            <div>
                                <h3 className="font-bold text-base flex items-center gap-2">
                                    <Eye size={17} className="text-amber-400" />
                                    Monitor de Copias y Accesos a Números (Solo Admin)
                                </h3>
                                <p className={`text-xs mt-0.5 ${isLightTheme ? 'text-slate-500' : 'text-[#8696a0]'}`}>
                                    Registra clics en Copiar número, selección + Ctrl+C de teléfonos, aperturas de wa.me y clics en llamada.
                                </p>
                            </div>
                            <div className="flex items-center gap-2 shrink-0">
                                <button
                                    type="button"
                                    onClick={() => fetchCrmAudit(14)}
                                    className={`h-8 px-3 rounded-lg border text-xs font-semibold flex items-center gap-1.5 cursor-pointer ${
                                        isLightTheme ? 'bg-white border-slate-300 hover:bg-slate-100 text-slate-700' : 'bg-[#2a3942] border-[#374751] hover:bg-[#374751] text-[#e9edef]'
                                    }`}
                                >
                                    <RefreshCw size={13} className={auditLoading ? 'animate-spin' : ''} />
                                    Actualizar
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setIsAuditModalOpen(false)}
                                    className={`h-8 px-3 rounded-lg border text-xs font-bold cursor-pointer ${
                                        isLightTheme ? 'bg-white border-slate-300 hover:bg-slate-100 text-slate-700' : 'bg-[#2a3942] border-[#374751] hover:bg-rose-500/20 text-[#e9edef]'
                                    }`}
                                >
                                    ✕ Cerrar
                                </button>
                            </div>
                        </div>

                        <div className="p-4 overflow-y-auto space-y-4">
                            {/* Summary per User */}
                            <div>
                                <div className="flex items-center justify-between mb-2">
                                    <span className="text-[11px] font-bold uppercase tracking-wider text-amber-400">
                                        Resumen por Usuario (Últimos {auditData?.days ?? 14} días · {auditData?.totalEvents ?? 0} eventos)
                                    </span>
                                    {auditFilterEmail && (
                                        <button
                                            type="button"
                                            onClick={() => setAuditFilterEmail('')}
                                            className="text-xs text-cyan-400 hover:underline cursor-pointer"
                                        >
                                            Quitar filtro ({auditFilterEmail})
                                        </button>
                                    )}
                                </div>
                                {!auditData || auditData.summaryByUser.length === 0 ? (
                                    <div className={`rounded-xl border p-4 text-xs text-center ${
                                        isLightTheme ? 'bg-slate-50 border-slate-200 text-slate-500' : 'bg-[#202c33] border-[#2a3942] text-[#8696a0]'
                                    }`}>
                                        {auditLoading ? 'Cargando registros de auditoría...' : 'Sin copias de números ni clics externos registrados en este período.'}
                                    </div>
                                ) : (
                                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                                        {auditData.summaryByUser.map(u => {
                                            const active = auditFilterEmail === u.userEmail;
                                            return (
                                                <button
                                                    key={u.userEmail}
                                                    type="button"
                                                    onClick={() => setAuditFilterEmail(active ? '' : u.userEmail)}
                                                    className={`text-left rounded-xl border p-3 transition-all cursor-pointer ${
                                                        active
                                                            ? 'border-amber-400 bg-amber-500/10'
                                                            : isLightTheme
                                                                ? 'border-slate-200 bg-slate-50 hover:border-slate-400'
                                                                : 'border-[#2a3942] bg-[#202c33] hover:border-amber-400/50'
                                                    }`}
                                                >
                                                    <div className="font-bold text-sm truncate">{u.userName}</div>
                                                    <div className={`text-[11px] truncate ${isLightTheme ? 'text-slate-500' : 'text-[#8696a0]'}`}>{u.userEmail}</div>
                                                    <div className="mt-2 flex flex-wrap gap-1.5 text-[10px] font-bold">
                                                        <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300">{u.totalEvents} eventos</span>
                                                        <span className="px-2 py-0.5 rounded bg-rose-500/20 text-rose-300">{u.uniquePhones} núm. únicos</span>
                                                        {u.byEvent.COPY_PHONE_BUTTON ? <span className="px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300">Botón: {u.byEvent.COPY_PHONE_BUTTON}</span> : null}
                                                        {u.byEvent.COPY_PHONE_SELECT ? <span className="px-2 py-0.5 rounded bg-purple-500/20 text-purple-300">Ctrl+C: {u.byEvent.COPY_PHONE_SELECT}</span> : null}
                                                        {u.byEvent.OPEN_WA_LINK ? <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300">wa.me: {u.byEvent.OPEN_WA_LINK}</span> : null}
                                                        {u.byEvent.CLICK_TEL_LINK ? <span className="px-2 py-0.5 rounded bg-blue-500/20 text-blue-300">Tel: {u.byEvent.CLICK_TEL_LINK}</span> : null}
                                                    </div>
                                                </button>
                                            );
                                        })}
                                    </div>
                                )}
                            </div>

                            {/* Event Table */}
                            <div className={`rounded-xl border overflow-hidden ${
                                isLightTheme ? 'border-slate-200' : 'border-[#2a3942]'
                            }`}>
                                <div className="overflow-x-auto">
                                    <table className="w-full text-xs">
                                        <thead className={isLightTheme ? 'bg-slate-100 text-slate-600' : 'bg-[#202c33] text-[#aebac1]'}>
                                            <tr>
                                                <th className="text-left px-3 py-2 font-bold">Hora Ecuador</th>
                                                <th className="text-left px-3 py-2 font-bold">Usuario</th>
                                                <th className="text-left px-3 py-2 font-bold">Acción</th>
                                                <th className="text-left px-3 py-2 font-bold">Contacto</th>
                                                <th className="text-left px-3 py-2 font-bold">Teléfono / Texto</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {(auditData?.events || [])
                                                .filter(ev => !auditFilterEmail || ev.userEmail === auditFilterEmail)
                                                .map(ev => {
                                                    const badge =
                                                        ev.event === 'COPY_PHONE_BUTTON' ? { label: 'Botón Copiar', cls: 'bg-cyan-500/20 text-cyan-300' } :
                                                        ev.event === 'COPY_PHONE_SELECT' ? { label: 'Selección Ctrl+C', cls: 'bg-purple-500/20 text-purple-300' } :
                                                        ev.event === 'OPEN_WA_LINK' ? { label: 'Abrió wa.me', cls: 'bg-emerald-500/20 text-emerald-300' } :
                                                        { label: 'Clic Llamar', cls: 'bg-blue-500/20 text-blue-300' };
                                                    const ecTime = new Date(ev.createdAt).toLocaleString('es-EC', {
                                                        timeZone: 'America/Guayaquil',
                                                        day: '2-digit',
                                                        month: '2-digit',
                                                        hour: '2-digit',
                                                        minute: '2-digit',
                                                        second: '2-digit',
                                                    });
                                                    return (
                                                        <tr key={ev.id} className={`border-t ${isLightTheme ? 'border-slate-200' : 'border-[#2a3942]'}`}>
                                                            <td className="px-3 py-2 font-mono whitespace-nowrap">{ecTime}</td>
                                                            <td className="px-3 py-2">
                                                                <div className="font-semibold">{ev.userName}</div>
                                                                <div className={`text-[10px] ${isLightTheme ? 'text-slate-500' : 'text-[#8696a0]'}`}>{ev.userEmail}</div>
                                                            </td>
                                                            <td className="px-3 py-2 whitespace-nowrap">
                                                                <span className={`px-2 py-0.5 rounded font-bold text-[10px] ${badge.cls}`}>{badge.label}</span>
                                                            </td>
                                                            <td className="px-3 py-2">{ev.contactName}</td>
                                                            <td className="px-3 py-2 font-mono text-[11px] max-w-[260px] truncate" title={ev.copiedText || ev.phone}>
                                                                {ev.phone || '—'}{ev.copiedText && ev.copiedText !== ev.phone ? ` · "${ev.copiedText}"` : ''}
                                                            </td>
                                                        </tr>
                                                    );
                                                })}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}
