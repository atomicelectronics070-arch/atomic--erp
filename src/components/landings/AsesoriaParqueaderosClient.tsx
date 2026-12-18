"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
  ShieldCheck,
  CheckCircle2,
  ShoppingCart,
  Check,
  MessageCircle,
  ArrowRight,
  ExternalLink,
  Truck,
  Gauge,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import {
  HUMAN_WHATSAPP_E164,
  HUMAN_WHATSAPP_DISPLAY,
  PRIMARY_WHATSAPP_E164,
  PRIMARY_WHATSAPP_DISPLAY,
  buildWhatsAppUrl,
} from "@/lib/contacts";
import ParqueaderosLandingBlock from "@/components/landings/ParqueaderosLandingBlock";
import {
  PARQUEADEROS_IMAGES,
  PARKING_CREDENTIALS_MATRIX,
  TOTEM_CUSTOM_SPECS,
  PARKING_ARCHITECTURE_LAYERS,
  LINKED_BARRIERS_SUMMARY,
  PARQUEADEROS_PRODUCT_DEFAULTS,
} from "@/lib/data/parqueaderosIntegracionContent";

interface DbProduct {
  id: string;
  name: string;
  price: number;
  compareAtPrice: number | null;
  sku?: string | null;
}

const SCENARIO_PRESETS = [
  {
    id: "residencial",
    name: "Condominio / Edificio Residencial",
    volume: "100 – 1,200 maniobras diarias",
    recommendedCreds: "TAG UHF largo alcance (6–12m) + Facial / App Móvil + QR visitas",
    recommendedTotem: "Tótem Mono-Altura (1.15–1.25 m) con citofonía IP + Lector QR/RFID",
    recommendedBarrier: "ZKTeco BG1030 (1.5s) / Highteck S4A-BG005D (3–6m)",
    securityNote:
      "Control estricto de cupos por departamento + radar o lazo antiaplastamiento + breaker independiente del ascensor.",
  },
  {
    id: "publico-comercial",
    name: "Parqueadero Público Tarifado / Clínica / Mall",
    volume: "600 – 4,500+ maniobras diarias",
    recommendedCreds: "Cámara LPR placas (98%+) + Ticket QR dinámico + Validación POS / App",
    recommendedTotem: "Tótem Kiosco Tarifado + Panel LED 'P' plazas libres + Impresora QR",
    recommendedBarrier: "Ditec QIK 3.7M Italia (+1.5M ciclos) / ZKTeco BG1030 (3M ciclos)",
    securityNote:
      "Tasa rápida 1.5s–2.0s anti-tailgating, guía ultrasónica por bahía PGS, software de cobro por fracción y facturación SRI.",
  },
  {
    id: "industrial-logistico",
    name: "Planta Industrial / Bodega / Flota Mixta",
    volume: "Autos livianos + Furgones + Tráileres pesados",
    recommendedCreds: "Palma Vascular Touchless / Huella + RFID / UHF + LPR Doble Factor",
    recommendedTotem: "Tótem Doble Altura Gooseneck (1.15 m + 2.15 m camiones) acero IP65/IK10",
    recommendedBarrier: "Ditec QIK 6M / Highteck 3–6m / Hikvision DS-TMG300",
    securityNote:
      "Bus OSDP cifrado AES-128 sobre RS-485 hasta 1,200 m + lista blanca offline en memoria flash + Fail-Safe/Secure configurable.",
  },
];

