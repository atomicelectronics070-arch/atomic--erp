"use client"

import { useState, useRef, useEffect, useCallback } from "react"
import {
    ImageIcon, Send, Heart, MessageSquare, X, Trophy, Trash2,
    Plus, Users, FileText, DollarSign, Phone, CheckCircle2,
    RotateCcw, UserX, FolderOpen, ArrowUpRight, ShieldAlert, BarChart3, ChevronDown, ChevronUp
} from "lucide-react"
import { createPost, toggleLike, addComment, fetchFeed, getSalesRanking, deletePost } from "@/lib/actions/social"
import { motion, AnimatePresence } from "framer-motion"
import Link from "next/link"
import OfficeClient from "@/app/dashboard/oficina/OfficeClient"
import { isAdministrativeUser } from "@/lib/auth/crmAccess"

interface SocialFeedClientProps {
    initialPosts: any[]
    initialRanking: any[]
    session: any
}

interface TrashUserRow {
    id: string
    email: string
    name: string
    role: string
    status: string
    isActive: boolean
    daysInactive: number
    totalActivity: number
    quotes: number
    tx: number
    clients: number
    waMsgs: number
    attendance: number
    isTrashed: boolean
    isProtected: boolean
    trashedAt: string | null
    trashedReason: string | null
}

export type SocialMasterMode = "OFICINA VIRTUAL" | "RED SOCIAL INTERNA" | "RANKING DE RENDIMIENTO"

