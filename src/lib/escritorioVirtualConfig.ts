export interface MasterBusinessLine {
  code: string;
  title: string;
  shortTitle: string;
  advisor: string;
  contact: string;
  conditions: string;
  dbCategories: string[];
}

export const MASTER_BUSINESS_LINES: MasterBusinessLine[] = [
  {
    code: '01_Control_Vehicular_y_Accesos',
    title: '01. Control Vehicular, Cerraduras y Accesos',
    shortTitle: 'Control Vehicular & Accesos',
    advisor: 'Andrés Rosales (Closer Senior B2B)',
    contact: 'WhatsApp Interno (Andrés)',
    conditions:
      'Enfoque B2B, conjuntos residenciales, colegios y parqueaderos. Cierre telefónico directo; cotizar instalación aparte según visita técnica.',
    dbCategories: [
      'Control de Acceso',
      'Cerraduras Inteligentes',
      'Chapas, Manijas y Barras Antipánico',
      'Barreras Vehiculares',
      'Motores de Portón y Garaje',
      'Torniquetes y Control Peatonal',
      'Transformadores',
    ],
  },
  {
    code: '02_Biometricos_y_Videoporteros',
    title: '02. Biométricos, Videoporteros y Citofonía',
    shortTitle: 'Biométricos & Videoporteros',
    advisor: 'Asesor Corporativo TI',
    contact: '099 976 1626',
    conditions:
      'ZKTeco, controles con tarjeta, videoporteros IP, kits y edificios. Verificar compatibilidad eléctrica de chapa antes de cerrar.',
    dbCategories: [
      'Control de Acceso',
      'Videoporteros y Video Botoneras',
      'Kits de Videoportero',
      'Porteros de Audio y Citofonía',
    ],
  },
  {
    code: '03_Camaras_y_Alarmas',
    title: '03. Cámaras de Seguridad, Kits y Alarmas',
    shortTitle: 'Cámaras & Alarmas',
    advisor: 'Asesor Marketplace',
    contact: '093 942 2033',
    conditions:
      'IMOU, EZVIZ, kits NVR IP66 y alarmas. Confirmar disco duro incluido o adicional antes de facturar.',
    dbCategories: ['Cámaras de Seguridad', 'Accesorios CCTV y Soportes', 'Alarmas', 'Transformadores'],
  },
  {
    code: '04_Celulares_y_Tablets',
    title: '04. Celulares, Tablets y Movilidad',
    shortTitle: 'Celulares & Tablets',
    advisor: 'Equipo Cell',
    contact: 'WhatsApp Interno (Cell)',
    conditions:
      'Samsung Galaxy, iPhone Open Box, iPads y accesorios móviles. Validar color, capacidad y stock el mismo día antes de cobrar reserva.',
    dbCategories: [
      'Celulares y Tablets',
      'Celulares Tablets y Computacion',
      'Accesorios Celulares',
      'Celulares',
      'Tablets',
      'Telefonía LC',
      'Cases',
    ],
  },
  {
    code: '05_Gaming_Consolas_y_Computo',
    title: '05. Gaming, Consolas, Laptops y Cómputo',
    shortTitle: 'Gaming, Consolas & Cómputo',
    advisor: 'Esteban Miranda',
    contact: '099 048 1675',
    conditions:
      'PS5, mandos, laptops, monitores, PC gamer y periféricos. Confirmar versión (Digital/Disco/RAM/SSD) al confirmar orden.',
    dbCategories: [
      'Gaming & Consolas',
      'Consolas de Video Juegos',
      'Controles de Videojuegos',
      'Mandos para Consolas',
      'Computadores',
      'Laptops',
      'Monitores',
      'Proyectores',
      'Impresoras',
      'Tintas y Toners',
      'Accesorios Computadoras',
      'Discos Duros',
      'Memorias RAM',
      'Motherboards',
      'Procesadores',
      'Tarjetas de Video',
      'Fuentes de Poder',
      'Componentes de PC',
    ],
  },
  {
    code: '06_Hogar_Linea_Blanca_y_Acabados',
    title: '06. Hogar, Línea Blanca, Encimeras y Acabados',
    shortTitle: 'Hogar & Línea Blanca',
    advisor: 'Isabel Reyes (M.R)',
    contact: 'WhatsApp Interno (M.R)',
    conditions:
      'Envío GRATIS en Quito en línea de encimeras/hornos seleccionados. Acabados tipo mármol cotizar por plancha + flete según sector.',
    dbCategories: [
      'Línea Blanca / Electrodomésticos',
      'Cocina y Extracción',
      'Campanas Extractoras',
      'ACABADOS TIPO MÁRMOL',
      'Calefactores de Ambiente',
      'Tratamiento de Agua',
      'MT-Hogar',
      'Televisores',
      'Iluminacion',
    ],
  },
  {
    code: '07_Domotica_y_Tecnologia_Residencial',
    title: '07. Domótica y Tecnología Residencial',
    shortTitle: 'Domótica & Residencial',
    advisor: 'Equipo ATOMIC & Stefy Álvarez',
    contact: 'Coordinación Cristina 098 031 9050',
    conditions:
      'Catálogo amplio residencial inteligente, switches WiFi, automatización hogar. Ideal para combos hogar + instalación.',
    dbCategories: ['TECNOLOGIA RESIDENCIAL', 'Domótica', 'Automatización Inteligente'],
  },
  {
    code: '08_Energia_UPS_y_Movilidad_EV',
    title: '08. Energía Crítica, UPS, Solar y Movilidad EV',
    shortTitle: 'Energía Crítica & EV',
    advisor: 'Samanta Mora',
    contact: 'WhatsApp Interno (Samanta)',
    conditions:
      'Prioridad cierre rápido para generadores, Anker Solix, UPS y paneles solares. Validar amperaje y horas de respaldo con el cliente.',
    dbCategories: [
      'UPS y Energía',
      'UPS y Reguladores',
      'Generadores Eléctricos & Baterías Portátiles',
      'Paneles Solares',
      'Movilidad Eléctrica & Cargadores EV',
    ],
  },
  {
    code: '09_Software_Redes_y_Bots',
    title: '09. Software, Redes, Telecomunicaciones y Bots',
    shortTitle: 'Software, Redes & Bots',
    advisor: 'Kevin Estiben Barrera',
    contact: '099 504 5281',
    conditions:
      'Softres ERP, desarrollo web, bots CRM, antenas, routers y redes. Toda cotización de desarrollo lleva alcance cerrado por escrito.',
    dbCategories: [
      'Desarrollo de Bots Automáticos',
      'Software',
      'Sistemas Informáticos a Medida',
      'Redes y Telecomunicaciones',
      'Redes',
      'Networking y Redes',
      'Antenas',
      'Servicios',
      'Mantenimiento',
    ],
  },
  {
    code: '10_Electronica_Repuestos_y_Audio_Mayorista',
    title: '10. Electrónica, Repuestos Laptop y Audio Mayorista',
    shortTitle: 'Repuestos, Electrónica & Audio',
    advisor: 'Alex (Prospección B2B Directa)',
    contact: 'WhatsApp Interno (Alex)',
    conditions:
      'Repuestos de laptop, baterías, pantallas, componentes electrónicos, soldadura y audio. Condiciones mayoristas desde 6+ unidades bajo aprobación.',
    dbCategories: [
      'Repuestos de Laptop',
      'Repuestos Laptops',
      'Componentes Electrónicos',
      'Sensores y Módulos',
      'Microcontroladores y Placas',
      'Herramientas y Soldadura',
      'Electrónica',
      'Audio y Sonido',
      'Audio y Video',
      'Audífonos y Parlantes',
      'Cables',
    ],
  },
  {
    code: '11_Negocios_Retail_e_Industrial',
    title: '11. Negocios, Retail, Balanzas e Industrial',
    shortTitle: 'Retail, Balanzas & Industrial',
    advisor: 'María Cristina Rivera (Coordinación B2B)',
    contact: '098 031 9050',
    conditions:
      'Maquinaria de construcción, balanzas comerciales, equipos industriales. Requiere aprobación de despacho y tiempo de entrega.',
    dbCategories: [
      'Maquinaria de Construcción',
      'Electronica para Negocios Movilidad y Deportes',
      'Industrial',
      'Balanzas para Retail',
      'Balanzas Digitales',
    ],
  },
  {
    code: '12_Accesorios_Varios_y_Catalogo_General',
    title: '12. Accesorios Varios y Catálogo General',
    shortTitle: 'Accesorios & Varios',
    advisor: 'Equipo Multilínea ATOMIC',
    contact: 'Coordinación Cristina 098 031 9050',
    conditions:
      'Artículos complementarios para venta cruzada (upsell) con 20% comisión base sobre utilidad neta según política vigente.',
    dbCategories: ['Accesorios y Varios', 'Cables', 'Sin Categoría'],
  },
];

