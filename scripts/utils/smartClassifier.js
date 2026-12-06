const categoryKeywords = {
    'Cable UTP': ['utp', 'rj45', 'cable de red', 'patch cord', 'cat6', 'cat5', 'bobina utp'],
    'Software & Desarrollo': ['licencia', 'windows', 'office', 'software', 'antivirus'],
    'Automatización Inteligente': ['sonoff', 'interruptor inteligente', 'enchufe inteligente', 'rele wifi', 'alexa', 'google home'],
    'Gaming & Consolas': ['gamer', 'silla gamer', 'teclado mecanico', 'mouse gamer', 'auriculares gamer'],
    'Consolas de Video Juegos': ['playstation', 'ps4', 'ps5', 'xbox', 'nintendo switch', 'consola'],
    'Alarmas': [
        'central de alarma', 'panel de alarma', 'kit alarma', 'kit de alarma', 'kit central de alarma',
        'sirena', 'luz estrobo', 'estroboscopica', 'chicharra',
        'sensor de movimiento pir', 'sensor pir', 'detector pir', 'movimiento pir', 'sensor de movimiento', 'detector de movimiento',
        'contacto magnetico', 'sensor magnetico', 'interruptor magnetico', 'puerta o ventana', 'puerta ventana',
        'sensor de humo', 'detector de humo', 'detector optico', 'detector termico', 'sensor de gas', 'detector de gas',
        'boton de panico', 'pulsador de alarma', 'estacion manual', 'ruptura de cristal', 'fotobeam',
        'paradox', 'ax pro', 'ax home', 'axhome', 'cofem', 'mircom', 'linseg', 'panther', 'electrificador', 'cerco electrico'
    ],
    'Antenas': ['antena', 'ubiquiti', 'mikrotik', 'punto de acceso', 'access point'],
    'Barreras Vehiculares': ['talanquera', 'barrera', 'brazo vehicular', 'motor corredizo', 'motor abatible'],
    'Accesorios CCTV y Soportes': ['balun', 'soporte para camara', 'soporte camara', 'soporte ptz', 'soporte de pared', 'conector bnc', 'conector dc', 'probador', 'tester cctv', 'eliminador', 'cable cctv', 'cable coaxial', 'panel solar para camara', 'caja de paso', 'caja estanca'],
    'Cámaras de Seguridad': ['camara', 'dvr', 'nvr', 'xvr', 'cctv', 'ptz', 'dahua', 'hikvision', 'ezviz', 'imou', 'tiandy', 'tapo', 'vigi'],
    'Repuestos de Laptop': ['bateria laptop', 'teclado laptop', 'pantalla laptop', 'cargador laptop', 'flex'],
    'Celulares Tablets y Computacion': ['celular', 'smartphone', 'iphone', 'tablet', 'ipad', 'laptop', 'computadora', 'ram', 'ssd', 'disco duro', 'monitor', 'impresora', 'flash', 'pendrive', 'micro sd', 'funda', 'mica', 'cable usb', 'cargador pared'],
    'Energia': ['ups', 'generador', 'bateria 12v', 'bateria gel', 'inversor', 'panel solar', 'motobomba', 'regulador', 'transformador', 'fuente de poder', 'power bank'],
    'Porteria Electronica': ['video portero', 'intercomunicador', 'citofono', 'frente de calle'],
    'Iluminacion': ['foco', 'led', 'lampara', 'luminaria', 'reflector', 'cinta led'],
    'Cerraduras Smart y Accesos': ['cerradura', 'biometrico', 'control de acceso', 'tarjeta rfid', 'chapa', 'zkteco', 'lector', 'boton de salida', 'electroiman'],
    'Servicios': ['mantenimiento', 'instalacion', 'limpiador', 'pasta termica', 'soporte tecnico', 'configuracion'],
    'Electronica para Negocios Movilidad y Deportes': ['scooter', 'pos', 'impresora termica', 'lector de barras', 'caja registradora', 'gaveta'],
    'Tienda en Linea a Medida': [],
    'Domotica Automatizacion para tu Negocio': [],
    'SOFT3 Logistics': [],
    'Ambientes': [],
    'TECNOLOGIA RESIDENCIAL': ['televisor', 'smart tv', 'licuadora', 'plancha', 'electrodomestico']
};