export default function AsesoriaParqueaderosClient({
  dbProduct,
}: {
  dbProduct: DbProduct | null;
}) {
  const { addToCart, totalItems } = useCart();
  const [added, setAdded] = useState(false);
  const [activeSlideIdx, setActiveSlideIdx] = useState(0);
  const [selectedCredId, setSelectedCredId] = useState(PARKING_CREDENTIALS_MATRIX[0].id);
  const [selectedTotemId, setSelectedTotemId] = useState(TOTEM_CUSTOM_SPECS[1].id);
  const [selectedScenarioId, setSelectedScenarioId] = useState(SCENARIO_PRESETS[0].id);

  // Lead / Diagnostic Request Form
  const [leadName, setLeadName] = useState("");
  const [leadEmail, setLeadEmail] = useState("");
  const [leadPhone, setLeadPhone] = useState("");
  const [leadCity, setLeadCity] = useState("Quito");
  const [leadLanes, setLeadLanes] = useState("2 Carriles (1 Entrada + 1 Salida)");
  const [leadSubmitting, setLeadSubmitting] = useState(false);
  const [leadStatus, setLeadStatus] = useState<{ type: "ok" | "err"; msg: string } | null>(null);

  const productId = dbProduct?.id || PARQUEADEROS_PRODUCT_DEFAULTS.dbId;
  const productPrice = dbProduct?.price ?? PARQUEADEROS_PRODUCT_DEFAULTS.price;
  const activeSlide = PARQUEADEROS_IMAGES[activeSlideIdx];

  const selectedCred = useMemo(
    () =>
      PARKING_CREDENTIALS_MATRIX.find((c) => c.id === selectedCredId) ||
      PARKING_CREDENTIALS_MATRIX[0],
    [selectedCredId]
  );

  const selectedTotem = useMemo(
    () => TOTEM_CUSTOM_SPECS.find((t) => t.id === selectedTotemId) || TOTEM_CUSTOM_SPECS[0],
    [selectedTotemId]
  );

  const selectedScenario = useMemo(
    () => SCENARIO_PRESETS.find((s) => s.id === selectedScenarioId) || SCENARIO_PRESETS[0],
    [selectedScenarioId]
  );

  const handleAddToCart = () => {
    addToCart({
      id: productId,
      name: dbProduct?.name || PARQUEADEROS_PRODUCT_DEFAULTS.name,
      price: productPrice,
      quantity: 1,
      image: PARQUEADEROS_PRODUCT_DEFAULTS.images[0],
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2500);
  };

  const handleLeadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!leadEmail.trim() || !leadEmail.includes("@")) {
      setLeadStatus({
        type: "err",
        msg: "Ingresa un correo electrónico válido para agendar el diagnóstico.",
      });
      return;
    }
    setLeadSubmitting(true);
    setLeadStatus(null);
    try {
      const res = await fetch("/api/web/landing-lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: leadName || "Proyecto Parqueadero Inteligente",
          email: leadEmail.trim(),
          phone: leadPhone.trim(),
          city: leadCity.trim(),
          source: "LANDING_ASESORIA_PARQUEADEROS",
          requirement: `Asesoría Integración Parqueaderos (${leadLanes} · Escenario: ${selectedScenario.name} · Tecnología clave: ${selectedCred.name})`,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || "No se pudo enviar la solicitud");
      }
      setLeadStatus({
        type: "ok",
        msg: "¡Diagnóstico agendado! Nuestro equipo de ingeniería te contactará con propuesta de integración, tótems y barreras.",
      });
      setLeadName("");
      setLeadPhone("");
    } catch (err) {
      setLeadStatus({
        type: "err",
        msg: err instanceof Error ? err.message : "Error al enviar. Escríbenos directo por WhatsApp.",
      });
    } finally {
      setLeadSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#050811] text-slate-100 selection:bg-cyan-400 selection:text-slate-950 overflow-x-hidden">
      {/* Ambient Background */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute -top-40 left-1/4 w-[650px] h-[650px] bg-cyan-500/10 rounded-full blur-[200px]" />
        <div className="absolute bottom-0 right-1/4 w-[550px] h-[550px] bg-emerald-500/10 rounded-full blur-[200px]" />
      </div>

      {/* Sticky Top Navbar */}
      <header className="sticky top-0 z-40 bg-[#050811]/90 backdrop-blur-xl border-b border-slate-800 px-4 sm:px-6 py-3">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link
              href="/web/barreras-vehiculares"
              className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-400 to-emerald-500 flex items-center justify-center text-slate-950 font-black shadow-lg"
            >
              P
            </Link>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-sm sm:text-base font-black text-white tracking-tight">
                  ASESORÍA PARQUEADEROS ATOMIC
                </span>
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-cyan-500/15 border border-cyan-400/40 text-cyan-300">
                  LPR · TÓTEMS · APP · BARRERAS
                </span>
              </div>
              <p className="text-[11px] text-slate-400 hidden sm:block">
                Integración completa de control vehicular, tótems a medida y software SRI
              </p>
            </div>
          </div>

          <nav className="hidden lg:flex items-center gap-5 text-xs font-bold text-slate-300">
            <a href="#asesoria-parqueaderos" className="hover:text-cyan-300 transition-colors">
              Galería 3 Pilares
            </a>
            <a href="#validaciones" className="hover:text-cyan-300 transition-colors">
              7 Validaciones
            </a>
            <a href="#totems" className="hover:text-cyan-300 transition-colors">
              Tótems a Medida
            </a>
            <a href="#arquitectura" className="hover:text-cyan-300 transition-colors">
              Ingeniería 4 Capas
            </a>
            <Link
              href="/web/barreras-vehiculares"
              className="text-amber-300 hover:text-amber-200 transition-colors"
            >
              Barreras Vehiculares →
            </Link>
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href={`/web/product/${productId}`}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-bold text-slate-200 transition-colors"
            >
              <span>Producto Tienda</span>
              <ExternalLink className="w-3.5 h-3.5 text-cyan-400" />
            </Link>
            <Link
              href="/web/cart"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-bold text-slate-200 transition-colors"
            >
              <ShoppingCart className="w-3.5 h-3.5 text-cyan-400" />
              {totalItems > 0 && (
                <span className="px-1.5 py-0.5 rounded-full bg-cyan-500 text-slate-950 text-[10px] font-black">
                  {totalItems}
                </span>
              )}
            </Link>
            <a
              href={buildWhatsAppUrl(
                HUMAN_WHATSAPP_E164,
                "Hola ATOMIC! Deseo asesoría para integración de parqueaderos inteligentes y tótems a medida."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-black transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>{HUMAN_WHATSAPP_DISPLAY}</span>
            </a>
          </div>
        </div>
      </header>

      <main className="relative z-10 pb-24">
        {/* HERO SECTION */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-cyan-500/15 border border-cyan-400/40 text-cyan-300 text-[11px] font-mono font-bold uppercase tracking-wider">
                AUTOMATIZACIÓN DE ESTACIONAMIENTOS ECUADOR
              </span>
              <span className="px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 text-[11px] font-mono font-bold">
                INTEGRADO A BARRERAS VEHICULARES
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black text-white leading-[1.08] tracking-tight">
              Asesoría para Integración de{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-teal-300 to-emerald-400">
                Parqueaderos Inteligentes
              </span>
            </h1>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Ingeniería llave en mano desde el levantamiento en obra hasta la puesta en marcha:
              diseñamos tus <strong className="text-white">tótems a medida</strong> para autos y
              flotas pesadas, integramos validación{" "}
              <strong className="text-cyan-300">
                QR, Facial, Tag UHF, Tarjetas RFID, Palma/Huella, LPR y App Móvil
              </strong>
              , conectamos <strong className="text-white">barreras Brushless</strong> y entregamos
              software de gestión con inventarios y facturación SRI.
            </p>

            {/* Independent Product Action Box */}
            <div className="rounded-2xl bg-[#0b1220] border border-slate-800 p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-[11px] font-mono uppercase tracking-wider text-cyan-400 font-bold">
                    Producto / Servicio Independiente · SKU: {PARQUEADEROS_PRODUCT_DEFAULTS.sku}
                  </p>
                  <div className="flex items-baseline gap-3 mt-1">
                    <span className="text-3xl font-black text-emerald-400">${productPrice}</span>
                    <span className="text-xs text-slate-400">
                      Diagnóstico, Levantamiento &amp; Diseño (100% abonable al proyecto)
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={handleAddToCart}
                  className={`inline-flex items-center gap-2 px-5 py-3 rounded-xl font-black text-xs uppercase tracking-wider transition-all cursor-pointer ${
                    added
                      ? "bg-emerald-500 text-slate-950"
                      : "bg-cyan-400 hover:bg-cyan-300 text-slate-950 shadow-lg shadow-cyan-500/20"
                  }`}
                >
                  {added ? <Check className="w-4 h-4" /> : <ShoppingCart className="w-4 h-4" />}
                  <span>{added ? "¡Agregado al Carrito!" : "Solicitar Diagnóstico en Carrito"}</span>
                </button>

                <Link
                  href={`/web/product/${productId}`}
                  className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-white font-bold text-xs transition-colors"
                >
                  <span>Ficha Producto Tienda</span>
                  <ExternalLink className="w-3.5 h-3.5 text-cyan-400" />
                </Link>

                <Link
                  href="/web/barreras-vehiculares"
                  className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/40 text-amber-300 font-bold text-xs transition-colors"
                >
                  <span>Catálogo Barreras</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 text-xs text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <Truck className="w-4 h-4 text-emerald-400" /> Visita técnica sin costo en Quito (proyectos)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-cyan-400" /> WhatsApp Directo: {HUMAN_WHATSAPP_DISPLAY} / {PRIMARY_WHATSAPP_DISPLAY}
              </span>
            </div>
          </div>

          {/* Interactive 3-Visual Showcase Frame */}
          <div className="lg:col-span-6 space-y-3">
            <div className="rounded-3xl bg-[#0a101d] border border-cyan-500/35 p-3 shadow-2xl">
              <div className="aspect-square rounded-2xl overflow-hidden bg-black border border-slate-800 relative">
                <img
                  src={activeSlide.src}
                  alt={activeSlide.title}
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-slate-950/90 border border-cyan-500/40 text-cyan-300 text-[10px] font-mono font-bold">
                  {activeSlide.badge}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2.5">
              {PARQUEADEROS_IMAGES.map((img, i) => (
                <button
                  key={img.id}
                  type="button"
                  onClick={() => setActiveSlideIdx(i)}
                  className={`rounded-xl overflow-hidden border-2 transition-all cursor-pointer p-1 bg-[#0a101d] ${
                    activeSlideIdx === i
                      ? "border-cyan-400 shadow-lg shadow-cyan-500/20"
                      : "border-slate-800 opacity-70 hover:opacity-100"
                  }`}
                >
                  <img
                    src={img.src}
                    alt={img.title}
                    className="w-full h-20 object-cover rounded-lg"
                  />
                  <p className="text-[10px] font-bold text-slate-200 mt-1 truncate px-1">
                    {img.badge}
                  </p>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* REUSABLE INTEGRATED LANDING BLOCK */}
        <ParqueaderosLandingBlock />

        {/* DEEP ENGINEERING RESEARCH: 7 CREDENTIAL MODALITIES */}
        <section id="validaciones" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
          <div className="text-center max-w-3xl mx-auto space-y-2">
            <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-cyan-400">
              INVESTIGACIÓN PROFUNDA · VALIDACIÓN MULTIMODAL
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-white">
              7 Tecnologías de Acceso &amp; Validación Vehicular Integradas
            </h2>
            <p className="text-xs sm:text-sm text-slate-400">
              Selecciona cualquier método de autenticación para revisar distancias reales,
              protocolos de comunicación y cómo evita vulnerabilidades en obra.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5 space-y-2.5">
              {PARKING_CREDENTIALS_MATRIX.map((cred) => {
                const active = cred.id === selectedCredId;
                return (
                  <button
                    key={cred.id}
                    type="button"
                    onClick={() => setSelectedCredId(cred.id)}
                    className={`w-full text-left rounded-2xl p-4 border transition-all cursor-pointer ${
                      active
                        ? "bg-cyan-950/50 border-cyan-400 shadow-lg"
                        : "bg-[#0a101d] border-slate-800 hover:border-slate-600"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-black text-white">{cred.name}</span>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 shrink-0">
                        {cred.speedMs}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400 mt-1">
                      Alcance: <strong className="text-slate-200">{cred.readRange}</strong>
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-7 rounded-3xl bg-[#0b1220] border border-cyan-500/35 p-6 sm:p-8 space-y-5 shadow-2xl">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-4">
                <div>
                  <span className="text-[10px] font-mono uppercase text-cyan-400 font-bold">
                    {selectedCred.securityLevel}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-black text-white mt-0.5">
                    {selectedCred.name}
                  </h3>
                </div>
                <span className="px-3 py-1 rounded-full bg-slate-950 border border-slate-700 text-xs font-mono text-emerald-300">
                  {selectedCred.readRange}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800">
                  <span className="text-[10px] font-mono uppercase text-slate-400 block">
                    Protocolo &amp; Bus
                  </span>
                  <p className="font-bold text-white mt-1">{selectedCred.protocol}</p>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800">
                  <span className="text-[10px] font-mono uppercase text-slate-400 block">
                    Ideal Para
                  </span>
                  <p className="font-bold text-cyan-300 mt-1">{selectedCred.idealFor}</p>
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="text-xs font-mono font-bold uppercase text-amber-300">
                  Especificación Técnica de Ingeniería
                </h4>
                <p className="text-sm text-slate-200 leading-relaxed">
                  {selectedCred.technicalDetail}
                </p>
              </div>

              <div className="rounded-2xl bg-emerald-950/30 border border-emerald-500/30 p-4 space-y-1">
                <p className="text-[11px] font-mono font-bold uppercase text-emerald-300">
                  En Operación Diaria:
                </p>
                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                  {selectedCred.practicalExample}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CUSTOM TOTEMS ENGINEERING SECTION */}
        <section id="totems" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 rounded-3xl bg-[#0a101d] border border-red-500/35 overflow-hidden shadow-2xl">
              <img
                src="/images/parqueaderos/02-totems-a-medida.jpg"
                alt="Elaboración de tótems a medida diferentes medidas y alturas ATOMIC"
                className="w-full h-auto object-cover"
              />
            </div>

            <div className="lg:col-span-7 space-y-5">
              <div>
                <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-rose-400">
                  FABRICACIÓN METALMECÁNICA &amp; ELECTRÓNICA IP65
                </span>
                <h2 className="text-2xl sm:text-3xl font-black text-white mt-1">
                  Elaboración de Tótems a Medida en Diferentes Alturas
                </h2>
                <p className="text-xs sm:text-sm text-slate-300 mt-2 leading-relaxed">
                  Cada rampa y garita tiene geometrías distintas. Fabricamos tus tótems con
                  retranqueo calculado respecto a la isla de hormigón (0.45 m libres para no golpear
                  retrovisores), canalización eléctrica aislada y ventanas antireflejo para lectores.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {TOTEM_CUSTOM_SPECS.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setSelectedTotemId(t.id)}
                    className={`text-left p-4 rounded-2xl border transition-all cursor-pointer ${
                      selectedTotemId === t.id
                        ? "bg-rose-500/15 border-rose-400"
                        : "bg-[#0a101d] border-slate-800 hover:border-slate-600"
                    }`}
                  >
                    <p className="text-xs font-black text-white leading-snug">{t.type}</p>
                    <p className="text-[10px] font-mono text-rose-300 mt-1.5">{t.heights}</p>
                  </button>
                ))}
              </div>

              <div className="rounded-2xl bg-[#0a101d] border border-slate-800 p-5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-base font-black text-white">{selectedTotem.type}</h3>
                  <span className="text-[11px] font-mono text-emerald-300">
                    {selectedTotem.heights}
                  </span>
                </div>
                <p className="text-xs text-slate-300">{selectedTotem.chassis}</p>
                <ul className="space-y-1.5">
                  {selectedTotem.modules.map((m) => (
                    <li key={m} className="flex items-start gap-2 text-xs text-slate-200">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{m}</span>
                    </li>
                  ))}
                </ul>
                <p className="text-[11px] text-cyan-300 font-semibold pt-1">
                  Aplicación ideal: {selectedTotem.application}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 4-LAYER DEEP ARCHITECTURE */}
        <section id="arquitectura" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
          <div className="text-center max-w-3xl mx-auto space-y-2">
            <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-emerald-400">
              ESTÁNDARES DE INTEGRACIÓN Y PROTOCOLOS
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-white">
              Arquitectura Técnica en 4 Capas (Sin Caídas ni Cierre Sobre Vehículos)
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {PARKING_ARCHITECTURE_LAYERS.map((layer) => (
              <div
                key={layer.code}
                className="rounded-3xl bg-[#0a101d] border border-slate-800 p-6 space-y-3"
              >
                <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-cyan-400">
                  {layer.code}
                </span>
                <h3 className="text-lg font-black text-white">{layer.layer}</h3>
                <p className="text-[11px] font-mono text-emerald-300 bg-emerald-950/30 border border-emerald-500/20 px-3 py-1.5 rounded-lg inline-block">
                  {layer.protocols}
                </p>
                <p className="text-xs text-slate-300 leading-relaxed">
                  <strong className="text-white">Hardware:</strong> {layer.components}
                </p>
                <p className="text-xs text-amber-200/90 bg-amber-950/20 border border-amber-500/20 p-3 rounded-xl leading-relaxed">
                  <strong className="text-amber-300">Criterio de Obra:</strong>{" "}
                  {layer.engineeringNote}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* SCENARIO PRESETS + DIRECT BARRIER INTEGRATION LINK */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
          <div className="rounded-3xl bg-gradient-to-br from-[#0b1322] to-[#070b14] border border-amber-500/30 p-6 sm:p-10 space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-amber-400">
                  CONFIGURADOR DE ESCENARIO + ENLACE BARRERAS VEHICULARES
                </span>
                <h2 className="text-2xl sm:text-3xl font-black text-white mt-1">
                  ¿Cómo Integramos Tu Parqueadero Según Tu Proyecto?
                </h2>
              </div>
              <Link
                href="/web/barreras-vehiculares"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs uppercase tracking-wider transition-colors shrink-0"
              >
                <Gauge className="w-4 h-4" />
                <span>Abrir Sección Barreras Vehiculares (15 Modelos)</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {SCENARIO_PRESETS.map((sc) => (
                <button
                  key={sc.id}
                  type="button"
                  onClick={() => setSelectedScenarioId(sc.id)}
                  className={`text-left p-4 rounded-2xl border transition-all cursor-pointer ${
                    selectedScenarioId === sc.id
                      ? "bg-amber-500/15 border-amber-400"
                      : "bg-slate-950/70 border-slate-800 hover:border-slate-600"
                  }`}
                >
                  <p className="text-sm font-black text-white">{sc.name}</p>
                  <p className="text-[11px] font-mono text-amber-300 mt-1">{sc.volume}</p>
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
                <span className="text-[10px] font-mono uppercase text-cyan-400 font-bold">
                  Credenciales Sugeridas
                </span>
                <p className="text-xs font-bold text-white leading-relaxed">
                  {selectedScenario.recommendedCreds}
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
                <span className="text-[10px] font-mono uppercase text-rose-400 font-bold">
                  Tótem Recomendado
                </span>
                <p className="text-xs font-bold text-white leading-relaxed">
                  {selectedScenario.recommendedTotem}
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
                <span className="text-[10px] font-mono uppercase text-amber-400 font-bold">
                  Barrera Compatible
                </span>
                <p className="text-xs font-bold text-white leading-relaxed">
                  {selectedScenario.recommendedBarrier}
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
                <span className="text-[10px] font-mono uppercase text-emerald-400 font-bold">
                  Ingeniería &amp; Seguridad
                </span>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {selectedScenario.securityNote}
                </p>
              </div>
            </div>

            {/* Real Linked Barriers Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2">
              {LINKED_BARRIERS_SUMMARY.map((b) => (
                <Link
                  key={b.sku}
                  href="/web/barreras-vehiculares"
                  className="rounded-2xl bg-[#0b101d] border border-slate-800 hover:border-amber-400/50 p-4 flex flex-col justify-between transition-all"
                >
                  <div>
                    <span className="text-[10px] font-mono text-amber-400 font-bold">
                      {b.brand} · {b.speed}
                    </span>
                    <p className="text-xs font-black text-white mt-1 leading-snug">{b.name}</p>
                    <p className="text-[11px] text-slate-400 mt-1">Brazo: {b.arm}</p>
                  </div>
                  <div className="pt-3 mt-3 border-t border-slate-800 flex items-center justify-between text-xs font-black text-emerald-400">
                    <span>{b.priceRef}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* CONSULTATION / DIAGNOSTIC FORM */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 rounded-3xl bg-[#0a101d] border border-emerald-500/35 overflow-hidden shadow-2xl">
            <img
              src="/images/parqueaderos/03-asesoramiento-app-gestion.jpg"
              alt="Asesoramiento para gestión de parqueaderos inteligentes desde aplicativo móvil y software"
              className="w-full h-auto object-cover"
            />
          </div>

          <div className="lg:col-span-6 rounded-3xl bg-[#0b1220] border border-cyan-500/35 p-6 sm:p-8 space-y-5 shadow-2xl">
            <div className="space-y-1">
              <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-cyan-400">
                COTIZA HOY MISMO · ECUADOR
              </span>
              <h2 className="text-2xl font-black text-white">
                Agenda Asesoría Técnica de Parqueaderos
              </h2>
              <p className="text-xs text-slate-400">
                Cuéntanos cuántos carriles y qué validaciones requieres (QR, Facial, Tag UHF, LPR,
                Palma, App Móvil) para emitir planos conceptuales y proforma formal SRI.
              </p>
            </div>

            <form onSubmit={handleLeadSubmit} className="space-y-3.5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  required
                  placeholder="Nombre, Conjunto o Empresa *"
                  value={leadName}
                  onChange={(e) => setLeadName(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 focus:border-cyan-400 outline-none text-xs text-white"
                />
                <input
                  type="email"
                  required
                  placeholder="Correo electrónico *"
                  value={leadEmail}
                  onChange={(e) => setLeadEmail(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 focus:border-cyan-400 outline-none text-xs text-white"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="tel"
                  required
                  placeholder="WhatsApp (ej. 096 904 3453) *"
                  value={leadPhone}
                  onChange={(e) => setLeadPhone(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 focus:border-cyan-400 outline-none text-xs text-white"
                />
                <input
                  type="text"
                  placeholder="Ciudad / Sector"
                  value={leadCity}
                  onChange={(e) => setLeadCity(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 focus:border-cyan-400 outline-none text-xs text-white"
                />
              </div>

              <select
                value={leadLanes}
                onChange={(e) => setLeadLanes(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 focus:border-cyan-400 outline-none text-xs text-white"
              >
                <option>1 Carril Reversible + Tótem</option>
                <option>2 Carriles (1 Entrada + 1 Salida)</option>
                <option>3+ Carriles / Parqueadero Comercial Tarifado</option>
                <option>Control Mixto Autos + Camiones (Tótem Doble Altura)</option>
              </select>

              {leadStatus && (
                <div
                  className={`p-3 rounded-xl text-xs font-semibold ${
                    leadStatus.type === "ok"
                      ? "bg-emerald-500/15 border border-emerald-500/40 text-emerald-300"
                      : "bg-rose-500/15 border border-rose-500/40 text-rose-300"
                  }`}
                >
                  {leadStatus.msg}
                </div>
              )}

              <button
                type="submit"
                disabled={leadSubmitting}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-cyan-400 to-emerald-400 hover:brightness-110 disabled:opacity-60 text-slate-950 font-black text-xs uppercase tracking-wider transition-all cursor-pointer"
              >
                {leadSubmitting ? "Enviando..." : "Solicitar Asesoría e Integración"}
              </button>
            </form>
          </div>
        </section>
      </main>
    </div>
  );
}
