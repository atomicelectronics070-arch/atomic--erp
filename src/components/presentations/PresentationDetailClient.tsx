"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  FileDown,
  Loader2,
  Search,
  SlidersHorizontal,
  ArrowDown,
  CheckCircle2,
  ShoppingCart,
  Sparkles,
  Building2,
  ChevronLeft,
  ChevronRight,
  Layers,
  ExternalLink,
  AlertCircle,
  MessageCircle,
  Split,
  PackageCheck,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import {
  PRESENTATIONS_LIST,
  PresentationSlug,
} from "@/lib/data/presentationsConfig";
import {
  generatePresentationPDF,
  PresentationDetailPayload,
  PresentationProduct,
} from "@/lib/pdf/presentationPdf";
import { getAccentPalette, PresentationIcon, SafeProductImg } from "./presentationTheme";
import PresentationModal from "./PresentationModal";

interface PresentationDetailClientProps {
  slug: PresentationSlug;
  basePath?: "/presentaciones" | "/web/presentaciones";
}

const PRICE_RANGES = [
  { id: "all", label: "Todos los precios", min: 0, max: 999999 },
  { id: "0-35", label: "Económicos (Hasta $35)", min: 0, max: 35 },
  { id: "35-120", label: "Gama Media ($35 – $120)", min: 35, max: 120 },
  { id: "120-450", label: "Proyectos ($120 – $450)", min: 120, max: 450 },
  { id: "450+", label: "Industrial / Alta Gama (+$450)", min: 450, max: 999999 },
];

