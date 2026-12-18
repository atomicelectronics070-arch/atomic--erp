export interface AnkerCatalogImage {
  src: string;
  title: string;
  category: "estudio" | "puertos" | "recarga" | "ingenieria" | "escenarios";
  caption: string;
}

export interface AnkerFeatureSpec {
  id: string;
  label: string;
  value: string;
  sublabel: string;
}

export interface AnkerPortDetail {
  id: string;
  name: string;
  count: string;
  powerRating: string;
  everydayUse: string;
  direction: "Salida" | "Bidireccional" | "Entrada";
}

export interface AnkerRechargeMode {
  id: string;
  method: string;
  inputPower: string;
  timeTo80: string;
  image: string;
  detail: string;
}

export interface AnkerApplianceEstimate {
  id: string;
  name: string;
  watts: number;
  mode: "horas" | "cargas";
  officialBenchmark: string;
  everydayNote: string;
}

export interface AnkerSolixBlogArticle {
  slug: string;
  id: string;
  category: "energia";
  tag: string;
  badge: string;
  readTime: string;
  date: string;
  author: string;
  authorRole: string;
  image: string;
  title: string;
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
  keyTakeaways: string[];
  relatedLanding: {
    label: string;
    href: string;
    presentationLabel: string;
    presentationHref: string;
  };
}

