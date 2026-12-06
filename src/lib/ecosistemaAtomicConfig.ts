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
    id: 'modalidad-independiente-vs-laboral',
    title: 'Afiliados & Técnicos (Sin Horarios) vs. Empleo Formal (IESS Día 1)',
    badge: 'Regla General',
    description:
      'Los Afiliados (15%) y Técnicos Asociados operan de forma libre e independiente con RUC y factura, sin horarios ni asistencia obligatoria. El Plan Escalonado y Empleo Fijo son contratos laborales formales con sueldo SBU proporcional/completo e IESS desde el día 1.',
  },
  {
    id: 'filtro-y-prueba-legal',
    title: 'Pre-Filtro Práctico + Evaluación 7–15 Días (Período Legal Art. 15)',
    badge: 'Validación de Desempeño',
    description:
      'Antes de ingresar a nómina, todo postulante pasa un roleplay de llamada en vivo y ejercicio práctico simulado (sin costo). Quienes ingresan a Plan Escalonado o Empleo Fijo tienen período de prueba legal de hasta 90 días (Art. 15 CT) con evaluación intensiva a los 7 y 15 días.',
  },
  {
    id: 'cobro-15-dias',
    title: 'Cobro de Comisiones a los 15 Días (Desde la Venta #1)',
    badge: 'Ciclo Estándar 15D',
    description:
      'Las comisiones se liquidan a los 15 días de su validación y cobro efectivo al cliente, desde tu primera venta (sin bloqueos de 30 días). En contratos laborales, el sueldo fijo SBU/proporcional se paga puntualmente dentro del mes calendario.',
  },
  {
    id: 'bono-aguante-30-dias',
    title: '+10% Extra si Aguantas Comisión a Ciclo de 30 Días',
    badge: 'Bono +10% Ecosistema',
    description:
      'En todo el ecosistema, si eliges acumular/aguantar tus comisiones ya ganadas a un ciclo de 30 días, obtienes un 10% más de beneficio porcentual adicional sobre esas comisiones.',
  },
] as const;

export const COMMISSION_STRUCTURE_COMPARISON = [
  {
    label: 'Programa de Afiliados ATOMIC (100% Libre • Sin Horarios)',
    rate: '15% de Comisión',
    note: 'Visión social y amigable: vende o refiere a tu ritmo con RUC y factura desde la venta #1. Incluye acceso voluntario a capacitaciones abiertas y puerta de entrada al empleo fijo.',
  },
  {
    label: 'Plan Escalonado por Jornada y Empleo Fijo ($482 SBU 2026)',
    rate: '20% de Comisión',
    note: 'Incluye sueldo fijo legal según jornada ($120,50 → $241 → $482 SBU) o puesto fijo directo ($482/mes), IESS desde el día 1, bonos y reconocimientos.',
  },
] as const;

