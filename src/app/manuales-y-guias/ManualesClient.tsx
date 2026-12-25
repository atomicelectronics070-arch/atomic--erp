"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
    BookOpen,
    FileText,
    Image as ImageIcon,
    PlayCircle,
    Search,
    Download,
    ExternalLink,
    X,
    ArrowLeft,
    ShieldCheck,
    Layers,
} from "lucide-react";

type ResourceKind = "MANUAL" | "GUIA" | "FICHA" | "VIDEO";

interface DocResource {
    id: string;
    title: string;
    kind: ResourceKind;
    category: string;
    brand: string;
    url: string;
    meta: string;
    description: string;
    tags: string[];
    youtubeId?: string;
}

const RESOURCES: DocResource[] = [
    // --- MANUALES Y GUÍAS NUEVOS (ZKTeco / ZKBioLink / SenseFace 2A) ---
    {
        id: "manual-zkteco-atomic",
        title: "Manual ZKTeco ATOMIC (Usuario Final)",
        kind: "MANUAL",
        category: "ZKTeco & ZKBioLink",
        brand: "ZKTeco / ATOMIC",
        url: "/documentos/manuales/MANUAL_ZKATECOATOMIC.pdf",
        meta: "PDF · 1.5 MB",
        description:
            "Manual operativo completo para uso diario de equipos biométricos ZKTeco y control de acceso ATOMIC.",
        tags: ["ZKTeco", "Manual PDF", "Usuario final", "Acceso"],
    },
    {
        id: "manual-zkteco-gestion",
        title: "Manual ZKTeco ATOMIC — Gestión y Administración",
        kind: "MANUAL",
        category: "ZKTeco & ZKBioLink",
        brand: "ZKTeco / ATOMIC",
        url: "/documentos/manuales/MANUAL_ZKATECOATOMIC_GESTION.pdf",
        meta: "PDF · 5.6 MB",
        description:
            "Guía avanzada de administración, gestión de usuarios, horarios, permisos y configuración integral del ecosistema ZKTeco ATOMIC.",
        tags: ["ZKTeco", "Gestión", "Administración", "PDF"],
    },
    {
        id: "guia-rostro-zkbio-zlink",
        title: "Pasos para Vincular un Rostro en la App ZKBio Zlink",
        kind: "GUIA",
        category: "ZKTeco & ZKBioLink",
        brand: "ZKBio Zlink",
        url: "/documentos/manuales/guia-vincular-rostro-zkbio-zlink.jpeg",
        meta: "Infografía · JPG",
        description:
            "Guía visual rápida paso a paso para registrar y vincular el rostro de un usuario desde el celular en ZKBio Zlink.",
        tags: ["Rostro", "ZKBio Zlink", "Infografía", "Rápida"],
    },

    // --- VIDEOS TUTORIALES (CAPCUT / CANAL OFICIAL) ---
    {
        id: "vid-senseface-master1",
        title: "Configuración Botonera SenseFace 2A: Menú Sistema, Protocolo BEST y QR",
        kind: "VIDEO",
        category: "ZKTeco & ZKBioLink",
        brand: "SenseFace 2A",
        url: "https://youtu.be/ijtJt9YPadg",
        youtubeId: "ijtJt9YPadg",
        meta: "Video · 1:54 min",
        description: "Configuración inicial de la botonera SenseFace 2A, menú de sistema, protocolo BEST y acceso QR.",
        tags: ["Master", "SenseFace 2A", "QR", "BEST"],
    },
    {
        id: "vid-zkbiolink-master2",
        title: "Tutorial: Cómo Añadir y Vincular Tags RFID Sin Usuarios en ZKBioLink",
        kind: "VIDEO",
        category: "ZKTeco & ZKBioLink",
        brand: "ZKBioLink",
        url: "https://youtu.be/8bDAOLtd3o8",
        youtubeId: "8bDAOLtd3o8",
        meta: "Video · 10:05 min",
        description: "Paso a paso completo para enrolar y vincular tarjetas/tags RFID sin necesidad de crear usuarios individuales.",
        tags: ["Master", "RFID", "ZKBioLink"],
    },
    {
        id: "vid-zkbiolink-master3",
        title: "Responsabilidad Administración de Cuentas: Multicuenta y Seguridad",
        kind: "VIDEO",
        category: "ZKTeco & ZKBioLink",
        brand: "ZKBioLink",
        url: "https://youtu.be/LFXOj9jLG14",
        youtubeId: "LFXOj9jLG14",
        meta: "Video · 4:04 min",
        description: "Buenas prácticas para administrar cuentas de clientes, accesos multicuenta y seguridad operativa.",
        tags: ["Master", "Seguridad", "Cuentas"],
    },
    {
        id: "vid-zkbiolink-tut1",
        title: "Guía Rápida: Horarios y Niveles de Acceso en ZKBioLink",
        kind: "VIDEO",
        category: "ZKTeco & ZKBioLink",
        brand: "ZKBioLink",
        url: "https://youtu.be/Ckp0KYWMXxo",
        youtubeId: "Ckp0KYWMXxo",
        meta: "Tutorial · 0:45 min",
        description: "Configuración express de franjas horarias y niveles de acceso por puerta o perfil.",
        tags: ["Tutorial", "Horarios", "Niveles"],
    },
    {
        id: "vid-zkbiolink-tut2",
        title: "Gestión de Pisos, Departamentos y Receptores de Llamada en ZKBioLink",
        kind: "VIDEO",
        category: "ZKTeco & ZKBioLink",
        brand: "ZKBioLink",
        url: "https://youtu.be/QaKQdpR0aqA",
        youtubeId: "QaKQdpR0aqA",
        meta: "Tutorial · 1:09 min",
        description: "Cómo estructurar edificios, pisos, departamentos y vincular correctamente los receptores de llamada.",
        tags: ["Tutorial", "Citofonía", "Edificios"],
    },
    {
        id: "vid-zkbiolink-short1",
        title: "El Truco para Enrolar 50 Tags RFID Sin Usuarios en ZKBioLink",
        kind: "VIDEO",
        category: "ZKTeco & ZKBioLink",
        brand: "ZKBioLink",
        url: "https://youtu.be/7SD3P5mFvJg",
        youtubeId: "7SD3P5mFvJg",
        meta: "Short · 0:44 min",
        description: "Atajo práctico para dar de alta múltiples tags RFID en segundos.",
        tags: ["Short", "RFID", "Tip"],
    },
    {
        id: "vid-senseface-short2",
        title: "El Error Común al Configurar la Botonera SenseFace 2A",
        kind: "VIDEO",
        category: "ZKTeco & ZKBioLink",
        brand: "SenseFace 2A",
        url: "https://youtu.be/opCEmAR67LA",
        youtubeId: "opCEmAR67LA",
        meta: "Short · 0:45 min",
        description: "Qué revisar para evitar el fallo más frecuente durante la puesta en marcha de SenseFace 2A.",
        tags: ["Short", "SenseFace 2A", "Soporte"],
    },
    {
        id: "vid-zkbiolink-short3",
        title: "Cómo Vincular el Citófono a Cada Departamento en ZKBioLink",
        kind: "VIDEO",
        category: "ZKTeco & ZKBioLink",
        brand: "ZKBioLink",
        url: "https://youtu.be/xGTX9WjhT_Y",
        youtubeId: "xGTX9WjhT_Y",
        meta: "Short · 0:45 min",
        description: "Asignación rápida de cada botón o extensión de citofonía hacia su departamento.",
        tags: ["Short", "Citófono", "ZKBioLink"],
    },
    {
        id: "vid-zkbiolink-short4",
        title: "Por Qué las Empresas nos Delegan la Administración de sus Cuentas",
        kind: "VIDEO",
        category: "ZKTeco & ZKBioLink",
        brand: "ATOMIC Soporte",
        url: "https://youtu.be/sL2kLvR8cVk",
        youtubeId: "sL2kLvR8cVk",
        meta: "Short · 0:43 min",
        description: "Resumen del respaldo operativo y trazabilidad que ofrece ATOMIC al administrar cuentas empresariales.",
        tags: ["Short", "Administración", "Respaldo"],
    },

    // --- FICHAS TÉCNICAS Y PROTOCOLOS EXISTENTES ---
    {
        id: "ficha-ditec-domum",
        title: "Informe Técnico — Barreras Vehiculares DITEC (Domum)",
        kind: "FICHA",
        category: "Barreras Vehiculares",
        brand: "DITEC",
        url: "/documentos/INFORME_TECNICO_DOMUM_BARRERAS_DITEC_2026.pdf",
        meta: "PDF · Ficha Técnica",
        description: "Dimensionamiento de carril, brazo y criterios de obra civil para barreras vehiculares DITEC.",
        tags: ["DITEC", "Barreras", "Obra civil"],
    },
    {
        id: "ficha-ditec-plan",
        title: "Plan de Propuestas y Configuraciones DITEC",
        kind: "FICHA",
        category: "Barreras Vehiculares",
        brand: "DITEC",
        url: "/documentos/PLAN_DE_PROPUESTAS_DITEC.pdf",
        meta: "PDF · Guía B2B",
        description: "Escenarios y comparativa técnica para soluciones de acceso vehicular en urbanizaciones y parqueaderos.",
        tags: ["DITEC", "B2B", "Acceso"],
    },
    {
        id: "ficha-manta-entrega",
        title: "Informe Técnico de Entrega — Proyecto Manta 2026",
        kind: "FICHA",
        category: "Protocolos & Garantías",
        brand: "ATOMIC Campo",
        url: "/documentos/manta/01_INFORME_TECNICO_ENTREGA_MANTA_2026.pdf",
        meta: "PDF · Entrega",
        description: "Modelo oficial de informe técnico de cierre y entrega en sitio con evidencias y alcance ejecutado.",
        tags: ["Manta", "Entrega", "SOP"],
    },
    {
        id: "ficha-manta-garantia",
        title: "Garantía y Coberturas — Proyecto Manta 2026",
        kind: "FICHA",
        category: "Protocolos & Garantías",
        brand: "ATOMIC Garantía",
        url: "/documentos/manta/02_GARANTIA_Y_COBERTURAS_MANTA_2026.pdf",
        meta: "PDF · Garantías",
        description: "Condiciones de garantía, exclusiones y coberturas de soporte post-instalación.",
        tags: ["Garantía", "Postventa", "Respaldo"],
    },
    {
        id: "ficha-manta-propuesta",
        title: "Propuesta Técnica de Trabajos — Manta 2026",
        kind: "FICHA",
        category: "Protocolos & Garantías",
        brand: "ATOMIC Campo",
        url: "/documentos/manta/03_PROPUESTA_TRABAJOS_MANTA_2026.pdf",
        meta: "PDF · Propuesta",
        description: "Estructura formal para presentar propuestas técnicas de instalación y mantenimiento.",
        tags: ["Propuesta", "Manta", "Plantilla"],
    },
    {
        id: "ficha-bloques",
        title: "Catálogo Técnico — Máquinas de Bloques",
        kind: "FICHA",
        category: "Maquinaria & Obras",
        brand: "Industrial",
        url: "/catalogo-maquinas-de-bloques.pdf",
        meta: "PDF · Catálogo",
        description: "Catálogo técnico de maquinaria industrial para fabricación de bloques y proyectos de construcción.",
        tags: ["Maquinaria", "Bloques", "Industrial"],
    },
];

