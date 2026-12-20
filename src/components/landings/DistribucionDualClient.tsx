"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Package,
  ShoppingBag,
  Cpu,
  ArrowRight,
  Zap,
  Fan,
  Monitor,
  Keyboard,
  Battery,
  Cable,
  HardDrive,
  Power,
  Wifi,
  Printer,
  ShieldCheck,
  Truck,
  Sparkles,
  ShoppingCart,
  MessageCircle,
  CheckCircle2,
  Layers,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { ECOMMERCE_CATALOG, ECOMMERCE_CATEGORIES } from "@/lib/data/ecommerceZipCatalog";

const WHATSAPP_NUMBER = "593963226319";

const FEATURED_ECOM_PREVIEWS = [
  ECOMMERCE_CATALOG.find((x) => x.id === "ecom-002"),
  ECOMMERCE_CATALOG.find((x) => x.id === "ecom-028"),
  ECOMMERCE_CATALOG.find((x) => x.id === "ecom-046"),
  ECOMMERCE_CATALOG.find((x) => x.id === "ecom-185"),
  ECOMMERCE_CATALOG.find((x) => x.id === "ecom-200"),
  ECOMMERCE_CATALOG.find((x) => x.id === "ecom-291"),
].filter(Boolean) as typeof ECOMMERCE_CATALOG;

const TECH_SECTIONS = [
  {
    id: "cargadores",
    label: "Cargadores & Adaptadores",
    desc: "HP, Dell, Lenovo, Asus, Acer, Tipo-C PD y fuentes 12V/19V",
    icon: Zap,
  },
  {
    id: "ventiladores",
    label: "Ventiladores & Coolers",
    desc: "Ventiladores internos de laptop, cooling pads gamer y disipadores",
    icon: Fan,
  },
  {
    id: "pantallas",
    label: "Pantallas LED & Displays",
    desc: "Slim 30/40 pines FHD/HD para laptops y equipos All-in-One",
    icon: Monitor,
  },
  {
    id: "teclados",
    label: "Teclados de Laptop",
    desc: "Español/Latinoamérica HP, Dell, Lenovo, Asus, Acer y Toshiba",
    icon: Keyboard,
  },
  {
    id: "baterias",
    label: "Baterías & Power Banks",
    desc: "Baterías internas por modelo de laptop y bancos de carga rápida",
    icon: Battery,
  },
  {
    id: "pines",
    label: "Pines de Carga & DC Jack",
    desc: "Conectores internos por chasis para reparación electrónica",
    icon: Cpu,
  },
  {
    id: "flex",
    label: "Cables Flex & Bisagras",
    desc: "Flex de video eDP/LVDS, cables de disco HDD/SSD y bisagras",
    icon: Cable,
  },
  {
    id: "ram",
    label: "Memorias RAM & SSD",
    desc: "SO-DIMM DDR3/DDR4/DDR5, discos NVMe M.2 y enclosures SATA",
    icon: HardDrive,
  },
  {
    id: "fuentes",
    label: "Fuentes, UPS & Protección",
    desc: "Fuentes ATX 80 Plus, reguladores de voltaje y regletas 10A/15A",
    icon: Power,
  },
  {
    id: "redes",
    label: "Redes, Wi-Fi & Cables",
    desc: "Adaptadores USB Wi-Fi/BT, HDMI, VGA, UTP Cat6 y convertidores",
    icon: Wifi,
  },
  {
    id: "impresoras",
    label: "Repuestos de Impresoras",
    desc: "Bandas, dampers, bombas y chips para series Epson L3110/L4150",
    icon: Printer,
  },
  {
    id: "cctv",
    label: "Cases, CPUs, Motherboards & CCTV",
    desc: "Gabinetes ATX gamer, componentes de PC y accesorios de seguridad",
    icon: Layers,
  },
];

