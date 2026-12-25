"use client";

import { useEffect, useRef, useState } from "react";
import { X, Loader2, Check, User, MapPin, ShieldCheck } from "lucide-react";

interface ClientCardData {
    name: string;
    cedula: string;
    email: string;
    city: string;
    address: string;
    category: string;
    requirement: string;
    status: string;
    nextStep: string;
    nextFollowUpDate: string;
    mapsUrl: string;
    appliesRetention: "NO" | "SI" | "POR_VALIDAR";
    affiliatedAtomic: "NO" | "SI";
    notes: string;
    updatedByName?: string;
    updatedAt?: string;
}

const EMPTY_CARD: ClientCardData = {
    name: "",
    cedula: "",
    email: "",
    city: "",
    address: "",
    category: "GENERAL",
    requirement: "",
    status: "PROSPECTO",
    nextStep: "",
    nextFollowUpDate: "",
    mapsUrl: "",
    appliesRetention: "POR_VALIDAR",
    affiliatedAtomic: "NO",
    notes: "",
};

const CATEGORIES = [
    "GENERAL",
    "BARRERAS VEHICULARES",
    "PORTEROS / BIOMÉTRICOS",
    "CÁMARAS CCTV / WI-FI",
    "ANKER / ENERGÍA",
    "LÍNEA HOGAR",
    "CONSOLAS / RETAIL",
    "ERP / SOFTWARE",
    "TÉCNICO AFILIADO",
];

const STATUSES = [
    "PROSPECTO",
    "CALIFICADO",
    "COTIZADO",
    "VISITA AGENDADA",
    "NEGOCIACIÓN",
    "CERRADO / GANADO",
    "SEGUIMIENTO ENERO",
    "PERDIDO",
];

