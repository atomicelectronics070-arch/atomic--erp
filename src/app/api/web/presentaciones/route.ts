import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { PRESENTATIONS_LIST, PRESENTATION_MAP, PresentationSlug } from "@/lib/data/presentationsConfig";
import { sanitizeProductImage, sanitizeProductPrice } from "@/lib/productSanitizer";

export const dynamic = "force-dynamic";

interface RawProductRow {
  id: string;
  name: string;
  sku: string | null;
  price: number;
  compareAtPrice: number | null;
  stock: number;
  images: string | null;
  description: string | null;
  specs: string | null;
  provider: string | null;
  category: { name: string; slug: string } | null;
}

function classifyProductToSubcategory(slug: PresentationSlug, p: RawProductRow): string | null {
  const cat = (p.category?.name || "").toLowerCase();
  const n = (p.name || "").toLowerCase();
  const prov = (p.provider || "").toLowerCase();

  if (slug === "seguridad") {
    if (cat === "cámaras de seguridad" || cat === "accesorios cctv y soportes") return "camaras";
    if (cat === "cerraduras inteligentes") return "cerraduras";
    if (cat === "control de acceso" || cat === "torniquetes y control peatonal") return "control-acceso";
    if (cat === "videoporteros y video botoneras" || cat === "porteros de audio y citofonía") return "videoporteros";
    if (cat === "kits de videoportero") return "kits-portero";
    if (cat === "chapas, manijas y barras antipánico") return "chapas";
    if (cat === "motores de portón y garaje" || cat === "barreras vehiculares") return "motores-barreras";
    if (cat === "alarmas") return "alarmas";
    if (cat === "transformadores" && /(12v|16\.5v|alarma|24v)/i.test(n)) return "alarmas";
    return null;
  }

  if (slug === "energia") {
    // Excluir ruido obvio (toners Epson/Lexmark o baterias/cargadores de laptop o camaras CCTV con solar)
    if (/(cleaning stock|maintenance tank|imaging unit|imagen unit|cámara|camara|bater[ií]a.*(hp|dell|lenovo|asus|acer|toshiba|macbook|radio hy|sony|panasonic))/i.test(n)) {
      return null;
    }
    if (cat === "generadores eléctricos & baterías portátiles" || /generador (el[eé]ctrico|a diesel|silencioso|diesel|gasolina)|soldadora \/ generador/i.test(n)) return "generadores";
    if (/(anker solix|estaci[oó]n de carga|estaci[oó]n de energ|bater[ií]a de litio lifepo4|bater[ií]a.*lifepo4)/i.test(n)) return "estaciones";
    if (cat === "paneles solares" || /(panel solar|paneles solares|conector.*mc4|kit paneles solares)/i.test(n)) return "paneles-solares";
    if (/inversor (off|solar|h[ií]brido)/i.test(n)) return "inversores";
    if (cat === "movilidad eléctrica & cargadores ev") return "movilidad-ev";
    if (cat === "transformadores") return "transformadores";
    if (cat === "ups y energía" || cat === "ups y reguladores" || /(ups |regulador de voltaje|bater[ií]a (forza|powest|powerex|xmart|de ups)|fuente de poder.*(w|80|plus))/i.test(n)) return "ups-baterias";
    return null;
  }

  if (slug === "iluminacion") {
    // Excluir polizones que no son luminarias
    if (/(dispensador de pasta|mini teclado tv|aspiradora|detectora de billetes|camara|cámara|medidor de potencia tl-510|proyector led yg300|speaker lg)/i.test(n)) {
      return null;
    }
    if (/^lampara (oraya|zafira|orvia|celara|viona|liora|mirae|solena|aurea|aurela|eridia|stella|velora|lyra|nova|andromeda|cirea|nebula|orion|vega)/i.test(n)) {
      return "sala-depto";
    }
    if (/(foco led.*wi[- ]?fi|bombillo led.*wi[- ]?fi|sengled|kasa 1000|shome-12|rgb\+w)/i.test(n)) return "smart-wifi";
    if (/(solar|reflector led)/i.test(n) && /(led|l[aá]mpara|lamp|foco|serie|luz)/i.test(n)) return "solar-exterior";
    if (/(cinta led|barra recargable.*pir|aro de luz|velador|sunset|atardecer|luz led rgb|luz nocturna|flotante|capybara|patito|medusa|goku)/i.test(n)) return "cintas-led";
    if (cat === "iluminacion" || /(tubo led|bombillo led|l[aá]mpara led|foco led|serie led)/i.test(n)) {
      if (/(emergencia|tubo led|soportes para tubo)/i.test(n)) return "emergencia-basica";
      return "cintas-led";
    }
    return null;
  }

  if (slug === "hogar") {
    if (/(lavamanos|inodoro|ducha|espejo.*light|chorro de masajes|rejilla para ducha)/i.test(n)) return "banos-espejos";
    if (cat === "cocina y extracción" || cat === "campanas extractoras" || /(fregadero|encimera|campana|sart[eé]n|olla|cafetera|licuadora|platero|tostadora|microondas|sandwichera)/i.test(n)) return "cocina-extraccion";
    if (cat === "línea blanca / electrodomésticos" || /(lavadora|secadora|refrigeradora|congelador|dispensador de agua)/i.test(n)) return "linea-blanca";
    if (cat === "acabados tipo mármol" || /(recubrimiento de pared|m[aá]rmol|vinil tipo|porcelanato|piso laminado|alfombra|papel adhesivo)/i.test(n)) return "acabados-deco";
    if (cat === "calefactores de ambiente" || cat === "mt-hogar" || /(calefactor|calef[oó]n|zapatera|aspiradora)/i.test(n)) return "organizacion-calef";
    return null;
  }

  if (slug === "importacion") {
    if (
      /^(rojo|azul|blanco|negro|gris|verde|amarillo|rosado|morado|celeste|naranja)$/i.test(n.trim()) ||
      n.includes("distribuidores de soluciones tecnol")
    ) {
      return null;
    }
    const isTechnicalSupply =
      prov.includes("multitecnologia") ||
      cat === "repuestos de laptop" ||
      cat === "repuestos laptops" ||
      cat === "componentes de pc" ||
      cat === "fuentes de poder" ||
      cat === "memorias ram" ||
      cat === "discos duros";
    if (!isTechnicalSupply) return null;
    if (/ventilador|cooler|\bfan\b|disipador|base gamer.*ventilador/.test(n)) return "ventiladores";
    if (/pin de carga|dc jack|puerto de carga/.test(n)) return "pines";
    if (/flex|cable de video|bisagra/.test(n)) return "flex";
    if (/teclado/.test(n)) return "teclados";
    if (/pantalla|display/.test(n) && !/soporte/.test(n)) return "pantallas";
    if (/bater[ií]a|banco de carga|power bank/.test(n)) return "baterias";
    if (/cargador|fuente de poder|adaptador.*(19v|20v|12v|tipo c)|estaci[oó]n de carga|regulador|\bups\b/.test(n)) return "cargadores";
    return "accesorios-tec";
  }

  if (slug === "desarrollo") {
    if (cat !== "sistemas informáticos a medida") return null;
    const sku = (p.sku || "").toUpperCase();
    if (sku.startsWith("DEV-ECOMMERCE")) return "dev-ecommerce";
    if (sku.startsWith("IA-")) return "dev-ia";
    if (sku.startsWith("DEV-MODULAR")) return "dev-modular";
    return "dev-ecommerce";
  }

  if (slug === "smartphones-laptops-pcs") {
    const isAccessoryOrNoise =
      /(funda|mica|vidrio|protector|cable |cargador|adaptador|soporte|holder|aud[ií]fono|manos libres|pasta t[eé]rmica|boquilla|trampa|limpiador|t[oó]ner|tinta|teclado para laptop|bater[ií]a para laptop|flex de video|pin de carga|dc jack|ventilador para|cooler para|vc-pantalla|caja fuerte|c[aá]mara ip|reloj smartwatch|pulsera inteligente|mi box|parlante|heatsink|hot plug|tarjeta rise|for server|r360|r470|r350|r650|t160|ml370)/i.test(
        n
      );
    if (isAccessoryOrNoise) return null;

    if (
      (cat === "tablets" || /\b(ipad|tablet|redmi pad|galaxy tab|surface pro|fire hd)\b/i.test(n)) &&
      !/digitalizador wacom.*firma/i.test(n) &&
      p.price >= 70
    ) {
      return "tablets";
    }

    if (
      cat === "celulares" ||
      (/\b(iphone|samsung galaxy (s|a|z|m|xcover)|redmi(?! pad)|xiaomi (mi|redmi|poco)|poco |honor (?!band)|tecno |infinix|google pixel|motorola|moto g|realme)\b/i.test(
        n
      ) &&
        !/galaxy tab|pencil|watch|buds|band/i.test(n) &&
        p.price >= 120)
    ) {
      return "smartphones";
    }

    if (
      (cat === "laptops" ||
        /^not\./i.test(n) ||
        /\b(laptop|notebook|macbook|thinkbook|ideapad|vivobook|inspiron|latitude|elitebook|probook|pavilion|rog strix|chromebook|satellite pro|aspire)\b/i.test(
          n
        )) &&
      !/^mbo |^mon |enclosure|ssd /i.test(n) &&
      p.price >= 150
    ) {
      return "laptops";
    }

    if (
      ((cat === "computadores" && !/^not\./i.test(n)) ||
        /\b(all in one|aio|nuc |asus nuc|msi cubi|thinkcentre|imac |cpu desktop|computador de escritorio|computador\/|pos system sat aio)\b/i.test(
          n
        )) &&
      !/(barra de sonido|soporte)/i.test(n) &&
      p.price >= 180
    ) {
      return "pcs-aio";
    }

    if (
      [
        "monitores",
        "procesadores",
        "tarjetas de video",
        "memorias ram",
        "discos duros",
        "motherboards",
        "fuentes de poder",
        "cases",
        "componentes de pc",
      ].includes(cat) &&
      !/case para smart phone|funda de|so-dimm.*1gb|dimm transcend 1gb/i.test(n)
    ) {
      return "monitores-hardware";
    }

    return null;
  }

  if (slug === "consolas") {
    const isConsoleNoise =
      /(modulo joystick|mix-140|consola de guardia|hikvision|fanvil|pantalla laptop|parlante england|soporte para laptop)/i.test(
        n
      ) ||
      ["componentes electrónicos", "porteros de audio y citofonía", "accesorios cctv y soportes", "telefonía lc", "repuestos de laptop"].includes(
        cat
      );
    if (isConsoleNoise) return null;

    if (/(racing wheel|volante|logitech g29|mayflash.*arcade)/i.test(n)) {
      return "simracing-arcade";
    }

    if (
      cat === "gaming & consolas" ||
      (/(aud[ií]fono|headset|diadema)/i.test(n) &&
        /(gamer|gaming|ps4|ps5|xbox|nintendo switch|turtle beach|logitech g|razer|hyperx|redragon|corsair)/i.test(n)) ||
      /(silla gamer|comp\. ps5|monitor lg gaming.*ps5|estuche nintendo switch)/i.test(n)
    ) {
      return "setup-audio-ssd";
    }

    if (
      cat === "controles de videojuegos" ||
      cat === "mandos para consolas" ||
      /(dualsense|dualshock|gamepad|control.*xbox|mando pro|8bitdo|flydigi|gamesir|wolverine|logitech g f310)/i.test(n)
    ) {
      return "mandos-controles";
    }

    if (
      cat === "consolas de video juegos" ||
      /(playstation 5|ps5 slim|playstation 4|ps4 slim|consola pandora|playstation portal|nintendo switch|xbox series)/i.test(n)
    ) {
      return "consolas-ps-arcade";
    }

    return null;
  }

  return null;
}

