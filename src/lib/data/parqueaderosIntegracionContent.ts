export interface ParkingHeroSlide {
  id: string;
  src: string;
  badge: string;
  title: string;
  subtitle: string;
  highlights: string[];
}

export interface CredentialTechnology {
  id: string;
  name: string;
  protocol: string;
  readRange: string;
  speedMs: string;
  idealFor: string;
  securityLevel: "Alta · Cifrada" | "Máxima · Biométrica" | "Flexible · Visitantes";
  technicalDetail: string;
  practicalExample: string;
}

export interface TotemSpecConfig {
  id: string;
  type: string;
  heights: string;
  chassis: string;
  modules: string[];
  application: string;
}

export interface ArchitectureLayer {
  code: string;
  layer: string;
  protocols: string;
  components: string;
  engineeringNote: string;
}

export interface LinkedBarrierRef {
  sku: string;
  name: string;
  brand: string;
  arm: string;
  speed: string;
  priceRef: string;
}

export const PARQUEADEROS_IMAGES: ParkingHeroSlide[] = [
  {
    id: "automatizacion-integral",
    src: "/images/parqueaderos/01-automatizacion-parqueaderos.jpg",
    badge: "AUTOMATIZACIÓN DE CARRILES",
    title: "Control Automático de Acceso, Flujo Doble & Monitoreo Real",
    subtitle:
      "Diseño integral de carriles de entrada/salida con barreras Brushless de 1.5s–3s, sensores anti-aplastamiento y analítica en vivo de ocupación.",
    highlights: [
      "Control de acceso automático vehicular",
      "Monitoreo e inventario de puestos en tiempo real",
      "Eliminación de colas y cuellos de botella en hora pico",
    ],
  },
  {
    id: "totems-a-medida",
    src: "/images/parqueaderos/02-totems-a-medida.jpg",
    badge: "ELABORACIÓN DE TÓTEMS A MEDIDA",
    title: "Tótems Estructurales Personalizados Multimedida (Autos, SUVs & Camiones)",
    subtitle:
      "Fabricación de columnas y tótems de diferentes alturas y geometrías que integran múltiples tecnologías de validación en un solo punto.",
    highlights: [
      "Valida QR dinámico, lectura facial, TAGs UHF y tarjetas RFID",
      "Soporta lectura de palma/manos, huella y aplicativo móvil",
      "Versiones mono-altura (automóviles) y doble altura (flotas pesadas)",
    ],
  },
  {
    id: "asesoramiento-gestion",
    src: "/images/parqueaderos/03-asesoramiento-app-gestion.jpg",
    badge: "SOFTWARE, APP MÓVIL & GESTIÓN",
    title: "Asesoramiento para Gestión Inteligente de Parqueaderos",
    subtitle:
      "Unifica cámaras LPR, paneles indicadores P de plazas libres, aplicativo móvil para residentes/conductores y software de cobro con facturación SRI.",
    highlights: [
      "Control y pases invitados desde aplicativo móvil",
      "Sistemas de gestión en la nube + lista blanca offline ante caídas de red",
      "Tarifario automático, auditoría por turnos e integración con barreras",
    ],
  },
];

