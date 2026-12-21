"use client"

import { useState } from "react"
import {
    FileText,
    Download,
    ExternalLink,
    ShieldCheck,
    Wrench,
    Building2,
    Share2,
    CheckCircle2,
    Copy,
    Printer,
} from "lucide-react"

interface DocSpec {
    id: "informe" | "garantia" | "propuesta"
    code: string
    badge: string
    title: string
    shortTitle: string
    subtitle: string
    pages: string
    pdfUrl: string
    htmlUrl: string
    pdfName: string
    highlights: string[]
}

const DOCS: DocSpec[] = [
    {
        id: "informe",
        code: "IT-MANTA-ENT-2026-1221",
        badge: "Documento 1 de 3",
        title: "Informe Técnico de Entrega Operativa y Pruebas",
        shortTitle: "1. Informe Técnico",
        subtitle: "Obra civil (40 cm), 3 ductos independientes, breaker BARRERAS, 100 tags RFID, protocolo manual y 8 fotografías reales.",
        pages: "4 páginas",
        pdfUrl: "/documentos/manta/01_INFORME_TECNICO_ENTREGA_MANTA_2026.pdf",
        htmlUrl: "/documentos/manta/01_INFORME_TECNICO_ENTREGA_MANTA_2026.html",
        pdfName: "01_INFORME_TECNICO_ENTREGA_MANTA_2026.pdf",
        highlights: [
            "Dados 40 cm + drenaje en bases de tótem desmontable",
            "3 ductos separados + breaker auxiliar independiente BARRERAS",
            "Terminales ZKTeco offline con 100 tags (+50 pendientes de fábrica)",
        ],
    },
    {
        id: "garantia",
        code: "GAR-MANTA-2026-0056",
        badge: "Documento 2 de 3",
        title: "Documento de Garantía Técnica y Coberturas",
        shortTitle: "2. Garantía y Coberturas",
        subtitle: "Vigencia de 2 años en equipos, 1 año de soporte + preventivo a los 6 meses, exclusiones en Manta y paso a paso.",
        pages: "2 páginas",
        pdfUrl: "/documentos/manta/02_GARANTIA_Y_COBERTURAS_MANTA_2026.pdf",
        htmlUrl: "/documentos/manta/02_GARANTIA_Y_COBERTURAS_MANTA_2026.html",
        pdfName: "02_GARANTIA_Y_COBERTURAS_MANTA_2026.pdf",
        highlights: [
            "Hardware 2 años | Soporte + preventivo 6 meses en Año 1",
            "Exclusiones: red eléctrica edificio, inundaciones y terceros",
            "Chequeo rápido de 4 puntos y SLA (< 4 h remoto / 48–72 h visita)",
        ],
    },
    {
        id: "propuesta",
        code: "PROP-MANTA-SERVICIOS-2026",
        badge: "Documento 3 de 3",
        title: "Propuesta de Trabajos, Albañilería y Veeduría",
        shortTitle: "3. Propuesta de Trabajos",
        subtitle: "Cierre inmediato TMIT-00056, albañilería profesional (muros y tapas), veeduría delegada en sitio y expansión IP/UHF.",
        pages: "2 páginas",
        pdfUrl: "/documentos/manta/03_PROPUESTA_TRABAJOS_MANTA_2026.pdf",
        htmlUrl: "/documentos/manta/03_PROPUESTA_TRABAJOS_MANTA_2026.html",
        pdfName: "03_PROPUESTA_TRABAJOS_MANTA_2026.pdf",
        highlights: [
            "Albañilería profesional: muros rotos, enlucidos y tapas de camión",
            "Veedores delegados / recepción formal de obra para inmobiliaria",
            "Conectividad IP (App/Videoportero), UHF, UPS y alianza operativa",
        ],
    },
]

const OFFICIAL_URL = "https://atomiccotizador.shop/informes/manta-domum-2026"

