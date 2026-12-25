"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle2, Copy, RotateCcw, Send, ArrowRight, Loader2, Check } from "lucide-react";
import { SALES_ATTENTION_CHECKLIST, SALES_ROUTES } from "@/lib/checklists/definitions";

const LS_KEY = "atomic_sales_checklist_v2";

export default function ChecklistVentasPage() {
    const [items, setItems] = useState<Record<string, boolean>>({});
    const [route, setRoute] = useState("");
    const [advisorName, setAdvisorName] = useState("");
    const [clientRef, setClientRef] = useState("");
    const [phone, setPhone] = useState("");
    const [toast, setToast] = useState("");
    const [savingRemote, setSavingRemote] = useState(false);
    const [remoteCode, setRemoteCode] = useState("");

    useEffect(() => {
        try {
            const raw = localStorage.getItem(LS_KEY);
            if (raw) {
                const parsed = JSON.parse(raw);
                setItems(parsed.items || {});
                setRoute(parsed.route || "");
                setAdvisorName(parsed.advisorName || "");
                setClientRef(parsed.clientRef || "");
                setPhone(parsed.phone || "");
            }
        } catch {
            // ignore
        }
    }, []);

    useEffect(() => {
        try {
            localStorage.setItem(LS_KEY, JSON.stringify({ items, route, advisorName, clientRef, phone }));
        } catch {
            // ignore
        }
    }, [items, route, advisorName, clientRef, phone]);

    const showToast = (msg: string) => {
        setToast(msg);
        setTimeout(() => setToast(""), 2600);
    };

    const total = SALES_ATTENTION_CHECKLIST.length;
    const done = SALES_ATTENTION_CHECKLIST.filter((i) => items[i.id]).length;
    const pct = Math.round((done / total) * 100);
    const activeRoute = SALES_ROUTES.find((r) => r.id === route);
    const phases = Array.from(new Set(SALES_ATTENTION_CHECKLIST.map((i) => i.phase)));

    const copySummary = () => {
        const missing = SALES_ATTENTION_CHECKLIST.filter((i) => !items[i.id]).map((i) => `• ${i.phase}: ${i.title}`);
        const txt = `*CHECKLIST DE ATENCIÓN — VENTAS ATOMIC*\nAsesor: ${advisorName || "Sin nombre"}\nCliente/Lead: ${clientRef || "General"}\nRuta: ${activeRoute?.label || "No definida"}\nCumplimiento: *${done}/${total} (${pct}%)*\n` +
            (missing.length ? `\n*Pendientes:*\n${missing.join("\n")}` : "\n✅ Flujo completo al 100%.");
        navigator.clipboard?.writeText(txt).then(() => showToast("Resumen copiado para WhatsApp"));
    };

    const sendToAdmin = async () => {
        if (!advisorName.trim()) {
            alert("Ingresa tu nombre de asesor antes de registrar el checklist en Resultados.");
            return;
        }
        setSavingRemote(true);
        try {
            const res = await fetch("/api/atomic-evaluations", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    type: "VENDOR_CHECKLIST",
                    name: advisorName.trim(),
                    phone: phone.trim(),
                    roleOrCity: clientRef.trim() || activeRoute?.label || "Atención comercial",
                    score: done,
                    maxScore: total,
                    verdict: pct >= 85 ? "CALIDAD ÓPTIMA" : pct >= 60 ? "REFUERZO" : "INCOMPLETO",
                    details: {
                        route: activeRoute?.label || "Sin seleccionar",
                        clientRef: clientRef.trim(),
                        checkedTitles: SALES_ATTENTION_CHECKLIST.filter((i) => items[i.id]).map((i) => i.title),
                        pendingTitles: SALES_ATTENTION_CHECKLIST.filter((i) => !items[i.id]).map((i) => i.title),
                    },
                }),
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data?.error || "error");
            setRemoteCode(data.code || "OK");
            showToast(`Registrado (${data.code})`);
        } catch {
            showToast("No se pudo enviar al servidor");
        } finally {
            setSavingRemote(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#070b14] text-slate-100 px-3 py-6 sm:px-6">
            <div className="max-w-4xl mx-auto space-y-4">
                <div className="rounded-2xl border border-sky-500/35 bg-gradient-to-br from-[#0f172a] via-[#111c33] to-[#0a2239] p-5 sm:p-6 shadow-xl">
                    <div className="inline-flex items-center gap-2 text-[10.5px] font-extrabold uppercase tracking-wider text-sky-300 bg-sky-500/15 border border-sky-400/30 rounded-full px-3 py-1 mb-2.5">
                        <CheckCircle2 size={12} /> ATOMIC Ecuador · Operación Comercial Diaria
                    </div>
                    <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight">Checklist de Atención al Cliente — Ventas</h1>
                    <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-2xl">
                        Guía operativa hiper-completa y resumida con <strong>guardado automático</strong>. Visualiza al instante qué camino tomar con cada lead y qué paso falta antes de cotizar o cerrar.
                    </p>
                    <div className="flex flex-wrap gap-2 mt-3 text-[11px]">
                        <a href="/calidad-comercial.html" className="px-3 py-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 border border-slate-600/50 text-sky-300 font-semibold inline-flex items-center gap-1">
                            Evaluación & Examen 25 Preg. <ArrowRight size={12} />
                        </a>
                        <Link href="/checklist-tecnicos" className="px-3 py-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 border border-slate-600/50 text-emerald-300 font-semibold inline-flex items-center gap-1">
                            Checklist Técnicos <ArrowRight size={12} />
                        </Link>
                    </div>
                </div>

                {/* Meta + auto-save pill */}
                <div className="rounded-2xl border border-slate-700/70 bg-[#0f172a] p-4 space-y-3">
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                        <span className="text-xs font-bold text-slate-200">Datos de la atención (auto-guardado local)</span>
                        <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 inline-flex items-center gap-1">
                            <Check size={11} /> Guardado automático
                        </span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
                        <input value={advisorName} onChange={(e) => setAdvisorName(e.target.value)} placeholder="Nombre del asesor *" className="bg-[#09101f] border border-slate-700 rounded-lg px-3 py-2 focus:outline-none focus:border-sky-400" />
                        <input value={clientRef} onChange={(e) => setClientRef(e.target.value)} placeholder="Cliente / Lead / Ticket" className="bg-[#09101f] border border-slate-700 rounded-lg px-3 py-2 focus:outline-none focus:border-sky-400" />
                        <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="WhatsApp asesor o cliente" className="bg-[#09101f] border border-slate-700 rounded-lg px-3 py-2 focus:outline-none focus:border-sky-400" />
                    </div>

                    <div>
                        <div className="flex justify-between text-xs font-bold mb-1">
                            <span className="text-slate-300">Progreso de calidad</span>
                            <span className={pct >= 85 ? "text-emerald-400" : pct >= 60 ? "text-amber-300" : "text-rose-400"}>
                                {done} / {total} ({pct}%)
                            </span>
                        </div>
                        <div className="h-2.5 rounded-full bg-slate-800 overflow-hidden">
                            <div className="h-full bg-gradient-to-r from-sky-500 to-emerald-400 transition-all duration-200" style={{ width: `${pct}%` }} />
                        </div>
                    </div>

                    {/* Visual Route Picker */}
                    <div>
                        <p className="text-[10.5px] font-extrabold uppercase tracking-wider text-slate-400 mb-1.5">Selecciona el camino del cliente</p>
                        <div className="flex flex-wrap gap-1.5">
                            {SALES_ROUTES.map((r) => (
                                <button
                                    key={r.id}
                                    type="button"
                                    onClick={() => setRoute(route === r.id ? "" : r.id)}
                                    className={`text-xs font-bold px-3 py-1.5 rounded-full border transition-colors cursor-pointer ${
                                        route === r.id
                                            ? "bg-sky-500/25 border-sky-400 text-sky-200"
                                            : "bg-slate-900 border-slate-700 text-slate-400 hover:text-white"
                                    }`}
                                >
                                    {r.label}
                                </button>
                            ))}
                        </div>
                        {activeRoute && (
                            <div className="mt-2 text-xs text-sky-100 bg-sky-500/10 border border-sky-400/30 rounded-xl px-3 py-2">
                                <strong>Camino {activeRoute.label}:</strong> {activeRoute.summary}
                            </div>
                        )}
                    </div>
                </div>

                {/* Phases */}
                <div className="space-y-3">
                    {phases.map((phase) => (
                        <div key={phase} className="rounded-2xl border border-slate-700/70 bg-[#0f172a] p-4 space-y-2">
                            <h2 className="text-xs font-extrabold uppercase tracking-wider text-sky-400">{phase}</h2>
                            <div className="space-y-2">
                                {SALES_ATTENTION_CHECKLIST.filter((i) => i.phase === phase).map((item) => {
                                    const checked = Boolean(items[item.id]);
                                    return (
                                        <label
                                            key={item.id}
                                            className={`flex items-start gap-3 p-3 rounded-xl border cursor-pointer transition-colors ${
                                                checked
                                                    ? "bg-emerald-500/10 border-emerald-500/40"
                                                    : "bg-[#162033] border-slate-700/60 hover:border-sky-400/50"
                                            }`}
                                        >
                                            <input
                                                type="checkbox"
                                                checked={checked}
                                                onChange={() => setItems((prev) => ({ ...prev, [item.id]: !prev[item.id] }))}
                                                className="mt-0.5 w-4 h-4 accent-emerald-500 shrink-0 cursor-pointer"
                                            />
                                            <div className="flex-1 min-w-0">
                                                <div className={`text-[13px] font-semibold ${checked ? "text-emerald-200 line-through decoration-emerald-500/60" : "text-slate-100"}`}>
                                                    {item.title}
                                                    {item.critical && !checked && (
                                                        <span className="ml-2 text-[9.5px] font-extrabold uppercase bg-amber-500/20 text-amber-300 border border-amber-400/30 px-1.5 py-0.5 rounded">
                                                            Clave
                                                        </span>
                                                    )}
                                                </div>
                                                <div className="text-[11.5px] text-slate-400 mt-0.5">{item.hint}</div>
                                            </div>
                                        </label>
                                    );
                                })}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Actions */}
                <div className="flex flex-wrap gap-2.5 pb-10">
                    <button onClick={sendToAdmin} disabled={savingRemote} className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-60 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer">
                        {savingRemote ? <Loader2 size={14} className="animate-spin" /> : <Send size={14} />}
                        Registrar Checklist en Administración
                    </button>
                    <button onClick={copySummary} className="px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer">
                        <Copy size={14} /> Copiar para WhatsApp
                    </button>
                    <button onClick={() => { setItems({}); setRoute(""); setRemoteCode(""); }} className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-600/50 text-slate-200 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer">
                        <RotateCcw size={14} /> Reiniciar
                    </button>
                    {remoteCode && (
                        <span className="self-center text-xs font-mono bg-emerald-500/15 border border-emerald-400/40 text-emerald-300 px-3 py-1.5 rounded-lg">
                            Registrado: {remoteCode}
                        </span>
                    )}
                </div>
            </div>

            {toast && (
                <div className="fixed bottom-5 left-1/2 -translate-x-1/2 bg-emerald-500 text-slate-950 font-extrabold text-xs px-4 py-2 rounded-full shadow-2xl z-50">
                    {toast}
                </div>
            )}
        </div>
    );
}
