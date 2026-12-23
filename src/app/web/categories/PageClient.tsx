"use client"


import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { motion } from "framer-motion"
import { ArrowRight, Hexagon, Grid3X3 } from "lucide-react"

// Short descriptions for known categories
const CATEGORY_INTROS: Record<string, string> = {
    'camaras-de-seguridad': 'Sistemas de videovigilancia HD y 4K con visión nocturna, acceso remoto y almacenamiento en la nube para proteger tu hogar o negocio.',
    'antenas': 'Antenas de alta ganancia para amplificar señales WiFi, TV y radiofrecuencia hasta varios kilómetros de distancia.',
    'alarmas': 'Sistemas de alarma con sensores de movimiento, apertura y humo con alertas en tiempo real a tu teléfono.',
    'control-de-acceso': 'Terminales biométricos faciales y de huella, lectoras RFID/UHF, controladoras IP, electroimanes y botones touch para empresas y edificios.',
    'barreras-vehiculares': 'Control de acceso vehicular automático, brazos LED, sensores de masa y radares para condominios y parqueaderos.',
    'motores-de-porton-y-garaje': 'Motores corredizos, pivotantes y enrollables de alto tráfico, fotocélulas y controles remotos para portones automáticos.',
    'cerraduras-smart-y-accesos': 'Cerraduras inteligentes Wi-Fi, Tuya, biométricas, hoteleras RFID, eléctricas y módulos Zigbee para puertas y Airbnb.',
    'chapas-manijas-y-barras-antipanico': 'Barras antipánico certificadas, brazos hidráulicos cierra-puertas, cerraduras blindadas y manijas mecánicas.',
    'torniquetes-y-control-peatonal': 'Torniquetes trípode y pasarelas peatonales de acero inoxidable integrables con biometría facial y RFID.',
    'videoporteros-e-intercomunicadores': 'Monitores táctiles IP/Wi-Fi, frentes de calle, video botoneras multidepartamentales y módulos de portería.',
    'kit-video-portero': 'Kits completos listos para instalar: frente de calle exterior + pantalla interior HD para residencias y oficinas.',
    'citofonos': 'Porteros de audio, citófonos Kocom/Diel, consolas de conserjería y frentes multidepartamento.',
    'cable-utp': 'Cableado estructurado Cat5e, Cat6 y Cat6A para redes empresariales y residenciales de alta velocidad.',
    'iluminacion': 'Iluminación LED inteligente con control por voz, aplicación y programación horaria para todo tipo de ambientes.',
    'transformadores': 'Fuentes y adaptadores de voltaje regulados 12V, 5V, 9V, 24V DC y 16.5V AC para cámaras, biométricos y alarmas.',
    'tecnologia-residencial': 'Soluciones de domótica y tecnología inteligente para convertir tu hogar en un espacio conectado y eficiente.',
    'consolas-de-video-juegos': 'Consolas de última generación, accesorios gaming y periféricos de alto rendimiento para la mejor experiencia.',
    'gaming-consolas': 'Equipamiento gamer profesional: headsets, mandos, teclados mecánicos y pantallas de alta tasa de refresco.',
    'energia': 'Soluciones energéticas: paneles solares, inversores, UPS y baterías de respaldo para hogares y empresas.',
    'automatizacion-inteligente': 'Dispositivos IoT y sistemas de automatización para controlar iluminación, clima y seguridad desde un solo lugar.',
    'celulares-tablets-y-computacion': 'Smartphones, tablets y accesorios de computación de las principales marcas del mercado.',
    'software-desarrollo': 'Licencias de software, herramientas de desarrollo y soluciones digitales a medida para empresas.',
    'electronica-para-negocios-movilidad-y-de': 'Electrónica especializada para movilidad empresarial, logística y operaciones en campo.',
    'domotica-automatizacion-para-tu-negocio': 'Automatización integral para negocios: control de acceso, iluminación, clima y seguridad centralizada.',
    'ambientes': 'Sistemas de climatización y control ambiental para crear espacios confortables y eficientes energéticamente.',
    'repuestos-de-laptop': 'Repuestos originales y compatibles para laptops: pantallas, teclados, baterías, cargadores y más.',
    'servicios': 'Servicios técnicos profesionales de instalación, configuración y mantenimiento de sistemas tecnológicos.',
    'tienda-en-linea-a-medida': 'Desarrollo de tiendas en línea personalizadas con integración de pasarelas de pago y gestión de inventario.',
    'soft3-logistics': 'Soluciones de logística y gestión de cadena de suministro potenciadas por tecnología Soft3.',
    'drones-dji': 'Drones oficiales DJI Neo, Neo 2, Flip (<249g), Mini 4K, Mini 4 Pro, Air 3S LiDAR, Avata 2 FPV con Goggles 3 y Trabajo Profesional Mavic 3/4 Pro.',
    'servicios-digitales': 'Agencia ATOMIC: Creación de contenido para negocios, producción audiovisual, diseño gráfico, automatización y pauta digital en Ecuador.',
    'servicios-outsourcing': 'Células de talento técnico, desarrollo de software, ingeniería y operaciones administradas bajo SLA empresarial.',
    'servicios-tecnicos-y-retoque': 'Electricidad profesional, albañilería, remodelaciones, infraestructura e ingeniería técnica coordinable en Quito, Guayaquil y Manta.',
}

const DEFAULT_INTRO = 'Explora nuestra selección de productos especializados con garantía directa de fábrica y soporte técnico profesional.'

