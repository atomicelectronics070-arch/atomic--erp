import type { Metadata } from "next";
import Link from "next/link";
import { Mail, Clock, ArrowRight, Gift, ShieldCheck, ArrowLeft, Zap } from "lucide-react";
import { SOLAR_NEWSLETTER_EDITIONS } from "@/lib/data/solarCamerasContent";
import { ANKER_C300_NEWSLETTER_EDITION } from "@/lib/data/ankerSolixC300Content";
import { SERVICES_NEWSLETTER_EDITIONS } from "@/lib/data/serviciosCatalog";
import { NewsletterCard } from "@/components/blog/NewsletterCard";

export const metadata: Metadata = {
  title: "The ATOMIC Gazette — #NEWSLETTER Oficial | Servicios, Energía & Seguridad Solar",
  description:
    "Boletines ejecutivos y guías express de ATOMIC Solutions Ecuador sobre Creación de Contenido, Electricidad y Albañilería Profesional, generadores LiFePO4 y videovigilancia solar.",
};

export default function NewsletterHubPage() {
  const allEditions = [
    ...SERVICES_NEWSLETTER_EDITIONS,
    ANKER_C300_NEWSLETTER_EDITION,
    ...SOLAR_NEWSLETTER_EDITIONS,
  ];

  return (
    <div className="min-h-screen bg-[#050810] text-slate-100 pb-24">
      <header className="border-b border-slate-800 bg-[#050810]/90 backdrop-blur-xl px-4 sm:px-6 py-4 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Link
              href="/web"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-bold text-slate-200 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Volver a Tienda
            </Link>
            <Link
              href="/web/servicios"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-bold text-white transition-colors"
            >
              Hub Servicios Ecuador
            </Link>
            <Link
              href="/presentaciones/energia"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/35 text-xs font-bold text-amber-300 transition-colors"
            >
              <Zap className="w-3.5 h-3.5" />
              Presentación Energía
            </Link>
            <Link
              href="/presentaciones/seguridad"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/35 text-xs font-bold text-rose-300 transition-colors"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              Seguridad
            </Link>
          </div>
          <div className="flex items-center gap-2">
            <Link
              href="/web/anker-solix-c300"
              className="px-3.5 py-1.5 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-slate-950 text-xs font-black transition-colors"
            >
              Anker SOLIX C300
            </Link>
            <Link
              href="/web/camaras-solares"
              className="px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-black transition-colors"
            >
              Cámaras Solares
            </Link>
            <Link
              href="/web/camaras-solares-navidad"
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-red-600/20 hover:bg-red-600/30 border border-amber-400/50 text-amber-200 text-xs font-bold transition-colors"
            >
              <Gift className="w-3.5 h-3.5 text-amber-300" />
              Navidad
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 pt-12 space-y-12">
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 text-xs font-mono font-bold uppercase tracking-widest">
            <Mail className="w-3.5 h-3.5" />
            THE ATOMIC GAZETTE // #NEWSLETTER OFICIAL
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            Ediciones &amp; Despachos Ejecutivos
          </h1>
          <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
            Lecturas cortas de 60 a 90 segundos diseñadas para propietarios, administradores de conjuntos y técnicos en Ecuador. Sin relleno: decisiones reales de compra e instalación.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
          {allEditions.map((ed) => (
            <Link
              key={ed.slug}
              href={`/web/newsletter/${ed.slug}`}
              className="group rounded-3xl bg-[#0b101d] border border-slate-800 hover:border-emerald-500/50 overflow-hidden flex flex-col justify-between transition-all shadow-xl"
            >
              <div>
                <div className="relative h-48 overflow-hidden border-b border-slate-800">
                  <img
                    src={ed.image}
                    alt={ed.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-slate-950/90 border border-emerald-500/40 text-emerald-300 text-[10px] font-mono font-bold">
                    {ed.issueNumber}
                  </span>
                  <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-slate-950/85 text-slate-200 text-[10px] font-mono flex items-center gap-1">
                    <Clock className="w-3 h-3" /> {ed.readTime}
                  </span>
                </div>
                <div className="p-6 space-y-2.5">
                  <span className="text-[10px] font-mono font-bold uppercase text-cyan-400">
                    {ed.badge}
                  </span>
                  <h2 className="text-lg font-black text-white leading-snug group-hover:text-emerald-300 transition-colors">
                    {ed.title}
                  </h2>
                  <p className="text-xs text-slate-400 leading-relaxed">{ed.summary}</p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs font-black text-emerald-400">
                <span>Abrir Boletín</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>

        <NewsletterCard
          defaultTopic="Seguridad Electrónica & CCTV"
          title="Suscríbete al #NEWSLETTER VIP de ATOMIC"
          subtitle="Recibe nuevos boletines semanales, listas de precios actualizadas y asesoría técnica directa en Quito y todo Ecuador."
        />
      </main>
    </div>
  );
}
