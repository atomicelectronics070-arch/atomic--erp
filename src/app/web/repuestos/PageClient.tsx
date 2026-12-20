"use client";

import React, { useState, useEffect, useMemo, useRef } from "react";
import Link from "next/link";
import {
  Search,
  ShoppingCart,
  ShoppingBag,
  Cpu,
  Battery,
  Power,
  Settings,
  Monitor,
  Cable,
  Zap,
  HardDrive,
  LayoutGrid,
  MessageCircle,
  Sparkles,
  Check,
  Copy,
  Package,
  X,
  PhoneCall,
  Image as ImageIcon,
  Fan,
  Keyboard,
  Wifi,
  Printer,
  Camera,
  ArrowRight,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { useCart } from "@/context/CartContext";

const WHATSAPP_NUMBER = "593963226319";

export const CATEGORIES = [
  { id: "todos", label: "Todos", icon: LayoutGrid },
  { id: "cargadores", label: "Cargadores", icon: Zap },
  { id: "ventiladores", label: "Ventiladores & Coolers", icon: Fan },
  { id: "pantallas", label: "Pantallas LED", icon: Monitor },
  { id: "teclados", label: "Teclados", icon: Keyboard },
  { id: "baterias", label: "Baterías", icon: Battery },
  { id: "pines", label: "Pines de Carga", icon: Cpu },
  { id: "flex", label: "Cables Flex & Bisagras", icon: Cable },
  { id: "ram", label: "Memorias RAM", icon: HardDrive },
  { id: "almacenamiento", label: "Discos SSD & M.2", icon: HardDrive },
  { id: "fuentes", label: "Fuentes & UPS", icon: Power },
  { id: "cases", label: "Cases & Gabinetes", icon: LayoutGrid },
  { id: "cpus", label: "Procesadores", icon: Cpu },
  { id: "motherboards", label: "Motherboards", icon: Settings },
  { id: "redes", label: "Redes & Wi-Fi", icon: Wifi },
  { id: "impresoras", label: "Repuestos Impresoras", icon: Printer },
  { id: "cctv", label: "CCTV & Control", icon: Camera },
  { id: "accesorios", label: "Cables & Periféricos", icon: Package },
] as const;

export type CategoryId = (typeof CATEGORIES)[number]["id"];

function SafeRepuestoImage({
  src,
  alt,
  categoryId,
}: {
  src?: string;
  alt: string;
  categoryId?: string;
}) {
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(true);

  const isBlacklisted = useMemo(() => {
    if (!src) return true;
    const lower = src.toLowerCase();
    if (lower.includes("multitecnologiavyv.com")) return true;
    if (lower.includes("coretms.tecnomegastore.ec/assets/images/main/24/com")) return true;
    return false;
  }, [src]);

  useEffect(() => {
    if (isBlacklisted || !src) {
      setLoading(false);
      setError(true);
      return;
    }

    setLoading(true);
    setError(false);

    const timer = setTimeout(() => {
      setLoading(false);
      setError(true);
    }, 1800);

    return () => clearTimeout(timer);
  }, [src, isBlacklisted]);

  const getCategoryDetails = () => {
    switch (categoryId) {
      case "cargadores":
        return { icon: <Zap size={28} className="text-sky-600" />, label: "CARGADOR / ADAPTADOR" };
      case "ventiladores":
        return { icon: <Fan size={28} className="text-sky-600" />, label: "VENTILADOR / COOLER" };
      case "pantallas":
        return { icon: <Monitor size={28} className="text-sky-600" />, label: "PANTALLA / DISPLAY" };
      case "teclados":
        return { icon: <Keyboard size={28} className="text-sky-600" />, label: "TECLADO DE LAPTOP" };
      case "baterias":
        return { icon: <Battery size={28} className="text-sky-600" />, label: "BATERÍA LAPTOP" };
      case "pines":
        return { icon: <Cpu size={28} className="text-sky-600" />, label: "PIN DE CARGA / DC JACK" };
      case "flex":
        return { icon: <Cable size={28} className="text-sky-600" />, label: "CABLE FLEX / BISAGRA" };
      case "ram":
        return { icon: <HardDrive size={28} className="text-sky-600" />, label: "MEMORIA RAM" };
      case "almacenamiento":
        return { icon: <HardDrive size={28} className="text-sky-600" />, label: "DISCO SSD / M.2" };
      case "fuentes":
        return { icon: <Power size={28} className="text-sky-600" />, label: "FUENTE / REGULADOR" };
      case "cases":
        return { icon: <LayoutGrid size={28} className="text-sky-600" />, label: "CASE / GABINETE" };
      case "cpus":
        return { icon: <Cpu size={28} className="text-sky-600" />, label: "PROCESADOR CPU" };
      case "motherboards":
        return { icon: <Settings size={28} className="text-sky-600" />, label: "TARJETA MADRE" };
      case "redes":
        return { icon: <Wifi size={28} className="text-sky-600" />, label: "REDES & WI-FI" };
      case "impresoras":
        return { icon: <Printer size={28} className="text-sky-600" />, label: "REPUESTO IMPRESORA" };
      case "cctv":
        return { icon: <Camera size={28} className="text-sky-600" />, label: "CCTV / CONTROL" };
      default:
        return { icon: <Package size={28} className="text-sky-600" />, label: "REPUESTO TÉCNICO" };
    }
  };

  if (isBlacklisted || error || !src) {
    const details = getCategoryDetails();
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-b from-white via-sky-50/50 to-slate-100/80 text-slate-600 p-4 text-center select-none relative overflow-hidden">
        <div className="w-16 h-16 rounded-2xl bg-white border border-sky-200 shadow-sm flex items-center justify-center mb-2.5 group-hover:scale-105 group-hover:border-sky-400 transition-all">
          {details.icon}
        </div>
        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-sky-100 border border-sky-200 text-sky-800 mb-1">
          {details.label}
        </span>
        <span className="text-[11px] text-slate-500 line-clamp-1 max-w-[190px] font-medium">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full flex items-center justify-center p-3 bg-white">
      {loading && (
        <div className="absolute inset-0 flex items-center justify-center bg-slate-50/80 z-10">
          <div className="w-5 h-5 border-2 border-sky-500 border-t-transparent rounded-full animate-spin" />
        </div>
      )}
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        onLoad={(e) => {
          if ((e.currentTarget as HTMLImageElement).naturalWidth === 0) {
            setError(true);
          }
          setLoading(false);
        }}
        onError={() => {
          setError(true);
          setLoading(false);
        }}
        className={`w-full h-full object-contain p-2 group-hover:scale-105 transition-all duration-300 ${
          loading ? "opacity-0" : "opacity-100"
        }`}
      />
    </div>
  );
}

export default function RepuestosLandingPage() {
  const { totalItems, addToCart } = useCart();

  const [products, setProducts] = useState<any[]>([]);
  const [counts, setCounts] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState<CategoryId>("todos");
  const [onlyWithImage, setOnlyWithImage] = useState(false);
  const [onlyMultiTec, setOnlyMultiTec] = useState(false);
  const [search, setSearch] = useState("");
  const [visibleCount, setVisibleCount] = useState(24);
  const [copiedSku, setCopiedSku] = useState<string | null>(null);
  const [addedId, setAddedId] = useState<string | null>(null);

  const observerTarget = useRef<HTMLDivElement | null>(null);

  // Sync ?cat=... query param cleanly without needing Next Suspense wrappers
  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const catParam = params.get("cat") as CategoryId | null;
    if (catParam && CATEGORIES.some((c) => c.id === catParam)) {
      setActiveCategory(catParam);
    }
    const qParam = params.get("q");
    if (qParam) setSearch(qParam);
  }, []);

  // Load ALL MultiTecnologia V&V + Tech Spare Parts directly from dedicated fast endpoint
  useEffect(() => {
    const fetchRepuestos = async () => {
      setLoading(true);
      try {
        const res = await fetch("/api/web/repuestos", { cache: "no-store" }).then((r) =>
          r.json()
        );
        if (res?.success && Array.isArray(res.products)) {
          setProducts(res.products);
          setCounts(res.counts || {});
        }
      } catch (err) {
        console.error("Error cargando catálogo de computación:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchRepuestos();
  }, []);

  const filteredProducts = useMemo(() => {
    let list = products;

    if (activeCategory !== "todos") {
      list = list.filter((p) => p.repuestoCategory === activeCategory);
    }

    if (onlyWithImage) {
      list = list.filter((p) => p.hasWorkingImg);
    }

    if (onlyMultiTec) {
      list = list.filter((p) =>
        (p.provider || "").toLowerCase().includes("multitecnologia")
      );
    }

    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter((p) => {
        const target = `${p.name || ""} ${p.sku || ""} ${p.provider || ""} ${
          p.categoryName || ""
        }`.toLowerCase();
        return target.includes(q);
      });
    }

    return list;
  }, [products, activeCategory, onlyWithImage, onlyMultiTec, search]);

  const visibleProducts = useMemo(
    () => filteredProducts.slice(0, visibleCount),
    [filteredProducts, visibleCount]
  );

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && visibleCount < filteredProducts.length) {
          setVisibleCount((prev) => Math.min(prev + 24, filteredProducts.length));
        }
      },
      { threshold: 0.1, rootMargin: "200px" }
    );
    if (observerTarget.current) observer.observe(observerTarget.current);
    return () => observer.disconnect();
  }, [visibleCount, filteredProducts.length]);

  const getWaLink = (product: any) => {
    const msg =
      `*Hola ATOMIC Computación / MultiTecnología! Me interesa cotizar este repuesto:*\n` +
      `• *Producto:* ${product.name}\n` +
      `• *Código / SKU:* ${product.sku || "Consultar modelo"}\n` +
      `• *Precio Referencial:* $${Number(product.price || 0).toFixed(2)} + IVA\n` +
      `• *Línea:* ${product.repuestoCategory?.toUpperCase() || "COMPUTACIÓN"}\n` +
      `• *Proveedor:* ${product.provider || "MultiTecnología V&V"}\n\n` +
      `¿Tienen stock inmediato para retiro o envío?`;
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
  };

  const handleCopy = (product: any) => {
    const text = `REPUESTO ATOMIC: ${product.name} (SKU: ${
      product.sku || "N/A"
    }) - $${Number(product.price || 0).toFixed(2)} + IVA`;
    navigator.clipboard.writeText(text);
    setCopiedSku(product.sku || product.id);
    setTimeout(() => setCopiedSku(null), 2200);
  };

  const handleAdd = (p: any) => {
    addToCart({
      id: p.id,
      name: p.name,
      price: Number(p.price || 0),
      quantity: 1,
      image: p.hasWorkingImg ? p.mainImage : "/images/promociones/repuestos-computadoras-portada.jpg",
    });
    setAddedId(p.id);
    setTimeout(() => setAddedId(null), 1600);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-800 font-sans selection:bg-sky-500 selection:text-white">
      {/* ── TOP DISTRIBUTION DUAL SWITCHER BAR (LIGHT / CELESTE) ── */}
      <div className="bg-sky-50 border-b border-sky-200/80 py-2 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2 font-semibold text-sky-900">
            <Cpu className="w-4 h-4 text-sky-600 shrink-0" />
            <span>DISTRIBUCIÓN DE TECNOLOGÍA · MULTITECNOLOGÍA V&V</span>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            <Link
              href="/web/distribucion"
              className="px-3 py-1 rounded-full bg-white hover:bg-sky-100 text-slate-700 border border-slate-200 font-semibold transition-colors"
            >
              Ver Hub Distribución
            </Link>
            <Link
              href="/web/ecommerce"
              className="px-3 py-1 rounded-full bg-white hover:bg-sky-100 text-sky-800 border border-sky-200 font-bold transition-colors flex items-center gap-1"
            >
              <ShoppingBag className="w-3.5 h-3.5 text-sky-600" />
              <span>1. Ir a E-Commerce (320) →</span>
            </Link>
            <span className="px-3 py-1 rounded-full bg-sky-600 text-white font-bold shadow-xs">
              2. Computación & Repuestos ({products.length || "..."})
            </span>
          </div>
        </div>
      </div>

      {/* ── STICKY WHITE NAVBAR ── */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-xl border-b border-slate-200 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <Link href="/web" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-sky-600 to-sky-400 flex items-center justify-center text-white shadow-md shadow-sky-500/20 group-hover:scale-105 transition-transform">
              <Cpu className="w-5 h-5" />
            </div>
            <div>
              <span className="text-sm sm:text-base font-black tracking-tight text-slate-900 uppercase">
                ATOMIC <span className="text-sky-600">COMPUTACIÓN & REPUESTOS</span>
              </span>
              <p className="text-[10px] sm:text-[11px] text-slate-500 font-medium">
                Proveedor MultiTecnología V&V · Partes y Componentes
              </p>
            </div>
          </Link>

          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              href="/web/cargadores-laptop"
              className="hidden lg:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-slate-100 hover:bg-sky-50 border border-slate-200 hover:border-sky-300 text-slate-700 hover:text-sky-800 text-xs font-bold transition-colors"
            >
              <Zap className="w-3.5 h-3.5 text-sky-600" />
              <span>Cargadores 6+ Uds</span>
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
                "Hola ATOMIC! Necesito consultar stock y compatibilidad de un repuesto MultiTecnología."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-full bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs flex items-center gap-1.5 shadow-sm transition-colors"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Consultar Repuesto</span>
            </a>
          </div>
        </div>
      </header>

      {/* ── HERO SECTION (CRISP WHITE / LIGHT GREY / SKY BLUE) ── */}
      <section className="bg-gradient-to-br from-white via-sky-50/70 to-slate-100 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-sky-100 border border-sky-200 text-sky-800 text-xs font-bold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-sky-600" />
                <span>Distribución Computación · MultiTecnología V&V ({products.length || "1,790+"} SKUs)</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight text-slate-900 leading-[1.1]">
                Cargadores, Ventiladores, Pantallas y{" "}
                <span className="text-sky-600">Repuestos de Computación</span>
              </h1>

              <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-2xl">
                Catálogo técnico diseñado en <strong>tonos claros (blanco, gris suave y celeste)</strong> para distinguir con nitidez cada conector, ventilador, pantalla, flex, teclado, pin de carga, RAM, disco SSD y fuente de poder MultiTecnología V&V.
              </p>

              {/* Quick Highlights */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1">
                {[
                  { t: "Cargadores", d: `${counts.cargadores || 230}+ modelos 12V/19V/PD`, icon: <Zap className="w-4 h-4 text-sky-600" /> },
                  { t: "Ventiladores", d: `${counts.ventiladores || 70}+ coolers y bases`, icon: <Fan className="w-4 h-4 text-sky-600" /> },
                  { t: "Pantallas & Flex", d: `${(counts.pantallas || 90) + (counts.flex || 75)}+ displays/LVDS`, icon: <Monitor className="w-4 h-4 text-sky-600" /> },
                  { t: "Garantía Quito", d: "Despacho a todo Ecuador", icon: <ShieldCheck className="w-4 h-4 text-sky-600" /> },
                ].map((b) => (
                  <div
                    key={b.t}
                    className="p-3 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-0.5"
                  >
                    <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900">
                      {b.icon}
                      <span>{b.t}</span>
                    </div>
                    <div className="text-[11px] text-slate-500">{b.d}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Light Hero Card */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl overflow-hidden border border-sky-200 bg-white shadow-lg p-3 space-y-3">
                <div className="aspect-[16/10] rounded-2xl overflow-hidden relative bg-slate-100 border border-slate-200">
                  <img
                    src="/images/promociones/repuestos-computadoras-portada.jpg"
                    alt="Distribución de Repuestos MultiTecnología ATOMIC"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-3 left-3 px-3 py-1 bg-white/95 backdrop-blur-md rounded-full border border-sky-200 text-[10px] font-bold text-sky-900 shadow-xs">
                    MultiTecnología V&V · Distribución Oficial
                  </div>
                </div>
                <div className="flex items-center justify-between px-1 text-xs">
                  <span className="text-slate-600 font-medium flex items-center gap-1.5">
                    <Truck className="w-4 h-4 text-sky-600" />
                    ¿Buscas productos virales / retail?
                  </span>
                  <Link
                    href="/web/ecommerce"
                    className="font-bold text-sky-600 hover:text-sky-700 flex items-center gap-1"
                  >
                    <span>Ver E-Commerce</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── STICKY CATEGORY PILLS & SEARCH (WHITE / SKY BLUE) ── */}
      <section className="sticky top-16 z-30 bg-white/95 backdrop-blur-xl border-b border-slate-200 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 space-y-3">
          {/* Category Chips */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
            {CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              const isActive = activeCategory === cat.id;
              const countVal = cat.id === "todos" ? products.length : counts[cat.id] || 0;
              if (cat.id !== "todos" && !loading && countVal === 0) return null;

              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    setActiveCategory(cat.id);
                    setVisibleCount(24);
                  }}
                  className={`px-3.5 py-2 rounded-full text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer whitespace-nowrap border ${
                    isActive
                      ? "bg-sky-600 text-white border-sky-600 shadow-sm"
                      : "bg-slate-100 text-slate-700 border-slate-200 hover:bg-sky-50 hover:border-sky-300 hover:text-sky-800"
                  }`}
                >
                  <Icon size={14} />
                  <span>{cat.label}</span>
                  {countVal > 0 && (
                    <span
                      className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold ${
                        isActive ? "bg-sky-500 text-white" : "bg-white text-slate-600"
                      }`}
                    >
                      {countVal}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Search & Filter Toggles */}
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <div className="relative flex-1 min-w-[230px] max-w-md">
              <Search
                size={15}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                type="text"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setVisibleCount(24);
                }}
                placeholder="Buscar cargador 19V, ventilador HP, pantalla 30p, teclado Dell..."
                className="w-full pl-10 pr-8 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:bg-white"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                >
                  <X size={14} />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setOnlyMultiTec(!onlyMultiTec);
                  setVisibleCount(24);
                }}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                  onlyMultiTec
                    ? "bg-sky-600 text-white border-sky-600 shadow-xs"
                    : "bg-slate-100 text-slate-700 border-slate-200 hover:bg-sky-50 hover:border-sky-300"
                }`}
              >
                Solo MultiTecnología V&V
              </button>

              <button
                type="button"
                onClick={() => {
                  setOnlyWithImage(!onlyWithImage);
                  setVisibleCount(24);
                }}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 border transition-all cursor-pointer ${
                  onlyWithImage
                    ? "bg-sky-600 text-white border-sky-600 shadow-xs"
                    : "bg-slate-100 text-slate-700 border-slate-200 hover:bg-sky-50 hover:border-sky-300"
                }`}
              >
                <ImageIcon size={13} />
                <span>Solo con foto</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ── PRODUCTS GRID ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
          <div>
            <h2 className="text-lg sm:text-2xl font-black text-slate-900">
              {CATEGORIES.find((c) => c.id === activeCategory)?.label} ({filteredProducts.length} artículos)
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Mostrando {Math.min(visibleProducts.length, filteredProducts.length)} de{" "}
              {filteredProducts.length} repuestos y componentes MultiTecnología / Hardware
            </p>
          </div>
        </div>

        {loading ? (
          <div className="p-16 text-center bg-white rounded-3xl border border-slate-200 shadow-xs">
            <div className="w-8 h-8 border-2 border-sky-600 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
            <p className="text-xs font-medium text-slate-500">
              Cargando inventario completo de MultiTecnología y Repuestos...
            </p>
          </div>
        ) : visibleProducts.length === 0 ? (
          <div className="p-16 text-center bg-white rounded-3xl border border-slate-200 shadow-xs">
            <Package size={44} className="text-slate-300 mx-auto mb-3" />
            <h3 className="text-base font-bold text-slate-800">
              No se encontraron repuestos con estos criterios
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              Prueba seleccionando otra categoría o limpiando el buscador.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory("todos");
                setOnlyWithImage(false);
                setOnlyMultiTec(false);
                setSearch("");
              }}
              className="mt-4 px-5 py-2.5 rounded-full bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs cursor-pointer"
            >
              Restablecer Filtros
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {visibleProducts.map((p) => {
              const price = Number(p.price || 0);
              const isAdded = addedId === p.id;

              return (
                <div
                  key={p.id}
                  className="rounded-2xl bg-white border border-slate-200 hover:border-sky-400 hover:shadow-lg transition-all duration-200 overflow-hidden flex flex-col justify-between group"
                >
                  {/* Visual Image Header (WHITE / LIGHT) */}
                  <div className="relative w-full aspect-[4/3] bg-slate-50 overflow-hidden border-b border-slate-100 flex items-center justify-center">
                    <SafeRepuestoImage
                      src={p.mainImage}
                      alt={p.name}
                      categoryId={p.repuestoCategory}
                    />

                    {/* SKU Badge in Soft Light Tag */}
                    <div className="absolute top-2.5 left-2.5 z-20">
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase bg-white/95 border border-slate-200 text-slate-700 shadow-xs">
                        {p.sku ? `SKU: ${p.sku}` : p.repuestoCategory?.toUpperCase()}
                      </span>
                    </div>

                    {/* Price Tag in Sky Blue */}
                    <div className="absolute bottom-2.5 right-2.5 z-20 bg-sky-600 text-white font-black text-sm px-3 py-1 rounded-xl shadow-sm">
                      ${price.toFixed(2)}{" "}
                      <span className="text-[9px] font-semibold opacity-90">+IVA</span>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                    <div>
                      <span className="text-[10px] font-bold text-sky-700 uppercase tracking-wider block truncate">
                        {CATEGORIES.find((c) => c.id === p.repuestoCategory)?.label || "REPUESTO"} ·{" "}
                        {p.provider || "MultiTecnología"}
                      </span>
                      <h3 className="text-sm font-bold text-slate-900 mt-1 leading-snug line-clamp-2 group-hover:text-sky-700 transition-colors">
                        {p.name}
                      </h3>
                      {p.description && (
                        <p className="text-xs text-slate-500 mt-1.5 line-clamp-2 leading-relaxed">
                          {p.description}
                        </p>
                      )}
                    </div>

                    {/* Actions */}
                    <div className="pt-2.5 border-t border-slate-100 flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleAdd(p)}
                        className={`py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1 transition-colors cursor-pointer ${
                          isAdded
                            ? "bg-emerald-600 text-white"
                            : "bg-sky-600 hover:bg-sky-700 text-white"
                        }`}
                        title="Agregar al carrito"
                      >
                        {isAdded ? <Check size={14} /> : <ShoppingCart size={14} />}
                        <span>{isAdded ? "Listo" : "Añadir"}</span>
                      </button>

                      <a
                        href={getWaLink(p)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 py-2 px-3 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-700 font-bold text-xs flex items-center justify-center gap-1 transition-colors"
                      >
                        <MessageCircle size={14} />
                        <span>Cotizar</span>
                      </a>

                      <button
                        type="button"
                        onClick={() => handleCopy(p)}
                        className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
                        title="Copiar detalle"
                      >
                        {copiedSku === (p.sku || p.id) ? (
                          <Check size={14} className="text-emerald-600" />
                        ) : (
                          <Copy size={14} />
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Infinite Scroll Loader */}
        <div ref={observerTarget} className="w-full py-10 flex items-center justify-center">
          {visibleCount < filteredProducts.length ? (
            <div className="flex items-center gap-2 text-xs text-sky-700 font-bold bg-white px-5 py-2.5 rounded-full border border-sky-200 shadow-xs">
              <div className="w-3.5 h-3.5 border-2 border-sky-600 border-t-transparent rounded-full animate-spin" />
              <span>Cargando más repuestos...</span>
            </div>
          ) : (
            filteredProducts.length > 0 && (
              <p className="text-xs text-slate-500 bg-white px-4 py-2 rounded-full border border-slate-200">
                Catálogo completo mostrado ({filteredProducts.length} artículos)
              </p>
            )
          )}
        </div>
      </section>

      {/* ── LIGHT FOOTER ── */}
      <footer className="border-t border-slate-200 bg-white py-10 px-6 text-center text-xs text-slate-500 space-y-2">
        <p className="font-bold text-slate-700">
          © 2026 ATOMIC INDUSTRIES — Distribución Computación & Repuestos MultiTecnología V&V
        </p>
        <p className="text-[11px] text-slate-400">
          Cargadores, ventiladores, pantallas LED, teclados, baterías, pines de carga, RAM, SSD y fuentes en tonos claros para máxima nitidez.
        </p>
      </footer>
    </div>
  );
}
