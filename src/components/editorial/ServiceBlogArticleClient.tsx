"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  BookOpen,
  Check,
  CheckCircle2,
  Clock,
  Compass,
  Copy,
  FileCheck2,
  HelpCircle,
  Layers,
  Mail,
  MessageCircle,
  ShieldCheck,
  User,
} from "lucide-react";
import {
  SERVICES_BLOG_ARTICLES,
  ServiceBlogArticle,
} from "@/lib/data/serviciosCatalog";
import { HUMAN_WHATSAPP_E164, buildWhatsAppUrl } from "@/lib/contacts";

const THEME_CLASSES: Record<
  ServiceBlogArticle["theme"],
  {
    bg: string;
    navBorder: string;
    badge: string;
    accentText: string;
    highlightBox: string;
    ctaPrimary: string;
  }
> = {
  "violet-cosmos": {
    bg: "bg-[#110724]",
    navBorder: "border-purple-500/30",
    badge: "bg-purple-500/20 border-purple-400/50 text-cyan-300",
    accentText: "text-cyan-300",
    highlightBox: "bg-[#1A0D38]/90 border-purple-400/40",
    ctaPrimary: "bg-gradient-to-r from-cyan-400 to-purple-500 text-slate-950",
  },
  "navy-amber": {
    bg: "bg-[#091322]",
    navBorder: "border-amber-500/35",
    badge: "bg-amber-500/20 border-amber-400/50 text-amber-300",
    accentText: "text-amber-300",
    highlightBox: "bg-[#102036]/90 border-amber-400/40",
    ctaPrimary: "bg-[#D97706] hover:bg-[#B45309] text-white",
  },
  "charcoal-terracotta": {
    bg: "bg-[#14171A]",
    navBorder: "border-[#B48A5A]/40",
    badge: "bg-[#B48A5A]/20 border-[#B48A5A]/50 text-[#E5C59E]",
    accentText: "text-[#E5C59E]",
    highlightBox: "bg-[#1E2227]/90 border-[#B48A5A]/45",
    ctaPrimary: "bg-[#B48A5A] hover:bg-[#9C7345] text-white",
  },
};

