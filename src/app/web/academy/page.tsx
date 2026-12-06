import { Metadata } from "next"
import Link from "next/link"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import {
  ArrowRight,
  BookOpen,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Clock,
  DollarSign,
  GraduationCap,
  LayoutDashboard,
  PlayCircle,
  Sparkles,
  Video,
} from "lucide-react"
import { EcosistemaHeader } from "@/components/ecosistema/EcosistemaSharedComponents"
import { buildWhatsappHref } from "@/lib/ecosistemaAtomicConfig"

export const dynamic = "force-dynamic"
export const revalidate = 0

export const metadata: Metadata = {
  title: "Academia ATOMIC ($100/mes — Capacitaciones de la Semana) | Formación Profesional",
  description:
    "Apartado independiente de Academia ATOMIC: accede a las capacitaciones de la semana mediante suscripción mensual de $100 USD/mes. Catálogo de cursos de seguridad electrónica, domótica, redes y ventas.",
  openGraph: {
    title: "Academia ATOMIC — Capacitaciones de la Semana ($100 USD/mes)",
    description:
      "Formación técnica y comercial independiente de Empleo con capacitaciones semanales bajo suscripción mensual de $100 USD.",
    type: "website",
  },
}

export default async function AcademyPage() {
  const session = await getServerSession(authOptions)
  const userId = session?.user?.id

  const [categories, userEnrollments] = await Promise.all([
    prisma.academyCategory.findMany({
      include: {
        courses: {
          where: { published: true },
          include: {
            _count: { select: { lessons: true } },
          },
        },
      },
    }),
    userId
      ? prisma.courseEnrollment.findMany({
          where: { userId },
          include: {
            course: {
              include: { category: true },
            },
          },
          take: 3,
          orderBy: { updatedAt: "desc" },
        })
      : [],
  ])

  const whatsappSuscripcion = buildWhatsappHref(
    "Hola Academia ATOMIC! Deseo activar mi suscripción mensual de $100 USD/mes para acceder a las capacitaciones de la semana."
  )

  return (
    <div className="min-h-screen bg-[#050811] text-slate-100 font-sans selection:bg-indigo-500/30">
      <EcosistemaHeader
        currentSlug="academia-atomic"
        ctaHref="/register/academico"
        ctaLabel="Activar $100/mes"
        theme="dark"
      />

      {/* Hero Section: Academia Independiente $100/mes */}
      <section className="relative overflow-hidden border-b border-slate-800/80 py-16 sm:py-24">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-[-10%] left-[-5%] w-[45%] h-[65%] rounded-full bg-indigo-600/15 blur-[150px]" />
          <div className="absolute bottom-[-10%] right-[-5%] w-[45%] h-[65%] rounded-full bg-cyan-600/10 blur-[150px]" />
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-indigo-500/15 border border-indigo-400/40 text-indigo-300 text-xs font-mono font-bold uppercase tracking-widest">
              <GraduationCap size={15} />
              <span>Apartado Independiente de Capacitación · Separado de Empleo</span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight leading-[1.05]">
              ACADEMIA <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-cyan-300 to-blue-400">ATOMIC</span>
            </h1>

            <p className="text-slate-300 text-sm sm:text-lg max-w-2xl leading-relaxed">
              División educativa dedicada exclusivamente a formación técnica, implementación y estrategia comercial. Accede a todas las{" "}
              <strong className="text-white">capacitaciones de la semana</strong> con una membresía clara de{" "}
              <strong className="text-indigo-300">$100 USD al mes</strong>.
            </p>

            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href={whatsappSuscripcion}
                target="_blank"
                rel="noopener noreferrer"
                className="px-7 py-3.5 rounded-2xl bg-gradient-to-r from-indigo-500 to-cyan-500 hover:from-indigo-400 hover:to-cyan-400 text-slate-950 font-black text-xs sm:text-sm uppercase tracking-wider shadow-xl transition-all flex items-center gap-2"
              >
                <DollarSign size={16} />
                <span>Suscribirme ($100 USD/mes)</span>
              </a>
              <Link
                href="/register/academico"
                className="px-6 py-3.5 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/15 text-white font-bold text-xs sm:text-sm uppercase tracking-wider transition-all flex items-center gap-2"
              >
                <span>Crear Cuenta Académica</span>
                <ArrowRight size={15} />
              </Link>
              {session && (
                <Link
                  href="/web/academy/dashboard"
                  className="px-6 py-3.5 rounded-2xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-cyan-300 font-bold text-xs uppercase tracking-wider transition-all flex items-center gap-2"
                >
                  <LayoutDashboard size={16} />
                  <span>Mi Dashboard</span>
                </Link>
              )}
            </div>
          </div>

          {/* Pricing Card: $100 USD / Mes Capacitaciones de la Semana */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl bg-gradient-to-b from-[#101836] via-[#0b1124] to-[#070b17] border-2 border-indigo-400/50 p-7 sm:p-8 shadow-2xl space-y-5">
              <div className="flex items-center justify-between gap-2">
                <span className="px-3 py-1 rounded-full bg-indigo-500/20 border border-indigo-400/40 text-indigo-300 font-mono text-[11px] font-black uppercase">
                  Suscripción Mensual Oficial
                </span>
                <Video size={20} className="text-cyan-400" />
              </div>

              <div>
                <h2 className="text-xl font-black text-white">
                  Acceso a Capacitaciones de la Semana
                </h2>
                <div className="mt-3 flex items-baseline gap-2">
                  <span className="text-4xl sm:text-5xl font-black text-white font-mono">$100</span>
                  <span className="text-sm font-mono font-bold text-indigo-300 uppercase">USD / MES</span>
                </div>
                <p className="text-xs text-slate-400 mt-1">
                  Plan independiente para alumnos, instaladores, emprendedores y profesionales externos o de comunidad.
                </p>
              </div>

              <ul className="space-y-2.5 text-xs sm:text-sm text-slate-200 border-t border-white/10 pt-4">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 size={16} className="text-emerald-400 shrink-0 mt-0.5" />
                  <span>Acceso completo a todas las capacitaciones técnicas y comerciales de la semana.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 size={16} className="text-emerald-400 shrink-0 mt-0.5" />
                  <span>Módulos grabados por categoría y biblioteca práctica 24/7.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 size={16} className="text-emerald-400 shrink-0 mt-0.5" />
                  <span>Resolución de casos reales, diagramas de instalación y soporte técnico.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 size={16} className="text-emerald-400 shrink-0 mt-0.5" />
                  <span>Certificado oficial al completar cada especialidad.</span>
                </li>
              </ul>

              <div className="pt-2 flex flex-col sm:flex-row gap-2.5">
                <a
                  href={whatsappSuscripcion}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3 px-4 rounded-xl bg-indigo-500 hover:bg-indigo-400 text-white font-black text-xs uppercase tracking-wider text-center transition-all"
                >
                  Pagar y Activar $100/Mes →
                </a>
                <a
                  href="#categorias"
                  className="py-3 px-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-200 font-bold text-xs uppercase tracking-wider text-center transition-all"
                >
                  Ver Módulos
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* In Progress Section (logged-in enrolled courses) */}
      {userEnrollments.length > 0 && (
        <section className="bg-[#0a0f1d] border-b border-slate-800">
          <div className="max-w-7xl mx-auto px-6 py-10">
            <div className="flex items-center gap-4 mb-6 border-l-4 border-indigo-500 pl-4">
              <h3 className="text-lg font-black uppercase tracking-tight text-white">
                Continuar Tu Formación
              </h3>
              <Link
                href="/web/academy/dashboard"
                className="text-xs font-bold uppercase tracking-wider text-cyan-400 hover:underline flex items-center gap-1"
              >
                <span>Ver todos</span>
                <ArrowRight size={13} />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {userEnrollments.map((en) => (
                <Link
                  key={en.id}
                  href={`/web/academy/course/${en.course.slug}`}
                  className="group bg-slate-900/80 border border-slate-800 hover:border-indigo-400/50 rounded-2xl p-5 transition-all flex items-center gap-4"
                >
                  <div className="w-14 h-14 bg-indigo-950/60 border border-indigo-500/30 shrink-0 flex items-center justify-center text-indigo-300 relative overflow-hidden rounded-xl">
                    {en.course.imageUrl && (
                      <img
                        src={en.course.imageUrl}
                        alt={en.course.title}
                        className="absolute inset-0 w-full h-full object-cover opacity-30"
                      />
                    )}
                    <PlayCircle size={20} className="relative z-10" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-xs font-black uppercase tracking-tight truncate text-white">
                      {en.course.title}
                    </h4>
                    <div className="mt-2 w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-cyan-400 to-indigo-500"
                        style={{ width: `${en.progress}%` }}
                      />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Main Courses Content Area */}
      <section id="categorias" className="max-w-7xl mx-auto px-6 py-16 space-y-16 scroll-mt-24">
        {categories.length > 0 ? (
          categories.map((cat) => (
            <div key={cat.id} className="space-y-8" id={`cat-${cat.slug}`}>
              <div className="flex flex-col md:flex-row justify-between md:items-end gap-4 border-b border-slate-800 pb-6">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-cyan-400 text-[11px] font-mono font-bold uppercase tracking-widest">
                    <Calendar size={13} />
                    <span>Área de Capacitación · Incluida en Membresía $100/mes</span>
                  </div>
                  <h2 className="text-3xl sm:text-4xl font-black text-white uppercase tracking-tight">
                    {cat.name}
                  </h2>
                </div>
                <span className="px-4 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs font-mono font-bold text-slate-300 uppercase">
                  {cat.courses.length} Módulos Disponibles
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                {cat.courses.map((course) => (
                  <Link
                    key={course.id}
                    href={`/web/academy/course/${course.slug}`}
                    className="group rounded-3xl bg-[#0b1121] border border-slate-800 hover:border-indigo-400/50 transition-all shadow-lg flex flex-col h-full overflow-hidden"
                  >
                    <div className="h-52 bg-slate-900 relative overflow-hidden">
                      {course.imageUrl ? (
                        <img
                          src={course.imageUrl}
                          alt={course.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-indigo-950/60 to-slate-900">
                          <BookOpen size={64} className="text-indigo-400/30" />
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0b1121] via-transparent to-transparent" />
                      <div className="absolute bottom-4 left-5 right-5">
                        <span className="px-2.5 py-1 rounded bg-indigo-600/90 text-white text-[10px] font-mono font-bold uppercase inline-block mb-2">
                          Módulo Semanal
                        </span>
                        <h3 className="text-white text-lg font-black uppercase tracking-tight leading-snug">
                          {course.title}
                        </h3>
                      </div>
                    </div>

                    <div className="p-6 flex-1 flex flex-col">
                      <p className="text-slate-400 text-xs leading-relaxed mb-6 line-clamp-3">
                        {course.description ||
                          "Fórmate en los fundamentos técnicos, implementación y operación práctica con metodología ATOMIC."}
                      </p>

                      <div className="mt-auto pt-4 border-t border-slate-800 flex items-center justify-between">
                        <div className="flex items-center gap-4 text-[11px] font-mono text-slate-400">
                          <span className="flex items-center gap-1.5">
                            <PlayCircle size={14} className="text-cyan-400" />
                            {course._count.lessons} Lecciones
                          </span>
                          <span className="flex items-center gap-1.5">
                            <Clock size={14} className="text-indigo-400" /> Semanal
                          </span>
                        </div>
                        <div className="w-9 h-9 rounded-xl bg-slate-900 border border-slate-700 flex items-center justify-center text-white group-hover:bg-indigo-500 group-hover:border-indigo-400 transition-all">
                          <ChevronRight size={16} />
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          ))
        ) : (
          <div className="py-24 text-center rounded-3xl border-2 border-dashed border-slate-800 bg-[#0b1121]">
            <GraduationCap size={56} className="mx-auto text-indigo-400/50 mb-4" />
            <h3 className="text-xl font-black uppercase text-white tracking-wider">
              Capacitaciones de la Semana — Suscripción $100 USD/Mes
            </h3>
            <p className="text-xs sm:text-sm text-slate-400 mt-2 max-w-lg mx-auto leading-relaxed">
              Los módulos semanales se habilitan directamente en tu cuenta tras activar tu membresía mensual de $100 USD.
            </p>
            <div className="mt-6">
              <a
                href={whatsappSuscripcion}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-indigo-500 hover:bg-indigo-400 text-white font-black text-xs uppercase tracking-wider"
              >
                Activar Membresía ($100/mes)
              </a>
            </div>
          </div>
        )}
      </section>

      {/* Footer */}
      <footer className="bg-[#04070e] py-12 px-6 border-t border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <h4 className="text-xl font-black text-white uppercase tracking-tight">
              ACADEMIA <span className="text-indigo-400">ATOMIC.</span>
            </h4>
            <p className="text-slate-400 text-xs mt-1">
              Capacitaciones de la Semana · Suscripción Mensual $100 USD/mes
            </p>
          </div>
          <div className="flex flex-wrap gap-6 text-xs font-bold uppercase tracking-wider text-slate-400">
            <Link href="/contrataciones" className="hover:text-cyan-400 transition-colors">
              Ecosistema ATOMIC
            </Link>
            <Link href="/web" className="hover:text-cyan-400 transition-colors">
              Tienda Web
            </Link>
            <Link href="/register/academico" className="hover:text-cyan-400 transition-colors">
              Registro Académico
            </Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
