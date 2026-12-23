export type ServiceDivisionId =
  | "servicios-digitales"
  | "servicios-outsourcing"
  | "servicios-tecnicos-y-retoque";

export interface ServicePillarCard {
  id: ServiceDivisionId;
  title: string;
  eyebrow: string;
  summary: string;
  coordinationFocus: string;
  highlights: string[];
  featuredItems: {
    title: string;
    subtitle: string;
    href: string;
    badge: string;
    priceLabel: string;
    image?: string;
    blogHref?: string;
    newsletterHref?: string;
  }[];
  primaryCtaLabel: string;
  primaryCtaHref: string;
}

export interface ServiceBlogFaq {
  question: string;
  answer: string;
}

export interface ServiceBlogArticle {
  slug: string;
  id: string;
  division: ServiceDivisionId;
  divisionLabel: string;
  theme: "violet-cosmos" | "navy-amber" | "charcoal-terracotta";
  badge: string;
  tag: string;
  readTime: string;
  date: string;
  author: string;
  authorRole: string;
  image: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  seoKeywords: string[];
  subtitle: string;
  excerpt: string;
  ctaText: string;
  introParagraphs: string[];
  sections: {
    eyebrow: string;
    heading: string;
    paragraphs: string[];
    callout?: {
      title: string;
      everydayBridge: string;
    };
    bullets?: string[];
  }[];
  contractualCommitments: string[];
  faqs: ServiceBlogFaq[];
  keyTakeaways: string[];
  landingHref: string;
  landingLabel: string;
  productHref: string;
  newsletterHref: string;
}

export interface ServiceNewsletterEdition {
  slug: string;
  id: string;
  issueNumber: string;
  division: ServiceDivisionId;
  theme: "violet-cosmos" | "navy-amber" | "charcoal-terracotta";
  tag: string;
  badge: string;
  readTime: string;
  subjectLine: string;
  previewText: string;
  title: string;
  summary: string;
  seoDescription: string;
  image: string;
  tldrBullets: string[];
  blocks: {
    label: string;
    heading: string;
    body: string;
    practicalTranslation: string;
  }[];
  actionLinks: {
    primaryLabel: string;
    primaryHref: string;
    secondaryLabel: string;
    secondaryHref: string;
  };
  whatsappDispatchCopy: string;
}

export const SERVICE_PILLARS: ServicePillarCard[] = [
  {
    id: "servicios-digitales",
    title: "Servicios Digitales",
    eyebrow: "División 01 · Crecimiento, Contenido & Software",
    summary:
      "Producción audiovisual estratégica, agencia de contenido para negocios, posicionamiento comercial, tiendas en línea y desarrollo web con acompañamiento continuo.",
    coordinationFocus:
      "Especialistas coordinables en planeación comercial, dirección creativa, producción Reels/TikTok, pauta digital y arquitectura web.",
    highlights: [
      "Agencia de Contenido ATOMIC: Plan Emprendedor, Crecimiento y Corporativo PRO",
      "Planes mensuales de redes sociales con video, audio y refinación de catálogos",
      "Tiendas en línea, bots WhatsApp 24/7 y sistemas ERP a medida con factura SRI",
    ],
    featuredItems: [
      {
        title: "Creación de Contenido para Negocios (Agencia ATOMIC)",
        subtitle:
          "Mayor visibilidad, Videos y Reels de alto impacto, menciones estratégicas y paquetes a medida.",
        href: "/web/creacion-contenido-negocios",
        badge: "NUEVO SERVICIO",
        priceLabel: "CONSULTAR",
        image: "/images/servicios/creacion-contenido-negocios.jpg",
        blogHref: "/web/blogs/creacion-contenido-negocios-ecuador",
        newsletterHref: "/web/newsletter/boletin-agencia-contenido-negocios-ecuador",
      },
      {
        title: "ATOMIC Studio · Planes Mensuales Redes & Catálogos",
        subtitle:
          "Estrategia mensual en video y audio, remodelación de logotipos y fotografía de catálogo.",
        href: "/web/creacion-contenido",
        badge: "PLANES DESDE $100",
        priceLabel: "VER PLANES",
      },
      {
        title: "Desarrollo Web, Tiendas Online & Bots IA 24/7",
        subtitle:
          "E-Commerce conectado a bodegas, CRM comercial y facturación electrónica SRI.",
        href: "/web/tienda-en-linea",
        badge: "INGENIERÍA WEB",
        priceLabel: "CONSULTAR",
      },
    ],
    primaryCtaLabel: "Explorar Agencia de Contenido",
    primaryCtaHref: "/web/creacion-contenido-negocios",
  },
  {
    id: "servicios-outsourcing",
    title: "Servicios Outsourcing",
    eyebrow: "División 02 · Equipo Externo & Continuidad Empresarial",
    summary:
      "Delegación operativa sin fricción de nómina: integramos perfiles coordinados bajo KPIs claros para ejecutar procesos creativos, administrativos y tecnológicos.",
    coordinationFocus:
      "Coordinación permanente entre gerencia de proyecto, talento operativo y supervisión de entregables en tiempo real.",
    highlights: [
      "Edición Multimedia, Gestión ERP y Facturación Electrónica SRI",
      "Desarrollo Web continuo, mantenimiento técnico y soporte multicanal",
      "Recursos Humanos y Coordinación Operativa con reportes verificables",
    ],
    featuredItems: [
      {
        title: "Outsourcing Corporativo ATOMIC (5 Áreas Activas)",
        subtitle:
          "Edición Multimedia, Gestión ERP, Desarrollo Web, RR.HH. y Coordinación Operativa diaria.",
        href: "/web/outsourcing",
        badge: "EQUIPO EXTERNO",
        priceLabel: "CONSULTAR",
        image: "/images/software/facturacion-cotizacion.jpg",
      },
      {
        title: "Asesoría y Coordinación de Proyectos Multidisciplinarios",
        subtitle:
          "Enlace ejecutivo con especialistas en planeación, industria e ingeniería por proyecto.",
        href: "/presentaciones/desarrollo",
        badge: "PLANEACIÓN",
        priceLabel: "CONSULTAR",
      },
    ],
    primaryCtaLabel: "Ir a División Outsourcing",
    primaryCtaHref: "/web/outsourcing",
  },
  {
    id: "servicios-tecnicos-y-retoque",
    title: "Servicios Técnicos y Retoque",
    eyebrow: "División 03 · Electricidad, Obra Civil, Retoques & Ingeniería",
    summary:
      "Ejecución en sitio con cuadrillas certificadas en Ecuador (Quito, Guayaquil, Manta y 221 cantones). Respaldo real con especialistas en planeación, industria e ingeniería.",
    coordinationFocus:
      "Un solo canal responsable que coordina electricistas, maestros de obra civil, acabados e ingeniería con garantía 100%.",
    highlights: [
      "Electricidad Profesional: tableros, breakers, acometidas, fallas y luminarias",
      "Albañilería Profesional: construcción, ampliaciones, muros, pisos, azulejos y remodelación",
      "Integración de parqueaderos, seguridad electrónica, acabados WPC y retoques integrales",
    ],
    featuredItems: [
      {
        title: "Electricidad Profesional (Hogar, Comercio & Industria)",
        subtitle:
          "Instalaciones, fallas y cortocircuitos, tableros, breakers, acometidas y cableado en Quito, Guayaquil y Manta.",
        href: "/web/electricidad-profesional",
        badge: "GARANTIZADO 100%",
        priceLabel: "CONSULTAR",
        image: "/images/servicios/electricidad-profesional.jpg",
        blogHref: "/web/blogs/electricidad-profesional-quito-guayaquil-manta-ecuador",
        newsletterHref: "/web/newsletter/boletin-electricidad-profesional-ecuador",
      },
      {
        title: "Albañilería Profesional & Remodelaciones",
        subtitle:
          "Construcción y ampliaciones, muros, fachadas, enjarrados, pisos, azulejos y remodelación general.",
        href: "/web/albanileria-profesional",
        badge: "COBERTURA ECUADOR",
        priceLabel: "CONSULTAR",
        image: "/images/servicios/albanileria-profesional.jpg",
        blogHref: "/web/blogs/albanileria-profesional-remodelaciones-ecuador",
        newsletterHref: "/web/newsletter/boletin-albanileria-construccion-ecuador",
      },
      {
        title: "Asesoría Parqueaderos, Seguridad & Red Nacional 221 Cantones",
        subtitle:
          "Barreras vehiculares, tótems, cámaras solares y remodelación arquitectónica WPC/PVC.",
        href: "/servicios",
        badge: "RED 221 CANTONES",
        priceLabel: "CONSULTAR",
      },
    ],
    primaryCtaLabel: "Ver Red Técnica Nacional",
    primaryCtaHref: "/servicios",
  },
];

