/**
 * Registro Maestro de Pautas y Activos Multimedia para WhatsApp & Bot Especialista
 * Empareja pautas publicitarias de Meta (Facebook / Instagram Ads) con imágenes reales
 * verificadas en /public y alinea textos contractuales con Facturación SRI y garantía real.
 */

export interface PautaDefinition {
    id: string;
    keywords: string[];
    category: string;
    productName: string;
    imagePath?: string;
    defaultPrice?: string;
    bulletPoints: string[];
}

export const PAUTA_CATALOG_REGISTRY: PautaDefinition[] = [
    {
        id: 'kalobee-watch-4-pro',
        keywords: ['kalobee', 'watch 4 pro', 'watch4pro', 'sk38', 'zf-1319', 'reloj inteligente', 'smartwatch', '3 correas', '42 dolares', 'amoled', '0969043453'],
        category: 'Smartwatches & Vestibles',
        productName: 'Smartwatch Kalobee Watch 4 PRO (SK38 · Cód. ZF-1319) + 3 Pares de Correas',
        imagePath: '/images/kalobee-watch-4-pro/kalobee-navidad-regalo-42.jpg',
        defaultPrice: '$42.00 IVA incluido (Promoción Navideña)',
        bulletPoints: [
            'Pantalla curva Super AMOLED Always-On + cuerpo metálico y batería de larga duración',
            'Incluye 3 correas intercambiables (Acero, Cuero, Silicona) + cargador magnético inalámbrico + 2 años de garantía',
            'Llamadas Bluetooth, asistente IA, recordatorios, alarmas, cámara remota, calculadora y NFC'
        ]
    },
    {
        id: 'portero-multifuncion',
        keywords: ['portero multifuncion', 'portero eléctrico multifunción', 'portero zkteco', 'zkbio', 'zlink', 'portero inteligente', 'portero facial', '198,99', '198.99', 'atomic industries'],
        category: 'Control de Acceso & Citofonía',
        productName: 'Portero Eléctrico Multifunción Biométrico ZKTeco con App ZKBio Zlink',
        imagePath: '/images/porteros/portero-inteligente-app-movil-198.jpg',
        defaultPrice: 'Consultar PVP actualizado con factura SRI',
        bulletPoints: [
            'Acceso facial, huella, tarjeta RFID, clave PIN y apertura remota por App',
            'App ZKBio Zlink sin cuotas mensuales',
            'Ideal para edificios, residencias y empresas con visita técnica gratis en Quito'
        ]
    },
    {
        id: 'camaras-exterior',
        keywords: ['camara exterior', 'cámaras exterior', 'camaras intemperie', 'ip66', 'cruiser', 'titan pro', 'aurora', 'doble lente exterior', 'ip81', 'nks4223wbth'],
        category: 'Seguridad Exterior',
        productName: 'Cámaras de Seguridad Exterior Wi-Fi IP66 (IMOU / EZVIZ / Doble Lente)',
        imagePath: '/images/camaras-exterior/camara-imou-cruiser-triple-11mp.jpg',
        defaultPrice: 'Consultar PVP vigente en catálogo',
        bulletPoints: [
            'Protección hermética IP66 resistente a lluvias y exterior',
            'Visión nocturna inteligente y audio bidireccional',
            'Garantía directa oficial y asesoría de instalación'
        ]
    },
    {
        id: 'camaras-hogar',
        keywords: ['camara', 'camaras', 'cámara', 'cámaras', 'camartas', 'imou', 'ezviz', 'h6c', 'ranger', 'bebe', 'bebé', 'mascota', 'doble lente', 'cctv'],
        category: 'Seguridad y Videovigilancia',
        productName: 'Cámaras de Seguridad Inteligentes Wi-Fi (IMOU / EZVIZ)',
        imagePath: '/images/camaras/camara-ezviz-h6c-3mp-pauta.jpg',
        defaultPrice: 'Consultar modelos en stock inmediato',
        bulletPoints: [
            'Monitoreo en vivo 24/7 desde tu celular sin mensualidades',
            'Audio bidireccional y visión nocturna automática',
            'Garantía oficial por escrito según modelo y factura SRI'
        ]
    },
    {
        id: 'cercos-electricos',
        keywords: ['cerco', 'cercos', 'hagroy', 'jfl', 'perimetro', 'xpower', 'yanex', 'eos', 'electrificador'],
        category: 'Seguridad Perimetral',
        productName: 'Kits de Cerco Eléctrico Perimetral (Hagroy / JFL)',
        imagePath: '/images/cercos/kits-cercos-electricos-pauta.jpg',
        defaultPrice: 'Cotización según metros lineales e instalación',
        bulletPoints: [
            'Disuasión perimetral con energizador certificado, sirena y batería de respaldo',
            'Opciones con control y alertas desde aplicación móvil',
            'Visita técnica de inspección 100% GRATIS dentro de Quito'
        ]
    },
    {
        id: 'videoporteros-citofonia',
        keywords: ['videoportero', 'videoporteros', 'citofono', 'citofonia', 'kis212', 'diel', 'ezviz hp7', 'collective'],
        category: 'Videoporteros & Citofonía',
        productName: 'Videoporteros HD / IP y Citofonía Residencial',
        imagePath: '/images/videoporteros/videoportero-diel-10.jpg',
        defaultPrice: 'Consultar disponibilidad según configuración',
        bulletPoints: [
            'Apertura de puerta desde pantalla interior o celular según modelo',
            'Visión nocturna para casas, conjuntos y oficinas',
            'Asesoría de cableado e instalación con cita previa'
        ]
    },
    {
        id: 'barreras-ditec',
        keywords: ['barrera ditec', 'barreras ditec', 'ditec', 'talanquera', 'barrera vehicular'],
        category: 'Automatización Vehicular',
        productName: 'Barreras Vehiculares Automáticas (Dítec Italiana / Highteck / Hikvision)',
        imagePath: '/images/barreras/barrera-ditec-tecnologia-2027-precio.jpg',
        defaultPrice: 'Cotización según longitud de brazo y tráfico',
        bulletPoints: [
            'Soluciones para uso residencial o alto tráfico continuo',
            'Opciones con mástiles de 3 a 6 metros e integración RFID / LPR',
            'Escalas especiales para conjuntos, empresas y técnicos integradores'
        ]
    },
    {
        id: 'torniquetes-acceso',
        keywords: ['torniquete', 'torniquetes', 'molinete', 'ts1000', 'fbl4000', 'control de acceso', 'senseface'],
        category: 'Control de Acceso & Peatonal',
        productName: 'Torniquetes Peatonales y Control Biométrico ZKTeco',
        imagePath: '/images/promociones/torniquetes-portada.jpg',
        defaultPrice: 'Cotización empresarial a medida con proforma SRI',
        bulletPoints: [
            'Equipos corporativos en acero inoxidable con integración facial/RFID',
            'Inspección técnica presencial GRATIS en Quito',
            'Soporte e integración para edificios, gimnasios y empresas'
        ]
    },
    {
        id: 'antenas-antihurto',
        keywords: ['antena', 'antenas', 'antihurto', 'no dejes que te roben', 'eas', 'alarma ropa', 'tienda de ropa', 'sensor ropa', 'tags ropa'],
        category: 'Protección Comercial Retail',
        productName: 'Sistemas y Antenas Anti-Hurto para Locales Comerciales',
        imagePath: '/images/antihurto/antenas-antihurto-par-576.jpg',
        defaultPrice: 'Consultar kit RF / AM según ancho de puerta',
        bulletPoints: [
            'Detección de tags y etiquetas para boutiques, farmacias y retail',
            'Incluye desactivadores, separadores y asesoría de instalación',
            'Factura electrónica SRI y garantía directa oficial'
        ]
    },
    {
        id: 'consolas-gaming',
        keywords: ['playstation', 'ps4', 'ps5', 'xbox', 'nintendo', 'switch', 'consola', 'consolas', 'atomic gaming', '2 controles', 'dualsense', 'dualshock'],
        category: 'Gaming & Consolas',
        productName: 'Consolas PlayStation (PS4 / PS5) y Accesorios Gaming Certificados',
        imagePath: '/images/consolas/ps4-slim-reacondicionada.jpg',
        defaultPrice: 'Consultar stock inmediato y combos en catálogo',
        bulletPoints: [
            'Consolas probadas y certificadas con garantía escrita y factura SRI',
            'Prueba presencial previa sin compromiso en Quito Norte (Sector El Labrador)',
            'Envíos asegurados a todo el Ecuador'
        ]
    },
    {
        id: 'smartphones-computacion',
        keywords: ['iphone', 'xiaomi', 'poco', 'samsung', 'redmi', 'honor', 'celular', 'smartphone', 'laptop', 'laptops', 'macbook', 'computador', 'computadora', 'core i5', 'core i7', 'monitor', 'pc gamer'],
        category: 'Smartphones, Laptops & PCs',
        productName: 'Smartphones, Laptops Corporativas y Equipos de Cómputo',
        imagePath: '/images/presentaciones/tech-smartphones-pcs.jpg',
        defaultPrice: 'Modelos disponibles inmediato y bajo pedido inmediato',
        bulletPoints: [
            'Equipos nuevos con garantía real y facturación electrónica SRI',
            'Entrega presencial en Quito o envío asegurado a todas las provincias',
            'Asesoría personalizada para elegir según tu uso y presupuesto'
        ]
    },
    {
        id: 'cargadores-wallbox-ev',
        keywords: ['cargador', 'wallbox', 'mevo', 'auto electrico', 'ev', 'vehiculo electrico', 'electrolinera', 'tipo 2', '7.3kw', '7.4 kw'],
        category: 'Movilidad Eléctrica',
        productName: 'Cargadores Wallbox para Vehículos Eléctricos (3.7kW / 7.4kW / 11kW)',
        imagePath: '/img/cargadores/cargador-wallbox-mevo.jpg',
        defaultPrice: 'Consultar disponibilidad según potencia',
        bulletPoints: [
            'Compatible con vehículos Tipo 2 (BYD, Kia, Tesla, Chery, Hyundai)',
            'Protección exterior e interior con inspección eléctrica previa',
            'Visita técnica de revisión GRATIS dentro de Quito'
        ]
    },
    {
        id: 'generadores-energia',
        keywords: ['generador', 'generadores', 'planta electrica', 'anker', 'solix', 'mantenimiento generador', 'panel solar', 'paneles solares', 'inversor'],
        category: 'Energía & Respaldo',
        productName: 'Generadores Eléctricos, Estaciones SOLIX y Paneles Solares',
        imagePath: '/images/generadores/generadores-ecofriendly.jpg',
        defaultPrice: 'Consultar capacidad requerida en catálogo',
        bulletPoints: [
            'Estaciones portátiles LiFePO4 silenciosas, paneles monocristalinos e inversores',
            'Servicio técnico preventivo/correctivo en Quito y valles',
            'Cálculo técnico gratuito según los equipos que necesites respaldar'
        ]
    },
    {
        id: 'luminarias-iluminacion',
        keywords: ['luminaria', 'luminarias', 'lampara', 'lamparas', 'foco solar', 'alumbrado', 'iluminacion', 'oraya', 'zafira'],
        category: 'Iluminación & Luminarias Solares',
        productName: 'Luminarias LED Solares y Lámparas Decorativas',
        imagePath: '/images/luminarias/luminarias-solares-atomeca.jpg',
        defaultPrice: 'Consultar modelos en catálogo real',
        bulletPoints: [
            'Opciones arquitectónicas para sala/departamentos y reflectores solares',
            'Disponibilidad inmediata y lotes para proyectos o conjuntos',
            'Asesoría de potencia y cobertura sin costo en Quito'
        ]
    },
    {
        id: 'hogar-acabados',
        keywords: ['wpc', 'ranurado', 'marmol', 'plancha pvc', 'encimera', 'campana', 'cocina', 'lavamanos', 'calefactor', 'microondas'],
        category: 'Hogar, Acabados & Electrodomésticos',
        productName: 'Paneles Ranurados WPC, Planchas Tipo Mármol y Equipamiento de Hogar',
        imagePath: '/images/promociones/laptops-portada.jpg',
        defaultPrice: 'Consultar stock por color y cantidad',
        bulletPoints: [
            'Acabados arquitectónicos WPC / PVC mármol y electrodomésticos seleccionados',
            'Despacho o retiro coordinado en Quito Norte y envíos nacionales',
            'Asesoría por cantidad para remodelaciones y proyectos'
        ]
    },
    {
        id: 'scooters-electricos',
        keywords: ['scooter', 'scooters', 'ninebot', 'segway', 'f25', 'es1l', 'patineta', 'hoverboard', 'movilidad urbana'],
        category: 'Movilidad Urbana',
        productName: 'Scooters Eléctricos y Movilidad Personal',
        imagePath: '/images/scooters/scooter-ninebot-f25.jpg',
        defaultPrice: 'Consultar disponibilidad inmediata o bajo pedido',
        bulletPoints: [
            'Equipos urbanos compactos con prueba previa en matriz Quito El Labrador',
            'Garantía directa y respaldo en repuestos',
            'Entregas en Quito y envíos asegurados a provincia'
        ]
    },
    {
        id: 'barra-sonido',
        keywords: ['barra de sonido', 'barra sonido', 'soundbar', 'boc241n', '1 hora', '1hora', 'parlante', 'audio gamer'],
        category: 'Audio & Gaming',
        productName: 'Barras de Sonido y Audio Gamer Bluetooth',
        imagePath: '/images/audio/barra-sonido-boc241n-1hora-precio-28.jpg',
        defaultPrice: 'Consultar PVP vigente en stock',
        bulletPoints: [
            'Conectividad Bluetooth/auxiliar e iluminación RGB para setups y TV',
            'Disponible para entrega inmediata en Quito y envío nacional',
            'Garantía oficial y factura SRI'
        ]
    },
    {
        id: 'importacion-repuestos',
        keywords: ['repuesto', 'repuestos', 'teclado laptop', 'pantalla laptop', 'flex', 'pin de carga', 'importacion', 'mayorista', 'lote chino'],
        category: 'Importación & Repuestos Especializados',
        productName: 'Repuestos Especializados de Laptop y Abastecimiento Comercial',
        imagePath: '/images/repuestos/repuestos-portada.jpg',
        defaultPrice: 'Consultar compatibilidad por modelo exacto',
        bulletPoints: [
            'Teclados, micas, cargadores, ventiladores y repuestos verificados por número de parte',
            'Lotes bajo pedido e importación dirigida para negocios y emprendedores',
            'Validación técnica de compatibilidad antes de comprar'
        ]
    },
    {
        id: 'desarrollo-sistemas-ia',
        keywords: ['tienda en linea', 'ecommerce', 'software', 'sistema modular', 'erp', 'agente ia', 'chatbot', 'pagina web', 'crm', 'bot automatico'],
        category: 'Desarrollo Web, IA & Sistemas Modulares',
        productName: 'Tiendas en Línea, Agentes de IA y Sistemas Administrativos Modulares',
        imagePath: '/images/software/atencion-bot-24-7.jpg',
        defaultPrice: 'Propuesta según alcance y módulos requeridos',
        bulletPoints: [
            'Desarrollo e-commerce, automatización WhatsApp con IA y ERP modular asociado',
            'Levantamiento de requerimientos gratis en cita presencial (Quito) o videollamada',
            'Cotización formal desglosada por etapas de entrega'
        ]
    }
];

