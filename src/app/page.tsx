"use client";

// Atomic — Landing Page — 3D Globe Hero Background

import React from "react";
import Globe from "@/components/originkit/ui/globe";
import OrbitControls from "@/components/originkit/ui/orbit-controls";
import { LogIn, ShoppingBag, ArrowRight, MessageCircle, Globe as GlobeIcon, Briefcase } from "lucide-react";
import Link from "next/link";
import PermanentSocialBar from "@/components/PermanentSocialBar";

const METRICS = [
  { value: "100%", label: "Cobertura a Nivel Nacional" },
  { value: "100%", label: "Entorno 100% Automatizado" },
  { value: "100%", label: "Garantía del 100% en Productos" },
] as const;

export default function Presence01() {
  return (
    <main className="min-h-screen bg-[#030712] text-white flex flex-col relative selection:bg-blue-500/30 font-sans overflow-x-hidden">
      
      {/* ═══════════ 3D GLOBE & ATMOSPHERE BACKGROUND (BEHIND EVERYTHING) ═══════════ */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[850px] h-[650px] pointer-events-none z-0 overflow-hidden">
        
        {/* Radial Blue Light Beam behind Globe */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/20 rounded-full blur-[140px] pointer-events-none" />

        {/* Orbit Rings */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none scale-125">
          <OrbitControls />
        </div>

        {/* 3D WebGL Dotted Globe */}
        <div className="pointer-events-auto absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] sm:w-[650px] opacity-85">
          <Globe
            direction="right"
            speed={1.2}
            interactive
            oceanColor="#030712"
          />
        </div>

        {/* Smooth bottom fade to dark */}
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent via-[#030712]/70 to-[#030712]" />
      </div>

      {/* ═══════════ NAVIGATION BAR ═══════════ */}
      <nav className="relative z-30 w-full px-6 md:px-16 py-6 flex justify-between items-center border-b border-white/10 bg-[#030712]/60 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-blue-500 via-indigo-500 to-emerald-400 p-[1px] shadow-lg shadow-blue-500/30">
            <div className="w-full h-full bg-[#070b16] rounded-[15px] flex items-center justify-center font-black text-blue-400 text-base">
              ⚛
            </div>
          </div>
          <span className="text-xl font-black tracking-tighter text-white uppercase">
            ATOMIC <span className="text-blue-400 text-xs tracking-widest font-mono">ECUADOR</span>
          </span>
        </div>

        <div className="flex items-center gap-3 text-xs font-bold tracking-wider uppercase font-mono">
          <Link 
            href="/portafolio" 
            className="text-white hover:text-blue-400 transition-colors flex items-center gap-2 px-3 sm:px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10"
          >
            <span>Portafolio</span>
          </Link>
          <Link 
            href="/contrataciones" 
            className="text-cyan-300 hover:text-cyan-200 transition-colors flex items-center gap-2 px-3 sm:px-4 py-2.5 rounded-xl bg-cyan-950/40 border border-cyan-500/30 hover:bg-cyan-900/40"
          >
            <Briefcase size={14} className="text-cyan-400" />
            <span>Ecosistema ATOMIC</span>
          </Link>
          <Link 
            href="/presentaciones" 
            className="text-amber-300 hover:text-amber-200 transition-colors flex items-center gap-2 px-3 sm:px-4 py-2.5 rounded-xl bg-amber-950/40 border border-amber-500/30 hover:bg-amber-900/40"
          >
            <span>Presentaciones</span>
          </Link>
          <Link 
            href="/web" 
            className="text-white hover:text-blue-400 transition-colors flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600/20 border border-blue-500/30 hover:bg-blue-600/30"
          >
            <ShoppingBag size={14} />
            <span>Tienda</span>
          </Link>
          <Link 
            href="/login" 
            className="text-neutral-300 hover:text-white transition-colors flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 hover:border-slate-500 text-white font-bold"
          >
            <LogIn size={14} />
            <span>Acceso</span>
          </Link>
        </div>
      </nav>

      {/* ═══════════ HERO CONTENT (OVERLAY ON TOP OF GLOBE) ═══════════ */}
      <section className="relative z-20 flex-1 flex flex-col items-center justify-center text-center px-6 md:px-16 max-w-6xl mx-auto w-full pt-16 pb-20">
        
        {/* Tag Badge */}
        <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-blue-400 bg-blue-950/60 border border-blue-500/40 px-5 py-2.5 rounded-full shadow-[0_0_30px_rgba(59,130,246,0.3)] backdrop-blur-md mb-8">
          <GlobeIcon size={16} className="text-blue-400 animate-spin-slow" />
          <span>Presencia Global & Distribución Nacional</span>
        </div>

        {/* Main Title - Solo ATOMIC */}
        <h1 className="text-6xl sm:text-8xl md:text-9xl font-black leading-[0.9] tracking-tighter uppercase mb-10 drop-shadow-[0_10px_35px_rgba(0,0,0,0.9)]">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-blue-100 to-blue-400 drop-shadow-[0_0_40px_rgba(59,130,246,0.4)]">
            ATOMIC
          </span>
        </h1>

        {/* CTAs - 3 Botones Principales */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full max-w-4xl justify-center">
          <Link
            href="/web"
            className="group relative px-7 py-4 rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-500 hover:from-blue-500 hover:to-indigo-500 text-white font-black tracking-wider uppercase text-xs sm:text-sm shadow-[0_0_40px_rgba(37,99,235,0.6)] transition-all duration-300 hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-2.5 border border-blue-300/40"
          >
            <ShoppingBag size={16} />
            <span>Tienda en Línea y Catálogo</span>
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-300" />
          </Link>

          <Link
            href="/login"
            className="px-6 py-4 rounded-2xl bg-slate-900/80 hover:bg-slate-800 border border-slate-700/80 text-white font-bold tracking-wider uppercase text-xs backdrop-blur-md transition-all duration-300 hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-2 hover:border-blue-400/40"
          >
            <LogIn size={15} />
            <span>Iniciar Sesión</span>
          </Link>

          <a
            href="https://wa.me/593963226319?text=Hola%20ATOMIC!%20Deseo%20informaci%C3%B3n%20sobre%20sus%20productos."
            target="_blank"
            rel="noreferrer"
            className="px-6 py-4 rounded-2xl bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 font-bold tracking-wider uppercase text-xs backdrop-blur-md transition-all duration-300 hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-2"
          >
            <MessageCircle size={16} />
            <span>Asesoría por WhatsApp</span>
          </a>
        </div>

        {/* Metrics Grid */}
        <ul className="mt-16 grid w-full max-w-4xl grid-cols-1 sm:grid-cols-3 gap-6 pt-10 border-t border-white/10">
          {METRICS.map((metric) => (
            <li
              key={metric.label}
              className="flex flex-col items-center gap-2 p-6 rounded-3xl bg-[#070b18]/80 border border-white/10 hover:border-blue-500/50 backdrop-blur-xl transition-all duration-300 hover:shadow-[0_0_30px_rgba(59,130,246,0.25)] text-center"
            >
              <span className="bg-gradient-to-r from-white via-blue-100 to-blue-400 bg-clip-text text-4xl sm:text-5xl font-black tracking-tight text-transparent">
                {metric.value}
              </span>
              <span className="text-xs font-mono font-medium text-neutral-300 uppercase tracking-wider">
                {metric.label}
              </span>
            </li>
          ))}
        </ul>

        {/* ═══════════ CONTACTO DIRECTO WHATSAPP ATOMIC ═══════════ */}
        <PermanentSocialBar variant="inline" className="w-full mt-14" />

      </section>

      {/* ═══════════ MOBILE QUICK ACCESS BAR (HOME VERSION) ═══════════ */}
      <div className="sm:hidden fixed bottom-3 inset-x-3 z-40">
        <div className="bg-[#090d1e]/95 backdrop-blur-2xl border border-white/10 rounded-2xl px-2 py-2 flex items-center justify-between shadow-[0_10px_35px_rgba(0,0,0,0.8)] text-[9px] font-mono font-bold">
          <Link href="/web" className="flex-1 flex flex-col items-center gap-1 text-slate-400 hover:text-cyan-400">
            <ShoppingBag size={16} />
            <span>Tienda</span>
          </Link>
          <Link href="/contrataciones" className="flex-1 flex flex-col items-center gap-1 text-cyan-300">
            <Briefcase size={16} />
            <span>Ecosistema</span>
          </Link>
          <a href="https://wa.me/593963226319?text=Hola%20ATOMIC!%20Deseo%20informaci%C3%B3n%20sobre%20sus%20productos." target="_blank" rel="noreferrer" className="flex-1 flex flex-col items-center gap-1 text-emerald-400">
            <MessageCircle size={16} />
            <span>Contacto</span>
          </a>
          <Link href="/login" className="flex-1 flex flex-col items-center gap-1 text-slate-300">
            <LogIn size={16} />
            <span>Acceso ERP</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
