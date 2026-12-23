"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  BookOpen,
  Building2,
  CheckCircle2,
  Compass,
  HardHat,
  Layers,
  Mail,
  MapPin,
  MessageCircle,
  Ruler,
  ShieldCheck,
} from "lucide-react";
import { SERVICE_PRODUCTS_META } from "@/lib/data/serviciosCatalog";
import { HUMAN_WHATSAPP_E164, buildWhatsAppUrl } from "@/lib/contacts";

const MASONRY_SERVICES = [
  {
    title: "Construcción y Ampliaciones",
    desc: "Ejecución ordenada de losas, ampliaciones habitacionales, oficinas, bodegas y áreas comerciales.",
  },
  {
    title: "Muros, Fachadas y Bardas",
    desc: "Levantamiento de mampostería estructural o divisoria, fachadas arquitectónicas y cerramientos perimetrales.",
  },
  {
    title: "Enjarrados, Revoques y Acabados",
    desc: "Enlucidos finos, nivelación de superficies, empaste y preparación técnica lista para acabados finales.",
  },
  {
    title: "Colocación de Pisos y Azulejos",
    desc: "Instalación precisa de porcelanato, cerámica, azulejos y zócalos con nivelación uniforme.",
  },
  {
    title: "Remodelaciones en General",
    desc: "Transformación integral de viviendas, baños, cocinas y locales comerciales con limpieza y plazos claros.",
  },
];