/**
 * Detecta el artículo y la categoría asociada a partir de la pauta o mensajes previos.
 */
export function detectArticleAndCategory(input: {
    headline?: string;
    body?: string;
    messagesText?: string;
}): {
    id?: string;
    articleName: string;
    category: string;
    imagePath?: string;
    defaultPrice?: string;
} {
    const rawText = `${input.headline || ''} ${input.body || ''} ${input.messagesText || ''}`.toLowerCase();

    for (const pauta of PAUTA_CATALOG_REGISTRY) {
        const matches = pauta.keywords.some(kw => rawText.includes(kw));
        if (matches) {
            return {
                id: pauta.id,
                articleName: pauta.productName,
                category: pauta.category,
                imagePath: pauta.imagePath,
                defaultPrice: pauta.defaultPrice
            };
        }
    }

    const cleanHeadline = (input.headline || '').trim();
    if (cleanHeadline && !/^atomic(\s+(industries|electronics|solutions|gaming))?$/i.test(cleanHeadline)) {
        return {
            id: 'meta-ad',
            articleName: cleanHeadline,
            category: 'Equipos y Soluciones',
            imagePath: undefined
        };
    }

    return {
        id: 'catalogo-general',
        articleName: 'nuestras soluciones en tecnología, seguridad, energía y sistemas',
        category: 'Tecnología & Seguridad',
        imagePath: undefined
    };
}

