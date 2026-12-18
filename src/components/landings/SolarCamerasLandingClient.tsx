"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ShieldCheck,
  Sun,
  Wifi,
  WifiOff,
  MapPin,
  BatteryCharging,
  Sparkles,
  CheckCircle2,
  Building2,
  HelpCircle,
  ArrowRight,
  MessageCircle,
  Gift,
  BookOpen,
  Mail,
  Send,
  Loader2,
  Check,
  Phone,
  Layers,
  ChevronDown,
  Zap,
  Volume2,
} from "lucide-react";
import {
  SOLAR_CAMERAS,
  TECH_TO_EVERYDAY_GLOSSARY,
  CONJUNTOS_EDIFICIOS_PLAYBOOK,
  SOLAR_BLOG_ARTICLES,
  SOLAR_NEWSLETTER_EDITIONS,
  SolarCameraModel,
} from "@/lib/data/solarCamerasContent";
import { buildWhatsAppUrl, PRIMARY_WHATSAPP_E164, HUMAN_WHATSAPP_E164 } from "@/lib/contacts";

interface SolarCamerasLandingClientProps {
  variant: "standard" | "christmas";
}

const SCENARIO_BUTTONS = [
  {
    id: "puerta",
    label: "Puerta, garaje o regalo práctico ($105)",
    cameraId: "tapo-solar-bullet",
    summary: "Entrada puntual con Wi-Fi cerca. Cero cables, discreta e instalable en 15 minutos.",
  },
  {
    id: "patio360",
    label: "Patio o parqueadero interno 360° ($110)",
    cameraId: "tapo-c610-kit",
    summary: "Nitidez 2K 3MP y seguimiento automático de personas en 360° con batería 6700 mAh e IP65.",
  },
  {
    id: "fachada30m",
    label: "Fachada hasta 30m + luz disuasiva ($135)",
    cameraId: "kit-tuya-solar-ptz",
    summary: "4 baterías 18650 (2600 mAh c/u), luz de 30s al detectar movimiento, app TuyaSmart y voz en vivo.",
  },
  {
    id: "sinwifi",
    label: "Portón lejano / Finca / Azotea SIN Wi-Fi ($255+IVA)",
    cameraId: "ezviz-eb8-4g-solar",
    summary: "Chip 4G LTE sin depender de router, ubicación GPS, sirena + luz estroboscópica y carga solar Tipo-C.",
  },
];