export const SERVICE_PRODUCTS_META = {
  contenido: {
    dbId: "cmxzkiexm0004iocno83k322d",
    sku: "SRV-DIG-CONTENIDO",
    productPath: "/web/product/cmxzkiexm0004iocno83k322d",
    landingPath: "/web/creacion-contenido-negocios",
    blogSlug: "creacion-contenido-negocios-ecuador",
    newsletterSlug: "boletin-agencia-contenido-negocios-ecuador",
    phoneE164: "593969043453",
    phoneDisplay: "096 904 3453",
    primaryImage: "/images/servicios/creacion-contenido-negocios.jpg",
    secondaryImage: "/images/servicios/creacion-contenido-menciones.jpg",
  },
  electricidad: {
    dbId: "cmxzkif6d0006iocnrp9onj3z",
    sku: "SRV-TEC-ELECTRICIDAD",
    productPath: "/web/product/cmxzkif6d0006iocnrp9onj3z",
    landingPath: "/web/electricidad-profesional",
    blogSlug: "electricidad-profesional-quito-guayaquil-manta-ecuador",
    newsletterSlug: "boletin-electricidad-profesional-ecuador",
    phoneE164: "593969043453",
    phoneDisplay: "096 904 3453",
    primaryImage: "/images/servicios/electricidad-profesional.jpg",
  },
  albanileria: {
    dbId: "cmxzkifa90008iocnotbbwn2v",
    sku: "SRV-TEC-ALBANILERIA",
    productPath: "/web/product/cmxzkifa90008iocnotbbwn2v",
    landingPath: "/web/albanileria-profesional",
    blogSlug: "albanileria-profesional-remodelaciones-ecuador",
    newsletterSlug: "boletin-albanileria-construccion-ecuador",
    phoneE164: "593969043453",
    phoneDisplay: "096 904 3453",
    primaryImage: "/images/servicios/albanileria-profesional.jpg",
  },
};

