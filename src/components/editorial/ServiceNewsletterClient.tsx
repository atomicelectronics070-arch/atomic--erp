"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Mail,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import {
  SERVICES_NEWSLETTER_EDITIONS,
  ServiceNewsletterEdition,
} from "@/lib/data/serviciosCatalog";
import { HUMAN_WHATSAPP_E164, buildWhatsAppUrl } from "@/lib/contacts";

const NL_THEMES: Record<
  ServiceNewsletterEdition["theme"],
  {
    bg: string;
    border: string;
    accent: string;
    pill: string;
    cta: string;
  }
> = {
  "violet-cosmos": {
    bg: "bg-[#110724]",
    border: "border-purple-400/35",
    accent: "text-cyan-300",
    pill: "bg-purple-500/20 border-purple-400/50 text-cyan-300",
    cta: "bg-gradient-to-r from-cyan-400 to-purple-500 text-slate-950",
  },
  "navy-amber": {
    bg: "bg-[#091322]",
    border: "border-amber-500/35",
    accent: "text-amber-300",
    pill: "bg-amber-500/20 border-amber-400/50 text-amber-300",
    cta: "bg-[#D97706] hover:bg-[#B45309] text-white",
  },
  "charcoal-terracotta": {
    bg: "bg-[#14171A]",
    border: "border-[#B48A5A]/40",
    accent: "text-[#E5C59E]",
    pill: "bg-[#B48A5A]/20 border-[#B48A5A]/50 text-[#E5C59E]",
    cta: "bg-[#B48A5A] hover:bg-[#9C7345] text-white",
  },
};

export default function ServiceNewsletterClient({
  edition,
}: {
  edition: ServiceNewsletterEdition;
}) {
  const [copiedDispatch, setCopiedDispatch] = useState(false);
  const theme = NL_THEMES[edition.theme];
  const others = SERVICES_NEWSLETTER_EDITIONS.filter((e) => e.slug !== edition.slug);

  const handleCopyDispatch = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(edition.whatsappDispatchCopy);
      setCopiedDispatch(true);
      setTimeout(() => setCopiedDispatch(false), 2400);
    }
  };

  return (
    <div className={`min-h-screen ${theme.bg} text-slate-100 pb-20 antialiased`}>
      <header
        className={`sticky top-0 z-50 ${theme.bg}/90 backdrop-blur-xl border-b ${theme.border} px-4 sm:px-6 py-3.5`}
      >
        <div className="max-w-4xl mx-auto flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex items-center gap-2">
            <Link
              href="/web/newsletter"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-xs font-bold text-slate-200 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Todas las Newsletters
            </Link>
            <Link
              href="/web/servicios"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-xs font-bold text-slate-200 transition-colors"
            >
              Servicios ATOMIC
            </Link>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href={edition.actionLinks.primaryHref}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-black transition-all ${theme.cta}`}
            >
              {edition.actionLinks.primaryLabel}
            </Link>
            <Link
              href={edition.actionLinks.secondaryHref}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-xs font-bold text-white transition-colors"
            >
              <BookOpen className="w-3.5 h-3.5" />
              Blog SEO
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 pt-10 space-y-10">
        <article
          className={`rounded-3xl bg-white/[0.03] border ${theme.border} overflow-hidden shadow-2xl`}
        >
          <div className="bg-black/40 border-b border-white/10 px-6 sm:px-8 py-5 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className={`px-3 py-1 rounded-full border text-[11px] font-mono font-bold ${theme.pill}`}>
                <Mail className="w-3 h-3 inline mr-1.5" />
                {edition.issueNumber} · {edition.badge}
              </span>
              <span className="text-xs font-mono text-slate-400 inline-flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                {edition.readTime}
              </span>
            </div>
            <div className="text-xs text-slate-400 pt-1">
              <strong className="text-slate-200">Asunto:</strong> {edition.subjectLine}
            </div>
          </div>

          <div className="p-6 sm:p-8 space-y-8">
            <header className="grid md:grid-cols-12 gap-6 items-center">
              <div className="md:col-span-7 space-y-3">
                <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-white leading-tight">
                  {edition.title}
                </h1>
                <p className="text-sm text-slate-300 leading-relaxed">{edition.summary}</p>
              </div>
              <div className="md:col-span-5">
                <img
                  src={edition.image}
                  alt={edition.title}
                  className="w-full h-auto rounded-2xl border border-white/15 shadow-lg"
                />
              </div>
            </header>

            <section className="rounded-2xl bg-black/30 border border-white/10 p-5 space-y-3">
              <div className={`text-xs font-black uppercase tracking-wider flex items-center gap-1.5 ${theme.accent}`}>
                <Sparkles className="w-4 h-4" />
                Resumen Ejecutivo (TL;DR)
              </div>
              <ul className="space-y-2">
                {edition.tldrBullets.map((b) => (
                  <li key={b} className="flex items-start gap-2 text-xs sm:text-sm text-slate-100">
                    <CheckCircle2 className={`w-4 h-4 shrink-0 mt-0.5 ${theme.accent}`} />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="space-y-4">
              {edition.blocks.map((blk) => (
                <div
                  key={blk.label}
                  className="rounded-2xl bg-white/[0.03] border border-white/10 p-5 space-y-2"
                >
                  <span className={`text-[10px] font-mono font-bold uppercase tracking-widest ${theme.accent}`}>
                    {blk.label}
                  </span>
                  <h2 className="text-lg font-black text-white">{blk.heading}</h2>
                  <p className="text-sm text-slate-300 leading-relaxed">{blk.body}</p>
                  <p className="text-xs text-slate-200 bg-black/35 border border-white/10 rounded-xl p-3 font-medium">
                    <strong className={theme.accent}>En la práctica:</strong>{" "}
                    {blk.practicalTranslation}
                  </p>
                </div>
              ))}
            </section>

            <section className="rounded-2xl bg-black/40 border border-white/10 p-5 space-y-3">
              <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                Despacho listo para copiar en difusión WhatsApp / Email:
              </div>
              <p className="text-xs font-mono text-slate-200 leading-relaxed">
                {edition.whatsappDispatchCopy}
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <button
                  type="button"
                  onClick={handleCopyDispatch}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white text-slate-950 hover:bg-slate-200 text-xs font-bold cursor-pointer"
                >
                  {copiedDispatch ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  {copiedDispatch ? "¡Despacho Copiado!" : "Copiar Despacho"}
                </button>
                <a
                  href={buildWhatsAppUrl(
                    HUMAN_WHATSAPP_E164,
                    `Hola ATOMIC, leí la edición "${edition.title}" y deseo consultar presupuesto (CONSULTAR).`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-black ${theme.cta}`}
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  Consultar por WhatsApp (096 904 3453)
                </a>
                <Link
                  href={edition.actionLinks.secondaryHref}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-xs font-bold text-white"
                >
                  {edition.actionLinks.secondaryLabel}
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </section>
          </div>
        </article>

        <section className="space-y-3">
          <h3 className="text-sm font-black uppercase tracking-wider text-slate-400">
            Otras Ediciones de Servicios ATOMIC
          </h3>
          <div className="grid sm:grid-cols-2 gap-4">
            {others.map((o) => (
              <Link
                key={o.slug}
                href={`/web/newsletter/${o.slug}`}
                className="p-4 rounded-2xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 transition-colors space-y-1.5"
              >
                <div className="text-[10px] font-mono text-slate-400">{o.issueNumber}</div>
                <div className="text-sm font-bold text-white">{o.title}</div>
                <div className="text-xs text-slate-400 line-clamp-2">{o.summary}</div>
              </Link>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
