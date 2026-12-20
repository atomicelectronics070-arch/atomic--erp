"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
  Search,
  ShoppingCart,
  ShoppingBag,
  Cpu,
  Package,
  Layers,
  MessageCircle,
  ZoomIn,
  X,
  Check,
  ArrowRight,
  Sparkles,
  Tag,
  ShieldCheck,
  Truck,
  Home,
  Headphones,
  Gamepad2,
  Heart,
  Wrench,
  Dumbbell,
  SlidersHorizontal,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import {
  ECOMMERCE_CATALOG,
  ECOMMERCE_CATEGORIES,
  EcommerceCatalogItem,
  EcommerceCategoryId,
} from "@/lib/data/ecommerceZipCatalog";

const WHATSAPP_NUMBER = "593963226319";

const PRICE_BUCKETS = [
  { id: "all", label: "Todos los precios" },
  { id: "under5", label: "Hasta $5" },
  { id: "5to15", label: "$5 – $15" },
  { id: "15to30", label: "$15 – $30" },
  { id: "over30", label: "+$30" },
] as const;

function getCategoryIcon(id: EcommerceCategoryId) {
  switch (id) {
    case "hogar-cocina":
      return <Home className="w-3.5 h-3.5" />;
    case "tecnologia-audio":
      return <Headphones className="w-3.5 h-3.5" />;
    case "juguetes-ninos":
      return <Gamepad2 className="w-3.5 h-3.5" />;
    case "belleza-cuidado":
      return <Heart className="w-3.5 h-3.5" />;
    case "moda-bolsos":
      return <ShoppingBag className="w-3.5 h-3.5" />;
    case "auto-herramientas":
      return <Wrench className="w-3.5 h-3.5" />;
    case "deportes-mascotas":
      return <Dumbbell className="w-3.5 h-3.5" />;
    default:
      return <Layers className="w-3.5 h-3.5" />;
  }
}

