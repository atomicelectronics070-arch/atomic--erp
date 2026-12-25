"use client";

import { useEffect, useState, useRef } from "react";
import {
    FolderOpen, Search, Plus, ExternalLink, Copy, Check, Trash2,
    FileText, Upload, X, Link2, Image as ImageIcon, Download
} from "lucide-react";

interface FichaItem {
    id: string;
    title: string;
    category: string;
    brand: string;
    sku: string;
    url: string;
    fileType: "PDF" | "HTML" | "LINK" | "IMG";
    summary: string;
    specs: string[];
    createdBy: string;
    createdAt: string;
}

const CATEGORIES = [
    "Todas",
    "Barreras Vehiculares",
    "Cámaras & Seguridad",
    "Porteros IP & Acceso",
    "Energía & Anker",
    "Maquinaria & Obras",
    "Protocolos & Garantías",
    "Otros",
];

export default function FichasClient({ isAdmin }: { isAdmin: boolean }) {
    const [items, setItems] = useState<FichaItem[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("Todas");
    const [copiedId, setCopiedId] = useState<string | null>(null);
    const [modalOpen, setModalOpen] = useState(false);
    const [uploading, setUploading] = useState(false);
    const [saving, setSaving] = useState(false);
    const fileRef = useRef<HTMLInputElement | null>(null);

    const [form, setForm] = useState({
        title: "",
        category: "Barreras Vehiculares",
        brand: "",
        sku: "",
        url: "",
        summary: "",
        specs: "",
    });

    const load = async () => {
        setLoading(true);
        try {
            const res = await fetch("/api/fichas-tecnicas");
            if (res.ok) {
                const data = await res.json();
                setItems(Array.isArray(data.items) ? data.items : []);
            }
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        load();
    }, []);

    const handleUploadFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;
        setUploading(true);
        try {
            const fd = new FormData();
            fd.append("file", file);
            const res = await fetch("/api/upload", { method: "POST", body: fd });
            const data = await res.json().catch(() => ({}));
            if (res.ok && data.url) {
                setForm((prev) => ({
                    ...prev,
                    url: data.url,
                    title: prev.title || file.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " "),
                }));
            } else {
                alert(data.error || "Error al subir archivo");
            }
        } finally {
            setUploading(false);
        }
    };

    const handleSave = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!form.title.trim() || !form.url.trim()) return;
        setSaving(true);
        try {
            const res = await fetch("/api/fichas-tecnicas", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(form),
            });
            const data = await res.json().catch(() => ({}));
            if (res.ok && data.item) {
                setItems((prev) => [data.item, ...prev]);
                setModalOpen(false);
                setForm({ title: "", category: "Barreras Vehiculares", brand: "", sku: "", url: "", summary: "", specs: "" });
            } else {
                alert(data.error || "No se pudo guardar la ficha");
            }
        } finally {
            setSaving(false);
        }
    };

    const handleDelete = async (id: string) => {
        if (!confirm("¿Eliminar esta ficha técnica del repositorio?")) return;
        const res = await fetch(`/api/fichas-tecnicas?id=${encodeURIComponent(id)}`, { method: "DELETE" });
        if (res.ok) setItems((prev) => prev.filter((x) => x.id !== id));
    };

    const handleCopyWhatsApp = async (item: FichaItem) => {
        const origin = typeof window !== "undefined" ? window.location.origin : "https://atomiccotizador.shop";
        const fullUrl = item.url.startsWith("http") ? item.url : `${origin}${item.url}`;
        const msg = `📄 *Ficha Técnica — ${item.title}*\n${item.brand ? `Marca: ${item.brand}` : ""}${item.sku ? ` · Ref: ${item.sku}` : ""}\n${item.summary ? `${item.summary}\n` : ""}Ver / descargar: ${fullUrl}`;
        await navigator.clipboard?.writeText(msg).catch(() => {});
        setCopiedId(item.id);
        setTimeout(() => setCopiedId(null), 2000);
    };

    const filtered = items.filter((item) => {
        const matchCat = category === "Todas" || item.category === category;
        const q = search.trim().toLowerCase();
        const matchQ =
            !q ||
            item.title.toLowerCase().includes(q) ||
            item.brand.toLowerCase().includes(q) ||
            item.sku.toLowerCase().includes(q) ||
            item.summary.toLowerCase().includes(q) ||
            item.specs.some((s) => s.toLowerCase().includes(q));
        return matchCat && matchQ;
    });

    return (
        <div className="w-full max-w-6xl mx-auto pb-28 space-y-5">
            {/* Header */}
            <div className="erp-card border rounded-2xl p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4 shadow-sm">
                <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-11 h-11 rounded-2xl flex items-center justify-center shrink-0" style={{ backgroundColor: "var(--theme-bg-subtle)", color: "var(--theme-primary)" }}>
                        <FolderOpen size={22} />
                    </div>
                    <div className="min-w-0">
                        <h1 className="text-lg sm:text-xl font-extrabold tracking-tight">Repositorio de Fichas Técnicas</h1>
                        <p className="text-xs erp-muted">
                            Centraliza PDFs, datasheets, manuales y garantías de ATOMIC listos para enviar por WhatsApp en 1 clic.
                        </p>
                    </div>
                </div>
                <button
                    type="button"
                    onClick={() => setModalOpen(true)}
                    style={{ background: "var(--theme-button-gradient, #008069)" }}
                    className="px-4 py-2.5 rounded-xl text-white text-xs font-bold inline-flex items-center gap-1.5 shadow-sm cursor-pointer"
                >
                    <Plus size={15} /> Nueva Ficha Técnica
                </button>
            </div>

            {/* Search & Category Filters */}
            <div className="erp-card border rounded-2xl p-4 space-y-3 shadow-sm">
                <div className="relative flex items-center">
                    <Search size={15} className="absolute left-3.5 erp-muted pointer-events-none" />
                    <input
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Buscar por modelo, marca, SKU, palabra clave..."
                        className="erp-input w-full border rounded-xl pl-10 pr-4 py-2.5 text-sm focus:outline-none"
                    />
                </div>
                <div className="flex gap-1.5 overflow-x-auto pb-0.5 scrollbar-none">
                    {CATEGORIES.map((cat) => {
                        const active = category === cat;
                        const cnt = cat === "Todas" ? items.length : items.filter((i) => i.category === cat).length;
                        return (
                            <button
                                key={cat}
                                type="button"
                                onClick={() => setCategory(cat)}
                                style={active ? { background: "var(--theme-button-gradient, #008069)", color: "#fff" } : undefined}
                                className={`shrink-0 px-3 py-1.5 rounded-full text-[11.5px] font-bold border cursor-pointer transition-colors ${
                                    active ? "border-transparent" : "erp-card-alt erp-muted"
                                }`}
                            >
                                {cat} ({cnt})
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* Grid */}
            {loading ? (
                <div className="erp-card border rounded-2xl p-10 text-center text-xs erp-muted">Cargando repositorio...</div>
            ) : filtered.length === 0 ? (
                <div className="erp-card border rounded-2xl p-10 text-center text-sm erp-muted">
                    No se encontraron fichas técnicas con ese filtro.
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {filtered.map((item) => (
                        <div key={item.id} className="erp-card border rounded-2xl p-4 flex flex-col justify-between gap-3 shadow-sm">
                            <div className="space-y-2.5">
                                <div className="flex items-start justify-between gap-2">
                                    <span className="text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full" style={{ backgroundColor: "var(--theme-bg-subtle)", color: "var(--theme-primary)" }}>
                                        {item.category}
                                    </span>
                                    <span className="text-[10px] font-mono erp-muted flex items-center gap-1 shrink-0">
                                        {item.fileType === "PDF" ? <FileText size={11} /> : item.fileType === "IMG" ? <ImageIcon size={11} /> : <Link2 size={11} />}
                                        {item.fileType}
                                    </span>
                                </div>

                                <div>
                                    <h3 className="text-sm font-extrabold leading-snug">{item.title}</h3>
                                    <p className="text-[11px] font-mono erp-muted mt-0.5">
                                        {item.brand}{item.sku ? ` · ${item.sku}` : ""}
                                    </p>
                                </div>

                                {item.summary && (
                                    <p className="text-xs erp-muted leading-relaxed line-clamp-3">{item.summary}</p>
                                )}

                                {item.specs.length > 0 && (
                                    <div className="flex flex-wrap gap-1">
                                        {item.specs.map((sp) => (
                                            <span key={sp} className="erp-card-alt border px-2 py-0.5 rounded text-[10px] font-medium erp-muted">
                                                {sp}
                                            </span>
                                        ))}
                                    </div>
                                )}
                            </div>

                            <div className="border-t pt-3 flex items-center gap-1.5" style={{ borderColor: "var(--erp-border)" }}>
                                <a
                                    href={item.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    style={{ background: "var(--theme-button-gradient, #008069)" }}
                                    className="flex-1 py-2 px-3 rounded-xl text-white text-[11px] font-bold inline-flex items-center justify-center gap-1"
                                >
                                    <ExternalLink size={12} /> Abrir
                                </a>
                                <button
                                    type="button"
                                    onClick={() => handleCopyWhatsApp(item)}
                                    className="py-2 px-2.5 rounded-xl border erp-card-alt text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer"
                                    title="Copiar texto + enlace para enviar por WhatsApp"
                                >
                                    {copiedId === item.id ? <Check size={12} className="text-emerald-500" /> : <Copy size={12} />}
                                    {copiedId === item.id ? "Copiado" : "WA"}
                                </button>
                                <a
                                    href={item.url}
                                    download
                                    className="p-2 rounded-xl border erp-card-alt erp-muted hover:opacity-100"
                                    title="Descargar"
                                >
                                    <Download size={13} />
                                </a>
                                {isAdmin && (
                                    <button
                                        type="button"
                                        onClick={() => handleDelete(item.id)}
                                        className="p-2 rounded-xl border border-rose-500/30 text-rose-400 hover:bg-rose-500/10 cursor-pointer"
                                        title="Eliminar"
                                    >
                                        <Trash2 size={13} />
                                    </button>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Add Modal */}
            {modalOpen && (
                <div className="fixed inset-0 z-[90] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
                    <form onSubmit={handleSave} className="erp-card border rounded-2xl max-w-lg w-full p-5 space-y-3 shadow-2xl max-h-[90vh] overflow-y-auto">
                        <div className="flex items-center justify-between border-b pb-3" style={{ borderColor: "var(--erp-border)" }}>
                            <h2 className="text-base font-extrabold">Agregar Ficha Técnica</h2>
                            <button type="button" onClick={() => setModalOpen(false)} className="p-1 erp-muted cursor-pointer"><X size={18} /></button>
                        </div>

                        <div className="space-y-2.5 text-xs">
                            <div>
                                <label className="font-bold uppercase erp-muted text-[10px] block mb-1">Título *</label>
                                <input required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Ej. Datasheet Barrera Hikvision DS-TMG4B0 4m" className="erp-input w-full border rounded-xl px-3 py-2 text-sm" />
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                                <div>
                                    <label className="font-bold uppercase erp-muted text-[10px] block mb-1">Categoría</label>
                                    <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="erp-input w-full border rounded-xl px-3 py-2 text-xs font-semibold">
                                        {CATEGORIES.filter((c) => c !== "Todas").map((c) => <option key={c} value={c}>{c}</option>)}
                                    </select>
                                </div>
                                <div>
                                    <label className="font-bold uppercase erp-muted text-[10px] block mb-1">Marca</label>
                                    <input value={form.brand} onChange={(e) => setForm({ ...form, brand: e.target.value })} placeholder="DITEC, Hikvision, EZVIZ, Anker..." className="erp-input w-full border rounded-xl px-3 py-2 text-xs" />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                                <div>
                                    <label className="font-bold uppercase erp-muted text-[10px] block mb-1">SKU / Referencia</label>
                                    <input value={form.sku} onChange={(e) => setForm({ ...form, sku: e.target.value })} placeholder="Opcional" className="erp-input w-full border rounded-xl px-3 py-2 text-xs" />
                                </div>
                                <div>
                                    <label className="font-bold uppercase erp-muted text-[10px] block mb-1">Subir PDF / Imagen</label>
                                    <input ref={fileRef} type="file" accept=".pdf,image/*,.doc,.docx" hidden onChange={handleUploadFile} />
                                    <button type="button" onClick={() => fileRef.current?.click()} disabled={uploading} className="w-full py-2 px-3 rounded-xl border erp-card-alt font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer">
                                        <Upload size={13} /> {uploading ? "Subiendo..." : "Cargar archivo"}
                                    </button>
                                </div>
                            </div>

                            <div>
                                <label className="font-bold uppercase erp-muted text-[10px] block mb-1">URL del PDF / enlace fabricante *</label>
                                <input required value={form.url} onChange={(e) => setForm({ ...form, url: e.target.value })} placeholder="https://... o /uploads/..." className="erp-input w-full border rounded-xl px-3 py-2 text-xs" />
                            </div>

                            <div>
                                <label className="font-bold uppercase erp-muted text-[10px] block mb-1">Resumen corto</label>
                                <textarea value={form.summary} onChange={(e) => setForm({ ...form, summary: e.target.value })} rows={2} placeholder="Qué cubre esta ficha y para qué tipo de cliente sirve..." className="erp-input w-full border rounded-xl px-3 py-2 text-xs" />
                            </div>

                            <div>
                                <label className="font-bold uppercase erp-muted text-[10px] block mb-1">Etiquetas / Specs (separadas por coma)</label>
                                <input value={form.specs} onChange={(e) => setForm({ ...form, specs: e.target.value })} placeholder="Brazo 4m, 24V DC, IP54, Exterior" className="erp-input w-full border rounded-xl px-3 py-2 text-xs" />
                            </div>
                        </div>

                        <div className="flex justify-end gap-2 pt-2">
                            <button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2 rounded-xl border erp-card-alt text-xs font-bold cursor-pointer">Cancelar</button>
                            <button type="submit" disabled={saving || uploading} style={{ background: "var(--theme-button-gradient, #008069)" }} className="px-5 py-2 rounded-xl text-white text-xs font-bold disabled:opacity-40 cursor-pointer">
                                {saving ? "Guardando..." : "Guardar Ficha"}
                            </button>
                        </div>
                    </form>
                </div>
            )}
        </div>
    );
}
