import { prisma } from "@/lib/prisma";
import { sanitizeProductPrice } from "@/lib/productSanitizer";

export const MAX_BOT_ITERATIONS = 20;

export interface CatalogProductHit {
  id: string;
  sku: string | null;
  name: string;
  price: number;
  stock: number;
  categoryName: string;
}

export interface SalesSessionState {
  cycleId: number;
  turnCount: number;
  need: string | null;
  needQuery: string | null;
  presentationSlug: string | null;
  location: string | null;
  isQuito: boolean | null;
  targetDate: string | null;
  quantityHint: number | null;
  cedulaRuc: string | null;
  email: string | null;
  gpsLat: number | null;
  gpsLng: number | null;
  humanHandoffRequested: boolean;
  processExplained: boolean;
  availabilityExplained: boolean;
  appointmentStage: "NONE" | "PROPOSED" | "REQUESTED" | "CONFIRMED_FOR_HUMAN";
  preferredOptionHint: string | null;
  offTopicStrikes: number;
  lastReplySignature: string | null;
  updatedAt: number;
}

export type DeviationType =
  | "NONE"
  | "SELLING_TO_US"
  | "EMPLOYMENT"
  | "PERSONAL_OR_BOT_META"
  | "UNREALISTIC_DEMAND_OR_HALLUCINATION"
  | "OFF_TOPIC";

export type NextSlotTarget =
  | "NEED"
  | "LOCATION"
  | "TARGET_DATE"
  | "APPOINTMENT_CLOSE"
  | "HANDOFF_LIMIT_20";

export interface ExtractedPautaMeta {
  sourceUrl: string;
  sourceType: string;
  sourceId: string;
  headline: string;
  body: string;
  effectiveTopic: string | null;
}

export function createFreshSalesState(cycleId = Date.now()): SalesSessionState {
  return {
    cycleId,
    turnCount: 0,
    need: null,
    needQuery: null,
    presentationSlug: null,
    location: null,
    isQuito: null,
    targetDate: null,
    quantityHint: null,
    cedulaRuc: null,
    email: null,
    gpsLat: null,
    gpsLng: null,
    humanHandoffRequested: false,
    processExplained: false,
    availabilityExplained: false,
    appointmentStage: "NONE",
    preferredOptionHint: null,
    offTopicStrikes: 0,
    lastReplySignature: null,
    updatedAt: Date.now(),
  };
}

const TYPO_MAP: Record<string, string> = {
  camartas: "camara",
  camaras: "camara",
  cámaras: "camara",
  camara: "camara",
  sgeuridad: "seguridad",
  segurida: "seguridad",
  bideoportero: "videoportero",
  videoporteros: "videoportero",
  porrero: "portero",
  porteros: "portero",
  citofono: "citofono",
  citofonos: "citofono",
  serco: "cerco",
  serso: "cerco",
  cercos: "cerco",
  serradura: "cerradura",
  cerraduras: "cerradura",
  chapa: "chapa",
  chapas: "chapa",
  lapto: "laptop",
  laptos: "laptop",
  laptops: "laptop",
  computadora: "computador",
  computadoras: "computador",
  computadores: "computador",
  celular: "celular",
  celulares: "celular",
  telefono: "telefono",
  teléfono: "telefono",
  consolas: "consola",
  playstation: "playstation",
  generadores: "generador",
  paneles: "panel",
  planchas: "plancha",
  marmol: "marmol",
  mármol: "marmol",
  luminaria: "lampara",
  luminarias: "lampara",
  lamparas: "lampara",
  lámparas: "lampara",
  teclados: "teclado",
  pantallas: "pantalla",
  baterias: "bateria",
  baterías: "bateria",
  cargadores: "cargador",
  antenas: "antena",
  torniquetes: "torniquete",
  barreras: "barrera",
  mandos: "mando",
  controles: "control",
  scooters: "scooter",
  repuestos: "repuesto",
};

const STOP_WORDS = new Set([
  "hola", "buenas", "buenos", "tardes", "dias", "noches", "precio", "precios",
  "tienen", "tiene", "costo", "cuanto", "cuantos", "cuanta", "cuantas", "vale",
  "quiero", "necesito", "busco", "deseo", "cotizar", "cotizacion", "proforma",
  "con", "una", "uno", "unos", "unas", "para", "por", "del", "las", "los",
  "casa", "empresa", "oficina", "local", "favor", "informacion", "info",
  "gracias", "cual", "cuales", "donde", "estan", "quedan", "ubicados",
  "ubicacion", "direccion", "sector", "ciudad", "stock", "ecuador", "sobre",
  "dispositivo", "atomic", "industries", "electronics", "solutions", "gaming",
  "disponible", "disponibilidad", "entrega", "este", "esta", "esto", "ese",
  "esa", "como", "puedo", "pueden", "tengo", "fecha", "cita", "visita",
  "presencial", "gratis", "hola!", "buen", "dia", "saludos", "ok", "dale",
  "listo", "perfecto", "genial", "claro", "verdad", "asignan", "asignar",
  "hoy", "ayer", "manana", "semana", "proxima", "proximo", "tarde", "noche",
  "lunes", "martes", "miercoles", "jueves", "viernes", "sabado", "domingo",
  "enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto",
  "septiembre", "octubre", "noviembre", "diciembre", "am", "pm", "hora", "horario",
  "garantia", "instalacion", "envio", "envios", "tarjeta", "efectivo",
  "transferencia", "factura", "demora", "tiempo", "incluye", "aceptan", "acepta",
  "hacen", "trae", "confirmen", "confirmenme", "confirmar", "siguen", "ahi",
  "todo", "todos", "todas", "algo", "mas", "probar", "probarla", "antes",
  "pagar", "dolares", "magia", "instalada", "juegos", "eleccion", "elegir",
  "catalogo", "descuento", "descuentos", "tecnico", "tecnicos", "instalador",
  "instaladores", "integrador", "integradores", "entradas", "entrada",
  "unidades", "unidad", "varios", "colores", "consulta", "originada", "anuncio",
  "campana", "imagen", "enviada", "audio", "enviado", "nota", "voz", "documento",
  // Adjectives / generic suffixes that pollute LIKE searches (like 'electrico' -> hair curler / kettle)
  "electrico", "electrica", "electricos", "electricas", "inteligente",
  "inteligentes", "digital", "alta", "alto", "trafico", "metros", "metro",
  "residencial", "comercial", "empresarial", "linea", "modular",
  "administrativo", "sistema", "sistemas", "medida", "silencioso", "silenciosa",
  "alumbrado", "interesado", "interesada", "comprar", "cotizando",
  "pro", "max", "plus", "ultra", "lite", "mini", "slim", "neo", "air", "new",
  "dos", "tres", "cuatro", "cinco", "seis", "cuesta", "modelo", "modelos",
  "pulgadas", "smart", "gsm", "personal", "asistencia", "negocio",
  "economico", "economica", "barato", "barata", "caro", "cara", "contraentrega",
  "portatil", "sucursal", "alguien", "persona", "real", "llamenme", "llamame",
]);

const SYNONYMS: Record<string, string[]> = {
  camara: ["camara", "imou", "ezviz", "hikvision"],
  videoportero: ["videoportero", "portero", "kocom", "ds-kis212"],
  citofono: ["citofono", "collective", "kocom"],
  cerco: ["cerco", "jfl", "hagroy", "electrificador"],
  cerradura: ["cerradura", "yale", "tuya", "smart"],
  alarma: ["alarma", "dsc", "sirena", "gsm"],
  biometrico: ["senseface", "zkteco", "biometrico", "facial"],
  torniquete: ["torniquete", "ts1000", "fbl4000", "fht2300"],
  barrera: ["barrera", "ditec", "talanquera"],
  motor: ["motor", "corredizo", "batiente"],
  antena: ["antena", "antihurto", "mercury"],
  antihurto: ["antihurto", "mercury"],
  generador: ["generador", "solix", "anker"],
  solar: ["solar", "panel solar", "inversor", "longi"],
  lampara: ["lampara", "oraya", "zafira", "solena"],
  plancha: ["plancha", "pvc", "marmol", "wpc"],
  wpc: ["wpc", "ranurado", "marmol"],
  ps4: ["playstation 4", "ps4"],
  ps5: ["playstation 5", "ps5"],
  playstation: ["playstation", "ps4", "ps5"],
  consola: ["playstation", "ps5", "ps4", "pandora"],
  ssd: ["ssd", "nvme", "disco"],
  impresora: ["impresora", "ecotank", "epson"],
  software: ["ecommerce", "ia-", "modular", "tienda en linea", "dev-"],
  tienda: ["DEV-ECOMMERCE", "tienda en linea"],
  bot: ["IA-BOT-WHATSAPP", "agente"],
  agente: ["IA-BOT", "IA-"],
  smartwatch: ["kalobee", "zf-1319", "watch 4 pro", "reloj inteligente"],
  kalobee: ["kalobee", "zf-1319", "watch 4 pro"],
  reloj: ["kalobee", "zf-1319", "smartwatch"],
};

// IMPORTANT ORDER: hogar (WPC/Marmol 'Panel') and iluminacion ('Luminaria Solar') BEFORE energia ('panel'/'solar')
const PRESENTATION_SLUG_RULES: Array<{ slug: string; regex: RegExp }> = [
  { slug: "hogar", regex: /(lavamanos|espejo|fregadero|encimera|campana|lavadora|microondas|m[aá]rmol|wpc|ranurado|plancha\s+pvc|calefactor|ducha|inodoro)/i },
  { slug: "iluminacion", regex: /(l[aá]mpara|luminaria|foco\s*(led|solar)?|cinta led|reflector|iluminaci[oó]n|oraya|zafira|solena)/i },
  { slug: "seguridad", regex: /(c[aá]mara|camarta|videoportero|portero|cit[oó]fono|cerco|jfl|hagroy|cerradura|biom[eé]tric|zkteco|torniquete|barrera|ditec|antihurto|antena|alarma|motor.*port[oó]n|corredizo|batiente)/i },
  { slug: "consolas", regex: /(playstation|ps4|ps5|xbox|nintendo|switch|consola|dualsense|dualshock|logitech g29|silla gamer|pandora)/i },
  { slug: "importacion", regex: /(repuesto|teclado.*laptop|pantalla.*laptop|flex|pin de carga|cooler|mayorista|importaci[oó]n|lote chino)/i },
  { slug: "smartphones-laptops-pcs", regex: /(iphone|samsung|xiaomi|poco\b|redmi|honor|pixel|tecno|infinix|ipad|tablet|laptop|macbook|notebook|nuc\b|all in one|aio|monitor|televisor|smart tv|proyector|impresora|rtx|gtx|radeon|ryzen|procesador|disco duro|ssd|nvme|memoria ram|celular|smartphone)/i },
  { slug: "energia", regex: /(generador|planta el[eé]ctrica|panel solar|paneles solares|solar|inversor|anker|solix|ups\b|regulador|cargador ev|wallbox|transformador)/i },
  { slug: "desarrollo", regex: /(tienda en l[ií]nea|e-?commerce|software|sistema modular|erp|inteligencia artificial|agente ia|chatbot|p[aá]gina web|crm)/i },
];

