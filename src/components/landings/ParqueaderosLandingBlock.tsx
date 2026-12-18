"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ShieldCheck,
  QrCode,
  ScanFace,
  Radio,
  Smartphone,
  Cpu,
  ArrowRight,
  ShoppingCart,
  Check,
  MessageCircle,
  ZoomIn,
  X,
  Layers,
  ExternalLink,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import {
  HUMAN_WHATSAPP_E164,
  HUMAN_WHATSAPP_DISPLAY,
  PRIMARY_WHATSAPP_E164,
  buildWhatsAppUrl,
} from "@/lib/contacts";
import {
  PARQUEADEROS_IMAGES,
  PARQUEADEROS_PRODUCT_DEFAULTS,
  ParkingHeroSlide,
} from "@/lib/data/parqueaderosIntegracionContent";

interface ParqueaderosLandingBlockProps {
  compact?: boolean;
  hideBarrerasLink?: boolean;
}

export default function ParqueaderosLandingBlock({
  compact = false,
  hideBarrerasLink = false,
}: ParqueaderosLandingBlockProps) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);
  const [zoomSlide, setZoomSlide] = useState<ParkingHeroSlide | null>(null);

  const handleAddService = () => {
    addToCart({
      id: PARQUEADEROS_PRODUCT_DEFAULTS.dbId,
      name: PARQUEADEROS_PRODUCT_DEFAULTS.name,
      price: PARQUEADEROS_PRODUCT_DEFAULTS.price,
      quantity: 1,
      image: PARQUEADEROS_PRODUCT_DEFAULTS.images[0],
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2400);
  };

  return (
    <section
      id="asesoria-parqueaderos"
      className="py-14 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
    >
      <div className="rounded-3xl bg-gradient-to-br from-[#0b1322] via-[#09101c] to-[#0b171b] border border-cyan-500/35 p-6 sm:p-10 shadow-2xl space-y-8 relative overflow-hidden">
        <div className="absolute -top-32 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-[130px] pointer-events-none" />

        {/* Header */}
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-white/10 pb-6">
          <div className="space-y-3 max-w-3xl">
            <div className="inline-flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-cyan-500/15 border border-cyan-400/40 text-cyan-300 text-[11px] font-mono font-bold uppercase tracking-wider">
                INGENIERÍA &amp; PRODUCTO INDEPENDIENTE
              </span>
              <span className="px-3 py-1 rounded-full bg-amber-500/15 border border-amber-400/40 text-amber-300 text-[11px] font-mono font-bold uppercase">
                TÓTEMS A MEDIDA · MULTIMODAL
              </span>
            </div>

            <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight leading-tight">
              Asesoría para Integración de{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-teal-300 to-emerald-400">
                Parqueaderos Inteligentes
              </span>
            </h2>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              No instalamos barreras aisladas: diseñamos la arquitectura completa de tu estacionamiento
              integrando <strong className="text-white">tótems fabricados a medida</strong> (autos,
              SUVs y camiones), lectores{" "}
              <strong className="text-cyan-300">
                QR, Facial, TAG UHF, RFID, Palma/Mano, Huella, LPR y App Móvil
              </strong>
              , sensores de masa/radar anti-aplastamiento y software en la nube con inventarios en
              tiempo real y facturación SRI.
            </p>
          </div>

          {/* Standalone Product Micro-Card */}
          <div className="rounded-2xl bg-[#050a14] border border-cyan-500/30 p-4 sm:p-5 shrink-0 lg:min-w-[300px] space-y-3">
            <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 uppercase">
              <span>Servicio / Producto Independiente</span>
              <span className="text-emerald-400 font-bold">Abonable 100%</span>
            </div>
            <div className="flex items-baseline gap-2.5">
              <span className="text-2xl sm:text-3xl font-black text-emerald-400">
                ${PARQUEADEROS_PRODUCT_DEFAULTS.price}
              </span>
              <span className="text-xs text-slate-400 line-through">
                ${PARQUEADEROS_PRODUCT_DEFAULTS.compareAtPrice}
              </span>
              <span className="text-[11px] text-slate-300">Levantamiento Técnico</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={handleAddService}
                className={`py-2.5 px-3 rounded-xl font-black text-[11px] uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                  added
                    ? "bg-emerald-500 text-slate-950"
                    : "bg-cyan-400 hover:bg-cyan-300 text-slate-950"
                }`}
              >
                {added ? <Check className="w-3.5 h-3.5" /> : <ShoppingCart className="w-3.5 h-3.5" />}
                <span>{added ? "Agregado" : "Añadir"}</span>
              </button>
              <Link
                href={`/web/product/${PARQUEADEROS_PRODUCT_DEFAULTS.dbId}`}
                className="py-2.5 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-100 font-bold text-[11px] uppercase tracking-wider flex items-center justify-center gap-1 transition-colors"
              >
                <span>Ver Ficha</span>
                <ExternalLink className="w-3 h-3 text-cyan-400" />
              </Link>
            </div>
          </div>
        </div>

        {/* The 3 Uploaded Visuals Showcase */}
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-5">
          {PARQUEADEROS_IMAGES.map((slide) => (
            <div
              key={slide.id}
              className="group rounded-2xl bg-[#060b15] border border-slate-800 hover:border-cyan-400/60 overflow-hidden flex flex-col justify-between transition-all shadow-lg"
            >
              <div>
                <div className="relative aspect-square bg-slate-950 overflow-hidden border-b border-slate-800">
                  <img
                    src={slide.src}
                    alt={slide.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-slate-950/90 border border-cyan-500/40 text-cyan-300 text-[10px] font-mono font-bold">
                    {slide.badge}
                  </span>
                  <button
                    type="button"
                    onClick={() => setZoomSlide(slide)}
                    aria-label={`Ampliar ${slide.title}`}
                    className="absolute bottom-3 right-3 p-2 rounded-xl bg-slate-950/85 hover:bg-cyan-400 hover:text-slate-950 text-white border border-slate-700 transition-colors cursor-pointer"
                  >
                    <ZoomIn className="w-4 h-4" />
                  </button>
                </div>

                <div className="p-5 space-y-2.5">
                  <h3 className="text-base font-black text-white leading-snug">{slide.title}</h3>
                  {!compact && (
                    <p className="text-xs text-slate-400 leading-relaxed">{slide.subtitle}</p>
                  )}
                  <ul className="space-y-1.5 pt-1">
                    {slide.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2 text-[11px] text-slate-200">
                        <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Multimodal Capabilities Bar */}
        <div className="relative z-10 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-3">
          {[
            { icon: QrCode, label: "QR Dinámico & Ticket", sub: "Visitas & Tarifado" },
            { icon: ScanFace, label: "Facial, Palma & Huella", sub: "Biometría sin copias" },
            { icon: Radio, label: "TAG UHF + RFID MIFARE", sub: "Lectura 6–12 metros" },
            { icon: Smartphone, label: "App Móvil & PGS 'P'", sub: "Cupos y plazas en vivo" },
            { icon: Cpu, label: "OSDP + Loop + 77GHz", sub: "Seguridad antiaplastamiento" },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="rounded-xl bg-white/[0.03] border border-white/10 p-3 flex items-start gap-2.5"
              >
                <Icon className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-bold text-white leading-tight">{item.label}</p>
                  <p className="text-[10px] text-slate-400 mt-0.5">{item.sub}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer Action Strip */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 pt-2">
          <div className="flex flex-wrap gap-3">
            <Link
              href="/web/asesoria-parqueaderos"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-cyan-400 to-emerald-400 hover:brightness-110 text-slate-950 font-black text-xs uppercase tracking-wider transition-all shadow-lg shadow-cyan-500/20"
            >
              <Layers className="w-4 h-4" />
              <span>Abrir Landing &amp; Guía Técnica Profunda</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            {!hideBarrerasLink && (
              <Link
                href="/web/barreras-vehiculares"
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-white font-bold text-xs transition-colors"
              >
                <span>Ver Catálogo de 15 Barreras</span>
                <ArrowRight className="w-4 h-4 text-amber-400" />
              </Link>
            )}
          </div>

          <a
            href={buildWhatsAppUrl(
              HUMAN_WHATSAPP_E164,
              "Hola ATOMIC! Requiero asesoría para integración de parqueaderos inteligentes, tótems a medida y barreras vehiculares."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/40 text-emerald-300 font-bold text-xs transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Cotiza Hoy Mismo · {HUMAN_WHATSAPP_DISPLAY}</span>
          </a>
        </div>
      </div>

      {/* Lightbox */}
      {zoomSlide && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setZoomSlide(null)}
        >
          <div
            className="max-w-3xl w-full rounded-3xl bg-[#0b1220] border border-slate-700 overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-800">
              <p className="text-sm font-black text-white">{zoomSlide.title}</p>
              <button
                type="button"
                onClick={() => setZoomSlide(null)}
                className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="bg-black flex items-center justify-center p-4 max-h-[75vh] overflow-hidden">
              <img
                src={zoomSlide.src}
                alt={zoomSlide.title}
                className="max-h-[70vh] w-auto object-contain rounded-xl"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
