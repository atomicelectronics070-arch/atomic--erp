import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export type TechCategoryId =
  | "cargadores"
  | "ventiladores"
  | "pantallas"
  | "teclados"
  | "baterias"
  | "flex"
  | "pines"
  | "ram"
  | "almacenamiento"
  | "fuentes"
  | "cases"
  | "cpus"
  | "motherboards"
  | "redes"
  | "impresoras"
  | "cctv"
  | "accesorios";

const COMPLETE_DEVICE_DISQUALIFY = [
  "celular",
  "telefono",
  "teléfono",
  "smartphone",
  "iphone",
  "xiaomi",
  "redmi",
  "poco ",
  "infinix",
  "tecno spark",
  "motorola",
  "galaxy a",
  "galaxy s",
  "galaxy z",
  "honor x",
  "honor magic",
  "realme",
  "oppo",
  "zte ",
  "tablet",
  "ipad",
  "kindle",
  "laptop dell",
  "laptop hp",
  "laptop asus",
  "laptop lenovo",
  "laptop acer",
  "laptop msi",
  "macbook",
  "notebook asus",
  "notebook hp",
  "notebook dell",
  "notebook lenovo",
  "all-in-one",
  "all in one",
  "computador de escritorio",
  "computadora de escritorio",
  "cpu desktop",
  "cpu de escritorio",
  "imac",
  "mac mini",
  "mini pc",
  "minipc",
];

