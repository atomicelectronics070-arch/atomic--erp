"use client"

import React, { useState } from "react"
import Link from "next/link"
import {
  ArrowLeft, ArrowRight, Bot, Building2, CheckCircle2, Clock,
  Cpu, Factory, Globe, HardHat, Layers, MessageSquare,
  ShieldCheck, Sparkles, Store, Zap, ChevronRight, ExternalLink
} from "lucide-react"
import ModulesVisualizer from "@/components/software/ModulesVisualizer"
import {
  ECOSISTEMA_TICKETS,
  OFFICIAL_WHATSAPP,
  type TicketItem
} from "@/lib/software/ecosistemaData"

export default function EcosistemaHubClient() {
  const [ticketFilter, setTicketFilter] = useState<"all" | "plan" | "ia" | "modular">("all")

  const filteredTickets = ECOSISTEMA_TICKETS.filter((t) =>
    ticketFilter === "all" ? true : t.group === ticketFilter
  )

  const getGroupBadgeStyle = (ticket: TicketItem) => {
    if (ticket.featured) return "bg-emerald-500/15 text-emerald-300 border-emerald-500/40"
    if (ticket.group === "ia") return "bg-cyan-500/15 text-cyan-300 border-cyan-500/40"
    if (ticket.group === "modular") return "bg-amber-500/15 text-amber-300 border-amber-500/40"
    return "bg-blue-500/15 text-blue-300 border-blue-500/40"
  }

  return (
    <div className="min-h-screen bg-[#04070f] text-slate-100 font-sans selection:bg-emerald-500/30 overflow-x-hidden">
      {/* Ambient Background */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-12%] left-[-8%] w-[55%] h-[55%] rounded-full bg-emerald-600/10 blur-[180px]" />
        <div className="absolute top-[25%] right-[-10%] w-[50%] h-[50%] rounded-full bg-blue-600/10 blur-[180px]" />
        <div className="absolute bottom-[-10%] left-[25%] w-[45%] h-[45%] rounded-full bg-cyan-500/10 blur-[170px]" />
      </div>

      {/* Sticky Navigation Header */}
      <header className="sticky top-0 z-40 bg-[#04070f]/85 backdrop-blur-xl border-b border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <Link
              href="/web/software"
              className="flex items-center gap-1.5 text-xs font-bold text-slate-300 hover:text-white transition-colors py-1.5 px-3 rounded-full bg-slate-900 border border-slate-800 shrink-0"
            >
              <ArrowLeft size={14} />
              <span>Software Lab</span>
            </Link>
            <div className="h-4 w-[1px] bg-slate-800 hidden sm:block" />
            <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-emerald-400 truncate hidden md:inline">
              ECOSISTEMA CONSTRUCTORAS, FABRICABLES & IA
            </span>
          </div>

          <nav className="hidden lg:flex items-center gap-5 text-xs font-bold text-slate-300">
            <a href="#capas" className="hover:text-white transition-colors">2 Capas</a>
            <a href="#tickets" className="hover:text-white transition-colors">Tickets e Índices</a>
            <a href="#modulos" className="hover:text-white transition-colors">16 Módulos</a>
            <a href="#cronograma" className="hover:text-white transition-colors">Entrega 7–14 Días</a>
          </nav>

          <a
            href={`https://wa.me/${OFFICIAL_WHATSAPP}?text=${encodeURIComponent(
              "Hola ATOMIC! Vi el Ecosistema Web + Gestión Modular + IA para Constructoras y Fabricables. Quiero agendar una demo en vivo de 15 minutos."
            )}`}
            target="_blank"
            rel="noreferrer"
            className="px-4 py-2 rounded-full bg-gradient-to-r from-emerald-500 to-teal-600 hover:brightness-110 text-white font-black text-xs uppercase tracking-wider flex items-center gap-2 shadow-lg shadow-emerald-500/20 shrink-0"
          >
            <MessageSquare size={14} />
            <span className="hidden sm:inline">Agendar Demo 15 min</span>
            <span className="sm:hidden">Demo</span>
          </a>
        </div>
      </header>

      <main className="relative z-10">
        {/* HERO SECTION */}
        <section className="pt-12 sm:pt-20 pb-14 px-4 sm:px-6 max-w-7xl mx-auto text-center">
          <div className="max-w-4xl mx-auto space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-mono font-bold uppercase tracking-widest">
              <Sparkles size={14} className="text-emerald-400" />
              <span>DIVISIÓN B2B · CONSTRUCTORAS, INMOBILIARIAS & FABRICABLES</span>
            </div>

            <h1 className="text-3xl sm:text-5xl md:text-6xl font-black text-white tracking-tight leading-[1.08]">
              Tienda en Línea por Fuera +{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-cyan-300 to-blue-400">
                Gestión Modular & IA por Detrás
              </span>
            </h1>

            <p className="text-slate-300 text-sm sm:text-lg max-w-3xl mx-auto leading-relaxed">
              Profundiza cada solución de nuestra arquitectura: una{" "}
              <strong className="text-white">vitrina digital autoadministrable</strong> de cara a tus clientes, conectada por detrás a{" "}
              <strong className="text-emerald-300">16 módulos activables por partes</strong> y{" "}
              <strong className="text-cyan-300">agentes de Inteligencia Artificial</strong> diseñados para constructoras e industrias de fabricables.
            </p>

            {/* Quick Sector & Ticket Pills */}
            <div className="flex flex-wrap justify-center gap-2.5 pt-2 text-xs font-bold">
              <span className="px-3.5 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-slate-200 flex items-center gap-1.5">
                <HardHat size={14} className="text-emerald-400" /> Constructoras & Obras
              </span>
              <span className="px-3.5 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-slate-200 flex items-center gap-1.5">
                <Factory size={14} className="text-blue-400" /> Plantas & Fabricables
              </span>
              <span className="px-3.5 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-slate-200 flex items-center gap-1.5">
                <Bot size={14} className="text-cyan-400" /> 4 Motores IA Privados
              </span>
              <span className="px-3.5 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-slate-200 flex items-center gap-1.5">
                <Clock size={14} className="text-amber-400" /> Entrega Express 7–14 Días
              </span>
            </div>

            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="#tickets"
                className="w-full sm:w-auto px-7 py-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-cyan-600 hover:brightness-110 text-white font-black text-sm uppercase tracking-wider flex items-center justify-center gap-2 shadow-xl shadow-emerald-500/20"
              >
                <span>Explorar Todos los Tickets ({ECOSISTEMA_TICKETS.length})</span>
                <ArrowRight size={16} />
              </a>
              <a
                href="#modulos"
                className="w-full sm:w-auto px-7 py-4 rounded-2xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 font-bold text-sm uppercase tracking-wider flex items-center justify-center gap-2"
              >
                <Layers size={16} className="text-cyan-400" />
                <span>Visualizar los 16 Módulos</span>
              </a>
            </div>
          </div>
        </section>

        {/* SECTION 1: TWO CONNECTED LAYERS */}
        <section id="capas" className="px-4 sm:px-6 max-w-7xl mx-auto pb-16">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-7 rounded-3xl bg-gradient-to-br from-emerald-950/40 via-slate-900 to-slate-950 border border-emerald-500/30 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 flex items-center justify-center">
                  <Store size={22} />
                </div>
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-emerald-400">
                    CAPA 1 · CARA AL CLIENTE
                  </span>
                  <h2 className="text-xl font-black text-white">
                    Tienda en Línea & Catálogo Autoadministrable
                  </h2>
                </div>
              </div>
              <ul className="space-y-2.5 text-xs sm:text-sm text-slate-300">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 size={16} className="text-emerald-400 shrink-0 mt-0.5" />
                  <span><strong>Vitrina profesional 24/7:</strong> exhibe casas modelo, remodelaciones por m², estructuras, bloques o productos fabricables con fichas técnicas y precios reales.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 size={16} className="text-emerald-400 shrink-0 mt-0.5" />
                  <span><strong>Cotizador interactivo a WhatsApp:</strong> el interesado arma su requerimiento y dispara el pedido directo a tu equipo comercial.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 size={16} className="text-emerald-400 shrink-0 mt-0.5" />
                  <span><strong>Cero dependencia de agencias:</strong> cambias fotos, precios, promociones o disponibilidad desde tu panel en 30 segundos.</span>
                </li>
              </ul>
            </div>

            <div className="p-7 rounded-3xl bg-gradient-to-br from-blue-950/40 via-slate-900 to-slate-950 border border-blue-500/30 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-blue-500/15 border border-blue-500/30 text-blue-400 flex items-center justify-center">
                  <Cpu size={22} />
                </div>
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-cyan-400">
                    CAPA 2 · POR DETRÁS
                  </span>
                  <h2 className="text-xl font-black text-white">
                    Torre de Control Modular + IA Operativa
                  </h2>
                </div>
              </div>
              <ul className="space-y-2.5 text-xs sm:text-sm text-slate-300">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 size={16} className="text-cyan-400 shrink-0 mt-0.5" />
                  <span><strong>No pagas por lo que no usas:</strong> activas solo las piezas necesarias hoy (Proformas, Clientes, Bodega, Compras, Bancos, SRI) y creces sin rehacer la web.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 size={16} className="text-cyan-400 shrink-0 mt-0.5" />
                  <span><strong>Inteligencia Artificial aplicada al negocio real:</strong> cotiza desde audios/fotos en 30s, audita facturas de ferretería y atiende leads nocturnos.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 size={16} className="text-cyan-400 shrink-0 mt-0.5" />
                  <span><strong>Roles y seguridad por cargo:</strong> Gerencia, Asesores, Bodega y Contabilidad operan sobre una misma fuente de verdad.</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* SECTION 2: INDEX OF INDEPENDENT TICKET PAGES */}
        <section id="tickets" className="px-4 sm:px-6 max-w-7xl mx-auto py-12 border-t border-slate-800/80">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div className="space-y-2">
              <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-full inline-block">
                ÍNDICE DE TICKETS INDEPENDIENTES
              </span>
              <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
                Cada Ticket Explicado a Profundidad en su Propia Página
              </h2>
              <p className="text-xs sm:text-sm text-slate-400 max-w-2xl">
                Haz clic en cualquier ticket para abrir su ficha técnica completa independiente: qué incluye por fuera, qué automatiza por detrás, casos prácticos para constructoras y fabricables, y módulos incluidos.
              </p>
            </div>

            {/* Filter Pills */}
            <div className="flex flex-wrap gap-2">
              {[
                { id: "all", label: `Todos (${ECOSISTEMA_TICKETS.length})` },
                { id: "plan", label: "Planes Web + Gestión (3)" },
                { id: "ia", label: "Motores IA (4)" },
                { id: "modular", label: "Por Partes (1)" }
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setTicketFilter(tab.id as typeof ticketFilter)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    ticketFilter === tab.id
                      ? "bg-white text-slate-950 shadow"
                      : "bg-slate-900 border border-slate-800 text-slate-400 hover:text-white"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTickets.map((ticket) => (
              <div
                key={ticket.slug}
                className={`rounded-3xl border p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 ${
                  ticket.featured
                    ? "bg-gradient-to-b from-emerald-950/35 via-[#0b1222] to-[#080d1a] border-emerald-500/50 shadow-[0_0_35px_rgba(16,185,129,0.12)]"
                    : "bg-[#0a101f] border-slate-800 hover:border-slate-600"
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className={`text-[10px] font-mono font-black uppercase tracking-wider px-2.5 py-1 rounded-full border ${getGroupBadgeStyle(ticket)}`}>
                      {ticket.badge}
                    </span>
                    <span className="text-[10px] font-mono text-slate-400">
                      ⏱ {ticket.deliveryTime}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-lg font-black text-white leading-snug">
                      {ticket.title}
                    </h3>
                    <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">
                      {ticket.subtitle}
                    </p>
                  </div>

                  {/* Price Box */}
                  <div className="p-3.5 rounded-2xl bg-slate-950/80 border border-slate-800/90 space-y-0.5">
                    {ticket.marketAnchor && (
                      <span className="text-[11px] font-mono text-slate-500 line-through block">
                        Referencia mercado: {ticket.marketAnchor}
                      </span>
                    )}
                    <div className="text-xl font-black text-white">
                      {ticket.setupPrice}
                    </div>
                    <div className="text-xs font-bold text-emerald-400">
                      {ticket.monthlyPrice}
                    </div>
                  </div>

                  {/* 3 Key Highlights */}
                  <ul className="space-y-1.5 text-xs text-slate-300">
                    {ticket.deliverables.slice(0, 3).map((d, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2 size={14} className="text-emerald-400 shrink-0 mt-0.5" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-5 mt-5 border-t border-slate-800/80 flex flex-col gap-2">
                  <Link
                    href={`/web/ecosistema/${ticket.slug}`}
                    className="w-full py-3 px-4 rounded-xl bg-white hover:bg-emerald-400 text-slate-950 font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-colors"
                  >
                    <span>Ver Página Completa del Ticket</span>
                    <ChevronRight size={15} />
                  </Link>
                  <span className="text-[10px] text-center font-mono text-slate-500">
                    URL independiente: /web/ecosistema/{ticket.slug}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 3: 16 MODULES INTERACTIVE VISUALIZER */}
        <section id="modulos" className="px-4 sm:px-6 max-w-7xl mx-auto py-14 border-t border-slate-800/80">
          <ModulesVisualizer />
        </section>

        {/* SECTION 4: EXPRESS SCHEDULE & CTA */}
        <section id="cronograma" className="px-4 sm:px-6 max-w-7xl mx-auto py-14 border-t border-slate-800/80">
          <div className="grid lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-7 p-7 rounded-3xl bg-[#0a101f] border border-slate-800 space-y-5">
              <div className="space-y-1">
                <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-cyan-400">
                  METODOLOGÍA LLAVE EN MANO
                </span>
                <h2 className="text-2xl font-black text-white">
                  Despliegue Express en 7 a 14 Días
                </h2>
              </div>

              <div className="grid sm:grid-cols-2 gap-4 text-xs">
                {[
                  { d: "Días 1–2 · Alcance y 50%", t: "Selección de plan o módulos, entrega de logotipo, catálogo base y firma de arranque." },
                  { d: "Días 3–7 · Ambiente Privado", t: "Montaje de tu Tienda en Línea y encendido de los módulos ATOMIC con tus colores e imagen." },
                  { d: "Días 8–10 · Capacitación Grabada", t: "Sesión práctica para tu equipo: editar precios en 30s, emitir proformas PDF y operar bodega/IA." },
                  { d: "Días 10–14 · Saldo 50% y Salida", t: "Publicación oficial bajo tu dominio corporativo, certificado SSL e inicio de soporte continuo." }
                ].map((item, idx) => (
                  <div key={idx} className="p-4 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-1.5">
                    <div className="font-black text-emerald-400 uppercase tracking-wide">{item.d}</div>
                    <p className="text-slate-300 leading-relaxed">{item.t}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 p-7 rounded-3xl bg-gradient-to-br from-emerald-950/60 via-slate-900 to-blue-950/50 border border-emerald-500/40 flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase text-emerald-300">
                  <ShieldCheck size={16} />
                  <span>DEMO EN VIVO SIN COMPROMISO</span>
                </div>
                <h3 className="text-2xl font-black text-white leading-tight">
                  Mira tu Tienda y los Módulos ATOMIC Operando en 15 Minutos
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Te mostramos en vivo cómo se ve la vitrina para tus clientes y cómo tu equipo cambia precios, saca proformas PDF o consulta la IA por detrás con un ejemplo real para constructora o fabricante.
                </p>
              </div>

              <div className="space-y-3">
                <a
                  href={`https://wa.me/${OFFICIAL_WHATSAPP}?text=${encodeURIComponent(
                    "Hola ATOMIC Systems! Vi su ecosistema completo Web + Gestión Modular + IA. Deseo agendar una demo en vivo de 15 minutos para evaluar un plan para mi empresa."
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:brightness-110 text-slate-950 font-black text-sm uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg"
                >
                  <MessageSquare size={17} />
                  <span>Solicitar Demo por WhatsApp</span>
                </a>
                <Link
                  href="/web/software"
                  className="w-full py-3 px-6 rounded-2xl bg-slate-900/80 hover:bg-slate-800 border border-slate-700 text-slate-300 font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2"
                >
                  <span>Volver a Software & Desarrollo 2027</span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-800/80 py-8 text-center text-xs text-slate-500 font-mono">
        <p>© 2027 ATOMIC Systems Ecuador • Tiendas en Línea, Gestión Modular & Inteligencia Artificial B2B.</p>
      </footer>
    </div>
  )
}