export interface AnkerSolixNewsletterEdition {
  slug: string;
  id: string;
  issueNumber: string;
  category: "energia";
  tag: string;
  badge: string;
  readTime: string;
  subjectLine: string;
  previewText: string;
  title: string;
  summary: string;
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

export const ANKER_C300_VIDEO_PATH = "/videos/anker-solix-c300/anker-solix-c300-demo.mp4";

export const ANKER_C300_CORE_METRICS: AnkerFeatureSpec[] = [
  { id: "cap", label: "Capacidad Real", value: "288 Wh", sublabel: "90,000 mAh LiFePO4 (LFP)" },
  { id: "ac", label: "Potencia AC", value: "300 W", sublabel: "Onda Pura · 600W SurgePad™" },
  { id: "ports", label: "Salidas Totales", value: "8 Puertos", sublabel: "3× AC + 3× USB-C + USB-A + 12V" },
  { id: "fast", label: "Recarga Turbo AC", value: "50 min", sublabel: "De 0% a 80% en pared (330W)" },
  { id: "ups", label: "Respaldo UPS", value: "<10 ms", sublabel: "Conmutación instantánea sin cortes" },
  { id: "life", label: "Vida Útil", value: "3,000+ Ciclos", sublabel: "~10 años de uso · Gar. Anker 5 años" },
  { id: "noise", label: "Nivel Acústico", value: "25 dB", sublabel: "Ultra silencioso a 1 m (cero humos)" },
  { id: "weight", label: "Portabilidad", value: "4.13 kg", sublabel: "9.1 lb · 15% más compacto (16.4×16.1×24 cm)" },
];

export const ANKER_C300_PORTS: AnkerPortDetail[] = [
  {
    id: "ac-3x",
    name: "Tomacorrientes AC (NEMA 120V ~ 60Hz)",
    count: "3× Salidas AC",
    powerRating: "300W continuos (600W SurgePad™)",
    everydayUse: "Routers, monitores, PCs de escritorio, televisores, impresoras térmicas POS, CPAP médicos y ventiladores.",
    direction: "Salida",
  },
  {
    id: "usbc-c2",
    name: "Puerto USB-C PD 3.1 Bidireccional (C2)",
    count: "1× USB-C (C2)",
    powerRating: "140W IN / OUT",
    everydayUse: "Carga MacBook Pro / Laptops gamer ligeras a máxima velocidad O recarga la estación sin ladrillo cargador.",
    direction: "Bidireccional",
  },
  {
    id: "usbc-c3",
    name: "Puerto USB-C de Alta Potencia (C3)",
    count: "1× USB-C (C3)",
    powerRating: "140W OUT",
    everydayUse: "Segunda laptop ultrabook, drones DJI, monitores portátiles USB-C o tablets iPad Pro en simultáneo.",
    direction: "Salida",
  },
  {
    id: "usbc-c1",
    name: "Puerto USB-C Auxiliar (C1)",
    count: "1× USB-C (C1)",
    powerRating: "15W OUT",
    everydayUse: "Teléfonos celulares, smartwatches, audífonos TWS y accesorios USB-C cotidianos.",
    direction: "Salida",
  },
  {
    id: "usba-1",
    name: "Puerto USB-A Clásico",
    count: "1× USB-A",
    powerRating: "12W OUT",
    everydayUse: "Cámaras Wi-Fi USB 5V, luces LED de camping, radios portátiles o celulares antiguos.",
    direction: "Salida",
  },
  {
    id: "car-12v",
    name: "Toma Vehicular 12V (Encendedor)",
    count: "1× Car Socket 12V",
    powerRating: "120W DC OUT",
    everydayUse: "Neveras portátiles/coolers de camping, compresores de llantas, luces de trabajo y equipos automotrices 12V.",
    direction: "Salida",
  },
  {
    id: "solar-xt60",
    name: "Entrada Solar MPPT (XT60)",
    count: "1× XT60 Solar",
    powerRating: "100W Máx (11V–28V ⎓ 8.2A)",
    everydayUse: "Conexión directa a paneles solares portátiles de 60W o 100W para autonomía total sin red eléctrica.",
    direction: "Entrada",
  },
  {
    id: "ac-input",
    name: "Entrada de Red AC Ultra Rápida",
    count: "1× AC Input Lateral",
    powerRating: "330W Máx (120V ~ 60Hz)",
    everydayUse: "Cable directo sin transformador externo pesado: carga 0→80% en solo 50 minutos cuando vuelve la luz.",
    direction: "Entrada",
  },
];

export const ANKER_C300_RECHARGE_MODES: AnkerRechargeMode[] = [
  {
    id: "ac-wall",
    method: "Enchufe de Pared AC (330W)",
    inputPower: "330W Máx",
    timeTo80: "50 minutos",
    image: "/images/anker-solix-c300/17-recharge-ac-wall.png",
    detail: "HyperFlash sin fuentes externas: conectas un cable directo y recuperas el 80% de carga en menos de una hora entre cortes de luz.",
  },
  {
    id: "usbc-pd",
    method: "USB-C PD 3.1 (140W)",
    inputPower: "140W IN",
    timeTo80: "1.8 horas",
    image: "/images/anker-solix-c300/16-recharge-usbc.png",
    detail: "Carga silenciosa usando el mismo cargador USB-C de tu laptop MacBook o estación USB-C de escritorio.",
  },
  {
    id: "solar-mppt",
    method: "Panel Solar MPPT 100W (XT60)",
    inputPower: "100W (11–28V)",
    timeTo80: "2.5 horas",
    image: "/images/anker-solix-c300/15-recharge-solar.png",
    detail: "Controlador MPPT inteligente integrado: extrae la máxima cosecha solar con paneles de 60W o 100W en fincas, terrazas o playa.",
  },
  {
    id: "car-12v",
    method: "Toma 12V del Vehículo",
    inputPower: "12V DC (~100W)",
    timeTo80: "2.5 horas",
    image: "/images/anker-solix-c300/18-recharge-car.png",
    detail: "Mientras conduces hacia el proyecto, camping o carretera, el generador llega recargado al 100% al destino.",
  },
];

export const ANKER_C300_APPLIANCES: AnkerApplianceEstimate[] = [
  {
    id: "phone",
    name: "Smartphone (12–15 Wh)",
    watts: 15,
    mode: "cargas",
    officialBenchmark: "Hasta 19 cargas completas",
    everydayNote: "Suficiente para mantener comunicada a toda una familia durante varios días sin red.",
  },
  {
    id: "router",
    name: "Router Wi-Fi + ONT Fibra Óptica (~18W)",
    watts: 18,
    mode: "horas",
    officialBenchmark: "12 a 13 horas continuas",
    everydayNote: "Cero desconexiones en reuniones de Zoom/Teams o cámaras IP del hogar durante apagones prolongados.",
  },
  {
    id: "laptop",
    name: "Laptop / MacBook Pro (~60Wh batería)",
    watts: 65,
    mode: "cargas",
    officialBenchmark: "Hasta 4 cargas completas",
    everydayNote: "Trabaja jornada completa sin buscar enchufe gracias al puerto USB-C 140W directo (sin pérdida del inversor AC).",
  },
  {
    id: "camera",
    name: "Cámara Profesional / Mirrorless",
    watts: 15,
    mode: "cargas",
    officialBenchmark: "Hasta 18 cargas completas",
    everydayNote: "Ideal para producciones audiovisuales y levantamientos técnicos en exteriores.",
  },
  {
    id: "drone",
    name: "Baterías de Drone (DJI Air / Mavic)",
    watts: 45,
    mode: "cargas",
    officialBenchmark: "Hasta 6 cargas completas",
    everydayNote: "Extiende inspecciones con drone o rodajes sin volver al vehículo.",
  },
  {
    id: "projector",
    name: "Proyector Portátil (65W)",
    watts: 65,
    mode: "horas",
    officialBenchmark: "3.6 horas continuas",
    everydayNote: "Dos películas completas o presentaciones corporativas sin toma de corriente.",
  },
  {
    id: "cooler",
    name: "Mini Cooler / Nevera Portátil 12V (45W)",
    watts: 45,
    mode: "horas",
    officialBenchmark: "5.6 horas continuas",
    everydayNote: "Medicamentos refrigerados (insulina), bebidas o alimentos en salidas de fin de semana.",
  },
  {
    id: "ipad",
    name: "Tablet / iPad",
    watts: 30,
    mode: "cargas",
    officialBenchmark: "Hasta 8 cargas completas",
    everydayNote: "Sistemas POS de restaurantes, menús digitales o educación remota.",
  },
];

export const ANKER_C300_CLEAN_CATALOG_GALLERY: AnkerCatalogImage[] = [
  {
    src: "/images/anker-solix-c300/01-studio-front-c300.png",
    title: "Vista Frontal 3/4 — Anker SOLIX C300 (A1722)",
    category: "estudio",
    caption: "Chasis unibody compacto con barra LED ambiental, pantalla LCD telemétrica y 3 tomas AC NEMA.",
  },
  {
    src: "/images/anker-solix-c300/05-feature-lifepo4-c300.png",
    title: "Panel de Control Frontal — 8 Puertos Verificados",
    category: "puertos",
    caption: "3× AC (300W / 600W SurgePad), C2:140W IN/OUT, C3:140W, C1:15W, USB-A:12W, Car 120W y XT60 Solar.",
  },
  {
    src: "/images/anker-solix-c300/02-feature-ports-c300.png",
    title: "Lateral Derecho + Entrada AC Directa 330W",
    category: "estudio",
    caption: "Sin transformadores externos pesados: conecta el cable AC directo y alcanza 80% en 50 minutos.",
  },
  {
    src: "/images/anker-solix-c300/06-feature-app-ups-c300.png",
    title: "Vista Frontal Izquierda + Rejillas Disipación Azul",
    category: "estudio",
    caption: "Refrigeración activa ultra silenciosa de apenas 25 dB a 1 metro.",
  },
  {
    src: "/images/anker-solix-c300/03-feature-recharge-c300.png",
    title: "Vista Posterior con Asa Integrada Ergonómica",
    category: "estudio",
    caption: "Diseñado por Anker Innovations con puntos de anclaje superiores para correa de hombro.",
  },
  {
    src: "/images/anker-solix-c300/04-feature-portable-c300.png",
    title: "Diseño Posterior Minimalista Ultra Compacto",
    category: "estudio",
    caption: "Dimensiones de 16.4 × 16.1 × 24.0 cm: 15% más pequeño que estaciones AC equivalentes.",
  },
  {
    src: "/images/anker-solix-c300/anker-solix-c300-strap-white.jpg",
    title: "Configuración Con Correa Cruzada Portátil",
    category: "estudio",
    caption: "Transporte manos libres con apenas 4.13 kg de peso neto.",
  },
  {
    src: "/images/anker-solix-c300/09-ksp-overview-grid.png",
    title: "Mapa Completo de Arquitectura — 288Wh & 8 Salidas",
    category: "ingenieria",
    caption: "Infografía oficial Anker SOLIX: 140W PD 3.1, <10ms UPS, 100W Solar, 3 USB-C y 4 modos de recarga.",
  },
  {
    src: "/images/anker-solix-c300/20-infini-industrial.png",
    title: "Arquitectura Interna InfiniPower™ (50,000 Horas)",
    category: "ingenieria",
    caption: "Componentes de grado industrial, disipación inteligente y vida útil electrónica 6× superior.",
  },
  {
    src: "/images/anker-solix-c300/19-infini-lifepo4.png",
    title: "Celdas LiFePO4 Grado Vehículo Eléctrico (3,000+ Ciclos)",
    category: "ingenieria",
    caption: "Carcasa unibody resistente a impactos, radiación UV y fuego con 10 años de vida útil proyectada.",
  },
  {
    src: "/images/anker-solix-c300/22-hero-cutout.png",
    title: "Ecosistema Simultáneo — AC + DC + USB-C",
    category: "escenarios",
    caption: "Alimenta MacBook, proyector, smartphone y mini cooler al mismo tiempo.",
  },
  {
    src: "/images/anker-solix-c300/08-banner-lifestyle.png",
    title: "Movilidad Exterior con Correa de Transporte",
    category: "escenarios",
    caption: "Energía AC y USB-C lista para llevar a terreno sin ruidos ni gasolina.",
  },
  {
    src: "/images/anker-solix-c300/10-scene-power-1.png",
    title: "Campo & Overland — Nevera 12V + Audio",
    category: "escenarios",
    caption: "Toma vehicular de 120W + salidas AC para expediciones y vehículos.",
  },
  {
    src: "/images/anker-solix-c300/11-scene-power-2.png",
    title: "Producción Audiovisual & Drones en Montaña",
    category: "escenarios",
    caption: "Recarga hasta 6 baterías de drone o 18 baterías de cámara en locación remota.",
  },
  {
    src: "/images/anker-solix-c300/12-scene-power-3.png",
    title: "Autonomía Solar Continua en Costa o Finca",
    category: "escenarios",
    caption: "Panel solar portátil 100W conectado al puerto XT60 con controlador MPPT integrado.",
  },
];

export const ANKER_C300_BLOG_ARTICLE: AnkerSolixBlogArticle = {
  slug: "generador-portatil-anker-solix-c300",
  id: "blog-generador-anker-solix-c300",
  category: "energia",
  tag: "#BLOG · ENERGÍA PORTÁTIL & LIFEPO4",
  badge: "Ingeniería vs. Vida Real",
  readTime: "7 min",
  date: "Diciembre 2026",
  author: "División ATOMIC Energía",
  authorRole: "Ingeniería Eléctrica, Respaldo UPS & Proyectos Fotovoltaicos Ecuador",
  image: "/images/anker-solix-c300/09-ksp-overview-grid.png",
  title: "Por Qué un Generador Eléctrico Silencioso LiFePO4 (Anker SOLIX C300) Cambió el Respaldo de Energía en Hogares y Oficinas de Ecuador",
  subtitle:
    "Dejemos atrás las plantas ruidosas a gasolina dentro de departamentos y consultorios. Guía clara en español cotidiano sobre qué significan 288Wh, 300W/600W SurgePad, UPS <10ms y 3,000 ciclos LiFePO4.",
  excerpt:
    "¿Por qué el Anker SOLIX C300 (A1722) de 288Wh se convirtió en el estándar de respaldo portátil para routers, laptops, CPAP médicos y trabajo remoto? Desglose completo sin humo técnico.",
  ctaText:
    "Generador Eléctrico Portátil Anker SOLIX C300 (288Wh • 300W/600W SurgePad • LiFePO4 3,000 ciclos • UPS <10ms) — Ver demo en vivo y stock Ecuador en https://atomiccotizador.shop/web/anker-solix-c300",
  introParagraphs: [
    "Durante décadas, hablar de un 'generador eléctrico' en Ecuador significaba automáticamente imaginar una máquina pesada a gasolina o diésel que rugía a más de 75 decibeles, olía a combustión y jamás podía encenderse dentro de un departamento, consultorio médico o local comercial.",
    "La evolución hacia las baterías automotrices de Litio-Ferrofosfato (LiFePO4) acopladas a inversores de onda senoidal pura cambió por completo la ecuación: hoy puedes tener un generador eléctrico portátil silencioso del tamaño de un termo grande —4.13 kg— dentro de tu sala, conectarlo directamente al tomacorriente como UPS automático (<10 ms) y olvidar para siempre el aceite, bujías, bidones de gasolina y ruidos molestos.",
  ],
  sections: [
    {
      eyebrow: "01 // EL PROBLEMA REAL DE LOS CORTES EN CIUDADES & CONJUNTOS",
      heading: "Por qué la mayoría de hogares y Pymes NO necesitan una planta a gasolina de 6,000W, sino autonomía limpia e inmediata",
      paragraphs: [
        "En departamentos y oficinas urbanas, el verdadero cuello de botella cuando falla la red pública no suele ser operar maquinaria industrial, sino quedarse sin internet, sin laptops cargadas, sin cámaras de seguridad IP ni monitores médicos o de punto de venta.",
        "Mientras una planta a combustible exige subir galones por el ascensor, sacar cables por el balcón violando reglamentos de propiedad horizontal y esperar 5 minutos para encenderla tras perder todo lo que estabas haciendo en la PC, una estación Anker SOLIX C300 actúa en menos de 10 milisegundos de forma completamente automática y silenciosa (25 dB).",
      ],
      callout: {
        title: "Traducido al día a día en un departamento",
        everydayBridge:
          "Es como tener un 'tanque eléctrico recargable' al lado de tu escritorio o router: cuando hay luz carga del enchufe en 50 minutos al 80%, y en el instante en que se va la energía ni el televisor ni tu reunión de Zoom parpadean.",
      },
    },
    {
      eyebrow: "02 // ANATOMÍA CLARA DE LAS ESPECIFICACIONES DEL ANKER SOLIX C300 (A1722)",
      heading: "Qué significan 288Wh, 300W puros, 600W SurgePad™ y 8 salidas en el uso diario",
      paragraphs: [
        "Una confusión frecuente al comparar generadores portátiles es mezclar potencia instante a instante (Watts / W) con capacidad almacenada (Watt-horas / Wh). La Anker SOLIX C300 entrega 300W continuos de Onda Senoidal Pura en sus 3 tomas AC frontales (120V/60Hz), con tecnología SurgePad™ que absorbe picos de hasta 600W sin apagar el inversor.",
        "Y en almacenamiento cuenta con 288Wh (90,000 mAh) reales: si conectas un router de fibra óptica + ONT que consumen 18W en conjunto, tendrás entre 12 y 13 horas continuas de Wi-Fi. Si además cargas tu MacBook Pro por su puerto USB-C PD 3.1 de 140W directo (sin pasar por el inversor AC), multiplicas la eficiencia hasta obtener ~4 cargas completas de laptop o 19 cargas de celular.",
      ],
      bullets: [
        "3× Salidas AC (120V 60Hz Onda Pura): seguras para electrónica delicada, monitores, consolas portátiles y equipos CPAP.",
        "Dual 140W USB-C (PD 3.1): uno bidireccional IN/OUT y otro de salida 140W + puerto auxiliar 15W + USB-A 12W + toma 12V 120W.",
        "Barra de luz ambiental LED frontal integrada: ilumina una habitación completa sin linternas extra durante emergencias.",
        "App Anker vía Wi-Fi y Bluetooth: revisa el porcentaje exacto, activa o apaga puertos y programa carga inteligente desde tu celular.",
      ],
    },
    {
      eyebrow: "03 // QUÍMICA LIFEPO4 vs BATERÍAS TRADICIONALES",
      heading: "Por qué LiFePO4 (3,000+ ciclos) significa pagar una sola vez para toda una década",
      paragraphs: [
        "Un UPS tradicional de oficina usa baterías de plomo-ácido sellado que mueren tras 250–400 ciclos (aproximadamente 1 a 1.5 años), se degradan rápidamente con calor y apenas dan 15 minutos de respaldo. Por el contrario, el Anker SOLIX C300 monta celdas automotrices LiFePO4 dentro de la arquitectura InfiniPower™, diseñada para superar los 3,000 ciclos conservando más del 80% de su capacidad original.",
        "Traducido a calendario real: si lo descargaras y recargaras completamente todos los días del año, duraría cerca de 8 a 10 años manteniendo una tasa de seguridad térmica monitoreada 10 veces por segundo y carcasa unibody resistente a caídas, humedad ambiente y rayos UV.",
      ],
      callout: {
        title: "4 Formas de Recarga para Nunca Quedarte en Cero",
        everydayBridge:
          "1) Pared AC 330W: 80% en solo 50 minutos. 2) USB-C 140W: 80% en 1.8h. 3) Panel Solar 100W MPPT (XT60): 80% en 2.5h con sol directo. 4) Encendedor de auto 12V: 80% en 2.5h mientras manejas.",
      },
    },
    {
      eyebrow: "04 // APLICACIONES CLAVE EN ECUADOR (HOGAR, SALUD, COMERCIO Y TERRENO)",
      heading: "Desde mantener un router o CPAP encendido toda la noche hasta alimentar cámaras y drones en campo",
      paragraphs: [
        "Además del teletrabajo y el estudio universitario en casa, vemos un impacto crítico en adultos mayores o pacientes con equipos de terapia respiratoria (CPAP sin humidificador térmico de alta resistencia) que no pueden quedarse sin flujo eléctrico nocturno en zonas rurales o urbanas con cortes programados.",
        "En exteriores y trabajo de campo —levantamientos arquitectónicos, topografía, inspección con drones, ferias comerciales, food trucks y camping de montaña en los Andes— la correa de hombro transforma sus 4.13 kg en un maletín eléctrico autónomo con recarga solar XT60.",
      ],
    },
  ],
  keyTakeaways: [
    "Onda Senoidal Pura 300W (600W SurgePad™) protege equipos médicos, routers, computadoras e impresoras mejor que cualquier planta económica.",
    "Celdas EV-Class LiFePO4 con más de 3,000 ciclos equivalentes a ~10 años de uso real y componentes industriales de 50,000 horas.",
    "Recarga ultra rápida de 0% a 80% en apenas 50 minutos desde cualquier enchufe de pared (330W) sin fuentes externas.",
    "Conmutación UPS automática en menos de 10 ms y nivel acústico de solo 25 dB: 100% apto para dormitorios, oficinas y departamentos.",
  ],
  relatedLanding: {
    label: "Ver Ficha Técnica & Video Real SOLIX C300",
    href: "/web/anker-solix-c300",
    presentationLabel: "Ver Línea Energía & Respaldo Solar",
    presentationHref: "/presentaciones/energia",
  },
};

export const ANKER_C300_NEWSLETTER_EDITION: AnkerSolixNewsletterEdition = {
  slug: "anker-solix-c300-autonomia",
  id: "newsletter-anker-solix-c300",
  issueNumber: "Edición #45 · #ENERGÍA",
  category: "energia",
  tag: "#NEWSLETTER · ENERGÍA PORTÁTIL",
  badge: "Especial Autonomía Eléctrica",
  readTime: "90 seg de lectura",
  subjectLine: "⚡ Sin humo, sin ruido y 80% de carga en 50 min: conoce por qué el Anker SOLIX C300 es el respaldo portátil #1",
  previewText:
    "288Wh LiFePO4, 3 salidas AC 300W (600W SurgePad), dual USB-C 140W, UPS <10ms y recarga solar MPPT 100W en 4.13 kg.",
  title: "Despacho #45: Generadores Portátiles LiFePO4 — Autonomía de Bolsillo Para Hogares y Empresas Sin Combustible",
  summary:
    "Por qué las estaciones silenciosas de Litio-Ferrofosfato reemplazaron al viejo UPS de plomo y a los generadores ruidosos dentro de departamentos, clínicas y oficinas.",
  image: "/images/anker-solix-c300/08-banner-lifestyle.png",
  tldrBullets: [
    "3,000+ ciclos LiFePO4 (10 años) vs ~300 ciclos (1 año) de un UPS convencional de batería de plomo.",
    "3 salidas AC de Onda Pura (300W continuos / 600W SurgePad™) + dual USB-C PD 3.1 de 140W + toma vehicular 12V 120W.",
    "Recarga HyperFlash AC de 0% a 80% en 50 minutos y compatibilidad directa con paneles solares 60W/100W XT60.",
    "Opera a apenas 25 dB y actúa como UPS automático en menos de 10 ms para routers, PCs y equipos sensibles.",
  ],
  blocks: [
    {
      label: "Bloque 01 // El cambio de paradigma energético",
      heading: "De máquina de combustible en el balcón a respaldo limpio junto al escritorio",
      body: "Una planta a gasolina emite monóxido de carbono tóxico y exige ruido constante (>70 dB) y mantenimiento de carburador. Una estación portátil Anker SOLIX C300 cabe en una esquina del escritorio (16.4 × 16.1 × 24.0 cm), pesa 4.13 kg y alimenta hasta 8 dispositivos a la vez.",
      practicalTranslation: "Cero olores, cero vecinos quejándose en el edificio y cero riesgo al usarla junto a tu cama o computadora.",
    },
    {
      label: "Bloque 02 // Eficiencia real en tu factura y equipos",
      heading: "Onda Senoidal Pura + USB-C Directo de 140W",
      body: "Los cargadores baratos producen ondas cuadradas que calientan routers y laptops. El C300 genera corriente alterna limpia de 120V/60Hz idéntica a la red eléctrica pública y, mejor aún, carga MacBooks y tablets directo en DC a 140W sin pérdidas de conversión.",
      practicalTranslation: "Tu router e internet aguantan ~12–13 horas seguidas, o recargas tu laptop hasta 4 veces y un celular hasta 19 veces.",
    },
    {
      label: "Bloque 03 // Inversión inteligente a 10 años",
      heading: "Por qué LiFePO4 + InfiniPower™ se paga solo",
      body: "Con 3,000+ ciclos al 80% de capacidad, sensor térmico 10 veces/segundo y respaldo oficial Anker de 5 años, evitas reemplazar baterías de UPS cada año y ganas un equipo listo tanto para apagones en ciudad como para viajes y solar.",
      practicalTranslation: "Lo compras una vez, lo controlas desde la App Anker (Wi-Fi/Bluetooth) y lo entregas gratis en Quito o con envío nacional asegurado.",
    },
  ],
  actionLinks: {
    primaryLabel: "Explorar Landing Anker SOLIX C300 + Video",
    primaryHref: "/web/anker-solix-c300",
    secondaryLabel: "Leer Artículo Completo en #BLOG",
    secondaryHref: "/web/blogs/generador-portatil-anker-solix-c300",
  },
  whatsappDispatchCopy: `⚡ *THE ATOMIC GAZETTE — EDICIÓN #45 (#ENERGÍA)*\n\n🔋 *¿Sigues sufriendo con apagones, cables o UPS que duran 10 minutos?*\nConoce el *Generador Eléctrico Portátil Anker SOLIX C300 (A1722)*:\n\n• 288Wh (90,000 mAh) química automotriz LiFePO4 (*3,000+ ciclos / 10 años*)\n• 8 salidas reales: *3× AC Onda Pura 300W (600W SurgePad)* + *2× USB-C 140W* + USB-A + Car 12V\n• Carga de 0% a 80% en apenas *50 minutos* directo a pared (330W) o Solar 100W XT60\n• *UPS automático <10 ms* y ultra silencioso (*25 dB*) — cero gasolina, cero ruido\n• Control inteligente vía App Wi-Fi / Bluetooth + luz LED ambiental integrada\n\n🎥 Mira el video real y ficha oficial aquí:\n👉 https://atomiccotizador.shop/web/anker-solix-c300\n📰 Lee el blog completo:\n👉 https://atomiccotizador.shop/web/blogs/generador-portatil-anker-solix-c300\n\n🚚 Entrega gratis en Quito & envíos a todo Ecuador. Facturación SRI.`,
};
