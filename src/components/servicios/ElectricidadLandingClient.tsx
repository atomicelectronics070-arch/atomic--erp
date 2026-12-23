"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Compass,
  Cpu,
  Layers,
  Lightbulb,
  Mail,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Wrench,
  Zap,
} from "lucide-react";
import { SERVICE_PRODUCTS_META } from "@/lib/data/serviciosCatalog";
import { HUMAN_WHATSAPP_E164, buildWhatsAppUrl } from "@/lib/contacts";

const ELECTRICAL_SERVICES = [
  {
    title: "Instalaciones Residenciales y Comerciales",
    desc: "Diseño y tendido eléctrico completo para casas, departamentos, oficinas, locales y bodegas.",
  },
  {
    title: "Reparación de Fallas y Cortocircuitos",
    desc: "Diagnóstico instrumental rápido ante cortes, fugas a tierra, recalentamientos y caídas de voltaje.",
  },
  {
    title: "Tableros, Breakers y Acometidas",
    desc: "Armado, balanceo de fases, cambio de tableros principales, protecciones y acometidas normalizadas.",
  },
  {
    title: "Iluminación, Tomacorrientes y Apagadores",
    desc: "Puntos de iluminación LED, tomas polarizados, circuitos dedicados 110V/220V y automatización.",
  },
  {
    title: "Mantenimiento y Cableado en General",
    desc: "Mantenimiento preventivo, revisión termográfica/apriete de bornes y recableado certificado.",
  },
];

