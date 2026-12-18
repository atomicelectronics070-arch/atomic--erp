"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Clock,
  User,
  CheckCircle2,
  BookOpen,
  Lightbulb,
  Copy,
  Check,
  Gift,
  ShoppingBag,
  Mail,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";
import {
  SolarBlogArticle,
  SOLAR_BLOG_ARTICLES,
  SOLAR_CAMERAS,
  SOLAR_NEWSLETTER_EDITIONS,
} from "@/lib/data/solarCamerasContent";
import { buildWhatsAppUrl, PRIMARY_WHATSAPP_E164 } from "@/lib/contacts";

interface SolarBlogArticleClientProps {
  article: SolarBlogArticle;
}

export default function SolarBlogArticleClient({ article }: SolarBlogArticleClientProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyCta = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(article.ctaText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const companionArticles = SOLAR_BLOG_ARTICLES.filter((a) => a.slug !== article.slug);

  return (
    <div className="min-h-screen bg-[#060911] text-slate-100 selection:bg-blue-500/30">
      {/* Top Sticky Editorial Nav */}
      <nav className="sticky top-0 z-50 bg-[#070b14]/90 backdrop-blur-xl border-b border-slate-800 px-4 sm:px-6 py-3.5">
        <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Link
              href="/web/blogs"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-bold text-slate-200 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Volver a Blogs
            </Link>
            <Link
              href="/presentaciones/seguridad"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/35 text-xs font-bold text-rose-300 transition-colors"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              Seguridad
            </Link>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href={article.relatedLanding.href}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-black transition-colors"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              Ver Equipos & Cotizar
            </Link>
            <Link
              href={article.relatedLanding.christmasHref}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-red-600/20 hover:bg-red-600/30 border border-amber-400/50 text-amber-200 text-xs font-bold transition-colors"
            >
              <Gift className="w-3.5 h-3.5 text-amber-300" />
              Navidad
            </Link>
          </div>
        </div>
      </nav>

      {/* Main Long-Form Blog Body */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-12">
        {/* Masthead */}
        <header className="space-y-6 border-b border-slate-800 pb-8">
          <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono">
            <span className="px-3 py-1 rounded-full bg-blue-500/15 border border-blue-500/40 text-blue-300 font-bold uppercase tracking-wider">
              {article.tag}
            </span>
            <span className="px-3 py-1 rounded-full bg-slate-900 border border-slate-700 text-slate-300 font-semibold">
              {article.badge}
            </span>
            <span className="inline-flex items-center gap-1 text-slate-400">
              <Clock className="w-3.5 h-3.5" /> {article.readTime} de lectura · {article.date}
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black text-white leading-[1.1] tracking-tight">
            {article.title}
          </h1>

          <p className="text-base sm:text-xl text-slate-300 leading-relaxed font-medium">
            {article.subtitle}
          </p>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-blue-600/20 border border-blue-500/40 flex items-center justify-center text-blue-300 font-black text-xs">
                <User className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-bold text-white">{article.author}</p>
                <p className="text-[11px] text-slate-400">{article.authorRole}</p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCopyCta}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                copied
                  ? "bg-emerald-600 border-emerald-500 text-white"
                  : "bg-slate-900 hover:bg-slate-800 border-slate-700 text-slate-200"
              }`}
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? "¡Artículo Copiado con Link!" : "Compartir / Copiar CTA"}
            </button>
          </div>
        </header>

        {/* Cover */}
        <div className="rounded-3xl overflow-hidden border border-slate-800 bg-slate-950 shadow-2xl">
          <img
            src={article.image}
            alt={article.title}
            className="w-full h-64 sm:h-[400px] object-cover"
          />
        </div>

        {/* Intro Narrative */}
        <div className="space-y-4 text-base sm:text-lg text-slate-200 leading-relaxed">
          {article.introParagraphs.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>

        {/* Deep Editorial Sections */}
        <div className="space-y-10">
          {article.sections.map((sec) => (
            <section
              key={sec.heading}
              className="rounded-3xl bg-[#0c111e] border border-slate-800/90 p-6 sm:p-8 space-y-5 shadow-xl"
            >
              <span className="text-[11px] font-mono uppercase tracking-widest text-cyan-400 font-bold block">
                {sec.eyebrow}
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-white leading-snug">
                {sec.heading}
              </h2>
              <div className="space-y-4 text-sm sm:text-base text-slate-300 leading-relaxed">
                {sec.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>

              {sec.bullets && (
                <ul className="space-y-2.5 pt-2">
                  {sec.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2.5 text-sm text-slate-200">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}

              {sec.callout && (
                <div className="rounded-2xl bg-gradient-to-br from-blue-950/50 to-slate-950 border border-blue-500/30 p-5 space-y-2">
                  <p className="text-xs font-mono uppercase tracking-wider text-amber-300 font-bold flex items-center gap-1.5">
                    <Lightbulb className="w-4 h-4" />
                    {sec.callout.title}
                  </p>
                  <p className="text-sm text-slate-200 leading-relaxed">
                    {sec.callout.everydayBridge}
                  </p>
                </div>
              )}
            </section>
          ))}
        </div>

        {/* Visual Hardware Reference Strip Inside Blog */}
        <section className="space-y-4">
          <h3 className="text-lg font-black text-white uppercase tracking-tight">
            Equipos analizados en este artículo (precios verificados de campaña)
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {SOLAR_CAMERAS.map((cam) => (
              <Link
                key={cam.id}
                href="/web/camaras-solares#modelos-solares"
                className="group rounded-2xl bg-[#0c121e] border border-slate-800 hover:border-emerald-500/50 p-4 flex flex-col justify-between transition-all"
              >
                <div>
                  <img
                    src={cam.image}
                    alt={cam.shortName}
                    className="w-full h-36 object-cover rounded-xl mb-3 border border-slate-800 group-hover:scale-[1.02] transition-transform"
                  />
                  <span className="text-[10px] font-mono text-cyan-400 block">
                    {cam.connectivityBadge}
                  </span>
                  <h4 className="text-sm font-black text-white mt-0.5 leading-snug">
                    {cam.shortName}
                  </h4>
                </div>
                <div className="pt-3 mt-3 border-t border-slate-800 flex items-center justify-between">
                  <span className="text-sm font-black text-emerald-400">{cam.priceDisplay}</span>
                  <span className="text-[11px] font-bold text-slate-300 group-hover:text-white">
                    Ver ficha →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Key Takeaways */}
        <section className="rounded-3xl bg-emerald-950/25 border border-emerald-500/35 p-6 sm:p-8 space-y-4">
          <h3 className="text-xl font-black text-white flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-emerald-400" />
            Conclusiones prácticas para recordar antes de decidir
          </h3>
          <ul className="space-y-2.5 text-sm text-slate-200">
            {article.keyTakeaways.map((kt) => (
              <li key={kt} className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>{kt}</span>
              </li>
            ))}
          </ul>

          <div className="pt-4 flex flex-wrap gap-3">
            <Link
              href={article.relatedLanding.href}
              className="px-5 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-black uppercase tracking-wider transition-colors"
            >
              {article.relatedLanding.label}
            </Link>
            <Link
              href={article.relatedLanding.christmasHref}
              className="px-5 py-3 rounded-xl bg-red-600/20 hover:bg-red-600/30 border border-amber-400/50 text-amber-200 text-xs font-black uppercase tracking-wider transition-colors"
            >
              {article.relatedLanding.christmasLabel}
            </Link>
            <a
              href={buildWhatsAppUrl(
                PRIMARY_WHATSAPP_E164,
                `Hola ATOMIC! Leí el artículo "${article.title}" y deseo asesoría técnica / visita gratis en Quito.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-5 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-white text-xs font-bold transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-emerald-400" />
              Agendar Visita / Consultar WhatsApp
            </a>
          </div>
        </section>

        {/* Companion Articles + Newsletters Cross-Index */}
        <section className="pt-6 border-t border-slate-800 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="space-y-3">
              <p className="text-xs font-mono uppercase tracking-wider text-blue-400 font-bold">
                Continúa leyendo en #BLOG
              </p>
              {companionArticles.map((ca) => (
                <Link
                  key={ca.slug}
                  href={`/web/blogs/${ca.slug}`}
                  className="block p-4 rounded-2xl bg-[#0c111e] border border-slate-800 hover:border-blue-500/50 transition-all"
                >
                  <span className="text-[10px] font-mono text-slate-400">{ca.badge}</span>
                  <h4 className="text-sm font-black text-white mt-0.5 leading-snug">{ca.title}</h4>
                </Link>
              ))}
            </div>

            <div className="space-y-3">
              <p className="text-xs font-mono uppercase tracking-wider text-emerald-400 font-bold flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5" /> Resúmenes ejecutivos en #NEWSLETTER
              </p>
              {SOLAR_NEWSLETTER_EDITIONS.map((ed) => (
                <Link
                  key={ed.slug}
                  href={`/web/newsletter/${ed.slug}`}
                  className="block p-4 rounded-2xl bg-[#0c111e] border border-slate-800 hover:border-emerald-500/50 transition-all"
                >
                  <span className="text-[10px] font-mono text-emerald-400">{ed.issueNumber}</span>
                  <h4 className="text-sm font-black text-white mt-0.5 leading-snug">{ed.title}</h4>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
