"use client"

import React from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Cpu,
  GraduationCap,
  MapPin,
  Network,
  PhoneCall,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Users,
  Wrench,
} from "lucide-react"
import {
  EcosistemaHeader,
  UniversalEcosystemRules,
} from "@/components/ecosistema/EcosistemaSharedComponents"
import { buildWhatsappHref } from "@/lib/ecosistemaAtomicConfig"

const GROUP_OBJECTIVES = [
  {
    icon: GraduationCap,
    badge: "Objetivo #1 · Formación",
    title: "Capacitarnos Continuamente",
    desc: "Acceso a formación técnica especializada en seguridad electrónica, CCTV IP/Wi-Fi, cercos eléctricos, control de acceso, domótica, redes y puesta en marcha de equipos corporativos.",
  },
  {
    icon: TrendingUp,
    badge: "Objetivo #2 · Escalafón Técnico",
    title: "Subir de Nivel Profesional",
    desc: "Evoluciona desde instalador base hacia especialista homologado para proyectos de alta complejidad industrial, condominios, hospitales y empresas.",
  },
  {
    icon: Network,
    badge: "Objetivo #3 · Colaboración",
    title: "Referirnos Trabajos Entre Colegas",
    desc: "Cuando un cliente o proyecto requiere cobertura en otra provincia o especialidad distinta, nos referimos trabajos mutuamente dentro de la comunidad de confianza.",
  },
  {
    icon: Wrench,
    badge: "Objetivo #4 · Cobertura Nacional",
    title: "Responder a Temas de la Empresa (+100 Especialistas)",
    desc: "Formar un espacio sólido con más de 100 especialistas alrededor del país preparados para responder con rapidez a instalaciones, mantenimientos y garantías de ATOMIC.",
  },
]

const SPECIALTIES = [
  "Cámaras de Seguridad CCTV, IP, 4K y Wi-Fi",
  "Videoporteros, Citofonía y Control de Acceso Biométrico",
  "Cercos Eléctricos Perimetrales y Alarmas Comunitarias",
  "Barreras Vehiculares Automáticas, Torniquetes y Motores",
  "Cableado Estructurado, Redes Ubiquiti / MikroTik y Fibra",
  "Generadores Eléctricos, Cargadores EV y Energía Solar",
]

