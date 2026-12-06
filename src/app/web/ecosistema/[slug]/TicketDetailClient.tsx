"use client"

import React from "react"
import Link from "next/link"
import {
  ArrowLeft, ArrowRight, Bot, CheckCircle2, Clock, Cpu,
  Factory, HardHat, Layers, MessageSquare, ShieldCheck,
  Sparkles, Store, ChevronRight
} from "lucide-react"
import ModulesVisualizer from "@/components/software/ModulesVisualizer"
import {
  ECOSISTEMA_TICKETS,
  OFFICIAL_WHATSAPP,
  type TicketItem
} from "@/lib/software/ecosistemaData"

export default function TicketDetailClient({ ticket }: { ticket: TicketItem }) {
  const waUrl = `https://wa.me/${OFFICIAL_WHATSAPP}?text=${encodeURIComponent(
    `Hola ATOMIC Systems! Revisé la ficha completa de "${ticket.whatsappTopic}" en su web. Deseo agendar una demo o cotización para mi empresa.`
  )}`

  const otherTickets = ECOSISTEMA_TICKETS.filter((t) => t.slug !== ticket.slug)

  return (
    <div className="min-h-screen bg-[#04070f] text-slate-100 font-sans selection:bg-emerald-500/30 overflow-x-hidden">
      {/* Ambient Background */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-8%] w-[50%] h-[50%] rounded-full bg-emerald-600/10 blur-[170px]" />
        <div className="absolute top-[30%] right-[-10%] w-[45%] h-[45%] rounded-full bg-blue-600/10 blur-[170px]" />
      </div>

      {/* Top Sticky Header */}
      <header className="sticky top-0 z-40 bg-[#04070f]/85 backdrop-blur-xl border-b border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <Link
              href="/web/ecosistema"
              className="flex items-center gap-1.5 text-xs font-bold text-slate-200 hover:text-white transition-colors py-1.5 px-3.5 rounded-full bg-slate-900 border border-slate-700 shrink-0"
            >
              <ArrowLeft size={14} />
              <span>Índice Ecosistema</span>
            </Link>
            <ChevronRight size={14} className="text-slate-600 hidden sm:block shrink-0" />
            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-emerald-400 truncate hidden sm:inline">
              {ticket.badge}
            </span>
          </div>

          <a
            href={waUrl}
            target="_blank"
            rel="noreferrer"
            className="px-4 py-2 rounded-full bg-gradient-to-r from-emerald-500 to-teal-600 hover:brightness-110 text-white font-black text-xs uppercase tracking-wider flex items-center gap-2 shadow-lg shrink-0"
          >
            <MessageSquare size={14} />
            <span>Cotizar Este Ticket</span>
          </a>
        </div>

        {/* Sub-nav Quick Sibling Switcher */}
        <div className="border-t border-slate-800/60 bg-slate-950/60">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2 flex items-center gap-2 overflow-x-auto no-scrollbar">
            <span className="text-[10px] font-mono uppercase text-slate-500 shrink-0 mr-1">
              Tickets:
            </span>
            {ECOSISTEMA_TICKETS.map((item) => {
              const active = item.slug === ticket.slug
              return (
                <Link
                  key={item.slug}
                  href={`/web/ecosistema/${item.slug}`}
                  className={`px-3 py-1 rounded-full text-[11px] font-bold whitespace-nowrap transition-all shrink-0 ${
                    active
                      ? "bg-emerald-500 text-slate-950 font-black"
                      : "bg-slate-900 text-slate-400 hover:text-white border border-slate-800"
                  }`}
                >
                  {item.badge.split("·")[0].trim()}: {item.title.split("+")[0].split("(")[0].trim()}
                </Link>
              )
            })}
          </div>
        </div>
      </header>

      <main className="relative z-10">
        {/* HERO SECTION */}
        <section className="pt-10 sm:pt-16 pb-12 px-4 sm:px-6 max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            {/* Left Title & Context */}
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-mono font-bold uppercase tracking-widest">
                <Sparkles size={13} />
                <span>{ticket.badge}</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-[1.1]">
                {ticket.title}
              </h1>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
                {ticket.subtitle}
              </p>

              <div className="p-5 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-2">
                <div className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-400">
                  Qué resuelve realmente en tu operación
                </div>
                <p className="text-sm text-slate-200 leading-relaxed">
                  {ticket.heroSummary}
                </p>
                <p className="text-xs text-slate-400 leading-relaxed pt-1 border-t border-slate-800/80">
                  <strong className="text-rose-300">Problema que elimina:</strong> {ticket.problemSolved}
                </p>
              </div>
            </div>

            {/* Right Investment & Action Card */}
            <div className="lg:col-span-5 p-6 sm:p-8 rounded-3xl bg-gradient-to-b from-slate-900 to-[#080d1a] border border-emerald-500/40 shadow-2xl space-y-5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-400">
                  Inversión del Ticket
                </span>
                <span className="text-xs font-mono text-slate-300 bg-slate-800 px-2.5 py-1 rounded-full flex items-center gap-1">
                  <Clock size={12} className="text-amber-400" /> {ticket.deliveryTime}
                </span>
              </div>

              <div className="space-y-1 pb-4 border-b border-slate-800">
                {ticket.marketAnchor && (
                  <span className="text-xs font-mono text-slate-500 line-through block">
                    Referencia desarrollo tradicional: {ticket.marketAnchor}
                  </span>
                )}
                <div className="text-3xl sm:text-4xl font-black text-white">
                  {ticket.setupPrice}
                </div>
                <div className="text-sm font-bold text-emerald-400">
                  {ticket.monthlyPrice}
                </div>
              </div>

              <div className="space-y-2">
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-400 block">
                  Entregables incluidos en este ticket:
                </span>
                <ul className="space-y-2 text-xs text-slate-200">
                  {ticket.deliverables.map((del, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 size={15} className="text-emerald-400 shrink-0 mt-0.5" />
                      <span>{del}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-2 space-y-2.5">
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-4 px-5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:brightness-110 text-slate-950 font-black text-sm uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg transition-all"
                >
                  <MessageSquare size={17} />
                  <span>Solicitar Demo / Activar Ticket</span>
                </a>
                <p className="text-[11px] text-center text-slate-400 font-mono">
                  Forma de trabajo: 50% para iniciar · 50% contra entrega funcionando
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* LAYER 1 VS LAYER 2 BREAKDOWN */}
        <section className="px-4 sm:px-6 max-w-7xl mx-auto py-10 border-t border-slate-800/80">
          <div className="mb-6">
            <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-cyan-400">
              ARQUITECTURA DETALLADA
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-white mt-1">
              Qué ve tu cliente por fuera vs. Qué controlas tú por detrás
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-6 rounded-3xl bg-[#0a1120] border border-emerald-500/30 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/15 text-emerald-400 flex items-center justify-center">
                  <Store size={20} />
                </div>
                <h3 className="text-lg font-black text-white">
                  Por Fuera (Cara al Cliente & Ventas)
                </h3>
              </div>
              <ul className="space-y-2.5 text-xs sm:text-sm text-slate-300">
                {ticket.outsideLayer.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <CheckCircle2 size={15} className="text-emerald-400 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-6 rounded-3xl bg-[#0a1120] border border-blue-500/30 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-500/15 text-cyan-400 flex items-center justify-center">
                  <Cpu size={20} />
                </div>
                <h3 className="text-lg font-black text-white">
                  Por Detrás (Gestión Interna, Control & IA)
                </h3>
              </div>
              <ul className="space-y-2.5 text-xs sm:text-sm text-slate-300">
                {ticket.insideLayer.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <CheckCircle2 size={15} className="text-cyan-400 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* HOW IT WORKS + CASE STUDIES */}
        <section className="px-4 sm:px-6 max-w-7xl mx-auto py-10 border-t border-slate-800/80">
          <div className="grid lg:grid-cols-12 gap-8">
            {/* Step-by-Step Flow */}
            <div className="lg:col-span-5 space-y-4">
              <div>
                <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-blue-400">
                  FLUJO OPERATIVO
                </span>
                <h2 className="text-2xl font-black text-white mt-1">
                  ¿Cómo funciona paso a paso?
                </h2>
              </div>

              <div className="space-y-3">
                {ticket.howItWorks.map((step, i) => (
                  <div key={i} className="p-4 rounded-2xl bg-slate-900/70 border border-slate-800 flex gap-3.5">
                    <span className="w-8 h-8 rounded-xl bg-blue-600 text-white font-mono font-black text-xs flex items-center justify-center shrink-0">
                      {step.step}
                    </span>
                    <div>
                      <h4 className="font-bold text-sm text-white">{step.title}</h4>
                      <p className="text-xs text-slate-400 mt-1 leading-relaxed">{step.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Dual Sector Case Studies */}
            <div className="lg:col-span-7 space-y-4">
              <div>
                <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-emerald-400">
                  APLICACIÓN REAL EN ECUADOR
                </span>
                <h2 className="text-2xl font-black text-white mt-1">
                  Casos Prácticos: Constructoras & Fabricables
                </h2>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                {ticket.caseStudies.map((cs, idx) => {
                  const isConst = cs.sector.includes("Constructora")
                  return (
                    <div
                      key={idx}
                      className="p-5 rounded-2xl bg-[#0a101f] border border-slate-800 flex flex-col justify-between space-y-4"
                    >
                      <div className="space-y-3">
                        <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-emerald-300">
                          {isConst ? <HardHat size={16} /> : <Factory size={16} className="text-blue-400" />}
                          <span className={isConst ? "text-emerald-300" : "text-blue-300"}>
                            {cs.sector}
                          </span>
                        </div>
                        <div className="text-xs text-slate-300 leading-relaxed">
                          <strong className="text-white block mb-1">Situación:</strong>
                          {cs.scenario}
                        </div>
                      </div>

                      <div className="p-3 rounded-xl bg-emerald-950/30 border border-emerald-500/30 text-xs text-emerald-200 leading-relaxed">
                        <strong className="text-emerald-400 block mb-0.5">Resultado con ATOMIC:</strong>
                        {cs.result}
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </section>

        {/* INTERACTIVE MODULE VISUALIZER SCOPED TO THIS TICKET */}
        <section className="px-4 sm:px-6 max-w-7xl mx-auto py-12 border-t border-slate-800/80">
          <ModulesVisualizer
            highlightedIds={ticket.includedModuleIds}
            initialModuleId={ticket.includedModuleIds[0] || "inventario"}
            title="Visualización de Módulos Activados en Este Ticket"
            subtitle="Los recuadros marcados con ✓ verde forman parte directa de este ticket; también puedes hacer clic en cualquiera de los 16 módulos para ver cómo escalar después."
          />
        </section>

        {/* RELATED TICKETS INDEX */}
        <section className="px-4 sm:px-6 max-w-7xl mx-auto py-12 border-t border-slate-800/80">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <div>
              <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-slate-400">
                SIGUE EXPLORANDO EL ECOSISTEMA
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-white">
                Otros Tickets e Implementaciones Disponibles
              </h2>
            </div>
            <Link
              href="/web/ecosistema"
              className="text-xs font-bold text-emerald-400 hover:text-emerald-300 flex items-center gap-1"
            >
              <span>Ver Índice Completo</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {otherTickets.slice(0, 4).map((ot) => (
              <Link
                key={ot.slug}
                href={`/web/ecosistema/${ot.slug}`}
                className="p-4 rounded-2xl bg-slate-900/60 hover:bg-slate-900 border border-slate-800 hover:border-emerald-500/40 transition-all flex flex-col justify-between gap-3 group"
              >
                <div>
                  <span className="text-[9.5px] font-mono font-bold uppercase text-cyan-400 block mb-1">
                    {ot.badge}
                  </span>
                  <h3 className="text-sm font-black text-white group-hover:text-emerald-300 transition-colors leading-snug">
                    {ot.title}
                  </h3>
                </div>
                <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-xs">
                  <span className="font-bold text-emerald-400">{ot.setupPrice}</span>
                  <span className="text-slate-400 group-hover:text-white flex items-center gap-1 font-bold">
                    Abrir <ChevronRight size={13} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-800/80 py-8 text-center text-xs text-slate-500 font-mono">
        <p>© 2027 ATOMIC Systems Ecuador • Ficha Técnica de Producto B2B.</p>
      </footer>
    </div>
  )
}
