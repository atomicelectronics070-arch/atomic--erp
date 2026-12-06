export interface TransformadorVariantSpec {
  sku: string;
  name: string;
  shortLabel: string;
  voltage: string;
  amperage: string;
  wattage: string;
  connector: string;
  formFactor: string;
  subFamilyId: 'plug-12v-compacto' | 'alta-potencia-12v' | 'especiales-voltaje';
  avgEcuadorPrice: number;
  pvp: number;
  image: string;
  stock: number;
  badge: string;
  applications: string[];
  description: string;
}

export const TRANSFORMADORES_CATEGORY_NAME = 'Transformadores';
export const TRANSFORMADORES_CATEGORY_SLUG = 'transformadores';

/**
 * Las 10 variantes de transformadores y fuentes más reconocidas y vendidas en Ecuador.
 * Precio final publicado: promedio real en Ecuador × 2 (con costo referencial promedio para margen).
 */
export const TRANSFORMADORES_VARIANTS: TransformadorVariantSpec[] = [
  {
    sku: 'TRF-12V-1A',
    name: 'Transformador Adaptador 12V 1A Regulado (Plug 5.5x2.1mm)',
    shortLabel: '12V 1A',
    voltage: '12V DC',
    amperage: '1A',
    wattage: '12W',
    connector: 'Plug DC 5.5x2.1mm · Enchufe plano Ecuador (NEMA 1-15P)',
    formFactor: 'Adaptador de pared compacto',
    subFamilyId: 'plug-12v-compacto',
    avgEcuadorPrice: 5.5,
    pvp: 11.0,
    image: '/images/transformadores/trf-plug-12v-1a-2a.jpg',
    stock: 40,
    badge: 'Más Rotación CCTV',
    applications: ['Cámaras CCTV individuales', 'Routers Wi-Fi pequeños', 'Decodificadores y tiras LED cortas'],
    description:
      'Adaptador regulado 12V 1A con protección contra sobrecarga y corto circuito. Estándar número 1 en Ecuador para alimentación individual de cámaras de seguridad, routers y accesorios 12V.',
  },
  {
    sku: 'TRF-12V-2A',
    name: 'Transformador Adaptador 12V 2A Regulado (Plug 5.5x2.1mm)',
    shortLabel: '12V 2A',
    voltage: '12V DC',
    amperage: '2A',
    wattage: '24W',
    connector: 'Plug DC 5.5x2.1mm · Enchufe plano Ecuador (NEMA 1-15P)',
    formFactor: 'Adaptador de pared ventilado',
    subFamilyId: 'plug-12v-compacto',
    avgEcuadorPrice: 6.5,
    pvp: 13.0,
    image: '/images/transformadores/trf-plug-12v-2a-impormel.png',
    stock: 40,
    badge: 'Top Ventas',
    applications: ['Cámaras IP y domos exteriores IR', 'Biométricos ZKTeco', 'Videoporteros y tiras LED 12V'],
    description:
      'Fuente switching 12V 2A con disipación ventilada. Ideal para cámaras exteriores nocturnas, controles biométricos de asistencia, citófonos y grabadores compactos.',
  },
  {
    sku: 'TRF-12V-3A',
    name: 'Transformador Adaptador 12V 3A Alta Estabilidad (Plug 5.5x2.1mm)',
    shortLabel: '12V 3A',
    voltage: '12V DC',
    amperage: '3A',
    wattage: '36W',
    connector: 'Plug DC 5.5x2.1mm · Enchufe Ecuador',
    formFactor: 'Adaptador reforzado en línea',
    subFamilyId: 'plug-12v-compacto',
    avgEcuadorPrice: 11.0,
    pvp: 22.0,
    image: '/images/transformadores/trf-impormel-12v-1a.png',
    stock: 25,
    badge: 'DVR / Redes',
    applications: ['DVR/NVR de 4 a 8 canales', 'Switches Ethernet y discos 3.5"', 'Controles de acceso y chapas'],
    description:
      'Transformador regulado 12V 3A de corriente estable sin caídas de voltaje. Recomendado para grabadores DVR/NVR, switches de red y sistemas que requieren 36W continuos.',
  },
  {
    sku: 'TRF-12V-5A',
    name: 'Transformador Fuente Ladrillo 12V 5A (60W) con Cable Poder',
    shortLabel: '12V 5A',
    voltage: '12V DC',
    amperage: '5A',
    wattage: '60W',
    connector: 'Plug DC 5.5x2.1mm c/ ferrita · Cable AC incluido',
    formFactor: 'Fuente tipo ladrillo desktop con filtro de ferrita',
    subFamilyId: 'alta-potencia-12v',
    avgEcuadorPrice: 13.25,
    pvp: 26.5,
    image: '/images/transformadores/trf-brick-12v-5a.jpg',
    stock: 25,
    badge: 'Kits 4–8 Cámaras',
    applications: ['Pulpo divisor 4 a 8 cámaras CCTV', 'DVR/NVR multipuerto', 'Tiras LED 5050 y monitores 12V'],
    description:
      'Fuente tipo ladrillo de 12V 5A (60W reales) con núcleo de ferrita anti-interferencia de video y LED indicador. Permite alimentar múltiples cámaras con cable pulpo o DVRs exigentes.',
  },
  {
    sku: 'TRF-12V-10A',
    name: 'Transformador Fuente Metálica Switching 12V 10A (120W)',
    shortLabel: '12V 10A',
    voltage: '12V DC',
    amperage: '10A',
    wattage: '120W',
    connector: 'Bornera de tornillos (L, N, GND, -V, +V) · Ajuste VO',
    formFactor: 'Chasis metálico perforado tipo MeanWell',
    subFamilyId: 'alta-potencia-12v',
    avgEcuadorPrice: 14.25,
    pvp: 28.5,
    image: '/images/transformadores/trf-metal-switching.jpg',
    stock: 20,
    badge: 'Uso Profesional',
    applications: ['Bancos de 8 a 12 cámaras CCTV', 'Chapas electromagnéticas y accesos', 'Iluminación LED arquitectónica'],
    description:
      'Fuente switching industrial en chasis de aluminio perforado de 12V 10A (120W) con regulación de voltaje fino y protección contra corto circuito y picos.',
  },
  {
    sku: 'TRF-12V-20A',
    name: 'Transformador Fuente Metálica Switching 12V 20A (240W)',
    shortLabel: '12V 20A',
    voltage: '12V DC',
    amperage: '20A',
    wattage: '240W',
    connector: 'Bornera industrial doble salida (L, N, GND, COM, +V)',
    formFactor: 'Chasis metálico industrial de alta potencia',
    subFamilyId: 'alta-potencia-12v',
    avgEcuadorPrice: 18.9,
    pvp: 37.8,
    image: '/images/transformadores/trf-metal-switching.jpg',
    stock: 15,
    badge: 'Alta Capacidad 240W',
    applications: ['Instalaciones de hasta 16 cámaras', 'Letreros publicitarios e iluminación LED', 'Proyectos industriales 12V'],
    description:
      'Transformador fuente regulada metálica de alta capacidad 12V 20A (240W). Entregas múltiples canales +V/-V estables para proyectos grandes de CCTV, cartelería LED y automatización.',
  },
  {
    sku: 'TRF-5V-2A',
    name: 'Transformador Adaptador 5V 2A Regulado (TV Box / Mini Cámaras)',
    shortLabel: '5V 2A',
    voltage: '5V DC',
    amperage: '2A',
    wattage: '10W',
    connector: 'Plug DC / Alimentación 5V estándar Ecuador',
    formFactor: 'Adaptador compacto de pared',
    subFamilyId: 'especiales-voltaje',
    avgEcuadorPrice: 6.25,
    pvp: 12.5,
    image: '/images/transformadores/trf-plug-12v-1a-2a.jpg',
    stock: 30,
    badge: 'TV Box & IoT',
    applications: ['TV Box Android y repetidores', 'Mini cámaras Wi-Fi e IoT', 'Hubs Smart Home y placas Arduino'],
    description:
      'Transformador regulado de 5V 2A diseñado para operación continua 24/7 sin calentamiento en cajas TV Box, sensores domóticos, mini cámaras y periféricos de red.',
  },
  {
    sku: 'TRF-9V-1A',
    name: 'Transformador Adaptador 9V 1A Regulado (Balanzas / Routers / Audio)',
    shortLabel: '9V 1A',
    voltage: '9V DC',
    amperage: '1A',
    wattage: '9W',
    connector: 'Plug DC 5.5x2.1mm · Centro Positivo',
    formFactor: 'Adaptador regulado compacto',
    subFamilyId: 'especiales-voltaje',
    avgEcuadorPrice: 6.25,
    pvp: 12.5,
    image: '/images/transformadores/trf-impormel-12v-1a.png',
    stock: 25,
    badge: 'Balanzas & Audio',
    applications: ['Balanzas digitales comerciales', 'Routers y teléfonos IP', 'Teclados musicales e instrumentación'],
    description:
      'Fuente regulada de 9V 1A de alta demanda en comercios ecuatorianos para balanzas electrónicas, routers clásicos, equipos de audio y telefonía fija.',
  },
  {
    sku: 'TRF-24V-2A',
    name: 'Transformador Fuente Regulada 24V 2A DC (POS / Automatización / LED)',
    shortLabel: '24V 2A DC',
    voltage: '24V DC',
    amperage: '2A',
    wattage: '48W',
    connector: 'Plug DC con filtro ferrita + cable poder AC',
    formFactor: 'Fuente ladrillo 48W regulada',
    subFamilyId: 'especiales-voltaje',
    avgEcuadorPrice: 12.5,
    pvp: 25.0,
    image: '/images/transformadores/trf-brick-12v-5a.jpg',
    stock: 20,
    badge: 'Impresoras & 24V',
    applications: ['Impresoras térmicas de tickets POS 24V', 'Tiras LED 24V de larga tirada', 'Motores y electroválvulas 24VDC'],
    description:
      'Fuente switching regulada 24V 2A DC (48W) esencial para puntos de venta con impresoras térmicas de 80mm, automatización industrial y luminarias 24V.',
  },
  {
    sku: 'TRF-165VAC-40VA',
    name: 'Transformador Eléctrico 16.5V AC 40VA para Alarmas y Centrales',
    shortLabel: '16.5V AC 40VA',
    voltage: '16.5V AC',
    amperage: '2.4A AC (40VA)',
    wattage: '40VA',
    connector: '3 Borneras de tornillo + pestaña montaje a pared',
    formFactor: 'Transformador enchufable Clase 2 (NEMA Ecuador)',
    subFamilyId: 'especiales-voltaje',
    avgEcuadorPrice: 18.5,
    pvp: 37.0,
    image: '/images/transformadores/trf-ac-alarm-165v.jpg',
    stock: 20,
    badge: 'Alarmas Paradox / DSC',
    applications: ['Centrales de alarma DSC, Paradox y Honeywell', 'Cerraduras y chapas eléctricas AC', 'Timbres e intercomunicadores'],
    description:
      'Transformador Clase 2 de corriente alterna 16.5V AC 40VA con borne central de tierra y orejeta metálica de fijación. Repuesto oficial para centrales de alarma cableadas.',
  },
];