export const TECNICOS_ECUADOR_GROUP_URL = "https://chat.whatsapp.com/Dfw6rRRXRReFbJHf2BW9lr?s=cl&p=a&iam=2";
export const HR_VENDEDORES_GROUP_URL = "https://chat.whatsapp.com/EYwCyfg0mF99nmNEhBPCFt";
export const HR_CONTRATACIONES_URL = "https://atomiccotizador.shop/web/contrataciones";

export function isTechnicianApplicationIntent(rawText: string): boolean {
  const clean = stripMetaPrefix(rawText).toLowerCase().trim();
  if (!clean) return false;
  if (/\b(estudio t[eé]cnico|visita t[eé]cnica|levantamiento t[eé]cnico|cotizar|proforma)\b/i.test(clean)) {
    return false;
  }
  return /\b(empleo de t[eé]cnico|trabajo (?:de|como|para) t[eé]cnico|trabajar como t[eé]cnico|busco trabajo.*t[eé]cnico|soy t[eé]cnico.*(?:afiliar|trabajo|empleo|disponibilidad|instal|orden)|t[eé]cnico afiliado|personal t[eé]cnico|instalador afiliado|afiliaci[oó]n.*t[eé]cnico|grupo de t[eé]cnicos|postular.*t[eé]cnico|necesitan.*t[eé]cnico|necesitando.*t[eé]cnico|buscan t[eé]cnicos|herramientas? propias?.*movil|herramientas y movilidad|trabajo por obra|t[eé]gnolo.*el[eé]ctric|abrir(?:se|ce) caminos? en el [aá]rea el[eé]ctrica)\b/i.test(
    clean
  );
}

export function isSalesEmploymentIntent(rawText: string): boolean {
  const clean = stripMetaPrefix(rawText).toLowerCase().trim();
  if (!clean || isTechnicianApplicationIntent(clean)) return false;
  return /\b(empleo|vacante|postular|postulacion|postulación|hoja de vida|curriculum|cv|trabajar con ustedes|busco trabajo|quiero trabajar|puesto de trabajo|plan laboral|asesor comercial.*sueldo|vendedor remoto|vendedor con experiencia|trabajo.*remoto|oportunidad laboral|oportunidad de trabajo|generar ingresos desde casa|trabajar en ventas|medio tiempo.*225|por lo del trabajo|sobre el trabajo|lo del trabajo|c[oó]mo trabajar|trabajar con esa carrera)\b/i.test(
    clean
  );
}

export function stripMetaPrefix(text: string): string {
  return (text || "")
    .replace(/\[PAUTA_META:[\s\S]*?\]\s*/g, "")
    .trim();
}

export function extractPautaFromMessage(rawMessage: string): ExtractedPautaMeta | null {
  const metaMatch = (rawMessage || "").match(/\[PAUTA_META:([\s\S]*?)\]/);
  if (!metaMatch || !metaMatch[1]) return null;
  try {
    const parsed = JSON.parse(metaMatch[1]);
    const headline = String(parsed.headline || "").trim();
    const body = String(parsed.body || "").trim();
    const sourceUrl = String(parsed.sourceUrl || "").trim();
    const sourceType = String(parsed.sourceType || "").trim();
    const sourceId = String(parsed.sourceId || "").trim();
    const combined = `${headline}\n${body}`;

    const isGenericHeadline =
      !headline ||
      /^(atomic(\s+(industries|electronics|solutions|gaming))?|lead de anuncio|convocatoria|env[ií]anos un mensaje|whatsapp|producto de cat[aá]logo meta)$/i.test(
        headline
      );

    let effectiveTopic: string | null = null;
    if (
      sourceId === "120252087314920639" ||
      /buscamos personal t[eé]cnico afiliado|personal t[eé]cnico afiliado|forma parte de atomic industries y recibe trabajos|red de t[eé]cnicos afiliados|t[eé]cnicos en:.*(?:iluminaci[oó]n|electromec[aá]nicos|telecomunicaciones)/i.test(
        combined
      )
    ) {
      effectiveTopic = "Afiliación Técnicos ATOMIC (Instaladores y Precios de Integrador)";
    } else if (
      sourceId === "120252087324160639" ||
      sourceId === "120251700192890639" ||
      sourceId === "120251179918190639" ||
      sourceId === "120251216968230639" ||
      sourceId === "PAUTA-RECLUTAMIENTO-30D" ||
      /oportunidad de trabajo.*vendedor|trabajo 100% remoto.*vendedor|generar ingresos desde casa|convocatoria oficial.*asesores|postulaci[oó]n directa a empleo/i.test(
        combined
      )
    ) {
      effectiveTopic = "Empleo y Reclutamiento Vendedores ATOMIC (Trabajo Remoto)";
    } else if (
      sourceId === "120252905341670639" ||
      sourceId === "120252890222580639" ||
      /barreras?\s+(?:autom[aá]ticas?|vehicular(?:es)?)/i.test(combined)
    ) {
      effectiveTopic = "Barreras Vehiculares Automáticas (Highteck, Hikvision, ZKTeco, Ditec)";
    } else if (
      sourceId === "120252938391860639" ||
      sourceId === "120252890221310639" ||
      /videoporter[ií]a ip multi-departamento|portero.*biom[eé]trico|control de acceso smart para edificios/i.test(combined)
    ) {
      effectiveTopic = "Portería Eléctrica / Videoportería IP para Edificios y Conjuntos";
    } else if (
      sourceId === "120252938390920639" ||
      /proyectos?\s+integral(?:es)?\s+de\s+videovigilancia|8,\s*16,\s*32\s*y\s*64\s*canales|deepinmind/i.test(combined)
    ) {
      effectiveTopic = "Proyecto Integral de Cámaras CCTV / NVR (8 a 64+ canales)";
    } else if (sourceId === "120251926972160639" || /\bps4\s+slim|playstation\s*4/i.test(combined)) {
      effectiveTopic = "Consola PlayStation 4 Slim 1TB Open Box";
    } else if (!isGenericHeadline) {
      effectiveTopic = headline.replace(/^Campa[ñn]a:\s*/i, "").trim().slice(0, 140);
    } else if (body && !/cliente interactu[oó] con una pauta activa/i.test(body)) {
      const cleanBodyLine = body
        .split(/\r?\n/)
        .map((l) => l.trim())
        .find((l) => l.length > 8 && !/^[\u{1F300}-\u{1FAFF}🔥💥📩]/u.test(l));
      effectiveTopic = (cleanBodyLine || body.split(/\r?\n/)[0] || body)
        .replace(/^Reemplaza los cit[oó]fonos tradicionales por el\s+/i, "")
        .replace(/[.!]+$/, "")
        .trim()
        .slice(0, 130);
    }

    return { sourceUrl, sourceType, sourceId, headline, body, effectiveTopic };
  } catch {
    return null;
  }
}

export function normalizeQueryWords(raw: string): string[] {
  const clean = stripMetaPrefix(raw)
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s-]/g, " ");

  const tokens = clean.split(/\s+/).filter((t) => t.length >= 2);
  const resolved: string[] = [];

  for (const tok of tokens) {
    const fixed = TYPO_MAP[tok] || tok;
    if (STOP_WORDS.has(fixed)) continue;
    if (/^\d+(am|pm|gb|tb|mp|w|kw|v|k|ah)?$/i.test(fixed)) continue;
    if (fixed === "panel" && /\b(wpc|pvc|ranurado|marmol)\b/i.test(clean)) {
      resolved.push("wpc");
      continue;
    }
    if (SYNONYMS[fixed]) {
      resolved.push(...SYNONYMS[fixed]);
    } else if (
      fixed.length >= 3 ||
      /^(ps4|ps5|ev|ia|tv|[a-z]\d+[a-z]?)$/i.test(fixed)
    ) {
      resolved.push(fixed);
    }
  }

  return Array.from(new Set(resolved)).slice(0, 10);
}

export function detectPresentationSlug(text: string): string | null {
  for (const rule of PRESENTATION_SLUG_RULES) {
    if (rule.regex.test(text)) return rule.slug;
  }
  return null;
}

function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

const SECONDARY_ACCESSORY_WORDS = new Set([
  "control", "mando", "cable", "soporte", "bateria", "cargador", "adaptador", "base", "estuche",
  "panel", "solar", "fuente", "pvc", "gamer", "corporativa", "zkteco",
  "wifi", "tv", "video", "4k", "usb", "rgb", "hd", "full",
]);

function cleanNeedForDisplay(raw: string): string {
  return (
    raw
      .replace(/^(?:hola(?:\s+(?:atomic(?:\s+gaming)?|buenos?\s+d[ií]as|buenas?\s+tardes|buenas?\s+noches))?|buenos?\s+d[ií]as|buenas?\s+tardes|buenas?\s+noches|saludos)[,!.\s]+/i, "")
      .replace(/^(?:estoy\s+interesad[oa]\s+en|quiero|necesito|busco|deseo(?:\s+cotizar)?|cotizar)\s+(?:unas?|unos|el|la|los|las)?\s*/i, "")
      .trim()
      .slice(0, 140) || raw.slice(0, 140)
  );
}

