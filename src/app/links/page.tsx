'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

interface DynamicBlogLink {
  id: string;
  title: string;
  slug?: string;
  category?: string;
  createdAt?: string;
}

export default function DirectoryLinksPage() {
  const [search, setSearch] = useState('');
  const [dynamicBlogs, setDynamicBlogs] = useState<DynamicBlogLink[]>([]);
  const [loadingBlogs, setLoadingBlogs] = useState(true);

  useEffect(() => {
    fetch('/api/blogs')
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setDynamicBlogs(data);
        } else if (data.blogs && Array.isArray(data.blogs)) {
          setDynamicBlogs(data.blogs);
        }
      })
      .catch((err) => console.error('Error al cargar blogs:', err))
      .finally(() => setLoadingBlogs(false));
  }, []);

  // Categorías fijas de Landings, Banners y Presentaciones principales
  const staticSections = [
    {
      category: '🔐 SISTEMA DE AUTENTICACIÓN & ACCESOS (4 ECOSISTEMAS)',
      items: [
        {
          title: 'Portal Compradores & Clientes (Login)',
          url: '/login/comprador',
          desc: 'Acceso dedicado para clientes de la tienda online: compras, descuentos y cotizaciones.',
        },
        {
          title: 'Registro de Compradores & Clientes (Tienda)',
          url: '/register/comprador',
          desc: 'Registro directo con rol CONSUMIDOR para clientes de tienda en línea.',
        },
        {
          title: 'Login General Inteligente',
          url: '/login',
          desc: 'Acceso universal institucional con detección inteligente de rol y redirección automática.',
        },
        {
          title: 'Login Asesores de Ventas',
          url: '/login/vendedor',
          desc: 'Acceso comercial exclusivo para equipo de ventas y asesores.',
        },
        {
          title: 'Registro Oficial de Asesores ATOMIC Ventas',
          url: '/register/vendedor',
          desc: 'Registro oficial para asesores comerciales vinculados al plan laboral.',
        },
        {
          title: 'Login Técnicos e Instaladores',
          url: '/login/tecnico',
          desc: 'Acceso para personal técnico, soporte e instalaciones en campo.',
        },
        {
          title: 'Registro de Técnicos e Instaladores',
          url: '/register/tecnico',
          desc: 'Registro oficial para técnicos e instaladores certificados.',
        },
        {
          title: 'Login Academia Digital',
          url: '/login/academico',
          desc: 'Acceso de estudiantes a cursos y certificaciones técnicas.',
        },
        {
          title: 'Registro Academia Digital',
          url: '/register/academico',
          desc: 'Inscripción oficial de alumnos a la plataforma educativa.',
        },
        {
          title: 'Registro General con Selector Empleado / Comprador',
          url: '/register',
          desc: 'Formulario con menú desplegable dinámico entre perfil Empleado y Comprador.',
        },
      ],
    },
    {
      category: '💼 PORTAFOLIO CORPORATIVO & CONTRATACIONES',
      items: [
        {
          title: 'Portafolio Atomic - Soluciones de Ingeniería, Tecnología y Hogar',
          url: '/portafolio',
          desc: 'Presentación corporativa de alto nivel: Tecnología Residencial, Hogar, Electrónica, Software, Servicios y 4 referencias en video.',
        },
        {
          title: 'Ecosistema ATOMIC — Presentación Oficial y Ramificación',
          url: '/contrataciones',
          desc: 'Portal principal del Ecosistema ATOMIC con reglas generales (30 días, cobro 15 días, +10% ciclo 30d) y las 5 áreas independientes.',
        },
        {
          title: 'Comunidad 100% Bajo Comisión (15%)',
          url: '/web/empleo-freelance',
          desc: 'Comisión 15% por pertenencia al grupo, bonos, metas, capacitaciones (sin especialidad 30 días), publicaciones asignadas, prospección, 3 asistencias y 2 reuniones/sem.',
        },
        {
          title: 'Sigue un Plan Laboral Escalonado ($100 → $200 → $450 + 20%)',
          url: '/web/empleo',
          desc: 'Escalafón progresivo completo con 7 actividades diarias, puntos, matriz de evidencias y explicación larga.',
        },
        {
          title: 'Postula a Empleo Fijo Directo ($450/mes + 20%)',
          url: '/web/empleo-fijo',
          desc: 'Puesto fijo directo 9h–17h con experiencia en llamadas, 25 contactos/sem, 3+1 ventas semanales y 4 días de asistencia/reuniones.',
        },
        {
          title: 'Técnicos Asociados — Red +100 Especialistas',
          url: '/web/tecnicos-asociados',
          desc: 'Área independiente de capacitación, subida de nivel, referencia de trabajos y respuesta nacional a proyectos.',
        },
        {
          title: 'Servicio de Outsourcing Corporativo (5 Áreas Activas)',
          url: '/web/outsourcing',
          desc: 'Edición y Multimedia, Gestión ERP y SRI, Desarrollo Web, Recursos Humanos y Coordinación Operativa.',
        },
        {
          title: 'Black Friday Stock Real de Oficina (26 Productos)',
          url: '/web/black-friday',
          desc: 'Liquidación de inventario físico en oficina con fotos reales verificadas.',
        },
      ],
    },
    {
      category: '🏗️ MAQUINARIA PESADA & BLOQUERAS',
      items: [
        {
          title: 'Guía Definitiva & Landing de Máquinas de Hacer Bloques',
          url: '/web/blogs/guia-maquinas-de-bloques',
          desc: 'Landing completa con Masterclass, comparativa 2x2, simulador ROI y apoyo operativo.',
        },
        {
          title: 'PDF Catálogo Comercial & Fichas Técnicas para Cliente',
          url: '/catalogo-maquinas-de-bloques.pdf',
          desc: 'Documento PDF oficial descargable con especificaciones técnicas completas.',
        },
      ],
    },
    {
      category: '📊 MATRICES DE PRECIOS & GESTIÓN DE BASE DE DATOS',
      items: [
        {
          title: 'Matriz General de Precios (Edición Directa en Tiempo Real)',
          url: '/web/matriz-precios',
          desc: 'Interfaz para editar categorías, stock, costo y precio de venta de productos.',
        },
        {
          title: 'Terminal Retro CRT Green (Precios Internos)',
          url: '/precios-internos',
          desc: 'Vista estilo terminal VT100 CRT con atajos [F1] Productos y [F2] Proveedores.',
        },
        {
          title: 'Inventario Retro CRT (Dashboard)',
          url: '/web/retro-inventory',
          desc: 'Terminal de consulta rápida de inventario de base de datos.',
        },
      ],
    },
    {
      category: '🚀 LANDINGS DE PRODUCTOS ESPECIALES & PRESENTACIONES',
      items: [
        {
          title: 'Transformadores & Fuentes de Poder (10 Variantes Ecuador)',
          url: '/web/transformadores',
          desc: 'Catálogo con selector de las 10 variantes más vendidas: 12V 1A a 20A, 5V 2A, 9V 1A, 24V 2A DC y 16.5V AC 40VA.',
        },
        {
          title: 'Campanas Extractoras de Cocina (Todos los Modelos)',
          url: '/web/campanas',
          desc: 'Página de presentación de campanas extractoras de cocina (Isla, Pared y Retráctil).',
        },
        {
          title: 'Honor Magic 7 - Landing Especial',
          url: '/web/honor-magic-7',
          desc: 'Página de presentación de smartphones Honor Magic 7.',
        },
        {
          title: '🚧 Barreras Vehiculares Automáticas & Talanqueras',
          url: '/web/barreras-vehiculares',
          desc: 'Catálogo de 15 barreras Ditec, ZKTeco, Hikvision y Highteck con bloque integrado de parqueaderos inteligentes.',
        },
        {
          title: '🅿️ Asesoría para Integración de Parqueaderos Inteligentes (Tótems a Medida + App)',
          url: '/web/asesoria-parqueaderos',
          desc: 'Landing exclusiva: automatización vehicular, tótems a medida (QR, Facial, TAG UHF, Palma, Huella, RFID, LPR) e integración con barreras.',
        },
        {
          title: '📦 Producto Independiente: Asesoría Integración Parqueaderos ($65 Diagnóstico)',
          url: '/web/product/cmxspwh6k00013od1imexlrhb',
          desc: 'Ficha independiente en tienda ATOMIC para agregar diagnóstico de obra y proforma SRI.',
        },
        {
          title: 'Barreras Antipánico Industrial',
          url: '/web/barreras-antipanico',
          desc: 'Landing page de barreras de seguridad y control de acceso.',
        },
        {
          title: 'Calefactores de Ambiente',
          url: '/web/calefactores',
          desc: 'Página de presentación de sistemas de calefacción.',
        },
        {
          title: 'Cargadores Eléctricos EV',
          url: '/web/cargadores-electricos',
          desc: 'Landing page de cargadores para vehículos eléctricos.',
        },
        {
          title: 'SharkDeck - Presentación',
          url: '/web/sharkdeck',
          desc: 'Página de presentación comercial de SharkDeck.',
        },
        {
          title: 'The Economist 2026 - Presentación',
          url: '/web/the-economist-2026',
          desc: 'Análisis y landings especiales de publicación 2026.',
        },
        {
          title: 'Tarjetas & Tecnología NFC',
          url: '/web/nfc',
          desc: 'Presentación de soluciones de tecnología NFC.',
        },
        {
          title: 'Conjuntos Smart - Automatización',
          url: '/web/conjuntos-smart',
          desc: 'Sistemas de automatización y conjuntos inteligentes.',
        },
        {
          title: 'Sistemas de Intercomunicación',
          url: '/web/intercomunicacion',
          desc: 'Página de soluciones de intercomunicación y voz.',
        },
        {
          title: '☀️ Cámaras Solares Wi-Fi & 4G (Landing Estándar)',
          url: '/web/camaras-solares',
          desc: 'Landing optimizada para vender Tapo Solar ($105), Tapo C610 ($110), Kit Tuya 30m ($135) y EZVIZ EB8 4G + GPS ($255+IVA) para conjuntos y edificios.',
        },
        {
          title: '🎄 Cámaras Solares — Edición Navidad ("Regala Seguridad")',
          url: '/web/camaras-solares-navidad',
          desc: 'Versión navideña enfocada en feriados, regalos útiles sin cables y protección de casas y condominios.',
        },
        {
          title: '🚁 Drones DJI Oficial Ecuador (Neo, Flip, Mini 4 Pro, Air 3S, Avata 2 + Goggles 3 & Mavic 4 Pro)',
          url: '/web/dji',
          desc: 'Catálogo verificado con especificaciones oficiales DJI, combos Fly More, FPV con Goggles 3 y Trabajo Profesional Hasselblad 100MP.',
        },
        {
          title: '⚡ Generador Eléctrico Portátil Anker SOLIX C300 (A1722 · Video Real + Catálogo Oficial)',
          url: '/web/anker-solix-c300',
          desc: '288Wh LiFePO4 (3,000+ ciclos), 300W AC Onda Pura (600W SurgePad), 8 salidas, UPS <10ms, Solar 100W MPPT y video de unidad física.',
        },
        {
          title: '⌚ Smartwatch Kalobee Watch 4 PRO (Navidad $42 + 3 Correas)',
          url: '/web/kalobee-watch-4-pro',
          desc: 'Super AMOLED Curva, batería larga duración, Bluetooth, Asistente IA, calculadora, cámara, 2 videos reales y visualizador 3 correas.',
        },
        {
          title: '🏛️ Hub Oficial de Servicios Corporativos y Técnicos',
          url: '/web/servicios',
          desc: 'Servicios Digitales, Outsourcing y Servicios Técnicos y Retoque con especialistas coordinables en planeación, industria e ingeniería.',
        },
        {
          title: '🎬 Creación de Contenido para Negocios (Servicios Digitales)',
          url: '/web/creacion-contenido-negocios',
          desc: 'Producción audiovisual, guiones, identidad y estrategia comercial con Agencia ATOMIC en Ecuador. Cotización CONSULTAR.',
        },
        {
          title: '⚡ Electricidad Profesional (Quito, Guayaquil, Manta y Ecuador)',
          url: '/web/electricidad-profesional',
          desc: 'Tableros, acometidas, remodelaciones eléctricas, cableado industrial e ingeniería técnica bajo contrato. Cotización CONSULTAR.',
        },
        {
          title: '🧱 Albañilería Profesional y Obra Gris/Blanca (Ecuador)',
          url: '/web/albanileria-profesional',
          desc: 'Construcción, acabados arquitectónicos, impermeabilización, remodelaciones integrales y cuadrillas coordinables. Cotización CONSULTAR.',
        },
      ],
    },
    {
      category: '🛠️ #BLOG & #NEWSLETTER — SERVICIOS PROFESIONALES ECUADOR',
      items: [
        {
          title: '📰 Blog SEO: Creación de Contenido para Negocios en Ecuador',
          url: '/web/blogs/creacion-contenido-negocios-ecuador',
          desc: 'Por qué contratar una agencia con respaldo contractual, planeación estratégica y cobertura integral en Ecuador.',
        },
        {
          title: '⚡ Blog SEO: Electricidad Profesional en Quito, Guayaquil y Manta',
          url: '/web/blogs/electricidad-profesional-quito-guayaquil-manta-ecuador',
          desc: 'Cobertura eléctrica industrial y comercial con especialistas coordinables en planeación e ingeniería y garantía contractual.',
        },
        {
          title: '🏗️ Blog SEO: Albañilería Profesional y Remodelaciones en Ecuador',
          url: '/web/blogs/albanileria-profesional-remodelaciones-ecuador',
          desc: 'Ventajas de contar con obra civil y acabados formales bajo cronograma, supervisión técnica y cobertura empresarial.',
        },
        {
          title: '📩 Newsletter #ED-06: Agencia Creación de Contenido ATOMIC',
          url: '/web/newsletter/boletin-agencia-contenido-negocios-ecuador',
          desc: 'Boletín ejecutivo sobre cobertura creativa, pauta y producción audiovisual para empresas en Ecuador.',
        },
        {
          title: '📩 Newsletter #ED-07: División Eléctrica Industrial y Comercial',
          url: '/web/newsletter/boletin-electricidad-profesional-ecuador',
          desc: 'Boletín técnico sobre mantenimiento eléctrico preventivo, normativa y coordinación de especialistas.',
        },
        {
          title: '📩 Newsletter #ED-08: Albañilería e Infraestructura Empresarial',
          url: '/web/newsletter/boletin-albanileria-construccion-ecuador',
          desc: 'Boletín ejecutivo sobre adecuaciones físicas, obra civil limpia y respaldo contractual en Ecuador.',
        },
      ],
    },
    {
      category: '📰 #BLOG & #NEWSLETTER — ENERGÍA PORTÁTIL & SEGURIDAD SOLAR',
      items: [
        {
          title: '#BLOG Energía: Por Qué el Generador Silencioso LiFePO4 (Anker SOLIX C300) Reemplazó a los UPS y Plantas Ruidosas',
          url: '/web/blogs/generador-portatil-anker-solix-c300',
          desc: 'Qué significan 288Wh, 300W/600W SurgePad™, UPS <10ms y 3,000+ ciclos LiFePO4 aplicados a hogares, routers, laptops y CPAP.',
        },
        {
          title: '#NEWSLETTER Ed. #45: Generadores Portátiles LiFePO4 — Autonomía Sin Combustible',
          url: '/web/newsletter/anker-solix-c300-autonomia',
          desc: 'Boletín ejecutivo de 90s comparando estaciones silenciosas Anker SOLIX C300 frente a plantas a gasolina y UPS plomo-ácido.',
        },
        {
          title: '#BLOG Principal: Cámaras Solares en Conjuntos y Edificios (Técnico → Coloquial)',
          url: '/web/blogs/camaras-solares-conjuntos-edificios',
          desc: 'Guía completa explicando IP65, 2K 3MP, 4x18650 vs 6700 mAh y 4G + GPS en lenguaje sencillo.',
        },
        {
          title: '#BLOG #2: El Mito del "Sin Luz ni Wi-Fi": Panel Solar, Baterías y 4G LTE',
          url: '/web/blogs/wifi-vs-4g-gps-bateria-solar',
          desc: 'Cómo operan en días nublados, disuasión nocturna y cuándo elegir EZVIZ EB8 4G.',
        },
        {
          title: '#BLOG #3: Arquitectura Vecinal Sin Romper Paredes en Condominios (48h)',
          url: '/web/blogs/arquitectura-seguridad-vecinal-sin-obras',
          desc: 'Plano por capas para cubrir portones, parqueaderos, terrazas y cuartos de bombas.',
        },
        {
          title: '#NEWSLETTER Hub Oficial & Suscripción VIP',
          url: '/web/newsletter',
          desc: 'Todas las ediciones ejecutivas de The ATOMIC Gazette y registro directo.',
        },
        {
          title: '#NEWSLETTER Ed. #42: 4 Cámaras Solares Autónomas (Comparativa Express)',
          url: '/web/newsletter/camaras-solares-autonomas',
          desc: 'Resumen de 90 segundos de los 4 modelos desde $105 hasta $255 + IVA.',
        },
        {
          title: '#NEWSLETTER Ed. #43: Administradores — ¿Wi-Fi Solar o 4G + GPS?',
          url: '/web/newsletter/wifi-vs-4g-administradores',
          desc: 'Matriz rápida de decisión para comités y directivas de condominios.',
        },
        {
          title: '#NEWSLETTER Ed. #44: Checklist Navidad & Feriados en Conjuntos',
          url: '/web/newsletter/checklist-navidad-feriados-conjuntos',
          desc: 'Cómo proteger paquetes, entradas y viviendas en viajes de diciembre en 48h.',
        },
      ],
    },
    {
      category: '📱 CATÁLOGOS WEB Y SECCIONES PRINCIPALES',
      items: [
        {
          title: '🎮 Consolas de Videojuegos (PlayStation 5, PS4 Slim, Pandora Arcade & Accesorios)',
          url: '/web/consolas',
          desc: 'Catálogo de consolas PlayStation 5 Slim, PS4 Slim Open Box, Pandora Arcade y accesorios de simulación con precios PVP.',
        },
        {
          title: 'Catálogo de Teléfonos & Smartwatches',
          url: '/web/phones',
          desc: 'Listado completo de smartphones y gadgets.',
        },
        {
          title: 'Laptops & Equipos de Cómputo (Blog Especial)',
          url: '/web/laptops-blog',
          desc: 'Catálogo especializado de laptops y blogs técnicos.',
        },
        {
          title: '📦 Distribución Dual ATOMIC (E-Commerce + Computación MultiTecnología)',
          url: '/web/distribucion',
          desc: 'Portal en tonos claros (blanco, gris y celeste) separando E-Commerce (320 productos) y Computación MultiTecnología.',
        },
        {
          title: '🛍️ Catálogo E-Commerce ATOMIC (320 Productos Organizados)',
          url: '/web/ecommerce',
          desc: 'Hogar, cocina, tecnología, juguetes, belleza, mochilas y herramientas con precio unidad y por mayor (3+ uds).',
        },
        {
          title: 'Catálogo General de Repuestos & Computación MultiTecnología V&V',
          url: '/web/repuestos',
          desc: 'Cargadores, ventiladores, pantallas LED, teclados, baterías, flex, pines de carga, RAM y SSD en tonos claros.',
        },
        {
          title: 'Campanas Extractoras de Cocina de Alta Gama (Isla, Pared, Retráctil)',
          url: '/web/campanas',
          desc: 'Catálogo especializado de campanas extractoras de cocina potentes y silenciosas con todos los modelos.',
        },
        {
          title: 'Demostraciones de Software & Demos',
          url: '/web/demos',
          desc: 'Módulos interactivos de demostración de software.',
        },
        {
          title: 'Academia ATOMIC — Vista General (Premium + Sesiones Gratis)',
          url: '/web/academy',
          desc: 'División educativa separada de Empleo con los dos apartados: Academia Premium ($100 USD/mes) y Sesiones Gratis.',
        },
        {
          title: 'Academia Premium — Capacitaciones de la Semana ($100/mes)',
          url: '/web/academy/premium',
          desc: 'Suscripción mensual de $100 USD/mes para acceder a todas las capacitaciones semanales y catálogo completo.',
        },
        {
          title: 'Academia Sesiones Gratis — Clases Abiertas',
          url: '/web/academy/sesiones-gratis',
          desc: 'Apartado sin costo con sesiones introductorias y lecciones abiertas de demostración.',
        },
      ],
    },
  ];

  const searchFilter = search.toLowerCase().trim();

  return (
    <div className="min-h-screen bg-black text-zinc-100 font-mono p-4 md:p-8">
      {/* HEADER */}
      <div className="max-w-6xl mx-auto border-2 border-zinc-800 p-6 bg-zinc-950/80 mb-8 shadow-2xl">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-3">
              <span className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse" />
              <h1 className="text-xl md:text-2xl font-black uppercase tracking-widest text-white">
                [ATOMIC] DIRECTORIO GENERAL DE LANDINGS Y LINKS
              </h1>
            </div>
            <p className="text-xs text-zinc-400 mt-1 uppercase">
              AGRUPADOR CENTRALIZADO DE ENLACES CLICKEABLES, LANDINGS, PRESENTACIONES Y BLOGS
            </p>
          </div>

          <div className="w-full md:w-auto">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="🔍 Buscar link o palabra clave..."
              className="w-full md:w-80 px-4 py-2.5 bg-black border border-zinc-700 text-white text-xs font-mono outline-none focus:border-amber-400"
            />
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto space-y-8">
        {/* SECCIONES ESTÁTICAS */}
        {staticSections.map((sec, sidx) => {
          const filteredItems = sec.items.filter(
            (item) =>
              !searchFilter ||
              item.title.toLowerCase().includes(searchFilter) ||
              item.url.toLowerCase().includes(searchFilter) ||
              item.desc.toLowerCase().includes(searchFilter)
          );

          if (filteredItems.length === 0) return null;

          return (
            <div key={sidx} className="border border-zinc-800 bg-zinc-950/60 p-6 shadow-xl">
              <h2 className="text-sm font-bold text-amber-400 uppercase tracking-widest mb-4 border-b border-zinc-800 pb-2">
                {sec.category} ({filteredItems.length})
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredItems.map((item, iidx) => (
                  <div
                    key={iidx}
                    className="p-4 border border-zinc-800/80 bg-black/60 hover:border-amber-500/60 transition-all flex flex-col justify-between group"
                  >
                    <div>
                      <h3 className="text-xs font-bold text-white group-hover:text-amber-400 transition-colors uppercase mb-1">
                        {item.title}
                      </h3>
                      <p className="text-[11px] text-zinc-400 font-sans mb-3 line-clamp-2">
                        {item.desc}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-zinc-900 text-[10px]">
                      <span className="text-zinc-500 font-mono truncate max-w-[200px]">{item.url}</span>
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3 py-1.5 bg-zinc-900 hover:bg-amber-500 hover:text-black text-amber-400 font-bold uppercase transition-all flex items-center gap-1 border border-zinc-800"
                      >
                        <span>ABRIR LINK</span>
                        <span>↗</span>
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}

        {/* SECCIÓN DINÁMICA DE BLOGS PUBLICADOS EN LA BBDD */}
        <div className="border border-zinc-800 bg-zinc-950/60 p-6 shadow-xl">
          <h2 className="text-sm font-bold text-amber-400 uppercase tracking-widest mb-4 border-b border-zinc-800 pb-2 flex items-center justify-between">
            <span>📝 ARTÍCULOS DE BLOGS Y PRESENTACIONES EN BASE DE DATOS ({dynamicBlogs.length})</span>
            {loadingBlogs && <span className="text-xs text-zinc-500 animate-pulse">Cargando blogs...</span>}
          </h2>

          {dynamicBlogs.length === 0 ? (
            <p className="text-xs text-zinc-500 py-4">No se encontraron artículos de blogs adicionales.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {dynamicBlogs
                .filter(
                  (b) =>
                    !searchFilter ||
                    b.title.toLowerCase().includes(searchFilter) ||
                    (b.slug && b.slug.toLowerCase().includes(searchFilter))
                )
                .map((b) => {
                  const blogUrl = b.slug ? `/web/blogs/${b.slug}` : `/web/blogs/${b.id}`;
                  return (
                    <div
                      key={b.id}
                      className="p-4 border border-zinc-800/80 bg-black/60 hover:border-amber-500/60 transition-all flex flex-col justify-between group"
                    >
                      <div>
                        <span className="text-[9px] text-amber-500/80 uppercase font-mono block mb-1">
                          {b.category || 'Blog General'}
                        </span>
                        <h3 className="text-xs font-bold text-white group-hover:text-amber-400 transition-colors uppercase mb-2">
                          {b.title}
                        </h3>
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t border-zinc-900 text-[10px]">
                        <span className="text-zinc-500 font-mono truncate max-w-[200px]">{blogUrl}</span>
                        <a
                          href={blogUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-3 py-1.5 bg-zinc-900 hover:bg-amber-500 hover:text-black text-amber-400 font-bold uppercase transition-all flex items-center gap-1 border border-zinc-800"
                        >
                          <span>ABRIR BLOG</span>
                          <span>↗</span>
                        </a>
                      </div>
                    </div>
                  );
                })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
