'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowRight,
  BadgeCheck,
  Briefcase,
  Check,
  CheckCircle2,
  Clock,
  FileText,
  FolderOpen,
  Laptop,
  MessageSquare,
  PhoneCall,
  Send,
  ShieldCheck,
  Smartphone,
  Sparkles,
  UserCheck,
  Video,
  Wind,
} from 'lucide-react';

const DAILY_TIMELINE = [
  {
    hours: '09:00 – 09:15',
    badge: 'ARRANQUE',
    title: 'Ingreso a Plataforma & Selección del Día',
    desc: 'Acceso obligatorio al Escritorio Virtual PRO (/dashboard/precios-vendedor). Escoges tus productos propios desde el Glosario de Productos y Anuncios preparados por Stefy.',
    accent: 'border-sky-500/40 bg-sky-950/25 text-sky-300',
  },
  {
    hours: '09:15 – 12:00 PM',
    badge: 'LÍMITE MEDIODÍA',
    title: '10 Publicaciones Diarias (Máximo hasta las 12:00 PM)',
    desc: 'Debes publicar 10 anuncios diarios escogidos por ti del Glosario de Productos y Anuncios de Stefy antes del mediodía en Marketplace/grupos y registrar el respaldo en tu perfil.',
    accent: 'border-amber-500/45 bg-amber-950/25 text-amber-300',
  },
  {
    hours: '10:00 AM – 11:00 AM',
    badge: 'ZOOM OBLIGATORIO #1',
    title: 'Oficina Virtual Zoom · Llamada Diaria Mañana',
    desc: 'La empresa abre sala Zoom a las 10:00 AM en punto. Conexión obligatoria con cámara/micrófono para ejecutar tu bloque de llamadas en vivo junto a Coordinación.',
    accent: 'border-indigo-500/45 bg-indigo-950/30 text-indigo-300',
  },
  {
    hours: '12:00 – 13:00',
    badge: 'RECESO',
    title: 'Pausa / Almuerzo',
    desc: 'Tiempo de descanso antes de la segunda sesión obligatoria de Oficina Virtual.',
    accent: 'border-slate-700 bg-slate-900/60 text-slate-300',
  },
  {
    hours: '13:00 (1:00 PM) – 14:30',
    badge: 'ZOOM OBLIGATORIO #2',
    title: 'Oficina Virtual Zoom · Llamada Diaria Tarde',
    desc: 'Reapertura obligatoria a la 1:00 PM en punto. Es obligatorio conectarse en AMBOS horarios (10 AM y 1 PM) para el espacio diario de llamadas y cierres.',
    accent: 'border-purple-500/45 bg-purple-950/30 text-purple-300',
  },
  {
    hours: '14:30 – 16:30',
    badge: 'PROSPECCIÓN + COTIZACIÓN',
    title: 'Exactamente 5 WhatsApps Activos de Negocios + 1 Cotización Formal',
    desc: 'Buscar 5 contactos WhatsApp activos de negocios reales (posibles clientes), escribirles mensaje de acercamiento con captura de evidencia, y generar mínimo 1 Cotización Formal al día en el sistema (a quien sea).',
    accent: 'border-emerald-500/45 bg-emerald-950/25 text-emerald-300',
  },
  {
    hours: '16:30 – 17:00',
    badge: 'CIERRE Y AUTO-AUDITORÍA',
    title: 'Dominio de Plataforma & Auto-Auditoría en Perfil',
    desc: 'Verificación automática en /dashboard/profile?tab=audit de tus 10 anuncios antes de mediodía, Zoom 10am/1pm, 5 WhatsApps con evidencia y 1 cotización diaria.',
    accent: 'border-rose-500/40 bg-rose-950/20 text-rose-300',
  },
];