export default function ElectricidadLandingClient() {
  const meta = SERVICE_PRODUCTS_META.electricidad;

  return (
    <div className="min-h-screen bg-[#F3F5F8] text-[#0E1B2E] font-sans antialiased selection:bg-amber-500 selection:text-slate-950">
      {/* Top Industrial Navy Header */}
      <header className="sticky top-0 z-40 bg-[#0E1B2E]/95 backdrop-blur-md border-b border-amber-500/30 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <Link
              href="/web/servicios"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/15 border border-white/15 text-xs font-bold text-slate-100 transition-colors shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Técnicos y Retoque</span>
            </Link>
            <div className="flex items-center gap-2 min-w-0">
              <span className="px-2.5 py-0.5 rounded bg-[#D97706] text-white text-[10px] font-black uppercase tracking-wider shrink-0">
                100% GARANTIZADO
              </span>
              <span className="text-xs sm:text-sm font-bold truncate">
                Electricidad Profesional · Ecuador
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
                "Hola ATOMIC Electricidad Profesional, deseo solicitar mi presupuesto gratis (CONSULTAR) en Ecuador."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-[#D97706] hover:bg-[#B45309] text-white text-xs font-black transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>096 904 3453</span>
            </a>
          </div>
        </div>
      </header>

      {/* Navy Slate + Amber Gold Hero Matching Uploaded Flyer */}
      <section className="relative bg-[#0E1B2E] text-white border-b-4 border-[#D97706] overflow-hidden">
        <div
          className="absolute inset-0 opacity-15 pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 20%, rgba(245, 158, 11, 0.35), transparent 45%), linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)",
            backgroundSize: "100% 100%, 40px 40px, 40px 40px",
          }}
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-12 lg:py-16 grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/15 border border-amber-400/40 text-xs font-bold text-amber-300">
              <Zap className="w-3.5 h-3.5 text-amber-400" />
              <span>Servicios Técnicos y Retoque · Quito · Guayaquil · Manta</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.03]">
              <span className="text-amber-300">ELECTRICIDAD</span>{" "}
              <span className="block">
                <span className="text-white">PRO</span>
                <span className="text-[#F59E0B]">FESIONAL</span>
              </span>
            </h1>

            <p className="text-lg sm:text-xl font-bold text-slate-100 max-w-xl">
              ¡Soluciones para tu hogar y negocio con calidad, seguridad y confianza!
            </p>

            <p className="text-sm text-slate-300 leading-relaxed max-w-2xl">
              Brindamos{" "}
              <strong className="text-white">
                soporte eléctrico y sentimiento de cobertura total en Ecuador
              </strong>
              , poniendo a tu disposición coordinable técnicos de campo junto a especialistas en{" "}
              <strong className="text-amber-300">
                planeación energética, industria e ingeniería eléctrica
              </strong>{" "}
              bajo modalidad{" "}
              <span className="px-2 py-0.5 rounded bg-amber-500/20 border border-amber-400/50 font-mono text-xs font-black text-amber-300">
                CONSULTAR · PRESUPUESTO GRATIS
              </span>
              .
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={buildWhatsAppUrl(
                  HUMAN_WHATSAPP_E164,
                  "Hola ATOMIC, solicito mi presupuesto gratis de Electricidad Profesional."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#D97706] hover:bg-[#B45309] text-white text-sm font-black shadow-xl shadow-amber-900/30 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Solicita Tu Presupuesto Gratis (0969043453)
              </a>
              <Link
                href={`/web/blogs/${meta.blogSlug}`}
                className="inline-flex items-center gap-2 px-4 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white text-xs font-bold transition-colors"
              >
                <BookOpen className="w-4 h-4 text-amber-300" />
                Leer Blog SEO Ecuador
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2 text-xs font-bold text-slate-200">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-[#F59E0B]" />
                Cobertura: Quito · Guayaquil · Manta y más
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#F59E0B]" />
                Trabajo 100% Garantizado
              </span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-[#162B47] border-2 border-[#D97706]/50 p-3 shadow-2xl">
              <img
                src={meta.primaryImage}
                alt="Electricidad Profesional ATOMIC - Quito, Guayaquil, Manta"
                className="w-full h-auto rounded-xl object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Crisp White Technical Checklist & Multidisciplinary Coverage */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-14 space-y-12">
        <section className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-slate-300 pb-4">
            <div>
              <span className="text-[11px] font-black uppercase tracking-widest text-[#B45309]">
                Alcance Técnico · Tarifa: CONSULTAR
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-[#0E1B2E]">
                Especialidades Eléctricas Residenciales, Comerciales e Industriales
              </h2>
            </div>
            <span className="px-3 py-1 rounded-full bg-[#0E1B2E] text-amber-300 text-xs font-black">
              Presupuesto Gratis
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {ELECTRICAL_SERVICES.map((srv) => (
              <div
                key={srv.title}
                className="bg-white border border-slate-200 border-t-4 border-t-[#D97706] rounded-2xl p-6 shadow-xs hover:shadow-md transition-all space-y-2"
              >
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-[#D97706] shrink-0 mt-0.5" />
                  <h3 className="text-base font-black text-[#0E1B2E]">{srv.title}</h3>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed pl-7">{srv.desc}</p>
              </div>
            ))}

            <div className="bg-[#0E1B2E] text-white border border-[#162B47] rounded-2xl p-6 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <span className="text-[10px] font-black uppercase tracking-widest text-amber-300">
                  Sello Oficial ATOMIC
                </span>
                <h3 className="text-xl font-black">Trabajo 100% Garantizado</h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Revisión previa sin costo, pruebas de carga y puesta a tierra con especialistas
                  coordinables en planeación, industria e ingeniería.
                </p>
              </div>
              <a
                href={buildWhatsAppUrl(
                  HUMAN_WHATSAPP_E164,
                  "Hola ATOMIC, necesito agendar inspección eléctrica gratuita en Quito / Guayaquil / Manta."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2.5 px-4 rounded-xl bg-[#D97706] hover:bg-[#B45309] text-white text-xs font-black text-center transition-colors"
              >
                Cotizar Ahora · 096 904 3453
              </a>
            </div>
          </div>
        </section>

        {/* Engineering + Planning Coverage Box */}
        <section className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-10 grid lg:grid-cols-12 gap-8 items-center shadow-sm">
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-[#B45309]">
              <Compass className="w-4 h-4" />
              Cobertura Coordinada en Ecuador
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#0E1B2E]">
              Planeación, Industria e Ingeniería en Un Solo Respaldo
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Nuestro propósito es que nunca más tengas que improvisar ni asumir riesgos eléctricos.
              Ya sea un departamento en Quito, un local comercial en Guayaquil o una bodega en
              Manta, coordinamos al electricista de campo junto a especialistas en planeación de
              cargas, respaldos solares/generadores e ingeniería.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                href={`/web/blogs/${meta.blogSlug}`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0E1B2E] hover:bg-[#162B47] text-white text-xs font-bold transition-colors"
              >
                <BookOpen className="w-4 h-4 text-amber-300" />
                Blog SEO: Seguridad Eléctrica Ecuador
              </Link>
              <Link
                href={`/web/newsletter/${meta.newsletterSlug}`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-300 text-[#92400E] text-xs font-bold transition-colors"
              >
                <Mail className="w-4 h-4" />
                Newsletter Oficial #02
              </Link>
              <Link
                href={meta.productPath}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-300 text-[#0E1B2E] text-xs font-bold transition-colors"
              >
                <Layers className="w-4 h-4" />
                Ficha en Tienda (CONSULTAR)
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-1 gap-3">
            {[
              { icon: Cpu, t: "Tableros & Protecciones", d: "Dimensionamiento exacto de breakers y barras." },
              { icon: Lightbulb, t: "Iluminación & Ahorro", d: "Circuitos eficientes residenciales y comerciales." },
              { icon: Wrench, t: "Integración con Obra Civil", d: "Coordinación directa con Albañilería ATOMIC." },
            ].map((i) => (
              <div
                key={i.t}
                className="p-4 rounded-2xl bg-[#F8FAFC] border border-slate-200 flex items-start gap-3"
              >
                <i.icon className="w-5 h-5 text-[#D97706] shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-black text-[#0E1B2E]">{i.t}</div>
                  <div className="text-xs text-slate-600 mt-0.5">{i.d}</div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