function safeParseImages(raw: string | null): string[] {
  if (!raw || raw === "null" || raw === "[]") return [];
  const trimmed = raw.trim();
  if (trimmed.startsWith("http") || trimmed.startsWith("/")) return [trimmed];
  try {
    let parsed = JSON.parse(trimmed);
    if (typeof parsed === "string") {
      try {
        parsed = JSON.parse(parsed);
      } catch {
        // ignore nested parse error
      }
    }
    if (Array.isArray(parsed)) return parsed.filter((x) => typeof x === "string" && x.length > 0);
    if (typeof parsed === "string" && parsed.length > 0) return [parsed];
  } catch {
    const matches = trimmed.match(/(https?:\/\/[^\s"\]]+)/g);
    if (matches) return matches;
  }
  return [];
}

function classifyTechItem(name: string, categoryName: string, providerName: string): TechCategoryId | null {
  const n = (name || "").toLowerCase().trim();
  const cat = (categoryName || "").toLowerCase();
  const prov = (providerName || "").toLowerCase();

  // Filter scraped color-swatch / non-product placeholder entries
  if (
    /^(rojo|azul|blanco|negro|gris|verde|amarillo|rosado|morado|celeste|naranja)$/i.test(n) ||
    n.includes("distribuidores de soluciones tecnol")
  ) {
    return null;
  }

  // Exclude complete consumer devices unless clearly a replacement part or accessory
  const hasPartAllowKeyword =
    /(para laptop|para dell|para hp|para asus|para lenovo|para acer|repuesto|pantalla|teclado|bater[ií]a|cargador|ventilador|cooler|flex|bisagra|pin de carga|dc jack|estuche|funda|bolso|mochila|base|soporte)/.test(
      n
    );
  if (!hasPartAllowKeyword && COMPLETE_DEVICE_DISQUALIFY.some((kw) => n.includes(kw))) {
    return null;
  }

  // Priority classification matching MultiTecnologia V&V & hardware distribution taxonomy
  if (/ventilador|cooler|\bfan\b|disipador|base gamer.*ventilador|pasta t[eé]rmica/.test(n)) {
    return "ventiladores";
  }
  if (/pin de carga|dc jack|puerto de carga|jack power/.test(n)) {
    return "pines";
  }
  if (/flex|cable de video|cinta flex|bisagra/.test(n)) {
    return "flex";
  }
  if (/teclado/.test(n) && !/led cableado de 10 zonas/.test(n)) {
    return "teclados";
  }
  if (/pantalla|display|panel led/.test(n) && !/soporte/.test(n)) {
    return "pantallas";
  }
  if (
    /cargador|adaptador.*(19v|20v|12v|5v|9v|24v|tipo c|pd )|cubo carga|estaci[oó]n de carga/.test(n) &&
    !/auto el[eé]ctrico/.test(n)
  ) {
    return "cargadores";
  }
  if (/fuente de poder|\bpsu\b|poder \d+w|protector de voltaje|regleta|\bups\b|regulador/.test(n) || cat === "fuentes de poder" || cat === "ups y energía") {
    return "fuentes";
  }
  if (/bater[ií]a|banco de carga|power bank/.test(n) && !/panel de alarma/.test(n)) {
    return "baterias";
  }
  if (/\bram\b|ddr[345]|sodimm|so-dimm|dimm /.test(n) || cat === "memorias ram") {
    return "ram";
  }
  if (/\bssd\b|nvme|m\.2|disco duro|disco s[oó]lido|\bhdd\b|enclosure|caddy/.test(n) || cat === "discos duros") {
    return "almacenamiento";
  }
  if (/\bcase\b|gabinete|chasis/.test(n) && !/smart phone/.test(n)) {
    return "cases";
  }
  if (cat === "cases") {
    return "cases";
  }
  if (/procesador|\bryzen\b|core i[3579]|celeron|pentium/.test(n) || cat === "procesadores") {
    return "cpus";
  }
  if (/motherboard|tarjeta madre|placa madre|\bmbo\b/.test(n) || cat === "motherboards") {
    return "motherboards";
  }
  if (/epson|l3110|l4150|l210|damper|banda de transporte|bomba\/unidad de limpieza|esponja l\d|engranaje epson/.test(n)) {
    return "impresoras";
  }
  if (/router|switch|access point|antena|wifi|wireless|bluetooth|ethernet|rj45|patch|utp|modem|spliter/.test(n) || cat.includes("redes") || cat === "antenas") {
    return "redes";
  }
  if (/c[aá]mara|dvr|nvr|cctv|balun|videoportero|control de acceso/.test(n) || cat.includes("cámaras") || cat.includes("cctv") || cat.includes("control de acceso")) {
    return "cctv";
  }
  if (/cable|hdmi|vga|displayport|convertidor|adaptador|hub|capturadora|splitter|extension/.test(n) || cat === "cables") {
    return "accesorios";
  }

  if (
    prov.includes("multitecnologia") ||
    cat.includes("repuesto") ||
    cat.includes("componentes") ||
    cat.includes("accesorios computadoras")
  ) {
    return "accesorios";
  }

  return null;
}

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const providerFilter = searchParams.get("provider") || "";

    const rawProducts = await prisma.product.findMany({
      where: {
        isDeleted: false,
        isActive: true,
        OR: [
          { provider: { contains: "MultiTecnologia", mode: "insensitive" } },
          { category: { name: { contains: "Repuesto", mode: "insensitive" } } },
          { category: { name: { contains: "Componentes de PC", mode: "insensitive" } } },
          { category: { name: { contains: "Componentes Electrónicos", mode: "insensitive" } } },
          { category: { name: { contains: "Fuentes de Poder", mode: "insensitive" } } },
          { category: { name: { contains: "Memorias RAM", mode: "insensitive" } } },
          { category: { name: { contains: "Procesadores", mode: "insensitive" } } },
          { category: { name: { contains: "Motherboards", mode: "insensitive" } } },
          { category: { name: { contains: "Discos Duros", mode: "insensitive" } } },
          { category: { name: { contains: "Cases", mode: "insensitive" } } },
          { category: { name: { contains: "Accesorios Computadoras", mode: "insensitive" } } },
          { category: { name: { contains: "Redes", mode: "insensitive" } } },
          { category: { name: { contains: "UPS", mode: "insensitive" } } },
          { category: { name: { contains: "Cables", mode: "insensitive" } } },
        ],
      },
      select: {
        id: true,
        name: true,
        sku: true,
        price: true,
        images: true,
        description: true,
        provider: true,
        stock: true,
        category: { select: { name: true, slug: true } },
      },
      orderBy: [{ stock: "desc" }, { createdAt: "desc" }],
    });

    const cleanItems: any[] = [];
    const counts: Record<string, number> = {};

    for (const p of rawProducts) {
      const catName = p.category?.name || "";
      const provName = p.provider || "";

      if (providerFilter === "multitecnologia" && !provName.toLowerCase().includes("multitecnologia")) {
        continue;
      }

      const techCat = classifyTechItem(p.name, catName, provName);
      if (!techCat) continue;

      const parsedImages = safeParseImages(p.images);
      const firstImg = parsedImages.length > 0 ? parsedImages[0] : "";
      const hasWorkingImg = Boolean(
        firstImg &&
          (firstImg.startsWith("http") || firstImg.startsWith("/")) &&
          !firstImg.toLowerCase().includes("multitecnologiavyv.com") &&
          !firstImg.toLowerCase().includes("coretms.tecnomegastore.ec/assets/images/main/24/com")
      );

      counts[techCat] = (counts[techCat] || 0) + 1;

      cleanItems.push({
        id: p.id,
        name: p.name,
        sku: p.sku || null,
        price: Number(p.price || 0),
        stock: Number(p.stock || 0),
        provider: provName || "MultiTecnología / ATOMIC",
        categoryName: catName || "Distribución Tech",
        repuestoCategory: techCat,
        mainImage: firstImg,
        hasWorkingImg,
        description: p.description ? p.description.replace(/<[^>]*>/g, " ").trim().slice(0, 140) : "",
      });
    }

    // Prioritize items with real working photos first, then MultiTecnologia V&V, then price
    cleanItems.sort((a, b) => {
      if (a.hasWorkingImg !== b.hasWorkingImg) return a.hasWorkingImg ? -1 : 1;
      const aMulti = a.provider.toLowerCase().includes("multitecnologia") ? 1 : 0;
      const bMulti = b.provider.toLowerCase().includes("multitecnologia") ? 1 : 0;
      if (aMulti !== bMulti) return bMulti - aMulti;
      return a.name.localeCompare(b.name);
    });

    return NextResponse.json({
      success: true,
      total: cleanItems.length,
      counts,
      products: cleanItems,
    });
  } catch (error) {
    console.error("API /api/web/repuestos error:", error);
    return NextResponse.json(
      { success: false, total: 0, counts: {}, products: [], error: "Error cargando repuestos MultiTecnología" },
      { status: 500 }
    );
  }
}