export default function CategoriesPage() {
    const [categories, setCategories] = useState<any[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        fetch('/api/web/metadata')
            .then(r => r.json())
            .then(data => {
                setCategories((data.categories || []).filter((c: any) => c.isVisible))
                setLoading(false)
            })
            .catch(() => setLoading(false))
    }, [])

    if (loading) return (
        <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center">
            <div className="animate-spin h-10 w-10 border-4 border-[#1E3A8A] border-t-transparent rounded-full" />
        </div>
    )

    return (
        <div className="min-h-screen bg-[#F8FAFC] text-slate-900" style={{ fontFamily: "'IBM Plex Sans', ui-sans-serif, system-ui" }}>

            {/* Hero Claro (Blanco, Gris Suave & Celeste) */}
            <header className="border-b border-slate-200 py-12 px-6 bg-gradient-to-b from-white via-sky-50/60 to-[#F8FAFC]">
                <div className="max-w-7xl mx-auto space-y-6">
                    <div>
                        <div className="flex items-center gap-2 text-sky-700 mb-3">
                            <Grid3X3 size={16} />
                            <span className="text-[11px] font-bold uppercase tracking-[0.25em]">Todas las Especialidades ATOMIC</span>
                        </div>
                        <h1 className="text-4xl md:text-5xl font-black text-slate-900 uppercase tracking-tight mb-3">
                            NUESTRAS <span className="text-sky-600">CATEGORÍAS</span>
                        </h1>
                        <p className="text-slate-600 text-sm sm:text-base font-normal max-w-2xl">
                            Tecnología y distribución organizada en tonos claros para distinguir cada equipo, repuesto y producto comercial con total claridad.
                        </p>
                    </div>

                    {/* Destacado Distribución Dual: E-Commerce vs Computación */}
                    <div className="rounded-3xl bg-white border-2 border-sky-300 p-5 sm:p-6 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
                        <div className="lg:col-span-6 space-y-1.5">
                            <span className="inline-block px-3 py-0.5 rounded-full bg-sky-100 border border-sky-200 text-sky-800 text-[10px] font-bold uppercase tracking-wider">
                                DIVISIÓN DISTRIBUCIÓN DUAL
                            </span>
                            <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                                2 Categorías en Distribución: E-Commerce y Computación
                            </h2>
                            <p className="text-xs sm:text-sm text-slate-600">
                                Accede directo al catálogo E-Commerce (320 productos por unidad y 3+ mayorista) o a Computación & Repuestos MultiTecnología V&V.
                            </p>
                        </div>
                        <div className="lg:col-span-6 flex flex-wrap lg:justify-end gap-2.5">
                            <Link
                                href="/web/ecommerce"
                                className="px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold shadow-xs transition-colors"
                            >
                                1. Catálogo E-Commerce (320) →
                            </Link>
                            <Link
                                href="/web/repuestos"
                                className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-sky-50 border border-sky-300 text-sky-900 text-xs font-bold transition-colors"
                            >
                                2. Computación MultiTecnología →
                            </Link>
                            <Link
                                href="/web/distribucion"
                                className="px-4 py-2.5 rounded-xl bg-white hover:bg-slate-100 border border-slate-300 text-slate-800 text-xs font-bold transition-colors"
                            >
                                Ver Hub Distribución
                            </Link>
                        </div>
                    </div>
                </div>
            </header>

            {/* Grid */}
            <main className="max-w-7xl mx-auto px-6 py-12">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                    {categories.map((cat, i) => {
                        const intro = CATEGORY_INTROS[cat.slug] || DEFAULT_INTRO
                        return (
                            <motion.div
                                key={cat.id}
                                initial={{ opacity: 0, y: 16 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.04, duration: 0.4 }}
                            >
                                <Link
                                    href={cat.slug === 'drones-dji' ? '/web/dji' : cat.slug === 'servicios' ? '/web/servicios' : `/web/category/${cat.slug}`}
                                    className="group flex flex-col h-full bg-white border border-slate-200 rounded-2xl overflow-hidden hover:border-sky-400 hover:shadow-lg transition-all duration-300 shadow-xs"
                                >
                                    {/* Image area — clean white & soft sky */}
                                    <div className="relative h-44 bg-gradient-to-b from-slate-50 to-sky-50/40 flex items-center justify-center overflow-hidden border-b border-slate-100">
                                        {cat.image ? (
                                            <Image
                                                src={cat.image}
                                                alt={cat.name}
                                                fill
                                                className="object-contain p-6 opacity-85 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                                            />
                                        ) : (
                                            <Hexagon className="w-16 h-16 text-sky-200 group-hover:text-sky-400 transition-colors" strokeWidth={1.2} />
                                        )}
                                    </div>

                                    {/* Content */}
                                    <div className="p-5 flex flex-col flex-1">
                                        <h2 className="text-sm font-bold text-slate-900 uppercase tracking-tight mb-2 group-hover:text-sky-700 transition-colors line-clamp-2">
                                            {cat.name}
                                        </h2>
                                        <p className="text-slate-600 text-xs font-normal leading-relaxed flex-1 line-clamp-3">
                                            {intro}
                                        </p>
                                        <div className="mt-4 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-sky-700 group-hover:text-sky-800 transition-colors">
                                            Ver productos <ArrowRight size={12} className="group-hover:translate-x-0.5 transition-transform" />
                                        </div>
                                    </div>
                                </Link>
                            </motion.div>
                        )
                    })}
                </div>
            </main>
        </div>
    )
}