const MANDATORY_REQUIREMENTS = [
  {
    key: 'hasPhone' as const,
    icon: Smartphone,
    title: 'Celular Propio Activo (Obligatorio)',
    desc: 'Indispensable para llamadas diarias, WhatsApp Business / comercial y capturas de evidencia. Sin celular funcional no puedes continuar.',
  },
  {
    key: 'hasComputer' as const,
    icon: Laptop,
    title: 'Computadora Propia Funcional (Obligatorio)',
    desc: 'Necesaria para operar Escritorio Virtual PRO, emitir cotizaciones PDF formales y conectarte a Oficina Virtual Zoom. Sin computadora no puedes continuar.',
  },
  {
    key: 'hasSafeVentilatedSpace' as const,
    icon: Wind,
    title: 'Espacio Seguro, Estable, Ventilado y Dedicado',
    desc: 'Ambiente tranquilo, con buena conexión, iluminación/ventilación y a total disposición exclusiva de trabajo durante la jornada laboral.',
  },
  {
    key: 'available9to5MonFri' as const,
    icon: Clock,
    title: 'Disponibilidad Total 09:00 a 17:00 · Solo Lunes a Viernes',
    desc: 'Jornada continua de 9:00 AM a 5:00 PM únicamente de Lunes a Viernes (fines de semana libres), conectándote obligatoriamente a Zoom 10:00 AM y 1:00 PM.',
  },
  {
    key: 'commitsPlatformAndZoom' as const,
    icon: ShieldCheck,
    title: 'Aprender la Plataforma ATOMIC & Auto-Auditoría Diaria',
    desc: 'Compromiso de dominar el Escritorio Virtual, Glosario de Productos, Anuncios de Stefy, Cotizador Formal y reporte diario auto-auditable en tu Perfil.',
  },
];