export async function searchLiveCatalogProducts(
  queryText: string,
  opts?: { preferCheapest?: boolean }
): Promise<CatalogProductHit[]> {
  const normQuery = stripMetaPrefix(queryText)
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
  if (/\bafiliaci[oó]n t[eé]cnico|personal t[eé]cnico afiliado|forma parte de atomic/i.test(normQuery)) {
    return [];
  }
  const keywords = normalizeQueryWords(queryText);
  if (keywords.length === 0) return [];

  const primaryTerms = keywords.filter((k) => !SECONDARY_ACCESSORY_WORDS.has(k));
  const dbSearchTerms = primaryTerms.length > 0 ? primaryTerms : keywords;
  const querySlug = detectPresentationSlug(queryText);

  const isFullLaptopOrPcQuery =
    /\b(laptop|notebook|computador|pc|macbook)\b/i.test(normQuery) &&
    !/\b(repuesto|estuche|funda|mica|teclado|pantalla|cargador|flex|bateria|pad|mouse)\b/i.test(normQuery);
  const isMonitorQuery = /\bmonitor\b/i.test(normQuery) && !/\b(soporte|cable)\b/i.test(normQuery);
  const isTvQuery = /\b(televisor|smart\s*tv)\b/i.test(normQuery) && !/\b(tv box|box|control|soporte)\b/i.test(normQuery);
  const isPrinterQuery = /\bimpresora\b/i.test(normQuery) && !/\b(tinta|toner|cinta|repuesto|transistor|almohadilla)\b/i.test(normQuery);
  const isGpuQuery = /\b(tarjeta\s+de\s+video|rtx|gtx|radeon|gpu)\b/i.test(normQuery);
  const isBigCctvProject = /\b(proyecto.*cctv|videovigilancia|deepinmind|acusense|multi.?punto|16ch|32ch|64ch)\b/i.test(normQuery);
  const isBuildingIntercomProject =
    /\b(edificio|edificios|multi.?departamento|conjunto|proyectos?)\b/i.test(normQuery) &&
    /\b(portero|videoportero|citofono)\b/i.test(normQuery);

  let minPrice = 1;
  if (isBigCctvProject) minPrice = 450;
  else if (isBuildingIntercomProject) minPrice = 250;
  else if (isFullLaptopOrPcQuery || isTvQuery) minPrice = 120;
  else if (isPrinterQuery) minPrice = 90;
  else if (isGpuQuery) minPrice = 80;
  else if (isMonitorQuery) minPrice = 45;

  try {
    const candidates = await prisma.product.findMany({
      where: {
        isDeleted: false,
        isActive: true,
        price: minPrice > 1 ? { gte: minPrice } : { gt: 1 },
        AND: [
          { NOT: { name: { contains: "PRUEBA", mode: "insensitive" as const } } },
          { NOT: { name: { contains: "TEST ", mode: "insensitive" as const } } },
          {
            OR: dbSearchTerms.map((term) => ({
              name: { contains: term, mode: "insensitive" as const },
            })),
          },
        ],
      },
      take: 80,
      orderBy: [{ stock: "desc" }, { price: "asc" }],
      select: {
        id: true,
        sku: true,
        name: true,
        price: true,
        stock: true,
        category: { select: { name: true } },
      },
    });

    if (candidates.length === 0) return [];

    const rawTokens = normQuery.replace(/[^a-z0-9\s]/g, " ").split(/\s+/).filter((w) => w.length >= 2 && !STOP_WORDS.has(w));
    const twoWordPhrase = rawTokens.length >= 2 ? `${rawTokens[0]} ${rawTokens[1]}` : "";

    const scored = candidates
      .map((item) => {
        const nameNorm = `${item.name} ${item.sku || ""}`
          .toLowerCase()
          .normalize("NFD")
          .replace(/[\u0300-\u036f]/g, "");
        const catNorm = (item.category?.name || "")
          .toLowerCase()
          .normalize("NFD")
          .replace(/[\u0300-\u036f]/g, "");
        const hay = `${nameNorm} ${catNorm}`;

        // 1. Global anti-stowaway hygiene filter
        if (
          querySlug !== "hogar" &&
          /\b(rizador|pestanas|brochas|maquillaje|cafetera|hervidor|bandeja.*huevos|flexometro|manguera flexible|sifon|inodoro|abrazadera|dado encastre|llaves allen)\b/i.test(
            nameNorm
          )
        ) {
          return null;
        }

        // 2. Category & product specificity exclusions
        if (
          (querySlug === "consolas" || querySlug === "smartphones-laptops-pcs") &&
          /\b(cerradura|chapa electrica|electroim|cerco|porton|torniquete|barrera)\b/i.test(hay)
        ) {
          return null;
        }
        if (/\bcamara/i.test(normQuery) && !/\b(microfono|balun|soporte|caja|cable|fuente)\b/i.test(normQuery) && /\b(microfonos?\s+para\s+camaras?|balun|cubre lente|camara dummy|simulada)\b/i.test(nameNorm)) {
          return null;
        }
        if (/\btorniquete/i.test(normQuery) && !/\btorniquete\b/i.test(nameNorm)) {
          return null;
        }
        if (/\bportero\b/i.test(normQuery) && !/\breloj\b/i.test(normQuery) && /\breloj biometrico.*asistencia\b/i.test(nameNorm)) {
          return null;
        }
        if (
          /\b(portero|videoportero|citofono)\b/i.test(normQuery) &&
          !/\b(cable|solo teclado|teclado numerico|idprox)\b/i.test(normQuery) &&
          (/\b(cable tipo microfono|teclado numerico|idprox)\b/i.test(nameNorm) || (item.price < 40 && !/\b(portero|intercomunicador)\b/i.test(nameNorm)))
        ) {
          return null;
        }
        if (
          /\b(edificio|edificios|multi.?departamento|conjunto|proyectos?)\b/i.test(normQuery) &&
          /\b(portero|videoportero|citofono)\b/i.test(normQuery) &&
          (item.price < 250 || /\bopen box\b/i.test(nameNorm))
        ) {
          return null;
        }
        if (
          /\b(proyecto.*cctv|videovigilancia|deepinmind|acusense|multi.?punto|16ch|32ch|64ch)\b/i.test(normQuery) &&
          (item.price < 450 || /\b(insta\s*360|ezviz|ranger|mini pt|open box)\b/i.test(nameNorm))
        ) {
          return null;
        }
        if (/\bbarrera/i.test(normQuery) && !/\banti\s*p[aá]nico\b/i.test(normQuery) && /\banti\s*p[aá]nico\b/i.test(nameNorm)) {
          return null;
        }
        if (/\b(ps4|playstation\s*4)\b/i.test(normQuery) && /\b(ps5|playstation\s*5)\b/i.test(nameNorm)) {
          return null;
        }
        if (/\bgenerador\b/i.test(normQuery) && !/\b(tonos|tester|lan|red|cable)\b/i.test(normQuery) && /\b(generador de tonos|tester|cable de red|cat 5)\b/i.test(nameNorm)) {
          return null;
        }
        if (/\bcerco\b/i.test(normQuery) && !/\bbateria\b/i.test(normQuery) && /\bbateria\b/i.test(nameNorm)) {
          return null;
        }
        if (/\balarma\b/i.test(normQuery) && !/\bcerradura\b/i.test(normQuery) && /\b(cerradura|chapa|pomo)\b/i.test(nameNorm)) {
          return null;
        }
        if (isMonitorQuery && /\b(dado|encastre|llave allen|soporte|cable|adaptador)\b/i.test(nameNorm)) {
          return null;
        }
        if (isTvQuery && /\b(tv box|mxq|transformador|adaptador|control remoto)\b/i.test(nameNorm)) {
          return null;
        }
        if (isPrinterQuery && /\b(transistor|cinta para impresora|tinta|toner|cartucho|almohadilla)\b/i.test(nameNorm)) {
          return null;
        }
        if (isGpuQuery && /\b(balun|camara|cctv|utp|bnc)\b/i.test(nameNorm)) {
          return null;
        }
        if (/\b(disco duro|ssd|nvme)\b/i.test(normQuery) && !/\b(caddy|enclosure|adaptador|case)\b/i.test(normQuery) && /\b(caddy|enclosure|lector para segundo disco)\b/i.test(nameNorm)) {
          return null;
        }
        if (/\b(nintendo switch|xbox series|xbox)\b/i.test(normQuery) && !/\b(estuche|protector|mando|control|headset|audifonos)\b/i.test(normQuery) && /\b(estuche|protector)\b/i.test(nameNorm)) {
          return null;
        }
        if (/\bantihurto\b/i.test(normQuery) && !/\b(etiqueta|tag|desactivador|separador)\b/i.test(normQuery)) {
          if (/\b(desactivador|etiquetas|separador)\b/i.test(nameNorm)) return null;
          if (/antena.*antihurto|pareja de antenas/i.test(nameNorm) && item.price < 180) return null;
        }
        if (/\b(luminaria|lampara|foco)\b/i.test(normQuery) && !/\bpanel solar\b/i.test(normQuery) && /\bpanel solar\b/i.test(nameNorm)) {
          return null;
        }
        if (/\b(wpc|marmol|ranurado)\b/i.test(normQuery) && (/\bpanel solar\b/i.test(nameNorm) || /\b(llave de agua|tubo|codo|pegamento)\b/i.test(nameNorm))) {
          return null;
        }
        if (isFullLaptopOrPcQuery) {
          if (/\b(estuche|funda|mica|protector|teclado|cargador|flex|soporte|bolso|mochila|bisagra|cable|pad\s*mouse|mouse\s*pad|alfombrilla)\b/i.test(nameNorm)) {
            return null;
          }
        }

        let primaryMatches = 0;
        let boundaryScore = 0;
        for (const kw of keywords) {
          const isAccessory = SECONDARY_ACCESSORY_WORDS.has(kw);
          const weight = isAccessory ? 1 : 4;
          const rx = new RegExp(`(?:^|[^a-z0-9])${escapeRegExp(kw.toLowerCase())}(?:$|[^a-z0-9])`, "i");
          if (rx.test(nameNorm)) {
            boundaryScore += weight;
            if (!isAccessory) primaryMatches++;
          } else if (nameNorm.includes(kw.toLowerCase()) && kw.length >= 4) {
            boundaryScore += Math.max(1, weight - 2);
            if (!isAccessory) primaryMatches++;
          } else if (rx.test(hay)) {
            boundaryScore += 1;
            if (!isAccessory) primaryMatches++;
          }
        }
        if (primaryTerms.length > 0 && primaryMatches === 0) return null;

        // Exact model / category relevance bonuses
        if (twoWordPhrase && nameNorm.includes(twoWordPhrase)) boundaryScore += 10;
        if (rawTokens.length >= 3 && rawTokens.filter((t) => nameNorm.includes(t)).length >= 3) {
          boundaryScore += 6;
        }
        if (querySlug === "consolas" && /\b(playstation|ps4|ps5|consola|xbox|nintendo)\b/i.test(catNorm)) {
          boundaryScore += 4;
        }
        if (/\bwpc\b/i.test(normQuery) && /\bwpc\b/i.test(nameNorm)) {
          boundaryScore += 6;
        }
        if (/\bcamara/i.test(normQuery) && /\bcamaras de seguridad\b/i.test(catNorm)) {
          boundaryScore += 4;
        }
        if (/\b(proyecto.*cctv|videovigilancia|nvr|deepinmind|16ch|32ch)\b/i.test(normQuery) && /\b(kit completo de videovigilancia|kit cctv profesional 16|nvr.*16ch|nvr.*32ch|deepinmind)\b/i.test(nameNorm)) {
          boundaryScore += 8;
        }
        if (/\balarma\b/i.test(normQuery) && /\balarmas\b/i.test(catNorm)) {
          boundaryScore += 6;
        }
        if (/\bbarrera/i.test(normQuery) && /\b(vehicular|ditec|highteck|hikvision|zkteco|dahua|garen)\b/i.test(nameNorm)) {
          boundaryScore += 6;
        }
        if (/\b(portero|videoportero|citofono)\b/i.test(normQuery) && /\b(videoportero|portero|citofono)\b/i.test(nameNorm)) {
          boundaryScore += 6;
        }
        if (/\b(disco duro|ssd|nvme)\b/i.test(normQuery) && /\b(discos duros|ssd|nvme)\b/i.test(hay)) {
          boundaryScore += 5;
        }
        if (isMonitorQuery && /\bmonitores\b/i.test(catNorm)) {
          boundaryScore += 6;
        }
        if (isTvQuery && /\btelevisores\b/i.test(catNorm)) {
          boundaryScore += 6;
        }
        if (isPrinterQuery && /\bimpresoras\b/i.test(catNorm)) {
          boundaryScore += 6;
        }

        const sanitized = sanitizeProductPrice(item.name, item.price, item.category?.name);
        if (/\b(core i5|core i7|core i9|ryzen|laptop|macbook|rtx)\b/i.test(nameNorm) && sanitized.price < 45) {
          return null;
        }

        const totalScore = boundaryScore + (item.stock > 0 ? 0.5 : 0);
        return {
          id: item.id,
          sku: item.sku,
          name: item.name,
          price: Math.round(sanitized.price * 100) / 100,
          stock: item.stock,
          categoryName: item.category?.name || "General",
          score: totalScore,
        };
      })
      .filter((entry): entry is CatalogProductHit & { score: number } => Boolean(entry && entry.score >= 2));

    if (opts?.preferCheapest) {
      scored.sort((a, b) => a.price - b.price || b.score - a.score || b.stock - a.stock);
    } else {
      scored.sort((a, b) => b.score - a.score || b.stock - a.stock || a.price - b.price);
    }
    return scored.slice(0, 4).map(({ score: _s, ...rest }) => rest);
  } catch {
    return [];
  }
}

