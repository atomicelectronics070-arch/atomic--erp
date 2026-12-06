import { Metadata } from "next"
import Link from "next/link"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import {
  ArrowRight,
  Crown,
  Gift,
  GraduationCap,
  LayoutDashboard,
  PlayCircle,
} from "lucide-react"
import { EcosistemaHeader } from "@/components/ecosistema/EcosistemaSharedComponents"
import {
  AcademyCategoryCoursesSection,
  AcademyDualApartados,
  AcademyFooter,
  WHATSAPP_ACADEMIA_PREMIUM,
} from "@/components/academy/AcademySharedBlocks"

export const dynamic = "force-dynamic"
export const revalidate = 0

export const metadata: Metadata = {
  title: "Academia ATOMIC | Academia Premium ($100/mes) y Sesiones Gratis",
  description:
    "División de capacitación ATOMIC con dos apartados independientes: Academia Premium ($100 USD/mes para acceder a las capacitaciones de la semana) y Sesiones Gratis abiertas.",
  openGraph: {
    title: "Academia ATOMIC — Academia Premium ($100/mes) y Sesiones Gratis",
    description:
      "Elige entre Sesiones Gratis abiertas o Academia Premium con suscripción mensual de $100 USD/mes a las capacitaciones de la semana.",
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
            lessons: {
              orderBy: { order: "asc" },
              take: 1,
              select: { id: true, title: true, slug: true },
            },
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

  return (
    <div className="min-h-screen bg-[#050811] text-slate-100 font-sans selection:bg-indigo-500/30">
      <EcosistemaHeader
        currentSlug="academia-atomic"
        ctaHref="/register/academico"
        ctaLabel="Cuenta Académica"
        theme="dark"
      />

      {/* Hero Section: Academia con 2 Apartados */}
      <section className="relative overflow-hidden border-b border-slate-800/80 py-14 sm:py-20">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-[-10%] left-[-5%] w-[45%] h-[65%] rounded-full bg-indigo-600/15 blur-[150px]" />
          <div className="absolute bottom-[-10%] right-[-5%] w-[45%] h-[65%] rounded-full bg-emerald-600/10 blur-[150px]" />
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center space-y-6">
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-indigo-500/15 border border-indigo-400/40 text-indigo-300 text-xs font-mono font-bold uppercase tracking-widest">
            <GraduationCap size={15} />
            <span>Academia Independiente · 2 Apartados Oficiales</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight leading-[1.05]">
            ACADEMIA <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-cyan-300 to-emerald-400">ATOMIC</span>
          </h1>

          <p className="text-slate-300 text-sm sm:text-lg max-w-3xl mx-auto leading-relaxed">
            División educativa separada de Empleo, organizada en dos apartados claros: nuestra{" "}
            <strong className="text-indigo-300">Academia Premium ($100 USD/mes — Capacitaciones de la Semana)</strong> y el espacio de{" "}
            <strong className="text-emerald-300">Sesiones Gratis abiertas</strong>.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <Link
              href="/web/academy/premium"
              className="px-7 py-3.5 rounded-2xl bg-indigo-500 hover:bg-indigo-400 text-white font-black text-xs sm:text-sm uppercase tracking-wider shadow-xl transition-all flex items-center gap-2"
            >
              <Crown size={16} />
              <span>Ir a Academia Premium ($100/mes)</span>
            </Link>
            <Link
              href="/web/academy/sesiones-gratis"
              className="px-7 py-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs sm:text-sm uppercase tracking-wider shadow-xl transition-all flex items-center gap-2"
            >
              <Gift size={16} />
              <span>Entrar a Sesiones Gratis</span>
            </Link>
            <a
              href={WHATSAPP_ACADEMIA_PREMIUM}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/15 text-white font-bold text-xs sm:text-sm uppercase tracking-wider transition-all"
            >
              Soporte Inscripciones
            </a>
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
      </section>

      {/* Los 2 Apartados Claramente Separados */}
      <div className="py-14 border-b border-slate-800/80">
        <AcademyDualApartados activeTab="hub" />
      </div>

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

      {/* Catálogo Completo */}
      <section id="categorias" className="max-w-7xl mx-auto px-6 py-16 scroll-mt-24">
        <AcademyCategoryCoursesSection categories={categories} mode="premium" />
      </section>

      <AcademyFooter />
    </div>
  )
}
