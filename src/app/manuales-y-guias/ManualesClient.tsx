"use client";

import React, { useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
    BookOpen,
    Image as ImageIcon,
    PlayCircle,
    Search,
    Download,
    ExternalLink,
    X,
    ArrowLeft,
    ChevronLeft,
    ChevronRight,
    Layers,
    Maximize2,
} from "lucide-react";

type ResourceKind = "MANUAL" | "GUIA" | "VIDEO";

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
];

const KIND_TABS: { key: "ALL" | ResourceKind; label: string }[] = [
    { key: "ALL", label: "Todos" },
    { key: "MANUAL", label: "Manuales" },
    { key: "GUIA", label: "Guías Visuales" },
    { key: "VIDEO", label: "Videos Tutoriales" },
];

export default function ManualesClient() {
    const [tab, setTab] = useState<"ALL" | ResourceKind>("ALL");
    const [query, setQuery] = useState("");
    const [activeIndex, setActiveIndex] = useState(0);
    const [lightboxItem, setLightboxItem] = useState<DocResource | null>(null);
    const stripRefs = useRef<Record<string, HTMLButtonElement | null>>({});
    const galleryTopRef = useRef<HTMLElement | null>(null);

    const activeItem = RESOURCES[activeIndex] || RESOURCES[0];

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
        }),
        []
    );

    const selectByIndex = (idx: number, scrollTop = false) => {
        const wrapped = (idx + RESOURCES.length) % RESOURCES.length;
        setActiveIndex(wrapped);
        const item = RESOURCES[wrapped];
        const btn = stripRefs.current[item.id];
        if (btn) {
            btn.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
        }
        if (scrollTop && galleryTopRef.current) {
            galleryTopRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
        }
    };

    const selectById = (id: string, scrollTop = true) => {
        const idx = RESOURCES.findIndex((r) => r.id === id);
        if (idx >= 0) selectByIndex(idx, scrollTop);
    };

    const badgeStyle = (kind: ResourceKind) => {
        if (kind === "GUIA") return "bg-emerald-50 text-emerald-700 border-emerald-200";
        return "bg-orange-50 text-orange-700 border-orange-200";
    };

    const kindIcon = (kind: ResourceKind) => {
        if (kind === "MANUAL") return <BookOpen size={14} />;
        if (kind === "GUIA") return <ImageIcon size={14} />;
        return <PlayCircle size={14} />;
    };

    return (
        <div className="min-h-screen bg-white text-slate-900">
            {/* Top accent bar: tomate + verde */}
            <div className="h-1.5 w-full bg-gradient-to-r from-orange-500 via-orange-600 to-emerald-500" />

            {/* Header */}
            <header className="border-b border-slate-200 bg-white/95 backdrop-blur sticky top-0 z-20">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3.5 flex items-center justify-between gap-4 flex-wrap">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-orange-50 border border-orange-200 flex items-center justify-center text-orange-600">
                            <Layers size={20} />
                        </div>
                        <div>
                            <div className="text-[11px] font-bold uppercase tracking-widest text-orange-600">
                                ATOMIC Ecuador · Centro Documental
                            </div>
                            <h1 className="text-base sm:text-xl font-extrabold tracking-tight text-slate-900">
                                Repositorio de Manuales, Guías y Tutoriales
                            </h1>
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        <Link
                            href="/web"
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 text-xs font-semibold text-emerald-700 transition"
                        >
                            <ArrowLeft size={14} /> Portal Web
                        </Link>
                    </div>
                </div>
            </header>

            <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-8">
                {/* === 1. GALERÍA TIPO WHATSAPP (VENTANA DESTACADA + FLECHAS) === */}
                <section
                    ref={galleryTopRef}
                    className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden scroll-mt-20"
                >
                    {/* Top gallery bar */}
                    <div className="px-4 py-3 border-b border-slate-100 bg-gradient-to-r from-orange-50/70 via-white to-emerald-50/70 flex items-center justify-between gap-3 flex-wrap">
                        <div className="flex items-center gap-2.5 min-w-0">
                            <span
                                className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md border text-[10.5px] font-bold uppercase tracking-wide shrink-0 ${badgeStyle(
                                    activeItem.kind
                                )}`}
                            >
                                {kindIcon(activeItem.kind)} {activeItem.kind}
                            </span>
                            <h2 className="text-sm sm:text-base font-extrabold text-slate-900 truncate">
                                {activeItem.title}
                            </h2>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                            <span className="text-xs font-bold text-slate-500">
                                {activeIndex + 1} / {RESOURCES.length}
                            </span>
                            <button
                                type="button"
                                onClick={() => setLightboxItem(activeItem)}
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 cursor-pointer"
                                title="Ver en pantalla completa"
                            >
                                <Maximize2 size={13} />
                            </button>
                            <a
                                href={activeItem.url}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-orange-600 hover:bg-orange-700 text-xs font-bold text-white transition"
                            >
                                <ExternalLink size={13} /> Abrir
                            </a>
                            {activeItem.kind !== "VIDEO" && (
                                <a
                                    href={activeItem.url}
                                    download
                                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-xs font-bold text-white transition"
                                >
                                    <Download size={13} /> Descargar
                                </a>
                            )}
                        </div>
                    </div>

                    {/* Featured stage with left/right arrows */}
                    <div className="relative bg-slate-50 flex items-center justify-center min-h-[300px] sm:min-h-[420px]">
                        <button
                            type="button"
                            onClick={() => selectByIndex(activeIndex - 1)}
                            aria-label="Anterior"
                            className="absolute left-3 z-10 w-10 h-10 rounded-full bg-white/95 hover:bg-orange-600 text-slate-700 hover:text-white border border-slate-200 shadow-md flex items-center justify-center transition cursor-pointer"
                        >
                            <ChevronLeft size={22} />
                        </button>

                        <div className="w-full max-w-4xl mx-auto px-12 py-4">
                            {activeItem.kind === "VIDEO" && activeItem.youtubeId ? (
                                <div className="aspect-video w-full rounded-xl overflow-hidden shadow-md bg-black border border-slate-200">
                                    <iframe
                                        key={activeItem.youtubeId}
                                        src={`https://www.youtube.com/embed/${activeItem.youtubeId}?rel=0`}
                                        title={activeItem.title}
                                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                        allowFullScreen
                                        className="w-full h-full border-0"
                                    />
                                </div>
                            ) : activeItem.kind === "GUIA" ? (
                                <div className="flex flex-col items-center gap-2">
                                    <img
                                        src={activeItem.url}
                                        alt={activeItem.title}
                                        onClick={() => setLightboxItem(activeItem)}
                                        className="max-h-[420px] w-auto rounded-xl border border-slate-200 shadow-md cursor-zoom-in bg-white"
                                    />
                                </div>
                            ) : (
                                <div className="w-full h-[420px] rounded-xl overflow-hidden border border-slate-200 shadow-md bg-white">
                                    <iframe
                                        key={activeItem.id}
                                        src={`${activeItem.url}#view=FitH`}
                                        title={activeItem.title}
                                        className="w-full h-full border-0"
                                    />
                                </div>
                            )}
                            <p className="mt-3 text-center text-xs sm:text-sm text-slate-600 max-w-2xl mx-auto">
                                {activeItem.description}
                            </p>
                        </div>

                        <button
                            type="button"
                            onClick={() => selectByIndex(activeIndex + 1)}
                            aria-label="Siguiente"
                            className="absolute right-3 z-10 w-10 h-10 rounded-full bg-white/95 hover:bg-orange-600 text-slate-700 hover:text-white border border-slate-200 shadow-md flex items-center justify-center transition cursor-pointer"
                        >
                            <ChevronRight size={22} />
                        </button>
                    </div>

                    {/* === 2. CARRUSEL HORIZONTAL DE LÍNEA (MINIATURAS DE TODO TIPO WHATSAPP) === */}
                    <div className="border-t border-slate-200 bg-white px-4 py-3">
                        <div className="flex items-center gap-2.5 overflow-x-auto pb-1.5 scroll-smooth">
                            {RESOURCES.map((item, idx) => {
                                const isActive = idx === activeIndex;
                                return (
                                    <button
                                        key={item.id}
                                        ref={(el) => {
                                            stripRefs.current[item.id] = el;
                                        }}
                                        type="button"
                                        onClick={() => selectByIndex(idx)}
                                        className={`group shrink-0 w-32 sm:w-36 rounded-xl border-2 overflow-hidden text-left transition cursor-pointer bg-white ${
                                            isActive
                                                ? item.kind === "GUIA"
                                                    ? "border-emerald-600 ring-2 ring-emerald-200 shadow-sm"
                                                    : "border-orange-600 ring-2 ring-orange-200 shadow-sm"
                                                : "border-slate-200 hover:border-orange-300 opacity-85 hover:opacity-100"
                                        }`}
                                    >
                                        <div className="relative h-16 w-full bg-slate-100 flex items-center justify-center overflow-hidden">
                                            {item.kind === "VIDEO" && item.youtubeId ? (
                                                <>
                                                    <img
                                                        src={`https://img.youtube.com/vi/${item.youtubeId}/mqdefault.jpg`}
                                                        alt={item.title}
                                                        className="w-full h-full object-cover"
                                                    />
                                                    <span className="absolute inset-0 bg-slate-900/25 flex items-center justify-center">
                                                        <PlayCircle size={22} className="text-white drop-shadow" />
                                                    </span>
                                                </>
                                            ) : item.kind === "GUIA" ? (
                                                <img
                                                    src={item.url}
                                                    alt={item.title}
                                                    className="w-full h-full object-cover object-top"
                                                />
                                            ) : (
                                                <div className="w-full h-full bg-gradient-to-br from-orange-50 to-orange-100 flex flex-col items-center justify-center text-orange-600 gap-0.5">
                                                    <BookOpen size={20} />
                                                    <span className="text-[9px] font-extrabold uppercase tracking-wider">PDF</span>
                                                </div>
                                            )}
                                        </div>
                                        <div className="px-2 py-1.5">
                                            <div className="text-[10px] font-bold text-slate-800 line-clamp-2 leading-tight">
                                                {item.title}
                                            </div>
                                        </div>
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                </section>

                {/* === 3. VISTA EN CUADRÍCULA COMPLETA (FILTROS + BUSCADOR) === */}
                <section className="space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="flex items-center gap-2 overflow-x-auto pb-1">
                            {KIND_TABS.map((t) => (
                                <button
                                    key={t.key}
                                    type="button"
                                    onClick={() => setTab(t.key)}
                                    className={`px-3.5 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap border transition cursor-pointer ${
                                        tab === t.key
                                            ? t.key === "GUIA"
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

                    {filtered.length === 0 ? (
                        <div className="rounded-xl border border-slate-200 bg-slate-50 p-10 text-center text-sm text-slate-500">
                            No se encontraron manuales, guías ni videos con ese filtro.
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                            {filtered.map((item) => (
                                <article
                                    key={item.id}
                                    className={`flex flex-col rounded-2xl border bg-white hover:shadow-md transition overflow-hidden ${
                                        item.id === activeItem.id
                                            ? item.kind === "GUIA"
                                                ? "border-emerald-500 ring-1 ring-emerald-200"
                                                : "border-orange-500 ring-1 ring-orange-200"
                                            : "border-slate-200 hover:border-orange-300"
                                    }`}
                                >
                                    {item.kind === "VIDEO" && item.youtubeId && (
                                        <button
                                            type="button"
                                            onClick={() => selectById(item.id, true)}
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
                                            onClick={() => selectById(item.id, true)}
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
                                            <h3 className="text-sm font-bold text-slate-900 leading-snug">{item.title}</h3>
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
                                            <button
                                                type="button"
                                                onClick={() => selectById(item.id, true)}
                                                className={`flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold text-white transition cursor-pointer ${
                                                    item.kind === "GUIA"
                                                        ? "bg-emerald-600 hover:bg-emerald-700"
                                                        : "bg-orange-600 hover:bg-orange-700"
                                                }`}
                                            >
                                                {kindIcon(item.kind)}{" "}
                                                {item.kind === "VIDEO"
                                                    ? "Ver en galería"
                                                    : item.kind === "GUIA"
                                                    ? "Ver guía"
                                                    : "Ver manual"}
                                            </button>
                                            {item.kind === "VIDEO" ? (
                                                <a
                                                    href={item.url}
                                                    target="_blank"
                                                    rel="noreferrer"
                                                    className="inline-flex items-center justify-center px-3 py-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 transition"
                                                    title="Abrir en YouTube"
                                                >
                                                    <ExternalLink size={14} />
                                                </a>
                                            ) : (
                                                <a
                                                    href={item.url}
                                                    download
                                                    className={`inline-flex items-center justify-center px-3 py-2 rounded-lg border text-xs font-semibold transition ${
                                                        item.kind === "GUIA"
                                                            ? "border-emerald-200 bg-emerald-50 hover:bg-emerald-100 text-emerald-700"
                                                            : "border-orange-200 bg-orange-50 hover:bg-orange-100 text-orange-700"
                                                    }`}
                                                    title="Descargar"
                                                >
                                                    <Download size={14} />
                                                </a>
                                            )}
                                        </div>
                                    </div>
                                </article>
                            ))}
                        </div>
                    )}
                </section>
            </main>

            {/* Footer */}
            <footer className="border-t border-slate-200 bg-slate-50/70 mt-10">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
                    <span>
                        <strong className="text-orange-600">ATOMIC</strong> Ecuador · Centro Oficial de Manuales, Guías y Tutoriales
                    </span>
                    <span className="text-emerald-700 font-semibold">Soporte y Documentación Oficial</span>
                </div>
            </footer>

            {/* Fullscreen Lightbox (Image / Video / PDF) */}
            {lightboxItem && (
                <div
                    className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-4"
                    onClick={() => setLightboxItem(null)}
                >
                    <div
                        className="w-full max-w-5xl h-[88vh] flex flex-col rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-2xl"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-slate-200 bg-white">
                            <h3 className="text-sm font-bold text-slate-900 truncate">{lightboxItem.title}</h3>
                            <div className="flex items-center gap-2 shrink-0">
                                {lightboxItem.kind !== "VIDEO" && (
                                    <a
                                        href={lightboxItem.url}
                                        download
                                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-[11px] font-bold text-white"
                                    >
                                        <Download size={13} /> Descargar
                                    </a>
                                )}
                                <button
                                    type="button"
                                    onClick={() => setLightboxItem(null)}
                                    className="p-1.5 rounded-lg hover:bg-orange-50 text-slate-500 hover:text-orange-600 cursor-pointer"
                                >
                                    <X size={18} />
                                </button>
                            </div>
                        </div>
                        <div className="flex-1 overflow-auto bg-slate-50 flex items-center justify-center p-3">
                            {lightboxItem.kind === "VIDEO" && lightboxItem.youtubeId ? (
                                <iframe
                                    src={`https://www.youtube.com/embed/${lightboxItem.youtubeId}?autoplay=1&rel=0`}
                                    title={lightboxItem.title}
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                    allowFullScreen
                                    className="w-full h-full rounded-lg border-0 bg-black"
                                />
                            ) : lightboxItem.kind === "GUIA" ? (
                                <img
                                    src={lightboxItem.url}
                                    alt={lightboxItem.title}
                                    className="max-w-full max-h-full object-contain rounded-lg shadow-sm"
                                />
                            ) : (
                                <iframe
                                    src={`${lightboxItem.url}#view=FitH`}
                                    title={lightboxItem.title}
                                    className="w-full h-full rounded-lg border-0 bg-white"
                                />
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
