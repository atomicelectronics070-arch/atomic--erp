"use client"

import React, { useState, useMemo } from "react"
import Link from "next/link"
import Image from "next/image"
import { 
  Gamepad2, ShieldCheck, Sparkles, ShoppingCart, Phone, 
  ArrowRight, CheckCircle2, MessageCircle, BookOpen, Clock, 
  Award, Zap, Check, HelpCircle, AlertCircle, Lock, 
  ExternalLink, ChevronRight, Play, Star, Disc, Layers,
  Flame, HeartHandshake, Eye, MapPin, Globe, Compass, Filter,
  Navigation, CheckCheck, X, Search
} from "lucide-react"
import { useCart } from "@/context/CartContext"

interface DbProduct {
  id: string
  name: string
  price: number
  compareAtPrice: number | null
  sku?: string | null
  images?: string | null
  description?: string | null
  stock?: number
  provider?: string | null
}

interface SoldConsolePin {
  id: string
  name: string
  clientName: string
  city: string
  sector: string
  region: 'quito' | 'costa' | 'sierra' | 'internacional'
  country: string
  soldDate: string
  pricePaid: string
  warrantyYears: number
  details: string
  image: string
  x: number
  y: number
  pinColor: string
}

export default function AtomicGamingClient({ initialProducts }: { initialProducts: DbProduct[] }) {
  const { addToCart } = useCart()
  const [addedItem, setAddedItem] = useState<string | null>(null)
  
  // Interactive Console Variant Selector
  const [selectedPs4Config, setSelectedPs4Config] = useState<number>(3)

  // Live Catalog Filter & Search State
  const [catalogFilter, setCatalogFilter] = useState<'all' | 'consolas' | 'ps5' | 'ps4' | 'controls'>('all')
  const [catalogSearch, setCatalogSearch] = useState('')

  const getProductImage = (imagesStr?: string | null, productName?: string) => {
    let img = imagesStr
    if (img && img.startsWith('[')) {
      try {
        const arr = JSON.parse(img)
        if (Array.isArray(arr) && arr.length > 0) img = arr[0]
      } catch (e) {}
    }
    if (productName) {
      const nl = productName.toLowerCase()
      if (nl.includes('dualsense') && nl.includes('midnight')) return '/images/gaming/dualsense-negro.jpg'
      if (nl.includes('dualsense') && nl.includes('blanco')) return '/images/gaming/dualsense-blanco.jpg'
      if (nl.includes('dualshock')) return '/images/gaming/dualshock4-negro.jpg'
      if ((nl.includes('ps5') || nl.includes('playstation 5')) && nl.includes('digital')) return '/images/gaming/ps5-slim-digital-caja.jpg'
      if ((nl.includes('ps5') || nl.includes('playstation 5')) && nl.includes('disco')) return '/images/gaming/ps5-slim-disco-caja.jpg'
    }
    if ((!img || img === '/images/gaming/ps4-slim-1tb-god-of-war.jpg') && productName && /ps4|playstation 4/i.test(productName) && !/mando|control|dual/i.test(productName)) {
      return '/images/gaming/ps4-slim-1tb-god-of-war.jpg'
    }
    if (!img) return '/images/gaming/placeholder-gaming.svg'
    return img
  }

  const filteredCatalog = useMemo(() => {
    return (initialProducts || []).filter(p => {
      const text = `${p.name} ${p.description || ''} ${p.sku || ''}`.toLowerCase()
      if (catalogSearch && !text.includes(catalogSearch.toLowerCase())) return false
      const nameLower = (p.name || '').toLowerCase()
      const isController = nameLower.includes('mando') || nameLower.includes('control') || nameLower.includes('dualsense') || nameLower.includes('dualshock') || nameLower.includes('portal')
      if (catalogFilter === 'consolas') {
        return !isController && (nameLower.includes('playstation') || nameLower.includes('ps4') || nameLower.includes('ps5') || nameLower.includes('pandora'))
      }
      if (catalogFilter === 'ps5') {
        return !isController && (nameLower.includes('playstation 5') || nameLower.includes('ps5'))
      }
      if (catalogFilter === 'ps4') {
        return !isController && (nameLower.includes('playstation 4') || nameLower.includes('ps4') || nameLower.includes('pandora'))
      }
      if (catalogFilter === 'controls') {
        return isController
      }
      return true
    })
  }, [initialProducts, catalogSearch, catalogFilter])

  const handleAddCustomToCart = (prod: DbProduct) => {
    addToCart({
      id: `gaming-${prod.id}`,
      name: prod.name,
      price: prod.price,
      quantity: 1,
      image: getProductImage(prod.images, prod.name)
    })
    setAddedItem(prod.id)
    setTimeout(() => setAddedItem(null), 2500)
  }

  // Map Filter & Selected Pin State
  const [activeRegion, setActiveRegion] = useState<'all' | 'quito' | 'costa' | 'sierra' | 'internacional'>('all')
  const [selectedPinId, setSelectedPinId] = useState<string>("sold-ps4-gow-quito")
  const [viewMode, setViewMode] = useState<'map' | 'grid'>('map')

  const officialPhone = "593963226319"
  const formattedPhone = "096 322 6319"

  const PS4_CONFIGS = [
    {
      id: 1,
      sku: "PS4-SLIM-1TB-GOW-1C",
      title: "PlayStation 4 Slim 1 TB + 1 Control",
      badge: "OPCIÓN ECONÓMICA",
      price: 260.00,
      regularPrice: 320.00,
      controllers: "1 Control Original DualShock 4",
      magicIncluded: false,
      included: [
        "Consola PS4 versión Slim de 1 TB de disco duro",
        "1 Control original DualShock 4 en óptimo estado",
        "Estuche rígido de transporte PlayStation oficial",
        "Cable HDMI de alta velocidad + cable de poder + cable de carga",
        "2 Años de garantía certificada ATOMIC Gaming"
      ],
      whatsappText: "Hola ATOMIC Gaming, deseo comprar la PlayStation 4 Slim 1TB con 1 CONTROL por $260. ¿Tienen entrega inmediata?"
    },
    {
      id: 2,
      sku: "PS4-SLIM-1TB-GOW-2C",
      title: "PlayStation 4 Slim 1 TB + 2 Controles (God of War + Camo Red)",
      badge: "PACK MULTIJUGADOR",
      price: 280.00,
      regularPrice: 350.00,
      controllers: "2 Controles DualShock 4 (God of War + Camo Red)",
      magicIncluded: false,
      included: [
        "Consola PS4 versión Slim de 1 TB de disco duro",
        "2 Controles DualShock 4: 1 Edición God of War + 1 Edición Camo Red militar",
        "Estuche rígido de transporte PlayStation oficial",
        "Cable HDMI de alta velocidad + cable de poder + cables de carga",
        "2 Años de garantía certificada ATOMIC Gaming"
      ],
      whatsappText: "Hola ATOMIC Gaming, me interesa la PlayStation 4 Slim 1TB con 2 CONTROLES (God of War + Camo) por $280. ¿Cómo coordino la compra?"
    },
    {
      id: 3,
      sku: "PS4-SLIM-1TB-GOW-MAGIA",
      title: "PlayStation 4 Slim 1 TB + 2 Controles + Magia & Juegos a Elección",
      badge: "EDICIÓN DEFINITIVA • MÁS VENDIDA",
      price: 295.00,
      regularPrice: 390.00,
      controllers: "2 Controles DualShock 4 (God of War + Camo Red)",
      magicIncluded: true,
      included: [
        "Consola PS4 versión Slim de 1 TB de disco duro",
        "Magia instalada permanente: descarga y juega todos los títulos sin pagar de más",
        "Juegos a completa elección del cliente ya descargados e instalados",
        "2 Controles DualShock 4 (Edición God of War + Edición Camo Red)",
        "Estuche rígido de transporte PlayStation oficial",
        "Cables originales completos",
        "2 Años de garantía certificada ATOMIC Gaming"
      ],
      whatsappText: "Hola ATOMIC Gaming, quiero la PlayStation 4 Slim 1TB con 2 CONTROLES y MAGIA INSTALADA con juegos a mi elección por $295. ¿Qué catálogo de juegos puedo elegir?"
    }
  ]

  const activeConfig = PS4_CONFIGS.find(c => c.id === selectedPs4Config) || PS4_CONFIGS[2]

  const PS5_SLIM_VARIANTS = [
    {
      sku: "PS5-SLIM-DIGITAL-NUEVA",
      edition: "Edición Digital • Nueva en Caja Kit Sony",
      conditionBadge: "NUEVA EN CAJA • BAJO PEDIDO",
      isOpenBox: false,
      price: 1050.00,
      image: "/images/gaming/ps5-slim-digital-caja.jpg",
      shortNote: "Solo consola nueva en caja kit oficial de Sony. Controles adicionales y juegos se adquieren aparte.",
      includes: [
        "Consola PlayStation 5 Slim Edición Digital (Nueva Sellada)",
        "Caja Kit oficial Sony con cables originales de fábrica",
        "Traída bajo pedido directo con respaldo ATOMIC",
        "Controles adicionales y juegos físicos/digitales se cotizan aparte"
      ],
      whatsappText: "Hola ATOMIC Gaming! Me interesa la PlayStation 5 Slim EDICIÓN DIGITAL NUEVA en caja kit de Sony (solo consola) por $1,050 USD bajo pedido. ¿Cómo coordinamos?"
    },
    {
      sku: "PS5-SLIM-DISCO-NUEVA",
      edition: "Edición con Disco • Nueva en Caja Kit Sony",
      conditionBadge: "NUEVA EN CAJA • BAJO PEDIDO",
      isOpenBox: false,
      price: 1100.00,
      image: "/images/gaming/ps5-slim-disco-caja.jpg",
      shortNote: "Solo consola nueva en caja kit oficial de Sony con lector Blu-ray. Controles adicionales y juegos aparte.",
      includes: [
        "Consola PlayStation 5 Slim con Lector de Disco (Nueva Sellada)",
        "Caja Kit oficial Sony con lector Ultra HD Blu-ray integrado",
        "Traída bajo pedido directo con respaldo ATOMIC",
        "Controles adicionales y juegos se adquieren aparte"
      ],
      whatsappText: "Hola ATOMIC Gaming! Me interesa la PlayStation 5 Slim EDICIÓN CON DISCO NUEVA en caja kit de Sony (solo consola) por $1,100 USD bajo pedido. ¿Cómo coordinamos?"
    },
    {
      sku: "PS5-SLIM-DIGITAL-OPENBOX",
      edition: "Edición Digital • Open Box Certificada",
      conditionBadge: "OPEN BOX • BÚSQUEDA + GARANTÍAS",
      isOpenBox: true,
      price: 910.00,
      image: "/images/gaming/ps5-slim-digital-caja.jpg",
      shortNote: "Bajo nuestra modalidad de búsqueda certificada ATOMIC con garantías incluidas. Controles extra y juegos aparte.",
      includes: [
        "Consola PS5 Slim Digital Open Box seleccionada minuciosamente",
        "Revisión técnica, control térmico y pruebas completas de laboratorio",
        "2 Años de Garantía Certificada por escrito ATOMIC",
        "Traída bajo pedido • Controles adicionales y juegos aparte"
      ],
      whatsappText: "Hola ATOMIC Gaming! Me interesa la PlayStation 5 Slim EDICIÓN DIGITAL OPEN BOX por $910 USD con sus garantías bajo pedido. ¿Cómo iniciamos la búsqueda?"
    },
    {
      sku: "PS5-SLIM-DISCO-OPENBOX",
      edition: "Edición con Disco • Open Box Certificada",
      conditionBadge: "OPEN BOX • BÚSQUEDA + GARANTÍAS",
      isOpenBox: true,
      price: 1010.00,
      image: "/images/gaming/ps5-slim-disco-caja.jpg",
      shortNote: "Bajo nuestra modalidad de búsqueda certificada ATOMIC con lector y garantías incluidas. Controles extra y juegos aparte.",
      includes: [
        "Consola PS5 Slim con Lector de Disco Open Box seleccionada",
        "Lector Blu-ray verificado, control térmico y pruebas de carga",
        "2 Años de Garantía Certificada por escrito ATOMIC",
        "Traída bajo pedido • Controles adicionales y juegos aparte"
      ],
      whatsappText: "Hola ATOMIC Gaming! Me interesa la PlayStation 5 Slim EDICIÓN CON DISCO OPEN BOX por $1,010 USD con sus garantías bajo pedido. ¿Cómo iniciamos la búsqueda?"
    }
  ]

  const CONTROLES_APARTE = [
    {
      id: "ctl-dualsense-wht",
      sku: "CTL-PS5-DUALSENSE-WHT",
      name: "Control DualSense™ PS5 (Blanco Original)",
      platform: "Producto Separado • PlayStation 5",
      price: 80.00,
      image: "/images/gaming/dualsense-blanco.jpg"
    },
    {
      id: "ctl-dualsense-blk",
      sku: "CTL-PS5-DUALSENSE-BLK",
      name: "Control DualSense™ PS5 (Midnight Black)",
      platform: "Producto Separado • PlayStation 5",
      price: 80.00,
      image: "/images/gaming/dualsense-negro.jpg"
    },
    {
      id: "ctl-dualshock4-blk",
      sku: "CTL-PS4-DUALSHOCK4-BLK",
      name: "Control DUALSHOCK®4 PS4 (Jet Black)",
      platform: "Producto Separado • PlayStation 4",
      price: 35.00,
      image: "/images/gaming/dualshock4-negro.jpg"
    }
  ]

  // Sold consoles with real locations & coordinates
  const SOLD_CONSOLES_MAP: SoldConsolePin[] = [
    {
      id: "sold-ps5-cumbaya",
      name: "PlayStation 5 Slim 1 TB SSD + 2 Mandos DualSense",
      clientName: "Esteban V.",
      city: "Quito",
      sector: "Cumbayá / Valle de Tumbaco",
      region: "quito",
      country: "Ecuador",
      soldDate: "28 de Octubre 2026",
      pricePaid: "$560.00",
      warrantyYears: 2,
      details: "Estado 10/10 Open Box con caja original. Mantenimiento y garantía activa de 2 años.",
      image: "/images/gaming/ps4-slim-1tb-god-of-war.jpg",
      x: 48,
      y: 33,
      pinColor: "bg-blue-500"
    },
    {
      id: "sold-ps4-gow-quito",
      name: "PlayStation 4 Pro 1 TB 4K HDR Edición God of War",
      clientName: "Mateo R.",
      city: "Quito Norte",
      sector: "Sector El Inca / La Carolina",
      region: "quito",
      country: "Ecuador",
      soldDate: "22 de Octubre 2026",
      pricePaid: "$370.00",
      warrantyYears: 2,
      details: "Pasta térmica nueva Arctic MX-4, 2 controles DualShock y estuche rígido oficial.",
      image: "/images/gaming/ps4-slim-1tb-god-of-war.jpg",
      x: 46,
      y: 28,
      pinColor: "bg-blue-600"
    },
    {
      id: "sold-ps4-carapungo",
      name: "PlayStation 4 Slim 1 TB + 2 Controles Camo Red",
      clientName: "Bryan S.",
      city: "Quito Norte",
      sector: "Carapungo / Calderón",
      region: "quito",
      country: "Ecuador",
      soldDate: "19 de Octubre 2026",
      pricePaid: "$280.00",
      warrantyYears: 2,
      details: "Retiro directo en bodega Carapungo con prueba técnica en vivo en televisor 4K.",
      image: "/images/gaming/ps4-slim-1tb-god-of-war.jpg",
      x: 50,
      y: 23,
      pinColor: "bg-cyan-500"
    },
    {
      id: "sold-switch-guayaquil",
      name: "Nintendo Switch OLED 64GB Edición Zelda Tears of the Kingdom",
      clientName: "Carlos M.",
      city: "Guayaquil",
      sector: "Samborondón / Plaza Lagos",
      region: "costa",
      country: "Ecuador",
      soldDate: "15 de Octubre 2026",
      pricePaid: "$320.00",
      warrantyYears: 2,
      details: "Despacho por Servientrega asegurado con mica de vidrio templado instalada.",
      image: "/images/gaming/ps4-slim-1tb-god-of-war.jpg",
      x: 32,
      y: 62,
      pinColor: "bg-red-500"
    },
    {
      id: "sold-ps5-urdesa",
      name: "PlayStation 5 Digital Edition + Headset Pulse 3D",
      clientName: "Gabriel F.",
      city: "Guayaquil",
      sector: "Urdesa Central",
      region: "costa",
      country: "Ecuador",
      soldDate: "11 de Octubre 2026",
      pricePaid: "$520.00",
      warrantyYears: 2,
      details: "Lote importado certificado, ventilador silencioso y 2 mandos Midnight Black.",
      image: "/images/gaming/ps4-slim-1tb-god-of-war.jpg",
      x: 35,
      y: 65,
      pinColor: "bg-indigo-500"
    },
    {
      id: "sold-xbox-cuenca",
      name: "Xbox Series S 512GB SSD Digital + 2 Mandos",
      clientName: "David P.",
      city: "Cuenca",
      sector: "Sector El Vergel / Av. Solano",
      region: "sierra",
      country: "Ecuador",
      soldDate: "05 de Octubre 2026",
      pricePaid: "$270.00",
      warrantyYears: 2,
      details: "Entregada con suscripción Game Pass Ultimate y cables de alta fidelidad.",
      image: "/images/gaming/ps4-slim-1tb-god-of-war.jpg",
      x: 43,
      y: 78,
      pinColor: "bg-emerald-500"
    },
    {
      id: "sold-ps4-ambato",
      name: "PlayStation 4 Slim 1 TB + Magia & 15 Juegos",
      clientName: "Christian T.",
      city: "Ambato",
      sector: "Sector Ficoa / Miraflores",
      region: "sierra",
      country: "Ecuador",
      soldDate: "29 de Septiembre 2026",
      pricePaid: "$295.00",
      warrantyYears: 2,
      details: "Firmware permanente con GTA V, God of War Ragnarok, FIFA y Spider-Man cargados.",
      image: "/images/gaming/ps4-slim-1tb-god-of-war.jpg",
      x: 46,
      y: 46,
      pinColor: "bg-amber-500"
    },
    {
      id: "sold-switch-manta",
      name: "Nintendo Switch V2 Neon + Estuche Pokémon",
      clientName: "Kevin A.",
      city: "Manta",
      sector: "Barbasquillo / Playa Murciélago",
      region: "costa",
      country: "Ecuador",
      soldDate: "21 de Septiembre 2026",
      pricePaid: "$240.00",
      warrantyYears: 2,
      details: "Batería con 98% de salud, Joy-Cons sin drift y garantía de 2 años por escrito.",
      image: "/images/gaming/ps4-slim-1tb-god-of-war.jpg",
      x: 18,
      y: 49,
      pinColor: "bg-red-500"
    },
    {
      id: "sold-ps4-madrid",
      name: "PlayStation 4 Pro 1TB Edición Especial 500 Millones",
      clientName: "Javier P.",
      city: "Madrid",
      sector: "Chamartín / Encomienda Internacional",
      region: "internacional",
      country: "España",
      soldDate: "14 de Septiembre 2026",
      pricePaid: "$440.00",
      warrantyYears: 2,
      details: "Envío internacional DHL Express con estuche blindado y certificado de coleccionista.",
      image: "/images/gaming/ps4-slim-1tb-god-of-war.jpg",
      x: 88,
      y: 18,
      pinColor: "bg-purple-500"
    },
    {
      id: "sold-ps4-miami",
      name: "PlayStation 4 Slim 1TB Firmware 9.00 Golden",
      clientName: "Roberto B.",
      city: "Miami, FL",
      sector: "Doral / Courier Internacional",
      region: "internacional",
      country: "Estados Unidos",
      soldDate: "02 de Septiembre 2026",
      pricePaid: "$310.00",
      warrantyYears: 2,
      details: "Versión especial para modding enviada mediante casillero courier en Miami.",
      image: "/images/gaming/ps4-slim-1tb-god-of-war.jpg",
      x: 78,
      y: 28,
      pinColor: "bg-purple-600"
    }
  ]

  const filteredPins = activeRegion === 'all'
    ? SOLD_CONSOLES_MAP
    : SOLD_CONSOLES_MAP.filter(p => p.region === activeRegion)

  const activeSelectedPin = SOLD_CONSOLES_MAP.find(p => p.id === selectedPinId) || SOLD_CONSOLES_MAP[0]

  const BLOG_POSTS = [
    {
      id: "ps4-slim-2026",
      title: "¿Vale la pena comprar una PS4 Slim de 1TB en 2026?",
      excerpt: "Analizamos el catálogo de más de 4,000 juegos, el costo por título, la resolución 1080p nativa y por qué sigue siendo la consola con mejor relación calidad-precio del mercado.",
      readTime: "4 min de lectura",
      tag: "ANÁLISIS DE MERCADO",
      date: "04 Nov 2026"
    },
    {
      id: "magia-playstation",
      title: "Todo sobre la Magia en PlayStation: Cómo jugar tus títulos favoritos sin gastar una fortuna",
      excerpt: "Explicamos de manera transparente cómo funciona la liberación de firmware en PS4, qué ventajas ofrece para guardar juegos en el disco de 1TB y cómo mantenemos la garantía de 2 años.",
      readTime: "6 min de lectura",
      tag: "GUÍA TÉCNICA",
      date: "01 Nov 2026"
    },
    {
      id: "mantenimiento-termico",
      title: "Por qué una consola certificada ATOMIC dura 10 años más",
      excerpt: "El secreto del rendimiento silencioso: desmontaje completo, limpieza por ultrasonido, cambio de thermal pads y aplicación de pasta térmica de grafito de grado aeroespacial.",
      readTime: "5 min de lectura",
      tag: "LABORATORIO ATOMIC",
      date: "27 Oct 2026"
    }
  ]

  const handleAddToCart = () => {
    addToCart({
      id: `gaming-${activeConfig.sku}`,
      name: activeConfig.title,
      price: activeConfig.price,
      quantity: 1,
      image: "/images/gaming/ps4-slim-1tb-god-of-war.jpg"
    })
    setAddedItem(activeConfig.sku)
    setTimeout(() => setAddedItem(null), 2500)
  }

  return (
    <div className="min-h-screen bg-[#050811] text-stone-100 font-sans selection:bg-blue-600 selection:text-white relative overflow-x-hidden">
      
      {/* ── PLAYSTATION DEEP BLUE AMBIENT LIGHTING ── */}
      <div className="fixed inset-0 bg-[radial-gradient(#0e2247_1px,transparent_1px)] [background-size:32px_32px] opacity-40 pointer-events-none" />
      <div className="fixed -top-40 left-1/3 w-[650px] h-[650px] bg-blue-600/15 rounded-full blur-[200px] pointer-events-none" />
      <div className="fixed top-1/2 -right-40 w-[700px] h-[700px] bg-indigo-700/10 rounded-full blur-[240px] pointer-events-none" />
      <div className="fixed bottom-0 left-0 w-[500px] h-[500px] bg-red-600/10 rounded-full blur-[220px] pointer-events-none" />

      {/* ── TOP ANNOUNCEMENT BAR ── */}
      <div className="relative z-50 bg-gradient-to-r from-[#00173d] via-[#002f7a] to-[#00173d] border-b border-blue-500/40 text-blue-200 px-4 py-2 text-center text-xs font-mono font-bold tracking-wider flex items-center justify-center gap-2 shadow-sm">
        <Sparkles size={14} className="text-yellow-400 animate-pulse" />
        <span>ECOSISTEMA ATOMIC GAMING • CONSOLAS CERTIFICADAS CON 2 AÑOS DE GARANTÍA REAL • MANTENIMIENTO TÉRMICO PROFUNDO</span>
      </div>

      {/* ── HEADER ── */}
      <header className="sticky top-0 z-40 bg-[#060b17]/90 backdrop-blur-2xl border-b border-blue-950 px-4 sm:px-8 py-3.5">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          
          <Link href="/web" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#003791] via-[#002266] to-[#020b1c] border border-blue-400/50 flex items-center justify-center text-white font-black text-xl shadow-[0_0_20px_rgba(0,112,209,0.5)] group-hover:scale-105 transition-transform">
              <Gamepad2 size={22} className="text-blue-300" />
            </div>
            <div>
              <div className="flex items-center gap-1.5 leading-none">
                <span className="text-xl font-black tracking-tight text-white uppercase font-sans">ATOMIC</span>
                <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-blue-600 text-white uppercase font-mono">
                  GAMING
                </span>
              </div>
              <p className="text-[10px] text-blue-300/80 font-bold tracking-widest uppercase mt-0.5 font-mono">
                Consolas de Segunda Mano Certificadas
              </p>
            </div>
          </Link>

          {/* Direct Nav Links to Sections */}
          <div className="hidden lg:flex items-center gap-2 font-mono text-xs">
            <a href="#seccion-ps5" className="px-3 py-1.5 rounded-lg bg-white text-slate-950 font-black hover:bg-slate-200 transition-colors flex items-center gap-1.5 shadow-sm">
              <span>PS5 Slim ($910–$1,100)</span>
            </a>
            <a href="#seccion-disponibles" className="px-3 py-1.5 rounded-lg bg-blue-900/40 border border-blue-500/40 text-blue-300 hover:text-white transition-colors flex items-center gap-1.5 shadow-sm">
              <Gamepad2 size={13} className="text-yellow-400" />
              <span>Catálogo ({filteredCatalog.length})</span>
            </a>
            <a href="#mapa-consolas-vendidas" className="px-3 py-1.5 rounded-lg bg-blue-950/60 border border-blue-500/40 text-blue-300 hover:text-white transition-colors flex items-center gap-1.5">
              <MapPin size={13} className="text-red-400" />
              <span>Mapa Vendidas</span>
            </a>
            <a href="#seccion-blog" className="px-3 py-1.5 rounded-lg text-stone-300 hover:text-white hover:bg-blue-950/40 transition-colors">
              Reseñas
            </a>
          </div>

          {/* Quick Direct WhatsApp & Cart */}
          <div className="flex items-center gap-3">
            <a
              href={`https://wa.me/${officialPhone}?text=Hola%20ATOMIC%20Gaming,%20deseo%20asesoria%20sobre%20consolas%20disponibles%20con%202%20anos%20de%20garantia.`}
              target="_blank"
              rel="noreferrer"
              className="hidden md:flex items-center gap-2 px-4 py-2 rounded-xl bg-[#09152b] border border-blue-500/40 hover:border-blue-400 text-blue-200 text-xs font-mono font-bold transition-all"
            >
              <Phone size={14} className="text-blue-400" />
              <span>{formattedPhone}</span>
              <span className="text-[10px] bg-blue-500/20 text-blue-300 px-1.5 py-0.5 rounded border border-blue-500/30">Asesor Gamer</span>
            </a>

            <Link
              href="/web/cart"
              className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#09152b] border border-slate-800 hover:border-blue-700 text-stone-200 text-xs font-mono transition-all"
            >
              <ShoppingCart size={15} className="text-blue-400" />
              <span className="hidden sm:inline">Carrito</span>
            </Link>

            <Link
              href="/web"
              className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:brightness-110 text-white text-xs font-black uppercase tracking-wider font-mono transition-all shadow-md"
            >
              Tienda General
            </Link>
          </div>

        </div>
      </header>

      {/* ── HERO & MANIFIESTO ── */}
      <section className="relative pt-12 pb-14 px-4 sm:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          <div className="lg:col-span-7 space-y-6">
            
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/40 text-blue-300 text-xs font-mono font-bold uppercase tracking-wider">
              <ShieldCheck size={15} className="text-blue-400" />
              <span>2 Años de Garantía Real en Cada Consola</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white uppercase font-sans leading-[1.06]">
              Nosotros buscamos las mejores consolas, <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-300 to-indigo-400">
                y tú solo confía en nosotros.
              </span>
            </h1>

            <p className="text-stone-300 text-sm sm:text-base leading-relaxed max-w-2xl">
              Compramos consolas del mercado seleccionadas minuciosamente, las desarmamos para una limpieza técnica completa, aplicamos pasta térmica nueva de alta disipación, verificamos lectura, discos y controles, y te las entregamos <strong>100% listas para jugar con 2 años de garantía</strong>.
            </p>

            {/* Slogans / Value Props Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
              <div className="p-3.5 rounded-2xl bg-[#091325] border border-blue-500/30">
                <ShieldCheck size={18} className="text-blue-400 mb-1" />
                <h4 className="text-xs font-black text-white uppercase font-mono">2 Años de Garantía</h4>
                <p className="text-[11px] text-stone-400 leading-tight mt-0.5">Tranquilidad absoluta y respaldo por escrito.</p>
              </div>

              <div className="p-3.5 rounded-2xl bg-[#091325] border border-cyan-500/30">
                <Zap size={18} className="text-cyan-400 mb-1" />
                <h4 className="text-xs font-black text-white uppercase font-mono">Mantenimiento Pro</h4>
                <p className="text-[11px] text-stone-400 leading-tight mt-0.5">Pasta térmica nueva, ventilador silencioso y cero polvo.</p>
              </div>

              <div className="p-3.5 rounded-2xl bg-[#091325] border border-yellow-500/30">
                <Award size={18} className="text-yellow-400 mb-1" />
                <h4 className="text-xs font-black text-white uppercase font-mono">100% Lista Para Jugar</h4>
                <p className="text-[11px] text-stone-400 leading-tight mt-0.5">Con cables originales, estuche rígido y controles impecables.</p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#seccion-ps4-gow"
                className="flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-500 hover:brightness-110 text-white font-black text-xs uppercase tracking-wider font-mono shadow-[0_0_30px_rgba(37,99,235,0.4)] transition-all active:scale-95 cursor-pointer"
              >
                <span>PS4 God of War ($260)</span>
                <ArrowRight size={14} />
              </a>

              <a
                href="#seccion-ps5"
                className="flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-white hover:bg-slate-200 text-slate-950 font-black text-xs uppercase tracking-wider font-mono shadow-lg transition-all active:scale-95 cursor-pointer"
              >
                <span>Ver PlayStation 5 Slim ($910–$1,100)</span>
                <ArrowRight size={14} />
              </a>
            </div>

          </div>

          {/* Right Column: Hero Visual from User's God of War Banner */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden border-2 border-blue-500/50 shadow-[0_0_50px_rgba(0,112,209,0.3)] bg-[#070e1c] aspect-square group">
              <Image
                src="/images/gaming/ps4-slim-1tb-god-of-war.jpg"
                alt="PlayStation 4 Slim 1TB God of War ATOMIC Gaming"
                fill
                priority
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050811] via-transparent to-black/30" />
              
              <div className="absolute top-4 left-4">
                <span className="px-3 py-1 rounded-full bg-blue-600 text-white text-[10px] font-black uppercase tracking-wider font-mono shadow-md">
                  EN STOCK INMEDIATO • QUITO
                </span>
              </div>

              <div className="absolute bottom-4 left-4 right-4 p-3.5 rounded-2xl bg-[#060d1b]/95 backdrop-blur-md border border-blue-800 text-left">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-blue-400 font-mono font-bold uppercase block">Disponible Hoy</span>
                    <h4 className="text-xs font-black text-white uppercase">PS4 Slim 1TB + DualShock God of War</h4>
                  </div>
                  <span className="text-sm font-black text-yellow-400 font-mono bg-blue-950/80 px-2.5 py-1 rounded-lg border border-blue-600">
                    Desde $260
                  </span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════════════════
          APARTADO 1: CONSOLAS DISPONIBLES (EN STOCK INMEDIATO)
      ══════════════════════════════════════════════════════════════════════════════ */}
      <section className="py-14 px-4 sm:px-8 max-w-7xl mx-auto border-t border-blue-950" id="seccion-ps4-gow">
        
        <div className="max-w-3xl mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-mono font-bold uppercase tracking-wider border border-emerald-500/30 mb-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>Disponible Para Entrega Inmediata</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-white uppercase tracking-tight font-sans">
            PlayStation 4 Slim 1 TB • Edición God of War & Camo
          </h2>
          <p className="text-stone-400 text-xs sm:text-sm mt-1">
            Rendimiento, diversión y sin límites. Selecciona la configuración que mejor se adapte a tu forma de jugar.
          </p>
        </div>

        {/* Featured Big Console Card */}
        <div className="rounded-3xl bg-[#091325] border-2 border-blue-500/50 overflow-hidden shadow-2xl grid grid-cols-1 lg:grid-cols-12 gap-0">
          
          {/* Image Showcase */}
          <div className="lg:col-span-6 relative aspect-square sm:aspect-[4/3] lg:aspect-auto bg-[#040813] min-h-[340px]">
            <Image
              src="/images/gaming/ps4-slim-1tb-god-of-war.jpg"
              alt="PlayStation 4 Slim 1TB Edición God of War"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#091325] via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-[#091325]" />
            
            <div className="absolute top-4 left-4 flex flex-col gap-1.5">
              <span className="px-3 py-1 rounded-full text-[10px] font-black uppercase font-mono bg-blue-600 text-white shadow-lg">
                1 TB DE DISCO DURO
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase font-mono bg-emerald-500 text-stone-950 shadow-md">
                2 AÑOS DE GARANTÍA
              </span>
            </div>

            <div className="absolute bottom-4 left-4">
              <span className="px-2.5 py-1 rounded-md text-[10px] font-mono font-bold bg-black/80 backdrop-blur-md text-stone-200 border border-slate-700">
                Incluye Estuche Rígido & Cables Originales
              </span>
            </div>
          </div>

          {/* Configuration & Purchase Controls */}
          <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between space-y-6">
            
            <div className="space-y-4">
              <div>
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-blue-400">
                  Modelo PlayStation 4 Slim • Código de Certificación: ATOMIC-GOW-01
                </span>
                <h3 className="text-xl sm:text-2xl font-black text-white uppercase tracking-tight mt-0.5">
                  PlayStation 4 Slim 1 TB (Impecable Estado)
                </h3>
                <p className="text-xs text-stone-300 mt-1 leading-relaxed">
                  Consola verificada en banco de pruebas: lector blu-ray al 100%, pasta térmica de alto rendimiento recién aplicada, puertos HDMI sin holguras y disco duro de 1,000 GB con salud al 100%.
                </p>
              </div>

              {/* Selector de Configuración Interactiva */}
              <div className="space-y-2">
                <span className="text-xs font-mono font-bold text-stone-300 uppercase block">
                  Elige tu Configuración de Compra:
                </span>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {PS4_CONFIGS.map(cfg => (
                    <button
                      key={cfg.id}
                      type="button"
                      onClick={() => setSelectedPs4Config(cfg.id)}
                      className={`p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                        selectedPs4Config === cfg.id
                          ? 'bg-blue-600/20 border-blue-400 text-white shadow-[0_0_15px_rgba(59,130,246,0.25)] scale-[1.02]'
                          : 'bg-[#060c18] border-slate-800 text-stone-400 hover:border-slate-700'
                      }`}
                    >
                      <span className="text-[9px] font-mono font-bold block uppercase text-blue-300">
                        {cfg.badge}
                      </span>
                      <span className="text-lg font-black text-yellow-400 font-mono block mt-0.5">
                        ${cfg.price.toFixed(0)}
                      </span>
                      <span className="text-[10px] text-stone-300 block font-sans leading-tight mt-0.5">
                        {cfg.id === 1 ? '1 Control Original' : cfg.id === 2 ? '2 Controles GOW+Camo' : '2 Controles + Magia'}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* What's Included in the Selected Configuration */}
              <div className="p-4 rounded-2xl bg-[#060c18] border border-blue-950 space-y-2">
                <span className="text-[10px] font-mono uppercase tracking-wider text-blue-400 font-bold block">
                  Incluido en esta configuración seleccionada (${activeConfig.price}):
                </span>
                <ul className="space-y-1.5">
                  {activeConfig.included.map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-stone-300">
                      <CheckCircle2 size={14} className="text-blue-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

            </div>

            {/* Price & Checkout Buttons */}
            <div className="space-y-3 pt-4 border-t border-slate-800/80">
              
              <div className="flex items-baseline justify-between">
                <div>
                  <span className="text-[10px] font-mono text-stone-400 line-through block">
                    Precio regular estimado: ${activeConfig.regularPrice.toFixed(2)}
                  </span>
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-4xl font-black text-yellow-400 font-mono">
                      ${activeConfig.price.toFixed(2)}
                    </span>
                    <span className="text-xs text-stone-400 font-mono">USD</span>
                    <span className="text-[10px] bg-blue-600/30 text-blue-300 px-2 py-0.5 rounded-full font-mono font-bold border border-blue-500/40 ml-2">
                      Garantía 2 Años Incluida
                    </span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={handleAddToCart}
                  className={`flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl font-black text-xs uppercase tracking-wider font-mono transition-all cursor-pointer ${
                    addedItem === activeConfig.sku
                      ? 'bg-emerald-500 text-stone-950 shadow-lg'
                      : 'bg-[#10203f] hover:bg-[#182f5c] text-white border border-blue-500/50'
                  }`}
                >
                  <ShoppingCart size={16} className="text-blue-400" />
                  <span>{addedItem === activeConfig.sku ? "¡Añadido al Carrito!" : "Añadir al Carrito"}</span>
                </button>

                <a
                  href={`https://wa.me/${officialPhone}?text=${encodeURIComponent(activeConfig.whatsappText)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:brightness-110 text-white font-black text-xs uppercase tracking-wider font-mono transition-all shadow-[0_0_25px_rgba(37,99,235,0.4)]"
                >
                  <Phone size={16} className="stroke-[2.5]" />
                  <span>Comprar por WhatsApp</span>
                </a>
              </div>

            </div>

          </div>

        </div>

      </section>

      {/* ══════════════════════════════════════════════════════════════════════════════
          APARTADO PS5: PLAYSTATION 5 SLIM • TEMA BLANCO & NEGRO (MÁS BLANCO QUE NEGRO)
      ══════════════════════════════════════════════════════════════════════════════ */}
      <section className="py-16 px-4 sm:px-8 max-w-7xl mx-auto" id="seccion-ps5">
        <div className="rounded-[2.25rem] bg-gradient-to-b from-white via-slate-50 to-white text-slate-950 border border-slate-200 shadow-[0_25px_70px_rgba(255,255,255,0.12)] overflow-hidden p-6 sm:p-10 lg:p-12 space-y-10">

          {/* PS5 White & Black Header */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-slate-200 pb-8">
            <div className="space-y-3 max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-950 text-white text-[11px] font-mono font-bold uppercase tracking-widest">
                <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                <span>PLAYSTATION 5 SLIM • MODALIDAD BAJO PEDIDO &amp; BÚSQUEDA</span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-950 uppercase leading-[1.06]">
                PlayStation 5 Slim <br />
                <span className="text-slate-600">Digital &amp; Con Lector de Disco</span>
              </h2>
              <p className="text-slate-700 text-xs sm:text-sm leading-relaxed">
                Aplicamos exactamente la misma modalidad que nos respalda: <strong>traemos tu PS5 bajo pedido</strong>. Puedes elegir entre{" "}
                <strong>Consola Nueva sellada en caja kit de Sony</strong> (solo consola en caja; controles adicionales y juegos se adquieren aparte) o nuestra{" "}
                <strong>modalidad Open Box de búsqueda certificada</strong> con revisión térmica/técnica y <strong>2 años de garantía ATOMIC</strong>.
              </p>
            </div>

            {/* Clean Contrast Legend */}
            <div className="grid grid-cols-2 gap-3 shrink-0">
              <div className="p-3.5 rounded-2xl bg-slate-950 text-white border border-slate-800">
                <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 block">Nuevas en Caja Sony</span>
                <span className="text-sm font-black block mt-0.5">$1,050 – $1,100</span>
                <span className="text-[10px] text-slate-300 block mt-0.5">Solo consola · Bajo pedido</span>
              </div>
              <div className="p-3.5 rounded-2xl bg-slate-100 text-slate-950 border-2 border-slate-950">
                <span className="text-[10px] font-mono uppercase tracking-wider text-slate-600 block">Open Box + Garantías</span>
                <span className="text-sm font-black block mt-0.5">$910 – $1,010</span>
                <span className="text-[10px] text-slate-700 block mt-0.5">Búsqueda ATOMIC · 2 Años Gar.</span>
              </div>
            </div>
          </div>

          {/* 4 PS5 Slim Cards Grid (White Studio Theme with Jet Black Details) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PS5_SLIM_VARIANTS.map((ps5) => {
              const isAdded = addedItem === ps5.sku;
              return (
                <div
                  key={ps5.sku}
                  className={`rounded-3xl border-2 p-6 flex flex-col justify-between transition-all duration-300 ${
                    ps5.isOpenBox
                      ? "bg-slate-50 border-slate-900 shadow-lg"
                      : "bg-white border-slate-200 hover:border-slate-950 shadow-md"
                  }`}
                >
                  <div className="space-y-4">
                    {/* Top Row */}
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`px-3 py-1 rounded-full text-[10px] font-mono font-black uppercase tracking-wider ${
                          ps5.isOpenBox
                            ? "bg-white text-slate-950 border border-slate-950"
                            : "bg-slate-950 text-white"
                        }`}
                      >
                        {ps5.conditionBadge}
                      </span>
                      <span className="text-[10px] font-mono font-bold text-slate-500 uppercase">
                        {ps5.sku}
                      </span>
                    </div>

                    {/* Real Box Image on Pure White Canvas */}
                    <div className="relative aspect-[16/10] w-full rounded-2xl bg-white border border-slate-200 p-3 flex items-center justify-center overflow-hidden">
                      <img
                        src={ps5.image}
                        alt={ps5.edition}
                        className="w-full h-full object-contain hover:scale-105 transition-transform duration-500"
                      />
                    </div>

                    {/* Title & Note */}
                    <div>
                      <h3 className="text-lg sm:text-xl font-black text-slate-950 uppercase leading-tight">
                        {ps5.edition}
                      </h3>
                      <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                        {ps5.shortNote}
                      </p>
                    </div>

                    {/* Included Bullets */}
                    <ul className="space-y-1.5 pt-1">
                      {ps5.includes.map((inc, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs text-slate-800">
                          <CheckCircle2 size={14} className="text-slate-950 shrink-0 mt-0.5" />
                          <span>{inc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Price & Actions */}
                  <div className="pt-5 mt-5 border-t border-slate-200 space-y-3">
                    <div className="flex items-baseline justify-between">
                      <div>
                        <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500 block">
                          {ps5.isOpenBox ? "Modalidad Búsqueda Open Box" : "Solo Consola en Caja Kit Sony"}
                        </span>
                        <div className="flex items-baseline gap-1.5">
                          <span className="text-3xl sm:text-4xl font-black font-mono text-slate-950">
                            ${ps5.price.toLocaleString("en-US")}
                          </span>
                          <span className="text-xs font-mono font-bold text-slate-600">USD</span>
                        </div>
                      </div>
                      <span className="text-[10px] font-mono font-bold px-2.5 py-1 rounded-full bg-slate-950 text-white">
                        {ps5.isOpenBox ? "2 Años Garantía" : "Bajo Pedido"}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => {
                          addToCart({
                            id: ps5.sku,
                            name: ps5.edition,
                            price: ps5.price,
                            quantity: 1,
                            image: ps5.image
                          });
                          setAddedItem(ps5.sku);
                          setTimeout(() => setAddedItem(null), 2500);
                        }}
                        className={`py-3 px-3 rounded-xl font-mono font-bold text-xs uppercase flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                          isAdded
                            ? "bg-emerald-600 text-white"
                            : "bg-slate-100 hover:bg-slate-200 text-slate-950 border border-slate-300"
                        }`}
                      >
                        <ShoppingCart size={14} />
                        <span>{isAdded ? "¡Añadida!" : "Al Carrito"}</span>
                      </button>

                      <a
                        href={`https://wa.me/${officialPhone}?text=${encodeURIComponent(ps5.whatsappText)}`}
                        target="_blank"
                        rel="noreferrer"
                        className="py-3 px-3 rounded-xl bg-slate-950 hover:bg-slate-800 text-white font-mono font-black text-xs uppercase flex items-center justify-center gap-1.5 transition-all shadow-md"
                      >
                        <Phone size={13} />
                        <span>Pedir Ahora</span>
                      </a>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Controles Aparte (Productos Separados) */}
          <div className="pt-8 border-t border-slate-200 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <div>
                <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-500 block">
                  PRODUCTOS SEPARADOS • NO INCLUIDOS COMO ADICIONALES
                </span>
                <h3 className="text-xl sm:text-2xl font-black text-slate-950 uppercase">
                  Controles Oficiales Aparte (PS5 DualSense &amp; PS4 DualShock 4)
                </h3>
              </div>
              <span className="text-xs font-mono text-slate-600">
                Juegos físicos y digitales también se cotizan por separado
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {CONTROLES_APARTE.map((ctl) => {
                const ctlAdded = addedItem === ctl.id;
                return (
                  <div
                    key={ctl.id}
                    className="rounded-2xl bg-white border border-slate-200 hover:border-slate-900 p-4 flex flex-col justify-between gap-3 transition-all shadow-sm"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-20 h-20 rounded-xl bg-white border border-slate-200 p-1.5 flex items-center justify-center shrink-0">
                        <img
                          src={ctl.image}
                          alt={ctl.name}
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <div className="min-w-0">
                        <span className="text-[9.5px] font-mono font-bold uppercase text-slate-500 block">
                          {ctl.platform}
                        </span>
                        <h4 className="text-sm font-black text-slate-950 leading-snug">
                          {ctl.name}
                        </h4>
                        <span className="text-lg font-black font-mono text-slate-950 block mt-0.5">
                          ${ctl.price.toFixed(2)} <span className="text-[10px] text-slate-500">USD</span>
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          addToCart({
                            id: ctl.id,
                            name: ctl.name,
                            price: ctl.price,
                            quantity: 1,
                            image: ctl.image
                          });
                          setAddedItem(ctl.id);
                          setTimeout(() => setAddedItem(null), 2500);
                        }}
                        className={`py-2 px-2 rounded-xl text-[11px] font-mono font-bold flex items-center justify-center gap-1 cursor-pointer ${
                          ctlAdded
                            ? "bg-emerald-600 text-white"
                            : "bg-slate-100 hover:bg-slate-200 text-slate-950 border border-slate-300"
                        }`}
                      >
                        <ShoppingCart size={12} />
                        <span>{ctlAdded ? "¡Listo!" : "Añadir"}</span>
                      </button>

                      <a
                        href={`https://wa.me/${officialPhone}?text=${encodeURIComponent(
                          `Hola ATOMIC Gaming! Deseo comprar aparte el control: ${ctl.name} ($${ctl.price.toFixed(2)} USD).`
                        )}`}
                        target="_blank"
                        rel="noreferrer"
                        className="py-2 px-2 rounded-xl bg-slate-950 hover:bg-slate-800 text-white text-[11px] font-mono font-bold flex items-center justify-center gap-1"
                      >
                        <Phone size={11} />
                        <span>Comprar</span>
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════════════════
          APARTADO: CATÁLOGO EN VIVO (SOLO CONSOLAS & CONTROLES APARTE)
      ══════════════════════════════════════════════════════════════════════════════ */}
      <section className="py-14 px-4 sm:px-8 max-w-7xl mx-auto border-t border-blue-950" id="seccion-disponibles">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-4 mb-8 pb-4 border-b border-blue-950">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 text-xs font-mono font-bold uppercase tracking-wider border border-blue-500/30 mb-2">
              <Gamepad2 size={13} className="text-blue-400" />
              <span>Solo Consolas &amp; Controles Aparte ({filteredCatalog.length} ítems)</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-black text-white uppercase tracking-tight font-sans">
              Catálogo Oficial de Consolas &amp; Controles Separados
            </h2>
            <p className="text-stone-400 text-xs sm:text-sm mt-0.5">
              Todas las consolas se entregan verificadas, con garantía de 2 años en equipos Open Box / certificados y despacho a todo el Ecuador. Controles adicionales se adquieren aparte.
            </p>
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-72">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" size={14} />
            <input
              type="text"
              value={catalogSearch}
              onChange={(e) => setCatalogSearch(e.target.value)}
              placeholder="Buscar PS5, PS4, DualSense..."
              className="w-full bg-[#081020] border border-blue-950 rounded-xl pl-9 pr-4 py-2 text-xs text-white placeholder-slate-500 font-mono focus:outline-none focus:border-blue-500 transition-all"
            />
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 mb-8">
          {[
            { id: 'all', label: `TODOS (${initialProducts?.length || 0})` },
            { id: 'consolas', label: 'SOLO CONSOLAS' },
            { id: 'ps5', label: 'PLAYSTATION 5' },
            { id: 'ps4', label: 'PLAYSTATION 4' },
            { id: 'controls', label: 'CONTROLES APARTE' }
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setCatalogFilter(tab.id as any)}
              className={`px-4 py-2 rounded-xl text-xs font-mono font-bold uppercase tracking-wider transition-all cursor-pointer ${
                catalogFilter === tab.id
                  ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-[0_0_15px_rgba(37,99,235,0.4)]'
                  : 'bg-[#091325] border border-slate-800 text-stone-400 hover:text-white hover:border-slate-700'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Live Catalog Grid */}
        {filteredCatalog.length === 0 ? (
          <div className="text-center py-16 bg-[#081020] rounded-3xl border border-slate-800 p-8 space-y-3">
            <p className="text-stone-300 font-mono text-sm font-bold">No se encontraron productos con ese filtro de búsqueda.</p>
            <button
              type="button"
              onClick={() => { setCatalogFilter('all'); setCatalogSearch(''); }}
              className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-mono text-xs font-bold"
            >
              Ver Todo el Catálogo
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredCatalog.map((prod) => {
              const imgUrl = getProductImage(prod.images, prod.name);
              const isWhiteStudioBg = imgUrl.includes('ps5-slim') || imgUrl.includes('dualsense') || imgUrl.includes('dualshock');
              const waBuyMsg = encodeURIComponent(
                `Hola ATOMIC Gaming! Deseo comprar/consultar disponibilidad de:\n` +
                `🎮 *Producto:* ${prod.name}\n` +
                `💵 *Precio:* $${Number(prod.price).toFixed(2)} USD\n` +
                `🛡️ *Garantía:* Certificada ATOMIC\n` +
                `¿Tienen entrega o pedido disponible en mi ciudad?`
              );
              return (
                <div
                  key={prod.id}
                  className="rounded-3xl bg-[#081020] border border-blue-950/80 hover:border-blue-500/50 p-5 flex flex-col justify-between transition-all duration-300 hover:shadow-[0_0_25px_rgba(37,99,235,0.15)] group hover:-translate-y-1"
                >
                  <div>
                    {/* Top Badges */}
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="text-[10px] font-mono text-blue-400 font-bold px-2 py-0.5 rounded-full bg-blue-500/10 border border-blue-500/20">
                        {prod.provider || "ATOMIC GAMING"}
                      </span>
                      <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-full font-bold">
                        ✓ Garantía ATOMIC
                      </span>
                    </div>

                    {/* Image */}
                    <div className={`relative aspect-video w-full rounded-2xl border p-3 flex items-center justify-center overflow-hidden mb-4 transition-colors ${
                      isWhiteStudioBg ? 'bg-white border-slate-200' : 'bg-black border-slate-800/80 group-hover:border-blue-900'
                    }`}>
                      <img
                        src={imgUrl}
                        alt={prod.name}
                        className="w-full h-full object-contain group-hover:scale-108 transition-transform duration-500"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = '/images/gaming/placeholder-gaming.svg';
                        }}
                      />
                    </div>

                    {/* Title & SKU */}
                    <h3 className="font-heading font-black text-sm text-white uppercase leading-snug group-hover:text-blue-300 transition-colors line-clamp-2 mb-1">
                      {prod.name}
                    </h3>
                    {prod.sku && (
                      <span className="text-[9px] font-mono text-stone-500 block mb-2">
                        SKU: {prod.sku}
                      </span>
                    )}
                  </div>

                  {/* Price & Actions */}
                  <div className="pt-4 border-t border-blue-950/80 mt-4 space-y-3">
                    <div className="flex items-baseline justify-between">
                      <div>
                        <span className="text-2xl font-black font-mono text-yellow-400">
                          ${Number(prod.price).toFixed(2)}
                        </span>
                        <span className="text-[10px] font-mono text-stone-400 ml-1">USD</span>
                      </div>
                      {prod.compareAtPrice && prod.compareAtPrice > prod.price && (
                        <span className="text-xs font-mono text-stone-500 line-through">
                          ${Number(prod.compareAtPrice).toFixed(2)}
                        </span>
                      )}
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => handleAddCustomToCart(prod)}
                        className={`py-2.5 px-2 rounded-xl text-[11px] font-mono font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                          addedItem === prod.id
                            ? 'bg-emerald-500 text-stone-950'
                            : 'bg-[#10203f] hover:bg-[#182f5c] text-white border border-blue-500/40'
                        }`}
                      >
                        <ShoppingCart size={13} className="text-blue-400" />
                        <span>{addedItem === prod.id ? "¡Listo!" : "Al Carrito"}</span>
                      </button>

                      <a
                        href={`https://wa.me/${officialPhone}?text=${waBuyMsg}`}
                        target="_blank"
                        rel="noreferrer"
                        className="py-2.5 px-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:brightness-110 text-white text-[11px] font-mono font-bold uppercase flex items-center justify-center gap-1 shadow-md transition-all"
                      >
                        <Phone size={12} />
                        <span>Comprar</span>
                      </a>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

      </section>

      {/* ══════════════════════════════════════════════════════════════════════════════
          APARTADO 2: MAPA INTERACTIVO DE CONSOLAS VENDIDAS & HISTORIAL
      ══════════════════════════════════════════════════════════════════════════════ */}
      <section className="py-14 px-4 sm:px-8 max-w-7xl mx-auto border-t border-blue-950" id="mapa-consolas-vendidas">
        
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-4 mb-8 pb-4 border-b border-blue-950">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 text-red-400 text-xs font-mono font-bold uppercase tracking-wider border border-red-500/30 mb-2">
              <MapPin size={13} className="text-red-500" />
              <span>Mapa de Ubicaciones & Entregas Verificadas</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-black text-white uppercase tracking-tight font-sans">
              Consolas Vendidas: Mapa de Entregas
            </h2>
            <p className="text-stone-400 text-xs sm:text-sm mt-0.5">
              Haz clic en cualquiera de los pines del mapa para ver la foto real de la consola entregada, el sector y los detalles de garantía.
            </p>
          </div>

          {/* Toggle View & Quick Region Filters */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center bg-[#091325] p-1 rounded-xl border border-slate-800">
              <button
                type="button"
                onClick={() => setViewMode('map')}
                className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
                  viewMode === 'map' ? 'bg-blue-600 text-white shadow-sm' : 'text-stone-400 hover:text-white'
                }`}
              >
                🗺️ Vista Mapa
              </button>
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
                  viewMode === 'grid' ? 'bg-blue-600 text-white shadow-sm' : 'text-stone-400 hover:text-white'
                }`}
              >
                📋 Lista / Tarjetas
              </button>
            </div>

            <a
              href={`https://wa.me/${officialPhone}?text=Hola%20ATOMIC%20Gaming,%20busco%20una%20consola%20especifica%20(PS5,%20PS4,%20Switch%20o%20Xbox).%20Deseo%20que%20me%20ayuden%20a%20buscarla%20y%20certificarla%20con%202%20anos%20de%20garantia.`}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#09152b] hover:bg-[#122344] border border-blue-500/40 text-blue-200 text-xs font-mono font-bold transition-all shrink-0"
            >
              <span>Pedir una consola</span>
              <ChevronRight size={13} />
            </a>
          </div>
        </div>

        {/* Region Filter Bar */}
        <div className="flex flex-wrap items-center gap-2 mb-6">
          <span className="text-xs font-mono text-stone-400 flex items-center gap-1 mr-1">
            <Filter size={12} /> Región:
          </span>
          {[
            { id: 'all', label: `Todos los Puntos (${SOLD_CONSOLES_MAP.length})` },
            { id: 'quito', label: 'Quito & Valles (3)' },
            { id: 'costa', label: 'Guayaquil & Costa (3)' },
            { id: 'sierra', label: 'Cuenca & Sierra (2)' },
            { id: 'internacional', label: 'Internacional / Courier (2)' },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveRegion(tab.id as any)}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold uppercase transition-all cursor-pointer ${
                activeRegion === tab.id
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'bg-[#091325] hover:bg-[#11203c] text-stone-400 border border-slate-800'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* ── INTERACTIVE RADAR MAP VIEW ── */}
        {viewMode === 'map' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            
            {/* Map Canvas (Tactical Cyber Radar SVG) */}
            <div className="lg:col-span-8 rounded-3xl bg-[#060d1b] border-2 border-blue-500/40 relative overflow-hidden shadow-2xl p-4 sm:p-6 min-h-[480px]">
              
              {/* Tactical Grid Background */}
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#0c1a36_1px,transparent_1px),linear-gradient(to_bottom,#0c1a36_1px,transparent_1px)] bg-[size:40px_40px] opacity-60 pointer-events-none" />
              
              {/* Radar Rings */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] h-[340px] rounded-full border border-blue-500/20 pointer-events-none animate-pulse" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full border border-blue-500/10 pointer-events-none" />

              {/* Map Header Status Indicator */}
              <div className="relative z-10 flex items-center justify-between mb-4 pb-2 border-b border-blue-950 text-xs font-mono">
                <div className="flex items-center gap-2 text-blue-300">
                  <Compass size={14} className="text-blue-400 animate-spin [animation-duration:12s]" />
                  <span className="font-bold">RADAR DE ENTREGAS ATOMIC GAMING</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  <span className="text-[10px] text-emerald-400 font-bold uppercase">{filteredPins.length} Pines Activos</span>
                </div>
              </div>

              {/* Vector Contour Outline of Ecuador & Global Scope */}
              <div className="relative w-full h-[380px] sm:h-[440px]">
                
                <svg className="w-full h-full opacity-30 pointer-events-none" viewBox="0 0 100 100" fill="none">
                  {/* Stylized Ecuador Continental & Coast Geometry */}
                  <path
                    d="M 22,25 C 26,18 38,12 55,16 C 65,19 75,25 78,35 C 80,48 70,60 62,72 C 55,82 48,92 38,88 C 28,84 20,72 24,58 C 16,50 18,36 22,25 Z"
                    stroke="#3b82f6"
                    strokeWidth="0.8"
                    strokeDasharray="2,2"
                    fill="#0f244a"
                    fillOpacity="0.25"
                  />
                  {/* Andes Mountain Backbone Line */}
                  <path
                    d="M 46,15 L 48,32 L 45,50 L 42,75 L 38,88"
                    stroke="#60a5fa"
                    strokeWidth="0.5"
                    strokeDasharray="1,1"
                  />
                  {/* International Flight Routes */}
                  <path
                    d="M 50,28 Q 65,15 88,18"
                    stroke="#a855f7"
                    strokeWidth="0.6"
                    strokeDasharray="1.5,1.5"
                  />
                  <path
                    d="M 50,28 Q 65,22 78,28"
                    stroke="#a855f7"
                    strokeWidth="0.6"
                    strokeDasharray="1.5,1.5"
                  />
                </svg>

                {/* Interactive Dynamic Pins */}
                {filteredPins.map((pin) => {
                  const isSelected = selectedPinId === pin.id

                  return (
                    <div
                      key={pin.id}
                      style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
                      onClick={() => setSelectedPinId(pin.id)}
                      className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer group z-20"
                    >
                      {/* Pulse Wave */}
                      <span className={`absolute -inset-2 rounded-full opacity-75 animate-ping ${pin.pinColor}`} />
                      
                      {/* Pin Circle */}
                      <div className={`relative w-7 h-7 sm:w-8 sm:h-8 rounded-full border-2 flex items-center justify-center transition-all ${
                        isSelected 
                          ? 'bg-yellow-400 border-white text-stone-950 scale-125 shadow-[0_0_20px_rgba(250,204,21,0.8)] z-30'
                          : 'bg-[#09152b] border-blue-400 text-blue-200 hover:scale-110 hover:border-yellow-400'
                      }`}>
                        <Gamepad2 size={13} className="shrink-0" />
                      </div>

                      {/* Floating Micro Label */}
                      <div className={`absolute top-full left-1/2 -translate-x-1/2 mt-1 px-2 py-0.5 rounded-md text-[9px] font-mono whitespace-nowrap transition-all pointer-events-none ${
                        isSelected
                          ? 'bg-yellow-400 text-stone-950 font-black shadow-md'
                          : 'bg-black/90 text-stone-300 border border-slate-700 group-hover:bg-blue-600 group-hover:text-white'
                      }`}>
                        {pin.city} • {pin.clientName}
                      </div>
                    </div>
                  )
                })}

                {/* Map Legend */}
                <div className="absolute bottom-2 left-2 p-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-slate-800 text-[10px] font-mono space-y-1 text-stone-400">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-blue-500" />
                    <span>Quito & Valles</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-red-500" />
                    <span>Guayaquil / Costa</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-500" />
                    <span>Sierra / Austro</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-purple-500" />
                    <span>Internacional / Courier</span>
                  </div>
                </div>

              </div>

            </div>

            {/* Selected Console Detail Card (Sidebar / Preview) */}
            <div className="lg:col-span-4 rounded-3xl bg-[#091325] border-2 border-blue-500/50 p-6 space-y-4 shadow-2xl relative">
              
              <div className="flex items-center justify-between border-b border-blue-950 pb-3">
                <div className="flex items-center gap-1.5 text-xs font-mono text-blue-300 font-bold">
                  <MapPin size={14} className="text-red-400" />
                  <span>{activeSelectedPin.city}, {activeSelectedPin.country}</span>
                </div>
                <span className="text-[10px] bg-red-600/90 text-white font-mono font-black px-2 py-0.5 rounded-full border border-red-400">
                  YA AGOTADO
                </span>
              </div>

              {/* Console Photo with Restrictive Stamp */}
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-black border border-slate-700">
                <Image
                  src={activeSelectedPin.image}
                  alt={activeSelectedPin.name}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-black/40" />

                {/* Watermark Stamp */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="rotate-[-10deg] px-4 py-1.5 rounded-xl bg-red-600/95 border-2 border-red-300 text-white font-black text-xs uppercase tracking-widest font-mono shadow-[0_0_20px_rgba(239,68,68,0.8)] flex items-center gap-1.5">
                    <Lock size={13} />
                    <span>VENDIDA A CLIENTE</span>
                  </div>
                </div>

                <div className="absolute bottom-2 left-2 right-2 text-center">
                  <span className="text-[10px] font-mono text-stone-200 bg-black/85 px-2.5 py-1 rounded-md border border-slate-700 block truncate">
                    📍 {activeSelectedPin.sector}
                  </span>
                </div>
              </div>

              {/* Client & Specs Data */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-stone-400">Comprador:</span>
                  <span className="font-bold text-white flex items-center gap-1">
                    <CheckCheck size={13} className="text-emerald-400" /> {activeSelectedPin.clientName}
                  </span>
                </div>

                <h3 className="text-base font-black text-white uppercase leading-snug">
                  {activeSelectedPin.name}
                </h3>

                <p className="text-xs text-stone-300 leading-relaxed">
                  {activeSelectedPin.details}
                </p>

                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-blue-950 text-xs font-mono">
                  <div className="p-2.5 rounded-xl bg-[#060d1b] border border-slate-800">
                    <span className="text-[10px] text-stone-400 block">Precio Vendido:</span>
                    <span className="text-sm font-black text-yellow-400">{activeSelectedPin.pricePaid}</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-[#060d1b] border border-slate-800">
                    <span className="text-[10px] text-stone-400 block">Garantía Escrita:</span>
                    <span className="text-sm font-black text-emerald-400">2 Años Activa</span>
                  </div>
                </div>
              </div>

              {/* Inquiry Action */}
              <div className="pt-2">
                <a
                  href={`https://wa.me/${officialPhone}?text=${encodeURIComponent(`Hola ATOMIC Gaming, vi en el mapa que vendieron "${activeSelectedPin.name}" a ${activeSelectedPin.clientName} en ${activeSelectedPin.city}. Deseo cotizar si tienen una consola similar disponible.`)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:brightness-110 text-white font-mono font-bold text-xs uppercase tracking-wider shadow-md transition-all"
                >
                  <Phone size={14} className="stroke-[2.5]" />
                  <span>Quiero una consola similar</span>
                </a>
              </div>

            </div>

          </div>
        )}

        {/* ── GRID / CARD VIEW ── */}
        {viewMode === 'grid' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredPins.map((sold) => (
              <div 
                key={sold.id}
                className="rounded-3xl bg-[#081020] border border-slate-800/80 overflow-hidden relative flex flex-col justify-between group opacity-90 hover:opacity-100 transition-opacity"
              >
                <div>
                  
                  {/* Image with Restrictive "YA AGOTADO" Badge & Watermark */}
                  <div className="relative aspect-[4/3] w-full bg-slate-950 overflow-hidden">
                    <Image
                      src={sold.image}
                      alt={sold.name}
                      fill
                      className="object-cover grayscale contrast-125 group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-black/60 backdrop-blur-[1px]" />
                    
                    {/* Restrictive Stamp / Logo */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                      <div className="rotate-[-12deg] px-4 py-1.5 rounded-xl bg-red-600/90 border-2 border-red-400 text-white font-black text-xs uppercase tracking-widest font-mono shadow-[0_0_20px_rgba(239,68,68,0.6)] flex items-center gap-1.5">
                        <Lock size={14} />
                        <span>YA AGOTADO • VENDIDA</span>
                      </div>
                    </div>

                    <div className="absolute bottom-2 left-2 right-2 text-center">
                      <span className="text-[10px] font-mono text-stone-300 bg-black/80 px-2 py-0.5 rounded border border-slate-800">
                        {sold.soldDate}
                      </span>
                    </div>
                  </div>

                  {/* Details */}
                  <div className="p-5 space-y-2.5">
                    <div className="flex items-center justify-between text-[10px] font-mono text-emerald-400">
                      <span className="flex items-center gap-1">
                        <CheckCircle2 size={12} /> Cliente: {sold.clientName}
                      </span>
                      <span className="text-stone-400">{sold.city}</span>
                    </div>

                    <h3 className="text-sm font-black text-white uppercase leading-snug">
                      {sold.name}
                    </h3>

                    <p className="text-[11px] text-stone-400 leading-relaxed">
                      {sold.details}
                    </p>
                  </div>

                </div>

                {/* Footer Stamp */}
                <div className="p-5 pt-0">
                  <div className="p-2.5 rounded-xl bg-[#050a14] border border-slate-800 flex items-center justify-between text-xs font-mono">
                    <span className="text-stone-500">Precio entregado:</span>
                    <span className="font-bold text-stone-300">{sold.pricePaid}</span>
                  </div>
                </div>

              </div>
            ))}
          </div>
        )}

        {/* Sell Your Console Banner */}
        <div className="mt-8 p-4 rounded-2xl bg-[#09152b]/60 border border-blue-900/50 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-stone-400">
          <div className="flex items-center gap-2 text-stone-300">
            <HeartHandshake size={16} className="text-blue-400 shrink-0" />
            <span>¿Tienes una consola que deseas vender? También compramos consolas usadas con pago inmediato tras revisión en laboratorio.</span>
          </div>
          <a
            href={`https://wa.me/${officialPhone}?text=Hola%20ATOMIC%20Gaming,%20deseo%20vender%20mi%20consola.%20%C2%BFCu%C3%A1nto%20me%20ofrecen?`}
            target="_blank"
            rel="noreferrer"
            className="px-3.5 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-mono font-bold text-[11px] uppercase tracking-wider shrink-0 transition-colors"
          >
            Cotizar mi consola
          </a>
        </div>

      </section>

      {/* ══════════════════════════════════════════════════════════════════════════════
          APARTADO 3: ATOMIC GAMING RESEÑAS EN VIDEO & ARTÍCULOS DE BLOG
      ══════════════════════════════════════════════════════════════════════════════ */}
      <section className="py-14 px-4 sm:px-8 max-w-7xl mx-auto border-t border-blue-950" id="seccion-blog">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Video Showcase Feature Card */}
          <div className="lg:col-span-5 p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-[#0c1830] via-[#091224] to-[#0c1830] border-2 border-blue-500/40 shadow-2xl space-y-5">
            
            <div className="flex items-center justify-between">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-600/20 text-blue-300 text-xs font-mono font-bold uppercase tracking-wider border border-blue-500/40">
                <Play size={14} className="text-blue-400 fill-blue-400" />
                <span>Pruebas &amp; Demostraciones</span>
              </div>
              <span className="text-[10px] font-mono text-stone-400 uppercase">Streaming & Reviews</span>
            </div>

            <div className="space-y-2">
              <h3 className="text-2xl font-black text-white uppercase tracking-tight font-sans">
                Pruebas Reales ATOMIC Gaming
              </h3>
              <p className="text-xs text-stone-300 leading-relaxed">
                Cada consola pasa por pruebas de rendimiento, temperatura, framerate en juegos exigentes (God of War Ragnarok, Warzone, FIFA) y control de calidad antes de su despacho.
              </p>
            </div>

            {/* Video Preview Mockup */}
            <div className="relative aspect-video rounded-2xl overflow-hidden bg-black border border-blue-500/30 group shadow-lg">
              <Image
                src="/images/gaming/ps4-slim-1tb-god-of-war.jpg"
                alt="ATOMIC Gaming Showcase"
                fill
                className="object-cover opacity-80 group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                <div className="w-14 h-14 rounded-full bg-emerald-600 text-white flex items-center justify-center shadow-[0_0_30px_rgba(16,185,129,0.7)] group-hover:scale-110 transition-transform">
                  <Play size={24} className="fill-white translate-x-0.5" />
                </div>
              </div>
              <div className="absolute bottom-2 left-2 right-2 p-2 rounded-lg bg-black/80 backdrop-blur-md text-[10px] font-mono text-stone-200">
                ✅ CERTIFICADO: PlayStation 4 Slim 1TB con 2 Controles probada en laboratorio
              </div>
            </div>

            <a
              href={`https://wa.me/${officialPhone}?text=Hola%20ATOMIC%20Gaming%2C%20deseo%20cotizar%20una%20consola%20con%20garant%C3%ADa.`}
              target="_blank"
              rel="noreferrer"
              className="w-full flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs uppercase tracking-wider font-mono shadow-[0_0_25px_rgba(16,185,129,0.4)] transition-all cursor-pointer"
            >
              <MessageCircle size={16} />
              <span>Solicitar Demo y Stock por WhatsApp</span>
            </a>

          </div>

          {/* Right Column: Gaming Blog Posts */}
          <div className="lg:col-span-7 space-y-6">
            
            <div className="flex items-center justify-between border-b border-blue-950 pb-3">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 text-xs font-mono font-bold uppercase tracking-wider border border-blue-500/30 mb-1">
                  <BookOpen size={13} />
                  <span>Artículos & Guías</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-black text-white uppercase tracking-tight font-sans">
                  Blog Gamer ATOMIC
                </h3>
              </div>
            </div>

            <div className="space-y-4">
              {BLOG_POSTS.map((post) => (
                <article 
                  key={post.id}
                  className="p-5 rounded-3xl bg-[#081122] border border-blue-950 hover:border-blue-500/40 transition-all space-y-2 group cursor-pointer shadow-md"
                >
                  <div className="flex items-center justify-between text-[10px] font-mono text-blue-400">
                    <span className="font-bold bg-blue-950/80 px-2 py-0.5 rounded border border-blue-800">
                      {post.tag}
                    </span>
                    <span className="text-stone-500 flex items-center gap-1">
                      <Clock size={11} /> {post.readTime} • {post.date}
                    </span>
                  </div>

                  <h4 className="text-base font-black text-white uppercase group-hover:text-blue-300 transition-colors leading-snug">
                    {post.title}
                  </h4>

                  <p className="text-xs text-stone-300 leading-relaxed">
                    {post.excerpt}
                  </p>

                  <div className="pt-1 flex items-center gap-1 text-xs font-mono font-bold text-blue-400 group-hover:translate-x-1 transition-transform">
                    <span>Leer artículo completo</span>
                    <ArrowRight size={13} />
                  </div>
                </article>
              ))}
            </div>

          </div>

        </div>

      </section>

      {/* ── FOOTER ── */}
      <footer className="mt-12 border-t border-blue-950 bg-[#03060d] py-8 px-4 text-center text-xs text-stone-500 font-mono">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} ATOMIC • Ecosistema Gaming & Consolas Certificadas.</p>
          <div className="flex items-center gap-4">
            <Link href="/web" className="hover:text-blue-300 transition-colors">Tienda Oficial</Link>
            <span>•</span>
            <Link href="/web/1hora" className="hover:text-blue-300 transition-colors">1Hora Powerbanks</Link>
            <span>•</span>
            <Link href="/web/paneles-ranurados" className="hover:text-blue-300 transition-colors">Paneles WPC</Link>
            <span>•</span>
            <Link href="/web/cart" className="hover:text-blue-300 transition-colors">Carrito</Link>
          </div>
        </div>
      </footer>

      {/* ── STICKY MOBILE CONVERSION BAR ── */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-[#060b17]/95 backdrop-blur-xl border-t border-blue-950 p-2.5 flex items-center justify-between gap-2 sm:hidden shadow-2xl">
        <div className="flex-1 min-w-0 pl-1 font-mono">
          <span className="text-[10px] text-blue-400 font-black uppercase block leading-none truncate">
            PS4 Slim 1TB God of War
          </span>
          <span className="text-[11px] text-white font-bold">
            ${activeConfig.price.toFixed(0)} • 2 Años Garantía
          </span>
        </div>

        <a
          href={`https://wa.me/${officialPhone}?text=${encodeURIComponent(activeConfig.whatsappText)}`}
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-black text-xs uppercase tracking-wider shadow-lg shrink-0 font-mono"
        >
          <Phone size={14} className="stroke-[2.5]" />
          <span>Comprar Ya</span>
        </a>
      </div>

    </div>
  )
}
