'use client';

import React from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  CalendarClock,
  CheckCircle2,
  Coins,
  ShieldAlert,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import {
  COMMISSION_STRUCTURE_COMPARISON,
  ECOSISTEMA_AREAS,
  UNIVERSAL_ECOSYSTEM_RULES,
} from '@/lib/ecosistemaAtomicConfig';

interface HeaderProps {
  currentSlug?: string;
  ctaHref?: string;
  ctaLabel?: string;
  theme?: 'dark' | 'light';
}

export function EcosistemaHeader({
  currentSlug,
  ctaHref = '/register/vendedor',
  ctaLabel = 'Unirme al Ecosistema',
  theme = 'dark',
}: HeaderProps) {
  const isLight = theme === 'light';

  return (
    <header
      className={`sticky top-0 z-50 backdrop-blur-xl border-b ${
        isLight
          ? 'bg-white/95 border-slate-200 text-slate-900'
          : 'bg-[#060913]/90 border-slate-800/80 text-slate-100'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <Link
            href="/contrataciones"
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-black tracking-tight transition-all shrink-0 ${
              isLight
                ? 'bg-slate-900 text-white hover:bg-slate-800'
                : 'bg-cyan-500/15 border border-cyan-500/40 text-cyan-300 hover:bg-cyan-500/25'
            }`}
          >
            <ArrowLeft size={13} />
            <span>ECOSISTEMA ATOMIC</span>
          </Link>
          <span
            className={`hidden md:inline-block text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded border ${
              isLight
                ? 'border-slate-200 bg-slate-50 text-slate-600'
                : 'border-slate-800 bg-slate-900 text-slate-400'
            }`}
          >
            Presentación y Áreas Independientes
          </span>
        </div>

        <nav className="hidden xl:flex items-center gap-1.5 overflow-x-auto">
          {ECOSISTEMA_AREAS.map((area) => {
            const active = currentSlug === area.slug;
            return (
              <Link
                key={area.slug}
                href={area.href}
                className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold transition-all whitespace-nowrap ${
                  active
                    ? isLight
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'bg-white text-slate-950 shadow-sm'
                    : isLight
                      ? 'text-slate-600 hover:text-slate-950 hover:bg-slate-100'
                      : 'text-slate-400 hover:text-white hover:bg-white/10'
                }`}
              >
                {area.shortTitle}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <Link
            href="/web"
            className={`hidden sm:inline-flex px-3 py-1.5 rounded-xl text-xs font-bold border transition-all ${
              isLight
                ? 'border-slate-200 text-slate-700 hover:bg-slate-50'
                : 'border-slate-700 text-slate-300 hover:bg-slate-800'
            }`}
          >
            Tienda Web
          </Link>
          <Link
            href={ctaHref}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all shadow-sm ${
              isLight
                ? 'bg-blue-600 hover:bg-blue-700 text-white'
                : 'bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 text-slate-950'
            }`}
          >
            {ctaLabel}
          </Link>
        </div>
      </div>

      {/* Compact mobile pills so every branched area is 1 tap away */}
      <div
        className={`xl:hidden border-t px-4 py-2 flex items-center gap-2 overflow-x-auto ${
          isLight ? 'border-slate-100 bg-slate-50/90' : 'border-slate-800/70 bg-black/40'
        }`}
      >
        <Link
          href="/contrataciones"
          className={`px-2.5 py-1 rounded-md text-[10px] font-bold whitespace-nowrap ${
            !currentSlug
              ? isLight
                ? 'bg-slate-900 text-white'
                : 'bg-cyan-500 text-slate-950'
              : isLight
                ? 'text-slate-600 bg-white border border-slate-200'
                : 'text-slate-300 bg-white/5 border border-white/10'
          }`}
        >
          Presentación
        </Link>
        {ECOSISTEMA_AREAS.map((area) => {
          const active = currentSlug === area.slug;
          return (
            <Link
              key={area.slug}
              href={area.href}
              className={`px-2.5 py-1 rounded-md text-[10px] font-bold whitespace-nowrap ${
                active
                  ? isLight
                    ? 'bg-blue-600 text-white'
                    : 'bg-white text-slate-950'
                  : isLight
                    ? 'text-slate-600 bg-white border border-slate-200'
                    : 'text-slate-300 bg-white/5 border border-white/10'
              }`}
            >
              {area.shortTitle}
            </Link>
          );
        })}
      </div>
    </header>
  );
}

export function UniversalEcosystemRules({
  variant = 'dark',
}: {
  variant?: 'dark' | 'light';
}) {
  const isLight = variant === 'light';
  const icons = [ShieldAlert, CalendarClock, Coins, TrendingUp];

  return (
    <section
      id="condiciones-ecosistema"
      className={`rounded-3xl border p-6 sm:p-8 space-y-6 ${
        isLight
          ? 'bg-gradient-to-br from-slate-50 via-white to-amber-50/40 border-slate-300 shadow-sm'
          : 'bg-gradient-to-br from-[#0e1526] via-[#090e1c] to-[#060913] border-amber-500/35 shadow-[0_12px_40px_rgba(0,0,0,0.45)]'
      }`}
    >
      <div
        className={`flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b ${
          isLight ? 'border-slate-200' : 'border-white/10'
        }`}
      >
        <div className="space-y-1">
          <div
            className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-mono font-bold uppercase tracking-wider border ${
              isLight
                ? 'bg-amber-100/80 border-amber-300 text-amber-900'
                : 'bg-amber-500/15 border-amber-400/40 text-amber-300'
            }`}
          >
            <Sparkles size={13} />
            <span>Reglamento Universal Aplicable a Todas las Áreas</span>
          </div>
          <h2
            className={`text-xl sm:text-2xl font-black tracking-tight ${
              isLight ? 'text-slate-950' : 'text-white'
            }`}
          >
            Condiciones Generales de Antigüedad, Comisiones y Bonos del Ecosistema
          </h2>
        </div>

        <span
          className={`shrink-0 px-3.5 py-1.5 rounded-xl font-mono font-black text-xs uppercase tracking-wider ${
            isLight
              ? 'bg-slate-900 text-white'
              : 'bg-emerald-500/20 border border-emerald-400/40 text-emerald-300'
          }`}
        >
          Vigente en Todo ATOMIC
        </span>
      </div>

      {/* 4 Universal Pillars */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {UNIVERSAL_ECOSYSTEM_RULES.map((rule, idx) => {
          const Icon = icons[idx] || CheckCircle2;
          return (
            <div
              key={rule.id}
              className={`rounded-2xl p-4 border space-y-2 ${
                isLight
                  ? 'bg-white border-slate-200 shadow-xs'
                  : 'bg-white/[0.03] border-white/10'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded ${
                    isLight
                      ? 'bg-blue-50 text-blue-800 border border-blue-200'
                      : 'bg-cyan-500/15 text-cyan-300 border border-cyan-500/30'
                  }`}
                >
                  {rule.badge}
                </span>
                <Icon
                  size={16}
                  className={isLight ? 'text-amber-600 shrink-0' : 'text-amber-400 shrink-0'}
                />
              </div>
              <h3
                className={`text-sm font-black leading-snug ${
                  isLight ? 'text-slate-900' : 'text-white'
                }`}
              >
                {rule.title}
              </h3>
              <p
                className={`text-xs leading-relaxed ${
                  isLight ? 'text-slate-600' : 'text-slate-300'
                }`}
              >
                {rule.description}
              </p>
            </div>
          );
        })}
      </div>

      {/* Commission Comparison: 15% Grupo vs 20% Fijos */}
      <div className="grid md:grid-cols-2 gap-4">
        {COMMISSION_STRUCTURE_COMPARISON.map((item, idx) => (
          <div
            key={item.label}
            className={`rounded-2xl p-4 border flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
              idx === 0
                ? isLight
                  ? 'bg-amber-50/70 border-amber-300'
                  : 'bg-amber-950/25 border-amber-500/35'
                : isLight
                  ? 'bg-emerald-50/70 border-emerald-300'
                  : 'bg-emerald-950/25 border-emerald-500/35'
            }`}
          >
            <div className="space-y-1">
              <div
                className={`text-xs font-bold uppercase tracking-wide ${
                  isLight ? 'text-slate-900' : 'text-white'
                }`}
              >
                {item.label}
              </div>
              <p
                className={`text-xs leading-relaxed ${
                  isLight ? 'text-slate-700' : 'text-slate-300'
                }`}
              >
                {item.note}
              </p>
            </div>
            <div
              className={`shrink-0 px-3.5 py-2 rounded-xl font-mono font-black text-sm whitespace-nowrap text-center ${
                idx === 0
                  ? isLight
                    ? 'bg-amber-500 text-slate-950'
                    : 'bg-amber-500/20 border border-amber-400/50 text-amber-300'
                  : isLight
                    ? 'bg-emerald-600 text-white'
                    : 'bg-emerald-500/20 border border-emerald-400/50 text-emerald-300'
              }`}
            >
              {item.rate}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
