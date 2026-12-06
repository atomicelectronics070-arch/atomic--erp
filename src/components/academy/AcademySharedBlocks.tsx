import Link from "next/link"
import {
  ArrowRight,
  BookOpen,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Clock,
  Crown,
  DollarSign,
  Gift,
  GraduationCap,
  PlayCircle,
  Sparkles,
  Unlock,
  Video,
} from "lucide-react"
import { buildWhatsappHref } from "@/lib/ecosistemaAtomicConfig"

export interface AcademyCourseSummary {
  id: string
  title: string
  slug: string
  description: string | null
  imageUrl: string | null
  _count: { lessons: number }
  lessons?: { id: string; title: string; slug: string }[]
}

export interface AcademyCategoryWithCourses {
  id: string
  name: string
  slug: string
  courses: AcademyCourseSummary[]
}

export const WHATSAPP_ACADEMIA_PREMIUM = buildWhatsappHref(
  "Hola Academia ATOMIC! Deseo activar mi suscripción mensual a Academia Premium ($100 USD/mes) para acceder a todas las Capacitaciones de la Semana."
)

export const WHATSAPP_SESIONES_GRATIS = buildWhatsappHref(
  "Hola Academia ATOMIC! Quiero registrarme para recibir el enlace de las próximas Sesiones Gratis abiertas."
)

