"use client"

import { useState, useEffect } from "react"
import { useSession } from "next-auth/react"
import { motion, AnimatePresence } from "framer-motion"
import Link from "next/link"
import { 
    User, Mail, Phone, MapPin, Camera, 
    Save, ShieldCheck, Loader2, Award,
    Sparkles, Trash2, Edit3, Building2,
    ChevronRight, LogOut, Key, Map, Search, DollarSign, Package,
    Palette, Check, Zap, Eye, RefreshCw, Sun, Moon, Shield,
    Landmark, Plus, CreditCard, Star, Clock, Video, FileText, MessageSquare, CheckCircle2
} from "lucide-react"
import PermanentSocialBar from "@/components/PermanentSocialBar"

interface ThemeOption {
    id: string
    name: string
    desc: string
    primaryColor: string
    accentColor: string
    bgGrad: string
    borderClass: string
    badgeBg: string
}

const SYSTEM_THEMES: ThemeOption[] = [
    {
        id: "ticketmaster-white",
        name: "Blanco Ejecutivo con Tomate (Por Defecto)",
        desc: "Limpio, profesional, blanco ejecutivo y dinámicos acentos color tomate #EA580C",
        primaryColor: "#EA580C",
        accentColor: "#C2410C",
        bgGrad: "from-orange-500/10 via-amber-50 to-white",
        borderClass: "border-orange-500/40 text-orange-600",
        badgeBg: "bg-orange-50 text-orange-600 border-orange-200"
    },
    {
        id: "cyber-neon",
        name: "Cyber Neon (Cyan & Indigo)",
        desc: "La estética oficial de alto contraste de ATOMIC",
        primaryColor: "#06B6D4",
        accentColor: "#6366F1",
        bgGrad: "from-cyan-500/20 via-indigo-500/10 to-transparent",
        borderClass: "border-cyan-500/50 text-cyan-300",
        badgeBg: "bg-cyan-500/10 text-cyan-400 border-cyan-500/30"
    },
    {
        id: "emerald-matrix",
        name: "Emerald Matrix (Verde Esmeralda)",
        desc: "Estilo financiero de alta rentabilidad y precisión",
        primaryColor: "#10B981",
        accentColor: "#059669",
        bgGrad: "from-emerald-500/20 via-teal-500/10 to-transparent",
        borderClass: "border-emerald-500/50 text-emerald-300",
        badgeBg: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30"
    },
    {
        id: "midnight-purple",
        name: "Midnight Amethyst (Púrpura & Violeta)",
        desc: "Ambiente ejecutivo profundo con acentos violeta",
        primaryColor: "#A855F7",
        accentColor: "#7C3AED",
        bgGrad: "from-purple-500/20 via-indigo-500/10 to-transparent",
        borderClass: "border-purple-500/50 text-purple-300",
        badgeBg: "bg-purple-500/10 text-purple-400 border-purple-500/30"
    },
    {
        id: "solar-amber",
        name: "Solar Amber (Ámbar Tecnológico)",
        desc: "Tonalidades cálidas doradas y enfoque industrial",
        primaryColor: "#F59E0B",
        accentColor: "#D97706",
        bgGrad: "from-amber-500/20 via-orange-500/10 to-transparent",
        borderClass: "border-amber-500/50 text-amber-300",
        badgeBg: "bg-amber-500/10 text-amber-400 border-amber-500/30"
    },
    {
        id: "oled-black",
        name: "OLED Pure Dark (Minimalista)",
        desc: "Negro absoluto de máxima concentración y bajo brillo",
        primaryColor: "#E2E8F0",
        accentColor: "#94A3B8",
        bgGrad: "from-slate-700/20 via-slate-800/10 to-transparent",
        borderClass: "border-slate-600 text-slate-200",
        badgeBg: "bg-slate-800 text-slate-300 border-slate-700"
    }
]

interface SurfaceOption {
    id: string
    name: string
    desc: string
    tag: string
    fillPreview: string
    borderPreview: string
}

const SURFACE_THEMES: SurfaceOption[] = [
    {
        id: "cyber-glass",
        name: "Cyber Glass (Translúcido & Neón)",
        desc: "Superficies acrílicas de alto desenfoque con líneas cyan sutiles y reflejos dinámicos",
        tag: "TRANSLÚCIDO + BLUR",
        fillPreview: "bg-slate-900/60 backdrop-blur-xl",
        borderPreview: "border-cyan-500/40 text-cyan-300"
    },
    {
        id: "slate-dark",
        name: "Slate Oscuro (Mate Sólido)",
        desc: "Acabado mate sobrio sin transparencia, máxima legibilidad y líneas limpias #334155",
        tag: "MATE CORPORATIVO",
        fillPreview: "bg-slate-900",
        borderPreview: "border-slate-700 text-slate-300"
    },
    {
        id: "oled-puro",
        name: "OLED Puro (Negro Azabache)",
        desc: "Negro absoluto #000000 para contraste infinito, ahorro energético y bordes ultrafinos",
        tag: "OLED ZERO-LIGHT",
        fillPreview: "bg-black",
        borderPreview: "border-zinc-800 text-zinc-300"
    },
    {
        id: "grafito-tech",
        name: "Grafito Tecnológico (Metálico)",
        desc: "Superficies metálicas oscuras de grafito con líneas de separación técnicas",
        tag: "METÁLICO TECH",
        fillPreview: "bg-zinc-900",
        borderPreview: "border-zinc-600 text-zinc-300"
    }
]

