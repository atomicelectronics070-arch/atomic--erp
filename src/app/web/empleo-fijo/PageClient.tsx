'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowRight,
  Award,
  BadgeCheck,
  Briefcase,
  CalendarCheck,
  CheckCircle2,
  Clock,
  DollarSign,
  FolderOpen,
  Laptop,
  MessageSquare,
  PhoneCall,
  Send,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Target,
  Users,
  Video,
  Wind,
} from 'lucide-react';
import {
  EcosistemaHeader,
  UniversalEcosystemRules,
} from '@/components/ecosistema/EcosistemaSharedComponents';

const WEEKLY_PILLARS = [
  {
    hours: '09:00 AM – 05:00 PM',
    badge: 'JORNADA COMPLETA',
    title: 'Disponibilidad Total 9:00 AM a 5:00 PM',
    desc: 'Horario completo de 9:00 AM a 5:00 PM. Se considera atraso desde las 10:00 AM y se considera razonable salida anticipada a las 4:30 PM.',
    accent: 'border-orange-500/45 bg-orange-950/25 text-orange-300',
  },
  {
    hours: 'DIARIO',
    badge: 'DOMINIO DE LLAMADAS',
    title: 'Mínimo 1 a 3 Llamadas Diarias',
    desc: 'Requisito obligatorio de experiencia y dominio telefónico: ejecutar al menos 1 llamada obligatoria al día bajo estándar operativo de mínimo 3 llamadas diarias.',
    accent: 'border-indigo-500/45 bg-indigo-950/30 text-indigo-300',
  },
  {
    hours: '≥ 4 DÍAS / SEMANA',
    badge: 'ASISTENCIA & REUNIONES',
    title: 'Asistir 4 Días a Asistencia y 4 Días a Reuniones',
    desc: 'Registrar asistencia al menos 4 días a la semana en la plataforma y asistir mínimo 4 días semanales a las reuniones de seguimiento comercial.',
    accent: 'border-sky-500/40 bg-sky-950/25 text-sky-300',
  },
  {
    hours: 'ACTIVIDAD PUNTUAL #1',
    badge: 'PUBLICIDAD ASIGNADA',
    title: 'Publicar Tus Anuncios Asignados',
    desc: 'Cumplir puntualmente con la publicación de los anuncios oficiales asignados por coordinación en los canales correspondientes.',
    accent: 'border-amber-500/45 bg-amber-950/25 text-amber-300',
  },
  {
    hours: '25 CONTACTOS / SEMANA',
    badge: 'PROSPECCIÓN ALTO VALOR',
    title: 'Extraer 25 Contactos de Alto Valor y Escribirles',
    desc: 'Investigar y extraer semanalmente 25 contactos de alto valor, registrarlos en plataforma y escribirles a todos con propuesta comercial.',
    accent: 'border-emerald-500/45 bg-emerald-950/25 text-emerald-300',
  },
  {
    hours: '3 PROPIAS + 1 ASIGNADO',
    badge: 'CUOTA SEMANAL DE VENTAS',
    title: '3 Ventas Estrategia Propia + 1 Cliente Proporcionado',
    desc: 'Meta semanal clara: concretar al menos 3 ventas a la semana de estrategia propia (de tus publicaciones y búsqueda) más 1 venta de cliente proporcionado por la empresa.',
    accent: 'border-rose-500/45 bg-rose-950/25 text-rose-300',
  },
];