const KIND_TABS: { key: "ALL" | ResourceKind; label: string }[] = [
    { key: "ALL", label: "Todos" },
    { key: "MANUAL", label: "Manuales" },
    { key: "GUIA", label: "Guías Visuales" },
    { key: "VIDEO", label: "Videos Tutoriales" },
    { key: "FICHA", label: "Fichas Técnicas" },
];

export default function ManualesClient() {
    const [tab, setTab] = useState<"ALL" | ResourceKind>("ALL");
    const [query, setQuery] = useState("");
    const [activeVideo, setActiveVideo] = useState<DocResource | null>(null);
    const [activeImage, setActiveImage] = useState<DocResource | null>(null);

    const filtered = useMemo(() => {
        const q = query.trim().toLowerCase();
        return RESOURCES.filter((item) => {
            if (tab !== "ALL" && item.kind !== tab) return false;
            if (!q) return true;
            return (
                item.title.toLowerCase().includes(q) ||
                item.description.toLowerCase().includes(q) ||
                item.category.toLowerCase().includes(q) ||
                item.brand.toLowerCase().includes(q) ||
                item.tags.some((t) => t.toLowerCase().includes(q))
            );
        });
    }, [tab, query]);

    const counts = useMemo(
        () => ({
            ALL: RESOURCES.length,
            MANUAL: RESOURCES.filter((r) => r.kind === "MANUAL").length,
            GUIA: RESOURCES.filter((r) => r.kind === "GUIA").length,
            VIDEO: RESOURCES.filter((r) => r.kind === "VIDEO").length,
            FICHA: RESOURCES.filter((r) => r.kind === "FICHA").length,
        }),
        []
    );

    const badgeStyle = (kind: ResourceKind) => {
        if (kind === "MANUAL") return "bg-orange-50 text-orange-700 border-orange-200";
        if (kind === "GUIA") return "bg-emerald-50 text-emerald-700 border-emerald-200";
        if (kind === "VIDEO") return "bg-orange-50 text-orange-700 border-orange-200";
        return "bg-emerald-50 text-emerald-700 border-emerald-200";
    };

    const kindIcon = (kind: ResourceKind) => {
        if (kind === "MANUAL") return <BookOpen size={14} />;
        if (kind === "GUIA") return <ImageIcon size={14} />;
        if (kind === "VIDEO") return <PlayCircle size={14} />;
        return <FileText size={14} />;
    };

    return (
        <div className="min-h-screen bg-white text-slate-900">
            {/* Subtle top accent bar: tomate + verde */}
            <div className="h-1.5 w-full bg-gradient-to-r from-orange-500 via-orange-600 to-emerald-500" />

            {/* Header */}
            <header className="border-b border-slate-200 bg-white/95 backdrop-blur sticky top-0 z-20">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between gap-4 flex-wrap">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-orange-50 border border-orange-200 flex items-center justify-center text-orange-600">
                            <Layers size={20} />
                        </div>
                        <div>
                            <div className="text-[11px] font-bold uppercase tracking-widest text-orange-600">
                                ATOMIC Ecuador · Centro Documental
                            </div>
                            <h1 className="text-lg sm:text-xl font-extrabold tracking-tight text-slate-900">
                                Repositorio de Manuales, Guías y Fichas Técnicas
                            </h1>
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        <Link
                            href="/web"
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 transition"
                        >
                            <ArrowLeft size={14} /> Portal Web
                        </Link>
                        <Link
                            href="/dashboard/fichas-tecnicas"
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 text-xs font-semibold text-emerald-700 transition"
                        >
                            <ShieldCheck size={14} /> Panel Interno
                        </Link>
                    </div>
                </div>
            </header>

            <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-6">
                {/* Highlight banner */}
                <section className="rounded-2xl border border-orange-100 bg-gradient-to-br from-orange-50/70 via-white to-emerald-50/70 p-5 sm:p-6 shadow-sm">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div className="space-y-1.5 max-w-2xl">
                            <p className="text-sm text-slate-700 leading-relaxed">
                                Consulta y descarga en un solo lugar los{" "}
                                <strong className="text-slate-900">manuales oficiales ZKTeco ATOMIC</strong>, la{" "}
                                <strong className="text-slate-900">guía visual de vinculación facial en ZKBio Zlink</strong>,{" "}
                                <strong className="text-slate-900">fichas técnicas de ingeniería</strong> y los{" "}
                                <strong className="text-slate-900">9 videos tutoriales</strong> publicados por el equipo técnico.
                            </p>
                        </div>
                        <div className="flex items-center gap-3 shrink-0">
                            <div className="rounded-xl border border-orange-200 bg-white px-4 py-2.5 text-center shadow-xs">
                                <div className="text-lg font-extrabold text-orange-600">{counts.MANUAL + counts.GUIA}</div>
                                <div className="text-[10px] uppercase tracking-wider text-slate-500 font-bold">Manuales/Guías</div>
                            </div>
                            <div className="rounded-xl border border-orange-200 bg-white px-4 py-2.5 text-center shadow-xs">
                                <div className="text-lg font-extrabold text-orange-500">{counts.VIDEO}</div>
                                <div className="text-[10px] uppercase tracking-wider text-slate-500 font-bold">Tutoriales</div>
                            </div>
                            <div className="rounded-xl border border-emerald-200 bg-white px-4 py-2.5 text-center shadow-xs">
                                <div className="text-lg font-extrabold text-emerald-600">{counts.FICHA}</div>
                                <div className="text-[10px] uppercase tracking-wider text-slate-500 font-bold">Fichas</div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Filters */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-center gap-2 overflow-x-auto pb-1">
                        {KIND_TABS.map((t) => (
                            <button
                                key={t.key}
                                type="button"
                                onClick={() => setTab(t.key)}
                                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap border transition cursor-pointer ${
                                    tab === t.key
                                        ? t.key === "GUIA" || t.key === "FICHA"
                                            ? "bg-emerald-600 text-white border-emerald-600 shadow-xs"
                                            : "bg-orange-600 text-white border-orange-600 shadow-xs"
                                        : "bg-white text-slate-700 border-slate-200 hover:border-orange-300 hover:bg-orange-50/40"
                                }`}
                            >
                                {t.label} <span className="opacity-80">({counts[t.key]})</span>
                            </button>
                        ))}
                    </div>

                    <div className="relative w-full sm:w-72">
                        <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                        <input
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="Buscar manual, ZKTeco, RFID..."
                            className="w-full pl-9 pr-3 py-2 rounded-lg bg-white border border-slate-200 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
                        />
                    </div>
                </div>

                {/* Grid */}
                {filtered.length === 0 ? (
                    <div className="rounded-xl border border-slate-200 bg-slate-50 p-10 text-center text-sm text-slate-500">
                        No se encontraron documentos ni videos con ese filtro.
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                        {filtered.map((item) => (
                            <article
                                key={item.id}
                                className="flex flex-col rounded-2xl border border-slate-200 bg-white hover:border-orange-300 hover:shadow-md transition overflow-hidden"
                            >
                                {/* Preview top strip for Video / Infographic */}
                                {item.kind === "VIDEO" && item.youtubeId && (
                                    <button
                                        type="button"
                                        onClick={() => setActiveVideo(item)}
                                        className="relative aspect-video w-full overflow-hidden bg-slate-100 group cursor-pointer"
                                    >
                                        <img
                                            src={`https://img.youtube.com/vi/${item.youtubeId}/hqdefault.jpg`}
                                            alt={item.title}
                                            className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                                        />
                                        <div className="absolute inset-0 bg-slate-900/20 flex items-center justify-center">
                                            <span className="w-12 h-12 rounded-full bg-orange-600/95 text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition">
                                                <PlayCircle size={26} />
                                            </span>
                                        </div>
                                    </button>
                                )}

                                {item.kind === "GUIA" && (
                                    <button
                                        type="button"
                                        onClick={() => setActiveImage(item)}
                                        className="relative aspect-[16/10] w-full overflow-hidden bg-emerald-50/40 group cursor-pointer border-b border-slate-100"
                                    >
                                        <img
                                            src={item.url}
                                            alt={item.title}
                                            className="w-full h-full object-cover object-top group-hover:scale-105 transition duration-300"
                                        />
                                    </button>
                                )}

                                <div className="p-4 flex flex-col flex-1 gap-3">
                                    <div className="flex items-center justify-between gap-2">
                                        <span
                                            className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md border text-[10.5px] font-bold uppercase tracking-wide ${badgeStyle(
                                                item.kind
                                            )}`}
                                        >
                                            {kindIcon(item.kind)} {item.kind}
                                        </span>
                                        <span className="text-[11px] font-semibold text-slate-500">{item.meta}</span>
                                    </div>

                                    <div className="space-y-1">
                                        <h2 className="text-sm font-bold text-slate-900 leading-snug">{item.title}</h2>
                                        <p className="text-xs text-slate-600 leading-relaxed">{item.description}</p>
                                    </div>

                                    <div className="flex flex-wrap gap-1.5 mt-auto pt-1">
                                        {item.tags.map((tag) => (
                                            <span
                                                key={tag}
                                                className="px-2 py-0.5 rounded-md bg-slate-100 text-[10px] font-semibold text-slate-600"
                                            >
                                                {tag}
                                            </span>
                                        ))}
                                    </div>

                                    <div className="flex items-center gap-2 pt-2.5 border-t border-slate-100">
                                        {item.kind === "VIDEO" ? (
                                            <>
                                                <button
                                                    type="button"
                                                    onClick={() => setActiveVideo(item)}
                                                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-orange-600 hover:bg-orange-700 text-xs font-bold text-white transition cursor-pointer"
                                                >
                                                    <PlayCircle size={14} /> Ver tutorial
                                                </button>
                                                <a
                                                    href={item.url}
                                                    target="_blank"
                                                    rel="noreferrer"
                                                    className="inline-flex items-center justify-center px-3 py-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 transition"
                                                    title="Abrir en YouTube"
                                                >
                                                    <ExternalLink size={14} />
                                                </a>
                                            </>
                                        ) : item.kind === "GUIA" ? (
                                            <>
                                                <button
                                                    type="button"
                                                    onClick={() => setActiveImage(item)}
                                                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-xs font-bold text-white transition cursor-pointer"
                                                >
                                                    <ImageIcon size={14} /> Ampliar guía
                                                </button>
                                                <a
                                                    href={item.url}
                                                    download
                                                    className="inline-flex items-center justify-center px-3 py-2 rounded-lg border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 text-xs font-semibold text-emerald-700 transition"
                                                    title="Descargar imagen"
                                                >
                                                    <Download size={14} />
                                                </a>
                                            </>
                                        ) : item.kind === "FICHA" ? (
                                            <>
                                                <a
                                                    href={item.url}
                                                    target="_blank"
                                                    rel="noreferrer"
                                                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-xs font-bold text-white transition"
                                                >
                                                    <ExternalLink size={14} /> Abrir Ficha PDF
                                                </a>
                                                <a
                                                    href={item.url}
                                                    download
                                                    className="inline-flex items-center justify-center px-3 py-2 rounded-lg border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 text-xs font-semibold text-emerald-700 transition"
                                                    title="Descargar PDF"
                                                >
                                                    <Download size={14} />
                                                </a>
                                            </>
                                        ) : (
                                            <>
                                                <a
                                                    href={item.url}
                                                    target="_blank"
                                                    rel="noreferrer"
                                                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-orange-600 hover:bg-orange-700 text-xs font-bold text-white transition"
                                                >
                                                    <ExternalLink size={14} /> Abrir Manual PDF
                                                </a>
                                                <a
                                                    href={item.url}
                                                    download
                                                    className="inline-flex items-center justify-center px-3 py-2 rounded-lg border border-orange-200 bg-orange-50 hover:bg-orange-100 text-xs font-semibold text-orange-700 transition"
                                                    title="Descargar PDF"
                                                >
                                                    <Download size={14} />
                                                </a>
                                            </>
                                        )}
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                )}
            </main>

            {/* Footer */}
            <footer className="border-t border-slate-200 bg-slate-50/70 mt-10">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
                    <span>
                        <strong className="text-orange-600">ATOMIC</strong> Ecuador · Centro Oficial de Manuales, Guías y Fichas Técnicas
                    </span>
                    <span className="text-emerald-700 font-semibold">Soporte y Documentación Verificada</span>
                </div>
            </footer>

            {/* Video Modal */}
            {activeVideo && activeVideo.youtubeId && (
                <div
                    className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4"
                    onClick={() => setActiveVideo(null)}
                >
                    <div
                        className="w-full max-w-4xl rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-2xl"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-slate-200 bg-white">
                            <h3 className="text-sm font-bold text-slate-900 truncate">{activeVideo.title}</h3>
                            <button
                                type="button"
                                onClick={() => setActiveVideo(null)}
                                className="p-1.5 rounded-lg hover:bg-orange-50 text-slate-500 hover:text-orange-600 cursor-pointer"
                            >
                                <X size={18} />
                            </button>
                        </div>
                        <div className="aspect-video w-full bg-black">
                            <iframe
                                src={`https://www.youtube.com/embed/${activeVideo.youtubeId}?autoplay=1&rel=0`}
                                title={activeVideo.title}
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                                className="w-full h-full border-0"
                            />
                        </div>
                    </div>
                </div>
            )}

            {/* Image Lightbox Modal */}
            {activeImage && (
                <div
                    className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4"
                    onClick={() => setActiveImage(null)}
                >
                    <div
                        className="w-full max-w-3xl max-h-[90vh] flex flex-col rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-2xl"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-slate-200 bg-white">
                            <h3 className="text-sm font-bold text-slate-900 truncate">{activeImage.title}</h3>
                            <div className="flex items-center gap-2">
                                <a
                                    href={activeImage.url}
                                    download
                                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-[11px] font-bold text-white"
                                >
                                    <Download size={13} /> Descargar
                                </a>
                                <button
                                    type="button"
                                    onClick={() => setActiveImage(null)}
                                    className="p-1.5 rounded-lg hover:bg-orange-50 text-slate-500 hover:text-orange-600 cursor-pointer"
                                >
                                    <X size={18} />
                                </button>
                            </div>
                        </div>
                        <div className="overflow-auto p-4 bg-slate-50 flex items-center justify-center">
                            <img src={activeImage.url} alt={activeImage.title} className="max-w-full h-auto rounded-lg shadow-sm" />
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
