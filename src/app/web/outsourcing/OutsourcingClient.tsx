"use client"

import React, { useMemo, useState } from "react"
import Link from "next/link"
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Code2,
  Compass,
  Copy,
  Database,
  ExternalLink,
  Film,
  Layers,
  MessageSquare,
  PhoneCall,
  Plus,
  ShieldCheck,
  Sparkles,
  Users,
  Zap,
} from "lucide-react"
import PermanentSocialBar from "@/components/PermanentSocialBar"
import {
  ENGAGEMENT_MODALITIES,
  OUTSOURCING_ADVANTAGES,
  OUTSOURCING_PROCESS,
  OUTSOURCING_SERVICES,
  buildOutsourcingWhatsappUrl,
  type OutsourcingServiceItem,
} from "@/lib/outsourcingData"

const SERVICE_ICONS: Record<string, React.ReactNode> = {
  "edicion-multimedia": <Film size={18} />,
  "gestion-erp": <Database size={18} />,
  "desarrollo-web": <Code2 size={18} />,
  "recursos-humanos": <Users size={18} />,
  coordinacion: <Compass size={18} />,
}

const ACCENT_STYLES: Record<
  OutsourcingServiceItem["accent"],
  {
    badge: string
    border: string
    iconBg: string
    pillActive: string
    buttonSelected: string
  }
> = {
  rose: {
    badge: "bg-rose-500/15 text-rose-300 border-rose-500/35",
    border: "border-rose-500/30 hover:border-rose-400/70",
    iconBg: "bg-rose-500/15 text-rose-300 border-rose-500/30",
    pillActive: "bg-rose-600 text-white border-rose-500 shadow-lg shadow-rose-600/25",
    buttonSelected: "bg-rose-600 hover:bg-rose-500 text-white border-rose-500",
  },
  blue: {
    badge: "bg-blue-500/15 text-blue-300 border-blue-500/35",
    border: "border-blue-500/30 hover:border-blue-400/70",
    iconBg: "bg-blue-500/15 text-blue-300 border-blue-500/30",
    pillActive: "bg-blue-600 text-white border-blue-500 shadow-lg shadow-blue-600/25",
    buttonSelected: "bg-blue-600 hover:bg-blue-500 text-white border-blue-500",
  },
  cyan: {
    badge: "bg-cyan-500/15 text-cyan-300 border-cyan-500/35",
    border: "border-cyan-500/30 hover:border-cyan-400/70",
    iconBg: "bg-cyan-500/15 text-cyan-300 border-cyan-500/30",
    pillActive: "bg-cyan-600 text-white border-cyan-500 shadow-lg shadow-cyan-600/25",
    buttonSelected: "bg-cyan-600 hover:bg-cyan-500 text-white border-cyan-500",
  },
  amber: {
    badge: "bg-amber-500/15 text-amber-300 border-amber-500/35",
    border: "border-amber-500/30 hover:border-amber-400/70",
    iconBg: "bg-amber-500/15 text-amber-300 border-amber-500/30",
    pillActive: "bg-amber-600 text-white border-amber-500 shadow-lg shadow-amber-600/25",
    buttonSelected: "bg-amber-600 hover:bg-amber-500 text-white border-amber-500",
  },
  emerald: {
    badge: "bg-emerald-500/15 text-emerald-300 border-emerald-500/35",
    border: "border-emerald-500/30 hover:border-emerald-400/70",
    iconBg: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
    pillActive: "bg-emerald-600 text-white border-emerald-500 shadow-lg shadow-emerald-600/25",
    buttonSelected: "bg-emerald-600 hover:bg-emerald-500 text-white border-emerald-500",
  },
}