export default function EcommerceCatalogClient() {
  const { totalItems, addToCart } = useCart();

  const [activeCategory, setActiveCategory] = useState<EcommerceCategoryId>("todos");
  const [priceBucket, setPriceBucket] = useState<(typeof PRICE_BUCKETS)[number]["id"]>("all");
  const [priceMode, setPriceMode] = useState<"unit" | "wholesale">("wholesale");
  const [search, setSearch] = useState("");
  const [visibleCount, setVisibleCount] = useState(40);
  const [zoomItem, setZoomItem] = useState<EcommerceCatalogItem | null>(null);
  const [addedId, setAddedId] = useState<string | null>(null);

  const categoryCounts = useMemo(() => {
    const map: Record<string, number> = { todos: ECOMMERCE_CATALOG.length };
    for (const item of ECOMMERCE_CATALOG) {
      map[item.category] = (map[item.category] || 0) + 1;
    }
    return map;
  }, []);

  const filteredItems = useMemo(() => {
    const q = search.trim().toLowerCase();
    return ECOMMERCE_CATALOG.filter((item) => {
      if (activeCategory !== "todos" && item.category !== activeCategory) return false;

      const p = priceMode === "wholesale" ? item.wholesalePrice : item.unitPrice;
      if (priceBucket === "under5" && p > 5) return false;
      if (priceBucket === "5to15" && (p <= 5 || p > 15)) return false;
      if (priceBucket === "15to30" && (p <= 15 || p > 30)) return false;
      if (priceBucket === "over30" && p <= 30) return false;

      if (q) {
        const hay = `${item.title} ${item.code} ${item.category}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [activeCategory, priceBucket, priceMode, search]);

  const visibleItems = useMemo(
    () => filteredItems.slice(0, visibleCount),
    [filteredItems, visibleCount]
  );

  const handleAddToCart = (item: EcommerceCatalogItem, qty = 1) => {
    const activePrice = qty >= 3 ? item.wholesalePrice : item.unitPrice;
    addToCart({
      id: item.id,
      name: `${item.title} (${item.code})`,
      price: activePrice,
      quantity: qty,
      image: item.image,
    });
    setAddedId(item.id);
    setTimeout(() => setAddedId(null), 1800);
  };

  const buildWaUrl = (item: EcommerceCatalogItem) => {
    const msg =
      `*Hola ATOMIC Distribución E-Commerce! Me interesa este producto:*\n` +
      `• *Producto:* ${item.title}\n` +
      `• *Código:* ${item.code}\n` +
      `• *Precio Unidad:* $${item.unitPrice.toFixed(2)} + IVA\n` +
      `• *Precio Por Mayor (3+ uds):* $${item.wholesalePrice.toFixed(2)} + IVA\n\n` +
      `¿Tienen disponibilidad para envío o retiro hoy?`;
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-800 font-sans selection:bg-sky-500 selection:text-white">
      {/* ── TOP DISTRIBUTION DUAL SWITCHER BAR ── */}
      <div className="bg-sky-50 border-b border-sky-200/80 py-2 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2 font-semibold text-sky-900">
            <Package className="w-4 h-4 text-sky-600 shrink-0" />
            <span>DIVISIÓN DISTRIBUCIÓN ATOMIC:</span>
            <span className="hidden sm:inline text-sky-700 font-normal">
              2 Líneas Independientes en Tonos Claros
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            <Link
              href="/web/distribucion"
              className="px-3 py-1 rounded-full bg-white hover:bg-sky-100 text-slate-700 border border-slate-200 font-semibold transition-colors"
            >
              Ver Mapa Distribución (2 Líneas)
            </Link>
            <span className="px-3 py-1 rounded-full bg-sky-600 text-white font-bold shadow-xs">
              1. E-Commerce ({ECOMMERCE_CATALOG.length})
            </span>
            <Link
              href="/web/repuestos"
              className="px-3 py-1 rounded-full bg-white hover:bg-sky-100 text-sky-800 border border-sky-200 font-bold transition-colors flex items-center gap-1"
            >
              <Cpu className="w-3.5 h-3.5 text-sky-600" />
              <span>2. Computación & MultiTecnología →</span>
            </Link>
          </div>
        </div>
      </div>

      {/* ── STICKY HEADER ── */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-xl border-b border-slate-200 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <Link href="/web" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-sky-500 to-sky-400 flex items-center justify-center text-white shadow-md shadow-sky-500/20 group-hover:scale-105 transition-transform">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div>
              <span className="text-sm sm:text-base font-black tracking-tight text-slate-900 uppercase">
                ATOMIC <span className="text-sky-600">E-COMMERCE</span>
              </span>
              <p className="text-[10px] sm:text-[11px] text-slate-500 font-medium">
                Catálogo Mayorista & Retail • Alta Rotación
              </p>
            </div>
          </Link>

          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              href="/web/repuestos"
              className="hidden md:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-slate-100 hover:bg-sky-50 border border-slate-200 hover:border-sky-300 text-slate-700 hover:text-sky-800 text-xs font-bold transition-colors"
            >
              <Cpu className="w-3.5 h-3.5 text-sky-600" />
              <span>Ir a Computación (MultiTecnología)</span>
            </Link>

            <Link
              href="/web/cart"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-sky-50 hover:bg-sky-100 border border-sky-200 text-sky-900 text-xs font-bold transition-colors"
            >
              <ShoppingCart className="w-4 h-4 text-sky-600" />
              <span>Carrito</span>
              {totalItems > 0 && (
                <span className="px-1.5 py-0.5 rounded-full bg-sky-600 text-white text-[10px] font-black leading-none">
                  {totalItems}
                </span>
              )}
            </Link>

            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                "Hola ATOMIC! Quiero hacer un pedido de Distribución E-Commerce por mayor (desde 3 o 6 unidades)."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs shadow-sm transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>Pedir Catálogo</span>
            </a>
          </div>
        </div>
      </header>

      {/* ── CLEAN LIGHT HERO BANNER (WHITE / SOFT GREY / SKY BLUE) ── */}
      <section className="bg-gradient-to-br from-white via-sky-50/70 to-slate-100 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-sky-100 border border-sky-200 text-sky-800 text-xs font-bold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-sky-600" />
                <span>Distribución Rama 1 · E-Commerce & Consumo Masivo</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-slate-900 leading-[1.1]">
                Catálogo E-Commerce{" "}
                <span className="text-sky-600">
                  ({ECOMMERCE_CATALOG.length} Productos Listos)
                </span>
              </h1>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
                Productos seleccionados de alta rotación para tiendas en línea, redes sociales, ferias y locales comerciales en todo Ecuador. Visualiza cada artículo sobre fondo claro con precio <strong>Por Unidad</strong> y <strong>Por Mayor (desde 3 unidades)</strong>.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1">
                {[
                  { title: `${ECOMMERCE_CATALOG.length} Referencias`, sub: "Stock real catalogado", icon: <Package className="w-4 h-4 text-sky-600" /> },
                  { title: "Desde 3 Unidades", sub: "Precio mayorista directo", icon: <Tag className="w-4 h-4 text-sky-600" /> },
                  { title: "Envíos Nacionales", sub: "24 provincias Ecuador", icon: <Truck className="w-4 h-4 text-sky-600" /> },
                  { title: "Asesoría Quito", sub: "Sector El Labrador", icon: <ShieldCheck className="w-4 h-4 text-sky-600" /> },
                ].map((stat) => (
                  <div
                    key={stat.title}
                    className="rounded-2xl bg-white border border-slate-200 p-3 shadow-xs flex flex-col gap-1"
                  >
                    <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900">
                      {stat.icon}
                      <span>{stat.title}</span>
                    </div>
                    <span className="text-[11px] text-slate-500">{stat.sub}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Distribution Dual Switcher Card */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl bg-white border border-sky-200 p-5 sm:p-6 shadow-lg shadow-sky-900/5 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-sky-700">
                    Ambas Líneas de Distribución
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-sky-100 text-sky-800 text-[10px] font-bold">
                    2 Categorías Claras
                  </span>
                </div>

                <div className="p-3.5 rounded-2xl bg-sky-50 border-2 border-sky-400 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black text-sky-900 uppercase">
                      1. E-Commerce & Novedades (Estás aquí)
                    </span>
                    <Check className="w-4 h-4 text-sky-600" />
                  </div>
                  <p className="text-xs text-slate-600">
                    Hogar, cocina, gadgets, juguetes, belleza, mochilas y accesorios de alta rotación.
                  </p>
                </div>

                <Link
                  href="/web/repuestos"
                  className="block p-3.5 rounded-2xl bg-slate-50 hover:bg-sky-50 border border-slate-200 hover:border-sky-300 transition-all group space-y-1"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black text-slate-900 group-hover:text-sky-700 uppercase">
                      2. Computación & MultiTecnología V&V
                    </span>
                    <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-sky-600 group-hover:translate-x-0.5 transition-all" />
                  </div>
                  <p className="text-xs text-slate-600">
                    Cargadores, ventiladores/coolers, pantallas, teclados, baterías, flex, RAM y SSD (+1,700 SKUs).
                  </p>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── STICKY CATEGORY TABS & SEARCH CONTROLS ── */}
      <section className="sticky top-16 z-30 bg-white/95 backdrop-blur-xl border-b border-slate-200 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 space-y-3">
          {/* Category Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
            {ECOMMERCE_CATEGORIES.map((cat) => {
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    setActiveCategory(cat.id);
                    setVisibleCount(40);
                  }}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold whitespace-nowrap border transition-all cursor-pointer ${
                    active
                      ? "bg-sky-600 text-white border-sky-600 shadow-sm"
                      : "bg-slate-100 text-slate-700 border-slate-200 hover:bg-sky-50 hover:border-sky-300 hover:text-sky-800"
                  }`}
                >
                  {getCategoryIcon(cat.id)}
                  <span>{cat.label}</span>
                  <span
                    className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold ${
                      active ? "bg-sky-500 text-white" : "bg-white text-slate-600"
                    }`}
                  >
                    {categoryCounts[cat.id] || 0}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Search + Price Bucket + Unit/Wholesale Toggle */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="relative flex-1 min-w-[220px] max-w-md">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setVisibleCount(40);
                }}
                placeholder="Buscar producto o código (ej: AMC-2408, mochila, sartén)..."
                className="w-full pl-10 pr-9 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:bg-white"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl border border-slate-200">
                <SlidersHorizontal className="w-3.5 h-3.5 text-slate-500 ml-1.5 hidden sm:inline" />
                <select
                  value={priceBucket}
                  onChange={(e) => {
                    setPriceBucket(e.target.value as any);
                    setVisibleCount(40);
                  }}
                  className="bg-transparent text-xs font-semibold text-slate-700 px-2 py-1 focus:outline-none cursor-pointer"
                >
                  {PRICE_BUCKETS.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200 text-xs font-bold">
                <button
                  type="button"
                  onClick={() => setPriceMode("wholesale")}
                  className={`px-3 py-1 rounded-lg transition-colors cursor-pointer ${
                    priceMode === "wholesale"
                      ? "bg-sky-600 text-white shadow-xs"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  Mayorista (3+ u.)
                </button>
                <button
                  type="button"
                  onClick={() => setPriceMode("unit")}
                  className={`px-3 py-1 rounded-lg transition-colors cursor-pointer ${
                    priceMode === "unit"
                      ? "bg-white text-slate-900 shadow-xs"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  Por Unidad
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CATALOG GRID ── */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
          <div>
            <h2 className="text-lg sm:text-xl font-black text-slate-900">
              {ECOMMERCE_CATEGORIES.find((c) => c.id === activeCategory)?.label} ({filteredItems.length} resultados)
            </h2>
            <p className="text-xs text-slate-500">
              Mostrando {visibleItems.length} de {filteredItems.length} productos · Precios más IVA · Haz clic en la imagen para ampliar
            </p>
          </div>
          {visibleItems.length < filteredItems.length && (
            <button
              type="button"
              onClick={() => setVisibleCount(filteredItems.length)}
              className="px-3.5 py-1.5 rounded-full bg-sky-50 hover:bg-sky-100 text-sky-700 border border-sky-200 text-xs font-bold transition-colors cursor-pointer"
            >
              Ver todos ({filteredItems.length})
            </button>
          )}
        </div>

        {visibleItems.length === 0 ? (
          <div className="rounded-3xl bg-white border border-slate-200 p-12 text-center shadow-xs space-y-3">
            <Package className="w-12 h-12 text-slate-300 mx-auto" />
            <h3 className="text-base font-bold text-slate-800">
              No encontramos productos con ese filtro
            </h3>
            <p className="text-xs text-slate-500">
              Prueba otra categoría o limpia el texto de búsqueda.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory("todos");
                setPriceBucket("all");
                setSearch("");
              }}
              className="px-5 py-2 rounded-full bg-sky-600 text-white text-xs font-bold cursor-pointer"
            >
              Mostrar los {ECOMMERCE_CATALOG.length} productos
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {visibleItems.map((item) => {
              const isAdded = addedId === item.id;
              const catLabel =
                ECOMMERCE_CATEGORIES.find((c) => c.id === item.category)?.shortLabel || "E-Commerce";

              return (
                <article
                  key={item.id}
                  className="group rounded-2xl bg-white border border-slate-200 hover:border-sky-400 shadow-xs hover:shadow-lg transition-all duration-200 overflow-hidden flex flex-col justify-between"
                >
                  {/* Poster Image */}
                  <div>
                    <div
                      onClick={() => setZoomItem(item)}
                      className="relative aspect-square bg-slate-50 border-b border-slate-100 overflow-hidden cursor-zoom-in"
                    >
                      <img
                        src={item.image}
                        alt={item.title}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-contain group-hover:scale-[1.03] transition-transform duration-300"
                      />
                      <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-white/95 border border-slate-200 text-slate-700 text-[10px] font-bold shadow-xs">
                        {item.code}
                      </span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setZoomItem(item);
                        }}
                        title="Ampliar ficha"
                        className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-white/95 hover:bg-sky-50 border border-slate-200 flex items-center justify-center text-slate-600 hover:text-sky-700 shadow-xs"
                      >
                        <ZoomIn className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="p-4 space-y-2">
                      <span className="inline-block px-2 py-0.5 rounded-md bg-sky-50 border border-sky-200 text-sky-700 text-[10px] font-bold uppercase tracking-wider">
                        {catLabel}
                      </span>
                      <h3 className="text-sm font-bold text-slate-900 leading-snug line-clamp-2 min-h-[2.5rem] group-hover:text-sky-700 transition-colors">
                        {item.title}
                      </h3>

                      {/* Prices Box (Light Grey & Sky) */}
                      <div className="grid grid-cols-2 gap-2 pt-1">
                        <div className="rounded-xl bg-slate-50 border border-slate-200 px-2.5 py-1.5">
                          <span className="text-[10px] text-slate-500 block">Por Unidad</span>
                          <span className="text-sm font-black text-slate-800">
                            ${item.unitPrice.toFixed(2)}
                          </span>
                        </div>
                        <div className="rounded-xl bg-sky-50 border border-sky-200 px-2.5 py-1.5">
                          <span className="text-[10px] text-sky-700 font-semibold block">
                            Mayor (3+ u.)
                          </span>
                          <span className="text-sm font-black text-sky-700">
                            ${item.wholesalePrice.toFixed(2)}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Card Footer */}
                  <div className="px-4 pb-4 pt-2 border-t border-slate-100 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleAddToCart(item, priceMode === "wholesale" ? 3 : 1)}
                      className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                        isAdded
                          ? "bg-emerald-600 text-white"
                          : "bg-sky-600 hover:bg-sky-700 text-white shadow-xs"
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>Agregado</span>
                        </>
                      ) : (
                        <>
                          <ShoppingCart className="w-3.5 h-3.5" />
                          <span>{priceMode === "wholesale" ? "+3 Mayor" : "+1 Carrito"}</span>
                        </>
                      )}
                    </button>

                    <a
                      href={buildWaUrl(item)}
                      target="_blank"
                      rel="noopener noreferrer"
                      title="Pedir por WhatsApp"
                      className="p-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-700 transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Pagination Load More */}
        {visibleItems.length < filteredItems.length && (
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => setVisibleCount((prev) => prev + 48)}
              className="px-6 py-3 rounded-full bg-white hover:bg-sky-50 border border-sky-300 text-sky-700 font-bold text-xs uppercase tracking-wider shadow-xs transition-all cursor-pointer"
            >
              Cargar 48 productos más ({filteredItems.length - visibleItems.length} restantes)
            </button>
          </div>
        )}
      </main>

      {/* ── IMAGE ZOOM MODAL (LIGHT THEME) ── */}
      {zoomItem && (
        <div
          onClick={() => setZoomItem(null)}
          className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white border border-slate-200 rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl"
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-100 bg-slate-50">
              <div>
                <span className="text-[11px] font-bold text-sky-700 uppercase">
                  Código: {zoomItem.code}
                </span>
                <h3 className="text-base font-black text-slate-900">{zoomItem.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setZoomItem(null)}
                className="p-2 rounded-full bg-white hover:bg-slate-100 border border-slate-200 text-slate-600"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="bg-slate-50 p-4 flex items-center justify-center max-h-[62vh] overflow-hidden">
              <img
                src={zoomItem.image}
                alt={zoomItem.title}
                className="max-h-[56vh] w-auto object-contain rounded-xl shadow-xs"
              />
            </div>

            <div className="p-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100">
              <div className="flex items-center gap-4">
                <div>
                  <span className="text-[11px] text-slate-500 block">Precio Unidad</span>
                  <span className="text-lg font-black text-slate-900">
                    ${zoomItem.unitPrice.toFixed(2)}
                  </span>
                </div>
                <div className="h-8 w-px bg-slate-200" />
                <div>
                  <span className="text-[11px] text-sky-700 font-bold block">
                    Mayorista (3+ u.)
                  </span>
                  <span className="text-xl font-black text-sky-600">
                    ${zoomItem.wholesalePrice.toFixed(2)}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleAddToCart(zoomItem, 3)}
                  className="px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                >
                  <ShoppingCart className="w-4 h-4" />
                  <span>Agregar 3 (Mayorista)</span>
                </button>
                <a
                  href={buildWaUrl(zoomItem)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1.5"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Cotizar WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── LIGHT FOOTER ── */}
      <footer className="mt-16 border-t border-slate-200 bg-white py-10 px-4 text-center text-xs text-slate-500 space-y-2">
        <p className="font-bold text-slate-700">
          © 2026 ATOMIC E-Commerce & Distribución • Tonos Claros para Máxima Visibilidad de Producto
        </p>
        <p>
          Precios expresados en USD + IVA • Despachos a nivel nacional desde Quito (Sector El Labrador).
        </p>
      </footer>
    </div>
  );
}
