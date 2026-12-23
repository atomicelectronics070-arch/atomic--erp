import {
  isSalesEmploymentIntent,
  isTechnicianApplicationIntent,
  stripMetaPrefix,
} from "@/lib/whatsapp/salesSpecialist";

/**
 * Categorías oficiales de chats en WhatsApp CRM:
 * ÚNICAMENTE las áreas definidas en Presentaciones (/presentaciones) y Áreas Especializadas (/web),
 * más Empleo y Técnico.
 */
export type CrmAreaCategoryId =
  | "seguridad"
  | "energia"
  | "iluminacion"
  | "hogar"
  | "marmol"
  | "importacion"
  | "desarrollo"
  | "smartphones-laptops-pcs"
  | "consolas"
  | "industrial"
  | "empleo"
  | "tecnico";

export interface CrmAreaCategoryDef {
  id: CrmAreaCategoryId;
  label: string;
  shortLabel: string;
  icon: string;
  tagColor: string;
}

export const CRM_AREA_CATEGORIES: CrmAreaCategoryDef[] = [
  { id: "seguridad", label: "Seguridad", shortLabel: "Seguridad", icon: "🛡️", tagColor: "#E11D48" },
  { id: "energia", label: "Energía", shortLabel: "Energía", icon: "⚡", tagColor: "#F59E0B" },
  { id: "iluminacion", label: "Iluminación", shortLabel: "Iluminación", icon: "💡", tagColor: "#EAB308" },
  { id: "hogar", label: "Hogar", shortLabel: "Hogar", icon: "🏡", tagColor: "#10B981" },
  { id: "marmol", label: "Acabados & Mármol", shortLabel: "Mármol/WPC", icon: "🏛️", tagColor: "#0EA5E9" },
  { id: "importacion", label: "Distribución Dual", shortLabel: "Distribución", icon: "📦", tagColor: "#2563EB" },
  { id: "desarrollo", label: "Desarrollo & IA", shortLabel: "Desarrollo/IA", icon: "🤖", tagColor: "#06B6D4" },
  { id: "smartphones-laptops-pcs", label: "Smartphones & PCs", shortLabel: "Tech & PCs", icon: "💻", tagColor: "#3B82F6" },
  { id: "consolas", label: "Consolas", shortLabel: "Consolas", icon: "🎮", tagColor: "#8B5CF6" },
  { id: "industrial", label: "Maquinaria Industrial", shortLabel: "Industrial", icon: "🏗️", tagColor: "#64748B" },
  { id: "empleo", label: "Empleo", shortLabel: "Empleo", icon: "💼", tagColor: "#EC4899" },
  { id: "tecnico", label: "Técnico", shortLabel: "Técnico", icon: "🔧", tagColor: "#F97316" },
];

export const CRM_AREA_CATEGORY_MAP: Record<CrmAreaCategoryId, CrmAreaCategoryDef> = Object.fromEntries(
  CRM_AREA_CATEGORIES.map((c) => [c.id, c])
) as Record<CrmAreaCategoryId, CrmAreaCategoryDef>;

const KNOWN_PRESENTATION_SLUGS = new Set<CrmAreaCategoryId>([
  "seguridad",
  "energia",
  "iluminacion",
  "hogar",
  "marmol",
  "importacion",
  "desarrollo",
  "smartphones-laptops-pcs",
  "consolas",
  "industrial",
]);

// IDs oficiales de pautas Meta -> mapeo determinístico a su Área / Empleo / Técnico
export const META_AD_SOURCE_TO_CATEGORY: Record<string, CrmAreaCategoryId> = {
  // Técnicos Afiliados
  "120252087314920639": "tecnico",
  // Empleo / Reclutamiento
  "120252087324160639": "empleo",
  "122204399948971323": "empleo",
  "120251700192890639": "empleo",
  "120251179918190639": "empleo",
  "120251216968230639": "empleo",
  "PAUTA-RECLUTAMIENTO-30D": "empleo",
  // Seguridad (Cámaras, Videoporteros, Barreras, Control de Acceso)
  "120252890224260639": "seguridad",
  "120253019101440639": "seguridad",
  "120253018563870639": "seguridad",
  "120252938390920639": "seguridad",
  "120253019101570639": "seguridad",
  "120252084184600639": "seguridad",
  "120252890221310639": "seguridad",
  "120252938391860639": "seguridad",
  "120253019102460639": "seguridad",
  "120253019102900639": "seguridad",
  "122204390186971323": "seguridad",
  "120252905341670639": "seguridad",
  "120252890222580639": "seguridad",
  "120253019102210639": "seguridad",
  "122195878574971323": "seguridad",
  "PAUTA-VIDEOPORTEROS-RESIDENCIAL": "seguridad",
  // Consolas
  "120251926972160639": "consolas",
  "122203022474971323": "consolas",
  // Energía
  "120252101186780639": "energia",
};

