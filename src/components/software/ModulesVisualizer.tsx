"use client"

import React, { useState } from "react"
import Link from "next/link"
import {
  Folder, User, ShoppingCart, Truck, BedDouble, ShoppingBag,
  Landmark, Users, Receipt, Search, BarChart3, Ticket,
  PieChart, Building2, Wrench, Lightbulb, Sparkles, HardHat,
  Factory, Bot, CheckCircle2, ArrowRight, Layers, Eye
} from "lucide-react"
import {
  ERP_MODULES,
  ECOSISTEMA_TICKETS,
  OFFICIAL_WHATSAPP,
  type ErpModuleDetail
} from "@/lib/software/ecosistemaData"

const ICON_MAP: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  Folder,
  User,
  ShoppingCart,
  Truck,
  BedDouble,
  ShoppingBag,
  Landmark,
  Users,
  Receipt,
  Search,
  BarChart3,
  Ticket,
  PieChart,
  Building2,
  Wrench,
  Lightbulb
}

interface ModulesVisualizerProps {
  /** Optional list of module IDs highlighted/included for a specific ticket page */
  highlightedIds?: string[]
  /** Initial selected module ID */
  initialModuleId?: string
  /** Optional compact heading mode */
  title?: string
  subtitle?: string
}

export default function ModulesVisualizer({
  highlightedIds,
  initialModuleId = "inventario",
  title = "Visualizador Interactivo de los 16 Módulos ATOMIC",
  subtitle = "Haz clic sobre cualquier tarjeta para inspeccionar por dentro qué resuelve en tu Constructora o empresa de Fabricables y cómo se conecta con la Inteligencia Artificial."
}: ModulesVisualizerProps) {
  const [selectedId, setSelectedId] = useState<string>(
    highlightedIds && highlightedIds.length > 0 ? highlightedIds[0] : initialModuleId
  )
  const [sectorMode, setSectorMode] = useState<"constructora" | "fabricables">("constructora")

  const activeModule: ErpModuleDetail =
    ERP_MODULES.find((m) => m.id === selectedId) || ERP_MODULES[0]

  const ActiveIcon = ICON_MAP[activeModule.iconName] || Layers

  return (
    <div className="space-y-6">
      {/* Header & Sector Switch */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="space-y-1.5 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-[11px] font-mono font-bold uppercase tracking-widest">
            <Eye size={13} />
            <span>ARQUITECTURA MODULAR EN VIVO • 16 MÓDULOS</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
            {title}
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
            {subtitle}
          </p>
        </div>

        {/* Sector Perspective Toggle */}
        <div className="inline-flex p-1 rounded-2xl bg-slate-900 border border-slate-800 self-start lg:self-auto">
          <button
            type="button"
            onClick={() => setSectorMode("constructora")}
            className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer ${
              sectorMode === "constructora"
                ? "bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-md"
                : "text-slate-400 hover:text-white"
            }`}
          >
            <HardHat size={14} />
            <span>Enfoque Constructoras</span>
          </button>
          <button
            type="button"
            onClick={() => setSectorMode("fabricables")}
            className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer ${
              sectorMode === "fabricables"
                ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md"
                : "text-slate-400 hover:text-white"
            }`}
          >
            <Factory size={14} />
            <span>Enfoque Fabricables</span>
          </button>
        </div>
      </div>

      {/* 16-Tile Clean Visual Board (Matches User's ERP Tile Design) */}
      <div className="p-4 sm:p-6 rounded-3xl bg-white/[0.97] border border-slate-200 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-3 border-b border-slate-200">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-700">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <span>Panel Torre de Control ATOMIC Systems — Haz clic en un módulo para inspeccionarlo</span>
          </div>
          {highlightedIds && highlightedIds.length > 0 && (
            <span className="text-[11px] font-bold text-emerald-700 bg-emerald-100 px-2.5 py-1 rounded-full">
              ✓ {highlightedIds.length} módulos destacados en este ticket
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
          {ERP_MODULES.map((mod) => {
            const IconComp = ICON_MAP[mod.iconName] || Layers
            const isSelected = mod.id === activeModule.id
            const isIncludedInTicket = !highlightedIds || highlightedIds.includes(mod.id)

            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => setSelectedId(mod.id)}
                className={`text-left p-3.5 rounded-2xl border transition-all duration-200 flex items-center gap-3 cursor-pointer relative group ${
                  mod.tileBg
                } ${mod.tileBorder} ${
                  isSelected
                    ? "ring-2 ring-blue-600 ring-offset-2 ring-offset-white shadow-lg scale-[1.02]"
                    : "hover:shadow-md hover:-translate-y-0.5"
                } ${!isIncludedInTicket ? "opacity-55 hover:opacity-100" : ""}`}
              >
                <div
                  className={`w-10 h-10 rounded-xl ${mod.iconBg} text-white flex items-center justify-center shrink-0 shadow-sm group-hover:scale-105 transition-transform`}
                >
                  <IconComp size={19} />
                </div>
                <div className="min-w-0 flex-1">
                  <span className="block text-[9.5px] font-bold uppercase tracking-wider text-slate-500 truncate">
                    {mod.categoryTag}
                  </span>
                  <span className={`block text-sm font-extrabold leading-tight truncate ${mod.textColor}`}>
                    {mod.name}
                  </span>
                </div>
                {highlightedIds && isIncludedInTicket && (
                  <span
                    title="Incluido en este ticket"
                    className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-emerald-600 text-white text-[10px] font-black flex items-center justify-center shadow"
                  >
                    ✓
                  </span>
                )}
              </button>
            )
          })}
        </div>
      </div>

      {/* Live Interactive Module Inspector Panel */}
      <div className="rounded-3xl bg-[#0b1222] border border-slate-800 overflow-hidden shadow-2xl">
        {/* Top Bar of Inspector */}
        <div className="px-6 py-4 bg-slate-900/90 border-b border-slate-800 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className={`w-11 h-11 rounded-xl ${activeModule.iconBg} text-white flex items-center justify-center shadow-lg`}>
              <ActiveIcon size={22} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-cyan-400">
                  MÓDULO · {activeModule.categoryTag}
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 font-bold">
                  {activeModule.activationPrice}
                </span>
              </div>
              <h3 className="text-xl font-black text-white">
                {activeModule.name}
              </h3>
            </div>
          </div>

          <a
            href={`https://wa.me/${OFFICIAL_WHATSAPP}?text=${encodeURIComponent(
              `Hola ATOMIC! Estuve viendo el módulo "${activeModule.name} (${activeModule.categoryTag})" para ${
                sectorMode === "constructora" ? "mi Constructora" : "mi empresa de Fabricables"
              }. Quisiera agendar una demo en vivo.`
            )}`}
            target="_blank"
            rel="noreferrer"
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:brightness-110 text-white font-black text-xs uppercase tracking-wider flex items-center gap-2 transition-all shadow-md"
          >
            <span>Probar {activeModule.name} en Vivo</span>
            <ArrowRight size={14} />
          </a>
        </div>

        {/* Body of Inspector: Left Explanation + Right Simulated Live Screen */}
        <div className="grid lg:grid-cols-12 gap-6 p-6">
          {/* Left Column: Functional + Sector + AI Breakdown */}
          <div className="lg:col-span-6 space-y-4">
            <p className="text-sm text-slate-300 leading-relaxed">
              {activeModule.shortDesc}
            </p>

            {/* Sector Specific Highlight Box */}
            <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-700/80 space-y-2">
              <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-emerald-400">
                {sectorMode === "constructora" ? <HardHat size={15} /> : <Factory size={15} />}
                <span>
                  {sectorMode === "constructora"
                    ? "Aplicación en Constructoras & Inmobiliarias"
                    : "Aplicación en Fabricables, Plantas & Manufactura"}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                {sectorMode === "constructora"
                  ? activeModule.constructoraUse
                  : activeModule.fabricablesUse}
              </p>
            </div>

            {/* AI Behind the Scenes */}
            <div className="p-4 rounded-2xl bg-cyan-950/30 border border-cyan-500/30 space-y-1.5">
              <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-cyan-300">
                <Bot size={15} />
                <span>¿Cómo se conecta con la IA por detrás?</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                {activeModule.aiConnection}
              </p>
            </div>

            {/* Key Features */}
            <div className="space-y-2 pt-1">
              <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-400 block">
                Capacidades incluidas en este módulo:
              </span>
              <div className="grid sm:grid-cols-2 gap-2">
                {activeModule.keyFeatures.map((feat, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                    <CheckCircle2 size={14} className="text-emerald-400 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Live Mockup Preview Window */}
          <div className="lg:col-span-6 flex flex-col justify-between rounded-2xl bg-[#060a14] border border-slate-800 p-5 space-y-4">
            <div className="space-y-4">
              {/* Mock Browser Dots */}
              <div className="flex items-center justify-between pb-3 border-b border-slate-800/80">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
                  <span className="ml-2 text-[10px] font-mono text-slate-400">
                    atomic-erp / {activeModule.id}
                  </span>
                </div>
                <span className="text-[10px] font-mono text-emerald-400 flex items-center gap-1">
                  <Sparkles size={11} /> Vista Simulada en Vivo
                </span>
              </div>

              {/* 3 KPIs */}
              <div className="grid grid-cols-3 gap-2.5">
                {activeModule.previewMetrics.map((m, i) => (
                  <div key={i} className="p-3 rounded-xl bg-slate-900/90 border border-slate-800">
                    <span className="block text-[10px] font-mono text-slate-400 uppercase">{m.label}</span>
                    <span className="block text-sm sm:text-base font-black text-white mt-0.5">{m.value}</span>
                  </div>
                ))}
              </div>

              {/* Simulated Data Table */}
              <div className="rounded-xl border border-slate-800 overflow-hidden bg-slate-950/60">
                <div className="px-3.5 py-2 bg-slate-900 text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 flex justify-between">
                  <span>Registro Operativo en Tiempo Real</span>
                  <span>Estado</span>
                </div>
                <div className="divide-y divide-slate-800/70">
                  {activeModule.previewRows.map((row, rIdx) => (
                    <div key={rIdx} className="px-3.5 py-2.5 flex items-center justify-between gap-2 text-xs">
                      <div className="min-w-0">
                        <div className="font-bold text-white truncate">{row.col1}</div>
                        <div className="text-[11px] text-slate-400 truncate">
                          {row.col2} · <span className="text-slate-300">{row.col3}</span>
                        </div>
                      </div>
                      <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-[10px] font-mono font-bold shrink-0">
                        {row.badge}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Available in Plans Links */}
            <div className="pt-3 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-2">
              <span className="text-[10px] font-mono uppercase text-slate-400">
                Tickets que incluyen o activan este módulo:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {activeModule.includedInPlans.map((planSlug) => {
                  const ticket = ECOSISTEMA_TICKETS.find((t) => t.slug === planSlug)
                  if (!ticket) return null
                  return (
                    <Link
                      key={planSlug}
                      href={`/web/ecosistema/${planSlug}`}
                      className="text-[10px] font-bold px-2.5 py-1 rounded-lg bg-blue-600/20 hover:bg-blue-600/40 text-blue-300 border border-blue-500/30 transition-colors"
                    >
                      {ticket.badge.split("·")[0].trim()} →
                    </Link>
                  )
                })}
                <Link
                  href="/web/ecosistema/modulos-por-partes"
                  className="text-[10px] font-bold px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-colors"
                >
                  Activación Por Partes →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