export const PARKING_CREDENTIALS_MATRIX: CredentialTechnology[] = [
  {
    id: "lpr-anpr",
    name: "Cámaras LPR / ANPR (Lectura de Placas)",
    protocol: "RTSP / ISAPI / TCP-IP / Trigger Relé + Lista Blanca Offline",
    readRange: "3.0 a 8.0 metros",
    speedMs: "< 300 ms",
    idealFor: "Edificios corporativos, centros comerciales y urbanizaciones de alto flujo",
    securityLevel: "Alta · Cifrada",
    technicalDetail:
      "Sensor Global Shutter con iluminación IR pulsada (850nm) para neutralizar faros nocturnos. Requiere ángulo horizontal <= 30° y vertical 15°–20° para mantener precisión >= 98% en reconocimiento óptico OCR en el borde (Edge).",
    practicalExample:
      "El residente llega en su vehículo y la barrera se abre automáticamente sin bajar la ventana ni sacar tarjeta, incluso bajo lluvia nocturna.",
  },
  {
    id: "uhf-tag",
    name: "TAG Vehicular UHF Largo Alcance",
    protocol: "ISO 18000-6C (EPC Gen2) · Banda 860–960 MHz · Wiegand 26/34 o OSDP RS-485",
    readRange: "5.0 a 12.0 metros",
    speedMs: "< 150 ms",
    idealFor: "Condominios residenciales, flotas corporativas y parques logísticos",
    securityLevel: "Alta · Cifrada",
    technicalDetail:
      "Sticker pasivo tamper-evident adherido al parabrisas (se inutiliza si intentan despegarlo) o tag plástico en faro. Puede combinarse en doble factor (TAG + LPR) para anti-passback estricto.",
    practicalExample:
      "Lectura manos libres a distancia antes de llegar a la pluma: mientras el auto avanza por el carril, el brazo ya está subiendo.",
  },
  {
    id: "qr-dinamico",
    name: "Código QR Encriptado (Visitantes & Cobro)",
    protocol: "JWT firmado / TTL temporal + Escáner óptico 2D en Tótem",
    readRange: "5 a 25 cm (ventanilla)",
    speedMs: "< 250 ms",
    idealFor: "Visitantes temporales, parqueaderos públicos tarifados, Airbnb y validación de locales",
    securityLevel: "Flexible · Visitantes",
    technicalDetail:
      "Generación de tokens dinámicos de un solo uso con expiración controlada o impresión térmica en tótem de entrada. Al validarse en la garita o caja de pago, habilita una ventana de gracia de 15 min para salir.",
    practicalExample:
      "Un residente envía un pase QR por WhatsApp a su visita desde la App; el invitado escanea la pantalla del celular frente al tótem y entra sin interrumpir al guardia.",
  },
  {
    id: "facial-visible",
    name: "Lectura Facial Luz Visible (Anti-Spoofing)",
    protocol: "TCP/IP / Wi-Fi / Wiegand / OSDP + Cámara Dual IR",
    readRange: "0.3 a 1.5 metros",
    speedMs: "< 350 ms",
    idealFor: "Accesos mixtos de choferes/conductores, exclusas peatonales y zonas VIP",
    securityLevel: "Máxima · Biométrica",
    technicalDetail:
      "Detección de rostro vivo 3D que bloquea fotos o videos de celular. Almacenamiento cifrado local para 3,000+ rostros sin depender del internet.",
    practicalExample:
      "Evita el préstamo de tarjetas o llaves entre empleados o choferes: solo el rostro autorizado acciona el tótem de salida.",
  },
  {
    id: "palma-mano",
    name: "Lectura de Palma / Venas de la Mano & Huella",
    protocol: "Óptico Infrarrojo Near-IR / Capacitivo + RS-485 OSDP",
    readRange: "Contacto (huella) / 10–25 cm Touchless (palma)",
    speedMs: "< 400 ms",
    idealFor: "Bodegas industriales, flotas de transporte y garitas sin contacto físico",
    securityLevel: "Máxima · Biométrica",
    technicalDetail:
      "La biometría vascular de palma escanea el patrón único de venas subcutáneas imposible de falsificar o desgastar por trabajo manual (ideal donde la huella dactilar falla por grasa o polvo).",
    practicalExample:
      "Incluso con manos ligeramente húmedas o sucias en patios de carga, el operador acerca su palma al tótem sin tocar superficies y registra su ingreso.",
  },
  {
    id: "tarjetas-rfid",
    name: "Tarjetas RFID MIFARE 13.56 MHz / EM 125 kHz",
    protocol: "ISO 14443A MIFARE DESFire EV2 / Wiegand / OSDP",
    readRange: "3 a 10 cm",
    speedMs: "< 100 ms",
    idealFor: "Oficinas corporativas, universidades, clubes y reposición inmediata",
    securityLevel: "Alta · Cifrada",
    technicalDetail:
      "Lectura robusta y económica integrable con credenciales de ascensor y puertas peatonales del mismo edificio para operar con una sola tarjeta unificada.",
    practicalExample:
      "El mismo carné del colaborador abre la puerta del hall, habilita su piso en el ascensor y levanta la barrera vehicular del subsuelo.",
  },
  {
    id: "app-movil",
    name: "Aplicativo Móvil & Apertura Cloud / BLE",
    protocol: "HTTPS / MQTT / Bluetooth Low Energy + Control de Cuotas",
    readRange: "Inmediata Bluetooth (5m) o Remota Internet",
    speedMs: "< 500 ms",
    idealFor: "Administración inteligente, pago sin efectivo, reservas y telemetría móvil",
    securityLevel: "Alta · Cifrada",
    technicalDetail:
      "Permite gestionar vehículos por departamento (regla de cupos ocupados), abrir barreras con auditoría de usuario, pagar fracciones de parqueo y recibir alertas de tiempo.",
    practicalExample:
      "Desde el teléfono ves si tu puesto está libre, pagas el ticket antes de bajar al subsuelo o autorizas un taxi de carga sin bajar a garita.",
  },
];