/**
 * Extrae un nombre de pila amigable a partir del contacto.
 */
export function extractClientFirstName(rawName?: string): string {
    if (!rawName) return '';
    const trimmed = rawName.replace(/^~/, '').trim();
    if (!trimmed || trimmed === 'Cliente WhatsApp' || /^\+?\d+$/.test(trimmed.replace(/\s/g, ''))) {
        return '';
    }
    const first = trimmed.split(/\s+/)[0];
    return first.charAt(0).toUpperCase() + first.slice(1).toLowerCase();
}

/**
 * Genera el mensaje de reactivación comercial alineado al especialista en ventas ATOMIC.
 */
export function generateIntelligentApologyMessage(params: {
    clientName?: string;
    phone?: string;
    headline?: string;
    body?: string;
    messagesText?: string;
}): {
    messageText: string;
    clientFirstName: string;
    detectedArticle: string;
    suggestedImage?: string;
} {
    const firstName = extractClientFirstName(params.clientName);
    const detected = detectArticleAndCategory({
        headline: params.headline,
        body: params.body,
        messagesText: params.messagesText
    });

    const saludo = firstName ? `¡Hola ${firstName}!` : '¡Hola!';

    const messageText =
`${saludo} Te saludamos desde el área comercial de *ATOMIC Solutions Ecuador* 🤝

Disculpa la demora previa; ya retomamos tu atención de inmediato por este canal sobre *${detected.articleName}* (manejamos productos *totalmente disponibles* para entrega hoy y otros *bajo pedido inmediato*).

Para asesorarte mejor o agendar una *cita presencial* (la visita técnica dentro de *Quito es GRATIS*), cuéntanos brevemente o elige:
1️⃣ Confirmar disponibilidad exacta y cotización formal
2️⃣ Agendar cita presencial (visita GRATIS en Quito) o videollamada
3️⃣ Indícanos tu ubicación y fecha destinada para coordinar entrega o revisión.`;

    return {
        messageText,
        clientFirstName: firstName || 'amig@',
        detectedArticle: detected.articleName,
        suggestedImage: detected.imagePath
    };
}