export default function SolarCamerasLandingClient({ variant }: SolarCamerasLandingClientProps) {
  const isXmas = variant === "christmas";
  const [selectedScenario, setSelectedScenario] = useState<string>("patio360");
  const [openGlossaryId, setOpenGlossaryId] = useState<string>(TECH_TO_EVERYDAY_GLOSSARY[0].id);
  const [selectedModelName, setSelectedModelName] = useState<string>("Tapo C610 Kit ($110 · Cód. 10141)");

  // Lead form state
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("Quito Norte / Sector El Labrador");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const activeScenarioObj =
    SCENARIO_BUTTONS.find((s) => s.id === selectedScenario) || SCENARIO_BUTTONS[1];
  const recommendedCam: SolarCameraModel =
    SOLAR_CAMERAS.find((c) => c.id === activeScenarioObj.cameraId) || SOLAR_CAMERAS[1];

  const handleSelectModelForForm = (cam: SolarCameraModel) => {
    setSelectedModelName(
      `${cam.shortName} (${cam.priceDisplay}${cam.code ? ` · Cód. ${cam.code}` : ""})`
    );
    document.getElementById("cotizar-form")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSubmitLead = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    if (!name.trim() || !phone.trim() || !email.trim()) {
      setSubmitError("Completa tu nombre/conjunto, WhatsApp y correo para enviarte la proforma.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/web/landing-lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          email: email.trim(),
          city: city.trim(),
          source: isXmas ? "LANDING_CAMARAS_SOLARES_NAVIDAD" : "LANDING_CAMARAS_SOLARES",
          requirement: `Interés en ${selectedModelName}. Campaña: ${
            isXmas ? "Navidad Cámaras Solares" : "Cámaras Solares Conjuntos/Edificios"
          }. Detalles: ${notes.trim() || "Solicita asesoría / visita técnica."}`,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || "No pudimos registrar tu solicitud.");
      }
      setSubmitted(true);
    } catch (err: any) {
      setSubmitError(err?.message || "Error de conexión. Puedes escribirnos directo por WhatsApp.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className={`min-h-screen text-slate-100 selection:bg-emerald-500/30 ${
        isXmas
          ? "bg-gradient-to-b from-[#160609] via-[#090d16] to-[#060911]"
          : "bg-[#060a12]"
      }`}
    >
      {/* Top Sticky Bar */}
      <header
        className={`sticky top-0 z-50 backdrop-blur-xl border-b ${
          isXmas
            ? "bg-[#1a070b]/90 border-amber-500/25"
            : "bg-[#060a12]/90 border-slate-800/80"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex items-center gap-2">
            <Link
              href="/web"
              className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-bold text-slate-200 transition-colors"
            >
              ← Tienda ATOMIC
            </Link>
            <Link
              href="/presentaciones/seguridad"
              className="px-3 py-1.5 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/35 text-xs font-bold text-rose-300 transition-colors"
            >
              Presentación Seguridad
            </Link>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            {isXmas ? (
              <Link
                href="/web/camaras-solares"
                className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-cyan-500/40 text-xs font-bold text-cyan-300 transition-colors"
              >
                Ver Versión Estándar (Todo el Año)
              </Link>
            ) : (
              <Link
                href="/web/camaras-solares-navidad"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-red-600/20 hover:bg-red-600/30 border border-amber-400/50 text-xs font-bold text-amber-200 transition-colors"
              >
                <Gift className="w-3.5 h-3.5 text-amber-300" />
                Edición Navidad
              </Link>
            )}
            <a
              href={buildWhatsAppUrl(
                PRIMARY_WHATSAPP_E164,
                isXmas
                  ? "Hola ATOMIC! Vi la landing Edición Navidad de Cámaras Solares y quiero cotizar."
                  : "Hola ATOMIC! Vi la landing de Cámaras Solares para conjuntos y hogares y necesito asesoría."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-black transition-colors shadow-lg shadow-emerald-600/25"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              WhatsApp 096 322 6319
            </a>
          </div>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="relative overflow-hidden border-b border-slate-800/80">
        <div
          className={`absolute inset-0 pointer-events-none ${
            isXmas
              ? "bg-[radial-gradient(ellipse_at_top_right,_rgba(220,38,38,0.25),_transparent_55%),radial-gradient(ellipse_at_bottom_left,_rgba(245,158,11,0.16),_transparent_55%)]"
              : "bg-[radial-gradient(ellipse_at_top_right,_rgba(16,185,129,0.18),_transparent_55%),radial-gradient(ellipse_at_bottom_left,_rgba(6,182,212,0.16),_transparent_55%)]"
          }`}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 lg:py-16 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-black uppercase tracking-wider border ${
                  isXmas
                    ? "bg-red-500/20 border-amber-400/50 text-amber-200"
                    : "bg-emerald-500/15 border-emerald-500/40 text-emerald-300"
                }`}
              >
                {isXmas ? (
                  <>
                    <Gift className="w-3.5 h-3.5 text-amber-300" />
                    Especial Navidad ATOMIC Ecuador • Stock & Bajo Pedido Ágil
                  </>
                ) : (
                  <>
                    <Sun className="w-3.5 h-3.5 text-amber-400" />
                    Vigilancia Autónoma Solar • Conjuntos, Edificios & Hogares
                  </>
                )}
              </span>
              <span className="px-3 py-1 rounded-full bg-slate-900 border border-slate-700 text-[11px] font-semibold text-slate-300">
                Desde $105 hasta $255 + IVA (4G LTE)
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-[52px] font-black tracking-tight text-white leading-[1.08]">
              {isXmas ? (
                <>
                  ¡Regala Seguridad Real{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-yellow-200 to-emerald-300">
                    Esta Navidad
                  </span>{" "}
                  sin Romper Paredes!
                </>
              ) : (
                <>
                  Cámaras Solares Sin Cables de Luz{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-300">
                    (y Opción 4G Sin Wi-Fi)
                  </span>
                </>
              )}
            </h1>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
              {isXmas
                ? "Protege tu casa, departamento o conjunto habitacional antes de salir de feriado. Cámaras con panel solar que siguen funcionando aunque se corte la energía eléctrica, instalables sin obras civiles y listas para regalar tranquilidad desde $105."
                : "La forma más inteligente y económica de eliminar puntos ciegos en conjuntos habitacionales, edificios, terrazas, portones secundarios y hogares en Ecuador: panel solar propio, baterías de alta capacidad y factura electrónica SRI sin mensualidades."}
            </p>

            {/* Trust Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="flex items-start gap-2.5 p-3 rounded-2xl bg-slate-900/75 border border-slate-800 text-xs text-slate-200">
                <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>
                  <strong>Visita técnica GRATIS</strong> en Quito (o atención Sector El Labrador)
                </span>
              </div>
              <div className="flex items-start gap-2.5 p-3 rounded-2xl bg-slate-900/75 border border-slate-800 text-xs text-slate-200">
                <BatteryCharging className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>
                  <strong>Anti-apagones:</strong> panel solar + hasta 4 baterías 18650 / 6700 mAh
                </span>
              </div>
              <div className="flex items-start gap-2.5 p-3 rounded-2xl bg-slate-900/75 border border-slate-800 text-xs text-slate-200">
                <ShieldCheck className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <span>
                  <strong>Cero mensualidades:</strong> grabación local MicroSD + envíos a 24 provincias
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#modelos-solares"
                className={`inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl font-black text-sm shadow-xl transition-all ${
                  isXmas
                    ? "bg-gradient-to-r from-amber-400 to-yellow-300 text-slate-950 hover:brightness-105 shadow-amber-500/25"
                    : "bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-emerald-500/25"
                }`}
              >
                Ver los 4 Kits & Precios
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#conjuntos-edificios"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-sm font-bold text-white transition-colors"
              >
                <Building2 className="w-4 h-4 text-cyan-400" />
                Uso en Conjuntos y Edificios
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div
              className={`relative rounded-3xl overflow-hidden border shadow-2xl ${
                isXmas ? "border-amber-500/40" : "border-slate-700/80"
              }`}
            >
              <img
                src={
                  isXmas
                    ? "/images/camaras-solares/hero-navidad-solar.jpg"
                    : "/images/camaras-solares/hero-conjuntos-solar.jpg"
                }
                alt={
                  isXmas
                    ? "Cámara solar navideña ATOMIC vigilando entrada de vivienda"
                    : "Cámara solar autónoma vigilando conjunto habitacional en Quito"
                }
                className="w-full h-72 sm:h-96 object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950 via-slate-950/90 to-transparent p-5">
                <p className="text-[11px] font-mono uppercase tracking-wider text-emerald-400 font-bold">
                  {isXmas
                    ? "CAMPAÑA NAVIDAD & FIN DE AÑO · ATOMIC ECUADOR"
                    : "ARQUITECTURA SIN CABLEADO ELÉCTRICO · QUITO & ECUADOR"}
                </p>
                <p className="text-sm font-bold text-white mt-1">
                  {isXmas
                    ? "Regala protección útil 24/7 o blinda tu conjunto antes del feriado."
                    : "Modelos Wi-Fi (Tapo / TuyaSmart) y 4G LTE con GPS (EZVIZ EB8) listos para envío o entrega."}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INTERACTIVE QUICK DECISION PICKER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <div className="rounded-3xl bg-slate-900/80 border border-slate-800 p-6 sm:p-8 shadow-xl space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-widest text-cyan-400 font-bold">
                SELECTOR RÁPIDO SIN TECNICISMOS
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-white mt-1">
                ¿Dónde vas a colocar la cámara? Toca tu escenario y te decimos cuál elegir
              </h2>
            </div>
            <span className="text-xs text-slate-400 shrink-0">
              Recomendación transparente ATOMIC
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {SCENARIO_BUTTONS.map((sc) => {
              const active = selectedScenario === sc.id;
              return (
                <button
                  key={sc.id}
                  type="button"
                  onClick={() => setSelectedScenario(sc.id)}
                  className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                    active
                      ? isXmas
                        ? "bg-red-950/60 border-amber-400 ring-2 ring-amber-400/20"
                        : "bg-emerald-950/50 border-emerald-400 ring-2 ring-emerald-400/20"
                      : "bg-slate-950/80 border-slate-800 hover:border-slate-600"
                  }`}
                >
                  <p className="text-xs font-black text-white leading-snug">{sc.label}</p>
                  <p className="text-[11px] text-slate-400 mt-1.5 leading-relaxed">{sc.summary}</p>
                </button>
              );
            })}
          </div>

          <div className="rounded-2xl bg-slate-950 border border-slate-800 p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <img
                src={recommendedCam.image}
                alt={recommendedCam.fullName}
                className="w-16 h-16 rounded-xl object-cover border border-slate-700 shrink-0"
              />
              <div>
                <p className="text-[11px] font-mono uppercase text-emerald-400 font-bold">
                  EQUIPO IDEAL PARA ESE PUNTO {recommendedCam.code ? `· CÓD: ${recommendedCam.code}` : ""}
                </p>
                <p className="text-base sm:text-lg font-black text-white">
                  {recommendedCam.fullName} —{" "}
                  <span className="text-amber-300">{recommendedCam.priceDisplay}</span>
                </p>
                <p className="text-xs text-slate-400 mt-0.5">{recommendedCam.tagline}</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2 shrink-0">
              <button
                type="button"
                onClick={() => handleSelectModelForForm(recommendedCam)}
                className="px-4 py-2.5 rounded-xl bg-white text-slate-950 hover:bg-slate-200 text-xs font-black transition-colors cursor-pointer"
              >
                Cotizar Este Kit
              </button>
              <a
                href={buildWhatsAppUrl(PRIMARY_WHATSAPP_E164, recommendedCam.waPrefill)}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-colors"
              >
                Pedir por WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* THE 4 MODELS SHOWCASE */}
      <section id="modelos-solares" className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-widest text-emerald-400 font-bold">
              PORTAFOLIO VERIFICADO ATOMIC
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-white mt-1">
              {isXmas
                ? "Las 4 Cámaras Solares Protagonistas de Esta Navidad"
                : "Las 4 Cámaras Solares Según Conectividad, Alcance y Presupuesto"}
            </h2>
          </div>
          <p className="text-xs text-slate-400 max-w-md">
            Algunos modelos mantienen entrega inmediata en Quito y otros llegan bajo pedido rápido sin espera larga.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {SOLAR_CAMERAS.map((cam) => (
            <article
              key={cam.id}
              className={`rounded-3xl border overflow-hidden flex flex-col justify-between shadow-2xl transition-all ${
                isXmas
                  ? "bg-[#120b10] border-amber-500/25 hover:border-amber-400/60"
                  : "bg-[#0c121e] border-slate-800 hover:border-cyan-500/50"
              }`}
            >
              <div>
                {/* Top visual */}
                <div className="grid grid-cols-1 sm:grid-cols-12 border-b border-slate-800/90">
                  <div className="sm:col-span-5 relative bg-slate-950 p-3 flex items-center justify-center">
                    <img
                      src={cam.image}
                      alt={cam.fullName}
                      className="w-full h-56 sm:h-full max-h-64 object-cover rounded-2xl border border-slate-800"
                    />
                    <span
                      className={`absolute top-5 left-5 px-2.5 py-1 rounded-full text-[10px] font-black uppercase shadow-lg ${
                        isXmas
                          ? "bg-red-600 text-white border border-amber-300/60"
                          : "bg-slate-950/90 text-cyan-300 border border-cyan-500/40"
                      }`}
                    >
                      {isXmas ? cam.christmasBadge : cam.highlightBadge}
                    </span>
                  </div>

                  <div className="sm:col-span-7 p-5 sm:p-6 flex flex-col justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-slate-900 border border-slate-700 text-[10px] font-bold text-slate-300">
                          {cam.id === "ezviz-eb8-4g-solar" ? (
                            <WifiOff className="w-3 h-3 text-cyan-400" />
                          ) : (
                            <Wifi className="w-3 h-3 text-emerald-400" />
                          )}
                          {cam.connectivityBadge}
                        </span>
                        {cam.code && (
                          <span className="text-[11px] font-mono font-bold text-amber-400">
                            CÓD: {cam.code}
                          </span>
                        )}
                      </div>

                      <h3 className="text-xl font-black text-white leading-tight">{cam.fullName}</h3>
                      <p className="text-xs sm:text-sm text-slate-300 mt-2 leading-relaxed">
                        {isXmas ? cam.christmasPitch : cam.tagline}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-slate-800/80 flex items-end justify-between gap-3">
                      <div>
                        <span className="text-[10px] font-mono uppercase text-slate-400 block">
                          Precio Referencial Campaña
                        </span>
                        <span
                          className={`text-2xl sm:text-3xl font-black ${
                            isXmas ? "text-amber-300" : "text-emerald-400"
                          }`}
                        >
                          {cam.priceDisplay}
                        </span>
                        <p className="text-[11px] text-slate-400 mt-0.5">{cam.priceClarification}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Specs + Everyday Translation */}
                <div className="p-5 sm:p-6 space-y-5">
                  <div>
                    <p className="text-[11px] font-mono uppercase tracking-wider text-slate-400 font-bold mb-2.5">
                      Ficha técnica verificada del equipo:
                    </p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {cam.specs.map((sp) => (
                        <li key={sp} className="flex items-start gap-2 text-xs text-slate-200">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                          <span>{sp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Tech to Everyday box */}
                  <div className="rounded-2xl bg-slate-950/80 border border-slate-800 p-4 space-y-2.5">
                    <p className="text-[11px] font-mono uppercase tracking-wider text-cyan-400 font-bold flex items-center gap-1.5">
                      <HelpCircle className="w-3.5 h-3.5" />
                      En palabras simples (cómo te sirve en el día a día):
                    </p>
                    {cam.techToEveryday.map((item) => (
                      <div key={item.techTerm} className="text-xs leading-relaxed">
                        <span className="font-bold text-white">{item.techTerm}:</span>{" "}
                        <span className="text-slate-300">{item.everydayMeaning}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card CTAs */}
              <div className="px-5 sm:px-6 pb-5 pt-2 flex flex-wrap gap-2.5">
                <a
                  href={buildWhatsAppUrl(PRIMARY_WHATSAPP_E164, cam.waPrefill)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 min-w-[180px] py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 transition-colors shadow-lg shadow-emerald-600/20"
                >
                  <MessageCircle className="w-4 h-4" />
                  Cotizar & Consultar Stock
                </a>
                <button
                  type="button"
                  onClick={() => handleSelectModelForForm(cam)}
                  className="py-3 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-white text-xs font-bold transition-colors cursor-pointer"
                >
                  Agendar Visita / Proforma
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* SECTION: CONJUNTOS & EDIFICIOS */}
      <section
        id="conjuntos-edificios"
        className="py-14 border-y border-slate-800/80 bg-gradient-to-b from-slate-950/90 to-[#080e1a]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/15 border border-cyan-500/35 text-cyan-300 text-xs font-black uppercase tracking-wider">
                <Building2 className="w-3.5 h-3.5" />
                Conjuntos Habitacionales, Condominios & Edificios
              </span>
              <h2 className="text-2xl sm:text-4xl font-black text-white leading-tight">
                Cómo Blindar Tu Conjunto o Edificio Sin Romper Adoquines ni Pagar Ductería Costosa
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                En edificios y urbanizaciones de Ecuador el problema rara vez es la garita principal:
                el dolor de cabeza está en el{" "}
                <strong className="text-white">
                  portón secundario sin internet, los parqueaderos de visitas, el cuarto de bombas y las terrazas
                </strong>
                . Combinar kits solares Wi-Fi donde llega señal con una cámara 4G LTE donde no llega el router elimina los puntos ciegos en 1 día y se entrega con factura electrónica SRI al RUC del condominio.
              </p>
            </div>

            <div className="lg:col-span-5 rounded-3xl overflow-hidden border border-slate-700/80 bg-slate-900 shadow-2xl">
              <img
                src="/images/camaras-solares/blog-arquitectura-conjuntos.jpg"
                alt="Mapa de cobertura por zonas en conjuntos y edificios"
                className="w-full h-56 object-cover"
              />
              <div className="p-4 text-xs text-slate-300">
                <strong className="text-emerald-400">Tip de Comité:</strong> En Quito enviamos un técnico{" "}
                <strong className="text-white">SIN COSTO de visita</strong> para medir cobertura Wi-Fi/4G, altura e insolación antes de presentar tu proforma en asamblea.
              </div>
            </div>
          </div>

          {/* Zone Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {CONJUNTOS_EDIFICIOS_PLAYBOOK.map((zone) => (
              <div
                key={zone.id}
                className="rounded-2xl bg-[#0c1322] border border-slate-800 p-5 sm:p-6 space-y-3"
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-base sm:text-lg font-black text-white">{zone.zone}</h3>
                  <Layers className="w-5 h-5 text-cyan-400 shrink-0" />
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  <strong className="text-slate-200">El reto diario:</strong> {zone.challenge}
                </p>
                <div className="p-3 rounded-xl bg-emerald-950/35 border border-emerald-500/30">
                  <p className="text-[11px] font-mono font-bold uppercase text-emerald-400">
                    Solución recomendada:
                  </p>
                  <p className="text-sm font-bold text-white mt-0.5">{zone.recommendedModel}</p>
                  <p className="text-xs text-slate-300 mt-1">{zone.whyItWorks}</p>
                </div>
                <p className="text-[11px] text-cyan-300 leading-relaxed">
                  💡 <strong>Tip práctico de montaje:</strong> {zone.installationTip}
                </p>
              </div>
            ))}
          </div>

          {isXmas && (
            <div className="rounded-3xl bg-gradient-to-r from-red-950/70 via-[#1b0b12] to-emerald-950/50 border border-amber-400/40 p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="space-y-2 max-w-2xl">
                <span className="text-[11px] font-mono font-bold uppercase text-amber-300">
                  🎄 EXTRA NAVIDAD Y FERIADOS EN EDIFICIOS Y CASAS
                </span>
                <h3 className="text-xl sm:text-2xl font-black text-white">
                  ¿Sales de viaje en Navidad o Fin de Año? Que nadie entre a ciegas
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Con las alertas de movimiento humano en vivo, el reflector de 30s (Kit Tuya $135) o la sirena + luz estroboscópica (EZVIZ EB8 4G $255+IVA), verificas entregas de paquetes desde otra ciudad y ahuyentas intrusos al instante aunque el guardián esté haciendo ronda en otro bloque.
                </p>
              </div>
              <a
                href={buildWhatsAppUrl(
                  HUMAN_WHATSAPP_E164,
                  "Hola ATOMIC! Queremos cotizar un paquete navideño de cámaras solares para nuestro conjunto/casa."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs uppercase tracking-wider shrink-0 transition-colors"
              >
                Cotizar Paquete Navideño →
              </a>
            </div>
          )}
        </div>
      </section>

      {/* TECH TO EVERYDAY BRIDGE SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14 space-y-6">
        <div className="text-center max-w-3xl mx-auto space-y-2">
          <span className="text-[11px] font-mono uppercase tracking-widest text-amber-400 font-bold">
            DEL MUNDO TÉCNICO AL MUNDO COLOQUIAL
          </span>
          <h2 className="text-2xl sm:text-4xl font-black text-white">
            Entiende Exactamente Qué Estás Comprando en Español Claro
          </h2>
          <p className="text-sm text-slate-400">
            Haz clic en cada concepto técnico para ver su significado cotidiano y un ejemplo real en casa o condominio.
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-3">
          {TECH_TO_EVERYDAY_GLOSSARY.map((item) => {
            const isOpen = openGlossaryId === item.id;
            return (
              <div
                key={item.id}
                className="rounded-2xl bg-[#0c121e] border border-slate-800 overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenGlossaryId(isOpen ? "" : item.id)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 hover:bg-slate-900/60 transition-colors cursor-pointer"
                >
                  <div>
                    <span className="text-[10px] font-mono uppercase text-cyan-400 font-bold block">
                      {item.foundIn}
                    </span>
                    <span className="text-sm sm:text-base font-black text-white">
                      {item.techTerm} →{" "}
                      <span className="text-emerald-400 font-bold">{item.everydayTitle}</span>
                    </span>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-slate-400 shrink-0 transition-transform ${
                      isOpen ? "rotate-180 text-emerald-400" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 pt-2 border-t border-slate-800/70 space-y-3 text-xs sm:text-sm text-slate-300 leading-relaxed">
                    <p>{item.everydayExplanation}</p>
                    <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-200">
                      <strong className="text-amber-300">Ejemplo real en conjunto/casa:</strong>{" "}
                      {item.condoExample}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* COMPARISON TABLE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-14 space-y-5">
        <h2 className="text-xl sm:text-3xl font-black text-white text-center">
          Tabla Comparativa Directa de Decisión
        </h2>
        <div className="overflow-x-auto rounded-2xl border border-slate-800 bg-[#0b101b]">
          <table className="w-full text-left text-xs sm:text-sm text-slate-300 border-collapse">
            <thead>
              <tr className="bg-slate-900/90 border-b border-slate-800 text-[11px] uppercase tracking-wider text-slate-400">
                <th className="py-4 px-4">Modelo</th>
                <th className="py-4 px-4">Conexión</th>
                <th className="py-4 px-4">Resolución & Movimiento</th>
                <th className="py-4 px-4">Noche / Disuasión</th>
                <th className="py-4 px-4">Batería / Protección</th>
                <th className="py-4 px-4">Precio</th>
                <th className="py-4 px-4 text-center">Cotizar</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80">
              <tr className="hover:bg-slate-900/40">
                <td className="py-4 px-4 font-bold text-white">Tapo Solar Fija</td>
                <td className="py-4 px-4">Wi-Fi 100% Inalámbrica</td>
                <td className="py-4 px-4">Fija puntual</td>
                <td className="py-4 px-4">Visión Nocturna</td>
                <td className="py-4 px-4">Carga Solar Exterior</td>
                <td className="py-4 px-4 font-black text-emerald-400">$105</td>
                <td className="py-4 px-4 text-center">
                  <button
                    type="button"
                    onClick={() => handleSelectModelForForm(SOLAR_CAMERAS[0])}
                    className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs cursor-pointer"
                  >
                    Elegir
                  </button>
                </td>
              </tr>
              <tr className="hover:bg-slate-900/40">
                <td className="py-4 px-4 font-bold text-white">
                  Tapo C610 Kit <span className="text-[10px] font-mono text-amber-400">(Cód. 10141)</span>
                </td>
                <td className="py-4 px-4">Wi-Fi + Panel Tapo A201</td>
                <td className="py-4 px-4">2K 3MP • Seguimiento 360°</td>
                <td className="py-4 px-4">Visión Nocturna a Color</td>
                <td className="py-4 px-4">6700 mAh • IP65</td>
                <td className="py-4 px-4 font-black text-emerald-400">$110</td>
                <td className="py-4 px-4 text-center">
                  <button
                    type="button"
                    onClick={() => handleSelectModelForForm(SOLAR_CAMERAS[1])}
                    className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs cursor-pointer"
                  >
                    Elegir
                  </button>
                </td>
              </tr>
              <tr className="hover:bg-slate-900/40">
                <td className="py-4 px-4 font-bold text-white">Kit TuyaSmart PTZ</td>
                <td className="py-4 px-4">Wi-Fi App TuyaSmart / SmartLife</td>
                <td className="py-4 px-4">2MP PTZ (355° / 90°)</td>
                <td className="py-4 px-4">30m Color/IR + Luces 30s + Voz</td>
                <td className="py-4 px-4">4x 18650 (2600 mAh) + SD 128GB</td>
                <td className="py-4 px-4 font-black text-emerald-400">$135</td>
                <td className="py-4 px-4 text-center">
                  <button
                    type="button"
                    onClick={() => handleSelectModelForForm(SOLAR_CAMERAS[2])}
                    className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs cursor-pointer"
                  >
                    Elegir
                  </button>
                </td>
              </tr>
              <tr className="hover:bg-slate-900/40">
                <td className="py-4 px-4 font-bold text-white">
                  EZVIZ EB8 4G + Solar{" "}
                  <span className="text-[10px] font-mono text-cyan-400">(Cód. 12996)</span>
                </td>
                <td className="py-4 px-4 text-cyan-300 font-semibold">4G LTE (Sin Wi-Fi) + GPS</td>
                <td className="py-4 px-4">2K • Panorámica 360°</td>
                <td className="py-4 px-4">Color 15m + Sirena + Estrobo</td>
                <td className="py-4 px-4">Panel Solar EZVIZ Tipo-C</td>
                <td className="py-4 px-4 font-black text-amber-300">$255.00 + IVA</td>
                <td className="py-4 px-4 text-center">
                  <button
                    type="button"
                    onClick={() => handleSelectModelForForm(SOLAR_CAMERAS[3])}
                    className="px-3 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs cursor-pointer"
                  >
                    Elegir
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* LEAD CAPTURE + QUITO VISIT PROCESS */}
      <section
        id="cotizar-form"
        className="max-w-7xl mx-auto px-4 sm:px-6 pb-16"
      >
        <div className="rounded-3xl bg-slate-900/90 border border-slate-800 p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start shadow-2xl">
          <div className="lg:col-span-6 space-y-5">
            <span className="text-[11px] font-mono uppercase tracking-widest text-emerald-400 font-bold">
              ASISTENCIA REAL DESDE QUITO A LAS 24 PROVINCIAS
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-white leading-tight">
              ¿Te ayudamos a elegir o agendamos revisión presencial gratis en Quito?
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              Explícanos dónde quieres instalar (casa, conjunto o edificio), tu sector y cuántas cámaras necesitas. Te confirmamos al instante disponibilidad inmediata o bajo pedido rápido, y si estás en Quito vamos sin costo a revisar señal Wi-Fi/4G e insolación.
            </p>

            <div className="space-y-3 text-xs text-slate-200">
              <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-slate-950 border border-slate-800">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white block">Matriz Quito Norte (Sector El Labrador)</strong>
                  Av. Galo Plaza Lasso y El Labrador • Atención y pruebas con cita previa.
                </div>
              </div>
              <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-slate-950 border border-slate-800">
                <Phone className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white block">Canales Directos Oficiales</strong>
                  Bot / CRM: +593 96 322 6319 · Asesoramiento Humano: +593 96 904 3453
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            {submitted ? (
              <div className="p-8 rounded-2xl bg-emerald-950/40 border border-emerald-500/40 text-center space-y-3">
                <Check className="w-12 h-12 text-emerald-400 mx-auto" />
                <h3 className="text-xl font-black text-white">¡Solicitud Registrada en CRM!</h3>
                <p className="text-xs sm:text-sm text-slate-300">
                  Recibimos tu interés en <strong>{selectedModelName}</strong> para <strong>{city}</strong>. Un asesor técnico de ATOMIC te escribirá enseguida. Si prefieres respuesta inmediata ahora mismo:
                </p>
                <a
                  href={buildWhatsAppUrl(
                    PRIMARY_WHATSAPP_E164,
                    `Hola ATOMIC! Acabo de dejar mi solicitud para ${selectedModelName} en ${city}. Mi nombre es ${name}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-500 text-slate-950 font-black text-xs uppercase"
                >
                  <MessageCircle className="w-4 h-4" />
                  Abrir Chat Directo WhatsApp
                </a>
              </div>
            ) : (
              <form onSubmit={handleSubmitLead} className="space-y-4">
                <div>
                  <label className="block text-[11px] font-bold uppercase text-slate-400 mb-1">
                    Equipo de interés
                  </label>
                  <select
                    value={selectedModelName}
                    onChange={(e) => setSelectedModelName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-xs sm:text-sm text-white focus:outline-none focus:border-emerald-400"
                  >
                    {SOLAR_CAMERAS.map((c) => {
                      const label = `${c.shortName} (${c.priceDisplay}${c.code ? ` · Cód. ${c.code}` : ""})`;
                      return (
                        <option key={c.id} value={label}>
                          {label}
                        </option>
                      );
                    })}
                    <option value="Proyecto Varios Equipos para Conjunto / Edificio">
                      Proyecto Varios Equipos para Conjunto / Edificio
                    </option>
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold uppercase text-slate-400 mb-1">
                      Nombre / Conjunto / Edificio
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Ej. Edificio Mirador / Carlos M."
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-xs sm:text-sm text-white focus:outline-none focus:border-emerald-400"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold uppercase text-slate-400 mb-1">
                      WhatsApp de contacto
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Ej. 099 123 4567"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-xs sm:text-sm text-white focus:outline-none focus:border-emerald-400"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold uppercase text-slate-400 mb-1">
                      Correo para proforma SRI
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="administracion@conjunto.com"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-xs sm:text-sm text-white focus:outline-none focus:border-emerald-400"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold uppercase text-slate-400 mb-1">
                      Ciudad / Sector
                    </label>
                    <input
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="Quito Norte / Cumbayá / Guayaquil"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-xs sm:text-sm text-white focus:outline-none focus:border-emerald-400"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase text-slate-400 mb-1">
                    Cuéntanos qué quieres vigilar (opcional)
                  </label>
                  <textarea
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Ej. Un portón sin Wi-Fi + dos parqueaderos internos en conjunto de 18 casas..."
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs sm:text-sm text-white focus:outline-none focus:border-emerald-400"
                  />
                </div>

                {submitError && (
                  <p className="text-xs text-rose-400 bg-rose-950/40 border border-rose-500/30 p-2.5 rounded-xl">
                    {submitError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3.5 px-5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-2 transition-colors disabled:opacity-60 cursor-pointer"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Registrando solicitud...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      Solicitar Cotización / Visita Gratis Quito
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* INDEXED CROSS-ECOSYSTEM FOOTER (BLOG + NEWSLETTER + SEGURIDAD PRESENTATION) */}
      <footer className="border-t border-slate-800 bg-[#04070d] py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h3 className="text-base font-black text-white">
                Ecosistema Indexado en ATOMIC Seguridad
              </h3>
              <p className="text-xs text-slate-400">
                Explora las guías educativas del Blog, los despachos cortos de Newsletter y la presentación completa de Seguridad.
              </p>
            </div>
            <Link
              href="/presentaciones/seguridad"
              className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold transition-colors"
            >
              Volver a Presentación Seguridad →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-2">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase text-blue-400">
                <BookOpen className="w-3.5 h-3.5" /> Artículos Relacionados en #BLOG
              </span>
              <div className="space-y-1.5">
                {SOLAR_BLOG_ARTICLES.map((art) => (
                  <Link
                    key={art.slug}
                    href={`/web/blogs/${art.slug}`}
                    className="block text-xs font-semibold text-slate-200 hover:text-blue-300 transition-colors"
                  >
                    → {art.title}
                  </Link>
                ))}
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-2">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase text-emerald-400">
                <Mail className="w-3.5 h-3.5" /> Ediciones Relacionadas en #NEWSLETTER
              </span>
              <div className="space-y-1.5">
                {SOLAR_NEWSLETTER_EDITIONS.map((ed) => (
                  <Link
                    key={ed.slug}
                    href={`/web/newsletter/${ed.slug}`}
                    className="block text-xs font-semibold text-slate-200 hover:text-emerald-300 transition-colors"
                  >
                    → {ed.issueNumber}: {ed.title}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