export const TOTEM_CUSTOM_SPECS: TotemSpecConfig[] = [
  {
    id: "totem-auto-compacto",
    type: "Tótem Mono-Altura (Vehículos Livianos)",
    heights: "1.15 m – 1.25 m (Altura ergonométrica ventana Sedán/SUV)",
    chassis: "Acero galvanizado 2.0 mm · Pintura electrostática poliéster UV · IP65 exterior",
    modules: [
      "Lector Facial + QR 2D + Tarjeta RFID MIFARE",
      "Intercomunicador IP SIP / Citofonía directa a garita",
      "Iluminación LED indicadora de carril (Rojo/Verde)",
    ],
    application: "Condominios residenciales, edificios de departamentos, clínicas y parqueaderos de oficinas.",
  },
  {
    id: "totem-doble-altura",
    type: "Tótem Doble Altura Gooseneck (Autos + Camiones)",
    heights: "Inferior 1.15 m (Autos) + Superior 2.15 m (Camiones / Furgonetas / Buses)",
    chassis: "Columna estructural reforzada con viseras antireflejo IP65 + protección IK10",
    modules: [
      "Doble módulo de validación sincronizado (Palma/Huella + Facial + QR/RFID)",
      "Doble frente de citofonía y cámara de rostro conductor",
      "Base empernada con ducto interno blindado para 110V/24V + UTP + RS-485",
    ],
    application: "Centros logísticos, bodegas industriales, mercados mayoristas y garitas mixtas de carga.",
  },
  {
    id: "totem-tarifado-p",
    type: "Tótem Kiosco Inteligente + Display 'P' & Pago",
    heights: "1.45 m – 1.65 m con cámara LPR superior o poste auxiliar",
    chassis: "Gabinete arquitectónico modular con panel de plazas libres LED P",
    modules: [
      "Dispensador térmico de tickets QR / Lector de validación y prepago",
      "Display informativo LCD/LED con tarifa, bienvenida y conteo de puestos",
      "Integración directa con software administrativo, POS y facturación electrónica SRI",
    ],
    application: "Parqueaderos públicos tarifados, centros comerciales, hospitales y aeropuertos.",
  },
];

