"use client"

import { useState } from "react"
import {
    FileText,
    Download,
    ExternalLink,
    ShieldCheck,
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
    visible?: boolean
}

const ALL_DOCS: DocSpec[] = [
    {
        id: "informe",
        code: "IT-MANTA-ENT-2026-1221",
        badge: "Documento 1",
        title: "Informe Técnico de Entrega Operativa",
        shortTitle: "1. Informe Técnico",
        subtitle: "Registro técnico de bases estructurales, canalización independiente, breaker dedicado BARRERAS, pruebas con tags RFID, desbloqueo manual y respaldo fotográfico.",
        pages: "4 páginas",
        pdfUrl: "/documentos/manta/01_INFORME_TECNICO_ENTREGA_MANTA_2026.pdf",
        htmlUrl: "/documentos/manta/01_INFORME_TECNICO_ENTREGA_MANTA_2026.html",
        pdfName: "01_INFORME_TECNICO_ENTREGA_MANTA_2026.pdf",
        highlights: [
            "Dados de hormigón de 40 cm y bases con drenaje hídrico",
            "Tres ductos separados y breaker auxiliar independiente BARRERAS",
            "Lectores operativos offline con 100 tags (+50 pendientes de fábrica)",
        ],
        visible: true,
    },
    {
        id: "garantia",
        code: "GAR-MANTA-2026-0056",
        badge: "Documento 2",
        title: "Documento de Garantía y Coberturas",
        shortTitle: "2. Garantía y Coberturas",
        subtitle: "Condiciones de garantía de equipos (2 años), soporte y mantenimiento preventivo a los 6 meses (1 año), exclusiones de sitio y protocolo de atención.",
        pages: "2 páginas",
        pdfUrl: "/documentos/manta/02_GARANTIA_Y_COBERTURAS_MANTA_2026.pdf",
        htmlUrl: "/documentos/manta/02_GARANTIA_Y_COBERTURAS_MANTA_2026.html",
        pdfName: "02_GARANTIA_Y_COBERTURAS_MANTA_2026.pdf",
        highlights: [
            "Equipos DITEC/ZKTeco: 2 años | Soporte Año 1 + preventivo a los 6 meses",
            "Exclusiones: red eléctrica del edificio, inundaciones y terceros",
            "Verificación rápida de 4 pasos y tiempos de atención técnica",
        ],
        visible: true,
    },
    // Oculto temporalmente hasta habilitación expresa para el cliente:
    {
        id: "propuesta",
        code: "PROP-MANTA-SERVICIOS-2026",
        badge: "Documento 3",
        title: "Propuesta de Trabajos, Albañilería y Veeduría",
        shortTitle: "3. Propuesta de Trabajos",
        subtitle: "Cierre TMIT-00056, albañilería profesional (muros y tapas), veeduría delegada en sitio y expansión IP/UHF.",
        pages: "2 páginas",
        pdfUrl: "/documentos/manta/03_PROPUESTA_TRABAJOS_MANTA_2026.pdf",
        htmlUrl: "/documentos/manta/03_PROPUESTA_TRABAJOS_MANTA_2026.html",
        pdfName: "03_PROPUESTA_TRABAJOS_MANTA_2026.pdf",
        highlights: [
            "Albañilería profesional: muros rotos, enlucidos y tapas de camión",
            "Veedores delegados / recepción formal de obra para inmobiliaria",
            "Conectividad IP (App/Videoportero), UHF, UPS y alianza operativa",
        ],
        visible: false,
    },
]

