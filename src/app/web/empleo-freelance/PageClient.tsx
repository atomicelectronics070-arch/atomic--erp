"use client"

import React from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import {
  ArrowRight,
  Award,
  CheckCircle2,
  ChevronRight,
  DollarSign,
  FileText,
  GraduationCap,
  Share2,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
} from "lucide-react"
import {
  EcosistemaHeader,
  UniversalEcosystemRules,
} from "@/components/ecosistema/EcosistemaSharedComponents"
import { buildWhatsappHref } from "@/lib/ecosistemaAtomicConfig"

const AFFILIATE_CONDITIONS = [
  {
    number: "1",
    icon: Share2,
    badge: "100% Libre y Flexible",
    title: "Sin Horarios ni Asistencia Obligatoria",
    desc: "Trabajas a tu propio ritmo desde tu celular o computadora. No hay horarios fijos, no hay marcación obligatoria ni reuniones obligatorias.",
  },
  {
    number: "2",
    icon: DollarSign,
    badge: "Desde la Venta #1",
    title: "15% de Comisión por Venta Cobrada",
    desc: "Ganas 15% directo sobre ventas cerradas y cobradas desde tu primera operación, con liquidación a los 15 días (o +10% extra si acumulas a ciclo de 30 días).",
  },
  {
    number: "3",
    icon: FileText,
    badge: "Facturación SRI",
    title: "RUC Activo y Factura Electrónica",
    desc: "Al operar como afiliado independiente sin relación laboral, emites tu factura electrónica (o comprobante autorizado) por tus comisiones ganadas, sujeto a retenciones de ley.",
  },
  {
    number: "4",
    icon: CheckCircle2,
    badge: "Transparencia",
    title: "Precios Oficiales y Respeto de Marca",
    desc: "Comparte el catálogo oficial ATOMIC respetando los precios vigentes y usando el cotizador o enlace asignado para acreditar correctamente tus referidos.",
  },
]

const AFFILIATE_BENEFITS = [
  {
    icon: DollarSign,
    title: "15% Directo + Bono +10% a 30 Días",
    desc: "Sin bloqueos de 30 días: cobras a los 15 días de validado el pago del cliente, o ganas +10% adicional si aguantas a ciclo de 30 días.",
  },
  {
    icon: TrendingUp,
    title: "Puerta Directa al Empleo Fijo",
    desc: "Los afiliados que demuestran cierres constantes tienen prioridad directa para recibir oferta de Plan Escalonado o Empleo Fijo ($482 SBU).",
  },
  {
    icon: GraduationCap,
    title: "Comunidad y Capacitaciones Abiertas",
    desc: "Acceso 100% voluntario al grupo de comunidad, material gráfico de anuncios y sesiones abiertas para mejorar tus ventas.",
  },
  {
    icon: Award,
    title: "Catálogo Multi-Categoría y Cotizador",
    desc: "Acceso a todo el portafolio de tecnología, seguridad, energía y maquinaria para ofrecer soluciones reales en todo el país.",
  },
]

