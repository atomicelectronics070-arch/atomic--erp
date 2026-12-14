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
]);

const SYNONYMS: Record<string, string[]> = {
  camara: ["camara", "imou", "ezviz", "hikvision"],
  videoportero: ["videoportero", "portero", "kocom", "ds-kis212"],
  citofono: ["citofono", "collective", "kocom"],
  cerco: ["cerco", "jfl", "hagroy", "electrificador"],
  cerradura: ["cerradura", "yale", "tuya", "smart"],
  biometrico: ["senseface", "zkteco", "biometrico", "facial"],
  torniquete: ["torniquete", "ts1000", "fbl4000", "fht2300"],
  barrera: ["barrera", "ditec", "talanquera"],
  antena: ["antena", "antihurto", "mercury"],
  antihurto: ["antihurto", "mercury"],
  generador: ["generador", "solix", "anker"],
  solar: ["solar", "panel solar", "inversor", "longi"],
  lampara: ["lampara", "oraya", "zafira", "solena"],
  plancha: ["plancha", "pvc", "marmol", "wpc"],
  wpc: ["wpc", "ranurado", "marmol"],
  ps4: ["playstation", "ps4"],
  ps5: ["playstation", "ps5"],
  playstation: ["playstation", "ps4", "ps5"],
  consola: ["playstation", "ps5", "ps4", "pandora"],
  software: ["ecommerce", "ia-", "modular", "tienda en linea", "dev-"],
  tienda: ["DEV-ECOMMERCE", "tienda en linea"],
  bot: ["IA-BOT-WHATSAPP", "agente"],
  agente: ["IA-BOT", "IA-"],
};

