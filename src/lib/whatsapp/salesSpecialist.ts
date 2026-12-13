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
};

const STOP_WORDS = new Set([
  "hola", "buenas", "buenos", "tardes", "dias", "noches", "precio", "precios",
  "tienen", "tiene", "costo", "cuanto", "cuantos", "cuanta", "cuantas", "vale",
  "quiero", "necesito", "busco", "deseo", "cotizar", "cotizacion", "proforma",
  "con", "una", "uno", "unos", "unas", "para", "por", "del", "las", "los",
  "casa", "empresa", "oficina", "local", "favor", "informacion", "info",
  "gracias", "cual", "cuales", "donde", "estan", "quedan", "ubicados",
  "ubicacion", "direccion", "sector", "ciudad", "stock", "ecuador", "sobre",
  "dispositivo", "atomic", "gaming", "disponible", "disponibilidad", "entrega",
  "este", "esta", "esto", "ese", "esa", "como", "puedo", "pueden", "tengo",
  "fecha", "cita", "visita", "presencial", "gratis", "hola!", "buen", "dia",
  "saludos", "ok", "dale", "listo", "perfecto", "genial", "claro", "verdad",
  // Date / time / payment / objection words that must NEVER act as product keywords
  "hoy", "ayer", "manana", "semana", "proxima", "proximo", "tarde", "noche",
  "lunes", "martes", "miercoles", "jueves", "viernes", "sabado", "domingo",
  "enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto",
  "septiembre", "octubre", "noviembre", "diciembre", "am", "pm", "hora", "horario",
  "garantia", "instalacion", "envio", "envios", "tarjeta", "efectivo",
  "transferencia", "factura", "demora", "tiempo", "incluye", "aceptan", "acepta",
  "hacen", "trae", "confirmen", "confirmenme", "confirmar", "siguen", "ahi",
  "todo", "todos", "todas", "algo", "mas", "algo", "probar", "probarla",
  // Generic edition suffixes & short filler words that cause noisy LIKE '%pro%' hits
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
  antihurto: ["antihurto", "mercury", "rf"],
  generador: ["generador", "diesel", "solix"],
  solar: ["solar", "panel solar", "inversor", "longi"],
  lampara: ["lampara", "oraya", "zafira", "solena", "led"],
  plancha: ["plancha", "pvc", "marmol", "wpc"],
  wpc: ["wpc", "ranurado", "marmol"],
  ps4: ["playstation", "ps4"],
  ps5: ["playstation", "ps5"],
  playstation: ["playstation", "ps4", "ps5"],
  consola: ["playstation", "ps5", "ps4", "pandora"],
  software: ["ecommerce", "ia-", "modular", "tienda en linea"],
  sistema: ["DEV-MODULAR", "DEV-ECOMMERCE", "IA-"],
  tienda: ["DEV-ECOMMERCE", "tienda en linea"],
  bot: ["IA-BOT-WHATSAPP", "agente"],
};

const PRESENTATION_SLUG_RULES: Array<{ slug: string; regex: RegExp }> = [
  { slug: "seguridad", regex: /(c[aá]mara|camarta|videoportero|portero|cit[oó]fono|cerco|jfl|hagroy|cerradura|biom[eé]tric|zkteco|torniquete|barrera|ditec|antihurto|antena|alarma)/i },
  { slug: "energia", regex: /(generador|solar|panel|inversor|anker|solix|ups|regulador|cargador ev|wallbox|transformador)/i },
  { slug: "iluminacion", regex: /(l[aá]mpara|luminaria|foco|cinta led|reflector|iluminaci[oó]n)/i },
  { slug: "hogar", regex: /(lavamanos|espejo|fregadero|encimera|campana|lavadora|microondas|m[aá]rmol|wpc|calefactor|ducha|inodoro)/i },
  { slug: "consolas", regex: /(playstation|ps4|ps5|xbox|nintendo|switch|consola|dualsense|dualshock|logitech g29|silla gamer|pandora)/i },
  { slug: "smartphones-laptops-pcs", regex: /(iphone|samsung|xiaomi|poco\b|redmi|honor|pixel|tecno|infinix|ipad|tablet|laptop|macbook|notebook|nuc\b|all in one|aio|monitor|rtx|ryzen|procesador|celular|smartphone)/i },
  { slug: "importacion", regex: /(repuesto|teclado|pantalla.*laptop|flex|pin de carga|cooler|mayorista|importaci[oó]n|lote chino)/i },
  { slug: "desarrollo", regex: /(tienda en l[ií]nea|e-?commerce|software|sistema modular|erp|inteligencia artificial|agente ia|chatbot|p[aá]gina web|crm)/i },
];

export function stripMetaPrefix(text: string): string {
  return (text || "")
    .replace(/\[PAUTA_META:[\s\S]*?\]\s*/g, "")
    .trim();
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
    // Skip pure numbers or storage units unless known model code
    if (/^\d+(am|pm|gb|tb|mp|w|kw|v|k)?$/i.test(fixed)) continue;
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
]);