function extractAllPautaSignals(rawText: string): {
  sourceIds: string[];
  adText: string;
} {
  const sourceIds: string[] = [];
  const adTextParts: string[] = [];
  const regex = /\[PAUTA_META:([\s\S]*?)\]/g;
  let match: RegExpExecArray | null;
  while ((match = regex.exec(rawText || "")) !== null) {
    try {
      const parsed = JSON.parse(match[1]);
      if (parsed.sourceId) sourceIds.push(String(parsed.sourceId).trim());
      const headline = String(parsed.headline || "").trim();
      const body = String(parsed.body || "").trim();
      if (headline && !/^atomic(\s+(industries|electronics|solutions|gaming))?$/i.test(headline)) {
        adTextParts.push(headline);
      }
      if (
        body &&
        !/cliente interactu[oó] con una pauta activa/i.test(body) &&
        !/lead proveniente de campa[ñn]a/i.test(body)
      ) {
        adTextParts.push(body);
      }
    } catch {
      // Ignore malformed PAUTA_META
    }
  }
  return { sourceIds, adText: adTextParts.join(" ") };
}

export interface ChatCategoryClassificationInput {
  status?: string | null;
  adHeadline?: string | null;
  botSummary?: string | null;
  presentationSlug?: string | null;
  tagNames?: string[];
  adSourceIds?: string[];
  rawText?: string;
  inboundText?: string;
}

