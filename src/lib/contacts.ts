export interface WhatsAppContactChannel {
  id: "asesoria-automatizada" | "asesoramiento-humano" | "asesoramiento-tecnico" | "coordinacion" | "multimedia";
  order: number;
  title: string;
  subtitle: string;
  phoneE164: string; // digits only e.g. 593963226319
  phoneLocal: string; // e.g. 096 322 6319
  phoneFormatted: string; // e.g. +593 96 322 6319
  description: string;
  defaultMessage: string;
  tag: string;
  badgeColor: string;
  bgGradient: string;
  borderColor: string;
  hoverGlow: string;
  isPrimary?: boolean;
}

export const PRIMARY_WHATSAPP_E164 = "593963226319";
export const PRIMARY_WHATSAPP_DISPLAY = "096 322 6319";
export const HUMAN_WHATSAPP_E164 = "593969043453";
export const HUMAN_WHATSAPP_DISPLAY = "096 904 3453";
export const TECH_WHATSAPP_E164 = "593981797384";
export const TECH_WHATSAPP_DISPLAY = "098 179 7384";
export const COORD_WHATSAPP_E164 = "593980319050";
export const COORD_WHATSAPP_DISPLAY = "098 031 9050";
export const MEDIA_WHATSAPP_E164 = "593989476556";
export const MEDIA_WHATSAPP_DISPLAY = "098 947 6556";

export function buildWhatsAppUrl(phoneE164: string, message?: string): string {
  const clean = phoneE164.replace(/\D/g, "");
  const normalized = clean.startsWith("0") ? `593${clean.slice(1)}` : clean;
  if (!message) return `https://wa.me/${normalized}`;
  return `https://wa.me/${normalized}?text=${encodeURIComponent(message)}`;
}

export const ATOMIC_WHATSAPP_CONTACTS: WhatsAppContactChannel[] = [
  {
    id: "asesoria-automatizada",
    order: 1,
    title: "Asesoría Automatizada",
    subtitle: "+593 96 322 6319",
    phoneE164: PRIMARY_WHATSAPP_E164,
    phoneLocal: PRIMARY_WHATSAPP_DISPLAY,
    phoneFormatted: "+593 96 322 6319",
    description: "Canal principal CRM con atención inmediata, stock y cotizaciones 24/7.",
    defaultMessage: "Hola ATOMIC! Deseo asesoría comercial e información de productos.",
    tag: "PRINCIPAL • BOT IA",
    badgeColor: "text-emerald-300",
    bgGradient: "from-emerald-950 via-emerald-900/80 to-teal-900/70",
    borderColor: "border-emerald-500/70 hover:border-emerald-300",
    hoverGlow: "hover:shadow-[0_0_24px_rgba(16,185,129,0.5)]",
    isPrimary: true,
  },
  {
    id: "asesoramiento-humano",
    order: 2,
    title: "Asesoramiento Humano",
    subtitle: "+593 96 904 3453",
    phoneE164: HUMAN_WHATSAPP_E164,
    phoneLocal: HUMAN_WHATSAPP_DISPLAY,
    phoneFormatted: "+593 96 904 3453",
    description: "Atención comercial directa, negociaciones y seguimiento personalizado.",
    defaultMessage: "Hola! Deseo asesoramiento humano directo con ATOMIC.",
    tag: "ATENCIÓN DIRECTA",
    badgeColor: "text-cyan-300",
    bgGradient: "from-slate-900 to-cyan-950/90",
    borderColor: "border-cyan-500/60 hover:border-cyan-300",
    hoverGlow: "hover:shadow-[0_0_20px_rgba(6,182,212,0.45)]",
  },
  {
    id: "asesoramiento-tecnico",
    order: 3,
    title: "Asesoramiento Técnico",
    subtitle: "+593 98 179 7384",
    phoneE164: TECH_WHATSAPP_E164,
    phoneLocal: TECH_WHATSAPP_DISPLAY,
    phoneFormatted: "+593 98 179 7384",
    description: "Soporte técnico en obra, diagramas, instalaciones y calibración.",
    defaultMessage: "Hola! Requiero asesoramiento técnico especializado de ATOMIC.",
    tag: "SOPORTE TÉCNICO",
    badgeColor: "text-blue-300",
    bgGradient: "from-slate-900 to-blue-950/90",
    borderColor: "border-blue-500/60 hover:border-blue-300",
    hoverGlow: "hover:shadow-[0_0_20px_rgba(59,130,246,0.45)]",
  },
  {
    id: "coordinacion",
    order: 4,
    title: "Coordinación",
    subtitle: "+593 98 031 9050",
    phoneE164: COORD_WHATSAPP_E164,
    phoneLocal: COORD_WHATSAPP_DISPLAY,
    phoneFormatted: "+593 98 031 9050",
    description: "Coordinación logística, despachos, entregas y agenda operativa.",
    defaultMessage: "Hola Cristina! Deseo coordinar seguimiento con ATOMIC.",
    tag: "COORDINACIÓN",
    badgeColor: "text-indigo-300",
    bgGradient: "from-slate-900 to-indigo-950/90",
    borderColor: "border-indigo-500/60 hover:border-indigo-300",
    hoverGlow: "hover:shadow-[0_0_20px_rgba(99,102,241,0.45)]",
  },
  {
    id: "multimedia",
    order: 5,
    title: "Multimedia",
    subtitle: "+593 98 947 6556",
    phoneE164: MEDIA_WHATSAPP_E164,
    phoneLocal: MEDIA_WHATSAPP_DISPLAY,
    phoneFormatted: "+593 98 947 6556",
    description: "Producción audiovisual, diseño gráfico, material de catálogo y media.",
    defaultMessage: "Hola Stefy! Me comunico por temas de multimedia con ATOMIC.",
    tag: "MULTIMEDIA",
    badgeColor: "text-amber-300",
    bgGradient: "from-slate-900 to-amber-950/80",
    borderColor: "border-amber-500/50 hover:border-amber-300",
    hoverGlow: "hover:shadow-[0_0_20px_rgba(245,158,11,0.4)]",
  },
];
