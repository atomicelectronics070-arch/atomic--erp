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
  Zap,
  Mail,
  MessageCircle,
  Play,
  ArrowRight,
} from "lucide-react";
import {
  ANKER_C300_BLOG_ARTICLE,
  ANKER_C300_CORE_METRICS,
  ANKER_C300_VIDEO_PATH,
} from "@/lib/data/ankerSolixC300Content";
import { buildWhatsAppUrl, PRIMARY_WHATSAPP_E164 } from "@/lib/contacts";

export default function AnkerSolixBlogClient() {
  const article = ANKER_C300_BLOG_ARTICLE;
  const [copied, setCopied] = useState(false);

  const handleCopyCta = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(article.ctaText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <div className="min-h-screen bg-[#060911] text-slate-100 selection:bg-cyan-500/30">
      {/* Top Sticky Nav */}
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
              href="/presentaciones/energia"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/35 text-xs font-bold text-amber-300 transition-colors"
            >
              <Zap className="w-3.5 h-3.5" />
              Presentación Energía
            </Link>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/web/anker-solix-c300"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-slate-950 text-xs font-black transition-colors"
            >
              <Play className="w-3.5 h-3.5 fill-slate-950" />
              Landing C300 + Video
            </Link>
            <Link
              href="/web/newsletter/anker-solix-c300-autonomia"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/40 text-emerald-300 text-xs font-bold transition-colors"
            >
              <Mail className="w-3.5 h-3.5" />
              #Newsletter #45
            </Link>
          </div>
        </div>
      </nav>

      {/* Main Long-Form Editorial Body */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-12">
        <header className="space-y-6 border-b border-slate-800 pb-8">
          <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono">
            <span className="px-3 py-1 rounded-full bg-cyan-500/15 border border-cyan-500/40 text-cyan-300 font-bold uppercase tracking-wider">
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
              <div className="w-10 h-10 rounded-full bg-cyan-600/20 border border-cyan-500/40 flex items-center justify-center text-cyan-300 font-black text-xs">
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
              {copied ? "¡Resumen Copiado con Link!" : "Compartir / Copiar CTA"}
            </button>
          </div>
        </header>

        {/* Official KSP Cover Graphic */}
        <div className="rounded-3xl overflow-hidden border border-slate-800 bg-slate-950 shadow-2xl">
          <img
            src={article.image}
            alt={article.title}
            className="w-full h-auto object-cover"
          />
        </div>

        {/* Intro Narrative */}
        <div className="space-y-4 text-base sm:text-lg text-slate-200 leading-relaxed">
          {article.introParagraphs.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>

        {/* Quick 8-Metric Engineering Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {ANKER_C300_CORE_METRICS.map((m) => (
            <div
              key={m.id}
              className="rounded-2xl bg-[#0c111e] border border-slate-800 p-4 space-y-1"
            >
              <span className="text-[10px] font-mono uppercase text-slate-400">{m.label}</span>
              <p className="text-xl font-black text-cyan-300">{m.value}</p>
              <p className="text-[11px] text-slate-400 leading-snug">{m.sublabel}</p>
            </div>
          ))}
        </div>

        {/* Deep Sections */}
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
                <div className="rounded-2xl bg-gradient-to-br from-cyan-950/40 to-slate-950 border border-cyan-500/30 p-5 space-y-2">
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

        {/* Embedded Physical Inspection Video Inside Blog */}
        <section className="rounded-3xl bg-[#0c111e] border border-cyan-500/35 p-6 sm:p-8 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] font-mono uppercase tracking-widest text-cyan-300 font-bold">
              PRUEBA FÍSICA EN VIDEO // UNIDAD REAL ANKER SOLIX C300
            </span>
            <Link
              href="/web/anker-solix-c300"
              className="inline-flex items-center gap-1 text-xs font-black text-emerald-400 hover:underline"
            >
              Abrir Landing Interactiva <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="rounded-2xl overflow-hidden bg-black border border-slate-800 aspect-video flex items-center justify-center">
            <video
              controls
              playsInline
              preload="metadata"
              poster="/images/anker-solix-c300/01-studio-front-c300.png"
              className="w-full h-full object-contain"
            >
              <source src={ANKER_C300_VIDEO_PATH} type="video/mp4" />
            </video>
          </div>
        </section>

        {/* Key Takeaways */}
        <section className="rounded-3xl bg-emerald-950/25 border border-emerald-500/35 p-6 sm:p-8 space-y-4">
          <h3 className="text-xl font-black text-white flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-emerald-400" />
            Conclusiones clave antes de adquirir tu respaldo eléctrico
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
              className="px-5 py-3 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-slate-950 text-xs font-black uppercase tracking-wider transition-colors"
            >
              {article.relatedLanding.label}
            </Link>
            <Link
              href="/web/newsletter/anker-solix-c300-autonomia"
              className="px-5 py-3 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/40 text-emerald-300 text-xs font-black uppercase tracking-wider transition-colors"
            >
              Ver #NEWSLETTER #45 (Resumen 90s)
            </Link>
            <a
              href={buildWhatsAppUrl(
                PRIMARY_WHATSAPP_E164,
                `Hola ATOMIC! Leí el artículo "${article.title}" y deseo cotizar el Anker SOLIX C300 (A1722).`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-5 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-white text-xs font-bold transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-emerald-400" />
              Consultar Stock por WhatsApp
            </a>
          </div>
        </section>
      </main>
    </div>
  );
}
