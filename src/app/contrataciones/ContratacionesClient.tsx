"use client"

import React, { useState } from "react"
import Link from "next/link"
import {
  ArrowRight,
  Award,
  Briefcase,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  FileText,
  GraduationCap,
  Layers,
  MessageCircle,
  Rocket,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Users,
  Wrench,
  Zap,
} from "lucide-react"
import {
  EcosistemaHeader,
  UniversalEcosystemRules,
} from "@/components/ecosistema/EcosistemaSharedComponents"
import {
  ECOSISTEMA_AREAS,
  buildWhatsappHref,
} from "@/lib/ecosistemaAtomicConfig"

const AREA_ICONS: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  "comunidad-bajo-comision": Zap,
  "plan-laboral-escalonado": TrendingUp,
  "empleo-fijo-directo": Rocket,
  "tecnicos-asociados": Wrench,
  "academia-atomic": GraduationCap,
}

const ACCENT_STYLES: Record<
  string,
  {
    pill: string
    border: string
    activeCard: string
    badge: string
    button: string
  }
> = {
  amber: {
    pill: "bg-amber-100 text-amber-900 border-amber-300",
    border: "border-amber-300",
    activeCard: "border-amber-500 ring-2 ring-amber-400/25 bg-amber-50/40",
    badge: "bg-amber-500 text-slate-950",
    button: "bg-amber-500 hover:bg-amber-400 text-slate-950",
  },
  cyan: {
    pill: "bg-cyan-100 text-cyan-900 border-cyan-300",
    border: "border-cyan-300",
    activeCard: "border-cyan-600 ring-2 ring-cyan-500/25 bg-cyan-50/40",
    badge: "bg-cyan-600 text-white",
    button: "bg-cyan-600 hover:bg-cyan-500 text-white",
  },
  orange: {
    pill: "bg-orange-100 text-orange-900 border-orange-300",
    border: "border-orange-300",
    activeCard: "border-orange-600 ring-2 ring-orange-500/25 bg-orange-50/40",
    badge: "bg-orange-600 text-white",
    button: "bg-orange-600 hover:bg-orange-500 text-white",
  },
  emerald: {
    pill: "bg-emerald-100 text-emerald-900 border-emerald-300",
    border: "border-emerald-300",
    activeCard: "border-emerald-600 ring-2 ring-emerald-500/25 bg-emerald-50/40",
    badge: "bg-emerald-600 text-white",
    button: "bg-emerald-600 hover:bg-emerald-500 text-white",
  },
  indigo: {
    pill: "bg-indigo-100 text-indigo-900 border-indigo-300",
    border: "border-indigo-300",
    activeCard: "border-indigo-600 ring-2 ring-indigo-500/25 bg-indigo-50/40",
    badge: "bg-indigo-600 text-white",
    button: "bg-indigo-600 hover:bg-indigo-500 text-white",
  },
}

