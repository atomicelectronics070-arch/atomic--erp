"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Compass,
  Flame,
  Layers,
  Mail,
  MessageCircle,
  Sparkles,
  TrendingUp,
  Video,
} from "lucide-react";
import { SERVICE_PRODUCTS_META } from "@/lib/data/serviciosCatalog";
import { HUMAN_WHATSAPP_E164, buildWhatsAppUrl } from "@/lib/contacts";

const PACKAGES = [
  {
    id: "emprendedor",
    name: "PLAN EMPRENDEDOR",
    badge: "Ideal para iniciar",
    accentBorder: "border-cyan-400/60",
    accentBg: "from-cyan-500/20 via-cyan-950/30 to-[#140A2E]",
    pillClass: "bg-cyan-500/20 text-cyan-300 border-cyan-400/40",
    desc: "Ideal para iniciar tu presencia digital profesional en redes y Google.",
    includes: [
      "Reels estratégicos enfocados en producto/servicio",
      "Posts esenciales y portadas optimizadas",
      "Secuencia de historias comerciales",
      "Diseño visual coherente con tu marca",
    ],
  },
  {
    id: "crecimiento",
    name: "PLAN CRECIMIENTO",
    badge: "Destacado · Más Vendido",
    highlight: true,
    accentBorder: "border-amber-400/80",
    accentBg: "from-amber-500/25 via-orange-950/30 to-[#1A0D38]",
    pillClass: "bg-amber-500 text-slate-950 border-amber-300",
    desc: "Aceleración comercial mensual con menciones, sesión y guionización.",
    includes: [
      "Videos virales y Reels de alto impacto",
      "Sesión de grabación mensual coordinada",
      "Menciones estratégicas para ampliar alcance",
      "Guiones orientados a retención y cierre en WhatsApp",
    ],
  },
  {
    id: "corporativo",
    name: "PLAN CORPORATIVO / PRO",
    badge: "Cobertura Total VIP",
    accentBorder: "border-purple-400/70",
    accentBg: "from-purple-500/25 via-fuchsia-950/25 to-[#160A33]",
    pillClass: "bg-purple-500/25 text-purple-200 border-purple-400/50",
    desc: "Cobertura total para empresas, marcas líderes y múltiples líneas.",
    includes: [
      "Cobertura total audiovisual y eventos clave",
      "Videos Pro multipropósito para pauta y web",
      "Menciones VIP en canales de alto tráfico",
      "Gestión de pauta digital y asesoría ejecutiva continua",
    ],
  },
];

