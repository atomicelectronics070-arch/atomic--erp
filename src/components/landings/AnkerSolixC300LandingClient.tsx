"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
  Zap,
  ShieldCheck,
  Smartphone,
  ShoppingCart,
  Check,
  MessageCircle,
  Play,
  Mail,
  BookOpen,
  Sliders,
  CheckCircle2,
  Truck,
  X,
  ZoomIn,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import {
  PRIMARY_WHATSAPP_E164,
  PRIMARY_WHATSAPP_DISPLAY,
  buildWhatsAppUrl,
} from "@/lib/contacts";
import {
  ANKER_C300_VIDEO_PATH,
  ANKER_C300_CORE_METRICS,
  ANKER_C300_PORTS,
  ANKER_C300_RECHARGE_MODES,
  ANKER_C300_APPLIANCES,
  ANKER_C300_CLEAN_CATALOG_GALLERY,
  AnkerCatalogImage,
} from "@/lib/data/ankerSolixC300Content";

interface DbProduct {
  id: string;
  name: string;
  price: number;
  compareAtPrice: number | null;
  sku?: string | null;
  stock?: number;
}

export default function AnkerSolixC300LandingClient({
  dbProduct,
}: {
  dbProduct: DbProduct | null;
}) {
  const { addToCart, totalItems } = useCart();
  const [addedFeedback, setAddedFeedback] = useState(false);

  const [selectedPortId, setSelectedPortId] = useState<string>(ANKER_C300_PORTS[0].id);
  const [selectedRechargeId, setSelectedRechargeId] = useState<string>(
    ANKER_C300_RECHARGE_MODES[0].id
  );
  const [galleryFilter, setGalleryFilter] = useState<
    "todos" | AnkerCatalogImage["category"]
  >("todos");
  const [lightboxImg, setLightboxImg] = useState<AnkerCatalogImage | null>(null);

  // Interactive runtime estimator
  const [selectedApplianceId, setSelectedApplianceId] = useState<string>(
    ANKER_C300_APPLIANCES[1].id
  );
  const [customWatts, setCustomWatts] = useState<number>(45);

  // Lead form state
  const [leadName, setLeadName] = useState("");
  const [leadEmail, setLeadEmail] = useState("");
  const [leadPhone, setLeadPhone] = useState("");
  const [leadCity, setLeadCity] = useState("Quito");
  const [leadUseCase, setLeadUseCase] = useState("Hogar / Teletrabajo y Router");
  const [leadSubmitting, setLeadSubmitting] = useState(false);
  const [leadStatus, setLeadStatus] = useState<{
    type: "ok" | "err";
    msg: string;
  } | null>(null);

  const unitPrice = dbProduct?.price && dbProduct.price > 0 ? dbProduct.price : 380;
  const stockCount = dbProduct?.stock ?? 25;

  const selectedPort = useMemo(
    () => ANKER_C300_PORTS.find((p) => p.id === selectedPortId) || ANKER_C300_PORTS[0],
    [selectedPortId]
  );

  const selectedRecharge = useMemo(
    () =>
      ANKER_C300_RECHARGE_MODES.find((r) => r.id === selectedRechargeId) ||
      ANKER_C300_RECHARGE_MODES[0],
    [selectedRechargeId]
  );

  const selectedAppliance = useMemo(
    () =>
      ANKER_C300_APPLIANCES.find((a) => a.id === selectedApplianceId) ||
      ANKER_C300_APPLIANCES[0],
    [selectedApplianceId]
  );

  const filteredGallery = useMemo(() => {
    if (galleryFilter === "todos") return ANKER_C300_CLEAN_CATALOG_GALLERY;
    return ANKER_C300_CLEAN_CATALOG_GALLERY.filter((g) => g.category === galleryFilter);
  }, [galleryFilter]);

  // Usable energy estimation formula (288Wh * ~0.85 inverter/DC efficiency / watts)
  const estimatedHours = useMemo(() => {
    const usableWh = 288 * 0.85;
    const h = usableWh / Math.max(5, customWatts);
    return h >= 1 ? `${h.toFixed(1)} horas` : `${Math.round(h * 60)} minutos`;
  }, [customWatts]);

  const handleAddToCart = () => {
    addToCart({
      id: dbProduct?.id || "cmx4gq2d50002u01s75wxwv6r",
      name:
        dbProduct?.name ||
        "Generador Eléctrico Portátil Anker SOLIX C300 (288Wh • 300W • LiFePO4 • 3 Salidas AC)",
      price: unitPrice,
      quantity: 1,
      image: "/images/anker-solix-c300/01-studio-front-c300.png",
    });
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 2600);
  };

  const handleLeadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!leadEmail.trim() || !leadEmail.includes("@")) {
      setLeadStatus({
        type: "err",
        msg: "Ingresa un correo electrónico válido para enviarte la ficha y proforma.",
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
          name: leadName || "Cliente Anker SOLIX C300",
          email: leadEmail.trim(),
          phone: leadPhone.trim(),
          city: leadCity.trim(),
          source: "LANDING_ANKER_SOLIX_C300",
          requirement: `Interés en Generador Eléctrico Anker SOLIX C300 (A1722 · $${unitPrice}). Caso de uso: ${leadUseCase}.`,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || "No se pudo registrar la solicitud");
      }
      setLeadStatus({
        type: "ok",
        msg: "¡Solicitud registrada! Un especialista de ATOMIC Energía te contactará con ficha PDF y coordinación de entrega.",
      });
      setLeadName("");
      setLeadPhone("");
    } catch (err) {
      setLeadStatus({
        type: "err",
        msg:
          err instanceof Error
            ? err.message
            : "Error al enviar solicitud. Intenta directamente por WhatsApp.",
      });
    } finally {
      setLeadSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#050811] text-slate-100 selection:bg-cyan-400 selection:text-slate-950 overflow-x-hidden">
      {/* Subtle Ambient Background */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute -top-40 left-1/4 w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-[180px]" />
        <div className="absolute top-1/2 -right-32 w-[520px] h-[520px] bg-emerald-500/10 rounded-full blur-[180px]" />
      </div>

      {/* Top Sticky Navbar */}
      <header className="sticky top-0 z-40 bg-[#050811]/90 backdrop-blur-xl border-b border-slate-800/90 px-4 sm:px-6 py-3">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link
              href="/web"
              className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-400 to-emerald-500 flex items-center justify-center text-slate-950 font-black shadow-lg shadow-cyan-500/20"
            >
              <Zap className="w-5 h-5 fill-slate-950" />
            </Link>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-sm sm:text-base font-black tracking-tight text-white">
                  ANKER SOLIX C300
                </span>
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-cyan-500/15 border border-cyan-400/40 text-cyan-300">
                  MODELO A1722
                </span>
              </div>
              <p className="text-[11px] text-slate-400 hidden sm:block">
                288Wh LiFePO4 · 300W AC Onda Pura (600W SurgePad™) · UPS &lt;10ms
              </p>
            </div>
          </div>

          <nav className="hidden lg:flex items-center gap-5 text-xs font-bold text-slate-300">
            <a href="#video-real" className="hover:text-cyan-300 transition-colors">
              Video Real
            </a>
            <a href="#puertos-salidas" className="hover:text-cyan-300 transition-colors">
              8 Puertos
            </a>
            <a href="#simulador" className="hover:text-cyan-300 transition-colors">
              Calculadora
            </a>
            <a href="#recargas" className="hover:text-cyan-300 transition-colors">
              4 Recargas
            </a>
            <a href="#galeria-catalogo" className="hover:text-cyan-300 transition-colors">
              Catálogo Oficial
            </a>
            <Link
              href="/web/blogs/generador-portatil-anker-solix-c300"
              className="hover:text-emerald-300 transition-colors flex items-center gap-1"
            >
              <BookOpen className="w-3.5 h-3.5" /> #BLOG
            </Link>
            <Link
              href="/web/newsletter/anker-solix-c300-autonomia"
              className="hover:text-amber-300 transition-colors flex items-center gap-1"
            >
              <Mail className="w-3.5 h-3.5" /> #NEWSLETTER
            </Link>
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/web/cart"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-bold text-slate-200 transition-colors"
            >
              <ShoppingCart className="w-3.5 h-3.5 text-cyan-400" />
              <span>Carrito</span>
              {totalItems > 0 && (
                <span className="px-1.5 py-0.5 rounded-full bg-cyan-500 text-slate-950 text-[10px] font-black">
                  {totalItems}
                </span>
              )}
            </Link>
            <a
              href={buildWhatsAppUrl(
                PRIMARY_WHATSAPP_E164,
                `Hola ATOMIC! Vi la landing oficial del Generador Anker SOLIX C300 (A1722) a $${unitPrice}. ¿Tienen stock para entrega hoy en Quito / envío nacional?`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-black transition-colors shadow-lg shadow-emerald-500/20"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">WhatsApp</span> {PRIMARY_WHATSAPP_DISPLAY}
            </a>
          </div>
        </div>
      </header>

      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-8 sm:pt-12 pb-24 space-y-20">
        {/* HERO SECTION WITH DIRECT DEMO VIDEO */}
        <section id="video-real" className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-cyan-500/15 border border-cyan-400/40 text-cyan-300 text-[11px] font-mono font-bold uppercase tracking-wider">
                RESPALDO PORTÁTIL ELÉCTRICO · ZERO GASOLINA
              </span>
              <span className="px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 text-[11px] font-mono font-bold">
                STOCK REAL ({stockCount} uds)
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black text-white leading-[1.08] tracking-tight">
              Generador Eléctrico Portátil{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-teal-300 to-emerald-400">
                Anker SOLIX C300
              </span>
            </h1>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Potencia real de <strong className="text-white">300W en Onda Senoidal Pura</strong>{" "}
              (picos <strong className="text-cyan-300">SurgePad™ hasta 600W</strong>) y batería{" "}
              <strong className="text-white">LiFePO4 de 288Wh (90,000 mAh)</strong> diseñada para{" "}
              <strong className="text-emerald-300">3,000+ ciclos (~10 años)</strong>. Recarga de
              0% a 80% en <strong className="text-white">50 minutos</strong> en pared, actúa como{" "}
              <strong className="text-white">UPS en &lt;10 ms</strong> y opera a solo{" "}
              <strong className="text-white">25 dB</strong> sin humo ni vibraciones.
            </p>

            {/* Quick Commercial & Shipping Box */}
            <div className="rounded-2xl bg-[#0b1220] border border-slate-800 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                  Precio Oficial Ecuador (Stock Inmediato)
                </p>
                <div className="flex items-baseline gap-3 mt-1">
                  <span className="text-3xl sm:text-4xl font-black text-emerald-400">
                    ${unitPrice}
                  </span>
                  <span className="text-xs text-slate-400">
                    Entrega gratis en Quito · Envíos nacionales · Factura SRI
                  </span>
                </div>
              </div>
              <div className="flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={handleAddToCart}
                  className={`inline-flex items-center gap-2 px-5 py-3 rounded-xl font-black text-xs uppercase tracking-wider transition-all cursor-pointer ${
                    addedFeedback
                      ? "bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/30"
                      : "bg-cyan-400 hover:bg-cyan-300 text-slate-950 shadow-lg shadow-cyan-500/25"
                  }`}
                >
                  {addedFeedback ? (
                    <>
                      <Check className="w-4 h-4" /> Agregado al Carrito
                    </>
                  ) : (
                    <>
                      <ShoppingCart className="w-4 h-4" /> Comprar Ahora
                    </>
                  )}
                </button>
                <a
                  href={buildWhatsAppUrl(
                    PRIMARY_WHATSAPP_E164,
                    `Hola ATOMIC! Quiero apartar el Anker SOLIX C300 (A1722) por $${unitPrice} con entrega gratis en Quito.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-white font-bold text-xs transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-400" />
                  Asesoría WhatsApp
                </a>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <Truck className="w-4 h-4 text-emerald-400" /> Entrega Gratis en Quito
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-cyan-400" /> Química Segura LiFePO4 · Garantía 5 Años Anker
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Smartphone className="w-4 h-4 text-blue-400" /> App Wi-Fi &amp; Bluetooth
              </span>
            </div>
          </div>

          {/* EMBEDDED REAL DOWNLOADED VIDEO */}
          <div className="lg:col-span-6">
            <div className="rounded-3xl bg-[#0a101d] border border-cyan-500/35 p-3 sm:p-4 shadow-2xl shadow-cyan-950/50 space-y-3">
              <div className="flex items-center justify-between px-1">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold text-cyan-300 uppercase tracking-wider">
                  <Play className="w-3.5 h-3.5 fill-cyan-300" />
                  Video Real del Equipo en Stock (Inspección Física)
                </span>
                <span className="text-[10px] font-mono text-emerald-300 px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30">
                  Unidad Verificada A1722
                </span>
              </div>

              <div className="rounded-2xl overflow-hidden bg-black border border-slate-800 aspect-video sm:aspect-[16/10] flex items-center justify-center">
                <video
                  controls
                  playsInline
                  preload="metadata"
                  poster="/images/anker-solix-c300/01-studio-front-c300.png"
                  className="w-full h-full object-contain bg-black"
                >
                  <source src={ANKER_C300_VIDEO_PATH} type="video/mp4" />
                  Tu navegador no soporta video HTML5.
                </video>
              </div>

              <p className="text-xs text-slate-400 px-1 leading-relaxed">
                En el video real observas la unidad exacta disponible: las{" "}
                <strong className="text-slate-200">3 tomas AC frontales</strong>, barra LED cálida
                superior, pantalla LCD de telemetría, toma vehicular 12V, puertos{" "}
                <strong className="text-slate-200">USB-C 140W + USB-A + XT60 solar</strong> y
                entrada de pared AC lateral con ventilación activa azul.
              </p>
            </div>
          </div>
        </section>

        {/* 8 CORE METRICS BENTO GRID */}
        <section className="space-y-6">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-cyan-400">
              INGENIERÍA ANKER SOLIX VERIFICADA
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-white">
              8 Cifras Clave que Definen al SOLIX C300
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {ANKER_C300_CORE_METRICS.map((m) => (
              <div
                key={m.id}
                className="rounded-2xl bg-[#0a101d] border border-slate-800 hover:border-cyan-500/40 p-5 transition-all"
              >
                <p className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                  {m.label}
                </p>
                <p className="text-2xl sm:text-3xl font-black text-cyan-300 mt-1">{m.value}</p>
                <p className="text-xs text-slate-300 mt-1.5 leading-snug">{m.sublabel}</p>
              </div>
            ))}
          </div>
        </section>

        {/* OFFICIAL CATALOG FEATURE INFOGRAPHICS (NO PRICES / NO DISTRIBUTOR LOGOS) */}
        <section className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-emerald-400">
                ARQUITECTURA VISUAL OFICIAL DEL FABRICANTE
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-white mt-1">
                Características de Fábrica &amp; Diseño Interno InfiniPower™
              </h2>
            </div>
            <p className="text-xs text-slate-400 max-w-md">
              Imágenes 100% de catálogo oficial e ingeniería Anker SOLIX sin etiquetas de terceros ni
              precios superpuestos.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-8 rounded-3xl bg-[#0a101d] border border-slate-800 overflow-hidden shadow-xl flex flex-col">
              <img
                src="/images/anker-solix-c300/09-ksp-overview-grid.png"
                alt="Anker SOLIX C300 Arquitectura 288Wh 8 Salidas Carga Solar y UPS 10ms"
                className="w-full h-auto object-cover"
              />
              <div className="p-5 border-t border-slate-800 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-base font-black text-white">
                    Mapa Integral de Capacidades — 288Wh · 8 Puertos · UPS &lt;10ms
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    3× USB-C (incluyendo dual 140W PD 3.1 bidireccional), recarga solar 100W y
                    respaldo instantáneo.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col gap-6">
              <div className="rounded-3xl bg-[#0a101d] border border-slate-800 overflow-hidden flex-1 flex flex-col">
                <img
                  src="/images/anker-solix-c300/20-infini-industrial.png"
                  alt="Placa interna grado industrial InfiniPower 50,000 horas Anker SOLIX C300"
                  className="w-full h-48 object-cover"
                />
                <div className="p-5 space-y-1.5">
                  <span className="text-[10px] font-mono font-bold text-cyan-400 uppercase">
                    Electrónica 50,000 Horas
                  </span>
                  <h3 className="text-base font-black text-white">
                    Circuitería Industrial + Control Térmico
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Monitorea la temperatura interna hasta 10 veces por segundo para proteger celdas
                    e inversor ante sobrecargas.
                  </p>
                </div>
              </div>

              <div className="rounded-3xl bg-[#0a101d] border border-slate-800 overflow-hidden flex-1 flex flex-col">
                <img
                  src="/images/anker-solix-c300/19-infini-lifepo4.png"
                  alt="Celdas LiFePO4 3000 ciclos y chasis resistente a impactos Anker SOLIX C300"
                  className="w-full h-48 object-cover"
                />
                <div className="p-5 space-y-1.5">
                  <span className="text-[10px] font-mono font-bold text-emerald-400 uppercase">
                    EV-Class LiFePO4
                  </span>
                  <h3 className="text-base font-black text-white">
                    Carcasa Unibody Anti-Impacto &amp; UV
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Diseñada contra golpes en campo, radiación solar UV y fuego retardante, con más
                    de 3,000 ciclos al 80%.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* INTERACTIVE 8-PORT EXPLORER */}
        <section id="puertos-salidas" className="space-y-8">
          <div className="text-center max-w-3xl mx-auto space-y-2">
            <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-cyan-400">
              CONECTIVIDAD MULTIDISPOSITIVO SIN ADAPTADORES
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-white">
              Explora los 8 Puertos y Entradas del Anker SOLIX C300
            </h2>
            <p className="text-xs sm:text-sm text-slate-400">
              Haz clic en cada puerto para ver su potencia exacta y qué equipos puedes conectar en
              simultáneo.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 rounded-3xl bg-white p-6 flex flex-col items-center justify-center border border-slate-200 shadow-2xl">
              <img
                src="/images/anker-solix-c300/05-feature-lifepo4-c300.png"
                alt="Vista frontal exacta de los puertos del Anker SOLIX C300"
                className="w-full max-w-sm h-auto object-contain"
              />
              <div className="w-full mt-4 pt-4 border-t border-slate-200 text-slate-900">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="font-bold text-slate-500">SELECCIONADO</span>
                  <span className="px-2 py-0.5 rounded bg-cyan-600 text-white font-bold">
                    {selectedPort.direction}
                  </span>
                </div>
                <h3 className="text-lg font-black mt-1">{selectedPort.name}</h3>
                <p className="text-sm font-bold text-cyan-700 mt-0.5">
                  {selectedPort.count} · {selectedPort.powerRating}
                </p>
                <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                  {selectedPort.everydayUse}
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {ANKER_C300_PORTS.map((port) => {
                const active = port.id === selectedPortId;
                return (
                  <button
                    key={port.id}
                    type="button"
                    onClick={() => setSelectedPortId(port.id)}
                    className={`text-left rounded-2xl p-4 border transition-all cursor-pointer ${
                      active
                        ? "bg-cyan-950/50 border-cyan-400 shadow-lg shadow-cyan-500/10"
                        : "bg-[#0a101d] border-slate-800 hover:border-slate-600"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-mono font-bold text-cyan-300">
                        {port.count}
                      </span>
                      <span
                        className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${
                          port.direction === "Bidireccional"
                            ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                            : port.direction === "Entrada"
                            ? "bg-amber-500/20 text-amber-300 border border-amber-500/40"
                            : "bg-slate-800 text-slate-300"
                        }`}
                      >
                        {port.direction}
                      </span>
                    </div>
                    <p className="text-sm font-black text-white mt-1.5">{port.name}</p>
                    <p className="text-xs font-bold text-emerald-300 mt-1">{port.powerRating}</p>
                    <p className="text-xs text-slate-400 mt-2 line-clamp-2">{port.everydayUse}</p>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* INTERACTIVE RUNTIME CALCULATOR */}
        <section
          id="simulador"
          className="rounded-3xl bg-gradient-to-br from-[#0b1324] to-[#080d18] border border-cyan-500/30 p-6 sm:p-10 space-y-8"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-6 space-y-4">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-widest text-emerald-400">
                <Sliders className="w-3.5 h-3.5" /> CALCULADORA DE AUTONOMÍA REAL (288Wh)
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-white">
                ¿Cuántas Horas o Cargas te da con tus Equipos?
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Selecciona un equipo de referencia oficial o desliza el consumo en Watts para
                calcular la autonomía estimada considerando una eficiencia útil real de ~85%.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2">
                {ANKER_C300_APPLIANCES.map((app) => {
                  const active = app.id === selectedApplianceId;
                  return (
                    <button
                      key={app.id}
                      type="button"
                      onClick={() => {
                        setSelectedApplianceId(app.id);
                        setCustomWatts(app.watts);
                      }}
                      className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                        active
                          ? "bg-cyan-500/20 border-cyan-400 text-white"
                          : "bg-slate-900/80 border-slate-800 text-slate-300 hover:border-slate-600"
                      }`}
                    >
                      <p className="text-[11px] font-black leading-tight line-clamp-2">
                        {app.name}
                      </p>
                      <p className="text-[10px] font-mono text-cyan-300 mt-1">{app.watts}W</p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-6 rounded-2xl bg-[#050811] border border-slate-800 p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-800">
                <div>
                  <span className="text-[10px] font-mono uppercase text-slate-400">
                    Referencia Oficial / Equipo Activo
                  </span>
                  <h3 className="text-lg font-black text-white">{selectedAppliance.name}</h3>
                </div>
                <span className="px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 text-xs font-black">
                  {selectedAppliance.officialBenchmark}
                </span>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed">
                {selectedAppliance.everydayNote}
              </p>

              <div className="space-y-2 pt-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-300">
                    Consumo personalizado (W):{" "}
                    <strong className="text-cyan-300">{customWatts}W</strong>
                  </span>
                  <span className="font-mono text-slate-400">Máx. continuo: 300W</span>
                </div>
                <input
                  type="range"
                  min={5}
                  max={300}
                  step={5}
                  value={customWatts}
                  onChange={(e) => setCustomWatts(Number(e.target.value))}
                  className="w-full accent-cyan-400 cursor-pointer"
                />
                <div className="rounded-xl bg-cyan-950/40 border border-cyan-500/30 p-4 flex items-center justify-between">
                  <div>
                    <p className="text-[11px] font-mono text-cyan-300 uppercase">
                      Autonomía Estimada Continua
                    </p>
                    <p className="text-[11px] text-slate-400">
                      Fórmula: (288Wh × 0.85 eficiencia) ÷ {customWatts}W
                    </p>
                  </div>
                  <span className="text-2xl font-black text-white">{estimatedHours}</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4 RECHARGE MODES SHOWCASE */}
        <section id="recargas" className="space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-amber-400">
              ENERGÍA DONDE SEA, CUANDO SEA
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-white">
              4 Métodos de Recarga Sin Depender de Una Sola Fuente
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-5 space-y-3">
              {ANKER_C300_RECHARGE_MODES.map((mode) => {
                const active = mode.id === selectedRechargeId;
                return (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => setSelectedRechargeId(mode.id)}
                    className={`w-full text-left rounded-2xl p-4 border transition-all cursor-pointer ${
                      active
                        ? "bg-amber-500/15 border-amber-400 shadow-lg"
                        : "bg-[#0a101d] border-slate-800 hover:border-slate-600"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-black text-white">{mode.method}</span>
                      <span className="text-xs font-mono font-bold text-amber-300">
                        80% en {mode.timeTo80}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 mt-1">{mode.inputPower}</p>
                    {active && (
                      <p className="text-xs text-slate-200 mt-2.5 leading-relaxed">{mode.detail}</p>
                    )}
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-7 rounded-3xl bg-[#0a101d] border border-slate-800 overflow-hidden shadow-2xl">
              <img
                src={selectedRecharge.image}
                alt={selectedRecharge.method}
                className="w-full h-64 sm:h-[420px] object-cover"
              />
              <div className="p-5 border-t border-slate-800 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="text-[10px] font-mono uppercase text-amber-400 font-bold">
                    {selectedRecharge.inputPower} · 0→80% en {selectedRecharge.timeTo80}
                  </span>
                  <h3 className="text-base font-black text-white">{selectedRecharge.method}</h3>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* COMPARISON MATRIX */}
        <section className="space-y-6">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-emerald-400">
              COMPARATIVA OBJETIVA
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-white">
              Anker SOLIX C300 vs. Planta a Gasolina vs. UPS Básico
            </h2>
          </div>

          <div className="rounded-3xl bg-[#0a101d] border border-slate-800 overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm min-w-[640px]">
              <thead className="bg-slate-950 border-b border-slate-800 text-[11px] font-mono uppercase text-slate-400">
                <tr>
                  <th className="p-4">Criterio Real</th>
                  <th className="p-4 text-cyan-300 font-black">Anker SOLIX C300 (A1722)</th>
                  <th className="p-4">Planta a Gasolina Pequeña</th>
                  <th className="p-4">UPS Tradicional Plomo-Ácido</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80 text-slate-300">
                <tr>
                  <td className="p-4 font-bold text-white">Uso en Departamento / Dormitorio</td>
                  <td className="p-4 text-emerald-300 font-bold">100% Seguro (cero gases, 25 dB)</td>
                  <td className="p-4 text-rose-400">Prohibido (monóxido + &gt;72 dB)</td>
                  <td className="p-4">Seguro pero con zumbido constante</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-white">Vida Útil de Batería</td>
                  <td className="p-4 text-emerald-300 font-bold">3,000+ ciclos (~10 años LiFePO4)</td>
                  <td className="p-4">Requiere aceite, bujías y gasolina</td>
                  <td className="p-4 text-amber-300">250–400 ciclos (~1 año)</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-white">Conmutación Ante Apagón</td>
                  <td className="p-4 text-cyan-300 font-bold">Automática UPS &lt;10 ms</td>
                  <td className="p-4">Arranque manual tras corte</td>
                  <td className="p-4">~10 ms (dura solo 10–25 min)</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-white">Recarga Solar &amp; Vehículo</td>
                  <td className="p-4 text-emerald-300 font-bold">Sí: 100W Solar XT60 + 12V + USB-C 140W</td>
                  <td className="p-4">Solo comprando gasolina</td>
                  <td className="p-4">Solo pared AC</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-white">Peso y Transporte</td>
                  <td className="p-4 text-cyan-300 font-bold">4.13 kg con asa / correa</td>
                  <td className="p-4">18–35 kg con olor a combustible</td>
                  <td className="p-4">6–12 kg sin USB-C ni pantalla útil</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* CLEAN EXTRACTED CATALOG & LIFESTYLE GALLERY */}
        <section id="galeria-catalogo" className="space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-cyan-400">
                GALERÍA OFICIAL EXTRAÍDA (SIN PRECIOS NI LOGOS DE TERCEROS)
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-white mt-1">
                Catálogo Fotográfico y Escenarios Anker SOLIX C300
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {[
                { id: "todos", label: "Todos" },
                { id: "estudio", label: "Estudio 360°" },
                { id: "puertos", label: "Puertos" },
                { id: "ingenieria", label: "Ingeniería" },
                { id: "escenarios", label: "Escenarios" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setGalleryFilter(tab.id as typeof galleryFilter)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition-colors cursor-pointer ${
                    galleryFilter === tab.id
                      ? "bg-cyan-400 border-cyan-300 text-slate-950"
                      : "bg-slate-900 border-slate-700 text-slate-300 hover:border-slate-500"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredGallery.map((item) => (
              <div
                key={item.src}
                className="group rounded-2xl bg-[#0a101d] border border-slate-800 hover:border-cyan-500/50 overflow-hidden flex flex-col justify-between transition-all shadow-lg"
              >
                <div className="relative h-60 bg-slate-950 overflow-hidden">
                  <img
                    src={item.src}
                    alt={item.title}
                    className={`w-full h-full ${
                      item.category === "estudio" || item.category === "puertos"
                        ? "object-contain bg-white p-3"
                        : "object-cover"
                    } group-hover:scale-105 transition-transform duration-500`}
                  />
                  <button
                    type="button"
                    onClick={() => setLightboxImg(item)}
                    aria-label={`Ampliar ${item.title}`}
                    className="absolute bottom-3 right-3 p-2 rounded-xl bg-slate-950/85 hover:bg-cyan-500 hover:text-slate-950 text-white border border-slate-700 transition-colors cursor-pointer"
                  >
                    <ZoomIn className="w-4 h-4" />
                  </button>
                </div>
                <div className="p-4 space-y-1">
                  <span className="text-[10px] font-mono uppercase text-cyan-400 font-bold">
                    {item.category}
                  </span>
                  <h3 className="text-sm font-black text-white">{item.title}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">{item.caption}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SMART APP + AMBIENT LIGHT + EDITORIAL CROSS-LINKS + LEAD FORM */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6 space-y-6">
            <div className="rounded-3xl bg-[#0a101d] border border-slate-800 p-6 sm:p-8 space-y-4">
              <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-blue-400">
                CONTROL INTELIGENTE &amp; LUZ AMBIENTAL
              </span>
              <h2 className="text-2xl font-black text-white">
                App Anker Wi-Fi / Bluetooth + Luz LED Integrada
              </h2>
              <ul className="space-y-2.5 text-xs sm:text-sm text-slate-300">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-white">Telemetría Remota:</strong> Revisa el % de batería,
                    watts de entrada/salida y tiempo restante desde tu teléfono por Bluetooth o Wi-Fi.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-white">Luz Ambiental Barra LED:</strong> Ilumina salas o
                    carpas con múltiples intensidades + modo SOS integrado.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-white">Temperaturas Extremas:</strong> Opera en descarga
                    desde -20°C hasta 40°C (-4°F a 104°F) sin apagarse en páramo ni costa.
                  </span>
                </li>
              </ul>

              <div className="pt-4 border-t border-slate-800 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Link
                  href="/web/blogs/generador-portatil-anker-solix-c300"
                  className="p-4 rounded-2xl bg-slate-950 border border-slate-800 hover:border-blue-500/50 transition-all"
                >
                  <span className="text-[10px] font-mono font-bold text-blue-400 uppercase">
                    Leer en #BLOG
                  </span>
                  <p className="text-xs font-black text-white mt-1">
                    Por qué un generador LiFePO4 reemplazó a los UPS y plantas ruidosas →
                  </p>
                </Link>
                <Link
                  href="/web/newsletter/anker-solix-c300-autonomia"
                  className="p-4 rounded-2xl bg-slate-950 border border-slate-800 hover:border-emerald-500/50 transition-all"
                >
                  <span className="text-[10px] font-mono font-bold text-emerald-400 uppercase">
                    Ver #NEWSLETTER #45
                  </span>
                  <p className="text-xs font-black text-white mt-1">
                    Resumen ejecutivo en 90s para hogares, clínicas y oficinas →
                  </p>
                </Link>
              </div>
            </div>
          </div>

          {/* Direct Quote / Consultation Form */}
          <div className="lg:col-span-6 rounded-3xl bg-[#0b1220] border border-cyan-500/35 p-6 sm:p-8 space-y-5 shadow-2xl">
            <div className="space-y-1">
              <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-cyan-400">
                COTIZACIÓN SRI / ENTREGA QUITO O ENVÍO NACIONAL
              </span>
              <h2 className="text-2xl font-black text-white">
                Solicita Tu Anker SOLIX C300 Hoy Mismo
              </h2>
              <p className="text-xs text-slate-400">
                Stock físico verificado en oficina Ecuador (${unitPrice}). Déjanos tus datos para
                emitir proforma SRI, factura o coordinar entrega gratis dentro de Quito.
              </p>
            </div>

            <form onSubmit={handleLeadSubmit} className="space-y-3.5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  required
                  placeholder="Tu nombre o empresa *"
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
                  placeholder="WhatsApp (ej. 099...) *"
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
                value={leadUseCase}
                onChange={(e) => setLeadUseCase(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 focus:border-cyan-400 outline-none text-xs text-white"
              >
                <option>Hogar / Teletrabajo y Router</option>
                <option>Equipos Médicos / CPAP Nocturno</option>
                <option>Oficina / Punto de Venta / Cámaras</option>
                <option>Campo / Camping / Drones / Kit Solar</option>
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
                className="w-full py-3.5 rounded-xl bg-cyan-400 hover:bg-cyan-300 disabled:opacity-60 text-slate-950 font-black text-xs uppercase tracking-wider transition-colors cursor-pointer"
              >
                {leadSubmitting ? "Enviando..." : "Solicitar Proforma & Entrega"}
              </button>
            </form>
          </div>
        </section>
      </main>

      {/* Lightbox Modal */}
      {lightboxImg && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setLightboxImg(null)}
        >
          <div
            className="max-w-4xl w-full rounded-3xl bg-[#0b1220] border border-slate-700 overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-800">
              <p className="text-sm font-black text-white">{lightboxImg.title}</p>
              <button
                type="button"
                onClick={() => setLightboxImg(null)}
                className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="bg-black flex items-center justify-center max-h-[75vh] overflow-hidden p-4">
              <img
                src={lightboxImg.src}
                alt={lightboxImg.title}
                className="max-h-[70vh] w-auto object-contain rounded-xl"
              />
            </div>
            <p className="px-5 py-3 text-xs text-slate-300 border-t border-slate-800">
              {lightboxImg.caption}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