export default function DistribucionDualClient() {
  const { totalItems } = useCart();
  const [techTotal, setTechTotal] = useState<number>(1790);
  const [techCounts, setTechCounts] = useState<Record<string, number>>({});

  useEffect(() => {
    let active = true;
    fetch("/api/web/repuestos")
      .then((r) => r.json())
      .then((data) => {
        if (active && data?.success) {
          if (typeof data.total === "number" && data.total > 0) setTechTotal(data.total);
          if (data.counts) setTechCounts(data.counts);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-800 font-sans selection:bg-sky-500 selection:text-white">
      {/* ── HEADER (WHITE & SKY BLUE) ── */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-xl border-b border-slate-200 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <Link href="/web" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-sky-600 to-sky-400 flex items-center justify-center text-white shadow-md shadow-sky-500/20">
              <Package className="w-5 h-5" />
            </div>
            <div>
              <span className="text-sm sm:text-base font-black tracking-tight text-slate-900 uppercase">
                ATOMIC <span className="text-sky-600">DISTRIBUCIÓN</span>
              </span>
              <p className="text-[10px] sm:text-[11px] text-slate-500 font-medium">
                2 Divisiones Mayoristas · E-Commerce & Computación
              </p>
            </div>
          </Link>

          <div className="flex items-center gap-2">
            <Link
              href="/web/ecommerce"
              className="hidden md:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-sky-50 hover:bg-sky-100 border border-sky-200 text-sky-800 text-xs font-bold transition-colors"
            >
              <ShoppingBag className="w-3.5 h-3.5 text-sky-600" />
              <span>1. E-Commerce ({ECOMMERCE_CATALOG.length})</span>
            </Link>
            <Link
              href="/web/repuestos"
              className="hidden md:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-slate-100 hover:bg-sky-50 border border-slate-200 hover:border-sky-300 text-slate-800 text-xs font-bold transition-colors"
            >
              <Cpu className="w-3.5 h-3.5 text-sky-600" />
              <span>2. Computación MultiTecnología</span>
            </Link>
            <Link
              href="/web/cart"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white hover:bg-slate-50 border border-slate-200 text-slate-800 text-xs font-bold transition-colors"
            >
              <ShoppingCart className="w-4 h-4 text-sky-600" />
              <span className="hidden sm:inline">Carrito</span>
              {totalItems > 0 && (
                <span className="px-1.5 py-0.5 rounded-full bg-sky-600 text-white text-[10px] font-black leading-none">
                  {totalItems}
                </span>
              )}
            </Link>
          </div>
        </div>
      </header>

      {/* ── HERO INTRO ── */}
      <section className="bg-gradient-to-b from-white via-sky-50/60 to-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 pb-8 text-center space-y-4">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-100 border border-sky-200 text-sky-800 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-sky-600" />
            Dos Categorías Oficiales de Distribución en Ecuador
          </span>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-900 leading-[1.1] max-w-4xl mx-auto">
            Elige Tu Línea de{" "}
            <span className="text-sky-600">Distribución ATOMIC</span>
          </h1>

          <p className="text-sm sm:text-base text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Separamos claramente nuestras <strong>2 categorías de abastecimiento mayorista</strong> sobre una interfaz clara (blanco, gris suave y celeste) para que inspecciones cada repuesto, cargador, ventilador o artículo retail con total nitidez.
          </p>
        </div>

        {/* ── SIDE-BY-SIDE TWO PILLARS ── */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* PILLAR 1: E-COMMERCE */}
            <div className="rounded-3xl bg-white border-2 border-sky-200 shadow-lg shadow-sky-900/5 p-6 sm:p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-600 text-white text-[11px] font-black uppercase tracking-wider">
                    <ShoppingBag className="w-3.5 h-3.5" />
                    Categoría 1 · E-Commerce
                  </span>
                  <span className="px-3 py-1 rounded-full bg-sky-50 border border-sky-200 text-sky-800 text-xs font-bold">
                    {ECOMMERCE_CATALOG.length} Productos Listos
                  </span>
                </div>

                <div>
                  <h2 className="text-2xl sm:text-3xl font-black text-slate-900 leading-tight">
                    Distribución E-Commerce & Consumo Masivo
                  </h2>
                  <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                    Artículos de alta rotación para tiendas virtuales, redes sociales, ferias y locales comerciales: hogar, cocina, audio, gadgets, juguetes didácticos, belleza, mochilas y herramientas con precio por unidad y por mayor desde 3 unidades.
                  </p>
                </div>

                {/* 7 E-Commerce Categories */}
                <div className="flex flex-wrap gap-1.5">
                  {ECOMMERCE_CATEGORIES.filter((c) => c.id !== "todos").map((c) => (
                    <Link
                      key={c.id}
                      href="/web/ecommerce"
                      className="px-2.5 py-1 rounded-full bg-slate-100 hover:bg-sky-50 border border-slate-200 hover:border-sky-300 text-slate-700 hover:text-sky-800 text-[11px] font-semibold transition-colors"
                    >
                      {c.label}
                    </Link>
                  ))}
                </div>

                {/* 6 Mini Product Previews */}
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5 pt-1">
                  {FEATURED_ECOM_PREVIEWS.map((item) => (
                    <Link
                      key={item.id}
                      href="/web/ecommerce"
                      className="group rounded-xl bg-slate-50 border border-slate-200 hover:border-sky-400 overflow-hidden p-1 text-center transition-all"
                    >
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full aspect-square object-contain rounded-lg"
                      />
                      <span className="block text-[10px] font-black text-sky-700 mt-1">
                        ${item.wholesalePrice.toFixed(2)}
                      </span>
                    </Link>
                  ))}
                </div>

                <ul className="space-y-1.5 text-xs text-slate-700 pt-1">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0" />
                    <span>Catálogo completo organizado por categoría, precio y código COD</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0" />
                    <span>Precios mayoristas visibles desde 3 o 6 unidades (+ IVA)</span>
                  </li>
                </ul>
              </div>

              <Link
                href="/web/ecommerce"
                className="w-full py-3.5 px-6 rounded-2xl bg-sky-600 hover:bg-sky-700 text-white font-black text-sm uppercase tracking-wider shadow-md shadow-sky-600/20 flex items-center justify-center gap-2 transition-all"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Entrar a Catálogo E-Commerce ({ECOMMERCE_CATALOG.length})</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* PILLAR 2: COMPUTACIÓN & MULTITECNOLOGÍA */}
            <div className="rounded-3xl bg-white border-2 border-slate-200 shadow-lg shadow-slate-900/5 p-6 sm:p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-800 text-white text-[11px] font-black uppercase tracking-wider">
                    <Cpu className="w-3.5 h-3.5 text-sky-300" />
                    Categoría 2 · Computación
                  </span>
                  <span className="px-3 py-1 rounded-full bg-sky-50 border border-sky-200 text-sky-800 text-xs font-bold">
                    MultiTecnología V&V · {techTotal}+ SKUs
                  </span>
                </div>

                <div>
                  <h2 className="text-2xl sm:text-3xl font-black text-slate-900 leading-tight">
                    Distribución de Tecnología, Repuestos & Computación
                  </h2>
                  <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                    Línea especializada junto a nuestro proveedor <strong>MultiTecnología V&V</strong> y hardware de ensamble: cargadores por voltaje y punta, ventiladores/coolers, pantallas LED, teclados, baterías, pines de carga, flex, RAM, discos SSD, fuentes y repuestos de impresoras.
                  </p>
                </div>

                {/* Structured Mini Grid of Tech Sub-lines */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {TECH_SECTIONS.slice(0, 9).map((sec) => {
                    const Icon = sec.icon;
                    const count =
                      sec.id === "cctv"
                        ? (techCounts.cases || 0) + (techCounts.cpus || 0) + (techCounts.motherboards || 0) + (techCounts.cctv || 0)
                        : techCounts[sec.id] || 0;
                    return (
                      <Link
                        key={sec.id}
                        href={`/web/repuestos?cat=${sec.id}`}
                        className="p-2.5 rounded-xl bg-slate-50 hover:bg-sky-50 border border-slate-200 hover:border-sky-300 transition-all group"
                      >
                        <div className="flex items-center justify-between gap-1 mb-1">
                          <Icon className="w-4 h-4 text-sky-600" />
                          {count > 0 && (
                            <span className="text-[10px] font-bold text-slate-500 bg-white px-1.5 py-0.5 rounded-full border border-slate-200">
                              {count}
                            </span>
                          )}
                        </div>
                        <span className="text-xs font-bold text-slate-900 group-hover:text-sky-700 block truncate">
                          {sec.label}
                        </span>
                      </Link>
                    );
                  })}
                </div>

                <ul className="space-y-1.5 text-xs text-slate-700 pt-1">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0" />
                    <span>Catálogo completo conectado a MultiTecnología V&V (+1,790 referencias)</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0" />
                    <span>Trato distribuidor desde 6 unidades en cargadores, baterías y periféricos</span>
                  </li>
                </ul>
              </div>

              <div className="flex flex-col sm:flex-row gap-2.5">
                <Link
                  href="/web/repuestos"
                  className="flex-1 py-3.5 px-5 rounded-2xl bg-sky-600 hover:bg-sky-700 text-white font-black text-sm uppercase tracking-wider shadow-md shadow-sky-600/20 flex items-center justify-center gap-2 transition-all"
                >
                  <Cpu className="w-4 h-4" />
                  <span>Ir a Repuestos & PC ({techTotal}+)</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/web/cargadores-laptop"
                  className="py-3.5 px-4 rounded-2xl bg-slate-100 hover:bg-sky-50 border border-slate-200 hover:border-sky-300 text-slate-800 font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Zap className="w-4 h-4 text-sky-600" />
                  <span>Cargadores 6+ Uds</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FULL TECH DIRECTORY (MULTITECNOLOGÍA V&V) ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-sky-700">
              Acceso Directo por Especialidad · MultiTecnología V&V
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-1">
              Todas las Líneas de Distribución en Computación
            </h2>
          </div>
          <Link
            href="/web/repuestos"
            className="text-xs font-bold text-sky-700 hover:text-sky-800 flex items-center gap-1"
          >
            <span>Abrir buscador técnico completo</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {TECH_SECTIONS.map((sec) => {
            const Icon = sec.icon;
            const count = techCounts[sec.id] || 0;
            return (
              <Link
                key={sec.id}
                href={`/web/repuestos?cat=${sec.id}`}
                className="group rounded-2xl bg-white border border-slate-200 hover:border-sky-400 p-5 shadow-xs hover:shadow-md transition-all flex flex-col justify-between gap-3"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-xl bg-sky-50 border border-sky-200 flex items-center justify-center text-sky-600 group-hover:bg-sky-600 group-hover:text-white transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                    {count > 0 && (
                      <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[11px] font-bold">
                        {count} refs.
                      </span>
                    )}
                  </div>
                  <h3 className="text-sm font-black text-slate-900 group-hover:text-sky-700">
                    {sec.label}
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed">{sec.desc}</p>
                </div>
                <span className="text-xs font-bold text-sky-600 flex items-center gap-1">
                  <span>Ver repuestos</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* ── TRUST STRIP + WHATSAPP ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-16">
        <div className="rounded-3xl bg-white border border-sky-200 p-6 sm:p-8 shadow-sm grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-8 space-y-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-sky-700">
              Asesoría Comercial Directa en Ecuador
            </span>
            <h3 className="text-xl sm:text-2xl font-black text-slate-900">
              ¿Armas un pedido combinado de E-Commerce o Repuestos MultiTecnología?
            </h3>
            <div className="flex flex-wrap gap-4 pt-1 text-xs text-slate-600">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-sky-600" />
                Facturación Electrónica SRI
              </span>
              <span className="flex items-center gap-1.5">
                <Truck className="w-4 h-4 text-sky-600" />
                Envíos a las 24 provincias
              </span>
            </div>
          </div>

          <div className="md:col-span-4 flex flex-col sm:flex-row md:flex-col gap-2.5">
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                "Hola ATOMIC! Quiero asesoría sobre Distribución (E-Commerce / Computación MultiTecnología)."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 px-5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-sm"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Cotizar por WhatsApp</span>
            </a>
            <Link
              href="/presentaciones/importacion"
              className="w-full py-2.5 px-5 rounded-xl bg-sky-50 hover:bg-sky-100 border border-sky-200 text-sky-800 font-bold text-xs text-center transition-colors"
            >
              Ver Presentación Dual + PDF
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