export default function PresentationDetailClient({
  slug,
  basePath = "/presentaciones",
}: PresentationDetailClientProps) {
  const { totalItems, addToCart } = useCart();

  const [payload, setPayload] = useState<PresentationDetailPayload | null>(null);
  const [loadingInitial, setLoadingInitial] = useState(true);
  const [loadingCatalog, setLoadingCatalog] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Filters
  const [subFilter, setSubFilter] = useState<string>("ALL");
  const [priceRangeId, setPriceRangeId] = useState<string>("all");
  const [sortBy, setSortBy] = useState<string>("featured");
  const [searchInput, setSearchInput] = useState<string>("");
  const [debouncedSearch, setDebouncedSearch] = useState<string>("");
  const [page, setPage] = useState<number>(1);

  // Importacion Criterio Dual active visual tab
  const [importActiveBranch, setImportActiveBranch] = useState<"technical" | "retail">("technical");

  // PDF generation
  const [exportingPdf, setExportingPdf] = useState(false);

  // Modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<PresentationProduct | null>(null);
  const [retailWholesaleModal, setRetailWholesaleModal] = useState(false);

  const catalogRef = useRef<HTMLElement | null>(null);

  // Reset filters whenever slug changes
  useEffect(() => {
    setSubFilter("ALL");
    setPriceRangeId("all");
    setSortBy("featured");
    setSearchInput("");
    setDebouncedSearch("");
    setPage(1);
    setLoadingInitial(true);
  }, [slug]);

  // Debounce search input cleanly
  useEffect(() => {
    const t = setTimeout(() => {
      setDebouncedSearch(searchInput.trim());
      setPage(1);
    }, 320);
    return () => clearTimeout(t);
  }, [searchInput]);

  const fetchPresentation = useCallback(async () => {
    const rangeObj = PRICE_RANGES.find((r) => r.id === priceRangeId) || PRICE_RANGES[0];
    setLoadingCatalog(true);
    setErrorMsg(null);
    try {
      const qs = new URLSearchParams({
        slug,
        sub: subFilter,
        sort: sortBy,
        minPrice: String(rangeObj.min),
        maxPrice: String(rangeObj.max),
        search: debouncedSearch,
        page: String(page),
        limit: "24",
      });
      const res = await fetch(`/api/web/presentaciones?${qs.toString()}`, {
        cache: "no-store",
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || "No se pudo cargar esta presentación.");
      }
      setPayload(data as PresentationDetailPayload);
    } catch (err: any) {
      setErrorMsg(err?.message || "Error de conexión al consultar catálogo.");
    } finally {
      setLoadingInitial(false);
      setLoadingCatalog(false);
    }
  }, [slug, subFilter, priceRangeId, sortBy, debouncedSearch, page]);

  useEffect(() => {
    fetchPresentation();
  }, [fetchPresentation]);

  const scrollToCatalog = () => {
    catalogRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleSelectSubcategoryCard = (subId: string) => {
    setSubFilter(subId);
    setPage(1);
    setTimeout(() => scrollToCatalog(), 80);
  };

  const handleExportPdf = async () => {
    if (!payload) return;
    setExportingPdf(true);
    try {
      await generatePresentationPDF(payload);
    } finally {
      setExportingPdf(false);
    }
  };

  const openProductModal = (item: PresentationProduct) => {
    setRetailWholesaleModal(false);
    setSelectedProduct(item);
    setModalOpen(true);
  };

  const openRetailWholesaleModal = () => {
    setSelectedProduct(null);
    setRetailWholesaleModal(true);
    setModalOpen(true);
  };

  const openModularDefaultModal = () => {
    if (!payload) return;
    const modularItem =
      payload.pdfItems.find((x) => x.sku === "DEV-MODULAR-ASOCIADA") ||
      payload.products[0] ||
      null;
    setRetailWholesaleModal(false);
    setSelectedProduct(modularItem);
    setModalOpen(true);
  };

  const isLight = slug === "importacion";

  if (loadingInitial && !payload) {
    return (
      <div
        className={`min-h-screen flex flex-col items-center justify-center p-6 ${
          isLight ? "bg-[#F8FAFC] text-slate-900" : "bg-[#07090e] text-white"
        }`}
      >
        <Loader2 className={`w-10 h-10 animate-spin mb-4 ${isLight ? "text-sky-600" : "text-cyan-400"}`} />
        <p className={`text-sm font-medium ${isLight ? "text-slate-600" : "text-slate-300"}`}>
          Cargando presentación comercial verificada y catálogo en tiempo real...
        </p>
      </div>
    );
  }

  if (errorMsg && !payload) {
    return (
      <div
        className={`min-h-screen flex flex-col items-center justify-center p-6 text-center ${
          isLight ? "bg-[#F8FAFC] text-slate-900" : "bg-[#07090e] text-white"
        }`}
      >
        <AlertCircle className="w-12 h-12 text-rose-500 mb-3" />
        <h1 className="text-xl font-bold mb-2">No pudimos cargar la presentación</h1>
        <p className={`text-sm mb-5 ${isLight ? "text-slate-600" : "text-slate-400"}`}>{errorMsg}</p>
        <div className="flex gap-3">
          <button
            onClick={fetchPresentation}
            className="px-5 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-sm font-bold"
          >
            Reintentar
          </button>
          <Link
            href={basePath}
            className={`px-5 py-2.5 rounded-xl text-sm font-semibold ${
              isLight ? "bg-slate-200 hover:bg-slate-300 text-slate-900" : "bg-slate-800 hover:bg-slate-700"
            }`}
          >
            Volver a Presentaciones
          </Link>
        </div>
      </div>
    );
  }

  if (!payload) return null;

  const { config: cfg, totalCount, totalFiltered, totalPages, subcategories, sectionReferences, products } = payload;
  const palette = getAccentPalette(cfg.accentColor);
  const activePriceObj = PRICE_RANGES.find((r) => r.id === priceRangeId) || PRICE_RANGES[0];

  return (
    <div
      className={
        isLight
          ? "min-h-screen bg-[#F8FAFC] text-slate-900 pb-24 selection:bg-sky-500/20"
          : "min-h-screen bg-[#07090e] text-slate-100 pb-24 selection:bg-cyan-500/30"
      }
    >
      {/* ═══ STICKY TOP NAVIGATION + PRESENTATION SWITCHER + PDF EXPORT ═══ */}
      <header
        className={
          isLight
            ? "sticky top-0 z-50 backdrop-blur-xl bg-white/95 border-b border-slate-200 shadow-xs"
            : "sticky top-0 z-50 backdrop-blur-xl bg-[#07090e]/90 border-b border-slate-800/80"
        }
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Link
              href={basePath}
              className={
                isLight
                  ? "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-sky-50 border border-slate-200 text-xs font-semibold text-slate-800 transition-colors"
                  : "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700/80 text-xs font-semibold text-slate-200 transition-colors"
              }
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Presentaciones
            </Link>
            <Link
              href="/web"
              className={
                isLight
                  ? "hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white hover:bg-slate-100 border border-slate-200 text-xs font-medium text-slate-700 transition-colors"
                  : "hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900/60 hover:bg-slate-800 border border-slate-800 text-xs font-medium text-slate-300 transition-colors"
              }
            >
              Tienda Web
            </Link>
          </div>

          {/* Quick switcher across all presentations */}
          <nav className="order-3 lg:order-2 w-full lg:w-auto flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0 no-scrollbar">
            {PRESENTATIONS_LIST.map((item) => {
              const isCurrent = item.slug === slug;
              return (
                <Link
                  key={item.slug}
                  href={`${basePath}/${item.slug}`}
                  className={`px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap border transition-all ${
                    isCurrent
                      ? isLight
                        ? "bg-sky-600 text-white border-transparent shadow-sm"
                        : `${palette.btnBg} text-white border-transparent shadow-md`
                      : isLight
                      ? "bg-slate-100 border-slate-200 text-slate-700 hover:bg-sky-50 hover:text-sky-800 hover:border-sky-300"
                      : "bg-slate-900/80 border-slate-800 text-slate-300 hover:text-white hover:border-slate-600"
                  }`}
                >
                  {item.shortTitle}
                </Link>
              );
            })}
          </nav>

          {/* Actions: PDF + Cart */}
          <div className="order-2 lg:order-3 flex items-center gap-2">
            <button
              type="button"
              onClick={handleExportPdf}
              disabled={exportingPdf}
              className={
                isLight
                  ? "inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-sky-600 text-white hover:bg-sky-700 font-bold text-xs shadow-sm transition-colors disabled:opacity-60"
                  : "inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white text-slate-950 hover:bg-slate-100 font-bold text-xs shadow-sm transition-colors disabled:opacity-60"
              }
            >
              {exportingPdf ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <FileDown className={`w-3.5 h-3.5 ${isLight ? "text-white" : "text-rose-600"}`} />
              )}
              <span>{exportingPdf ? "Generando..." : "Exportar PDF"}</span>
            </button>

            <Link
              href="/web/cart"
              className={
                isLight
                  ? "relative inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-sky-50 hover:bg-sky-100 border border-sky-200 text-xs font-bold text-sky-900 transition-colors"
                  : "relative inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-bold text-white transition-colors"
              }
            >
              <ShoppingCart className={`w-3.5 h-3.5 ${isLight ? "text-sky-600" : "text-cyan-400"}`} />
              <span className="hidden sm:inline">Carrito</span>
              {totalItems > 0 && (
                <span
                  className={`px-1.5 py-0.5 rounded-full text-[10px] font-black leading-none ${
                    isLight ? "bg-sky-600 text-white" : "bg-cyan-500 text-slate-950"
                  }`}
                >
                  {totalItems}
                </span>
              )}
            </Link>
          </div>
        </div>
      </header>

      {/* ═══ HERO EXECUTIVE BANNER ═══ */}
      <section
        className={
          isLight
            ? "relative overflow-hidden border-b border-slate-200 bg-gradient-to-br from-white via-sky-50/75 to-slate-100"
            : "relative overflow-hidden border-b border-slate-800/80"
        }
      >
        {!isLight && <div className={`absolute inset-0 bg-gradient-to-br ${palette.glow} pointer-events-none`} />}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14 relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap items-center gap-2.5">
                <span
                  className={
                    isLight
                      ? "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-wider border bg-sky-100 border-sky-200 text-sky-800"
                      : `inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-wider border ${palette.badgeBg} ${palette.badgeBorder} ${palette.text}`
                  }
                >
                  {cfg.code} · {cfg.shortTitle}
                </span>
                <span
                  className={
                    isLight
                      ? "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold bg-white border border-slate-200 text-slate-700"
                      : "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold bg-slate-900 border border-slate-700 text-slate-300"
                  }
                >
                  <PackageCheck className={`w-3.5 h-3.5 ${isLight ? "text-sky-600" : "text-emerald-400"}`} />
                  {totalCount} Repuestos Tech + 320 E-Commerce
                </span>
              </div>

              <h1
                className={`text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-[1.12] ${
                  isLight ? "text-slate-900" : "text-white"
                }`}
              >
                {cfg.heroHeadline}
              </h1>

              <p
                className={`text-base sm:text-lg leading-relaxed max-w-2xl ${
                  isLight ? "text-slate-600" : "text-slate-300"
                }`}
              >
                {cfg.heroPitch}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
                {cfg.trustHighlights.map((hl) => (
                  <div
                    key={hl}
                    className={
                      isLight
                        ? "flex items-start gap-2 px-3 py-2.5 rounded-xl bg-white border border-slate-200 text-xs text-slate-700 shadow-xs"
                        : "flex items-start gap-2 px-3 py-2.5 rounded-xl bg-slate-900/70 border border-slate-800/90 text-xs text-slate-200"
                    }
                  >
                    <CheckCircle2
                      className={`w-4 h-4 shrink-0 mt-0.5 ${isLight ? "text-sky-600" : palette.text}`}
                    />
                    <span>{hl}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                {isLight ? (
                  <>
                    <Link
                      href="/web/ecommerce"
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-bold text-sm text-white bg-sky-600 hover:bg-sky-700 shadow-md transition-all"
                    >
                      <Sparkles className="w-4 h-4" />
                      1. Ir a E-Commerce (320 Productos)
                    </Link>
                    <Link
                      href="/web/repuestos"
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-bold text-sm bg-white hover:bg-sky-50 border border-sky-300 text-sky-900 shadow-xs transition-colors"
                    >
                      2. Repuestos MultiTecnología V&V
                    </Link>
                    <Link
                      href="/web/distribucion"
                      className="inline-flex items-center gap-2 px-4 py-3 rounded-xl font-bold text-sm bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-800 transition-colors"
                    >
                      Hub Distribución
                    </Link>
                  </>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={handleExportPdf}
                      disabled={exportingPdf}
                      className={`inline-flex items-center gap-2 px-5 py-3 rounded-xl font-bold text-sm text-white shadow-lg transition-all ${palette.btnBg} ${palette.btnHover}`}
                    >
                      {exportingPdf ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <FileDown className="w-4 h-4" />
                      )}
                      Exportar Presentación en PDF
                    </button>

                    <button
                      type="button"
                      onClick={scrollToCatalog}
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-bold text-sm bg-slate-900 hover:bg-slate-800 border border-slate-700 text-white transition-colors"
                    >
                      Explorar Productos Abajo
                      <ArrowDown className="w-4 h-4" />
                    </button>

                    {slug === "desarrollo" && (
                      <button
                        type="button"
                        onClick={openModularDefaultModal}
                        className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-bold text-sm bg-emerald-600 hover:bg-emerald-500 text-white transition-colors"
                      >
                        <Sparkles className="w-4 h-4" />
                        Explicar Mi Proyecto
                      </button>
                    )}
                  </>
                )}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div
                className={
                  isLight
                    ? "relative rounded-3xl overflow-hidden border border-sky-200 bg-white shadow-xl"
                    : "relative rounded-3xl overflow-hidden border border-slate-700/80 bg-slate-900 shadow-2xl"
                }
              >
                <img
                  src={cfg.heroImage}
                  alt={cfg.title}
                  className="w-full h-64 sm:h-80 object-cover"
                />
                <div
                  className={
                    isLight
                      ? "p-4 bg-white border-t border-slate-100"
                      : "absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950 via-slate-950/85 to-transparent p-5"
                  }
                >
                  <p
                    className={`text-[11px] font-mono uppercase tracking-wider ${
                      isLight ? "text-sky-700 font-bold" : "text-slate-400"
                    }`}
                  >
                    ATOMIC Solutions Ecuador · Distribución Verificada
                  </p>
                  <p className={`text-sm font-bold mt-0.5 ${isLight ? "text-slate-900" : "text-white"}`}>
                    {cfg.badge}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ ACTO 1: PRESENTACIÓN EDITORIAL SOBERBIA + REFERENCIAS CLICKEABLES EN DIÁLOGO ═══ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-12">
        {cfg.sections.map((sec, idx) => {
          const refs = sectionReferences[sec.id] || [];
          const reverseLayout = idx % 2 === 1;

          return (
            <div
              key={sec.id}
              className={
                isLight
                  ? "grid grid-cols-1 lg:grid-cols-12 gap-8 items-start rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 lg:p-10 shadow-sm"
                  : "grid grid-cols-1 lg:grid-cols-12 gap-8 items-start rounded-3xl bg-[#0c111d]/90 border border-slate-800/80 p-6 sm:p-8 lg:p-10 shadow-xl"
              }
            >
              {/* Dialogue / Prose */}
              <div
                className={`lg:col-span-7 space-y-4 ${
                  reverseLayout ? "lg:order-2" : "lg:order-1"
                }`}
              >
                <span
                  className={`inline-block text-[11px] font-bold uppercase tracking-widest ${
                    isLight ? "text-sky-700" : palette.text
                  }`}
                >
                  {sec.eyebrow}
                </span>
                <h2
                  className={`text-2xl sm:text-3xl font-extrabold leading-tight ${
                    isLight ? "text-slate-900" : "text-white"
                  }`}
                >
                  {sec.title}
                </h2>
                <div
                  className={`space-y-4 text-sm sm:text-base leading-relaxed ${
                    isLight ? "text-slate-600" : "text-slate-300"
                  }`}
                >
                  {sec.paragraphs.map((p, pIdx) => (
                    <p key={pIdx}>{p}</p>
                  ))}
                </div>

                {/* Inline clickable reference pills inside dialogue */}
                {refs.length > 0 && (
                  <div className="pt-2">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2">
                      Referencias citadas en esta explicación (haz clic para inspeccionar):
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {refs.map((ref) => (
                        <button
                          key={ref.id}
                          type="button"
                          onClick={() => openProductModal(ref)}
                          className={
                            isLight
                              ? "inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-50 hover:bg-sky-50 border border-slate-200 hover:border-sky-300 text-xs text-slate-800 transition-all group"
                              : "inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 hover:border-slate-500 text-xs text-slate-200 transition-all group"
                          }
                        >
                          <SafeProductImg
                            src={ref.image}
                            alt={ref.name}
                            className="w-6 h-6 rounded-md object-contain bg-white p-0.5 shrink-0 border border-slate-200"
                          />
                          <span className="font-semibold truncate max-w-[180px]">
                            {ref.name}
                          </span>
                          <span className={`font-black ${isLight ? "text-sky-700" : palette.text}`}>
                            ${ref.price.toFixed(2)}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Visual Reference Cards Beside Dialogue */}
              <div
                className={`lg:col-span-5 ${
                  reverseLayout ? "lg:order-1" : "lg:order-2"
                }`}
              >
                <div
                  className={
                    isLight
                      ? "rounded-2xl bg-slate-50 border border-slate-200 p-4 space-y-3"
                      : "rounded-2xl bg-slate-950/70 border border-slate-800 p-4 space-y-3"
                  }
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      Productos de Referencia Real
                    </span>
                    <span className={`text-[11px] font-semibold ${isLight ? "text-sky-700" : palette.text}`}>
                      {refs.length} citados
                    </span>
                  </div>

                  {refs.length === 0 ? (
                    <p className="text-xs text-slate-500 py-6 text-center">
                      Explora los equipos disponibles en el catálogo inferior.
                    </p>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
                      {refs.map((ref) => (
                        <button
                          key={ref.id}
                          type="button"
                          onClick={() => openProductModal(ref)}
                          className={
                            isLight
                              ? "w-full text-left flex items-center gap-3.5 p-3 rounded-xl bg-white hover:bg-sky-50/70 border border-slate-200 hover:border-sky-300 transition-all group"
                              : "w-full text-left flex items-center gap-3.5 p-3 rounded-xl bg-slate-900/90 hover:bg-slate-800/90 border border-slate-800 hover:border-slate-600 transition-all group"
                          }
                        >
                          <div className="w-16 h-16 rounded-xl bg-white p-1.5 shrink-0 flex items-center justify-center border border-slate-200 overflow-hidden">
                            <SafeProductImg
                              src={ref.image}
                              alt={ref.name}
                              className="w-full h-full object-contain group-hover:scale-105 transition-transform"
                            />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="text-[10px] font-mono uppercase tracking-wider text-slate-500 truncate">
                              {ref.subcategoryLabel} · {ref.sku}
                            </p>
                            <p
                              className={`text-sm font-bold line-clamp-2 transition-colors leading-snug mt-0.5 ${
                                isLight
                                  ? "text-slate-900 group-hover:text-sky-700"
                                  : "text-white group-hover:text-cyan-300"
                              }`}
                            >
                              {ref.name}
                            </p>
                            <div className="flex items-center justify-between mt-1.5">
                              <span className={`text-sm font-black ${isLight ? "text-sky-700" : palette.text}`}>
                                ${ref.price.toFixed(2)}
                              </span>
                              <span
                                className={`inline-flex items-center gap-1 text-[11px] font-semibold ${
                                  isLight ? "text-sky-700" : "text-slate-400 group-hover:text-white"
                                }`}
                              >
                                {slug === "desarrollo" ? "Explicar Proyecto" : "Ver Referencia"}
                                <ExternalLink className="w-3 h-3" />
                              </span>
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}

        {/* ═══ SPECIAL BLOCK: IMPORTACIÓN / DISTRIBUCIÓN DUAL (TONOS CLAROS) ═══ */}
        {cfg.importDualGuide && (
          <div className="rounded-3xl bg-gradient-to-br from-white via-sky-50/70 to-slate-100 border-2 border-sky-200 p-6 sm:p-8 lg:p-10 shadow-lg space-y-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="space-y-2 max-w-3xl">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-sky-700">
                  <Split className="w-4 h-4 text-sky-600" />
                  <span>{cfg.importDualGuide.eyebrow}</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
                  {cfg.importDualGuide.title}
                </h2>
                <p className="text-sm sm:text-base text-slate-600">
                  {cfg.importDualGuide.subtitle}
                </p>
              </div>

              <div className="inline-flex rounded-xl bg-white p-1 border border-slate-200 shrink-0 self-start shadow-xs">
                <button
                  type="button"
                  onClick={() => setImportActiveBranch("technical")}
                  className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-colors ${
                    importActiveBranch === "technical"
                      ? "bg-sky-600 text-white"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  2. Computación MultiTecnología
                </button>
                <button
                  type="button"
                  onClick={() => setImportActiveBranch("retail")}
                  className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-colors ${
                    importActiveBranch === "retail"
                      ? "bg-sky-600 text-white"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  1. E-Commerce (320 Productos)
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Branch 1: E-Commerce Retail Masivo (ACTIVO CON 320 PRODUCTOS) */}
              <div
                onClick={() => setImportActiveBranch("retail")}
                className={`rounded-2xl p-6 border-2 transition-all cursor-pointer space-y-4 bg-white ${
                  importActiveBranch === "retail"
                    ? "border-sky-500 ring-2 ring-sky-200 shadow-md"
                    : "border-sky-200 hover:border-sky-400"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="px-3 py-1 rounded-full bg-sky-100 border border-sky-200 text-sky-800 text-[11px] font-bold uppercase tracking-wider">
                    {cfg.importDualGuide.branchRetail.badge}
                  </span>
                  <span className="text-xs font-mono text-sky-700 font-bold">
                    320 Productos Listos
                  </span>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-slate-900">
                    {cfg.importDualGuide.branchRetail.title}
                  </h3>
                  <p className="text-xs font-semibold text-sky-700 mt-1">
                    Ideal para: {cfg.importDualGuide.branchRetail.idealFor}
                  </p>
                </div>

                <p className="text-sm text-slate-600 leading-relaxed">
                  {cfg.importDualGuide.branchRetail.summary}
                </p>

                {/* Preview Thumbnails from Extracted ZIP */}
                <div className="grid grid-cols-4 gap-2">
                  {[
                    { img: "/images/ecommerce-catalogo/ecom-002.jpg", label: "$28.03" },
                    { img: "/images/ecommerce-catalogo/ecom-028.jpg", label: "$12.46" },
                    { img: "/images/ecommerce-catalogo/ecom-046.jpg", label: "$12.34" },
                    { img: "/images/ecommerce-catalogo/ecom-185.jpg", label: "$13.64" },
                  ].map((pv) => (
                    <Link
                      key={pv.img}
                      href="/web/ecommerce"
                      onClick={(e) => e.stopPropagation()}
                      className="rounded-xl bg-slate-50 border border-slate-200 hover:border-sky-400 p-1 text-center transition-all"
                    >
                      <img src={pv.img} alt="E-Commerce" className="w-full aspect-square object-contain rounded-lg" />
                      <span className="block text-[10px] font-black text-sky-700 mt-0.5">{pv.label}</span>
                    </Link>
                  ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {cfg.importDualGuide.branchRetail.upcomingLines.map((line) => (
                    <div
                      key={line.title}
                      className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1"
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-[10px] font-bold uppercase text-sky-700">
                          {line.badge}
                        </span>
                        <span className="text-[10px] text-slate-500">{line.estimatedRotation}</span>
                      </div>
                      <p className="text-xs font-bold text-slate-900 leading-snug">{line.title}</p>
                      <p className="text-[11px] text-slate-600 line-clamp-2">{line.examples}</p>
                    </div>
                  ))}
                </div>

                <div className="flex flex-col sm:flex-row gap-2">
                  <Link
                    href="/web/ecommerce"
                    onClick={(e) => e.stopPropagation()}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-sm transition-colors shadow-sm"
                  >
                    <Sparkles className="w-4 h-4" />
                    {cfg.importDualGuide.branchRetail.ctaLabel}
                  </Link>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      openRetailWholesaleModal();
                    }}
                    className="px-4 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-800 font-bold text-xs transition-colors"
                  >
                    Cotizar Lote Especial
                  </button>
                </div>
              </div>

              {/* Branch 2: Technical Electronics & MultiTecnologia */}
              <div
                onClick={() => setImportActiveBranch("technical")}
                className={`rounded-2xl p-6 border-2 transition-all cursor-pointer space-y-4 bg-white ${
                  importActiveBranch === "technical"
                    ? "border-sky-500 ring-2 ring-sky-200 shadow-md"
                    : "border-slate-200 hover:border-sky-400"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-slate-800 text-[11px] font-bold uppercase tracking-wider">
                    {cfg.importDualGuide.branchTechnical.badge}
                  </span>
                  <span className="text-xs font-mono text-sky-700 font-bold">
                    {totalCount} SKUs MultiTecnología
                  </span>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-slate-900">
                    {cfg.importDualGuide.branchTechnical.title}
                  </h3>
                  <p className="text-xs font-semibold text-sky-700 mt-1">
                    Ideal para: {cfg.importDualGuide.branchTechnical.idealFor}
                  </p>
                </div>

                <p className="text-sm text-slate-600 leading-relaxed">
                  {cfg.importDualGuide.branchTechnical.summary}
                </p>

                <ul className="space-y-2 text-xs text-slate-700">
                  {cfg.importDualGuide.branchTechnical.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-col sm:flex-row gap-2 pt-2">
                  <Link
                    href="/web/repuestos"
                    onClick={(e) => e.stopPropagation()}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-sm transition-colors shadow-sm"
                  >
                    {cfg.importDualGuide.branchTechnical.ctaLabel}
                  </Link>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      scrollToCatalog();
                    }}
                    className="px-4 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-800 font-bold text-xs inline-flex items-center justify-center gap-1 transition-colors"
                  >
                    Ver Aquí Abajo
                    <ArrowDown className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ═══ SPECIAL BLOCK: DESARROLLO — PARTNER MODULAR ERP ARCHITECTURE ═══ */}
        {cfg.developmentGuide && (
          <div className="rounded-3xl bg-gradient-to-br from-cyan-950/35 via-[#0c111d] to-slate-950 border border-cyan-500/30 p-6 sm:p-8 lg:p-10 shadow-2xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-4">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-cyan-400">
                  <Building2 className="w-4 h-4" />
                  <span>{cfg.developmentGuide.eyebrow}</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-black text-white">
                  {cfg.developmentGuide.partnerNoteTitle}
                </h2>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  {cfg.developmentGuide.partnerNoteBody}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                  {cfg.developmentGuide.modularCatalog.map((mod) => (
                    <div
                      key={mod}
                      className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-950/80 border border-slate-800 text-xs font-semibold text-slate-200"
                    >
                      <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                      <span>{mod}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 bg-slate-900/90 border border-slate-700/80 rounded-2xl p-5 space-y-4">
                <img
                  src="/images/presentaciones/dev-erp-modular.jpg"
                  alt="Sistema Modular de Administración vía Empresa Asociada"
                  className="w-full h-44 object-cover rounded-xl border border-slate-800"
                />
                <div className="space-y-2">
                  <h3 className="text-base font-bold text-white">
                    ¿Listo para configurar tu tienda en línea, agente IA o ERP modular?
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Haz clic abajo o en cualquiera de los 8 tickets en producción para abrir su landing técnica y explicarnos tu proyecto.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={openModularDefaultModal}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-sm transition-colors shadow-lg"
                >
                  <Sparkles className="w-4 h-4" />
                  Abrir Landing y Explicar Mi Proyecto
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ═══ FEATURED ECOSYSTEM: INDEXED LANDINGS, CHRISTMAS EDITION, BLOG & NEWSLETTER ═══ */}
        {cfg.featuredEcosystem && (
          <div className="rounded-3xl bg-gradient-to-br from-rose-950/35 via-[#0c111d] to-emerald-950/30 border border-rose-500/30 p-6 sm:p-8 lg:p-10 shadow-2xl space-y-6">
            <div className="space-y-2 max-w-3xl">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-rose-400">
                <Sparkles className="w-4 h-4" />
                {cfg.featuredEcosystem.eyebrow}
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-white leading-tight">
                {cfg.featuredEcosystem.title}
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                {cfg.featuredEcosystem.subtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {cfg.featuredEcosystem.items.map((item) => {
                const badgeStyle =
                  item.kind === "christmas"
                    ? "bg-red-500/20 border-amber-400/50 text-amber-200"
                    : item.kind === "landing"
                    ? "bg-emerald-500/20 border-emerald-400/40 text-emerald-300"
                    : item.kind === "blog"
                    ? "bg-blue-500/20 border-blue-400/40 text-blue-300"
                    : "bg-cyan-500/20 border-cyan-400/40 text-cyan-300";

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="group rounded-2xl bg-slate-950/85 border border-slate-800 hover:border-rose-400/60 p-5 flex flex-col justify-between gap-4 transition-all hover:-translate-y-0.5 shadow-lg"
                  >
                    <div className="space-y-2.5">
                      <span
                        className={`inline-block px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider border ${badgeStyle}`}
                      >
                        {item.badge}
                      </span>
                      <h3 className="text-base font-bold text-white leading-snug group-hover:text-rose-200 transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-black text-rose-300 group-hover:text-white transition-colors pt-2 border-t border-slate-800/80">
                      {item.ctaLabel}
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </section>

      {/* ═══ ACTO 2: TARJETAS HORIZONTALES DE SUBCATEGORÍAS (ENTRE INTROS Y CATÁLOGO FINAL) ═══ */}
      <section
        className={
          isLight
            ? "max-w-7xl mx-auto px-4 sm:px-6 py-8 border-y border-slate-200 bg-white"
            : "max-w-7xl mx-auto px-4 sm:px-6 py-8 border-y border-slate-800/80 bg-slate-950/40"
        }
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-5">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-slate-500">
              <Layers className={`w-4 h-4 ${isLight ? "text-sky-600" : palette.text}`} />
              <span>Subcategorías de {cfg.shortTitle}</span>
            </div>
            <h2 className={`text-xl sm:text-2xl font-extrabold mt-1 ${isLight ? "text-slate-900" : "text-white"}`}>
              Explora por Especialidad — Toca una tarjeta horizontal para filtrar
            </h2>
          </div>

          <button
            type="button"
            onClick={() => handleSelectSubcategoryCard("ALL")}
            className={`px-4 py-2 rounded-xl text-xs font-bold border transition-colors self-start sm:self-auto ${
              subFilter === "ALL"
                ? isLight
                  ? "bg-sky-600 text-white border-transparent"
                  : `${palette.btnBg} text-white border-transparent`
                : isLight
                ? "bg-slate-100 border-slate-200 text-slate-700 hover:text-slate-900"
                : "bg-slate-900 border-slate-700 text-slate-300 hover:text-white"
            }`}
          >
            Mostrar Todas ({totalCount})
          </button>
        </div>

        {/* Horizontal Strip */}
        <div className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory">
          {subcategories.map((sub) => {
            const active = subFilter === sub.id;
            return (
              <div
                key={sub.id}
                onClick={() => handleSelectSubcategoryCard(sub.id)}
                className={`min-w-[280px] max-w-[305px] shrink-0 snap-start rounded-2xl p-4 border transition-all cursor-pointer flex flex-col justify-between gap-3 ${
                  isLight
                    ? active
                      ? "bg-sky-50 border-sky-500 ring-2 ring-sky-200"
                      : "bg-slate-50 border-slate-200 hover:border-sky-400"
                    : active
                    ? `bg-slate-900 ${palette.activeBorder} ring-2 ${palette.activeRing}`
                    : "bg-[#0c111d] border-slate-800 hover:border-slate-600"
                }`}
              >
                <div className="space-y-2.5">
                  <div className="flex items-start justify-between gap-2">
                    <div
                      className={
                        isLight
                          ? "w-10 h-10 rounded-xl flex items-center justify-center border bg-white border-sky-200 text-sky-600"
                          : `w-10 h-10 rounded-xl flex items-center justify-center border ${palette.badgeBg} ${palette.badgeBorder} ${palette.text}`
                      }
                    >
                      <PresentationIcon name={sub.icon} className="w-5 h-5" />
                    </div>
                    <div className="text-right">
                      <span
                        className={
                          isLight
                            ? "inline-block px-2.5 py-0.5 rounded-full bg-white border border-slate-200 text-[11px] font-bold text-slate-800"
                            : "inline-block px-2.5 py-0.5 rounded-full bg-slate-900 border border-slate-700 text-[11px] font-bold text-white"
                        }
                      >
                        {sub.count} {sub.count === 1 ? "ref." : "refs."}
                      </span>
                      {sub.count > 0 && (
                        <p className={`text-[11px] font-bold mt-1 ${isLight ? "text-sky-700" : palette.text}`}>
                          Desde ${sub.priceMin.toFixed(2)}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <h3 className={`text-sm font-bold leading-snug ${isLight ? "text-slate-900" : "text-white"}`}>
                      {sub.label}
                    </h3>
                    <p className={`text-xs mt-0.5 line-clamp-2 ${isLight ? "text-slate-600" : "text-slate-400"}`}>
                      {sub.shortDesc}
                    </p>
                  </div>
                </div>

                {/* Real Examples Inside Each Horizontal Card */}
                {sub.examples.length > 0 && (
                  <div className={`pt-2 border-t space-y-1.5 ${isLight ? "border-slate-200" : "border-slate-800/80"}`}>
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                      Ejemplos reales del catálogo:
                    </p>
                    <div className="grid grid-cols-3 gap-1.5">
                      {sub.examples.map((ex) => (
                        <button
                          key={ex.id}
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            openProductModal(ex);
                          }}
                          title={`${ex.name} ($${ex.price.toFixed(2)})`}
                          className="group/ex relative rounded-lg bg-white p-1 border border-slate-200 hover:border-sky-400 overflow-hidden text-left"
                        >
                          <SafeProductImg
                            src={ex.image}
                            alt={ex.name}
                            className="w-full h-11 object-contain group-hover/ex:scale-105 transition-transform"
                          />
                          <span className="block text-[9px] font-black text-slate-900 bg-slate-100 rounded px-1 mt-0.5 text-center truncate">
                            ${ex.price.toFixed(0)}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* ═══ ACTO 3: CATÁLOGO COMPLETO CON MENÚS DESPLEGABLES (<select>) ═══ */}
      <section
        id="catalogo-completo"
        ref={catalogRef}
        className="max-w-7xl mx-auto px-4 sm:px-6 pt-12 space-y-6"
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className={`text-[11px] font-bold uppercase tracking-widest ${isLight ? "text-sky-700" : palette.text}`}>
              INVENTARIO COMPLETO VERIFICADO
            </span>
            <h2 className={`text-2xl sm:text-3xl font-black mt-0.5 ${isLight ? "text-slate-900" : "text-white"}`}>
              Catálogo Completo de {cfg.shortTitle}
            </h2>
            <p className={`text-xs sm:text-sm mt-1 ${isLight ? "text-slate-600" : "text-slate-400"}`}>
              Mostrando <strong className={isLight ? "text-slate-900" : "text-white"}>{products.length}</strong> de{" "}
              <strong className={isLight ? "text-slate-900" : "text-white"}>{totalFiltered}</strong> productos filtrados ({totalCount} totales en esta línea).
            </p>
          </div>

          <button
            type="button"
            onClick={handleExportPdf}
            disabled={exportingPdf}
            className={
              isLight
                ? "inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-sky-50 border border-sky-300 text-xs font-bold text-sky-900 self-start md:self-auto shadow-xs"
                : "inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-bold text-white self-start md:self-auto"
            }
          >
            {exportingPdf ? <Loader2 className="w-4 h-4 animate-spin" /> : <FileDown className="w-4 h-4 text-rose-500" />}
            Descargar Lista en PDF
          </button>
        </div>

        {/* Dropdown Filter Toolbar */}
        <div
          className={
            isLight
              ? "rounded-2xl bg-white border border-slate-200 p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 items-end shadow-xs"
              : "rounded-2xl bg-[#0c111d] border border-slate-800 p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 items-end"
          }
        >
          {/* Search Input */}
          <div className="lg:col-span-4">
            <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1">
              Buscar modelo, marca o SKU
            </label>
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Ej. ZKTeco, Cargador, Ventilador, HP..."
                className={
                  isLight
                    ? "w-full pl-9 pr-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-sky-500"
                    : "w-full pl-9 pr-3 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
                }
              />
            </div>
          </div>

          {/* Subcategory Dropdown (<select>) */}
          <div className="lg:col-span-3">
            <label className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1">
              <SlidersHorizontal className="w-3 h-3" />
              Subcategoría (Desplegable)
            </label>
            <select
              value={subFilter}
              onChange={(e) => {
                setSubFilter(e.target.value);
                setPage(1);
              }}
              className={
                isLight
                  ? "w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-sky-500"
                  : "w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-xs sm:text-sm text-white focus:outline-none focus:border-cyan-500"
              }
            >
              <option value="ALL">Todas las subcategorías ({totalCount})</option>
              {subcategories.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.label} ({s.count})
                </option>
              ))}
            </select>
          </div>

          {/* Price Dropdown (<select>) */}
          <div className="lg:col-span-3">
            <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1">
              Rango de Precio PVP
            </label>
            <select
              value={priceRangeId}
              onChange={(e) => {
                setPriceRangeId(e.target.value);
                setPage(1);
              }}
              className={
                isLight
                  ? "w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-sky-500"
                  : "w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-xs sm:text-sm text-white focus:outline-none focus:border-cyan-500"
              }
            >
              {PRICE_RANGES.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.label}
                </option>
              ))}
            </select>
          </div>

          {/* Sort Dropdown (<select>) */}
          <div className="lg:col-span-2">
            <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1">
              Ordenar por
            </label>
            <select
              value={sortBy}
              onChange={(e) => {
                setSortBy(e.target.value);
                setPage(1);
              }}
              className={
                isLight
                  ? "w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-sky-500"
                  : "w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-xs sm:text-sm text-white focus:outline-none focus:border-cyan-500"
              }
            >
              <option value="featured">Destacados</option>
              <option value="price_asc">Menor Precio</option>
              <option value="price_desc">Mayor Precio</option>
              <option value="name_asc">Nombre A - Z</option>
            </select>
          </div>
        </div>

        {/* Active filter reset banner */}
        {(subFilter !== "ALL" || priceRangeId !== "all" || debouncedSearch !== "") && (
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="text-slate-500">Filtros activos:</span>
            {subFilter !== "ALL" && (
              <span className={`px-2.5 py-1 rounded-full font-semibold ${isLight ? "bg-sky-100 text-sky-900" : "bg-slate-800 text-white"}`}>
                {subcategories.find((s) => s.id === subFilter)?.label || subFilter}
              </span>
            )}
            {priceRangeId !== "all" && (
              <span className={`px-2.5 py-1 rounded-full font-semibold ${isLight ? "bg-sky-100 text-sky-900" : "bg-slate-800 text-white"}`}>
                {activePriceObj.label}
              </span>
            )}
            {debouncedSearch && (
              <span className={`px-2.5 py-1 rounded-full font-semibold ${isLight ? "bg-sky-100 text-sky-900" : "bg-slate-800 text-white"}`}>
                &ldquo;{debouncedSearch}&rdquo;
              </span>
            )}
            <button
              type="button"
              onClick={() => {
                setSubFilter("ALL");
                setPriceRangeId("all");
                setSearchInput("");
                setDebouncedSearch("");
                setPage(1);
              }}
              className={`font-bold underline ml-1 ${isLight ? "text-sky-700" : palette.text}`}
            >
              Limpiar filtros
            </button>
          </div>
        )}

        {/* Loading / Grid */}
        {loadingCatalog ? (
          <div className="py-16 flex flex-col items-center justify-center">
            <Loader2 className={`w-8 h-8 animate-spin mb-3 ${isLight ? "text-sky-600" : "text-cyan-400"}`} />
            <p className="text-xs text-slate-500">Filtrando inventario verificado...</p>
          </div>
        ) : products.length === 0 ? (
          <div
            className={
              isLight
                ? "rounded-2xl bg-white border border-slate-200 p-12 text-center space-y-3"
                : "rounded-2xl bg-[#0c111d] border border-slate-800 p-12 text-center space-y-3"
            }
          >
            <p className={`text-lg font-bold ${isLight ? "text-slate-900" : "text-white"}`}>No hay resultados con esos filtros</p>
            <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto">
              Prueba cambiando el menú desplegable de subcategoría o ampliando el rango de precio.
            </p>
            <button
              type="button"
              onClick={() => {
                setSubFilter("ALL");
                setPriceRangeId("all");
                setSearchInput("");
                setDebouncedSearch("");
                setPage(1);
              }}
              className={
                isLight
                  ? "px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-xs font-bold text-white"
                  : "px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-white"
              }
            >
              Restablecer Catálogo
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {products.map((item) => (
              <article
                key={item.id}
                onClick={() => openProductModal(item)}
                className={
                  isLight
                    ? "group cursor-pointer rounded-2xl bg-white border border-slate-200 hover:border-sky-400 overflow-hidden flex flex-col justify-between transition-all hover:-translate-y-0.5 shadow-sm hover:shadow-lg"
                    : "group cursor-pointer rounded-2xl bg-[#0c111d] border border-slate-800 hover:border-slate-600 overflow-hidden flex flex-col justify-between transition-all hover:-translate-y-0.5 shadow-lg"
                }
              >
                <div>
                  <div className="relative bg-white p-4 h-48 flex items-center justify-center border-b border-slate-100 overflow-hidden">
                    <SafeProductImg
                      src={item.image}
                      alt={item.name}
                      loading="lazy"
                      className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300"
                    />
                    <span
                      className={
                        isLight
                          ? "absolute top-2.5 left-2.5 px-2 py-0.5 rounded-md bg-sky-50 border border-sky-200 text-sky-800 text-[10px] font-bold"
                          : "absolute top-2.5 left-2.5 px-2 py-0.5 rounded-md bg-slate-900/90 text-white text-[10px] font-bold"
                      }
                    >
                      {item.subcategoryLabel}
                    </span>
                    <span
                      className={`absolute top-2.5 right-2.5 px-2 py-0.5 rounded-md text-[10px] font-bold ${
                        item.stock > 0
                          ? "bg-emerald-600 text-white"
                          : "bg-sky-600 text-white"
                      }`}
                    >
                      {item.stock > 0 ? `Stock ${item.stock}` : "Bajo Pedido"}
                    </span>
                  </div>

                  <div className="p-4 space-y-2">
                    <p className="text-[10px] font-mono text-slate-500 uppercase tracking-wider truncate">
                      SKU: {item.sku} · {item.provider}
                    </p>
                    <h3
                      className={`text-sm font-bold line-clamp-2 leading-snug min-h-[2.5rem] transition-colors ${
                        isLight
                          ? "text-slate-900 group-hover:text-sky-700"
                          : "text-white group-hover:text-cyan-300"
                      }`}
                    >
                      {item.name}
                    </h3>
                    {item.description && (
                      <p className={`text-xs line-clamp-2 leading-relaxed ${isLight ? "text-slate-500" : "text-slate-400"}`}>
                        {item.description}
                      </p>
                    )}
                  </div>
                </div>

                <div
                  className={`px-4 pb-4 pt-2 border-t flex items-center justify-between gap-2 ${
                    isLight ? "border-slate-100" : "border-slate-800/80"
                  }`}
                >
                  <div>
                    <span className="text-[10px] text-slate-500 block">
                      {slug === "desarrollo" ? "Desde / Referencia" : "PVP IVA Inc."}
                    </span>
                    <span className={`text-xl font-black ${isLight ? "text-sky-700" : palette.text}`}>
                      ${item.price.toFixed(2)}
                    </span>
                  </div>

                  {slug === "desarrollo" ? (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        openProductModal(item);
                      }}
                      className={`px-3 py-2 rounded-xl text-xs font-bold text-white transition-colors ${palette.btnBg} ${palette.btnHover}`}
                    >
                      Explicar Proyecto →
                    </button>
                  ) : (
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          addToCart({
                            id: item.id,
                            name: item.name,
                            price: item.price,
                            quantity: 1,
                            image: item.image,
                          });
                        }}
                        title="Añadir al carrito"
                        className={
                          isLight
                            ? "p-2 rounded-xl bg-slate-100 hover:bg-sky-50 border border-slate-200 text-slate-700 hover:text-sky-700 transition-colors"
                            : "p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white transition-colors"
                        }
                      >
                        <ShoppingCart className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          openProductModal(item);
                        }}
                        className={
                          isLight
                            ? "px-3 py-2 rounded-xl text-xs font-bold text-white bg-sky-600 hover:bg-sky-700 transition-colors"
                            : `px-3 py-2 rounded-xl text-xs font-bold text-white transition-colors ${palette.btnBg} ${palette.btnHover}`
                        }
                      >
                        Ver Más
                      </button>
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className={`flex flex-wrap items-center justify-between gap-4 pt-4 border-t ${isLight ? "border-slate-200" : "border-slate-800"}`}>
            <button
              type="button"
              disabled={page <= 1}
              onClick={() => {
                setPage((p) => Math.max(1, p - 1));
                scrollToCatalog();
              }}
              className={
                isLight
                  ? "inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-800 disabled:opacity-40 hover:bg-sky-50"
                  : "inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs font-bold text-white disabled:opacity-40 hover:bg-slate-800"
              }
            >
              <ChevronLeft className="w-4 h-4" />
              Anterior
            </button>

            <span className={`text-xs font-semibold ${isLight ? "text-slate-600" : "text-slate-300"}`}>
              Página <strong className={isLight ? "text-slate-900" : "text-white"}>{page}</strong> de{" "}
              <strong className={isLight ? "text-slate-900" : "text-white"}>{totalPages}</strong> · {totalFiltered} resultados
            </span>

            <button
              type="button"
              disabled={page >= totalPages}
              onClick={() => {
                setPage((p) => Math.min(totalPages, p + 1));
                scrollToCatalog();
              }}
              className={
                isLight
                  ? "inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-800 disabled:opacity-40 hover:bg-sky-50"
                  : "inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs font-bold text-white disabled:opacity-40 hover:bg-slate-800"
              }
            >
              Siguiente
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </section>

      {/* Direct WhatsApp Assistance Footer Strip */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 mt-14">
        <div
          className={
            isLight
              ? "rounded-2xl bg-white border border-sky-200 p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-sm"
              : "rounded-2xl bg-slate-900/90 border border-slate-800 p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
          }
        >
          <div className="space-y-1">
            <p className={`text-sm font-bold ${isLight ? "text-slate-900" : "text-white"}`}>
              ¿Necesitas proforma formal, instalación o asesoría técnica sobre {cfg.shortTitle}?
            </p>
            <p className="text-xs text-slate-500">
              Atención directa en Quito (Sector El Labrador) y envíos asegurados Servientrega a todo Ecuador.
            </p>
          </div>
          <a
            href={`https://wa.me/593963226319?text=${encodeURIComponent(
              `Hola ATOMIC! Acabo de revisar la Presentación de ${cfg.shortTitle} y necesito asesoría.`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-bold shrink-0"
          >
            <MessageCircle className="w-4 h-4" />
            Asesoría WhatsApp +593 96 322 6319
          </a>
        </div>
      </section>

      {/* Interactive Modal (Product Quick-View OR Project/Wholesale Intake Landing) */}
      <PresentationModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        slug={slug}
        accentColor={cfg.accentColor}
        product={selectedProduct}
        retailWholesaleMode={retailWholesaleModal}
        modularPresets={cfg.developmentGuide?.modularCatalog || []}
      />
    </div>
  );
}
