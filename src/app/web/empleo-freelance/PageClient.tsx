"use client"

import React from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import {
  ArrowRight,
  Award,
  CalendarCheck,
  CheckCircle2,
  ChevronRight,
  DollarSign,
  FileText,
  GraduationCap,
  Layers,
  PhoneCall,
  Share2,
  ShieldAlert,
  Sparkles,
  Target,
  Users,
  Video,
} from "lucide-react"
import {
  EcosistemaHeader,
  UniversalEcosystemRules,
} from "@/components/ecosistema/EcosistemaSharedComponents"
import { buildWhatsappHref } from "@/lib/ecosistemaAtomicConfig"

const GROUP_CONDITIONS = [
  {
    number: "1",
    icon: Share2,
    color: "amber",
    badge: "Publicidad Asignada",
    title: "Publicaciones Plan con Asignación de Anuncios",
    desc: "Realizar tus publicaciones siguiendo el plan con asignación oficial de anuncios entregados por coordinación dentro de la comunidad.",
  },
  {
    number: "2",
    icon: PhoneCall,
    color: "cyan",
    badge: "Prospección Activa",
    title: "Extraer Números de Prospectos y Escribirles",
    desc: "Investigar y extraer números reales de clientes potenciales, registrarlos y escribirles directamente presentando nuestras líneas de productos y servicios.",
  },
  {
    number: "3",
    icon: CalendarCheck,
    color: "emerald",
    badge: "Mínimo 3 Días / Semana",
    title: "Asistencia al Menos 3 Veces a la Semana",
    desc: "Registrar tu asistencia activa en la plataforma al menos 3 veces por semana para mantener vigente tu pertenencia dentro de la comunidad comercial.",
  },
  {
    number: "4",
    icon: Video,
    color: "indigo",
    badge: "Mínimo 2 Días / Semana",
    title: "Conectarse a Reuniones al Menos 2 Veces a la Semana",
    desc: "Asistir y participar en las reuniones operativas oficiales del equipo al menos 2 veces a la semana para alineación, lanzamientos y metas.",
  },
]

const GROUP_BENEFITS = [
  {
    icon: DollarSign,
    title: "15% de Comisión por Pertenecer al Grupo",
    desc: "Los integrantes que solo pertenecen a la comunidad 100% bajo comisión reciben 15% directo por venta concretada.",
  },
  {
    icon: Award,
    title: "Bonos, Metas y Recompensas",
    desc: "Acceso a bonos por cumplimiento, metas comerciales e incentivos del grupo tras superar los 30 días mínimos en la comunidad.",
  },
  {
    icon: GraduationCap,
    title: "Pertenencia al Grupo y Capacitaciones",
    desc: "Integración oficial a los grupos operativos, material publicitario, mentoría comercial y acceso a sesiones de capacitación interna.",
  },
  {
    icon: FileText,
    title: "Catálogo Oficial y Cotizador ERP",
    desc: "Genera cotizaciones formales con tu nombre y consulta el inventario en tiempo real desde la plataforma web ATOMIC.",
  },
]