export default function AlbanileriaLandingClient() {
  const meta = SERVICE_PRODUCTS_META.albanileria;

  return (
    <div className="min-h-screen bg-[#F5F4F1] text-[#1A1D21] font-sans antialiased selection:bg-[#B48A5A] selection:text-white">
      {/* Charcoal Concrete Header Matching Flyer */}
      <header className="sticky top-0 z-40 bg-[#1A1D21]/95 backdrop-blur-md border-b border-[#B48A5A]/40 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <Link
              href="/web/servicios"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/15 border border-white/15 text-xs font-bold text-stone-100 transition-colors shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Técnicos y Retoque</span>
            </Link>
            <div className="flex items-center gap-2 min-w-0">
              <span className="px-2.5 py-0.5 rounded bg-[#B48A5A] text-[#1A1D21] text-[10px] font-black uppercase tracking-wider shrink-0">
                100% GARANTIZADO
              </span>
              <span className="text-xs sm:text-sm font-bold truncate">
                Albañilería Profesional · Ecuador
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <Link
              href={meta.productPath}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/15 border border-white/15 text-xs font-bold text-white transition-colors"
            >
              Tarifa: CONSULTAR
            </Link>
            <a
              href={buildWhatsAppUrl(
                HUMAN_WHATSAPP_E164,
                "Hola ATOMIC Albañilería Profesional, deseo solicitar mi presupuesto gratis (CONSULTAR) en Ecuador."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-[#B48A5A] hover:bg-[#9C7345] text-white text-xs font-black transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>096 904 3453</span>
            </a>
          </div>
        </div>
      </header>

      {/* Charcoal Stone + Warm Sandstone Hero Matching Flyer */}
      <section className="relative bg-[#1A1D21] text-white border-b-4 border-[#B48A5A] overflow-hidden">
        <div
          className="absolute inset-0 opacity-20 pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(circle at 80% 25%, rgba(180, 138, 90, 0.3), transparent 50%)",
          }}
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-12 lg:py-16 grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#B48A5A]/20 border border-[#B48A5A]/50 text-xs font-bold text-[#E5C59E]">
              <HardHat className="w-3.5 h-3.5 text-[#E5C59E]" />
              <span>Servicios Técnicos y Retoque · Quito · Guayaquil · Manta</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.03]">
              <span className="text-white block">ALBAÑILERÍA</span>
              <span className="text-[#C79F70] block">PROFESIONAL</span>
            </h1>

            <p className="text-lg sm:text-xl font-bold text-stone-100 max-w-xl">
              ¡Construimos tus proyectos con calidad y confianza!
            </p>

            <p className="text-sm text-stone-300 leading-relaxed max-w-2xl">
              En ATOMIC te damos{" "}
              <strong className="text-white">
                soporte real y sentimiento de cobertura constructiva
              </strong>{" "}
              en Quito, Guayaquil, Manta y todo el país. Ponemos a disposición coordinable
              maestros y especialistas en{" "}
              <strong className="text-[#E5C59E]">
                planeación de obra, industria de acabados e ingeniería civil
              </strong>{" "}
              bajo modalidad{" "}
              <span className="px-2 py-0.5 rounded bg-[#B48A5A]/25 border border-[#B48A5A]/60 font-mono text-xs font-black text-[#F3D8B6]">
                CONSULTAR · PRESUPUESTO GRATIS
              </span>
              .
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={buildWhatsAppUrl(
                  HUMAN_WHATSAPP_E164,
                  "Hola ATOMIC, solicito mi presupuesto gratis de Albañilería Profesional y Remodelación."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#B48A5A] hover:bg-[#9C7345] text-white text-sm font-black shadow-xl transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Solicita Tu Presupuesto Gratis (0969043453)
              </a>
              <Link
                href={`/web/blogs/${meta.blogSlug}`}
                className="inline-flex items-center gap-2 px-4 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white text-xs font-bold transition-colors"
              >
                <BookOpen className="w-4 h-4 text-[#E5C59E]" />
                Leer Blog SEO Ecuador
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2 text-xs font-bold text-stone-200">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-[#C79F70]" />
                Cobertura: Quito · Guayaquil · Manta y más
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#C79F70]" />
                Trabajo 100% Garantizado
              </span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-[#24282E] border-2 border-[#B48A5A]/50 p-3 shadow-2xl">
              <img
                src={meta.primaryImage}
                alt="Albañilería Profesional ATOMIC - Quito, Guayaquil, Manta"
                className="w-full h-auto rounded-xl object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stone White Services Checklist + Engineering Coverage */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-14 space-y-12">
        <section className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-stone-300 pb-4">
            <div>
              <span className="text-[11px] font-black uppercase tracking-widest text-[#8C643B]">
                Alcance Constructivo · Tarifa: CONSULTAR
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-[#1A1D21]">
                Construcción, Muros, Pisos, Enjarrados y Remodelaciones en Ecuador
              </h2>
            </div>
            <span className="px-3 py-1 rounded-full bg-[#1A1D21] text-[#E5C59E] text-xs font-black">
              Presupuesto Gratis
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {MASONRY_SERVICES.map((srv) => (
              <div
                key={srv.title}
                className="bg-white border border-stone-200 border-t-4 border-t-[#B48A5A] rounded-2xl p-6 shadow-xs hover:shadow-md transition-all space-y-2"
              >
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-[#B48A5A] shrink-0 mt-0.5" />
                  <h3 className="text-base font-black text-[#1A1D21]">{srv.title}</h3>
                </div>
                <p className="text-xs text-stone-600 leading-relaxed pl-7">{srv.desc}</p>
              </div>
            ))}

            <div className="bg-[#1A1D21] text-white border border-[#2D323A] rounded-2xl p-6 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <span className="text-[10px] font-black uppercase tracking-widest text-[#E5C59E]">
                  Compromiso Contractual ATOMIC
                </span>
                <h3 className="text-xl font-black">Trabajo 100% Garantizado</h3>
                <p className="text-xs text-stone-300 leading-relaxed">
                  Supervisión técnica de niveles, mezclas y acabados coordinando albañilería,
                  electricidad e ingeniería bajo un solo contrato.
                </p>
              </div>
              <a
                href={buildWhatsAppUrl(
                  HUMAN_WHATSAPP_E164,
                  "Hola ATOMIC, quiero agendar visita técnica para presupuesto gratis de Albañilería / Remodelación."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2.5 px-4 rounded-xl bg-[#B48A5A] hover:bg-[#9C7345] text-white text-xs font-black text-center transition-colors"
              >
                Cotizar Ahora · 096 904 3453
              </a>
            </div>
          </div>
        </section>

        {/* Coordinated Specialists Card */}
        <section className="rounded-3xl bg-white border border-stone-200 p-6 sm:p-10 grid lg:grid-cols-12 gap-8 items-center shadow-sm">
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-[#8C643B]">
              <Compass className="w-4 h-4" />
              Cobertura Coordinada · Planeación, Industria e Ingeniería
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#1A1D21]">
              Cero Retrabajos Entre Cuadrillas: Todo Bajo Una Coordinación
            </h2>
            <p className="text-sm text-stone-600 leading-relaxed">
              Remodelar o ampliar en Quito, Guayaquil o Manta no debe ser sinónimo de atrasos.
              Articulamos especialistas en planeación constructiva, industria de materiales,
              electricidad profesional e ingeniería para que cada m² avance con seguridad.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                href={`/web/blogs/${meta.blogSlug}`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#1A1D21] hover:bg-[#2C3138] text-white text-xs font-bold transition-colors"
              >
                <BookOpen className="w-4 h-4 text-[#E5C59E]" />
                Blog SEO: Remodelaciones Ecuador
              </Link>
              <Link
                href={`/web/newsletter/${meta.newsletterSlug}`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-50 hover:bg-amber-100 border border-[#D4B48C] text-[#6E4D29] text-xs font-bold transition-colors"
              >
                <Mail className="w-4 h-4" />
                Newsletter Oficial #03
              </Link>
              <Link
                href={meta.productPath}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-stone-100 hover:bg-stone-200 border border-stone-300 text-[#1A1D21] text-xs font-bold transition-colors"
              >
                <Layers className="w-4 h-4" />
                Ficha en Tienda (CONSULTAR)
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-1 gap-3">
            {[
              { icon: Building2, t: "Hogar, Locales y Bodegas", d: "Ampliaciones, fachadas, bardas y cerramientos." },
              { icon: Ruler, t: "Acabados & Nivelación Láser", d: "Pisos, azulejos, enjarrados y revoques finos." },
              { icon: Compass, t: "Integración Eléctrica y WPC", d: "Enlace directo con Electricidad Profesional y PVC." },
            ].map((i) => (
              <div
                key={i.t}
                className="p-4 rounded-2xl bg-[#F8F7F4] border border-stone-200 flex items-start gap-3"
              >
                <i.icon className="w-5 h-5 text-[#B48A5A] shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-black text-[#1A1D21]">{i.t}</div>
                  <div className="text-xs text-stone-600 mt-0.5">{i.d}</div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
