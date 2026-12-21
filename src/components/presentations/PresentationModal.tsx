"use client";

import React, { useState, useEffect } from "react";
import {
  X,
  ShoppingCart,
  CheckCircle2,
  MessageCircle,
  Sparkles,
  Package,
  ShieldCheck,
  Send,
  Layers,
  Minus,
  Plus,
  Building2,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { PresentationProduct } from "@/lib/pdf/presentationPdf";
import { PresentationConfig, PresentationSlug } from "@/lib/data/presentationsConfig";
import { getAccentPalette, SafeProductImg } from "./presentationTheme";

interface PresentationModalProps {
  open: boolean;
  onClose: () => void;
  slug: PresentationSlug;
  accentColor: PresentationConfig["accentColor"];
  product: PresentationProduct | null;
  retailWholesaleMode?: boolean;
  modularPresets?: string[];
}

export default function PresentationModal({
  open,
  onClose,
  slug,
  accentColor,
  product,
  retailWholesaleMode = false,
  modularPresets = [],
}: PresentationModalProps) {
  const { addToCart } = useCart();
  const palette = getAccentPalette(accentColor);
  const isLight = slug === "importacion";

  const isIntakeMode = slug === "desarrollo" || retailWholesaleMode;

  const [qty, setQty] = useState(1);
  const [addedFeedback, setAddedFeedback] = useState(false);

  // Project / Wholesale Intake Form State
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("Quito");
  const [businessType, setBusinessType] = useState("");
  const [selectedModules, setSelectedModules] = useState<string[]>([]);
  const [projectExplanation, setProjectExplanation] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedOk, setSubmittedOk] = useState(false);

  useEffect(() => {
    if (open) {
      setQty(1);
      setAddedFeedback(false);
      setSubmitError(null);
      setSubmittedOk(false);
      if (product?.sku === "DEV-MODULAR-ASOCIADA") {
        setSelectedModules(["POS & Facturación Electrónica SRI Automática", "Inventario Multi-Bodega, Kardex & Alertas de Stock"]);
      } else {
        setSelectedModules([]);
      }
    }
  }, [open, product?.id, product?.sku, retailWholesaleMode]);

  if (!open) return null;

  const heroImage =
    product?.image ||
    (retailWholesaleMode ? "/images/presentaciones/imp-retail-lote.jpg" : "/images/presentaciones/dev-erp-modular.jpg");

  const toggleModule = (mod: string) => {
    setSelectedModules((prev) =>
      prev.includes(mod) ? prev.filter((m) => m !== mod) : [...prev, mod]
    );
  };

  const renderSpecsList = (specs: Record<string, any> | null): { label: string; value: string }[] => {
    if (!specs || typeof specs !== "object") return [];
    const rows: { label: string; value: string }[] = [];
    for (const [k, v] of Object.entries(specs)) {
      if (v === null || v === undefined || v === "") continue;
      if (Array.isArray(v)) {
        rows.push({ label: k, value: v.join(" • ") });
      } else if (typeof v === "object") {
        rows.push({ label: k, value: JSON.stringify(v) });
      } else {
        rows.push({ label: k, value: String(v) });
      }
    }
    return rows.slice(0, 8);
  };

  const specRows = renderSpecsList(product?.specs || null);

  const handleAddToCart = () => {
    if (!product) return;
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      quantity: qty,
      image: product.image,
    });
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 2200);
  };

  const buildWhatsappText = () => {
    if (retailWholesaleMode) {
      return `Hola ATOMIC! Deseo cotización mayorista en Distribución E-Commerce / MultiTecnología.\n• Nombre/Negocio: ${name || "Sin especificar"}\n• Ciudad: ${city}\n• Líneas de interés / Proyecto: ${projectExplanation || "Hogar, tecnología, mochilas, juguetes o repuestos MultiTecnología"}`;
    }
    if (slug === "desarrollo" && product) {
      return `Hola ATOMIC! Me interesa el ticket ${product.sku} (${product.name} - Ref $${product.price.toFixed(2)}).\n• Empresa/Contacto: ${name || "Cliente Web"}\n• Giro de negocio: ${businessType || "Comercial"}\n• Módulos seleccionados: ${selectedModules.join(", ") || "Por definir"}\n• Explicación del proyecto: ${projectExplanation || "Solicito asesoría técnica"}`;
    }
    if (product) {
      return `Hola ATOMIC! Solicito información / proforma de:\n• SKU: ${product.sku}\n• Producto: ${product.name}\n• PVP Referencial: $${product.price.toFixed(2)}\n• Cantidad: ${qty}`;
    }
    return "Hola ATOMIC, solicito asesoría.";
  };

  const handleIntakeSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    if (!name.trim()) {
      setSubmitError("Ingresa tu nombre o nombre de empresa.");
      return;
    }
    if (!phone.trim() || phone.trim().length < 7) {
      setSubmitError("Ingresa un número de WhatsApp válido para contactarte.");
      return;
    }
    if (!email.trim() || !email.includes("@")) {
      setSubmitError("Ingresa un correo electrónico válido.");
      return;
    }
    if (!projectExplanation.trim() || projectExplanation.trim().length < 10) {
      setSubmitError("Por favor explícanos brevemente tu proyecto o los productos/módulos que necesitas.");
      return;
    }

    setSubmitting(true);
    try {
      const sourceLabel = retailWholesaleMode
        ? "PRESENTACION-IMPORTACION-RETAIL-LOTE"
        : `PRESENTACION-DESARROLLO-${product?.sku || "GENERAL"}`;

      const fullRequirement = [
        product ? `Ticket: [${product.sku}] ${product.name} ($${product.price.toFixed(2)})` : "Pre-Registro Lote Retail Chino",
        businessType ? `Giro: ${businessType}` : "",
        selectedModules.length > 0 ? `Módulos/Alcance: ${selectedModules.join(" | ")}` : "",
        `Explicación del proyecto: ${projectExplanation.trim()}`,
      ]
        .filter(Boolean)
        .join("\n");

      const res = await fetch("/api/web/landing-lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          email: email.trim(),
          city: city.trim() || "Ecuador",
          source: sourceLabel,
          requirement: fullRequirement,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || "No se pudo registrar tu requerimiento.");
      }

      setSubmittedOk(true);
    } catch (err: any) {
      setSubmitError(err?.message || "Error de conexión. Puedes enviarlo directo por WhatsApp.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className={`fixed inset-0 z-[90] flex items-center justify-center p-3 sm:p-5 overflow-y-auto ${
        isLight ? "bg-slate-900/45 backdrop-blur-xs" : "bg-black/80 backdrop-blur-md"
      }`}
      onClick={onClose}
    >
      <div
        className={`relative w-full max-w-4xl rounded-3xl shadow-2xl overflow-hidden my-auto max-h-[94vh] flex flex-col border ${
          isLight
            ? "bg-white border-sky-200 text-slate-900"
            : "bg-[#0c111d] border-slate-700/80 text-white"
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div
          className={`flex items-center justify-between px-5 sm:px-7 py-4 border-b ${
            isLight
              ? "border-slate-200 bg-sky-50/70"
              : "border-slate-800 bg-slate-950/70"
          }`}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <span
              className={
                isLight
                  ? "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider border bg-white border-sky-200 text-sky-800"
                  : `inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider border ${palette.badgeBg} ${palette.badgeBorder} ${palette.text}`
              }
            >
              {isIntakeMode ? <Sparkles className="w-3.5 h-3.5" /> : <Package className="w-3.5 h-3.5" />}
              {retailWholesaleMode
                ? "Distribución Mayorista · E-Commerce & PC"
                : product?.subcategoryLabel || "Detalle Verificado"}
            </span>
            {product?.sku && (
              <span className={`hidden sm:inline text-xs font-mono truncate ${isLight ? "text-slate-600" : "text-slate-400"}`}>
                SKU: {product.sku}
              </span>
            )}
          </div>
          <button
            onClick={onClose}
            aria-label="Cerrar ventana"
            className={
              isLight
                ? "p-2 rounded-xl bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 transition-colors"
                : "p-2 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
            }
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="overflow-y-auto p-5 sm:p-7">
          {!isIntakeMode && product ? (
            /* ═══ MODE A: PHYSICAL PRODUCT INSPECT MODAL ═══ */
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
              <div className="md:col-span-5 bg-slate-50 rounded-2xl p-4 flex items-center justify-center border border-slate-200 min-h-[260px]">
                <SafeProductImg
                  src={product.image}
                  alt={product.name}
                  className="max-h-[280px] w-auto object-contain rounded-lg"
                />
              </div>

              <div className="md:col-span-7 space-y-4">
                <div>
                  <p className="text-xs font-mono text-slate-500 uppercase tracking-wider">
                    {product.categoryName} · {product.provider}
                  </p>
                  <h3 className={`text-xl sm:text-2xl font-bold leading-snug mt-1 ${isLight ? "text-slate-900" : "text-white"}`}>
                    {product.name}
                  </h3>
                </div>

                <div
                  className={
                    isLight
                      ? "flex flex-wrap items-baseline gap-4 py-3 px-4 rounded-2xl bg-sky-50 border border-sky-200"
                      : "flex flex-wrap items-baseline gap-4 py-3 px-4 rounded-2xl bg-slate-900/90 border border-slate-800"
                  }
                >
                  <div>
                    <span className="text-[11px] uppercase tracking-wider text-slate-500 block">
                      PVP Oficial (IVA 15% Incluido)
                    </span>
                    <span className={`text-3xl font-black ${isLight ? "text-sky-700" : palette.text}`}>
                      ${product.price.toFixed(2)}
                    </span>
                  </div>
                  <div className="ml-auto text-right">
                    <span
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${
                        product.stock > 0
                          ? isLight
                            ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                            : "bg-emerald-500/15 text-emerald-300 border border-emerald-500/30"
                          : isLight
                          ? "bg-sky-100 text-sky-800 border border-sky-300"
                          : "bg-amber-500/15 text-amber-300 border border-amber-500/30"
                      }`}
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      {product.stock > 0 ? `Stock Activo (${product.stock} u.)` : "Disponible Bajo Pedido"}
                    </span>
                  </div>
                </div>

                {product.description && (
                  <p className={`text-sm leading-relaxed ${isLight ? "text-slate-600" : "text-slate-300"}`}>
                    {product.description}
                  </p>
                )}

                {specRows.length > 0 && (
                  <div
                    className={
                      isLight
                        ? "rounded-2xl bg-slate-50 border border-slate-200 p-3.5 space-y-1.5"
                        : "rounded-2xl bg-slate-900/60 border border-slate-800 p-3.5 space-y-1.5"
                    }
                  >
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2">
                      Ficha & Especificaciones Técnicas
                    </p>
                    {specRows.map((row) => (
                      <div
                        key={row.label}
                        className={`flex justify-between gap-3 text-xs border-b pb-1 last:border-b-0 last:pb-0 ${
                          isLight ? "border-slate-200" : "border-slate-800/70"
                        }`}
                      >
                        <span className="text-slate-500 capitalize">{row.label}:</span>
                        <span className={`font-medium text-right ${isLight ? "text-slate-800" : "text-slate-200"}`}>
                          {row.value}
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <div
                    className={
                      isLight
                        ? "flex items-center rounded-xl bg-slate-100 border border-slate-200"
                        : "flex items-center rounded-xl bg-slate-900 border border-slate-700"
                    }
                  >
                    <button
                      type="button"
                      onClick={() => setQty((q) => Math.max(1, q - 1))}
                      className={`p-2.5 ${isLight ? "text-slate-700 hover:text-slate-900" : "text-slate-300 hover:text-white"}`}
                      aria-label="Disminuir cantidad"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className={`px-3 text-sm font-bold min-w-[2rem] text-center ${isLight ? "text-slate-900" : "text-white"}`}>
                      {qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQty((q) => q + 1)}
                      className={`p-2.5 ${isLight ? "text-slate-700 hover:text-slate-900" : "text-slate-300 hover:text-white"}`}
                      aria-label="Aumentar cantidad"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={handleAddToCart}
                    className={
                      isLight
                        ? "flex-1 min-w-[180px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-bold text-sm text-white transition-all shadow-sm bg-sky-600 hover:bg-sky-700"
                        : `flex-1 min-w-[180px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-bold text-sm text-white transition-all shadow-lg ${palette.btnBg} ${palette.btnHover}`
                    }
                  >
                    {addedFeedback ? (
                      <>
                        <CheckCircle2 className="w-4 h-4" />
                        ¡Añadido al Carrito!
                      </>
                    ) : (
                      <>
                        <ShoppingCart className="w-4 h-4" />
                        Añadir al Carrito
                      </>
                    )}
                  </button>

                  <a
                    href={`https://wa.me/593963226319?text=${encodeURIComponent(buildWhatsappText())}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-bold text-sm bg-emerald-600 hover:bg-emerald-500 text-white transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    WhatsApp
                  </a>
                </div>

                <div className="flex items-center gap-2 text-xs text-slate-500 pt-1">
                  <ShieldCheck className={`w-4 h-4 shrink-0 ${isLight ? "text-sky-600" : "text-emerald-400"}`} />
                  <span>Factura electrónica SRI · Envíos Servientrega a las 24 provincias desde Quito.</span>
                </div>
              </div>
            </div>
          ) : (
            /* ═══ MODE B: INTERACTIVE PROJECT LANDING & CUADRO EXPLICATIVO (DESARROLLO + IMPORTACION RETAIL) ═══ */
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Left: Solution Landing Pitch */}
              <div className="lg:col-span-5 space-y-4">
                <div
                  className={
                    isLight
                      ? "relative rounded-2xl overflow-hidden border border-sky-200 bg-white shadow-xs"
                      : "relative rounded-2xl overflow-hidden border border-slate-700/80 bg-slate-900"
                  }
                >
                  <img
                    src={retailWholesaleMode ? "/images/ecommerce-catalogo/ecom-046.jpg" : heroImage}
                    alt={product?.name || "Lote Comercial de Distribución"}
                    className="w-full h-48 object-cover"
                  />
                  <div
                    className={
                      isLight
                        ? "p-4 bg-sky-50 border-t border-sky-100"
                        : "p-4 bg-gradient-to-t from-slate-950 via-slate-950/90 to-slate-900"
                    }
                  >
                    <p className={`text-[11px] font-bold uppercase tracking-wider ${isLight ? "text-sky-700" : palette.text}`}>
                      {retailWholesaleMode
                        ? "DISTRIBUCIÓN MAYORISTA · E-COMMERCE & PC"
                        : `TICKET EN PRODUCCIÓN · ${product?.sku}`}
                    </p>
                    <h3 className={`text-lg font-bold mt-1 leading-snug ${isLight ? "text-slate-900" : "text-white"}`}>
                      {retailWholesaleMode
                        ? "Cotización por Lote Especial (E-Commerce 320 + MultiTecnología)"
                        : product?.name}
                    </h3>
                    {product && !retailWholesaleMode && (
                      <div className="mt-3 flex items-baseline gap-2">
                        <span className="text-xs text-slate-500">Inversión base desde:</span>
                        <span className={`text-2xl font-black ${isLight ? "text-sky-700" : palette.text}`}>
                          ${product.price.toFixed(2)}
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {product?.description && !retailWholesaleMode && (
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed bg-slate-900/70 p-3.5 rounded-2xl border border-slate-800">
                    {product.description}
                  </p>
                )}

                {retailWholesaleMode ? (
                  <div
                    className={
                      isLight
                        ? "rounded-2xl bg-sky-50 border border-sky-200 p-4 space-y-2 text-xs text-slate-700"
                        : "rounded-2xl bg-amber-950/25 border border-amber-500/30 p-4 space-y-2 text-xs text-amber-100/90"
                    }
                  >
                    <p className={`font-bold uppercase tracking-wider ${isLight ? "text-sky-800" : "text-amber-300"}`}>
                      Catálogo Activo en Tonos Claros
                    </p>
                    <p>
                      Ya puedes ver los 320 productos de E-Commerce con precio unidad y por mayor (3+ u.) en{" "}
                      <strong>/web/ecommerce</strong> y todos los repuestos MultiTecnología V&amp;V en <strong>/web/repuestos</strong>.
                      Usa este formulario si deseas proforma formal o lote mixto especial.
                    </p>
                  </div>
                ) : (
                  <>
                    {specRows.length > 0 && (
                      <div className="rounded-2xl bg-slate-900/70 border border-slate-800 p-4 space-y-2">
                        <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                          Alcance Técnico del Ticket
                        </p>
                        {specRows.map((row) => (
                          <div key={row.label} className="text-xs text-slate-300 flex gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                            <span>
                              <strong className="text-white capitalize">{row.label}:</strong> {row.value}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}

                    {product?.sku === "DEV-MODULAR-ASOCIADA" && (
                      <div className="rounded-2xl bg-cyan-950/30 border border-cyan-500/30 p-4 space-y-1.5 text-xs text-cyan-100">
                        <div className="flex items-center gap-2 font-bold text-cyan-300">
                          <Building2 className="w-4 h-4" />
                          <span>Implementación Vía Empresa Asociada</span>
                        </div>
                        <p className="text-slate-300 leading-relaxed">
                          Entregamos sistemas modulares listos para operar según tu giro de negocio,
                          activando únicamente los módulos administrativos necesarios y dejándolo funcionando con tu equipo.
                        </p>
                      </div>
                    )}
                  </>
                )}
              </div>

              {/* Right: Landing Form with Cuadro Explicativo del Proyecto */}
              <div
                className={
                  isLight
                    ? "lg:col-span-7 bg-slate-50 border border-slate-200 rounded-2xl p-5 sm:p-6"
                    : "lg:col-span-7 bg-slate-900/80 border border-slate-800 rounded-2xl p-5 sm:p-6"
                }
              >
                {submittedOk ? (
                  <div className="py-6 text-center space-y-4">
                    <div className="w-14 h-14 mx-auto rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-500">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <h4 className={`text-xl font-bold ${isLight ? "text-slate-900" : "text-white"}`}>
                      ¡Proyecto Registrado en ATOMIC Solutions!
                    </h4>
                    <p className={`text-sm max-w-md mx-auto ${isLight ? "text-slate-600" : "text-slate-300"}`}>
                      Hemos guardado tu requerimiento con tu explicación del proyecto. Un asesor de ingeniería / importaciones se pondrá en contacto contigo.
                    </p>
                    <div className="pt-2 flex flex-wrap justify-center gap-3">
                      <a
                        href={`https://wa.me/593963226319?text=${encodeURIComponent(buildWhatsappText())}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm transition-colors"
                      >
                        <MessageCircle className="w-4 h-4" />
                        Enviar Resumen Directo a WhatsApp
                      </a>
                      <button
                        type="button"
                        onClick={onClose}
                        className={
                          isLight
                            ? "px-5 py-3 rounded-xl bg-white border border-slate-200 hover:bg-slate-100 text-slate-800 text-sm font-semibold"
                            : "px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-sm font-semibold"
                        }
                      >
                        Volver a la Presentación
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleIntakeSubmit} className="space-y-4">
                    <div>
                      <h4 className={`text-lg font-bold ${isLight ? "text-slate-900" : "text-white"}`}>
                        {retailWholesaleMode
                          ? "Solicitar Cupo & Lista de Precios Mayoristas"
                          : "Landing de Levantamiento: Cuéntanos tu Proyecto"}
                      </h4>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Completa tus datos y explica cómo opera tu negocio para prepararte una proforma real.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-1">
                          Nombre / Empresa *
                        </label>
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Ej. Ferretería Los Andes / Carlos Pérez"
                          className={
                            isLight
                              ? "w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-sky-500"
                              : "w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
                          }
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-1">
                          WhatsApp / Celular *
                        </label>
                        <input
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="Ej. 0991234567"
                          className={
                            isLight
                              ? "w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-sky-500"
                              : "w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
                          }
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-1">
                          Correo Electrónico *
                        </label>
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="correo@tuempresa.com"
                          className={
                            isLight
                              ? "w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-sky-500"
                              : "w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
                          }
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-1">
                          Ciudad & Giro de Negocio
                        </label>
                        <input
                          type="text"
                          value={businessType ? `${city} - ${businessType}` : city}
                          onChange={(e) => {
                            const val = e.target.value;
                            if (val.includes("-")) {
                              const [c, ...rest] = val.split("-");
                              setCity(c.trim());
                              setBusinessType(rest.join("-").trim());
                            } else {
                              setCity(val);
                            }
                          }}
                          placeholder="Quito - Comercial / Tienda / Clínica"
                          className={
                            isLight
                              ? "w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-sky-500"
                              : "w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
                          }
                        />
                      </div>
                    </div>

                    {modularPresets.length > 0 && !retailWholesaleMode && (
                      <div>
                        <label className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-2">
                          <Layers className="w-3.5 h-3.5 text-cyan-400" />
                          Módulos o Capacidades Deseadas (opcional)
                        </label>
                        <div className="flex flex-wrap gap-1.5">
                          {modularPresets.map((mod) => {
                            const active = selectedModules.includes(mod);
                            return (
                              <button
                                key={mod}
                                type="button"
                                onClick={() => toggleModule(mod)}
                                className={`px-2.5 py-1.5 rounded-lg text-[11px] font-medium border transition-colors text-left ${
                                  active
                                    ? "bg-cyan-500/20 border-cyan-400 text-cyan-200"
                                    : "bg-slate-950 border-slate-700 text-slate-400 hover:border-slate-500 hover:text-slate-200"
                                }`}
                              >
                                {active ? "✓ " : "+ "}
                                {mod}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {/* EXPLICIT CUADRO DE EXPLICACIÓN DEL PROYECTO */}
                    <div>
                      <label className={`block text-xs font-bold uppercase tracking-wider mb-1.5 ${isLight ? "text-sky-700" : "text-cyan-300"}`}>
                        {retailWholesaleMode
                          ? "Cuéntanos qué líneas de E-Commerce o repuestos buscas *"
                          : "Explica aquí sobre tu proyecto y cómo opera tu negocio *"}
                      </label>
                      <textarea
                        rows={4}
                        required
                        value={projectExplanation}
                        onChange={(e) => setProjectExplanation(e.target.value)}
                        placeholder={
                          retailWholesaleMode
                            ? "Ej. Tengo tienda online / taller técnico y busco combos E-Commerce de hogar, gadgets o repuestos MultiTecnología (cargadores, ventiladores, pantallas)..."
                            : "Ej. Vendemos repuestos y accesorios, queremos una tienda en línea conectada con WhatsApp, control de stock en 2 bodegas y facturación SRI..."
                        }
                        className={
                          isLight
                            ? "w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-sky-500 resize-y"
                            : "w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 resize-y"
                        }
                      />
                    </div>

                    {submitError && (
                      <div className="p-3 rounded-xl bg-rose-950/60 border border-rose-500/40 text-xs text-rose-200">
                        {submitError}
                      </div>
                    )}

                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      <button
                        type="submit"
                        disabled={submitting}
                        className={
                          isLight
                            ? "flex-1 min-w-[200px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-bold text-sm text-white transition-all disabled:opacity-60 bg-sky-600 hover:bg-sky-700"
                            : `flex-1 min-w-[200px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-bold text-sm text-white transition-all disabled:opacity-60 ${palette.btnBg} ${palette.btnHover}`
                        }
                      >
                        <Send className="w-4 h-4" />
                        {submitting ? "Registrando Requerimiento..." : "Enviar y Solicitar Propuesta"}
                      </button>

                      <a
                        href={`https://wa.me/593963226319?text=${encodeURIComponent(buildWhatsappText())}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-bold text-sm bg-emerald-600 hover:bg-emerald-500 text-white transition-colors"
                      >
                        <MessageCircle className="w-4 h-4" />
                        Cotizar por WhatsApp
                      </a>
                    </div>
                  </form>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
