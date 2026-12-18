export interface SolarCameraModel {
  id: string;
  code?: string;
  shortName: string;
  fullName: string;
  brand: string;
  connectivityTag: string;
  connectivityBadge: "Wi-Fi Solar" | "Wi-Fi 2K 360°" | "Wi-Fi Tuya PTZ" | "4G LTE Sin Wi-Fi + GPS";
  priceDisplay: string;
  priceNumeric: number;
  ivaIncludedInAd: boolean;
  priceClarification: string;
  tagline: string;
  christmasPitch: string;
  image: string;
  highlightBadge: string;
  christmasBadge: string;
  idealFor: string[];
  conjuntosRole: string;
  specs: string[];
  techToEveryday: {
    techTerm: string;
    everydayMeaning: string;
  }[];
  waPrefill: string;
}

export interface TechGlossaryEntry {
  id: string;
  techTerm: string;
  foundIn: string;
  everydayTitle: string;
  everydayExplanation: string;
  condoExample: string;
}

export interface CondoZoneBlueprint {
  id: string;
  zone: string;
  challenge: string;
  recommendedCameraId: string;
  recommendedModel: string;
  whyItWorks: string;
  installationTip: string;
}

export interface SolarBlogArticle {
  slug: string;
  id: string;
  category: "seguridad";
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
    christmasLabel: string;
    christmasHref: string;
  };
}