export default function ContenidoNegociosLandingClient() {
  const [selectedPkgId, setSelectedPkgId] = useState<string>("crecimiento");
  const activePkg = PACKAGES.find((p) => p.id === selectedPkgId) || PACKAGES[1];
  const meta = SERVICE_PRODUCTS_META.contenido;

  return (
    <div className="min-h-screen bg-[#120826] text-white font-sans antialiased selection:bg-cyan-400 selection:text-slate-950">
      {/* Top Navigation */}
      <header className="sticky top-0 z-40 bg-[#120826]/90 backdrop-blur-xl border-b border-purple-500/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <Link
              href="/web/servicios"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-xs font-bold text-slate-200 transition-colors shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Servicios Digitales</span>
            </Link>
            <div className="flex items-center gap-2 min-w-0">
              <span className="px-2.5 py-0.5 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 text-slate-950 text-[10px] font-black uppercase tracking-wider shrink-0">
                AGENCIA ATOMIC
              </span>
              <span className="text-xs sm:text-sm font-bold text-white truncate">
                Creación de Contenido para Negocios
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <Link
              href={meta.productPath}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-xs font-bold text-white transition-colors"
            >
              Ficha · CONSULTAR
            </Link>
            <a
              href={buildWhatsAppUrl(
                HUMAN_WHATSAPP_E164,
                `Hola ATOMIC Agencia de Contenido, deseo consultar presupuesto para el ${activePkg.name} (Creación de Contenido para Negocios).`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 text-xs font-black transition-all shadow-lg shadow-orange-500/20"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>096 904 3453</span>
            </a>
          </div>
        </div>
      </header>

      {/* Cosmic Violet Hero Matching Flyer */}
      <section className="relative overflow-hidden border-b border-purple-500/25">
        <div className="absolute -top-24 -left-24 w-[480px] h-[480px] bg-purple-600/30 rounded-full blur-[130px] pointer-events-none" />
        <div className="absolute -bottom-24 right-0 w-[480px] h-[480px] bg-cyan-500/20 rounded-full blur-[130px] pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-12 lg:py-16 grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-900/60 border border-purple-400/40 text-xs font-bold text-cyan-300">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>Servicios Digitales · ATOMIC Agencia de Contenido Ecuador</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.04]">
              CREACIÓN DE{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-white to-amber-300">
                CONTENIDO PARA NEGOCIOS
              </span>
            </h1>

            <div className="inline-block px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 font-black text-xs sm:text-sm uppercase tracking-wider shadow-lg shadow-orange-500/25">
              ¡IMPULSA TU MARCA Y ATRAE MÁS CLIENTES EN TODO ECUADOR!
            </div>

            <p className="text-sm sm:text-base text-purple-100/85 leading-relaxed max-w-2xl">
              Mucho más que grabar videos sueltos: brindamos{" "}
              <strong className="text-white">soporte integral y cobertura comercial real</strong>{" "}
              poniendo a disposición coordinable especialistas en{" "}
              <strong className="text-cyan-300">
                planeación estratégica, producción audiovisual de alto impacto e ingeniería de pauta
              </strong>{" "}
              bajo modalidad de inversión{" "}
              <span className="px-2 py-0.5 rounded bg-white/15 border border-white/25 font-mono text-xs font-black text-amber-300">
                CONSULTAR
              </span>
              .
            </p>

            {/* Flyer 4 Benefits */}
            <div className="grid sm:grid-cols-2 gap-3 pt-1">
              {[
                { t: "Mayor Visibilidad y Alcance", icon: TrendingUp },
                { t: "Videos y Reels de Alto Impacto", icon: Video },
                { t: "Menciones Estratégicas", icon: Flame },
                { t: "Generación de Confianza y Ventas", icon: Award },
              ].map((b) => (
                <div
                  key={b.t}
                  className="flex items-center gap-3 p-3.5 rounded-2xl bg-white/[0.06] border border-purple-400/25 backdrop-blur-md"
                >
                  <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-400/25 to-purple-500/25 border border-cyan-400/30 flex items-center justify-center text-cyan-300 shrink-0">
                    <b.icon className="w-4 h-4" />
                  </div>
                  <span className="text-xs sm:text-sm font-bold text-white">{b.t}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={buildWhatsAppUrl(
                  HUMAN_WHATSAPP_E164,
                  `Hola ATOMIC, quiero reservar o consultar presupuesto para ${activePkg.name} de Creación de Contenido para Negocios.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-purple-500 via-fuchsia-500 to-orange-500 hover:brightness-110 text-white text-sm font-black shadow-xl shadow-purple-600/30 transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                ¡Empieza Hoy! Consultar · 096 904 3453
              </a>
              <Link
                href={`/web/blogs/${meta.blogSlug}`}
                className="inline-flex items-center gap-2 px-4 py-3.5 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/20 text-white text-xs font-bold transition-colors"
              >
                <BookOpen className="w-4 h-4 text-cyan-300" />
                Leer Blog SEO Ecuador
              </Link>
            </div>
          </div>

          {/* Original Flyers Visual Showcase */}
          <div className="lg:col-span-5 grid grid-cols-1 gap-4">
            <div className="rounded-3xl bg-[#1A0D38] border-2 border-purple-400/40 p-3 shadow-2xl">
              <img
                src={meta.primaryImage}
                alt="ATOMIC Agencia de Contenido - Creación de Contenido para Negocios"
                className="w-full h-auto rounded-2xl object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Packages Selector (Emprendedor, Crecimiento Más Vendido, Corporativo PRO) */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-14 space-y-14">
        <section className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-purple-500/25 pb-4">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-widest text-cyan-300">
                Nuestros Paquetes Oficiales · Precio: CONSULTAR
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-white">
                Elige el Paquete para Tu Negocio en Ecuador
              </h2>
            </div>
            <Link
              href="/web/creacion-contenido"
              className="text-xs font-bold text-cyan-300 hover:underline inline-flex items-center gap-1"
            >
              Ver también Planes Mensuales Studio &amp; Logos <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PACKAGES.map((pkg) => {
              const selected = selectedPkgId === pkg.id;
              return (
                <div
                  key={pkg.id}
                  onClick={() => setSelectedPkgId(pkg.id)}
                  className={`cursor-pointer rounded-3xl p-6 border-2 bg-gradient-to-b ${pkg.accentBg} flex flex-col justify-between transition-all ${
                    selected
                      ? `${pkg.accentBorder} shadow-2xl scale-[1.01]`
                      : "border-white/10 hover:border-white/30"
                  }`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full border ${pkg.pillClass}`}
                      >
                        {pkg.badge}
                      </span>
                      <span className="text-[11px] font-mono font-bold text-amber-300">
                        CONSULTAR
                      </span>
                    </div>
                    <h3 className="text-xl font-black text-white">{pkg.name}</h3>
                    <p className="text-xs text-purple-100/80 leading-relaxed">{pkg.desc}</p>
                    <ul className="space-y-2 pt-2">
                      {pkg.includes.map((inc) => (
                        <li
                          key={inc}
                          className="flex items-start gap-2 text-xs text-white/90"
                        >
                          <CheckCircle2 className="w-4 h-4 text-cyan-300 shrink-0 mt-0.5" />
                          <span>{inc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-6 mt-6 border-t border-white/10">
                    <a
                      href={buildWhatsAppUrl(
                        HUMAN_WHATSAPP_E164,
                        `Hola ATOMIC Agencia de Contenido, quiero consultar precio e iniciar el ${pkg.name}.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-3 rounded-xl bg-white text-slate-950 hover:bg-cyan-300 font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      Consultar {pkg.name}
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Secondary Flyer + Coordinated Multidisciplinary Support */}
        <section className="rounded-3xl bg-[#1A0D38]/90 border border-purple-400/30 p-6 sm:p-10 grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5">
            <img
              src={meta.secondaryImage}
              alt="ATOMIC Creative Agency - Creación de Contenido y Menciones"
              className="w-full h-auto rounded-2xl border border-cyan-400/30 shadow-xl"
            />
          </div>
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-cyan-300">
              <Compass className="w-4 h-4" />
              Soporte Integral &amp; Sentimiento de Cobertura Total
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-white">
              Coordinamos Planeación, Industria Audiovisual e Ingeniería Digital
            </h2>
            <p className="text-sm text-purple-100/85 leading-relaxed">
              No te entregamos solo videos sin contexto: enlazamos especialistas en planeación de
              marca, guionistas, camarógrafos/editores y especialistas en ingeniería de pauta y
              embudos para que cada cliente sienta respaldo completo en todo Ecuador.
            </p>
            <div className="grid sm:grid-cols-2 gap-3 text-xs">
              {[
                { label: "Planeación Comercial", val: "Calendarios, guiones y menciones estratégicas" },
                { label: "Contrato & Cobertura", val: "Tarifa CONSULTAR clara y factura SRI Ecuador" },
              ].map((row) => (
                <div
                  key={row.label}
                  className="p-3.5 rounded-2xl bg-black/25 border border-white/10"
                >
                  <div className="font-bold text-amber-300">{row.label}</div>
                  <div className="text-white/80 mt-0.5">{row.val}</div>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href={`/web/blogs/${meta.blogSlug}`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-slate-950 text-xs font-black transition-colors"
              >
                <BookOpen className="w-4 h-4" />
                Blog: Ventajas en Ecuador
              </Link>
              <Link
                href={`/web/newsletter/${meta.newsletterSlug}`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white text-xs font-bold transition-colors"
              >
                <Mail className="w-4 h-4" />
                Newsletter Oficial #01
              </Link>
              <Link
                href={meta.productPath}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-purple-600/40 hover:bg-purple-600/60 border border-purple-400/40 text-white text-xs font-bold transition-colors"
              >
                <Layers className="w-4 h-4" />
                Ver Producto en Tienda (CONSULTAR)
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
