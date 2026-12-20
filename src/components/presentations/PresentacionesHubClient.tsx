"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  FileDown,
  Loader2,
  PackageCheck,
  Sparkles,
  ShoppingCart,
  ShieldCheck,
  MessageCircle,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { PresentationConfig, PresentationSlug } from "@/lib/data/presentationsConfig";
import {
  generatePresentationPDF,
  PresentationDetailPayload,
  PresentationProduct,
} from "@/lib/pdf/presentationPdf";
import { getAccentPalette, SafeProductImg } from "./presentationTheme";

interface HubPresentationSummary {
  slug: PresentationSlug;
  code: string;
  title: string;
  shortTitle: string;
  badge: string;
  accentColor: PresentationConfig["accentColor"];
  heroPitch: string;
  heroImage: string;
  totalCount: number;
  subcategoryCount: number;
  priceMin: number;
  priceMax: number;
  previews: PresentationProduct[];
}

export default function PresentacionesHubClient({
  basePath = "/presentaciones",
}: {
  basePath?: "/presentaciones" | "/web/presentaciones";
}) {
  const { totalItems } = useCart();
  const [summaries, setSummaries] = useState<HubPresentationSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [downloadingSlug, setDownloadingSlug] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    fetch("/api/web/presentaciones", { cache: "no-store" })
      .then((r) => r.json())
      .then((data) => {
        if (active && data?.success && Array.isArray(data.presentations)) {
          setSummaries(data.presentations);
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const handleInstantPdf = async (slug: PresentationSlug) => {
    setDownloadingSlug(slug);
    try {
      const res = await fetch(`/api/web/presentaciones?slug=${slug}&limit=60`, {
        cache: "no-store",
      });
      const data = await res.json();
      if (res.ok && data?.success) {
        await generatePresentationPDF(data as PresentationDetailPayload);
      }
    } finally {
      setDownloadingSlug(null);
    }
  };

  return (
    <div className="min-h-screen bg-[#07090e] text-slate-100 pb-20">
      {/* Header */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-[#07090e]/90 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link
              href="/web"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-semibold text-slate-200 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Volver a Tienda ATOMIC
            </Link>
            <Link
              href="/portafolio"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900/60 hover:bg-slate-800 border border-slate-800 text-xs font-medium text-slate-300 transition-colors"
            >
              Portafolio de Proyectos
            </Link>
          </div>

          <Link
            href="/web/cart"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-bold text-white"
          >
            <ShoppingCart className="w-3.5 h-3.5 text-cyan-400" />
            <span>Carrito</span>
            {totalItems > 0 && (
              <span className="px-1.5 py-0.5 rounded-full bg-cyan-500 text-slate-950 text-[10px] font-black leading-none">
                {totalItems}
              </span>
            )}
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="relative border-b border-slate-800/80 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-600/15 via-indigo-600/5 to-transparent pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16 relative">
          <div className="max-w-3xl space-y-4">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              Presentaciones de Productos ATOMIC 2026
            </span>
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-[1.1]">
              Presentaciones Ejecutivas por Línea de Negocio
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              Explora cada vertical con su explicación natural de valor, referencias reales del catálogo en tiempo real,
              tarjetas horizontales por subcategoría, explorador filtrable completo y exportación instantánea en PDF corporativo.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-1 text-xs text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <PackageCheck className="w-4 h-4 text-emerald-400" />
                Cero alucinaciones: inventario conectado a PostgreSQL
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-cyan-400" />
                Precios PVP con 15% IVA incluido & Factura SRI
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Independent Vertical Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-10">
        {loading ? (
          <div className="py-24 flex flex-col items-center justify-center">
            <Loader2 className="w-9 h-9 text-cyan-400 animate-spin mb-3" />
            <p className="text-sm text-slate-400">Calculando resúmenes reales de todas las líneas de negocio...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {summaries.map((item) => {
              const palette = getAccentPalette(item.accentColor);
              const isDownloading = downloadingSlug === item.slug;
              const isLightCard = item.slug === "importacion";

              return (
                <article
                  key={item.slug}
                  className={
                    isLightCard
                      ? "group rounded-3xl bg-white border-2 border-sky-300 hover:border-sky-500 overflow-hidden flex flex-col justify-between shadow-xl transition-all hover:-translate-y-1 text-slate-900"
                      : "group rounded-3xl bg-[#0c111d] border border-slate-800 hover:border-slate-600 overflow-hidden flex flex-col justify-between shadow-xl transition-all hover:-translate-y-1"
                  }
                >
                  <div>
                    {/* Visual Header */}
                    <Link
                      href={`${basePath}/${item.slug}`}
                      className={`block relative h-48 overflow-hidden ${isLightCard ? "bg-sky-50" : "bg-slate-900"}`}
                    >
                      <img
                        src={item.heroImage}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div
                        className={
                          isLightCard
                            ? "absolute inset-0 bg-gradient-to-t from-white via-white/35 to-transparent"
                            : "absolute inset-0 bg-gradient-to-t from-[#0c111d] via-[#0c111d]/30 to-transparent"
                        }
                      />
                      <span
                        className={
                          isLightCard
                            ? "absolute top-3.5 left-3.5 px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider border backdrop-blur-md bg-white/95 border-sky-300 text-sky-700"
                            : `absolute top-3.5 left-3.5 px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider border backdrop-blur-md ${palette.badgeBg} ${palette.badgeBorder} ${palette.text}`
                        }
                      >
                        {item.code} · {item.shortTitle}
                      </span>
                      <span
                        className={
                          isLightCard
                            ? "absolute top-3.5 right-3.5 px-2.5 py-1 rounded-full bg-sky-600 text-[11px] font-bold text-white shadow-xs"
                            : "absolute top-3.5 right-3.5 px-2.5 py-1 rounded-full bg-slate-950/85 border border-slate-700 text-[11px] font-bold text-white"
                        }
                      >
                        {item.totalCount} + 320 E-Com
                      </span>
                    </Link>

                    {/* Content */}
                    <div className="p-5 space-y-3">
                      <div>
                        <p
                          className={`text-[11px] font-bold uppercase tracking-wider ${
                            isLightCard ? "text-sky-700" : palette.text
                          }`}
                        >
                          {item.badge}
                        </p>
                        <Link href={`${basePath}/${item.slug}`}>
                          <h2
                            className={`text-lg font-extrabold mt-1 leading-snug transition-colors ${
                              isLightCard
                                ? "text-slate-900 group-hover:text-sky-700"
                                : "text-white group-hover:text-cyan-300"
                            }`}
                          >
                            {item.title}
                          </h2>
                        </Link>
                      </div>

                      <p
                        className={`text-xs sm:text-sm line-clamp-3 leading-relaxed ${
                          isLightCard ? "text-slate-600" : "text-slate-400"
                        }`}
                      >
                        {item.heroPitch}
                      </p>

                      {isLightCard && (
                        <div className="grid grid-cols-2 gap-2 pt-1">
                          <Link
                            href="/web/ecommerce"
                            className="px-2.5 py-2 rounded-xl bg-sky-50 hover:bg-sky-100 border border-sky-200 text-sky-800 text-[11px] font-bold text-center transition-colors"
                          >
                            1. E-Commerce (320) →
                          </Link>
                          <Link
                            href="/web/repuestos"
                            className="px-2.5 py-2 rounded-xl bg-slate-100 hover:bg-sky-50 border border-slate-200 text-slate-800 text-[11px] font-bold text-center transition-colors"
                          >
                            2. Computación PC →
                          </Link>
                        </div>
                      )}

                      {/* Real Range + Subcategory count */}
                      <div className="grid grid-cols-2 gap-2 pt-1">
                        <div
                          className={
                            isLightCard
                              ? "rounded-xl bg-slate-50 border border-slate-200 px-3 py-2"
                              : "rounded-xl bg-slate-950/80 border border-slate-800 px-3 py-2"
                          }
                        >
                          <span className="text-[10px] uppercase tracking-wider text-slate-500 block">
                            Subcategorías
                          </span>
                          <span
                            className={`text-xs font-bold ${isLightCard ? "text-slate-900" : "text-white"}`}
                          >
                            {item.subcategoryCount} líneas activas
                          </span>
                        </div>
                        <div
                          className={
                            isLightCard
                              ? "rounded-xl bg-sky-50 border border-sky-200 px-3 py-2"
                              : "rounded-xl bg-slate-950/80 border border-slate-800 px-3 py-2"
                          }
                        >
                          <span className="text-[10px] uppercase tracking-wider text-slate-500 block">
                            Rango PVP Real
                          </span>
                          <span className={`text-xs font-bold ${isLightCard ? "text-sky-700" : palette.text}`}>
                            {item.totalCount > 0
                              ? `$${item.priceMin.toFixed(0)} – $${item.priceMax.toFixed(0)}`
                              : "Bajo proyecto"}
                          </span>
                        </div>
                      </div>

                      {/* Real DB Thumbnail Previews */}
                      {item.previews.length > 0 && (
                        <div className="pt-2">
                          <p className="text-[10px] uppercase tracking-wider text-slate-500 font-semibold mb-1.5">
                            Muestra verificada en esta presentación:
                          </p>
                          <div className="grid grid-cols-3 gap-2">
                            {item.previews.slice(0, 3).map((pv) => (
                              <Link
                                key={pv.id}
                                href={`${basePath}/${item.slug}`}
                                className="rounded-xl bg-white p-1.5 border border-slate-200 flex flex-col items-center justify-between hover:border-sky-400 transition-colors"
                              >
                                <SafeProductImg
                                  src={pv.image}
                                  alt={pv.name}
                                  className="h-12 w-full object-contain"
                                />
                                <span className="text-[9px] font-black text-slate-900 mt-1">
                                  ${pv.price.toFixed(2)}
                                </span>
                              </Link>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Card Footer Actions */}
                  <div
                    className={`px-5 pb-5 pt-3 border-t flex items-center gap-2.5 ${
                      isLightCard ? "border-slate-100" : "border-slate-800/80"
                    }`}
                  >
                    <Link
                      href={`${basePath}/${item.slug}`}
                      className={
                        isLightCard
                          ? "flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm text-white transition-all shadow-sm bg-sky-600 hover:bg-sky-700"
                          : `flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm text-white transition-all shadow-md ${palette.btnBg} ${palette.btnHover}`
                      }
                    >
                      <span>Abrir Presentación</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>

                    <button
                      type="button"
                      onClick={() => handleInstantPdf(item.slug)}
                      disabled={isDownloading}
                      title="Descargar Presentación en PDF"
                      className={
                        isLightCard
                          ? "inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-200 text-xs font-bold text-slate-800 transition-colors disabled:opacity-60"
                          : "inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-bold text-slate-200 transition-colors disabled:opacity-60"
                      }
                    >
                      {isDownloading ? (
                        <Loader2 className="w-4 h-4 animate-spin text-rose-500" />
                      ) : (
                        <FileDown className="w-4 h-4 text-rose-500" />
                      )}
                      <span>PDF</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Bottom direct contact banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 mt-12">
        <div className="rounded-2xl bg-slate-900/90 border border-slate-800 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-base font-bold text-white">
              ¿Deseas presentar estas líneas a tus socios, directorio o proyecto?
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Todas las presentaciones incluyen exportación PDF lista para compartir y cotización directa con ATOMIC Solutions Ecuador.
            </p>
          </div>
          <a
            href="https://wa.me/593963226319?text=Hola%20ATOMIC!%20Vi%20las%20Presentaciones%20de%20Productos%20y%20deseo%20una%20proforma%20institucional."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-bold shrink-0"
          >
            <MessageCircle className="w-4 h-4" />
            WhatsApp Corporativo +593 96 322 6319
          </a>
        </div>
      </section>
    </div>
  );
}