export default function TecnicosAsociadosClient() {
  const whatsappTecnicos = buildWhatsappHref(
    "Hola Ecosistema ATOMIC! Soy técnico/especialista y deseo postular al área independiente de Técnicos Asociados (+100 especialistas a nivel nacional)."
  )

  return (
    <div className="min-h-screen bg-[#04080e] text-slate-100 font-sans selection:bg-emerald-500/30 overflow-x-hidden">
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-8%] w-[45%] h-[45%] rounded-full bg-emerald-600/15 blur-[150px]" />
        <div className="absolute bottom-[-10%] right-[-8%] w-[45%] h-[45%] rounded-full bg-cyan-600/10 blur-[150px]" />
      </div>

      <EcosistemaHeader
        currentSlug="tecnicos-asociados"
        ctaHref="/register/tecnico"
        ctaLabel="Registro Técnico"
        theme="dark"
      />

      <main className="relative z-10 pt-12 pb-24 space-y-16">
        {/* HERO */}
        <section className="max-w-7xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl mx-auto space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 font-mono text-xs font-bold uppercase tracking-widest">
              <Sparkles size={14} /> Área Independiente · Técnicos Asociados ATOMIC
            </div>

            <h1 className="text-3xl sm:text-5xl md:text-6xl font-black text-white tracking-tight leading-tight">
              Red Nacional de <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 via-teal-300 to-cyan-300">
                Técnicos Asociados (+100 Especialistas)
              </span>
            </h1>

            <p className="text-sm sm:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed">
              Un espacio independiente creado para técnicos e instaladores en todo el país con el objetivo claro de{" "}
              <strong className="text-white">capacitarnos, subir de nivel, referirnos trabajos</strong> y contar con una comunidad de{" "}
              <strong className="text-emerald-300">más de 100 especialistas alrededor del país</strong> listos para responder a los proyectos y requerimientos técnicos de la empresa.
            </p>

            {/* Quick KPI pills */}
            <div className="flex flex-wrap items-center justify-center gap-3 text-xs font-mono">
              <span className="px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-emerald-300 flex items-center gap-2">
                <Users size={15} /> +100 Especialistas en Todo el País
              </span>
              <span className="px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-cyan-300 flex items-center gap-2">
                <MapPin size={15} /> Cobertura Nacional de Proyectos
              </span>
              <span className="px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-amber-300 flex items-center gap-2">
                <ShieldCheck size={15} /> Red Homologada ATOMIC
              </span>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
              <Link
                href="/register/tecnico"
                className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-black text-sm uppercase tracking-wider transition-all shadow-xl flex items-center justify-center gap-2"
              >
                <span>Registrarme como Técnico Asociado</span>
                <ArrowRight size={18} />
              </Link>
              <a
                href={whatsappTecnicos}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/15 text-white font-bold text-sm transition-all flex items-center justify-center gap-2"
              >
                <PhoneCall size={16} className="text-emerald-400" />
                <span>Postular por WhatsApp Técnico</span>
              </a>
            </div>
          </motion.div>
        </section>

        {/* OBJETIVOS Y BENEFICIOS DEL GRUPO */}
        <section className="max-w-7xl mx-auto px-6 space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-widest">
              Objetivos y Beneficios del Grupo
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-white">
              ¿Por Qué Pertenecer a Técnicos Asociados ATOMIC?
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {GROUP_OBJECTIVES.map((obj) => {
              const Icon = obj.icon
              return (
                <div
                  key={obj.title}
                  className="p-6 rounded-3xl bg-white/[0.04] border border-white/10 hover:border-emerald-400/40 transition-all space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono font-bold text-emerald-300 uppercase">
                      {obj.badge}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-emerald-500/15 text-emerald-400 flex items-center justify-center">
                      <Icon size={20} />
                    </div>
                  </div>
                  <h3 className="text-base font-black text-white">{obj.title}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">{obj.desc}</p>
                </div>
              )
            })}
          </div>
        </section>

        {/* ESPECIALIDADES Y COBERTURA */}
        <section className="max-w-7xl mx-auto px-6">
          <div className="rounded-3xl bg-[#09131d] border border-emerald-500/30 p-7 sm:p-10 grid lg:grid-cols-2 gap-8 items-center">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-300 text-xs font-mono font-bold uppercase">
                <Cpu size={14} /> Áreas Técnicas de Despliegue
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-white">
                Especialidades que Atendemos Juntos en Todo el País
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Cada proyecto residencial, comercial o industrial comercializado por la red comercial encuentra respaldo de instalación, soporte y postventa en nuestra red nacional de técnicos asociados.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              {SPECIALTIES.map((spec) => (
                <div
                  key={spec}
                  className="p-3.5 rounded-2xl bg-black/40 border border-white/10 flex items-start gap-2.5 text-xs text-slate-200"
                >
                  <CheckCircle2 size={15} className="text-emerald-400 shrink-0 mt-0.5" />
                  <span>{spec}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* REGLAS UNIVERSALES DEL ECOSISTEMA */}
        <section className="max-w-7xl mx-auto px-6">
          <UniversalEcosystemRules variant="dark" />
        </section>

        {/* CTA FINAL */}
        <section className="max-w-7xl mx-auto px-6">
          <div className="p-8 md:p-12 rounded-[2rem] bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 text-slate-950 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl">
            <div className="space-y-2 text-center md:text-left">
              <h2 className="text-2xl sm:text-3xl font-black text-white">
                Súmate a la Red de +100 Especialistas en Ecuador
              </h2>
              <p className="text-emerald-50 text-xs sm:text-sm max-w-xl">
                Crea tu ficha técnica hoy mismo para capacitarte, subir de nivel y recibir o referir proyectos reales con respaldo ATOMIC.
              </p>
            </div>
            <Link
              href="/register/tecnico"
              className="px-7 py-4 rounded-2xl bg-slate-950 hover:bg-slate-900 text-white font-black text-xs uppercase tracking-wider shrink-0 flex items-center gap-2 shadow-lg"
            >
              <span>Crear Perfil Técnico</span>
              <ArrowRight size={15} className="text-emerald-400" />
            </Link>
          </div>
        </section>
      </main>
    </div>
  )
}
