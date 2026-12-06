export interface OutsourcingServiceItem {
  id: string;
  order: string;
  slug: string;
  title: string;
  shortTitle: string;
  divisionTag: string;
  tagline: string;
  description: string;
  image: string;
  accent: 'rose' | 'blue' | 'cyan' | 'amber' | 'emerald';
  deliverables: string[];
  toolsAndStack: string[];
  idealFor: string;
  relatedHref: string;
  relatedLabel: string;
}

export interface EngagementModality {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  details: string;
}

export const WHATSAPP_OUTSOURCING = '593963226319';

export const buildOutsourcingWhatsappUrl = (message: string) =>
  `https://wa.me/${WHATSAPP_OUTSOURCING}?text=${encodeURIComponent(message)}`;

export const OUTSOURCING_SERVICES: OutsourcingServiceItem[] = [
  {
    id: 'edicion-multimedia',
    order: '01',
    slug: 'edicion-y-multimedia',
    title: 'Edición y Multimedia',
    shortTitle: 'Edición y Multimedia',
    divisionTag: 'ATOMIC Studio • Contenido & Marca',
    tagline:
      'Producción continua de video, audio profesional, diseño gráfico y catálogos comerciales sin contratar estudio interno.',
    description:
      'Asumimos la producción visual y audiovisual de tu marca con ritmo semanal constante: Reels y TikToks con guion y ritmo comercial, mezcla de audio y locución FX, piezas gráficas para pauta, remodelación de logotipos y refinación profesional de productos para catálogo.',
    image: '/images/atomic-studio/planes-mensuales-redes-sociales.jpg',
    accent: 'rose',
    deliverables: [
      'Edición estratégica de Reels, Shorts, TikTok y videos corporativos con subtítulos y ganchos comerciales.',
      'Diseño gráfico semanal (5 piezas por semana / 20 al mes o paquetes a medida para campañas).',
      'Locución, limpieza y diseño sonoro FX para anuncios, demos de producto y presentaciones.',
      'Remodelación de logotipos, línea gráfica de marca y retoque limpio de fotografías para catálogos.',
    ],
    toolsAndStack: [
      'Edición Multicapa Video & Reels',
      'Audio FX & Locución',
      'Identidad Visual & Catálogos',
      'Calendario Mensual Redes',
    ],
    idealFor: 'Empresas de comercio, constructoras, tecnología y marcas que necesitan presencia diaria con acabado profesional.',
    relatedHref: '/web/creacion-contenido',
    relatedLabel: 'Ver División Multimedia & Studio',
  },
  {
    id: 'gestion-erp',
    order: '02',
    slug: 'gestion-erp',
    title: 'Gestión ERP',
    shortTitle: 'Gestión ERP',
    divisionTag: 'Softres / ATOMIC ERP • Operación & SRI',
    tagline:
      'Administración diaria, parametrización, soporte a usuarios y control operativo de tu sistema ERP y facturación SRI.',
    description:
      'Operamos y sostenemos la columna administrativa de tu empresa sobre Softres / ATOMIC ERP u otros entornos empresariales: carga y ordenamiento de inventarios multialmacén, configuración de facturación electrónica SRI Ecuador, control de cartera (CxC), cierres de caja y asistencia directa a tu equipo.',
    image: '/images/software/facturacion-cotizacion.jpg',
    accent: 'blue',
    deliverables: [
      'Administración de inventarios, bodegas múltiples, kardex QR, conteos físicos y listas de precios.',
      'Soporte diario a caja/POS, facturación electrónica SRI, notas de crédito, retenciones y RIDE.',
      'Seguimiento de cartera (CxC), abonos parciales, reportes gerenciales y conciliación operativa.',
      'Mantenimiento técnico de módulos, corrección de incidencias en producción y capacitación a cajeros/asesores.',
    ],
    toolsAndStack: [
      'Softres V1 & V2 / Laravel / Next.js',
      'WebServices SRI Ecuador',
      'Multi-Bodega & Kardex QR',
      'Bases de Datos SQL & Respaldos',
    ],
    idealFor: 'Distribuidoras, importadoras, cadenas comerciales y pymes que quieren su ERP ordenado al 100% sin contratar departamento de sistemas.',
    relatedHref: '/web/software',
    relatedLabel: 'Ver Soluciones ERP & SRI',
  },
  {
    id: 'desarrollo-web',
    order: '03',
    slug: 'desarrollo-web',
    title: 'Desarrollo Web',
    shortTitle: 'Desarrollo Web',
    divisionTag: 'Ingeniería Web & E-Commerce',
    tagline:
      'Sitios corporativos, tiendas en línea autoadministrables, catálogos con cotizador y web apps mantenidas cada mes.',
    description:
      'Diseñamos, programamos y evolucionamos tu presencia web con foco comercial real: landing pages de alta conversión, tiendas e-commerce conectadas a inventario y WhatsApp, portales a medida, optimización de velocidad SEO y actualizaciones continuas bajo demanda.',
    image: '/images/software/impulsa-tienda-online.jpg',
    accent: 'cyan',
    deliverables: [
      'Páginas web corporativas y landing pages orientadas a captación directa de clientes por WhatsApp.',
      'Tiendas en línea y catálogos autoadministrables con carrito, cotizador PDF y filtros dinámicos.',
      'Integraciones con APIs, webhooks de WhatsApp Cloud, pasarelas, formularios y automatizaciones IA.',
      'Despliegue en la nube (Vercel / Railway / Docker), certificados SSL y mantenimiento evolutivo continuo.',
    ],
    toolsAndStack: [
      'Next.js & React TypeScript',
      'Tailwind CSS & UI Responsive',
      'Prisma / PostgreSQL / MySQL',
      'Vercel / Railway / Docker',
    ],
    idealFor: 'Negocios que necesitan vender en línea o lanzar nuevas unidades web rápidas sin depender de agencias lentas.',
    relatedHref: '/web/ecosistema',
    relatedLabel: 'Ver Ecosistema Web + Modular',
  },
  {
    id: 'recursos-humanos',
    order: '04',
    slug: 'recursos-humanos',
    title: 'Recursos Humanos',
    shortTitle: 'Recursos Humanos',
    divisionTag: 'Talento, Filtro & Escalafón',
    tagline:
      'Reclutamiento, evaluación por filtros reales, onboarding operativo y control de rendimiento por metas y asistencia.',
    description:
      'Te quitamos el desgaste de publicar vacantes, filtrar cientos de hojas de vida improductivas y capacitar desde cero. Aplicamos nuestro sistema probado de selección, validación por competencias, registro en plataforma, control de asistencia y esquemas por cumplimiento real.',
    image: '/images/contrataciones/gana-450-celular.jpg',
    accent: 'amber',
    deliverables: [
      'Levantamiento de perfil del puesto, publicación estructurada de vacantes y filtrado inicial de candidatos.',
      'Entrevistas técnicas y comerciales, pruebas prácticas en vivo y validación de compromiso previo.',
      'Onboarding guiado con manuales operativos, guiones de atención y reglas claras desde el día 1.',
      'Seguimiento semanal de asistencia, evidencias diarias, cumplimiento de cuotas y métricas KPI.',
    ],
    toolsAndStack: [
      'Portales de Selección & Filtros',
      'Matrices de Evidencia & KPIs',
      'Escalafón por Mérito / Comisiones',
      'Control de Asistencia Digital',
    ],
    idealFor: 'Empresas en crecimiento que necesitan armar o depurar equipos comerciales, técnicos o administrativos con filtros serios.',
    relatedHref: '/contrataciones',
    relatedLabel: 'Ver Portal de Talento & Contrataciones',
  },
  {
    id: 'coordinacion',
    order: '05',
    slug: 'coordinacion',
    title: 'Coordinación',
    shortTitle: 'Coordinación Operativa',
    divisionTag: 'Dirección Diaria & Control de Entregas',
    tagline:
      'Supervisión diaria de equipos, seguimiento de reuniones, trazabilidad de tareas y reportes claros directo a gerencia.',
    description:
      'El puente ejecutivo que hace que todo se ejecute a tiempo. Coordinamos agendas entre áreas técnicas, comerciales y multimedia, dirigimos reuniones operativas diarias/semanales, verificamos cierres de tareas y entregamos visibilidad real de avance sin que gerencia tenga que perseguir a cada persona.',
    image: '/images/software/atencion-bot-24-7.jpg',
    accent: 'emerald',
    deliverables: [
      'Coordinación diaria de equipos multidisciplinarios (ventas, técnicos, diseño y desarrollo).',
      'Conducción de reuniones operativas por Zoom/Meet con actas claras, responsables y fechas límite.',
      'Seguimiento de embudos en WhatsApp/CRM, asignación de leads y control de tiempos de respuesta.',
      'Consolidado semanal y mensual de resultados, bloqueos resueltos y cumplimiento de objetivos.',
    ],
    toolsAndStack: [
      'Gestión de Sprints & Entregables',
      'Supervisión CRM & WhatsApp',
      'Reuniones Operativas & Actas',
      'Reportes Ejecutivos a Gerencia',
    ],
    idealFor: 'Gerentes y dueños de empresa saturados por la operación diaria que necesitan orden, seguimiento y ejecución puntual.',
    relatedHref: '/web/equipo',
    relatedLabel: 'Conocer Dirección & Liderazgo',
  },
];

