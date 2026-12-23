"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Briefcase,
  CheckCircle2,
  Compass,
  Layers,
  Mail,
  MessageCircle,
  MonitorSmartphone,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import {
  SERVICE_PILLARS,
  SERVICE_PRODUCTS_META,
  SERVICES_BLOG_ARTICLES,
  ServiceDivisionId,
} from "@/lib/data/serviciosCatalog";
import { HUMAN_WHATSAPP_E164, buildWhatsAppUrl } from "@/lib/contacts";

const PILLAR_ICONS: Record<ServiceDivisionId, React.ComponentType<{ className?: string }>> = {
  "servicios-digitales": MonitorSmartphone,
  "servicios-outsourcing": Briefcase,
  "servicios-tecnicos-y-retoque": Wrench,
};

export default function ServiciosHubClient() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] font-sans antialiased selection:bg-[#1E3A8A] selection:text-white">
      {/* Sober Top Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <Link
              href="/web"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-colors shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Tienda ATOMIC</span>
            </Link>
            <div className="h-4 w-px bg-slate-200 hidden sm:block" />
            <span className="text-xs sm:text-sm font-bold tracking-tight text-slate-900 truncate">
              División Servicios Profesionales · Ecuador
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <Link
              href="/web/blogs"
              className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-colors"
            >
              <BookOpen className="w-3.5 h-3.5 text-slate-500" />
              Blogs SEO
            </Link>
            <Link
              href="/web/newsletter"
              className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-slate-500" />
              Newsletter
            </Link>
            <a
              href={buildWhatsAppUrl(
                HUMAN_WHATSAPP_E164,
                "Hola ATOMIC, deseo consultar por un servicio profesional (Digitales, Outsourcing o Técnicos y Retoque)."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#0F172A] hover:bg-[#1E293B] text-white text-xs font-semibold transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>Consultar · 096 904 3453</span>
            </a>
          </div>
        </div>
      </header>

      {/* Sober Executive Hero */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 lg:py-16 grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-[11px] font-semibold uppercase tracking-widest text-slate-600">
              <Compass className="w-3.5 h-3.5 text-[#1E3A8A]" />
              Red Coordinada de Cobertura · Quito · Guayaquil · Manta y Ecuador
            </div>
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-900 leading-[1.08]">
              Servicios Profesionales con{" "}
              <span className="text-[#1E3A8A]">Cobertura Integral</span>
            </h1>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
              Nuestra arquitectura de servicios nace para brindarte{" "}
              <strong className="text-slate-900">soporte real y sentimiento de cobertura</strong>{" "}
              en todo el país. Ponemos a tu disposición coordinable especialistas en áreas de{" "}
              <strong className="text-slate-900">planeación, industria e ingeniería</strong>,
              organizados en tres divisiones sobrias y transparentes bajo modalidad{" "}
              <span className="inline-block px-2 py-0.5 rounded bg-slate-100 border border-slate-200 font-mono text-xs font-bold text-slate-900">
                CONSULTAR
              </span>
              .
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href="#divisiones-servicios"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0F172A] hover:bg-[#1E293B] text-white text-xs font-bold transition-colors"
              >
                Explorar las 3 Divisiones
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
              <Link
                href="/servicios"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white hover:bg-slate-50 border border-slate-300 text-slate-700 text-xs font-semibold transition-colors"
              >
                Cobertura 221 Cantones (Seguridad & Tech)
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
            {[
              {
                t: "Planeación Coordinada",
                d: "Diagnóstico previo, alcance contractual definido y cronogramas realistas sin improvisación.",
              },
              {
                t: "Especialistas en Industria e Ingeniería",
                d: "Equipos multidisciplinarios integrados entre creatividad digital, electricidad y obra civil.",
              },
              {
                t: "Garantía 100% & Presupuesto CONSULTAR",
                d: "Evaluamos cada caso antes de cotizar para darte un presupuesto justo con respaldo SRI.",
              },
            ].map((item) => (
              <div
                key={item.t}
                className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200 space-y-1"
              >
                <div className="flex items-center gap-2 text-xs font-bold text-slate-900">
                  <ShieldCheck className="w-4 h-4 text-[#1E3A8A] shrink-0" />
                  <span>{item.t}</span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed pl-6">{item.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main 3 Sober Pillar Cards */}
      <main id="divisiones-servicios" className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-14">
        <div className="space-y-2 border-b border-slate-200 pb-4">
          <span className="text-[11px] font-bold uppercase tracking-widest text-slate-500">
            Directorio Estructural de Servicios
          </span>
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900">
            Tres Divisiones Especializadas a Tu Disposición
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {SERVICE_PILLARS.map((pillar) => {
            const Icon = PILLAR_ICONS[pillar.id];
            return (
              <section
                key={pillar.id}
                className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-7 flex flex-col justify-between shadow-xs hover:shadow-md hover:border-slate-300 transition-all"
              >
                <div className="space-y-5">
                  {/* Sober Pillar Header */}
                  <div className="space-y-3 border-b border-slate-100 pb-5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">
                        {pillar.eyebrow}
                      </span>
                      <div className="w-9 h-9 rounded-lg bg-slate-100 border border-slate-200 text-slate-800 flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4" />
                      </div>
                    </div>
                    <h3 className="text-xl font-black tracking-tight text-slate-900">
                      {pillar.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {pillar.summary}
                    </p>
                  </div>

                  {/* Coordination note */}
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 text-[11px] text-slate-700 leading-relaxed">
                    <strong className="text-slate-900 block mb-0.5">
                      Coordinación Técnica:
                    </strong>
                    {pillar.coordinationFocus}
                  </div>

                  {/* Clean Checklist */}
                  <ul className="space-y-2">
                    {pillar.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-start gap-2 text-xs text-slate-700 leading-relaxed"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-slate-700 shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Featured Service Items */}
                  <div className="space-y-2.5 pt-2">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      Servicios Activos &amp; Landings
                    </div>
                    {pillar.featuredItems.map((item) => (
                      <div
                        key={item.title}
                        className="p-3.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50/70 transition-colors space-y-2"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <Link
                            href={item.href}
                            className="text-xs font-bold text-slate-900 hover:text-[#1E3A8A] leading-snug"
                          >
                            {item.title}
                          </Link>
                          <span className="shrink-0 px-2 py-0.5 rounded bg-slate-100 border border-slate-200 font-mono text-[10px] font-bold text-slate-800">
                            {item.priceLabel}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-600 leading-snug">
                          {item.subtitle}
                        </p>
                        <div className="flex flex-wrap items-center gap-3 pt-0.5 text-[11px] font-semibold">
                          <Link
                            href={item.href}
                            className="text-[#1E3A8A] hover:underline inline-flex items-center gap-1"
                          >
                            Abrir página <ArrowRight className="w-3 h-3" />
                          </Link>
                          {item.blogHref && (
                            <Link
                              href={item.blogHref}
                              className="text-slate-600 hover:text-slate-900 hover:underline"
                            >
                              Blog SEO
                            </Link>
                          )}
                          {item.newsletterHref && (
                            <Link
                              href={item.newsletterHref}
                              className="text-slate-600 hover:text-slate-900 hover:underline"
                            >
                              Newsletter
                            </Link>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-6 mt-6 border-t border-slate-100">
                  <Link
                    href={pillar.primaryCtaHref}
                    className="w-full py-2.5 px-4 rounded-lg bg-[#0F172A] hover:bg-[#1E293B] text-white text-xs font-bold flex items-center justify-center gap-2 transition-colors"
                  >
                    <span>{pillar.primaryCtaLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </section>
            );
          })}
        </div>

        {/* 3 Newly Added Flyers Showcase (Direct Routing + CONSULTAR Product Links) */}
        <section className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-slate-200 pb-4">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-widest text-slate-500">
                Catálogo de Servicios Incorporados · Tarifa CONSULTAR
              </span>
              <h2 className="text-2xl font-black tracking-tight text-slate-900">
                Páginas Temáticas, Fichas en Tienda, Blogs &amp; Newsletters
              </h2>
            </div>
            <span className="text-xs font-medium text-slate-500">
              Cobertura Quito · Guayaquil · Manta y Todo Ecuador
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                divisionBadge: "Servicios Digitales",
                title: "Creación de Contenido para Negocios",
                desc: "Agencia de Contenido ATOMIC: mayor visibilidad, Videos y Reels de alto impacto, menciones estratégicas y paquetes Emprendedor, Crecimiento y Corporativo PRO.",
                image: SERVICE_PRODUCTS_META.contenido.primaryImage,
                landingHref: SERVICE_PRODUCTS_META.contenido.landingPath,
                productHref: SERVICE_PRODUCTS_META.contenido.productPath,
                blogHref: `/web/blogs/${SERVICE_PRODUCTS_META.contenido.blogSlug}`,
                newsletterHref: `/web/newsletter/${SERVICE_PRODUCTS_META.contenido.newsletterSlug}`,
              },
              {
                divisionBadge: "Servicios Técnicos y Retoque",
                title: "Electricidad Profesional",
                desc: "Instalaciones residenciales y comerciales, reparación de fallas y cortocircuitos, tableros, breakers, acometidas, iluminación y cableado con Trabajo 100% Garantizado.",
                image: SERVICE_PRODUCTS_META.electricidad.primaryImage,
                landingHref: SERVICE_PRODUCTS_META.electricidad.landingPath,
                productHref: SERVICE_PRODUCTS_META.electricidad.productPath,
                blogHref: `/web/blogs/${SERVICE_PRODUCTS_META.electricidad.blogSlug}`,
                newsletterHref: `/web/newsletter/${SERVICE_PRODUCTS_META.electricidad.newsletterSlug}`,
              },
              {
                divisionBadge: "Servicios Técnicos y Retoque",
                title: "Albañilería Profesional",
                desc: "Construcción y ampliaciones, muros, fachadas y bardas, enjarrados, revoques, acabados, colocación de pisos/azulejos y remodelaciones en general.",
                image: SERVICE_PRODUCTS_META.albanileria.primaryImage,
                landingHref: SERVICE_PRODUCTS_META.albanileria.landingPath,
                productHref: SERVICE_PRODUCTS_META.albanileria.productPath,
                blogHref: `/web/blogs/${SERVICE_PRODUCTS_META.albanileria.blogSlug}`,
                newsletterHref: `/web/newsletter/${SERVICE_PRODUCTS_META.albanileria.newsletterSlug}`,
              },
            ].map((card) => (
              <article
                key={card.title}
                className="bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col justify-between shadow-xs hover:shadow-md transition-all"
              >
                <div>
                  <Link
                    href={card.landingHref}
                    className="block relative aspect-[4/5] bg-slate-100 overflow-hidden border-b border-slate-200"
                  >
                    <img
                      src={card.image}
                      alt={card.title}
                      className="w-full h-full object-cover hover:scale-[1.02] transition-transform duration-500"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-white/95 border border-slate-200 text-[10px] font-bold uppercase tracking-wider text-slate-800 shadow-xs">
                      {card.divisionBadge}
                    </span>
                    <span className="absolute top-3 right-3 px-2.5 py-1 rounded-md bg-[#0F172A] text-white font-mono text-[10px] font-bold shadow-xs">
                      CONSULTAR
                    </span>
                  </Link>

                  <div className="p-5 space-y-2">
                    <h3 className="text-lg font-black text-slate-900">
                      {card.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {card.desc}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-2 space-y-2.5">
                  <div className="grid grid-cols-2 gap-2">
                    <Link
                      href={card.landingHref}
                      className="py-2 px-3 rounded-lg bg-[#0F172A] hover:bg-[#1E293B] text-white text-[11px] font-bold text-center transition-colors"
                    >
                      Landing Temática
                    </Link>
                    <Link
                      href={card.productHref}
                      className="py-2 px-3 rounded-lg bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-800 text-[11px] font-bold text-center transition-colors"
                    >
                      Ficha Producto
                    </Link>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-[11px]">
                    <Link
                      href={card.blogHref}
                      className="py-1.5 px-3 rounded-lg bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 font-semibold text-center"
                    >
                      Artículo Blog SEO
                    </Link>
                    <Link
                      href={card.newsletterHref}
                      className="py-1.5 px-3 rounded-lg bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 font-semibold text-center"
                    >
                      Edición Newsletter
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Blog Editorial Links Strip */}
        <section className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-[#1E3A8A]">
              <Layers className="w-4 h-4" />
              Artículos SEO Ecuador · Soporte &amp; Cobertura Coordinada
            </div>
            <h3 className="text-xl font-black text-slate-900">
              Guías sobre Ventajas en Ecuador, Planeación, Industria e Ingeniería
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Lee los análisis detallados de cada servicio: alcance contractual, ventajas frente
              a trabajos informales y cómo coordinamos especialistas multidisciplinarios para que
              tu proyecto cuente con cobertura total.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row flex-wrap gap-2.5 shrink-0">
            {SERVICES_BLOG_ARTICLES.map((b) => (
              <Link
                key={b.slug}
                href={`/web/blogs/${b.slug}`}
                className="px-3.5 py-2 rounded-lg bg-slate-50 hover:bg-slate-100 border border-slate-200 text-xs font-bold text-slate-800 transition-colors"
              >
                {b.division === "servicios-digitales"
                  ? "Blog: Contenido Negocios"
                  : b.slug.includes("electricidad")
                  ? "Blog: Electricidad Pro"
                  : "Blog: Albañilería Pro"}
              </Link>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