export default function SocialFeedClient({ initialPosts, initialRanking, session }: SocialFeedClientProps) {
    const [masterMode, setMasterMode] = useState<SocialMasterMode>("OFICINA VIRTUAL")
    const [posts, setPosts] = useState<any[]>(initialPosts)
    const [ranking, setRanking] = useState<any[]>(initialRanking)
    const [newPostContent, setNewPostContent] = useState("")
    const [mediaFile, setMediaFile] = useState<string | null>(null)
    const fileInputRef = useRef<HTMLInputElement>(null)

    const [activeCommentPost, setActiveCommentPost] = useState<string | null>(null)
    const [commentDrafts, setCommentDrafts] = useState<Record<string, string>>({})
    const [isSubmitting, setIsSubmitting] = useState(false)

    // Ranking controls
    const [rankingSort, setRankingSort] = useState<"points" | "salesAmount" | "quotesCount" | "attendanceCount" | "waMsgsCount" | "contactsCount">("points")
    const [onlyActiveUsers, setOnlyActiveUsers] = useState(true)
    const [expandedSalesUserId, setExpandedSalesUserId] = useState<string | null>(null)
    const [isQuickSaleOpen, setIsQuickSaleOpen] = useState(false)
    const [quickSaleData, setQuickSaleData] = useState({ amount: 0, salespersonId: "", client: "Venta Directa Ranking", quoteNumber: "", type: "Venta de sistema (equipo)" })

    // Admin Users Trash / Inactive Purge panel
    const [trashOpen, setTrashOpen] = useState(false)
    const [trashData, setTrashData] = useState<{ trashed: TrashUserRow[]; inactiveCandidates: TrashUserRow[] }>({ trashed: [], inactiveCandidates: [] })
    const [trashBusy, setTrashBusy] = useState(false)
    const [trashMsg, setTrashMsg] = useState<string | null>(null)

    const officeUser = session?.user as any
    const officeMeId = String(officeUser?.id || officeUser?.email || "user")
    const officeMeName = String(officeUser?.name || officeUser?.email || "Asesor")
    const isAdmin = isAdministrativeUser(officeUser)

    // Meta Semanal (shared via localStorage)
    const [weeklyGoal, setWeeklyGoal] = useState(() => {
        if (typeof window !== "undefined") return localStorage.getItem("atomic_weekly_goal") || "10 ventas / seguimiento CRM + fichas técnicas al día"
        return "10 ventas / seguimiento CRM + fichas técnicas al día"
    })
    const [goalEditing, setGoalEditing] = useState(false)
    const [goalSaved, setGoalSaved] = useState(false)

    const saveWeeklyGoal = () => {
        try { localStorage.setItem("atomic_weekly_goal", weeklyGoal) } catch {}
        setGoalSaved(true)
        setGoalEditing(false)
        setTimeout(() => setGoalSaved(false), 2500)
    }

    const refreshData = async () => {
        const [feedRes, rankRes] = await Promise.all([
            fetchFeed(1, 30),
            getSalesRanking()
        ])
        if (feedRes.success) setPosts(feedRes.posts as any[])
        if (rankRes.success) setRanking(rankRes.ranking as any[])
    }

    const loadTrashData = useCallback(async () => {
        if (!isAdmin) return
        try {
            const res = await fetch("/api/admin/users-trash")
            if (!res.ok) return
            const data = await res.json()
            if (data.ok) {
                setTrashData({
                    trashed: data.trashed || [],
                    inactiveCandidates: data.inactiveCandidates || [],
                })
            }
        } catch {}
    }, [isAdmin])

    useEffect(() => {
        if (masterMode === "RANKING DE RENDIMIENTO" && isAdmin) {
            loadTrashData()
        }
    }, [masterMode, isAdmin, loadTrashData])

    const handleQuickSale = async () => {
        if (!quickSaleData.amount || !quickSaleData.salespersonId) return
        setIsSubmitting(true)
        try {
            const res = await fetch("/api/finance", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    ...quickSaleData,
                    profit: quickSaleData.amount,
                    status: "PAGADO",
                    type: quickSaleData.type || "Venta de sistema (equipo)",
                    date: new Date().toISOString().split("T")[0],
                })
            })
            if (res.ok) {
                setIsQuickSaleOpen(false)
                setQuickSaleData({ amount: 0, salespersonId: "", client: "Venta Directa Ranking", quoteNumber: "", type: "Venta de sistema (equipo)" })
                await refreshData()
            }
        } finally {
            setIsSubmitting(false)
        }
    }

    const handleTrashAction = async (payload: any, okText: string) => {
        setTrashBusy(true)
        setTrashMsg(null)
        try {
            const res = await fetch("/api/admin/users-trash", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            })
            const data = await res.json().catch(() => ({}))
            if (!res.ok) {
                setTrashMsg(`⚠️ ${data.error || "No se pudo completar la acción"}`)
            } else {
                setTrashMsg(`✅ ${okText}`)
                await Promise.all([loadTrashData(), refreshData()])
            }
        } finally {
            setTrashBusy(false)
        }
    }

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (!file) return
        const reader = new FileReader()
        reader.onloadend = () => setMediaFile(reader.result as string)
        reader.readAsDataURL(file)
    }

    const handleLike = async (postId: string) => {
        await toggleLike(postId, session.user.id)
        refreshData()
    }

    const handleAddComment = async (postId: string) => {
        const txt = (commentDrafts[postId] || "").trim()
        if (!txt) return
        const res = await addComment(postId, session.user.id, txt)
        if (res.success) {
            setCommentDrafts((prev) => ({ ...prev, [postId]: "" }))
            refreshData()
        }
    }

    const handleDelete = async (postId: string) => {
        if (!confirm("¿Estás seguro de que quieres eliminar esta publicación?")) return
        await deletePost(postId, session.user.id)
        refreshData()
    }

    const handleCreatePost = async () => {
        if (!newPostContent.trim() && !mediaFile) return
        setIsSubmitting(true)
        try {
            const res = await createPost(session.user.id, newPostContent, mediaFile || undefined)
            if (res.success) {
                setNewPostContent("")
                setMediaFile(null)
                await refreshData()
            }
        } finally {
            setIsSubmitting(false)
        }
    }

    // Ranking aggregates (exclude Supervisor collaboration mirrors from global revenue so sales are never double-counted)
    const directSales = ranking.flatMap((u) =>
        (Array.isArray(u.salesItems) ? u.salesItems : []).filter(
            (s: any) => !String(s.summary || "").toLowerCase().startsWith("colaboración")
        )
    )
    const totalSalesAmount = directSales.reduce((s: number, it: any) => s + Number(it.amount || 0), 0)
    const totalSalesCount = directSales.length
    const totalQuotesCount = ranking.reduce((s, u) => s + Number(u.quotesCount || 0), 0)
    const totalQuotesAmount = ranking.reduce((s, u) => s + Number(u.quotesTotal || 0), 0)
    const totalContacts = ranking.reduce((s, u) => s + Number(u.contactsCount || 0), 0)
    const totalAttendance = ranking.reduce((s, u) => s + Number(u.attendanceCount || 0), 0)
    const totalWaMsgs = ranking.reduce((s, u) => s + Number(u.waMsgsCount || 0), 0)

    const displayedRanking = [...ranking]
        .filter((u) => (onlyActiveUsers ? u.hasActivity : true))
        .sort((a, b) => Number(b[rankingSort] || 0) - Number(a[rankingSort] || 0))

    const maxMetricVal = Math.max(
        1,
        ...displayedRanking.map((u) => Number(u[rankingSort] || 0))
    )

    return (
        <div className="w-full min-h-screen bg-transparent pb-28 space-y-5">

            {/* MASTER SWITCH: 3 CLEAN THEME-REACTIVE TABS */}
            <div className="erp-card backdrop-blur-xl border p-2 rounded-2xl flex flex-wrap items-center justify-between gap-2 shadow-sm sticky top-3 z-30">
                <div className="flex flex-wrap items-center gap-1.5 w-full sm:w-auto">
                    {([
                        { id: "OFICINA VIRTUAL", label: "Oficina Virtual" },
                        { id: "RED SOCIAL INTERNA", label: "Red Social Interna" },
                        { id: "RANKING DE RENDIMIENTO", label: "Ranking Diario" },
                    ] as const).map((tab) => {
                        const active = masterMode === tab.id
                        return (
                            <button
                                key={tab.id}
                                type="button"
                                onClick={() => setMasterMode(tab.id)}
                                style={active ? { background: "var(--theme-button-gradient, #026cdf)", color: "#fff" } : undefined}
                                className={`flex-1 sm:flex-initial px-4 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all cursor-pointer ${
                                    active ? "shadow-md" : "erp-muted hover:opacity-100 hover:bg-black/5"
                                }`}
                            >
                                {tab.label}
                            </button>
                        )
                    })}
                </div>

                <Link
                    href="/dashboard/fichas-tecnicas"
                    className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border erp-card-alt text-xs font-bold hover:opacity-90 transition-opacity"
                >
                    <FolderOpen size={14} style={{ color: "var(--theme-primary, #06b6d4)" }} />
                    Fichas Técnicas
                    <ArrowUpRight size={13} className="erp-muted" />
                </Link>
            </div>

            {/* TAB 1: OFICINA VIRTUAL (Sala Zoom Propia Always-On + Transcripción en Vivo) */}
            {masterMode === "OFICINA VIRTUAL" && (
                <div className="space-y-5 animate-in fade-in duration-300">
                    <OfficeClient
                        meId={officeMeId}
                        meName={officeMeName}
                        isAdmin={isAdmin}
                        embedded
                    />
                </div>
            )}

            {/* TAB 2: RED SOCIAL INTERNA (Theme-reactive + real company posts + working comments) */}
            {masterMode === "RED SOCIAL INTERNA" && (
                <div className="space-y-5 animate-in fade-in duration-300 max-w-4xl mx-auto">
                    <div className="erp-card border px-6 py-5 rounded-2xl flex flex-wrap items-center justify-between gap-3 shadow-sm">
                        <div className="flex items-center gap-3.5">
                            <div className="w-11 h-11 rounded-2xl flex items-center justify-center shrink-0" style={{ backgroundColor: "var(--theme-bg-subtle)", color: "var(--theme-primary)" }}>
                                <Users size={22} />
                            </div>
                            <div>
                                <h2 className="text-lg font-extrabold tracking-tight">Red Social Interna · ATOMIC</h2>
                                <p className="text-xs erp-muted">Comunicados oficiales, protocolos operativos, novedades y coordinación del equipo.</p>
                            </div>
                        </div>
                        <span className="text-[11px] font-mono erp-muted erp-card-alt border px-2.5 py-1 rounded-full">
                            {posts.length} {posts.length === 1 ? "publicación" : "publicaciones"}
                        </span>
                    </div>

                    {/* Composer */}
                    <div className="erp-card border rounded-2xl shadow-sm p-5">
                        <div className="flex gap-3.5 items-start">
                            <div className="w-10 h-10 rounded-full flex items-center justify-center font-extrabold text-sm shrink-0" style={{ backgroundColor: "var(--theme-bg-subtle)", color: "var(--theme-primary)" }}>
                                {session.user?.name?.[0]?.toUpperCase() || "U"}
                            </div>
                            <div className="flex-1 space-y-3">
                                <textarea
                                    value={newPostContent}
                                    onChange={(e) => setNewPostContent(e.target.value)}
                                    placeholder="Comparte una actualización comercial, técnica o aviso para el equipo..."
                                    className="erp-input w-full border rounded-xl p-3.5 outline-none resize-none text-sm font-medium focus:border-emerald-500 transition-all min-h-[88px]"
                                />

                                {mediaFile && (
                                    <div className="relative inline-block border rounded-xl overflow-hidden" style={{ borderColor: "var(--erp-border)" }}>
                                        <img src={mediaFile} alt="Adjunto" className="h-32 w-auto object-cover" />
                                        <button type="button" onClick={() => setMediaFile(null)} className="absolute top-1.5 right-1.5 p-1 bg-black/70 rounded-full text-white hover:bg-rose-600 cursor-pointer">
                                            <X size={13} />
                                        </button>
                                    </div>
                                )}

                                <div className="flex items-center justify-between pt-2 border-t" style={{ borderColor: "var(--erp-border)" }}>
                                    <button
                                        type="button"
                                        onClick={() => fileInputRef.current?.click()}
                                        className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold erp-muted hover:opacity-100 erp-card-alt border rounded-xl cursor-pointer"
                                    >
                                        <ImageIcon size={15} /> Imagen
                                    </button>
                                    <input type="file" accept="image/*" hidden ref={fileInputRef} onChange={handleFileChange} />
                                    <button
                                        type="button"
                                        onClick={handleCreatePost}
                                        disabled={(!newPostContent.trim() && !mediaFile) || isSubmitting}
                                        style={{ background: "var(--theme-button-gradient, #008069)" }}
                                        className="text-white px-5 py-2 rounded-xl text-xs font-bold disabled:opacity-40 transition-all flex items-center gap-1.5 cursor-pointer"
                                    >
                                        {isSubmitting ? "Publicando..." : <><Send size={14} /> Publicar</>}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Posts Feed */}
                    <div className="space-y-4">
                        {posts.length === 0 ? (
                            <div className="erp-card border rounded-2xl p-10 text-center text-sm erp-muted">
                                Aún no hay comunicados publicados. Comparte el primero arriba.
                            </div>
                        ) : (
                            <AnimatePresence mode="popLayout">
                                {posts.map((post) => {
                                    const liked = post.likes?.some((l: any) => l.userId === session.user?.id)
                                    const commentsOpen = activeCommentPost === post.id
                                    return (
                                        <motion.div layout initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} key={post.id}>
                                            <div className="erp-card border rounded-2xl shadow-sm p-5 space-y-3.5">
                                                <div className="flex items-center justify-between gap-2">
                                                    <div className="flex items-center gap-3 min-w-0">
                                                        <div className="w-9 h-9 rounded-full flex items-center justify-center font-extrabold text-xs shrink-0" style={{ backgroundColor: "var(--theme-bg-subtle)", color: "var(--theme-primary)" }}>
                                                            {(post.author?.name || "A")[0]}
                                                        </div>
                                                        <div className="min-w-0">
                                                            <p className="text-sm font-bold truncate">{post.author?.name || "Equipo ATOMIC"}</p>
                                                            <p className="text-[10px] font-mono erp-muted uppercase tracking-wider">
                                                                {post.author?.role || "STAFF"} · {new Date(post.createdAt).toLocaleDateString("es-EC", { day: "2-digit", month: "short", year: "numeric" })}
                                                            </p>
                                                        </div>
                                                    </div>
                                                    {(isAdmin || post.author?.id === session.user?.id) && (
                                                        <button type="button" onClick={() => handleDelete(post.id)} className="p-1.5 erp-muted hover:text-rose-500 rounded-lg cursor-pointer" title="Eliminar publicación">
                                                            <Trash2 size={15} />
                                                        </button>
                                                    )}
                                                </div>

                                                <div className="text-[13.5px] leading-relaxed whitespace-pre-wrap">
                                                    {String(post.content || "").split(/(https?:\/\/[^\s]+|\/[a-z0-9][a-z0-9\-\/.]*)/gi).map((part: string, idx: number) => {
                                                        if (/^https?:\/\//i.test(part)) {
                                                            return <a key={idx} href={part} target="_blank" rel="noopener noreferrer" className="font-bold underline" style={{ color: "var(--theme-primary)" }}>{part}</a>
                                                        }
                                                        if (/^\/(dashboard|calidad-comercial|tecnicos|checklist|resultados-evaluaciones|documentos)/.test(part)) {
                                                            return <Link key={idx} href={part} className="font-bold underline" style={{ color: "var(--theme-primary)" }}>{part}</Link>
                                                        }
                                                        return part
                                                    })}
                                                </div>

                                                {post.mediaUrls && (
                                                    <div className="border overflow-hidden rounded-xl" style={{ borderColor: "var(--erp-border)" }}>
                                                        <img src={post.mediaUrls} alt="Publicación" className="w-full max-h-[440px] object-cover" />
                                                    </div>
                                                )}

                                                <div className="flex gap-2 border-t pt-3" style={{ borderColor: "var(--erp-border)" }}>
                                                    <button
                                                        type="button"
                                                        onClick={() => handleLike(post.id)}
                                                        className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold border cursor-pointer transition-colors ${
                                                            liked
                                                                ? "text-rose-500 bg-rose-500/10 border-rose-500/30"
                                                                : "erp-card-alt erp-muted"
                                                        }`}
                                                    >
                                                        <Heart size={13} className={liked ? "fill-rose-500" : ""} />
                                                        {post.likes?.length || 0} Me gusta
                                                    </button>
                                                    <button
                                                        type="button"
                                                        onClick={() => setActiveCommentPost(commentsOpen ? null : post.id)}
                                                        className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold border erp-card-alt erp-muted cursor-pointer"
                                                    >
                                                        <MessageSquare size={13} />
                                                        {post.comments?.length || 0} Comentarios
                                                    </button>
                                                </div>

                                                {commentsOpen && (
                                                    <div className="erp-card-alt border rounded-xl p-3 space-y-2.5">
                                                        {(post.comments || []).length === 0 ? (
                                                            <p className="text-[11px] erp-muted">Sé el primero en comentar.</p>
                                                        ) : (
                                                            <div className="space-y-2 max-h-48 overflow-y-auto">
                                                                {post.comments.map((cm: any) => (
                                                                    <div key={cm.id} className="text-xs leading-snug">
                                                                        <span className="font-bold mr-1.5">{cm.author?.name || "Usuario"}:</span>
                                                                        <span>{cm.content}</span>
                                                                    </div>
                                                                ))}
                                                            </div>
                                                        )}
                                                        <div className="flex gap-2 pt-1">
                                                            <input
                                                                value={commentDrafts[post.id] || ""}
                                                                onChange={(e) => setCommentDrafts((prev) => ({ ...prev, [post.id]: e.target.value }))}
                                                                onKeyDown={(e) => { if (e.key === "Enter") handleAddComment(post.id) }}
                                                                placeholder="Escribe un comentario..."
                                                                className="erp-input flex-1 border rounded-lg px-2.5 py-1.5 text-xs focus:outline-none"
                                                            />
                                                            <button
                                                                type="button"
                                                                onClick={() => handleAddComment(post.id)}
                                                                className="px-3 py-1.5 rounded-lg text-white text-xs font-bold cursor-pointer"
                                                                style={{ background: "var(--theme-button-gradient, #008069)" }}
                                                            >
                                                                Enviar
                                                            </button>
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        </motion.div>
                                    )
                                })}
                            </AnimatePresence>
                        )}
                    </div>
                </div>
            )}

            {/* TAB 3: RANKING DIARIO REFORMULADO (Ligero, Datos Reales, Tema Global) */}
            {masterMode === "RANKING DE RENDIMIENTO" && (
                <div className="space-y-5 animate-in fade-in duration-300 max-w-6xl mx-auto">
                    {/* Clean Header */}
                    <div className="erp-card border px-6 py-5 rounded-2xl flex flex-wrap items-center justify-between gap-3 shadow-sm">
                        <div className="flex items-center gap-3.5">
                            <div className="w-11 h-11 rounded-2xl flex items-center justify-center shrink-0" style={{ backgroundColor: "var(--theme-bg-subtle)", color: "var(--theme-primary)" }}>
                                <Trophy size={22} />
                            </div>
                            <div>
                                <h2 className="text-lg font-extrabold tracking-tight">Ranking Diario &amp; Rendimiento Real</h2>
                                <p className="text-xs erp-muted">Ventas cerradas, cotizaciones emitidas, asistencia, clientes CRM y actividad WhatsApp (sin cuentas en papelera).</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-2 flex-wrap">
                            <button
                                type="button"
                                onClick={() => setOnlyActiveUsers((v) => !v)}
                                className="px-3 py-1.5 rounded-xl border erp-card-alt text-xs font-bold cursor-pointer"
                            >
                                {onlyActiveUsers ? `Con actividad (${ranking.filter((u) => u.hasActivity).length})` : `Todos activos (${ranking.length})`}
                            </button>
                            {isAdmin && (
                                <>
                                    <button
                                        type="button"
                                        onClick={() => setTrashOpen((v) => !v)}
                                        className="px-3 py-1.5 rounded-xl border border-amber-500/40 bg-amber-500/10 text-amber-500 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                                    >
                                        <Trash2 size={13} /> Papelera ({trashData.trashed.length})
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setIsQuickSaleOpen(true)}
                                        style={{ background: "var(--theme-button-gradient, #008069)" }}
                                        className="text-white px-3.5 py-1.5 rounded-xl text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                                    >
                                        <Plus size={14} /> Registrar Venta
                                    </button>
                                </>
                            )}
                        </div>
                    </div>

                    {/* KPI Summary Strip */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                        {[
                            { label: "Ventas Cerradas", value: `$${totalSalesAmount.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`, sub: `${totalSalesCount} cobradas`, icon: <DollarSign size={14} /> },
                            { label: "Cotizaciones", value: String(totalQuotesCount), sub: `$${totalQuotesAmount.toLocaleString("en-US", { maximumFractionDigits: 0 })} cotizado`, icon: <FileText size={14} /> },
                            { label: "Clientes CRM", value: String(totalContacts), sub: "Base registrada", icon: <Users size={14} /> },
                            { label: "Mensajes WA", value: String(totalWaMsgs), sub: "Enviados CRM", icon: <Phone size={14} /> },
                            { label: "Asistencias", value: String(totalAttendance), sub: "Días marcados", icon: <CheckCircle2 size={14} /> },
                            { label: "Meta Semanal", value: goalEditing ? "Editando" : "Activa", sub: weeklyGoal.slice(0, 28) + (weeklyGoal.length > 28 ? "…" : ""), icon: <BarChart3 size={14} /> },
                        ].map((k) => (
                            <div key={k.label} className="erp-card border rounded-2xl p-3.5 shadow-sm">
                                <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider erp-muted">
                                    <span>{k.label}</span>
                                    <span style={{ color: "var(--theme-primary)" }}>{k.icon}</span>
                                </div>
                                <div className="text-lg font-extrabold mt-1 truncate">{k.value}</div>
                                <div className="text-[10.5px] erp-muted truncate">{k.sub}</div>
                            </div>
                        ))}
                    </div>

                    {/* Clean Lightweight Bar Comparison + Sort Tabs */}
                    <div className="erp-card border rounded-2xl p-5 space-y-4 shadow-sm">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <h3 className="text-sm font-extrabold">Tabla de Posiciones</h3>
                            <div className="flex flex-wrap gap-1.5">
                                {([
                                    { id: "points", label: "Puntos" },
                                    { id: "salesAmount", label: "Ventas ($)" },
                                    { id: "quotesCount", label: "Cotizaciones" },
                                    { id: "attendanceCount", label: "Asistencias" },
                                    { id: "waMsgsCount", label: "WhatsApp" },
                                    { id: "contactsCount", label: "Clientes" },
                                ] as const).map((s) => (
                                    <button
                                        key={s.id}
                                        type="button"
                                        onClick={() => setRankingSort(s.id)}
                                        style={rankingSort === s.id ? { background: "var(--theme-button-gradient, #026cdf)", color: "#fff" } : undefined}
                                        className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border cursor-pointer transition-colors ${
                                            rankingSort === s.id ? "border-transparent" : "erp-card-alt erp-muted"
                                        }`}
                                    >
                                        {s.label}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {displayedRanking.length === 0 ? (
                            <p className="text-xs erp-muted py-6 text-center">No hay asesores con actividad registrada aún.</p>
                        ) : (
                            <div className="space-y-2.5">
                                {displayedRanking.map((user, idx) => {
                                    const medals = ["🥇", "🥈", "🥉"]
                                    const metricVal = Number(user[rankingSort] || 0)
                                    const barPct = Math.max(2, Math.round((metricVal / maxMetricVal) * 100))
                                    const salesList = Array.isArray(user.salesItems) ? user.salesItems : []
                                    const salesExpanded = expandedSalesUserId === user.id
                                    return (
                                        <div key={user.id} className="erp-card-alt border rounded-xl p-3.5 space-y-2">
                                            <div className="flex items-center justify-between gap-3 flex-wrap">
                                                <div className="flex items-center gap-3 min-w-0">
                                                    <span className="w-7 text-center font-extrabold text-sm shrink-0">
                                                        {idx < 3 ? medals[idx] : `#${idx + 1}`}
                                                    </span>
                                                    <div className="min-w-0">
                                                        <p className="text-sm font-bold truncate">{user.name}</p>
                                                        <p className="text-[10.5px] erp-muted font-mono truncate">
                                                            {user.role} {user.lastOperationalAt ? `· Últ. act. ${String(user.lastOperationalAt).slice(0, 10)}` : ""}
                                                        </p>
                                                    </div>
                                                </div>

                                                <div className="flex items-center gap-3 sm:gap-4 text-xs font-mono shrink-0 flex-wrap">
                                                    <div className="text-right">
                                                        <div className="font-extrabold text-emerald-500">${Number(user.salesAmount || 0).toFixed(2)}</div>
                                                        <div className="text-[9.5px] erp-muted">{user.salesCount || 0} ventas</div>
                                                    </div>
                                                    <div className="text-right">
                                                        <div className="font-bold">{user.quotesCount || 0}</div>
                                                        <div className="text-[9.5px] erp-muted">cotiz.</div>
                                                    </div>
                                                    <div className="text-right">
                                                        <div className="font-bold">{user.attendanceCount || 0}</div>
                                                        <div className="text-[9.5px] erp-muted">asist.</div>
                                                    </div>
                                                    <div className="text-right">
                                                        <div className="font-bold">{user.waMsgsCount || 0}</div>
                                                        <div className="text-[9.5px] erp-muted">WA</div>
                                                    </div>
                                                    <span className="px-2.5 py-1 rounded-full text-[11px] font-extrabold" style={{ backgroundColor: "var(--theme-bg-subtle)", color: "var(--theme-primary)" }}>
                                                        {user.points || 0} pts
                                                    </span>
                                                </div>
                                            </div>
                                            <div className="h-1.5 rounded-full overflow-hidden bg-black/10">
                                                <div
                                                    className="h-full rounded-full transition-all duration-300"
                                                    style={{ width: `${barPct}%`, background: "var(--theme-button-gradient, #008069)" }}
                                                />
                                            </div>

                                            {salesList.length > 0 && (
                                                <div className="pt-1">
                                                    <button
                                                        type="button"
                                                        onClick={() => setExpandedSalesUserId(salesExpanded ? null : user.id)}
                                                        className="text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer hover:underline"
                                                        style={{ color: "var(--theme-primary)" }}
                                                    >
                                                        {salesExpanded ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
                                                        Ver ventas ({salesList.length})
                                                    </button>
                                                    {salesExpanded && (
                                                        <ul className="mt-2 space-y-1.5 pl-4 border-l-2" style={{ borderColor: "var(--theme-primary)" }}>
                                                            {salesList.map((sale: any) => (
                                                                <li key={sale.id} className="text-xs flex flex-wrap items-center justify-between gap-2 erp-card border rounded-lg px-3 py-1.5">
                                                                    <div className="min-w-0">
                                                                        <span className="font-semibold">• {sale.summary}</span>
                                                                        {isAdmin && sale.client && (
                                                                            <span className="block text-[10.5px] erp-muted font-mono">
                                                                                Cliente (Solo Admin): {sale.client}{sale.quoteNumber ? ` · Ref: ${sale.quoteNumber}` : ""}
                                                                            </span>
                                                                        )}
                                                                    </div>
                                                                    <div className="text-right font-mono text-[11px] shrink-0">
                                                                        <span className="font-bold text-emerald-500">${Number(sale.amount || 0).toFixed(2)}</span>
                                                                        {sale.date && <span className="erp-muted ml-2">{sale.date}</span>}
                                                                    </div>
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    )}
                                                </div>
                                            )}
                                        </div>
                                    )
                                })}
                            </div>
                        )}
                    </div>

                    {/* Bottom Compact Row: Meta Semanal + Regla de Puntos */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="erp-card border rounded-2xl p-4 space-y-2.5 shadow-sm">
                            <div className="flex items-center justify-between">
                                <h3 className="text-sm font-extrabold">Meta Semanal del Equipo</h3>
                                {isAdmin && (
                                    <button type="button" onClick={() => setGoalEditing(!goalEditing)} className="text-[11px] font-bold cursor-pointer" style={{ color: "var(--theme-primary)" }}>
                                        {goalEditing ? "Cancelar" : "Editar"}
                                    </button>
                                )}
                            </div>
                            {goalEditing ? (
                                <div className="space-y-2">
                                    <input
                                        value={weeklyGoal}
                                        onChange={(e) => setWeeklyGoal(e.target.value)}
                                        className="erp-input w-full border rounded-lg px-3 py-2 text-xs font-semibold"
                                    />
                                    <button
                                        type="button"
                                        onClick={saveWeeklyGoal}
                                        style={{ background: "var(--theme-button-gradient, #008069)" }}
                                        className="px-4 py-1.5 rounded-lg text-white text-xs font-bold cursor-pointer"
                                    >
                                        Guardar meta
                                    </button>
                                </div>
                            ) : (
                                <p className="text-sm font-semibold erp-card-alt border rounded-xl p-3">{weeklyGoal}</p>
                            )}
                            {goalSaved && <p className="text-[11px] font-bold text-emerald-500">✅ Meta actualizada.</p>}
                        </div>

                        <div className="erp-card border rounded-2xl p-4 space-y-2 shadow-sm">
                            <h3 className="text-sm font-extrabold">Sistema de Puntos (Transparente)</h3>
                            <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-xs erp-muted font-mono">
                                <span>Venta $1–$99</span><span className="text-right font-bold" style={{ color: "var(--erp-text)" }}>+3 pts</span>
                                <span>Venta $100–$299</span><span className="text-right font-bold" style={{ color: "var(--erp-text)" }}>+8 pts</span>
                                <span>Venta $300–$999</span><span className="text-right font-bold" style={{ color: "var(--erp-text)" }}>+10 pts</span>
                                <span>Venta $1,000+</span><span className="text-right font-bold" style={{ color: "var(--erp-text)" }}>+15 pts</span>
                                <span>Cotización emitida</span><span className="text-right font-bold" style={{ color: "var(--erp-text)" }}>+2 pts</span>
                                <span>Asistencia diaria</span><span className="text-right font-bold" style={{ color: "var(--erp-text)" }}>+1 pt</span>
                            </div>
                        </div>
                    </div>

                    {/* ADMIN-ONLY: Papelera y Control de Perfiles Inactivos (>30d) */}
                    {isAdmin && trashOpen && (
                        <div className="erp-card border border-amber-500/40 rounded-2xl p-5 space-y-4 shadow-sm">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <div>
                                    <h3 className="text-sm font-extrabold flex items-center gap-2 text-amber-500">
                                        <ShieldAlert size={16} /> Papelera &amp; Purga de Perfiles Inactivos
                                    </h3>
                                    <p className="text-[11px] erp-muted">
                                        Las cuentas enviadas a Papelera quedan <strong>bloqueadas en login</strong> y ocultas del ranking y listados globales. Puedes restaurarlas en cualquier momento.
                                    </p>
                                </div>
                                {trashData.inactiveCandidates.length > 0 && (
                                    <button
                                        type="button"
                                        disabled={trashBusy}
                                        onClick={() => {
                                            if (!confirm(`¿Mover ${trashData.inactiveCandidates.length} perfiles sin actividad real a la Papelera y revocar sus accesos?`)) return
                                            handleTrashAction(
                                                { action: "trash_bulk", userIds: trashData.inactiveCandidates.map((u) => u.id), reason: "Sin actividad operativa registrada (purga admin)" },
                                                `${trashData.inactiveCandidates.length} perfiles movidos a Papelera`
                                            )
                                        }}
                                        className="px-3 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold cursor-pointer disabled:opacity-50 inline-flex items-center gap-1.5"
                                    >
                                        <UserX size={13} /> Enviar todos los inactivos ({trashData.inactiveCandidates.length}) a Papelera
                                    </button>
                                )}
                            </div>

                            {trashMsg && <div className="text-xs font-bold erp-card-alt border rounded-xl px-3 py-2">{trashMsg}</div>}

                            {/* Trashed profiles */}
                            <div className="space-y-2">
                                <div className="text-[11px] font-extrabold uppercase tracking-wider erp-muted">
                                    En Papelera — Sin Acceso ({trashData.trashed.length})
                                </div>
                                {trashData.trashed.length === 0 ? (
                                    <p className="text-xs erp-muted">No hay cuentas en papelera.</p>
                                ) : (
                                    <div className="space-y-1.5 max-h-56 overflow-y-auto">
                                        {trashData.trashed.map((u) => (
                                            <div key={u.id} className="erp-card-alt border rounded-xl p-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
                                                <div className="min-w-0">
                                                    <div className="font-bold truncate">{u.name} <span className="font-mono text-[10.5px] erp-muted">({u.email})</span></div>
                                                    <div className="text-[10px] erp-muted">{u.role} · {u.daysInactive}d sin act. {u.trashedReason ? `· ${u.trashedReason}` : ""}</div>
                                                </div>
                                                <div className="flex items-center gap-1.5 shrink-0">
                                                    <button
                                                        type="button"
                                                        disabled={trashBusy}
                                                        onClick={() => handleTrashAction({ action: "restore", userId: u.id }, `Restaurado ${u.email}`)}
                                                        className="px-2.5 py-1 rounded-lg bg-emerald-500/15 border border-emerald-500/35 text-emerald-500 font-bold inline-flex items-center gap-1 cursor-pointer"
                                                    >
                                                        <RotateCcw size={11} /> Restaurar
                                                    </button>
                                                    <button
                                                        type="button"
                                                        disabled={trashBusy}
                                                        onClick={() => {
                                                            if (!confirm(`¿Eliminar DEFINITIVAMENTE ${u.email}?`)) return
                                                            handleTrashAction({ action: "delete_permanent", userId: u.id }, `Eliminado ${u.email}`)
                                                        }}
                                                        className="px-2.5 py-1 rounded-lg bg-rose-500/15 border border-rose-500/35 text-rose-400 font-bold cursor-pointer"
                                                    >
                                                        Borrar
                                                    </button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>

                            {/* Inactive candidates */}
                            <div className="space-y-2 border-t pt-3" style={{ borderColor: "var(--erp-border)" }}>
                                <div className="text-[11px] font-extrabold uppercase tracking-wider erp-muted">
                                    Candidatos sin actividad operativa / +30 días ({trashData.inactiveCandidates.length})
                                </div>
                                <div className="space-y-1.5 max-h-60 overflow-y-auto">
                                    {trashData.inactiveCandidates.map((u) => (
                                        <div key={u.id} className="erp-card-alt border rounded-xl p-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
                                            <div className="min-w-0">
                                                <div className="font-bold truncate">{u.name} <span className="font-mono text-[10.5px] erp-muted">({u.email})</span></div>
                                                <div className="text-[10px] erp-muted">{u.role} · {u.daysInactive}d desde última act. · 0 registros</div>
                                            </div>
                                            <button
                                                type="button"
                                                disabled={trashBusy}
                                                onClick={() => handleTrashAction({ action: "trash", userId: u.id, reason: `${u.daysInactive}d sin actividad operativa` }, `${u.email} enviado a Papelera`)}
                                                className="px-2.5 py-1 rounded-lg bg-amber-500/15 border border-amber-500/40 text-amber-500 font-bold shrink-0 cursor-pointer"
                                            >
                                                Mover a Papelera
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            )}

            {/* Quick Sale Modal */}
            <AnimatePresence>
                {isQuickSaleOpen && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-black/55 backdrop-blur-sm" onClick={() => setIsQuickSaleOpen(false)} />
                        <motion.div initial={{ scale: 0.96, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.96, opacity: 0 }} className="relative erp-card border p-6 rounded-2xl max-w-md w-full space-y-4 shadow-2xl">
                            <div className="flex justify-between items-center border-b pb-3" style={{ borderColor: "var(--erp-border)" }}>
                                <h2 className="text-base font-extrabold flex items-center gap-2">
                                    <DollarSign size={18} style={{ color: "var(--theme-primary)" }} /> Registrar Venta Cerrada
                                </h2>
                                <button type="button" onClick={() => setIsQuickSaleOpen(false)} className="p-1 erp-muted cursor-pointer"><X size={18} /></button>
                            </div>

                            <div className="space-y-3">
                                <div>
                                    <label className="text-[10.5px] font-bold uppercase erp-muted block mb-1">Asesor</label>
                                    <select
                                        className="erp-input w-full border p-2.5 rounded-xl text-sm font-semibold"
                                        value={quickSaleData.salespersonId}
                                        onChange={(e) => setQuickSaleData({ ...quickSaleData, salespersonId: e.target.value })}
                                    >
                                        <option value="">Elegir asesor...</option>
                                        {ranking.map((u) => <option key={u.id} value={u.id}>{u.name}</option>)}
                                    </select>
                                </div>
                                <div>
                                    <label className="text-[10.5px] font-bold uppercase erp-muted block mb-1">Descripción general (visible al equipo)</label>
                                    <input
                                        className="erp-input w-full border p-2.5 rounded-xl text-sm"
                                        placeholder="Ej. Venta de sistema de acceso (Barrera 4m + TAG)"
                                        value={quickSaleData.type}
                                        onChange={(e) => setQuickSaleData({ ...quickSaleData, type: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="text-[10.5px] font-bold uppercase erp-muted block mb-1">Cliente / Referencia (Solo Admin)</label>
                                    <input
                                        className="erp-input w-full border p-2.5 rounded-xl text-sm"
                                        value={quickSaleData.client}
                                        onChange={(e) => setQuickSaleData({ ...quickSaleData, client: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="text-[10.5px] font-bold uppercase erp-muted block mb-1">N.° Factura / Proforma</label>
                                    <input
                                        className="erp-input w-full border p-2.5 rounded-xl text-sm"
                                        placeholder="Ej. FAC 001-100-000000162"
                                        value={quickSaleData.quoteNumber}
                                        onChange={(e) => setQuickSaleData({ ...quickSaleData, quoteNumber: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="text-[10.5px] font-bold uppercase erp-muted block mb-1">Monto Cobrado ($ USD)</label>
                                    <input
                                        type="number"
                                        step="0.01"
                                        className="erp-input w-full border p-2.5 rounded-xl text-xl font-extrabold"
                                        placeholder="0.00"
                                        value={quickSaleData.amount || ""}
                                        onChange={(e) => setQuickSaleData({ ...quickSaleData, amount: parseFloat(e.target.value) || 0 })}
                                    />
                                </div>
                            </div>

                            <button
                                type="button"
                                onClick={handleQuickSale}
                                disabled={isSubmitting || !quickSaleData.salespersonId || !quickSaleData.amount}
                                style={{ background: "var(--theme-button-gradient, #008069)" }}
                                className="w-full text-white py-3 rounded-xl font-bold text-sm disabled:opacity-40 cursor-pointer"
                            >
                                {isSubmitting ? "Guardando..." : "Confirmar Venta"}
                            </button>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    )
}
