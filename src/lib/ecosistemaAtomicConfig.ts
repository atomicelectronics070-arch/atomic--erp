export interface EcosistemaAreaConfig {
  slug: string;
  order: string;
  href: string;
  shortTitle: string;
  title: string;
  badge: string;
  tagline: string;
  highlightMetric: string;
  commissionRate: string;
  accentColor: 'amber' | 'cyan' | 'orange' | 'emerald' | 'indigo';
  summary: string;
  conditions: string[];
  benefits: string[];
  ctaLabel: string;
  secondaryCtaHref: string;
  secondaryCtaLabel: string;
}

export const WHATSAPP_COORDINACION = '593963226319';

export const buildWhatsappHref = (text: string) =>
  `https://wa.me/${WHATSAPP_COORDINACION}?text=${encodeURIComponent(text)}`;

export const UNIVERSAL_ECOSYSTEM_RULES = [
  {
    id: 'permanencia-30-dias',
    title: 'Mínimo 30 Días en la Comunidad (Todas las Áreas)',
    badge: 'Regla General',
    description:
      'Quienes no pertenezcan a la comunidad al menos 30 días en todas las áreas no pueden pugnar por ningún beneficio de metas, bonos ni comisiones.',
  },
  {
    id: 'ley-30-y-gracia',
    title: 'Nuevos Ingresos: 30 Días de Ley + 1 Semana de Gracia',
    badge: 'Validación de Compromiso',
    description:
      'Para quienes son nuevos aplican de ley 30 días primero en la comunidad, más una semana de gracia para validar su compromiso antes de habilitar cobros y escalamiento.',
  },
  {
    id: 'cobro-15-dias',
    title: 'Cobro de Comisiones a los 15 Días (Todos los Casos)',
    badge: 'Ciclo Estándar 15D',
    description:
      'Las comisiones en todos los casos se cobran a los 15 días de su validación y cierre efectivo, respetando primero el período de ley de 30 días + 1 semana de gracia para nuevos.',
  },
  {
    id: 'bono-aguante-30-dias',
    title: '+10% Extra si Aguantas Comisión a Ciclo de 30 Días',
    badge: 'Bono +10% Ecosistema',
    description:
      'En todo el ecosistema, si aguantas una comisión a un ciclo de 30 días, obtienes un 10% más de beneficio porcentual sobre tus comisiones.',
  },
] as const;

export const COMMISSION_STRUCTURE_COMPARISON = [
  {
    label: 'Solo Pertenencia al Grupo (100% Bajo Comisión)',
    rate: '15% de Comisión',
    note: 'Incluye bonos, metas, recompensas, pertenencia al grupo y acceso a capacitaciones. Sin especialidad durante los primeros 30 días.',
  },
  {
    label: 'Planes Fijos y Escalonado (Escalonado y Puesto Fijo $450)',
    rate: '20% de Comisión',
    note: 'Incluye sueldo fijo según escalón ($100→$200→$450) o puesto fijo directo ($450/mes), más bonos y reconocimientos.',
  },
] as const;

