/**
 * Product Sanitizer Utility for ATOMIC ERP
 * Enforces realistic floor pricing for Ecuadorian market and high-quality category image fallbacks.
 */

export interface SanitizedPriceResult {
    price: number
    isSanitized: boolean
    originalPrice: number
    reason?: string
}

function normalize(text: string): string {
    return (text || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()
}

/**
 * Validates and sanitizes unrealistic product prices caused by corrupted scrapes or accessory miscategorization.
 */
export function sanitizeProductPrice(name: string, rawPrice: number, categoryName?: string): SanitizedPriceResult {
    const normName = normalize(name)
    const normCat = normalize(categoryName || "")
    const combined = `${normName} ${normCat}`
    const price = typeof rawPrice === "number" && !isNaN(rawPrice) ? rawPrice : 0

    // 1. Cerraduras Inteligentes / Smart Locks (no sobrescribir chapas mecánicas, tags/tarjetas ni accesorios de Control de Acceso)
    const isMechanicalOrAccessHardware =
        normCat === "chapas, manijas y barras antipanico" ||
        normCat === "control de acceso" ||
        combined.includes("electroim") ||
        combined.includes("electromagnet") ||
        combined.includes("soporte ") ||
        combined.includes("mortice") ||
        combined.includes("control remoto") ||
        combined.includes("modulo") ||
        combined.includes("brazo hidr") ||
        combined.includes("cajon") ||
        combined.includes("casillero") ||
        combined.includes("pomo") ||
        combined.includes("sobrepuesta") ||
        combined.includes("blindada") ||
        combined.includes("cerrojo caja") ||
        combined.includes("antipanico") ||
        combined.includes("tag") ||
        combined.includes("tarjeta") ||
        combined.includes("llavero") ||
        combined.includes("enrolador") ||
        combined.includes("enrrolador")
    const isSmartLock = (combined.includes("cerradura") || combined.includes("chapa") || combined.includes("smart lock") || combined.includes("manija digital")) && !isMechanicalOrAccessHardware
    if (isSmartLock && price > 0 && price < 18) {
        let newPrice = 54.90
        if (combined.includes("wifi") || combined.includes("wi-fi") || combined.includes("tuya") || combined.includes("biometric") || combined.includes("facial")) {
            newPrice = 89.00
        } else if (combined.includes("manija") || combined.includes("digital") || combined.includes("clave")) {
            newPrice = 64.50
        }
        return { price: newPrice, isSanitized: true, originalPrice: price, reason: "Cerradura inteligente con precio corrupto inferior al mínimo" }
    }

    // 2. Videoporteros / Citófonos / Intercomunicadores (no alterar cables, marcos modulares, fuentes ni botoneras de audio simples)
    const isIntercomAccessoryOrSimpleAudio =
        combined.includes("cable") ||
        combined.includes("marco") ||
        combined.includes("tapa ciega") ||
        combined.includes("adaptador") ||
        combined.includes("fuente") ||
        combined.includes("botonera de audio")
    const isIntercom = (combined.includes("videoportero") || combined.includes("video portero") || combined.includes("citofono") || combined.includes("portero") || combined.includes("intercomunicador")) && !isIntercomAccessoryOrSimpleAudio
    if (isIntercom && price > 0 && price < 18) {
        let newPrice = 48.00
        if (combined.includes("kit") || combined.includes("pantalla") || combined.includes("touch") || combined.includes("ip") || combined.includes("7")) {
            newPrice = 119.00
        } else if (combined.includes("frente") || combined.includes("camara") || combined.includes("placa")) {
            newPrice = 59.90
        } else if (combined.includes("citofono") || combined.includes("auricular")) {
            newPrice = 24.50
        }
        return { price: newPrice, isSanitized: true, originalPrice: price, reason: "Videoportero/Portero con precio corrupto inferior al mínimo de mercado" }
    }

    // 3. Cámaras de Seguridad / CCTV / DVR / NVR (only fix broken/corrupted <=$5 hardware prices; keep valid accessories/dummies/SD cards/cables)
    const isCctvAccessoryOrSensor =
        combined.includes("balun") || combined.includes("cable") || combined.includes("conector") ||
        combined.includes("fuente") || combined.includes("transformador") || combined.includes("eliminador") ||
        combined.includes("soporte") || combined.includes("caja") || combined.includes("pila") ||
        combined.includes("micro sd") || combined.includes("microsd") || combined.includes("tarjeta") ||
        combined.includes("simulada") || combined.includes("dummy") || combined.includes("cubre lente") ||
        combined.includes("estuche") || combined.includes("microfono") || combined.includes("spliter") ||
        combined.includes("adaptador") || combined.includes("panel solar") || combined.includes("disco duro")
    const isCctvStowaway =
        combined.includes("tubo led") || combined.includes("tubo de abasto") ||
        combined.includes("llave de tubo") || combined.includes("tijera de tubo") ||
        combined.includes("pistola para") || combined.includes("silicona") ||
        combined.includes("dobladora") || combined.includes("regaton") ||
        combined.includes("case ") || combined.includes("impresora") ||
        combined.includes("grabadora digital de voz") || combined.includes("cinta led")
    const isCCTV = (combined.includes("camara") || combined.includes("cctv") || combined.includes("dvr") || combined.includes("nvr") || combined.includes("colorvu")) && !isCctvAccessoryOrSensor && !isCctvStowaway
    if (isCCTV && price > 0 && price <= 5) {
        let newPrice = 29.90
        if (combined.includes("kit") || combined.includes("8 ch") || combined.includes("16 ch") || combined.includes("4 ch")) {
            newPrice = 189.00
        } else if (combined.includes("ptz") || combined.includes("360") || combined.includes("solar") || combined.includes("bombilla")) {
            newPrice = 42.50
        } else if (combined.includes("ip") || combined.includes("4mp") || combined.includes("colorvu")) {
            newPrice = 36.00
        }
        return { price: newPrice, isSanitized: true, originalPrice: price, reason: "Equipo CCTV con precio corrupto <= $5" }
    }

    // 4. UPS & Respaldo Eléctrico (no aplicar a baterías 12V de reemplazo para alarmas/UPS)
    const isUPS = (combined.includes("ups") || combined.includes("regulador") || combined.includes("no-break")) && !combined.includes("bateria")
    if (isUPS && price < 25) {
        let newPrice = 44.90
        if (combined.includes("online") || combined.includes("rack") || combined.includes("2000va") || combined.includes("3000va")) {
            newPrice = 340.00
        } else if (combined.includes("1000va") || combined.includes("1500va") || combined.includes("forza")) {
            newPrice = 98.00
        }
        return { price: newPrice, isSanitized: true, originalPrice: price, reason: "UPS/Regulador con precio anómalo" }
    }

    // 5. Energía Solar & Paneles Solares (no confundir "panel de alarma" / "batería para panel")
    const isSolar = (combined.includes("solar") || combined.includes("panel solar") || combined.includes("inversor")) && !combined.includes("bateria") && !combined.includes("panel de alarma")
    if (isSolar && price < 30) {
        let newPrice = 69.00
        if (combined.includes("kit") || combined.includes("1000 w")) {
            newPrice = 490.00
        } else if (combined.includes("inversor")) {
            newPrice = 185.00
        }
        return { price: newPrice, isSanitized: true, originalPrice: price, reason: "Panel/Sistema solar con precio no viable" }
    }

    // 6. Computadores & Laptops (NO aplicar a estuches, micas, teclados, repuestos ni accesorios)
    const isPcPartOrAccessory =
        combined.includes("estuche") ||
        combined.includes("funda") ||
        combined.includes("bolso") ||
        combined.includes("mochila") ||
        combined.includes("mica") ||
        combined.includes("protector") ||
        combined.includes("teclado") ||
        combined.includes("cargador") ||
        combined.includes("bateria") ||
        combined.includes("cooler") ||
        combined.includes("ventilador") ||
        combined.includes("flex") ||
        combined.includes("bisagra") ||
        combined.includes("cable") ||
        combined.includes("adaptador") ||
        combined.includes("soporte") ||
        combined.includes("base") ||
        combined.includes("pantalla") ||
        combined.includes("repuesto") ||
        combined.includes("memoria") ||
        combined.includes("disco") ||
        combined.includes("mouse") ||
        combined.includes("pad")
    const isPC =
        (combined.includes("laptop") || combined.includes("notebook") || combined.includes("computador") || combined.includes("macbook")) &&
        !isPcPartOrAccessory
    if (isPC && price < 120) {
        return { price: 349.00, isSanitized: true, originalPrice: price, reason: "Equipo de computación con precio inferior a $120" }
    }

    // 7. Monitores
    const isMonitor = combined.includes("monitor") && !combined.includes("soporte") && !combined.includes("cable")
    if (isMonitor && price < 45) {
        return { price: 98.00, isSanitized: true, originalPrice: price, reason: "Monitor con precio anómalo inferior a $45" }
    }

    return { price, isSanitized: false, originalPrice: price }
}

/**
 * Returns a high-resolution, professional product image if original is null or empty.
 */
export function sanitizeProductImage(name: string, imagesRaw?: string | null, categoryName?: string): string {
    const isValidImg = (u: unknown): u is string =>
        typeof u === "string" &&
        (u.startsWith("http") || u.startsWith("/")) &&
        !u.includes("s.w.org/images/core/emoji") &&
        !u.includes("1f916.svg")

    if (imagesRaw) {
        try {
            const parsed = JSON.parse(imagesRaw)
            if (Array.isArray(parsed)) {
                const found = parsed.find(isValidImg)
                if (found) return found
            } else if (isValidImg(parsed)) {
                return parsed
            }
        } catch (e) {
            if (isValidImg(imagesRaw)) {
                return imagesRaw
            }
        }
    }

    const combined = `${normalize(name)} ${normalize(categoryName || "")}`

    if (combined.includes("cerradura") || combined.includes("chapa") || combined.includes("manija digital")) {
        return "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=600&q=80"
    }
    if (combined.includes("videoportero") || combined.includes("portero") || combined.includes("citofono")) {
        return "https://images.unsplash.com/photo-1585771724684-38269d6639fd?auto=format&fit=crop&w=600&q=80"
    }
    if (combined.includes("camara") || combined.includes("cctv") || combined.includes("dvr")) {
        return "https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=600&q=80"
    }
    if (combined.includes("ups") || combined.includes("energia") || combined.includes("regulador")) {
        return "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=600&q=80"
    }
    if (combined.includes("solar") || combined.includes("panel")) {
        return "https://images.unsplash.com/photo-1509391365360-2e959784a276?auto=format&fit=crop&w=600&q=80"
    }
    if (combined.includes("domotica") || combined.includes("foco") || combined.includes("smart home")) {
        return "https://images.unsplash.com/photo-1550009158-9ebf69173e03?auto=format&fit=crop&w=600&q=80"
    }
    if (combined.includes("laptop") || combined.includes("computador")) {
        return "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=600&q=80"
    }
    if (combined.includes("monitor")) {
        return "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=600&q=80"
    }
    if (combined.includes("audio") || combined.includes("parlante") || combined.includes("sonido")) {
        return "https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=600&q=80"
    }
    if (combined.includes("encimera") || combined.includes("cocina") || combined.includes("hornilla") || combined.includes("parrilla") || combined.includes("induccion") || combined.includes("estufa")) {
        return "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=600&q=80"
    }

    return "https://placehold.co/500x380/080d22/06b6d4?text=ATOMIC+EQUIPAMIENTO"
}