export const ECOSISTEMA_AREAS: EcosistemaAreaConfig[] = [
  {
    slug: 'comunidad-bajo-comision',
    order: '01',
    href: '/web/empleo-freelance',
    shortTitle: 'Afiliados ATOMIC (15%)',
    title: 'Programa de Afiliados ATOMIC (15% Comisión • Libre)',
    badge: 'Visión Social • 15% Comisión',
    tagline: 'Comparte el catálogo, refiere clientes o cierra ventas a tu propio ritmo sin horarios ni ataduras.',
    highlightMetric: '15% Comisión Directa',
    commissionRate: '15%',
    accentColor: 'amber',
    summary:
      'Espacio social y amigable para afiliados independientes. Recomienda o vende nuestros productos a tu ritmo desde cualquier ciudad, con 15% de comisión desde tu primera venta cobrada, sin horarios fijos ni asistencia obligatoria.',
    conditions: [
      '100% libre y flexible: sin horarios fijos, sin asistencia obligatoria ni reuniones obligatorias.',
      'Comisión del 15% por venta cerrada y cobrada desde la venta #1 (sin bloqueo de 30 días).',
      'Contar con RUC activo y emitir factura electrónica para el cobro de comisiones (con retenciones de ley SRI).',
      'Respetar los precios oficiales del catálogo ATOMIC y los lineamientos de marca.',
    ],
    benefits: [
      '15% de comisión directa (+10% porcentual extra si aguantas el cobro a ciclo de 30 días).',
      'Acceso voluntario a material de anuncios, grupo de comunidad y capacitaciones abiertas.',
      'Puerta directa al empleo formal: los afiliados con mejores cierres tienen prioridad para Plan Escalonado o Empleo Fijo.',
    ],
    ctaLabel: 'Ver Programa de Afiliados',
    secondaryCtaHref: '/register/vendedor',
    secondaryCtaLabel: 'Registrarme como Afiliado',
  },
  {
    slug: 'plan-laboral-escalonado',
    order: '02',
    href: '/web/empleo',
    shortTitle: 'Plan Escalonado ($120,50 → $482)',
    title: 'Plan Laboral Escalonado por Jornada ($120,50 → $241 → $482)',
    badge: 'Carrera Progresiva • 20% Comisión',
    tagline: 'Empieza en jornada parcial de 2 horas al día y escala progresivamente hasta jornada completa ($482 SBU).',
    highlightMetric: '$120,50 → $241 → $482 + 20%',
    commissionRate: '20%',
    accentColor: 'cyan',
    summary:
      'Apartado dedicado al Plan Laboral Escalonado por Jornada (base SBU 2026 de $482): Mes 1 en jornada parcial de 2 h/día ($120,50 fijos), Mes 2 en 4 h/día ($241,00 fijos) y Mes 3 en jornada completa 8 h/día ($482,00 fijos), más 20% de comisión, IESS desde el día 1 y bonos.',
    conditions: [
      'Pre-filtro práctico sin costo antes del ingreso: roleplay de llamada en vivo y ejercicio de anuncio.',
      'Evaluación intensiva de desempeño en los primeros 7 a 15 días dentro del período legal de prueba (hasta 90 días, Art. 15 CT).',
      'Cumplimiento diario de las 7 actividades ordinarias y evidencias en plataforma/Zoom.',
      'Alcanzar >80% de efectividad mensual desbloquea bonos adicionales y el ascenso de jornada al siguiente nivel.',
    ],
    benefits: [
      'Sueldo fijo legal proporcional/completo ($120,50 M1 → $241,00 M2 → $482,00 M3) + IESS desde el día 1.',
      '20% de comisión directa + bonos mensuales ($50 / $65) y reconocimientos.',
      'Opción de Pasantía Estudiantil (4–6 h/día, $160,67/mes + IESS, máx. 6 meses) con convenio académico.',
    ],
    ctaLabel: 'Explorar Plan Escalonado Completo',
    secondaryCtaHref: '/register/vendedor',
    secondaryCtaLabel: 'Iniciar Plan Escalonado',
  },
  {
    slug: 'empleo-fijo-directo',
    order: '03',
    href: '/web/empleo-fijo',
    shortTitle: 'Empleo Fijo Directo $482',
    title: 'Postula a un Empleo Fijo Directo ($482 USD / Mes SBU)',
    badge: 'Vendedor con Experiencia • 20% Comisión',
    tagline: 'Ingreso directo para asesores que dominan llamadas y cumplen horario 9:00 AM – 5:00 PM.',
    highlightMetric: '$482 SBU/Mes + 20%',
    commissionRate: '20%',
    accentColor: 'orange',
    summary:
      'Convocatoria independiente para asesores con experiencia demostrada. Gana $482,00 USD fijos al mes (SBU 2026) más IESS desde el día 1, 20% de comisión, bonos y reconocimientos cumpliendo horario completo, llamadas diarias, 25 contactos semanales y cuota 3+1.',
    conditions: [
      'Pre-filtro obligatorio: roleplay de llamada comercial en vivo antes de la firma de contrato.',
      'Disponibilidad completa de 9:00 AM a 5:00 PM (atraso considerado a las 10:00 AM; salida anticipada razonable 4:30 PM).',
      'Dominar llamadas: mínimo 1 llamada obligatoria al día y estándar de al menos 3 llamadas diarias.',
      'Publicar anuncios asignados, extraer 25 contactos de alto valor a la semana y cuota semanal de 3 ventas propias + 1 de lead proporcionado.',
      'Evaluación de arranque en los primeros 7 a 15 días bajo período de prueba legal (hasta 90 días, Art. 15 CT).',
    ],
    benefits: [
      'Sueldo fijo de $482,00 USD mensuales (SBU 2026) + IESS desde el día 1 + 20% de comisión directa.',
      'Bonos, reconocimientos y prioridad en leads comerciales.',
      '+10% extra porcentual si aguantas tus comisiones al ciclo de 30 días.',
    ],
    ctaLabel: 'Postular a Empleo Fijo $482',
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
    commissionRate: 'Por obra / 15–20% ref.',
    accentColor: 'emerald',
    summary:
      'Espacio independiente para técnicos e integradores alrededor del país. Unimos a más de 100 especialistas para capacitarnos, subir de nivel técnico, referirnos trabajos mutuamente y responder a proyectos e instalaciones de la empresa a nivel nacional.',
    conditions: [
      'Registro técnico verificado en la Red Homologada ATOMIC con RUC activo y facturación electrónica.',
      'Modalidad independiente por obra o proyecto (sin horario fijo ni subordinación laboral).',
      'Respeto a estándares de instalación, protocolos de seguridad y garantía ATOMIC.',
    ],
    benefits: [
      'Cobro por instalación conforme o referencia desde el primer trabajo (a 15 días, o +10% en comisiones de referencia a ciclo de 30 días).',
      'Espacio colaborativo con más de 100 especialistas en todo el país para responder a temas de la empresa.',
      'Programa de capacitación técnica para certificarte y subir de nivel.',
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