const MANDATORY_REQUIREMENTS = [
  {
    key: 'hasPhone' as const,
    icon: Smartphone,
    title: 'Experiencia Comercial, Celular Activo & Dominio de Llamadas (Mín. 1–3/día)',
    desc: 'Contar con experiencia en ventas, dominar el cierre telefónico y realizar al menos 1 llamada al día (estándar mínimo 3 llamadas diarias).',
  },
  {
    key: 'hasComputer' as const,
    icon: Laptop,
    title: 'Computadora Funcional & Publicación de Anuncios Asignados',
    desc: 'PC o laptop operativa para gestionar anuncios asignados, extraer 25 contactos de alto valor por semana y operar el cotizador ERP.',
  },
  {
    key: 'hasSafeVentilatedSpace' as const,
    icon: Wind,
    title: 'Espacio Seguro y Ventilado para Jornada Completa',
    desc: 'Ambiente estable, silencioso y con internet confiable dedicado exclusivamente durante tu horario laboral.',
  },
  {
    key: 'available9to5MonFri' as const,
    icon: Clock,
    title: 'Disponibilidad Completa 9:00 AM a 5:00 PM (Atraso 10:00 AM / Salida 4:30 PM)',
    desc: 'Jornada de 9:00 AM a 5:00 PM: atraso considerado desde las 10:00 AM y salida anticipada razonable considerada a las 4:30 PM.',
  },
  {
    key: 'commitsPlatformAndZoom' as const,
    icon: ShieldCheck,
    title: 'Asistencia 4 Días, Reuniones 4 Días & Cuota Semanal (3 Propias + 1 Asignado)',
    desc: 'Compromiso de asistir ≥4 días a asistencia y 4 días a reuniones, escribir a 25 contactos/sem y lograr 3 ventas de estrategia propia + 1 de cliente proporcionado.',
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
        'Debes confirmar los 5 requisitos obligatorios (experiencia y llamadas, PC/anuncios asignados, espacio estable, disponibilidad 9h–17h y meta 4 días asistencia/reuniones + 25 contactos + 3+1 ventas). Si falta alguno, no es posible continuar en esta modalidad.'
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
        `Hola Dirección ATOMIC, envié mi Postulación Directa a Empleo Fijo ($482/mes SBU + 20% comisión + IESS).\n` +
          `• Nombre: ${submittedApp.fullName}\n` +
          `• WhatsApp: ${submittedApp.phone}\n` +
          `• Ciudad: ${submittedApp.city}\n` +
          `• Confirmo disponibilidad 9:00 AM–5:00 PM (atraso 10am / salida 4:30pm), roleplay previo, mínimo 1–3 llamadas diarias, 4 días asistencia y reuniones, anuncios asignados, 25 contactos/semana y cuota 3 ventas propias + 1 asignado. Código: ${submittedApp.id}`
      )}`
    : '#';

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100 font-sans selection:bg-orange-500/30 pb-20">
      <EcosistemaHeader
        currentSlug="empleo-fijo-directo"
        ctaHref="#postulacion-fija"
        ctaLabel="Postular a $482 SBU"
        theme="dark"
      />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 space-y-12">
        {/* HERO */}
        <section className="rounded-3xl border border-orange-400/40 bg-gradient-to-br from-slate-900/95 via-zinc-950 to-orange-950/35 p-6 sm:p-10 shadow-2xl space-y-6 relative overflow-hidden">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono font-bold uppercase bg-orange-500/20 text-orange-300 border border-orange-400/40">
              <Sparkles size={13} /> Postulación Directa Empleo Fijo · Con Experiencia
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono font-bold uppercase bg-emerald-500/15 text-emerald-300 border border-emerald-500/35">
              <DollarSign size={13} /> $482 USD Fijos / Mes (SBU 2026) + IESS + 20% Comisión
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
            Postula a un Empleo Fijo Directo: <br />
            <span className="text-orange-400">Gana $482 USD/Mes (SBU) + 20% Comisiones</span>
          </h1>

          <p className="text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed">
            Si ya tienes <strong className="text-white">experiencia comercial y dominas llamadas</strong>, postula directamente como{' '}
            <strong className="text-orange-300">Asesor Fijo</strong> con sueldo base de{' '}
            <strong className="text-white">$482,00 USD mensuales (SBU 2026)</strong>,{' '}
            <strong className="text-cyan-300">afiliación al IESS desde el día 1</strong> y{' '}
            <strong className="text-emerald-300">20% de comisión, bonos y reconocimientos</strong> (pre-filtro roleplay en vivo + evaluación a los 7–15 días dentro del período de prueba legal de hasta 90 días).
          </p>

          {/* 4 CORE HIGHLIGHTS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 pt-2">
            <div className="rounded-2xl border border-orange-400/35 bg-slate-900/90 p-4 space-y-1">
              <div className="flex items-center justify-between text-xs font-bold text-orange-300">
                <span>Sueldo SBU + Comisión</span>
                <DollarSign size={16} />
              </div>
              <div className="text-lg font-extrabold text-white">$482 + 20%</div>
              <p className="text-[11px] text-slate-400">
                $482 USD fijos al mes (SBU 2026) + IESS día 1 + 20% comisión y bonos.
              </p>
            </div>

            <div className="rounded-2xl border border-sky-400/35 bg-slate-900/90 p-4 space-y-1">
              <div className="flex items-center justify-between text-xs font-bold text-sky-300">
                <span>Horario Oficial</span>
                <Clock size={16} />
              </div>
              <div className="text-lg font-extrabold text-white">9:00 AM – 5:00 PM</div>
              <p className="text-[11px] text-slate-400">
                Atraso considerado 10:00 AM · Salida anticipada razonable 4:30 PM.
              </p>
            </div>

            <div className="rounded-2xl border border-indigo-400/35 bg-slate-900/90 p-4 space-y-1">
              <div className="flex items-center justify-between text-xs font-bold text-indigo-300">
                <span>Asistencia & Llamadas</span>
                <PhoneCall size={16} />
              </div>
              <div className="text-lg font-extrabold text-white">4 Días · 1–3 Llam./Día</div>
              <p className="text-[11px] text-slate-400">
                Al menos 4 días asistencia y 4 días reuniones · 1 llamada obligatoria / mín. 3 diarias.
              </p>
            </div>

            <div className="rounded-2xl border border-emerald-400/35 bg-slate-900/90 p-4 space-y-1">
              <div className="flex items-center justify-between text-xs font-bold text-emerald-300">
                <span>Prospección & Cierres</span>
                <Target size={16} />
              </div>
              <div className="text-lg font-extrabold text-white">25 Cont. / 3+1 Ventas</div>
              <p className="text-[11px] text-slate-400">
                Anuncios asignados, 25 contactos alto valor/sem y 3 ventas propias + 1 proporcionado/sem.
              </p>
            </div>
          </div>
        </section>

        {/* CONDICIONES Y KPI DEL PUESTO FIJO */}
        <section className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <span className="text-xs font-mono uppercase tracking-wider text-orange-400 font-bold">
                Condiciones Operativas del Asesor Fijo
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-white">
                Requisitos Diarios y Metas Semanales Obligatorias
              </h2>
            </div>
            <span className="text-xs text-slate-400">Hora oficial Ecuador · Disponibilidad completa 9h–17h</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {WEEKLY_PILLARS.map((slot) => (
              <div
                key={slot.title}
                className={`rounded-2xl border p-5 space-y-2 ${slot.accent}`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-mono font-bold text-white">{slot.hours}</span>
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-black/40 border border-white/15 uppercase">
                    {slot.badge}
                  </span>
                </div>
                <h3 className="text-sm sm:text-base font-bold text-white">{slot.title}</h3>
                <p className="text-xs text-slate-300 leading-relaxed">{slot.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* REGLAS UNIVERSALES DEL ECOSISTEMA */}
        <UniversalEcosystemRules variant="dark" />

        {/* FILTRO DE REQUISITOS */}
        <section className="rounded-3xl border border-rose-500/35 bg-rose-950/15 p-6 sm:p-8 space-y-6">
          <div className="flex items-start gap-3">
            <AlertTriangle size={24} className="text-rose-400 shrink-0 mt-0.5" />
            <div>
              <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-rose-300">
                Verificación de Requisitos para Empleo Fijo ($482 SBU)
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-white">
                5 Condiciones Indispensables para Postular
              </h2>
              <p className="text-xs sm:text-sm text-rose-200/80 mt-1">
                Confirma cada punto antes de enviar tu postulación a Dirección y Coordinación:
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
                    <Icon size={17} className="shrink-0" />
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
          className="rounded-3xl border border-sky-500/30 bg-slate-900/95 p-6 sm:p-8 shadow-2xl space-y-6 scroll-mt-24"
        >
          <div className="space-y-1">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-sky-400">
              Postulación Directa Empleo Fijo ($482 SBU + 20% Com.)
            </span>
            <h2 className="text-xl sm:text-2xl font-bold text-white">
              Confirma Tus Requisitos y Postula Hoy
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
                  Describe brevemente tu experiencia en llamadas comerciales y cierre de ventas
                </label>
                <textarea
                  rows={3}
                  value={form.experience}
                  onChange={(e) => setForm((p) => ({ ...p, experience: e.target.value }))}
                  placeholder="Cuéntanos tu experiencia vendiendo por llamadas/WhatsApp, manejo de prospección y disponibilidad completa 9h-17h..."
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
                  <span>{submitting ? 'Enviando...' : 'Enviar Postulación Empleo Fijo ($482 SBU)'}</span>
                </button>
              </div>
            </form>
          )}
        </section>
      </main>
    </div>
  );
}
