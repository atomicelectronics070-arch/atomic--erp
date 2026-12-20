"use client"

import React, { useState } from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import {
  Zap, ShieldCheck, MessageSquare, Truck, Percent, ShoppingBag, Cpu, Package
} from "lucide-react"

const CHARGERS = [
  {
    brand: "ASUS",
    name: "Cargador ASUS Original Punta Azul / Universal (65W 19V 3.42A)",
    unitPrice: 24.50,
    distributorPrice: 15.90,
    compatible: ["Zenbook", "Vivobook", "ROG", "TUF Gaming", "Series X/K"],
    type: "100% Original & Certificado"
  },
  {
    brand: "HP",
    name: "Cargador HP Punta Azul Smart Pin (45W / 65W 19.5V 3.33A)",
    unitPrice: 22.00,
    distributorPrice: 14.50,
    compatible: ["Pavilion", "Envy", "ProBook", "EliteBook", "Series 14/15"],
    type: "Original OEM & Genérico Triple A"
  },
  {
    brand: "DELL",
    name: "Cargador DELL Punta Redonda 4.5mm / 7.4mm (65W / 90W 19.5V)",
    unitPrice: 23.50,
    distributorPrice: 15.00,
    compatible: ["Inspiron", "Latitude", "Vostro", "XPS", "Precision"],
    type: "100% Original & Certificado"
  },
  {
    brand: "LENOVO",
    name: "Cargador Lenovo Punta Amarilla Slim Tip & Tipo C (65W 20V 3.25A)",
    unitPrice: 24.00,
    distributorPrice: 15.50,
    compatible: ["ThinkPad", "IdeaPad", "Yoga", "Legion", "V-Series"],
    type: "Original OEM & Genérico Triple A"
  },
  {
    brand: "APPLE",
    name: "Cargador Apple MagSafe 2 / USB-C PD (45W / 60W / 85W / 96W)",
    unitPrice: 38.00,
    distributorPrice: 25.00,
    compatible: ["MacBook Air M1/M2", "MacBook Pro Retina", "MacBook Pro 14/16"],
    type: "Grado A+ con Chip de Protección"
  }
]