function normalizeKey(value: string): string {
  return (value || '')
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, ' ');
}

const DB_CAT_TO_MASTER = new Map<string, MasterBusinessLine>();
for (const line of MASTER_BUSINESS_LINES) {
  for (const c of line.dbCategories) {
    DB_CAT_TO_MASTER.set(normalizeKey(c), line);
  }
}

export function resolveMasterLineForCategory(categoryName: string | null | undefined): MasterBusinessLine {
  const key = normalizeKey(categoryName || '');
  return DB_CAT_TO_MASTER.get(key) || MASTER_BUSINESS_LINES[MASTER_BUSINESS_LINES.length - 1];
}

const INVALID_IMAGE_TOKENS = [
  'tms_logow',
  'giphy.gif',
  's.w.org/images/core/emoji',
  'placetopay',
  'servientrega',
  '/marcas/',
  'cropped-favicon',
  'pago-seguro',
  'hubfunciones',
];

export function cleanProductImages(rawImages: unknown): string[] {
  if (!rawImages) return [];
  let candidates: string[] = [];

  if (Array.isArray(rawImages)) {
    candidates = rawImages.map((x) => String(x || ''));
  } else if (typeof rawImages === 'string') {
    const trimmed = rawImages.trim();
    if (trimmed.startsWith('[')) {
      try {
        const parsed = JSON.parse(trimmed);
        if (Array.isArray(parsed)) {
          candidates = parsed.map((x) => String(x || ''));
        }
      } catch {
        candidates = [];
      }
    }
    if (candidates.length === 0) {
      candidates = trimmed
        .split(/[,;\n]+/)
        .map((s) => s.trim())
        .filter(Boolean);
    }
  }

  const seen = new Set<string>();
  const out: string[] = [];
  for (const raw of candidates) {
    const u = raw.trim().replace(/^["']|["']$/g, '');
    if (!u || (!u.startsWith('http://') && !u.startsWith('https://'))) continue;
    const low = u.toLowerCase();
    if (INVALID_IMAGE_TOKENS.some((t) => low.includes(t))) continue;
    if (low.replace(/\/+$/, '').endsWith('sp-ao.shortpixel.ai/client/to_webp')) continue;
    if (!seen.has(u)) {
      seen.add(u);
      out.push(u);
    }
  }
  return out;
}

export function stripHtmlSpecs(raw: string | null | undefined, maxLen = 360): string {
  if (!raw) return '';
  let text = String(raw)
    .replace(/<br\s*\/?>/gi, ' | ')
    .replace(/<\/(p|li|tr|div|h[1-6])>/gi, ' | ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/\s*\|\s*(\|\s*)+/g, ' | ')
    .replace(/\s+/g, ' ')
    .replace(/^[\s|]+|[\s|]+$/g, '');

  if (text.length > maxLen) {
    text = text.slice(0, maxLen - 3).trimEnd() + '...';
  }
  return text;
}

const PRIVILEGED_ROLES = new Set([
  'ADMIN',
  'SUPER_ADMIN',
  'COORDINATOR',
  'COORD_ASSISTANT',
  'MANAGEMENT',
  'SUPERVISOR',
  'EDICION',
]);

export function hasFullCatalogAndCostAccess(
  user?: { role?: string | null; email?: string | null; name?: string | null } | null
): boolean {
  if (!user) return false;
  const roles = String(user.role || '')
    .split(',')
    .map((r) => r.trim().toUpperCase())
    .filter(Boolean);

  if (roles.some((r) => PRIVILEGED_ROLES.has(r) || r.includes('COORDINATOR') || r.includes('ADMIN'))) {
    return true;
  }

  const email = String(user.email || '').toLowerCase();
  const name = String(user.name || '').toLowerCase();
  return (
    email.includes('stefy') ||
    name.includes('stefy') ||
    email.includes('edicion') ||
    email.includes('crisrivera') ||
    email.includes('coordinacion') ||
    email.includes('cordinacion') ||
    email.includes('supervision') ||
    email.includes('juanguzman') ||
    email.includes('atomic@industrias')
  );
}

export function resolveAssignedMasterLineForUser(
  user?: { role?: string | null; email?: string | null; name?: string | null } | null
): MasterBusinessLine | null {
  if (!user) return null;
  const hay = `${user.name || ''} ${user.email || ''}`.toLowerCase();

  const findByPrefix = (prefix: string) =>
    MASTER_BUSINESS_LINES.find((l) => l.code.startsWith(prefix)) || null;

  if (hay.includes('andres') || hay.includes('rosales')) return findByPrefix('01_');
  if (hay.includes('1626') || hay.includes('corporativo') || hay.includes('biometrico')) return findByPrefix('02_');
  if (hay.includes('2033') || hay.includes('marketplace')) return findByPrefix('03_');
  if (hay.includes('cell') || hay.includes('celular')) return findByPrefix('04_');
  if (hay.includes('esteban') || hay.includes('miranda') || hay.includes('patricio')) return findByPrefix('05_');
  if (hay.includes('isabel') || hay.includes('reyes')) return findByPrefix('06_');
  if (hay.includes('stefy') || hay.includes('edicion')) return findByPrefix('07_');
  if (hay.includes('samanta')) return findByPrefix('08_');
  if (hay.includes('kevin') || hay.includes('barrera') || hay.includes('soft') || hay.includes('desarrollo'))
    return findByPrefix('09_');
  if (hay.includes('alex') || hay.includes('mayorista')) return findByPrefix('10_');
  if (hay.includes('cris') || hay.includes('coordinacion') || hay.includes('cordinacion')) return findByPrefix('11_');

  return null;
}


