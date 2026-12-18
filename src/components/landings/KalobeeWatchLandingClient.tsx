"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ShoppingCart,
  MessageCircle,
  Sparkles,
  Gift,
  Watch,
  BatteryCharging,
  Bluetooth,
  Wifi,
  Bot,
  BellRing,
  AlarmClock,
  Camera,
  Users,
  Calculator,
  Smartphone,
  ShieldCheck,
  CheckCircle2,
  Truck,
  HeartPulse,
  CreditCard,
  Layers,
  Play,
  ChevronDown,
  Send,
  Loader2,
  Check,
  Award,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { buildWhatsAppUrl, HUMAN_WHATSAPP_E164, PRIMARY_WHATSAPP_E164 } from "@/lib/contacts";

const KALOBEE_PRODUCT_ID = "cmxsgbunx0001a1mx6joome8v";
const KALOBEE_PRICE = 42.0;

type CaseColorId = "plateado" | "negro";
type StrapTypeId = "acero" | "cuero" | "silicona";

interface StrapPreset {
  id: StrapTypeId;
  label: string;
  material: string;
  occasion: string;
  badge: string;
  description: string;
  images: Record<CaseColorId, string>;
}

const STRAP_PRESETS: StrapPreset[] = [
  {
    id: "acero",
    label: "Acero Inoxidable (Eslabones)",
    material: "Acero metálico cepillado con broche de seguridad",
    occasion: "Cenas navideñas, oficina, gerencia y eventos formales",
    badge: "Elegancia Ejecutiva",
    description:
      "Convierte el reloj en un cronógrafo clásico de vestir en segundos con pasadores de liberación rápida.",
    images: {
      plateado: "/images/kalobee-watch-4-pro/strap-plateado-acero.jpg",
      negro: "/images/kalobee-watch-4-pro/strap-negro-acero.jpg",
    },
  },
  {
    id: "cuero",
    label: "Cuero Clásico Con Costuras",
    material: "Cuero texturizado suave con hebilla metálica",
    occasion: "Look smart-casual, reuniones de fin de año y salidas",
    badge: "Clásico Atemporal",
    description:
      "Liviana y cómoda para jornadas largas; luce sobria con camisa formal, blazer o chompa navideña.",
    images: {
      plateado: "/images/kalobee-watch-4-pro/strap-plateado-cuero.jpg",
      negro: "/images/kalobee-watch-4-pro/strap-negro-cuero.jpg",
    },
  },
  {
    id: "silicona",
    label: "Silicona Deportiva Confort",
    material: "Fluoroelastómero flexible resistente al sudor y agua",
    occasion: "Gimnasio, trote matutino, ciclismo y uso diario 24/7",
    badge: "Deporte & Resistencia",
    description:
      "Lavable, respirable e ideal para el día a día y entrenamiento sin preocuparte por lluvia o transpiración.",
    images: {
      plateado: "/images/kalobee-watch-4-pro/strap-plateado-silicona.jpg",
      negro: "/images/kalobee-watch-4-pro/kalobee-muneca-uso.jpg",
    },
  },
];

const FEATURE_MODULES = [
  {
    icon: Bot,
    title: "Asistente con Inteligencia Artificial",
    tag: "Voice & IA Assistant",
    desc: "Activa el asistente por voz desde tu muñeca para consultas rápidas, comandos diarios y asistencia inteligente manos libres enlazado a tu smartphone.",
  },
  {
    icon: Bluetooth,
    title: "Bluetooth Llamadas & Contactos",
    tag: "BT Call + Agenda",
    desc: "Contesta o marca llamadas directo desde el altavoz y micrófono del reloj mientras conduces o trabajas, con acceso a tus contactos sincronizados.",
  },
  {
    icon: Wifi,
    title: "Sincronización Bluetooth + Smart App Wi-Fi/Datos",
    tag: "Conectividad Continua",
    desc: "Enlace Bluetooth de bajo consumo con sincronización inteligente vía App móvil (usando Wi-Fi o datos de tu teléfono) para clima, notificaciones, alertas IA y esfera personalizada.",
  },
  {
    icon: BellRing,
    title: "Recordatorios Inteligentes en Muñeca",
    tag: "Information Reminder",
    desc: "Tal como ves en el video real: recordatorios visuales de hidratación, mensajes de WhatsApp, llamadas entrantes, sedentarismo y agenda sin sacar el celular.",
  },
  {
    icon: AlarmClock,
    title: "Alarmas, Temporizadores & Cronómetro",
    tag: "Control de Tiempo",
    desc: "Configura despertadores silenciosos por vibración en la muñeca, temporizadores de entrenamiento y alarmas diarias independientes.",
  },
  {
    icon: Camera,
    title: "Control Remoto de Cámara",
    tag: "Disparador Remoto",
    desc: "Apoya tu celular en la cena de Navidad o paseo familiar y dispara fotos o selfies a distancia con un toque en tu reloj.",
  },
  {
    icon: Calculator,
    title: "Calculadora Integrada",
    tag: "Productividad Rápida",
    desc: "Haz cuentas rápidas de compras, descuentos o presupuestos directo en tu pantalla curva Super AMOLED sin abrir el teléfono.",
  },
  {
    icon: CreditCard,
    title: "NFC Multifuncional & Billetera QR",
    tag: "NFC + Wallet Function",
    desc: "Lleva códigos QR compartibles (redes, pagos o contacto) y funciones NFC multifuncionales para accesos compatibles directamente en la muñeca.",
  },
  {
    icon: BatteryCharging,
    title: "Batería de Larga Duración + Carga Inalámbrica",
    tag: "Wireless Charging",
    desc: "Autonomía pensada para aguantar varios días de uso continuo con carga magnética inalámbrica sin pines que se sulfaten.",
  },
  {
    icon: HeartPulse,
    title: "Salud 24/7 & Modos Deportivos",
    tag: "Health + Sport Mode",
    desc: "Mide ritmo cardíaco (BPM), pasos diarios, distancia recorrida (km), calorías quemadas (kcal) y métricas por deporte en tiempo real.",
  },
];

