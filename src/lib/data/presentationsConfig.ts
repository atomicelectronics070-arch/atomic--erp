export type PresentationSlug =
  | "seguridad"
  | "energia"
  | "iluminacion"
  | "hogar"
  | "importacion"
  | "desarrollo"
  | "smartphones-laptops-pcs"
  | "consolas";

export interface PresentationSubcategoryDef {
  id: string;
  label: string;
  shortDesc: string;
  icon: string;
}

export interface EditorialSectionDef {
  id: string;
  eyebrow: string;
  title: string;
  paragraphs: string[];
  /** Search terms used to resolve real inline product references from DB without hallucinations */
  referenceQueries: string[];
}

export interface RetailUpcomingLine {
  title: string;
  examples: string;
  targetAudience: string;
  estimatedRotation: string;
  badge: string;
}

export interface PresentationConfig {
  slug: PresentationSlug;
  code: string;
  title: string;
  shortTitle: string;
  badge: string;
  accentColor: "rose" | "amber" | "yellow" | "emerald" | "indigo" | "cyan" | "blue" | "violet";
  heroHeadline: string;
  heroPitch: string;
  heroImage: string;
  trustHighlights: string[];
  sections: EditorialSectionDef[];
  subcategories: PresentationSubcategoryDef[];
  /** Only used in 'importacion' */
  importDualGuide?: {
    eyebrow: string;
    title: string;
    subtitle: string;
    branchTechnical: {
      id: string;
      badge: string;
      title: string;
      idealFor: string;
      summary: string;
      bullets: string[];
      ctaLabel: string;
    };
    branchRetail: {
      id: string;
      badge: string;
      title: string;
      idealFor: string;
      summary: string;
      honestNote: string;
      upcomingLines: RetailUpcomingLine[];
      ctaLabel: string;
    };
  };
  /** Only used in 'desarrollo' */
  developmentGuide?: {
    eyebrow: string;
    title: string;
    partnerNoteTitle: string;
    partnerNoteBody: string;
    modularCatalog: string[];
  };
  /** Optional curated landing/blog/newsletter highlights tied to this category */
  featuredEcosystem?: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: {
      badge: string;
      title: string;
      desc: string;
      href: string;
      ctaLabel: string;
      kind: "landing" | "christmas" | "blog" | "newsletter";
    }[];
  };
}