export const PARKING_ARCHITECTURE_LAYERS: ArchitectureLayer[] = [
  {
    code: "CAPA 01 // VÍA & SEGURIDAD FÍSICA",
    layer: "Barreras Brushless + Lazos / Radar + Fotocélulas",
    protocols: "Relé Seco NA/NC · Lazo Inductivo 24V · Radar 77–79 GHz",
    components: "Barreras 1.5s–3.0s (Ditec, ZKTeco, Hikvision, Highteck), brazo fijo o articulado para subsuelos bajos (2.1m).",
    engineeringNote:
      "Regla de oro de seguridad: nunca depender de un solo sensor. Se combina radar anti-aplastamiento o lazo magnético bajo pluma + fotocélula infrarroja para impedir cierre sobre motos o vehículos.",
  },
  {
    code: "CAPA 02 // IDENTIFICACIÓN & TÓTEMS A MEDIDA",
    layer: "Tótems Fabricados a Medida + Validación Multimodal",
    protocols: "OSDP cifrado (RS-485 1,200m) / Wiegand 26-34 / RTSP ISAPI",
    components: "Lectores QR 2D, Facial Luz Visible, Palma/Huella, TAG UHF parabrisas, MIFARE 13.56MHz y cámaras LPR 4MP.",
    engineeringNote:
      "Los tótems se dimensionan según el radio de giro de la isla de hormigón (mín. 0.45 m de retranqueo al bordillo) y altura del conductor, evitando colisiones con retrovisores.",
  },
  {
    code: "CAPA 03 // CONTROL DE CARRIL & FAIL-SAFE",
    layer: "Controladora Edge + Respaldo Energético UPS / Breaker Independiente",
    protocols: "TCP/IP Local + Whitelist en Memoria Flash (Auto-Sync)",
    components: "Controladores multi-puerta/carril (Hikvision DS-K2804 / ZKTeco InBio), circuito eléctrico independiente + respaldo LiFePO4.",
    engineeringNote:
      "Cero caídas ante fallos de internet: la controladora almacena listas blancas localmente y sigue operando normalmente. Se deriva breaker exclusivo (nunca compartido con ascensores).",
  },
  {
    code: "CAPA 04 // SOFTWARE, PGS & MONETIZACIÓN CLOUD",
    layer: "Gestión de Plazas, App Móvil, Analítica & Facturación SRI",
    protocols: "HTTPS REST / MQTT Webhooks · PGS Ultrasónico RS-485 · SRI Ecuador",
    components: "Sensores ultrasónicos por puesto (LED Verde/Rojo/Azul EV), paneles LED de aforo, app para propietarios/visitantes y cobro por fracción/hora.",
    engineeringNote:
      "En edificios residenciales gestiona cupos por departamento (si tienen 2 autos y 1 puesto, bloquea el ingreso del 2do hasta que salga el 1ro); en parqueaderos comerciales automatiza caja y cuadre diario.",
  },
];

export const LINKED_BARRIERS_SUMMARY: LinkedBarrierRef[] = [
  {
    sku: "Highteck S4A-BG005D",
    name: "Barrera Automática 3m Fija / 3–6m Retráctil con LED",
    brand: "Highteck",
    arm: "3.0 m fijo o 3–6 m",
    speed: "3 – 6 seg",
    priceRef: "$420 – $510 + IVA",
  },
  {
    sku: "Hikvision DS-TMG300",
    name: "Barrera Brushless Retráctil 2–4m (2.5M ciclos)",
    brand: "Hikvision",
    arm: "2.0 – 4.0 m",
    speed: "3 – 6 seg",
    priceRef: "$490 + IVA ($563.50 inc. IVA)",
  },
  {
    sku: "ZKTeco BG1030 / BG1045",
    name: "Barrera Ultra Rápida 24V DC Brushless (3M ciclos)",
    brand: "ZKTeco",
    arm: "3.0 m o 4.5 m",
    speed: "1.5 s – 2.5 s",
    priceRef: "$679 – $689 + IVA",
  },
  {
    sku: "Ditec QIK 3.7M / 6M",
    name: "Barrera Italiana Alto Tráfico Continuo (+1.5M maniobras)",
    brand: "Ditec Italia",
    arm: "3.7 m – 6.0 m",
    speed: "2.0 s – 4.0 s",
    priceRef: "$1,263 + IVA",
  },
];

export const PARQUEADEROS_PRODUCT_DEFAULTS = {
  dbId: "cmxspwh6k00013od1imexlrhb",
  sku: "ASESORIA-PARQUEADEROS-INT",
  name: "Asesoría para Integración de Parqueaderos Inteligentes (Tótems a Medida • QR / Facial / Tag UHF / LPR / App)",
  price: 65,
  compareAtPrice: 120,
  categoryId: "cmx3cgnzy000wm9k7x77v4161", // Barreras Vehiculares
  specSheetUrl: "/web/asesoria-parqueaderos",
  images: [
    "/images/parqueaderos/01-automatizacion-parqueaderos.jpg",
    "/images/parqueaderos/02-totems-a-medida.jpg",
    "/images/parqueaderos/03-asesoramiento-app-gestion.jpg",
  ],
};
