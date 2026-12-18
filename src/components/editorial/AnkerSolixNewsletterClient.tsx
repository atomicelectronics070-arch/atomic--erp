"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Mail,
  Clock,
  CheckCircle2,
  Copy,
  Check,
  ArrowRight,
  Zap,
  BookOpen,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import {
  ANKER_C300_NEWSLETTER_EDITION,
  ANKER_C300_CORE_METRICS,
} from "@/lib/data/ankerSolixC300Content";
import { NewsletterCard } from "@/components/blog/NewsletterCard";
import { buildWhatsAppUrl, PRIMARY_WHATSAPP_E164 } from "@/lib/contacts";

export default function AnkerSolixNewsletterClient() {
  const edition = ANKER_C300_NEWSLETTER_EDITION;
  const [copiedDispatch, setCopiedDispatch] = useState(false);

  const handleCopyDispatch = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(edition.whatsappDispatchCopy);
      setCopiedDispatch(true);
      setTimeout(() => setCopiedDispatch(false), 2500);
    }
  };

  return (
    <div className="min-h-screen bg-[#050810] text-slate-100 selection:bg-cyan-500/30 pb-20">
      {/* Sticky Dispatch Header */}
      <header className="sticky top-0 z-50 bg-[#050810]/90 backdrop-blur-xl border-b border-slate-800 px-4 sm:px-6 py-3.5">
        <div className="max-w-4xl mx-auto flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex items-center gap-2">
            <Link
              href="/web/newsletter"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-bold text-slate-200 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Todas las Newsletters
            </Link>
            <Link
              href="/presentaciones/energia"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/35 text-xs font-bold text-amber-300 transition-colors"
            >
              <Zap className="w-3.5 h-3.5" />
              Energía &amp; Respaldo
            </Link>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/web/anker-solix-c300"
              className="px-3.5 py-1.5 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-slate-950 text-xs font-black transition-colors"
            >
              Ver Landing SOLIX C300
            </Link>
            <Link
              href="/web/blogs/generador-portatil-anker-solix-c300"
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-bold transition-colors"
            >
              <BookOpen className="w-3.5 h-3.5 text-cyan-400" />
              Artículo #BLOG
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 pt-10 space-y-10">
        <article className="rounded-3xl bg-[#0b101d] border border-slate-800 overflow-hidden shadow-2xl">
          {/* Newsletter Envelope Metadata */}
          <div className="bg-slate-950 border-b border-slate-800 px-6 sm:px-8 py-5 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-widest text-cyan-400">
                <Mail className="w-3.5 h-3.5" />
                THE ATOMIC GAZETTE // {edition.issueNumber}
              </span>
              <span className="inline-flex items-center gap-1 text-[11px] font-mono text-slate-400">
                <Clock className="w-3 h-3" /> {edition.readTime}
              </span>
            </div>
            <div className="text-xs text-slate-400 space-y-1 pt-1">
              <p>
                <strong className="text-slate-200">Asunto:</strong> {edition.subjectLine}
              </p>
              <p>
                <strong className="text-slate-200">Preheader:</strong> {edition.previewText}
              </p>
            </div>
          </div>

          {/* Clean Hero Visual */}
          <div className="relative h-56 sm:h-72 overflow-hidden border-b border-slate-800">
            <img
              src={edition.image}
              alt={edition.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0b101d] via-[#0b101d]/40 to-transparent" />
            <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-slate-950/90 border border-cyan-500/40 text-cyan-300 text-[10px] font-mono font-bold uppercase">
              {edition.tag}
            </span>
          </div>

          <div className="p-6 sm:p-10 space-y-8">
            <header className="space-y-3">
              <h1 className="text-2xl sm:text-4xl font-black text-white leading-tight">
                {edition.title}
              </h1>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                {edition.summary}
              </p>
            </header>

            {/* TL;DR Box */}
            <div className="rounded-2xl bg-cyan-950/30 border border-cyan-500/35 p-5 sm:p-6 space-y-3">
              <p className="text-xs font-mono font-black uppercase tracking-wider text-cyan-300 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4" /> Lo esencial en 60 segundos (TL;DR)
              </p>
              <ul className="space-y-2.5">
                {edition.tldrBullets.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-100">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Digest Blocks */}
            <div className="space-y-4">
              {edition.blocks.map((b) => (
                <div
                  key={b.label}
                  className="rounded-2xl bg-slate-950/80 border border-slate-800 p-5 space-y-2"
                >
                  <span className="text-[10px] font-mono uppercase tracking-widest text-amber-400 font-bold">
                    {b.label}
                  </span>
                  <h2 className="text-lg font-black text-white">{b.heading}</h2>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{b.body}</p>
                  <p className="text-xs text-emerald-200 bg-emerald-950/25 border border-emerald-500/25 rounded-xl p-3">
                    <strong>Impacto práctico:</strong> {b.practicalTranslation}
                  </p>
                </div>
              ))}
            </div>

            {/* Snapshot Specs */}
            <div className="rounded-2xl bg-slate-950 border border-slate-800 p-5 space-y-3">
              <p className="text-xs font-mono font-bold uppercase text-slate-400">
                Ficha técnica resumida Anker SOLIX C300 (Modelo A1722):
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {ANKER_C300_CORE_METRICS.slice(0, 4).map((m) => (
                  <div
                    key={m.id}
                    className="p-3 rounded-xl bg-[#0e1525] border border-slate-800"
                  >
                    <p className="text-[10px] font-mono text-slate-400 uppercase">{m.label}</p>
                    <p className="text-base font-black text-cyan-300 mt-0.5">{m.value}</p>
                    <p className="text-[10px] text-slate-400 truncate">{m.sublabel}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Dispatch Actions */}
            <div className="pt-4 border-t border-slate-800 flex flex-wrap items-center gap-3">
              <Link
                href={edition.actionLinks.primaryHref}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-black text-xs uppercase tracking-wider transition-colors"
              >
                {edition.actionLinks.primaryLabel}
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href={edition.actionLinks.secondaryHref}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-white font-bold text-xs transition-colors"
              >
                <BookOpen className="w-4 h-4 text-blue-400" />
                {edition.actionLinks.secondaryLabel}
              </Link>
              <button
                type="button"
                onClick={handleCopyDispatch}
                className={`inline-flex items-center gap-2 px-4 py-3 rounded-xl font-bold text-xs border transition-colors cursor-pointer ${
                  copiedDispatch
                    ? "bg-emerald-600 border-emerald-500 text-white"
                    : "bg-cyan-500/15 hover:bg-cyan-500/25 border-cyan-500/40 text-cyan-300"
                }`}
              >
                {copiedDispatch ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                {copiedDispatch ? "¡Despacho Copiado!" : "Copiar Despacho #NEWSLETTER"}
              </button>
              <a
                href={buildWhatsAppUrl(
                  PRIMARY_WHATSAPP_E164,
                  `Hola ATOMIC! Recibí el boletín "${edition.title}" sobre el Anker SOLIX C300 y quiero cotizarlo.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl bg-emerald-600/20 hover:bg-emerald-600/30 border border-emerald-500/40 text-emerald-300 font-bold text-xs transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp Directo
              </a>
            </div>
          </div>
        </article>

        <NewsletterCard
          defaultTopic="Energía Solar & Generadores Portátiles"
          title="Recibe Próximas Ediciones #NEWSLETTER & Lanzamientos de Energía"
          subtitle="Suscríbete con tu correo para recibir comparativas rápidas de autonomía eléctrica, paneles solares y disponibilidad en Ecuador."
        />
      </main>
    </div>
  );
}