export const ECOSISTEMA_AREAS: EcosistemaAreaConfig[] = [
  {
    slug: 'comunidad-bajo-comision',
    order: '01',
    href: '/web/empleo-freelance',
    shortTitle: '100% Bajo Comisión (15%)',
    title: 'Ecosistema y Comunidad 100% Bajo Comisión',
    badge: 'Comunidad Activa • 15% Comisión',
    tagline: 'Pertenencia al grupo comercial con metas, bonos, recompensas y acceso a capacitaciones.',
    highlightMetric: '15% Comisión Directa',
    commissionRate: '15%',
    accentColor: 'amber',
    summary:
      'Área enfocada en miembros que operan 100% bajo comisión dentro de la comunidad ATOMIC. Recibes el 15% de comisión por pertenecer al grupo, acceso a bonos, metas, recompensas y capacitaciones; sin especialidad asignada durante los primeros 30 días.',
    conditions: [
      'Realizar publicaciones del plan con asignación de anuncios oficiales.',
      'Extraer números de prospectos y escribirles con oferta comercial.',
      'Registrar asistencia al menos 3 veces a la semana en plataforma.',
      'Conectarse a las reuniones oficiales al menos 2 veces a la semana.',
      'Sin especialidad durante los primeros 30 días (sujeto a 30 días de ley + 1 semana de gracia).',
    ],
    benefits: [
      '15% de comisión directa (+10% porcentual extra si aguantas el ciclo a 30 días).',
      'Acceso a bonos por metas, recompensas y pertenencia activa al grupo.',
      'Acceso a capacitaciones internas y catálogo multi-categoría.',
    ],
    ctaLabel: 'Ver Área 100% Bajo Comisión',
    secondaryCtaHref: '/register/vendedor',
    secondaryCtaLabel: 'Registrarme en Comunidad',
  },
  {
    slug: 'plan-laboral-escalonado',
    order: '02',
    href: '/web/empleo',
    shortTitle: 'Plan Laboral Escalonado',
    title: 'Sigue un Plan Laboral Escalonado ($100 → $200 → $450)',
    badge: 'Carrera Progresiva • 20% Comisión',
    tagline: 'Explicación completa del escalafón meritocrático desde Nivel Base hasta Contrato Fijo.',
    highlightMetric: '$100 → $200 → $450 + 20%',
    commissionRate: '20%',
    accentColor: 'cyan',
    summary:
      'Apartado dedicado exclusivamente al Plan Laboral Escalonado y su reglamento detallado: rendimiento base ($25 tras cumplir 30 días), Mes 1 ($100 fijos), Mes 2 ($200 fijos) y Mes 3 ($450 fijos) con 20% de comisión, bonos, sistema de puntos y manual completo.',
    conditions: [
      'Superar los 30 días de ley + 1 semana de gracia para clasificar a bonos y escalafón.',
      'Cumplimiento diario de las 7 actividades ordinarias y evidencias en plataforma/Zoom.',
      'Alcanzar el >80% de efectividad mensual en asistencia, publicaciones, prospección y llamadas.',
      'Mínimo 30 días en la comunidad antes de pugnar por metas, bonos o comisiones.',
    ],
    benefits: [
      'Sueldo fijo progresivo ($25 estímulo base / $100 M1 → $200 M2 → $450 M3).',
      '20% de comisión directa + bonos mensuales ($50 / $65) y reconocimientos.',
      'Explicación larga, matriz de evidencias, gamificación semanal y manual paso a paso.',
    ],
    ctaLabel: 'Explorar Plan Escalonado Completo',
    secondaryCtaHref: '/register/vendedor',
    secondaryCtaLabel: 'Iniciar Plan Escalonado',
  },
  {
    slug: 'empleo-fijo-directo',
    order: '03',
    href: '/web/empleo-fijo',
    shortTitle: 'Empleo Fijo Directo $450',
    title: 'Postula a un Empleo Fijo Directo ($450 USD / Mes)',
    badge: 'Vendedor con Experiencia • 20% Comisión',
    tagline: 'Ingreso directo para asesores que dominan llamadas y cumplen horario 9:00 AM – 5:00 PM.',
    highlightMetric: '$450 Fijos/Mes + 20%',
    commissionRate: '20%',
    accentColor: 'orange',
    summary:
      'Convocatoria independiente para asesores con experiencia demostrada. Gana $450 USD fijos al mes más 20% de comisión, bonos y reconocimientos cumpliendo horario completo, llamadas diarias, prospección de 25 contactos semanales y cuota de ventas 3+1.',
    conditions: [
      'Disponibilidad completa de 9:00 AM a 5:00 PM (atraso considerado a las 10:00 AM; salida anticipada razonable 4:30 PM).',
      'Dominar llamadas: mínimo 1 llamada obligatoria al día y estándar de al menos 3 llamadas diarias.',
      'Asistencia presencial/plataforma al menos 4 días a la semana y asistir 4 días a las reuniones.',
      'Publicar anuncios asignados y extraer 25 contactos de alto valor a la semana y escribirles.',
      'Cuota semanal: al menos 3 ventas/semana de estrategia propia (publicaciones y búsqueda) + 1 venta de cliente proporcionado.',
    ],
    benefits: [
      'Sueldo fijo de $450 USD mensuales + 20% de comisión directa.',
      'Bonos, reconocimientos y prioridad en leads comerciales.',
      '+10% extra porcentual si aguantas tus comisiones al ciclo de 30 días.',
    ],
    ctaLabel: 'Postular a Empleo Fijo $450',
    secondaryCtaHref: '/web/empleo-fijo#postulacion-fija',
    secondaryCtaLabel: 'Ir al Formulario Fijo',
  },
  {
    slug: 'tecnicos-asociados',
    order: '04',
    href: '/web/tecnicos-asociados',
    shortTitle: 'Técnicos Asociados (+100)',
    title: 'Red Nacional de Técnicos Asociados (+100 Especialistas)',
    badge: 'Alianza Técnica Nacional',
    tagline: 'Capacitación continua, subir de nivel, referirse trabajos y atender proyectos en todo el país.',
    highlightMetric: '+100 Especialistas EC',
    commissionRate: 'Según proyecto / 15–20% ref.',
    accentColor: 'emerald',
    summary:
      'Espacio independiente para técnicos e integradores alrededor del país. Unimos a más de 100 especialistas para capacitarnos, subir de nivel técnico, referirnos trabajos mutuamente y responder a proyectos e instalaciones de la empresa a nivel nacional.',
    conditions: [
      'Registro técnico verificado en la Red Homologada ATOMIC.',
      'Cumplir con el período base de 30 días en la comunidad (+ 1 semana de gracia) para acceder a beneficios y metas.',
      'Respeto a estándares de instalación, protocolos de seguridad y garantía ATOMIC.',
    ],
    benefits: [
      'Espacio colaborativo con más de 100 especialistas en todo el país para responder a temas de la empresa.',
      'Programa de capacitación técnica para certificarte y subir de nivel.',
      'Sistema de referencia mutua de trabajos e instalaciones en tu ciudad.',
    ],
    ctaLabel: 'Ver Red de Técnicos Asociados',
    secondaryCtaHref: '/register/tecnico',
    secondaryCtaLabel: 'Registrarme como Técnico',
  },
  {
    slug: 'academia-atomic',
    order: '05',
    href: '/web/academy',
    shortTitle: 'Academia (Premium + Gratis)',
    title: 'Academia ATOMIC — Academia Premium ($100/mes) & Sesiones Gratis',
    badge: 'Premium $100/mes + Sesiones Gratis',
    tagline: 'Dos apartados independientes de formación: Academia Premium semanal y Sesiones Gratis abiertas.',
    highlightMetric: 'Premium $100/mes · Sesiones Gratis',
    commissionRate: '2 Apartados Independientes',
    accentColor: 'indigo',
    summary:
      'División educativa independiente de Empleo dividida en dos apartados claros: (1) Academia Premium con suscripción de $100 USD/mes para acceder a todas las capacitaciones de la semana y catálogo completo, y (2) Sesiones Gratis abiertas sin costo.',
    conditions: [
      'Apartado 1 — Academia Premium (/web/academy/premium): suscripción de $100 USD/mes con acceso completo a las capacitaciones de la semana.',
      'Apartado 2 — Sesiones Gratis (/web/academy/sesiones-gratis): acceso gratuito sin costo a clases abiertas introductorias y módulos de prueba.',
      'Completamente separada de las áreas laborales o bajo comisión.',
    ],
    benefits: [
      'Academia Premium: capacitaciones semanales en vivo, biblioteca completa y certificación oficial.',
      'Sesiones Gratis: clases demostrativas abiertas sin compromiso para conocer la metodología ATOMIC.',
      'Acceso directo e independiente a ambos apartados desde /web/academy.',
    ],
    ctaLabel: 'Ir a Academia (Premium y Gratis)',
    secondaryCtaHref: '/web/academy/sesiones-gratis',
    secondaryCtaLabel: 'Ver Sesiones Gratis',
  },
];