export function AcademyDualApartados({
  activeTab = "hub",
}: {
  activeTab?: "hub" | "premium" | "gratis"
}) {
  return (
    <section className="max-w-7xl mx-auto px-6">
      <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-widest block mb-1">
            2 Apartados Independientes en Academia ATOMIC
          </span>
          <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
            Elige Tu Espacio de Formación
          </h2>
        </div>

        <div className="inline-flex flex-wrap gap-2 bg-slate-900/90 p-1.5 rounded-2xl border border-slate-800">
          <Link
            href="/web/academy"
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
              activeTab === "hub"
                ? "bg-white text-slate-950"
                : "text-slate-300 hover:text-white"
            }`}
          >
            Vista General
          </Link>
          <Link
            href="/web/academy/premium"
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
              activeTab === "premium"
                ? "bg-indigo-500 text-white"
                : "text-indigo-300 hover:bg-indigo-500/20"
            }`}
          >
            <Crown size={13} /> Academia Premium ($100/mes)
          </Link>
          <Link
            href="/web/academy/sesiones-gratis"
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
              activeTab === "gratis"
                ? "bg-emerald-500 text-slate-950 font-black"
                : "text-emerald-300 hover:bg-emerald-500/20"
            }`}
          >
            <Gift size={13} /> Sesiones Gratis
          </Link>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* APARTADO 1: ACADEMIA PREMIUM */}
        <article
          className={`rounded-3xl p-7 sm:p-8 border-2 transition-all flex flex-col justify-between gap-6 ${
            activeTab === "premium"
              ? "bg-gradient-to-b from-[#131c3d] via-[#0c132b] to-[#080c1c] border-indigo-400 shadow-[0_0_50px_rgba(99,102,241,0.22)]"
              : "bg-gradient-to-b from-[#101836] via-[#0b1124] to-[#070b17] border-indigo-500/45 hover:border-indigo-400"
          }`}
        >
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/20 border border-indigo-400/40 text-indigo-300 font-mono text-[11px] font-black uppercase">
                <Crown size={13} /> Apartado 1 · Academia Premium
              </span>
              <span className="px-3 py-1 rounded-xl bg-indigo-500 text-white font-mono font-black text-xs">
                $100 USD / MES
              </span>
            </div>

            <div>
              <h3 className="text-2xl sm:text-3xl font-black text-white">
                Academia Premium — Capacitaciones de la Semana
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 mt-2 leading-relaxed">
                Suscripción mensual completa para dominar seguridad electrónica, redes, automatización, domótica y ventas con acompañamiento semanal en vivo y todo el catálogo desbloqueado.
              </p>
            </div>

            <ul className="space-y-2.5 text-xs sm:text-sm text-slate-200 pt-2 border-t border-white/10">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="text-indigo-400 shrink-0 mt-0.5" />
                <span>Acceso total a las Capacitaciones de la Semana en vivo y grabadas.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="text-indigo-400 shrink-0 mt-0.5" />
                <span>Todas las lecciones completas, guías técnicas y diagramas descargables.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="text-indigo-400 shrink-0 mt-0.5" />
                <span>Soporte directo en resolución de casos reales y certificación oficial ATOMIC.</span>
              </li>
            </ul>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href="/web/academy/premium"
              className="flex-1 min-w-[190px] py-3.5 px-5 rounded-xl bg-indigo-500 hover:bg-indigo-400 text-white font-black text-xs uppercase tracking-wider text-center transition-all flex items-center justify-center gap-2"
            >
              <span>Abrir Academia Premium</span>
              <ArrowRight size={15} />
            </Link>
            <a
              href={WHATSAPP_ACADEMIA_PREMIUM}
              target="_blank"
              rel="noopener noreferrer"
              className="py-3.5 px-5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white font-bold text-xs uppercase tracking-wider text-center transition-all"
            >
              Activar $100/mes
            </a>
          </div>
        </article>

        {/* APARTADO 2: SESIONES GRATIS */}
        <article
          className={`rounded-3xl p-7 sm:p-8 border-2 transition-all flex flex-col justify-between gap-6 ${
            activeTab === "gratis"
              ? "bg-gradient-to-b from-[#0b231d] via-[#081915] to-[#06110e] border-emerald-400 shadow-[0_0_50px_rgba(16,185,129,0.2)]"
              : "bg-gradient-to-b from-[#0a1d19] via-[#081312] to-[#060b0c] border-emerald-500/40 hover:border-emerald-400"
          }`}
        >
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 font-mono text-[11px] font-black uppercase">
                <Unlock size={13} /> Apartado 2 · Sesiones Gratis
              </span>
              <span className="px-3 py-1 rounded-xl bg-emerald-500 text-slate-950 font-mono font-black text-xs">
                $0.00 / ACCESO ABIERTO
              </span>
            </div>

            <div>
              <h3 className="text-2xl sm:text-3xl font-black text-white">
                Sesiones Gratis & Clases Abiertas
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 mt-2 leading-relaxed">
                Apartado público sin costo para explorar clases introductorias, demostraciones prácticas de equipos ATOMIC y sesiones abiertas semanales antes de pasar a Academia Premium.
              </p>
            </div>

            <ul className="space-y-2.5 text-xs sm:text-sm text-slate-200 pt-2 border-t border-white/10">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="text-emerald-400 shrink-0 mt-0.5" />
                <span>Sesiones introductorias gratuitas sin pago ni compromiso previo.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="text-emerald-400 shrink-0 mt-0.5" />
                <span>Acceso abierto a lección de bienvenida y vista previa de módulos publicados.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="text-emerald-400 shrink-0 mt-0.5" />
                <span>Conoce el nivel técnico y comercial de ATOMIC antes de suscribirte a Premium.</span>
              </li>
            </ul>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href="/web/academy/sesiones-gratis"
              className="flex-1 min-w-[190px] py-3.5 px-5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs uppercase tracking-wider text-center transition-all flex items-center justify-center gap-2"
            >
              <span>Entrar a Sesiones Gratis</span>
              <ArrowRight size={15} />
            </Link>
            <a
              href={WHATSAPP_SESIONES_GRATIS}
              target="_blank"
              rel="noopener noreferrer"
              className="py-3.5 px-5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white font-bold text-xs uppercase tracking-wider text-center transition-all"
            >
              Cupo Sesión Abierta
            </a>
          </div>
        </article>
      </div>
    </section>
  )
}

export function AcademyCategoryCoursesSection({
  categories,
  mode,
}: {
  categories: AcademyCategoryWithCourses[]
  mode: "premium" | "gratis"
}) {
  const isFree = mode === "gratis"

  if (categories.length === 0) {
    return (
      <div className="py-20 text-center rounded-3xl border-2 border-dashed border-slate-800 bg-[#0b1121] px-6">
        <GraduationCap size={56} className="mx-auto text-indigo-400/50 mb-4" />
        <h3 className="text-xl font-black uppercase text-white tracking-wider">
          {isFree
            ? "Sesiones Gratis — Acceso Abierto"
            : "Academia Premium — Capacitaciones de la Semana ($100 USD/Mes)"}
        </h3>
        <p className="text-xs sm:text-sm text-slate-400 mt-2 max-w-lg mx-auto leading-relaxed">
          {isFree
            ? "Solicita el enlace de nuestra próxima sesión abierta gratuita o inicia con una cuenta académica."
            : "Los módulos semanales completos se habilitan al activar tu suscripción mensual de $100 USD."}
        </p>
        <div className="mt-6">
          <a
            href={isFree ? WHATSAPP_SESIONES_GRATIS : WHATSAPP_ACADEMIA_PREMIUM}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl font-black text-xs uppercase tracking-wider ${
              isFree
                ? "bg-emerald-500 hover:bg-emerald-400 text-slate-950"
                : "bg-indigo-500 hover:bg-indigo-400 text-white"
            }`}
          >
            {isFree ? "Solicitar Acceso Sesión Gratis" : "Activar Membresía ($100/mes)"}
          </a>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-16">
      {categories.map((cat) => (
        <div key={cat.id} className="space-y-8" id={`cat-${cat.slug}`}>
          <div className="flex flex-col md:flex-row justify-between md:items-end gap-4 border-b border-slate-800 pb-6">
            <div className="space-y-2">
              <div
                className={`flex items-center gap-2 text-[11px] font-mono font-bold uppercase tracking-widest ${
                  isFree ? "text-emerald-400" : "text-cyan-400"
                }`}
              >
                <Calendar size={13} />
                <span>
                  {isFree
                    ? "Sesiones Gratis · Clase Introductoria Abierta"
                    : "Academia Premium · Incluido en Membresía $100/mes"}
                </span>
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
            {cat.courses.map((course) => {
              const firstLesson = course.lessons?.[0]
              const targetHref =
                isFree && firstLesson
                  ? `/web/academy/lesson/${course.slug}/${firstLesson.slug}`
                  : `/web/academy/course/${course.slug}`

              return (
                <Link
                  key={course.id}
                  href={targetHref}
                  className={`group rounded-3xl bg-[#0b1121] border border-slate-800 transition-all shadow-lg flex flex-col h-full overflow-hidden ${
                    isFree ? "hover:border-emerald-400/50" : "hover:border-indigo-400/50"
                  }`}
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
                      <span
                        className={`px-2.5 py-1 rounded text-[10px] font-mono font-bold uppercase inline-block mb-2 ${
                          isFree
                            ? "bg-emerald-500 text-slate-950"
                            : "bg-indigo-600/90 text-white"
                        }`}
                      >
                        {isFree ? "Sesión Gratis Disponible" : "Academia Premium · Semanal"}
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
                          <PlayCircle
                            size={14}
                            className={isFree ? "text-emerald-400" : "text-cyan-400"}
                          />
                          {isFree
                            ? "Clase Intro Gratis"
                            : `${course._count.lessons} Lecciones`}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <Clock
                            size={14}
                            className={isFree ? "text-emerald-400" : "text-indigo-400"}
                          />
                          {isFree ? "Abierto" : "Semanal"}
                        </span>
                      </div>
                      <div
                        className={`w-9 h-9 rounded-xl bg-slate-900 border border-slate-700 flex items-center justify-center text-white transition-all ${
                          isFree
                            ? "group-hover:bg-emerald-500 group-hover:text-slate-950 group-hover:border-emerald-400"
                            : "group-hover:bg-indigo-500 group-hover:border-indigo-400"
                        }`}
                      >
                        <ChevronRight size={16} />
                      </div>
                    </div>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      ))}
    </div>
  )
}

export function AcademyFooter() {
  return (
    <footer className="bg-[#04070e] py-12 px-6 border-t border-slate-800">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-center md:text-left">
          <h4 className="text-xl font-black text-white uppercase tracking-tight">
            ACADEMIA <span className="text-indigo-400">ATOMIC.</span>
          </h4>
          <p className="text-slate-400 text-xs mt-1">
            Academia Premium ($100 USD/mes) · Sesiones Gratis Abiertas
          </p>
        </div>
        <div className="flex flex-wrap gap-6 text-xs font-bold uppercase tracking-wider text-slate-400">
          <Link href="/web/academy" className="hover:text-cyan-400 transition-colors">
            Academia General
          </Link>
          <Link href="/web/academy/premium" className="hover:text-indigo-400 transition-colors">
            Academia Premium
          </Link>
          <Link href="/web/academy/sesiones-gratis" className="hover:text-emerald-400 transition-colors">
            Sesiones Gratis
          </Link>
          <Link href="/contrataciones" className="hover:text-cyan-400 transition-colors">
            Ecosistema ATOMIC
          </Link>
        </div>
      </div>
    </footer>
  )
}
