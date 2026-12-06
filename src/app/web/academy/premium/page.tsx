import { Metadata } from "next"
import Link from "next/link"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import {
  ArrowRight,
  CheckCircle2,
  Crown,
  DollarSign,
  LayoutDashboard,
  Video,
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
  title: "Academia Premium ($100 USD/mes — Capacitaciones de la Semana) | ATOMIC",
  description:
    "Apartado independiente Academia Premium ATOMIC: suscripción mensual de $100 USD/mes para acceder a todas las capacitaciones de la semana, catálogo completo, soporte técnico y certificación.",
  openGraph: {
    title: "Academia Premium ($100/mes) | Capacitaciones de la Semana ATOMIC",
    description:
      "Formación avanzada continua bajo suscripción mensual de $100 USD/mes.",
    type: "website",
  },
}

export default async function AcademyPremiumPage() {
  const session = await getServerSession(authOptions)

  const categories = await prisma.academyCategory.findMany({
    include: {
      courses: {
        where: { published: true },
        include: {
          _count: { select: { lessons: true } },
        },
      },
    },
  })

  return (
    <div className="min-h-screen bg-[#050811] text-slate-100 font-sans selection:bg-indigo-500/30">
      <EcosistemaHeader
        currentSlug="academia-atomic"
        ctaHref="/register/academico"
        ctaLabel="Activar $100/mes"
        theme="dark"
      />

      {/* Hero Premium */}
      <section className="relative overflow-hidden border-b border-slate-800/80 py-14 sm:py-20">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-[-10%] left-[-5%] w-[45%] h-[65%] rounded-full bg-indigo-600/20 blur-[150px]" />
          <div className="absolute bottom-[-10%] right-[-5%] w-[45%] h-[65%] rounded-full bg-cyan-600/10 blur-[150px]" />
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-indigo-500/20 border border-indigo-400/45 text-indigo-300 text-xs font-mono font-bold uppercase tracking-widest">
              <Crown size={15} />
              <span>Apartado 1 · Academia Premium ($100 USD/mes)</span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight leading-[1.05]">
              ACADEMIA <span className="text-indigo-400">PREMIUM</span>
            </h1>

            <p className="text-slate-300 text-sm sm:text-lg max-w-2xl leading-relaxed">
              Acceso completo a todas las{" "}
              <strong className="text-white">capacitaciones de la semana</strong>, biblioteca grabada 24/7, diagramas prácticos y soporte técnico oficial mediante suscripción de{" "}
              <strong className="text-indigo-300">$100 USD al mes</strong>.
            </p>

            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href={WHATSAPP_ACADEMIA_PREMIUM}
                target="_blank"
                rel="noopener noreferrer"
                className="px-7 py-3.5 rounded-2xl bg-gradient-to-r from-indigo-500 to-cyan-500 hover:from-indigo-400 hover:to-cyan-400 text-slate-950 font-black text-xs sm:text-sm uppercase tracking-wider shadow-xl transition-all flex items-center gap-2"
              >
                <DollarSign size={16} />
                <span>Suscribirme Hoy ($100 USD/mes)</span>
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

          {/* Pricing Card */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl bg-gradient-to-b from-[#101836] via-[#0b1124] to-[#070b17] border-2 border-indigo-400/50 p-7 sm:p-8 shadow-2xl space-y-5">
              <div className="flex items-center justify-between gap-2">
                <span className="px-3 py-1 rounded-full bg-indigo-500/20 border border-indigo-400/40 text-indigo-300 font-mono text-[11px] font-black uppercase">
                  Membresía Mensual Completa
                </span>
                <Video size={20} className="text-cyan-400" />
              </div>

              <div>
                <h2 className="text-xl font-black text-white">
                  Todas las Capacitaciones de la Semana
                </h2>
                <div className="mt-3 flex items-baseline gap-2">
                  <span className="text-4xl sm:text-5xl font-black text-white font-mono">$100</span>
                  <span className="text-sm font-mono font-bold text-indigo-300 uppercase">USD / MES</span>
                </div>
              </div>

              <ul className="space-y-2.5 text-xs sm:text-sm text-slate-200 border-t border-white/10 pt-4">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 size={16} className="text-emerald-400 shrink-0 mt-0.5" />
                  <span>Todas las sesiones semanales en vivo y repositorio completo grabado.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 size={16} className="text-emerald-400 shrink-0 mt-0.5" />
                  <span>Seguridad electrónica, redes, domótica, software y cierres B2B.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 size={16} className="text-emerald-400 shrink-0 mt-0.5" />
                  <span>Certificación oficial y acompañamiento técnico de implementación.</span>
                </li>
              </ul>

              <a
                href={WHATSAPP_ACADEMIA_PREMIUM}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full py-3.5 px-4 rounded-xl bg-indigo-500 hover:bg-indigo-400 text-white font-black text-xs uppercase tracking-wider text-center transition-all"
              >
                Activar Academia Premium ($100/mes) →
              </a>
            </div>
          </div>
        </div>
      </section>

      <div className="py-12 border-b border-slate-800/80">
        <AcademyDualApartados activeTab="premium" />
      </div>

      <section id="categorias" className="max-w-7xl mx-auto px-6 py-16 scroll-mt-24">
        <AcademyCategoryCoursesSection categories={categories} mode="premium" />
      </section>

      <AcademyFooter />
    </div>
  )
}
