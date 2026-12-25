"use client";

import React, { useState, useRef, useEffect } from "react";
import { usePathname } from "next/navigation";
import { MessageCircle, Share2, ChevronRight, ChevronUp, Check, X, PhoneCall, Bot, UserCheck, Wrench, ClipboardList, Film } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { ATOMIC_WHATSAPP_CONTACTS, buildWhatsAppUrl, PRIMARY_WHATSAPP_E164 } from "@/lib/contacts";

function getChannelIcon(id: string) {
  switch (id) {
    case "asesoria-automatizada":
      return <Bot className="w-5 h-5 text-white" />;
    case "asesoramiento-humano":
      return <UserCheck className="w-5 h-5 text-white" />;
    case "asesoramiento-tecnico":
      return <Wrench className="w-5 h-5 text-white" />;
    case "coordinacion":
      return <ClipboardList className="w-5 h-5 text-white" />;
    case "multimedia":
      return <Film className="w-5 h-5 text-white" />;
    default:
      return <MessageCircle className="w-5 h-5 text-white" />;
  }
}

export interface PermanentSocialBarProps {
  variant?: "floating" | "inline" | "header" | "profileCard";
  className?: string;
}

export default function PermanentSocialBar({
  variant = "floating",
  className = ""
}: PermanentSocialBarProps) {
  const pathname = usePathname();
  const [isExpanded, setIsExpanded] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsExpanded(false);
      }
    };
    if (isExpanded) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isExpanded]);

  // Ocultar completamente el botón flotante Contacto dentro del CRM de WhatsApp
  if (variant === "floating" && pathname?.startsWith("/dashboard/whatsapp/crm")) {
    return null;
  }

  const handleShare = async () => {
    if (typeof window !== "undefined") {
      const shareUrl = window.location.href;
      if (navigator.share) {
        try {
          await navigator.share({
            title: "ATOMIC Ecuador • Contacto Oficial WhatsApp",
            text: "Comunícate directamente con ATOMIC Ecuador por WhatsApp",
            url: shareUrl,
          });
          return;
        } catch {}
      }
      if (navigator.clipboard) {
        navigator.clipboard.writeText(shareUrl);
        setIsCopied(true);
        setTimeout(() => setIsCopied(false), 2500);
      }
    }
  };

  // 1. MODO FLOTANTE: Puntito verde minimalista que despliega los 5 canales oficiales de WhatsApp
  if (variant === "floating") {
    return (
      <aside
        ref={dropdownRef}
        aria-label="Contacto Directo por WhatsApp ATOMIC"
        className={`fixed left-2.5 sm:left-4 bottom-[76px] lg:bottom-4 z-40 transition-all duration-300 ${className}`}
      >
        <div className="relative">
          <AnimatePresence>
            {isExpanded && (
              <motion.div
                initial={{ opacity: 0, y: 12, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 12, scale: 0.95 }}
                transition={{ duration: 0.18 }}
                className="absolute bottom-full left-0 mb-2.5 w-72 sm:w-96 rounded-3xl bg-[#070b18]/95 backdrop-blur-2xl border border-white/20 p-4 sm:p-5 shadow-[0_20px_60px_rgba(0,0,0,0.9)] text-white text-left space-y-4"
              >
                {/* Header Card */}
                <div className="flex items-center justify-between pb-3 border-b border-white/10">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-300">
                      Contacto Directo WhatsApp
                    </span>
                  </div>
                  <button
                    onClick={() => setIsExpanded(false)}
                    className="p-1 rounded-full bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white transition-colors cursor-pointer"
                    title="Cerrar"
                  >
                    <X size={16} />
                  </button>
                </div>

                {/* Acciones Rápidas: WhatsApp Principal y Compartir */}
                <div className="grid grid-cols-2 gap-2">
                  <a
                    href={buildWhatsAppUrl(PRIMARY_WHATSAPP_E164, "Hola ATOMIC! Deseo información sobre sus productos.")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-2.5 px-3 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 shadow-md shadow-emerald-600/30 transition-all cursor-pointer"
                  >
                    <MessageCircle size={15} />
                    <span>Bot Principal</span>
                  </a>

                  <button
                    onClick={handleShare}
                    className="py-2.5 px-3 rounded-2xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 border border-slate-700 transition-all cursor-pointer"
                  >
                    {isCopied ? (
                      <>
                        <Check size={15} className="text-emerald-400" />
                        <span className="text-emerald-300">¡Copiado!</span>
                      </>
                    ) : (
                      <>
                        <Share2 size={15} className="text-cyan-400" />
                        <span>Compartir</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Lista Ordenada de Canales WhatsApp */}
                <div className="space-y-1.5 max-h-72 overflow-y-auto pr-1 scrollbar-thin">
                  {ATOMIC_WHATSAPP_CONTACTS.map((item) => (
                    <a
                      key={item.id}
                      href={buildWhatsAppUrl(item.phoneE164, item.defaultMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`p-2.5 rounded-2xl bg-gradient-to-r ${item.bgGradient} border ${item.borderColor} ${item.hoverGlow} flex items-center justify-between group transition-all duration-200 hover:scale-[1.01]`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="w-8 h-8 rounded-xl bg-white/10 flex items-center justify-center shrink-0 border border-white/15">
                          {getChannelIcon(item.id)}
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-white truncate group-hover:text-emerald-300 transition-colors">
                            {item.order}. {item.title}
                          </p>
                          <p className="text-[10px] font-mono text-slate-300 truncate">
                            {item.phoneLocal}
                          </p>
                        </div>
                      </div>
                      <span className={`text-[9px] font-mono font-bold ${item.badgeColor} bg-white/5 px-2 py-0.5 rounded-full border border-white/10 shrink-0`}>
                        {item.tag}
                      </span>
                    </a>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Mini Trigger: Puntito verde discreto */}
          <button
            type="button"
            onClick={() => setIsExpanded(!isExpanded)}
            aria-label="Contacto Directo por WhatsApp ATOMIC"
            title="Contacto Directo WhatsApp"
            className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-slate-950/80 hover:bg-slate-900 border ${isExpanded ? "border-emerald-400 scale-105" : "border-emerald-500/40 hover:border-emerald-400"} shadow-[0_4px_16px_rgba(0,0,0,0.55)] backdrop-blur-xl flex items-center justify-center transition-all duration-200 hover:scale-110 active:scale-95 cursor-pointer`}
          >
            {isExpanded ? (
              <X size={13} className="text-emerald-300" />
            ) : (
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-50" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]" />
              </span>
            )}
          </button>
        </div>
      </aside>
    );
  }

  // 2. MODO TARJETA PARA PERFILES
  if (variant === "profileCard") {
    return (
      <div className={`p-6 sm:p-8 rounded-3xl bg-slate-900/90 border border-slate-700/80 shadow-xl space-y-5 text-white ${className}`}>
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-4 border-b border-slate-700/60">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-emerald-500 via-teal-600 to-cyan-600 flex items-center justify-center text-white shadow-lg shadow-emerald-500/20">
              <PhoneCall size={20} />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-black tracking-tight flex items-center gap-2 text-white">
                <span>Contacto Directo por WhatsApp ATOMIC</span>
                <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[10px] font-mono font-bold">
                  SOLO WHATSAPP
                </span>
              </h3>
              <p className="text-xs text-slate-400">
                Canales oficiales ordenados por departamento para atención comercial, técnica, coordinación y multimedia.
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {ATOMIC_WHATSAPP_CONTACTS.map((item) => (
            <a
              key={item.id}
              href={buildWhatsAppUrl(item.phoneE164, item.defaultMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className={`p-3.5 rounded-2xl bg-gradient-to-br ${item.bgGradient} border ${item.borderColor} ${item.hoverGlow} transition-all duration-300 hover:scale-[1.02] active:scale-95 flex items-start gap-3 group`}
            >
              <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0 border border-white/15">
                {getChannelIcon(item.id)}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-1">
                  <span className={`text-[10px] font-mono font-bold uppercase tracking-wider ${item.badgeColor}`}>
                    {item.tag}
                  </span>
                </div>
                <h4 className="text-xs font-black text-white truncate mt-0.5 group-hover:text-emerald-200 transition-colors">
                  {item.order}. {item.title}
                </h4>
                <p className="text-[11px] font-mono text-slate-300 truncate">
                  {item.phoneFormatted}
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>
    );
  }

  // 3. MODO INLINE (Landing Principal / Tienda)
  return (
    <div className={`w-full py-8 ${className}`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="p-6 sm:p-10 rounded-3xl bg-[#070b18]/85 border border-emerald-500/20 backdrop-blur-xl shadow-[0_0_50px_rgba(16,185,129,0.12)] space-y-6">

          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950/80 border border-emerald-500/40 text-emerald-400 text-xs font-mono font-bold uppercase tracking-widest">
              <MessageCircle size={13} className="text-emerald-400" />
              <span>Canales Oficiales de WhatsApp</span>
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight uppercase">
              Contacto Directo ATOMIC
            </h2>
            <p className="text-xs sm:text-sm text-slate-300">
              Comunícate exclusivamente vía WhatsApp según tu requerimiento: desde atención automatizada 24/7 hasta asesoría humana, soporte técnico, coordinación o multimedia.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {ATOMIC_WHATSAPP_CONTACTS.map((item) => (
              <a
                key={item.id}
                href={buildWhatsAppUrl(item.phoneE164, item.defaultMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className={`p-4 rounded-2xl bg-gradient-to-br ${item.bgGradient} border ${item.borderColor} ${item.hoverGlow} transition-all duration-300 hover:scale-[1.02] flex items-center justify-between group shadow-md`}
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-11 h-11 rounded-xl bg-white/10 flex items-center justify-center shrink-0 border border-white/20 group-hover:scale-105 transition-transform">
                    {getChannelIcon(item.id)}
                  </div>
                  <div className="min-w-0">
                    <span className={`text-[10px] font-mono font-bold uppercase tracking-widest block ${item.badgeColor}`}>
                      {item.tag}
                    </span>
                    <h3 className="text-sm font-black text-white truncate">
                      {item.order}. {item.title}
                    </h3>
                    <p className="text-xs font-mono text-slate-300 truncate">
                      {item.phoneFormatted}
                    </p>
                  </div>
                </div>
                <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white shrink-0 group-hover:translate-x-1 transition-transform border border-white/20">
                  <ChevronRight size={14} />
                </div>
              </a>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
}