export default function CargadoresLaptopClient() {
  const [quantity, setQuantity] = useState(6)
  const isDistributor = quantity >= 6

  const handleOrderWhatsApp = (c: typeof CHARGERS[0]) => {
    const pricePerUnit = isDistributor ? c.distributorPrice : c.unitPrice
    const total = (pricePerUnit * quantity).toFixed(2)

    const msg = `*PEDIDO CARGADORES PARA LAPTOP - ${isDistributor ? 'PRECIO DISTRIBUIDOR' : 'CONSUMIDOR FINAL'}*\n\n` +
      `*Marca/Modelo:* ${c.name}\n` +
      `*Cantidad:* ${quantity} Unidades\n` +
      `*Precio Unitario:* $${pricePerUnit} USD (${isDistributor ? 'Descuento Distribuidor 6+ Unidades' : 'PVP Normal'})\n` +
      `*TOTAL:* $${total} USD\n\n` +
      `_Deseo coordinar la entrega y factura comercial._`

    window.open(`https://wa.me/593963226319?text=${encodeURIComponent(msg)}`, '_blank')
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-800 font-sans selection:bg-sky-500 selection:text-white">
      {/* Top Dual Distribution Bar */}
      <div className="bg-sky-50 border-b border-sky-200 py-2 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-bold text-sky-900 flex items-center gap-1.5">
            <Package size={14} className="text-sky-600" />
            DISTRIBUCIÓN COMPUTACIÓN · CARGADORES MULTITECNOLOGÍA
          </span>
          <div className="flex flex-wrap gap-1.5">
            <Link
              href="/web/distribucion"
              className="px-3 py-1 rounded-full bg-white hover:bg-sky-100 border border-slate-200 font-semibold text-slate-700"
            >
              Hub Distribución
            </Link>
            <Link
              href="/web/ecommerce"
              className="px-3 py-1 rounded-full bg-white hover:bg-sky-100 border border-sky-200 font-bold text-sky-800 flex items-center gap-1"
            >
              <ShoppingBag size={12} /> Ir a E-Commerce
            </Link>
            <Link
              href="/web/repuestos?cat=cargadores"
              className="px-3 py-1 rounded-full bg-sky-600 text-white font-bold flex items-center gap-1"
            >
              <Cpu size={12} /> Ver 230+ Cargadores en Bodega
            </Link>
          </div>
        </div>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-xl border-b border-slate-200 shadow-xs">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/web" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-sky-600 to-sky-400 flex items-center justify-center shadow-md shadow-sky-500/20">
              <Zap className="text-white" size={20} />
            </div>
            <div>
              <span className="text-base sm:text-lg font-black tracking-tight text-slate-900">
                ATOMIC <span className="text-sky-600">CARGADORES & REPUESTOS</span>
              </span>
              <span className="hidden sm:inline-block ml-2 text-[11px] px-2.5 py-0.5 rounded-full bg-sky-50 text-sky-700 border border-sky-200 font-bold">
                Distribuidor 6+ Unidades
              </span>
            </div>
          </Link>

          <Link
            href="/web/repuestos"
            className="px-4 py-2 rounded-full bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs transition-all shadow-xs"
          >
            Ver Todo Repuestos & Ventiladores →
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="pt-12 pb-10 bg-gradient-to-b from-white via-sky-50/60 to-[#F8FAFC] border-b border-slate-200 px-6 text-center">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="max-w-7xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-100 border border-sky-200 text-sky-800 text-xs font-bold uppercase tracking-wider mb-5">
            <Percent size={14} className="text-sky-600" /> Trato de Distribuidor Mayorista • MultiTecnología V&V
          </div>
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 max-w-5xl mx-auto leading-tight">
            Compra 6 Unidades y Ten Trato de{" "}
            <span className="text-sky-600">Distribuidor Exclusivo</span>
          </h1>
          <p className="text-slate-600 text-sm sm:text-lg max-w-3xl mx-auto mt-4">
            Traemos cargadores 100% originales y genéricos Triple A con total transparencia. A partir de 1 unidad precio de consumidor final; desde{" "}
            <strong className="text-slate-900">6 unidades precio de distribuidor</strong> para maximizar tu margen.
          </p>

          {/* Quantity Selector */}
          <div className="mt-7 inline-flex flex-wrap items-center justify-center gap-2 p-2.5 rounded-2xl bg-white border border-slate-200 shadow-xs">
            <span className="text-xs font-bold text-slate-600 px-2">Selecciona Cantidad:</span>
            <div className="flex flex-wrap items-center gap-1.5">
              {[1, 6, 12, 24].map((q) => (
                <button
                  key={q}
                  onClick={() => setQuantity(q)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    quantity === q
                      ? "bg-sky-600 text-white shadow-sm"
                      : "bg-slate-100 text-slate-700 hover:bg-sky-50 hover:text-sky-800"
                  }`}
                >
                  {q} {q === 1 ? 'Unidad (PVP)' : 'Unidades (Distribuidor)'}
                </button>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      {/* Catalog Grid */}
      <main className="max-w-7xl mx-auto px-6 py-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CHARGERS.map((c, idx) => {
            const currentUnitPrice = isDistributor ? c.distributorPrice : c.unitPrice
            const totalPack = (currentUnitPrice * quantity).toFixed(2)

            return (
              <div
                key={idx}
                className="rounded-3xl bg-white border border-slate-200 overflow-hidden hover:border-sky-400 transition-all flex flex-col justify-between group shadow-xs hover:shadow-lg"
              >
                <div className="p-7">
                  <div className="flex items-center justify-between mb-4">
                    <span className="px-3 py-1 rounded-full bg-sky-50 text-sky-800 text-xs font-black uppercase tracking-wider border border-sky-200">
                      {c.brand}
                    </span>
                    {isDistributor && (
                      <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold">
                        Precio Mayorista
                      </span>
                    )}
                  </div>

                  <h3 className="text-lg font-black text-slate-900 group-hover:text-sky-700 transition-colors">
                    {c.name}
                  </h3>
                  <span className="text-xs text-slate-500 block mt-1">{c.type}</span>

                  <div className="mt-5 space-y-2">
                    <h4 className="text-[11px] font-bold uppercase text-slate-500 tracking-wider">
                      Compatibilidad Comprobada:
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {c.compatible.map((m, mIdx) => (
                        <span key={mIdx} className="px-2.5 py-0.5 rounded-md bg-slate-100 border border-slate-200 text-[11px] text-slate-700 font-medium">
                          {m}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="p-7 pt-5 border-t border-slate-100 bg-slate-50/70">
                  <div className="flex items-baseline justify-between mb-4">
                    <div>
                      <span className="text-xs text-slate-500 block">Precio por unidad ({quantity} u.):</span>
                      <span className="text-2xl font-black text-sky-700">${currentUnitPrice.toFixed(2)} USD</span>
                      {isDistributor && (
                        <span className="text-xs text-slate-400 line-through ml-2">${c.unitPrice.toFixed(2)}</span>
                      )}
                    </div>
                    <div className="text-right">
                      <span className="text-xs text-slate-500 block">Total del Lote:</span>
                      <span className="text-lg font-black text-emerald-700">${totalPack} USD</span>
                    </div>
                  </div>

                  <button
                    onClick={() => handleOrderWhatsApp(c)}
                    className="w-full py-3 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-sm shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <MessageSquare size={16} />
                    <span>Pedir Lote por WhatsApp</span>
                  </button>
                </div>
              </div>
            )
          })}
        </div>

        {/* Transparency Banner */}
        <div className="mt-12 p-8 rounded-3xl bg-white border border-sky-200 shadow-xs grid sm:grid-cols-3 gap-6 text-center text-xs">
          <div>
            <ShieldCheck size={28} className="text-sky-600 mx-auto mb-2" />
            <strong className="block text-slate-900 text-sm">Transparencia Total</strong>
            <span className="text-slate-600">Te indicamos con exactitud si el repuesto es 100% original o genérico Triple A.</span>
          </div>
          <div>
            <Zap size={28} className="text-sky-600 mx-auto mb-2" />
            <strong className="block text-slate-900 text-sm">Protección Integrada</strong>
            <span className="text-slate-600">Protección contra sobrecargas, sobrecalentamiento y cortocircuitos.</span>
          </div>
          <div>
            <Truck size={28} className="text-sky-600 mx-auto mb-2" />
            <strong className="block text-slate-900 text-sm">Despacho Inmediato</strong>
            <span className="text-slate-600">Envíos express en 24 horas a talleres y locales en todo el país.</span>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-12 border-t border-slate-200 bg-white py-10 text-center text-slate-500 text-xs">
        <p>© 2026 Atomic Industries. Línea de Cargadores, Ventiladores, Pantallas y Repuestos MultiTecnología V&V.</p>
      </footer>
    </div>
  )
}