export const SERVICES_BLOG_ARTICLES: ServiceBlogArticle[] = [
  {
    slug: "creacion-contenido-negocios-ecuador",
    id: "blog-srv-contenido-ecuador",
    division: "servicios-digitales",
    divisionLabel: "Servicios Digitales · Agencia de Contenido ATOMIC",
    theme: "violet-cosmos",
    badge: "SEO ECUADOR · AGENCIA DIGITAL",
    tag: "#AgenciaContenido #ReelsEcuador #ATOMIC",
    readTime: "6 min lectura",
    date: "Diciembre 2026",
    author: "Dirección de Estrategia Digital ATOMIC",
    authorRole: "Planeación Comercial & Producción Audiovisual Ecuador",
    image: "/images/servicios/creacion-contenido-negocios.jpg",
    title:
      "Creación de Contenido para Negocios en Ecuador: Por Qué el Respaldo Multidisciplinario Multiplica Tu Alcance y Ventas",
    seoTitle:
      "Creación de Contenido para Negocios en Ecuador | Reels, Menciones & Agencia ATOMIC",
    seoDescription:
      "Servicio profesional de creación de contenido para empresas y emprendedores en Ecuador (Quito, Guayaquil, Manta). Reels de alto impacto, menciones estratégicas y coordinación multidisciplinaria con planes a medida.",
    seoKeywords: [
      "creación de contenido para negocios ecuador",
      "agencia de contenido digital quito guayaquil manta",
      "producción de reels para empresas ecuador",
      "manejo de redes sociales y menciones ecuador",
      "marketing audiovisual para negocios ecuador",
      "atomic agencia de contenido ecuador",
    ],
    subtitle:
      "De publicaciones aisladas sin retorno a un sistema integral de visibilidad, autoridad visual y cobertura comercial coordinada.",
    excerpt:
      "Descubre las ventajas estratégicas de contratar creación de contenido formal en Ecuador respaldada por un ecosistema coordinable de planeación, industria e ingeniería comercial.",
    ctaText:
      "🎬 Impulsa tu marca en Ecuador con Creación de Contenido Profesional ATOMIC (Plan Emprendedor, Crecimiento o Corporativo PRO). Cotiza sin compromiso: https://atomiccotizador.shop/web/creacion-contenido-negocios · WhatsApp +593 96 904 3453 #AgenciaATOMIC #Ecuador",
    introParagraphs: [
      "En el mercado ecuatoriano actual, miles de negocios ofrecen productos o servicios excelentes en Quito, Guayaquil, Manta y el resto del país, pero permanecen invisibles frente a sus clientes potenciales porque improvisan su comunicación digital. Publicar sin guion, sin audio limpio ni cadencia estratégica termina costando más en ventas perdidas que contratar una estructura profesional.",
      "Nuestro servicio de Creación de Contenido para Negocios nace bajo una filosofía distinta: brindarte soporte real y un sentimiento de cobertura integral. Cuando activas a ATOMIC Agencia de Contenido, no contratas solo a alguien con un teléfono; accedes a una red coordinable de especialistas en planeación estratégica, industria audiovisual e ingeniería de conversión digital que alinean cada Reel, mención y pieza gráfica con resultados medibles.",
    ],
    sections: [
      {
        eyebrow: "Ventajas en el Mercado Ecuatoriano",
        heading:
          "Por qué contar con un servicio estructurado de contenido marca diferencia frente a la improvisación",
        paragraphs: [
          "El consumidor en Ecuador investiga primero en Instagram, TikTok, WhatsApp y Google antes de visitar una tienda o solicitar una proforma corporativa. Un negocio con Reels dinámicos, diseño visual coherente y menciones estratégicas transmite solidez inmediata y reduce la fricción de desconfianza.",
          "Frente a freelancers desconectados que desaparecen a mitad de mes o entregan videos sin intención comercial, contar con cobertura institucional garantiza continuidad mensual, línea gráfica constante, tiempos de entrega pactados y respaldo frente a campañas de temporada.",
        ],
        bullets: [
          "Mayor visibilidad y alcance orgánico + pagado en audiencias locales segmentadas por ciudad.",
          "Videos y Reels de alto impacto con edición ágil, ganchos de retención y audio nítido.",
          "Menciones estratégicas e integración en canales de confianza para acelerar la conversión.",
          "Generación sostenida de confianza que transforma vistas en mensajes directos al WhatsApp.",
        ],
      },
      {
        eyebrow: "Cobertura Total & Coordinación Multidisciplinaria",
        heading:
          "Sentimiento de respaldo: planeación estratégica, visión de industria e ingeniería de pauta",
        paragraphs: [
          "Nuestra idea central de servicio es que el cliente sienta acompañamiento real y cobertura de principio a fin. Cada marca tiene retos distintos: una empresa industrial necesita explicar especificaciones técnicas, un comercio retail requiere rotación rápida y una firma de servicios busca autoridad profesional.",
          "Por ello ponemos a disposición coordinable especialistas en distintas áreas: planeación de calendarios y guiones, técnicos audiovisuales en campo o estudio, diseñadores de catálogos, y especialistas en pauta e ingeniería de embudos hacia tu cotizador y CRM.",
        ],
        callout: {
          title: "Tres paquetes adaptados al momento de tu negocio",
          everydayBridge:
            "Inicia con el Plan Emprendedor (Reels, posts esenciales, historias y diseño visual), escala con el Plan Crecimiento (Más Vendido: videos virales, sesión mensual, menciones estratégicas y guiones) o domina con el Plan Corporativo / PRO (cobertura total, videos pro, menciones VIP, pauta digital y asesoría).",
        },
      },
      {
        eyebrow: "Compromiso Contractual & Operativo",
        heading:
          "Transparencia en alcance, tarifa CONSULTAR y trazabilidad de cada entregable",
        paragraphs: [
          "Porque cada empresa tiene ubicaciones, frecuencia de grabación y objetivos distintos, manejamos este servicio bajo tarifa abierta CONSULTAR previa evaluación breve. Antes de iniciar cualquier compromiso contractual, definimos el volumen exacto de piezas, fechas de grabación y responsable de coordinación.",
        ],
      },
    ],
    contractualCommitments: [
      "Reunión inicial de planeación y definición contractual del paquete (Emprendedor, Crecimiento o Corporativo PRO).",
      "Asignación de coordinador responsable y especialistas según necesidad (guion, cámara, edición, diseño o pauta).",
      "Calendario claro de entregas, aprobaciones ordenadas y propiedad de piezas finales para tu empresa.",
      "Integración directa hacia WhatsApp Business (+593 96 904 3453), catálogos web y seguimiento comercial con factura SRI.",
    ],
    faqs: [
      {
        question:
          "¿Cómo funciona el servicio de creación de contenido para negocios en Ecuador?",
        answer:
          "Primero realizamos un levantamiento de tu rubro y ciudad (Quito, Guayaquil, Manta u otra provincia) para recomendarte el Plan Emprendedor, Crecimiento o Corporativo PRO. Coordinamos guiones, producción, edición y entregas mensuales bajo modalidad CONSULTAR.",
      },
      {
        question:
          "¿Incluye planificación estratégica además de grabar videos y Reels?",
        answer:
          "Sí. Nuestro enfoque combina especialistas en planeación comercial, guionización, producción audiovisual e ingeniería de pauta digital para que cada video cumpla un objetivo de visibilidad y ventas.",
      },
      {
        question:
          "¿Puedo consultar un presupuesto personalizado si requiero sesiones presenciales o menciones VIP?",
        answer:
          "Sí. Al trabajar con modalidad CONSULTAR, armamos una propuesta contractual exacta acorde a tus sucursales, número de grabaciones y menciones estratégicas requeridas.",
      },
    ],
    keyTakeaways: [
      "Unificar estrategia, guion, producción y pauta bajo una sola coordinación elimina los tiempos muertos de agencias fragmentadas.",
      "Tres niveles definidos (Emprendedor, Crecimiento y Corporativo PRO) permiten escalar inversión según resultados reales.",
      "Tarifa bajo modalidad CONSULTAR con alcance contractual claro y respaldo en Ecuador.",
    ],
    landingHref: "/web/creacion-contenido-negocios",
    landingLabel: "Ver Agencia de Contenido & Paquetes",
    productHref: "/web/product/cmxzkiexm0004iocno83k322d",
    newsletterHref: "/web/newsletter/boletin-agencia-contenido-negocios-ecuador",
  },
  {
    slug: "electricidad-profesional-quito-guayaquil-manta-ecuador",
    id: "blog-srv-electricidad-ecuador",
    division: "servicios-tecnicos-y-retoque",
    divisionLabel: "Servicios Técnicos y Retoque · Electricidad",
    theme: "navy-amber",
    badge: "SEO ECUADOR · ELECTRICIDAD",
    tag: "#ElectricidadProfesional #Ecuador #IngenieriaElectrica",
    readTime: "7 min lectura",
    date: "Diciembre 2026",
    author: "División Ingeniería & Instalaciones ATOMIC",
    authorRole: "Coordinación Eléctrica Residencial, Comercial e Industrial",
    image: "/images/servicios/electricidad-profesional.jpg",
    title:
      "Electricidad Profesional en Ecuador: Ventajas de Contar con Tableros Seguros, Acometidas y Cobertura Técnica Coordinada",
    seoTitle:
      "Electricidad Profesional en Quito, Guayaquil y Manta | Tableros, Breakers y Acometidas Ecuador",
    seoDescription:
      "Servicio de electricidad profesional en Ecuador: instalaciones residenciales y comerciales, tableros eléctricos, breakers, acometidas, cortocircuitos y cableado con técnicos coordinados e ingeniería en Quito, Guayaquil y Manta.",
    seoKeywords: [
      "electricidad profesional ecuador",
      "electricista profesional quito guayaquil manta",
      "instalacion de tableros electricos y breakers ecuador",
      "reparacion de cortocircuitos y fallas electricas ecuador",
      "acometidas electricas residenciales y comerciales ecuador",
      "mantenimiento electrico preventivo negocios ecuador",
    ],
    subtitle:
      "Por qué delegar tu infraestructura eléctrica a especialistas coordinables en planeación, industria e ingeniería protege vidas, equipos y operación.",
    excerpt:
      "Conoce por qué un servicio eléctrico profesional en Quito, Guayaquil y Manta con respaldo de ingeniería evita incendios, protege equipamiento crítico y asegura cobertura garantizada al 100%.",
    ctaText:
      "⚡ Protege tu hogar, local o empresa con Electricidad Profesional ATOMIC en Quito, Guayaquil, Manta y todo Ecuador. Presupuesto GRATIS y Trabajo 100% Garantizado: https://atomiccotizador.shop/web/electricidad-profesional · WhatsApp +593 96 904 3453",
    introParagraphs: [
      "Una instalación eléctrica deficiente rara vez avisa antes de generar daños costosos: recalentamiento en conductores subdimensionados, disparos constantes de breakers, fallas por ausencia de puesta a tierra o cortocircuitos silenciosos que destruyen servidores, electrodomésticos y maquinaria comercial.",
      "Contar en Ecuador con un servicio formal de Electricidad Profesional —con presencia coordinada en Quito, Guayaquil, Manta y expansión nacional— te da tranquilidad real. En ATOMIC trabajamos para brindar soporte continuo y un auténtico sentimiento de cobertura: ponemos a disposición coordinable especialistas en planeación eléctrica, industria e ingeniería que evalúan carga, protecciones y continuidad operativa bajo norma.",
    ],
    sections: [
      {
        eyebrow: "Seguridad & Normativa Local",
        heading:
          "Las 5 ventajas reales de contratar electricidad profesional certificada frente a arreglos informales",
        paragraphs: [
          "En viviendas, locales comerciales y plantas pequeñas en Ecuador, la improvisación con empalmes inseguros o calibres incorrectos de cable eleva el riesgo de incendio y anula garantías de equipos electrónicos. Un técnico respaldado por coordinación de ingeniería calcula la caída de tensión, dimensiona correctamente protecciones termomagnéticas y balancea cargas entre fases.",
          "Además, la centralización te evita coordinar por separado al maestro que pasa cables, al técnico que arma tableros y al asesor de iluminación o respaldos UPS: todo fluye bajo una planificación unificada y verificable.",
        ],
        bullets: [
          "Instalaciones residenciales y comerciales ordenadas, rotuladas y preparadas para crecimiento futuro.",
          "Diagnóstico instrumental y reparación definitiva de fallas y cortocircuitos recurrentes.",
          "Armado, peinado y actualización de tableros, breakers diferenciales/termomagnéticos y acometidas.",
          "Iluminación funcional y decorativa, tomacorrientes polarizados, apagadores y cableado general.",
        ],
      },
      {
        eyebrow: "Coordinación en Planeación, Industria e Ingeniería",
        heading:
          "Cobertura nacional en Quito, Guayaquil, Manta y más con respaldo multidisciplinario",
        paragraphs: [
          "Nuestro diferencial no radica solo en acudir a una emergencia puntual, sino en sostener tu infraestructura a lo largo del tiempo. Si estás remodelando un local, instalando cargadores EV, integrando generadores portátiles/inversores o ampliando oficinas, nuestros coordinadores enlazan al electricista de campo con especialistas en planeación e ingeniería industrial.",
          "Ese acompañamiento coordinable elimina el desgaste de supervisar obras a ciegas y asegura que cada fase cumpla criterios técnicos consistentes y presupuesto transparente.",
        ],
        callout: {
          title: "Presupuesto gratis bajo modalidad CONSULTAR",
          everydayBridge:
            "Evaluamos el alcance real (puntos eléctricos, capacidad del tablero, metraje de cableado y nivel de exigencia) antes de cotizar, ofreciendo presupuestos claros y Trabajo 100% Garantizado.",
        },
      },
      {
        eyebrow: "Estructura Contractual Clara",
        heading:
          "Diagnóstico previo, alcance documentado y garantía del 100% en mano de obra",
        paragraphs: [
          "Cada intervención —desde corrección de fallas hasta renovación total de tableros y acometidas— se coordina con hoja de ruta acordada, especificación de materiales certificados, pruebas de carga y respaldo formal posservicio.",
        ],
      },
    ],
    contractualCommitments: [
      "Presupuesto inicial gratuito y levantamiento técnico bajo tarifa abierta CONSULTAR.",
      "Asignación coordinable de técnicos electricistas junto a especialistas en planeación, industria e ingeniería cuando el proyecto lo requiera.",
      "Pruebas de continuidad, aislamiento, voltaje correcto y rotulación de circuitos en tableros y breakers.",
      "Sello de Trabajo 100% Garantizado en Quito, Guayaquil, Manta y cobertura coordinada nacional con facturación SRI.",
    ],
    faqs: [
      {
        question:
          "¿En qué ciudades del Ecuador ofrecen el servicio de electricidad profesional?",
        answer:
          "Contamos con cobertura directa en Quito, Guayaquil, Manta y coordinación técnica hacia las principales ciudades del Ecuador para proyectos residenciales, comerciales e industriales.",
      },
      {
        question:
          "¿Pueden reemplazar tableros antiguos y solucionar cortes o breakers que saltan constantemente?",
        answer:
          "Sí. Realizamos diagnóstico de fallas y cortocircuitos, balanceo de circuitos, renovación de tableros, breakers y acometidas con cableado limpio y seguro.",
      },
      {
        question:
          "¿Cómo solicito un presupuesto sin costo?",
        answer:
          "El precio figura como CONSULTAR porque cada instalación o falla varía según carga y complejidad. Puedes solicitar tu presupuesto gratis al WhatsApp 0969043453 (+593 96 904 3453).",
      },
    ],
    keyTakeaways: [
      "Prevenir cortocircuitos y equilibrar tableros cuesta una fracción del daño que provoca una falla eléctrica.",
      "La coordinación entre campo, planeación e ingeniería te brinda cobertura continua para hogares, oficinas e industrias.",
      "Presupuesto gratis en modalidad CONSULTAR y Trabajo 100% Garantizado en Quito, Guayaquil y Manta.",
    ],
    landingHref: "/web/electricidad-profesional",
    landingLabel: "Ver Servicio Electricidad Profesional",
    productHref: "/web/product/cmxzkif6d0006iocnrp9onj3z",
    newsletterHref: "/web/newsletter/boletin-electricidad-profesional-ecuador",
  },
  {
    slug: "albanileria-profesional-remodelaciones-ecuador",
    id: "blog-srv-albanileria-ecuador",
    division: "servicios-tecnicos-y-retoque",
    divisionLabel: "Servicios Técnicos y Retoque · Albañilería & Obra Civil",
    theme: "charcoal-terracotta",
    badge: "SEO ECUADOR · ALBAÑILERÍA & OBRA",
    tag: "#AlbanileriaProfesional #RemodelacionesEcuador #ObraCivil",
    readTime: "7 min lectura",
    date: "Diciembre 2026",
    author: "División Obra Civil & Acabados ATOMIC",
    authorRole: "Coordinación Constructiva, Planeación e Ingeniería Ecuador",
    image: "/images/servicios/albanileria-profesional.jpg",
    title:
      "Albañilería Profesional y Remodelaciones en Ecuador: Ventajas de Contar con Obra Civil Coordinada, Acabados Finos y Respaldo de Ingeniería",
    seoTitle:
      "Albañilería Profesional y Remodelaciones en Ecuador | Quito, Guayaquil, Manta",
    seoDescription:
      "Albañilería profesional en Ecuador: construcción, ampliaciones, muros, fachadas, enjarrados, revoques, pisos, azulejos y remodelaciones en Quito, Guayaquil y Manta con planeación e ingeniería.",
    seoKeywords: [
      "albañilería profesional ecuador",
      "remodelaciones en general quito guayaquil manta",
      "construcción y ampliaciones casas locales ecuador",
      "colocación de pisos y azulejos ecuador",
      "enjarrados revoques muros y fachadas ecuador",
      "servicios de construcción y retoque ecuador",
    ],
    subtitle:
      "Cómo transformar ampliaciones, muros, pisos y remodelaciones en proyectos predecibles sin retrasos ni retrabajos mediante equipos coordinados.",
    excerpt:
      "Conoce las ventajas de contratar albañilería profesional con planificación de obra, especialistas en ingeniería y acabados garantizados al 100% en Ecuador.",
    ctaText:
      "🧱 Construye y remodela con respaldo real en Ecuador. Albañilería Profesional ATOMIC en Quito, Guayaquil, Manta y más (ampliaciones, muros, pisos y acabados): https://atomiccotizador.shop/web/albanileria-profesional · WhatsApp +593 96 904 3453",
    introParagraphs: [
      "Quien ha emprendido una ampliación, un cerramiento de barda o la remodelación de un local comercial en Ecuador conoce el mayor punto de dolor del sector constructivo informal: presupuestos imprecisos que se duplican a media obra, desniveles en pisos y azulejos, enlucidos que se fisuran por mala dosificación y maestros que abandonan el frente cuando aparece un reto técnico.",
      "Nuestro servicio de Albañilería Profesional resuelve exactamente ese vacío en Quito, Guayaquil, Manta y el resto del país. La idea medular de ATOMIC es generar soporte genuino y un sentimiento permanente de cobertura en cada cliente, poniendo a su disposición coordinable distintos especialistas en planeación de obra, industria constructiva e ingeniería civil y estructural.",
    ],
    sections: [
      {
        eyebrow: "Calidad Constructiva en Ecuador",
        heading:
          "Ventajas tangibles de trabajar con albañilería planificada e integración técnica",
        paragraphs: [
          "Cada región ecuatoriana —la humedad salina de Manta, el clima cálido de Guayaquil y los sismos/altura de Quito y la Sierra— exige criterios específicos de morteros, impermeabilización, juntas de dilatación y adherentes cerámicos.",
          "Al contar con una coordinación respaldada por ingeniería, no solo se levanta un muro o se pega un porcelanato estéticamente atractivo: se asegura plomada, nivelación láser, resistencia estructural y compatibilidad perfecta con las futuras instalaciones eléctricas, hidráulicas y acabados WPC.",
        ],
        bullets: [
          "Construcción y ampliaciones ordenadas desde cimentación y mampostería hasta losa o cubierta.",
          "Muros portantes o divisorios, fachadas modernas y bardas perimetrales con correcta traba.",
          "Enjarrados, revoques, enlucidos y acabados finos preparados para pintura o revestimientos.",
          "Colocación milimétrica de pisos, cerámica, porcelanato y azulejos con nivelación profesional.",
          "Remodelaciones en general para viviendas, oficinas, bodegas y locales comerciales.",
        ],
      },
      {
        eyebrow: "Soporte Integral & Coordinación Multidisciplinaria",
        heading:
          "Un solo respaldo coordinando planeación, industria e ingeniería en sitio",
        paragraphs: [
          "Cuando un cliente remodela, rara vez necesita solo cemento y ladrillo: necesita coordinar demolición limpia, albañilería, puntos eléctricos seguros y acabados finales sin que los equipos se estorben ni se echen la culpa entre sí.",
          "Nuestro equipo en Servicios Técnicos y Retoque integra esa cadena completa: planificamos la secuencia de obra, coordinamos cuadrillas de albañilería junto a especialistas eléctricos e ingeniería, y vigilamos los estándares desde el día uno hasta el retoque final.",
        ],
        callout: {
          title: "Presupuesto gratuito bajo modalidad CONSULTAR",
          everydayBridge:
            "Cada proyecto constructivo cambia según metraje (m²), estado previo de muros y tipo de acabado. Solicita tu presupuesto gratis y recibe una proforma clara antes de empezar.",
        },
      },
      {
        eyebrow: "Certeza Contractual & Garantía",
        heading:
          "Alcance por etapas, limpieza de entrega y Trabajo 100% Garantizado",
        paragraphs: [
          "Establecemos de forma contractual los rubros a ejecutar, tiempos estimados por frente de trabajo, cronograma de avances y garantía técnica real sobre la ejecución realizada.",
        ],
      },
    ],
    contractualCommitments: [
      "Visita o evaluación inicial sin costo bajo tarifa CONSULTAR con desglose de alcances y acabados.",
      "Coordinación directa con especialistas en planeación constructiva, industria de materiales e ingeniería.",
      "Control estricto de niveles, escuadras, dosificación de mezclas y protección de áreas existentes.",
      "Cobertura en Quito, Guayaquil, Manta y ciudades principales del Ecuador con Trabajo 100% Garantizado y factura SRI.",
    ],
    faqs: [
      {
        question:
          "¿Qué trabajos cubre el servicio de Albañilería Profesional de ATOMIC en Ecuador?",
        answer:
          "Cubrimos construcción y ampliaciones, levantamiento de muros, fachadas y bardas, enjarrados, revoques y acabados, colocación de pisos y azulejos, y remodelaciones integrales para hogares y empresas.",
      },
      {
        question:
          "¿Pueden coordinar la albañilería junto con instalaciones eléctricas y acabados modernos?",
        answer:
          "Sí. Esa es nuestra ventaja principal dentro de Servicios Técnicos y Retoque: coordinamos cuadrillas civiles junto a técnicos electricistas y especialistas en planeación e ingeniería para evitar retrabajos.",
      },
      {
        question: "¿Tiene costo pedir el presupuesto de mi ampliación o remodelación?",
        answer:
          "No. Ofrecemos solicitud de presupuesto gratis bajo modalidad CONSULTAR escribiendo directamente al 0969043453 (+593 96 904 3453).",
      },
    ],
    keyTakeaways: [
      "Planificar con criterios de ingeniería evita fisuras, filtraciones, desniveles y sobrecostos imprevistos.",
      "Integrar albañilería y electricidad bajo una misma coordinación acelera los plazos de remodelación.",
      "Presupuesto gratis (CONSULTAR) en Quito, Guayaquil, Manta y cobertura nacional con Trabajo 100% Garantizado.",
    ],
    landingHref: "/web/albanileria-profesional",
    landingLabel: "Ver Servicio Albañilería Profesional",
    productHref: "/web/product/cmxzkifa90008iocnotbbwn2v",
    newsletterHref: "/web/newsletter/boletin-albanileria-construccion-ecuador",
  },
];