export function classifyChatByArea(input: ChatCategoryClassificationInput): CrmAreaCategoryId | null {
  const status = String(input.status || "").toUpperCase();
  const tagSet = new Set((input.tagNames || []).map((t) => t.toUpperCase()));
  const rawAll = [input.adHeadline || "", input.rawText || ""].join(" ");
  const clientMessagesOnly = stripMetaPrefix(input.inboundText || "").toLowerCase().trim();
  const pautaSignals = extractAllPautaSignals(input.inboundText ? `${input.inboundText} ${rawAll}` : rawAll);
  const allSourceIds = Array.from(new Set([...(input.adSourceIds || []), ...pautaSignals.sourceIds]));

  // Texto limpio del cliente + titular/cuerpo real del anuncio + necesidad extraída del cliente
  // IMPORTANTE: Nunca escaneamos menús genéricos salientes del bot (evita falsos "Iluminación" / "Industrial")
  const adHeadlineClean = (input.adHeadline || "").trim();
  const botSummaryNeed = (input.botSummary || "")
    .split("·")
    .filter((seg) => seg.trim().startsWith("Busca:"))
    .join(" ");
  const clientAndAdText = [
    adHeadlineClean,
    pautaSignals.adText,
    clientMessagesOnly,
    botSummaryNeed,
  ]
    .join(" ")
    .toLowerCase()
    .trim();

  // Sanitizar frases comparativas o comerciales de anuncios ("a técnicos que instalan y desaparecen", "soporte técnico directo")
  const clientAndAdSanitized = clientAndAdText
    .replace(/\b(?:a|o|con)\s+t[eé]cnicos\s+que\s+(?:instalan|desaparecen|no respond)/gi, " ")
    .replace(/\bsoporte\s*t[eé]cnico\s+directo\b/gi, " ")
    .trim();

  // 1. TÉCNICO: Técnicos Afiliados + Electricidad / Albañilería / Soporte Técnico explícito del cliente
  // IMPORTANTE: Las palabras genéricas de soporte/reparación/electricidad se evalúan en clientMessagesOnly
  // (texto real del cliente) y no en el copy comercial de anuncios como PS4 ("soporte técnico directo").
  const hasExplicitTechAdId = allSourceIds.some((id) => META_AD_SOURCE_TO_CATEGORY[id] === "tecnico");
  const hasKnownSalesAdId = allSourceIds.some(
    (id) => Boolean(META_AD_SOURCE_TO_CATEGORY[id]) && META_AD_SOURCE_TO_CATEGORY[id] !== "tecnico" && META_AD_SOURCE_TO_CATEGORY[id] !== "empleo"
  );
  const explicitTechSignalsSource = hasKnownSalesAdId ? clientMessagesOnly : clientAndAdSanitized;

  if (
    hasExplicitTechAdId ||
    isTechnicianApplicationIntent(explicitTechSignalsSource) ||
    /(afiliaci[oó]n\s*t[eé]cnicos|t[eé]cnicos\s*afiliados|red\s*de\s*t[eé]cnicos|personal\s*t[eé]cnico\s*afiliado|instalador(?:es)?\s*afiliado|t[eé]gnolo.*el[eé]ctric|t[eé]cn[oó]log.*el[eé]ctric|herramientas.*movilidad|trabajo\s*por\s*obra)/i.test(
      explicitTechSignalsSource
    ) ||
    (clientMessagesOnly.length > 0 &&
      /(soy\s*(?:un\s*)?t[eé](?:c|g)nic|tengo\s+experiencia\s+en\s+(?:cctv|electricidad|telecomunicaciones)|busco\s+trabajo.*t[eé]cnico|necesitan.*t[eé]cnico|electricidad\s*profesional|alba[ñn]iler[ií]a\s*profesional|tableros?\s*el[eé]ctric|acometida|cortocircuito|servicio\s*t[eé]cnico|soporte\s*t[eé]cnico|reparaci[oó]n\s+de|averiado|no\s+funciona\s+mi)/i.test(
        clientMessagesOnly
      ))
  ) {
    return "tecnico";
  }

  // 2. EMPLEO: Convocatorias, Reclutamiento y Postulantes de Ventas
  const hasExplicitEmploymentAdId = allSourceIds.some((id) => META_AD_SOURCE_TO_CATEGORY[id] === "empleo");
  const explicitEmploymentSource = hasKnownSalesAdId ? clientMessagesOnly : clientAndAdText;
  if (
    hasExplicitEmploymentAdId ||
    status === "AUTO_REGISTER" ||
    status === "REGISTRO_AUTOMATICO" ||
    isSalesEmploymentIntent(explicitEmploymentSource) ||
    /(empleo\s*y\s*reclutamiento|atomic\s*reclutamiento|oportunidad\s*de\s*trabajo\s*100%\s*remoto|convocatoria\s*oficial.*asesores|c[oó]digo\s*de\s*(?:verificaci[oó]n|trabajador)|quiero\s*registrarme|prop-2026-|postulaci[oó]n|hoja\s*de\s*vida|\bcurriculum\b|\bcv\b|trabajar\s*con\s*ustedes|busco\s*trabajo|quiero\s*trabajar|oportunidad\s*laboral|vacante\s*de\s*trabajo|sobre\s*el\s*trabajo)/i.test(
      explicitEmploymentSource
    )
  ) {
    return "empleo";
  }

  // 3. Mapeo exacto por ID oficial de campaña Meta
  for (const id of allSourceIds) {
    const mapped = META_AD_SOURCE_TO_CATEGORY[id];
    if (mapped) return mapped;
  }

  // 4. Clasificación temática exacta por Áreas / Presentaciones (solo texto del cliente + titular de pauta)
  if (
    /(m[aá]rmol|plancha\s*pvc|paneles?\s*pvc|panel(?:es)?\s*(?:ranurado|wpc|ac[uú]stico)|wpc\b|calacatta|marquina|acabados?\s*(?:tipo\s*m[aá]rmol|lujo))/i.test(
      clientAndAdText
    )
  ) {
    return "marmol";
  }

  if (
    /(luminaria|l[aá]mpara|cinta\s*led|reflector\s*(?:led|solar)|alumbrado|candelabro|iluminaci[oó]n|oraya|zafira|solena|\bfocos?\s*(?:led|solar|smart)?\b)/i.test(
      clientAndAdText
    ) &&
    !/\bc[aá]mara\b/i.test(clientAndAdText)
  ) {
    return "iluminacion";
  }

  if (
    /(playstation|\bps5\b|\bps4\b|\bps3\b|play\s*4|play\s*5|xbox|nintendo|switch|consola|pandora|mando|dualsense|dualshock|gamepad|joystick|simracing|logitech\s*g29|silla\s*gamer|videojuego|gamer|parlante|barra\s*de\s*sonido)/i.test(
      clientAndAdText
    )
  ) {
    return "consolas";
  }

  if (
    /(c[aá]mara|camarta|ezviz|imou|tapo|hilook|hikvision|dahua|\bdvr\b|\bnvr\b|\bcctv\b|videoportero|portero|cit[oó]fono|citofon[ií]a|kocom|diel|cerco\s*el[eé]ctrico|jfl|hagroy|cerradura|cerrojo|chapa|biom[eé]tric|zkteco|senseface|torniquete|barrera\s*(?:vehicular|articulada)|talanquera|ditec|antihurto|antena\s*antihurto|alarma|motor.*port[oó]n|corredizo|batiente|control\s*de\s*acceso|parqueadero|t[oó]tem)/i.test(
      clientAndAdText
    )
  ) {
    return "seguridad";
  }

  if (
    /(distribuci[oó]n|multitecnolog[ií]a|cat[aá]logo\s*e-?commerce|320\s*productos|repuesto.*laptop|cargador.*laptop|ventilador.*laptop|cooler.*laptop|teclado\s*para|pantalla\s*para|flex.*laptop|pin\s*de\s*carga|dc\s*jack|importaci[oó]n\s*directa|lote\s*chino)/i.test(
      clientAndAdText
    )
  ) {
    return "importacion";
  }

  if (
    /(m[aá]quina.*bloque|planta.*bloque|bloques?\s*de\s*(?:hormig[oó]n|concreto)|bloquera|adoqu[ií]n|mezcladora|carro\s*industrial|carretilla\s*industrial|maquinaria\s*industrial)/i.test(
      clientAndAdText
    )
  ) {
    return "industrial";
  }

  if (
    /(tienda\s*en\s*l[ií]nea|p[aá]gina\s*web|sitio\s*web|desarrollo\s*web|software\s*(?:erp|a medida)|erp\s*modular|sistema\s*modular|inteligencia\s*artificial|agente\s*ia|bot\s*(?:whatsapp|ia)|chatbot|automatizaci[oó]n|facturaci[oó]n\s*(?:electr[oó]nica|sri)|creaci[oó]n\s*de\s*contenido|agencia\s*(?:de\s*)?contenido|reels\s*para\s*negocios)/i.test(
      clientAndAdText
    )
  ) {
    return "desarrollo";
  }

  if (
    /(iphone|apple|macbook|ipad|smartwatch|kalobee|watch\s*4\s*pro|samsung|galaxy|xiaomi|redmi|poco\b|honor|pixel|tecno|infinix|celular|smartphone|tablet|laptop|notebook|computadora|all\s*in\s*one|\baio\b|asus\s*nuc|\bnuc\b|monitor\b|televisor|smart\s*tv|impresora|ecotank|epson|rtx\b|gtx\b|ryzen|core\s*i[3579]|disco\s*duro|adata|hd710|\bssd\b|\bnvme\b|memoria\s*ram|servidor|dji|drone?|mavic|avata|goggles|mini\s*4)/i.test(
      clientAndAdText
    )
  ) {
    return "smartphones-laptops-pcs";
  }

  if (
    /(generador|planta\s*el[eé]ctrica|anker|solix|c300|lifepo4|panel(?:es)?\s*solar(?:es)?|inversor|\bups\b|regulador|cargador\s*ev|wallbox|livoltek|auto\s*el[eé]ctrico|scooter|bicicleta\s*el[eé]ctrica|transformador|fuente.*(?:12v|24v)|banco\s*de\s*carga|power\s*bank|energ[ií]a\s*solar)/i.test(
      clientAndAdText
    )
  ) {
    return "energia";
  }

  if (
    /(cocina|encimera|horno|campana|inducci[oó]n|freidora|calefactor|calentador|lavadora|microondas|l[ií]nea\s*blanca|lavamanos|espejo\s*led|fregadero|inodoro|ducha|ba[ñn]o|dom[oó]tica|remodelaci[oó]n)/i.test(
      clientAndAdText
    )
  ) {
    return "hogar";
  }

  // 5. Presentation slug persistido por el especialista en estado del bot
  const slugHint = String(input.presentationSlug || "").toLowerCase() as CrmAreaCategoryId;
  if (KNOWN_PRESENTATION_SLUGS.has(slugHint)) {
    return slugHint;
  }

  // 6. Fallback directo a etiquetas CAT:* / rol cuando el chat aún no tiene pauta ni intención detectada
  for (const cat of CRM_AREA_CATEGORIES) {
    if (tagSet.has(`CAT:${cat.id.toUpperCase()}`)) {
      return cat.id;
    }
  }
  if (
    tagSet.has("TECNICO_AFILIADO") ||
    tagSet.has("CAT:TECNICOS") ||
    tagSet.has("CAT:SOPORTE") ||
    /(servicio\s*t[eé]cnico|soporte\s*t[eé]cnico|reparaci[oó]n|mantenimiento)/i.test(clientMessagesOnly || clientAndAdSanitized)
  ) {
    return "tecnico";
  }
  if (tagSet.has("EMPLEO") || tagSet.has("CAT:POSTULANTE")) {
    return "empleo";
  }

  return null;
}

export function getCrmRoleTypeForArea(
  areaId: CrmAreaCategoryId | null
): "CLIENTE" | "TECNICO_AFILIADO" | "EMPLEO" {
  if (areaId === "tecnico") return "TECNICO_AFILIADO";
  if (areaId === "empleo") return "EMPLEO";
  return "CLIENTE";
}
