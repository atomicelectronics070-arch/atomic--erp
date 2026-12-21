"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Camera,
  Check,
  CheckCircle2,
  Compass,
  Cpu,
  Eye,
  Feather,
  Gauge,
  Layers,
  MessageCircle,
  Radio,
  Search,
  ShieldCheck,
  ShoppingCart,
  SlidersHorizontal,
  Sparkles,
  Timer,
  Wind,
  X,
  ExternalLink,
  BatteryCharging,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import {
  PRIMARY_WHATSAPP_E164,
  PRIMARY_WHATSAPP_DISPLAY,
  buildWhatsAppUrl,
} from "@/lib/contacts";
import {
  DJI_COMPARISON_MATRIX,
  DJI_OFFICIAL_MODELS,
  DJI_SEGMENTS,
  DjiOfficialModel,
  DjiSegmentId,
} from "@/lib/data/djiCatalog";

export interface LiveDjiDbProduct {
  id: string;
  sku: string | null;
  name: string;
  price: number;
  compareAtPrice: number | null;
  stock: number;
  image: string | null;
}

export default function DjiLandingClient({
  liveProductsBySku,
}: {
  liveProductsBySku: Record<string, LiveDjiDbProduct>;
}) {
  const { addToCart, totalItems } = useCart();

  const [activeSegment, setActiveSegment] = useState<DjiSegmentId>("todos");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedVariantByModel, setSelectedVariantByModel] = useState<
    Record<string, number>
  >({});
  const [addedSku, setAddedSku] = useState<string | null>(null);
  const [specModalModel, setSpecModalModel] = useState<DjiOfficialModel | null>(
    null
  );

  const filteredModels = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return DJI_OFFICIAL_MODELS.filter((m) => {
      const segOk = activeSegment === "todos" || m.segment === activeSegment;
      if (!segOk) return false;
      if (!q) return true;
      const haystack = [
        m.name,
        m.series,
        m.tagline,
        m.specs.sensor,
        m.specs.video,
        m.specs.transmission,
        ...m.variants.map((v) => `${v.label} ${v.sku}`),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [activeSegment, searchQuery]);

  const getSelectedVariant = (model: DjiOfficialModel) => {
    const idx = selectedVariantByModel[model.id] ?? 0;
    return model.variants[idx] || model.variants[0];
  };

  const getLivePricing = (sku: string, fallbackUsd: number, fallbackMarketUsd: number) => {
    const db = liveProductsBySku[sku];
    if (!db) {
      return {
        dbId: sku,
        price: fallbackUsd,
        marketAvg: fallbackMarketUsd,
        stock: 5,
        inDb: false,
      };
    }
    return {
      dbId: db.id,
      price: Number(db.price || fallbackUsd),
      marketAvg: Number(db.compareAtPrice || fallbackMarketUsd),
      stock: Number(db.stock ?? 5),
      inDb: true,
    };
  };

  const handleAddToCart = (model: DjiOfficialModel) => {
    const variant = getSelectedVariant(model);
    const live = getLivePricing(
      variant.sku,
      variant.atomicPriceUsd,
      variant.marketAvgUsd
    );
    addToCart({
      id: live.dbId,
      name: `${model.name} — ${variant.label}`,
      price: live.price,
      quantity: 1,
      image: variant.image || model.heroImage,
    });
    setAddedSku(variant.sku);
    setTimeout(() => {
      setAddedSku((prev) => (prev === variant.sku ? null : prev));
    }, 2400);
  };

  const handleQuoteWhatsApp = (model: DjiOfficialModel) => {
    const variant = getSelectedVariant(model);
    const live = getLivePricing(
      variant.sku,
      variant.atomicPriceUsd,
      variant.marketAvgUsd
    );
    const text =
      `Hola ATOMIC Ecuador, deseo cotizar el equipo DJI oficial:\n` +
      `• *Modelo:* ${model.name}\n` +
      `• *Configuración:* ${variant.label}\n` +
      `• *SKU:* ${variant.sku}\n` +
      `• *PVP ATOMIC:* $${live.price.toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })} USD\n` +
      `Por favor confirmar disponibilidad inmediata, proforma SRI y envío.`;
    window.open(buildWhatsAppUrl(PRIMARY_WHATSAPP_E164, text), "_blank");
  };

  const jumpToModel = (modelName: string) => {
    setActiveSegment("todos");
    setSearchQuery("");
    const idSlug = modelName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
    const match = DJI_OFFICIAL_MODELS.find(
      (m) =>
        m.id === idSlug ||
        m.name.toLowerCase().includes(modelName.toLowerCase().replace(" + goggles 3", ""))
    );
    if (match) {
      const el = document.getElementById(`card-${match.id}`);
      el?.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F6F8] text-[#0A0B0D] font-sans antialiased selection:bg-[#0070F3] selection:text-white">
      {/* ─── TOPBAR INDUSTRIAL DJI × ATOMIC ─── */}
      <header className="sticky top-0 z-40 bg-[#0A0B0D]/95 backdrop-blur-md border-b border-white/10 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 sm:gap-4 min-w-0">
            <Link
              href="/web"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-slate-200 transition-colors shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Catálogo ATOMIC</span>
            </Link>
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="px-2 py-0.5 rounded bg-[#0070F3] text-white font-black tracking-wider text-xs uppercase shrink-0">
                DJI
              </span>
              <span className="text-xs sm:text-sm font-bold tracking-tight text-white truncate">
                Ecosistema Oficial · Ecuador 2026
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <a
              href={buildWhatsAppUrl(
                PRIMARY_WHATSAPP_E164,
                "Hola ATOMIC Ecuador, necesito asesoría para elegir un dron DJI (Neo / Flip / Mini / Air 3S / Avata 2 / Mavic Pro)."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#0070F3] hover:bg-[#0060D1] text-white text-xs font-bold transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              Asesoría Drones
            </a>
            <Link
              href="/web/cart"
              className="relative inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/15 border border-white/15 text-xs font-bold text-white transition-colors"
            >
              <ShoppingCart className="w-4 h-4 text-[#38BDF8]" />
              <span>Carrito</span>
              {totalItems > 0 && (
                <span className="ml-0.5 px-1.5 py-0.5 text-[10px] font-black rounded-full bg-[#0070F3] text-white leading-none">
                  {totalItems}
                </span>
              )}
            </Link>
          </div>
        </div>
      </header>

      {/* ─── HERO CARBON OBSIDIAN (DJI BRAND PALETTE) ─── */}
      <section className="relative overflow-hidden bg-[#0A0B0D] text-white border-b border-white/10">
        {/* Subtle precision grid & metallic halo */}
        <div
          className="absolute inset-0 opacity-20 pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        <div className="absolute -top-32 right-0 w-[620px] h-[620px] bg-[#0070F3]/15 rounded-full blur-[130px] pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-12 lg:py-16 grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/15 text-[11px] font-semibold uppercase tracking-widest text-slate-300">
              <span className="w-2 h-2 rounded-full bg-[#0070F3] animate-pulse" />
              Especificaciones Oficiales · Stock & Garantía Ecuador
            </div>

            <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-[1.06] text-white">
              Ingeniería Aérea{" "}
              <span className="text-[#38BDF8]">DJI Oficial</span>
              <span className="block text-xl sm:text-2xl font-semibold text-slate-300 mt-2">
                Desde despegue en palma hasta cinematografía Hasselblad 100 MP 6K
              </span>
            </h1>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl">
              Catálogo verificado ficha por ficha directamente con la línea oficial{" "}
              <strong className="text-white">
                Neo, Neo 2, Flip, Mini 4K, Mini 3, Mini 4 Pro, Air 3S, Avata 2 con Goggles 3
              </strong>{" "}
              y serie de trabajo profesional{" "}
              <strong className="text-white">Mavic 3 Pro &amp; Mavic 4 Pro</strong>. Precios
              transparentes sobre promedio de mercado en Ecuador con respaldo técnico y facturación SRI.
            </p>

            {/* Quick DJI Lineup Telemetry Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
              {[
                { k: "100 MP", v: "Hasselblad Mavic 4 Pro" },
                { k: "< 249 g", v: "Flip & Serie Mini" },
                { k: "51 min", v: "Autonomía Flagship" },
                { k: "O4+ 30 km", v: "Transmisión Digital" },
              ].map((s) => (
                <div
                  key={s.k}
                  className="bg-white/[0.04] border border-white/10 rounded-xl p-3"
                >
                  <div className="text-base sm:text-lg font-black text-white tabular-nums">
                    {s.k}
                  </div>
                  <div className="text-[11px] text-slate-400 font-medium">{s.v}</div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#catalogo-dji"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#0070F3] hover:bg-[#0060D1] text-white text-sm font-bold transition-all shadow-lg shadow-[#0070F3]/25"
              >
                <Compass className="w-4 h-4" />
                Explorar Modelos &amp; Precios
              </a>
              <a
                href="#comparativa-dji"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white text-sm font-bold transition-all"
              >
                <SlidersHorizontal className="w-4 h-4" />
                Tabla Comparativa
              </a>
              <a
                href="#trabajo-profesional"
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-transparent hover:bg-white/5 border border-white/15 text-slate-200 text-sm font-semibold transition-all"
              >
                División Pro Mavic 3/4
              </a>
            </div>
          </div>

          {/* Right visual grid showcasing the full DJI lineup */}
          <div className="lg:col-span-6">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 bg-white/[0.03] border border-white/10 rounded-2xl p-4">
              {[
                {
                  name: "DJI Mavic 4 Pro",
                  sub: "100MP · Gimbal 360°",
                  img: "/images/dji/mavic-4-pro.png",
                  seg: "trabajo-profesional" as DjiSegmentId,
                },
                {
                  name: "DJI Avata 2 + Goggles 3",
                  sub: "FPV 155° Micro-OLED",
                  img: "/images/dji/avata-2.png",
                  seg: "fpv-goggles" as DjiSegmentId,
                },
                {
                  name: "DJI Air 3S",
                  sub: "Dual 1\" CMOS + LiDAR",
                  img: "/images/dji/air-3s.png",
                  seg: "viaje-dual" as DjiSegmentId,
                },
                {
                  name: "DJI Flip",
                  sub: "Carbono Plegable <249g",
                  img: "/images/dji/flip.png",
                  seg: "vlog-palma" as DjiSegmentId,
                },
                {
                  name: "DJI Mini 4 Pro",
                  sub: "Omnidireccional 4K/60",
                  img: "/images/dji/mini-4-pro.png",
                  seg: "mini-ultraligero" as DjiSegmentId,
                },
                {
                  name: "DJI Neo",
                  sub: "135g Palma & IA",
                  img: "/images/dji/neo.png",
                  seg: "vlog-palma" as DjiSegmentId,
                },
              ].map((tile) => (
                <button
                  key={tile.name}
                  type="button"
                  onClick={() => {
                    setActiveSegment(tile.seg);
                    document
                      .getElementById("catalogo-dji")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="group text-left bg-[#14171D] hover:bg-[#1B2029] border border-white/10 hover:border-[#0070F3]/60 rounded-xl p-3 transition-all flex flex-col justify-between"
                >
                  <div className="h-24 flex items-center justify-center p-1">
                    <img
                      src={tile.img}
                      alt={tile.name}
                      className="max-h-20 w-auto object-contain group-hover:scale-105 transition-transform duration-300 drop-shadow-[0_8px_16px_rgba(0,0,0,0.45)]"
                    />
                  </div>
                  <div className="pt-2 border-t border-white/10">
                    <div className="text-xs font-bold text-white truncate">
                      {tile.name}
                    </div>
                    <div className="text-[10px] text-[#38BDF8] font-medium truncate">
                      {tile.sub}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── STICKY FILTER BAR (CRISP STUDIO WHITE & PLATINUM GREY) ─── */}
      <div
        id="catalogo-dji"
        className="sticky top-16 z-30 bg-white/95 backdrop-blur-md border-b border-[#E2E6EC] shadow-sm"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0 no-scrollbar">
            {DJI_SEGMENTS.map((seg) => {
              const active = activeSegment === seg.id;
              return (
                <button
                  key={seg.id}
                  type="button"
                  onClick={() => setActiveSegment(seg.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all border ${
                    active
                      ? "bg-[#0A0B0D] text-white border-[#0A0B0D] shadow-sm"
                      : "bg-[#F5F6F8] hover:bg-[#E9ECF1] text-[#1E242C] border-[#E2E6EC]"
                  }`}
                >
                  {seg.label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72 shrink-0">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar modelo, O4, LiDAR, 100MP..."
              className="w-full pl-9 pr-8 py-2 rounded-xl bg-[#F5F6F8] border border-[#DCE1E8] focus:border-[#0070F3] focus:bg-white outline-none text-xs font-medium text-[#0A0B0D] transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                aria-label="Limpiar búsqueda"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* ─── CATALOG GRID ─── */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-14">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-[#E2E6EC] pb-4">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#0070F3]">
              Catálogo Validado en Base ATOMIC
            </span>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-[#0A0B0D]">
              Modelos Oficiales DJI &amp; Combos Fly More
            </h2>
          </div>
          <p className="text-xs font-medium text-[#5B6472]">
            Mostrando <strong className="text-[#0A0B0D]">{filteredModels.length}</strong>{" "}
            plataformas DJI · Precios expresados en USD
          </p>
        </div>

        {filteredModels.length === 0 ? (
          <div className="bg-white border border-[#E2E6EC] rounded-2xl p-10 text-center space-y-3">
            <p className="text-sm font-semibold text-slate-600">
              No encontramos un modelo DJI con ese filtro.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveSegment("todos");
                setSearchQuery("");
              }}
              className="px-4 py-2 rounded-xl bg-[#0A0B0D] text-white text-xs font-bold"
            >
              Ver toda la línea DJI
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredModels.map((model) => {
              const variant = getSelectedVariant(model);
              const live = getLivePricing(
                variant.sku,
                variant.atomicPriceUsd,
                variant.marketAvgUsd
              );
              const isDark = Boolean(model.isDarkShowcase);
              const isAdded = addedSku === variant.sku;

              return (
                <article
                  key={model.id}
                  id={`card-${model.id}`}
                  className={`rounded-2xl border overflow-hidden flex flex-col justify-between transition-all ${
                    isDark
                      ? "bg-[#111419] border-[#252B36] text-white shadow-xl"
                      : "bg-white border-[#E2E6EC] text-[#0A0B0D] shadow-sm hover:shadow-md"
                  }`}
                >
                  {/* Card Header + Product Stage */}
                  <div>
                    <div
                      className={`px-5 py-4 border-b flex items-center justify-between gap-3 ${
                        isDark ? "border-white/10" : "border-[#EDF0F4]"
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span
                            className={`text-[10px] font-black uppercase tracking-widest px-2.5 py-0.5 rounded-full ${
                              model.isFlagship
                                ? "bg-[#0070F3] text-white"
                                : isDark
                                ? "bg-white/10 text-slate-200"
                                : "bg-[#EEF2F7] text-[#334155]"
                            }`}
                          >
                            {model.badge}
                          </span>
                          <span
                            className={`text-[11px] font-semibold ${
                              isDark ? "text-slate-400" : "text-slate-500"
                            }`}
                          >
                            {model.series}
                          </span>
                        </div>
                        <h3 className="text-xl sm:text-2xl font-black tracking-tight mt-1">
                          {model.name}
                        </h3>
                        <p
                          className={`text-xs mt-0.5 ${
                            isDark ? "text-slate-300" : "text-slate-600"
                          }`}
                        >
                          {model.tagline}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => setSpecModalModel(model)}
                        className={`shrink-0 px-3 py-1.5 rounded-xl text-[11px] font-bold border transition-colors ${
                          isDark
                            ? "border-white/20 bg-white/5 hover:bg-white/10 text-white"
                            : "border-[#DCE1E8] bg-[#F8F9FB] hover:bg-[#EDF1F5] text-[#0A0B0D]"
                        }`}
                      >
                        Ficha Técnica
                      </button>
                    </div>

                    {/* Product Visual Stage */}
                    <div
                      className={`relative px-6 py-6 flex items-center justify-center gap-4 min-h-[210px] ${
                        isDark
                          ? "bg-gradient-to-b from-[#171B22] to-[#111419]"
                          : "bg-gradient-to-b from-[#F9FAFB] to-[#F2F4F8]"
                      }`}
                    >
                      <img
                        src={variant.image || model.heroImage}
                        alt={model.name}
                        className="max-h-44 w-auto object-contain drop-shadow-[0_14px_24px_rgba(0,0,0,0.22)] transition-transform duration-300 hover:scale-[1.03]"
                      />
                      {model.secondaryImage && (
                        <img
                          src={model.secondaryImage}
                          alt={`${model.name} complemento`}
                          className="max-h-32 sm:max-h-36 w-auto object-contain drop-shadow-[0_12px_20px_rgba(0,0,0,0.22)] transition-transform duration-300 hover:scale-[1.03]"
                        />
                      )}
                      <span
                        className={`absolute bottom-2.5 right-3 text-[10px] font-mono px-2 py-0.5 rounded ${
                          isDark
                            ? "bg-black/40 text-slate-400 border border-white/10"
                            : "bg-white/80 text-slate-500 border border-slate-200"
                        }`}
                      >
                        SKU: {variant.sku}
                      </span>
                    </div>

                    {/* 4 Key Telemetry Pills */}
                    <div className="px-5 pt-4 grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {[
                        { icon: Feather, label: "Peso", val: model.specs.weight.split("(")[0].trim() },
                        { icon: Camera, label: "Óptica", val: model.specs.sensor.split("·")[0].trim() },
                        { icon: Timer, label: "Vuelo", val: model.specs.flightTime.split("(")[0].trim() },
                        { icon: Radio, label: "Enlace", val: model.specs.transmission.split("(")[0].trim() },
                      ].map((spec) => (
                        <div
                          key={spec.label}
                          className={`rounded-xl p-2.5 border ${
                            isDark
                              ? "bg-white/[0.04] border-white/10"
                              : "bg-[#F8F9FB] border-[#E6EAF0]"
                          }`}
                        >
                          <div
                            className={`flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider ${
                              isDark ? "text-slate-400" : "text-slate-500"
                            }`}
                          >
                            <spec.icon className="w-3 h-3 text-[#0070F3]" />
                            {spec.label}
                          </div>
                          <div className="text-[11px] font-bold mt-0.5 leading-snug line-clamp-2">
                            {spec.val}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Official Highlights */}
                    <ul className="px-5 pt-4 space-y-1.5">
                      {model.highlights.map((h) => (
                        <li
                          key={h}
                          className={`flex items-start gap-2 text-xs leading-relaxed ${
                            isDark ? "text-slate-300" : "text-slate-600"
                          }`}
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#0070F3] shrink-0 mt-0.5" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Variant Selector + Market Avg / ATOMIC PVP + Actions */}
                  <div className="px-5 pb-5 pt-4 space-y-4">
                    <div>
                      <div
                        className={`text-[11px] font-bold uppercase tracking-wider mb-2 ${
                          isDark ? "text-slate-400" : "text-slate-500"
                        }`}
                      >
                        Selecciona Versión / Combo ({model.variants.length})
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {model.variants.map((v, vIdx) => {
                          const selected =
                            (selectedVariantByModel[model.id] ?? 0) === vIdx;
                          const vPrice = getLivePricing(
                            v.sku,
                            v.atomicPriceUsd,
                            v.marketAvgUsd
                          ).price;
                          return (
                            <button
                              key={v.sku}
                              type="button"
                              onClick={() =>
                                setSelectedVariantByModel((prev) => ({
                                  ...prev,
                                  [model.id]: vIdx,
                                }))
                              }
                              className={`text-left p-2.5 rounded-xl border transition-all ${
                                selected
                                  ? "border-[#0070F3] bg-[#0070F3]/10 ring-1 ring-[#0070F3]"
                                  : isDark
                                  ? "border-white/10 bg-white/[0.03] hover:bg-white/[0.06]"
                                  : "border-[#DCE1E8] bg-[#F9FAFB] hover:bg-[#F0F2F5]"
                              }`}
                            >
                              <div className="flex items-start justify-between gap-2">
                                <span className="text-xs font-bold leading-tight">
                                  {v.label}
                                </span>
                                <span className="text-xs font-black text-[#0070F3] shrink-0 tabular-nums">
                                  ${vPrice.toLocaleString("en-US", { minimumFractionDigits: 2 })}
                                </span>
                              </div>
                              <p
                                className={`text-[10px] mt-1 line-clamp-1 ${
                                  isDark ? "text-slate-400" : "text-slate-500"
                                }`}
                              >
                                {v.shortNote}
                              </p>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* In The Box pills */}
                    <div
                      className={`rounded-xl p-3 border ${
                        isDark
                          ? "bg-white/[0.03] border-white/10"
                          : "bg-[#F5F6F8] border-[#E5E8EE]"
                      }`}
                    >
                      <div
                        className={`text-[10px] font-bold uppercase tracking-wider mb-1.5 ${
                          isDark ? "text-slate-400" : "text-slate-500"
                        }`}
                      >
                        Contenido incluido en esta configuración:
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {variant.inBox.map((item) => (
                          <span
                            key={item}
                            className={`text-[11px] font-medium px-2 py-0.5 rounded-md border ${
                              isDark
                                ? "bg-black/30 border-white/10 text-slate-200"
                                : "bg-white border-slate-200 text-slate-700"
                            }`}
                          >
                            ✓ {item}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Price + Actions */}
                    <div
                      className={`pt-3 border-t flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                        isDark ? "border-white/10" : "border-[#EDF0F4]"
                      }`}
                    >
                      <div>
                        <div className="flex items-baseline gap-2">
                          <span className="text-2xl sm:text-3xl font-black tracking-tight tabular-nums">
                            $
                            {live.price.toLocaleString("en-US", {
                              minimumFractionDigits: 2,
                              maximumFractionDigits: 2,
                            })}
                          </span>
                          <span
                            className={`text-xs font-semibold ${
                              isDark ? "text-slate-400" : "text-slate-500"
                            }`}
                          >
                            USD
                          </span>
                        </div>
                        <div
                          className={`text-[11px] flex items-center gap-2 ${
                            isDark ? "text-slate-400" : "text-slate-500"
                          }`}
                        >
                          <span>
                            Ref. Mercado EC: $
                            {live.marketAvg.toLocaleString("en-US", {
                              minimumFractionDigits: 0,
                              maximumFractionDigits: 0,
                            })}
                          </span>
                          <span>·</span>
                          <span className="text-[#0070F3] font-semibold">
                            {live.stock > 0 ? "Disponible" : "Bajo Pedido"}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleAddToCart(model)}
                          className={`inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
                            isAdded
                              ? "bg-emerald-600 text-white"
                              : "bg-[#0070F3] hover:bg-[#0060D1] text-white"
                          }`}
                        >
                          {isAdded ? (
                            <>
                              <Check className="w-4 h-4" /> Agregado
                            </>
                          ) : (
                            <>
                              <ShoppingCart className="w-4 h-4" /> Agregar
                            </>
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleQuoteWhatsApp(model)}
                          className={`inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-bold border transition-colors ${
                            isDark
                              ? "bg-white/10 hover:bg-white/15 border-white/15 text-white"
                              : "bg-[#0A0B0D] hover:bg-[#1E242C] border-[#0A0B0D] text-white"
                          }`}
                        >
                          <MessageCircle className="w-4 h-4 text-[#38BDF8]" />
                          Cotizar
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* ─── FEATURED SPOTLIGHT: DJI AVATA 2 + GOGGLES 3 + RC MOTION 3 ─── */}
        <section className="rounded-3xl bg-[#0A0B0D] text-white border border-white/10 overflow-hidden shadow-2xl">
          <div className="grid lg:grid-cols-12 items-center">
            <div className="lg:col-span-7 p-6 sm:p-10 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0070F3]/20 border border-[#0070F3]/40 text-[11px] font-bold uppercase tracking-widest text-[#38BDF8]">
                <Eye className="w-3.5 h-3.5" />
                Inmersión FPV Lista para Volar
              </div>
              <h2 className="text-2xl sm:text-4xl font-black tracking-tight">
                DJI Avata 2 con Goggles 3 &amp; RC Motion 3
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed max-w-2xl">
                Diseñado para recorridos arquitectónicos continuos, concesionarios, eventos
                deportivos y seguimiento de vehículos en alta velocidad. Su sensor CMOS 1/1.3&quot;
                capta <strong className="text-white">4K/100fps ultra gran angular de 155°</strong> en
                10-bit D-Log M con <strong className="text-white">46 GB internos</strong> y enlace
                DJI O4 de hasta 13 km.
              </p>

              <div className="grid sm:grid-cols-3 gap-3">
                {[
                  {
                    t: "Goggles 3 Micro-OLED",
                    d: "Dual pantalla 0.49\" 1920×1080 a 100Hz + Real View PiP para ver el entorno sin retirar las gafas.",
                  },
                  {
                    t: "RC Motion 3 + Easy ACRO",
                    d: "Flips, rolls y drifts de 180° intuitivos moviendo la muñeca, más modo Tortuga automático.",
                  },
                  {
                    t: "Seguridad Ductada 377g",
                    d: "Protectores integrados + sensor ToF inferior 10m y visión trasera 20m para vuelo indoor.",
                  },
                ].map((box) => (
                  <div
                    key={box.t}
                    className="bg-white/[0.04] border border-white/10 rounded-xl p-3.5"
                  >
                    <div className="text-xs font-bold text-[#38BDF8]">{box.t}</div>
                    <p className="text-[11px] text-slate-300 mt-1 leading-relaxed">
                      {box.d}
                    </p>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => jumpToModel("DJI Avata 2")}
                  className="px-5 py-2.5 rounded-xl bg-[#0070F3] hover:bg-[#0060D1] text-white text-xs font-bold transition-colors"
                >
                  Ver Combos 1 y 3 Baterías
                </button>
                <a
                  href={buildWhatsAppUrl(
                    PRIMARY_WHATSAPP_E164,
                    "Hola ATOMIC, quiero cotizar el kit DJI Avata 2 + DJI Goggles 3 + RC Motion 3 (1 o 3 baterías)."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white text-xs font-bold transition-colors"
                >
                  Consultar Stock FPV Ecuador
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 bg-gradient-to-br from-[#161B23] to-[#0A0B0D] p-8 flex flex-col items-center justify-center gap-4 border-t lg:border-t-0 lg:border-l border-white/10">
              <img
                src="/images/dji/avata-2.png"
                alt="Dron FPV DJI Avata 2"
                className="max-h-40 w-auto object-contain drop-shadow-[0_18px_32px_rgba(0,112,243,0.22)]"
              />
              <img
                src="/images/dji/goggles-3.png"
                alt="Gafas FPV DJI Goggles 3"
                className="max-h-36 w-auto object-contain drop-shadow-[0_18px_32px_rgba(255,255,255,0.12)]"
              />
              <span className="text-[11px] font-mono text-slate-400">
                AVATA 2 (377g · 46GB) + GOGGLES 3 (470g · 3000mAh)
              </span>
            </div>
          </div>
        </section>

        {/* ─── TRABAJO PROFESIONAL: MAVIC 3 PRO & MAVIC 4 PRO ─── */}
        <section
          id="trabajo-profesional"
          className="rounded-3xl bg-white border border-[#DCE1E8] p-6 sm:p-10 shadow-sm space-y-6"
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-[#EDF0F4] pb-6">
            <div className="space-y-2 max-w-2xl">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-black uppercase tracking-widest text-[#0070F3]">
                <Cpu className="w-3.5 h-3.5" />
                División Trabajo Profesional · Cinematografía &amp; Ingeniería
              </span>
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-[#0A0B0D]">
                Serie DJI Mavic Pro: 3 Ópticas Hasselblad para Misiones Reales
              </h2>
              <p className="text-sm text-[#4B5563] leading-relaxed">
                Cuando tu proyecto exige óptica de medio formato 4/3, grabación{" "}
                <strong className="text-[#0A0B0D]">5.1K o 6K HDR 10-bit D-Log</strong>, teleobjetivos
                sin perder distancia de seguridad y resistencia de vuelo en altura ecuatoriana
                (hasta <strong className="text-[#0A0B0D]">6,000 msnm</strong> en Mavic 4 Pro),
                Mavic 3 Pro y Mavic 4 Pro son la herramienta de retorno de inversión más confiable.
              </p>
            </div>
            <a
              href={buildWhatsAppUrl(
                PRIMARY_WHATSAPP_E164,
                "Hola ATOMIC, busco proforma corporativa / RUC para Trabajo Profesional con DJI Mavic 3 Pro o DJI Mavic 4 Pro."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#0A0B0D] hover:bg-[#1E242C] text-white text-xs font-bold transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-[#38BDF8]" />
              Solicitar Proforma Empresarial SRI
            </a>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            {[
              {
                icon: Layers,
                title: "Inspección Torres, Líneas & Minería",
                desc: "El teleobjetivo 70mm (48MP) y 166mm/168mm te permiten inspeccionar subestaciones eléctricas, cubiertas industriales y taludes sin acercar la aeronave a zonas de interferencia.",
              },
              {
                icon: Sparkles,
                title: "Cine 6K ALL-I & Infinity Gimbal 360°",
                desc: "Mavic 4 Pro integra sensor Hasselblad 100MP (f/2.0–f/11), 51 min de vuelo, LiDAR frontal 0.1-Lux para ciudad nocturna y gimbal de rotación continua 360° + elevación 70°.",
              },
              {
                icon: ShieldCheck,
                title: "Respaldo ATOMIC & Margen Distribuidor",
                desc: "Proforma con factura electrónica SRI Ecuador, asesoría en baterías de respaldo, filtros ND y compatibilidad con planes de distribuidor y asesor comercial ATOMIC.",
              },
            ].map((card) => (
              <div
                key={card.title}
                className="bg-[#F8F9FB] border border-[#E5E8EE] rounded-2xl p-5 space-y-2"
              >
                <div className="w-9 h-9 rounded-xl bg-[#0070F3]/10 text-[#0070F3] flex items-center justify-center">
                  <card.icon className="w-4 h-4" />
                </div>
                <h3 className="text-sm font-black text-[#0A0B0D]">{card.title}</h3>
                <p className="text-xs text-[#5B6472] leading-relaxed">{card.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ─── INTERACTIVE TECHNICAL COMPARISON MATRIX ─── */}
        <section id="comparativa-dji" className="space-y-4">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#0070F3]">
              Ingeniería Comparada (Datos Oficiales dji.com)
            </span>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-[#0A0B0D]">
              Matriz Técnica: Elige el Dron DJI Exacto para tu Operación
            </h2>
          </div>

          <div className="bg-white border border-[#DCE1E8] rounded-2xl overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[820px]">
                <thead>
                  <tr className="bg-[#0A0B0D] text-white text-[11px] uppercase tracking-wider">
                    <th className="py-3.5 px-4 font-bold">Modelo DJI</th>
                    <th className="py-3.5 px-3 font-bold">Peso</th>
                    <th className="py-3.5 px-3 font-bold">Sensor / Video</th>
                    <th className="py-3.5 px-3 font-bold">Autonomía</th>
                    <th className="py-3.5 px-3 font-bold">Sensores Obstáculos</th>
                    <th className="py-3.5 px-3 font-bold">Transmisión</th>
                    <th className="py-3.5 px-3 font-bold">Uso Ideal</th>
                    <th className="py-3.5 px-4 font-bold text-right">Desde PVP</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EDF0F4] text-xs">
                  {DJI_COMPARISON_MATRIX.map((row) => (
                    <tr
                      key={row.model}
                      onClick={() => jumpToModel(row.model)}
                      className="hover:bg-[#F5F8FC] cursor-pointer transition-colors"
                    >
                      <td className="py-3.5 px-4 font-black text-[#0A0B0D]">
                        {row.model}
                      </td>
                      <td className="py-3.5 px-3 font-semibold text-slate-700 tabular-nums">
                        {row.weight}
                      </td>
                      <td className="py-3.5 px-3 font-medium text-slate-700">
                        {row.sensor}
                      </td>
                      <td className="py-3.5 px-3 font-bold text-[#0070F3] tabular-nums">
                        {row.battery}
                      </td>
                      <td className="py-3.5 px-3 text-slate-600">{row.sensing}</td>
                      <td className="py-3.5 px-3 font-medium text-slate-700">
                        {row.transmission}
                      </td>
                      <td className="py-3.5 px-3 text-slate-600">{row.ideal}</td>
                      <td className="py-3.5 px-4 text-right font-black text-[#0A0B0D] tabular-nums">
                        ${row.fromUsd.toLocaleString("en-US", { minimumFractionDigits: row.fromUsd % 1 === 0 ? 0 : 2 })}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </main>

      {/* ─── CORPORATE & WHATSAPP FOOTER CTA ─── */}
      <footer className="bg-[#0A0B0D] text-white border-t border-white/10 mt-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-[#38BDF8] uppercase tracking-wider">
              <Gauge className="w-4 h-4" />
              ATOMIC Ecuador · Especialistas DJI &amp; Soluciones Audiovisuales
            </div>
            <h3 className="text-xl sm:text-2xl font-black">
              ¿Necesitas asesoría, baterías adicionales o paquete empresarial?
            </h3>
            <p className="text-xs text-slate-400">
              Escríbenos por WhatsApp al {PRIMARY_WHATSAPP_DISPLAY} para disponibilidad inmediata,
              cotización con RUC o validación técnica según altura y normativa de vuelo.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={buildWhatsAppUrl(
                PRIMARY_WHATSAPP_E164,
                "Hola ATOMIC Ecuador, deseo recibir cotización oficial de equipos DJI con facturación y garantía local."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#0070F3] hover:bg-[#0060D1] text-white text-xs font-bold transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              Cotizar por WhatsApp ({PRIMARY_WHATSAPP_DISPLAY})
            </a>
            <Link
              href="/web/distribucion"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white text-xs font-bold transition-colors"
            >
              Ver División Distribución
            </Link>
          </div>
        </div>
      </footer>

      {/* ─── OFFICIAL SPECS MODAL ─── */}
      {specModalModel && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSpecModalModel(null)}
        >
          <div
            className="bg-white text-[#0A0B0D] rounded-2xl border border-[#DCE1E8] max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 bg-[#0A0B0D] text-white px-6 py-4 flex items-center justify-between gap-4">
              <div>
                <div className="text-[10px] font-bold uppercase tracking-widest text-[#38BDF8]">
                  Especificaciones Oficiales de Ingeniería
                </div>
                <h3 className="text-lg font-black">{specModalModel.name}</h3>
              </div>
              <button
                type="button"
                onClick={() => setSpecModalModel(null)}
                className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 space-y-5">
              <div className="bg-[#F5F6F8] rounded-xl p-4 flex items-center justify-center gap-4">
                <img
                  src={specModalModel.heroImage}
                  alt={specModalModel.name}
                  className="max-h-36 w-auto object-contain"
                />
                {specModalModel.secondaryImage && (
                  <img
                    src={specModalModel.secondaryImage}
                    alt={`${specModalModel.name} kit`}
                    className="max-h-32 w-auto object-contain"
                  />
                )}
              </div>

              <div className="grid sm:grid-cols-2 gap-3 text-xs">
                {[
                  { k: "Peso de Despegue", v: specModalModel.specs.weight, icon: Feather },
                  { k: "Sensor & Óptica", v: specModalModel.specs.sensor, icon: Camera },
                  { k: "Video & Color", v: specModalModel.specs.video, icon: Sparkles },
                  { k: "Gimbal / Estabilización", v: specModalModel.specs.gimbal, icon: Compass },
                  { k: "Autonomía Máxima", v: specModalModel.specs.flightTime, icon: Timer },
                  { k: "Sistema Transmisión", v: specModalModel.specs.transmission, icon: Radio },
                  { k: "Detección Obstáculos", v: specModalModel.specs.sensing, icon: Eye },
                  { k: "Almacenamiento", v: specModalModel.specs.storage, icon: Cpu },
                  { k: "Resistencia al Viento", v: specModalModel.specs.windResistance, icon: Wind },
                  { k: "Batería & Carga", v: specModalModel.specs.battery, icon: BatteryCharging },
                ].map((row) => (
                  <div
                    key={row.k}
                    className="p-3 rounded-xl bg-[#F8F9FB] border border-[#E5E8EE]"
                  >
                    <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                      <row.icon className="w-3.5 h-3.5 text-[#0070F3]" />
                      {row.k}
                    </div>
                    <div className="font-bold text-[#0A0B0D] mt-1">{row.v}</div>
                  </div>
                ))}
              </div>

              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2">
                  Aplicaciones Recomendadas
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {specModalModel.idealFor.map((use) => (
                    <span
                      key={use}
                      className="px-2.5 py-1 rounded-full bg-[#EEF4FF] text-[#0070F3] text-[11px] font-bold"
                    >
                      {use}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-200">
                <a
                  href={specModalModel.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0070F3] hover:underline"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  Ver ficha original en dji.com
                </a>
                <button
                  type="button"
                  onClick={() => {
                    handleAddToCart(specModalModel);
                    setSpecModalModel(null);
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0070F3] text-white text-xs font-bold"
                >
                  <ShoppingCart className="w-3.5 h-3.5" />
                  Agregar versión actual al carrito
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