const DOCS = ALL_DOCS.filter((d) => d.visible !== false)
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
            .then(() => notify("Enlace copiado al portapapeles"))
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
        notify(`Descargando los ${DOCS.length} documentos PDF...`)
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
                <div className="fixed top-20 right-4 z-50 bg-slate-900 text-white text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-lg shadow-lg border border-slate-700 flex items-center gap-2">
                    <CheckCircle2 size={16} className="text-emerald-400 shrink-0" />
                    <span>{toast}</span>
                </div>
            )}

            <header className="sticky top-0 z-40 bg-white border-b border-slate-200">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 h-15 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                        <div className="w-9 h-9 rounded-lg bg-[#0D2B4E] flex items-center justify-center text-white font-bold text-xs">
                            AT
                        </div>
                        <div>
                            <span className="font-bold text-slate-950 text-sm tracking-tight block">
                                ATOMIC &bull; Documentación Técnica
                            </span>
                            <span className="text-[11px] text-slate-500 block -mt-0.5">
                                Expediente Manta &bull; TMIT-00056
                            </span>
                        </div>
                    </div>

                    <div className="flex items-center gap-2">
                        <button
                            onClick={handleCopyLink}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 transition-colors cursor-pointer"
                        >
                            <Copy size={13} className="text-slate-600" />
                            <span className="hidden sm:inline">Copiar enlace</span>
                            <span className="sm:hidden">Enlace</span>
                        </button>
                        <button
                            onClick={handleDownloadAll}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#0D2B4E] hover:bg-[#1565C0] text-white transition-colors cursor-pointer"
                        >
                            <Download size={13} />
                            <span>Descargar PDFs</span>
                        </button>
                    </div>
                </div>
            </header>

            <main className="max-w-5xl mx-auto px-4 sm:px-6 py-6 space-y-5">
                {/* Cabecera sobria y objetiva */}
                <section className="rounded-xl bg-white border border-slate-200 p-5 sm:p-6 shadow-2xs">
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-slate-100 text-xs text-slate-600">
                        <span className="font-semibold text-[#0D2B4E]">
                            DOMUM CONSTRUCCIONES CIA. LTDA. &bull; RUC 1792917387001
                        </span>
                        <span className="font-mono text-slate-500">Ref. TMIT-00056 &bull; Manta</span>
                    </div>
                    <h1 className="text-xl sm:text-2xl font-bold text-slate-950 tracking-tight mb-1.5">
                        Centro de Documentos — Proyecto Acceso Vehicular Manta
                    </h1>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-3xl">
                        Repositorio oficial con el Informe Técnico de Entrega Operativa y el Documento de Garantía y Coberturas del sistema de control de acceso vehicular instalado en sitio. Puede consultar cada documento en pantalla o descargarlo en formato PDF.
                    </p>
                </section>

                {/* Tarjetas de los documentos visibles */}
                <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {DOCS.map((doc) => {
                        const isActive = doc.id === activeId
                        const Icon = doc.id === "informe" ? FileText : ShieldCheck
                        return (
                            <div
                                key={doc.id}
                                onClick={() => setActiveId(doc.id)}
                                className={`rounded-xl p-5 border transition-all cursor-pointer flex flex-col justify-between bg-white ${
                                    isActive
                                        ? "border-[#0D2B4E] ring-1 ring-[#0D2B4E] shadow-sm"
                                        : "border-slate-200 hover:border-slate-300"
                                }`}
                            >
                                <div>
                                    <div className="flex items-center justify-between gap-2 mb-2">
                                        <span className="text-[11px] font-semibold uppercase tracking-wide text-[#1565C0]">
                                            {doc.badge} &bull; {doc.code}
                                        </span>
                                        <span className="text-[11px] font-mono text-slate-500">{doc.pages}</span>
                                    </div>
                                    <div className="flex items-start gap-2.5 mb-2">
                                        <div className={`p-2 rounded-lg shrink-0 ${isActive ? "bg-[#0D2B4E] text-white" : "bg-slate-100 text-slate-700"}`}>
                                            <Icon size={17} />
                                        </div>
                                        <h2 className="font-bold text-base text-slate-950 leading-snug">
                                            {doc.title}
                                        </h2>
                                    </div>
                                    <p className="text-xs text-slate-600 leading-relaxed mb-3">{doc.subtitle}</p>
                                    <ul className="space-y-1 mb-4">
                                        {doc.highlights.map((h, i) => (
                                            <li key={i} className="text-xs text-slate-700 flex items-start gap-1.5">
                                                <span className="text-slate-400">&bull;</span>
                                                <span>{h}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="pt-3 border-t border-slate-100 flex items-center gap-2">
                                    <a
                                        href={doc.pdfUrl}
                                        target="_blank"
                                        rel="noreferrer"
                                        onClick={(e) => e.stopPropagation()}
                                        className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold bg-[#0D2B4E] hover:bg-[#1565C0] text-white transition-colors"
                                    >
                                        <Download size={13} />
                                        <span>Descargar PDF</span>
                                    </a>
                                    <a
                                        href={doc.htmlUrl}
                                        target="_blank"
                                        rel="noreferrer"
                                        onClick={(e) => e.stopPropagation()}
                                        className="inline-flex items-center justify-center gap-1 px-3 py-2 rounded-lg text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-200 transition-colors"
                                    >
                                        <ExternalLink size={13} />
                                        <span>Abrir versión móvil</span>
                                    </a>
                                </div>
                            </div>
                        )
                    })}
                </section>

                {/* Visor de Documentos */}
                <section className="bg-white rounded-xl border border-slate-200 shadow-2xs overflow-hidden">
                    <div className="px-4 py-3 bg-slate-100 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-1.5">
                            {DOCS.map((doc) => (
                                <button
                                    key={doc.id}
                                    onClick={() => setActiveId(doc.id)}
                                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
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
                                    className={`px-2.5 py-1 rounded-md font-medium cursor-pointer ${
                                        viewMode === "html" ? "bg-[#0D2B4E] text-white" : "text-slate-600"
                                    }`}
                                >
                                    Vista Web
                                </button>
                                <button
                                    onClick={() => setViewMode("pdf")}
                                    className={`px-2.5 py-1 rounded-md font-medium cursor-pointer ${
                                        viewMode === "pdf" ? "bg-[#0D2B4E] text-white" : "text-slate-600"
                                    }`}
                                >
                                    Vista PDF
                                </button>
                            </div>
                            <a
                                href={current.pdfUrl}
                                download={current.pdfName}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-800 hover:bg-slate-900 text-white"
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
                            className="w-full h-[78vh] min-h-[540px] bg-white border-0"
                        />
                    </div>
                </section>
            </main>
        </div>
    )
}