// IMPORTANT ORDER: hogar (WPC/Marmol 'Panel') and iluminacion ('Luminaria Solar') BEFORE energia ('panel'/'solar')
const PRESENTATION_SLUG_RULES: Array<{ slug: string; regex: RegExp }> = [
  { slug: "hogar", regex: /(lavamanos|espejo|fregadero|encimera|campana|lavadora|microondas|m[aá]rmol|wpc|ranurado|plancha\s+pvc|calefactor|ducha|inodoro)/i },
  { slug: "iluminacion", regex: /(l[aá]mpara|luminaria|foco\s*(led|solar)?|cinta led|reflector|iluminaci[oó]n|oraya|zafira|solena)/i },
  { slug: "seguridad", regex: /(c[aá]mara|camarta|videoportero|portero|cit[oó]fono|cerco|jfl|hagroy|cerradura|biom[eé]tric|zkteco|torniquete|barrera|ditec|antihurto|antena|alarma)/i },
  { slug: "consolas", regex: /(playstation|ps4|ps5|xbox|nintendo|switch|consola|dualsense|dualshock|logitech g29|silla gamer|pandora)/i },
  { slug: "importacion", regex: /(repuesto|teclado.*laptop|pantalla.*laptop|flex|pin de carga|cooler|mayorista|importaci[oó]n|lote chino)/i },
  { slug: "smartphones-laptops-pcs", regex: /(iphone|samsung|xiaomi|poco\b|redmi|honor|pixel|tecno|infinix|ipad|tablet|laptop|macbook|notebook|nuc\b|all in one|aio|monitor|rtx|ryzen|procesador|celular|smartphone)/i },
  { slug: "energia", regex: /(generador|planta el[eé]ctrica|panel solar|paneles solares|solar|inversor|anker|solix|ups\b|regulador|cargador ev|wallbox|transformador)/i },
  { slug: "desarrollo", regex: /(tienda en l[ií]nea|e-?commerce|software|sistema modular|erp|inteligencia artificial|agente ia|chatbot|p[aá]gina web|crm)/i },
];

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

    const isGenericHeadline =
      !headline ||
      /^(atomic(\s+(industries|electronics|solutions|gaming))?|lead de anuncio|convocatoria|env[ií]anos un mensaje|whatsapp|producto de cat[aá]logo meta)$/i.test(
        headline
      );

    let effectiveTopic: string | null = null;
    if (!isGenericHeadline) {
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

export async function searchLiveCatalogProducts(queryText: string): Promise<CatalogProductHit[]> {
  const normQuery = stripMetaPrefix(queryText)
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
  const keywords = normalizeQueryWords(queryText);
  if (keywords.length === 0) return [];

  const primaryTerms = keywords.filter((k) => !SECONDARY_ACCESSORY_WORDS.has(k));
  const dbSearchTerms = primaryTerms.length > 0 ? primaryTerms : keywords;
  const querySlug = detectPresentationSlug(queryText);

  const isFullLaptopOrPcQuery =
    /\b(laptop|notebook|computador|pc|macbook)\b/i.test(normQuery) &&
    !/\b(repuesto|estuche|funda|mica|teclado|pantalla|cargador|flex|bateria|pad|mouse)\b/i.test(normQuery);

  try {
    const candidates = await prisma.product.findMany({
      where: {
        isDeleted: false,
        isActive: true,
        price: isFullLaptopOrPcQuery ? { gte: 120 } : { gt: 1 },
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

    // Extract key clean phrase words to give strong boost to exact model matches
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
          /\b(rizador|pestanas|brochas|maquillaje|cafetera|hervidor|bandeja.*huevos|flexometro|manguera flexible|sifon|inodoro|abrazadera)\b/i.test(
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
        if (/\bgenerador\b/i.test(normQuery) && !/\b(tonos|tester|lan|red|cable)\b/i.test(normQuery) && /\b(generador de tonos|tester|cable de red|cat 5)\b/i.test(nameNorm)) {
          return null;
        }
        if (/\bcerco\b/i.test(normQuery) && !/\bbateria\b/i.test(normQuery) && /\bbateria\b/i.test(nameNorm)) {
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
        if (
          /\b(laptop|notebook|computador|pc|macbook)\b/i.test(normQuery) &&
          !/\b(repuesto|estuche|funda|mica|teclado|pantalla|cargador|flex|bateria|pad|mouse)\b/i.test(normQuery)
        ) {
          if (/\b(estuche|funda|mica|protector|teclado|cargador|flex|soporte|bolso|mochila|bisagra|cable|pad\s*mouse|mouse\s*pad|alfombrilla)\b/i.test(nameNorm)) {
            return null;
          }
          if (item.price < 120) {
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

        // Exact model / multi-word bonus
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

    scored.sort((a, b) => b.score - a.score || b.stock - a.stock || a.price - b.price);
    return scored.slice(0, 4).map(({ score: _s, ...rest }) => rest);
  } catch {
    return [];
  }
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
    if (loc.length >= 3 && !/^(aqui|aca|donde|usted|suyo)/i.test(loc)) {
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

  // 2. Employment / HR requests
  if (
    /\b(empleo|vacante|postular|postulacion|postulación|hoja de vida|curriculum|cv|trabajar con ustedes|busco trabajo|quiero trabajar|puesto de trabajo|plan laboral|asesor comercial.*sueldo)\b/i.test(
      low
    )
  ) {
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
    /(c[aá]mara|camarta|videoportero|portero|cit[oó]fono|cerco|cerradura|biom[eé]tric|torniquete|barrera|antihurto|antena|generador|solar|panel|inversor|ups|l[aá]mpara|luminaria|foco|led|lavamanos|espejo|cocina|encimera|m[aá]rmol|wpc|celular|tel[eé]fono|iphone|samsung|xiaomi|poco|redmi|honor|laptop|macbook|pc|computador|monitor|rtx|ryzen|consola|ps4|ps5|xbox|nintendo|mando|control|repuesto|teclado|bater[ií]a|cargador|tienda|software|sistema|erp|bot|ia\b|precio|costo|cotiz|cita|visita|ubicaci[oó]n|quito|guayaquil|cuenca|ambato|santo domingo|stock|disponible|pedido|env[ií]o|hola|buenas|info|gracias|si|s[ií]|no|1|2|3|ma[ñn]ana|hoy|semana|lunes|martes|mi[eé]rcoles|jueves|viernes|s[aá]bado|descuento|t[eé]cnico|instalador|entradas|asesor|imagen|audio|nota de voz|documento)/i.test(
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
  wantsAppointmentNow: boolean;
  switchedAdTopic: boolean;
} {
  const state: SalesSessionState = existingState
    ? { ...createFreshSalesState(existingState.cycleId), ...existingState }
    : createFreshSalesState();

  const cleanCurrent = stripMetaPrefix(currentMessage);
  const lowCurrent = cleanCurrent.toLowerCase().trim();

  let justCapturedNeed = false;
  let justCapturedLocation = false;
  let justCapturedDate = false;
  let wantsAppointmentNow = false;
  let switchedAdTopic = false;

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

  // Extract Meta Ad referral payload (handles Fanpage generic headlines like "atomic industries")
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

  const isMediaOnlyPlaceholder = /^(🎤|🎵|📷|🎬|📄|🏷️|\?|ok|listo|dale|si|s[ií]|no|hablar con asesor)$/i.test(lowCurrent) ||
    /^(📷 Imagen enviada|🎤 Nota de voz|🎵 Audio enviado|🎬 Video enviado|📄 Documento)/i.test(cleanCurrent);

  const isPureChoiceOrMeta =
    /^[123]$/.test(lowCurrent) ||
    isMediaOnlyPlaceholder ||
    Boolean(curLoc && curWords.length === 0) ||
    Boolean(curDate && curWords.length === 0) ||
    asksAddressOrTimeOrAppointment;

  const canCaptureNewNeed =
    !isPureChoiceOrMeta &&
    (curWords.length > 0 || curSlug !== null) &&
    (!state.need ||
      hasExplicitProductSwitch ||
      (Boolean(curSlug) && curSlug !== state.presentationSlug && !curLoc && !curDate));

  // If user clicked a real Meta Ad referral (or a DIFFERENT ad in an existing chat), capture/switch topic cleanly!
  if (pauta?.effectiveTopic) {
    const prevLow = (state.need || "").toLowerCase();
    const newLow = pauta.effectiveTopic.toLowerCase();
    const isDifferentAd = Boolean(state.need) && prevLow !== newLow && !prevLow.includes(newLow.slice(0, 14));
    if (!state.need || isDifferentAd) {
      if (isDifferentAd) switchedAdTopic = true;
      state.need = cleanNeedForDisplay(pauta.effectiveTopic);
      state.needQuery = pautaCombinedText || pauta.effectiveTopic;
      state.presentationSlug = detectPresentationSlug(pautaCombinedText) || curSlug;
      justCapturedNeed = true;
    }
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

  if (
    /\b(cita|visita|agendar|agenda|t[eé]cnico|revisi[oó]n presencial|ir a su oficina|el labrador|oficina|probarla|probar|acordar cita|hablar con asesor)\b/i.test(
      lowCurrent
    ) ||
    (Boolean(state.need) && !justCapturedNeed && (lowCurrent === "2" || (Boolean(state.targetDate) && lowCurrent === "1")))
  ) {
    wantsAppointmentNow = true;
    state.appointmentStage = state.location && state.targetDate ? "CONFIRMED_FOR_HUMAN" : "REQUESTED";
  }

  if (lowCurrent === "1") state.preferredOptionHint = "OPTION_1";
  else if (lowCurrent === "2") state.preferredOptionHint = "OPTION_2";
  else if (lowCurrent === "3") state.preferredOptionHint = "OPTION_3";
  else state.preferredOptionHint = null;

  state.updatedAt = Date.now();
  return { state, justCapturedNeed, justCapturedLocation, justCapturedDate, wantsAppointmentNow, switchedAdTopic };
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
      `• *Necesidad:* ${state.need || "Por confirmar"}\n` +
      `• *Ubicación:* ${state.location || "Por confirmar"}\n` +
      `• *Fecha estimada:* ${state.targetDate || "Por definir"}\n` +
      `• *Modalidad:* ${state.isQuito ? "Cita presencial / visita técnica GRATIS en Quito (o matriz Sector El Labrador)" : "Asesoría en vivo + envío asegurado nacional"}\n\n` +
      `Un asesor comercial toma este chat desde este momento.`
    );
  }

  // ═══ CASE 1: OFF-TOPIC / CORRUPTED / HALLUCINATED QUERY REDIRECTION ═══
  if (deviation.type !== "NONE") {
    let leadFix = "";
    if (deviation.type === "SELLING_TO_US") {
      leadFix = `${saludo} Gracias por escribirnos. En *ATOMIC Solutions Ecuador* vendemos exclusivamente equipos nuevos o certificados con garantía escrita y factura SRI (no compramos artículos usados de particulares).`;
    } else if (deviation.type === "EMPLOYMENT") {
      leadFix = `${saludo} Este WhatsApp es exclusivamente comercial para ventas y asesoría técnica de *ATOMIC Solutions Ecuador* (no gestionamos postulaciones aquí; para vacantes visita https://atomiccotizador.shop/web/contrataciones).`;
    } else if (deviation.type === "UNREALISTIC_DEMAND_OR_HALLUCINATION") {
      leadFix = `${saludo} Trabajamos únicamente con precios oficiales de catálogo, factura electrónica SRI y cobertura verificada (*la visita técnica presencial es GRATIS exclusivamente dentro de Quito*).`;
    } else {
      leadFix = `${saludo} Mi función en este canal es exclusivamente asesorarte en compras, cotizaciones y proyectos de *ATOMIC Solutions Ecuador* (Seguridad, Energía, Iluminación, Hogar, Cómputo, Consolas, Repuestos y Sistemas).`;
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
  const productLines =
    products.length > 0
      ? products
          .slice(0, 3)
          .map((p) => {
            const avail = p.stock > 0 ? `Disponible inmediato (${p.stock} u.)` : "Bajo pedido inmediato";
            const priceLabel = isDevSlug ? `$${p.price.toFixed(2)} ref.` : `$${p.price.toFixed(2)} (PVP ref. IVA inc.)`;
            return `• *${p.name}* — *${priceLabel}* _(${avail})_`;
          })
          .join("\n")
      : "";

  const asksOurAddress = /\b(d[oó]nde est[aá]n|donde estan|d[oó]nde quedan|donde quedan|direcci[oó]n|su ubicaci[oó]n|tienda f[ií]sica|oficina|probarla|probar)\b/i.test(
    cleanCurrent
  );
  const addressPrefix = asksOurAddress
    ? `📍 Nuestra matriz está en *Quito Norte, Sector El Labrador* (atención con cita previa; puedes probar equipos en oficina o solicitar *visita técnica GRATIS dentro de Quito* y hacemos envíos asegurados a todo el país).\n\n`
    : "";

  const mentionsB2BVolume = /\b(t[eé]cnico|instalador|integrador|distribuidor|mayorista|descuento|por mayor|4 entradas|\d+\s+entradas|\d+\s+unidades)\b/i.test(
    lowMsg
  );
  const b2bBanner = mentionsB2BVolume
    ? `🤝 *Proyectos y Técnicos:* Manejamos precios escalonados por volumen y tarifas de integrador bajo proforma formal con RUC.\n\n`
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
      ? `${saludo} Bienvenido a *ATOMIC Solutions Ecuador*. `
      : justCapturedLocation && state.location
      ? `¡Gracias${firstName ? ` ${firstName}` : ""}! Registrado tu sector/ciudad: *${state.location}*. `
      : justCapturedDate && state.targetDate
      ? `¡Excelente! Anotada tu fecha estimada: *${state.targetDate}*. `
      : wantsAppointmentNow
      ? `¡Con gusto coordinamos esa cita para asesorarte mejor! `
      : firstName
      ? `¡Perfecto ${firstName}! `
      : "";

  // ═══ CASE 2: MISSING `NEED` ═══
  if (nextSlot === "NEED") {
    return (
      `${mediaPrefix}${addressPrefix}${saludo} Soy el especialista comercial de *ATOMIC Solutions Ecuador*.\n\n` +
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
      state.turnCount > 0 && !params.justCapturedNeed && !asksOurAddress
        ? `Seguimos con tu requerimiento de *${state.need}*${slugLine}\n\n`
        : productLines
        ? `Revisé nuestro inventario real para *${state.need}*:\n${productLines}\n_(Algunos modelos están totalmente disponibles en stock y otros bajo pedido inmediato)_${slugLine}\n\n`
        : `Sobre *${state.need}*: contamos con soluciones *totalmente disponibles* y configuraciones *bajo pedido inmediato* con factura SRI y garantía oficial (ver línea: ${presLink}).\n\n`;

    const procLine = !state.processExplained
      ? `*Proceso:* 1) Confirmamos equipo y disponibilidad, 2) Acordamos *cita presencial* (visita *GRATIS dentro de Quito*, o videollamada si estás fuera) para asesorarte mejor, y 3) Entrega o instalación.\n\n`
      : "";

    return (
      `${mediaPrefix}${addressPrefix}${b2bBanner}${consoleComplianceNote}${needAck}${prodBlock}${procLine}` +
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

    const prodMini = productLines ? `\n\nReferencias de catálogo:\n${productLines}` : "";

    return (
      `${mediaPrefix}${addressPrefix}${b2bBanner}${consoleComplianceNote}${needAck}${coverageNote}${availNote}${prodMini}\n\n` +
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

  if (hasTimeSlot) {
    return (
      `${addressPrefix}¡Anotado${firstName ? ` ${firstName}` : ""}! 🎯 Registré tu solicitud de *cita y revisión personalizada*:\n\n` +
      `• *Requerimiento:* ${state.need}\n` +
      `• *Ubicación:* ${state.location}${state.isQuito ? " (Visita técnica GRATIS en Quito)" : ""}\n` +
      `• *Fecha / Horario:* ${state.targetDate} (${cleanCurrent.slice(0, 60)})\n\n` +
      `Nuestro asesor te confirma el horario por este medio. Mientras tanto, indícame:\n` +
      `1️⃣ ¿Prefieres visita en tu dirección o atención en oficina (Sector El Labrador)?\n` +
      `2️⃣ ¿Deseas proforma formal con RUC/Cédula?`
    );
  }

  if (pickedOption1 || pickedOption2 || pickedOption3) {
    return (
      `${addressPrefix}${b2bBanner}${saludo} Perfecto, avanzamos con *${state.need}* (*${state.location}*, fecha: *${state.targetDate}*).${
        productLines ? `\n\nDetalle de catálogo:\n${productLines}` : ""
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
      ? `${mediaPrefix}${addressPrefix}${b2bBanner}${consoleComplianceNote}${faqSnippets.join("\n")}`
      : `${mediaPrefix}${addressPrefix}${b2bBanner}${consoleComplianceNote}${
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

  return `${leadBlock}${productLines ? `\n\nOpciones de catálogo:\n${productLines}` : ""}\n\n${closingOptions}`.trim();
}
