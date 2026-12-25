"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { X, CheckCircle2, Loader2, Check, ExternalLink } from "lucide-react";
import { SALES_ATTENTION_CHECKLIST, SALES_ROUTES } from "@/lib/checklists/definitions";

export default function ChatChecklistModal({
    open,
    conversationId,
    contactName,
    onClose,
    onProgressChange,
}: {
    open: boolean;
    conversationId: string | null;
    contactName?: string;
    onClose: () => void;
    onProgressChange?: (done: number, total: number) => void;
}) {
    const [items, setItems] = useState<Record<string, boolean>>({});
    const [route, setRoute] = useState("");
    const [loading, setLoading] = useState(false);
    const [saveState, setSaveState] = useState<"idle" | "saving" | "saved" | "error">("idle");

    useEffect(() => {
        if (!open || !conversationId) return;
        let cancelled = false;
        setLoading(true);
        setSaveState("idle");

        fetch(`/api/whatsapp/client-checklist?conversationId=${encodeURIComponent(conversationId)}`)
            .then((r) => r.json())
            .then((data) => {
                if (cancelled) return;
                const loaded = data?.items || {};
                setItems(loaded);
                setRoute(data?.route || "");
                const done = SALES_ATTENTION_CHECKLIST.filter((q) => loaded[q.id]).length;
                onProgressChange?.(done, SALES_ATTENTION_CHECKLIST.length);
            })
            .catch(() => {
                if (!cancelled) {
                    setItems({});
                    setRoute("");
                }
            })
            .finally(() => {
                if (!cancelled) setLoading(false);
            });

        return () => {
            cancelled = true;
        };
    }, [open, conversationId]);

    const saveNow = async (nextItems: Record<string, boolean>, nextRoute: string) => {
        if (!conversationId) return;
        setSaveState("saving");
        try {
            const res = await fetch("/api/whatsapp/client-checklist", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ conversationId, items: nextItems, route: nextRoute }),
            });
            if (!res.ok) throw new Error("failed");
            setSaveState("saved");
        } catch {
            setSaveState("error");
        }
    };

    const toggleItem = (id: string) => {
        const next = { ...items, [id]: !items[id] };
        setItems(next);
        const done = SALES_ATTENTION_CHECKLIST.filter((q) => next[q.id]).length;
        onProgressChange?.(done, SALES_ATTENTION_CHECKLIST.length);
        saveNow(next, route);
    };

    const pickRoute = (id: string) => {
        const nextRoute = route === id ? "" : id;
        setRoute(nextRoute);
        saveNow(items, nextRoute);
    };

    if (!open || !conversationId) return null;

    const total = SALES_ATTENTION_CHECKLIST.length;
    const done = SALES_ATTENTION_CHECKLIST.filter((q) => items[q.id]).length;
    const pct = Math.round((done / total) * 100);
    const activeRouteObj = SALES_ROUTES.find((r) => r.id === route);
    const phases = Array.from(new Set(SALES_ATTENTION_CHECKLIST.map((i) => i.phase)));

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 backdrop-blur-sm p-3"
            onClick={onClose}
        >
            <div
                className="w-full max-w-xl max-h-[90vh] flex flex-col bg-[#0f172a] border border-emerald-500/35 rounded-2xl shadow-2xl overflow-hidden text-slate-100"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="flex items-center justify-between px-4 py-3 bg-[#0d1f26] border-b border-slate-700/70">
                    <div className="flex items-center gap-2.5 min-w-0">
                        <div className="w-8 h-8 rounded-lg bg-emerald-500/20 border border-emerald-400/35 flex items-center justify-center text-emerald-300 shrink-0">
                            <CheckCircle2 size={16} />
                        </div>
                        <div className="min-w-0">
                            <h3 className="text-sm font-bold truncate">Checklist de Atención</h3>
                            <p className="text-[11px] text-slate-400 truncate">{contactName || "Chat activo"} · {done}/{total} ({pct}%)</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                        <span
                            className={`text-[10.5px] font-semibold px-2 py-0.5 rounded-full flex items-center gap-1 border ${
                                saveState === "saving"
                                    ? "bg-amber-500/15 border-amber-400/30 text-amber-300"
                                    : saveState === "error"
                                    ? "bg-rose-500/15 border-rose-400/30 text-rose-300"
                                    : "bg-emerald-500/15 border-emerald-400/30 text-emerald-300"
                            }`}
                        >
                            {saveState === "saving" ? <Loader2 size={10} className="animate-spin" /> : <Check size={10} />}
                            {saveState === "saving" ? "Guardando..." : saveState === "error" ? "Error" : "Auto ✓"}
                        </span>
                        <button
                            type="button"
                            onClick={onClose}
                            className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white flex items-center justify-center cursor-pointer"
                            title="Cerrar"
                        >
                            <X size={16} />
                        </button>
                    </div>
                </div>

                {/* Progress + Route selector */}
                <div className="px-4 pt-3 pb-2 border-b border-slate-800 bg-[#0b1323] space-y-2.5">
                    <div>
                        <div className="flex justify-between text-[11px] font-bold mb-1">
                            <span className="text-slate-300">Progreso de calidad del chat</span>
                            <span className={pct >= 80 ? "text-emerald-400" : pct >= 50 ? "text-amber-300" : "text-rose-400"}>
                                {done} / {total} ({pct}%)
                            </span>
                        </div>
                        <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
                            <div
                                className="h-full bg-gradient-to-r from-sky-500 to-emerald-400 transition-all duration-200"
                                style={{ width: `${pct}%` }}
                            />
                        </div>
                    </div>

                    <div>
                        <p className="text-[10px] font-bold uppercase tracking-wide text-slate-400 mb-1.5">¿Qué camino aplica con este cliente?</p>
                        <div className="flex flex-wrap gap-1.5">
                            {SALES_ROUTES.map((r) => (
                                <button
                                    key={r.id}
                                    type="button"
                                    onClick={() => pickRoute(r.id)}
                                    className={`text-[10.5px] font-bold px-2.5 py-1 rounded-full border transition-colors cursor-pointer ${
                                        route === r.id
                                            ? "bg-sky-500/25 border-sky-400 text-sky-200"
                                            : "bg-slate-900 border-slate-700 text-slate-400 hover:text-slate-200"
                                    }`}
                                >
                                    {r.label}
                                </button>
                            ))}
                        </div>
                        {activeRouteObj && (
                            <p className="mt-1.5 text-[11px] text-sky-200/90 bg-sky-500/10 border border-sky-500/25 rounded-lg px-2.5 py-1.5">
                                <strong>Ruta activa ({activeRouteObj.label}):</strong> {activeRouteObj.summary}
                            </p>
                        )}
                    </div>
                </div>

                {/* Checklist body */}
                <div className="p-3 overflow-y-auto space-y-3 flex-1">
                    {loading ? (
                        <div className="py-10 flex items-center justify-center gap-2 text-slate-400 text-xs">
                            <Loader2 size={15} className="animate-spin" /> Cargando checklist...
                        </div>
                    ) : (
                        phases.map((phase) => (
                            <div key={phase} className="space-y-1.5">
                                <div className="text-[10px] font-extrabold uppercase tracking-wider text-sky-400 px-1">{phase}</div>
                                {SALES_ATTENTION_CHECKLIST.filter((i) => i.phase === phase).map((item) => {
                                    const checked = Boolean(items[item.id]);
                                    return (
                                        <label
                                            key={item.id}
                                            className={`flex items-start gap-2.5 p-2.5 rounded-xl border cursor-pointer transition-colors ${
                                                checked
                                                    ? "bg-emerald-500/10 border-emerald-500/40"
                                                    : "bg-slate-900/70 border-slate-700/70 hover:border-sky-500/50"
                                            }`}
                                        >
                                            <input
                                                type="checkbox"
                                                checked={checked}
                                                onChange={() => toggleItem(item.id)}
                                                className="mt-0.5 w-4 h-4 accent-emerald-500 shrink-0 cursor-pointer"
                                            />
                                            <div className="min-w-0 flex-1">
                                                <div className={`text-[12px] font-semibold leading-snug ${checked ? "text-emerald-200 line-through decoration-emerald-500/60" : "text-slate-100"}`}>
                                                    {item.title}
                                                    {item.critical && !checked && (
                                                        <span className="ml-1.5 text-[9px] font-extrabold uppercase bg-amber-500/20 text-amber-300 border border-amber-400/30 px-1.5 py-0.5 rounded">
                                                            Clave
                                                        </span>
                                                    )}
                                                </div>
                                                <div className="text-[10.5px] text-slate-400 mt-0.5 leading-snug">{item.hint}</div>
                                            </div>
                                        </label>
                                    );
                                })}
                            </div>
                        ))
                    )}
                </div>

                {/* Footer link */}
                <div className="px-4 py-2.5 border-t border-slate-800 bg-[#0b1323] flex items-center justify-between text-[11px]">
                    <span className="text-slate-400">Guardado automático por chat</span>
                    <Link
                        href="/checklist"
                        target="_blank"
                        className="text-sky-300 hover:text-sky-200 font-semibold inline-flex items-center gap-1"
                    >
                        Abrir vista completa /checklist <ExternalLink size={11} />
                    </Link>
                </div>
            </div>
        </div>
    );
}
