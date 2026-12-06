"use client"

import React, { useMemo, useState } from "react"
import Link from "next/link"
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Cpu,
  MessageCircle,
  ShieldCheck,
  ShoppingCart,
  Sparkles,
  Truck,
  Zap,
} from "lucide-react"
import { useCart } from "@/context/CartContext"
import type { TransformadorVariantSpec } from "@/lib/transformadoresCatalog"

export interface TransformadorLiveItem extends TransformadorVariantSpec {
  dbId: string
}

const FILTER_TABS = [
  { id: "all", label: "Las 10 Variantes" },
  { id: "plug-12v-compacto", label: "12V Plug (1A / 2A / 3A)" },
  { id: "alta-potencia-12v", label: "12V Alta Corriente (5A–20A)" },
  { id: "especiales-voltaje", label: "5V / 9V / 24V DC y 16.5V AC" },
] as const

export default function TransformadoresClient({
  items,
}: {
  items: TransformadorLiveItem[]
}) {
  const { addToCart, totalItems } = useCart()
  const [selectedSku, setSelectedSku] = useState<string>(items[0]?.sku || "")
  const [filterTab, setFilterTab] = useState<string>("all")
  const [qty, setQty] = useState<number>(1)
  const [addedSku, setAddedSku] = useState<string | null>(null)

  const filteredItems = useMemo(() => {
    if (filterTab === "all") return items
    return items.filter((item) => item.subFamilyId === filterTab)
  }, [filterTab, items])

  const activeVariant =
    items.find((i) => i.sku === selectedSku) || filteredItems[0] || items[0]

  const handleAdd = (item: TransformadorLiveItem, count = 1) => {
    addToCart({
      id: item.dbId,
      name: item.name,
      price: item.pvp,
      quantity: count,
      image: item.image,
    })
    setAddedSku(item.sku)
    setTimeout(() => setAddedSku(null), 2200)
  }

  const whatsappUrl = activeVariant
    ? `https://wa.me/593963226319?text=${encodeURIComponent(
        `Hola ATOMIC! Me interesa el ${activeVariant.name} (SKU: ${activeVariant.sku}) - Variación ${activeVariant.shortLabel} a PVP $${activeVariant.pvp.toFixed(2)} (${qty} unid.).`
      )}`
    : "#"

  return (
    <div className="min-h-screen bg-[#050811] text-slate-100 font-sans selection:bg-cyan-500/30 pb-20">
      {/* Top Navbar */}
      <header className="sticky top-0 z-40 bg-[#050811]/90 backdrop-blur-xl border-b border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link
              href="/web"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-bold text-slate-200 transition-all"
            >
              <ArrowLeft size={14} />
              <span>Tienda Web</span>
            </Link>
            <div className="hidden sm:flex items-center gap-2 text-xs font-mono text-amber-300">
              <Zap size={14} />
              <span>TRANSFORMADORES & FUENTES · ECUADOR</span>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              href="/web/cart"
              className="px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs uppercase tracking-wider flex items-center gap-1.5 shadow-sm"
            >
              <ShoppingCart size={14} />
              <span>Carrito ({totalItems})</span>
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 space-y-14">
        {/* HERO + INTERACTIVE 10-VARIANT CONFIGURATOR */}
        <section className="space-y-8">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/15 border border-amber-400/40 text-amber-300 text-xs font-mono font-bold uppercase tracking-widest">
              <Sparkles size={13} /> Catálogo Especializado · 10 Variantes Ecuador
            </div>
            <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
              Transformadores y Fuentes{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-orange-400 to-cyan-300">
                Reguladas ATOMIC
              </span>
            </h1>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Las 10 variantes más vendidas y solicitadas en Ecuador para cámaras CCTV, alarmas DSC/Paradox, biométricos, routers, balanzas, impresoras POS e iluminación LED. Selecciona el voltaje y amperaje exacto que necesitas.
            </p>
          </div>

          {/* Interactive Configurator Box */}
          {activeVariant && (
            <div className="rounded-3xl bg-[#090f1e] border-2 border-amber-500/35 p-6 sm:p-8 shadow-2xl grid lg:grid-cols-12 gap-8 items-center">
              {/* Left Image Preview */}
              <div className="lg:col-span-5 bg-white rounded-3xl p-6 flex items-center justify-center relative aspect-square overflow-hidden border border-slate-200">
                <img
                  src={activeVariant.image}
                  alt={activeVariant.name}
                  className="w-full h-full object-contain max-h-80 transition-transform duration-300"
                />
                <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-slate-950 text-amber-300 font-mono text-[11px] font-black uppercase">
                  {activeVariant.shortLabel} · {activeVariant.wattage}
                </span>
                <span className="absolute top-3 right-3 px-3 py-1 rounded-full bg-emerald-600 text-white font-mono text-[10px] font-black uppercase">
                  {activeVariant.stock} disp.
                </span>
              </div>

              {/* Right Variant Selector & Specs */}
              <div className="lg:col-span-7 space-y-5">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                    <span className="px-2.5 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/40 font-bold">
                      {activeVariant.badge}
                    </span>
                    <span className="text-slate-400">SKU: {activeVariant.sku}</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-black text-white leading-snug">
                    {activeVariant.name}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {activeVariant.description}
                  </p>
                </div>

                {/* 10 Variant Selector Chips */}
                <div className="space-y-2">
                  <div className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400">
                    Selecciona Tu Variante (10 Modelos Disponibles):
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                    {items.map((v) => {
                      const active = v.sku === activeVariant.sku
                      return (
                        <button
                          key={v.sku}
                          type="button"
                          onClick={() => {
                            setSelectedSku(v.sku)
                            setQty(1)
                          }}
                          className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                            active
                              ? "bg-amber-500 text-slate-950 border-amber-300 shadow-lg"
                              : "bg-slate-900/90 text-slate-200 border-slate-700 hover:border-amber-400/50"
                          }`}
                        >
                          <div className="text-xs font-black font-mono leading-tight">
                            {v.shortLabel}
                          </div>
                          <div
                            className={`text-[11px] font-mono font-bold mt-0.5 ${
                              active ? "text-slate-900" : "text-emerald-400"
                            }`}
                          >
                            ${v.pvp.toFixed(2)}
                          </div>
                        </button>
                      )
                    })}
                  </div>
                </div>

                {/* Specs Matrix */}
                <div className="grid sm:grid-cols-2 gap-3 text-xs">
                  <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800">
                    <span className="text-[10px] font-mono text-slate-400 uppercase block">
                      Salida Eléctrica
                    </span>
                    <strong className="text-white">
                      {activeVariant.voltage} · {activeVariant.amperage} ({activeVariant.wattage})
                    </strong>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800">
                    <span className="text-[10px] font-mono text-slate-400 uppercase block">
                      Conector y Formato
                    </span>
                    <strong className="text-white">{activeVariant.connector}</strong>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {activeVariant.applications.map((app) => (
                    <span
                      key={app}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-950/50 border border-emerald-500/30 text-[11px] text-emerald-200"
                    >
                      <CheckCircle2 size={12} className="text-emerald-400" />
                      <span>{app}</span>
                    </span>
                  ))}
                </div>

                {/* Price + Actions */}
                <div className="pt-4 border-t border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 block">
                      PVP Oficial Ecuador (Inc. IVA)
                    </span>
                    <div className="flex items-baseline gap-2">
                      <span className="text-3xl sm:text-4xl font-black text-white font-mono">
                        ${activeVariant.pvp.toFixed(2)}
                      </span>
                      <span className="text-xs font-mono text-slate-400">USD / unid.</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <div className="inline-flex items-center rounded-xl border border-slate-700 bg-slate-900 overflow-hidden">
                      <button
                        type="button"
                        onClick={() => setQty((q) => Math.max(1, q - 1))}
                        className="px-3 py-2.5 text-sm font-black hover:bg-slate-800 cursor-pointer"
                      >
                        -
                      </button>
                      <span className="px-3 text-xs font-mono font-bold">{qty}</span>
                      <button
                        type="button"
                        onClick={() => setQty((q) => q + 1)}
                        className="px-3 py-2.5 text-sm font-black hover:bg-slate-800 cursor-pointer"
                      >
                        +
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleAdd(activeVariant, qty)}
                      className="px-5 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs uppercase tracking-wider flex items-center gap-2 cursor-pointer transition-all"
                    >
                      {addedSku === activeVariant.sku ? (
                        <>
                          <Check size={15} />
                          <span>Agregado</span>
                        </>
                      ) : (
                        <>
                          <ShoppingCart size={15} />
                          <span>Añadir al Carrito</span>
                        </>
                      )}
                    </button>

                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs uppercase tracking-wider flex items-center gap-2 transition-all"
                    >
                      <MessageCircle size={15} />
                      <span>Pedir por WhatsApp</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          )}
        </section>

        {/* FILTER + ALL 10 CARDS GRID */}
        <section className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
            <div>
              <h2 className="text-2xl font-black text-white">
                Todas las Variantes Disponibles ({filteredItems.length})
              </h2>
              <p className="text-xs text-slate-400">
                Haz clic en cualquier modelo para ver su ficha individual o agrégalo directamente al carrito.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {FILTER_TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilterTab(tab.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    filterTab === tab.id
                      ? "bg-amber-500 text-slate-950"
                      : "bg-slate-900 border border-slate-700 text-slate-300 hover:text-white"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {filteredItems.map((item) => (
              <div
                key={item.sku}
                className="rounded-2xl bg-[#090f1e] border border-slate-800 hover:border-amber-400/50 p-4 flex flex-col justify-between gap-4 transition-all"
              >
                <div className="space-y-3">
                  <div
                    onClick={() => setSelectedSku(item.sku)}
                    className="bg-white rounded-xl p-3 h-40 flex items-center justify-center relative cursor-pointer overflow-hidden"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="max-h-full max-w-full object-contain"
                    />
                    <span className="absolute top-2 left-2 px-2 py-0.5 rounded bg-slate-950 text-amber-300 font-mono text-[10px] font-black">
                      {item.shortLabel}
                    </span>
                  </div>

                  <div>
                    <div className="text-[10px] font-mono text-slate-400">{item.sku}</div>
                    <h3 className="text-xs font-bold text-white leading-snug mt-0.5 line-clamp-2">
                      {item.name}
                    </h3>
                    <div className="text-[11px] text-slate-400 mt-1">{item.formFactor}</div>
                  </div>
                </div>

                <div className="space-y-3 pt-2 border-t border-slate-800">
                  <div className="flex items-baseline justify-between">
                    <span className="text-xl font-black text-emerald-400 font-mono">
                      ${item.pvp.toFixed(2)}
                    </span>
                    <span className="text-[10px] font-mono text-slate-400">
                      Stock: {item.stock}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleAdd(item, 1)}
                      className="flex-1 py-2 px-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-[11px] uppercase cursor-pointer transition-all"
                    >
                      {addedSku === item.sku ? "✓ Listo" : "+ Carrito"}
                    </button>
                    <Link
                      href={`/web/product/${item.dbId}`}
                      className="py-2 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-[11px] font-bold text-slate-200 flex items-center gap-1"
                    >
                      <span>Ver</span>
                      <ArrowRight size={11} />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* TRUST STRIP */}
        <section className="grid sm:grid-cols-3 gap-4 pt-2">
          <div className="p-5 rounded-2xl bg-slate-900/70 border border-slate-800 flex items-start gap-3">
            <ShieldCheck size={20} className="text-emerald-400 shrink-0 mt-0.5" />
            <div>
              <h3 className="text-xs font-black text-white uppercase">Enchufes Estándar Ecuador</h3>
              <p className="text-xs text-slate-400 mt-1">
                Voltaje de entrada compatible con tomas 110V AC de Ecuador y protección ante sobrecargas.
              </p>
            </div>
          </div>
          <div className="p-5 rounded-2xl bg-slate-900/70 border border-slate-800 flex items-start gap-3">
            <Cpu size={20} className="text-cyan-400 shrink-0 mt-0.5" />
            <div>
              <h3 className="text-xs font-black text-white uppercase">Asesoría de Amperaje Exacto</h3>
              <p className="text-xs text-slate-400 mt-1">
                Te ayudamos a elegir el transformador correcto según la cantidad de cámaras, tiras LED o equipos.
              </p>
            </div>
          </div>
          <div className="p-5 rounded-2xl bg-slate-900/70 border border-slate-800 flex items-start gap-3">
            <Truck size={20} className="text-amber-400 shrink-0 mt-0.5" />
            <div>
              <h3 className="text-xs font-black text-white uppercase">Despacho a Todo el País</h3>
              <p className="text-xs text-slate-400 mt-1">
                Entregas inmediatas en Quito y envíos asegurados por Servientrega a las 24 provincias.
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