export default function EmpleoFreelancePageClient() {
  const whatsappAfiliados = buildWhatsappHref(
    "Hola Ecosistema ATOMIC! Quiero unirme al Programa de Afiliados ATOMIC (15% de comisión, sin horarios fijos, cobro contra factura desde la venta #1)."
  )

  return (
    <div className="min-h-screen bg-[#04060f] text-slate-200 selection:bg-amber-500/30 font-sans overflow-x-hidden">
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[45%] h-[45%] rounded-full bg-amber-600/15 blur-[140px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[45%] h-[45%] rounded-full bg-orange-600/10 blur-[140px]" />
      </div>

      <EcosistemaHeader
        currentSlug="comunidad-bajo-comision"
        ctaHref="/register/vendedor"
        ctaLabel="Unirme como Afiliado (15%)"
        theme="dark"
      />

      <main className="relative z-10 pt-12 pb-24 space-y-16">
        {/* 1. HERO SECTION */}
        <section className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-amber-500/35 bg-amber-500/10 text-amber-300 font-bold text-xs uppercase tracking-widest">
              <Sparkles size={14} /> Visión Social & Amigable • 100% Libre
            </div>

            <h1 className="text-3xl sm:text-5xl md:text-6xl font-black text-white tracking-tight leading-tight">
              Programa de Afiliados <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-orange-400 to-rose-400">
                ATOMIC (15% Comisión)
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-300 font-medium leading-relaxed max-w-3xl mx-auto">
              Área independiente del <strong className="text-white">Ecosistema ATOMIC</strong> diseñada bajo una visión social y abierta:
              comparte nuestro catálogo, refiere clientes o cierra ventas a tu ritmo,{" "}
              <strong className="text-amber-300">sin horarios ni ataduras</strong>, ganando{" "}
              <strong className="text-amber-300">15% de comisión</strong> desde tu primera venta.
            </p>

            {/* Legal clarity banner */}
            <div className="max-w-3xl mx-auto rounded-2xl border border-emerald-500/40 bg-emerald-950/30 p-4 text-xs sm:text-sm text-emerald-100 flex items-start gap-3 text-left">
              <ShieldCheck size={20} className="text-emerald-400 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <strong className="text-white block">
                  Modalidad Independiente Transparente (Contrato Civil / RUC):
                </strong>
                <span>
                  Como Afiliado ATOMIC <strong className="text-emerald-300">no tienes horarios fijos, no marcas asistencia y no estás obligado a asistir a reuniones</strong>.
                  Ganas <strong className="text-amber-300">15% de comisión</strong> desde tu primera venta cobrada (contra factura electrónica) y, si demuestras cierres constantes, obtienes pase prioritario a{" "}
                  <strong className="text-white">Empleo Escalonado o Fijo ($482 SBU)</strong>.
                </span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
              <Link
                href="/register/vendedor"
                className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 hover:from-amber-400 hover:to-rose-400 text-black font-black text-sm uppercase tracking-wider transition-transform hover:scale-[1.02] shadow-xl flex items-center justify-center gap-2"
              >
                <span>Registrarme como Afiliado (15%)</span>
                <ArrowRight size={18} />
              </Link>
              <a
                href={whatsappAfiliados}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/15 text-white font-bold text-sm transition-colors flex items-center justify-center gap-2"
              >
                <span>Solicitar Acceso por WhatsApp</span>
              </a>
            </div>
          </motion.div>
        </section>

        {/* 2. REGLAS DEL PROGRAMA DE AFILIADOS */}
        <section className="max-w-7xl mx-auto px-6">
          <div className="p-7 sm:p-10 rounded-[2rem] bg-gradient-to-b from-[#101736] via-[#0b1026] to-[#050814] border-2 border-amber-500/40 shadow-[0_0_60px_rgba(245,158,11,0.16)] space-y-8">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-white/10 pb-6">
              <div>
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/15 border border-amber-500/40 text-amber-300 font-mono text-xs font-bold uppercase tracking-widest mb-3">
                  <Target size={14} /> Cómo Funciona el Programa de Afiliados
                </span>
                <h2 className="text-2xl sm:text-4xl font-black text-white">
                  Reglas Claras de Afiliación Libre (Sin Subordinación)
                </h2>
                <p className="text-slate-300 text-sm mt-2 max-w-2xl">
                  Diseñado para emprendedores, estudiantes con RUC, creadores o contactos que desean comisionar con total libertad:
                </p>
              </div>
              <span className="px-4 py-2 rounded-xl bg-amber-500 text-black font-black text-xs uppercase tracking-wider shrink-0">
                15% Comisión Directa
              </span>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {AFFILIATE_CONDITIONS.map((item) => {
                const Icon = item.icon
                return (
                  <div
                    key={item.number}
                    className="p-6 rounded-3xl bg-white/5 border border-white/10 space-y-4 hover:border-amber-400/40 transition-all"
                  >
                    <div className="flex items-center justify-between">
                      <div className="w-11 h-11 rounded-2xl bg-amber-500/20 text-amber-300 flex items-center justify-center font-black text-lg">
                        {item.number}
                      </div>
                      <Icon size={20} className="text-amber-400" />
                    </div>
                    <div className="space-y-1">
                      <span className="text-[10px] font-mono text-amber-300 font-bold uppercase">
                        {item.badge}
                      </span>
                      <h3 className="text-base font-bold text-white leading-snug">
                        {item.title}
                      </h3>
                    </div>
                    <p className="text-slate-400 text-xs leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* 3. BENEFICIOS DEL PROGRAMA */}
        <section className="max-w-7xl mx-auto px-6 space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="text-2xl sm:text-4xl font-black text-white">
              Beneficios para Afiliados ATOMIC
            </h2>
            <p className="text-slate-400 text-sm">
              Genera ingresos variables sin techo y accede voluntariamente a nuestras herramientas y comunidad.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {AFFILIATE_BENEFITS.map((b) => {
              const Icon = b.icon
              return (
                <div
                  key={b.title}
                  className="p-6 rounded-3xl bg-white/5 border border-white/10 space-y-3 hover:border-amber-500/40 transition-all"
                >
                  <div className="w-11 h-11 rounded-2xl bg-amber-500/15 text-amber-400 flex items-center justify-center">
                    <Icon size={20} />
                  </div>
                  <h3 className="text-base font-bold text-white">{b.title}</h3>
                  <p className="text-slate-400 text-xs leading-relaxed">{b.desc}</p>
                </div>
              )
            })}
          </div>
        </section>

        {/* 4. REGLAS UNIVERSALES DEL ECOSISTEMA */}
        <section className="max-w-7xl mx-auto px-6">
          <UniversalEcosystemRules variant="dark" />
        </section>

        {/* 5. CTA FINAL Y ENLACES A OTROS APARTADOS */}
        <section className="max-w-7xl mx-auto px-6">
          <div className="p-8 md:p-12 rounded-[2rem] bg-gradient-to-r from-amber-600 via-orange-600 to-rose-600 text-black flex flex-col lg:flex-row items-center justify-between gap-8 shadow-2xl">
            <div className="space-y-3 text-center lg:text-left">
              <h2 className="text-2xl sm:text-4xl font-black text-white leading-tight">
                ¿Prefieres un Plan con Sueldo Fijo o Tienes Experiencia?
              </h2>
              <p className="text-amber-100 font-medium text-sm max-w-2xl">
                Si buscas sueldo fijo escalonado por jornada ($120,50 → $241 → $482) o un puesto fijo directo de $482/mes (SBU 2026) al 20% de comisión con IESS, visita nuestros apartados laborales.
              </p>
            </div>

            <div className="flex flex-wrap justify-center gap-3 shrink-0">
              <Link
                href="/register/vendedor"
                className="px-6 py-3.5 rounded-2xl bg-black text-white hover:bg-slate-900 font-black text-xs uppercase tracking-wider transition-all flex items-center gap-2 shadow-xl"
              >
                <span>Registrarme como Afiliado (15%)</span>
                <ChevronRight size={16} className="text-amber-400" />
              </Link>
              <Link
                href="/web/empleo"
                className="px-5 py-3.5 rounded-2xl bg-white/95 text-slate-950 hover:bg-white font-black text-xs uppercase tracking-wider transition-all"
              >
                Ver Plan Escalonado →
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
