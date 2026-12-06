"use client"

import React, { useState } from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import {
  ArrowRight,
  Award,
  Briefcase,
  Calendar,
  CalendarCheck,
  Check,
  CheckCircle2,
  Clock,
  Download,
  ExternalLink,
  FileText,
  Flame,
  Globe,
  Info,
  Layers,
  Phone,
  Share2,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Users,
  Video,
} from "lucide-react"
import {
  EcosistemaHeader,
  UniversalEcosystemRules,
} from "@/components/ecosistema/EcosistemaSharedComponents"
import { buildWhatsappHref } from "@/lib/ecosistemaAtomicConfig"

const ACTIVIDADES_ESCALONADO = [
  {
    numero: 1,
    titulo: "Publicaciones Diarias en Marketplace",
    meta: "5 publicaciones diarias",
    icono: Share2,
    canal: "Facebook Marketplace",
    evidencia: "Captura legible de cada publicación activa",
    descripcion:
      "Publicar diariamente 5 productos asignados del catálogo oficial en Facebook Marketplace utilizando material y precios proporcionados por coordinación.",
  },
  {
    numero: 2,
    titulo: "Difusión en Grupos Comerciales",
    meta: "3 grupos diarios mínimo",
    icono: Users,
    canal: "Grupos de Facebook",
    evidencia: "Captura del post compartido en cada grupo",
    descripcion:
      "Difundir las publicaciones en al menos 3 grupos locales o comerciales distintos cada día para captar compradores activos.",
  },
  {
    numero: 3,
    titulo: "Prospección de Números Telefónicos",
    meta: "Contactos diarios calificados",
    icono: Phone,
    canal: "Google Maps / Directorios",
    evidencia: "Registro de contactos y capturas de envío en plataforma",
    descripcion:
      "Extraer contactos reales de negocios y clientes potenciales según tu escalón (3 a 10 diarios), registrarlos en la plataforma y escribirles con oferta formal.",
  },
  {
    numero: 4,
    titulo: "Llamadas Comerciales de Cierre",
    meta: "Según nivel del escalafón",
    icono: Phone,
    canal: "Oficina Virtual Zoom / Teléfono",
    evidencia: "Registro y validación en seguimiento",
    descripcion:
      "Ejecutar llamadas de seguimiento y cierre comercial (desde 1–3 llamadas semanales en rendimiento base hasta llamadas diarias en niveles fijos).",
  },
  {
    numero: 5,
    titulo: "Seguimiento y Cotizaciones Formales",
    meta: "Diario / a demanda",
    icono: FileText,
    canal: "Grupo + Cotizador ERP",
    evidencia: "Proforma generada en plataforma",
    descripcion:
      "Emitir cotizaciones profesionales en el sistema ATOMIC y realizar seguimiento oportuno por WhatsApp y Messenger.",
  },
  {
    numero: 6,
    titulo: "Difusión Promocional Lunes y Miércoles",
    meta: "Lunes y Miércoles",
    icono: Sparkles,
    canal: "Grupo + Plataforma",
    evidencia: "Captura promocional en los días asignados",
    descripcion:
      "Publicar las campañas y liquidaciones semanales oficiales enviadas por dirección los lunes y miércoles.",
  },
  {
    numero: 7,
    titulo: "Estados Personales en Redes",
    meta: "2 veces por semana",
    icono: Share2,
    canal: "WhatsApp / Instagram / Facebook",
    evidencia: "Captura de estado publicado",
    descripcion:
      "Mantener presencia comercial difundiendo promociones y entregas en tus estados dos veces por semana.",
  },
]

const MATRIZ_CONTROL = [
  { actividad: "1. Publicaciones Diarias en Marketplace", frecuencia: "Diaria", grupo: true, plataforma: true, zoom: false },
  { actividad: "2. Difusión en Grupos de Facebook", frecuencia: "Diaria", grupo: true, plataforma: true, zoom: false },
  { actividad: "3. Prospección de Números Telefónicos", frecuencia: "Diaria", grupo: false, plataforma: true, zoom: false },
  { actividad: "4. Llamadas Comerciales Según Escalón", frecuencia: "Semanal / Diaria", grupo: false, plataforma: false, zoom: true },
  { actividad: "5. Seguimiento y Cotizaciones Formales", frecuencia: "Diaria", grupo: true, plataforma: true, zoom: false },
  { actividad: "6. Difusión Promocional Lunes y Miércoles", frecuencia: "2 veces/sem", grupo: true, plataforma: true, zoom: false },
  { actividad: "7. Estados Personales en Redes", frecuencia: "2 veces/sem", grupo: true, plataforma: true, zoom: false },
]