export interface SolarNewsletterEdition {
  slug: string;
  id: string;
  issueNumber: string;
  category: "seguridad";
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

export const SOLAR_CAMERAS: SolarCameraModel[] = [
  {
    id: "tapo-solar-bullet",
    shortName: "Tapo Solar Fija",
    fullName: "Cámara de Seguridad Tapo con Panel Solar",
    brand: "TP-Link Tapo",
    connectivityTag: "Wi-Fi 100% Inalámbrica + Carga Solar",
    connectivityBadge: "Wi-Fi Solar",
    priceDisplay: "$105",
    priceNumeric: 105,
    ivaIncludedInAd: true,
    priceClarification: "Precio promocional de campaña ($105). Facturación SRI en Ecuador.",
    tagline: "La puerta de entrada limpia y sin cables para entradas, garajes y locales.",
    christmasPitch: "¡Regala seguridad esta Navidad! Instalable en minutos sin romper paredes ni pagar cableado eléctrico.",
    image: "/images/camaras-solares/prod-tapo-bullet-solar.jpg",
    highlightBadge: "Mejor Precio de Entrada",
    christmasBadge: "Regalo Ideal Navidad • $105",
    idealFor: [
      "Puertas peatonales de casas o departamentos",
      "Garajes individuales o parqueaderos techados con sol afuera",
      "Cuartos de medidores, bombas o pasillos externos de edificios",
      "Regalo práctico para padres o familiares sin complicaciones técnicas",
    ],
    conjuntosRole: "Cobertura fija puntual en accesos peatonales y entradas de torre",
    specs: [
      "100% Inalámbrica (cero cables de energía)",
      "Carga Solar continua de mantenimiento diario",
      "Visión Nocturna nítida para vigilancia 24/7",
      "Formato bala compacto resistente a exterior",
      "Envíos a todo Ecuador",
    ],
    techToEveryday: [
      {
        techTerm: "100% Inalámbrica + Carga Solar",
        everydayMeaning:
          "Es como un foco solar moderno, pero con cámara: la atornillas a la pared con dos tacos, la conectas al Wi-Fi de tu casa y el sol recarga su batería todos los días sin bajarla ni pasar cables.",
      },
      {
        techTerm: "Lente Fijo Direccional",
        everydayMeaning:
          "Apunta fijo a un corredor, puerta o reja específica. Al no moverse ni gastar energía en motores, aprovecha muy bien cada minuto de sol.",
      },
    ],
    waPrefill:
      "Hola ATOMIC! Me interesa la Cámara Tapo Solar ($105). Quiero revisar stock y si aplica visita técnica gratis en Quito o envío.",
  },
  {
    id: "tapo-c610-kit",
    code: "10141",
    shortName: "Tapo C610 Kit 360°",
    fullName: "Tapo C610 Kit (Cámara Tapo C610 + Panel Solar Tapo A201)",
    brand: "TP-Link Tapo",
    connectivityTag: "Wi-Fi 2K 3MP + Seguimiento 360° + IP65",
    connectivityBadge: "Wi-Fi 2K 360°",
    priceDisplay: "$110",
    priceNumeric: 110,
    ivaIncludedInAd: true,
    priceClarification: "Precio Oferta Especial ($110 · Cód. 10141). Factura electrónica SRI.",
    tagline: "Detalle 2K 3MP con giro automático 360° que sigue a la persona sin perderla.",
    christmasPitch: "Especial de Navidad Cód. 10141: por apenas $5 más que una fija, sumas 2K, 360° y batería de 6700 mAh.",
    image: "/images/camaras-solares/prod-tapo-c610-360.jpg",
    highlightBadge: "Mejor Relación Precio/Beneficio",
    christmasBadge: "Oferta Navideña Cód. 10141",
    idealFor: [
      "Patios internos y áreas verdes de conjuntos habitacionales",
      "Parqueaderos compartidos donde alguien camina de lado a lado",
      "Esquinas de casas o edificios para cubrir dos frentes con 1 cámara",
      "Terrazas comunales con buena señal Wi-Fi",
    ],
    conjuntosRole: "Vigilancia inteligente de patios, parqueaderos internos y esquinas de edificios",
    specs: [
      "Kit oficial: Cámara Tapo C610 + Panel Solar Tapo A201",
      "Resolución 2K (3 Megapíxeles) de alta nitidez",
      "Giro / Inclinación con seguimiento de movimiento en 360°",
      "Visión Nocturna a Color para identificar vestimenta y vehículos",
      "Detección inteligente de Movimiento y Personas (menos falsas alertas)",
      "Batería recargable de 6700 mAh + Protección intemperie IP65",
    ],
    techToEveryday: [
      {
        techTerm: "Resolución 2K 3MP vs 1080p",
        everydayMeaning:
          "Si haces zoom con tus dedos en el celular para ver un rostro o una placa cercana, 2K 3MP se ve bastante más nítido y menos pixelado que una cámara básica.",
      },
      {
        techTerm: "Batería 6700 mAh + IP65 + A201",
        everydayMeaning:
          "6700 mAh equivale a llevar un powerbank grande integrado dentro de la cámara para aguantar varios días nublados, mientras IP65 significa que aguanta lluvia fuerte y polvo de la Sierra o Costa sin ahogarse.",
      },
      {
        techTerm: "Detección de Personas + Seguimiento 360°",
        everydayMeaning:
          "No te despierta cada vez que pasa un gato o se mueve una rama: distingue silueta humana y gira suavemente acompañando el recorrido de quien entra al patio.",
      },
    ],
    waPrefill:
      "Hola ATOMIC! Me interesa el Kit Tapo C610 + Panel A201 (Cód. 10141 · $110). Quisiera confirmar disponibilidad e instalación/visita.",
  },
  {
    id: "kit-tuya-solar-ptz",
    shortName: "Kit Wi-Fi Solar Tuya 30m",
    fullName: "Kit Cámara Wi-Fi Inteligente PTZ con Panel Solar (TuyaSmart / SmartLife)",
    brand: "Ecosistema TuyaSmart",
    connectivityTag: "Wi-Fi Tuya + 4 Baterías 18650 + Nocturna 30m",
    connectivityBadge: "Wi-Fi Tuya PTZ",
    priceDisplay: "$135",
    priceNumeric: 135,
    ivaIncludedInAd: true,
    priceClarification: "Precio Especial de lanzamiento ($135). App gratuita TuyaSmart / SmartLife.",
    tagline: "Visión nocturna hasta 30m, reflectores automáticos de 30s y voz bidireccional.",
    christmasPitch: "Listo para armar seguridad real esta Navidad en fachadas amplias con 4 baterías 18650 incluidas.",
    image: "/images/camaras-solares/prod-tuya-ptz-30m.jpg",
    highlightBadge: "Alcance Nocturno 30m + 4 Baterías",
    christmasBadge: "Precio Especial $135",
    idealFor: [
      "Frentes de conjuntos o edificios que ya usan cerraduras/domótica TuyaSmart",
      "Calles privadas o ingresos amplios que exigen 30 metros de visión nocturna",
      "Casas o locales donde quieres que la cámara prenda luz 30s al detectar intrusos",
      "Comunicación directa por altavoz con repartidores o visitas",
    ],
    conjuntosRole: "Disuasión activa en frentes de edificio, garitas Wi-Fi y accesos hasta 30m",
    specs: [
      "x1 Cámara PTZ 2MP (Giro 355° horizontal / 90° vertical)",
      "Panel Solar Wi-Fi Tuya con x4 Baterías recargables 18650 de 2600 mAh",
      "App TuyaSmart / SmartLife (unifica con cerraduras y luces Tuya)",
      "Intercomunicador bidireccional (escucha y habla desde el celular)",
      "Visión Nocturna hasta 30 metros (modo Full Color e IR infrarrojo)",
      "Encendido automático de luces disuasivas por 30 segundos",
      "Ranura para Tarjeta MicroSD de hasta 128 GB",
    ],
    techToEveryday: [
      {
        techTerm: "x4 Baterías 18650 de 2600 mAh",
        everydayMeaning:
          "Incluye 4 celdas cilíndricas recargables de litio (sumando 10,400 mAh de reserva energética) alimentadas por el panel superior: pensadas para que no quedes ciego tras una semana de lluvias en Quito.",
      },
      {
        techTerm: "Luces por 30s + Dual Visión 30m (Color vs IR)",
        everydayMeaning:
          "De noche puede vigilar discreto en blanco y negro (IR), o encender sus reflectores LED durante 30 segundos apenas detecta a alguien cerca del muro para sorprenderlo y grabar a todo color hasta 30 metros.",
      },
      {
        techTerm: "Ecosistema TuyaSmart / SmartLife",
        everydayMeaning:
          "Si en tu casa o edificio ya usas cerraduras inteligentes o focos Wi-Fi en Tuya, ves la cámara y abres la puerta desde la misma aplicación sin llenar el teléfono de apps distintas.",
      },
    ],
    waPrefill:
      "Hola ATOMIC! Me interesa el Kit Cámara Wi-Fi Inteligente con Panel Solar TuyaSmart ($135). Necesito asesoría para mi propiedad.",
  },
  {
    id: "ezviz-eb8-4g-solar",
    code: "12996",
    shortName: "EZVIZ EB8 4G + GPS",
    fullName: "Cámara EZVIZ EB8 4G LTE + Panel Solar EZVIZ Tipo-C",
    brand: "EZVIZ",
    connectivityTag: "4G LTE Sin Wi-Fi + GPS + Sirena Activa",
    connectivityBadge: "4G LTE Sin Wi-Fi + GPS",
    priceDisplay: "$255.00 + IVA",
    priceNumeric: 255,
    ivaIncludedInAd: false,
    priceClarification: "Precio afiche $255.00 + IVA (Cód. 12996 · $293.25 inc. IVA 15% SRI).",
    tagline: "La solución definitiva cuando NO hay Wi-Fi ni punto eléctrico en tu terreno o portón.",
    christmasPitch: "Ideal para cerrar el año blindando fincas, obras, terrazas alejadas o portones secundarios sin internet local.",
    image: "/images/camaras-solares/prod-ezviz-eb8-4g.jpg",
    highlightBadge: "Sin Wi-Fi • 4G LTE + GPS + Sirena",
    christmasBadge: "Nivel Profesional Cód. 12996",
    idealFor: [
      "Portones secundarios de conjuntos grandes donde no llega la señal del router",
      "Terrazas altas, cuartos de ascensores o azoteas de edificios sin cableado",
      "Haciendas, fincas, camaroneras, obras en construcción y bodegas rurales",
      "Empresas que desean saber la ubicación GPS exacta del equipo en el mapa",
    ],
    conjuntosRole: "Portones alejados, terrazas sin Wi-Fi, garitas remotas y perímetros abiertos",
    specs: [
      "Conectividad 4G LTE mediante tarjeta SIM (NO necesita Wi-Fi ni cables)",
      "Visualización de ubicación GPS del dispositivo desde la app EZVIZ",
      "Resolución 2K + Visión panorámica de 360°",
      "Visión nocturna a color hasta 15 metros",
      "Detección inteligente de movimiento humano (filtra mascotas o viento)",
      "Defensa activa con sirena integrada y luz estroboscópica disuasiva",
      "Alimentación continua con Panel Solar EZVIZ (versión USB Tipo-C)",
    ],
    techToEveryday: [
      {
        techTerm: "Conectividad 4G LTE (Sin Wi-Fi)",
        everydayMeaning:
          "En vez de depender del internet de una casa u oficina, usa un chip celular de datos igual que tu teléfono. Donde entra señal 4G móvil en Ecuador, tienes video en vivo.",
      },
      {
        techTerm: "Defensa Activa: Sirena + Luz Estroboscópica",
        everydayMeaning:
          "No es una cámara pasiva que solo graba el robo para verlo triste al día siguiente: si detecta una persona en zona prohibida, dispara una sirena y destellos tipo patrulla para ahuyentarla al instante.",
      },
      {
        techTerm: "Ubicación GPS del Dispositivo",
        everydayMeaning:
          "Si administras varias hectáreas, proyectos en obra o varios puntos de un condominio, ves exactamente dónde está ubicada la cámara en un mapa en tu celular.",
      },
    ],
    waPrefill:
      "Hola ATOMIC! Me interesa la Cámara EZVIZ EB8 4G + Panel Solar (Cód. 12996 · $255 + IVA). Quiero asesoría para un punto sin Wi-Fi.",
  },
];

export const TECH_TO_EVERYDAY_GLOSSARY: TechGlossaryEntry[] = [
  {
    id: "panel-y-bateria",
    techTerm: "Panel Solar + 6700 mAh / 4x 18650 (2600 mAh)",
    foundIn: "Todos los kits (Tapo A201, Tuya 4x18650, EZVIZ Tipo-C)",
    everydayTitle: "Autonomía real sin pagar electricista ni sufrir cortes",
    everydayExplanation:
      "Piensa en la batería interna como un termo lleno de energía y en el panel solar como la llave que lo rellena gratis cada mañana. Aunque se vaya la luz en el barrio o pasen días nublados, la cámara sigue vigilando y guardando grabaciones.",
    condoExample:
      "En un conjunto de 30 casas, evita pedir presupuesto para picar aceras, tender tubería eléctrica y conectar a un medidor comunal.",
  },
  {
    id: "wifi-vs-4g",
    techTerm: "Wi-Fi 2.4GHz vs Conectividad 4G LTE + GPS",
    foundIn: "Tapo / Tuya (Wi-Fi) vs EZVIZ EB8 (4G LTE + GPS)",
    everydayTitle: "¿Necesitas el internet de la casa o un chip celular?",
    everydayExplanation:
      "Wi-Fi significa que la cámara conversa con el router de tu casa, oficina o garita (sin gastos extra de chip, pero debes estar dentro de su alcance). 4G LTE significa que la cámara lleva su propio chip de datos móviles, igual que un celular: la puedes instalar a 2 kilómetros del edificio o en la mitad de una finca.",
    condoExample:
      "Si el portón de salida trasera está a 80 metros de la garita tras varios muros, el Wi-Fi no llega estable: allí entra la EZVIZ EB8 4G.",
  },
  {
    id: "ptz-vs-fija",
    techTerm: "Lente Fijo vs PTZ 355°/360° + Auto-Seguimiento",
    foundIn: "Tapo Solar ($105 Fija) vs Tapo C610 / Tuya / EB8 (360°)",
    everydayTitle: "Mirar una puerta exacta vs girar la cabeza por todo el patio",
    everydayExplanation:
      "Una cámara fija cuida un punto concreto (la puerta peatonal o el portón del garaje). Una cámara PTZ (Pan-Tilt) tiene un motor interno silencioso: desde la app deslizas el dedo y gira 355°–360° en horizontal y sube/baja 90°, además de seguir automáticamente a quien camina en el Tapo C610.",
    condoExample:
      "Con 1 Tapo C610 en la esquina del parqueadero de visitas puedes vigilar tanto los autos como el acceso hacia las gradas de la Torre A.",
  },
  {
    id: "vision-nocturna-disuasion",
    techTerm: "IR Infrarrojo vs Full-Color + Luz 30s / Estroboscópica + Sirena",
    foundIn: "Tuya (30m + luz 30s), Tapo C610 (Color), EZVIZ EB8 (Sirena + Flash)",
    everydayTitle: "Grabar en secreto vs prender reflector y espantar al intruso",
    everydayExplanation:
      "El modo IR graba limpio en blanco y negro totalmente a oscuras sin llamar la atención. El modo Color enciende reflectores LED al detectar movimiento (como los 30s del kit Tuya) y la defensa activa de la EB8 suma destellos estroboscópicos + sirena audible para frenar el robo antes de que ocurra.",
    condoExample:
      "Ideal en muros traseros oscuros donde antes nadie veía quién saltaba la cerca hasta el día siguiente.",
  },
  {
    id: "resolucion-microsd",
    techTerm: "2MP vs 2K 3MP + MicroSD (128GB a 512GB) + IP65",
    foundIn: "Tuya 2MP (128GB) · Tapo C610 2K 3MP · EZVIZ EB8 2K · IP65",
    everydayTitle: "Zoom más limpio, historial propio y escudo anti-lluvia",
    everydayExplanation:
      "Que tenga ranura MicroSD significa que el video se guarda dentro de la cámara sin depender de suscripciones mensuales obligatorias. El sello IP65 indica hermeticidad real frente a polvo y lluvia intensa al aire libre, y el salto a 2K (3MP) ayuda a leer detalles finos al ampliar la imagen.",
    condoExample:
      "El administrador o propietario revisa grabaciones pasadas directo desde la app de su teléfono sin ir con escalera a sacar memorias ni pagar servidores externos.",
  },
];

export const CONJUNTOS_EDIFICIOS_PLAYBOOK: CondoZoneBlueprint[] = [
  {
    id: "porton-lejano",
    zone: "Portón Secundario / Garita Sin Router / Terreno Anexo",
    challenge:
      "Está a 60–150 metros del edificio principal: cablear fibra y electricidad exige romper adoquines y cuesta más que las cámaras.",
    recommendedCameraId: "ezviz-eb8-4g-solar",
    recommendedModel: "EZVIZ EB8 4G + Panel Solar ($255.00 + IVA · Cód. 12996)",
    whyItWorks:
      "Trabaja directo con chip 4G LTE, ubicación GPS, sirena y luz estroboscópica activa + carga solar USB Tipo-C.",
    installationTip:
      "Orienta el panel solar hacia el norte/oeste libre de sombra de árboles para captar sol directo todo el año en Quito y provincias.",
  },
  {
    id: "parqueadero-patio",
    zone: "Parqueaderos de Visitas, Canchas y Patios Centrales",
    challenge:
      "Son áreas abiertas amplias donde una cámara fija deja ángulos ciegos laterales cuando alguien cruza entre autos.",
    recommendedCameraId: "tapo-c610-kit",
    recommendedModel: "Tapo C610 Kit + Panel A201 ($110 · Cód. 10141)",
    whyItWorks:
      "Su resolución 2K 3MP, seguimiento humano 360°, visión nocturna a color y batería de 6700 mAh cubren toda la plaza desde un solo poste o fachada.",
    installationTip:
      "Ubicada entre 2.8m y 3.5m de altura logra el mejor equilibrio entre cobertura panorámica 360° e identificación nítida de rostros.",
  },
  {
    id: "fachada-acceso-principal",
    zone: "Fachada de Edificio, Calles Privadas & Garita con Wi-Fi",
    challenge:
      "De noche las veredas se oscurecen y necesitas disuasión visible inmediata además de poder hablar con mensajeros o sospechosos.",
    recommendedCameraId: "kit-tuya-solar-ptz",
    recommendedModel: "Kit Cámara Wi-Fi Solar TuyaSmart 30m ($135)",
    whyItWorks:
      "Alcanza hasta 30m de visión nocturna, enciende luces por 30 segundos automáticamente, integra 4 baterías 18650 (10,400 mAh combinados) e intercomunicador bidireccional.",
    installationTip:
      "Si el conjunto ya maneja chapas o controles con TuyaSmart/SmartLife, toda la directiva la visualiza desde la misma app.",
  },
  {
    id: "acceso-peatonal-puertas",
    zone: "Puertas de Torre, Cuartos de Bombas, Basura o Balcones",
    challenge:
      "Son puntos estrechos y puntuales donde no quieres gastar de más ni pedir permisos complejos para cablear energía dentro de ductos.",
    recommendedCameraId: "tapo-solar-bullet",
    recommendedModel: "Cámara Tapo con Panel Solar ($105)",
    whyItWorks:
      "100% inalámbrica, estética blanca discreta para fachadas residenciales, visión nocturna y mantenimiento cero por carga solar.",
    installationTip:
      "Ideal también como cámara de respaldo independiente de cada departamento en planta baja, terraza o bodega.",
  },
];

export const SOLAR_BLOG_ARTICLES: SolarBlogArticle[] = [
  {
    slug: "camaras-solares-conjuntos-edificios",
    id: "blog-camaras-solares-conjuntos",
    category: "seguridad",
    tag: "#BLOG // GUÍA CONJUNTOS & EDIFICIOS",
    badge: "Artículo Principal • Guía Completa",
    readTime: "7 min",
    date: "Diciembre 2026",
    author: "Equipo Ingeniería ATOMIC",
    authorRole: "Seguridad Electrónica & Proyectos Residenciales",
    image: "/images/camaras-solares/hero-conjuntos-solar.jpg",
    title: "Cámaras Solares en Conjuntos y Edificios de Ecuador: Del Lenguaje Técnico al Día a Día",
    subtitle:
      "Cómo elegir entre Tapo Solar ($105), Tapo C610 2K ($110), Kit Tuya 30m ($135) o EZVIZ EB8 4G ($255 + IVA) sin perder dinero en cableado ni obras civiles.",
    excerpt:
      "Traducimos qué significan realmente IP65, 2K 3MP, PTZ 360°, baterías 18650 vs 6700 mAh y 4G LTE + GPS, con planos prácticos para portones, parqueaderos y terrazas.",
    ctaText:
      "🛡️ ¿Administras un conjunto, edificio o buscas vigilar tu casa sin picar paredes por cables? Preparamos la guía práctica en español claro sobre nuestras 4 cámaras solares autónomas (desde $105 hasta $255 + IVA con 4G LTE y GPS). 📖 Léela aquí: https://atomiccotizador.shop/web/blogs/camaras-solares-conjuntos-edificios 📲 Solicita visita técnica GRATIS dentro de Quito o envíos al país: https://wa.me/593963226319 #BLOG #CamarasSolares #SeguridadEcuador #ATOMIC",
    introParagraphs: [
      "Cuando un presidente de condominio, una administradora de edificio o un propietario cotiza cámaras de seguridad, suele encontrarse con dos paredes frustrantes: la primera es un presupuesto de instalación eléctrica más caro que las propias cámaras porque hay que picar paredes, pasar tubería EMT o cruzar adoquines hasta el portón.",
      "La segunda pared es el idioma técnico de las fichas comerciales: «2K 3MP», «IP65», «4x18650 2600 mAh», «PTZ 355°/90°», «Defensa estroboscópica» o «4G LTE con GPS». Suenan impresionantes, pero casi nadie se toma tres minutos para traducir qué cambia eso en tu vida cotidiana un martes a las 2 de la mañana cuando llueve fuerte y se va la luz.",
    ],
    sections: [
      {
        eyebrow: "01 // PUENTE TÉCNICO → COLOQUIAL",
        heading: "Traducir la ficha técnica antes de comprar evita pagar de más (o comprar mal)",
        paragraphs: [
          "En ATOMIC analizamos 4 kits reales de seguridad solar pensados para realidades distintas en Ecuador. Antes de ver modelos, entendamos las tres piezas que gobiernan cualquier cámara autónoma: cómo recibe energía (panel + baterías), cómo envía el video (Wi-Fi vs chip 4G) y cómo responde de noche.",
          "Dicho en palabras sencillas: el panel solar actúa como una pequeña estación de recarga en el techo que llena la batería interna cada día; incluso si el barrio sufre un apagón eléctrico, la cámara no se entera y sigue grabando en su tarjeta MicroSD o avisándote al celular.",
        ],
        callout: {
          title: "Ejemplo cotidiano: Batería 6700 mAh vs 4 baterías 18650 de 2600 mAh",
          everydayBridge:
            "Imagina cargar un celular grande una y otra vez: la Tapo C610 integra 6700 mAh sellados de fábrica con gestión energética de bajo consumo, mientras el Kit Tuya Wi-Fi ($135) monta un banco de 4 celdas recargables 18650 de 2600 mAh cada una (10,400 mAh combinados) para sostener sus reflectores de 30 metros sin depender de cables.",
        },
      },
      {
        eyebrow: "02 // ANÁLISIS DE LOS 4 MODELOS",
        heading: "Cuándo elegir cada cámara según el metro cuadrado real",
        paragraphs: [
          "1) Cámara Tapo Solar ($105): Formato bullet fijo, 100% inalámbrico, carga solar y visión nocturna. Es la pieza exacta cuando ya sabes qué metro y medio vas a cuidar —puerta peatonal, cuarto de máquinas, balcón o cochera— y quieres precio compacto y cero enredos.",
          "2) Tapo C610 Kit + Panel Solar A201 ($110 · Cód. 10141): Por apenas $5 de diferencia pasas a resolución 2K 3MP, giro e inclinación motorizada con seguimiento automático de personas en 360°, visión nocturna a color y resistencia climática IP65. Ideal para patios internos y parqueaderos.",
          "3) Kit Cámara Wi-Fi Inteligente TuyaSmart ($135): Motor PTZ 355° horizontal / 90° vertical con panel Tuya superior, visión nocturna extendida hasta 30 metros, luces LED que se encienden por 30 segundos al detectar movimiento, intercomunicador bidireccional y ranura SD de hasta 128GB.",
          "4) EZVIZ EB8 4G + Panel Solar Tipo-C ($255.00 + IVA · Cód. 12996): El salto de arquitectura. No usa Wi-Fi: se conecta por red celular 4G LTE, te deja consultar la ubicación GPS exacta del dispositivo, vigila en 2K y 360°, y suma defensa activa con sirena y luz estroboscópica.",
        ],
        bullets: [
          "Tapo Solar ($105): punto fijo, puertas y entradas directas con Wi-Fi.",
          "Tapo C610 Kit ($110 · Cód. 10141): seguimiento humano 360° en patios y parqueaderos.",
          "Kit Tuya Solar ($135): alcance nocturno de 30m + luz disuasiva 30s + voz en vivo.",
          "EZVIZ EB8 4G ($255 + IVA · Cód. 12996): portones lejanos, fincas y terrazas sin Wi-Fi.",
        ],
      },
      {
        eyebrow: "03 // APLICACIÓN EN CONJUNTOS Y EDIFICIOS",
        heading: "Por qué los conjuntos habitacionales están migrando a kits solares en zonas periféricas",
        paragraphs: [
          "En edificios de varios pisos y urbanizaciones, casi siempre las cámaras principales de la garita funcionan con cableado tradicional DVR/NVR, pero quedan 'zonas huérfanas': la esquina detrás del BBQ, el portón vehicular secundario, los parqueaderos de visitas al final del pasaje o la terraza.",
          "Cablear hasta esos puntos suele exigir asambleas de copropietarios solo por el costo de albañilería y ductería. Colocar kits solares Wi-Fi donde llega el router de conserjería —y una EZVIZ EB8 4G donde ni el router alcanza— resuelve el hueco de seguridad en una sola mañana y con factura electrónica SRI deducible para la administración del conjunto.",
        ],
      },
    ],
    keyTakeaways: [
      "Nunca instales una cámara 4G si ya tienes buen Wi-Fi en la pared (ahorras chip mensual y costo inicial); tampoco compres cámara Wi-Fi si la señal apenas llega con 1 raya al portón.",
      "Para zonas oscuras amplias hasta 30 metros, las luces de 30s del kit Tuya ($135) o la sirena + flash de la EZVIZ EB8 4G disuaden antes de que el intruso toque un vehículo.",
      "En Quito, ATOMIC realiza visita presencial de revisión técnica GRATIS para validar señal Wi-Fi/4G, horas de sol y altura de montaje antes de que compres.",
    ],
    relatedLanding: {
      label: "Ir a Landing Comercial de Cámaras Solares",
      href: "/web/camaras-solares",
      christmasLabel: "Ver Edición Especial Navidad 🎄",
      christmasHref: "/web/camaras-solares-navidad",
    },
  },
  {
    slug: "wifi-vs-4g-gps-bateria-solar",
    id: "blog-wifi-vs-4g-gps-solar",
    category: "seguridad",
    tag: "#BLOG // ENERGÍA SOLAR & CONECTIVIDAD 4G",
    badge: "Artículo Técnico Claro #2",
    readTime: "6 min",
    date: "Diciembre 2026",
    author: "Laboratorio Seguridad ATOMIC",
    authorRole: "Arquitectura Autónoma & Redes",
    image: "/images/camaras-solares/blog-solar-bateria-4g.jpg",
    title: "El Mito del 'Me Quedé Sin Luz ni Wi-Fi': Cómo Trabajan Panel Solar, Baterías 18650/6700 mAh y Red 4G + GPS",
    subtitle:
      "Todo lo que nadie explica sobre días nublados en la Sierra, consumo real nocturno y cuándo vale cada dólar pasar a conectividad 4G LTE.",
    excerpt:
      "¿Se apaga una cámara solar si llueve 3 días en Quito? ¿Cuántos megas usa un chip 4G en la EZVIZ EB8? Desmontamos mitos reales con ejemplos simples.",
    ctaText:
      "📡 ¿Dudas si una cámara solar aguanta días nublados o cómo funciona la EB8 4G sin Wi-Fi? En nuestro #BLOG explicamos sin tecnicismos cómo trabajan baterías, panel solar y GPS. 📖 Léelo completo: https://atomiccotizador.shop/web/blogs/wifi-vs-4g-gps-bateria-solar 📲 Asesoría WhatsApp: https://wa.me/593963226319 #BLOG #Camaras4G #ATOMIC",
    introParagraphs: [
      "La pregunta número uno que escuchamos en nuestra oficina del Sector El Labrador en Quito es directa: «Pero si aquí llueve tres tardes seguidas en diciembre, ¿la cámara solar se queda muerta?». Y la segunda: «Si llevo una cámara 4G a mi finca o al portón trasero del conjunto, ¿cómo sé exactamente dónde está y quién me avisa si alguien se acerca?».",
      "La respuesta técnica detrás de estas cámaras autónomas es fascinante, pero se entiende mucho mejor si la comparamos con cosas que usas todos los días.",
    ],
    sections: [
      {
        eyebrow: "01 // ENERGÍA EN DÍAS NUBLADOS",
        heading: "La cámara no funciona 'en vivo' directo del sol: vive de su batería inteligente",
        paragraphs: [
          "Mucha gente cree que al taparse el sol por una nube, la cámara se apaga al instante. Falso. La cámara realmente trabaja conectada a su batería interna recargable (por ejemplo, los 6700 mAh de la Tapo C610 o el arreglo de 4 baterías 18650 de 2600 mAh en el Kit Tuya Wi-Fi). El panel solar cumple la función de ir recargando esa reserva durante todas las horas de claridad —incluso con cielo parcialmente nublado sigue inyectando carga, aunque a menor ritmo—.",
          "Además, estas cámaras están diseñadas bajo arquitectura de bajo consumo (standby inteligente): mientras el patio está vacío descansan alertas consumiendo miliwatts mínimos, y despiertan en fracción de segundo cuando el sensor detecta movimiento humano.",
        ],
        callout: {
          title: "Por qué el Kit Tuya enciende luces 30s y la Tapo C610 filtra personas",
          everydayBridge:
            "Mantener reflectores LED encendidos 10 horas seguidas vaciaría cualquier batería pequeña en una sola noche. Encender luces intensas únicamente durante 30 segundos al detectar movimiento (Tuya $135) o activar detección de personas (Tapo C610 $110 / EZVIZ EB8) multiplica por días la autonomía real y al mismo tiempo da un susto enorme al intruso.",
        },
      },
      {
        eyebrow: "02 // WI-FI VS CHIP 4G LTE + GPS",
        heading: "Cuándo el Wi-Fi se vuelve tu cuello de botella y cómo la EZVIZ EB8 4G lo elimina",
        paragraphs: [
          "En un hogar o edificio pequeño, el router está a pocos metros. Allí Tapo Solar ($105), Tapo C610 ($110) o el Kit Tuya ($135) aprovechan tu Wi-Fi existente sin pagar una sola recarga móvil mensual.",
          "Pero basta que cruces dos paredes de hormigón armado hacia un garaje externo, o que el acceso secundario de tu urbanización quede a 90 metros de la garita, para que la señal Wi-Fi caiga al mínimo y el video se congele justo cuando necesitas descargarlo. Ahí es donde la EZVIZ EB8 4G ($255.00 + IVA · Cód. 12996) brilla: incorpora su propio módem 4G LTE con SIM de datos, carga por panel solar EZVIZ USB Tipo-C, activa sirena + luz estroboscópica ante intrusos e incluso reporta su ubicación GPS en el mapa.",
        ],
        bullets: [
          "Almacenamiento local sin renta fija: desde 128GB en MicroSD (Kit Tuya) o tarjetas en Tapo / EZVIZ para guardar clips críticos.",
          "Panel solar con cable dedicado (como el USB Tipo-C del panel EZVIZ): permite poner la cámara bajo un alero protegido y sacar el panel un metro más arriba al sol pleno.",
          "Audio bidireccional y disuasión visual: ves, escuchas y hablas en vivo o dejas actuar la sirena.",
        ],
      },
    ],
    keyTakeaways: [
      "Las baterías (6700 mAh / 4x 18650 2600 mAh) brindan el colchón nocturno y para días nublados; el panel las recupera con luz diurna.",
      "Separa el panel bajo el sol aunque la cámara quede bajo visera gracias al cable de extensión del panel solar.",
      "Elige 4G LTE (EZVIZ EB8) siempre que no tengas internet propio ni electricidad en el sitio o quieras GPS + sirena integrada.",
    ],
    relatedLanding: {
      label: "Comparar Modelos y Cotizar en Landing",
      href: "/web/camaras-solares",
      christmasLabel: "Ver Promos Navideñas 🎄",
      christmasHref: "/web/camaras-solares-navidad",
    },
  },
  {
    slug: "arquitectura-seguridad-vecinal-sin-obras",
    id: "blog-arquitectura-seguridad-vecinal",
    category: "seguridad",
    tag: "#BLOG // URBANIZACIONES & CONDOMINIOS",
    badge: "Artículo Estratégico #3",
    readTime: "6 min",
    date: "Diciembre 2026",
    author: "Consultoría B2B ATOMIC",
    authorRole: "Implementación en Conjuntos & Edificios",
    image: "/images/camaras-solares/blog-arquitectura-conjuntos.jpg",
    title: "Arquitectura Vecinal sin Romper Paredes: Cómo Armar un Anillo de Seguridad en Condominios en 48 Horas",
    subtitle:
      "El plano paso a paso por capas para cubrir entradas peatonales, parqueaderos, terrazas y portones secundarios combinando cámaras solares Wi-Fi y 4G.",
    excerpt:
      "Cómo evitar presupuestos inflados de obra civil protegiendo primero los 4 puntos ciegos clásicos de todo edificio o conjunto en Ecuador.",
    ctaText:
      "🏢 ¿Buscas blindar tu conjunto, edificio o pasaje vecinal sin romper adoquines ni pagar meses de obra civil? Armamos el plano por capas con las 4 cámaras solares ATOMIC y visita técnica GRATIS en Quito. 📖 Lee la arquitectura completa: https://atomiccotizador.shop/web/blogs/arquitectura-seguridad-vecinal-sin-obras 📲 Agenda revisión gratis: https://wa.me/593963226319 #BLOG #ConjuntosSeguros #ATOMIC",
    introParagraphs: [
      "En la mayoría de reuniones de directiva de un edificio o conjunto habitacional sucede lo mismo: todos coinciden en que hace falta reforzar tres puntos oscuros (el parqueadero trasero, el portón secundario y la puerta lateral de visitas), pero el proyecto muere cuando llega la primera cotización con rubros de zanjado, canaletas, tubería de acero, tableros eléctricos y mano de obra para 15 días.",
      "Hoy la seguridad residencial por capas combina tu sistema principal existente —si lo tienes— con nodos solares estratégicos que se instalan en horas sin alterar fachadas patrimoniales ni romper pisos.",
    ],
    sections: [
      {
        eyebrow: "01 // MAPA DE 3 ANILLOS PARA CONJUNTOS",
        heading: "La regla de oro: no pongas la misma cámara en todas partes",
        paragraphs: [
          "Capa 1 (Puntos ciegos cortos con Wi-Fi de torres o casas): Aquí trabaja la Cámara Solar Tapo ($105) mirando puertas peatonales, pasillos laterales o cuartos de gas/medidores. Es discreta, blanca y 100% inalámbrica.",
          "Capa 2 (Áreas comunes abiertas y fachadas con movimiento): Donde caminan vecinos, repartidores o autos necesitas cobertura ancha. Aquí entran el Kit Tapo C610 2K 360° ($110 · Cód. 10141) —con seguimiento humano automático y batería de 6700 mAh— y el Kit Tuya Wi-Fi PTZ ($135), que aporta 30m nocturnos, focos de 30 segundos y voz bidireccional para hablar desde conserjería.",
          "Capa 3 (Perímetro lejano, terrazas o accesos sin Internet): En el portón de emergencia, la cancha lejana o la azotea comunal donde no llega Wi-Fi, colocas una EZVIZ EB8 4G + Panel Solar ($255.00 + IVA · Cód. 12996). Su chip 4G LTE mantiene el enlace independiente incluso si alguien corta el internet de una torre.",
        ],
        callout: {
          title: "¿Por qué le encanta a comités y administraciones en Quito y Ecuador?",
          everydayBridge:
            "Porque cada cámara se factura formalmente con IVA y RUC del conjunto (SRI), no depende de pagos mensuales a centrales externas, y si algún copropietario quiere sumar su cámara individual frente a su puerta lo hace con la misma línea visual sin desordenar la fachada.",
        },
      },
      {
        eyebrow: "02 // LEVANTAMIENTO PRESENCIAL SIN COSTO EN QUITO",
        heading: "Cómo arrancamos en 3 pasos claros con ATOMIC",
        paragraphs: [
          "Paso 1: Nos compartes tu ubicación referencial y cuántas zonas deseas cubrir (casa individual, edificio o conjunto). Paso 2: Coordinamos una visita presencial GRATIS dentro de Quito (o videollamada guiada si estás en otra provincia del Ecuador) para medir alcance real de Wi-Fi, cobertura 4G e insolación solar. Paso 3: Te entregamos unidades en stock inmediato —o bajo pedido rápido según volumen— en nuestra oficina de Sector El Labrador o con técnico en campo y factura electrónica.",
        ],
      },
    ],
    keyTakeaways: [
      "Combina unidades fijas ($105) en puertas, PTZ 360° ($110–$135) en patios/fachadas y 4G + Sirena ($255+IVA) en zonas muertas sin Wi-Fi.",
      "Reduces drásticamente el presupuesto al eliminar el tendido eléctrico y de cable UTP en exteriores.",
      "Agenda tu visita técnica gratuita dentro de Quito o retira en Sector El Labrador previa cita.",
    ],
    relatedLanding: {
      label: "Ver Solución & Cotizar Para Mi Conjunto",
      href: "/web/camaras-solares",
      christmasLabel: "Campaña Seguridad Navidad 🎄",
      christmasHref: "/web/camaras-solares-navidad",
    },
  },
];

export const SOLAR_NEWSLETTER_EDITIONS: SolarNewsletterEdition[] = [
  {
    slug: "camaras-solares-autonomas",
    id: "nl-camaras-solares-autonomas",
    issueNumber: "EDICIÓN ESPECIAL #42",
    category: "seguridad",
    tag: "#NEWSLETTER // SEGURIDAD SOLAR",
    badge: "Boletín Principal • 90 seg lectura",
    readTime: "90 seg",
    subjectLine: "☀️ Sin cables de luz ni obras: 4 cámaras solares desde $105 (con opción 4G + GPS)",
    previewText:
      "Resumen ejecutivo de las 4 soluciones autónomas ATOMIC para casas, departamentos, conjuntos y zonas sin Wi-Fi en Ecuador.",
    title: "4 Cámaras Solares Autónomas sin Cableado Eléctrico (de $105 a $255 + IVA): Guía Express",
    summary:
      "Lo esencial en menos de 2 minutos: precios reales, códigos oficiales y qué modelo va en tu puerta, patio, fachada o portón sin Wi-Fi.",
    image: "/images/camaras-solares/hero-conjuntos-solar.jpg",
    tldrBullets: [
      "Tapo Solar Fija ($105): 100% inalámbrica con carga solar y visión nocturna para entradas puntuales.",
      "Tapo C610 Kit + Panel A201 ($110 · Cód. 10141): 2K 3MP, giro 360° con seguimiento de personas, 6700 mAh e IP65.",
      "Kit Wi-Fi TuyaSmart PTZ ($135): 355°/90°, 4 baterías 18650 2600 mAh, 30m nocturnos, luz 30s, audio 2 vías y SD 128GB.",
      "EZVIZ EB8 4G + Panel Solar ($255.00 + IVA · Cód. 12996): Sin Wi-Fi (Chip 4G LTE), ubicación GPS, 2K 360°, sirena + flash.",
    ],
    blocks: [
      {
        label: "01 / EL PROBLEMA REAL",
        heading: "Picar paredes cuesta más que la cámara",
        body: "Instalar cámaras tradicionales lejos del tablero eléctrico exige tubería, cables y horas de albañilería. Estas 4 líneas trabajan con panel solar y batería interna recargable.",
        practicalTranslation:
          "En español simple: atornillas, sincronizas con tu teléfono y te olvidas de enchufes o apagones.",
      },
      {
        label: "02 / DECISIÓN EN 10 SEGUNDOS",
        heading: "Wi-Fi de tu casa/garita vs Chip 4G independiente",
        body: "Si tu router llega bien hasta la pared, elige Tapo ($105 / $110) o Kit Tuya ($135). Si estás en un portón alejado, azotea o finca sin internet, exige la EZVIZ EB8 4G ($255 + IVA).",
        practicalTranslation:
          "Así nunca pagas un chip 4G donde ya tienes Wi-Fi, ni cuelgas una cámara Wi-Fi donde se va a desconectar.",
      },
      {
        label: "03 / BENEFICIO QUITO & ECUADOR",
        heading: "Visita técnica gratis en Quito y envíos nacionales SRI",
        body: "Coordinamos levantamiento sin costo en Quito Norte/Centro/Sur/Valles o pruebas en matriz Sector El Labrador. Despachos asegurados a las 24 provincias con factura electrónica.",
        practicalTranslation:
          "Validamos primero en sitio que el ángulo del sol y tu señal trabajen al 100% antes de cerrar el proyecto.",
      },
    ],
    actionLinks: {
      primaryLabel: "Abrir Landing de Compra",
      primaryHref: "/web/camaras-solares",
      secondaryLabel: "Leer Guía Profunda en Blog",
      secondaryHref: "/web/blogs/camaras-solares-conjuntos-edificios",
    },
    whatsappDispatchCopy:
      "☀️ *#NEWSLETTER ATOMIC — Vigilancia Solar Sin Cables:* Protege casas, edificios y conjuntos sin romper paredes: 1) Tapo Solar Fija *$105* | 2) Tapo C610 2K 360° (Cód.10141) *$110* | 3) Kit Wi-Fi Tuya 30m (4x18650) *$135* | 4) EZVIZ EB8 4G + GPS sin Wi-Fi (Cód.12996) *$255 + IVA*. 🔎 Ver comparativa: https://atomiccotizador.shop/web/newsletter/camaras-solares-autonomas 📍 Visita gratis dentro de Quito: https://wa.me/593963226319",
  },
  {
    slug: "wifi-vs-4g-administradores",
    id: "nl-wifi-vs-4g-administradores",
    issueNumber: "DESPACHO B2B #43",
    category: "seguridad",
    tag: "#NEWSLETTER // CONJUNTOS & EDIFICIOS",
    badge: "Alerta Administradores • 60 seg",
    readTime: "60 seg",
    subjectLine: "🏢 Checklist para Administradores: ¿Cuándo usar Wi-Fi Solar y cuándo 4G + GPS en tu conjunto?",
    previewText:
      "Evita cámaras desconectadas en portones secundarios y áreas comunales: matriz rápida de decisión para directivas de condominios.",
    title: "Despacho para Administradores: ¿Wi-Fi Solar ($105–$135) o Chip 4G + GPS ($255+IVA) en Tu Conjunto?",
    summary:
      "Criterio práctico para presidentes de condominio e instaladores: dónde rinde mejor cada cámara solar sin generar reclamos vecinales.",
    image: "/images/camaras-solares/blog-arquitectura-conjuntos.jpg",
    tldrBullets: [
      "Puerta peatonal / cuarto bombas (< 15m del router): Tapo Solar Fija ($105).",
      "Parqueaderos y patios internos con cobertura Wi-Fi: Tapo C610 360° ($110) o Tuya 30m con reflector 30s ($135).",
      "Portón secundario lejano / terraza alta / muro trasero sin Wi-Fi: EZVIZ EB8 4G + GPS + Sirena ($255 + IVA).",
    ],
    blocks: [
      {
        label: "ALERTA DE OBRA",
        heading: "El error clásico: comprar cámaras Wi-Fi para el portón del fondo",
        body: "Si tu router está en la garita de entrada y el otro portón queda a 80m con bloques de hormigón en medio, la cámara Wi-Fi perderá señal. Con la EZVIZ EB8 4G metes un chip de datos y queda independiente.",
        practicalTranslation:
          "Menos dolores de cabeza para el administrador cuando un vecino pide el video de ayer por la noche.",
      },
      {
        label: "AHORRO EN ALÍCUOTAS",
        heading: "Instalación limpia sin obra civil ni mensualidades nube",
        body: "Todas soportan memoria MicroSD local (hasta 128GB en Kit Tuya y alta capacidad en Tapo/EZVIZ) y facturación directa al RUC del edificio o conjunto.",
        practicalTranslation:
          "Pagas una sola vez por equipo y te olvidas de rentas mensuales obligatorias por cada cámara.",
      },
    ],
    actionLinks: {
      primaryLabel: "Ver Sección Conjuntos & Edificios",
      primaryHref: "/web/camaras-solares#conjuntos-edificios",
      secondaryLabel: "Leer Arquitectura Completa",
      secondaryHref: "/web/blogs/arquitectura-seguridad-vecinal-sin-obras",
    },
    whatsappDispatchCopy:
      "🏢 *#NEWSLETTER para Administradores de Conjuntos:* ¿Wi-Fi Solar ($105–$135) o EZVIZ EB8 4G LTE + GPS ($255+IVA) en portones sin internet? Descubre dónde poner cada modelo sin romper pisos y pide visita técnica GRATIS en Quito: https://atomiccotizador.shop/web/newsletter/wifi-vs-4g-administradores 📲 WhatsApp: https://wa.me/593963226319",
  },
  {
    slug: "checklist-navidad-feriados-conjuntos",
    id: "nl-navidad-feriados-seguridad",
    issueNumber: "EDICIÓN NAVIDAD #44",
    category: "seguridad",
    tag: "#NEWSLETTER // EDICIÓN NAVIDAD & FERIADOS",
    badge: "Urgente Feriados • Regala Seguridad",
    readTime: "75 seg",
    subjectLine: "🎄 Regala Seguridad Esta Navidad (y blinda casas/conjuntos para el feriado sin obras)",
    previewText:
      "Los 3 puntos vulnerables en Navidad y Fin de Año cuando casas y edificios quedan semi-vacíos — y cómo cubrirlos en 48h.",
    title: "Checklist Navidad & Feriados: Blindaje Solar Anti-Apagones en Casas y Conjuntos en 48 Horas",
    summary:
      "Desde el regalo inteligente más útil desde $105 hasta el blindaje nocturno de terrazas y parqueaderos mientras viajas en feriado.",
    image: "/images/camaras-solares/hero-navidad-solar.jpg",
    tldrBullets: [
      "Regalo práctico sin obras: Tapo Solar ($105) o Tapo C610 360° (Cód. 10141 · $110) instalables el mismo fin de semana.",
      "Disuasión activa si viajas: Kit Tuya ($135) prende reflectores por 30s al detectar pasos hasta 30m y te deja hablar en vivo.",
      "Si estás lejos de cobertura Wi-Fi: EZVIZ EB8 4G ($255+IVA) dispara sirena + luz estroboscópica y reporta GPS.",
    ],
    blocks: [
      {
        label: "PUNTO CRÍTICO DE DICIEMBRE",
        heading: "Paquetes en puerta, terrazas vacías y viajes largos",
        body: "En feriados aumentan entregas a domicilio y viviendas solas varios días. Una cámara solar con audio bidireccional te permite atender al repartidor por celular desde otra ciudad y ver todo en vivo.",
        practicalTranslation:
          "Vigilas la entrada de tu casa o conjunto desde la playa o de viaje familiar como si estuvieras ahí.",
      },
      {
        label: "DISUASIÓN REAL",
        heading: "Luces automáticas y sirena antes de lamentar pérdidas",
        body: "Las alertas push de movimiento humano evitan falsas alarmas por viento y activan luces (Tuya 30s) o sirena + estrobo (EZVIZ EB8 4G) apenas alguien pisa zona restringida.",
        practicalTranslation:
          "Un buen susto con luz y sirena vale más que un video de un ladrón encapuchado al día siguiente.",
      },
    ],
    actionLinks: {
      primaryLabel: "Abrir Landing Edición Navidad 🎄",
      primaryHref: "/web/camaras-solares-navidad",
      secondaryLabel: "Ver Versión Normal Todo el Año",
      secondaryHref: "/web/camaras-solares",
    },
    whatsappDispatchCopy:
      "🎄 *#NEWSLETTER NAVIDAD ATOMIC — Regala Seguridad Real:* Vigila casas y conjuntos mientras sales de viaje con kits 100% solares desde *$105* (Tapo Solar), *$110* (Tapo C610 360°), *$135* (Kit Tuya 30m) y *$255+IVA* (EZVIZ EB8 4G + Sirena). Ver ofertas navideñas: https://atomiccotizador.shop/web/camaras-solares-navidad 📲 Pedidos Ecuador: https://wa.me/593963226319",
  },
];

export const NEWSLETTER_EDITION_MAP: Record<string, SolarNewsletterEdition> = Object.fromEntries(
  SOLAR_NEWSLETTER_EDITIONS.map((e) => [e.slug, e])
);

export const BLOG_ARTICLE_MAP: Record<string, SolarBlogArticle> = Object.fromEntries(
  SOLAR_BLOG_ARTICLES.map((b) => [b.slug, b])
);