export const PRESENTATIONS_LIST: PresentationConfig[] = [
  {
    slug: "seguridad",
    code: "LINEA 01",
    title: "Seguridad Electrónica, Accesos & Control Perimetral",
    shortTitle: "Seguridad",
    badge: "Infraestructura de Protección Física y Digital",
    accentColor: "rose",
    heroHeadline: "Protección Real para Hogares, Edificios y Empresas en Ecuador",
    heroPitch:
      "Soluciones completas de videovigilancia, cerraduras inteligentes, biometría de control de acceso, videoporteros IP, motores de portón y barreras vehiculares con garantía local e IVA incluido.",
    heroImage: "/images/seguridad/zkteco-senseface-2a.jpg",
    trustHighlights: [
      "Sin mensualidades obligatorias en cámaras y cerraduras",
      "Facturación electrónica SRI con IVA 15% incluido",
      "Asesoría técnica y despacho desde Quito a las 24 provincias",
    ],
    sections: [
      {
        id: "seg-acceso",
        eyebrow: "DIÁLOGO COMERCIAL // CONTROL DE INGRESOS",
        title: "Cuando la puerta principal deja de depender de copias de llaves",
        paragraphs: [
          "En la mayoría de departamentos, oficinas y negocios, el punto más vulnerable no es la falta de paredes, sino la circulación de llaves físicas duplicadas o puertas que quedan mal cerradas. Un sistema moderno resuelve esto con registro exacto de quién entra, apertura por huella, rostro, PIN o celular, y bloqueo automático al cerrar.",
          "Por ejemplo, para accesos residenciales y alquileres tipo Airbnb trabajamos soluciones compactas y versátiles como nuestras cerraduras digitales Yale y Steren; mientras que para puertas principales de alto tráfico o entornos corporativos contamos con terminales biométricos ZKTeco e Hikvision y kits de videoportero IP con apertura remota desde tu teléfono.",
        ],
        referenceQueries: ["LOCK-350", "YF67", "SENSEFACE-2A", "DS-KIS602"],
      },
      {
        id: "seg-perimetro",
        eyebrow: "VIDEOVIGILANCIA, PORTONES & RESPUESTA PREVENTIVA",
        title: "Ver en tiempo real y disuadir antes de una intrusión",
        paragraphs: [
          "La seguridad moderna ya no se limita a grabar un evento después de ocurrido. Las cámaras inteligentes Wi-Fi, solares y Turbo HD actuales integran visión nocturna a color, micrófono bidireccional y alertas tempranas en el celular apenas detectan movimiento humano o vehicular.",
          "Para conjuntos habitacionales, parqueaderos y bodegas industriales completamos el perímetro con motores de portón corredizos o batientes, barreras vehiculares automáticas, centrales de alarma híbridas y fuentes de alimentación reguladas 12V–24V para mantener tus equipos operativos de forma continua.",
        ],
        referenceQueries: ["CS-H6C", "DS-KIS212", "ZK-C-TL400B", "Transformador Adaptador 12V 2A"],
      },
    ],
    subcategories: [
      { id: "camaras", label: "Cámaras de Seguridad & CCTV", shortDesc: "Wi-Fi 360°, solares 4G, Turbo HD y grabadores DVR/NVR", icon: "Camera" },
      { id: "cerraduras", label: "Cerraduras Inteligentes", shortDesc: "Huella, PIN, clave temporal, Wi-Fi Tuya y Yale", icon: "KeyRound" },
      { id: "control-acceso", label: "Control de Acceso & Biometría", shortDesc: "Lectores faciales, RFID, asistencia y cantoneras", icon: "Fingerprint" },
      { id: "videoporteros", label: "Videoporteros & Botoneras", shortDesc: "Monitores IP 7\", frentes metálicos y citofonía", icon: "MonitorSmartphone" },
      { id: "kits-portero", label: "Kits de Videoportero", shortDesc: "Soluciones listas PoE / híbridas casa o edificio", icon: "Layers" },
      { id: "chapas", label: "Chapas, Manijas & Antipánico", shortDesc: "Barras antipánico, brazos hidráulicos y eléctricas", icon: "Lock" },
      { id: "motores-barreras", label: "Motores & Barreras Vehiculares", shortDesc: "Automatización de garajes, pistones y talanqueras", icon: "Car" },
      { id: "alarmas", label: "Alarmas, Cercos & Fuentes", shortDesc: "Paneles, sensores, sirenas y transformadores 12V", icon: "ShieldAlert" },
    ],
    featuredEcosystem: {
      eyebrow: "LANDINGS, GUÍAS TÉCNICAS & BOLETÍN INDEXADO",
      title: "Cámaras Solares Autónomas Wi-Fi & 4G para Conjuntos, Edificios y Hogares",
      subtitle:
        "Explora nuestras páginas especializadas de venta (Versión Estándar y Edición Navidad), artículos educativos en español cotidiano en el Blog y despachos ejecutivos del Newsletter.",
      items: [
        {
          badge: "LANDING OFICIAL DE COMPRA",
          title: "Cámaras Solares Wi-Fi & 4G (De $105 a $255 + IVA)",
          desc: "Tapo Solar Fija ($105), Tapo C610 2K 360° ($110 · Cód. 10141), Kit Tuya 30m ($135) y EZVIZ EB8 4G + GPS ($255+IVA). Incluye guía para conjuntos y edificios.",
          href: "/web/camaras-solares",
          ctaLabel: "Abrir Landing Estándar →",
          kind: "landing",
        },
        {
          badge: "EDICIÓN NAVIDAD 🎄",
          title: "¡Regala Seguridad Esta Navidad! — Cámaras Solares",
          desc: "Ofertas navideñas listas para regalar o blindar casas y conjuntos antes de feriados con visita técnica gratis dentro de Quito.",
          href: "/web/camaras-solares-navidad",
          ctaLabel: "Abrir Versión Navidad →",
          kind: "christmas",
        },
        {
          badge: "#BLOG // GUÍA CONJUNTOS & EDIFICIOS",
          title: "Del Lenguaje Técnico al Día a Día + Arquitectura Sin Obras",
          desc: "Qué significan IP65, 2K 3MP, baterías 18650 vs 6700 mAh y 4G LTE + GPS explicados en español claro con casos en conjuntos.",
          href: "/web/blogs/camaras-solares-conjuntos-edificios",
          ctaLabel: "Leer Blog Principal →",
          kind: "blog",
        },
        {
          badge: "#NEWSLETTER // EDICIÓN ESPECIAL",
          title: "Boletín Express: 4 Cámaras Solares & Decisión Wi-Fi vs 4G",
          desc: "Lectura rápida de 90 segundos para presidentes de condominio, administradores e instaladores en Ecuador.",
          href: "/web/newsletter/camaras-solares-autonomas",
          ctaLabel: "Ver Newsletter →",
          kind: "newsletter",
        },
      ],
    },
  },

  {
    slug: "energia",
    code: "LINEA 02",
    title: "Energía Eléctrica, Respaldo Solar & Generadores",
    shortTitle: "Energía",
    badge: "Continuidad Operativa y Autonomía Energética",
    accentColor: "amber",
    heroHeadline: "Que Tu Hogar o Negocio Nunca Se Detenga por un Corte Eléctrico",
    heroPitch:
      "Portafolio verificado de generadores eléctricos a gasolina y diésel, estaciones de energía portátiles LiFePO4, paneles e inversores solares, UPS de respaldo, cargadores EV y fuentes reguladas.",
    heroImage: "/images/anker-solix-c300/08-banner-lifestyle.png",
    trustHighlights: [
      "Respaldo desde 288Wh portátiles hasta generadores diésel de alto kW",
      "Paneles solares monocristalinos LONGi, inversores Off-Grid y baterías LiFePO4",
      "Equipos verificados para oficinas, talleres, fincas y movilidad eléctrica",
    ],
    sections: [
      {
        id: "ene-portatil-ups",
        eyebrow: "CONTINUIDAD INMEDIATA SIN COMBUSTIBLE",
        title: "Estaciones portátiles silenciosas y UPS para proteger equipos sensibles",
        paragraphs: [
          "Para departamentos, consultorios, cajas registradoras, routers y estaciones de trabajo, encender un generador a combustible dentro de un espacio cerrado no es viable. Ahí entran las estaciones de energía portátiles basadas en baterías LiFePO4 —silenciosas, seguras para interiores y con carga rápida— junto con nuestros UPS online e interactivos.",
          "En catálogo disponemos desde la estación compacta Anker SOLIX C300 y soluciones LMFP portátiles de 300W hasta 1200W para mantener laptops, internet y cámaras encendidos durante horas, hasta UPS Forza, Powest y Hikvision para oficinas e infraestructura crítica.",
        ],
        referenceQueries: ["Anker SOLIX C300", "ESTACION DE CARGA PORTATIL", "UPS HIKVISION 3000VA", "UPS FORZA"],
      },
      {
        id: "ene-generadores-solar",
        eyebrow: "GENERADORES ELÉCTRICOS & ENERGÍA SOLAR",
        title: "Generación diésel/gasolina y kits solares para autonomía total",
        paragraphs: [
          "Cuando se requiere potencia pesada para comercios, plantas productivas, fincas o respaldo de edificaciones completas, contamos con generadores eléctricos diésel desde 2200W hasta líneas industriales Cummins, además de soldadoras-generadoras y arrancadores vehiculares de alta corriente.",
          "Complementamos esta vertical con paneles solares monocristalinos y bifaciales (60W a 580W), inversores solares Off-Grid e híbridos, baterías de litio LiFePO4 24V/51V y nuestra línea propia de cargadores para vehículos eléctricos (Wallbox 7.4kW a 22kW) y transformadores regulados.",
        ],
        referenceQueries: ["Generador a Diesel 6000 W", "Panel Solar Monocristalino LONGi 555W", "INVERSOR SOLAR", "Cargador Portátil EV Wallbox"],
      },
    ],
    subcategories: [
      { id: "generadores", label: "Generadores Eléctricos", shortDesc: "Diésel, gasolina y plantas industriales de respaldo", icon: "Zap" },
      { id: "estaciones", label: "Estaciones Portátiles & Litio", shortDesc: "Anker SOLIX, LMFP 300W–1200W y baterías LiFePO4", icon: "BatteryCharging" },
      { id: "paneles-solares", label: "Paneles & Kits Solares", shortDesc: "Monocristalinos LONGi 60W–580W y kits 1kW–5kW", icon: "Sun" },
      { id: "inversores", label: "Inversores Solares & Off-Grid", shortDesc: "300W a 12kW monofásicos, split-phase e híbridos", icon: "Cpu" },
      { id: "ups-baterias", label: "UPS, Reguladores & Baterías", shortDesc: "UPS 500VA–15kVA y baterías selladas 12V 5Ah–80Ah", icon: "ShieldCheck" },
      { id: "movilidad-ev", label: "Cargadores EV & Arrancadores", shortDesc: "Wallbox 7.4kW–22kW y saltadores de batería", icon: "PlugZap" },
      { id: "transformadores", label: "Transformadores & Fuentes DC", shortDesc: "Fuentes 12V/24V/9V/5V/16.5V para proyectos", icon: "Cable" },
    ],
    featuredEcosystem: {
      eyebrow: "ESPECIAL ANKER SOLIX C300 (A1722) // LANDING, #BLOG & #NEWSLETTER",
      title: "Generador Eléctrico Portátil Silencioso: 288Wh LiFePO4 & 8 Salidas",
      subtitle:
        "Funda técnica completa del respaldo portátil LiFePO4 con video real, guía de consumo e informe ejecutivo para hogares y empresas.",
      items: [
        {
          badge: "LANDING EXCLUSIVA + VIDEO",
          title: "Anker SOLIX C300 — 300W AC (600W SurgePad) + Video Físico",
          desc: "3× tomas AC onda pura, dual 140W USB-C, UPS <10ms, carga 0–80% en 50 min y 100W Solar XT60.",
          href: "/web/anker-solix-c300",
          ctaLabel: "Abrir Landing C300 →",
          kind: "landing",
        },
        {
          badge: "#BLOG // GUÍA DE INGENIERÍA",
          title: "Por Qué LiFePO4 Reemplazó a Plantas Ruidosas & UPS Plomo",
          desc: "Explicación clara de 3,000+ ciclos, onda pura, consumo de routers/laptops/CPAP y autonomía en Ecuador.",
          href: "/web/blogs/generador-portatil-anker-solix-c300",
          ctaLabel: "Leer Artículo #BLOG →",
          kind: "blog",
        },
        {
          badge: "#NEWSLETTER // EDICIÓN #45",
          title: "Despacho Express: Generadores Portátiles en Hogares y Pymes",
          desc: "Lectura rápida de 90 segundos con comparativa objetiva frente a gasolina y UPS tradicionales.",
          href: "/web/newsletter/anker-solix-c300-autonomia",
          ctaLabel: "Abrir #NEWSLETTER #45 →",
          kind: "newsletter",
        },
      ],
    },
  },

  {
    slug: "iluminacion",
    code: "LINEA 03",
    title: "Iluminación Residencial, Departamentos, Smart & Exterior",
    shortTitle: "Iluminación",
    badge: "Estética de Alto Impacto a Costo Accesible",
    accentColor: "yellow",
    heroHeadline: "Luminarias de Departamento y Sala Económicas que Elevan Cualquier Espacio",
    heroPitch:
      "Desde lámparas arquitectónicas colgantes y de pared a precios súper accesibles para remodelar salas y departamentos, hasta focos LED Wi-Fi RGB, reflectores de exterior y luminarias solares autónomas.",
    heroImage: "/images/luminarias/iluminacion-lujo-colgante.jpg",
    trustHighlights: [
      "Luminarias decorativas para sala/comedor desde $35.99 IVA incluido",
      "Focos inteligentes Wi-Fi compatibles con Alexa, Google Home y Tuya",
      "Opciones solares y reflectores IP66 para patios, fachadas y parqueaderos",
    ],
    sections: [
      {
        id: "ilu-departamentos",
        eyebrow: "LUMINARIAS DE DEPARTAMENTO & SALA ECONÓMICAS",
        title: "Cambiar la iluminación transforma un departamento completo sin obra civil",
        paragraphs: [
          "Uno de los errores más comunes al amoblar o renovar un departamento es dejar simples boquillas vistas o tubos básicos en la sala y el comedor. No hace falta invertir cientos de dólares en boutiques costosas para lograr un ambiente moderno, cálido y elegante.",
          "En nuestra colección real disponemos de luminarias de sala, dormitorio y pared muy económicas —como nuestras líneas Oraya, Zafira, Solena, Liora, Viona, Nova y Orion en acabados negro mate, minimalista y estilo europeo entre $35.99 y $83.99—, ideales tanto para propietarios que estrenan vivienda como para proyectos inmobiliarios que buscan alto impacto visual cuidando el presupuesto.",
        ],
        referenceQueries: ["Lampara Oraya", "Lampara Zafira", "Lampara Solena", "Lampara Nova"],
      },
      {
        id: "ilu-smart-exterior",
        eyebrow: "DOMÓTICA LED, CINTAS AMBIENTALES & EXTERIOR SOLAR",
        title: "Control desde el celular, iluminación ambiental y reflectores sin cables",
        paragraphs: [
          "Para complementar la iluminación arquitectónica principal, integramos focos LED inteligentes Wi-Fi RGB+W (compatibles con escenas cálidas de descanso o luz blanca de trabajo), barras LED con sensor de movimiento para clósets y gradas, y cintas LED de inmersión para televisores y escritorios.",
          "En áreas abiertas, jardines, terrazas y fachadas ofrecemos reflectores LED de 20W a 50W para intemperie y lámparas solares autónomas con sensor PIR que se recargan durante el día y se encienden automáticamente al paso.",
        ],
        referenceQueries: ["SHOME-120", "Kasa 1000", "Reflector LED de 50 Watts", "Cinta LED RGB 5m"],
      },
    ],
    subcategories: [
      { id: "sala-depto", label: "Luminarias de Departamento & Sala", shortDesc: "Lámparas económicas elegantes de techo y pared ($35–$84)", icon: "LampCeiling" },
      { id: "smart-wifi", label: "Focos Inteligentes Wi-Fi & RGB", shortDesc: "Steren SHOME, Tuya, Kasa y bombillos con app", icon: "Lightbulb" },
      { id: "solar-exterior", label: "Solares & Reflectores Intemperie", shortDesc: "Reflectores 20W–50W y faroles solares con sensor", icon: "Sun" },
      { id: "cintas-led", label: "Cintas LED, Barras PIR & Decorativas", shortDesc: "Retroiluminación TV, veladores y luces RGB USB", icon: "Sparkles" },
      { id: "emergencia-basica", label: "Tubos LED & Lámparas Emergencia", shortDesc: "Iluminación funcional, emergencia 30–60 LED y soportes", icon: "Flashlight" },
    ],
  },

  {
    slug: "hogar",
    code: "LINEA 04",
    title: "Hogar, Remodelación, Cocina, Baños & Línea Blanca",
    shortTitle: "Hogar",
    badge: "Equipamiento Completo para Vivienda Moderna",
    accentColor: "emerald",
    heroHeadline: "Equipa, Remodela y Moderniza Cada Ambiente de Tu Casa u Obra",
    heroPitch:
      "Catálogo consolidado para familias, arquitectos y remodeladores en Ecuador: lavamanos de diseño, espejos con luz LED, fregaderos de cocina, línea blanca LG/Acros/RCA, calefactores y acabados tipo mármol.",
    heroImage: "/images/paneles-wpc/plancha-pvc-marmol-calacatta-sala.jpg",
    trustHighlights: [
      "Lavamanos modernos, grifería y espejos LED listos para entrega",
      "Línea blanca con garantía oficial: lavadoras, secadoras, hornos y refrigeración",
      "Acabados tipo mármol, revestimientos y accesorios funcionales para cocina",
    ],
    sections: [
      {
        id: "hog-banos-acabados",
        eyebrow: "REMODELACIÓN DE BAÑOS, COCINA & ACABADOS",
        title: "Estética contemporánea en cerámica sanitaria, espejos LED y fregaderos",
        paragraphs: [
          "Ya sea que estés remodelando un baño social o entregando departamentos por lote, el acabado visible en lavamanos, espejos y cocina define el valor percibido del inmueble. Contamos con inventario real de lavamanos sobreponer y bajo tope (líneas Málaga, Praga, Lucca, Cosenza), fregaderos de acero inoxidable y juegos de ducha modernos.",
          "A esto se suman nuestros espejos con iluminación LED integrada (tonos cálido, neutro y blanco), recubrimientos de pared y láminas tipo mármol/WPC fáciles de instalar, reduciendo tiempos de obra y costos frente a piedra tradicional.",
        ],
        referenceQueries: ["Lavamanos Málaga", "Espejo Aura Warm Light", "Fregadero Confort Pro", "Filtros para Campana"],
      },
      {
        id: "hog-electro-confort",
        eyebrow: "LÍNEA BLANCA, ELECTRODOMÉSTICOS & CALEFACCIÓN",
        title: "Equipamiento práctico para el ritmo diario del hogar",
        paragraphs: [
          "En equipamiento mayor trabajamos lavadoras, secadoras y microondas de marcas consolidadas en Ecuador como LG, Acros y RCA junto con soluciones compactas como mini lavadoras portátiles, hidrolavadoras y dispensadores de agua para oficinas y casas.",
          "Y para patios, pérgolas, terrazas y climas fríos de la Sierra ecuatoriana disponemos de calefactores de ambiente y accesorios de organización que optimizan cocina, lavandería y clósets.",
        ],
        referenceQueries: ["Lavadora", "Microondas", "Mini Lavadora Portátil", "Zapatera armable"],
      },
    ],
    subcategories: [
      { id: "banos-espejos", label: "Lavamanos, Duchas & Espejos LED", shortDesc: "Cerámica sanitaria, espejos con luz y accesorios de baño", icon: "Bath" },
      { id: "cocina-extraccion", label: "Cocina, Fregaderos & Extracción", shortDesc: "Fregaderos, encimeras, campanas, sartenes y filtros", icon: "Utensils" },
      { id: "linea-blanca", label: "Línea Blanca & Electrodomésticos", shortDesc: "Lavadoras, secadoras, microondas y climatización", icon: "Refrigerator" },
      { id: "acabados-deco", label: "Acabados Mármol, Paredes & Decoración", shortDesc: "Planchas PVC/mármol, alfombras y recubrimientos", icon: "Layers" },
      { id: "organizacion-calef", label: "Calefactores & Organización", shortDesc: "Calefactores de terraza, zapateras, plateros y limpieza", icon: "Home" },
    ],
  },

  {
    slug: "importacion",
    code: "LINEA 05",
    title: "Distribución & Importación: E-Commerce + Computación (MultiTecnología)",
    shortTitle: "Distribución Dual",
    badge: "2 Categorías Claras: E-Commerce (320 Productos) + Computación & Repuestos MultiTecnología",
    accentColor: "blue",
    heroHeadline: "Distribución Directa en 2 Divisiones: E-Commerce Masivo y Computación",
    heroPitch:
      "Dividimos nuestra distribución mayorista sobre una interfaz clara (blanco, gris suave y celeste) para distinguir cada producto con nitidez: Categoría 1) E-Commerce & Consumo Masivo (320 productos organizados con precio unidad y mayorista) vs. Categoría 2) Computación & Repuestos MultiTecnología V&V (+1,790 referencias en cargadores, ventiladores, pantallas, teclados y más).",
    heroImage: "/images/promociones/repuestos-computadoras-portada.jpg",
    trustHighlights: [
      "Categoría 1 E-Commerce: 320 productos organizados con foto, código COD y precio por mayor en /web/ecommerce",
      "Categoría 2 Computación: +1,790 SKUs MultiTecnología V&V en cargadores, ventiladores, pantallas y repuestos",
      "Paleta Clara (Blanco, Gris Suave y Celeste) diseñada para máxima visibilidad técnica y comercial",
    ],
    sections: [
      {
        id: "imp-criterio",
        eyebrow: "DOS DIVISIONES DE DISTRIBUCIÓN BIEN DEFINIDAS",
        title: "¿E-Commerce de Alta Rotación o Repuestos & Computación MultiTecnología?",
        paragraphs: [
          "Para que nunca tengas dudas al ingresar a Distribución ATOMIC, separamos nuestras dos ramas con páginas independientes optimizadas en tonos claros (blanco, gris suave y celeste), logrando máxima legibilidad en cada ficha de repuesto electrónico o artículo de consumo.",
          "La Categoría E-Commerce reúne 320 productos virales y comerciales listos para entrega (Hogar, Cocina, Audio/Gadgets, Juguetes, Belleza, Mochilas y Herramientas) con precio por unidad y por mayor desde 3 unidades. La Categoría Computación reúne todo el inventario del distribuidor MultiTecnología V&V: cargadores por voltaje y punta, ventiladores internos y coolers, pantallas LED, teclados, baterías, pines de carga, RAM, SSD, fuentes y repuestos de impresoras.",
        ],
        referenceQueries: ["CARGADOR", "VENTILADOR", "PANTALLA", "TECLADO PARA"],
      },
    ],
    importDualGuide: {
      eyebrow: "DISTRIBUCIÓN ATOMIC // ELIGE ENTRE LAS 2 CATEGORÍAS ACTIVAS",
      title: "2 Líneas Independientes de Distribución: E-Commerce y Computación",
      subtitle:
        "Ambas líneas se encuentran activas en producción: entra directo al catálogo E-Commerce de 320 artículos o explora todos los repuestos de Computación MultiTecnología V&V.",
      branchTechnical: {
        id: "tecnica",
        badge: "CATEGORÍA 2 · COMPUTACIÓN & MULTITECNOLOGÍA V&V",
        title: "Computación, Cargadores, Ventiladores & Pantallas (MultiTecnología)",
        idealFor: "Talleres técnicos, locales de cómputo, servicio postventa e integradores TI.",
        summary:
          "Catálogo completo de MultiTecnología V&V y repuestos para laptops/PC en Ecuador: cargadores, ventiladores, coolers, pantallas LED, teclados, baterías, cables flex, pines DC jack, RAM y SSD.",
        bullets: [
          "Cargadores por voltaje/punta (+230 modelos) y Fuentes de Poder 80 Plus",
          "Ventiladores internos, cooling pads gamer y disipación (+70 referencias)",
          "Pantallas LED/LCD Slim, teclados de laptop (+240) y cables flex/bisagras",
          "Baterías (+400), pines de carga DC jack, RAM, discos SSD y repuestos Epson",
        ],
        ctaLabel: "Explorar Repuestos MultiTecnología (/web/repuestos)",
      },
      branchRetail: {
        id: "retail-masivo",
        badge: "CATEGORÍA 1 · E-COMMERCE ACTIVO (320 PRODUCTOS)",
        title: "E-Commerce & Consumo Masivo para Tiendas y Mayoristas",
        idealFor: "Tiendas online, vendedores en TikTok/WhatsApp, bazares, papelerías y emprendedores.",
        summary:
          "Catálogo de 320 productos organizados en 7 categorías con afiche claro, código COD, precio por unidad y precio por mayor (desde 3 unidades), listo para pedido inmediato.",
        honestNote:
          "Catálogo E-Commerce en Línea: Las 320 fichas oficiales ya están organizadas con precio unitario, precio por mayor (+IVA) y carrito directo en /web/ecommerce.",
        upcomingLines: [
          {
            title: "Hogar, Cocina & Organización",
            examples: "Licuadoras mini, máquina de donas/empanadas, ollas, cevichería, forros de sofá",
            targetAudience: "Tiendas hogar & ventas por Instagram/TikTok",
            estimatedRotation: "Alta Rotación Diaria",
            badge: "Hogar & Cocina",
          },
          {
            title: "Tecnología, Audio & Iluminación LED",
            examples: "Audífonos TWS/Extra Bass, aros LED 12\"/18\", mini proyector, cámara foco WiFi",
            targetAudience: "Tiendas tech, regalos & catálogos",
            estimatedRotation: "Muy Alta Demanda",
            badge: "Tec & Audio",
          },
          {
            title: "Juguetes, Pistas, Carpas & Pizarras",
            examples: "Excavadora R/C, pistas Policía/Pink, microscopio, pizarras LCD, monopatín",
            targetAudience: "Jugueterías, bazares & temporadas",
            estimatedRotation: "Venta por Impulso",
            badge: "Juguetes & Niños",
          },
          {
            title: "Mochilas, Carteras, Belleza & Auto",
            examples: "Mochilas Labubu/Sport, taladro/motosierra 24V, kit maquillaje, secadores",
            targetAudience: "Moda juvenil, belleza & ferretería ligera",
            estimatedRotation: "Excelente Margen 3+",
            badge: "Moda & Herram.",
          },
        ],
        ctaLabel: "Abrir Catálogo E-Commerce (320 Productos)",
      },
    },
    subcategories: [
      { id: "cargadores", label: "Cargadores & Fuentes", shortDesc: "Adaptadores USB-C PD, 19V/20V, 12V y fuentes ATX", icon: "Plug" },
      { id: "ventiladores", label: "Ventiladores & Coolers", shortDesc: "Ventiladores internos de laptop y cooling pads", icon: "Fan" },
      { id: "pantallas", label: "Pantallas & Displays", shortDesc: "Pantallas LED/LCD Slim 30/40 pines y All-in-One", icon: "Monitor" },
      { id: "teclados", label: "Teclados de Laptop", shortDesc: "HP, Dell, Lenovo, Asus, Acer, Toshiba y más", icon: "Keyboard" },
      { id: "baterias", label: "Baterías & Power Banks", shortDesc: "Baterías internas por modelo y bancos de carga", icon: "Battery" },
      { id: "flex", label: "Cables Flex & Bisagras", shortDesc: "Flex de video LVDS/eDP, cables de disco y batería", icon: "Cable" },
      { id: "pines", label: "Pines de Carga & DC Jack", shortDesc: "Conectores de carga internos y puertos por chasis", icon: "Cpu" },
      { id: "accesorios-tec", label: "RAM, SSD, Redes & MultiTecnología", shortDesc: "Memorias, SSD, Wi-Fi, cables y repuestos Epson", icon: "Wrench" },
    ],
  },

  {
    slug: "desarrollo",
    code: "LINEA 06",
    title: "Desarrollo Web, Tiendas en Línea, IA & Sistemas Modulares",
    shortTitle: "Desarrollo",
    badge: "Tickets en Producción + Levantamiento Interactivo de Proyecto",
    accentColor: "cyan",
    heroHeadline: "Digitaliza tus Ventas con Tienda Online, Agentes de IA y ERP Modular",
    heroPitch:
      "Cada solución aquí es un ticket oficial listo para cotizar e implementar: Tiendas en Línea autoadministrables, 6 servicios concretos de Inteligencia Artificial en producción y Desarrollo Modular Administrativo junto a nuestra empresa asociada.",
    heroImage: "/images/presentaciones/dev-erp-modular.jpg",
    trustHighlights: [
      "Haz clic en cualquier ticket para abrir su Landing y explicarnos tu proyecto",
      "6 Tickets de Automatización IA listos para implementar en días",
      "Sistemas Administrativos Modulares junto a Empresa Asociada de Software",
    ],
    sections: [
      {
        id: "dev-ecommerce",
        eyebrow: "E-COMMERCE & CATÁLOGO DE PRODUCTOS PROPIO",
        title: "Tu tienda en línea lista para vender desde WhatsApp y pasarelas",
        paragraphs: [
          "Tener presencia digital ya no significa publicar un PDF pesado que nadie termina de leer. Creamos tiendas en línea rápidas, claras en celular y conectadas con tu inventario, precios y atención directa desde Quito (sector El Labrador) o de forma remota a todo el país.",
          "Cada ticket de Desarrollo funciona como punto de arranque personalizado: al hacer clic sobre nuestra Tienda en Línea Pro o cualquiera de las tarjetas de proyecto se abre la landing de levantamiento donde nos explicas tu negocio, qué vendes y cómo quieres operar.",
        ],
        referenceQueries: ["DEV-ECOMMERCE-PRO", "IA-BOT-WHATSAPP", "DEV-MODULAR-ASOCIADA"],
      },
      {
        id: "dev-ia-modular",
        eyebrow: "INTELIGENCIA ARTIFICIAL PRÁCTICA & SISTEMAS MODULARES ASOCIADOS",
        title: "6 automatizaciones reales de IA y ERP modular según el giro de tu negocio",
        paragraphs: [
          "Proponemos 6 tickets concretos de Inteligencia Artificial orientados a resultados medibles: Agente WhatsApp Ventas 24/7, Recepcionista IA con Agendamiento, Embudo de Reactivación de Leads, Lector OCR de Facturas SRI a Excel, Copiloto IA de Inventario/Bodega y Studio IA para estandarizar catálogos.",
          "Además, a través de nuestra empresa asociada de ingeniería de software brindamos la posibilidad de implantar Sistemas Administrativos Modulares listos para operar según tu giro de negocio —activando solo los módulos que realmente necesitas en ventas, inventario, facturación electrónica SRI, cobranzas o RRHH— con acompañamiento directo hasta quedar operando.",
        ],
        referenceQueries: ["IA-AGENDA-CITAS", "IA-OCR-CONTABILIDAD", "IA-ASISTENTE-INVENTARIO", "IA-STUDIO-CATALOGO"],
      },
    ],
    developmentGuide: {
      eyebrow: "ARQUITECTURA DE SOLUCIONES DIGITALES ATOMIC",
      title: "Alianzas y Tickets Listos para Cotizar con Levantamiento Técnico",
      partnerNoteTitle: "Sistema Modular de Administración (Vía Empresa Asociada de Ingeniería)",
      partnerNoteBody:
        "No necesitas desarrollar un sistema desde cero ni pagar licencias rígidas que no encajan con tu operación. Mediante nuestra empresa asociada implementamos un ERP modular probado en operación real: eliges los módulos según el giro de tu negocio (comercial, ferretería, clínica, taller técnico, distribución, servicios) y los dejamos listos para funcionar.",
      modularCatalog: [
        "POS & Facturación Electrónica SRI Automática",
        "Inventario Multi-Bodega, Kardex & Alertas de Stock",
        "CRM WhatsApp, Seguimiento de Clientes & Cotizador PDF",
        "Cuentas por Cobrar, Pagar, Bancos & Flujo de Caja",
        "Órdenes de Servicio Técnico, Talleres o Citas",
        "Control de Asistencia, Turnos & Comisiones de Personal",
      ],
    },
    subcategories: [
      { id: "dev-ecommerce", label: "Tiendas en Línea & Web", shortDesc: "E-Commerce autoadministrable y landings de conversión", icon: "Store" },
      { id: "dev-ia", label: "Catálogo Servicios IA (6 Tickets)", shortDesc: "Bots WhatsApp, Agendas IA, CRM, OCR SRI, RAG y Studio", icon: "Bot" },
      { id: "dev-modular", label: "ERP Modular (Empresa Asociada)", shortDesc: "Sistemas administrativos listos por giro de negocio", icon: "Blocks" },
    ],
  },

  {
    slug: "smartphones-laptops-pcs",
    code: "LINEA 07",
    title: "Smartphones, Laptops, PCs de Escritorio & Hardware Pro",
    shortTitle: "Smartphones & PCs",
    badge: "Movilidad, Oficina, Educación & Estaciones de Alto Desempeño",
    accentColor: "blue",
    heroHeadline: "Equipos Reales en Stock: Desde Smartphones 5G hasta Workstations RTX y MacBooks",
    heroPitch:
      "Portafolio completo con inventario verificado en Ecuador: celulares Apple iPhone, Samsung Galaxy, Xiaomi, Honor y Pixel; tablets e iPads; laptops ejecutivas y gamer; Mini-PCs ASUS NUC, All-in-One y hardware de armado profesional.",
    heroImage: "/images/presentaciones/tech-smartphones-pcs.jpg",
    trustHighlights: [
      "Smartphones homologados desde gama funcional hasta iPhone 17 Pro y Galaxy S26 Ultra",
      "Laptops, MacBooks, All-in-One y Mini-PCs ASUS NUC listas para trabajo o diseño",
      "Monitores hasta 240Hz y componentes reales: Ryzen AM5, Intel 14Gen y GPUs RTX Serie 50",
    ],
    sections: [
      {
        id: "slp-movilidad",
        eyebrow: "SMARTPHONES 5G & TABLETS PRODUCTIVAS",
        title: "Conectividad diaria confiable, fotografía flagship y tabletas para campo u oficina",
        paragraphs: [
          "Elegir un smartphone o tableta no debería obligarte a elegir entre precio inflado o equipos sin respaldo. Cubrimos desde líneas ágiles de entrada y gama media en Ecuador —como Tecno Spark Go 3, Infinix Hot 60, Xiaomi Redmi 15C/Note y Samsung Galaxy Serie A— hasta lanzamientos tope de gama en Apple iPhone 15/16/17 Pro, Samsung Galaxy S25/S26 Ultra, Google Pixel Pro y Honor 400 Pro.",
          "En movilidad ampliada integramos tablets accesibles para estudiantes y puntos de venta junto con líneas corporativas como Samsung Galaxy Tab S10 FE, Microsoft Surface Pro Copilot+ y Apple iPad A16 Bionic, todos con factura electrónica SRI y entrega garantizada.",
        ],
        referenceQueries: ["Samsung Galaxy A17", "iPhone 17 Pro", "Honor 400 5G", "IPAD APPLE A16"],
      },
      {
        id: "slp-computo",
        eyebrow: "LAPTOPS, ALL-IN-ONE, MINI-PCS & COMPONENTES",
        title: "Cómputo real para estudiantes, empresas, arquitectura e ingeniería",
        paragraphs: [
          "Ya sea que necesites equipar un puesto contable ágil con un Mini-PC ASUS NUC o All-in-One HP/Acer/Dell limpio de cables en escritorio, o escalar con laptops Lenovo ThinkBook, IdeaPad, ASUS Vivobook, Dell Inspiron o Apple MacBook Air / Neo M-Series, trabajamos con especificaciones claras de procesador, RAM DDR4/DDR5 y almacenamiento NVMe.",
          "Para estudios creativos, gaming avanzado y ensamblajes a medida disponemos directamente en stock de procesadores Intel 14ª Gen y AMD Ryzen AM5, tarjetas gráficas GeForce RTX 3050 / RTX 5050 / RTX 5060 / RTX 5070, monitores IPS hasta 240Hz, placas madre B760/B850 y fuentes certificadas 80 Plus Bronze.",
        ],
        referenceQueries: ["MacBook", "NUC 15 Pro ASUS", "Lenovo ThinkBook", "RTX-5060"],
      },
    ],
    subcategories: [
      { id: "smartphones", label: "Smartphones & Celulares", shortDesc: "Apple iPhone, Samsung Galaxy, Xiaomi Redmi, Honor y Pixel", icon: "Smartphone" },
      { id: "tablets", label: "Tablets & iPads", shortDesc: "iPad A16, Galaxy Tab A11/S10 FE, Surface Pro y tablets de estudio", icon: "Tablet" },
      { id: "laptops", label: "Laptops & MacBooks", shortDesc: "MacBook, Lenovo ThinkBook/IdeaPad, HP, Dell, Asus y Acer", icon: "Laptop" },
      { id: "pcs-aio", label: "PCs, All-in-One & Mini-PC NUC", shortDesc: "Computadores Todo-en-Uno, ASUS NUC, Desktop Ryzen/Intel y POS", icon: "Cpu" },
      { id: "monitores-hardware", label: "Monitores, GPUs & Componentes", shortDesc: "Monitores 100Hz–240Hz, RTX Serie 50, Ryzen, RAM y SSD NVMe", icon: "Monitor" },
    ],
  },

  {
    slug: "consolas",
    code: "LINEA 08",
    title: "Consolas de Videojuegos, Mandos Pro, SimRacing & Setup Gamer",
    shortTitle: "Consolas",
    badge: "Entretenimiento de Nueva Generación y Colección Certificada",
    accentColor: "violet",
    heroHeadline: "Consolas PlayStation, Control Pro y Ecosistema Gamer Listos para Jugar Hoy",
    heroPitch:
      "Desde consolas PlayStation 5 Slim (Edición Disco y Digital, Nuevas y Open Box Certificadas), PlayStation 4 Slim 1TB y PlayStation Portal, hasta mandos oficiales DualSense, Xbox Elite Series 2, Nintendo Switch Pro, volantes Logitech G29, sillas gamer y SSD PCIe 4.0 compatibles con PS5.",
    heroImage: "/images/presentaciones/gaming-consolas.jpg",
    trustHighlights: [
      "Consolas PS5 Slim y PS4 Slim verificadas con entrega inmediata y garantía local",
      "Mandos originales PlayStation DualSense, Xbox Series X|S, Switch Pro y 8BitDo/Flydigi",
      "Volantes SimRacing con pedales, headsets inalámbricos, sillas y expansión NVMe PS5",
    ],
    sections: [
      {
        id: "con-consolas",
        eyebrow: "CONSOLAS DE NUEVA GENERACIÓN & PORTÁTILES",
        title: "Desde tu primera consola familiar hasta PS5 Slim y PlayStation Portal",
        paragraphs: [
          "Entrar al gaming en Ecuador muchas veces implica lidiar con vendedores informales sin factura ni garantía. En nuestra línea de consolas reunimos inventario transparente con equipos certificados y nuevos en caja: PlayStation 5 Slim Edición Digital o con Lector de Disco, nuestra edición PlayStation 4 Slim 1TB God of War con dos controles listos para sala, y consolas arcade Pandora con 10,000 títulos clásicos y doble palanca para disfrutar en grupo.",
          "Y si buscas jugar tus títulos de PlayStation 5 desde cualquier ambiente de la casa sin ocupar el televisor principal, incorporamos el reproductor remoto PlayStation Portal™ oficial en acabados Blanco clásico y Midnight Black.",
        ],
        referenceQueries: ["PS5-SLIM-DISCO-NUEVA", "PS5-SLIM-DIGITAL", "PS4-SLIM-1TB-GOW", "PlayStation Portal"],
      },
      {
        id: "con-mandos-setup",
        eyebrow: "MANDOS ORIGINALES, SIMRACING & EXPANSIÓN DE ALTO NIVEL",
        title: "Control competitivo, volantes con Force Feedback y accesorios dedicados",
        paragraphs: [
          "Un segundo mando original transforma cualquier reunión o partida competitiva. Ofrecemos mandos DualSense y DualSense Edge para PS5, DUALSHOCK 4, Xbox Series X|S, Xbox Elite Series 2, Pro Controller de Nintendo Switch y alternativas Hall Effect anti-drift de marcas como 8BitDo y Flydigi.",
          "Para llevar el setup al siguiente nivel incluimos simulación con el volante Logitech G29 y Fightsticks Mayflash F300, monitores LG OLED UltraGear 240Hz HDMI 2.1 nativos para PS5, headsets inalámbricos Turtle Beach y Logitech, sillas ergonómicas reclinables y discos SSD M.2 PCIe Gen4 de 7000MB/s listos para ampliar el almacenamiento de tu consola.",
        ],
        referenceQueries: ["DualSense", "Xbox Elite Series 2", "Logitech G29", "COMP. PS5"],
      },
    ],
    subcategories: [
      { id: "consolas-ps-arcade", label: "Consolas PS5, PS4, Portal & Arcade", shortDesc: "PS5 Slim Disco/Digital, PS4 Slim, PlayStation Portal y Pandora Arcade", icon: "Gamepad2" },
      { id: "mandos-controles", label: "Mandos & Controles Pro", shortDesc: "DualSense, DualShock 4, Xbox Series X|S, Switch Pro, 8BitDo y Edge", icon: "Joystick" },
      { id: "simracing-arcade", label: "Volantes SimRacing & Arcade Sticks", shortDesc: "Volantes Logitech G29, Genius Speedmaster y sticks Mayflash F300", icon: "Car" },
      { id: "setup-audio-ssd", label: "Sillas Gamer, Audio & SSD PS5", shortDesc: "Sillas reclinables, headsets inalámbricos, OLED 240Hz y M.2 Gen4", icon: "Headphones" },
    ],
  },
];

export const PRESENTATION_MAP: Record<PresentationSlug, PresentationConfig> = Object.fromEntries(
  PRESENTATIONS_LIST.map((p) => [p.slug, p])
) as Record<PresentationSlug, PresentationConfig>;
