"use client"

import { useSession } from "next-auth/react"
import { useRouter, usePathname } from "next/navigation"
import Link from "next/link"
import {
    Home, Users, FileText, Settings, LogOut, CheckSquare,
    LayoutDashboard, Tag, Database, MessageSquare, ExternalLink,
    ShoppingBag, Menu, X, Calendar, Edit3, Mail, BrainCircuit,
    Bot, Globe, BarChart3, GraduationCap, Code2, User, Smartphone,
    Share2, Map, Layers, DollarSign, ShieldCheck, FileSpreadsheet,
    Table, Bell, Lock, Hexagon, ChevronDown, Sparkles, Scan, Wrench, Shield, Cpu, Link2, Flame, CalendarCheck, KeyRound, Activity, FolderOpen
} from "lucide-react"
import { useState, useEffect } from "react"
import NotificationBell from "@/components/NotificationBell"
import PersonalBotBubble from "@/components/PersonalBotBubble"
import ToolsModal from "@/components/tools/ToolsModal"
import MobileBottomDock from "@/components/dashboard/MobileBottomDock"
import SystemCredentialsModal from "@/components/dashboard/SystemCredentialsModal"
import { hasCrmAccess, isAdministrativeUser, parseUserRoles } from "@/lib/auth/crmAccess"
import { motion, AnimatePresence } from "framer-motion"

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode
}) {
    const { data: session, status } = useSession()
    const [sidebarOpen, setSidebarOpen] = useState(false)
    const [desktopSidebarCollapsed, setDesktopSidebarCollapsed] = useState(false)
    const [isToolsModalOpen, setIsToolsModalOpen] = useState(false)
    const [showCredentialsModal, setShowCredentialsModal] = useState(false)
    const [toolsInitialTab, setToolsInitialTab] = useState<any>("grid")
    const [showConnectionsModal, setShowConnectionsModal] = useState(false)
    const [unreadCount, setUnreadCount] = useState(0)
    const router = useRouter()
    const pathname = usePathname()
    const isStandalonePage = pathname === "/dashboard/ecosistema-tomc" || pathname === "/web/matriz-precios"
    const isCrmRoute = Boolean(pathname && pathname.startsWith("/dashboard/whatsapp/crm"))
    const isDashboard = Boolean(pathname && pathname.startsWith("/dashboard") && !isStandalonePage)

    // Role definitions
    const role = (session?.user as any)?.role || "SALESPERSON"
    const rolesList = parseUserRoles(role)
    const primaryRole = rolesList[0] || "SALESPERSON"
    const userNameUpper = String(session?.user?.name || "").toUpperCase()
    const userEmailUpper = String(session?.user?.email || "").toUpperCase()
    const sessionUser = session?.user as any
    const isAdministrative = isAdministrativeUser(sessionUser)
    const canAccessCrm = hasCrmAccess(sessionUser)
    const isJuanPablo = userNameUpper.includes("JUAN") || userEmailUpper.includes("JUANGUZMAN") || userEmailUpper.includes("ATOMIC@INDUSTRIAS") || isAdministrative
    const isStefyOrCris = userNameUpper.includes("STEFY") || userEmailUpper.includes("STEFY") || userNameUpper.includes("CRIS") || userEmailUpper.includes("CRIS") || isAdministrative
    const isStefyOnly = (rolesList.includes("EDICION") || userNameUpper.includes("STEFY") || userEmailUpper.includes("STEFY") || userEmailUpper.includes("EDICION")) && !isAdministrative

    const [showRoleStats, setShowRoleStats] = useState(false)
    const [userStats, setUserStats] = useState({
        clientsCount: 0,
        quotesCount: 0,
        salesAmount: 0,
        commissionsAmount: 0
    })

    useEffect(() => {
        if (session?.user?.id && isDashboard) {
            fetch("/api/user/profile")
                .then(r => r.json())
                .then(d => {
                    if (d?.stats) setUserStats(d.stats)
                })
                .catch(() => {})
        }
    }, [session?.user?.id, isDashboard])

    useEffect(() => {
        if (!isDashboard) return
        const isRevoked =
            Boolean((session?.user as any)?.revoked) ||
            String((session?.user as any)?.role || "").toUpperCase() === "BLOCKED"
        if (status === "unauthenticated" || (status === "authenticated" && isRevoked)) {
            router.push("/login")
        }
    }, [status, session, router, isDashboard])

    useEffect(() => {
        if (session?.user?.id && isDashboard && !isStandalonePage) {
            fetch("/api/track", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ type: "dashboard" }) }).catch(() => {})
        }
    }, [session?.user?.id, isDashboard, isStandalonePage])

    useEffect(() => {
        if (session?.user?.id && isDashboard && !isStandalonePage) {
            const fetchUnread = async () => {
                try {
                    const res = await fetch("/api/messages?type=unread")
                    if (res.ok) {
                        const data = await res.json()
                        setUnreadCount(data.unreadCount)
                    }
                } catch (e) {
                    console.error("Failed to fetch unread messages", e)
                }
            }
            fetchUnread()
            const interval = setInterval(fetchUnread, 60000)
            return () => clearInterval(interval)
        }
    }, [session, isDashboard, isStandalonePage])

    // Dynamic Theme Listener (Sincronizado globalmente con WhatsApp CRM y todo el ERP)
    const [themeState, setThemeState] = useState('cyber-neon')
    useEffect(() => {
        const normalizeTheme = (t: string | null) => {
            if (!t) return 'cyber-neon'
            if (t === 'ticketmaster-white' || t === 'blanco-tomate' || t === 'white') return 'whatsapp-light'
            return t
        }
        const initial = normalizeTheme(typeof window !== 'undefined' ? localStorage.getItem('atomic_theme') : null)
        setThemeState(initial)
        if (typeof document !== 'undefined') {
            document.documentElement.setAttribute('data-theme', initial)
        }
        const handleThemeChange = (e: any) => {
            const nextTheme = normalizeTheme(e?.detail || localStorage.getItem('atomic_theme'))
            setThemeState(nextTheme)
            document.documentElement.setAttribute('data-theme', nextTheme)
        }
        const handleToggleSidebar = () => setSidebarOpen((prev) => !prev)
        const handleOpenSidebar = () => setSidebarOpen(true)
        const handleCloseSidebar = () => setSidebarOpen(false)
        window.addEventListener('theme-changed', handleThemeChange)
        window.addEventListener('toggle-erp-sidebar', handleToggleSidebar)
        window.addEventListener('open-erp-sidebar', handleOpenSidebar)
        window.addEventListener('close-erp-sidebar', handleCloseSidebar)
        return () => {
            window.removeEventListener('theme-changed', handleThemeChange)
            window.removeEventListener('toggle-erp-sidebar', handleToggleSidebar)
            window.removeEventListener('open-erp-sidebar', handleOpenSidebar)
            window.removeEventListener('close-erp-sidebar', handleCloseSidebar)
        }
    }, [])

    useEffect(() => {
        if (isCrmRoute) setSidebarOpen(false)
    }, [pathname, isCrmRoute])

    if (isStandalonePage) {
        return (
            <main className="min-h-screen bg-black text-slate-100 font-mono overflow-hidden">
                {children}
            </main>
        )
    }

    if (!isDashboard) {

        return <>{children}</>
    }

    if (status === "loading" || !session) {
        return (
            <div className="h-screen w-screen flex flex-col items-center justify-center bg-[#070a14] gap-8 relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-950/30 via-[#070a14] to-[#070a14] z-0"></div>
                <div className="relative z-10">
                    <div className="w-28 h-28 border border-cyan-500/30 rounded-full animate-[spin_3s_linear_infinite] shadow-[0_0_25px_rgba(6,182,212,0.3)]"></div>
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-14 h-14 border-2 border-indigo-500 rounded-full animate-[spin_1.5s_linear_infinite_reverse] shadow-[0_0_20px_rgba(99,102,241,0.5)]"></div>
                    </div>
                </div>
                <div className="flex flex-col items-center gap-2 z-10 font-sans">
                    <span className="text-white/90 text-sm tracking-[2px] font-normal">atomic.ai</span>
                    <span className="text-cyan-400/80 text-[10px] tracking-widest font-mono uppercase">Cargando Ecosistema...</span>
                </div>
            </div>
        )
    }

    return (
        <div
            style={{
                backgroundColor: 'var(--theme-root-bg, #070a14)',
                color: 'var(--theme-root-fg, rgba(255, 255, 255, 0.95))',
            }}
            className="flex h-screen overflow-hidden font-sans relative selection:bg-cyan-500/30 selection:text-white transition-colors duration-200"
        >
            
            {/* Background Ambient Depth */}
            <div className={`fixed inset-0 theme-ambient-bg pointer-events-none z-0 transition-all duration-500 ${isCrmRoute ? 'opacity-40' : ''}`}></div>
            
            {/* Mobile/CRM Overlay Backdrop */}
            <AnimatePresence>
                {sidebarOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className={`fixed inset-0 bg-black/55 backdrop-blur-sm ${isCrmRoute ? 'z-[70]' : 'z-40 lg:hidden'}`}
                        onClick={() => setSidebarOpen(false)}
                    />
                )}
            </AnimatePresence>

            {/* Único Bot Flotante en Pantalla: Bot Guía de ATOMIC (oculto en CRM para no tapar el botón Enviar) */}
            {!isCrmRoute && <PersonalBotBubble />}

            {/* Modal Flotante de Herramientas (Descargador YouTube/Redes y Bot Personal de cada colaborador) */}
            <ToolsModal
                isOpen={isToolsModalOpen}
                onClose={() => setIsToolsModalOpen(false)}
                initialTab={toolsInitialTab}
            />

            {/* Modal Maestro de Credenciales y Contraseñas (Directorio Juan Pablo) */}
            <SystemCredentialsModal
                isOpen={showCredentialsModal}
                onClose={() => setShowCredentialsModal(false)}
            />

            {/* ═══════════════════════════════════════════════════════════
                AI GLASS FLOATING SIDEBAR (OVERLAY EN CRM, FIJO EN DESKTOP)
            ═══════════════════════════════════════════════════════════ */}
            <aside 
                style={{
                    backgroundColor: 'var(--theme-sidebar-bg, rgba(9, 13, 30, 0.75))',
                    borderColor: 'var(--theme-border, rgba(255, 255, 255, 0.08))',
                    boxShadow: '0 20px 60px rgba(0,0,0,0.45), 0 0 35px var(--theme-glow, rgba(6,182,212,0.12))'
                }}
                className={`
                    erp-shell-sidebar
                    fixed top-3 left-3 bottom-3 w-[270px] ${isCrmRoute ? 'z-[80]' : 'z-50'} flex flex-col
                    rounded-[28px] border-[1.5px]
                    backdrop-blur-[32px]
                    transition-transform duration-300 ease-out
                    ${isCrmRoute
                        ? (sidebarOpen ? 'translate-x-0' : '-translate-x-[calc(100%+28px)]')
                        : `${sidebarOpen ? 'translate-x-0' : '-translate-x-[calc(100%+28px)]'} ${desktopSidebarCollapsed ? 'lg:-translate-x-[calc(100%+28px)]' : 'lg:translate-x-0'}`
                    }
                `}
            >
                {/* ── HEADER: LOGO + ATOMIC.AI ──────────────────────── */}
                <header className="h-[68px] px-5 flex items-center justify-between shrink-0 border-b border-white/[0.06]">
                    <Link href="/dashboard" onClick={() => isCrmRoute && setSidebarOpen(false)} className="flex items-center gap-3 group">
                        {/* Hexagon AI Logo mark */}
                        <div className="w-9 h-9 rounded-2xl bg-white/[0.08] border border-white/[0.12] flex items-center justify-center text-white shadow-inner group-hover:scale-105 transition-transform">
                            <Hexagon size={20} className="stroke-[1.8]" style={{ color: 'var(--theme-primary)' }} />
                        </div>
                        <h1 className="text-[17px] font-normal tracking-[1px] text-white/95 font-sans leading-none">
                            atomic<span style={{ color: 'var(--theme-primary)' }}>.ai</span>
                        </h1>
                    </Link>

                    <button
                        type="button"
                        onClick={() => setSidebarOpen(false)}
                        className={`p-1.5 text-white/70 hover:text-white rounded-xl hover:bg-white/[0.08] transition-colors cursor-pointer ${isCrmRoute ? '' : 'lg:hidden'}`}
                        title="Cerrar menú"
                        aria-label="Cerrar menú"
                    >
                        <X size={18} />
                    </button>
                    
                    {!isCrmRoute && (
                        <button
                            type="button"
                            onClick={() => setDesktopSidebarCollapsed((prev) => !prev)}
                            className="hidden lg:flex items-center justify-center p-1.5 rounded-xl text-white/60 hover:text-white hover:bg-white/[0.08] transition-colors cursor-pointer"
                            title="Contraer / Expandir menú lateral"
                            aria-label="Contraer menú lateral"
                        >
                            <Menu size={18} />
                        </button>
                    )}
                </header>

                {/* ── NAV ITEMS (FIXED / ALL VISIBLE / NO COLLAPSE) ─── */}
                <nav
                    className="flex-1 overflow-y-auto px-3.5 py-4 space-y-1 custom-scrollbar"
                    onClickCapture={(e) => {
                        if (isCrmRoute && (e.target as HTMLElement)?.closest('a')) {
                            setSidebarOpen(false)
                        }
                    }}
                >
                    
                    {isStefyOnly ? (
                        <>
                            <div className="pt-3 pb-1 px-3.5 text-[11px] font-normal tracking-[0.5px] text-emerald-400/80 font-mono uppercase">
                                Edición & Media · Flash
                            </div>
                            <GlassNavItem href="/dashboard/flash" icon={<Flame size={18} strokeWidth={1.8} />} label="Inicio del Día (Flash Studio)" isActive={pathname.startsWith('/dashboard/flash')} />
                            <GlassNavItem href="/dashboard/precios-vendedor" icon={<FolderOpen size={18} strokeWidth={1.8} />} label="Escritorio Virtual" isActive={pathname.startsWith('/dashboard/precios-vendedor') || pathname.startsWith('/dashboard/escritorio-virtual') || pathname.startsWith('/web/precios-vendedor')} />
                            <GlassNavItem href="/dashboard/matriz-precios" icon={<Table size={18} strokeWidth={1.8} />} label="Matriz de Precios" isActive={pathname.startsWith('/dashboard/matriz-precios') || pathname.startsWith('/dashboard/shop')} />
                            <GlassNavItem href="/dashboard/quotes" icon={<FileText size={18} strokeWidth={1.8} />} label="Cotizaciones" isActive={pathname.startsWith('/dashboard/quotes')} />
                            <GlassNavItem href="/dashboard/banco-publicaciones" icon={<Layers size={18} strokeWidth={1.8} />} label="Banco Publicaciones" isActive={pathname.startsWith('/dashboard/banco-publicaciones')} />
                            <GlassNavItem href="/dashboard/blogs" icon={<Share2 size={18} strokeWidth={1.8} />} label="Edición Audiovisual & Media" isActive={pathname.startsWith('/dashboard/blogs')} />
                            <GlassNavItem href="/dashboard/lista-precios-proveedores" icon={<DollarSign size={18} strokeWidth={1.8} />} label="Precios & Proveedores 🔒" isActive={pathname.startsWith('/dashboard/lista-precios-proveedores')} />
                        </>
                    ) : (
                        <>
                            {/* General */}
                            <GlassNavItem href="/dashboard" icon={<Home size={18} strokeWidth={1.8} />} label="Home" isActive={pathname === '/dashboard'} />
                            <GlassNavItem href="/dashboard/analytics" icon={<BarChart3 size={18} strokeWidth={1.8} />} label="Analytics" isActive={pathname === '/dashboard/analytics'} />
                            
                            {/* Operaciones & Ventas */}
                            <div className="pt-3 pb-1 px-3.5 text-[11px] font-normal tracking-[0.5px] text-white/40">
                                Operaciones & Ventas
                            </div>
                            <GlassNavItem href="/dashboard/asistencia" icon={<CheckSquare size={18} strokeWidth={1.8} />} label="Inicio del Día (Asistencia)" isActive={pathname.startsWith('/dashboard/asistencia')} />
                            <GlassNavItem href="/dashboard/precios-vendedor" icon={<FolderOpen size={18} strokeWidth={1.8} />} label="Escritorio Virtual" isActive={pathname.startsWith('/dashboard/precios-vendedor') || pathname.startsWith('/dashboard/escritorio-virtual') || pathname.startsWith('/web/precios-vendedor')} />
                            <GlassNavItem href="/dashboard/quotes" icon={<FileText size={18} strokeWidth={1.8} />} label="Cotizaciones" isActive={pathname.startsWith('/dashboard/quotes')} />
                            <GlassNavItem href="/dashboard/matriz-precios" icon={<Table size={18} strokeWidth={1.8} />} label="Matriz de Precios" isActive={pathname.startsWith('/dashboard/matriz-precios') || pathname.startsWith('/dashboard/shop')} />
                            <GlassNavItem href="/dashboard/contactos-historicos" icon={<Users size={18} strokeWidth={1.8} />} label="Contactos Históricos" isActive={pathname.startsWith('/dashboard/contactos-historicos')} />
                            <GlassNavItem href="/dashboard/fichas-tecnicas" icon={<FolderOpen size={18} strokeWidth={1.8} />} label="Fichas Técnicas" isActive={pathname.startsWith('/dashboard/fichas-tecnicas')} />
                            <GlassNavItem href="/dashboard/scanner" icon={<Scan size={18} strokeWidth={1.8} />} label="Escáner Códigos" isActive={pathname.startsWith('/dashboard/scanner')} />
                            {isStefyOrCris && (
                                <GlassNavItem href="/dashboard/flash" icon={<Flame size={18} strokeWidth={1.8} />} label="Flash Studio (Edición)" isActive={pathname.startsWith('/dashboard/flash')} />
                            )}
                        </>
                    )}
                    
                    {/* Solo Administrativos / Coordinación (Propietario, Admin, Juan Guzman, Cris Rivera, Software, Kevin) */}
                    {isAdministrative ? (
                        <>
                            <div className="pt-3 pb-1 px-3.5 text-[11px] font-normal tracking-[0.5px] text-cyan-400/80 font-mono uppercase">
                                Gestión Administrativa
                            </div>
                            <GlassNavItem href="/dashboard/informes-tecnicos" icon={<FileText size={18} strokeWidth={1.8} />} label="Informes Técnicos" isActive={pathname.startsWith('/dashboard/informes-tecnicos')} />
                            <GlassNavItem href="/dashboard/coordinacion" icon={<Users size={18} strokeWidth={1.8} />} label="Coordinación" isActive={pathname === '/dashboard/coordinacion'} />
                            <GlassNavItem href="/dashboard/coordinacion?tab=ASISTENCIAS" icon={<Calendar size={18} strokeWidth={1.8} />} label="Ajustar Asistencias" isActive={pathname.startsWith('/dashboard/coordinacion')} />
                            <GlassNavItem href="/dashboard/coordinacion" icon={<KeyRound size={18} strokeWidth={1.8} />} label="Gestor de Cuentas" isActive={pathname.startsWith('/dashboard/coordinacion')} />
                            <GlassNavItem href="/dashboard/supervision" icon={<Shield size={18} strokeWidth={1.8} />} label="Supervisión" isActive={pathname === '/dashboard/supervision'} />
                            <GlassNavItem href="/dashboard/supervision/telemetria" icon={<Activity size={18} strokeWidth={1.8} />} label="Telemetría & Píxel" isActive={pathname.startsWith('/dashboard/supervision/telemetria')} />
                            {isJuanPablo && (
                                <button
                                    type="button"
                                    onClick={() => setShowCredentialsModal(true)}
                                    className="w-full flex items-center justify-between px-3.5 py-2 rounded-[14px] bg-gradient-to-r from-amber-500/15 to-yellow-600/15 hover:from-amber-500/25 hover:to-yellow-600/25 border border-amber-500/30 text-amber-200 transition-all cursor-pointer group text-left my-0.5"
                                    title="Directorio de Contraseñas y Correos (Exclusivo Juan Pablo)"
                                >
                                    <div className="flex items-center gap-3">
                                        <KeyRound size={16} className="text-amber-400 group-hover:scale-110 transition-transform" />
                                        <span className="text-[13px] font-bold text-amber-200 group-hover:text-white">Contraseñas Sistema</span>
                                    </div>
                                    <span className="px-1.5 py-0.2 rounded text-[8px] font-mono font-black bg-amber-400 text-black uppercase">
                                        CLAVES
                                    </span>
                                </button>
                            )}
                            {isStefyOrCris && (
                                <GlassNavItem href="/dashboard/lista-precios-proveedores" icon={<DollarSign size={18} strokeWidth={1.8} />} label="Precios & Proveedores 🔒" isActive={pathname.startsWith('/dashboard/lista-precios-proveedores')} />
                            )}
                            <GlassNavItem href="/dashboard/whatsapp/crm" icon={<Smartphone size={18} strokeWidth={1.8} />} label="CRM WhatsApp" isActive={pathname.startsWith('/dashboard/whatsapp/crm')} />
                            <GlassNavItem href="/dashboard/whatsapp/leads" icon={<Users size={18} strokeWidth={1.8} />} label="Gestión Leads" isActive={pathname.startsWith('/dashboard/whatsapp/leads')} />
                            <GlassNavItem href="/dashboard/tecnicos" icon={<Wrench size={18} strokeWidth={1.8} />} label="Técnicos & Campo" isActive={pathname.startsWith('/dashboard/tecnicos')} />
                            <GlassNavItem href="/dashboard/map-prospecting" icon={<Map size={18} strokeWidth={1.8} />} label="Prospección" isActive={pathname.startsWith('/dashboard/map-prospecting')} />
                            <GlassNavItem href="/dashboard/solicitudes-landing" icon={<Sparkles size={18} strokeWidth={1.8} />} label="Solicitudes Landing" isActive={pathname.startsWith('/dashboard/solicitudes-landing')} />
                            <GlassNavItem href="/dashboard/formularios" icon={<FileSpreadsheet size={18} strokeWidth={1.8} />} label="Contactos Web" isActive={pathname.startsWith('/dashboard/formularios')} />
                            <GlassNavItem href="/dashboard/blogs" icon={<Share2 size={18} strokeWidth={1.8} />} label="Edición Audiovisual & Media" isActive={pathname.startsWith('/dashboard/blogs')} />
                        </>
                    ) : canAccessCrm ? (
                        <>
                            <div className="pt-3 pb-1 px-3.5 text-[11px] font-normal tracking-[0.5px] text-emerald-400/80 font-mono uppercase">
                                CRM &amp; Leads Autorizado
                            </div>
                            <GlassNavItem href="/dashboard/whatsapp/crm" icon={<Smartphone size={18} strokeWidth={1.8} />} label="CRM WhatsApp" isActive={pathname.startsWith('/dashboard/whatsapp/crm')} />
                            <GlassNavItem href="/dashboard/whatsapp/leads" icon={<Users size={18} strokeWidth={1.8} />} label="Gestión Leads" isActive={pathname.startsWith('/dashboard/whatsapp/leads')} />
                        </>
                    ) : null}
                    
                    {/* Botón Destacado: Herramientas (Descargador YouTube & Bot Personal) */}
                    <div className="pt-2 pb-1 px-1">
                        <button
                            type="button"
                            onClick={() => {
                                setToolsInitialTab("grid")
                                setIsToolsModalOpen(true)
                            }}
                            className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-[16px] bg-gradient-to-r from-cyan-500/20 via-indigo-600/20 to-purple-600/20 hover:from-cyan-500/30 hover:to-purple-600/30 border border-cyan-400/40 hover:border-cyan-300 text-white shadow-[0_0_20px_rgba(6,182,212,0.15)] hover:shadow-[0_0_25px_rgba(6,182,212,0.35)] transition-all group cursor-pointer"
                            title="Abrir Caja de Herramientas: Descargador de YouTube y Bot Personal"
                        >
                            <div className="flex items-center gap-3">
                                <div className="w-7 h-7 rounded-lg bg-cyan-500/20 border border-cyan-400/40 flex items-center justify-center text-cyan-300 group-hover:rotate-12 transition-transform">
                                    <Wrench size={15} />
                                </div>
                                <span className="text-[13px] font-bold tracking-tight">Herramientas</span>
                            </div>
                            <span className="px-2 py-0.5 rounded-full text-[9px] font-mono font-black bg-cyan-400 text-black shadow-sm uppercase">
                                PRO
                            </span>
                        </button>
                    </div>

                    {/* Botón Destacado: Inicio del Día (Flash Studio para Stefy / Asistencia para Ventas) */}
                    <div className="pb-1 px-1">
                        <Link
                            href={isStefyOnly ? "/dashboard/flash" : "/dashboard/asistencia"}
                            className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-[16px] bg-gradient-to-r from-emerald-500/20 via-teal-600/20 to-cyan-600/20 hover:from-emerald-500/30 hover:to-cyan-600/30 border border-emerald-400/40 hover:border-emerald-300 text-white shadow-[0_0_20px_rgba(16,185,129,0.15)] hover:shadow-[0_0_25px_rgba(16,185,129,0.35)] transition-all group cursor-pointer"
                            title={isStefyOnly ? "Inicio del Día: Flash Studio (Edición)" : "Inicio del Día: Registro diario de Asistencia, Números Telefónicos, Publicaciones, Grupos y Estados"}
                        >
                            <div className="flex items-center gap-3">
                                <div className="w-7 h-7 rounded-lg bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-emerald-300 group-hover:scale-110 transition-transform">
                                    <CalendarCheck size={15} />
                                </div>
                                <span className="text-[13px] font-bold tracking-tight">Inicio del Día</span>
                            </div>
                            <span className="px-2 py-0.5 rounded-full text-[9px] font-mono font-black bg-emerald-400 text-black shadow-sm uppercase">
                                {isStefyOnly ? "FLASH" : "METAS"}
                            </span>
                        </Link>
                    </div>
                    
                    {/* Gestión & Finanzas */}
                    {(isAdministrative || rolesList.includes("COORD_ASSISTANT")) && (
                        <>
                            <div className="pt-3 pb-1 px-3.5 text-[11px] font-normal tracking-[0.5px] text-white/40">
                                Gestión & Finanzas
                            </div>
                            <GlassNavItem href="/dashboard/finance" icon={<DollarSign size={18} strokeWidth={1.8} />} label="Finanzas" isActive={pathname.startsWith('/dashboard/finance')} />
                            <GlassNavItem href="/dashboard/marketing" icon={<BarChart3 size={18} strokeWidth={1.8} />} label="Marketing" isActive={pathname.startsWith('/dashboard/marketing')} />
                            <GlassNavItem href="/dashboard/evaluations" icon={<Tag size={18} strokeWidth={1.8} />} label="Beneficios & Metas" isActive={pathname.startsWith('/dashboard/evaluations')} />
                        </>
                    )}
                    <GlassNavItem href="/dashboard/storage" icon={<Database size={18} strokeWidth={1.8} />} label="Nube & Archivos" isActive={pathname.startsWith('/dashboard/storage')} />
                    <GlassNavItem href="/dashboard/documents" icon={<FileText size={18} strokeWidth={1.8} />} label="Documentos" isActive={pathname.startsWith('/dashboard/documents')} />

                    {/* Inteligencia, Sistemas & Super Admin */}
                    <div className="pt-3 pb-1 px-3.5 text-[11px] font-normal tracking-[0.5px] text-white/40">
                        Inteligencia & Sistemas
                    </div>
                    <GlassNavItem href="/dashboard/coach" icon={<BrainCircuit size={18} strokeWidth={1.8} />} label="AI Coach" isActive={pathname.startsWith('/dashboard/coach')} />
                    <GlassNavItem href="/dashboard/academy" icon={<GraduationCap size={18} strokeWidth={1.8} />} label="Academia Atomic" isActive={pathname.startsWith('/dashboard/academy')} />
                    <GlassNavItem href="/dashboard/software" icon={<Cpu size={18} strokeWidth={1.8} />} label="Software & IA" isActive={pathname.startsWith('/dashboard/software')} />
                    <GlassNavItem href="/dashboard/bot-ruta" icon={<Bot size={18} strokeWidth={1.8} />} label="Bot Ruta" isActive={pathname.startsWith('/dashboard/bot-ruta')} />
                    {(isAdministrative || rolesList.includes("COORD_ASSISTANT")) && (
                        <GlassNavItem href="/dashboard/supervision" icon={<ShieldCheck size={18} strokeWidth={1.8} />} label="Supervisión" isActive={pathname.startsWith('/dashboard/supervision')} />
                    )}
                    {(isAdministrative || rolesList.includes("COORD_ASSISTANT")) && (
                        <GlassNavItem href="/dashboard/evaluations" icon={<Users size={18} strokeWidth={1.8} />} label="Asesores RRHH" isActive={pathname.startsWith('/dashboard/evaluations')} />
                    )}
                    {(rolesList.includes("ADMIN") || rolesList.includes("MANAGEMENT")) && (
                        <GlassNavItem href="/dashboard/superadmin" icon={<Shield size={18} strokeWidth={1.8} />} label="Super Admin" isActive={pathname.startsWith('/dashboard/superadmin')} />
                    )}
                </nav>

                {/* ── FOOTER: ACCOUNT & SETTINGS (EXACT QUBE.AI STYLE) ─ */}
                <div className="p-3 border-t border-white/[0.06] bg-black/20 shrink-0 space-y-1">
                    <GlassNavItem
                        href="/dashboard/profile"
                        icon={<User size={18} strokeWidth={1.8} />}
                        label="Account"
                        isActive={pathname === '/dashboard/profile'}
                    />
                    <GlassNavItem
                        href="/dashboard/profile?tab=themes"
                        icon={<Settings size={18} strokeWidth={1.8} />}
                        label="Settings"
                        isActive={pathname.startsWith('/dashboard/profile')}
                    />
                    
                    <Link
                        href="/api/auth/signout"
                        className="flex items-center gap-3.5 h-[44px] w-full px-4 rounded-[14px] text-rose-400/80 hover:text-rose-300 hover:bg-rose-500/10 transition-all text-[14px] font-normal"
                    >
                        <LogOut size={16} strokeWidth={1.8} />
                        <span className="truncate">Cerrar Sesión</span>
                    </Link>
                </div>
            </aside>

            {/* ═══════════════════════════════════════════════════════════
                MAIN CONTENT CANVAS (ADAPTED FOR FLOATING SIDEBAR)
            ═══════════════════════════════════════════════════════════ */}
            <main className={`flex-1 flex flex-col h-full overflow-x-hidden relative z-10 transition-all duration-300 ${isCrmRoute ? 'overflow-hidden lg:pl-0' : `overflow-y-auto ${desktopSidebarCollapsed ? 'lg:pl-0' : 'lg:pl-[306px]'}`}`}>
                
                {/* Modern Glass Navbar Header (integrado directamente en la barra superior de WhatsApp en /crm) */}
                {!isCrmRoute && (
                <header className="erp-shell-header h-16 lg:h-20 bg-transparent flex items-center justify-between px-6 lg:px-10 shrink-0 z-40 relative">
                    <div className="flex items-center gap-4">
                        <button
                            type="button"
                            onClick={() => {
                                if (typeof window !== 'undefined' && window.innerWidth >= 1024) {
                                    setDesktopSidebarCollapsed((prev) => !prev)
                                } else {
                                    setSidebarOpen(!sidebarOpen)
                                }
                            }}
                            className={`p-2.5 bg-white/[0.06] border border-white/[0.1] rounded-2xl text-white/80 hover:text-white hover:bg-white/[0.1] transition-all shadow-lg cursor-pointer ${desktopSidebarCollapsed ? '' : 'lg:hidden'}`}
                            title="Abrir menú lateral"
                            aria-label="Abrir menú lateral"
                        >
                            <Menu size={20} />
                        </button>
                        
                        <div className="hidden sm:flex items-center gap-2.5">
                            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_10px_rgba(52,211,153,0.8)]" />
                            <span className="text-xs font-medium text-white/80 tracking-wide">Ecosistema Atomic ERP</span>
                        </div>

                        <Link 
                            href="/web" 
                            target="_blank"
                            className="hidden md:flex items-center gap-2 px-3.5 py-1.5 bg-white/[0.05] border border-white/[0.08] rounded-xl hover:bg-white/[0.1] text-white/70 hover:text-white transition-all text-xs font-normal"
                        >
                            <ExternalLink size={13} />
                            <span>Visitar Tienda</span>
                        </Link>

                        {/* ── BOTÓN CONEXIONES & LINKS OFICIALES ATOMIC ── */}
                        <button 
                            type="button"
                            onClick={() => setShowConnectionsModal(true)}
                            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-500/10 hover:bg-indigo-500/20 border border-indigo-500/30 text-indigo-300 text-xs font-mono font-bold transition-all cursor-pointer shadow-[0_0_15px_rgba(99,102,241,0.15)]"
                            title="Enlaces y Conexiones Oficiales ATOMIC"
                        >
                            <Link2 size={13} className="text-indigo-400" />
                            <span>Conexiones</span>
                        </button>

                        {/* ── BOTÓN SUICIDE SQUAD WAR ROOM ── */}
                        <button 
                            type="button"
                            onClick={() => {
                                setToolsInitialTab("suicide_squad")
                                setIsToolsModalOpen(true)
                            }}
                            className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-gradient-to-r from-rose-500/25 via-red-600/30 to-amber-500/25 hover:from-rose-500/40 hover:to-amber-500/40 border-2 border-rose-400/70 hover:border-rose-300 text-white text-xs font-mono font-black transition-all cursor-pointer shadow-[0_0_20px_rgba(244,63,94,0.35)] hover:shadow-[0_0_30px_rgba(244,63,94,0.6)] active:scale-95 group"
                            title="Abrir War Room de Suicide Squad (5 Escuadras Virales)"
                        >
                            <div className="w-5 h-5 rounded-lg bg-rose-500 text-black flex items-center justify-center font-black group-hover:scale-110 transition-transform shadow-md">
                                <Flame size={13} className="stroke-[2.5]" />
                            </div>
                            <span className="tracking-wider uppercase font-black text-rose-200 group-hover:text-white">
                                Suicide Squad
                            </span>
                            <span className="text-[9px] px-1.5 py-0.2 rounded-full bg-rose-500 text-black font-black uppercase shadow-sm">
                                5 SQUADS
                            </span>
                        </button>

                        {/* ── BOTÓN MAESTRO DE RUTA DEL DÍA (PLAN DIARIO & METAS) ── */}
                        <button 
                            type="button"
                            onClick={() => {
                                if (isStefyOnly) {
                                    router.push("/dashboard/flash")
                                } else {
                                    setToolsInitialTab("ruta_del_dia")
                                    setIsToolsModalOpen(true)
                                }
                            }}
                            className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-gradient-to-r from-emerald-500/25 via-teal-600/30 to-cyan-600/25 hover:from-emerald-500/40 hover:to-cyan-600/40 border-2 border-emerald-400/60 hover:border-emerald-300 text-white text-xs font-mono font-black transition-all cursor-pointer shadow-[0_0_20px_rgba(16,185,129,0.35)] hover:shadow-[0_0_30px_rgba(16,185,129,0.6)] active:scale-95 group"
                            title="Ruta del Día: Plan de Trabajo, Actividades y Metas"
                        >
                            <div className="w-5 h-5 rounded-lg bg-emerald-400 text-black flex items-center justify-center font-black group-hover:scale-110 transition-transform shadow-md">
                                <CalendarCheck size={13} className="stroke-[2.5]" />
                            </div>
                            <span className="tracking-wider uppercase font-black text-emerald-200 group-hover:text-white">
                                Ruta Día
                            </span>
                            <span className="text-[9px] px-1.5 py-0.2 rounded-full bg-emerald-400 text-black font-black uppercase shadow-sm">
                                HOY
                            </span>
                        </button>

                        {/* ── BOTÓN MAESTRO DE HERRAMIENTAS (PRO CUADRÍCULA) ── */}
                        <button 
                            type="button"
                            onClick={() => {
                                setToolsInitialTab("grid")
                                setIsToolsModalOpen(true)
                            }}
                            className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-cyan-500/25 via-indigo-600/30 to-purple-600/25 hover:from-cyan-500/40 hover:to-purple-600/40 border-2 border-cyan-400/60 hover:border-cyan-300 text-white text-xs font-mono font-black transition-all cursor-pointer shadow-[0_0_20px_rgba(6,182,212,0.35)] hover:shadow-[0_0_30px_rgba(6,182,212,0.6)] active:scale-95 group"
                            title="Abrir Centro de Herramientas Operacionales (13 Herramientas)"
                        >
                            <div className="w-5 h-5 rounded-lg bg-cyan-400 text-black flex items-center justify-center font-black group-hover:rotate-12 transition-transform shadow-md">
                                <Wrench size={13} className="stroke-[2.5]" />
                            </div>
                            <span className="tracking-wider uppercase font-black text-cyan-200 group-hover:text-white">
                                Herramientas
                            </span>
                            <span className="text-[9px] px-1.5 py-0.2 rounded-full bg-cyan-400 text-black font-black uppercase shadow-sm">
                                13 PRO
                            </span>
                        </button>
                    </div>
                    
                    <div className="flex items-center gap-3 sm:gap-4">
                        
                        {/* ── RECUADRO FIJO DE INSIGNIA DE ROL & ESTADÍSTICAS PERSONALES ── */}
                        <div className="relative">
                            <button
                                type="button"
                                onClick={() => setShowRoleStats(!showRoleStats)}
                                className="flex items-center gap-2 px-3 py-1.5 rounded-2xl bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 transition-all cursor-pointer shadow-[0_0_15px_rgba(6,182,212,0.15)]"
                                title="Ver roles activos y métricas del perfil"
                            >
                                <div className="flex items-center gap-1.5">
                                    <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                                    <span className="text-[11px] font-mono font-black uppercase tracking-wider text-cyan-300">
                                        {primaryRole === "SALESPERSON" ? "VENDEDOR" : primaryRole}
                                    </span>
                                    {rolesList.length > 1 && (
                                        <span className="text-[9px] font-bold px-1.5 py-0.2 rounded-full bg-cyan-400 text-black">
                                            +{rolesList.length - 1}
                                        </span>
                                    )}
                                </div>
                                <ChevronDown size={13} className="text-cyan-400" />
                            </button>

                            {/* Dropdown de Métricas y Roles */}
                            {showRoleStats && (
                                <div className="absolute right-0 top-full mt-2 w-72 p-4 rounded-3xl bg-[#0c0f1d]/95 border border-cyan-500/30 shadow-2xl backdrop-blur-xl z-50 space-y-3 animate-in fade-in zoom-in-95 duration-150">
                                    <div className="border-b border-slate-800 pb-2.5">
                                        <span className="text-[10px] font-mono font-bold uppercase text-slate-400">Roles Asignados</span>
                                        <div className="flex flex-wrap gap-1 mt-1.5">
                                            {rolesList.map((r: string) => (
                                                <span key={r} className="px-2 py-0.5 rounded-lg bg-cyan-950/80 border border-cyan-500/30 text-cyan-300 text-[10px] font-bold">
                                                    {r === "SALESPERSON" ? "VENDEDOR" : r}
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                    <div>
                                        <span className="text-[10px] font-mono font-bold uppercase text-slate-400">Estadísticas del Perfil</span>
                                        <div className="grid grid-cols-2 gap-2 mt-1.5 text-xs">
                                            <div className="p-2.5 rounded-2xl bg-slate-950/90 border border-slate-800">
                                                <span className="text-[9px] text-slate-500 block uppercase font-bold">Clientes</span>
                                                <span className="font-bold text-white text-sm">{userStats.clientsCount}</span>
                                            </div>
                                            <div className="p-2.5 rounded-2xl bg-slate-950/90 border border-slate-800">
                                                <span className="text-[9px] text-slate-500 block uppercase font-bold">Ventas Hechas</span>
                                                <span className="font-bold text-emerald-400 text-sm">${userStats.salesAmount}</span>
                                            </div>
                                            <div className="p-2.5 rounded-2xl bg-slate-950/90 border border-slate-800">
                                                <span className="text-[9px] text-slate-500 block uppercase font-bold">Proformas</span>
                                                <span className="font-bold text-cyan-400 text-sm">{userStats.quotesCount}</span>
                                            </div>
                                            <div className="p-2.5 rounded-2xl bg-slate-950/90 border border-slate-800">
                                                <span className="text-[9px] text-slate-500 block uppercase font-bold">Comisiones</span>
                                                <span className="font-bold text-indigo-400 text-sm">${userStats.commissionsAmount}</span>
                                            </div>
                                        </div>
                                    </div>
                                    
                                    <div className="pt-2 border-t border-slate-800/80 text-center">
                                        <Link 
                                            href="/dashboard/profile" 
                                            onClick={() => setShowRoleStats(false)}
                                            className="text-[10px] text-cyan-400 hover:text-cyan-300 font-bold uppercase tracking-wider"
                                        >
                                            Ver Perfil Completo &rarr;
                                        </Link>
                                    </div>
                                </div>
                            )}
                        </div>

                        <div className="flex items-center gap-3 pr-2 sm:pr-4 border-r border-white/[0.08]">
                            {isAdministrative && (
                                <Link
                                    href="/dashboard/supervision/telemetria"
                                    title="Centro de Telemetría, Píxel y Reporte Inteligente (Supervisión)"
                                    className={`flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-bold transition-all ${
                                        pathname.startsWith("/dashboard/supervision/telemetria")
                                            ? "bg-cyan-500/25 border-cyan-400 text-cyan-200 shadow-[0_0_15px_rgba(6,182,212,0.35)]"
                                            : "bg-white/[0.05] border-white/[0.1] text-cyan-300 hover:bg-cyan-500/15 hover:border-cyan-400/50"
                                    }`}
                                >
                                    <Activity size={15} className="animate-pulse text-emerald-400" />
                                    <span className="hidden md:inline">Telemetría</span>
                                </Link>
                            )}
                            <NotificationBell />
                        </div>
                        
                        {/* User pill */}
                        <Link href="/dashboard/profile" className="flex items-center gap-3 p-1 rounded-full bg-white/[0.05] border border-white/[0.08] hover:bg-white/[0.1] transition-all pr-3.5">
                            <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-white/90 overflow-hidden text-xs font-bold">
                                {(session?.user as any)?.profilePicture ? (
                                    <img src={(session?.user as any).profilePicture} alt="P" className="w-full h-full object-cover" />
                                ) : (
                                    session.user?.name?.[0]?.toUpperCase() || "A"
                                )}
                            </div>
                            <div className="hidden sm:flex flex-col text-left leading-none">
                                <span className="text-xs font-medium text-white/90 truncate max-w-[120px]">{session.user?.name}</span>
                                <span className="text-[10px] text-cyan-400/80 mt-0.5">{primaryRole}</span>
                            </div>
                        </Link>
                    </div>
                </header>
                )}

                {/* Dashboard Page View */}
                <div className={`flex-1 relative z-0 ${isCrmRoute ? 'overflow-hidden h-full' : 'overflow-y-auto'}`}>
                    <div className={isCrmRoute ? 'w-full h-full p-0' : 'mx-auto max-w-[1700px] p-4 lg:p-8 min-h-full'}>
                        {children}
                    </div>
                </div>
            </main>

            {/* Mobile Bottom Dock (oculto en CRM para dejar la barra de escritura libre y full-height) */}
            {!isCrmRoute && <MobileBottomDock />}

            {/* Central Tools Modal Hub */}
            <ToolsModal
                isOpen={isToolsModalOpen}
                onClose={() => setIsToolsModalOpen(false)}
                initialTab={toolsInitialTab}
            />

            {/* Modal: Enlaces & Conexiones Oficiales ATOMIC */}
            {showConnectionsModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
                    <div className="w-full max-w-lg bg-[#090d1e] border border-indigo-500/40 rounded-3xl p-6 shadow-2xl space-y-4 text-white">
                        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                            <div className="flex items-center gap-2.5">
                                <div className="w-8 h-8 rounded-xl bg-indigo-500/20 border border-indigo-500/40 flex items-center justify-center text-indigo-300">
                                    <Link2 size={16} />
                                </div>
                                <div>
                                    <h4 className="font-bold text-sm text-white">Conexiones & Enlaces Oficiales ATOMIC</h4>
                                    <p className="text-[10px] text-slate-400 font-mono">Ecosistema público, redes y recursos corporativos</p>
                                </div>
                            </div>
                            <button onClick={() => setShowConnectionsModal(false)} className="text-slate-400 hover:text-white p-1">✕</button>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs font-mono">
                            <a
                                href="/web"
                                target="_blank"
                                className="p-3 rounded-2xl bg-slate-950 border border-slate-800 hover:border-cyan-500/50 flex items-center justify-between transition-all group"
                            >
                                <span className="text-white group-hover:text-cyan-300">Catálogo Web Oficial</span>
                                <ExternalLink size={13} className="text-slate-500 group-hover:text-cyan-400" />
                            </a>

                            <a
                                href="/shop"
                                target="_blank"
                                className="p-3 rounded-2xl bg-slate-950 border border-slate-800 hover:border-cyan-500/50 flex items-center justify-between transition-all group"
                            >
                                <span className="text-white group-hover:text-cyan-300">Tienda E-Commerce</span>
                                <ExternalLink size={13} className="text-slate-500 group-hover:text-cyan-400" />
                            </a>

                            <a
                                href="https://wa.me/593963226319"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-3 rounded-2xl bg-slate-950 border border-slate-800 hover:border-emerald-500/50 flex items-center justify-between transition-all group"
                            >
                                <span className="text-white group-hover:text-emerald-300">WhatsApp Principal (096 322 6319)</span>
                                <ExternalLink size={13} className="text-slate-500 group-hover:text-emerald-400" />
                            </a>

                            <a
                                href="https://wa.me/593969043453"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-3 rounded-2xl bg-slate-950 border border-slate-800 hover:border-cyan-500/50 flex items-center justify-between transition-all group"
                            >
                                <span className="text-white group-hover:text-cyan-300">Asesoramiento Humano (096 904 3453)</span>
                                <ExternalLink size={13} className="text-slate-500 group-hover:text-cyan-400" />
                            </a>

                            <a
                                href="/contrataciones"
                                target="_blank"
                                className="p-3 rounded-2xl bg-slate-950 border border-slate-800 hover:border-purple-500/50 flex items-center justify-between transition-all group"
                            >
                                <span className="text-white group-hover:text-purple-300">Ecosistema ATOMIC</span>
                                <ExternalLink size={13} className="text-slate-500 group-hover:text-purple-400" />
                            </a>

                            <a
                                href="/dashboard/academy"
                                className="p-3 rounded-2xl bg-slate-950 border border-slate-800 hover:border-amber-500/50 flex items-center justify-between transition-all group"
                            >
                                <span className="text-white group-hover:text-amber-300">Academia & Capacitación</span>
                                <ExternalLink size={13} className="text-slate-500 group-hover:text-amber-400" />
                            </a>

                            <a
                                href="/recursos"
                                target="_blank"
                                className="p-3 rounded-2xl bg-slate-950 border border-slate-800 hover:border-cyan-500/50 flex items-center justify-between transition-all group"
                            >
                                <span className="text-white group-hover:text-cyan-300">Fichas & Recursos</span>
                                <ExternalLink size={13} className="text-slate-500 group-hover:text-cyan-400" />
                            </a>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

// ─────────────────────────────────────────────────────────────────────────────
// EXACT QUBE.AI STYLE GLASS NAV ITEM
// ─────────────────────────────────────────────────────────────────────────────
function GlassNavItem({
    href,
    icon,
    label,
    isActive
}: {
    href: string
    icon: React.ReactNode
    label: string
    isActive?: boolean
}) {
    return (
        <Link
            href={href}
            aria-current={isActive ? "page" : undefined}
            className={`
                relative flex items-center gap-3.5 h-[46px] w-full px-4 rounded-[14px]
                font-sans text-[15px] font-normal leading-none tracking-normal
                transition-all duration-200 group
                ${isActive 
                    ? 'bg-white/[0.12] text-white shadow-[inset_0_1px_1px_rgba(255,255,255,0.15)] backdrop-blur-md' 
                    : 'text-white/85 hover:text-white hover:bg-white/[0.06]'}
            `}
        >
            {/* Left Icon */}
            <span 
                className={`transition-colors shrink-0 ${isActive ? 'theme-text' : 'text-white/80 group-hover:text-white'}`}
                style={isActive ? { color: 'var(--theme-primary)' } : {}}
            >
                {icon}
            </span>
            
            {/* Label */}
            <span className="truncate flex-1 text-left">
                {label}
            </span>

            {/* Active Subtle Indicator */}
            {isActive && (
                <span 
                    className="w-1.5 h-1.5 rounded-full shrink-0 theme-dot" 
                    style={{ backgroundColor: 'var(--theme-primary)', boxShadow: '0 0 10px var(--theme-glow)' }}
                />
            )}
        </Link>
    )
}