export function extractCustomerBillingAndGps(rawText: string): {
  cedulaRuc: string | null;
  email: string | null;
  gpsLat: number | null;
  gpsLng: number | null;
  quantityHint: number | null;
} {
  const clean = stripMetaPrefix(rawText);

  // Ecuadorian Cedula (10 digits, province 01-24 or 30) or RUC (13 digits ending in 001), ignoring phone numbers (09.../593...)
  let cedulaRuc: string | null = null;
  const taxCandidates = clean.match(/\b(\d{10}(?:001)?)\b/g) || [];
  for (const digits of taxCandidates) {
    if (digits.startsWith("09") && digits.length === 10) continue; // Ecuador mobile phone, not Cedula
    if (digits.startsWith("593")) continue;
    const prov = parseInt(digits.slice(0, 2), 10);
    if ((prov >= 1 && prov <= 24) || prov === 30) {
      cedulaRuc = digits;
      break;
    }
  }

  const emailMatch = clean.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
  const email = emailMatch ? emailMatch[0].toLowerCase() : null;

  let gpsLat: number | null = null;
  let gpsLng: number | null = null;
  const gpsMatch = clean.match(/\((-?\d{1,2}\.\d{3,}),\s*(-?\d{1,3}\.\d{3,})\)/);
  if (gpsMatch) {
    const la = parseFloat(gpsMatch[1]);
    const ln = parseFloat(gpsMatch[2]);
    if (!isNaN(la) && !isNaN(ln) && Math.abs(la) <= 90 && Math.abs(ln) <= 180) {
      gpsLat = la;
      gpsLng = ln;
    }
  }

  let quantityHint: number | null = null;
  const qtyMatch = clean.match(/\b(\d{1,3})\s+(c[aá]maras?|cerraduras?|barreras?|planchas?|paneles?|laptops?|equipos?|unidades?|entradas?|controles?|monitores?|celulares?|kits?)\b/i);
  if (qtyMatch && qtyMatch[1]) {
    const q = parseInt(qtyMatch[1], 10);
    if (q >= 2 && q <= 500) quantityHint = q;
  }

  return { cedulaRuc, email, gpsLat, gpsLng, quantityHint };
}

export function detectClosingOrRejection(rawText: string): boolean {
  const clean = stripMetaPrefix(rawText).toLowerCase().trim();
  return /\b(ya compr[eé]|ya adquir[ií]|no gracias|no me interesa|cancelar cita|dejarlo ah[ií]|despu[eé]s les aviso|por ahora no|ya consegu[ií])\b/i.test(
    clean
  );
}

export function wantsExplicitHumanAdvisor(rawText: string): boolean {
  const clean = stripMetaPrefix(rawText).toLowerCase().trim();
  return /\b(hablar con (?:un |el |una )?asesor|asesor humano|persona real|un humano|alguien real|p[aá]same con|comun[ií]came|ll[aá]mame|ll[aá]menme)\b/i.test(
    clean
  );
}