export default function OutsourcingClient() {
  const [activeAreaFilter, setActiveAreaFilter] = useState<string>("all")
  const [selectedServices, setSelectedServices] = useState<string[]>([
    "edicion-multimedia",
    "gestion-erp",
  ])
  const [selectedModality, setSelectedModality] = useState<string>("mensual-flexible")
  const [companyName, setCompanyName] = useState("")
  const [requirementNotes, setRequirementNotes] = useState("")
  const [copiedBrief, setCopiedBrief] = useState(false)

  const visibleServices = useMemo(() => {
    if (activeAreaFilter === "all") return OUTSOURCING_SERVICES
    return OUTSOURCING_SERVICES.filter((s) => s.id === activeAreaFilter)
  }, [activeAreaFilter])

  const toggleServiceSelection = (id: string) => {
    setSelectedServices((prev) => {
      if (prev.includes(id)) {
        return prev.length > 1 ? prev.filter((item) => item !== id) : prev
      }
      return [...prev, id]
    })
  }

  const modalityObj =
    ENGAGEMENT_MODALITIES.find((m) => m.id === selectedModality) || ENGAGEMENT_MODALITIES[1]

  const chosenServiceItems = OUTSOURCING_SERVICES.filter((s) =>
    selectedServices.includes(s.id)
  )

  const whatsappSummaryText = useMemo(() => {
    const areasText = chosenServiceItems.map((s) => `• ${s.title}`).join("\n")
    const empresaLine = companyName.trim() ? `Empresa / Negocio: ${companyName.trim()}\n` : ""
    const notaLine = requirementNotes.trim()
      ? `Detalle adicional: ${requirementNotes.trim()}\n`
      : ""

    return (
      `Hola ATOMIC! Vi la pestaña de Servicio Outsourcing en la web y deseo cotizar un esquema externo para mi empresa.\n\n` +
      `${empresaLine}` +
      `Modalidad: ${modalityObj.title}\n` +
      `Áreas de interés:\n${areasText}\n` +
      `${notaLine}\n` +
      `¿Podemos coordinar una breve llamada para definir alcance y tiempos de arranque?`
    )
  }, [chosenServiceItems, companyName, modalityObj.title, requirementNotes])

  const handleCopyBrief = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(whatsappSummaryText)
      setCopiedBrief(true)
      setTimeout(() => setCopiedBrief(false), 2200)
    }
  }

  return (
    <div className="min-h-screen bg-[#05070e] text-slate-100 font-sans selection:bg-indigo-500/30 overflow-x-hidden pb-20">
      {/* Ambient Background */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-12%] left-[-8%] w-[50%] h-[50%] rounded-full bg-indigo-600/12 blur-[180px]" />
        <div className="absolute top-[30%] right-[-10%] w-[48%] h-[48%] rounded-full bg-cyan-600/10 blur-[180px]" />
        <div className="absolute bottom-[-12%] left-[25%] w-[45%] h-[45%] rounded-full bg-blue-600/10 blur-[170px]" />
      </div>

      {/* Sticky Header */}
      <header className="sticky top-0 z-40 bg-[#05070e]/90 backdrop-blur-xl border-b border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <Link
              href="/web"
              className="flex items-center gap-1.5 text-xs font-bold text-slate-300 hover:text-white transition-colors py-1.5 px-3 rounded-full bg-slate-900 border border-slate-800 shrink-0"
            >
              <ArrowLeft size={14} />
              <span>Tienda Web</span>
            </Link>
            <div className="h-4 w-[1px] bg-slate-800 hidden sm:block" />
            <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-indigo-300 truncate hidden md:inline">
              ATOMIC OUTSOURCING • 5 ÁREAS OPERATIVAS ACTIVAS
            </span>
          </div>

          <nav className="hidden lg:flex items-center gap-5 text-xs font-bold text-slate-300">
            <a href="#areas" className="hover:text-white transition-colors">
              5 Servicios Activos
            </a>
            <a href="#ventajas" className="hover:text-white transition-colors">
              Por Qué Externalizar
            </a>
            <a href="#armar-servicio" className="hover:text-white transition-colors">
              Armar Servicio
            </a>
            <a href="#proceso" className="hover:text-white transition-colors">
              Cómo Arrancamos
            </a>
          </nav>

          <a
            href={buildOutsourcingWhatsappUrl(whatsappSummaryText)}
            target="_blank"
            rel="noreferrer"
            className="px-4 py-2 rounded-full bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-600 hover:brightness-110 text-white font-black text-xs uppercase tracking-wider flex items-center gap-2 shadow-lg shadow-indigo-600/25 shrink-0"
          >
            <MessageSquare size={14} />
            <span className="hidden sm:inline">Cotizar Outsourcing</span>
            <span className="sm:hidden">Cotizar</span>
          </a>
        </div>
      </header>

      <main className="relative z-10">
        {/* HERO SECTION */}
        <section className="pt-12 sm:pt-20 pb-12 px-4 sm:px-6 max-w-7xl mx-auto text-center">
          <div className="max-w-4xl mx-auto space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/35 text-indigo-300 text-xs font-mono font-bold uppercase tracking-widest">
              <Briefcase size={14} className="text-indigo-400" />
              <span>DIVISIÓN INDEPENDIENTE · SERVICIO DE OUTSOURCING B2B</span>
            </div>

            <h1 className="text-3xl sm:text-5xl md:text-6xl font-black text-white tracking-tight leading-[1.08]">
              Servicio de{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-cyan-300 to-emerald-400">
                Outsourcing Corporativo
              </span>{" "}
              Listo para Operar
            </h1>

            <p className="text-slate-300 text-sm sm:text-lg max-w-3xl mx-auto leading-relaxed">
              Delega áreas críticas de tu negocio a células que ya ejecutamos todos los días en producción:{" "}
              <strong className="text-white">
                Edición y Multimedia, Gestión ERP, Desarrollo Web, Recursos Humanos y Coordinación
              </strong>
              . Sin curvas largas de aprendizaje ni desgaste administrativo interno.
            </p>

            {/* Quick 5-Service Pills */}
            <div className="flex flex-wrap justify-center gap-2 pt-2">
              {OUTSOURCING_SERVICES.map((service) => (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => {
                    setActiveAreaFilter(service.id)
                    document.getElementById("areas")?.scrollIntoView({ behavior: "smooth" })
                  }}
                  className="px-3.5 py-2 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-slate-700/80 hover:border-indigo-400/60 text-xs font-bold text-slate-200 flex items-center gap-2 transition-all cursor-pointer"
                >
                  <span className="text-indigo-400">{SERVICE_ICONS[service.id]}</span>
                  <span>{service.title}</span>
                </button>
              ))}
            </div>

            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="#armar-servicio"
                className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-600 hover:brightness-110 text-white font-black text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-2.5 shadow-xl shadow-indigo-600/25"
              >
                <Layers size={17} />
                <span>Armar Mi Célula de Outsourcing</span>
                <ArrowRight size={16} />
              </a>

              <a
                href="#areas"
                className="w-full sm:w-auto px-7 py-4 rounded-2xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 font-bold text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-2 transition-colors"
              >
                <Sparkles size={16} className="text-cyan-400" />
                <span>Explorar las 5 Áreas Actuales</span>
              </a>
            </div>
          </div>
        </section>

        {/* METRICS / TRUST STRIP */}
        <section className="px-4 sm:px-6 max-w-7xl mx-auto pb-14">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 p-6 rounded-3xl bg-slate-900/50 border border-slate-800 backdrop-blur-md">
            <div className="space-y-1">
              <div className="text-2xl sm:text-3xl font-black text-white">5 Áreas</div>
              <div className="text-[11px] font-mono uppercase tracking-wider font-bold text-indigo-400">
                Operando Hoy Mismo
              </div>
              <p className="text-xs text-slate-400">
                Multimedia, ERP, Desarrollo Web, RR.HH. y Coordinación.
              </p>
            </div>
            <div className="space-y-1">
              <div className="text-2xl sm:text-3xl font-black text-white">100%</div>
              <div className="text-[11px] font-mono uppercase tracking-wider font-bold text-cyan-400">
                Enfoque en Entregables
              </div>
              <p className="text-xs text-slate-400">
                Metas semanales medibles en lugar de horas muertas.
              </p>
            </div>
            <div className="space-y-1">
              <div className="text-2xl sm:text-3xl font-black text-white">SRI + IA</div>
              <div className="text-[11px] font-mono uppercase tracking-wider font-bold text-emerald-400">
                Herramientas Propias
              </div>
              <p className="text-xs text-slate-400">
                Flujos probados en Softres, Next.js, WhatsApp y Studio.
              </p>
            </div>
            <div className="space-y-1">
              <div className="text-2xl sm:text-3xl font-black text-white">Modular</div>
              <div className="text-[11px] font-mono uppercase tracking-wider font-bold text-amber-400">
                Escala Sin Rigidez
              </div>
              <p className="text-xs text-slate-400">
                Contrata 1 área puntual o combina varias bajo un solo mando.
              </p>
            </div>
          </div>
        </section>

        {/* 5 ACTIVE OUTSOURCING AREAS */}
        <section id="areas" className="px-4 sm:px-6 max-w-7xl mx-auto pb-16 space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-cyan-400">
                PORTAFOLIO ACTUAL EN PRODUCCIÓN
              </span>
              <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
                Servicios de Outsourcing Que Ofrecemos Actualmente
              </h2>
              <p className="text-xs sm:text-sm text-slate-400">
                Cada línea cuenta con procesos reales ya implementados dentro del ecosistema ATOMIC. Filtra por área o agrégalas directo a tu cotización.
              </p>
            </div>

            {/* Interactive Filter Tabs */}
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setActiveAreaFilter("all")}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                  activeAreaFilter === "all"
                    ? "bg-white text-slate-950 border-white shadow"
                    : "bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-600"
                }`}
              >
                Todas (5)
              </button>
              {OUTSOURCING_SERVICES.map((service) => {
                const isActive = activeAreaFilter === service.id
                return (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => setActiveAreaFilter(service.id)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                      isActive
                        ? ACCENT_STYLES[service.accent].pillActive
                        : "bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-600"
                    }`}
                  >
                    {service.shortTitle}
                  </button>
                )
              })}
            </div>
          </div>

          <div className="space-y-6">
            {visibleServices.map((service) => {
              const accent = ACCENT_STYLES[service.accent]
              const isSelected = selectedServices.includes(service.id)

              return (
                <article
                  key={service.id}
                  id={service.slug}
                  className={`rounded-3xl bg-slate-950/85 border ${accent.border} p-5 sm:p-7 transition-all shadow-2xl`}
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                    {/* Left Visual Column */}
                    <div className="lg:col-span-4 flex flex-col justify-between gap-4">
                      <div className="relative h-52 sm:h-60 lg:h-full min-h-[210px] rounded-2xl overflow-hidden border border-slate-800 bg-slate-900">
                        <img
                          src={service.image}
                          alt={service.title}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent" />
                        <div className="absolute top-3 left-3 flex items-center gap-2">
                          <span className="px-2.5 py-1 rounded-lg bg-slate-950/90 border border-white/15 text-[11px] font-mono font-black text-white">
                            #{service.order}
                          </span>
                          <span
                            className={`px-2.5 py-1 rounded-lg border text-[10px] font-mono font-bold uppercase tracking-wider ${accent.badge}`}
                          >
                            {service.divisionTag}
                          </span>
                        </div>
                        <div className="absolute bottom-3 left-3 right-3">
                          <p className="text-[11px] text-slate-300 font-medium leading-snug">
                            <strong className="text-white">Ideal para:</strong> {service.idealFor}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Right Detailed Content */}
                    <div className="lg:col-span-8 flex flex-col justify-between gap-5">
                      <div className="space-y-4">
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div className="flex items-center gap-3">
                            <div
                              className={`w-10 h-10 rounded-2xl border flex items-center justify-center shrink-0 ${accent.iconBg}`}
                            >
                              {SERVICE_ICONS[service.id]}
                            </div>
                            <div>
                              <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                                {service.title}
                              </h3>
                              <p className="text-xs sm:text-sm font-medium text-slate-300">
                                {service.tagline}
                              </p>
                            </div>
                          </div>
                        </div>

                        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                          {service.description}
                        </p>

                        {/* Deliverables + Stack */}
                        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 pt-1">
                          <div className="md:col-span-8 rounded-2xl bg-slate-900/70 border border-slate-800 p-4 space-y-2.5">
                            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-400 block">
                              QUÉ EJECUTAMOS EN ESTA ÁREA
                            </span>
                            <ul className="space-y-2">
                              {service.deliverables.map((item, idx) => (
                                <li
                                  key={idx}
                                  className="flex items-start gap-2 text-xs text-slate-200 leading-relaxed"
                                >
                                  <CheckCircle2
                                    size={14}
                                    className="text-emerald-400 shrink-0 mt-0.5"
                                  />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="md:col-span-4 rounded-2xl bg-slate-900/50 border border-slate-800 p-4 flex flex-col justify-between gap-3">
                            <div className="space-y-2">
                              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-400 block">
                                HERRAMIENTAS & ENFOQUE
                              </span>
                              <div className="flex flex-wrap gap-1.5">
                                {service.toolsAndStack.map((tool) => (
                                  <span
                                    key={tool}
                                    className="px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-800 text-[11px] font-semibold text-slate-300"
                                  >
                                    {tool}
                                  </span>
                                ))}
                              </div>
                            </div>

                            <Link
                              href={service.relatedHref}
                              className="inline-flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-[11px] font-bold text-slate-200 transition-colors"
                            >
                              <span>{service.relatedLabel}</span>
                              <ExternalLink size={12} className="shrink-0 text-slate-400" />
                            </Link>
                          </div>
                        </div>
                      </div>

                      {/* Card Footer Actions */}
                      <div className="pt-3 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-3">
                        <button
                          type="button"
                          onClick={() => toggleServiceSelection(service.id)}
                          className={`px-4 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider border flex items-center gap-2 transition-all cursor-pointer ${
                            isSelected
                              ? accent.buttonSelected
                              : "bg-slate-900 hover:bg-slate-800 text-slate-200 border-slate-700"
                          }`}
                        >
                          {isSelected ? <Check size={14} /> : <Plus size={14} />}
                          <span>
                            {isSelected
                              ? "Incluido en Mi Solicitud"
                              : "Incluir en Mi Cotización"}
                          </span>
                        </button>

                        <a
                          href={buildOutsourcingWhatsappUrl(
                            `Hola ATOMIC! Me interesa tercerizar el área de ${service.title}. Deseo conocer disponibilidad, alcance y cotización.`
                          )}
                          target="_blank"
                          rel="noreferrer"
                          className="px-4 py-2.5 rounded-xl bg-emerald-600/15 hover:bg-emerald-600/25 border border-emerald-500/35 text-emerald-300 text-xs font-bold flex items-center gap-2 transition-colors"
                        >
                          <MessageSquare size={14} />
                          <span>Consultar solo {service.shortTitle}</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </section>

        {/* WHY OUTSOURCE WITH ATOMIC */}
        <section id="ventajas" className="px-4 sm:px-6 max-w-7xl mx-auto pb-16">
          <div className="rounded-3xl bg-gradient-to-br from-slate-900/90 via-[#090d1a] to-slate-950 border border-slate-800 p-6 sm:p-10 space-y-8">
            <div className="max-w-3xl space-y-2">
              <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-emerald-400">
                MODELO OPERATIVO B2B
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-white">
                Por Qué Trabajar Estas 5 Áreas en Outsourcing con ATOMIC
              </h2>
              <p className="text-xs sm:text-sm text-slate-400">
                No subcontratas freelancers aislados sin respaldo: integras un equipo que ya combina multimedia, ingeniería ERP/web, filtro de talento y coordinación diaria bajo métricas claras.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {OUTSOURCING_ADVANTAGES.map((adv, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-2xl bg-slate-950/70 border border-slate-800 space-y-2.5"
                >
                  <div className="w-8 h-8 rounded-xl bg-indigo-500/15 border border-indigo-500/30 flex items-center justify-center text-indigo-300">
                    <ShieldCheck size={16} />
                  </div>
                  <h3 className="text-sm font-black text-white">{adv.title}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">{adv.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* INTERACTIVE OUTSOURCING BUILDER */}
        <section id="armar-servicio" className="px-4 sm:px-6 max-w-7xl mx-auto pb-16">
          <div className="rounded-3xl bg-slate-950 border border-indigo-500/35 p-6 sm:p-9 shadow-2xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left Configuration */}
              <div className="lg:col-span-7 space-y-6">
                <div className="space-y-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/15 border border-indigo-500/30 text-indigo-300 text-[10px] font-mono font-bold uppercase tracking-widest">
                    <Zap size={12} /> CONFIGURADOR INMEDIATO DE OUTSOURCING
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-black text-white">
                    Selecciona Qué Áreas Quieres Delegar Hoy
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-400">
                    Marca una o varias de nuestras 5 líneas activas y la modalidad que mejor encaje con tu operación.
                  </p>
                </div>

                {/* 1. Areas checkboxes */}
                <div className="space-y-2.5">
                  <label className="text-xs font-mono font-bold uppercase tracking-wider text-slate-300 block">
                    1. Áreas Activas Disponibles
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {OUTSOURCING_SERVICES.map((service) => {
                      const active = selectedServices.includes(service.id)
                      return (
                        <button
                          key={service.id}
                          type="button"
                          onClick={() => toggleServiceSelection(service.id)}
                          className={`p-3.5 rounded-2xl border text-left transition-all flex items-start gap-3 cursor-pointer ${
                            active
                              ? "bg-indigo-600/20 border-indigo-400 text-white shadow-md shadow-indigo-500/10"
                              : "bg-slate-900/70 border-slate-800 text-slate-300 hover:border-slate-600"
                          }`}
                        >
                          <div
                            className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 mt-0.5 ${
                              active
                                ? "bg-indigo-500 border-indigo-400 text-white"
                                : "border-slate-600 bg-slate-950"
                            }`}
                          >
                            {active && <Check size={13} />}
                          </div>
                          <div className="min-w-0">
                            <div className="text-xs font-black text-white">
                              {service.title}
                            </div>
                            <div className="text-[11px] text-slate-400 truncate">
                              {service.divisionTag}
                            </div>
                          </div>
                        </button>
                      )
                    })}
                  </div>
                </div>

                {/* 2. Modalidad */}
                <div className="space-y-2.5">
                  <label className="text-xs font-mono font-bold uppercase tracking-wider text-slate-300 block">
                    2. Modalidad de Trabajo
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {ENGAGEMENT_MODALITIES.map((mod) => {
                      const active = selectedModality === mod.id
                      return (
                        <button
                          key={mod.id}
                          type="button"
                          onClick={() => setSelectedModality(mod.id)}
                          className={`p-3.5 rounded-2xl border text-left transition-all space-y-1 cursor-pointer ${
                            active
                              ? "bg-cyan-500/15 border-cyan-400 text-white"
                              : "bg-slate-900/70 border-slate-800 text-slate-300 hover:border-slate-600"
                          }`}
                        >
                          <span className="text-[9px] font-mono font-bold uppercase px-2 py-0.5 rounded bg-slate-950 border border-slate-700 text-cyan-300 inline-block">
                            {mod.badge}
                          </span>
                          <div className="text-xs font-black text-white pt-1">{mod.title}</div>
                          <p className="text-[11px] text-slate-400 leading-snug">{mod.subtitle}</p>
                        </button>
                      )
                    })}
                  </div>
                </div>

                {/* 3. Optional Context */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-400 block mb-1.5">
                      Empresa o Marca (opcional)
                    </label>
                    <input
                      type="text"
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      placeholder="Ej. Constructora / Distribuidora..."
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 focus:border-indigo-400 text-xs text-white placeholder:text-slate-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-400 block mb-1.5">
                      Objetivo o Volumen Mensual (opcional)
                    </label>
                    <input
                      type="text"
                      value={requirementNotes}
                      onChange={(e) => setRequirementNotes(e.target.value)}
                      placeholder="Ej. 20 piezas/mes + soporte ERP diario..."
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 focus:border-indigo-400 text-xs text-white placeholder:text-slate-500 focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Right Live Summary */}
              <div className="lg:col-span-5 rounded-3xl bg-slate-900/90 border border-slate-800 p-6 space-y-5">
                <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                  <div>
                    <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-emerald-400 block">
                      RESUMEN DE TU SOLICITUD
                    </span>
                    <h3 className="text-lg font-black text-white">
                      {chosenServiceItems.length}{" "}
                      {chosenServiceItems.length === 1 ? "Área Seleccionada" : "Áreas Seleccionadas"}
                    </h3>
                  </div>
                  <ClipboardCheck size={22} className="text-indigo-400" />
                </div>

                <div className="space-y-2">
                  {chosenServiceItems.map((item) => (
                    <div
                      key={item.id}
                      className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between gap-2"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="text-indigo-400 shrink-0">
                          {SERVICE_ICONS[item.id]}
                        </span>
                        <span className="text-xs font-bold text-white truncate">
                          {item.title}
                        </span>
                      </div>
                      <span className="text-[10px] font-mono text-slate-400 shrink-0">
                        #{item.order}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 space-y-1">
                  <span className="text-[10px] font-mono uppercase text-cyan-400 font-bold">
                    Modalidad: {modalityObj.title}
                  </span>
                  <p className="text-xs text-slate-400 leading-relaxed">{modalityObj.details}</p>
                </div>

                <div className="space-y-2.5 pt-1">
                  <a
                    href={buildOutsourcingWhatsappUrl(whatsappSummaryText)}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full py-3.5 px-5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:brightness-110 text-white font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-xl shadow-emerald-600/20"
                  >
                    <MessageSquare size={16} />
                    <span>Enviar Solicitud por WhatsApp</span>
                    <ArrowRight size={15} />
                  </a>

                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={handleCopyBrief}
                      className="py-2.5 px-3 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-700 text-xs font-bold text-slate-200 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                    >
                      {copiedBrief ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
                      <span>{copiedBrief ? "Copiado" : "Copiar Resumen"}</span>
                    </button>

                    <a
                      href="tel:+593969043453"
                      className="py-2.5 px-3 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-700 text-xs font-bold text-slate-200 flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <PhoneCall size={14} className="text-cyan-400" />
                      <span>Llamar Directo</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ONBOARDING WORKFLOW */}
        <section id="proceso" className="px-4 sm:px-6 max-w-7xl mx-auto pb-16 space-y-6">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-indigo-400">
              PUESTA EN MARCHA RÁPIDA
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-white">
              Cómo Integramos Tu Equipo Externo en 4 Pasos
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {OUTSOURCING_PROCESS.map((item) => (
              <div
                key={item.step}
                className="p-6 rounded-3xl bg-slate-900/60 border border-slate-800 space-y-3"
              >
                <span className="text-2xl font-black font-mono text-indigo-400 block">
                  {item.step}
                </span>
                <h3 className="text-base font-black text-white">{item.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* SOCIAL & DIRECTORY FOOTER */}
        <section className="px-4 sm:px-6 max-w-7xl mx-auto">
          <PermanentSocialBar variant="profileCard" />
        </section>
      </main>
    </div>
  )
}