export default function EmpleoFreelancePageClient() {
  const whatsappComunidad = buildWhatsappHref(
    "Hola Ecosistema ATOMIC! Quiero unirme al área de Comunidad 100% Bajo Comisión (15% comisión), con publicaciones asignadas, extracción de prospectos, 3 asistencias/sem y 2 reuniones/sem."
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
        ctaLabel="Unirme al Grupo (15%)"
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
              <Sparkles size={14} /> Ecosistema y Comunidad • 100% Bajo Comisión
            </div>

            <h1 className="text-3xl sm:text-5xl md:text-6xl font-black text-white tracking-tight leading-tight">
              Comunidad Comercial <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-orange-400 to-rose-400">
                100% Bajo Comisión (15%)
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-300 font-medium leading-relaxed max-w-3xl mx-auto">
              Área independiente del <strong className="text-white">Ecosistema ATOMIC</strong> para quienes trabajan{" "}
              <strong className="text-amber-300">100% bajo comisión</strong> solo por pertenecer al grupo. Recibes el{" "}
              <strong className="text-amber-300">15% de comisión</strong>, bonos, metas, recompensas y acceso a capacitaciones.
            </p>

            {/* Notice: Sin Especialidad 30 días + 30 días mínimos */}
            <div className="max-w-3xl mx-auto rounded-2xl border border-rose-500/40 bg-rose-950/30 p-4 text-xs sm:text-sm text-rose-100 flex items-start gap-3 text-left">
              <ShieldAlert size={20} className="text-rose-400 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <strong className="text-white block">
                  Importante sobre Especialidad y Antigüedad (Regla de Grupo):
                </strong>
                <span>
                  Quienes únicamente pertenecen al grupo 100% bajo comisión ganan el{" "}
                  <strong className="text-amber-300">15% de comisión</strong> y{" "}
                  <strong className="text-rose-300 underline">no tendrán especialidad asignada durante los primeros 30 días</strong>.
                  Además, en todas las áreas aplica el mínimo de <strong className="text-white">30 días en la comunidad</strong> (de ley 30 días primero + 1 semana de gracia) para pugnar por metas, bonos o comisiones.
                </span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
              <Link
                href="/register/vendedor"
                className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 hover:from-amber-400 hover:to-rose-400 text-black font-black text-sm uppercase tracking-wider transition-transform hover:scale-[1.02] shadow-xl flex items-center justify-center gap-2"
              >
                <span>Registrarme en Comunidad (15%)</span>
                <ArrowRight size={18} />
              </Link>
              <a
                href={whatsappComunidad}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/15 text-white font-bold text-sm transition-colors flex items-center justify-center gap-2"
              >
                <span>Solicitar Ingreso por WhatsApp</span>
              </a>
            </div>
          </motion.div>
        </section>

        {/* 2. LAS 4 CONDICIONES DE LA COMUNIDAD 100% BAJO COMISIÓN */}
        <section className="max-w-7xl mx-auto px-6">
          <div className="p-7 sm:p-10 rounded-[2rem] bg-gradient-to-b from-[#101736] via-[#0b1026] to-[#050814] border-2 border-amber-500/40 shadow-[0_0_60px_rgba(245,158,11,0.16)] space-y-8">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-white/10 pb-6">
              <div>
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/15 border border-amber-500/40 text-amber-300 font-mono text-xs font-bold uppercase tracking-widest mb-3">
                  <Target size={14} /> Condiciones Obligatorias de Pertenencia
                </span>
                <h2 className="text-2xl sm:text-4xl font-black text-white">
                  Requisitos de la Comunidad 100% Bajo Comisión
                </h2>
                <p className="text-slate-300 text-sm mt-2 max-w-2xl">
                  Para pertenecer al grupo 100% bajo comisión, acceder a bonos, metas, recompensas y capacitaciones al 15%, debes cumplir estos 4 compromisos semanales:
                </p>
              </div>
              <span className="px-4 py-2 rounded-xl bg-amber-500 text-black font-black text-xs uppercase tracking-wider shrink-0">
                15% Comisión Directa
              </span>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {GROUP_CONDITIONS.map((item) => {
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

        {/* 3. BENEFICIOS DEL GRUPO */}
        <section className="max-w-7xl mx-auto px-6 space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="text-2xl sm:text-4xl font-black text-white">
              Beneficios por Pertenecer al Grupo
            </h2>
            <p className="text-slate-400 text-sm">
              Al formar parte activa de la comunidad desbloqueas herramientas, metas, recompensas y capacitaciones continuas.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {GROUP_BENEFITS.map((b) => {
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

        {/* 4. REGLAS UNIVERSALES DEL ECOSISTEMA (30 DÍAS / 15 DÍAS / +10%) */}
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
                Si buscas sueldo fijo escalonado o un puesto fijo directo de $450/mes al 20% de comisión, visita nuestros apartados independientes.
              </p>
            </div>

            <div className="flex flex-wrap justify-center gap-3 shrink-0">
              <Link
                href="/register/vendedor"
                className="px-6 py-3.5 rounded-2xl bg-black text-white hover:bg-slate-900 font-black text-xs uppercase tracking-wider transition-all flex items-center gap-2 shadow-xl"
              >
                <span>Registrarme en Comunidad (15%)</span>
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