export default function MantaDomumClient() {
    const [activeId, setActiveId] = useState<"informe" | "garantia" | "propuesta">("informe")
    const [viewMode, setViewMode] = useState<"html" | "pdf">("html")
    const [toast, setToast] = useState<string | null>(null)

    const current = DOCS.find((d) => d.id === activeId) || DOCS[0]

    const notify = (msg: string) => {
        setToast(msg)
        setTimeout(() => setToast(null), 3200)
    }

    const handleCopyLink = () => {
        navigator.clipboard
            .writeText(OFFICIAL_URL)
            .then(() => notify("Enlace oficial copiado al portapapeles"))
            .catch(() => notify(OFFICIAL_URL))
    }

    const handleDownload = (url: string, filename: string) => {
        const a = document.createElement("a")
        a.href = url
        a.download = filename
        document.body.appendChild(a)
        a.click()
        document.body.removeChild(a)
    }

    const handleDownloadAll = () => {
        notify("Descargando los 3 documentos PDF oficiales...")
        DOCS.forEach((doc, idx) => {
            setTimeout(() => handleDownload(doc.pdfUrl, doc.pdfName), idx * 550)
        })
    }

    return (
        <div className="min-h-screen bg-slate-50 text-slate-900">
            <style
                dangerouslySetInnerHTML={{
                    __html: `
                .fixed.bottom-28,
                .fixed.bottom-8,
                [title="Abrir Guía de ATOMIC"],
                [title*="Guía"] {
                    display: none !important;
                    visibility: hidden !important;
                    opacity: 0 !important;
                    pointer-events: none !important;
                }
            `,
                }}
            />

            {toast && (
                <div className="fixed top-20 right-4 z-50 bg-slate-900 text-white text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-xl shadow-lg border border-slate-700 flex items-center gap-2">
                    <CheckCircle2 size={16} className="text-emerald-400 shrink-0" />
                    <span>{toast}</span>
                </div>
            )}

            <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-[#0D2B4E] flex items-center justify-center text-white font-black text-sm shadow-sm">
                            AE
                        </div>
                        <div>
                            <span className="font-extrabold text-slate-950 text-sm sm:text-base tracking-tight block">
                                ATOMIC <span className="text-[#1565C0]">ELECTRONICS / SYSTEMS</span>
                            </span>
                            <span className="text-[10px] sm:text-[11px] text-slate-500 font-mono uppercase tracking-wider block -mt-0.5">
                                Expediente Oficial Manta &bull; TMIT-00056
                            </span>
                        </div>
                    </div>

                    <div className="flex items-center gap-2">
                        <button
                            onClick={handleCopyLink}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-200 transition-colors cursor-pointer"
                        >
                            <Copy size={13} className="text-[#1565C0]" />
                            <span className="hidden sm:inline">Copiar Link Oficial</span>
                            <span className="sm:hidden">Link</span>
                        </button>
                        <button
                            onClick={handleDownloadAll}
                            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold bg-[#1565C0] hover:bg-[#0D2B4E] text-white shadow-xs transition-colors cursor-pointer"
                        >
                            <Download size={13} />
                            <span>Descargar 3 PDFs</span>
                        </button>
                    </div>
                </div>
            </header>

            <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
                {/* Cabecera Ejecutiva */}
                <section className="rounded-2xl bg-gradient-to-br from-[#0A1E38] via-[#0D2B4E] to-[#1565C0] text-white p-6 sm:p-8 shadow-md">
                    <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-sky-200 mb-3">
                        <span className="px-2.5 py-1 rounded-full bg-white/15 border border-white/25 font-bold text-white">
                            Proyecto Manta &bull; DOMUM CONSTRUCCIONES CIA. LTDA.
                        </span>
                        <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 border border-emerald-300/40 text-emerald-100 font-semibold">
                            RUC 1792917387001 &bull; Ref. TMIT-00056
                        </span>
                    </div>
                    <h1 className="text-xl sm:text-3xl font-black tracking-tight leading-snug mb-2">
                        Entrega Técnica, Garantía y Propuesta de Servicios — Manta
                    </h1>
                    <p className="text-xs sm:text-sm text-blue-100 max-w-4xl leading-relaxed">
                        Portal oficial unificado para revisión directa en línea o descarga en PDF de los tres documentos emitidos por ATOMIC Electronics / Systems:
                        Informe Técnico Operativo, Documento de Garantía y Coberturas, y Propuesta de Trabajos, Albañilería Profesional y Veeduría Delegada.
                    </p>
                    <div className="mt-4 pt-4 border-t border-white/15 flex flex-wrap items-center justify-between gap-3 text-xs text-sky-100">
                        <span className="flex items-center gap-1.5 font-mono">
                            <Share2 size={14} /> {OFFICIAL_URL}
                        </span>
                        <span>Emitido por: <strong className="text-white">Ing. Juan Pablo Guzmán</strong> &mdash; Diciembre 2026</span>
                    </div>
                </section>

                {/* Tarjetas de los 3 Documentos */}
                <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {DOCS.map((doc) => {
                        const isActive = doc.id === activeId
                        const Icon = doc.id === "informe" ? FileText : doc.id === "garantia" ? ShieldCheck : doc.id === "propuesta" ? Building2 : Wrench
                        return (
                            <div
                                key={doc.id}
                                onClick={() => setActiveId(doc.id)}
                                className={`rounded-2xl p-5 border transition-all cursor-pointer flex flex-col justify-between ${
                                    isActive
                                        ? "bg-white border-[#1565C0] ring-2 ring-[#1565C0]/20 shadow-md"
                                        : "bg-white border-slate-200 hover:border-slate-300 shadow-2xs"
                                }`}
                            >
                                <div>
                                    <div className="flex items-center justify-between gap-2 mb-2.5">
                                        <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-blue-50 text-[#1565C0] border border-blue-200">
                                            {doc.badge}
                                        </span>
                                        <span className="text-[11px] font-mono text-slate-500">{doc.pages}</span>
                                    </div>
                                    <div className="flex items-start gap-2.5 mb-2">
                                        <div className={`p-2 rounded-xl shrink-0 ${isActive ? "bg-[#1565C0] text-white" : "bg-slate-100 text-[#0D2B4E]"}`}>
                                            <Icon size={18} />
                                        </div>
                                        <h2 className="font-extrabold text-sm sm:text-base text-slate-950 leading-snug">
                                            {doc.title}
                                        </h2>
                                    </div>
                                    <p className="text-xs text-slate-600 leading-relaxed mb-3">{doc.subtitle}</p>
                                    <ul className="space-y-1 mb-4">
                                        {doc.highlights.map((h, i) => (
                                            <li key={i} className="text-[11px] text-slate-700 flex items-start gap-1.5">
                                                <span className="text-[#1565C0] font-bold">&bull;</span>
                                                <span>{h}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center gap-2">
                                    <a
                                        href={doc.pdfUrl}
                                        target="_blank"
                                        rel="noreferrer"
                                        onClick={(e) => e.stopPropagation()}
                                        className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold bg-[#0D2B4E] hover:bg-[#1565C0] text-white transition-colors"
                                    >
                                        <Download size={13} />
                                        <span>PDF Directo</span>
                                    </a>
                                    <a
                                        href={doc.htmlUrl}
                                        target="_blank"
                                        rel="noreferrer"
                                        onClick={(e) => e.stopPropagation()}
                                        className="inline-flex items-center justify-center gap-1 px-3 py-2 rounded-xl text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-200 transition-colors"
                                    >
                                        <ExternalLink size={13} />
                                        <span>Móvil</span>
                                    </a>
                                </div>
                            </div>
                        )
                    })}
                </section>

                {/* Visor Interactivo */}
                <section className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                    <div className="px-4 sm:px-6 py-3.5 bg-slate-100 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
                        <div className="flex flex-wrap items-center gap-1.5">
                            {DOCS.map((doc) => (
                                <button
                                    key={doc.id}
                                    onClick={() => setActiveId(doc.id)}
                                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                                        doc.id === activeId
                                            ? "bg-[#0D2B4E] text-white"
                                            : "bg-white text-slate-700 hover:bg-slate-200 border border-slate-200"
                                    }`}
                                >
                                    {doc.shortTitle}
                                </button>
                            ))}
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                            <div className="inline-flex rounded-lg bg-white border border-slate-200 p-0.5 text-xs">
                                <button
                                    onClick={() => setViewMode("html")}
                                    className={`px-2.5 py-1 rounded-md font-semibold cursor-pointer ${
                                        viewMode === "html" ? "bg-[#1565C0] text-white" : "text-slate-600"
                                    }`}
                                >
                                    Vista Web / Celular
                                </button>
                                <button
                                    onClick={() => setViewMode("pdf")}
                                    className={`px-2.5 py-1 rounded-md font-semibold cursor-pointer ${
                                        viewMode === "pdf" ? "bg-[#1565C0] text-white" : "text-slate-600"
                                    }`}
                                >
                                    Visor PDF
                                </button>
                            </div>
                            <a
                                href={current.pdfUrl}
                                download={current.pdfName}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white"
                            >
                                <Printer size={13} />
                                <span>Guardar PDF ({current.pages})</span>
                            </a>
                        </div>
                    </div>

                    <div className="w-full bg-slate-200">
                        <iframe
                            key={`${current.id}-${viewMode}`}
                            src={viewMode === "html" ? current.htmlUrl : current.pdfUrl}
                            title={current.title}
                            className="w-full h-[78vh] min-h-[560px] bg-white border-0"
                        />
                    </div>
                </section>
            </main>
        </div>
    )
}