export const ENGAGEMENT_MODALITIES: EngagementModality[] = [
  {
    id: 'proyecto',
    title: 'Por Entregables / Proyecto',
    subtitle: 'Alcance cerrado y fechas definidas',
    badge: 'Rápido',
    details: 'Ideal para lanzamientos web, ordenamiento inicial de ERP, campañas puntuales o procesos de selección específicos.',
  },
  {
    id: 'mensual-flexible',
    title: 'Célula Mensual Multidisciplinaria',
    subtitle: 'Combina 2 o más áreas bajo demanda',
    badge: 'Más Solicitado',
    details: 'Unes Edición + Web + ERP o Coordinación bajo una sola mensualidad coordinada y con reportes semanales.',
  },
  {
    id: 'dedicado',
    title: 'Equipo Externo Dedicado',
    subtitle: 'Operación diaria continua con SLA',
    badge: 'Escala B2B',
    details: 'Acompañamiento diario completo con coordinación dedicada, soporte prioritario en producción y tablero de métricas.',
  },
];

export const OUTSOURCING_ADVANTAGES = [
  {
    title: 'Sin Curva Larga de Contratación',
    description:
      'Accedes a áreas que ya operamos internamente en producción con flujos, plantillas y metodología probada desde la primera semana.',
  },
  {
    title: 'Ahorro Real en Estructura Fija',
    description:
      'Evitas costos fijos improductivos, equipamiento, licencias dispersas y desgaste administrativo contratando perfiles aislados sin dirección.',
  },
  {
    title: 'Un Solo Punto de Coordinación',
    description:
      'No tienes que coordinar por separado al diseñador, al programador y al soporte ERP: todo responde bajo una misma línea ejecutiva.',
  },
  {
    title: 'Activación Modular y Escalable',
    description:
      'Puedes empezar externalizando una sola área —por ejemplo Gestión ERP o Edición Multimedia— e ir sumando áreas según crezca tu demanda.',
  },
];

export const OUTSOURCING_PROCESS = [
  {
    step: '01',
    title: 'Diagnóstico de Áreas',
    description: 'Revisamos en 15 minutos qué procesos quieres delegar hoy entre nuestras 5 áreas activas y qué volumen manejas.',
  },
  {
    step: '02',
    title: 'Definición de Entregables y SLA',
    description: 'Fijamos frecuencias semanales, horarios de soporte, herramientas a conectar y responsables de coordinación.',
  },
  {
    step: '03',
    title: 'Despliegue e Integración',
    description: 'Conectamos accesos, canales de WhatsApp/ERP/web y arrancamos la ejecución operativa en los primeros días.',
  },
  {
    step: '04',
    title: 'Control y Reporte Continuo',
    description: 'Recibes seguimiento ordenado, métricas semanales claras y optimización constante sin microgestión.',
  },
];