const GALLERY_PHOTOS = [
  {
    src: "/images/kalobee-watch-4-pro/kalobee-navidad-regalo-42.jpg",
    title: "Afiche Oficial Navidad — $42 a Domicilio",
    caption: "Promoción navideña $42 con batería de larga duración, garantía de 2 años y envíos a todo Ecuador.",
  },
  {
    src: "/images/kalobee-watch-4-pro/kalobee-navidad-plateado-42.jpg",
    title: "Versión Plateado Navideño — Sólo $42",
    caption: "Construcción metálica, notificaciones y llamadas, ritmo cardíaco y resistente al agua.",
  },
  {
    src: "/images/kalobee-watch-4-pro/kalobee-colores-zf1319.jpg",
    title: "Colores Disponibles (1. Plateado · 2. Negro)",
    caption: "Código ZF-1319 • Incluye cargador magnético inalámbrico USB y juego completo de correas.",
  },
  {
    src: "/images/kalobee-watch-4-pro/kalobee-box-3-correas.jpg",
    title: "Unboxing Oficial: Watch 4 PRO + 3 Correas",
    caption: "Modelo SK38 con 3 pares de correas intercambiables en caja de presentación premium.",
  },
  {
    src: "/images/kalobee-watch-4-pro/kalobee-muneca-uso.jpg",
    title: "Uso Real en Muñeca (Precios Ya Incluyen IVA)",
    caption: "Pantalla Super AMOLED curva de alto brillo con cristal protector y corona metálica giratoria.",
  },
  {
    src: "/images/kalobee-watch-4-pro/kalobee-funciones-caja.jpg",
    title: "Iconos Oficiales en Empaque Kalobee",
    caption: "Health Monitoring, Wallet, Wireless Charging, Sport Mode, Voice Assistant, BT Call, NFC, Reminder y Always-On.",
  },
  {
    src: "/images/kalobee-watch-4-pro/kalobee-caja-frontal-sk38.jpg",
    title: "Caja Original Sellada Kalobee America",
    caption: "Kalobee America Watch 4 PRO • Super AMOLED • Curved Glass • Model SK38 with 3 Pairs Strap.",
  },
];

const FAQS = [
  {
    q: "¿Cuánto dura realmente la batería y cómo se carga?",
    a: "Está diseñado con batería de alta duración optimizada para el panel Super AMOLED (varios días de uso mixto según brillo, llamadas Bluetooth y monitoreo continuo). Además incluye su cargador magnético inalámbrico USB: solo lo apoyas atrás sin forzar cables ni pines.",
  },
  {
    q: "¿El precio de $42 ya incluye IVA y las 3 correas?",
    a: "Sí. Los $42.00 YA incluyen IVA con factura electrónica autorizada SRI, garantía escrita de 2 años con ATOMIC Ecuador y la caja completa con sus 3 correas (acero inoxidable, tipo cuero y silicona deportiva) + cargador inalámbrico.",
  },
  {
    q: "¿Cómo funcionan Bluetooth, Wi-Fi/App y el Asistente IA desde el reloj?",
    a: "El reloj se enlaza directamente por Bluetooth a tu smartphone (Android o iPhone) para llamadas, agenda de contactos, cámara remota y audio, mientras la app oficial utiliza la conexión Wi-Fi o datos móviles de tu celular para alimentar consultas del asistente de voz con Inteligencia Artificial, clima, notificaciones WhatsApp y personalización de carátulas.",
  },
  {
    q: "¿Puedo manejar recordatorios, alarmas, contactos y calculadora sin sacar el teléfono?",
    a: "Sí. Desde el menú del reloj accedes directo a tu calculadora integrada, alarmas con vibración, recordatorios programables (como tomar agua o citas), lista de contactos favoritos y disparador de cámara del celular.",
  },
  {
    q: "¿Qué colores hay y cómo pido envío a domicilio en Quito o provincia?",
    a: "Disponible en 1. Plateado y 2. Negro (Código ZF-1319). En Quito puedes retirar/probar con cita en nuestra matriz Sector El Labrador (Av. Galo Plaza Lasso) o recibir entrega a domicilio el mismo día, y despachamos por Servientrega asegurado a las 24 provincias de Ecuador.",
  },
];

