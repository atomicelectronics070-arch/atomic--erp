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
  Gift,
  BookOpen,
  ShieldCheck,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import {
  SolarNewsletterEdition,
  SOLAR_NEWSLETTER_EDITIONS,
  SOLAR_BLOG_ARTICLES,
  SOLAR_CAMERAS,
} from "@/lib/data/solarCamerasContent";
import { NewsletterCard } from "@/components/blog/NewsletterCard";
import { buildWhatsAppUrl, PRIMARY_WHATSAPP_E164 } from "@/lib/contacts";

interface SolarNewsletterClientProps {
  edition: SolarNewsletterEdition;
}

export default function SolarNewsletterClient({ edition }: SolarNewsletterClientProps) {
  const [copiedDispatch, setCopiedDispatch] = useState(false);

  const handleCopyDispatch = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(edition.whatsappDispatchCopy);
      setCopiedDispatch(true);
      setTimeout(() => setCopiedDispatch(false), 2500);
    }
  };

  const otherEditions = SOLAR_NEWSLETTER_EDITIONS.filter((e) => e.slug !== edition.slug);

  return (
    <div className="min-h-screen bg-[#050810] text-slate-100 selection:bg-emerald-500/30 pb-20">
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
              href="/presentaciones/seguridad"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/35 text-xs font-bold text-rose-300 transition-colors"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              Seguridad
            </Link>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/web/camaras-solares"
              className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-black transition-colors"
            >
              Ver Landing Compra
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

      {/* Email / Newsletter Dispatch Container */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 pt-10 space-y-10">
        <article className="rounded-3xl bg-[#0b101d] border border-slate-800 overflow-hidden shadow-2xl">
          {/* Simulated Newsletter Envelope Header */}
          <div className="bg-slate-950 border-b border-slate-800 px-6 sm:px-8 py-5 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-widest text-emerald-400">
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

          {/* Banner Visual */}
          <div className="relative h-56 sm:h-72 overflow-hidden border-b border-slate-800">
            <img
              src={edition.image}
              alt={edition.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0b101d] via-[#0b101d]/40 to-transparent" />
            <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-slate-950/90 border border-emerald-500/40 text-emerald-300 text-[10px] font-mono font-bold uppercase">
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

            {/* TL;DR Express Box (Hallmark of a real Newsletter) */}
            <div className="rounded-2xl bg-emerald-950/30 border border-emerald-500/35 p-5 sm:p-6 space-y-3">
              <p className="text-xs font-mono font-black uppercase tracking-wider text-emerald-300 flex items-center gap-1.5">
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
                  <span className="text-[10px] font-mono uppercase tracking-widest text-cyan-400 font-bold">
                    {b.label}
                  </span>
                  <h2 className="text-lg font-black text-white">{b.heading}</h2>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{b.body}</p>
                  <p className="text-xs text-amber-200 bg-amber-950/25 border border-amber-500/20 rounded-xl p-3">
                    <strong>Traducido a español claro:</strong> {b.practicalTranslation}
                  </p>
                </div>
              ))}
            </div>

            {/* Express Price Snapshot */}
            <div className="rounded-2xl bg-slate-950 border border-slate-800 p-5 space-y-3">
              <p className="text-xs font-mono font-bold uppercase text-slate-400">
                Referencia rápida de modelos vigentes:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {SOLAR_CAMERAS.map((c) => (
                  <div
                    key={c.id}
                    className="flex items-center justify-between gap-3 p-3 rounded-xl bg-[#0e1525] border border-slate-800"
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-black text-white truncate">{c.shortName}</p>
                      <p className="text-[10px] text-slate-400 truncate">{c.connectivityBadge}</p>
                    </div>
                    <span className="text-sm font-black text-emerald-400 shrink-0">
                      {c.priceDisplay}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Dispatch Actions */}
            <div className="pt-4 border-t border-slate-800 flex flex-wrap items-center gap-3">
              <Link
                href={edition.actionLinks.primaryHref}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs uppercase tracking-wider transition-colors"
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
                  `Hola ATOMIC! Recibí el boletín "${edition.title}" y deseo asesoría.`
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

        {/* Cross Navigation between Companion Editions & Blogs */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-5 rounded-2xl bg-[#0b101d] border border-slate-800 space-y-3">
            <p className="text-xs font-mono font-bold uppercase text-emerald-400">
              Otras Ediciones del Boletín (#NEWSLETTER)
            </p>
            {otherEditions.map((oe) => (
              <Link
                key={oe.slug}
                href={`/web/newsletter/${oe.slug}`}
                className="block p-3 rounded-xl bg-slate-950 border border-slate-800 hover:border-emerald-500/50 transition-all"
              >
                <span className="text-[10px] font-mono text-slate-400">{oe.issueNumber}</span>
                <p className="text-xs font-bold text-white mt-0.5">{oe.title}</p>
              </Link>
            ))}
          </div>

          <div className="p-5 rounded-2xl bg-[#0b101d] border border-slate-800 space-y-3">
            <p className="text-xs font-mono font-bold uppercase text-blue-400">
              Guías Profundas en #BLOG
            </p>
            {SOLAR_BLOG_ARTICLES.map((art) => (
              <Link
                key={art.slug}
                href={`/web/blogs/${art.slug}`}
                className="block p-3 rounded-xl bg-slate-950 border border-slate-800 hover:border-blue-500/50 transition-all"
              >
                <span className="text-[10px] font-mono text-slate-400">{art.badge}</span>
                <p className="text-xs font-bold text-white mt-0.5">{art.title}</p>
              </Link>
            ))}
          </div>
        </section>

        {/* VIP Subscription Box */}
        <NewsletterCard
          defaultTopic="Seguridad Electrónica & CCTV"
          title="Recibe Próximas Ediciones #NEWSLETTER & Precios Instaladores"
          subtitle="Suscríbete con tu WhatsApp o correo para recibir comparativas cortas, lanzamientos de seguridad solar y citas de levantamiento en Ecuador."
        />
      </main>
    </div>
  );
}