export default function ProfilePage() {
    const { data: session, update } = useSession()
    const [loading, setLoading] = useState(true)
    const [saving, setSaving] = useState(false)
    const [activeTab, setActiveTab] = useState<"info" | "audit" | "bank" | "themes" | "security">("info")
    const [dailyAudit, setDailyAudit] = useState<any>(null)
    const [savingAudit, setSavingAudit] = useState(false)
    const [auditPostsCount, setAuditPostsCount] = useState<number>(10)
    const [auditWaCount, setAuditWaCount] = useState<number>(5)
    const [auditWaEvidence, setAuditWaEvidence] = useState<string>("")
    const [equipmentForm, setEquipmentForm] = useState({
        hasPhone: true,
        hasComputer: true,
        hasSafeVentilatedSpace: true,
        available9to5MonFri: true,
        platformLearned: true,
    })
    const [currentTheme, setCurrentTheme] = useState("ticketmaster-white")
    const [currentSurfaceTheme, setCurrentSurfaceTheme] = useState("cyber-glass")
    const [bankAccounts, setBankAccounts] = useState<any[]>([])
    const [savingBank, setSavingBank] = useState(false)
    const [bankForm, setBankForm] = useState({
        bankName: "Banco Pichincha",
        customBankName: "",
        accountType: "AHORROS" as "AHORROS" | "CORRIENTE",
        accountNumber: "",
        holderName: "",
        holderId: "",
        email: "",
        isDefault: false
    })
    
    const [formData, setFormData] = useState({
        name: "",
        lastName: "",
        email: "",
        phoneNumber: "",
        residenceSector: "",
        profilePicture: "",
        bio: "Asesor Técnico Comercial en ATOMIC ECUADOR",
        department: "OPERACIONES & COMERCIAL"
    })

    const [requestRole, setRequestRole] = useState("")

    useEffect(() => {
        // Load saved theme and surface
        if (typeof window !== "undefined") {
            const savedTheme = localStorage.getItem("atomic_theme") || "ticketmaster-white"
            setCurrentTheme(savedTheme)
            document.documentElement.setAttribute("data-theme", savedTheme)

            const savedSurface = localStorage.getItem("atomic_surface_theme") || "cyber-glass"
            setCurrentSurfaceTheme(savedSurface)
            document.documentElement.setAttribute("data-surface", savedSurface)

            const urlParams = new URLSearchParams(window.location.search)
            const tab = urlParams.get("tab")
            if (tab === "themes" || tab === "security" || tab === "info" || tab === "bank" || tab === "audit") {
                setActiveTab(tab as any)
            }
        }
        fetchProfile()
        fetchBankAccounts()
    }, [])

    const fetchBankAccounts = async () => {
        try {
            const res = await fetch("/api/user/bank-accounts", { cache: "no-store" })
            if (res.ok) {
                const data = await res.json()
                setBankAccounts(data.accounts || [])
            }
        } catch (e) {
            console.error("Error fetching bank accounts:", e)
        }
    }

    const syncAuditStates = (audit: any) => {
        if (!audit) return
        setDailyAudit(audit)
        if (typeof audit.postsCount === "number") setAuditPostsCount(audit.postsCount || 10)
        if (typeof audit.effectiveContactsCount === "number") setAuditWaCount(Math.max(audit.effectiveContactsCount, 5))
        if (typeof audit.whatsappEvidence === "string") setAuditWaEvidence(audit.whatsappEvidence)
        if (audit.equipmentAudit) {
            setEquipmentForm({
                hasPhone: Boolean(audit.equipmentAudit.hasPhone),
                hasComputer: Boolean(audit.equipmentAudit.hasComputer),
                hasSafeVentilatedSpace: Boolean(audit.equipmentAudit.hasSafeVentilatedSpace),
                available9to5MonFri: Boolean(audit.equipmentAudit.available9to5MonFri),
                platformLearned: Boolean(audit.equipmentAudit.platformLearned),
            })
        }
    }

    const fetchProfile = async () => {
        setLoading(true)
        try {
            const res = await fetch("/api/user/profile", { cache: "no-store" })
            if (res.ok) {
                const data = await res.json()
                setFormData(prev => ({
                    ...prev,
                    name: data.name || "",
                    lastName: data.lastName || "",
                    email: data.email || "",
                    phoneNumber: data.phoneNumber || "",
                    residenceSector: data.residenceSector || "",
                    profilePicture: data.profilePicture || ""
                }))
                setBankForm(prev => ({
                    ...prev,
                    holderName: prev.holderName || `${data.name || ""} ${data.lastName || ""}`.trim(),
                    email: prev.email || data.email || ""
                }))
                syncAuditStates(data.dailyAudit)
            }
        } catch (e) {
            console.error("Error fetching profile:", e)
        } finally {
            setLoading(false)
        }
    }

    const runAuditAction = async (payload: Record<string, any>) => {
        setSavingAudit(true)
        try {
            const res = await fetch("/api/user/profile", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            })
            const json = await res.json()
            if (res.ok && json.dailyAudit) {
                syncAuditStates(json.dailyAudit)
            } else {
                alert(json.error || "Error al actualizar auto-auditoría")
            }
        } catch {
            alert("Error de conexión en auto-auditoría")
        } finally {
            setSavingAudit(false)
        }
    }

    const handleAddBankAccount = async (e: React.FormEvent) => {
        e.preventDefault()
        const resolvedBank = bankForm.bankName === "OTRO" ? bankForm.customBankName.trim() : bankForm.bankName
        if (!resolvedBank || !bankForm.accountNumber.trim() || !bankForm.holderName.trim() || !bankForm.holderId.trim()) {
            alert("⚠️ Por favor completa banco, número de cuenta, nombre del titular y cédula/RUC.")
            return
        }
        setSavingBank(true)
        try {
            const res = await fetch("/api/user/bank-accounts", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    bankName: resolvedBank,
                    accountType: bankForm.accountType,
                    accountNumber: bankForm.accountNumber.trim(),
                    holderName: bankForm.holderName.trim(),
                    holderId: bankForm.holderId.trim(),
                    email: bankForm.email.trim(),
                    isDefault: bankForm.isDefault || bankAccounts.length === 0
                })
            })
            if (res.ok) {
                const data = await res.json()
                setBankAccounts(data.accounts || [])
                setBankForm(prev => ({
                    ...prev,
                    accountNumber: "",
                    holderId: "",
                    customBankName: "",
                    isDefault: false
                }))
                alert("✅ ¡Cuenta bancaria registrada correctamente para recibir pagos!")
            } else {
                const err = await res.json().catch(() => ({}))
                alert(err.error || "⚠️ Error al registrar la cuenta bancaria.")
            }
        } catch (err) {
            console.error(err)
            alert("Error de conexión al guardar cuenta bancaria.")
        } finally {
            setSavingBank(false)
        }
    }

    const handleSetDefaultBank = async (id: string) => {
        try {
            const res = await fetch("/api/user/bank-accounts", {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ id })
            })
            if (res.ok) {
                const data = await res.json()
                setBankAccounts(data.accounts || [])
            }
        } catch (err) {
            console.error(err)
        }
    }

    const handleDeleteBankAccount = async (id: string) => {
        if (!confirm("¿Eliminar esta cuenta bancaria registrada?")) return
        try {
            const res = await fetch(`/api/user/bank-accounts?id=${encodeURIComponent(id)}`, {
                method: "DELETE"
            })
            if (res.ok) {
                const data = await res.json()
                setBankAccounts(data.accounts || [])
            }
        } catch (err) {
            console.error(err)
        }
    }

    const handleSave = async (e: React.FormEvent) => {
        e.preventDefault()
        setSaving(true)
        try {
            const res = await fetch("/api/user/profile", {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    name: formData.name,
                    lastName: formData.lastName,
                    phoneNumber: formData.phoneNumber,
                    residenceSector: formData.residenceSector,
                    profilePicture: formData.profilePicture,
                    requestRoleChange: requestRole
                })
            })
            if (res.ok) {
                alert("✅ ¡Perfil actualizado correctamente!")
                await update()
                if (requestRole) setRequestRole("")
            } else {
                alert("⚠️ Error al guardar los datos.")
            }
        } catch (e) {
            console.error(e)
            alert("Error de conexión al sincronizar.")
        } finally {
            setSaving(false)
        }
    }

    const handleApplyTheme = (themeId: string) => {
        setCurrentTheme(themeId)
        if (typeof window !== "undefined") {
            localStorage.setItem("atomic_theme", themeId)
            document.documentElement.setAttribute("data-theme", themeId)
            window.dispatchEvent(new CustomEvent("theme-changed", { detail: themeId }))
        }
    }

    const handleApplySurfaceTheme = (surfaceId: string) => {
        setCurrentSurfaceTheme(surfaceId)
        if (typeof window !== "undefined") {
            localStorage.setItem("atomic_surface_theme", surfaceId)
            document.documentElement.setAttribute("data-surface", surfaceId)
            window.dispatchEvent(new CustomEvent("surface-theme-changed", { detail: surfaceId }))
        }
    }

    if (loading) {
        return (
            <div className="h-full flex flex-col items-center justify-center py-40 gap-4">
                <Loader2 className="animate-spin text-cyan-400" size={48} />
                <span className="text-xs font-mono text-slate-400 uppercase tracking-widest">Cargando perfil...</span>
            </div>
        )
    }

    return (
        <div className="space-y-8 animate-in fade-in duration-500 relative max-w-6xl mx-auto pb-24">
            
            {/* Header Hero Banner */}
            <div className="relative rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950/40 to-slate-900 border border-slate-800 p-6 sm:p-8 shadow-2xl overflow-hidden">
                <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
                <div className="absolute bottom-0 left-1/3 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

                <div className="relative z-10 flex flex-col md:flex-row items-center md:items-start gap-6">
                    {/* Avatar & Controls */}
                    <div className="flex flex-col items-center gap-2.5 shrink-0">
                        <div className="relative group">
                            <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-3xl bg-slate-950 border-2 border-cyan-500/40 p-1 shadow-[0_0_30px_rgba(6,182,212,0.25)] flex items-center justify-center overflow-hidden">
                                {formData.profilePicture ? (
                                    <img src={formData.profilePicture} alt="Avatar" className="w-full h-full object-cover rounded-2xl" />
                                ) : (
                                    <div className="w-full h-full rounded-2xl bg-gradient-to-br from-cyan-600 to-indigo-700 flex items-center justify-center text-white text-4xl font-black italic">
                                        {formData.name?.[0] || session?.user?.name?.[0] || "A"}
                                    </div>
                                )}
                            </div>
                            <label className="absolute inset-0 bg-black/60 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center cursor-pointer text-white text-[10px] font-bold uppercase gap-1">
                                <Camera size={20} />
                                <span>Cambiar</span>
                                <input 
                                    type="file" 
                                    accept="image/*" 
                                    className="hidden" 
                                    onChange={(e) => {
                                        const file = e.target.files?.[0]
                                        if (file) {
                                            const reader = new FileReader()
                                            reader.onload = (ev) => {
                                                if (ev.target?.result) {
                                                    setFormData(prev => ({ ...prev, profilePicture: ev.target!.result as string }))
                                                }
                                            }
                                            reader.readAsDataURL(file)
                                        }
                                    }}
                                />
                            </label>
                            <div className="absolute -bottom-2 -right-2 bg-emerald-500 text-black text-[9px] font-black px-2 py-0.5 rounded-full border-2 border-slate-900 shadow-md">
                                ONLINE
                            </div>
                        </div>

                        {/* Quick Action Buttons */}
                        <div className="flex items-center gap-2">
                            <label className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-cyan-300 text-[11px] font-bold cursor-pointer transition border border-slate-700 shadow-sm">
                                <Camera size={13} />
                                <span>Subir Foto</span>
                                <input 
                                    type="file" 
                                    accept="image/*" 
                                    className="hidden" 
                                    onChange={(e) => {
                                        const file = e.target.files?.[0]
                                        if (file) {
                                            const reader = new FileReader()
                                            reader.onload = (ev) => {
                                                if (ev.target?.result) {
                                                    setFormData(prev => ({ ...prev, profilePicture: ev.target!.result as string }))
                                                }
                                            }
                                            reader.readAsDataURL(file)
                                        }
                                    }}
                                />
                            </label>
                            <button
                                type="button"
                                onClick={() => setFormData(prev => ({ ...prev, profilePicture: "/icon-192.png" }))}
                                className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 text-[11px] font-bold transition border border-blue-500/30 cursor-pointer"
                                title="Usar logo de átomo oficial como foto de perfil"
                            >
                                <span>⚛ Logo Oficial</span>
                            </button>
                        </div>
                    </div>

                    {/* Name & Details */}
                    <div className="flex-1 text-center md:text-left space-y-2">
                        <div className="flex flex-wrap items-center justify-center md:justify-start gap-2.5">
                            <h1 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-tight">
                                {formData.name || session?.user?.name} {formData.lastName}
                            </h1>
                            <span className="px-3 py-1 rounded-full text-[10px] font-mono font-black bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 uppercase tracking-wider">
                                {session?.user?.role || "ASESOR"}
                            </span>
                            <span className="px-3 py-1 rounded-full text-[10px] font-mono font-bold bg-indigo-500/10 text-indigo-300 border border-indigo-500/30 uppercase">
                                ATOMIC INDUSTRIAS
                            </span>
                        </div>
                        <p className="text-xs text-slate-400 max-w-xl font-medium">
                            {formData.email || session?.user?.email} • {formData.phoneNumber || "+593 96 904 3453"}
                        </p>
                        <p className="text-[11px] text-slate-500 italic">
                            Sector: <span className="text-slate-300 font-semibold">{formData.residenceSector || "Quito, Ecuador"}</span>
                        </p>
                    </div>

                    {/* Quick Stats Pill */}
                    <div className="hidden lg:flex flex-col gap-2 p-4 bg-slate-950/60 border border-slate-800/80 rounded-2xl shrink-0">
                        <div className="flex items-center justify-between gap-6 text-[11px]">
                            <span className="text-slate-400">Estado de Cuenta:</span>
                            <span className="font-black text-emerald-400 font-mono">ACTIVO</span>
                        </div>
                        <div className="flex items-center justify-between gap-6 text-[11px]">
                            <span className="text-slate-400">ID Operativo:</span>
                            <span className="font-black text-cyan-400 font-mono">#{session?.user?.id?.slice(-6).toUpperCase() || "ATOMIC"}</span>
                        </div>
                        <div className="flex items-center justify-between gap-6 text-[11px]">
                            <span className="text-slate-400">Tema Activo:</span>
                            <span className="font-bold text-indigo-300 font-mono uppercase">{currentTheme}</span>
                        </div>
                    </div>
                </div>

                {/* Tabs Selector */}
                <div className="flex items-center gap-2 mt-8 pt-4 border-t border-slate-800/60 overflow-x-auto">
                    <button
                        onClick={() => setActiveTab("info")}
                        className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
                            activeTab === "info"
                                ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-[0_0_15px_rgba(6,182,212,0.2)]"
                                : "text-slate-400 hover:text-white hover:bg-slate-800/50"
                        }`}
                    >
                        <User size={15} />
                        <span>Datos de Identidad</span>
                    </button>

                    <button
                        onClick={() => setActiveTab("audit")}
                        className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
                            activeTab === "audit"
                                ? "bg-orange-500/20 text-orange-300 border border-orange-500/40 shadow-[0_0_15px_rgba(249,115,22,0.2)]"
                                : "text-slate-400 hover:text-white hover:bg-slate-800/50"
                        }`}
                    >
                        <Clock size={15} />
                        <span>Auto-Auditoría 9–5</span>
                        {dailyAudit && (
                            <span className={`px-1.5 py-0.5 rounded-full text-[9px] font-mono font-bold ${
                                dailyAudit.score >= 100
                                    ? "bg-emerald-500/25 text-emerald-300"
                                    : "bg-orange-500/25 text-orange-200"
                            }`}>
                                {dailyAudit.score}%
                            </span>
                        )}
                    </button>

                    <button
                        onClick={() => setActiveTab("bank")}
                        className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
                            activeTab === "bank"
                                ? "bg-amber-500/20 text-amber-300 border border-amber-500/40 shadow-[0_0_15px_rgba(245,158,11,0.2)]"
                                : "text-slate-400 hover:text-white hover:bg-slate-800/50"
                        }`}
                    >
                        <Landmark size={15} />
                        <span>Cuentas Bancarias</span>
                        <span className="px-1.5 py-0.5 rounded-full bg-emerald-400/20 text-emerald-300 text-[9px] font-mono font-bold">
                            {bankAccounts.length}
                        </span>
                    </button>

                    <button
                        onClick={() => setActiveTab("themes")}
                        className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
                            activeTab === "themes"
                                ? "bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 shadow-[0_0_15px_rgba(99,102,241,0.2)]"
                                : "text-slate-400 hover:text-white hover:bg-slate-800/50"
                        }`}
                    >
                        <Palette size={15} />
                        <span>Temas del Ecosistema</span>
                        <span className="px-1.5 py-0.5 rounded-full bg-cyan-400/20 text-cyan-300 text-[9px] font-mono font-bold">5</span>
                    </button>

                    <button
                        onClick={() => setActiveTab("security")}
                        className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
                            activeTab === "security"
                                ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 shadow-[0_0_15px_rgba(16,185,129,0.2)]"
                                : "text-slate-400 hover:text-white hover:bg-slate-800/50"
                        }`}
                    >
                        <ShieldCheck size={15} />
                        <span>Seguridad & Rol</span>
                    </button>
                </div>
            </div>

            {/* TAB AUDIT: Sistema Real de Auto-Auditoría Diaria L-V 9h-17h */}
            {activeTab === "audit" && (
                <div className="space-y-6">
                    {/* Score Header */}
                    <div className="bg-slate-900/80 border border-orange-500/30 rounded-3xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-xl">
                        <div className="space-y-1">
                            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-orange-300">
                                Auto-Auditoría Diaria · Lunes a Viernes 09:00 – 17:00
                            </span>
                            <h3 className="text-xl font-black text-white">
                                Cumplimiento del Día ({dailyAudit?.dateStr || "Hoy"} · {dailyAudit?.ecuadorTime || "--:--"} EC)
                            </h3>
                            <p className="text-xs text-slate-400">
                                Este tablero audita automáticamente tus cotizaciones en Neon, hora límite 12:00 PM de tus 10 anuncios, asistencia a Zoom Oficina Virtual (10 AM y 1 PM) y tus 5 WhatsApps de negocios.
                            </p>
                        </div>
                        <div className="flex items-center gap-4 shrink-0">
                            <div className="text-right">
                                <div className="text-[11px] uppercase font-mono text-slate-400">Score Hoy</div>
                                <div className={`text-3xl font-black ${
                                    (dailyAudit?.score || 0) >= 100
                                        ? "text-emerald-400"
                                        : (dailyAudit?.score || 0) >= 60
                                        ? "text-amber-300"
                                        : "text-rose-400"
                                }`}>
                                    {dailyAudit?.score ?? 0}%
                                </div>
                            </div>
                            <button
                                type="button"
                                onClick={fetchProfile}
                                className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 cursor-pointer"
                                title="Recalcular auto-auditoría"
                            >
                                <RefreshCw size={16} />
                            </button>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                        {/* 1. 10 Publicaciones hasta Mediodía */}
                        <div className="bg-slate-900/75 border border-slate-800 rounded-2xl p-5 space-y-3">
                            <div className="flex items-center justify-between">
                                <span className="text-xs font-black uppercase text-amber-300 flex items-center gap-2">
                                    <Sparkles size={15} /> 1. 10 Publicaciones (Límite 12:00 PM)
                                </span>
                                <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                                    dailyAudit?.checks?.postsOk
                                        ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/35"
                                        : "bg-amber-500/15 text-amber-200 border border-amber-500/30"
                                }`}>
                                    {dailyAudit?.checks?.postsOk ? "CUMPLE ANTES 12 PM ✓" : `${dailyAudit?.postsCount || 0}/10`}
                                </span>
                            </div>
                            <p className="text-xs text-slate-400">
                                Escoge tus productos del{" "}
                                <Link href="/dashboard/precios-vendedor" className="text-sky-400 underline">Escritorio Virtual PRO</Link> y{" "}
                                <Link href="/dashboard/banco-publicaciones" className="text-sky-400 underline">Anuncios de Stefy</Link> y registra aquí antes de las 12:00 PM.
                            </p>
                            <div className="flex items-center gap-2">
                                <input
                                    type="number"
                                    min={0}
                                    max={30}
                                    value={auditPostsCount}
                                    onChange={(e) => setAuditPostsCount(Number(e.target.value))}
                                    className="w-24 bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-sm text-white font-bold"
                                />
                                <button
                                    type="button"
                                    disabled={savingAudit}
                                    onClick={() => runAuditAction({ action: "record_posts", postsCount: auditPostsCount })}
                                    className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-black uppercase cursor-pointer"
                                >
                                    Registrar Publicaciones
                                </button>
                            </div>
                            {dailyAudit?.postsSubmittedAt && (
                                <div className="text-[11px] font-mono text-slate-400">
                                    Último registro: {dailyAudit.postsSubmittedAt} EC ·{" "}
                                    {dailyAudit.postsBeforeNoon ? "Validado <= 12:00 PM ✅" : "Registrado pasado mediodía ⚠️"}
                                </div>
                            )}
                        </div>

                        {/* 2. Zoom Oficina Virtual 10 AM y 1 PM */}
                        <div className="bg-slate-900/75 border border-slate-800 rounded-2xl p-5 space-y-3">
                            <div className="flex items-center justify-between">
                                <span className="text-xs font-black uppercase text-indigo-300 flex items-center gap-2">
                                    <Video size={15} /> 2. Zoom Oficina Virtual (10 AM y 1 PM)
                                </span>
                                <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                                    dailyAudit?.checks?.zoom10amOk && dailyAudit?.checks?.zoom1pmOk
                                        ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/35"
                                        : "bg-indigo-500/15 text-indigo-200 border border-indigo-500/30"
                                }`}>
                                    {(dailyAudit?.checks?.zoom10amOk ? 1 : 0) + (dailyAudit?.checks?.zoom1pmOk ? 1 : 0)}/2 Sesiones
                                </span>
                            </div>
                            <p className="text-xs text-slate-400">
                                Conexión obligatoria en ambos horarios para tu espacio diario de llamadas en vivo con la empresa.
                            </p>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                                <button
                                    type="button"
                                    disabled={savingAudit || Boolean(dailyAudit?.zoom10amAt)}
                                    onClick={() => runAuditAction({ action: "checkin_zoom_10am" })}
                                    className={`py-2.5 px-3 rounded-xl text-xs font-bold border transition cursor-pointer ${
                                        dailyAudit?.zoom10amAt
                                            ? "bg-emerald-500/20 border-emerald-500/40 text-emerald-300"
                                            : "bg-indigo-600/30 hover:bg-indigo-600/50 border-indigo-400/50 text-white"
                                    }`}
                                >
                                    {dailyAudit?.zoom10amAt ? `Zoom 10 AM ✓ (${dailyAudit.zoom10amAt})` : "Registrar Zoom 10:00 AM"}
                                </button>
                                <button
                                    type="button"
                                    disabled={savingAudit || Boolean(dailyAudit?.zoom1pmAt)}
                                    onClick={() => runAuditAction({ action: "checkin_zoom_1pm" })}
                                    className={`py-2.5 px-3 rounded-xl text-xs font-bold border transition cursor-pointer ${
                                        dailyAudit?.zoom1pmAt
                                            ? "bg-emerald-500/20 border-emerald-500/40 text-emerald-300"
                                            : "bg-purple-600/30 hover:bg-purple-600/50 border-purple-400/50 text-white"
                                    }`}
                                >
                                    {dailyAudit?.zoom1pmAt ? `Zoom 1 PM ✓ (${dailyAudit.zoom1pmAt})` : "Registrar Zoom 1:00 PM"}
                                </button>
                            </div>
                        </div>

                        {/* 3. Exactamente 5 WhatsApps Activos de Negocios + Evidencia */}
                        <div className="bg-slate-900/75 border border-slate-800 rounded-2xl p-5 space-y-3">
                            <div className="flex items-center justify-between">
                                <span className="text-xs font-black uppercase text-emerald-300 flex items-center gap-2">
                                    <MessageSquare size={15} /> 3. 5 WhatsApps de Negocios + Evidencia
                                </span>
                                <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                                    dailyAudit?.checks?.whatsapp5Ok
                                        ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/35"
                                        : "bg-slate-800 text-slate-300 border border-slate-700"
                                }`}>
                                    {dailyAudit?.effectiveContactsCount || 0}/5 Contactos
                                </span>
                            </div>
                            <p className="text-xs text-slate-400">
                                Detectados automáticamente en CRM hoy: <strong className="text-white">{dailyAudit?.clientsTodayCount || 0}</strong> clientes.
                                Pega aquí los 5 números/negocios contactados o links de evidencia de acercamiento:
                            </p>
                            <div className="flex gap-2 items-center">
                                <input
                                    type="number"
                                    min={0}
                                    max={25}
                                    value={auditWaCount}
                                    onChange={(e) => setAuditWaCount(Number(e.target.value))}
                                    className="w-20 bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white font-bold"
                                />
                                <input
                                    type="text"
                                    value={auditWaEvidence}
                                    onChange={(e) => setAuditWaEvidence(e.target.value)}
                                    placeholder="Ej: 1) Ferretería Sur 099... 2) Clínica Norte... + links/captura"
                                    className="flex-1 bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white"
                                />
                                <button
                                    type="button"
                                    disabled={savingAudit}
                                    onClick={() =>
                                        runAuditAction({
                                            action: "save_whatsapp_evidence",
                                            whatsappReportedCount: auditWaCount,
                                            whatsappEvidence: auditWaEvidence,
                                        })
                                    }
                                    className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold cursor-pointer"
                                >
                                    Guardar
                                </button>
                            </div>
                        </div>

                        {/* 4. Mínimo 1 Cotización Formal al Día (Automático en Neon) */}
                        <div className="bg-slate-900/75 border border-slate-800 rounded-2xl p-5 space-y-3">
                            <div className="flex items-center justify-between">
                                <span className="text-xs font-black uppercase text-sky-300 flex items-center gap-2">
                                    <FileText size={15} /> 4. Mínimo 1 Cotización Formal al Día
                                </span>
                                <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                                    dailyAudit?.checks?.quote1Ok
                                        ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/35"
                                        : "bg-rose-500/15 text-rose-200 border border-rose-500/30"
                                }`}>
                                    {dailyAudit?.checks?.quote1Ok ? `${dailyAudit.quotesTodayCount} EMITIDA(S) ✓` : "PENDIENTE HOY (0)"}
                                </span>
                            </div>
                            <p className="text-xs text-slate-400">
                                Validación 100% automática contra la base de cotizaciones de Neon (`Quote`). Emite al menos una cotización formal diaria desde el Cotizador o Escritorio Virtual.
                            </p>
                            <div className="flex flex-wrap gap-2">
                                <Link
                                    href="/dashboard/precios-vendedor"
                                    className="px-3.5 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold"
                                >
                                    Abrir Escritorio Virtual
                                </Link>
                                <Link
                                    href="/dashboard/quotes"
                                    className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-xs font-bold"
                                >
                                    Ir a Cotizaciones
                                </Link>
                            </div>
                        </div>
                    </div>

                    {/* 5. Declaración de Equipo & Espacio Fijo (Guardado en User.profileData) */}
                    <div className="bg-slate-900/75 border border-slate-800 rounded-2xl p-5 space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <h4 className="text-xs font-black uppercase tracking-wider text-white flex items-center gap-2">
                                <CheckCircle2 size={15} className="text-emerald-400" />
                                Condiciones Permanentes Verificadas en Tu Perfil
                            </h4>
                            <button
                                type="button"
                                disabled={savingAudit}
                                onClick={() => runAuditAction({ action: "save_equipment", ...equipmentForm })}
                                className="px-4 py-1.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold cursor-pointer"
                            >
                                Guardar Condiciones en Perfil
                            </button>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5 text-xs">
                            {[
                                { k: "hasPhone" as const, label: "Celular propio activo" },
                                { k: "hasComputer" as const, label: "Computadora propia" },
                                { k: "hasSafeVentilatedSpace" as const, label: "Espacio seguro y ventilado" },
                                { k: "available9to5MonFri" as const, label: "Horario 9–5 PM (L–V)" },
                                { k: "platformLearned" as const, label: "Domina plataforma ERP" },
                            ].map((item) => (
                                <label
                                    key={item.k}
                                    className={`flex items-center gap-2 p-2.5 rounded-xl border cursor-pointer ${
                                        equipmentForm[item.k]
                                            ? "bg-emerald-950/35 border-emerald-500/40 text-emerald-200"
                                            : "bg-slate-950 border-slate-800 text-slate-400"
                                    }`}
                                >
                                    <input
                                        type="checkbox"
                                        checked={equipmentForm[item.k]}
                                        onChange={(e) =>
                                            setEquipmentForm((prev) => ({ ...prev, [item.k]: e.target.checked }))
                                        }
                                        className="rounded border-slate-700 bg-slate-900 text-emerald-500"
                                    />
                                    <span>{item.label}</span>
                                </label>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            {/* TAB BANK: Cuentas Bancarias para Recepción de Pagos */}
            {activeTab === "bank" && (
                <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
                    {/* Formulario para añadir cuenta */}
                    <form onSubmit={handleAddBankAccount} className="lg:col-span-2 bg-slate-900/70 border border-slate-800 rounded-3xl p-6 space-y-4 shadow-xl backdrop-blur-xl h-fit">
                        <div className="border-b border-slate-800 pb-4">
                            <h3 className="text-base font-black text-white uppercase tracking-wider flex items-center gap-2">
                                <Plus size={18} className="text-emerald-400" />
                                <span>Añadir Cuenta Bancaria</span>
                            </h3>
                            <p className="text-xs text-slate-400 mt-1">
                                Registra una o más cuentas bancarias a tu nombre para recibir bonificaciones, comisiones y liquidaciones.
                            </p>
                        </div>

                        <div className="space-y-1.5">
                            <label className="text-[11px] font-mono font-bold uppercase text-slate-400">Banco / Institución *</label>
                            <select
                                value={bankForm.bankName}
                                onChange={(e) => setBankForm({ ...bankForm, bankName: e.target.value })}
                                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm font-bold text-white outline-none focus:border-emerald-400"
                            >
                                <option value="Banco Pichincha">Banco Pichincha</option>
                                <option value="Banco Guayaquil">Banco Guayaquil</option>
                                <option value="Produbanco">Produbanco</option>
                                <option value="Banco del Pacífico">Banco del Pacífico</option>
                                <option value="Banco Internacional">Banco Internacional</option>
                                <option value="Banco Bolivariano">Banco Bolivariano</option>
                                <option value="BanEcuador">BanEcuador</option>
                                <option value="Cooperativa JEP">Cooperativa JEP</option>
                                <option value="OTRO">Otra Institución / Cooperativa...</option>
                            </select>
                        </div>

                        {bankForm.bankName === "OTRO" && (
                            <div className="space-y-1.5">
                                <label className="text-[11px] font-mono font-bold uppercase text-slate-400">Nombre de la Institución *</label>
                                <input
                                    type="text"
                                    value={bankForm.customBankName}
                                    onChange={(e) => setBankForm({ ...bankForm, customBankName: e.target.value })}
                                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm font-bold text-white outline-none focus:border-emerald-400"
                                    placeholder="Ej. Cooperativa Policía Nacional..."
                                    required
                                />
                            </div>
                        )}

                        <div className="grid grid-cols-2 gap-3">
                            <div className="space-y-1.5">
                                <label className="text-[11px] font-mono font-bold uppercase text-slate-400">Tipo de Cuenta *</label>
                                <select
                                    value={bankForm.accountType}
                                    onChange={(e) => setBankForm({ ...bankForm, accountType: e.target.value as "AHORROS" | "CORRIENTE" })}
                                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-3 text-sm font-bold text-white outline-none focus:border-emerald-400"
                                >
                                    <option value="AHORROS">Ahorros</option>
                                    <option value="CORRIENTE">Corriente</option>
                                </select>
                            </div>
                            <div className="space-y-1.5">
                                <label className="text-[11px] font-mono font-bold uppercase text-slate-400">Número de Cuenta *</label>
                                <input
                                    type="text"
                                    value={bankForm.accountNumber}
                                    onChange={(e) => setBankForm({ ...bankForm, accountNumber: e.target.value })}
                                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-3 text-sm font-mono font-bold text-emerald-400 outline-none focus:border-emerald-400"
                                    placeholder="Ej. 2204819201"
                                    required
                                />
                            </div>
                        </div>

                        <div className="space-y-1.5">
                            <label className="text-[11px] font-mono font-bold uppercase text-slate-400">Nombre Completo del Titular *</label>
                            <input
                                type="text"
                                value={bankForm.holderName}
                                onChange={(e) => setBankForm({ ...bankForm, holderName: e.target.value })}
                                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm font-bold text-white outline-none focus:border-emerald-400"
                                placeholder="Nombres y apellidos exactos..."
                                required
                            />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div className="space-y-1.5">
                                <label className="text-[11px] font-mono font-bold uppercase text-slate-400">Cédula / RUC *</label>
                                <input
                                    type="text"
                                    value={bankForm.holderId}
                                    onChange={(e) => setBankForm({ ...bankForm, holderId: e.target.value })}
                                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm font-mono font-bold text-white outline-none focus:border-emerald-400"
                                    placeholder="17XXXXXXXX"
                                    required
                                />
                            </div>
                            <div className="space-y-1.5">
                                <label className="text-[11px] font-mono font-bold uppercase text-slate-400">Correo Comprobante</label>
                                <input
                                    type="email"
                                    value={bankForm.email}
                                    onChange={(e) => setBankForm({ ...bankForm, email: e.target.value })}
                                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm font-bold text-white outline-none focus:border-emerald-400"
                                    placeholder="correo@ejemplo.com"
                                />
                            </div>
                        </div>

                        <label className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-950/70 border border-slate-800 cursor-pointer text-xs text-slate-300">
                            <input
                                type="checkbox"
                                checked={bankForm.isDefault}
                                onChange={(e) => setBankForm({ ...bankForm, isDefault: e.target.checked })}
                                className="w-4 h-4 accent-emerald-500 rounded"
                            />
                            <span>Establecer como cuenta principal para recibir mis pagos</span>
                        </label>

                        <button
                            type="submit"
                            disabled={savingBank}
                            className="w-full py-3.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-black text-xs uppercase tracking-widest rounded-2xl shadow-[0_0_20px_rgba(16,185,129,0.3)] transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                        >
                            {savingBank ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
                            <span>{savingBank ? "Guardando Cuenta..." : "Registrar Cuenta Bancaria"}</span>
                        </button>
                    </form>

                    {/* Lista de cuentas registradas */}
                    <div className="lg:col-span-3 bg-slate-900/70 border border-slate-800 rounded-3xl p-6 space-y-5 shadow-xl backdrop-blur-xl">
                        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                            <div>
                                <h3 className="text-base font-black text-white uppercase tracking-wider flex items-center gap-2">
                                    <CreditCard size={18} className="text-amber-400" />
                                    <span>Mis Cuentas Registradas ({bankAccounts.length})</span>
                                </h3>
                                <p className="text-xs text-slate-400 mt-1">
                                    Tesorería utilizará tu cuenta principal (o cualquiera registrada) para transferir bonos y comisiones.
                                </p>
                            </div>
                        </div>

                        {bankAccounts.length === 0 ? (
                            <div className="p-10 text-center rounded-2xl bg-slate-950/60 border border-dashed border-slate-700 space-y-2">
                                <Landmark size={36} className="mx-auto text-amber-400/70" />
                                <p className="text-sm font-bold text-white">Aún no tienes cuentas bancarias registradas</p>
                                <p className="text-xs text-slate-400 max-w-md mx-auto">
                                    Añade al menos una cuenta bancaria usando el formulario de la izquierda para habilitar tus transferencias de bonos y pagos.
                                </p>
                            </div>
                        ) : (
                            <div className="space-y-3">
                                {bankAccounts.map((acc) => (
                                    <div
                                        key={acc.id}
                                        className={`p-4 rounded-2xl border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                                            acc.isDefault
                                                ? "bg-emerald-950/20 border-emerald-500/40 shadow-[0_0_20px_rgba(16,185,129,0.1)]"
                                                : "bg-slate-950/80 border-slate-800"
                                        }`}
                                    >
                                        <div className="space-y-1">
                                            <div className="flex flex-wrap items-center gap-2">
                                                <span className="text-sm font-black text-white">{acc.bankName}</span>
                                                <span className="px-2 py-0.5 rounded-md bg-slate-800 text-cyan-300 text-[10px] font-mono font-bold">
                                                    {acc.accountType}
                                                </span>
                                                {acc.isDefault && (
                                                    <span className="px-2 py-0.5 rounded-md bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[10px] font-black flex items-center gap-1">
                                                        <Star size={10} /> PRINCIPAL
                                                    </span>
                                                )}
                                            </div>
                                            <p className="text-base font-mono font-black text-emerald-400 tracking-wider">
                                                #{acc.accountNumber}
                                            </p>
                                            <p className="text-xs text-slate-400">
                                                Titular: <strong className="text-slate-200">{acc.holderName}</strong> • CI/RUC: <span className="font-mono">{acc.holderId}</span>
                                            </p>
                                            {acc.email && (
                                                <p className="text-[11px] text-slate-500">Notificaciones: {acc.email}</p>
                                            )}
                                        </div>

                                        <div className="flex items-center gap-2 shrink-0">
                                            {!acc.isDefault && (
                                                <button
                                                    type="button"
                                                    onClick={() => handleSetDefaultBank(acc.id)}
                                                    className="px-3 py-1.5 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[11px] font-bold cursor-pointer transition"
                                                >
                                                    Marcar Principal
                                                </button>
                                            )}
                                            <button
                                                type="button"
                                                onClick={() => handleDeleteBankAccount(acc.id)}
                                                className="p-2 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 cursor-pointer transition"
                                                title="Eliminar cuenta"
                                            >
                                                <Trash2 size={15} />
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            )}

            {/* TAB 1: Información Personal */}
            {activeTab === "info" && (
                <form onSubmit={handleSave} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2 bg-slate-900/70 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl backdrop-blur-xl">
                        <div className="border-b border-slate-800 pb-4">
                            <h3 className="text-base font-black text-white uppercase tracking-wider flex items-center gap-2">
                                <Edit3 size={18} className="text-cyan-400" />
                                <span>Información General</span>
                            </h3>
                            <p className="text-xs text-slate-400 mt-1">Actualiza tus nombres, datos de contacto y ubicación de residencia.</p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="space-y-1.5">
                                <label className="text-[11px] font-mono font-bold uppercase text-slate-400">Nombre Operativo *</label>
                                <input 
                                    type="text"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value.toUpperCase() })}
                                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm font-bold text-white outline-none focus:border-cyan-400 transition-colors"
                                    placeholder="Nombre..."
                                    required
                                />
                            </div>

                            <div className="space-y-1.5">
                                <label className="text-[11px] font-mono font-bold uppercase text-slate-400">Apellidos *</label>
                                <input 
                                    type="text"
                                    value={formData.lastName}
                                    onChange={(e) => setFormData({ ...formData, lastName: e.target.value.toUpperCase() })}
                                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm font-bold text-white outline-none focus:border-cyan-400 transition-colors"
                                    placeholder="Apellidos..."
                                    required
                                />
                            </div>

                            <div className="space-y-1.5">
                                <label className="text-[11px] font-mono font-bold uppercase text-slate-400">Correo Electrónico</label>
                                <input 
                                    type="email"
                                    value={formData.email}
                                    disabled
                                    className="w-full bg-slate-950/60 border border-slate-800/80 rounded-xl px-4 py-3 text-sm font-bold text-slate-500 outline-none cursor-not-allowed"
                                />
                            </div>

                            <div className="space-y-1.5">
                                <label className="text-[11px] font-mono font-bold uppercase text-slate-400">Teléfono / WhatsApp *</label>
                                <input 
                                    type="text"
                                    value={formData.phoneNumber}
                                    onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
                                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm font-mono font-bold text-emerald-400 outline-none focus:border-cyan-400 transition-colors"
                                    placeholder="Ej. 0969043453"
                                    required
                                />
                            </div>

                            <div className="sm:col-span-2 space-y-1.5">
                                <label className="text-[11px] font-mono font-bold uppercase text-slate-400">Sector de Residencia / Ciudad *</label>
                                <input 
                                    type="text"
                                    value={formData.residenceSector}
                                    onChange={(e) => setFormData({ ...formData, residenceSector: e.target.value.toUpperCase() })}
                                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm font-bold text-white outline-none focus:border-cyan-400 transition-colors"
                                    placeholder="Ej. Quito / Sector Norte / Av. Amazonas"
                                    required
                                />
                            </div>
                        </div>

                        <div className="pt-4 border-t border-slate-800 flex justify-end">
                            <button
                                type="submit"
                                disabled={saving}
                                className="px-8 py-3.5 bg-gradient-to-r from-cyan-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500 text-white font-black text-xs uppercase tracking-widest rounded-2xl shadow-[0_0_25px_rgba(6,182,212,0.4)] transition-all flex items-center gap-3 cursor-pointer"
                            >
                                {saving ? <Loader2 size={18} className="animate-spin" /> : <Save size={18} />}
                                <span>{saving ? "Guardando..." : "Guardar Cambios"}</span>
                            </button>
                        </div>
                    </div>

                    {/* Right side info card */}
                    <div className="space-y-6">
                        <div className="bg-slate-900/70 border border-slate-800 rounded-3xl p-6 space-y-4 shadow-xl">
                            <h4 className="text-xs font-black uppercase text-cyan-400 tracking-wider flex items-center gap-2">
                                <Shield size={16} />
                                <span>Privacidad y Rol</span>
                            </h4>
                            <p className="text-xs text-slate-400 leading-relaxed">
                                Tu cuenta cuenta con permisos de nivel <strong className="text-white">{session?.user?.role}</strong>. Tus cotizaciones y acciones operativas son respaldadas en tiempo real.
                            </p>
                            <div className="p-3 bg-slate-950 border border-slate-800 rounded-xl text-[11px] font-mono text-slate-400 space-y-1">
                                <div>• Sesión Cifrada SSL</div>
                                <div>• ID de Usuario: #{session?.user?.id?.slice(-8)}</div>
                                <div>• Sincronización Automática CRM</div>
                            </div>
                        </div>

                        <div className="bg-gradient-to-br from-indigo-950/40 to-slate-900/60 border border-indigo-500/30 rounded-3xl p-6 space-y-3">
                            <div className="flex items-center gap-2 text-indigo-300 font-bold text-xs">
                                <Sparkles size={16} />
                                <span>¿Personalizar Apariencia?</span>
                            </div>
                            <p className="text-xs text-slate-400 leading-relaxed">
                                Puedes cambiar los colores y contraste de todo el sistema en la pestaña <strong>Temas del Ecosistema</strong>.
                            </p>
                            <button
                                type="button"
                                onClick={() => setActiveTab("themes")}
                                className="w-full py-2.5 bg-indigo-600/20 border border-indigo-500/40 text-indigo-300 hover:bg-indigo-600/30 rounded-xl text-xs font-black uppercase tracking-wider transition-all cursor-pointer"
                            >
                                Cambiar Tema Visual
                            </button>
                        </div>
                    </div>
                </form>
            )}

            {/* TAB 2: Apartado de Temas */}
            {activeTab === "themes" && (
                <div className="bg-slate-900/70 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-10 shadow-xl backdrop-blur-xl">
                    <div className="border-b border-slate-800 pb-4">
                        <div className="flex items-center gap-3">
                            <Palette size={22} className="text-cyan-400" />
                            <h3 className="text-lg font-black text-white uppercase tracking-wider">
                                Personalización Visual de ATOMIC ERP
                            </h3>
                        </div>
                        <p className="text-xs text-slate-400 mt-1">
                            Ajusta el color de acento lumínico y la textura de rellenos y líneas. Los cambios se sincronizan en tiempo real en todo tu entorno.
                        </p>
                    </div>

                    {/* SECCIÓN 1: Color de Acento */}
                    <div className="space-y-4">
                        <div className="flex items-center justify-between">
                            <h4 className="text-xs font-black uppercase text-cyan-400 tracking-wider flex items-center gap-2">
                                <span>1. Paleta de Color de Acento & Neón</span>
                            </h4>
                            <span className="text-[10px] font-mono text-slate-400">5 Paletas Oficiales</span>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                            {SYSTEM_THEMES.map((t) => {
                                const isSelected = currentTheme === t.id
                                return (
                                    <div
                                        key={t.id}
                                        onClick={() => handleApplyTheme(t.id)}
                                        className={`p-5 rounded-2xl border transition-all cursor-pointer relative overflow-hidden flex flex-col justify-between space-y-4 ${
                                            isSelected
                                                ? `bg-slate-950/90 ring-2`
                                                : "bg-slate-950/60 border-slate-800 hover:border-slate-700 hover:bg-slate-950"
                                        }`}
                                        style={isSelected ? { borderColor: t.primaryColor, boxShadow: `0 0 25px ${t.primaryColor}33`, outlineColor: t.primaryColor } : {}}
                                    >
                                        <div className="space-y-3">
                                            <div className="flex items-center justify-between">
                                                <div className="flex items-center gap-2.5">
                                                    <div 
                                                        className="w-5 h-5 rounded-full shadow-md" 
                                                        style={{ backgroundColor: t.primaryColor }} 
                                                    />
                                                    <div 
                                                        className="w-3.5 h-3.5 rounded-full opacity-70" 
                                                        style={{ backgroundColor: t.accentColor }} 
                                                    />
                                                </div>
                                                {isSelected && (
                                                    <span 
                                                        className="px-2.5 py-0.5 rounded-full text-[10px] font-black text-black flex items-center gap-1 shadow"
                                                        style={{ backgroundColor: t.primaryColor }}
                                                    >
                                                        <Check size={12} /> ACTIVO
                                                    </span>
                                                )}
                                            </div>

                                            <div>
                                                <h4 className="text-sm font-black text-white uppercase tracking-wide">
                                                    {t.name}
                                                </h4>
                                                <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                                                    {t.desc}
                                                </p>
                                            </div>
                                        </div>

                                        {/* Preview mini bar */}
                                        <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px] font-mono">
                                            <span className="text-slate-500">Preview:</span>
                                            <span className={`px-2.5 py-1 rounded-lg text-[10px] font-black ${t.badgeBg}`}>
                                                ATOMIC ERP
                                            </span>
                                        </div>
                                    </div>
                                )
                            })}
                        </div>
                    </div>

                    {/* SECCIÓN 2: Tema de Rellenos, Superficies y Líneas */}
                    <div className="space-y-4 pt-6 border-t border-slate-800">
                        <div className="flex items-center justify-between">
                            <h4 className="text-xs font-black uppercase text-indigo-400 tracking-wider flex items-center gap-2">
                                <span>2. Tema de Rellenos, Superficies y Líneas</span>
                            </h4>
                            <span className="text-[10px] font-mono text-slate-400">4 Estilos de Textura</span>
                        </div>
                        <p className="text-xs text-slate-400">
                            Define la opacidad de los fondos, el desenfoque acrílico y la nitidez de las líneas y separadores de las tarjetas del sistema.
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                            {SURFACE_THEMES.map((s) => {
                                const isSelected = currentSurfaceTheme === s.id
                                return (
                                    <div
                                        key={s.id}
                                        onClick={() => handleApplySurfaceTheme(s.id)}
                                        className={`p-5 rounded-2xl border transition-all cursor-pointer relative overflow-hidden flex flex-col justify-between space-y-4 ${
                                            isSelected
                                                ? `bg-slate-950/90 ring-2 ring-indigo-500 border-indigo-400 shadow-[0_0_20px_rgba(99,102,241,0.3)]`
                                                : "bg-slate-950/60 border-slate-800 hover:border-slate-700 hover:bg-slate-950"
                                        }`}
                                    >
                                        <div className="space-y-3">
                                            <div className="flex items-center justify-between">
                                                <span className="text-[9px] font-mono font-black uppercase px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
                                                    {s.tag}
                                                </span>
                                                {isSelected && (
                                                    <span className="px-2 py-0.5 rounded-full text-[9px] font-black bg-indigo-500 text-white flex items-center gap-1 shadow">
                                                        <Check size={11} /> ACTIVO
                                                    </span>
                                                )}
                                            </div>

                                            <div>
                                                <h5 className="text-xs font-black text-white uppercase tracking-wide">
                                                    {s.name}
                                                </h5>
                                                <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                                                    {s.desc}
                                                </p>
                                            </div>
                                        </div>

                                        {/* Surface sample card */}
                                        <div className={`p-3 rounded-xl border ${s.fillPreview} ${s.borderPreview} text-center`}>
                                            <span className="text-[10px] font-mono uppercase font-bold tracking-wider">
                                                Muestra de Línea & Relleno
                                            </span>
                                        </div>
                                    </div>
                                )
                            })}
                        </div>
                    </div>

                    <div className="p-4 bg-slate-950 border border-slate-800 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
                        <span>💡 Las preferencias se guardan de forma persistente en tu perfil local.</span>
                        <div className="flex items-center gap-2">
                            <button
                                onClick={() => {
                                    handleApplyTheme("cyber-neon")
                                    handleApplySurfaceTheme("cyber-glass")
                                }}
                                className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-xl font-bold uppercase text-[10px] transition-colors cursor-pointer"
                            >
                                Restablecer Todo a Predeterminado
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* TAB 3: Seguridad & Cambio de Rango */}
            {activeTab === "security" && (
                <div className="bg-slate-900/70 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl backdrop-blur-xl">
                    <div className="border-b border-slate-800 pb-4">
                        <div className="flex items-center gap-3">
                            <ShieldCheck size={22} className="text-emerald-400" />
                            <h3 className="text-lg font-black text-white uppercase tracking-wider">
                                Permisos de Rango & Solicitudes
                            </h3>
                        </div>
                        <p className="text-xs text-slate-400 mt-1">
                            Consulta tu jerarquía en la organización y solicita ascensos o cambios de departamento.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="p-6 bg-slate-950 border border-slate-800 rounded-2xl space-y-3">
                            <h4 className="text-xs font-black uppercase text-slate-400 tracking-wider">Rol Actual</h4>
                            <div className="text-2xl font-black text-white font-mono uppercase">
                                {session?.user?.role || "ASESOR COMERCIAL"}
                            </div>
                            <p className="text-xs text-slate-500 leading-relaxed">
                                Tienes acceso a la emisión de cotizaciones, prospección de leads y visualización de recursos.
                            </p>
                        </div>

                        <div className="p-6 bg-slate-950 border border-slate-800 rounded-2xl space-y-4">
                            <h4 className="text-xs font-black uppercase text-cyan-400 tracking-wider">Solicitar Cambio de Rol</h4>
                            <select 
                                value={requestRole}
                                onChange={(e) => setRequestRole(e.target.value)}
                                className="w-full bg-slate-900 border border-slate-700 px-4 py-3 rounded-xl text-xs font-black text-white outline-none focus:border-cyan-400 uppercase font-mono"
                            >
                                <option value="">SELECCIONAR NUEVO RANGO...</option>
                                <option value="COORDINATOR">COORDINADOR REGIONAL</option>
                                <option value="MANAGEMENT">GERENCIA COMERCIAL</option>
                                <option value="ADMIN">ADMINISTRADOR TOTAL</option>
                            </select>
                            <button
                                type="button"
                                onClick={handleSave}
                                disabled={!requestRole || saving}
                                className="w-full py-3 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 disabled:opacity-50 text-white font-black text-xs uppercase tracking-wider rounded-xl transition-all cursor-pointer"
                            >
                                Enviar Solicitud a Dirección
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* ═══════════ REDES SOCIALES OFICIALES ATOMIC (PERMANENTE EN PERFIL) ═══════════ */}
            <PermanentSocialBar variant="profileCard" className="mt-8" />

        </div>
    )
}