const ALARM_EXCLUSION_PATTERNS = [
    /\baspirador/i, /\bsoplador/i, /\bespiral/i, /\binspiron\b/i, /\baspire\b/i,
    /\bpiramide\b/i, /\bpirámide\b/i, /\brespiraci/i, /\bcalefactor/i,
    /\bbombillo\b/i, /\breflector\b/i, /\bluminaria\b/i, /\bcamara\b/i, /\bcámara\b/i,
    /\bnvr\b/i, /\bdvr\b/i, /\bvideoportero\b/i, /\bcerradura\b/i
];

const CAMERAS_EXCLUSION_PATTERNS = [
    /\btubo led\b/i, /\btubo de abasto\b/i, /\bllave de tubo\b/i, /\btijera de tubo\b/i,
    /\bpistola para\b/i, /\bsilicona\b/i, /\bdobladora\b/i, /\bregaton\b/i,
    /\btermoencogible\b/i, /\btubo expandible\b/i, /\btubo amarre\b/i,
    /\bcase\b/i, /\bimpresora\b/i, /\bimp\. sat\b/i, /\bgrabadora digital de voz\b/i,
    /\bcinta led\b/i, /\becho show\b/i, /\bcelular\b/i, /\bsmart watch\b/i, /\btelevisor\b/i,
    /\bcerradura\b/i, /\bdrone\b/i, /\besp32\b/i, /\bpila\b/i, /\bcr2354\b/i, /\bcr2450\b/i,
    /\bdispensador.*mascotas\b/i
];

function matchesKeyword(nameLower, keyword) {
    const kw = keyword.toLowerCase();
    if (kw.length <= 3 || /^[a-z0-9]{2,4}$/.test(kw)) {
        const escaped = kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        return new RegExp(`(^|[^a-z0-9])${escaped}([^a-z0-9]|$)`).test(nameLower);
    }
    return nameLower.includes(kw);
}

/**
 * Classifies a product name into one of the provided categories.
 * @param {string} productName - The name of the product
 * @param {Array} dbCategories - Array of category objects from the DB ({ id, name, ... })
 * @returns {string|null} - The ID of the best matching category, or null if no match
 */
function classifyProduct(productName, dbCategories) {
    if (!productName) return null;
    const nameLower = productName.toLowerCase();

    // 1. Try to match by keywords
    for (const [catName, keywords] of Object.entries(categoryKeywords)) {
        if (catName === 'Alarmas' && ALARM_EXCLUSION_PATTERNS.some(rx => rx.test(nameLower))) {
            continue;
        }
        if (catName === 'Cámaras de Seguridad' && CAMERAS_EXCLUSION_PATTERNS.some(rx => rx.test(nameLower))) {
            continue;
        }
        if (keywords.some(keyword => matchesKeyword(nameLower, keyword))) {
            const matchedCat = dbCategories.find(c => c.name === catName);
            if (matchedCat) return matchedCat.id;
        }
    }

    // 2. Fallback logic: Audio / Accesorios genéricos
    if (nameLower.includes('audifono') || nameLower.includes('tws') || nameLower.includes('parlante') || nameLower.includes('bluetooth')) {
        const fallbackCat = dbCategories.find(c => c.name === 'Celulares Tablets y Computacion' || c.name === 'TECNOLOGIA RESIDENCIAL');
        if (fallbackCat) return fallbackCat.id;
    }

    // Default Fallback for anything completely unknown
    // Find 'TECNOLOGIA RESIDENCIAL' or first available generic
    const genericCat = dbCategories.find(c => c.name === 'TECNOLOGIA RESIDENCIAL');
    if (genericCat) return genericCat.id;

    return null;
}

module.exports = {
    classifyProduct,
    categoryKeywords
};