export default function EmpleoFijoPageClient() {
  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    email: '',
    city: 'Quito',
    experience: '',
    notes: '',
  });

  const [checks, setChecks] = useState({
    hasPhone: false,
    hasComputer: false,
    hasSafeVentilatedSpace: false,
    available9to5MonFri: false,
    commitsPlatformAndZoom: false,
  });

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedApp, setSubmittedApp] = useState<{
    id: string;
    fullName: string;
    phone: string;
    city: string;
  } | null>(null);

  const allRequirementsMet = Object.values(checks).every(Boolean);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!allRequirementsMet) {
      setErrorMsg(
        'Debes confirmar los 5 requisitos obligatorios (celular, computadora, espacio seguro y ventilado, horario L-V 9h-17h y uso de plataforma/Zoom). Si falta alguno, no es posible continuar en esta modalidad.'
      );
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/empleo-fijo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, ...checks }),
      });
      const json = await res.json();
      if (!res.ok) {
        throw new Error(json.error || 'No se pudo enviar la postulación');
      }
      setSubmittedApp(json.application);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Error de conexión');
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappDirectHref = submittedApp
    ? `https://wa.me/593963226319?text=${encodeURIComponent(
        `Hola Dirección ATOMIC, envié mi Postulación Directa al Puesto Fijo L-V (9h-17h).\n` +
          `• Nombre: ${submittedApp.fullName}\n` +
          `• WhatsApp: ${submittedApp.phone}\n` +
          `• Ciudad: ${submittedApp.city}\n` +
          `• Confirmo 5/5 requisitos (celular, computadora, espacio estable/ventilado, Zoom 10am y 1pm, 10 publicaciones antes 12pm, 5 WhatsApps diarios y 1 cotización diaria). Código: ${submittedApp.id}`
      )}`
    : '#';

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100 font-sans selection:bg-orange-500/30 pb-20">
      {/* Top Navbar */}
      <header className="sticky top-0 z-40 bg-zinc-950/90 backdrop-blur-xl border-b border-white/[0.08]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-zinc-900 border border-orange-400/50 flex items-center justify-center">
              <Briefcase size={16} className="text-orange-400" />
            </div>
            <div>
              <div className="text-sm font-bold text-white tracking-tight">
                ATOMIC <span className="text-orange-400 font-mono text-xs">/ PUESTO FIJO L–V</span>
              </div>
              <div className="text-[10px] font-mono text-zinc-400">
                Convocatoria Directa #2 · Oficina Virtual 9:00 – 17:00
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/web/empleo"
              className="hidden sm:inline-flex px-3 py-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-white/10 text-xs text-zinc-300"
            >
              Ver Modalidad 1 / Senior
            </Link>
            <a
              href="#postulacion-fija"
              className="px-4 py-2 rounded-xl bg-orange-500 hover:bg-orange-400 text-zinc-950 font-bold text-xs uppercase tracking-wider transition"
            >
              Postular Directo
            </a>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 space-y-10">
        {/* HERO */}
        <section className="rounded-3xl border border-orange-400/35 bg-gradient-to-br from-slate-900/95 via-zinc-950 to-indigo-950/70 p-6 sm:p-10 shadow-2xl space-y-5 relative overflow-hidden">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono font-bold uppercase bg-orange-500/15 text-orange-300 border border-orange-400/40">
              <Sparkles size={13} /> Postulación Directa Fija · Solo Lunes a Viernes
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono font-bold uppercase bg-emerald-500/15 text-emerald-300 border border-emerald-500/35">
              <Clock size={13} /> Horario Fijo: 09:00 AM – 05:00 PM
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Asesor Comercial de Planta Remoto <br />
            <span className="text-sky-400">Oficina Virtual Zoom &amp; Plataforma ATOMIC</span>
          </h1>

          <p className="text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed">
            Buscamos personas disciplinadas y enfocadas para puesto fijo en horario de{' '}
            <strong className="text-white">09:00 a 17:00 exclusivamente de Lunes a Viernes</strong>. Trabajarás con
            nuestro <strong className="text-sky-300">Glosario de Productos y Anuncios de Stefy</strong>, con respaldo en
            vivo dentro de nuestra <strong className="text-indigo-300">Oficina Virtual en Zoom (10:00 AM y 1:00 PM)</strong>{' '}
            y metas diarias claras y auto-auditables dentro de tu perfil.
          </p>

          {/* 4 CORE DAILY METRICS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2">
            <div className="rounded-2xl border border-amber-400/35 bg-slate-900/90 p-4 space-y-1">
              <div className="flex items-center justify-between text-xs font-bold text-amber-300">
                <span>10 Publicaciones</span>
                <FolderOpen size={16} />
              </div>
              <div className="text-lg font-extrabold text-white">Máximo 12:00 PM</div>
              <p className="text-[11px] text-slate-400">
                Escogidas por ti del Glosario de Productos y Anuncios de Stefy cada mañana.
              </p>
            </div>

            <div className="rounded-2xl border border-indigo-400/35 bg-slate-900/90 p-4 space-y-1">
              <div className="flex items-center justify-between text-xs font-bold text-indigo-300">
                <span>Zoom Oficina Virtual</span>
                <Video size={16} />
              </div>
              <div className="text-lg font-extrabold text-white">10:00 AM y 1:00 PM</div>
              <p className="text-[11px] text-slate-400">
                Conexión obligatoria en ambos horarios para tu espacio diario de llamadas en vivo.
              </p>
            </div>

            <div className="rounded-2xl border border-emerald-400/35 bg-slate-900/90 p-4 space-y-1">
              <div className="flex items-center justify-between text-xs font-bold text-emerald-300">
                <span>WhatsApp Negocios</span>
                <MessageSquare size={16} />
              </div>
              <div className="text-lg font-extrabold text-white">Exactamente 5 / día</div>
              <p className="text-[11px] text-slate-400">
                Buscar 5 WhatsApps activos de negocios reales, enviar mensaje de acercamiento y subir evidencia.
              </p>
            </div>

            <div className="rounded-2xl border border-sky-400/35 bg-slate-900/90 p-4 space-y-1">
              <div className="flex items-center justify-between text-xs font-bold text-sky-300">
                <span>Cotización Formal</span>
                <FileText size={16} />
              </div>
              <div className="text-lg font-extrabold text-white">Mínimo 1 al día</div>
              <p className="text-[11px] text-slate-400">
                Emitir al menos una cotización formal diaria en la plataforma (a cualquier prospecto/cliente).
              </p>
            </div>
          </div>
        </section>

        {/* DAILY SCHEDULE HOUR BY HOUR */}
        <section className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <span className="text-xs font-mono uppercase tracking-wider text-orange-400 font-bold">
                Rutina Operativa Estricta
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-white">
                Plan Diario por Horas · Lunes a Viernes (09:00 a 17:00)
              </h2>
            </div>
            <span className="text-xs text-slate-400">Hora oficial Ecuador · Sin fines de semana</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {DAILY_TIMELINE.map((slot) => (
              <div
                key={slot.hours}
                className={`rounded-2xl border p-4 space-y-2 ${slot.accent}`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-extrabold text-white bg-black/40 px-2.5 py-1 rounded-lg border border-white/10">
                    {slot.hours}
                  </span>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-white/10">
                    {slot.badge}
                  </span>
                </div>
                <h3 className="text-sm sm:text-base font-bold text-white">{slot.title}</h3>
                <p className="text-xs text-slate-300 leading-relaxed">{slot.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* MANDATORY ELIMINATORY REQUIREMENTS */}
        <section className="rounded-3xl border border-rose-500/35 bg-gradient-to-br from-rose-950/35 via-slate-900/95 to-slate-950 p-6 sm:p-8 space-y-5">
          <div className="flex items-start gap-3">
            <AlertTriangle className="text-rose-400 shrink-0 mt-1" size={24} />
            <div>
              <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-rose-300">
                Filtro Eliminatorio Obligatorio
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-white">
                Requisitos Técnicos y de Espacio Indispensables
              </h2>
              <p className="text-xs sm:text-sm text-rose-200/80 mt-1">
                Si no cuentas con alguno de estos puntos, lamentablemente no podrás continuar en el puesto fijo:
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {MANDATORY_REQUIREMENTS.map((req) => {
              const Icon = req.icon;
              return (
                <div
                  key={req.key}
                  className="rounded-2xl border border-white/10 bg-slate-950/80 p-4 space-y-2"
                >
                  <div className="flex items-center gap-2 text-rose-300 font-bold text-xs sm:text-sm">
                    <Icon size={17} />
                    <span className="text-white">{req.title}</span>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">{req.desc}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* DIRECT APPLICATION FORM */}
        <section
          id="postulacion-fija"
          className="rounded-3xl border border-sky-500/30 bg-slate-900/95 p-6 sm:p-8 shadow-2xl space-y-6"
        >
          <div className="space-y-1">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-sky-400">
              Directa Postulación Fija
            </span>
            <h2 className="text-xl sm:text-2xl font-bold text-white">
              Confirma Tus Requisitos y Postula Directamente Hoy
            </h2>
            <p className="text-xs sm:text-sm text-slate-400">
              Tu postulación entra directo a Dirección y Coordinación dentro del sistema ATOMIC.
            </p>
          </div>

          {submittedApp ? (
            <div className="rounded-2xl border border-emerald-500/40 bg-emerald-950/35 p-6 space-y-4">
              <div className="flex items-center gap-3">
                <CheckCircle2 size={28} className="text-emerald-400 shrink-0" />
                <div>
                  <h3 className="text-lg font-bold text-white">
                    ¡Postulación Fija Registrada con Éxito!
                  </h3>
                  <p className="text-xs text-emerald-200">
                    Código: <span className="font-mono font-bold">{submittedApp.id}</span> · Ya fue notificada a Dirección y Coordinación.
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={whatsappDirectHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold uppercase tracking-wider"
                >
                  <PhoneCall size={15} />
                  <span>Confirmar por WhatsApp a Dirección</span>
                </a>
                <Link
                  href="/register/vendedor"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold uppercase tracking-wider"
                >
                  <span>Crear Usuario en Plataforma</span>
                  <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Mandatory Checkboxes */}
              <div className="space-y-2.5 rounded-2xl bg-slate-950/80 border border-white/10 p-4">
                <div className="text-xs font-bold uppercase tracking-wider text-orange-300 mb-2">
                  Marca los 5 requisitos obligatorios para habilitar tu envío:
                </div>
                {MANDATORY_REQUIREMENTS.map((req) => (
                  <label
                    key={req.key}
                    className={`flex items-start gap-3 p-2.5 rounded-xl border cursor-pointer transition ${
                      checks[req.key]
                        ? 'bg-emerald-950/35 border-emerald-500/40 text-white'
                        : 'bg-slate-900/70 border-white/10 text-slate-300 hover:border-white/25'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checks[req.key]}
                      onChange={(e) => setChecks((prev) => ({ ...prev, [req.key]: e.target.checked }))}
                      className="mt-0.5 rounded border-white/20 bg-slate-950 text-emerald-500"
                    />
                    <span className="text-xs font-medium leading-snug">{req.title}</span>
                  </label>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Nombre y Apellido *</label>
                  <input
                    type="text"
                    required
                    value={form.fullName}
                    onChange={(e) => setForm((p) => ({ ...p, fullName: e.target.value }))}
                    placeholder="Ej: María José Paredes"
                    className="w-full rounded-xl bg-slate-950 border border-white/15 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-sky-400"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">WhatsApp Activo *</label>
                  <input
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
                    placeholder="Ej: 0991234567"
                    className="w-full rounded-xl bg-slate-950 border border-white/15 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-sky-400"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Correo Electrónico *</label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                    placeholder="correo@ejemplo.com"
                    className="w-full rounded-xl bg-slate-950 border border-white/15 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-sky-400"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Ciudad / Sector *</label>
                  <input
                    type="text"
                    required
                    value={form.city}
                    onChange={(e) => setForm((p) => ({ ...p, city: e.target.value }))}
                    placeholder="Ej: Quito Norte / Valle de los Chillos"
                    className="w-full rounded-xl bg-slate-950 border border-white/15 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-sky-400"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Describe brevemente tu experiencia en ventas y tu computador/espacio de trabajo
                </label>
                <textarea
                  rows={3}
                  value={form.experience}
                  onChange={(e) => setForm((p) => ({ ...p, experience: e.target.value }))}
                  placeholder="Cuéntanos sobre tu experiencia comercial, manejo de Marketplace/WhatsApp y confirma tu espacio estable para jornada 9h-17h..."
                  className="w-full rounded-xl bg-slate-950 border border-white/15 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-sky-400"
                />
              </div>

              {errorMsg && (
                <div className="rounded-xl border border-rose-500/40 bg-rose-950/40 p-3 text-xs text-rose-200">
                  {errorMsg}
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="text-xs text-slate-400 flex items-center gap-1.5">
                  <BadgeCheck size={15} className={allRequirementsMet ? 'text-emerald-400' : 'text-slate-500'} />
                  <span>
                    {allRequirementsMet
                      ? '5/5 requisitos confirmados — listo para postular.'
                      : 'Marca los 5 requisitos obligatorios arriba para habilitar envío.'}
                  </span>
                </div>
                <button
                  type="submit"
                  disabled={submitting || !allRequirementsMet}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-orange-500 hover:bg-orange-400 disabled:opacity-40 text-zinc-950 font-extrabold text-xs uppercase tracking-wider transition cursor-pointer"
                >
                  <Send size={15} />
                  <span>{submitting ? 'Enviando...' : 'Enviar Postulación Fija Directa'}</span>
                </button>
              </div>
            </form>
          )}
        </section>
      </main>
    </div>
  );
}