export default function ClientCardModal({
    open,
    conversationId,
    fallbackName,
    phone,
    onClose,
}: {
    open: boolean;
    conversationId: string | null;
    fallbackName?: string;
    phone?: string;
    onClose: () => void;
}) {
    const [card, setCard] = useState<ClientCardData>(EMPTY_CARD);
    const [loading, setLoading] = useState(false);
    const [saveState, setSaveState] = useState<"idle" | "saving" | "saved" | "error">("idle");
    const [lastSavedTime, setLastSavedTime] = useState("");
    const dirtyRef = useRef(false);
    const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    const latestCardRef = useRef<ClientCardData>(EMPTY_CARD);

    const persistCard = async (convId: string, data: ClientCardData) => {
        setSaveState("saving");
        try {
            const res = await fetch("/api/whatsapp/client-card", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ conversationId: convId, card: data }),
            });
            if (!res.ok) throw new Error("save_failed");
            dirtyRef.current = false;
            setSaveState("saved");
            const now = new Date();
            setLastSavedTime(
                `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`
            );
        } catch {
            setSaveState("error");
        }
    };

    useEffect(() => {
        if (!open || !conversationId) return;
        let cancelled = false;
        setLoading(true);
        setSaveState("idle");
        dirtyRef.current = false;

        fetch(`/api/whatsapp/client-card?conversationId=${encodeURIComponent(conversationId)}`)
            .then((r) => r.json())
            .then((data) => {
                if (cancelled) return;
                const loaded: ClientCardData = {
                    ...EMPTY_CARD,
                    ...(data?.card || {}),
                    name: data?.card?.name || fallbackName || "",
                };
                setCard(loaded);
                latestCardRef.current = loaded;
                if (data?.card?.updatedAt) {
                    const d = new Date(data.card.updatedAt);
                    if (!Number.isNaN(d.getTime())) {
                        setLastSavedTime(
                            `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`
                        );
                    }
                }
            })
            .catch(() => {
                if (!cancelled) {
                    const fallback = { ...EMPTY_CARD, name: fallbackName || "" };
                    setCard(fallback);
                    latestCardRef.current = fallback;
                }
            })
            .finally(() => {
                if (!cancelled) setLoading(false);
            });

        return () => {
            cancelled = true;
            if (timerRef.current) clearTimeout(timerRef.current);
        };
    }, [open, conversationId, fallbackName]);

    const updateField = <K extends keyof ClientCardData>(key: K, value: ClientCardData[K]) => {
        setCard((prev) => {
            const next = { ...prev, [key]: value };
            latestCardRef.current = next;
            return next;
        });
        dirtyRef.current = true;
        setSaveState("saving");
        if (timerRef.current) clearTimeout(timerRef.current);
        if (conversationId) {
            timerRef.current = setTimeout(() => {
                persistCard(conversationId, latestCardRef.current);
            }, 500);
        }
    };

    const handleClose = async () => {
        if (timerRef.current) {
            clearTimeout(timerRef.current);
            timerRef.current = null;
        }
        if (dirtyRef.current && conversationId) {
            await persistCard(conversationId, latestCardRef.current);
        }
        onClose();
    };

    if (!open || !conversationId) return null;

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 backdrop-blur-sm p-3"
            onClick={handleClose}
        >
            <div
                className="w-full max-w-2xl max-h-[90vh] flex flex-col bg-[#0f172a] border border-slate-700/80 rounded-2xl shadow-2xl overflow-hidden text-slate-100"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header */}
                <div className="flex items-center justify-between px-4 py-3 bg-[#111c33] border-b border-slate-700/70">
                    <div className="flex items-center gap-2.5 min-w-0">
                        <div className="w-8 h-8 rounded-lg bg-sky-500/20 border border-sky-400/30 flex items-center justify-center text-sky-300 shrink-0">
                            <User size={16} />
                        </div>
                        <div className="min-w-0">
                            <h3 className="text-sm font-bold truncate">Ficha del Cliente</h3>
                            <p className="text-[11px] text-slate-400 truncate font-mono">{phone || "WhatsApp CRM"}</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-2.5 shrink-0">
                        <span
                            className={`text-[10.5px] font-semibold px-2.5 py-1 rounded-full flex items-center gap-1 border ${
                                saveState === "saving"
                                    ? "bg-amber-500/15 border-amber-400/30 text-amber-300"
                                    : saveState === "error"
                                    ? "bg-rose-500/15 border-rose-400/30 text-rose-300"
                                    : "bg-emerald-500/15 border-emerald-400/30 text-emerald-300"
                            }`}
                        >
                            {saveState === "saving" ? (
                                <>
                                    <Loader2 size={11} className="animate-spin" /> Guardando...
                                </>
                            ) : saveState === "error" ? (
                                "Error al guardar"
                            ) : (
                                <>
                                    <Check size={11} /> Guardado auto{lastSavedTime ? ` · ${lastSavedTime}` : ""}
                                </>
                            )}
                        </span>
                        <button
                            type="button"
                            onClick={handleClose}
                            className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white flex items-center justify-center cursor-pointer transition-colors"
                            title="Cerrar (todo queda guardado automáticamente)"
                        >
                            <X size={16} />
                        </button>
                    </div>
                </div>

                {/* Body */}
                <div className="p-4 overflow-y-auto space-y-3 text-xs">
                    {loading ? (
                        <div className="py-12 flex items-center justify-center gap-2 text-slate-400">
                            <Loader2 size={16} className="animate-spin" /> Cargando ficha...
                        </div>
                    ) : (
                        <>
                            <p className="text-[11px] text-sky-200/85 bg-sky-500/10 border border-sky-400/20 rounded-lg px-3 py-2">
                                Todo se <strong>guarda automáticamente mientras escribes</strong> (sin botón Guardar). Cierra con la <strong>X</strong>. Tip: si faltan datos, pídelos directo para <strong>afiliarlo a ATOMIC y darle mejores precios</strong>.
                            </p>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                                <div>
                                    <label className="block text-[10.5px] font-bold uppercase tracking-wide text-slate-400 mb-1">Nombre / Razón Social</label>
                                    <input
                                        value={card.name}
                                        onChange={(e) => updateField("name", e.target.value)}
                                        placeholder="Ej. Conjunto Los Álamos / Ing. Pérez"
                                        className="w-full bg-[#09101f] border border-slate-700 rounded-lg px-2.5 py-2 text-slate-100 focus:outline-none focus:border-sky-400"
                                    />
                                </div>
                                <div>
                                    <label className="block text-[10.5px] font-bold uppercase tracking-wide text-slate-400 mb-1">CI / RUC</label>
                                    <input
                                        value={card.cedula}
                                        onChange={(e) => updateField("cedula", e.target.value)}
                                        placeholder="Ej. 1715433034001"
                                        className="w-full bg-[#09101f] border border-slate-700 rounded-lg px-2.5 py-2 font-mono text-slate-100 focus:outline-none focus:border-sky-400"
                                    />
                                </div>
                                <div>
                                    <label className="block text-[10.5px] font-bold uppercase tracking-wide text-slate-400 mb-1">Correo Electrónico</label>
                                    <input
                                        type="email"
                                        value={card.email}
                                        onChange={(e) => updateField("email", e.target.value)}
                                        placeholder="cliente@empresa.com"
                                        className="w-full bg-[#09101f] border border-slate-700 rounded-lg px-2.5 py-2 text-slate-100 focus:outline-none focus:border-sky-400"
                                    />
                                </div>
                                <div>
                                    <label className="block text-[10.5px] font-bold uppercase tracking-wide text-slate-400 mb-1">Ciudad / Cantón</label>
                                    <input
                                        value={card.city}
                                        onChange={(e) => updateField("city", e.target.value)}
                                        placeholder="Ej. Quito Norte / Manta / Cuenca"
                                        className="w-full bg-[#09101f] border border-slate-700 rounded-lg px-2.5 py-2 text-slate-100 focus:outline-none focus:border-sky-400"
                                    />
                                </div>
                                <div>
                                    <label className="block text-[10.5px] font-bold uppercase tracking-wide text-slate-400 mb-1">Sector / Dirección</label>
                                    <input
                                        value={card.address}
                                        onChange={(e) => updateField("address", e.target.value)}
                                        placeholder="Ej. Carcelén, Calle principal..."
                                        className="w-full bg-[#09101f] border border-slate-700 rounded-lg px-2.5 py-2 text-slate-100 focus:outline-none focus:border-sky-400"
                                    />
                                </div>
                                <div>
                                    <label className="flex items-center gap-1 text-[10.5px] font-bold uppercase tracking-wide text-slate-400 mb-1">
                                        <MapPin size={10} /> Link / Pin Maps
                                    </label>
                                    <input
                                        value={card.mapsUrl}
                                        onChange={(e) => updateField("mapsUrl", e.target.value)}
                                        placeholder="https://maps.google.com/..."
                                        className="w-full bg-[#09101f] border border-slate-700 rounded-lg px-2.5 py-2 text-slate-100 focus:outline-none focus:border-sky-400"
                                    />
                                </div>
                                <div>
                                    <label className="block text-[10.5px] font-bold uppercase tracking-wide text-slate-400 mb-1">Línea / Categoría</label>
                                    <select
                                        value={card.category}
                                        onChange={(e) => updateField("category", e.target.value)}
                                        className="w-full bg-[#09101f] border border-slate-700 rounded-lg px-2.5 py-2 text-slate-100 focus:outline-none focus:border-sky-400"
                                    >
                                        {CATEGORIES.map((c) => (
                                            <option key={c} value={c}>{c}</option>
                                        ))}
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-[10.5px] font-bold uppercase tracking-wide text-slate-400 mb-1">Estado del Lead</label>
                                    <select
                                        value={card.status}
                                        onChange={(e) => updateField("status", e.target.value)}
                                        className="w-full bg-[#09101f] border border-slate-700 rounded-lg px-2.5 py-2 text-slate-100 focus:outline-none focus:border-sky-400"
                                    >
                                        {STATUSES.map((s) => (
                                            <option key={s} value={s}>{s}</option>
                                        ))}
                                    </select>
                                </div>
                                <div>
                                    <label className="flex items-center gap-1 text-[10.5px] font-bold uppercase tracking-wide text-slate-400 mb-1">
                                        <ShieldCheck size={10} /> ¿Aplica Retención SRI?
                                    </label>
                                    <select
                                        value={card.appliesRetention}
                                        onChange={(e) => updateField("appliesRetention", e.target.value as any)}
                                        className="w-full bg-[#09101f] border border-slate-700 rounded-lg px-2.5 py-2 text-slate-100 focus:outline-none focus:border-sky-400"
                                    >
                                        <option value="POR_VALIDAR">Por validar</option>
                                        <option value="NO">No aplica</option>
                                        <option value="SI">Sí aplica retención</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-[10.5px] font-bold uppercase tracking-wide text-slate-400 mb-1">¿Afiliado ATOMIC (Mejores Precios)?</label>
                                    <select
                                        value={card.affiliatedAtomic}
                                        onChange={(e) => updateField("affiliatedAtomic", e.target.value as any)}
                                        className="w-full bg-[#09101f] border border-slate-700 rounded-lg px-2.5 py-2 text-slate-100 focus:outline-none focus:border-sky-400"
                                    >
                                        <option value="NO">No aún (pedir datos para afiliar)</option>
                                        <option value="SI">Sí — afiliado</option>
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label className="block text-[10.5px] font-bold uppercase tracking-wide text-slate-400 mb-1">Requerimiento / Equipos / Contexto Técnico</label>
                                <textarea
                                    rows={2}
                                    value={card.requirement}
                                    onChange={(e) => updateField("requirement", e.target.value)}
                                    placeholder="Ej. 2 barreras brazo 4m + TAG + fotocelda, flujo alto..."
                                    className="w-full bg-[#09101f] border border-slate-700 rounded-lg px-2.5 py-2 text-slate-100 focus:outline-none focus:border-sky-400"
                                />
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                                <div className="sm:col-span-2">
                                    <label className="block text-[10.5px] font-bold uppercase tracking-wide text-slate-400 mb-1">Siguiente Paso Obligatorio</label>
                                    <input
                                        value={card.nextStep}
                                        onChange={(e) => updateField("nextStep", e.target.value)}
                                        placeholder="Ej. Confirmar lectura de reporte técnico y agendar visita..."
                                        className="w-full bg-[#09101f] border border-slate-700 rounded-lg px-2.5 py-2 text-slate-100 focus:outline-none focus:border-sky-400"
                                    />
                                </div>
                                <div>
                                    <label className="block text-[10.5px] font-bold uppercase tracking-wide text-slate-400 mb-1">Fecha Próx. Toque</label>
                                    <input
                                        type="date"
                                        style={{ colorScheme: "dark" }}
                                        value={card.nextFollowUpDate}
                                        onChange={(e) => updateField("nextFollowUpDate", e.target.value)}
                                        className="w-full bg-[#09101f] border border-slate-700 rounded-lg px-2.5 py-2 text-slate-100 focus:outline-none focus:border-sky-400"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-[10.5px] font-bold uppercase tracking-wide text-slate-400 mb-1">Notas Libres / Acuerdos / Objeciones</label>
                                <textarea
                                    rows={3}
                                    value={card.notes}
                                    onChange={(e) => updateField("notes", e.target.value)}
                                    placeholder="Anota todo lo relevante de llamadas, audios, presupuestos o tiempos del cliente..."
                                    className="w-full bg-[#09101f] border border-slate-700 rounded-lg px-2.5 py-2 text-slate-100 focus:outline-none focus:border-sky-400"
                                />
                            </div>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}