export default function EmpleoLandingPage() {
  const [selectedDayDemo, setSelectedDayDemo] = useState<number>(4)

  const whatsappEscalonado = buildWhatsappHref(
    "Hola Ecosistema ATOMIC! Quiero iniciar el Plan Laboral Escalonado por Jornada ($120,50 → $241 → $482 SBU + 20% comisión + IESS) pasando primero mi pre-filtro roleplay."
  )

  return (
    <div className="min-h-screen bg-[#070a12] text-slate-100 font-sans selection:bg-cyan-500/30 overflow-x-hidden">
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-10%] left-1/4 w-[600px] h-[600px] rounded-full bg-slate-800/20 blur-[150px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] rounded-full bg-blue-900/15 blur-[160px]" />
      </div>

      <EcosistemaHeader
        currentSlug="plan-laboral-escalonado"
        ctaHref="/register/vendedor"
        ctaLabel="Iniciar Plan Escalonado"
        theme="dark"
      />

      <main className="relative z-10 pt-10 pb-24 space-y-14">
        {/* ── 1. HERO EJECUTIVO ── */}
        <section className="max-w-7xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl mx-auto space-y-4"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-cyan-500/40 bg-cyan-950/40 text-cyan-300 font-mono text-xs font-semibold">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Área Independiente · Plan Laboral Escalonado por Jornada</span>
            </div>

            <h1 className="text-3xl sm:text-5xl md:text-6xl font-black text-white tracking-tight leading-tight font-heading">
              Plan Laboral Escalonado & <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-blue-200 to-slate-300">
                Escalafón SBU 2026 ($120,50 → $482)
              </span>
            </h1>

            <p className="text-sm sm:text-base text-slate-400 max-w-2xl mx-auto leading-relaxed">
              Progresión formal por horas contratadas sobre el SBU 2026 (USD 482): inicia en jornada parcial de{" "}
              <strong className="text-white">2 h/día ($120,50)</strong>, escala a{" "}
              <strong className="text-white">4 h/día ($241,00)</strong> y alcanza jornada completa de{" "}
              <strong className="text-white">8 h/día ($482,00)</strong> más{" "}
              <strong className="text-emerald-300">IESS desde el día 1, 20% de comisión y bonos</strong>.
            </p>
          </motion.div>
        </section>

        {/* ── 2. REDIRECCIÓN LIMPIA AL APARTADO DE EMPLEO FIJO DIRECTO ── */}
        <section className="max-w-7xl mx-auto px-6">
          <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-[#2a0c12] via-[#1a080c] to-[#120608] border-2 border-rose-600/60 shadow-[0_15px_45px_rgba(225,29,72,0.2)] flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="space-y-2.5 max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-600/25 border border-rose-500/50 text-rose-300 font-mono text-xs font-black uppercase tracking-widest">
                <Flame size={14} className="text-rose-400" /> ¿Ya cuentas con experiencia en llamadas?
              </div>
              <h2 className="text-xl sm:text-3xl font-black text-white leading-snug">
                También puedes postular directamente a{" "}
                <span className="text-rose-400">Empleo Fijo $482/mes (SBU) + 20%</span>
              </h2>
              <p className="text-xs sm:text-sm text-rose-100/90 leading-relaxed">
                Si prefieres ingresar directo a jornada completa (9:00 AM a 5:00 PM) y ya dominas las llamadas y la cuota de 25 contactos semanales con 3+1 ventas, revisa el apartado independiente de Empleo Fijo Directo. O si prefieres empezar sin horarios ni sueldo fijo, conoce nuestro{" "}
                <Link href="/web/empleo-freelance" className="underline text-amber-300 font-bold">
                  Programa de Afiliados (15%)
                </Link>.
              </p>
            </div>
            <Link
              href="/web/empleo-fijo"
              className="shrink-0 px-6 py-4 rounded-2xl bg-rose-600 hover:bg-rose-500 text-white font-black text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-lg"
            >
              <span>Ir a Empleo Fijo $482</span>
              <ArrowRight size={15} />
            </Link>
          </div>
        </section>

        {/* ── 3. ESCALAFÓN LABORAL OFICIAL (EXPLICACIÓN DETALLADA) ── */}
        <section id="escalafon" className="max-w-7xl mx-auto px-6 scroll-mt-24">
          <div className="bg-[#0b101d] border border-slate-800 rounded-3xl p-6 sm:p-10 shadow-2xl space-y-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-800 pb-6">
              <div>
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800/80 border border-slate-700 text-slate-300 font-mono text-xs font-semibold uppercase tracking-widest mb-2">
                  <ShieldCheck size={14} className="text-emerald-400" /> Escalafón Legal por Jornada (SBU 2026)
                </span>
                <h2 className="text-2xl sm:text-3xl font-black text-white font-heading">
                  Niveles del Plan Laboral Escalonado
                </h2>
                <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-2xl">
                  Progresión estructurada por horas diarias con sueldo legal proporcional desde el día 1, IESS y 20% de comisión.
                </p>
              </div>

              <a
                href="/tabla-escalafon-atomic-2026.png"
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-600 text-white font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2"
              >
                <Download size={14} />
                <span>Ver Tabla Gráfica (PNG)</span>
              </a>
            </div>

            {/* Banner Blindaje Normativo */}
            <div className="p-5 rounded-2xl bg-amber-500/5 border border-amber-500/30 text-amber-200 space-y-2">
              <div className="flex items-center gap-2 font-bold text-amber-400 text-xs sm:text-sm font-mono uppercase tracking-wide">
                <ShieldCheck size={18} className="text-amber-400 shrink-0" />
                <span>Pre-Filtro Práctico + Evaluación 7–15 Días (Art. 15 Código del Trabajo)</span>
              </div>
              <div className="text-xs sm:text-sm text-slate-300 space-y-1.5 leading-relaxed">
                <p>
                  <strong className="text-amber-300">1. Pre-Filtro Gratuito y Meritocracia:</strong> Antes de firmar contrato realizas una prueba corta simulada (roleplay de llamada en vivo + anuncio de prueba). También puedes demostrar ventas primero en el{" "}
                  <Link href="/web/empleo-freelance" className="underline text-amber-300 font-semibold">Programa de Afiliados (15%)</Link>.
                </p>
                <p>
                  <strong className="text-amber-300">2. Período de Prueba Legal (Hasta 90 Días con Evaluación a los 7 y 15 Días):</strong> Al ingresar al escalafón cuentas con{" "}
                  <strong>sueldo legal proporcional ($120,50 / $241 / $482) e IESS desde el día 1</strong>. En los primeros <strong>7 a 15 días</strong> evaluamos tu cumplimiento; el &gt;80% de metas desbloquea{" "}
                  <strong>bonos adicionales ($50 / $65)</strong> y el ascenso de jornada. Las comisiones del <strong>20%</strong> se cobran a los <strong>15 días</strong> (o <strong>+10% extra</strong> en ciclo de 30 días).
                </p>
              </div>
            </div>

            {/* 5 Tarjetas de Escalafón */}
            <div className="grid lg:grid-cols-5 sm:grid-cols-2 gap-4 pt-2">
              {/* Nivel 0 */}
              <div className="p-5 rounded-2xl bg-[#0e1424] border border-slate-800 flex flex-col justify-between space-y-4">
                <div>
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-slate-800 text-slate-300 uppercase tracking-wider block w-fit mb-3">
                    Etapa 0 • Pre-Filtro
                  </span>
                  <h3 className="text-sm font-black text-white leading-snug">Roleplay & Selección</h3>
                  <div className="my-3 py-2 px-3 rounded-xl bg-black/40 border border-white/5">
                    <p className="text-base font-black text-slate-300 font-mono">Evaluación 7–15d</p>
                    <p className="text-[10px] text-slate-400 font-mono">Prueba Legal Art. 15 CT</p>
                  </div>
                  <ul className="text-xs text-slate-400 space-y-2">
                    <li>• Roleplay de llamada en vivo y anuncio simulado (sin costo).</li>
                    <li>• Al firmar ingreso: IESS desde el día 1 y sueldo proporcional.</li>
                    <li>• Revisión de metas en Día 7 y Día 15 de prueba.</li>
                  </ul>
                </div>
                <div className="p-2.5 rounded-lg bg-black/30 border border-white/5 text-[11px] text-slate-400">
                  Paso transparente antes de escalar a jornadas mayores.
                </div>
              </div>

              {/* Nivel 1 */}
              <div className="p-5 rounded-2xl bg-[#0c182b] border border-blue-500/40 flex flex-col justify-between space-y-4">
                <div>
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-blue-500/20 text-blue-300 border border-blue-500/30 uppercase tracking-wider block w-fit mb-3">
                    Estudiantes • Opcional
                  </span>
                  <h3 className="text-sm font-black text-white leading-snug">Pasantía Académica</h3>
                  <div className="my-3 py-2 px-3 rounded-xl bg-black/40 border border-blue-500/20">
                    <p className="text-lg font-black text-blue-300 font-mono">$160.67 USD/Mes</p>
                    <p className="text-[10px] text-blue-400/80 font-mono">4–6 h/día + IESS (Máx. 6m)</p>
                  </div>
                  <ul className="text-xs text-slate-300 space-y-2">
                    <li>• Exclusivo para estudiantes con convenio universitario/instituto.</li>
                    <li>• Estipendio legal (1/3 SBU) + aporte IESS sobre SBU completo.</li>
                    <li>• Formación práctica en ventas y CRM sin relación laboral.</li>
                  </ul>
                </div>
                <div className="p-2.5 rounded-lg bg-blue-950/40 border border-blue-500/20 text-[11px] text-blue-200">
                  Vía formativa oficial bajo la Ley de Pasantías del Ecuador.
                </div>
              </div>

              {/* Nivel 2 */}
              <div className="p-5 rounded-2xl bg-[#091b1a] border border-emerald-500/40 flex flex-col justify-between space-y-4">
                <div>
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 uppercase tracking-wider block w-fit mb-3">
                    Nivel 1 • Mes 1 (2 h/día)
                  </span>
                  <h3 className="text-sm font-black text-white leading-snug">Jornada Parcial 25%</h3>
                  <div className="my-3 py-2 px-3 rounded-xl bg-black/40 border border-emerald-500/20">
                    <p className="text-lg font-black text-emerald-300 font-mono">$120.50 USD Fijo</p>
                    <p className="text-[10px] text-emerald-400/80 font-mono">+ 20% Comis. + IESS</p>
                  </div>
                  <ul className="text-xs text-slate-300 space-y-2">
                    <li>• 2 horas diarias (10 h/semana) — Sueldo legal 25% del SBU.</li>
                    <li>• Cumplimiento de 7 actividades y 5 números diarios de empresas.</li>
                    <li>• &gt;80% efectividad desbloquea bono $50 y ascenso al Mes 2.</li>
                  </ul>
                </div>
                <div className="p-2.5 rounded-lg bg-emerald-950/40 border border-emerald-500/20 text-[11px] text-emerald-200">
                  $120,50 USD fijos + IESS + 20% comisiones + bono $50 por metas.
                </div>
              </div>

              {/* Nivel 3 */}
              <div className="p-5 rounded-2xl bg-[#141026] border border-purple-500/40 flex flex-col justify-between space-y-4">
                <div>
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 border border-purple-500/30 uppercase tracking-wider block w-fit mb-3">
                    Nivel 2 • Mes 2 (4 h/día)
                  </span>
                  <h3 className="text-sm font-black text-white leading-snug">Jornada Parcial 50%</h3>
                  <div className="my-3 py-2 px-3 rounded-xl bg-black/40 border border-purple-500/20">
                    <p className="text-lg font-black text-purple-300 font-mono">$241.00 USD Fijo</p>
                    <p className="text-[10px] text-purple-400/80 font-mono">+ 20% Comis. + Bono $65</p>
                  </div>
                  <ul className="text-xs text-slate-300 space-y-2">
                    <li>• 4 horas diarias (20 h/semana) — Sueldo legal 50% del SBU.</li>
                    <li>• 7 números diarios comprobables + 5 llamadas semanales.</li>
                    <li>• <strong className="text-purple-300">Cerrar al menos 1 venta en el mes.</strong></li>
                  </ul>
                </div>
                <div className="p-2.5 rounded-lg bg-purple-950/40 border border-purple-500/20 text-[11px] text-purple-200">
                  $241,00 USD fijos + IESS + 20% comisión + bono $65 + leads.
                </div>
              </div>

              {/* Nivel 4 */}
              <div className="p-5 rounded-2xl bg-[#1c0f18] border-2 border-rose-500/60 flex flex-col justify-between space-y-4">
                <div>
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-rose-500/25 text-rose-300 border border-rose-500/40 uppercase tracking-wider block w-fit mb-3">
                    Nivel 3 • Mes 3 (8 h/día)
                  </span>
                  <h3 className="text-sm font-black text-white leading-snug">Puesto Fijo Completo</h3>
                  <div className="my-3 py-2 px-3 rounded-xl bg-black/40 border border-rose-500/30">
                    <p className="text-lg font-black text-rose-300 font-mono">$482.00 USD Fijo</p>
                    <p className="text-[10px] text-rose-400/80 font-mono">SBU 2026 + 20% Comis.</p>
                  </div>
                  <ul className="text-xs text-slate-300 space-y-2">
                    <li>• Jornada 9:00 AM – 5:00 PM (40 h/semana) con PC + celular.</li>
                    <li>• Mínimo 1–3 llamadas diarias + 25 contactos alto valor/sem.</li>
                    <li>• <strong className="text-rose-300">Meta semanal 3 propias + 1 asignada.</strong></li>
                  </ul>
                </div>
                <div className="p-2.5 rounded-lg bg-rose-950/50 border border-rose-500/30 text-[11px] text-rose-200 font-medium">
                  $482,00 USD fijos (SBU) + IESS + 20% comisión + bonos formales.
                </div>
              </div>
            </div>

            {/* SISTEMA DE PUNTOS ATOMIC */}
            <div id="puntos" className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-[#0c1a30] via-[#081224] to-[#050b18] border-2 border-cyan-500/50 space-y-6">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-cyan-500/30 pb-5">
                <div className="space-y-1">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/20 border border-cyan-400/40 text-cyan-300 font-mono text-xs font-bold uppercase tracking-widest">
                    <Sparkles size={13} className="text-cyan-400" />
                    <span>Gamificación y Reconocimientos Semanales</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-black text-white font-heading">
                    Sistema de Puntos ATOMIC: Recompensas y Bonos
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 max-w-2xl">
                    Cada número prospectado, cotización y cierre suma puntos en tu ranking para bonos y reconocimientos.
                  </p>
                </div>
                <span className="px-4 py-2 rounded-xl bg-cyan-950/80 border border-cyan-500/40 text-cyan-200 font-mono text-xs font-black uppercase">
                  Lunes a Viernes
                </span>
              </div>

              <div className="grid sm:grid-cols-3 gap-4">
                <div className="p-4 rounded-2xl bg-black/40 border border-cyan-500/30 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-mono font-bold text-cyan-400 uppercase">Prospección</span>
                    <span className="px-2.5 py-1 rounded-lg bg-cyan-500/20 text-cyan-300 font-mono font-black text-xs">+10 PUNTOS</span>
                  </div>
                  <h4 className="text-sm font-black text-white">Contacto Calificado Extraído</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Registrar en plataforma el WhatsApp del prospecto con evidencia válida de prospección.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-black/40 border border-amber-500/30 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-mono font-bold text-amber-400 uppercase">Interacción</span>
                    <span className="px-2.5 py-1 rounded-lg bg-amber-500/20 text-amber-300 font-mono font-black text-xs">+25 PUNTOS</span>
                  </div>
                  <h4 className="text-sm font-black text-white">Cotización Formal o Llamada</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Prospecto que recibe proforma oficial emitida en plataforma o llamada comercial.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-black/40 border border-emerald-500/30 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-mono font-bold text-emerald-400 uppercase">Cierre Efectivo</span>
                    <span className="px-2.5 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 font-mono font-black text-xs">+100 PUNTOS</span>
                  </div>
                  <h4 className="text-sm font-black text-white">Venta Concretada (20% Comisión)</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Venta acreditada en planes fijos (+20% comisión cobrable a los 15 días, o +10% extra en ciclo de 30 días).
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── 4. LAS 7 ACTIVIDADES DIARIAS + MATRIZ DE CONTROL (EXPLICACIÓN LARGA) ── */}
        <section id="actividades" className="max-w-7xl mx-auto px-6 space-y-8 scroll-mt-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-800 pb-4">
            <div>
              <span className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-widest block mb-1">
                Explicación Detallada · Plan Escalonado
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-white font-heading">
                Las 7 Actividades Ordinarias y Matriz de Constancias
              </h2>
              <p className="text-slate-400 text-xs sm:text-sm mt-1 max-w-2xl">
                Detalle completo de las actividades diarias requeridas para escalar en la carrera de sueldo fijo.
              </p>
            </div>
            <span className="px-3.5 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-cyan-300 font-mono text-xs font-bold shrink-0">
              Meta Mensual: &gt;80% Cumplimiento
            </span>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {ACTIVIDADES_ESCALONADO.map((act) => {
              const Icon = act.icono
              return (
                <div
                  key={act.numero}
                  className="p-5 rounded-2xl bg-[#0b101d] border border-slate-800 hover:border-slate-700 transition-all flex items-start gap-4"
                >
                  <div className="w-10 h-10 rounded-xl bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 font-mono font-black flex items-center justify-center shrink-0">
                    {act.numero}
                  </div>
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <Icon size={15} className="text-cyan-400" />
                      <h3 className="text-sm sm:text-base font-bold text-white">{act.titulo}</h3>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                        {act.meta}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 leading-relaxed">{act.descripcion}</p>
                    <div className="text-[11px] font-mono text-slate-400 pt-1">
                      <strong className="text-slate-200">Canal:</strong> {act.canal} ·{" "}
                      <strong className="text-slate-200">Evidencia:</strong> {act.evidencia}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Matriz de Control */}
          <div className="overflow-x-auto rounded-2xl border border-slate-800 bg-[#0b101d]">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-900 text-slate-300 font-mono uppercase text-[11px]">
                  <th className="py-3 px-4 border-b border-slate-800">Actividad del Plan Escalonado</th>
                  <th className="py-3 px-4 border-b border-slate-800 text-center">Frecuencia</th>
                  <th className="py-3 px-4 border-b border-slate-800 text-center">Grupo WA</th>
                  <th className="py-3 px-4 border-b border-slate-800 text-center">Plataforma</th>
                  <th className="py-3 px-4 border-b border-slate-800 text-center">Zoom</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 text-slate-300">
                {MATRIZ_CONTROL.map((row) => (
                  <tr key={row.actividad}>
                    <td className="py-3 px-4 font-semibold text-white">{row.actividad}</td>
                    <td className="py-3 px-4 text-center font-mono">{row.frecuencia}</td>
                    <td className="py-3 px-4 text-center font-black text-emerald-400">
                      {row.grupo ? "X" : "—"}
                    </td>
                    <td className="py-3 px-4 text-center font-black text-cyan-400">
                      {row.plataforma ? "X" : "—"}
                    </td>
                    <td className="py-3 px-4 text-center font-black text-indigo-400">
                      {row.zoom ? "X" : "—"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* ── 5. REGLAS UNIVERSALES DEL ECOSISTEMA ── */}
        <section className="max-w-7xl mx-auto px-6">
          <UniversalEcosystemRules variant="dark" />
        </section>

        {/* ── 6. COBERTURA REMOTA + MANUAL INTERACTIVO DE 30 DÍAS ── */}
        <section id="manual" className="max-w-7xl mx-auto px-6 space-y-8 scroll-mt-24">
          <div className="rounded-3xl border border-slate-800 bg-[#0b101d] p-6 sm:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
              <div>
                <span className="text-[11px] font-mono font-bold text-cyan-400 uppercase tracking-wider block">
                  Simulador de Seguimiento · Plan 30 Días
                </span>
                <h3 className="text-lg sm:text-2xl font-black text-white">
                  Cuadrícula Diaria de Asistencia y Evidencias (30 Días)
                </h3>
              </div>
              <Link
                href="/register/vendedor"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-cyan-300 hover:underline"
              >
                <span>Ir al Registro de Vendedor</span>
                <ExternalLink size={13} />
              </Link>
            </div>

            <div className="grid grid-cols-5 sm:grid-cols-6 md:grid-cols-10 gap-2">
              {Array.from({ length: 30 }, (_, i) => i + 1).map((dayNum) => {
                const isPast = dayNum < 4
                const isSelected = selectedDayDemo === dayNum
                const isToday = dayNum === 4
                return (
                  <button
                    key={dayNum}
                    type="button"
                    onClick={() => setSelectedDayDemo(dayNum)}
                    className={`p-2 rounded-xl border text-center transition-all cursor-pointer ${
                      isSelected
                        ? "border-cyan-400 bg-cyan-500/20 text-white"
                        : isPast
                          ? "border-emerald-500/40 bg-emerald-950/30 text-emerald-300"
                          : isToday
                            ? "border-blue-500/40 bg-blue-950/30 text-blue-300"
                            : "border-slate-800 bg-slate-900/60 text-slate-400"
                    }`}
                  >
                    <div className="text-[10px] font-mono font-bold">Día {dayNum}</div>
                    <div className="text-xs font-black mt-0.5">
                      {isPast ? "OK" : isToday ? "Hoy" : "•"}
                    </div>
                  </button>
                )
              })}
            </div>

            <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-300">
              <div className="flex items-center gap-2">
                <Calendar size={16} className="text-cyan-400 shrink-0" />
                <span>
                  <strong className="text-white">Día {selectedDayDemo} seleccionado:</strong> Sube tus evidencias en{" "}
                  <code className="text-cyan-300">/dashboard/asistencia</code> para tu evaluación de desempeño (Día 7 y Día 15) y ascenso de jornada.
                </span>
              </div>
              <a
                href={whatsappEscalonado}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-black uppercase tracking-wider shrink-0"
              >
                Iniciar Plan por WhatsApp
              </a>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-10 items-center bg-[#0b101d] border border-slate-800 rounded-3xl p-8 sm:p-10">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-300 font-mono text-xs font-bold uppercase tracking-wider">
                <Globe size={14} className="text-blue-400" /> Cobertura Nacional y Remota
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-white font-heading leading-tight">
                Escalafón Transparente 100% Auditable
              </h2>
              <p className="text-slate-400 text-sm leading-relaxed">
                Cada actividad, contacto registrado, llamada y cotización queda respaldada en tu perfil dentro del sistema ATOMIC.
              </p>
              <div className="space-y-2.5">
                {[
                  "Escalafón legal por jornada ($120,50 → $241 → $482 SBU) + IESS desde el día 1.",
                  "20% de comisión directa en planes laborales + bonos y reconocimientos.",
                  "Cobro de comisiones a los 15 días de su validación (+10% extra en ciclo de 30 días).",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-300">
                    <Check size={15} className="text-emerald-400 shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-8 rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-cyan-950/30 border border-slate-700 text-center space-y-4">
              <div className="w-14 h-14 mx-auto rounded-2xl bg-cyan-500/20 border border-cyan-400/40 flex items-center justify-center text-cyan-300">
                <Briefcase size={26} />
              </div>
              <h3 className="text-xl sm:text-2xl font-black text-white">
                Comienza Tu Plan Escalonado Hoy
              </h3>
              <p className="text-xs text-slate-300 max-w-md mx-auto">
                Crea tu usuario en la plataforma, agenda tu roleplay de ingreso y escala progresivamente hacia sueldos fijos ($482 SBU), 20% de comisión y bonos.
              </p>
              <div className="flex flex-wrap justify-center gap-3 pt-2">
                <Link
                  href="/register/vendedor"
                  className="px-6 py-3 rounded-xl bg-white text-slate-950 font-black text-xs uppercase tracking-wider hover:bg-slate-200 transition-all"
                >
                  Postular Ahora
                </Link>
                <Link
                  href="/web/precios-vendedor"
                  className="px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-600 text-slate-200 font-bold text-xs transition-all"
                >
                  Portal de Precios
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