export function extractLocationFromText(rawText: string): { location: string; isQuito: boolean } | null {
  const clean = stripMetaPrefix(rawText);
  const low = clean.toLowerCase();

  const pinMatch = clean.match(/📍\s*Ubicación:\s*([^\n(]+)/i);
  if (pinMatch && pinMatch[1]) {
    const loc = pinMatch[1].trim();
    const isQ =
      /(quito|el labrador|carapungo|calderon|calderón|cumbay[aá]|tumbaco|valle de los chillos|sangolqu[ií]|conoco?to|quitumbe|la mariscal|carcel[eé]n|ponciano|cotocollao|kennedy|pichincha)/i.test(
        loc
      ) || /ubicaci[oó]n:/i.test(clean);
    return { location: loc || "Ubicación compartida por GPS", isQuito: isQ };
  }

  const quitoZones = [
    "quito norte", "norte de quito", "quito sur", "sur de quito", "quito centro", "centro de quito",
    "quito", "el labrador", "labrador", "carapungo", "calderón", "calderon", "carcelén", "carcelen",
    "cotocollao", "ponciano", "kennedy", "la carolina", "carolina", "iñaquito", "inaquito",
    "mariscal", "solanda", "quitumbe", "chillogallo", "recreo", "villaflora", "cumbayá", "cumbaya",
    "tumbaco", "san rafael", "sangolquí", "sangolqui", "conocoto", "valle de los chillos",
    "los chillos", "pomasqui", "mitad del mundo", "tanda", "nayón", "nayon", "guamaní", "guamani",
  ];
  for (const z of quitoZones) {
    if (new RegExp(`\\b${z.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "i").test(low)) {
      const cap = z.replace(/\b\w/g, (c) => c.toUpperCase());
      return { location: cap.includes("Quito") ? cap : `${cap} (Quito)`, isQuito: true };
    }
  }

  const otherCities = [
    "guayaquil", "cuenca", "santo domingo", "ambato", "manta", "portoviejo", "machala",
    "ibarra", "riobamba", "loja", "esmeraldas", "latacunga", "quevedo", "milagro",
    "babahoyo", "tulcan", "tulcán", "puyo", "tena", "macas", "zamora", "nueva loja",
    "lago agrio", "santa elena", "salinas", "libertad", "daule", "samborondón", "samborondon",
    "durán", "duran", "otavalo", "cayambe", "azogues", "guaranda",
  ];
  for (const c of otherCities) {
    if (new RegExp(`\\b${c}\\b`, "i").test(low)) {
      return { location: c.replace(/\b\w/g, (ch) => ch.toUpperCase()), isQuito: false };
    }
  }

  const sectorMatch = clean.match(/(?:estoy en|me encuentro en|soy de|sector|ciudad|para enviar a|env[ií]o a)\s+([A-ZÁÉÍÓÚÑa-záéíóúñ0-9\s]{3,35})/i);
  if (sectorMatch && sectorMatch[1]) {
    const loc = sectorMatch[1].trim().replace(/[.,;!?]+$/, "");
    if (loc.length >= 3 && !/^(aqui|aca|donde|usted|suyo|mi ciudad|tu ciudad|otra ciudad|cualquier ciudad)/i.test(loc)) {
      return { location: loc, isQuito: /quito|labrador|norte|sur|centro|valle/i.test(loc) };
    }
  }

  return null;
}

export function extractTargetDateFromText(rawText: string): string | null {
  const clean = stripMetaPrefix(rawText);
  const low = clean.toLowerCase();

  const datePatterns: RegExp[] = [
    /\b(hoy|ahora mismo|esta tarde|este d[ií]a)\b/i,
    /\b(ma[ñn]ana|pasado ma[ñn]ana)\b/i,
    /\b(esta semana|la pr[oó]xima semana|fin de semana|este s[aá]bado|este viernes|este lunes|este martes|este mi[eé]rcoles|este jueves|lunes|martes|mi[eé]rcoles|miercoles|jueves|viernes|s[aá]bado|sabado)\b/i,
    /\b(este mes|pr[oó]ximo mes|quincena|fin de mes)\b/i,
    /\b(\d{1,2}\s+de\s+(?:enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|octubre|noviembre|diciembre))\b/i,
    /\b(\d{1,2}[\/\-]\d{1,2}(?:[\/\-]\d{2,4})?)\b/i,
    /\b(urgente|lo antes posible|inmediato|para ya)\b/i,
  ];

  for (const rx of datePatterns) {
    const m = clean.match(rx);
    if (m && m[1]) {
      return m[1].trim();
    }
  }

  if (/(no tengo fecha|solo cotiz|a[uú]n no defino|pronto|para ver)/i.test(low)) {
    return "Por definir (en evaluación)";
  }

  return null;
}

export function detectDeviation(rawText: string): { type: DeviationType; hint?: string } {
  const clean = stripMetaPrefix(rawText);
  const low = clean.toLowerCase().trim();

  if (!low) return { type: "NONE" };

  // 1. Customer trying to sell their own used goods to ATOMIC
  if (
    /\b(vender mi|te vendo|compran usados|les vendo|quiero venderles|aceptan en parte de pago|cambio mi .* por|permuta)\b/i.test(low)
  ) {
    return { type: "SELLING_TO_US" };
  }

  // 2. Employment / HR requests (skip if technician role application so CASE 2B handles it)
  if (!isTechnicianApplicationIntent(clean) && isSalesEmploymentIntent(clean)) {
    return { type: "EMPLOYMENT" };
  }

  // 3. Personal assistant / non-sales meta commands
  if (
    /\b(karen puedes|cu[aá]ntos clientes subieron|haz un resumen|env[ií]a un mensaje a|chiste|poema|canci[oó]n|hor[oó]scopo|pol[ií]tica|presidente|f[uú]tbol|receta|clima|tarea de|c[oó]digo python|eres un bot|eres humano|eres ia|novia|amigo)\b/i.test(
      low
    )
  ) {
    return { type: "PERSONAL_OR_BOT_META" };
  }

  // 4. Unrealistic / hallucinated expectations
  if (
    (/\b(ps5|playstation 5|iphone 17|iphone 16|macbook)\b/i.test(low) && /\b(50|80|100|120|150)\s*(d[oó]lares|\$)?\b/i.test(low)) ||
    /\b(garant[ií]a de 10 a[ñn]os|garant[ií]a eterna|env[ií]o gratis.*todo.*sin costo|visita gratis en guayaquil|regalado)\b/i.test(low)
  ) {
    return { type: "UNREALISTIC_DEMAND_OR_HALLUCINATION" };
  }

  // 5. Completely off-topic text with zero product/location/date/sales signals when long
  const hasSalesOrContextSignal =
    /(c[aá]mara|camarta|videoportero|portero|cit[oó]fono|cerco|cerradura|biom[eé]tric|torniquete|barrera|antihurto|antena|generador|solar|panel|inversor|ups|l[aá]mpara|luminaria|foco|led|lavamanos|espejo|cocina|encimera|m[aá]rmol|wpc|celular|tel[eé]fono|iphone|samsung|xiaomi|poco|redmi|honor|laptop|macbook|pc|computador|monitor|televisor|impresora|disco duro|ssd|rtx|ryzen|consola|ps4|ps5|xbox|nintendo|mando|control|repuesto|teclado|bater[ií]a|cargador|tienda|software|sistema|erp|bot|ia\b|precio|costo|cotiz|cita|visita|ubicaci[oó]n|quito|guayaquil|cuenca|ambato|santo domingo|stock|disponible|pedido|env[ií]o|contraentrega|hola|buenas|info|gracias|si|s[ií]|no|1|2|3|ma[ñn]ana|hoy|semana|lunes|martes|mi[eé]rcoles|jueves|viernes|s[aá]bado|descuento|t[eé]cnico|instalador|entradas|asesor|imagen|audio|nota de voz|documento|c[eé]dula|ruc|proforma|compr[eé]|cancelar|caro|econ[oó]mico|casa|oficina|departamento|bodega|local|conjunto|edificio|instalaci[oó]n|equipo|equipos|doble lente|lente|resoluci[oó]n|alcance|interior|exterior|puerta|garita|vehicular|parqueadero|ciudad|\d{10})/i.test(
      low
    );

  if (low.length > 35 && !hasSalesOrContextSignal) {
    return { type: "OFF_TOPIC" };
  }

  return { type: "NONE" };
}

export function extractStateFromConversation(
  existingState: SalesSessionState | null,
  historyMessages: Array<{ direction: string; body: string | null }>,
  currentMessage: string
): {
  state: SalesSessionState;
  justCapturedNeed: boolean;
  justCapturedLocation: boolean;
  justCapturedDate: boolean;
  justCapturedBilling: boolean;
  wantsAppointmentNow: boolean;
  switchedAdTopic: boolean;
  humanHandoffNow: boolean;
  isClosingNegative: boolean;
  wantsCheaperOptions: boolean;
} {
  const state: SalesSessionState = existingState
    ? { ...createFreshSalesState(existingState.cycleId), ...existingState }
    : createFreshSalesState();

  const cleanCurrent = stripMetaPrefix(currentMessage);
  const lowCurrent = cleanCurrent.toLowerCase().trim();

  let justCapturedNeed = false;
  let justCapturedLocation = false;
  let justCapturedDate = false;
  let justCapturedBilling = false;
  let wantsAppointmentNow = false;
  let switchedAdTopic = false;

  const isClosingNegative = detectClosingOrRejection(cleanCurrent);
  const humanHandoffNow = wantsExplicitHumanAdvisor(cleanCurrent);
  const wantsCheaperOptions = /\b(muy caro|est[aá] caro|algo m[aá]s econ[oó]mico|m[aá]s econ[oó]mic[oa]|m[aá]s barato|menor precio|opci[oó]n econ[oó]mica|otro m[aá]s barato)\b/i.test(
    lowCurrent
  );

  const inboundBodies = [
    ...historyMessages.filter((m) => m.direction === "INBOUND").map((m) => stripMetaPrefix(m.body || "")),
    cleanCurrent,
  ].filter(Boolean);

  for (const txt of inboundBodies) {
    if (!state.location) {
      const locHit = extractLocationFromText(txt);
      if (locHit) {
        state.location = locHit.location;
        state.isQuito = locHit.isQuito;
        if (txt === cleanCurrent) justCapturedLocation = true;
      }
    }
    if (!state.targetDate) {
      const dateHit = extractTargetDateFromText(txt);
      if (dateHit) {
        state.targetDate = dateHit;
        if (txt === cleanCurrent) justCapturedDate = true;
      }
    }
    const billHist = extractCustomerBillingAndGps(txt);
    if (!state.cedulaRuc && billHist.cedulaRuc) state.cedulaRuc = billHist.cedulaRuc;
    if (!state.email && billHist.email) state.email = billHist.email;
    if (state.gpsLat === null && billHist.gpsLat !== null) {
      state.gpsLat = billHist.gpsLat;
      state.gpsLng = billHist.gpsLng;
    }
    if (!state.quantityHint && billHist.quantityHint) state.quantityHint = billHist.quantityHint;
  }

  const curBilling = extractCustomerBillingAndGps(cleanCurrent);
  if (curBilling.cedulaRuc) {
    state.cedulaRuc = curBilling.cedulaRuc;
    justCapturedBilling = true;
  }
  if (curBilling.email) {
    state.email = curBilling.email;
    justCapturedBilling = true;
  }
  if (curBilling.gpsLat !== null) {
    state.gpsLat = curBilling.gpsLat;
    state.gpsLng = curBilling.gpsLng;
  }
  if (curBilling.quantityHint) {
    state.quantityHint = curBilling.quantityHint;
  }

  const curLoc = extractLocationFromText(cleanCurrent);
  if (curLoc) {
    state.location = curLoc.location;
    state.isQuito = curLoc.isQuito;
    justCapturedLocation = true;
  }

  const curDate = extractTargetDateFromText(cleanCurrent);
  if (curDate) {
    state.targetDate = curDate;
    justCapturedDate = true;
  }

  const pauta = extractPautaFromMessage(currentMessage);
  const pautaCombinedText = pauta ? `${pauta.effectiveTopic || ""} ${pauta.body} ${pauta.sourceUrl}`.trim() : "";

  const curWords = normalizeQueryWords(cleanCurrent);
  const curSlug = detectPresentationSlug(cleanCurrent) || (pauta ? detectPresentationSlug(pautaCombinedText) : null);

  const hasExplicitProductSwitch = /\b(mejor|tambi[eé]n|adem[aá]s|aparte|cambio a|otro equipo|otra opci[oó]n|necesito tambi[eé]n|quiero cotizar)\b/i.test(
    lowCurrent
  );
  const asksAddressOrTimeOrAppointment =
    /\b(d[oó]nde est[aá]n|donde estan|d[oó]nde quedan|donde quedan|direcci[oó]n|su ubicaci[oó]n|tienda f[ií]sica|oficina|horario|cita|visita|agendar)\b/i.test(
      lowCurrent
    ) ||
    /\b(\d{1,2}(:\d{2})?\s*(am|pm)|(?:9|10|11|12|14|15|16|17)h\d{0,2}|por la ma[ñn]ana|en la ma[ñn]ana|por la tarde|en la tarde)\b/i.test(
      lowCurrent
    );

  const isMediaOnlyPlaceholder =
    /^(🎤|🎵|📷|🎬|📄|🏷️|\?|ok|listo|dale|si|s[ií]|no|hablar con asesor)$/i.test(lowCurrent) ||
    /^(📷 Imagen enviada|🎤 Nota de voz|🎵 Audio enviado|🎬 Video enviado|📄 Documento)/i.test(cleanCurrent);

  const isPureChoiceOrMeta =
    /^[123]$/.test(lowCurrent) ||
    isMediaOnlyPlaceholder ||
    isClosingNegative ||
    humanHandoffNow ||
    wantsCheaperOptions ||
    (justCapturedBilling && curWords.length <= 2) ||
    Boolean(curLoc && curWords.length === 0) ||
    Boolean(curDate && curWords.length === 0) ||
    asksAddressOrTimeOrAppointment;

  const canCaptureNewNeed =
    !isPureChoiceOrMeta &&
    (curWords.length > 0 || curSlug !== null) &&
    (!state.need ||
      hasExplicitProductSwitch ||
      (Boolean(curSlug) && curSlug !== state.presentationSlug && !curLoc && !curDate));

  if (pauta?.effectiveTopic) {
    const prevLow = (state.need || "").toLowerCase();
    const newLow = pauta.effectiveTopic.toLowerCase();
    const isDifferentAd = Boolean(state.need) && prevLow !== newLow && !prevLow.includes(newLow.slice(0, 14));
    if (!state.need || isDifferentAd) {
      if (isDifferentAd) switchedAdTopic = true;
      state.need = cleanNeedForDisplay(pauta.effectiveTopic);
      if (newLow.startsWith("afiliación técnicos")) {
        state.needQuery = "afiliacion tecnico atomic";
        state.presentationSlug = "seguridad";
      } else if (newLow.startsWith("empleo y reclutamiento")) {
        state.needQuery = "empleo vendedor atomic";
        state.presentationSlug = null;
      } else if (newLow.startsWith("barreras vehiculares")) {
        state.needQuery = "barrera vehicular ditec highteck hikvision zkteco";
        state.presentationSlug = "seguridad";
      } else if (newLow.startsWith("portería eléctrica") || newLow.startsWith("portero eléctrico")) {
        state.needQuery = "video portero edificios ip kocom fanvil hikvision";
        state.presentationSlug = "seguridad";
      } else if (newLow.startsWith("proyecto integral de cámaras")) {
        state.needQuery = "proyecto cctv videovigilancia nvr 16ch 32ch deepinmind";
        state.presentationSlug = "seguridad";
      } else if (newLow.includes("playstation 4") || newLow.includes("ps4")) {
        state.needQuery = "playstation 4 ps4 consola";
        state.presentationSlug = "consolas";
      } else {
        state.needQuery = pautaCombinedText || pauta.effectiveTopic;
        state.presentationSlug = detectPresentationSlug(pautaCombinedText) || curSlug;
      }
      justCapturedNeed = true;
    }
  } else if (isTechnicianApplicationIntent(cleanCurrent) && (!state.need || (state.need || "").toLowerCase().startsWith("empleo"))) {
    state.need = "Afiliación Técnicos ATOMIC (Instaladores y Precios de Integrador)";
    state.needQuery = "afiliacion tecnico atomic";
    state.presentationSlug = "seguridad";
    justCapturedNeed = true;
  } else if (isSalesEmploymentIntent(cleanCurrent) && !state.need) {
    state.need = "Empleo y Reclutamiento Vendedores ATOMIC (Trabajo Remoto)";
    state.needQuery = "empleo vendedor atomic";
    state.presentationSlug = null;
    justCapturedNeed = true;
  } else if (/^[123]$/.test(lowCurrent) && !state.need) {
    if (lowCurrent === "1") {
      state.need = "Seguridad (cámaras, cercos, cerraduras o videoporteros)";
      state.needQuery = "camara videoportero cerradura cerco";
      state.presentationSlug = "seguridad";
    } else if (lowCurrent === "2") {
      state.need = "Smartphones, Laptops, PCs o Consolas";
      state.needQuery = "laptop iphone xiaomi playstation";
      state.presentationSlug = "smartphones-laptops-pcs";
    } else {
      state.need = "Energía, Iluminación, Hogar o Sistemas";
      state.needQuery = "generador panel solar lampara sistema";
      state.presentationSlug = "energia";
    }
    justCapturedNeed = true;
  } else if (canCaptureNewNeed) {
    const dev = detectDeviation(cleanCurrent);
    if (dev.type === "NONE") {
      state.need = cleanNeedForDisplay(cleanCurrent);
      state.needQuery = cleanCurrent;
      if (curSlug) state.presentationSlug = curSlug;
      justCapturedNeed = true;
    }
  } else if (!state.need) {
    for (const prevTxt of inboundBodies.slice(0, -1).reverse()) {
      const w = normalizeQueryWords(prevTxt);
      const s = detectPresentationSlug(prevTxt);
      if ((w.length > 0 || s) && detectDeviation(prevTxt).type === "NONE") {
        state.need = cleanNeedForDisplay(prevTxt);
        state.needQuery = prevTxt;
        if (s) state.presentationSlug = s;
        break;
      }
    }
  }

  const isRecruitmentNeed =
    (state.need || "").toLowerCase().startsWith("afiliación técnicos") ||
    (state.need || "").toLowerCase().startsWith("empleo y reclutamiento");

  if (
    !isRecruitmentNeed &&
    (/\b(cita|visita|agendar|agenda|t[eé]cnico|revisi[oó]n presencial|ir a su oficina|el labrador|oficina|probarla|probar|acordar cita|hablar con asesor)\b/i.test(
      lowCurrent
    ) ||
      (Boolean(state.need) && !justCapturedNeed && (lowCurrent === "2" || (Boolean(state.targetDate) && lowCurrent === "1"))))
  ) {
    wantsAppointmentNow = true;
    state.appointmentStage = state.location && state.targetDate ? "CONFIRMED_FOR_HUMAN" : "REQUESTED";
  }

  if (humanHandoffNow && Boolean(state.need)) {
    state.humanHandoffRequested = true;
    state.appointmentStage = "CONFIRMED_FOR_HUMAN";
  }

  if (lowCurrent === "1") state.preferredOptionHint = "OPTION_1";
  else if (lowCurrent === "2") state.preferredOptionHint = "OPTION_2";
  else if (lowCurrent === "3") state.preferredOptionHint = "OPTION_3";
  else state.preferredOptionHint = null;

  state.updatedAt = Date.now();
  return {
    state,
    justCapturedNeed,
    justCapturedLocation,
    justCapturedDate,
    justCapturedBilling,
    wantsAppointmentNow,
    switchedAdTopic,
    humanHandoffNow,
    isClosingNegative,
    wantsCheaperOptions,
  };
}

export function determineNextSlot(state: SalesSessionState): NextSlotTarget {
  if (state.turnCount >= MAX_BOT_ITERATIONS - 1) return "HANDOFF_LIMIT_20";
  if (!state.need) return "NEED";
  if (!state.location) return "LOCATION";
  if (!state.targetDate) return "TARGET_DATE";
  return "APPOINTMENT_CLOSE";
}

export function composeDeterministicSpecialistReply(params: {
  contactName: string;
  currentMessage: string;
  state: SalesSessionState;
  nextTurn: number;
  products: CatalogProductHit[];
  deviation: { type: DeviationType; hint?: string };
  justCapturedNeed: boolean;
  justCapturedLocation: boolean;
  justCapturedDate: boolean;
  wantsAppointmentNow: boolean;
  justCapturedBilling?: boolean;
  humanHandoffNow?: boolean;
  isClosingNegative?: boolean;
  wantsCheaperOptions?: boolean;
  isReturningClient?: boolean;
}): string {
  const {
    contactName,
    currentMessage,
    state,
    nextTurn,
    products,
    deviation,
    justCapturedLocation,
    justCapturedDate,
    wantsAppointmentNow,
    justCapturedBilling = false,
    humanHandoffNow = false,
    isClosingNegative = false,
    wantsCheaperOptions = false,
    isReturningClient = false,
  } = params;

  const firstName =
    contactName && contactName !== "Cliente WhatsApp" && !/^\+?\d+$/.test(contactName.replace(/^~/, "").trim())
      ? contactName.replace(/^~/, "").trim().split(/\s+/)[0]
      : "";
  const saludo = firstName ? `¡Hola ${firstName}!` : "¡Hola!";
  const nextSlot = determineNextSlot(state);
  const presLink = state.presentationSlug
    ? `https://atomiccotizador.shop/presentaciones/${state.presentationSlug}`
    : `https://atomiccotizador.shop/presentaciones`;

  const cleanCurrent = stripMetaPrefix(currentMessage);
  const lowMsg = cleanCurrent.toLowerCase().trim();

  // ═══ CASE 0: ITERATION 20 REACHED — FINAL CLOSING & HANDOFF TO HUMAN ADVISOR ═══
  if (nextTurn >= MAX_BOT_ITERATIONS) {
    return (
      `${firstName ? `${firstName}, ` : ""}completamos nuestro registro de asesoría automatizada (${MAX_BOT_ITERATIONS}/${MAX_BOT_ITERATIONS}) para que un especialista humano cierre tu caso sin demoras:\n\n` +
      `📋 *Resumen:*\n` +
      `• *Necesidad:* ${state.need || "Por confirmar"}${state.quantityHint ? ` (${state.quantityHint} u.)` : ""}\n` +
      `• *Ubicación:* ${state.location || "Por confirmar"}\n` +
      `• *Fecha estimada:* ${state.targetDate || "Por definir"}\n` +
      (state.cedulaRuc ? `• *RUC/Cédula:* ${state.cedulaRuc}\n` : "") +
      `• *Modalidad:* ${state.isQuito ? "Cita presencial / visita técnica GRATIS en Quito (o matriz Sector El Labrador)" : "Asesoría en vivo + envío asegurado nacional"}\n\n` +
      `Un asesor comercial toma este chat desde este momento.`
    );
  }

  // ═══ CASE 0B: GRACEFUL NEGATIVE CLOSING (ANTI-SPAM) ═══
  if (isClosingNegative) {
    return (
      `${saludo} ¡Gracias por avisarnos! Quedamos a tu entera disposición en *ATOMIC Solutions Ecuador* para cualquier futuro requerimiento de tecnología, seguridad, energía o soporte técnico. ¡Que tengas un excelente día! 🤝`
    );
  }

  // ═══ CASE 0C: EXPLICIT HUMAN ADVISOR ESCALATION ═══
  if (humanHandoffNow) {
    if (state.need) {
      return (
        `${saludo} Con mucho gusto te comunico de inmediato con un *asesor comercial especialista* (tu chat ya quedó priorizado con tu resumen):\n\n` +
        `📋 *Requerimiento:* ${state.need}${state.quantityHint ? ` (${state.quantityHint} u.)` : ""}\n` +
        `• *Ubicación:* ${state.location || "Por confirmar"}\n` +
        `• *Fecha:* ${state.targetDate || "Por confirmar"}\n` +
        (state.cedulaRuc ? `• *Cédula/RUC:* ${state.cedulaRuc}\n` : "") +
        `\nUn asesor humano te responde por este mismo medio en minutos. Mientras tanto, si deseas agregar horario de cita o tu Cédula/RUC, escríbelo aquí.`
      );
    }
    return (
      `${saludo} Con gusto te transfiero con un *asesor comercial humano*. Solo indícame brevemente *qué equipo o solución estabas buscando* y tu *ubicación* (la visita técnica dentro de Quito es *GRATIS*) para que el especialista indicado te atienda directo.`
    );
  }

  // ═══ CASE 2B: TECHNICIAN AFFILIATE PROGRAM AD (4-QUESTION QUALIFIER + GROUP LINK) ═══
  if ((state.need || "").toLowerCase().startsWith("afiliación técnicos")) {
    if (state.turnCount === 0 || params.justCapturedNeed) {
      return (
        `${saludo} Gracias por tu interés en la red de *Técnicos Afiliados ATOMIC Industries* ⚡👷‍♂️.\n\n` +
        `1️⃣ *Ingresa ya al grupo oficial de Técnicos Ecuador* para recibir órdenes de trabajo, soporte y precios de integrador:\n${TECNICOS_ECUADOR_GROUP_URL}\n\n` +
        `2️⃣ Y respóndenos por aquí estos 4 datos para activarte:\n` +
        `• *Nombre completo y ciudad/sector* donde trabajas\n` +
        `• *Especialidad principal* (cámaras CCTV, barreras/motores, porteros/biométricos, cercos o electricidad)\n` +
        `• *¿Cuentas con herramienta propia y movilidad?*\n` +
        `• *¿Emites factura / nota de venta o trabajas por obra?*`
      );
    }
    return (
      `${saludo} ¡Excelente! Ya registramos tus datos en el área de *Técnicos Afiliados ATOMIC* (${cleanCurrent.slice(0, 80)}). ` +
      `Si aún no entras, súmate aquí al grupo oficial *Técnicos Ecuador*: ${TECNICOS_ECUADOR_GROUP_URL}\n\n` +
      `Nuestro coordinador técnico revisa tu perfil para asignarte trabajos y precios preferenciales de distribuidor.`
    );
  }

  // ═══ CASE 2C: SALES / REMOTE EMPLOYMENT RECRUITMENT (GROUP LINK + PORTAL + SCREENING) ═══
  if ((state.need || "").toLowerCase().startsWith("empleo y reclutamiento")) {
    if (state.turnCount === 0 || params.justCapturedNeed) {
      return (
        `${saludo} Gracias por postularte al equipo comercial de *ATOMIC Solutions / ATOMIC Electronics* 💼🚀.\n\n` +
        `1️⃣ *Únete ahora al grupo oficial de Reclutamiento y Vendedores* para recibir instrucciones y cupos disponibles:\n${HR_VENDEDORES_GROUP_URL}\n\n` +
        `2️⃣ Revisa los detalles y registra tu postulación en nuestro portal:\n🌐 ${HR_CONTRATACIONES_URL}\n\n` +
        `3️⃣ Respóndenos por aquí brevemente:\n` +
        `• *Nombre completo y ciudad*\n` +
        `• *Experiencia en ventas (llamadas/WhatsApp)*\n` +
        `• *Disponibilidad de horario y si cuentas con internet/celular o PC*`
      );
    }
    return (
      `${saludo} ¡Perfecto! Anotamos tu postulación en *ATOMIC Reclutamiento* (${cleanCurrent.slice(0, 80)}). ` +
      `Si aún no te unes, ingresa directo al grupo oficial de postulantes aquí:\n${HR_VENDEDORES_GROUP_URL}\n\n` +
      `Y recuerda completar tu ficha en ${HR_CONTRATACIONES_URL} para avanzar con Recursos Humanos.`
    );
  }

  // ═══ CASE 1: OFF-TOPIC / CORRUPTED / HALLUCINATED QUERY REDIRECTION ═══
  if (deviation.type !== "NONE") {
    let leadFix = "";
    if (deviation.type === "SELLING_TO_US") {
      leadFix = `${saludo} Gracias por escribirnos. En *ATOMIC Solutions Ecuador* vendemos exclusivamente equipos nuevos o certificados con garantía escrita y factura SRI (no compramos artículos usados de particulares).`;
    } else if (deviation.type === "EMPLOYMENT") {
      leadFix =
        `${saludo} Para postular a nuestras vacantes de *Vendedores / Asesores Comerciales en ATOMIC* 💼:\n\n` +
        `1️⃣ Únete directo al grupo oficial de *Reclutamiento ATOMIC*:\n${HR_VENDEDORES_GROUP_URL}\n\n` +
        `2️⃣ Y registra tu perfil en nuestro portal:\n🌐 ${HR_CONTRATACIONES_URL}`;
    } else if (deviation.type === "UNREALISTIC_DEMAND_OR_HALLUCINATION") {
      leadFix = `${saludo} Trabajamos únicamente con precios oficiales de catálogo, factura electrónica SRI y cobertura verificada (*la visita técnica presencial es GRATIS exclusivamente dentro de Quito*).`;
    } else {
      leadFix = `${saludo} Mi función en este canal es exclusivamente asesorarte en compras, cotizaciones y proyectos de *ATOMIC Solutions Ecuador* (Seguridad, Energía, Iluminación, Hogar, Cómputo, Consolas, Repuestos y Sistemas).`;
    }

    if (deviation.type === "EMPLOYMENT") {
      return `${leadFix}\n\nSi también eres técnico instalador (cámaras, cercos, barreras, porteros), únete al grupo de *Técnicos Ecuador*: ${TECNICOS_ECUADOR_GROUP_URL}`;
    }

    const followUp = !state.need
      ? `\n\nSi deseas cotizar algún equipo o proyecto, cuéntame *exactamente qué necesitas* o elige:\n1️⃣ Seguridad (cámaras, cercos, cerraduras, videoporteros)\n2️⃣ Celulares, Laptops, PCs o Consolas\n3️⃣ Energía, Iluminación, Hogar o Desarrollo Web/IA`
      : `\n\nRetomando tu interés en *${state.need}*, ${!state.location ? "compártenos tu *ubicación o ciudad/sector* para validar cobertura y opciones de cita." : "¿te gustaría acordar tu cita presencial o confirmar fecha estimada?"}`;

    return `${leadFix}${followUp}`;
  }

  // ═══ SPECIAL MULTIMEDIA / PING HANDLERS ═══
  const isAudioMsg = /^(🎤|🎵)/i.test(cleanCurrent) || /nota de voz|audio enviado/i.test(lowMsg);
  const isImageMsg = /^(📷)/i.test(cleanCurrent) || /imagen enviada/i.test(lowMsg);
  const isDocMsg = /^(📄|🏷️)/i.test(cleanCurrent);
  const isShortPing = /^(\?|hola\.?|buenas\.?|info\.?)$/i.test(lowMsg) && state.turnCount > 0;

  if (isAudioMsg && nextSlot === "NEED") {
    return (
      `${saludo} ¡Recibí tu nota de voz! Para atenderte de inmediato sin errores por este asistente automático, por favor escríbenos en *texto breve*:\n` +
      `• *Qué equipo o solución buscas*\n• *Tu ubicación* (recuerda que la visita en Quito es *GRATIS*)\n• *Fecha estimada*\n\n` +
      `O elige un número:\n1️⃣ Seguridad (cámaras, cercos, porteros)\n2️⃣ Celulares, Laptops, PCs o Consolas\n3️⃣ Energía, Iluminación, Hogar o Sistemas`
    );
  }
  if (isImageMsg && nextSlot === "NEED") {
    return (
      `${saludo} ¡Recibí tu imagen de referencia! Cuéntanos *qué modelo o proyecto estás cotizando*, tu *ubicación* (visita GRATIS dentro de Quito) y si tienes una *fecha destinada* para darte opciones disponibles inmediato o bajo pedido.`
    );
  }

  // ═══ CONTRACTUAL PRODUCT SNIPPET (ALIGNED WITH PVP IVA INC. IN /presentaciones) ═══
  const isDevSlug = state.presentationSlug === "desarrollo";
  const orderedProducts = wantsCheaperOptions ? [...products].sort((a, b) => a.price - b.price) : products;
  const productLines =
    orderedProducts.length > 0
      ? orderedProducts
          .slice(0, 3)
          .map((p) => {
            const avail = p.stock > 0 ? `Disponible inmediato (${p.stock} u.)` : "Bajo pedido inmediato";
            const priceLabel = isDevSlug ? `$${p.price.toFixed(2)} ref.` : `$${p.price.toFixed(2)} (PVP ref. IVA inc.)`;
            return `• *${p.name}* — *${priceLabel}* _(${avail})_`;
          })
          .join("\n")
      : "";

  const qtyEstimateLine =
    state.quantityHint && state.quantityHint >= 2 && orderedProducts[0] && !isDevSlug
      ? `\n🧮 _Estimado referencial x ${state.quantityHint} u. (${orderedProducts[0].name.slice(0, 32)}...): $${(
          orderedProducts[0].price * state.quantityHint
        ).toFixed(2)} — sujeto a revisión de escala en proforma SRI._`
      : "";

  const asksOurAddress = /\b(d[oó]nde est[aá]n|donde estan|d[oó]nde quedan|donde quedan|direcci[oó]n|su ubicaci[oó]n|tienda f[ií]sica|oficina|probarla|probar)\b/i.test(
    cleanCurrent
  );
  const addressPrefix = asksOurAddress
    ? `📍 Nuestra matriz está en *Quito Norte, Sector El Labrador* (atención con cita previa; puedes probar equipos en oficina o solicitar *visita técnica GRATIS dentro de Quito* y hacemos envíos asegurados a todo el país).\n\n`
    : "";

  const asksContraentregaOrBranch = /\b(contraentrega|contra entrega|pago al recibir|pagar al recibir|sucursal.*(?:guayaquil|cuenca|manta|ambato)|tienen local en)\b/i.test(
    lowMsg
  );
  const deliveryPolicyBanner = asksContraentregaOrBranch
    ? `🚚 *Modalidad nacional y pagos:* Nuestra sede física está en *Quito Norte (Sector El Labrador)* (pago presencial al probar o retirar en Quito). Para envíos asegurados a *${state.location || "otra ciudad"}*, realizamos videollamada mostrando equipo y factura electrónica SRI previa al despacho por Servientrega/transporte.\n\n`
    : "";

  const priceObjectionBanner = wantsCheaperOptions
    ? `💡 *Opciones ajustadas a presupuesto:* Te muestro las alternativas más accesibles en catálogo (también aceptamos tarjeta de crédito o escalas especiales por cantidad en proforma).\n\n`
    : "";

  const billingConfirmedBanner = justCapturedBilling && (state.cedulaRuc || state.email)
    ? `🧾 *¡Datos de proforma registrados!*${state.cedulaRuc ? ` Cédula/RUC: *${state.cedulaRuc}*` : ""}${
        state.email ? ` · Correo: *${state.email}*` : ""
      }. Nuestro asesor comercial emite tu proforma oficial con factura SRI y coordina la entrega.\n\n`
    : "";

  const mentionsTechnicianRole = /\b(instalador|integrador|soy t[eé]cnico|como t[eé]cnico|precios? de t[eé]cnico|distribuidor o t[eé]cnico|o t[eé]cnico\b|t[eé]cnico afiliado)\b/i.test(lowMsg);
  const mentionsB2BVolume = mentionsTechnicianRole || /\b(distribuidor|mayorista|descuento|por mayor|4 entradas|\d+\s+entradas|\d+\s+unidades)\b/i.test(
    lowMsg
  );
  const b2bBanner = mentionsB2BVolume
    ? `🤝 *Proyectos y Técnicos:* Manejamos precios escalonados por volumen y tarifas de integrador bajo proforma formal con RUC.${
        mentionsTechnicianRole
          ? `\n👷‍♂️ Únete directo al grupo oficial *Técnicos Ecuador ATOMIC*: ${TECNICOS_ECUADOR_GROUP_URL}`
          : ""
      }\n\n`
    : "";

  const mediaPrefix = isAudioMsg
    ? `🎤 ¡Recibí tu audio! Para darte precisión escrita aquí, avanzamos con tu consulta:\n\n`
    : isImageMsg
    ? `📷 ¡Recibí tu imagen! Avanzamos con tu requerimiento:\n\n`
    : isDocMsg
    ? `📄 ¡Recibí tu archivo! Seguimos avanzando:\n\n`
    : isShortPing
    ? `Aquí sigo atento para ayudarte de inmediato 👇\n\n`
    : "";

  const consoleComplianceNote =
    /\bmagia\b/i.test(lowMsg)
      ? `🎮 Nuestras consolas *PlayStation 4 Slim 1TB* se entregan *probadas, certificadas, con 2 controles, garantía escrita y factura SRI* (puedes probarla en persona en nuestra oficina Quito Norte Sector El Labrador antes de pagar).\n\n`
      : "";

  const needAck =
    state.turnCount === 0
      ? `${saludo} ${isReturningClient ? "¡Qué gusto saludarte nuevamente en *ATOMIC Solutions Ecuador*! " : "Bienvenido a *ATOMIC Solutions Ecuador*. "}`
      : justCapturedLocation && state.location
      ? `¡Gracias${firstName ? ` ${firstName}` : ""}! Registrado tu sector/ciudad: *${state.location}*. `
      : justCapturedDate && state.targetDate
      ? `¡Excelente! Anotada tu fecha estimada: *${state.targetDate}*. `
      : wantsAppointmentNow
      ? `¡Con gusto coordinamos esa cita para asesorarte mejor! `
      : firstName
      ? `¡Perfecto ${firstName}! `
      : "";

  const commonPrefixes = `${mediaPrefix}${addressPrefix}${deliveryPolicyBanner}${priceObjectionBanner}${billingConfirmedBanner}${b2bBanner}${consoleComplianceNote}`;

  // ═══ CASE 2: MISSING `NEED` ═══
  if (nextSlot === "NEED") {
    return (
      `${commonPrefixes}${saludo} Soy el especialista comercial de *ATOMIC Solutions Ecuador*.\n\n` +
      `Cuéntanos *exactamente qué equipo o proyecto necesitabas* (algunos artículos están *totalmente disponibles* y otros *bajo pedido inmediato*), además la *visita presencial dentro de Quito es GRATIS*.\n\n` +
      `Elige una categoría o escribe lo que buscas:\n` +
      `1️⃣ Seguridad (cámaras, cercos, cerraduras, videoporteros)\n` +
      `2️⃣ Smartphones, Laptops, PCs o Consolas\n` +
      `3️⃣ Energía solar/generadores, Iluminación, Hogar o Sistemas\n\n` +
      `🌐 Ver presentaciones: https://atomiccotizador.shop/presentaciones`
    );
  }

  // ═══ CASE 3: HAS `NEED`, MISSING `LOCATION` ═══
  if (nextSlot === "LOCATION") {
    const slugLine = state.presentationSlug ? `\n🌐 Presentación completa: ${presLink}` : "";
    const prodBlock =
      state.turnCount > 0 && !params.justCapturedNeed && !asksOurAddress && !wantsCheaperOptions
        ? `Seguimos con tu requerimiento de *${state.need}*${slugLine}\n\n`
        : productLines
        ? `Revisé nuestro inventario real para *${state.need}*:\n${productLines}${qtyEstimateLine}\n_(Algunos modelos están totalmente disponibles en stock y otros bajo pedido inmediato)_${slugLine}\n\n`
        : `Sobre *${state.need}*: contamos con soluciones *totalmente disponibles* y configuraciones *bajo pedido inmediato* con factura SRI y garantía oficial (ver línea: ${presLink}).\n\n`;

    const procLine = !state.processExplained
      ? `*Proceso:* 1) Confirmamos equipo y disponibilidad, 2) Acordamos *cita presencial* (visita *GRATIS dentro de Quito*, o videollamada si estás fuera) para asesorarte mejor, y 3) Entrega o instalación.\n\n`
      : "";

    return (
      `${commonPrefixes}${needAck}${prodBlock}${procLine}` +
      `📍 *Por favor compártenos tu ubicación* (sector de Quito o ciudad) para confirmar cobertura y opciones:\n` +
      `1️⃣ Confirmar disponibilidad exacta y proforma SRI\n` +
      `2️⃣ Acordar cita presencial (visita GRATIS en Quito)\n` +
      `3️⃣ Ver envío asegurado a provincia o retiro Sector El Labrador`
    );
  }

  // ═══ CASE 4: HAS `NEED` + `LOCATION`, MISSING `TARGET_DATE` ═══
  if (nextSlot === "TARGET_DATE") {
    const coverageNote = state.isQuito
      ? `Al ubicarte en *${state.location}*, la *visita presencial de revisión y asesoría dentro de Quito es 100% GRATIS* (o te atendemos con cita en Sector El Labrador).`
      : `Realizamos envíos asegurados hacia *${state.location}* con asesoría técnica previa por videollamada para validar cada detalle.`;

    const availNote = !state.availabilityExplained
      ? `\n\nTrabajamos con productos *totalmente disponibles para entrega inmediata* y otros *bajo pedido inmediato* según configuración.`
      : productLines === ""
      ? `\n\nEste requerimiento específico (*${state.need}*) se gestiona *bajo pedido inmediato* o según medición en cita (otros modelos están disponibles hoy mismo).`
      : `\n\n_(Algunos modelos están totalmente disponibles en stock y otros bajo pedido inmediato)_`;

    const prodMini = productLines ? `\n\nReferencias de catálogo:\n${productLines}${qtyEstimateLine}` : "";

    return (
      `${commonPrefixes}${needAck}${coverageNote}${availNote}${prodMini}\n\n` +
      `📅 *¿Tienes una fecha destinada* o estimada para la compra, entrega o visita? Elige o escríbela:\n` +
      `1️⃣ Esta semana (entrega o cita pronta)\n` +
      `2️⃣ Acordar cita presencial para revisar y asesorarte mejor\n` +
      `3️⃣ Solo estoy cotizando fecha próxima`
    );
  }

  // ═══ CASE 5: HAS `NEED` + `LOCATION` + `TARGET_DATE` -> APPOINTMENT CLOSE / ORDER CLOSE ═══
  const hasTimeSlot = /\b(\d{1,2}(:\d{2})?\s*(am|pm)|(?:9|10|11|12|14|15|16|17)h\d{0,2}|por la ma[ñn]ana|en la ma[ñn]ana|por la tarde|en la tarde)\b/i.test(
    lowMsg
  );
  const pickedOption1 = lowMsg === "1" || state.preferredOptionHint === "OPTION_1";
  const pickedOption2 = lowMsg === "2" || state.preferredOptionHint === "OPTION_2";
  const pickedOption3 = lowMsg === "3" || state.preferredOptionHint === "OPTION_3";

  const processSummary = !state.processExplained
    ? `\n\n*Proceso:* revisamos detalles técnicos juntos, confirmamos qué parte está *disponible de inmediato* o *bajo pedido inmediato* y emitimos proforma SRI.`
    : "";

  if (justCapturedBilling && state.cedulaRuc) {
    return (
      `${billingConfirmedBanner}📋 *Resumen listo para facturación y entrega:*\n` +
      `• *Producto/Proyecto:* ${state.need}${state.quantityHint ? ` (${state.quantityHint} u.)` : ""}\n` +
      `• *Ubicación:* ${state.location}\n` +
      `• *Fecha:* ${state.targetDate}\n` +
      `• *RUC/Cédula:* ${state.cedulaRuc}\n\n` +
      `Un asesor comercial toma este chat para enviarte tu proforma formal o confirmar retiro/cita en *Sector El Labrador*.`
    );
  }

  if (hasTimeSlot) {
    return (
      `${commonPrefixes}¡Anotado${firstName ? ` ${firstName}` : ""}! 🎯 Registré tu solicitud de *cita y revisión personalizada*:\n\n` +
      `• *Requerimiento:* ${state.need}${state.quantityHint ? ` (${state.quantityHint} u.)` : ""}\n` +
      `• *Ubicación:* ${state.location}${state.isQuito ? " (Visita técnica GRATIS en Quito)" : ""}\n` +
      `• *Fecha / Horario:* ${state.targetDate} (${cleanCurrent.slice(0, 60)})\n\n` +
      `Nuestro asesor te confirma el horario por este medio. Mientras tanto, indícame:\n` +
      `1️⃣ ¿Prefieres visita en tu dirección o atención en oficina (Sector El Labrador)?\n` +
      `2️⃣ ¿Deseas proforma formal con RUC/Cédula?`
    );
  }

  if (pickedOption1 || pickedOption2 || pickedOption3) {
    return (
      `${commonPrefixes}${saludo} Perfecto, avanzamos con *${state.need}* (*${state.location}*, fecha: *${state.targetDate}*).${
        productLines ? `\n\nDetalle de catálogo:\n${productLines}${qtyEstimateLine}` : ""
      }\n\n` +
      (pickedOption3
        ? `Indícanos exactamente qué *modelo, cantidad o nueva fecha* deseas ajustar para actualizar tu proforma.`
        : pickedOption2
        ? `Para confirmar *disponibilidad / pedido inmediato y proforma formal SRI*, compártenos nombre o razón social, Cédula/RUC y si prefieres retiro Sector El Labrador o envío.`
        : `Para dejar firme tu *cita presencial* ${state.isQuito ? "(visita GRATIS dentro de Quito)" : "(por videollamada o en matriz Quito El Labrador)"}, indícanos tu horario ideal (ej. *Mañana 10am* o *Tarde 3pm*) y dirección referencial.`)
    );
  }

  const faqSnippets: string[] = [];
  if (/\b(garant[ií]a)\b/i.test(lowMsg)) {
    faqSnippets.push("🛡️ *Garantía:* Todos los equipos cuentan con garantía oficial por escrito (vigencia según marca/modelo) y factura SRI.");
  }
  if (/\b(instalaci[oó]n|instalan|pueden ir a revisar)\b/i.test(lowMsg)) {
    faqSnippets.push(
      state.isQuito
        ? "🔧 *Revisión / Instalación:* Visitamos tu punto *GRATIS dentro de Quito* para inspeccionar y cotizar instalación certificada."
        : "🔧 *Soporte / Puesta en marcha:* Incluimos asesoría técnica remota en vivo y guía paso a paso (o coordinación de técnico)."
    );
  }
  if (/\b(tarjeta|pago|pagar|transferencia|efectivo)\b/i.test(lowMsg)) {
    faqSnippets.push("💳 *Pagos:* Aceptamos transferencia, depósito, efectivo y tarjeta de crédito/débito (consultar diferidos).");
  }
  if (/\b(factura|ruc|iva)\b/i.test(lowMsg)) {
    faqSnippets.push("🧾 *Factura SRI:* Emitimos factura electrónica autorizada; precios de presentaciones web refieren PVP con IVA incluido.");
  }
  if (/\b(demora|tiempo|env[ií]o|stock|disponible|precio|cuesta|vale|wifi|nube|4mp|cu[aá]ntas)\b/i.test(lowMsg)) {
    faqSnippets.push(
      `📦 *Stock y tiempos:* Manejamos ítems *totalmente disponibles para entrega inmediata* y otros *bajo pedido inmediato* (24h–72h según modelo).`
    );
  }

  const apptGuidance = state.isQuito
    ? `Para asesorarte mejor sobre *${state.need}*, acordemos una *cita presencial* (la visita dentro de Quito es *GRATIS*, o en matriz Sector El Labrador).`
    : `Para asesorarte mejor antes del despacho a *${state.location}*, podemos agendar una *cita de revisión por videollamada* (o presencial si visitas Sector El Labrador, Quito).`;

  const leadBlock =
    faqSnippets.length > 0
      ? `${commonPrefixes}${faqSnippets.join("\n")}`
      : `${commonPrefixes}${
          wantsAppointmentNow || state.appointmentStage === "CONFIRMED_FOR_HUMAN" || state.appointmentStage === "REQUESTED"
            ? `✅ Avance registrado: *${state.need}* · *${state.location}* · Fecha: *${state.targetDate}*. `
            : `${needAck}`
        }${apptGuidance}${processSummary}`;

  const closingOptions =
    `Elige cómo avanzar ahora:\n` +
    `1️⃣ *Confirmar horario de cita presencial* (9h30–12h30 o 14h30–17h30)\n` +
    `2️⃣ *Confirmar disponibilidad / pedido inmediato y proforma*\n` +
    `3️⃣ *Ajustar modelo, cantidad o fecha*\n\n` +
    `Indícame tu horario ideal o responde 1, 2 o 3.`;

  return `${leadBlock}${productLines ? `\n\nOpciones de catálogo:\n${productLines}${qtyEstimateLine}` : ""}\n\n${closingOptions}`.trim();
}