export default function ServiceBlogArticleClient({
  article,
}: {
  article: ServiceBlogArticle;
}) {
  const [copied, setCopied] = useState(false);
  const theme = THEME_CLASSES[article.theme];
  const siblings = SERVICES_BLOG_ARTICLES.filter((a) => a.slug !== article.slug);

  const handleCopy = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(article.ctaText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    }
  };

  return (
    <div className={`min-h-screen ${theme.bg} text-slate-100 antialiased`}>
      {/* Sticky Top Editorial Nav */}
      <nav
        className={`sticky top-0 z-50 ${theme.bg}/90 backdrop-blur-xl border-b ${theme.navBorder} px-4 sm:px-6 py-3.5`}
      >
        <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex items-center gap-2">
            <Link
              href="/web/blogs"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-xs font-bold text-slate-200 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Blogs
            </Link>
            <Link
              href="/web/servicios"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-xs font-bold text-slate-200 transition-colors"
            >
              <Compass className="w-3.5 h-3.5" />
              Hub Servicios
            </Link>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href={article.landingHref}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-black transition-all ${theme.ctaPrimary}`}
            >
              {article.landingLabel}
            </Link>
            <Link
              href={article.newsletterHref}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-xs font-bold text-white transition-colors"
            >
              <Mail className="w-3.5 h-3.5" />
              Newsletter
            </Link>
          </div>
        </div>
      </nav>

      {/* Main Long-Form SEO Article */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-12">
        <header className="space-y-6 border-b border-white/10 pb-8">
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
            <span className={`px-3 py-1 rounded-full border font-bold ${theme.badge}`}>
              {article.badge}
            </span>
            <span className="px-3 py-1 rounded-full bg-white/5 border border-white/15 text-slate-300">
              {article.divisionLabel}
            </span>
            <span className="inline-flex items-center gap-1 text-slate-400">
              <Clock className="w-3.5 h-3.5" />
              {article.readTime}
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-[1.08]">
            {article.title}
          </h1>

          <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
            {article.subtitle}
          </p>

          <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-slate-400">
            <div className="flex items-center gap-2">
              <User className={`w-4 h-4 ${theme.accentText}`} />
              <span>
                <strong className="text-white">{article.author}</strong> · {article.authorRole}
              </span>
            </div>
            <span className="font-mono">{article.date} · Cobertura Ecuador</span>
          </div>

          <div className="rounded-2xl overflow-hidden border border-white/15 bg-black/30 max-w-xl mx-auto shadow-2xl">
            <img
              src={article.image}
              alt={article.title}
              className="w-full h-auto object-cover"
            />
          </div>
        </header>

        {/* Intro Narrative */}
        <section className="space-y-4 text-sm sm:text-base text-slate-200 leading-relaxed">
          {article.introParagraphs.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </section>

        {/* Structured SEO Sections */}
        <div className="space-y-10">
          {article.sections.map((sec) => (
            <section
              key={sec.heading}
              className="space-y-4 bg-white/[0.03] border border-white/10 rounded-3xl p-6 sm:p-8"
            >
              <span
                className={`text-[11px] font-mono font-bold uppercase tracking-widest ${theme.accentText}`}
              >
                {sec.eyebrow}
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-white leading-snug">
                {sec.heading}
              </h2>
              <div className="space-y-3 text-sm sm:text-base text-slate-300 leading-relaxed">
                {sec.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>

              {sec.bullets && sec.bullets.length > 0 && (
                <ul className="space-y-2.5 pt-2">
                  {sec.bullets.map((b) => (
                    <li
                      key={b}
                      className="flex items-start gap-2.5 text-sm text-slate-100 leading-relaxed"
                    >
                      <CheckCircle2 className={`w-4 h-4 shrink-0 mt-1 ${theme.accentText}`} />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}

              {sec.callout && (
                <div className={`mt-4 rounded-2xl border p-5 space-y-1.5 ${theme.highlightBox}`}>
                  <div className={`text-xs font-black uppercase tracking-wider ${theme.accentText}`}>
                    {sec.callout.title}
                  </div>
                  <p className="text-sm text-slate-100 leading-relaxed">
                    {sec.callout.everydayBridge}
                  </p>
                </div>
              )}
            </section>
          ))}
        </div>

        {/* Contractual Commitments & Multidisciplinary Philosophy */}
        <section className={`rounded-3xl border p-6 sm:p-8 space-y-5 ${theme.highlightBox}`}>
          <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-white">
            <FileCheck2 className={`w-4 h-4 ${theme.accentText}`} />
            Marco Contractual, Especialistas Coordinables &amp; Tarifa CONSULTAR
          </div>
          <h3 className="text-xl sm:text-2xl font-black text-white">
            Cómo Garantizamos Soporte, Cobertura y Planeación / Ingeniería
          </h3>
          <ul className="space-y-2.5">
            {article.contractualCommitments.map((c) => (
              <li key={c} className="flex items-start gap-2.5 text-sm text-slate-100">
                <ShieldCheck className={`w-4 h-4 shrink-0 mt-0.5 ${theme.accentText}`} />
                <span>{c}</span>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href={buildWhatsAppUrl(
                HUMAN_WHATSAPP_E164,
                `Hola ATOMIC, leí el artículo "${article.title}" y deseo consultar presupuesto (CONSULTAR).`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-2 px-5 py-3 rounded-xl text-xs font-black transition-all ${theme.ctaPrimary}`}
            >
              <MessageCircle className="w-4 h-4" />
              Consultar Ahora · 096 904 3453
            </a>
            <Link
              href={article.productHref}
              className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-xs font-bold text-white transition-colors"
            >
              <Layers className="w-4 h-4" />
              Ver Ficha Producto (CONSULTAR)
            </Link>
          </div>
        </section>

        {/* Google SEO FAQ Section */}
        <section className="space-y-4">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-slate-400">
            <HelpCircle className={`w-4 h-4 ${theme.accentText}`} />
            Preguntas Frecuentes en Ecuador
          </div>
          <div className="space-y-3">
            {article.faqs.map((faq) => (
              <div
                key={faq.question}
                className="rounded-2xl bg-white/[0.03] border border-white/10 p-5 space-y-2"
              >
                <h3 className="text-sm sm:text-base font-bold text-white">
                  {faq.question}
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Shareable CTA & Companion Links */}
        <section className="rounded-3xl bg-white/[0.04] border border-white/15 p-6 space-y-4">
          <div className="text-xs font-mono uppercase tracking-wider text-slate-400">
            Texto listo para compartir en WhatsApp o Redes:
          </div>
          <p className="text-xs font-mono text-slate-200 bg-black/40 border border-white/10 rounded-xl p-4 leading-relaxed">
            {article.ctaText}
          </p>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white text-slate-950 hover:bg-slate-200 text-xs font-bold transition-colors cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? "¡Copiado!" : "Copiar CTA SEO"}
            </button>
            <div className="flex flex-wrap gap-2 text-xs">
              {siblings.map((sib) => (
                <Link
                  key={sib.slug}
                  href={`/web/blogs/${sib.slug}`}
                  className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-200 font-semibold"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  {sib.division === "servicios-digitales"
                    ? "Contenido Negocios"
                    : sib.slug.includes("electricidad")
                    ? "Electricidad Pro"
                    : "Albañilería Pro"}
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