function formatProduct(p: RawProductRow, subId: string, subLabel: string) {
  const sanitized = sanitizeProductPrice(p.name, p.price, p.category?.name);
  const price = Math.round(sanitized.price * 100) / 100;
  let image = sanitizeProductImage(p.name, p.images, p.category?.name);
  const evMatch = image.match(/^\/ev-images\/cargador-(\d+)\.(jpeg|jpg|png)$/i);
  if (evMatch) {
    image = `/img/cargadores/ev_real_${evMatch[1]}.jpeg`;
  } else if (image.includes("sp-ao.shortpixel.ai/client/to_webp")) {
    const low = (p.name || "").toLowerCase();
    if (low.includes("iphone 17")) image = "/images/iphone/iphone-17-air-white.png";
    else if (low.includes("iphone 16 pro max")) image = "/images/iphone/iphone-16-pro-max.jpg";
    else if (low.includes("iphone")) image = "/images/iphone/iphone-16-black.jpg";
    else if (low.includes("samsung")) image = "/images/iphone/samsung-a16.jpg";
    else image = sanitizeProductImage(p.name, null, p.category?.name);
  }
  let specsObj: Record<string, any> | null = null;
  if (p.specs) {
    try {
      specsObj = JSON.parse(p.specs);
    } catch {
      specsObj = null;
    }
  }
  return {
    id: p.id,
    sku: p.sku || "SIN-SKU",
    name: p.name,
    price,
    stock: p.stock,
    image,
    categoryName: p.category?.name || "General",
    subcategoryId: subId,
    subcategoryLabel: subLabel,
    provider: p.provider || "ATOMIC",
    description: p.description || "",
    specs: specsObj,
  };
}

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const slugParam = (searchParams.get("slug") || "").trim().toLowerCase() as PresentationSlug | "";
    const subFilter = (searchParams.get("sub") || "ALL").trim();
    const search = (searchParams.get("search") || "").trim().toLowerCase();
    const minPrice = parseFloat(searchParams.get("minPrice") || "0") || 0;
    const maxPrice = parseFloat(searchParams.get("maxPrice") || "999999") || 999999;
    const sort = searchParams.get("sort") || "featured";
    const page = Math.max(1, parseInt(searchParams.get("page") || "1", 10) || 1);
    const limit = Math.min(60, Math.max(12, parseInt(searchParams.get("limit") || "24", 10) || 24));

    const allActive = await prisma.product.findMany({
      where: { isDeleted: false, isActive: true, price: { gt: 0 } },
      select: {
        id: true,
        name: true,
        sku: true,
        price: true,
        compareAtPrice: true,
        stock: true,
        images: true,
        description: true,
        specs: true,
        provider: true,
        category: { select: { name: true, slug: true } },
      },
      orderBy: { price: "asc" },
    });

    // Mode 1: Hub overview for all 6 presentations
    if (!slugParam || !PRESENTATION_MAP[slugParam]) {
      const summaries = PRESENTATIONS_LIST.map((cfg) => {
        const subMap = new Map(cfg.subcategories.map((s) => [s.id, s.label]));
        const matched: ReturnType<typeof formatProduct>[] = [];
        for (const row of allActive) {
          const sId = classifyProductToSubcategory(cfg.slug, row);
          if (sId) matched.push(formatProduct(row, sId, subMap.get(sId) || sId));
        }
        const prices = matched.map((m) => m.price).sort((a, b) => a - b);
        const previews = matched
          .filter((m) => m.image && !m.image.includes("unsplash.com"))
          .slice(0, 3);
        return {
          slug: cfg.slug,
          code: cfg.code,
          title: cfg.title,
          shortTitle: cfg.shortTitle,
          badge: cfg.badge,
          accentColor: cfg.accentColor,
          heroPitch: cfg.heroPitch,
          heroImage: cfg.heroImage,
          totalCount: matched.length,
          subcategoryCount: cfg.subcategories.length,
          priceMin: prices[0] ?? 0,
          priceMax: prices[prices.length - 1] ?? 0,
          previews: previews.length > 0 ? previews : matched.slice(0, 3),
        };
      });
      return NextResponse.json({ success: true, presentations: summaries });
    }

    // Mode 2: Full detail presentation for a specific slug
    const cfg = PRESENTATION_MAP[slugParam];
    const subLabelMap = new Map(cfg.subcategories.map((s) => [s.id, s.label]));

    const groupedBySub = new Map<string, ReturnType<typeof formatProduct>[]>();
    cfg.subcategories.forEach((s) => groupedBySub.set(s.id, []));

    const allMatched: ReturnType<typeof formatProduct>[] = [];
    for (const row of allActive) {
      const sId = classifyProductToSubcategory(slugParam, row);
      if (!sId) continue;
      const formatted = formatProduct(row, sId, subLabelMap.get(sId) || sId);
      allMatched.push(formatted);
      if (!groupedBySub.has(sId)) groupedBySub.set(sId, []);
      groupedBySub.get(sId)!.push(formatted);
    }

    // Subcategory stats with up to 3 real examples each
    const subcategories = cfg.subcategories.map((sub) => {
      const items = groupedBySub.get(sub.id) || [];
      const prices = items.map((x) => x.price).sort((a, b) => a - b);
      // Prioritize items with real non-fallback images for examples
      const sortedForPreview = [...items].sort((a, b) => {
        const aLocal = !a.image.includes("unsplash.com") ? 0 : 1;
        const bLocal = !b.image.includes("unsplash.com") ? 0 : 1;
        return aLocal - bLocal || a.price - b.price;
      });
      return {
        ...sub,
        count: items.length,
        priceMin: prices[0] ?? 0,
        priceMax: prices[prices.length - 1] ?? 0,
        examples: sortedForPreview.slice(0, 3),
      };
    });

    // Resolve inline dialog references from editorial sections (100% real products)
    const sectionReferences: Record<string, ReturnType<typeof formatProduct>[]> = {};
    for (const sec of cfg.sections) {
      const picked: ReturnType<typeof formatProduct>[] = [];
      const usedIds = new Set<string>();
      for (const q of sec.referenceQueries) {
        const qNorm = q.toLowerCase();
        const found =
          allMatched.find(
            (item) =>
              !usedIds.has(item.id) &&
              (item.sku.toLowerCase().includes(qNorm) || item.name.toLowerCase().includes(qNorm)) &&
              !item.image.includes("unsplash.com")
          ) ||
          allMatched.find(
            (item) =>
              !usedIds.has(item.id) &&
              (item.sku.toLowerCase().includes(qNorm) || item.name.toLowerCase().includes(qNorm))
          );
        if (found) {
          picked.push(found);
          usedIds.add(found.id);
        }
      }
      // Backfill if less than 2 found
      if (picked.length < 2) {
        for (const fallbackItem of allMatched) {
          if (!usedIds.has(fallbackItem.id)) {
            picked.push(fallbackItem);
            usedIds.add(fallbackItem.id);
          }
          if (picked.length >= 4) break;
        }
      }
      sectionReferences[sec.id] = picked;
    }

    // Filter product list for bottom catalog explorer
    let filtered = allMatched;
    if (subFilter !== "ALL") {
      filtered = filtered.filter((p) => p.subcategoryId === subFilter);
    }
    if (search) {
      const terms = search.split(/\s+/).filter(Boolean);
      filtered = filtered.filter((p) => {
        const hay = `${p.name} ${p.sku} ${p.subcategoryLabel} ${p.categoryName} ${p.provider}`.toLowerCase();
        return terms.every((t) => hay.includes(t));
      });
    }
    filtered = filtered.filter((p) => p.price >= minPrice && p.price <= maxPrice);

    // Sort
    if (sort === "price_asc") {
      filtered = [...filtered].sort((a, b) => a.price - b.price);
    } else if (sort === "price_desc") {
      filtered = [...filtered].sort((a, b) => b.price - a.price);
    } else if (sort === "name_asc") {
      filtered = [...filtered].sort((a, b) => a.name.localeCompare(b.name, "es"));
    } else {
      // 'featured': real images first, then diverse prices
      filtered = [...filtered].sort((a, b) => {
        const aFb = a.image.includes("unsplash.com") ? 1 : 0;
        const bFb = b.image.includes("unsplash.com") ? 1 : 0;
        if (aFb !== bFb) return aFb - bFb;
        return a.price - b.price;
      });
    }

    const totalFiltered = filtered.length;
    const totalPages = Math.max(1, Math.ceil(totalFiltered / limit));
    const safePage = Math.min(page, totalPages);
    const pagedProducts = filtered.slice((safePage - 1) * limit, safePage * limit);

    // Sample representative items across subcategories for clean PDF export
    const pdfItems: ReturnType<typeof formatProduct>[] = [];
    const seenPdf = new Set<string>();
    for (const sub of subcategories) {
      for (const ex of (groupedBySub.get(sub.id) || []).slice(0, 8)) {
        if (!seenPdf.has(ex.id)) {
          seenPdf.add(ex.id);
          pdfItems.push(ex);
        }
      }
    }

    return NextResponse.json({
      success: true,
      config: cfg,
      totalCount: allMatched.length,
      totalFiltered,
      page: safePage,
      limit,
      totalPages,
      subcategories,
      sectionReferences,
      products: pagedProducts,
      pdfItems: pdfItems.slice(0, 60),
    });
  } catch (err: any) {
    console.error("[api/web/presentaciones] error:", err);
    return NextResponse.json({ success: false, error: err?.message || "Error interno" }, { status: 500 });
  }
}
