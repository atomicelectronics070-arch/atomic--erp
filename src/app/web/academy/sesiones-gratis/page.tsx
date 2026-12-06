import { Metadata } from "next"
import Link from "next/link"
import { prisma } from "@/lib/prisma"
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Gift,
  PlayCircle,
  Unlock,
} from "lucide-react"
import { EcosistemaHeader } from "@/components/ecosistema/EcosistemaSharedComponents"
import {
  AcademyCategoryCoursesSection,
  AcademyDualApartados,
  AcademyFooter,
  WHATSAPP_SESIONES_GRATIS,
} from "@/components/academy/AcademySharedBlocks"

export const dynamic = "force-dynamic"
export const revalidate = 0

export const metadata: Metadata = {
  title: "Sesiones Gratis & Clases Abiertas | Academia ATOMIC",
  description:
    "Apartado independiente de Sesiones Gratis en Academia ATOMIC: clases abiertas introductorias, demostraciones técnicas sin costo y primera lección abierta.",
  openGraph: {
    title: "Sesiones Gratis & Clases Abiertas | Academia ATOMIC",
    description:
      "Accede gratis a nuestras sesiones abiertas de introducción técnica y comercial antes de unirte a Academia Premium ($100/mes).",
    type: "website",
  },
}

const FREE_OPEN_SESSIONS = [
  {
    badge: "Sesión Abierta #1",
    title: "Introducción a Cámaras CCTV IP, Wi-Fi y Seguridad Residencial",
    desc: "Cómo dimensionar un proyecto básico de videovigilancia, selección de resolución, almacenamiento y topología inicial.",
  },
  {
    badge: "Sesión Abierta #2",
    title: "Demostración Práctica de Control de Acceso & Cercos Eléctricos",
    desc: "Recorrido guiado por cerraduras smart, videoporteros y estándares clave de seguridad perimetral en Ecuador.",
  },
  {
    badge: "Sesión Abierta #3",
    title: "Taller Abierto: Cotizaciones Profesionales y Cierre Comercial",
    desc: "Cómo estructurar una propuesta técnica rentable usando el catálogo ATOMIC sin regalar tu margen.",
  },
]

export default async function AcademySesionesGratisPage() {
  const categories = await prisma.academyCategory.findMany({
    include: {
      courses: {
        where: { published: true },
        include: {
          _count: { select: { lessons: true } },
          lessons: {
            orderBy: { order: "asc" },
            take: 1,
            select: { id: true, title: true, slug: true },
          },
        },
      },
    },
  })

  return (
    <div className="min-h-screen bg-[#040a09] text-slate-100 font-sans selection:bg-emerald-500/30">
      <EcosistemaHeader
        currentSlug="academia-atomic"
        ctaHref="/web/academy/premium"
        ctaLabel="Ver Plan Premium"
        theme="dark"
      />

      {/* Hero Sesiones Gratis */}
      <section className="relative overflow-hidden border-b border-slate-800/80 py-14 sm:py-20">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-[-10%] left-[-5%] w-[45%] h-[65%] rounded-full bg-emerald-600/15 blur-[150px]" />
          <div className="absolute bottom-[-10%] right-[-5%] w-[45%] h-[65%] rounded-full bg-cyan-600/10 blur-[150px]" />
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center space-y-6">
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-400/40 text-emerald-300 text-xs font-mono font-bold uppercase tracking-widest">
            <Gift size={15} />
            <span>Apartado 2 · Sesiones Gratis ($0.00 Acceso Abierto)</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight leading-[1.05]">
            SESIONES <span className="text-emerald-400">GRATIS</span> Y CLASES ABIERTAS
          </h1>

          <p className="text-slate-300 text-sm sm:text-lg max-w-3xl mx-auto leading-relaxed">
            Espacio completamente libre y sin costo para que asistas a nuestras{" "}
            <strong className="text-emerald-300">sesiones abiertas introductorias</strong> y explores las clases iniciales publicadas en nuestra plataforma antes de suscribirte a Academia Premium ($100 USD/mes).
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <a
              href={WHATSAPP_SESIONES_GRATIS}
              target="_blank"
              rel="noopener noreferrer"
              className="px-7 py-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs sm:text-sm uppercase tracking-wider shadow-xl transition-all flex items-center gap-2"
            >
              <PlayCircle size={16} />
              <span>Reservar Cupo en Sesión Gratis</span>
            </a>
            <Link
              href="/academy"
              className="px-6 py-3.5 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/15 text-white font-bold text-xs sm:text-sm uppercase tracking-wider transition-all flex items-center gap-2"
            >
              <Unlock size={15} className="text-emerald-400" />
              <span>Explorar Módulos Abiertos</span>
            </Link>
            <Link
              href="/web/academy/premium"
              className="px-6 py-3.5 rounded-2xl bg-indigo-500/15 hover:bg-indigo-500/25 border border-indigo-400/40 text-indigo-300 font-bold text-xs uppercase tracking-wider transition-all flex items-center gap-2"
            >
              <span>Ver Academia Premium ($100/mes)</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* Próximas Sesiones Introductorias Abiertas */}
      <section className="max-w-7xl mx-auto px-6 py-14 border-b border-slate-800/80 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-widest block mb-1">
              Acceso Gratuito Sin Suscripción
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-white">
              Sesiones Introductorias Gratuitas
            </h2>
          </div>
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 text-xs font-mono font-bold">
            <Calendar size={14} /> Entrada Libre · Cupos Abiertos
          </span>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {FREE_OPEN_SESSIONS.map((ses) => (
            <div
              key={ses.title}
              className="p-6 rounded-3xl bg-[#091614] border border-emerald-500/30 space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <span className="inline-block px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/35 text-emerald-300 text-[10px] font-mono font-black uppercase">
                  {ses.badge}
                </span>
                <h3 className="text-lg font-black text-white leading-snug">{ses.title}</h3>
                <p className="text-xs text-slate-300 leading-relaxed">{ses.desc}</p>
              </div>
              <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs font-bold text-emerald-300">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 size={14} /> Incluido Gratis
                </span>
                <a
                  href={WHATSAPP_SESIONES_GRATIS}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  Solicitar Acceso →
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="py-12 border-b border-slate-800/80">
        <AcademyDualApartados activeTab="gratis" />
      </div>

      {/* Primeras lecciones abiertas del catálogo */}
      <section id="sesiones-abiertas" className="max-w-7xl mx-auto px-6 py-16">
        <AcademyCategoryCoursesSection categories={categories} mode="gratis" />
      </section>

      <AcademyFooter />
    </div>
  )
}