export default function KalobeeWatchLandingClient() {
  const { addToCart, totalItems } = useCart();

  const [selectedColor, setSelectedColor] = useState<CaseColorId>("plateado");
  const [selectedStrap, setSelectedStrap] = useState<StrapTypeId>("acero");
  const [activePhotoIndex, setActivePhotoIndex] = useState<number>(0);
  const [addedFeedback, setAddedFeedback] = useState<boolean>(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Form state
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("Quito (Entrega a Domicilio / Retiro El Labrador)");
  const [quantity, setQuantity] = useState<number>(1);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const activeStrapObj = STRAP_PRESETS.find((s) => s.id === selectedStrap) || STRAP_PRESETS[0];
  const activeVisualizerImage = activeStrapObj.images[selectedColor];
  const selectedColorLabel = selectedColor === "plateado" ? "1. Plateado Metálico" : "2. Negro Mate";

  const handleAddWatchToCart = () => {
    addToCart({
      id: KALOBEE_PRODUCT_ID,
      name: `Kalobee Watch 4 PRO (SK38 · ${selectedColorLabel} + 3 Correas)`,
      price: KALOBEE_PRICE,
      quantity: 1,
      image: activeVisualizerImage,
    });
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 2600);
  };

  const handleSubmitOrderLead = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    if (!name.trim() || !phone.trim() || !email.trim()) {
      setSubmitError("Ingresa tu nombre, número de WhatsApp y correo para registrar tu pedido.");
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
          source: "LANDING_NAVIDAD_KALOBEE_WATCH_4_PRO",
          requirement: `Pedido Kalobee Watch 4 PRO (CÓD: ZF-1319 / SK38) x${quantity} | Color: ${selectedColorLabel} | Correa preferida al probar: ${activeStrapObj.label} | Promo Navidad $42.00 IVA incluido.`,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || "No pudimos registrar tu pedido.");
      }
      setSubmitted(true);
    } catch (err: any) {
      setSubmitError(err?.message || "Error al enviar. Contáctanos directo por WhatsApp.");
    } finally {
      setSubmitting(false);
    }
  };

  const waOrderText = `Hola ATOMIC! Quiero pedir el Smartwatch Kalobee Watch 4 PRO (Cód. ZF-1319 · SK38) en promo Navidad de $42.00 (IVA incluido) en color ${selectedColorLabel} con sus 3 correas.`;

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#170509] via-[#090c14] to-[#050810] text-slate-100 selection:bg-amber-400 selection:text-slate-950">
      {/* TOP FESTIVE STICKY HEADER */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-[#19060b]/90 border-b border-amber-500/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex items-center gap-2">
            <Link
              href="/web"
              className="px-3 py-1.5 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-slate-700 text-xs font-bold text-slate-200 transition-colors"
            >
              ← Tienda ATOMIC
            </Link>
            <Link
              href={`/web/product/${KALOBEE_PRODUCT_ID}`}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-400/40 text-xs font-bold text-amber-200 transition-colors"
            >
              Ficha Oficial en Tienda
            </Link>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/web/cart"
              className="relative inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-bold text-white transition-colors"
            >
              <ShoppingCart className="w-3.5 h-3.5 text-amber-300" />
              <span>Carrito</span>
              {totalItems > 0 && (
                <span className="px-1.5 py-0.5 rounded-full bg-amber-400 text-slate-950 text-[10px] font-black leading-none">
                  {totalItems}
                </span>
              )}
            </Link>
            <a
              href={buildWhatsAppUrl(HUMAN_WHATSAPP_E164, waOrderText)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-black transition-colors shadow-lg shadow-emerald-600/30"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              096 904 3453
            </a>
          </div>
        </div>
      </header>

      {/* HERO CHRISTMAS PROMOTION */}
      <section className="relative overflow-hidden border-b border-amber-500/20">
        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_top_right,_rgba(220,38,38,0.28),_transparent_55%),radial-gradient(ellipse_at_bottom_left,_rgba(16,185,129,0.16),_transparent_55%)]" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 lg:py-16 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-red-600/25 border border-amber-400/60 text-amber-200 text-xs font-black uppercase tracking-wider">
                <Gift className="w-3.5 h-3.5 text-amber-300" />
                Promoción Navideña Oficial • Cód: ZF-1319 (SK38)
              </span>
              <span className="px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/40 text-emerald-300 text-[11px] font-bold">
                Precios YA Incluyen IVA · Garantía 2 Años
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-black text-white leading-[1.06] tracking-tight">
              Kalobee Watch 4 PRO:{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-yellow-200 to-emerald-300">
                Super AMOLED + 3 Correas + Alta Duración
              </span>{" "}
              por Sólo $42
            </h1>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
              El regalo estrella de esta Navidad en Ecuador: cuerpo con{" "}
              <strong className="text-white">construcción metálica</strong>, pantalla curva{" "}
              <strong className="text-white">Super AMOLED Always-On</strong>,{" "}
              <strong className="text-amber-300">batería de larga duración</strong> con carga inalámbrica,{" "}
              <strong className="text-white">3 correas intercambiables incluidas</strong> (Acero + Cuero + Silicona), llamadas Bluetooth, asistente con IA, calculadora, alarmas, cámara remota, NFC y mucho más.
            </p>

            {/* Key Value Pills */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              <div className="p-3 rounded-2xl bg-slate-950/80 border border-amber-500/25 text-center">
                <p className="text-xl sm:text-2xl font-black text-amber-300">$42.00</p>
                <p className="text-[10px] text-slate-300 uppercase font-bold">IVA Incluido</p>
              </div>
              <div className="p-3 rounded-2xl bg-slate-950/80 border border-emerald-500/25 text-center">
                <p className="text-xl sm:text-2xl font-black text-emerald-400">3 Pares</p>
                <p className="text-[10px] text-slate-300 uppercase font-bold">Correas Incluidas</p>
              </div>
              <div className="p-3 rounded-2xl bg-slate-950/80 border border-cyan-500/25 text-center">
                <p className="text-xl sm:text-2xl font-black text-cyan-300">2 Años</p>
                <p className="text-[10px] text-slate-300 uppercase font-bold">Garantía Escrita</p>
              </div>
              <div className="p-3 rounded-2xl bg-slate-950/80 border border-rose-500/25 text-center">
                <p className="text-xl sm:text-2xl font-black text-rose-300">Larga</p>
                <p className="text-[10px] text-slate-300 uppercase font-bold">Duración Batería</p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={handleAddWatchToCart}
                className={`inline-flex items-center gap-2 px-6 py-4 rounded-2xl font-black text-sm shadow-xl transition-all cursor-pointer ${
                  addedFeedback
                    ? "bg-emerald-500 text-slate-950"
                    : "bg-gradient-to-r from-amber-400 to-yellow-300 text-slate-950 hover:brightness-105 shadow-amber-500/25"
                }`}
              >
                {addedFeedback ? <Check className="w-4 h-4" /> : <ShoppingCart className="w-4 h-4" />}
                {addedFeedback ? "¡Agregado al Carrito! ($42.00)" : "Agregar al Carrito • $42.00"}
              </button>

              <a
                href={buildWhatsAppUrl(HUMAN_WHATSAPP_E164, waOrderText)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-4 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-sm transition-colors shadow-lg shadow-emerald-600/25"
              >
                <MessageCircle className="w-4 h-4" />
                Pedir por WhatsApp
              </a>

              <a
                href="#visualizador-correas"
                className="inline-flex items-center gap-2 px-5 py-4 rounded-2xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-white font-bold text-sm transition-colors"
              >
                <Watch className="w-4 h-4 text-amber-300" />
                Probar Correas
              </a>
            </div>
          </div>

          {/* Right Festive Hero Showcase */}
          <div className="lg:col-span-5 space-y-3">
            <div className="relative rounded-3xl overflow-hidden border-2 border-amber-400/45 shadow-2xl bg-slate-950">
              <img
                src={GALLERY_PHOTOS[activePhotoIndex].src}
                alt={GALLERY_PHOTOS[activePhotoIndex].title}
                className="w-full h-80 sm:h-[420px] object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/80 to-transparent p-4">
                <p className="text-[11px] font-mono uppercase text-amber-300 font-bold">
                  {GALLERY_PHOTOS[activePhotoIndex].title}
                </p>
                <p className="text-xs text-slate-200 mt-0.5">
                  {GALLERY_PHOTOS[activePhotoIndex].caption}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-7 gap-1.5">
              {GALLERY_PHOTOS.map((g, idx) => (
                <button
                  key={g.src}
                  type="button"
                  onClick={() => setActivePhotoIndex(idx)}
                  className={`rounded-lg overflow-hidden border transition-all cursor-pointer ${
                    activePhotoIndex === idx
                      ? "border-amber-400 ring-2 ring-amber-400/40 scale-105"
                      : "border-slate-800 opacity-70 hover:opacity-100"
                  }`}
                >
                  <img src={g.src} alt={g.title} className="w-full h-11 object-cover" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 1: LIVE INTERACTIVE STRAP & CASE COLOR VISUALIZER */}
      <section id="visualizador-correas" className="max-w-7xl mx-auto px-4 sm:px-6 py-14 space-y-8">
        <div className="text-center max-w-3xl mx-auto space-y-2">
          <span className="text-[11px] font-mono uppercase tracking-widest text-amber-300 font-bold">
            VISUALIZADOR INTERACTIVO EN VIVO • 3 PARES DE CORREAS INCLUIDAS
          </span>
          <h2 className="text-2xl sm:text-4xl font-black text-white">
            Un Solo Reloj, Tres Estilos Distintos en Segundos
          </h2>
          <p className="text-sm text-slate-300">
            Elige entre caja <strong className="text-white">Plateada</strong> o{" "}
            <strong className="text-white">Negra</strong> (Cód. ZF-1319) y visualiza cómo luce con cada una de las 3 correas que vienen incluidas en la caja sin costo adicional.
          </p>
        </div>

        <div className="rounded-3xl bg-[#0e121d] border border-amber-500/25 p-5 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-2xl">
          {/* Interactive Preview Image */}
          <div className="lg:col-span-6 space-y-4">
            <div className="relative rounded-3xl overflow-hidden border border-slate-700 bg-slate-950">
              <img
                src={activeVisualizerImage}
                alt={`Kalobee Watch 4 PRO ${selectedColorLabel} con ${activeStrapObj.label}`}
                className="w-full h-80 sm:h-[420px] object-cover transition-all duration-300"
              />
              <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                <span className="px-3 py-1 rounded-full bg-black/80 backdrop-blur-md border border-amber-400/50 text-amber-200 text-xs font-black">
                  {selectedColorLabel}
                </span>
                <span className="px-3 py-1 rounded-full bg-emerald-600/90 text-white text-xs font-black">
                  {activeStrapObj.badge}
                </span>
              </div>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950 via-slate-950/85 to-transparent p-4">
                <p className="text-sm font-black text-white">{activeStrapObj.label}</p>
                <p className="text-xs text-slate-300 mt-0.5">{activeStrapObj.occasion}</p>
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className="lg:col-span-6 space-y-6">
            {/* Case Finish Selector */}
            <div className="space-y-2.5">
              <p className="text-xs font-mono uppercase tracking-wider text-slate-400 font-bold">
                1. Selecciona el acabado del reloj (CÓD: ZF-1319):
              </p>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedColor("plateado")}
                  className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer flex items-center gap-3 ${
                    selectedColor === "plateado"
                      ? "bg-slate-800 border-amber-400 ring-2 ring-amber-400/30"
                      : "bg-slate-950 border-slate-800 hover:border-slate-600"
                  }`}
                >
                  <span className="w-6 h-6 rounded-full bg-gradient-to-br from-slate-100 to-slate-400 border border-white/50 shrink-0" />
                  <div>
                    <p className="text-xs font-black text-white">1. Plateado</p>
                    <p className="text-[10px] text-slate-400">Acabado metálico plata</p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setSelectedColor("negro")}
                  className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer flex items-center gap-3 ${
                    selectedColor === "negro"
                      ? "bg-slate-800 border-amber-400 ring-2 ring-amber-400/30"
                      : "bg-slate-950 border-slate-800 hover:border-slate-600"
                  }`}
                >
                  <span className="w-6 h-6 rounded-full bg-gradient-to-br from-zinc-700 to-black border border-slate-500 shrink-0" />
                  <div>
                    <p className="text-xs font-black text-white">2. Negro Mate</p>
                    <p className="text-[10px] text-slate-400">Acabado negro sólido</p>
                  </div>
                </button>
              </div>
            </div>

            {/* Strap Selector */}
            <div className="space-y-2.5">
              <p className="text-xs font-mono uppercase tracking-wider text-slate-400 font-bold">
                2. Prueba cada correa incluida en tu kit ($42.00 trae las 3):
              </p>
              <div className="space-y-2.5">
                {STRAP_PRESETS.map((st) => {
                  const active = selectedStrap === st.id;
                  return (
                    <button
                      key={st.id}
                      type="button"
                      onClick={() => setSelectedStrap(st.id)}
                      className={`w-full p-4 rounded-2xl border text-left transition-all cursor-pointer flex items-center gap-4 ${
                        active
                          ? "bg-red-950/35 border-amber-400 ring-2 ring-amber-400/20"
                          : "bg-slate-950/80 border-slate-800 hover:border-slate-600"
                      }`}
                    >
                      <img
                        src={st.images[selectedColor]}
                        alt={st.label}
                        className="w-14 h-14 rounded-xl object-cover border border-slate-700 shrink-0"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <p className="text-sm font-black text-white">{st.label}</p>
                          <span className="text-[10px] font-bold text-emerald-400 shrink-0">
                            Incluida
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-300 mt-0.5">{st.material}</p>
                        <p className="text-[11px] text-slate-400 mt-0.5">{st.description}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-2 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={handleAddWatchToCart}
                className="flex-1 min-w-[200px] py-3.5 px-5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <ShoppingCart className="w-4 h-4" />
                Agregar {selectedColorLabel} al Carrito ($42)
              </button>
              <a
                href={buildWhatsAppUrl(HUMAN_WHATSAPP_E164, waOrderText)}
                target="_blank"
                rel="noopener noreferrer"
                className="py-3.5 px-5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Separar Por WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: REAL DEMO VIDEOS ON WRIST (FROM DOWNLOADS) */}
      <section className="py-14 border-y border-slate-800/80 bg-slate-950/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest text-emerald-400 font-bold">
                <Play className="w-3.5 h-3.5" />
                VIDEOS REALES EN MUÑECA (SIN EDICIÓN ENGAÑOSA)
              </span>
              <h2 className="text-2xl sm:text-4xl font-black text-white mt-1">
                Mira Su Pantalla Super AMOLED Curva Trabajando en Vivo
              </h2>
            </div>
            <p className="text-xs text-slate-400 max-w-md">
              Grabaciones directas del equipo físico en funcionamiento: nitidez al sol, respuesta táctil fluida, métricas reales e interfaz de recordatorios.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-3xl bg-[#0b101d] border border-slate-800 overflow-hidden shadow-2xl">
              <div className="bg-black flex items-center justify-center">
                <video
                  src="/videos/kalobee-watch-4-pro/kalobee-amoled-recordatorios.mp4"
                  poster="/images/kalobee-watch-4-pro/kalobee-muneca-uso.jpg"
                  controls
                  playsInline
                  muted
                  loop
                  preload="metadata"
                  className="w-full max-h-[460px] object-contain"
                />
              </div>
              <div className="p-5 sm:p-6 space-y-1.5">
                <span className="text-[10px] font-mono uppercase text-amber-300 font-bold">
                  VIDEO DEMO 01 // PANTALLA SUPER AMOLED &amp; RECORDATORIOS
                </span>
                <h3 className="text-lg font-black text-white">
                  Carátula Curva Always-On + Recordatorios Inteligentes de Salud
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Observa el brillo del panel curvo Super AMOLED con carátula de pasos/ritmo cardíaco (`08:29 · Steps · Bpm`) y el cambio fluido hacia recordatorios interactivos (alerta visual de hidratación).
                </p>
              </div>
            </div>

            <div className="rounded-3xl bg-[#0b101d] border border-slate-800 overflow-hidden shadow-2xl">
              <div className="bg-black flex items-center justify-center">
                <video
                  src="/videos/kalobee-watch-4-pro/kalobee-actividad-deporte.mp4"
                  poster="/images/kalobee-watch-4-pro/strap-plateado-silicona.jpg"
                  controls
                  playsInline
                  muted
                  loop
                  preload="metadata"
                  className="w-full max-h-[460px] object-contain"
                />
              </div>
              <div className="p-5 sm:p-6 space-y-1.5">
                <span className="text-[10px] font-mono uppercase text-emerald-400 font-bold">
                  VIDEO DEMO 02 // RENDIMIENTO DEPORTIVO &amp; BATERÍA LARGA DURACIÓN
                </span>
                <h3 className="text-lg font-black text-white">
                  Conteo Real en Movimiento: Pasos, Kilómetros y Calorías Quemadas
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Vista en muñeca real (edición Plateado con correa silicona) mostrando la lectura nítida al aire libre de pasos (`03984`), distancia (`03.29 km`) y calorías (`147 kcal`), corona giratoria de acento rojo y botón deportivo lateral.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: ALL SMART FUNCTIONS (BT + WIFI APP SYNC + AI + REMINDERS + CAMERA + CALCULATOR) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14 space-y-8">
        <div className="text-center max-w-3xl mx-auto space-y-2">
          <span className="text-[11px] font-mono uppercase tracking-widest text-cyan-400 font-bold">
            ECOSISTEMA COMPLETO EN TU MUÑECA • BLUETOOTH + SMART SYNC + IA
          </span>
          <h2 className="text-2xl sm:text-4xl font-black text-white">
            Controla Todo Desde Tu Muñeca Sin Sacar el Teléfono
          </h2>
          <p className="text-sm text-slate-300">
            Llamadas Bluetooth, sincronización en la nube/Wi-Fi vía App móvil, asistente con Inteligencia Artificial, recordatorios, alarmas, contactos, disparador de cámara, calculadora y batería de larga duración.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {FEATURE_MODULES.map((feat) => {
            const IconComponent = feat.icon;
            return (
              <div
                key={feat.title}
                className="rounded-2xl bg-[#0d121f] border border-slate-800 hover:border-amber-400/50 p-5 sm:p-6 space-y-3 transition-all"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-400/35 flex items-center justify-center text-amber-300">
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-mono font-bold uppercase text-cyan-300 bg-cyan-500/10 border border-cyan-500/30 px-2.5 py-0.5 rounded-full">
                    {feat.tag}
                  </span>
                </div>
                <h3 className="text-base font-black text-white">{feat.title}</h3>
                <p className="text-xs text-slate-300 leading-relaxed">{feat.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* SECTION 4: SMART COMPARISON TABLE */}
      <section className="py-14 border-y border-slate-800/80 bg-[#070b14]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-6">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-[11px] font-mono uppercase tracking-widest text-emerald-400 font-bold">
              COMPARATIVA DE VALOR REAL EN ECUADOR
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-white">
              ¿Por Qué Kalobee Watch 4 PRO Gana por Goleada a $42?
            </h2>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-slate-800 bg-[#0b101d]">
            <table className="w-full text-left text-xs sm:text-sm text-slate-300 border-collapse">
              <thead>
                <tr className="bg-slate-900 border-b border-slate-800 text-[11px] uppercase tracking-wider text-slate-400">
                  <th className="py-4 px-4">Característica</th>
                  <th className="py-4 px-4">Genérico Económico ($18–$25)</th>
                  <th className="py-4 px-4 text-amber-300 bg-red-950/35 border-x border-amber-500/30">
                    Kalobee Watch 4 PRO (SK38) ★
                  </th>
                  <th className="py-4 px-4">Gama Alta Tradicional ($269+)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80">
                <tr>
                  <td className="py-3.5 px-4 font-bold text-white">Precio Final IVA Inc.</td>
                  <td className="py-3.5 px-4">$18 – $25</td>
                  <td className="py-3.5 px-4 font-black text-amber-300 bg-red-950/20 border-x border-amber-500/30">
                    $42.00 (IVA incluido)
                  </td>
                  <td className="py-3.5 px-4">$269.99+</td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-bold text-white">Pantalla</td>
                  <td className="py-3.5 px-4">TFT opaca sin Always-On</td>
                  <td className="py-3.5 px-4 font-bold text-white bg-red-950/20 border-x border-amber-500/30">
                    Super AMOLED Curva + Always-On
                  </td>
                  <td className="py-3.5 px-4">OLED Retina / AMOLED</td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-bold text-white">Correas en la Caja</td>
                  <td className="py-3.5 px-4">1 correa simple</td>
                  <td className="py-3.5 px-4 font-bold text-emerald-300 bg-red-950/20 border-x border-amber-500/30">
                    3 Pares (Acero + Cuero + Silicona)
                  </td>
                  <td className="py-3.5 px-4">1 correa (extras $30–$50 c/u)</td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-bold text-white">Construcción y Carga</td>
                  <td className="py-3.5 px-4">Plástico / pines básicos</td>
                  <td className="py-3.5 px-4 font-bold text-white bg-red-950/20 border-x border-amber-500/30">
                    Metálica + Carga Inalámbrica Magnética
                  </td>
                  <td className="py-3.5 px-4">Aluminio/Titanio + Inalámbrica</td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-bold text-white">Duración de Batería</td>
                  <td className="py-3.5 px-4">1 día justo</td>
                  <td className="py-3.5 px-4 font-bold text-emerald-300 bg-red-950/20 border-x border-amber-500/30">
                    Batería de Larga Duración (multidía)
                  </td>
                  <td className="py-3.5 px-4">1 a 2 días</td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-bold text-white">Funciones Diarias</td>
                  <td className="py-3.5 px-4">Solo hora y notificaciones básicas</td>
                  <td className="py-3.5 px-4 font-bold text-white bg-red-950/20 border-x border-amber-500/30">
                    Llamadas BT, Contactos, IA, Recordatorios, Alarmas, Cámara, Calculadora, NFC y Wallet QR
                  </td>
                  <td className="py-3.5 px-4">Ecosistema completo</td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-bold text-white">Garantía en Ecuador</td>
                  <td className="py-3.5 px-4">Sin garantía o 30 días</td>
                  <td className="py-3.5 px-4 font-black text-amber-300 bg-red-950/20 border-x border-amber-500/30">
                    2 Años Garantía ATOMIC + Factura SRI
                  </td>
                  <td className="py-3.5 px-4">1 año internacional</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* SECTION 5: COMPLETE GALLERY OF ALL 7 REAL PHOTOS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14 space-y-6">
        <div className="space-y-2">
          <span className="text-[11px] font-mono uppercase tracking-widest text-amber-300 font-bold">
            GALERÍA REAL COMPLETA DEL PRODUCTO (7 FOTOS OFICIALES)
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-white">
            Mira Cada Detalle de la Caja, Colores ZF-1319, Funciones y Promoción Navideña
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {GALLERY_PHOTOS.map((photo, idx) => (
            <div
              key={photo.src}
              onClick={() => setActivePhotoIndex(idx)}
              className="rounded-2xl bg-[#0c111e] border border-slate-800 hover:border-amber-400/60 overflow-hidden cursor-pointer flex flex-col justify-between transition-all group"
            >
              <div className="aspect-square bg-black overflow-hidden">
                <img
                  src={photo.src}
                  alt={photo.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-4 space-y-1">
                <p className="text-xs font-black text-white">{photo.title}</p>
                <p className="text-[11px] text-slate-400 leading-relaxed">{photo.caption}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 6: ORDER FORM & FAQ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-20 space-y-14">
        <div className="rounded-3xl bg-gradient-to-br from-[#1f0a10] via-[#0d121f] to-[#0a1412] border border-amber-400/35 p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start shadow-2xl">
          <div className="lg:col-span-6 space-y-5">
            <span className="inline-flex items-center gap-1.5 text-xs font-mono font-black uppercase text-amber-300">
              <Gift className="w-4 h-4" />
              RESERVA NAVIDEÑA • ENVÍO A DOMICILIO TODO ECUADOR
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-white">
              Asegura Tu Kalobee Watch 4 PRO ($42.00 IVA Inc.) Antes que Se Agote
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              Entrega a domicilio en Quito, retiro/prueba presencial con cita en{" "}
              <strong className="text-white">Quito Norte Sector El Labrador (Av. Galo Plaza Lasso)</strong> o envío asegurado a cualquier ciudad del Ecuador con factura electrónica SRI y{" "}
              <strong className="text-amber-300">2 años de garantía</strong>.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3.5 rounded-2xl bg-slate-950/90 border border-slate-800 flex items-start gap-2.5">
                <Truck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>Envíos a domicilio en Quito y las 24 provincias de Ecuador</span>
              </div>
              <div className="p-3.5 rounded-2xl bg-slate-950/90 border border-slate-800 flex items-start gap-2.5">
                <Award className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
                <span>Incluye las 3 correas + cargador magnético inalámbrico + IVA</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            {submitted ? (
              <div className="p-8 rounded-2xl bg-emerald-950/40 border border-emerald-500/40 text-center space-y-3">
                <Check className="w-12 h-12 text-emerald-400 mx-auto" />
                <h3 className="text-xl font-black text-white">¡Pedido Navideño Registrado!</h3>
                <p className="text-xs sm:text-sm text-slate-300">
                  Reservamos tu solicitud para <strong>{quantity}x Kalobee Watch 4 PRO ({selectedColorLabel})</strong> en <strong>{city}</strong>. Escríbenos directo ahora si quieres confirmar envío inmediato:
                </p>
                <a
                  href={buildWhatsAppUrl(HUMAN_WHATSAPP_E164, `${waOrderText} Cantidad: ${quantity}. Nombre: ${name}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-500 text-slate-950 font-black text-xs uppercase"
                >
                  <MessageCircle className="w-4 h-4" />
                  Confirmar Envío por WhatsApp
                </a>
              </div>
            ) : (
              <form onSubmit={handleSubmitOrderLead} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold uppercase text-slate-400 mb-1">
                      Color del reloj (Cód. ZF-1319)
                    </label>
                    <select
                      value={selectedColor}
                      onChange={(e) => setSelectedColor(e.target.value as CaseColorId)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-xs sm:text-sm text-white"
                    >
                      <option value="plateado">1. Plateado (+ 3 Correas) — $42</option>
                      <option value="negro">2. Negro Mate (+ 3 Correas) — $42</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold uppercase text-slate-400 mb-1">
                      Cantidad para regalo / uso
                    </label>
                    <select
                      value={quantity}
                      onChange={(e) => setQuantity(Number(e.target.value))}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-xs sm:text-sm text-white"
                    >
                      <option value={1}>1 Unidad — $42.00</option>
                      <option value={2}>2 Unidades (Pareja) — $84.00</option>
                      <option value={3}>3 Unidades (Familia) — $126.00</option>
                      <option value={5}>5+ Regalos Corporativos (Consultar escala)</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Tu nombre completo"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-xs sm:text-sm text-white"
                  />
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="WhatsApp (ej. 099 123 4567)"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-xs sm:text-sm text-white"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Correo para factura electrónica SRI"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-xs sm:text-sm text-white"
                  />
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Ciudad / Sector entrega"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-xs sm:text-sm text-white"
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
                  className="w-full py-3.5 px-5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-2 transition-colors disabled:opacity-60 cursor-pointer"
                >
                  {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                  {submitting ? "Registrando..." : "Reservar Mi Kalobee Watch 4 PRO ($42)"}
                </button>
              </form>
            )}
          </div>
        </div>

        {/* FAQ */}
        <div className="max-w-4xl mx-auto space-y-4">
          <h2 className="text-2xl sm:text-3xl font-black text-white text-center">
            Preguntas Frecuentes
          </h2>
          <div className="space-y-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className="rounded-2xl bg-[#0c111e] border border-slate-800 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full p-5 text-left flex items-center justify-between gap-4 font-bold text-white text-sm sm:text-base cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-slate-400 shrink-0 transition-transform ${
                        isOpen ? "rotate-180 text-amber-300" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 pt-2 border-t border-slate-800/70 text-xs sm:text-sm text-slate-300 leading-relaxed">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