export default function ContratacionesClient() {
  const [selectedSlug, setSelectedSlug] = useState<string>(ECOSISTEMA_AREAS[0].slug)
  const [copiedTemplate, setCopiedTemplate] = useState(false)

  const selectedArea =
    ECOSISTEMA_AREAS.find((a) => a.slug === selectedSlug) || ECOSISTEMA_AREAS[0]
  const SelectedIcon = AREA_ICONS[selectedArea.slug] || Briefcase
  const selectedStyles = ACCENT_STYLES[selectedArea.accentColor] || ACCENT_STYLES.cyan

  const whatsappGeneral = buildWhatsappHref(
    "Hola Ecosistema ATOMIC! Quiero recibir orientación para integrarme a una de las 5 áreas independientes."
  )

  const plantillaInformativa = `¡Hola! Bienvenido al ECOSISTEMA ATOMIC.

Explora nuestra presentación oficial y elige el área independiente acorde a tu perfil:
https://atomiccotizador.shop/contrataciones

1) Programa de Afiliados ATOMIC (15% comisión • 100% libre sin horarios, RUC y factura):
https://atomiccotizador.shop/web/empleo-freelance

2) Sigue un Plan Laboral Escalonado por Jornada ($120,50 → $241 → $482 SBU + 20% comisión + IESS):
https://atomiccotizador.shop/web/empleo

3) Postula a Empleo Fijo Directo ($482/mes SBU + 20% comisión + IESS, 9h-17h):
https://atomiccotizador.shop/web/empleo-fijo

4) Técnicos Asociados (Red +100 especialistas en el país, por obra/proyecto):
https://atomiccotizador.shop/web/tecnicos-asociados

5) Academia ATOMIC — Dos Apartados Independientes:
   • Academia Premium ($100 USD/mes — Capacitaciones de la semana): https://atomiccotizador.shop/web/academy/premium
   • Sesiones Gratis Abiertas: https://atomiccotizador.shop/web/academy/sesiones-gratis
   • Vista General: https://atomiccotizador.shop/web/academy

Reglas generales del ecosistema:
• Afiliados y Técnicos operan sin horarios ni asistencia obligatoria (cobran contra factura desde su primera venta/obra).
• Plan Escalonado y Empleo Fijo incluyen sueldo SBU proporcional/completo + IESS desde el día 1, pre-filtro roleplay y evaluación a los 7–15 días (período de prueba legal hasta 90 días, Art. 15 CT).
• Cobro de comisiones en todos los casos a los 15 días de su validación y cobro efectivo.
• Si aguantas una comisión a un ciclo de 30 días: +10% más de beneficio porcentual adicional.`

  const handleCopy = () => {
    navigator.clipboard.writeText(plantillaInformativa)
    setCopiedTemplate(true)
    setTimeout(() => setCopiedTemplate(false), 2500)
  }

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#0F172A] font-sans selection:bg-blue-100 selection:text-blue-900">
      <EcosistemaHeader
        ctaHref={whatsappGeneral}
        ctaLabel="Asesoría Directa"
        theme="light"
      />

      {/* HERO DE PRESENTACIÓN PRINCIPAL */}
      <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-white to-white pt-10 pb-14 border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900 text-white text-xs font-mono font-bold uppercase tracking-wider">
            <Layers size={14} className="text-cyan-400" />
            <span>Presentación Oficial · Ecosistema ATOMIC</span>
          </div>

          <h1 className="text-3xl sm:text-5xl md:text-6xl font-black text-slate-950 tracking-tight leading-[1.08] max-w-4xl mx-auto">
            Ecosistema <span className="text-blue-600">ATOMIC</span>: Áreas Independientes de Trabajo, Red Técnica y Academia
          </h1>

          <p className="text-sm sm:text-lg text-slate-700 max-w-3xl mx-auto leading-relaxed">
            Dividimos de forma clara e independiente nuestras áreas comerciales, de empleo fijo, red de técnicos asociados y capacitación. Aquí revisas las{" "}
            <strong className="text-slate-950">condiciones generales aplicables a todo el ecosistema</strong>, previsualizas cada espacio al instante y accedes a su enlace propio.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <a
              href="#presentador"
              className="px-6 py-3 rounded-xl bg-slate-950 hover:bg-slate-800 text-white font-black text-xs sm:text-sm uppercase tracking-wider shadow-sm transition-all flex items-center gap-2"
            >
              <span>Explorar las 5 Áreas Ahora</span>
              <ArrowRight size={15} />
            </a>
            <a
              href="#condiciones-ecosistema"
              className="px-6 py-3 rounded-xl border border-amber-400 bg-amber-50 hover:bg-amber-100 text-amber-950 font-bold text-xs sm:text-sm transition-all flex items-center gap-2"
            >
              <ShieldCheck size={15} className="text-amber-700" />
              <span>Condiciones Universales (IESS Día 1 / 15 Días / +10%)</span>
            </a>
          </div>
        </div>
      </section>

      {/* REGLAS UNIVERSALES APLICABLES PARA TODOS */}
      <section className="py-12 bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <UniversalEcosystemRules variant="light" />
        </div>
      </section>

      {/* PRESENTADOR INTERACTIVO DE ÁREAS (PRESENTABLE AHÍ MISMO + ENLACE INDEPENDIENTE) */}
      <section id="presentador" className="py-14 bg-slate-50 border-b border-slate-200 scroll-mt-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-mono font-bold text-blue-600 uppercase tracking-widest block mb-1">
                Selector Interactivo · Ramificación Oficial
              </span>
              <h2 className="text-2xl sm:text-4xl font-black text-slate-950 tracking-tight">
                Presentación de Espacios Independientes
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-2xl">
                Selecciona cualquier espacio para presentarlo detalladamente aquí mismo o abre directamente su página independiente indexable.
              </p>
            </div>
            <span className="text-xs font-mono font-bold px-3 py-1.5 rounded-lg bg-white border border-slate-300 text-slate-700 shrink-0">
              5 Apartados Independizados
            </span>
          </div>

          {/* Selector Tabs */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {ECOSISTEMA_AREAS.map((area) => {
              const Icon = AREA_ICONS[area.slug] || Briefcase
              const isSelected = area.slug === selectedSlug
              const styles = ACCENT_STYLES[area.accentColor] || ACCENT_STYLES.cyan
              return (
                <button
                  key={area.slug}
                  type="button"
                  onClick={() => setSelectedSlug(area.slug)}
                  className={`text-left p-4 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between gap-3 ${
                    isSelected
                      ? `${styles.activeCard} shadow-md`
                      : "bg-white border-slate-200 hover:border-slate-300"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-[10px] font-mono font-black px-2 py-0.5 rounded border ${styles.pill}`}
                    >
                      ÁREA {area.order}
                    </span>
                    <Icon size={16} className="text-slate-700 shrink-0" />
                  </div>
                  <div>
                    <div className="text-xs font-black text-slate-950 leading-snug">
                      {area.shortTitle}
                    </div>
                    <div className="text-[11px] font-mono font-bold text-slate-600 mt-1">
                      {area.highlightMetric}
                    </div>
                  </div>
                </button>
              )
            })}
          </div>

          {/* Active Area Detail Presenter Panel */}
          <div
            className={`rounded-3xl bg-white border-2 ${selectedStyles.border} p-6 sm:p-8 shadow-sm space-y-6`}
          >
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-200 pb-5">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-mono font-black uppercase ${selectedStyles.badge}`}
                  >
                    ÁREA {selectedArea.order} · {selectedArea.badge}
                  </span>
                  <span className="text-xs font-mono text-slate-500">
                    Ruta independiente: {selectedArea.href}
                  </span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight flex items-center gap-2.5">
                  <SelectedIcon size={24} className="text-slate-800 shrink-0" />
                  <span>{selectedArea.title}</span>
                </h3>
                <p className="text-sm text-slate-700 max-w-3xl leading-relaxed">
                  {selectedArea.summary}
                </p>
              </div>

              <div className="flex flex-wrap gap-2.5 shrink-0">
                <Link
                  href={selectedArea.href}
                  className={`px-5 py-3 rounded-xl font-black text-xs uppercase tracking-wider transition-all shadow-sm flex items-center gap-2 ${selectedStyles.button}`}
                >
                  <span>{selectedArea.ctaLabel}</span>
                  <ArrowRight size={15} />
                </Link>
                {selectedArea.secondaryCtaHref.startsWith("http") ? (
                  <a
                    href={selectedArea.secondaryCtaHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs uppercase tracking-wider transition-all flex items-center gap-2"
                  >
                    <MessageCircle size={14} />
                    <span>{selectedArea.secondaryCtaLabel}</span>
                  </a>
                ) : (
                  <Link
                    href={selectedArea.secondaryCtaHref}
                    className="px-5 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs uppercase tracking-wider transition-all flex items-center gap-2"
                  >
                    <span>{selectedArea.secondaryCtaLabel}</span>
                    <ExternalLink size={14} />
                  </Link>
                )}
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="rounded-2xl bg-slate-50 border border-slate-200 p-5 space-y-3">
                <h4 className="text-xs font-mono font-black uppercase tracking-wider text-slate-900">
                  Condiciones y Requisitos Puntuales
                </h4>
                <ul className="space-y-2">
                  {selectedArea.conditions.map((cond, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                      <CheckCircle2 size={16} className="text-blue-600 shrink-0 mt-0.5" />
                      <span>{cond}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl bg-emerald-50/40 border border-emerald-200 p-5 space-y-3">
                <h4 className="text-xs font-mono font-black uppercase tracking-wider text-emerald-900">
                  Beneficios, Ingresos y Comisiones
                </h4>
                <ul className="space-y-2">
                  {selectedArea.benefits.map((ben, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-800">
                      <Award size={16} className="text-emerald-600 shrink-0 mt-0.5" />
                      <span>{ben}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DIRECTORIO DE ACCESO INDEPENDIENTE A LAS 5 ÁREAS */}
      <section className="py-14 bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-mono font-bold text-blue-600 uppercase tracking-widest">
              Enlaces Directos e Indexables
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-950 tracking-tight">
              Accede a Cada Área por Separado
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Cada departamento cuenta con su propia página independiente con reglas, requisitos y postulación dedicada.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {ECOSISTEMA_AREAS.map((area) => {
              const Icon = AREA_ICONS[area.slug] || Briefcase
              const styles = ACCENT_STYLES[area.accentColor] || ACCENT_STYLES.cyan
              return (
                <article
                  key={area.slug}
                  className="rounded-3xl border border-slate-200 hover:border-slate-400 bg-white p-6 flex flex-col justify-between gap-5 shadow-xs hover:shadow-md transition-all"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`text-[10px] font-mono font-bold px-2.5 py-1 rounded-full border ${styles.pill}`}
                      >
                        {area.badge}
                      </span>
                      <div className="w-9 h-9 rounded-xl bg-slate-100 flex items-center justify-center text-slate-800">
                        <Icon size={18} />
                      </div>
                    </div>

                    <h3 className="text-lg font-black text-slate-950 leading-snug">
                      {area.title}
                    </h3>

                    <p className="text-xs text-slate-600 leading-relaxed">
                      {area.summary}
                    </p>

                    <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs font-mono">
                      <span className="text-slate-500">Ingreso / Esquema:</span>
                      <strong className="text-slate-950">{area.highlightMetric}</strong>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 pt-2">
                    <Link
                      href={area.href}
                      className={`flex-1 py-2.5 px-4 rounded-xl font-black text-xs uppercase tracking-wider text-center transition-all flex items-center justify-center gap-1.5 ${styles.button}`}
                    >
                      <span>Abrir Apartado</span>
                      <ArrowRight size={14} />
                    </Link>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* TABLA COMPARATIVA RÁPIDA */}
      <section id="comparativa" className="py-14 bg-slate-50 border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-6">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-mono font-bold text-blue-600 uppercase tracking-widest block mb-1">
              Resumen Comparativo
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight">
              Resumen de Áreas y Reglas del Ecosistema
            </h2>
          </div>

          <div className="overflow-x-auto border border-slate-300 rounded-2xl bg-white shadow-xs">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-900 text-white font-mono uppercase text-[11px]">
                  <th className="py-3.5 px-4 border-r border-slate-800">Área Independiente</th>
                  <th className="py-3.5 px-4 border-r border-slate-800">Comisión / Sueldo</th>
                  <th className="py-3.5 px-4 border-r border-slate-800">Requisitos Clave</th>
                  <th className="py-3.5 px-4 border-r border-slate-800">Régimen Legal / Cobro</th>
                  <th className="py-3.5 px-4 text-center">Acceso</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-slate-800">
                <tr>
                  <td className="py-3.5 px-4 font-black text-amber-900 border-r border-slate-200">
                    1. Programa de Afiliados ATOMIC
                  </td>
                  <td className="py-3.5 px-4 border-r border-slate-200">
                    <strong>15% comisión</strong> desde venta #1 (+10% en ciclo 30d)
                  </td>
                  <td className="py-3.5 px-4 border-r border-slate-200">
                    100% libre: sin horarios, sin asistencia obligatoria ni reuniones obligatorias. RUC y factura electrónica
                  </td>
                  <td className="py-3.5 px-4 border-r border-slate-200">
                    Civil/Comercial (RUC) · Cobro a 15 días de venta cobrada
                  </td>
                  <td className="py-3.5 px-4 text-center">
                    <Link href="/web/empleo-freelance" className="text-blue-600 font-bold hover:underline">
                      Abrir →
                    </Link>
                  </td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-black text-cyan-900 border-r border-slate-200">
                    2. Plan Laboral Escalonado por Jornada
                  </td>
                  <td className="py-3.5 px-4 border-r border-slate-200">
                    <strong>$120,50 (2h) → $241 (4h) → $482 (8h)</strong> + <strong>20% comisión</strong> + IESS
                  </td>
                  <td className="py-3.5 px-4 border-r border-slate-200">
                    Pre-filtro roleplay, 7 actividades diarias, evidencias, &gt;80% metas para bonos y ascenso de jornada (opción pasantía $160,67)
                  </td>
                  <td className="py-3.5 px-4 border-r border-slate-200">
                    IESS día 1 · Eval. 7–15d (prueba Art. 15 CT hasta 90d) · Com. 15d
                  </td>
                  <td className="py-3.5 px-4 text-center">
                    <Link href="/web/empleo" className="text-blue-600 font-bold hover:underline">
                      Abrir →
                    </Link>
                  </td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-black text-orange-900 border-r border-slate-200">
                    3. Empleo Fijo Directo ($482 SBU)
                  </td>
                  <td className="py-3.5 px-4 border-r border-slate-200">
                    <strong>$482,00 USD fijos/mes (SBU 2026)</strong> + <strong>20% comisión</strong> + IESS
                  </td>
                  <td className="py-3.5 px-4 border-r border-slate-200">
                    Roleplay previo, 9h–17h (atraso 10:00am / salida 4:30pm), 1–3 llamadas/día, 25 contactos/sem, cuota 3+1 ventas/sem
                  </td>
                  <td className="py-3.5 px-4 border-r border-slate-200">
                    IESS día 1 · Eval. 7–15d (prueba Art. 15 CT hasta 90d) · Com. 15d
                  </td>
                  <td className="py-3.5 px-4 text-center">
                    <Link href="/web/empleo-fijo" className="text-blue-600 font-bold hover:underline">
                      Postular →
                    </Link>
                  </td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-black text-emerald-900 border-r border-slate-200">
                    4. Técnicos Asociados
                  </td>
                  <td className="py-3.5 px-4 border-r border-slate-200">
                    Pago por obra/proyecto o 15–20% referencia
                  </td>
                  <td className="py-3.5 px-4 border-r border-slate-200">
                    Red nacional de +100 especialistas, capacitación, subir de nivel y responder proyectos empresa con RUC y factura
                  </td>
                  <td className="py-3.5 px-4 border-r border-slate-200">
                    Civil/Comercial (RUC) · Cobro desde primer trabajo a 15 días
                  </td>
                  <td className="py-3.5 px-4 text-center">
                    <Link href="/web/tecnicos-asociados" className="text-blue-600 font-bold hover:underline">
                      Abrir →
                    </Link>
                  </td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-black text-indigo-900 border-r border-slate-200">
                    5. Academia ATOMIC
                  </td>
                  <td className="py-3.5 px-4 border-r border-slate-200">
                    <strong>Premium $100 USD/mes</strong> + <strong>Sesiones Gratis</strong>
                  </td>
                  <td className="py-3.5 px-4 border-r border-slate-200">
                    Dos apartados independientes (separados de Empleo): Academia Premium semanal y Sesiones Gratis abiertas introductorias
                  </td>
                  <td className="py-3.5 px-4 border-r border-slate-200">
                    Acceso Premium mensual o entrada libre en Sesiones Gratis
                  </td>
                  <td className="py-3.5 px-4 text-center whitespace-nowrap space-x-2">
                    <Link href="/web/academy/premium" className="text-indigo-600 font-bold hover:underline">
                      Premium →
                    </Link>
                    <Link href="/web/academy/sesiones-gratis" className="text-emerald-700 font-bold hover:underline">
                      Gratis →
                    </Link>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* PLANTILLA Y ACCESOS DIRECTOS */}
      <section id="manual" className="py-14 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
            <div>
              <span className="text-xs font-mono font-bold text-blue-600 uppercase tracking-widest">
                Registros y Guía Rápida
              </span>
              <h2 className="text-2xl font-black text-slate-950">
                Plantilla Oficial del Ecosistema & Registros de Acceso
              </h2>
            </div>
            <button
              type="button"
              onClick={handleCopy}
              className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs flex items-center gap-2 cursor-pointer shrink-0"
            >
              {copiedTemplate ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
              <span>{copiedTemplate ? "Copiado al Portapapeles" : "Copiar Resumen de Enlaces"}</span>
            </button>
          </div>

          <pre className="p-5 rounded-2xl bg-slate-950 text-slate-200 text-xs font-mono whitespace-pre-wrap leading-relaxed border border-slate-800">
            {plantillaInformativa}
          </pre>

          <div className="grid sm:grid-cols-3 gap-4 pt-2">
            <Link
              href="/register/vendedor"
              className="p-4 rounded-2xl border border-slate-200 hover:border-blue-400 bg-slate-50 flex items-center justify-between text-xs font-bold text-slate-900 transition-all"
            >
              <span className="flex items-center gap-2">
                <Users size={16} className="text-blue-600" /> Registro Comercial / Vendedor
              </span>
              <ArrowRight size={14} />
            </Link>
            <Link
              href="/register/tecnico"
              className="p-4 rounded-2xl border border-slate-200 hover:border-emerald-400 bg-slate-50 flex items-center justify-between text-xs font-bold text-slate-900 transition-all"
            >
              <span className="flex items-center gap-2">
                <Wrench size={16} className="text-emerald-600" /> Registro Técnicos Asociados
              </span>
              <ArrowRight size={14} />
            </Link>
            <Link
              href="/register/academico"
              className="p-4 rounded-2xl border border-slate-200 hover:border-indigo-400 bg-slate-50 flex items-center justify-between text-xs font-bold text-slate-900 transition-all"
            >
              <span className="flex items-center gap-2">
                <GraduationCap size={16} className="text-indigo-600" /> Registro Academia ($100/mes)
              </span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
