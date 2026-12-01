"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Flame,
  Images,
  Maximize2,
  MessageCircle,
  Package,
  Search,
  ShieldCheck,
  Sparkles,
  Tag,
  X,
} from "lucide-react";
import {
  BLACK_FRIDAY_PRODUCTS,
  BLACK_FRIDAY_TOTAL_IMAGES,
  type BlackFridayCategory,
  type BlackFridayProduct,
} from "@/data/blackFridayCatalog";

const CATEGORIES: Array<"Todas" | BlackFridayCategory> = [
  "Todas",
  "Seguridad & Cámaras",
  "Control de Acceso",
  "Cómputo & Redes",
  "Energía & Transformadores",
  "Hogar & Varios",
];

function buildWhatsAppUrl(phone: "593963226319" | "593969043453", product: BlackFridayProduct) {
  const msg = `¡Hola ATOMIC! 🔥 Quiero apartar / consultar del *Black Friday Stock de Oficina*:\n• Producto #${product.index}: *${product.title}*\n• Precio Black Friday: *${product.priceLabel}*\n• Disponibilidad publicada: ${product.stockLabel}\n¿Sigue disponible para entrega inmediata?`;
  return `https://wa.me/${phone}?text=${encodeURIComponent(msg)}`;
}

function ProductCard({
  product,
  onOpenLightbox,
}: {
  product: BlackFridayProduct;
  onOpenLightbox: (product: BlackFridayProduct, startIndex: number) => void;
}) {
  const [imgIdx, setImgIdx] = useState(0);
  const totalImgs = product.images.length;
  const hasCarousel = totalImgs > 1;
  const currentSrc = product.images[imgIdx] || product.images[0];

  const prevImg = (e: React.MouseEvent) => {
    e.stopPropagation();
    setImgIdx((prev) => (prev - 1 + totalImgs) % totalImgs);
  };

  const nextImg = (e: React.MouseEvent) => {
    e.stopPropagation();
    setImgIdx((prev) => (prev + 1) % totalImgs);
  };

  return (
    <article className="group flex flex-col rounded-2xl border border-white/10 bg-[#0d0e13] overflow-hidden shadow-[0_14px_40px_rgba(0,0,0,0.55)] hover:border-amber-400/50 transition-all duration-300">
      {/* Media / Carousel Area */}
      <div
        role="button"
        tabIndex={0}
        onClick={() => onOpenLightbox(product, imgIdx)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onOpenLightbox(product, imgIdx);
          }
        }}
        className="relative aspect-[4/3] w-full bg-black overflow-hidden cursor-zoom-in focus:outline-none focus:ring-2 focus:ring-amber-400/70"
        aria-label={`Ampliar fotos de ${product.title}`}
      >
        <img
          src={currentSrc}
          alt={`${product.title} - foto ${imgIdx + 1} de ${totalImgs}`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />

        {/* Gradient vignette */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/35" />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 right-3 flex items-start justify-between gap-2">
          <span
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-black uppercase tracking-wider backdrop-blur-md border ${
              product.isLastUnit
                ? "bg-rose-600/85 border-rose-400/50 text-white"
                : "bg-emerald-600/85 border-emerald-400/50 text-white"
            }`}
          >
            <Flame className="w-3 h-3" />
            {product.stockLabel}
          </span>

          <span className="inline-flex items-center gap-1 rounded-full bg-black/75 border border-white/15 px-2.5 py-1 text-[10px] font-bold text-amber-300 backdrop-blur-md">
            #{String(product.index).padStart(2, "0")}
          </span>
        </div>

        {/* Bottom media bar: counter + zoom */}
        <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-black/75 border border-white/15 px-2.5 py-1 text-[11px] font-semibold text-slate-200 backdrop-blur-md">
            <Images className="w-3.5 h-3.5 text-amber-400" />
            {hasCarousel ? `${imgIdx + 1} / ${totalImgs} fotos` : "Foto real"}
          </span>

          <span className="inline-flex items-center gap-1 rounded-full bg-black/75 border border-white/15 px-2.5 py-1 text-[11px] font-semibold text-white/90 backdrop-blur-md">
            <Maximize2 className="w-3 h-3 text-amber-400" />
            Ampliar
          </span>
        </div>

        {/* Carousel Prev/Next arrows */}
        {hasCarousel && (
          <>
            <button
              type="button"
              onClick={prevImg}
              aria-label={`Foto anterior de ${product.title}`}
              className="absolute left-2.5 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full bg-black/75 border border-white/20 text-white hover:bg-amber-500 hover:text-black hover:border-amber-400 transition-colors shadow-lg"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={nextImg}
              aria-label={`Siguiente foto de ${product.title}`}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full bg-black/75 border border-white/20 text-white hover:bg-amber-500 hover:text-black hover:border-amber-400 transition-colors shadow-lg"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </>
        )}
      </div>

      {/* Carousel Mini-Thumbnails Strip (when product has >1 photo) */}
      {hasCarousel && (
        <div className="flex items-center gap-1.5 px-3 py-2 bg-black/50 border-b border-white/5 overflow-x-auto">
          {product.images.map((thumb, idx) => (
            <button
              key={thumb}
              type="button"
              onClick={() => setImgIdx(idx)}
              aria-label={`Ver foto ${idx + 1} de ${product.title}`}
              className={`relative h-11 w-14 shrink-0 overflow-hidden rounded-lg border-2 transition-all ${
                idx === imgIdx
                  ? "border-amber-400 ring-1 ring-amber-400/50 opacity-100"
                  : "border-white/10 opacity-55 hover:opacity-90"
              }`}
            >
              <img src={thumb} alt="" loading="lazy" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      )}

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-5 gap-3">
        <div className="flex items-center justify-between gap-2 text-[11px] font-bold uppercase tracking-wider text-amber-400/90">
          <span>{product.category}</span>
          <span className="text-slate-400 font-medium normal-case">{product.condition}</span>
        </div>

        <div>
          <h2 className="text-base sm:text-lg font-extrabold text-white leading-snug">
            {product.title}
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">{product.subtitle}</p>
        </div>

        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
          {product.description}
        </p>

        {/* Spec Pills */}
        <div className="flex flex-wrap gap-1.5 pt-0.5">
          {product.specs.map((spec) => (
            <span
              key={spec}
              className="inline-flex items-center gap-1 rounded-md bg-white/[0.04] border border-white/10 px-2 py-0.5 text-[11px] font-medium text-slate-300"
            >
              <CheckCircle2 className="w-3 h-3 text-emerald-400 shrink-0" />
              {spec}
            </span>
          ))}
        </div>

        {/* Footer: Price & WhatsApp Actions */}
        <div className="mt-auto pt-4 border-t border-white/10 flex flex-col gap-3">
          <div className="flex items-baseline justify-between gap-2">
            <div>
              <span className="block text-[10px] font-bold uppercase tracking-widest text-slate-400">
                Precio Black Friday
              </span>
              <span className="text-2xl font-black tracking-tight text-amber-400">
                {product.priceLabel}
              </span>
            </div>
            <span className="text-[11px] font-semibold text-emerald-400 bg-emerald-500/10 border border-emerald-500/25 px-2.5 py-1 rounded-lg">
              Entrega inmediata
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <a
              href={buildWhatsAppUrl("593963226319", product)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 px-3.5 py-2.5 text-xs font-black uppercase tracking-wide text-slate-950 shadow-lg transition-all"
            >
              <MessageCircle className="w-4 h-4 shrink-0" />
              Apartar · 096 322 6319
            </a>
            <a
              href={buildWhatsAppUrl("593969043453", product)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-white/[0.06] hover:bg-emerald-500/20 border border-white/15 hover:border-emerald-400/50 px-3.5 py-2.5 text-xs font-bold text-white transition-all"
            >
              <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0" />
              Asesor · 096 904 3453
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function BlackFridayClient() {
  const [selectedCategory, setSelectedCategory] = useState<"Todas" | BlackFridayCategory>("Todas");
  const [onlyLastUnit, setOnlyLastUnit] = useState(false);
  const [search, setSearch] = useState("");
  const [lightbox, setLightbox] = useState<{ product: BlackFridayProduct; idx: number } | null>(null);

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    return BLACK_FRIDAY_PRODUCTS.filter((item) => {
      if (selectedCategory !== "Todas" && item.category !== selectedCategory) return false;
      if (onlyLastUnit && !item.isLastUnit) return false;
      if (!q) return true;
      const hay = `${item.title} ${item.subtitle} ${item.description} ${item.category} ${item.specs.join(" ")}`.toLowerCase();
      return hay.includes(q);
    });
  }, [selectedCategory, onlyLastUnit, search]);

  const lastUnitCount = useMemo(
    () => BLACK_FRIDAY_PRODUCTS.filter((p) => p.isLastUnit).length,
    []
  );

  const openLightbox = (product: BlackFridayProduct, startIndex: number) => {
    setLightbox({ product, idx: startIndex });
  };

  return (
    <div className="min-h-screen bg-[#060609] text-slate-100 overflow-x-clip pb-28">
      {/* Sticky Top Bar */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#060609]/90 backdrop-blur-xl">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link
              href="/web"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.04] hover:bg-white/[0.1] px-3 py-1.5 text-xs font-bold text-slate-200 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Volver a Tienda
            </Link>
            <div className="hidden sm:flex items-center gap-2">
              <span className="inline-flex h-2 w-2 rounded-full bg-amber-400 animate-pulse" />
              <span className="text-xs font-black tracking-widest uppercase text-amber-400">
                ATOMIC · Black Friday Stock Real
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/15 border border-amber-400/30 px-3 py-1 font-bold text-amber-300">
              <Package className="w-3.5 h-3.5" />
              {BLACK_FRIDAY_PRODUCTS.length} artículos
            </span>
            <span className="hidden md:inline-flex items-center gap-1.5 rounded-full bg-white/[0.05] border border-white/10 px-3 py-1 font-semibold text-slate-300">
              <Images className="w-3.5 h-3.5 text-amber-400" />
              {BLACK_FRIDAY_TOTAL_IMAGES} fotos reales
            </span>
          </div>
        </div>
      </header>

      {/* Hero Banner */}
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="pointer-events-none absolute -top-24 left-1/4 h-80 w-80 rounded-full bg-amber-500/15 blur-[120px]" />
        <div className="pointer-events-none absolute -bottom-24 right-1/4 h-80 w-80 rounded-full bg-rose-600/15 blur-[120px]" />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-10 sm:py-14 relative z-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/40 bg-amber-500/10 px-3.5 py-1 text-[11px] font-black uppercase tracking-[0.2em] text-amber-300 mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            Stock Real de Oficina • Fotos Reales Verificadas
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white max-w-4xl leading-[1.08]">
            BLACK FRIDAY ATOMIC:{" "}
            <span className="bg-gradient-to-r from-amber-300 via-amber-400 to-orange-500 bg-clip-text text-transparent">
              Liquidación Física de Inventario
            </span>
          </h1>

          <p className="mt-4 max-w-2xl text-sm sm:text-base text-slate-300 leading-relaxed">
            Equipos nuevos, seminuevos y saldos de inventario fotografiados directamente en nuestra oficina. Muchos cuentan con <strong className="text-white">una sola unidad disponible</strong> y garantía transparente: revisa cada foto real en su carrusel y apártalo al instante por WhatsApp.
          </p>

          {/* Highlight Metrics */}
          <div className="mt-7 grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-3xl">
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-3.5">
              <div className="text-2xl font-black text-amber-400">{BLACK_FRIDAY_PRODUCTS.length}</div>
              <div className="text-[11px] text-slate-400 font-semibold">Productos reales en stock</div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-3.5">
              <div className="text-2xl font-black text-rose-400">{lastUnitCount}</div>
              <div className="text-[11px] text-slate-400 font-semibold">Piezas únicas (1 unidad)</div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-3.5">
              <div className="text-2xl font-black text-emerald-400">{BLACK_FRIDAY_TOTAL_IMAGES}</div>
              <div className="text-[11px] text-slate-400 font-semibold">Fotografías de oficina</div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-3.5">
              <div className="text-2xl font-black text-cyan-400">Desde $8</div>
              <div className="text-[11px] text-slate-400 font-semibold">Entrega inmediata Ecuador</div>
            </div>
          </div>
        </div>
      </section>

      {/* Filter & Search Bar */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 pt-7 pb-4 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          {/* Search */}
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar cámara, laptop, cerradura, Anker, router..."
              className="w-full rounded-xl border border-white/15 bg-[#0d0e13] pl-10 pr-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-amber-400"
            />
          </div>

          {/* Toggle Single Unit */}
          <div className="flex items-center gap-3 flex-wrap">
            <button
              type="button"
              onClick={() => setOnlyLastUnit((prev) => !prev)}
              className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-bold transition-all ${
                onlyLastUnit
                  ? "border-rose-400 bg-rose-500/20 text-rose-200"
                  : "border-white/15 bg-white/[0.04] text-slate-300 hover:bg-white/[0.08]"
              }`}
            >
              <Flame className="w-3.5 h-3.5 text-rose-400" />
              Solo piezas únicas ({lastUnitCount})
            </button>

            <span className="text-xs text-slate-400">
              Mostrando <strong className="text-white">{filteredProducts.length}</strong> de{" "}
              {BLACK_FRIDAY_PRODUCTS.length}
            </span>
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            const count =
              cat === "Todas"
                ? BLACK_FRIDAY_PRODUCTS.length
                : BLACK_FRIDAY_PRODUCTS.filter((p) => p.category === cat).length;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-bold border transition-all ${
                  active
                    ? "bg-amber-400 text-slate-950 border-amber-300 shadow"
                    : "bg-white/[0.04] text-slate-300 border-white/10 hover:bg-white/[0.08]"
                }`}
              >
                <Tag className="w-3 h-3" />
                {cat}
                <span className={`text-[10px] ${active ? "text-slate-900" : "text-slate-400"}`}>
                  ({count})
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Product Grid */}
      <main className="mx-auto max-w-7xl px-4 sm:px-6 pt-3">
        {filteredProducts.length === 0 ? (
          <div className="rounded-2xl border border-white/10 bg-[#0d0e13] p-12 text-center">
            <ShieldCheck className="w-10 h-10 text-amber-400 mx-auto mb-3" />
            <h2 className="text-lg font-bold text-white">No encontramos productos con ese filtro</h2>
            <p className="text-sm text-slate-400 mt-1">
              Prueba borrando el texto de búsqueda o seleccionando &quot;Todas&quot; las categorías.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setSelectedCategory("Todas");
                setOnlyLastUnit(false);
              }}
              className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-amber-500 px-4 py-2 text-xs font-black uppercase text-slate-950 hover:bg-amber-400"
            >
              Mostrar los 26 productos
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onOpenLightbox={openLightbox}
              />
            ))}
          </div>
        )}
      </main>

      {/* Bottom Direct Contact Strip (WhatsApp Only) */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 mt-12">
        <div className="rounded-2xl border border-amber-400/30 bg-gradient-to-r from-amber-500/10 via-[#0d0e13] to-emerald-500/10 p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <h3 className="text-base sm:text-lg font-extrabold text-white">
              ¿Deseas separar varios productos o coordinar envío / retiro en oficina?
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 mt-1">
              Atención directa exclusivamente por nuestros canales oficiales de WhatsApp ATOMIC.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href="https://wa.me/593963226319?text=Hola%20ATOMIC!%20Vi%20el%20catálogo%20de%20Black%20Friday%20de%20oficina%20y%20quiero%20reservar%20stock."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-amber-500 hover:bg-amber-400 px-4 py-2.5 text-xs font-black uppercase text-slate-950 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp Principal · 096 322 6319
            </a>
            <a
              href="https://wa.me/593969043453?text=Hola%20ATOMIC!%20Quiero%20consultar%20por%20equipos%20del%20Black%20Friday%20de%20oficina."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-emerald-400/40 bg-emerald-500/15 hover:bg-emerald-500/25 px-4 py-2.5 text-xs font-bold text-emerald-200 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              Asesor Directo · 096 904 3453
            </a>
          </div>
        </div>
      </section>

      {/* Lightbox Modal for Multi-Photo Zoom */}
      {lightbox && (
        <div
          className="fixed inset-0 z-[1200] bg-black/92 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <div
            className="relative w-full max-w-4xl rounded-2xl border border-white/15 bg-[#0b0c10] overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/10">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-amber-400">
                  Producto #{lightbox.product.index} • Foto {lightbox.idx + 1} de{" "}
                  {lightbox.product.images.length}
                </span>
                <h3 className="text-sm sm:text-base font-bold text-white">
                  {lightbox.product.title} — {lightbox.product.priceLabel}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLightbox(null)}
                aria-label="Cerrar galería"
                className="rounded-lg p-1.5 text-slate-400 hover:text-white hover:bg-white/10"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative bg-black flex items-center justify-center max-h-[70vh] min-h-[300px]">
              <img
                src={lightbox.product.images[lightbox.idx]}
                alt={`${lightbox.product.title} ampliada`}
                className="max-h-[70vh] w-auto object-contain"
              />

              {lightbox.product.images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightbox((prev) =>
                        prev
                          ? {
                              ...prev,
                              idx: (prev.idx - 1 + prev.product.images.length) % prev.product.images.length,
                            }
                          : null
                      )
                    }
                    aria-label="Foto anterior"
                    className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-black/80 border border-white/20 p-2.5 text-white hover:bg-amber-500 hover:text-black"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightbox((prev) =>
                        prev
                          ? {
                              ...prev,
                              idx: (prev.idx + 1) % prev.product.images.length,
                            }
                          : null
                      )
                    }
                    aria-label="Foto siguiente"
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-black/80 border border-white/20 p-2.5 text-white hover:bg-amber-500 hover:text-black"
                  >
                    <ChevronRight className="w-6 h-6" />
                  </button>
                </>
              )}
            </div>

            {lightbox.product.images.length > 1 && (
              <div className="flex items-center justify-center gap-2 p-3 border-t border-white/10 bg-[#0d0e13] overflow-x-auto">
                {lightbox.product.images.map((img, i) => (
                  <button
                    key={img}
                    type="button"
                    onClick={() =>
                      setLightbox((prev) => (prev ? { ...prev, idx: i } : null))
                    }
                    className={`h-14 w-20 shrink-0 rounded-lg overflow-hidden border-2 ${
                      i === lightbox.idx
                        ? "border-amber-400 opacity-100"
                        : "border-white/15 opacity-55 hover:opacity-100"
                    }`}
                  >
                    <img src={img} alt="" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
