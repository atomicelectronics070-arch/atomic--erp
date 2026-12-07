export const dynamic = 'force-dynamic';

import { NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { sanitizeProductPrice, sanitizeProductImage } from "@/lib/productSanitizer"

// Category mapping definition for each Suicide Squad
const SQUADS_CONFIG = [
    {
        id: "squad-1",
        code: "S-01",
        name: "EL GUARDIÁN URBANO",
        subtitle: "Seguridad Electrónica & CCTV Anti-Robo",
        priority: "P1 - CRÍTICA",
        priorityLevel: 1,
        viralScore: "9.8 / 10",
        ticketAvg: "$50 - $650",
        colorTheme: "rose" as const,
        categories: [
            "Cámaras de Seguridad",
            "Accesorios CCTV y Soportes",
            "Alarmas",
            "Transformadores"
        ],
        mission: "Prevenir asaltos e intrusiones antes de que sucedan en Ecuador mediante disuasión activa con luces, sirenas y visión a color 24/7.",
        viralHook: "Seguridad Activa vs Pasiva: 'Tu cámara vieja solo sirve para ver cómo te robaron. Esta cámara los saca corriendo.'",
        whatsappKeyword: "CAMARA",
        flagships: [
            { name: "Cámara Wi-Fi Bombilla Doble Lente Monitoreo 360°", price: 40.41, stock: 10, img: "/images/products/camara-bombilla.jpg" },
            { name: "Cámara IP Tubo Sellada con Luz Híbrida ColorVu 4MP", price: 51.45, stock: 5, img: "/images/products/camara-ip-colorvu.jpg" },
            { name: "Cámara IP SK Tipo Antivandálica 4MP IR 30m Metal", price: 124.81, stock: 10, img: "/images/products/camara-sk-4mp.jpg" },
            { name: "Kit CCTV Profesional 16 Cámaras HD 20 MP + NVR", price: 650.78, stock: 5, img: "/images/products/kit-cctv-16ch.jpg" }
        ],
        scriptTeleprompter: `[0-3s | GANCHO]: "¿Tu cámara de seguridad en Ecuador es de las que solo graban para cuando el robo ya ocurrió? Estás perdiendo tu tiempo."
[4-12s | DEMO]: "Esta cámara inteligente Atomic tiene visión nocturna a full color y cuando detecta silueta humana enciende luz led cegadora y hace sonar una sirena potente."
[13-20s | PRECIO]: "Cero mensualidades. La instalas tú mismo en 5 minutos por solo $40 con factura y garantía nacional."
[21-25s | CTA]: "Comenta 'CÁMARA' o escribe al WhatsApp en el perfil para enviarte el catálogo con precios de mayorista hoy mismo."`
    },
    {
        id: "squad-2",
        code: "S-02",
        name: "LLAVE CERO",
        subtitle: "Cerraduras Inteligentes & Control de Acceso",
        priority: "P2 - ALTA RENTABILIDAD",
        priorityLevel: 2,
        viralScore: "9.4 / 10",
        ticketAvg: "$80 - $800",
        colorTheme: "emerald" as const,
        categories: [
            "Control de Acceso",
            "Cerraduras Inteligentes",
            "Chapas, Manijas y Barras Antipánico",
            "Torniquetes y Control Peatonal",
            "Barreras Vehiculares",
            "Motores de Portón y Garaje",
            "Videoporteros y Video Botoneras",
            "Kits de Videoportero",
            "Porteros de Audio y Citofonía"
        ],
        mission: "Eliminar las llaves físicas tradicionales en casas, oficinas y Airbnb de Ecuador. Control biométrico, códigos temporales y apertura remota.",
        viralHook: "El Fin de las Llaves Perdidas: 'Salí a trotar sin nada en los bolsillos y le abrí la puerta a un invitado desde mi trabajo.'",
        whatsappKeyword: "CERRADURA",
        flagships: [
            { name: "Cerradura Digital Manija N191A Diel (Económica)", price: 55.42, stock: 10, img: "https://competencia.com.ec/1240-thickbox_default/cerradura-digital-manija-n191a-diel.jpg" },
            { name: "Cerradura Inteligente Wi-Fi Tuya OS956 (5 Métodos)", price: 234.12, stock: 10, img: "https://competencia.com.ec/1220-thickbox_default/cerradura-os956tyfa6068-wifi-tuya-smart-.jpg" },
            { name: "Control de Acceso Biométrico ZKTeco SenseFace 2A", price: 125.40, stock: 7, img: "/images/seguridad/zkteco-senseface-2a.jpg" },
            { name: "Kit Video Portero 7 Pulgadas Touch Diel IP", price: 169.73, stock: 10, img: "https://competencia.com.ec/105-thickbox_default/kit-video-portero-7-touch-84714tm-84203-cr60-diel.jpg" }
        ],
        scriptTeleprompter: `[0-3s | GANCHO]: *(Tira llaves a la mesa)* "En pleno 2026 y todavía sigues cargando este montón de fierro como si vivieras en los 90."
[4-12s | DEMO]: "Mira esto: un toque con mi pulgar y la puerta se abre en 0.3 segundos. Si viene una visita o el repartidor, le genero una clave temporal desde el celular que dura 1 hora y se borra sola."
[13-20s | OBJECIÓN]: "¿Y si se acaba la batería? Te avisa 1 mes antes y tiene puerto USB-C de auxilio para emergencias."
[21-25s | CTA]: "Escríbenos al enlace de WhatsApp en el perfil con la palabra 'CERRADURA' y recibe tu cotización en 2 minutos con envío a todo el país."`
    },
    {
        id: "squad-3",
        code: "S-03",
        name: "ANTI-APAGONES",
        subtitle: "Energía de Respaldo, Paneles Solares & Movilidad EV",
        priority: "P3 - ALTA URGENCIA",
        priorityLevel: 3,
        viralScore: "9.1 / 10",
        ticketAvg: "$120 - $2,500",
        colorTheme: "amber" as const,
        categories: [
            "UPS y Energía",
            "UPS y Reguladores",
            "Paneles Solares",
            "Movilidad Eléctrica & Cargadores EV",
            "Fuentes de Poder"
        ],
        mission: "Blindar negocios, routers, cámaras y hogares de los cortes de luz en Ecuador. Autonomía solar y estaciones de carga rápida.",
        viralHook: "Independencia Eléctrica Total: 'Todo mi barrio se quedó a oscuras, pero mi negocio sigue facturando y mis luces siguen prendidas.'",
        whatsappKeyword: "ENERGIA",
        flagships: [
            { name: "UPS con Regulador Forza NT-512U 500VA 250W (Routers)", price: 74.99, stock: 10, img: "/images/products/ups-forza.jpg" },
            { name: "Panel Solar Monocristalino Longi 555W Bifacial", price: 105.00, stock: 50, img: "/images/products/panel-longi-555w.jpg" },
            { name: "Kit Paneles Solares 1000 W (5-8 Horas Respaldo)", price: 1242.00, stock: 10, img: "/images/products/kit-solar-1000w.jpg" },
            { name: "Cargador Portátil Multiconector EV Pro ATOMIC 7.4kW", price: 380.00, stock: 30, img: "/images/products/wallbox-ev.jpg" }
        ],
        scriptTeleprompter: `[0-3s | GANCHO]: *(Baja breaker de luz, habitación queda iluminada por respaldo)* "¿Se fue la luz en tu sector otra vez? Mira mi escritorio."
[4-12s | DEMO]: "Con este sistema de respaldo inteligente Atomic, la transferencia ocurre en 4 milisegundos. Tu internet, tus computadoras y tus cámaras ni siquiera pestañean."
[13-20s | SOLUCIÓN]: "Desde un UPS de $75 para que nunca se te corte el Wi-Fi en llamadas, hasta kits solares completos para no depender de la empresa eléctrica nunca más."
[21-25s | CTA]: "Haz clic en el enlace del perfil o escribe 'ENERGIA' por WhatsApp para calcular el consumo exacto de tu casa o negocio gratis."`
    },
    {
        id: "squad-4",
        code: "S-04",
        name: "CASA FUTURISTA",
        subtitle: "Domótica, Smart Home & Audio Conectado",
        priority: "P4 - VIRAL RÁPIDO",
        priorityLevel: 4,
        viralScore: "9.6 / 10",
        ticketAvg: "$20 - $200",
        colorTheme: "cyan" as const,
        categories: [
            "Domótica",
            "Iluminacion",
            "Audio y Sonido",
            "Audio y Video",
            "Automatización Inteligente",
            "MT-Hogar",
            "Sensores y Módulos"
        ],
        mission: "Democratizar la domótica de lujo en Ecuador. Automatización por voz con Alexa, escenas de iluminación y control de electrodomésticos.",
        viralHook: "Lujo Accesible: 'Convertí mi departamento común en una mansión inteligente de película por menos de $50.'",
        whatsappKeyword: "DOMOTICA",
        flagships: [
            { name: "Foco LED Wi-Fi RGB+W 10W Inteligente Tuya / Steren", price: 14.98, stock: 10, img: "/images/products/foco-rgb-smart.jpg" },
            { name: "Relé Wi-Fi Inteligente PST-TY-DIYS01 para Enchufes", price: 23.67, stock: 3, img: "/images/products/rele-wifi.jpg" },
            { name: "Parlante Alexa Echo Dot (5th Gen) Amazon Sonido HD", price: 111.36, stock: 10, img: "/images/products/alexa-echo-dot.jpg" },
            { name: "JBL GO 3 Parlante Bluetooth Sumergible Portátil", price: 62.36, stock: 10, img: "/images/products/jbl-go3.jpg" }
        ],
        scriptTeleprompter: `[0-3s | GANCHO]: "Alexa, modo cine." *(Las luces bajan a púrpura, se enciende la pantalla y suena música ambiental)*
[4-12s | DEMO]: "La gente cree que para tener esto tienes que ser millonario. Esto se hace con dos focos inteligentes de $14 y un módulo Wi-Fi que conectas a cualquier lámpara."
[13-20s | COMODIDAD]: "Puedes programar que el café se caliente solo, o apagar todas las luces de la casa sin levantarte de la cama."
[21-25s | CTA]: "Comenta 'DOMOTICA' y te mandamos por WhatsApp el paquete exacto para automatizar tu cuarto o sala hoy mismo."`
    },
    {
        id: "squad-5",
        code: "S-05",
        name: "SETUP MÁXIMO",
        subtitle: "High-Tech, Gaming & Productividad Empresarial",
        priority: "P5 - TRÁFICO MASIVO",
        priorityLevel: 5,
        viralScore: "8.9 / 10",
        ticketAvg: "$150 - $1,300",
        colorTheme: "violet" as const,
        categories: [
            "Celulares, Tablets y Computacion",
            "Celulares y Tablets",
            "Celulares",
            "Computadores",
            "Laptops",
            "Monitores",
            "Gaming & Consolas",
            "Gaming",
            "Consolas de Video Juegos",
            "Mandos para Consolas",
            "Tarjetas de Video",
            "Procesadores",
            "Motherboards",
            "Discos Duros",
            "Memorias RAM",
            "Componentes de PC"
        ],
        mission: "Equipar a gamers, programadores, creadores y oficinas con hardware de última generación al mejor precio directo de importación.",
        viralHook: "Unboxing Satisfactorio & Rendimiento Real: 'Compré esta laptop creyendo que era una básica de oficina y me dejó con la boca abierta editando 4K.'",
        whatsappKeyword: "GAMING",
        flagships: [
            { name: "Monitor Gaming ASRock 24.5\" IPS 192Hz Ultra Rápido", price: 277.73, stock: 10, img: "/images/products/monitor-192hz.jpg" },
            { name: "Tarjeta de Video ASUS Dual RTX-5060 EVO OC 8GB GDDR7", price: 687.17, stock: 10, img: "/images/products/rtx-5060.jpg" },
            { name: "Laptop Lenovo ThinkBook 14 G7 AMD Ryzen 5 16GB 512GB", price: 1039.49, stock: 10, img: "/images/products/laptop-lenovo.jpg" },
            { name: "PlayStation Portal Remote Player (Blanco)", price: 350.00, stock: 10, img: "/images/products/ps-portal.jpg" }
        ],
        scriptTeleprompter: `[0-3s | GANCHO]: *(ASMR arrancando plástico de pantalla gamer)* "La sensación de estrenar un monitor de 192 Hertz no se compara con nada en el mundo."
[4-12s | DEMO]: "Panel IPS, respuesta de 1 milisegundo, colores calibrados. Si pasas más de 8 horas al día trabajando o jugando, tus ojos van a notar la diferencia en el primer segundo."
[13-20s | CONFIANZA]: "Garantía local directa en Ecuador, factura autorizada con IVA y entrega inmediata sin intermediarios."
[21-25s | CTA]: "Escríbenos 'GAMING' por WhatsApp para enviarte las promociones especiales con envío express."`
    }
]

export interface SubcategoryRule {
    id: string
    name: string
    keywords: string[]
    excludeKeywords?: string[]
    description: string
}

function normalizeStr(text: string) {
    return text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim()
}

function buildSubcategoryFilterClause(keywords: string[], excludeKeywords?: string[]) {
    const clauses: any[] = []
    if (keywords.length > 0) {
        clauses.push({
            OR: keywords.flatMap(kw => [
                { name: { contains: kw, mode: "insensitive" as const } },
                { keywords: { contains: kw, mode: "insensitive" as const } }
            ])
        })
    }
    if (excludeKeywords && excludeKeywords.length > 0) {
        clauses.push({
            NOT: {
                OR: excludeKeywords.map(ek => ({
                    name: { contains: ek, mode: "insensitive" as const }
                }))
            }
        })
    }
    return clauses
}

const WIFI_EXCLUDE_ACCESSORIES = [
    "cable", "balun", "conector", "fuente", "transformador", "eliminador",
    "soporte", "caja metal", "joystick", "switch", "enrolador", "lectora",
    "detector", "teclado", "pila", "bateria", "batería", "cubre lente", "estuche",
    "microfono", "micrófono", "spliter", "splitter", "panel solar para",
    "cinta led", "drone", "gopro", "insta 360", "insta360", "dji action",
    "instax", "boroscopio", "dispensador", "micro sd", "microsd",
    "pechera", "harness", "lente de camara", "anillo", "soplador", "tarjeta usb dvr"
]

const CATEGORY_TAXONOMY: Record<string, SubcategoryRule[]> = {
    // Escuadra 1: Guardián Urbano
    "camaras de seguridad": [
        {
            id: "interior-exterior-wifi",
            name: "Interior y Exterior 100% Wi-Fi",
            keywords: ["Interior y Exterior 100% Wi-Fi", "100% WiFi", "wifi", "wi-fi", "ezviz", "imou", "tapo", "v380", "icam", "bombilla", "mercusys", "nexxt", "tiandy", "tc-h"],
            excludeKeywords: WIFI_EXCLUDE_ACCESSORIES,
            description: "Cámaras inalámbricas hogar y exterior (incluye los modelos oficiales de Landing Hogar & Exterior sin alterar landings)"
        },
        {
            id: "tubo-bala",
            name: "Cámaras Tubo / Bala Exterior",
            keywords: ["bala", "tubo", "bullet", "exterior", "ip67", "ip66"],
            excludeKeywords: ["tubo led", "tubo de abasto", "llave de tubo", "tijera de tubo", "pistola para", "silicona", "dobladora", "regaton", "termoencogible"],
            description: "Para fachadas, postes y exteriores resistentes a lluvia"
        },
        { id: "domo", name: "Cámaras Domo Interior / Techo", keywords: ["domo", "dome", "turret", "interior"], description: "Diseño discreto para cielo raso en oficinas, locales y salas" },
        { id: "nvr-dvr", name: "Grabadores NVR, DVR & Kits CCTV", keywords: ["nvr", "dvr", "xvr", "grabador", "combo", "kit cctv", "kit de"], description: "Sistemas de grabación continua 24/7, kits multicanal y servidores de video" },
        { id: "especiales", name: "PTZ, Speed Dome, Térmicas, ANPR, Espía & Webcams", keywords: ["ptz", "speed dome", "tandemvu", "termica", "térmica", "ojo de pez", "fisheye", "antivand", "antiband", "anpr", "lpr", "espia", "espía", "bodycam", "dash", "webcam", "conference", "rally", "meetup", "brio", "c920", "c922", "c925", "c930", "c270", "streamcam", "facecam", "gopro", "insta360"], description: "Domos motorizados, térmicas, lectura de placas, ocultas, bodycams y videoconferencia" }
    ],
    "accesorios cctv y soportes": [
        { id: "soportes-cajas", name: "Soportes, Brazos, Cajas Estancas & Racks", keywords: ["soporte", "brazo", "caja", "gabinete", "rack", "base", "montaje", "esquinero", "mastil", "mástil", "estabilizador", "tripode", "trípode", "pechera"], description: "Soportes metálicos de pared/techo/poste, cajas de paso y gabinetes DVR" },
        { id: "baluns-conectores", name: "Baluns HD, Splitters & Conectores BNC / DC", keywords: ["balun", "video balun", "conector", "bnc", "rca", "plug", "jack", "spliter", "splitter", "bornera", "patch"], description: "Transceptores pasivos UTP/HD-TVI/CVI, divisores de voltaje y conectores" },
        { id: "cables-cctv", name: "Cables UTP, Coaxial & Cables Video/Energía", keywords: ["cable", "bobina", "rollo", "utp", "coaxial", "rg59", "patchcord", "canaleta"], description: "Cableado estructurado 100% cobre, rollos coaxiales y extensiones armadas CCTV" },
        { id: "fuentes-poe", name: "Fuentes Centralizadas, Switches PoE, Baterías & Solar", keywords: ["fuente", "transformador", "eliminador", "poe", "inyector", "switch", "bateria", "batería", "pila", "solar"], description: "Alimentación 12V multi-canal, inyectores/switches PoE, baterías y paneles solares" },
        { id: "almacenamiento-lentes", name: "Discos Duros Vigilancia, MicroSD, Lentes & Audio", keywords: ["purple", "skyhawk", "disco duro", "hdd", "micro sd", "microsd", "memoria", "lente", "cubre lente", "estuche", "microfono", "micrófono"], description: "Almacenamiento continuo 24/7 WD Purple / SkyHawk, tarjetas de memoria y micrófonos CCTV" },
        { id: "probadores-dummies", name: "Probadores / Testers CCTV, Joysticks & Dummies", keywords: ["probador", "tester", "joystick", "teclado", "decoder", "falsa", "simulada", "dummy", "tarjeta usb", "extension"], description: "Monitores probadores 4K de campo, controladores PTZ y cámaras disuasivas" }
    ],
    "alarmas": [
        {
            id: "centrales-paneles",
            name: "Centrales, Paneles & Kits de Alarma",
            keywords: ["central de alarma", "central de monitoreo", "central algoritm", "central algorítm", "central compacta", "central convencional", "central digital", "central rubi", "central quartz", "spectra central", "magellan central", "digiplex evo", "panel de alarma", "kit alarma", "kit de alarma", "kit de central", "kit central", "kit seguridad", "sistema de seguridad", "sp4000", "sp5500", "mg5050", "evohd", "ds-pha", "ds-pwa", "ds-pa201", "shome-2000", "shome-2100", "shome-2400", "hub inteligente", "alarma gsm", "alarma sirena", "electrificador", "generador de cerca"],
            excludeKeywords: ["para shome-", "bateria para panel", "batería para panel", "modulo ", "módulo ", "pulsador", "kit para conexion", "kit para conexión", "kit convertidor"],
            description: "Centrales Paradox, Hikvision AX PRO / Hybrid, Cofem, kits Wi-Fi/GSM y electrificadores"
        },
        {
            id: "sirenas-estrobos",
            name: "Sirenas, Cajas de Sirena, Estrobos & Perifoneo",
            keywords: ["sirena", "caja de sirena", "estrobo", "estrobosc", "chicharra", "campana", "parlante para alarma", "luz led roja", "luz led ambar", "luz led ámbar", "perifoneo"],
            description: "Sirenas de alta potencia, cajas metálicas de sirena, luces estroboscópicas y perifoneo"
        },
        {
            id: "sensores-movimiento",
            name: "Sensores PIR, Magnéticos, Impacto & Fotobeams",
            keywords: ["sensor de movimiento", "sensor movimiento", "sensor pir", "detector de movimiento", "det. de mov", "magnetico", "magnético", "puerta o ventana", "puerta ventana", "ruptura de cristal", "impacto", "fotobeam", "vibracion", "vibración", "inundacion", "inundación"],
            excludeKeywords: ["aspiradora", "espiral", "inspiron", "piramide", "pirámide", "respiracion"],
            description: "Detectores infrarrojos antimascotas, contactos magnéticos, fotobeams y ruptura de cristal"
        },
        {
            id: "incendio-humo-gas",
            name: "Detectores de Humo, Calor, Gas & Incendio",
            keywords: ["humo", "gas", "monoxido", "monóxido", "termico", "térmico", "incendio", "fotoelectrico", "fotoeléctrico", "optico", "óptico", "estacion manual", "estación manual", "zocalo", "zócalo", "base para detector", "bucle", "a50", "c50", "mix-"],
            description: "Detectores de humo/calor/gas, estaciones manuales, zócalos y módulos direccionables"
        },
        {
            id: "teclados-modulos",
            name: "Teclados, Expansores, Comunicadores & Baterías",
            keywords: ["teclado", "expansor", "expansora", "comunicador", "receptor", "repetidor", "modulo", "módulo", "convertidor", "interface", "cable de comunicacion", "transformador", "caja de alarma", "fuente", "bateria", "batería", "ip150", "pcs2", "rtx3", "zx8", "tm70", "tm50", "k10", "k32", "k64", "k65"],
            description: "Teclados LCD/Touch, expansores de zona, comunicadores IP/4G, gabinetes y baterías 12V/6V"
        },
        {
            id: "cercos-panico",
            name: "Cercos Eléctricos, Botones de Pánico & Controles",
            keywords: ["cerco", "cerca electrica", "cerca eléctrica", "electrificador", "generador de cerca", "panther", "panico", "pánico", "emergencia", "control remoto", "discador", "alambre", "bujia", "bujía", "aislador", "letrero", "ax 65l", "ax65l", "vox 500", "vox500", "ppa", "alarma personal"],
            description: "Electrificadores Linseg Panther / PPA, alarmas comunitarias, botones SOS y controles RF"
        }
    ],
    "transformadores": [
        {
            id: "plug-12v-compacto",
            name: "Adaptadores Plug 12V (1A / 2A / 3A)",
            keywords: ["12v 1a", "12v 2a", "12v 3a"],
            description: "Adaptadores enchufe plano Ecuador con plug 5.5x2.1mm para cámaras CCTV, biométricos, routers y DVRs"
        },
        {
            id: "alta-potencia-12v",
            name: "Fuentes Alta Corriente 12V (5A / 10A / 20A)",
            keywords: ["12v 5a", "12v 10a", "12v 20a"],
            description: "Fuentes tipo ladrillo 60W y switching metálicas industriales 120W–240W para proyectos multipunto"
        },
        {
            id: "especiales-voltaje",
            name: "Voltajes Especiales (5V / 9V / 24V DC y 16.5V AC)",
            keywords: ["5v 2a", "9v 1a", "24v 2a", "16.5v ac"],
            description: "Transformadores para TV Box, balanzas, impresoras térmicas POS 24V y centrales de alarma 16.5V AC"
        }
    ],
    // Escuadra 2: Llave Cero
    "control de acceso": [
        { id: "biometricos", name: "Biométricos Faciales, Huella & Asistencia", keywords: ["biometr", "biométr", "facial", "huella", "senseface", "speedface", "speedpalm", "facedepot", "horus", "idface", "idaccess", "idflex", "idbox", "ds-k1t", "ma300", "x7", "asistencia", "stand alone"], description: "Terminales faciales 3D, huella y relojes de asistencia TCP/IP" },
        { id: "lectoras", name: "Lectoras RFID, QR & Largo Alcance UHF", keywords: ["lector", "lectora", "uhf", "qr", "idprox", "kr100", "kr500", "kr602", "fr1200", "fr1500", "k1802", "k1107", "k1201", "kinutek", "seg-157", "rfid y teclado"], excludeKeywords: ["enrolador", "enrrolador"], description: "Lectoras esclavas Wiegand/RS-485, UHF vehiculares 5–10m y QR" },
        { id: "controladoras", name: "Controladoras IP, Hubs, Módulos & Fuentes", keywords: ["controladora", "4 puertas", "modulo de control", "modulo control", "modulo de expansion", "modulo de seguridad", "modulo de huella", "modulo de integracion", "módulo de integración", "modulo de conexion", "módulo de conexión", "yale connect", "zigbee", "gateway", "control remoto", "gl3", "gl3remote", "transformador", "inbio", "c2-260", "ec10", "k2804", "k2814", "k2m", "acm12", "a408117", "fuente", "tpm005b", "kas-7m01"], description: "Paneles 1–4 puertas, ascensores, Hubs Wi-Fi/Zigbee, controles remotos y fuentes" },
        { id: "electroimanes-botones", name: "Electroimanes, Soportes L/U/Z & Botones Touch", keywords: ["electromagnet", "electroim", "soporte l", "soporte u", "soporte z", "lmb", "al-180", "al-280", "boton de salida", "don`t touch", "don't touch", "pulsador", "ex800", "tleb"], description: "Cerraduras magnéticas 270–600 lbs, soportes ZL y botones No-Touch" },
        { id: "rfid-enroladores", name: "Enroladores USB, Tarjetas RFID & Tags", keywords: ["enrolador", "enrrolador", "tarjeta", "tag", "llavero", "mifare", "cr10e", "cr60w", "9500", "k1f", "s50"], description: "Credenciales Mifare/125kHz, tags en paquete y enroladores USB" }
    ],
    "cerraduras inteligentes": [
        { id: "cerraduras-wifi-facial", name: "Cerraduras Facial 3D, Wi-Fi & Tuya Smart", keywords: ["facial", "3d", "wifi", "wi-fi", "tuya", "smart", "bluetooth", "ezviz", "dl03", "dl04", "dl05", "tl800", "lock-", "os527", "os477", "os478", "os210", "os956", "os394", "toma foto", "huella dactilar", "maa-"], excludeKeywords: ["candado", "mueble", "cajon", "vidrio", "aluminio", "corrediza", "pomo", "manija 2p", "manija 5p"], description: "Apertura remota desde app, claves temporales Airbnb y rostro 3D" },
        { id: "manijas-cerrojos", name: "Manijas Biométricas, Pomos, Cerrojos & Hoteleras", keywords: ["manija", "cerrojo", "pomo", "embutir", "hotelera", "lh6000", "voltex", "hyperbolt", "plasma", "quantum", "ionsecure", "nova", "yale", "yrd", "ymf", "ymc", "ydf", "yrl", "ydl", "ydm", "ydr", "lia", "ml100", "tl400", "phillips", "geek", "cilindro", "nira", "diel", "gemini", "n191", "os695", "os8810", "kdl-"], excludeKeywords: ["vidrio", "corrediza", "aluminio"], description: "Cerraduras inteligentes Yale, ZKTeco, DIEL, Kocom, MAADOK y líneas hoteleras RFID" },
        { id: "vidrio-aluminio-muebles", name: "Puertas de Vidrio, Aluminio, Muebles & Candados", keywords: ["vidrio", "aluminio", "corrediza", "ysd100", "mueble", "yf67", "yf68", "candado", "cajon", "cajones", "slim", "pico de pato", "df526"], description: "Soluciones smart para mamparas de vidrio, perfilería fina, gabinetes y candados" }
    ],
    "chapas, manijas y barras antipanico": [
        { id: "chapas-electricas-mortice", name: "Chapas Eléctricas 12V, Vidrio & Mortice", keywords: ["cerradura electrica", "cerradura eléctrica", "chapa electrica", "chapa eléctrica", "mortice", "zk-c-ll", "zk-c-lg", "678", "670", "pulsante", "12vdc"], description: "Chapas eléctricas tradicionales de sobreponer 12V, de vidrio y cuerpos mortice" },
        { id: "barras-antipanico", name: "Barras Antipánico & Salida de Emergencia", keywords: ["antipanico", "antipánico", "anti panico", "anti pánico", "antpanico", "emergencia", "toallero", "push", "orion", "orión"], description: "Barras certificadas 1 y 3 puntos para salidas de emergencia" },
        { id: "brazos-hidraulicos", name: "Brazos Hidráulicos Cierra-Puertas", keywords: ["brazo hidr", "hidraulico", "hidráulico"], description: "Cierra-puertas hidráulicos Yale regulables de uso pesado" },
        { id: "chapas-manijas-pomo", name: "Chapas, Manijas & Pomos Mecánicos", keywords: ["manija", "pomo", "cilindro", "dormitorio", "cajon", "cajón", "casillero", "principal", "engrampe"], excludeKeywords: ["antipanico", "antipánico", "emergencia", "orion", "orión", "electrica", "eléctrica", "mortice"], description: "Cerraduras tubulares, de manija, oficina, dormitorio y cajón" },
        { id: "sobreponer-blindadas", name: "Cerraduras Blindadas, Sobreponer & Cerrojos", keywords: ["sobreponer", "sobrepuesta", "blindada", "cerrojo", "pistones", "pistillos", "trvx", "roseta", "brandeburgo", "maguncia", "bamberg", "hannover", "oldemburgo", "borkum", "essen", "weimar", "bremen", "dortmund", "hamburgo", "kassel"], excludeKeywords: ["electrica", "eléctrica", "pulsante", "chapa el"], description: "Cerraduras blindadas multipunto de alta resistencia física" }
    ],
    "torniquetes y control peatonal": [
        { id: "torniquetes-peatonales", name: "Torniquetes Trípode & Pasarelas de Vidrio", keywords: ["torniquete", "ts2022", "horizontal", "puertas de vidrio"], excludeKeywords: ["bobina", "fotosensor", "bracket"], description: "Control estricto bidireccional para lobbies, empresas y gimnasios" },
        { id: "repuestos-torniquetes", name: "Fotosensores, Soportes & Solenoides", keywords: ["bobina", "fotosensor", "bracket"], description: "Repuestos y brackets de lectora para mantenimiento de torniquetes" }
    ],
    "barreras vehiculares": [
        { id: "barreras-auto", name: "Barreras Vehiculares Automáticas", keywords: ["barrera", "barreira", "k10", "kd2", "bgm", "tmg300", "tmg4b0", "bg10", "s4a", "ipmecd", "garen", "qik"], excludeKeywords: ["barra de repuesto", "soporte de barra", "fuente", "control manual", "control inalambrico", "breaker", "caja de control", "cubierta"], description: "Talanqueras vehiculares brushless e italianas de 3m a 6m" },
        { id: "accesorios-vehicular", name: "Mástiles LED, Radares, Sensores & Repuestos", keywords: ["barra de repuesto", "soporte", "fuente", "control manual", "control inalambrico", "breaker", "caja de control", "cubierta", "radar", "masa", "psa02", "vr10"], description: "Brazos de aluminio, radares de obstáculos y tarjetas electrónicas" }
    ],
    "motores de porton y garaje": [
        { id: "motores-porton", name: "Motores Corredizos, Pivotantes & Enrollables", keywords: ["motor de garaje", "corredizo", "pivot", "pivo piston", "enrollable", "batiente", "cremallera", "motoconj"], excludeKeywords: ["repuesto", "panel", "bateria", "batería", "bobina", "soporte", "rodamiento", "herraje", "engranaje", "brazo motor"], description: "Automatizaciones Fortedoor y PPA 600kg–1800kg para garajes" },
        { id: "controles-fotocelulas", name: "Controles Remotos, Fotocélulas & Módulos Smart", keywords: ["control remoto", "fotocelula", "fotocélula", "sensor", "fin de curso", "panel de control", "conexión smart", "conexion smart", "smart ppa", "rele", "relé", "bateria", "batería"], description: "Controles PPA Zap 433MHz, fotocélulas 10m y centrales de respaldo" },
        { id: "repuestos-motores", name: "Brazos, Herrajes & Repuestos de Motor", keywords: ["repuesto", "rodamiento", "soporte", "herraje", "engranaje", "bobina", "brazo motor", "covertor", "carter"], description: "Piñones, tornillos sin fin, cobertores aluminio y rodamientos Koyo" }
    ],
    "videoporteros y video botoneras": [
        { id: "monitores-pantallas", name: "Monitores & Pantallas IP / Wi-Fi / AHD", keywords: ["pantalla", "monitor", "estacion master", "lcd de audio", "sd7", "kh6", "kh9", "kh2", "km9503", "vt07", "fanvil", "i504", "i64", "i67", "videofono", "videófono", "83225", "83207", "distribuidor"], excludeKeywords: ["botonera", "frente", "marco"], description: "Pantallas interiores touch de 4.3\", 7\" y 10\" Hikvision, Kocom, Diel & Fanvil" },
        { id: "video-botoneras", name: "Video Botoneras & Frentes de Calle (1–12 Deptos)", keywords: ["botonera", "frente", "camara de videoportero", "kv9", "kv8", "kd92", "klp-", "ahd", "mc24", "tc302", "tc306", "tc308", "83223", "83238", "estacion facial"], description: "Frentes exteriores IP/AHD unifamiliares y multidepartamentales" },
        { id: "modulos-videoportero", name: "Módulos LCD/RFID & Marcos Modulares", keywords: ["marco", "modulo de display", "modular", "cable bnc", "adaptador"], description: "Marcos de empotrar/sobreponer y módulos Hikvision serie KD" }
    ],
    "kits de videoportero": [
        { id: "kits-ip-wifi", name: "Kits Videoportero IP / Wi-Fi / App Celular", keywords: ["wifi", "wi-fi", "ip", "smart", "hp7", "602", "603", "606", "608", "83723"], description: "Apertura remota desde el celular con notificación en tiempo real" },
        { id: "kits-analogo-lcd", name: "Kits Videoportero LCD 4.3\" / 7\" / 10\" & Multidepto", keywords: ["4.3", "7", "10", "212", "213", "302", "313", "kcv-", "lite", "departamentos", "video portero"], excludeKeywords: ["wifi", "wi-fi", "ip"], description: "Kits listos con pantalla interior + frente exterior antivandálico" }
    ],
    "porteros de audio y citofonia": [
        { id: "citofonos-audio", name: "Citófonos & Consolas de Conserjería", keywords: ["citofono", "citófono", "consola", "kip-", "kdp-", "84501", "f82501"], excludeKeywords: ["kit de audio"], description: "Teléfonos citófonos de audio Kocom/Diel y centrales de guardia" },
        { id: "frentes-audio", name: "Frentes de Calle Audio, Kits & Fuentes", keywords: ["botonera de audio", "portero", "kit de audio", "ms-2d", "msd-4b", "kal-", "kel-", "adaptador", "fuente"], description: "Frentes exteriores de 1 a 12 departamentos y kits completos de audio" }
    ],
    // Escuadra 3: Anti-Apagones
    "ups y energia": [
        { id: "ups-hogar", name: "UPS para Routers, Cámaras & Home Office", keywords: ["router", "mini ups", "500va", "650va", "800va", "nt-512"], description: "Mantiene el Wi-Fi y laptops encendidos durante apagones" },
        { id: "ups-industrial", name: "UPS Online Corporativos & Servidores", keywords: ["1000va", "1500va", "2000va", "3000va", "online", "forza", "rack"], description: "Cero milisegundos de corte para servidores y equipos críticos" },
        { id: "reguladores", name: "Reguladores de Voltaje Automáticos (AVR)", keywords: ["regulador", "avr", "estabilizador"], description: "Protección contra picos de voltaje y variaciones bruscas" },
        { id: "baterias-respaldo", name: "Baterías de Ciclo Profundo & Reemplazo", keywords: ["bateria", "batería", "12v", "7ah", "9ah", "gel"], description: "Repuestos certificados para UPS y bancos de energía" }
    ],
    "ups y reguladores": [
        { id: "ups-hogar", name: "UPS para Routers, Cámaras & Home Office", keywords: ["router", "mini ups", "500va", "650va", "800va", "nt-512"], description: "Mantiene el Wi-Fi y laptops encendidos durante apagones" },
        { id: "reguladores", name: "Reguladores de Voltaje Automáticos (AVR)", keywords: ["regulador", "avr", "estabilizador"], description: "Protección contra picos de voltaje y variaciones bruscas" }
    ],
    "paneles solares": [
        { id: "paneles-mono", name: "Paneles Solares Monocristalinos & Bifaciales", keywords: ["panel", "solar", "longi", "trina", "550w"], description: "Generación fotovoltaica de alta eficiencia garantizada" },
        { id: "controladores-inversores", name: "Inversores & Controladores de Carga MPPT", keywords: ["inversor", "controlador", "mppt", "hibrido", "híbrido"], description: "Conversión de energía solar a corriente 110V/220V" }
    ],
    "movilidad electrica & cargadores ev": [
        { id: "wallbox-ev", name: "Cargadores EV Portátiles & Wallbox", keywords: ["cargador", "ev", "wallbox", "7.4kw", "tipo 2", "j1772"], description: "Carga rápida para vehículos eléctricos en casa o negocio" }
    ],
    "fuentes de poder": [
        { id: "fuentes-switching", name: "Fuentes Switching 12V / 24V Reguladas", keywords: ["fuente", "12v", "24v", "2a", "5a", "10a", "20a", "30a"], description: "Alimentación estable para cámaras, tiras LED y biométricos" },
        { id: "fuentes-cctv", name: "Fuentes Centralizadas con Caja de Fusibles", keywords: ["centralizada", "caja", "fusible", "canal"], description: "Unifica la energía de 4, 8 o 16 cámaras en un solo gabinete" }
    ],
    // Escuadra 4: Casa Futurista
    "domotica": [
        { id: "interruptores-smart", name: "Interruptores Inteligentes Touch Wi-Fi", keywords: ["interruptor", "switch", "touch", "gang"], description: "Control de luces por voz con Alexa o desde la app" },
        { id: "enchufes-reles", name: "Enchufes Smart & Relés Ocultos", keywords: ["enchufe", "rele", "relé", "smart plug", "sonoff", "mini"], description: "Automatiza cualquier electrodoméstico o cafetera" },
        { id: "motores-smart", name: "Motores para Cortinas & Persianas", keywords: ["cortina", "persiana", "motor"], description: "Apertura y cierre automático programado por horario" }
    ],
    "iluminacion": [
        { id: "focos-rgb", name: "Focos LED Inteligentes RGB+CCT", keywords: ["foco", "rgb", "bombillo", "e27", "dicroico"], description: "16 millones de colores y luz blanca cálida / fría regulable" },
        { id: "tiras-led", name: "Tiras LED Neón & Perfiles de Iluminación", keywords: ["tira", "neon", "neón", "perfil", "rgbic"], description: "Iluminación indirecta moderna para salas y dormitorios" },
        { id: "paneles-techo", name: "Paneles & Lámparas LED de Techo", keywords: ["panel", "lampara", "lámpara", "plafon", "plafón", "downlight"], description: "Iluminación principal de bajo consumo" }
    ],
    "audio y sonido": [
        { id: "parlantes-smart", name: "Parlantes Inteligentes & Asistentes de Voz", keywords: ["alexa", "echo", "google", "smart speaker"], description: "Controla toda tu casa con comandos de voz" },
        { id: "parlantes-bt", name: "Parlantes Bluetooth Portátiles & Acuáticos", keywords: ["jbl", "bluetooth", "portatil", "portátil", "go"], description: "Sonido potente para llevar a cualquier lugar" },
        { id: "audio-ambiental", name: "Audio Ambiental & Parlantes de Cielo Raso", keywords: ["ambiental", "techo", "amplificador", "perifoneo"], description: "Música de fondo distribuida para casas u oficinas" }
    ],
    "sensores y modulos": [
        { id: "sensores-hogar", name: "Sensores de Puertas, Ventanas & Presencia", keywords: ["puerta", "ventana", "sensor", "pir", "presencia"], description: "Automatiza luces al entrar o recibe alertas de intrusión" },
        { id: "sensores-clima", name: "Sensores de Temperatura, Humedad & Humo", keywords: ["temperatura", "humedad", "humo", "gas", "agua"], description: "Monitoreo preventivo del confort y la seguridad del hogar" }
    ],
    // Escuadra 5: Setup Máximo
    "celulares y tablets": [
        { id: "smartphones", name: "Smartphones & Celulares", keywords: ["samsung", "xiaomi", "redmi", "honor", "realme", "infinix", "iphone"], description: "Teléfonos inteligentes de última generación con garantía" },
        { id: "tablets", name: "Tablets para Trabajo & Estudio", keywords: ["tablet", "tab", "ipad", "lenovo"], description: "Pantallas portátiles ideales para lectura, trabajo y clases" },
        { id: "accesorios-movil", name: "Cargadores Rápidos, Cables & Soportes", keywords: ["cargador", "cable", "soporte", "tipo c", "lightning"], description: "Carga turbo y conectividad para dispositivos móviles" }
    ],
    "computadores": [
        { id: "laptops-gamer", name: "Laptops Gamer & Alto Rendimiento", keywords: ["gamer", "gaming", "rtx", "tuf", "victus", "legion", "i7", "ryzen 7"], description: "Potencia gráfica para renderizado 3D y videojuegos" },
        { id: "laptops-oficina", name: "Laptops Ejecutivas & Oficina", keywords: ["laptop", "thinkpad", "ideapad", "dell", "hp", "vivobook", "i3", "i5", "ryzen 5"], description: "Portabilidad, rapidez y batería de larga duración" },
        { id: "pcs-aio", name: "Computadoras All in One & Escritorio", keywords: ["pc", "all in one", "aio", "desktop", "computador"], description: "Soluciones completas de cómputo para puestos de trabajo" }
    ],
    "laptops": [
        { id: "laptops-gamer", name: "Laptops Gamer & Alto Rendimiento", keywords: ["gamer", "gaming", "rtx", "tuf", "victus", "legion", "i7", "ryzen 7"], description: "Potencia gráfica para renderizado 3D y videojuegos" },
        { id: "laptops-oficina", name: "Laptops Ejecutivas & Oficina", keywords: ["laptop", "thinkpad", "ideapad", "dell", "hp", "vivobook", "i3", "i5", "ryzen 5"], description: "Portabilidad, rapidez y batería de larga duración" }
    ],
    "monitores": [
        { id: "monitores-gamer", name: "Monitores Gamer 144Hz - 240Hz", keywords: ["144hz", "165hz", "180hz", "192hz", "240hz", "curvo"], description: "Tasa de refresco ultra fluida para gaming competitivo" },
        { id: "monitores-diseno", name: "Monitores IPS para Oficina & Diseño", keywords: ["ips", "24", "27", "fhd", "4k", "led"], description: "Precisión de color y confort visual para largas jornadas" }
    ],
    "gaming & consolas": [
        { id: "consolas", name: "Consolas de Videojuegos & Portátiles", keywords: ["playstation", "ps5", "nintendo", "switch", "xbox", "portal"], description: "Consolas originales con garantía y stock inmediato" },
        { id: "mandos", name: "Mandos, Controles & Joysticks", keywords: ["mando", "control", "dualsense", "joystick"], description: "Mandos inalámbricos oficiales y de alto rendimiento" }
    ],
    "gaming": [
        { id: "consolas", name: "Consolas de Videojuegos", keywords: ["playstation", "ps5", "nintendo", "switch", "xbox"], description: "Consolas originales con garantía" },
        { id: "mandos", name: "Mandos & Periféricos Gamer", keywords: ["mando", "control", "teclado", "mouse", "auricular"], description: "Control y accesorios gamer" }
    ],
    "tarjetas de video": [
        { id: "rtx-series", name: "Tarjetas Gráficas NVIDIA GeForce RTX", keywords: ["rtx", "geforce", "nvidia", "3050", "3060", "4060", "5060"], description: "Ray tracing e IA para gráficos de máxima fidelidad" }
    ],
    "discos duros": [
        { id: "ssd-nvme", name: "Discos Sólidos SSD NVMe & SATA", keywords: ["ssd", "nvme", "m.2", "solido", "sólido", "kingston", "western"], description: "Velocidad extrema de arranque y carga de programas" }
    ],
    "memorias ram": [
        { id: "ram-ddr4-ddr5", name: "Memorias RAM DDR4 & DDR5", keywords: ["ddr4", "ddr5", "ram", "8gb", "16gb", "32gb"], description: "Fluidez para multitarea pesada y creación de contenido" }
    ],
    "procesadores": [
        { id: "cpu-intel-amd", name: "Procesadores Intel Core & AMD Ryzen", keywords: ["intel", "core", "ryzen", "amd", "i5", "i7", "i9"], description: "El motor de procesamiento para armar o actualizar tu PC" }
    ],
    "accesorios y varios": [
        { id: "cables-adaptadores", name: "Cables, Adaptadores, Hub USB & Conectores", keywords: ["cable", "adaptador", "hdmi", "vga", "usb", "tipo c", "hub", "conector", "plug"], description: "Cables de audio/video, adaptadores de pantalla y hubs de conectividad" },
        { id: "fuentes-energia", name: "Eliminadores, Cargadores, Baterías & Pilas", keywords: ["eliminador", "cargador", "bateria", "batería", "pila", "fuente", "regulador"], description: "Fuentes de poder universales, pilas y cargadores electrónicos" },
        { id: "soportes-montajes", name: "Soportes TV, Bases, Organizadores & Herramientas", keywords: ["soporte", "base", "organizador", "cincho", "cautin", "cautín", "multimetro", "multímetro", "pinza", "kit"], description: "Montajes de pared/techo, herramientas de precisión y organizadores" },
        { id: "perifericos-pc", name: "Teclados, Mouse, Audífonos & Limpieza", keywords: ["teclado", "mouse", "audifono", "audífono", "microfono", "micrófono", "limpia", "aire", "alfombrilla"], description: "Periféricos de escritorio y kits de limpieza electrónica" }
    ]
}

export async function GET(req: Request) {
    try {
        const { searchParams } = new URL(req.url)
        const action = searchParams.get("action")

        // ── ACTION: GET SUBCATEGORIES FOR A SPECIFIC CATEGORY ──
        if (action === "subcategories") {
            const categoryName = (searchParams.get("categoryName") || "").trim()
            if (!categoryName) {
                return NextResponse.json({ success: false, error: "categoryName es requerido" }, { status: 400 })
            }

            // Find category in DB
            const dbCategory = await prisma.category.findFirst({
                where: {
                    name: { equals: categoryName, mode: "insensitive" }
                },
                include: {
                    subcategories: {
                        select: {
                            id: true,
                            name: true,
                            _count: { select: { products: true } }
                        }
                    }
                }
            })

            // Get total products in this category
            const total = await prisma.product.count({
                where: {
                    isDeleted: false,
                    isActive: true,
                    category: { name: { equals: categoryName, mode: "insensitive" } }
                }
            })

            const normalizedKey = normalizeStr(categoryName)
            const rules = CATEGORY_TAXONOMY[normalizedKey] || []

            // If category has DB subcategories with products, format those first
            const formattedSubs: any[] = []

            // Always add the "Todas las Referencias" master card
            formattedSubs.push({
                id: "all",
                name: `⭐ Todos los Modelos (${total})`,
                description: `Explorar catálogo completo de ${categoryName}`,
                count: total,
                keywords: [],
                isAll: true
            })

            // If taxonomy rules exist, evaluate product count for each rule
            for (const rule of rules) {
                const count = await prisma.product.count({
                    where: {
                        isDeleted: false,
                        isActive: true,
                        category: { name: { equals: categoryName, mode: "insensitive" } },
                        AND: buildSubcategoryFilterClause(rule.keywords, rule.excludeKeywords)
                    }
                })

                if (count > 0) {
                    formattedSubs.push({
                        id: rule.id,
                        name: rule.name,
                        description: rule.description,
                        count,
                        keywords: rule.keywords,
                        isAll: false
                    })
                }
            }

            // Include any DB-defined subcategories if they exist
            if (dbCategory?.subcategories && dbCategory.subcategories.length > 0) {
                for (const sub of dbCategory.subcategories) {
                    if (sub._count.products > 0 && !formattedSubs.some(s => s.name.toLowerCase() === sub.name.toLowerCase())) {
                        formattedSubs.push({
                            id: sub.id,
                            name: sub.name,
                            description: `Subcategoría oficial registrada en el sistema`,
                            count: sub._count.products,
                            keywords: [sub.name.toLowerCase()],
                            isAll: false
                        })
                    }
                }
            }

            return NextResponse.json({
                success: true,
                categoryName,
                total,
                subcategories: formattedSubs
            }, { headers: { "Cache-Control": "no-store, no-cache, must-revalidate" } })
        }

        // ── ACTION: GET PRODUCTS (Hierarchical Level 3 & Drawer) ──
        if (action === "products") {
            const squadId = searchParams.get("squadId")
            const categoryName = (searchParams.get("categoryName") || "").trim()
            const subId = (searchParams.get("subId") || "").trim()
            const subcategoryKeywords = (searchParams.get("keywords") || "").trim()
            const query = (searchParams.get("query") || "").trim()
            const sortBy = searchParams.get("sortBy") || "price_asc" // price_asc, price_desc, name_asc
            const page = Math.max(1, parseInt(searchParams.get("page") || "1", 10))
            const parsedLimit = parseInt(searchParams.get("limit") || "50", 10)
            const limit = Math.min(1000, Math.max(1, Number.isNaN(parsedLimit) ? 50 : parsedLimit))

            const whereClause: any = {
                isDeleted: false,
                isActive: true
            }

            // Category filter
            if (categoryName) {
                whereClause.category = { name: { equals: categoryName, mode: "insensitive" } }
            } else if (squadId) {
                const squadConfig = SQUADS_CONFIG.find(s => s.id === squadId) || SQUADS_CONFIG[0]
                whereClause.category = { name: { in: squadConfig.categories } }
            }

            // Subcategory filter: prefer exact rule lookup by subId when available
            const normalizedKey = normalizeStr(categoryName)
            const matchedRule = subId && subId !== "all"
                ? (CATEGORY_TAXONOMY[normalizedKey] || []).find(r => r.id === subId)
                : undefined

            if (matchedRule) {
                whereClause.AND = [
                    ...(whereClause.AND || []),
                    ...buildSubcategoryFilterClause(matchedRule.keywords, matchedRule.excludeKeywords)
                ]
            } else if (subcategoryKeywords && subcategoryKeywords !== "all") {
                const kwArray = subcategoryKeywords.split(",").map(k => k.trim()).filter(Boolean)
                if (kwArray.length > 0) {
                    whereClause.AND = [
                        ...(whereClause.AND || []),
                        ...buildSubcategoryFilterClause(kwArray)
                    ]
                }
            }

            // Free text search
            if (query) {
                whereClause.AND = [
                    ...(whereClause.AND || []),
                    {
                        OR: [
                            { name: { contains: query, mode: "insensitive" } },
                            { description: { contains: query, mode: "insensitive" } },
                            { sku: { contains: query, mode: "insensitive" } },
                            { provider: { contains: query, mode: "insensitive" } },
                            { keywords: { contains: query, mode: "insensitive" } }
                        ]
                    }
                ]
            }

            // Determine sort order
            let orderBy: any = { price: "asc" }
            if (sortBy === "price_desc") orderBy = { price: "desc" }
            else if (sortBy === "name_asc") orderBy = { name: "asc" }

            const total = await prisma.product.count({ where: whereClause })
            const rawProducts = await prisma.product.findMany({
                where: whereClause,
                select: {
                    id: true,
                    name: true,
                    price: true,
                    compareAtPrice: true,
                    sku: true,
                    provider: true,
                    keywords: true,
                    stock: true,
                    images: true,
                    specSheetUrl: true,
                    category: { select: { name: true, slug: true } }
                },
                orderBy,
                skip: (page - 1) * limit,
                take: limit
            })

            // Format with explicit PVP Público, sanitized prices and fallback images
            const products = rawProducts.map(p => {
                const catName = p.category?.name || ""
                const priceCheck = sanitizeProductPrice(p.name, p.price, catName)
                const pvp = priceCheck.price
                const distributorPrice = p.compareAtPrice && p.compareAtPrice > 0 ? p.compareAtPrice : null
                const publicUrl = `https://atomiccotizador.shop/web/product/${p.id}`
                const sanitizedImage = sanitizeProductImage(p.name, p.images, catName)

                return {
                    ...p,
                    price: pvp,
                    pvp,
                    images: JSON.stringify([sanitizedImage]),
                    isPriceSanitized: priceCheck.isSanitized,
                    distributorPrice,
                    publicUrl,
                    whatsappPitch: `*${p.name}*\n🏷️ *PVP Público:* $${pvp.toFixed(2)} (Inc. IVA)\n📦 Stock: ${p.stock > 0 ? `${p.stock} unid.` : 'Bajo Pedido'}\n🔗 Comprar aquí: ${publicUrl}`
                }
            })

            return NextResponse.json({
                success: true,
                products,
                total,
                page,
                totalPages: Math.max(1, Math.ceil(total / limit))
            }, { headers: { "Cache-Control": "no-store, no-cache, must-revalidate" } })
        }

        // ── ACTION: DEFAULT (GET MAIN SQUADS METADATA & PERSISTED ASSIGNMENTS) ──
        // 1. Get all system users available for assignment
        const systemUsers = await prisma.user.findMany({
            where: { isActive: true },
            select: {
                id: true,
                name: true,
                email: true,
                role: true,
                profileData: true,
                cedula: true
            },
            orderBy: [{ role: "asc" }, { name: "asc" }]
        })

        // 2. Query real product count per category and per squad in parallel
        const allCategories = await prisma.category.findMany({
            select: { id: true, name: true }
        })
        const nameById = Object.fromEntries(allCategories.map(c => [c.id, c.name]))

        const groupCounts = await prisma.product.groupBy({
            by: ['categoryId'],
            where: { isDeleted: false, isActive: true },
            _count: { id: true }
        })

        const categoryCountsMap: Record<string, number> = {}
        let totalProductsInCatalog = 0
        for (const gc of groupCounts) {
            totalProductsInCatalog += gc._count.id
            if (gc.categoryId && nameById[gc.categoryId]) {
                categoryCountsMap[nameById[gc.categoryId]] = gc._count.id
            }
        }

        // 3. Retrieve saved squad assignments from SystemSetting
        let savedAssignments: Record<string, any[]> = {}
        try {
            const setting = await prisma.systemSetting.findUnique({
                where: { key: "SUICIDE_SQUAD_ASSIGNMENTS" }
            })
            if (setting && setting.value) {
                savedAssignments = JSON.parse(setting.value)
            }
        } catch (e) {}

        // Combine squads configuration with live counts and categorized details
        const squadsWithData = SQUADS_CONFIG.map(s => {
            const members = savedAssignments[s.id] || []
            let squadTotal = 0

            const categoryDetails = s.categories.map(catName => {
                const count = categoryCountsMap[catName] || 0
                squadTotal += count
                return {
                    name: catName,
                    count
                }
            })

            return {
                ...s,
                productCount: squadTotal,
                categoryDetails,
                members
            }
        })

        return NextResponse.json({
            success: true,
            totalProductsInCatalog,
            squads: squadsWithData,
            systemUsers
        }, { headers: { "Cache-Control": "no-store, no-cache, must-revalidate" } })

    } catch (error: any) {
        console.error("Error in /api/tools/suicide-squad:", error)
        return NextResponse.json({ success: false, error: error.message }, { status: 500 })
    }
}

export async function POST(req: Request) {
    try {
        const body = await req.json()
        const { assignments } = body

        if (!assignments || typeof assignments !== "object") {
            return NextResponse.json({ success: false, error: "Estructura de asignaciones inválida" }, { status: 400 })
        }

        // Persist to SystemSetting
        await prisma.systemSetting.upsert({
            where: { key: "SUICIDE_SQUAD_ASSIGNMENTS" },
            create: {
                key: "SUICIDE_SQUAD_ASSIGNMENTS",
                value: JSON.stringify(assignments),
                description: "Asignación de miembros y roles en las 5 escuadras de Suicide Squad"
            },
            update: {
                value: JSON.stringify(assignments)
            }
        })

        return NextResponse.json({
            success: true,
            message: "Asignaciones de Suicide Squad guardadas y sincronizadas exitosamente en el sistema."
        })
    } catch (error: any) {
        console.error("Error saving suicide squad assignments:", error)
        return NextResponse.json({ success: false, error: error.message }, { status: 500 })
    }
}