function cleanNeedForDisplay(raw: string): string {
  return raw
    .replace(/^(?:hola(?:\s+atomic(?:\s+gaming)?)?|buenos?\s+d[ií]as|buenas?\s+tardes|buenas?\s+noches|saludos)[,!.\s]+/i, "")
    .replace(/^(?:quiero|necesito|busco|deseo|cotizar)\s+(?:unas?|unos|la|el|los|las)?\s*/i, "")
    .trim()
    .slice(0, 140) || raw.slice(0, 140);
}

export async function searchLiveCatalogProducts(queryText: string): Promise<CatalogProductHit[]> {
  const keywords = normalizeQueryWords(queryText);
  if (keywords.length === 0) return [];

  const primaryTerms = keywords.filter((k) => !SECONDARY_ACCESSORY_WORDS.has(k));
  const dbSearchTerms = primaryTerms.length > 0 ? primaryTerms : keywords;
  const querySlug = detectPresentationSlug(queryText);

  try {
    const candidates = await prisma.product.findMany({
      where: {
        isDeleted: false,
        isActive: true,
        price: { gt: 1 },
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
      take: 60,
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

        // Prevent door locks / fences / plumbing from ever leaking into consoles or smartphones searches
        if (
          (querySlug === "consolas" || querySlug === "smartphones-laptops-pcs") &&
          /\b(cerradura|chapa electrica|electroim|cerco|abrazadera|inodoro|lavamanos|porton)\b/i.test(hay)
        ) {
          return null;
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

        const totalScore = boundaryScore + (item.stock > 0 ? 0.5 : 0);
        const sanitized = sanitizeProductPrice(item.name, item.price, item.category?.name);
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

  // Check WhatsApp location pin
  const pinMatch = clean.match(/📍\s*Ubicación:\s*([^\n(]+)/i);
  if (pinMatch && pinMatch[1]) {
    const loc = pinMatch[1].trim();
    const isQ = /(quito|el labrador|carapungo|calderon|calderón|cumbay[aá]|tumbaco|valle de los chillos|sangolqu[ií]|conoco?to|quitumbe|la mariscal|carcel[eé]n|ponciano|cotocollao|kennedy|pichincha)/i.test(loc) || /ubicaci[oó]n:/i.test(clean);
    return { location: loc || "Ubicación compartida por GPS", isQuito: isQ };
  }

  const quitoZones = [
    "quito", "quito norte", "norte de quito", "quito sur", "sur de quito", "quito centro", "centro de quito",
    "el labrador", "labrador", "carapungo", "calderón", "calderon", "carcelén", "carcelen", "cotocollao",
    "ponciano", "kennedy", "la carolina", "carolina", "iñaquito", "inaquito", "mariscal", "solanda",
    "quitumbe", "chillogallo", "recreo", "villaflora", "cumbayá", "cumbaya", "tumbaco", "congreso",
    "san rafael", "sangolquí", "sangolqui", "conoco", "conocoto", "valle de los chillos", "los chillos",
    "pomasqui", "mitad del mundo", "tanda", "nayón", "nayon", "guamaní", "guamani", "ecuatoriana",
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

  // Generic "estoy en ..." / "sector ..."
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

  // Check phrasing like "no tengo fecha" / "cotizando por ahora"
  if (/(no tengo fecha|solo cotiz|a[uú]n no defino|pronto|para ver)/i.test(low)) {
    return "Por definir (en evaluación)";
  }

  return null;
}

export function detectDeviation(rawText: string): { type: DeviationType; hint?: string } {
  const clean = stripMetaPrefix(rawText);
  const low = clean.toLowerCase().trim();

  if (!low) return { type: "NONE" };

  // 1. Customer trying to sell their own used goods to ATOMIC (e.g., "me interesa vender mi consola")
  if (
    /\b(vender mi|te vendo|compran usados|les vendo|quiero venderles|aceptan en parte de pago|cambio mi .* por|permuta)\b/i.test(low)
  ) {
    return { type: "SELLING_TO_US" };
  }

  // 2. Employment / HR requests (now cleanly deflected because this bot is 100% pure sales specialist)
  if (
    /\b(empleo|vacante|postular|postulacion|postulación|hoja de vida|curriculum|cv|trabajar con ustedes|busco trabajo|quiero trabajar|puesto de trabajo|plan laboral|asesor comercial.*sueldo)\b/i.test(
      low
    )
  ) {
    return { type: "EMPLOYMENT" };
  }

  // 3. Personal assistant / non-sales meta commands (e.g. "Karen puedes escribir mensajes", "cuántos clientes subieron", "eres robot", "cuéntame un chiste")
  if (
    /\b(karen puedes|cu[aá]ntos clientes subieron|haz un resumen|env[ií]a un mensaje a|chiste|poema|canci[oó]n|hor[oó]scopo|pol[ií]tica|presidente|f[uú]tbol|receta|clima|tarea de|c[oó]digo python|eres un bot|eres humano|eres ia|novia|amigo|personal)\b/i.test(
      low
    )
  ) {
    return { type: "PERSONAL_OR_BOT_META" };
  }

  // 4. Unrealistic / hallucinated expectations (e.g., "garantía de por vida gratis", "ps5 en 100 dolares", "gratis todo")
  if (
    (/\b(ps5|playstation 5|iphone 17|iphone 16|macbook)\b/i.test(low) && /\b(50|80|100|120|150)\s*(d[oó]lares|\$)?\b/i.test(low)) ||
    /\b(garant[ií]a de 10 a[ñn]os|garant[ií]a eterna|env[ií]o gratis.*todo.*sin costo|visita gratis en guayaquil|regalado)\b/i.test(low)
  ) {
    return { type: "UNREALISTIC_DEMAND_OR_HALLUCINATION" };
  }

  // 5. Completely off-topic text with zero product/location/date/sales signals when long
  const hasSalesOrContextSignal =
    /(c[aá]mara|camarta|videoportero|portero|cit[oó]fono|cerco|cerradura|biom[eé]tric|torniquete|barrera|antihurto|antena|generador|solar|panel|inversor|ups|l[aá]mpara|foco|led|lavamanos|espejo|cocina|encimera|m[aá]rmol|wpc|celular|tel[eé]fono|iphone|samsung|xiaomi|poco|redmi|honor|laptop|macbook|pc|computador|monitor|rtx|ryzen|consola|ps4|ps5|xbox|nintendo|mando|control|repuesto|teclado|bater[ií]a|cargador|tienda|software|sistema|erp|bot|ia\b|precio|costo|cotiz|cita|visita|ubicaci[oó]n|quito|guayaquil|cuenca|ambato|santo domingo|stock|disponible|pedido|env[ií]o|hola|buenas|info|gracias|si|s[ií]|no|1|2|3|ma[ñn]ana|hoy|semana|lunes|martes|mi[eé]rcoles|jueves|viernes|s[aá]bado)/i.test(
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
): { state: SalesSessionState; justCapturedNeed: boolean; justCapturedLocation: boolean; justCapturedDate: boolean; wantsAppointmentNow: boolean } {
  const state: SalesSessionState = existingState
    ? { ...createFreshSalesState(existingState.cycleId), ...existingState }
    : createFreshSalesState();

  const cleanCurrent = stripMetaPrefix(currentMessage);
  const lowCurrent = cleanCurrent.toLowerCase().trim();

  let justCapturedNeed = false;
  let justCapturedLocation = false;
  let justCapturedDate = false;
  let wantsAppointmentNow = false;

  // Recover missed slots from recent inbound history if fresh state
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

  // Check if current message explicitly provides location or date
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

  // Check PAUTA_META headline too if present in currentMessage
  const metaMatch = currentMessage.match(/\[PAUTA_META:([\s\S]*?)\]/);
  let pautaHeadline = "";
  if (metaMatch && metaMatch[1]) {
    try {
      const parsed = JSON.parse(metaMatch[1]);
      if (parsed.headline && !parsed.headline.includes("Lead de Anuncio Meta") && !parsed.headline.includes("Convocatoria")) {
        pautaHeadline = parsed.headline;
      }
    } catch {}
  }

  // Check if current message contains a concrete product/project query
  const curWords = normalizeQueryWords(cleanCurrent);
  const curSlug = detectPresentationSlug(cleanCurrent);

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

  const isPureChoiceOrMeta =
    /^[123]$/.test(lowCurrent) ||
    Boolean(curLoc && curWords.length === 0) ||
    Boolean(curDate && curWords.length === 0) ||
    asksAddressOrTimeOrAppointment;

  const canCaptureNewNeed =
    !isPureChoiceOrMeta &&
    (curWords.length > 0 || curSlug !== null) &&
    (!state.need ||
      hasExplicitProductSwitch ||
      (Boolean(curSlug) && curSlug !== state.presentationSlug && !curLoc && !curDate));

  if (pautaHeadline && !state.need) {
    state.need = pautaHeadline;
    state.needQuery = pautaHeadline;
    state.presentationSlug = detectPresentationSlug(pautaHeadline) || curSlug;
    justCapturedNeed = true;
  } else if (/^[123]$/.test(lowCurrent) && !state.need) {
    // Customer picked category option 1, 2 or 3 from opening prompt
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

  // Check appointment intent or option "2" (after need is set) / option "1" (when targetDate is set)
  if (
    /\b(cita|visita|agendar|agenda|t[eé]cnico|revisi[oó]n presencial|ir a su oficina|el labrador|oficina|probarla|probar|acordar cita)\b/i.test(
      lowCurrent
    ) ||
    (Boolean(state.need) && !justCapturedNeed && (lowCurrent === "2" || (Boolean(state.targetDate) && lowCurrent === "1")))
  ) {
    wantsAppointmentNow = true;
    state.appointmentStage = state.location && state.targetDate ? "CONFIRMED_FOR_HUMAN" : "REQUESTED";
  }

  // Track numeric quick option choice cleanly
  if (lowCurrent === "1") state.preferredOptionHint = "OPTION_1";
  else if (lowCurrent === "2") state.preferredOptionHint = "OPTION_2";
  else if (lowCurrent === "3") state.preferredOptionHint = "OPTION_3";
  else state.preferredOptionHint = null;

  state.updatedAt = Date.now();
  return { state, justCapturedNeed, justCapturedLocation, justCapturedDate, wantsAppointmentNow };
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
    contactName && contactName !== "Cliente WhatsApp" && !/^\+?\d+$/.test(contactName.trim())
      ? contactName.trim().split(/\s+/)[0]
      : "";
  const saludo = firstName ? `¡Hola ${firstName}!` : "¡Hola!";
  const nextSlot = determineNextSlot(state);
  const presLink = state.presentationSlug
    ? `https://atomiccotizador.shop/presentaciones/${state.presentationSlug}`
    : `https://atomiccotizador.shop/presentaciones`;

  // ═══ CASE 0: ITERATION 20 REACHED — FINAL CLOSING & HANDOFF TO HUMAN ADVISOR ═══
  if (nextTurn >= MAX_BOT_ITERATIONS) {
    return `${firstName ? `${firstName}, ` : ""}he completado nuestro registro de asesoría automatizada (${MAX_BOT_ITERATIONS}/${MAX_BOT_ITERATIONS}) para atenderte sin demoras con un especialista humano:\n\n` +
      `📋 *Resumen de tu requerimiento:*\n` +
      `• *Necesidad:* ${state.need || "Por confirmar en llamada"}\n` +
      `• *Ubicación:* ${state.location || "Por confirmar"}\n` +
      `• *Fecha estimada:* ${state.targetDate || "Por definir"}\n` +
      `• *Modalidad:* ${state.isQuito ? "Cita presencial / visita técnica GRATIS en Quito (o matriz Sector El Labrador)" : "Asesoría en vivo + despacho asegurado"}\n\n` +
      `Un asesor comercial especialista toma este mismo chat desde este momento para cerrar detalles finales.`;
  }

  // ═══ CASE 1: OFF-TOPIC / CORRUPTED / HALLUCINATED QUERY REDIRECTION ═══
  if (deviation.type !== "NONE") {
    let leadFix = "";
    if (deviation.type === "SELLING_TO_US") {
      leadFix = `${saludo} Gracias por escribirnos. En *ATOMIC Solutions Ecuador* nos dedicamos exclusivamente a asesorar y vender equipamiento nuevo y certificado con factura SRI (no compramos artículos usados de particulares).`;
    } else if (deviation.type === "EMPLOYMENT") {
      leadFix = `${saludo} Este canal de WhatsApp es atención comercial exclusiva de *ATOMIC Solutions Ecuador* para venta de equipos y proyectos (no gestionamos postulaciones por este chat; para eso puedes revisar https://atomiccotizador.shop/web/contrataciones).`;
    } else if (deviation.type === "UNREALISTIC_DEMAND_OR_HALLUCINATION") {
      leadFix = `${saludo} Para darte información real y sin confusiones: manejamos únicamente precios oficiales de catálogo con factura electrónica SRI y cobertura verificada (*la visita técnica presencial es GRATIS exclusivamente dentro de Quito*).`;
    } else {
      leadFix = `${saludo} Mi especialidad en este WhatsApp es exclusivamente asesorarte en compras, cotizaciones y proyectos de *ATOMIC Solutions Ecuador* (Seguridad, Energía, Iluminación, Hogar, Cómputo, Consolas, Repuestos y Sistemas).`;
    }

    const followUp = !state.need
      ? `\n\nSi buscas cotizar o adquirir algún equipo, cuéntame *exactamente qué necesitas* o elige una opción:\n1️⃣ Seguridad (cámaras, cercos, cerraduras, videoporteros)\n2️⃣ Celulares, Laptops, PCs o Consolas\n3️⃣ Energía, Iluminación, Hogar o Desarrollo Web/IA`
      : `\n\nRetomando tu consulta sobre *${state.need}*, ${!state.location ? "por favor compártenos tu *ubicación o ciudad/sector* para indicarte disponibilidad y opciones de cita." : "¿te gustaría agendar tu cita presencial o confirmar fecha estimada?"}`;

    return `${leadFix}${followUp}`;
  }

  // ═══ BUILD PRODUCT AVAILABILITY SNIPPET FROM LIVE DB ═══
  const productLines =
    products.length > 0
      ? products
          .slice(0, 3)
          .map((p) => {
            const avail = p.stock > 0 ? `Disponible inmediato (${p.stock} u.)` : "Bajo pedido inmediato";
            return `• *${p.name}* — *$${p.price.toFixed(2)}* _(${avail})_`;
          })
          .join("\n")
      : "";

  const asksOurAddress = /\b(d[oó]nde est[aá]n|donde estan|d[oó]nde quedan|donde quedan|direcci[oó]n|su ubicaci[oó]n|tienda f[ií]sica|oficina)\b/i.test(
    stripMetaPrefix(currentMessage)
  );
  const addressPrefix = asksOurAddress
    ? `📍 Nuestra matriz está en *Quito Norte, Sector El Labrador* (atención con cita presencial previa; la *visita técnica dentro de Quito es GRATIS* y hacemos envíos a las 24 provincias).\n\n`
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

  // ═══ CASE 2: MISSING `NEED` (ASK EXACT REQUIREMENT + OFFER OPTIONS) ═══
  if (nextSlot === "NEED") {
    return (
      `${addressPrefix}${saludo} Soy el especialista comercial de *ATOMIC Solutions Ecuador*.\n\n` +
      `Cuéntanos *exactamente qué equipo, solución o proyecto necesitas* (algunos modelos los tenemos *totalmente disponibles* para entrega inmediata y otros *bajo pedido inmediato*), además *la visita técnica dentro de Quito es GRATIS*.\n\n` +
      `También puedes elegir una opción para avanzar:\n` +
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
      state.turnCount > 0 && !params.justCapturedNeed
        ? `Seguimos avanzando con tu requerimiento de *${state.need}*${slugLine}\n\n`
        : productLines
        ? `Revisé nuestro inventario real para *${state.need}*:\n${productLines}\n_(Manejamos equipos totalmente disponibles y otros bajo pedido inmediato)_${slugLine}\n\n`
        : `Sobre *${state.need}*: contamos con opciones *totalmente disponibles* en stock y otras *bajo pedido inmediato* con garantía oficial y factura SRI (puedes ver la línea en ${presLink}).\n\n`;

    const procLine = !state.processExplained
      ? `*Nuestro proceso es simple:* 1) Confirmamos exactamente lo que necesitas y su disponibilidad, 2) Acordamos una *cita presencial* (visita *GRATIS dentro de Quito*, o videollamada si estás fuera) para revisar detalles, y 3) Coordinamos entrega o instalación.\n\n`
      : "";

    return (
      `${addressPrefix}${needAck}${prodBlock}${procLine}` +
      `📍 *Por favor compártenos tu ubicación* (sector de Quito o ciudad) para confirmar cobertura y darte estas opciones:\n` +
      `1️⃣ Confirmar disponibilidad exacta y proforma\n` +
      `2️⃣ Acordar una cita presencial (visita GRATIS en Quito)\n` +
      `3️⃣ Ver envío asegurado a provincia o retiro en oficina Sector El Labrador`
    );
  }

  // ═══ CASE 4: HAS `NEED` + `LOCATION`, MISSING `TARGET_DATE` ═══
  if (nextSlot === "TARGET_DATE") {
    const coverageNote = state.isQuito
      ? `Como estás en *${state.location}*, te recordamos que la *visita presencial de revisión y asesoría dentro de Quito es 100% GRATIS* (o podemos recibirte con cita en nuestra matriz Sector El Labrador). `
      : `Cubrimos entregas seguras hacia *${state.location}* por Servientrega o transporte, con asesoría técnica previa por videollamada para validar cada detalle. `;

    const availNote = !state.availabilityExplained
      ? `\n\nEn nuestra tienda trabajamos con artículos *totalmente disponibles para entrega inmediata* y otros *bajo pedido inmediato* según la configuración que elijas.`
      : productLines === ""
      ? `\n\nEste requerimiento específico de *${state.need}* lo gestionamos *bajo pedido inmediato* (recuerda que otros equipos de catálogo están totalmente disponibles para entrega hoy mismo).`
      : `\n\n_(Algunos modelos están totalmente disponibles en stock y otros bajo pedido inmediato)_`;

    const prodMini = productLines ? `\n\nReferencias reales encontradas:\n${productLines}` : "";

    return (
      `${addressPrefix}${needAck}${coverageNote}${availNote}${prodMini}\n\n` +
      `📅 *¿Tienes alguna fecha destinada* o estimada para realizar la compra, entrega o visita? Cuéntame qué día prefieres o elige:\n` +
      `1️⃣ Esta semana (entrega o cita pronta)\n` +
      `2️⃣ Acordar cita presencial para revisar y asesorarte mejor\n` +
      `3️⃣ Solo estoy cotizando fecha próxima`
    );
  }

  // ═══ CASE 5: HAS `NEED` + `LOCATION` + `TARGET_DATE` -> APPOINTMENT CLOSE / ORDER CLOSE ═══
  const lowMsg = stripMetaPrefix(currentMessage).toLowerCase().trim();
  const hasTimeSlot = /\b(\d{1,2}(:\d{2})?\s*(am|pm)|(?:9|10|11|12|14|15|16|17)h\d{0,2}|por la ma[ñn]ana|en la ma[ñn]ana|por la tarde|en la tarde)\b/i.test(
    lowMsg
  );
  const pickedOption1 = lowMsg === "1" || state.preferredOptionHint === "OPTION_1";
  const pickedOption2 = lowMsg === "2" || state.preferredOptionHint === "OPTION_2";
  const pickedOption3 = lowMsg === "3" || state.preferredOptionHint === "OPTION_3";

  const processSummary = !state.processExplained
    ? `\n\n*Proceso de atención:* revisamos juntos los detalles técnicos, confirmamos qué parte está *disponible de inmediato* o *bajo pedido inmediato* y cerramos entrega/instalación con factura SRI.`
    : "";

  // Subcase 5A: User gave an hour/time or confirmed appointment
  if (hasTimeSlot) {
    return (
      `${addressPrefix}¡Anotado${firstName ? ` ${firstName}` : ""}! 🎯 He dejado registrada tu solicitud de *cita y revisión personalizada*:\n\n` +
      `• *Requerimiento:* ${state.need}\n` +
      `• *Ubicación:* ${state.location}${state.isQuito ? " (Visita técnica GRATIS en Quito)" : ""}\n` +
      `• *Fecha / Horario:* ${state.targetDate} (${stripMetaPrefix(currentMessage).slice(0, 60)})\n\n` +
      `Nuestro asesor comercial te confirma el horario exacto por este mismo medio. Mientras tanto, indícame:\n` +
      `1️⃣ ¿Prefieres visita en tu dirección o atención en oficina (Sector El Labrador)?\n` +
      `2️⃣ ¿Deseas que preparemos proforma formal con RUC/Cédula?`
    );
  }

  // Subcase 5B: User asked for proforma / immediate order / option 1, 2 or 3 after menu
  if (pickedOption1 || pickedOption2 || pickedOption3) {
    return (
      `${addressPrefix}${saludo} Perfecto, avanzamos directo con tu caso de *${state.need}* (*${state.location}*, fecha: *${state.targetDate}*).${
        productLines ? `\n\nDetalle de catálogo:\n${productLines}` : ""
      }\n\n` +
      (pickedOption3
        ? `Indícanos exactamente qué *modelo, cantidad o nueva fecha* deseas ajustar para actualizar tu cotización al instante.`
        : pickedOption2
        ? `Para confirmar tu *disponibilidad / pedido inmediato y proforma formal*, indícanos: nombre completo o razón social, número de Cédula/RUC y si deseas entrega a domicilio o retiro en oficina Sector El Labrador.`
        : `Para dejar firme tu *cita presencial* ${state.isQuito ? "(visita GRATIS dentro de Quito)" : "(por videollamada o en matriz Quito El Labrador)"}, indícanos tu rango horario ideal (ej. *Mañana 10am* o *Tarde 3pm*) y sector/dirección referencial.`)
    );
  }

  // Subcase 5C: Direct answers to common closing questions so turns stay non-repetitive & sharp
  const faqSnippets: string[] = [];
  if (/\b(garant[ií]a)\b/i.test(lowMsg)) {
    faqSnippets.push("🛡️ *Garantía:* Todos nuestros equipos incluyen garantía real por escrito contra defectos de fábrica y respaldo técnico local.");
  }
  if (/\b(instalaci[oó]n|instalan|pueden ir a revisar)\b/i.test(lowMsg)) {
    faqSnippets.push(
      state.isQuito
        ? "🔧 *Instalación / Revisión:* Realizamos visita técnica presencial *GRATIS dentro de Quito* para inspeccionar el punto exacto y cotizar instalación certificada."
        : "🔧 *Instalación / Soporte:* Incluimos asesoría técnica remota en vivo y manual de puesta en marcha (o coordinación de técnico según zona)."
    );
  }
  if (/\b(tarjeta|pago|pagar|transferencia|efectivo)\b/i.test(lowMsg)) {
    faqSnippets.push("💳 *Formas de pago:* Aceptamos transferencia bancaria, depósito, efectivo y tarjeta de crédito/débito (consultar diferidos vigentes).");
  }
  if (/\b(factura|ruc|iva)\b/i.test(lowMsg)) {
    faqSnippets.push("🧾 *Facturación:* Emitimos factura electrónica autorizada por el SRI en todas tus compras.");
  }
  if (/\b(demora|tiempo|env[ií]o|stock|disponible|precio|cuesta|vale|wifi|nube|4mp|cu[aá]ntas)\b/i.test(lowMsg)) {
    faqSnippets.push(
      `📦 *Stock y tiempos:* Contamos con opciones *totalmente disponibles para entrega hoy mismo* y configuraciones específicas *bajo pedido inmediato* (24h–72h según modelo).${
        productLines ? ` Valores referenciales arriba 👆.` : ""
      }`
    );
  }

  const apptGuidance = state.isQuito
    ? `Para asesorarte mejor sobre *${state.need}*, podemos acordar tu *cita presencial* (la visita dentro de Quito es *totalmente GRATIS*, o en matriz Sector El Labrador).`
    : `Para asesorarte mejor antes del despacho hacia *${state.location}*, podemos agendar una *cita de revisión por videollamada* (o presencial si visitas nuestra oficina en Quito, Sector El Labrador).`;

  const leadBlock =
    faqSnippets.length > 0
      ? `${addressPrefix}${faqSnippets.join("\n")}`
      : `${addressPrefix}${wantsAppointmentNow || state.appointmentStage === "CONFIRMED_FOR_HUMAN" || state.appointmentStage === "REQUESTED"
          ? `✅ Tengo registrado tu avance: *${state.need}* · Ubicación: *${state.location}* · Fecha: *${state.targetDate}*. `
          : `${needAck}`}${apptGuidance}${processSummary}`;

  const closingOptions =
    `Elige cómo deseas avanzar ahora:\n` +
    `1️⃣ *Confirmar horario de cita presencial* (Mañana 9h30–12h30 o Tarde 14h30–17h30)\n` +
    `2️⃣ *Confirmar disponibilidad inmediata / bajo pedido y proforma*\n` +
    `3️⃣ *Ajustar modelo, cantidad o fecha*\n\n` +
    `Indícame tu horario ideal o responde 1, 2 o 3 para avanzar de inmediato.`;

  return `${leadBlock}${
    productLines ? `\n\nOpciones aplicables:\n${productLines}` : ""
  }\n\n${closingOptions}`.trim();
}