export const SERVICES_NEWSLETTER_EDITIONS: ServiceNewsletterEdition[] = [
  {
    slug: "boletin-agencia-contenido-negocios-ecuador",
    id: "nl-srv-contenido-ecuador",
    issueNumber: "GAZETTE SERVICIOS · #01",
    division: "servicios-digitales",
    theme: "violet-cosmos",
    tag: "#AgenciaATOMIC #ContenidoDigital",
    badge: "SERVICIOS DIGITALES",
    readTime: "75 seg lectura",
    subjectLine:
      "🚀 Por qué los negocios que coordinan contenido estratégico venden más en Ecuador (Agencia ATOMIC)",
    previewText:
      "Plan Emprendedor, Plan Crecimiento (Más Vendido) y Corporativo PRO bajo cobertura multidisciplinaria.",
    title:
      "Creación de Contenido para Negocios en Ecuador: Visibilidad, Reels e Impacto Coordinado",
    summary:
      "Resumen ejecutivo de cómo ATOMIC Agencia de Contenido respalda tu marca con Reels, menciones estratégicas y acompañamiento en planeación y conversión.",
    seoDescription:
      "Newsletter oficial ATOMIC sobre Creación de Contenido para Negocios en Ecuador: beneficios para marcas, paquetes Emprendedor, Crecimiento y Corporativo PRO bajo consulta.",
    image: "/images/servicios/creacion-contenido-negocios.jpg",
    tldrBullets: [
      "Mayor visibilidad, Videos y Reels de alto impacto, Menciones Estratégicas y Generación de Confianza.",
      "Coordinación de especialistas en planeación comercial, producción audiovisual e ingeniería de pauta.",
      "3 niveles escalables: Plan Emprendedor, Plan Crecimiento (Más Vendido) y Plan Corporativo / PRO.",
      "Tarifa personalizada bajo consulta (CONSULTAR) según metas y cobertura de tu negocio en Ecuador.",
    ],
    blocks: [
      {
        label: "1. EL PROBLEMA REAL",
        heading: "Publicar sin estrategia consume tiempo y no construye confianza",
        body: "Los clientes comparan antes de escribir. Una cuenta desactualizada o con videos improvisados cede ventas cada semana a competidores que comunican mejor su valor en los primeros 3 segundos.",
        practicalTranslation:
          "En ATOMIC coordinamos guiones, grabación, edición ágil y menciones enfocadas directamente en generar consultas y ventas.",
      },
      {
        label: "2. COBERTURA COORDINADA",
        heading: "Especialistas en planeación, industria y tecnología al servicio de tu marca",
        body: "Nuestro modelo de prestación de servicios te da sentimiento de respaldo completo: diseñadores, creadores audiovisuales y estrategas de pauta trabajan alineados con tus objetivos comerciales.",
        practicalTranslation:
          "Elige Plan Emprendedor para arrancar firme, Plan Crecimiento para acelerar con sesiones y menciones, o Plan Corporativo PRO con cobertura VIP.",
      },
      {
        label: "3. SOLICITA TU PLAN",
        heading: "Tarifa transparente bajo modalidad CONSULTAR",
        body: "Diseñamos el paquete contractual según tu industria, sucursales y ritmo mensual sin costos inflados innecesarios.",
        practicalTranslation:
          "Escríbenos al 096 904 3453 o ingresa a la página oficial de Agencia de Contenido ATOMIC para reservar tu paquete hoy.",
      },
    ],
    actionLinks: {
      primaryLabel: "Ver Paquetes Agencia ATOMIC",
      primaryHref: "/web/creacion-contenido-negocios",
      secondaryLabel: "Leer Blog SEO Completo",
      secondaryHref: "/web/blogs/creacion-contenido-negocios-ecuador",
    },
    whatsappDispatchCopy:
      "🎬 ¡Impulsa tu marca en Ecuador con ATOMIC Agencia de Contenido! Reels de alto impacto, menciones estratégicas y diseño visual (Plan Emprendedor, Crecimiento o Corporativo PRO). 🚀 Info & paquetes (CONSULTAR): https://atomiccotizador.shop/web/creacion-contenido-negocios 📲 Reserva al WhatsApp 0969043453 #AgenciaATOMIC #Ecuador",
  },
  {
    slug: "boletin-electricidad-profesional-ecuador",
    id: "nl-srv-electricidad-ecuador",
    issueNumber: "GAZETTE SERVICIOS · #02",
    division: "servicios-tecnicos-y-retoque",
    theme: "navy-amber",
    tag: "#ElectricidadProfesional #Ecuador",
    badge: "TÉCNICOS Y RETOQUE",
    readTime: "75 seg lectura",
    subjectLine:
      "⚡ Electricidad Profesional en Quito, Guayaquil y Manta — Trabajo 100% Garantizado",
    previewText:
      "Tableros, breakers, acometidas, fallas y cortocircuitos con coordinación técnica e ingeniería.",
    title:
      "Electricidad Profesional en Ecuador: Cobertura Técnica Garantizada para Hogar y Negocio",
    summary:
      "Por qué prevenir fallas eléctricas y modernizar tableros y acometidas con especialistas coordinados en ingeniería protege tus equipos en Quito, Guayaquil y Manta.",
    seoDescription:
      "Newsletter oficial sobre Electricidad Profesional en Ecuador: instalaciones, tableros, breakers, acometidas y reparación de cortocircuitos con presupuesto gratis en Quito, Guayaquil y Manta.",
    image: "/images/servicios/electricidad-profesional.jpg",
    tldrBullets: [
      "Instalaciones residenciales y comerciales, fallas, cortocircuitos, tableros, breakers y acometidas.",
      "Iluminación, tomacorrientes, apagadores y mantenimiento eléctrico preventivo integral.",
      "Respaldo coordinable de especialistas en planeación, industria e ingeniería eléctrica.",
      "Cobertura en Quito, Guayaquil, Manta y más · Trabajo 100% Garantizado · Presupuesto Gratis (CONSULTAR).",
    ],
    blocks: [
      {
        label: "1. PREVENCIÓN CRÍTICA",
        heading: "Un breaker fatigado o empalme flojo cuesta miles en daños",
        body: "Las sobrecargas silenciosas, voltajes inestables y tableros sin protección adecuada acortan la vida útil de servidores, aires acondicionados y electrodomésticos en todo el país.",
        practicalTranslation:
          "Diagnosticamos fallas con instrumentación real y ordenamos tu tablero eléctrico cumpliendo criterios técnicos de seguridad.",
      },
      {
        label: "2. COBERTURA COORDINADA",
        heading: "De la ejecución puntual a la planeación e ingeniería eléctrica",
        body: "Con ATOMIC Servicios Técnicos y Retoque cuentas con cobertura formal en Quito, Guayaquil, Manta y coordinación para otras ciudades, integrando campo e ingeniería sin intermediarios desordenados.",
        practicalTranslation:
          "Atendemos desde cambios de tomacorrientes hasta acometidas comerciales completas con Trabajo 100% Garantizado.",
      },
      {
        label: "3. PRESUPUESTO GRATIS",
        heading: "Evalúa tu proyecto bajo modalidad CONSULTAR",
        body: "Cotizamos según inspección real de carga, puntos y metraje, entregando proforma clara antes de intervenir.",
        practicalTranslation:
          "Solicita tu presupuesto gratis al WhatsApp 096 904 3453 o explora los alcances completos en nuestra landing eléctrica.",
      },
    ],
    actionLinks: {
      primaryLabel: "Solicitar Presupuesto Gratis",
      primaryHref: "/web/electricidad-profesional",
      secondaryLabel: "Leer Artículo Técnico SEO",
      secondaryHref: "/web/blogs/electricidad-profesional-quito-guayaquil-manta-ecuador",
    },
    whatsappDispatchCopy:
      "⚡ Electricidad Profesional ATOMIC en Quito, Guayaquil, Manta y todo Ecuador. Instalaciones, tableros, breakers, acometidas, iluminación y cortocircuitos con Trabajo 100% Garantizado. 🔧 Presupuesto GRATIS (CONSULTAR): https://atomiccotizador.shop/web/electricidad-profesional 📲 WhatsApp 0969043453 #ElectricidadEcuador #ATOMIC",
  },
  {
    slug: "boletin-albanileria-construccion-ecuador",
    id: "nl-srv-albanileria-ecuador",
    issueNumber: "GAZETTE SERVICIOS · #03",
    division: "servicios-tecnicos-y-retoque",
    theme: "charcoal-terracotta",
    tag: "#AlbanileriaProfesional #RemodelacionesEC",
    badge: "TÉCNICOS Y RETOQUE",
    readTime: "75 seg lectura",
    subjectLine:
      "🧱 Albañilería Profesional y Remodelaciones en Ecuador — Calidad y Cobertura 100% Garantizada",
    previewText:
      "Construcción, ampliaciones, muros, enjarrados, pisos y remodelaciones en Quito, Guayaquil y Manta.",
    title:
      "Albañilería Profesional en Ecuador: Construye y Remodela sin Improvisación ni Sobrecostos",
    summary:
      "Cómo nuestro equipo de Servicios Técnicos y Retoque coordina albañilería, acabados e ingeniería en Quito, Guayaquil y Manta con presupuesto gratuito.",
    seoDescription:
      "Newsletter oficial sobre Albañilería Profesional en Ecuador: construcción, ampliaciones, muros, fachadas, enjarrados, pisos, azulejos y remodelaciones con cobertura garantizada.",
    image: "/images/servicios/albanileria-profesional.jpg",
    tldrBullets: [
      "Construcción y ampliaciones, muros, fachadas, bardas, enjarrados, revoques y acabados finos.",
      "Colocación precisa de pisos y azulejos + remodelaciones integrales para hogares y locales.",
      "Integración directa con especialistas en planeación de obra, industria e ingeniería civil.",
      "Cobertura en Quito, Guayaquil, Manta y más · Trabajo 100% Garantizado · Presupuesto Gratis (CONSULTAR).",
    ],
    blocks: [
      {
        label: "1. CERO RETRABAJOS",
        heading: "La obra formal ahorra materiales, tiempo y frustración",
        body: "Los pisos mal nivelados, enlucidos agrietados o muros sin planificación generan gastos dobles cuando toca picar y rehacer por falta de coordinación técnica.",
        practicalTranslation:
          "Ejecutamos cada etapa con control de niveles, mezclas correctas y supervisión técnica coordinada.",
      },
      {
        label: "2. MULTIDISCIPLINARIO",
        heading: "Obra civil conectada con electricidad, acabados y equipamiento",
        body: "Nuestra visión de cobertura significa que tu remodelación integra albañilería, electricidad profesional y diseño sin descoordinación entre maestros independientes.",
        practicalTranslation:
          "Atendemos viviendas, oficinas y locales comerciales en Quito, Guayaquil, Manta y ciudades principales.",
      },
      {
        label: "3. PRESUPUESTO GRATIS",
        heading: "Consulta alcance y tiempos sin costo (CONSULTAR)",
        body: "Levantamos medidas, estado de área y tipo de acabado deseado para darte un presupuesto realista y contractual.",
        practicalTranslation:
          "Contáctanos hoy al 096 904 3453 para agendar revisión o ver el portafolio completo en línea.",
      },
    ],
    actionLinks: {
      primaryLabel: "Solicitar Presupuesto Gratis",
      primaryHref: "/web/albanileria-profesional",
      secondaryLabel: "Leer Guía SEO Obra Civil",
      secondaryHref: "/web/blogs/albanileria-profesional-remodelaciones-ecuador",
    },
    whatsappDispatchCopy:
      "🧱 Albañilería Profesional y Remodelaciones en Ecuador (Quito · Guayaquil · Manta y más). Ampliaciones, muros, fachadas, enjarrados, pisos y acabados con Trabajo 100% Garantizado. 🏗️ Presupuesto GRATIS (CONSULTAR): https://atomiccotizador.shop/web/albanileria-profesional 📲 WhatsApp 0969043453 #RemodelacionesEcuador #ATOMIC",
  },
];

export const SERVICES_BLOG_MAP: Record<string, ServiceBlogArticle> = Object.fromEntries(
  SERVICES_BLOG_ARTICLES.map((a) => [a.slug, a])
);

export const SERVICES_NEWSLETTER_MAP: Record<string, ServiceNewsletterEdition> =
  Object.fromEntries(SERVICES_NEWSLETTER_EDITIONS.map((n) => [n.slug, n]));
