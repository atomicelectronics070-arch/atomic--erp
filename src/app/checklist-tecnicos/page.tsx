"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Wrench, Copy, RotateCcw, Send, ArrowRight, Loader2, Check } from "lucide-react";
import { TECH_ECOSYSTEM_CHECKLIST } from "@/lib/checklists/definitions";

const LS_KEY = "atomic_tech_checklist_v1";

export default function ChecklistTecnicosPage() {
    const [items, setItems] = useState<Record<string, boolean>>({});
    const [techName, setTechName] = useState("");
    const [phone, setPhone] = useState("");
    const [orderRef, setOrderRef] = useState("");
    const [toast, setToast] = useState("");
    const [savingRemote, setSavingRemote] = useState(false);
    const [remoteCode, setRemoteCode] = useState("");

    useEffect(() => {
        try {
            const raw = localStorage.getItem(LS_KEY);
            if (raw) {
                const parsed = JSON.parse(raw);
                setItems(parsed.items || {});
                setTechName(parsed.techName || "");
                setPhone(parsed.phone || "");
                setOrderRef(parsed.orderRef || "");
            }
        } catch {
            // ignore
        }
    }, []);

    useEffect(() => {
        try {
            localStorage.setItem(LS_KEY, JSON.stringify({ items, techName, phone, orderRef }));
        } catch {
            // ignore
        }
    }, [items, techName, phone, orderRef]);

    const showToast = (msg: string) => {
        setToast(msg);
        setTimeout(() => setToast(""), 2600);
    };

    const total = TECH_ECOSYSTEM_CHECKLIST.length;
    const done = TECH_ECOSYSTEM_CHECKLIST.filter((i) => items[i.id]).length;
    const pct = Math.round((done / total) * 100);
    const phases = Array.from(new Set(TECH_ECOSYSTEM_CHECKLIST.map((i) => i.phase)));

    const copySummary = () => {
        const missing = TECH_ECOSYSTEM_CHECKLIST.filter((i) => !items[i.id]).map((i) => `• ${i.phase}: ${i.title}`);
        const txt = `*CHECKLIST RED DE TÉCNICOS ATOMIC*\nTécnico: ${techName || "Sin nombre"}\nOrden/Sitio: ${orderRef || "General"}\nCumplimiento: *${done}/${total} (${pct}%)*\n` +
            (missing.length ? `\n*Pendientes:*\n${missing.join("\n")}` : "\n✅ Protocolo SOP-TEC-001 completo al 100%.");
        navigator.clipboard?.writeText(txt).then(() => showToast("Checklist técnico copiado"));
    };

    const sendToAdmin = async () => {
        if (!techName.trim()) {
            alert("Ingresa tu nombre antes de registrar el checklist.");
            return;
        }
        setSavingRemote(true);
        try {
            const res = await fetch("/api/atomic-evaluations", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    type: "TECH_CHECKLIST",
                    name: techName.trim(),
                    phone: phone.trim(),
                    roleOrCity: orderRef.trim() || "Orden de campo",
                    score: done,
                    maxScore: total,
                    verdict: pct >= 90 ? "PAGO HABILITADO (SOP OK)" : pct >= 65 ? "INCOMPLETO — FALTAN EVIDENCIAS" : "NO CUMPLE PROTOCOLO",
                    details: {
                        orderRef: orderRef.trim(),
                        checkedTitles: TECH_ECOSYSTEM_CHECKLIST.filter((i) => items[i.id]).map((i) => i.title),
                        pendingTitles: TECH_ECOSYSTEM_CHECKLIST.filter((i) => !items[i.id]).map((i) => i.title),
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
                <div className="rounded-2xl border border-amber-500/35 bg-gradient-to-br from-[#0f172a] via-[#1c1a2e] to-[#0a2220] p-5 sm:p-6 shadow-xl">
                    <div className="inline-flex items-center gap-2 text-[10.5px] font-extrabold uppercase tracking-wider text-amber-300 bg-amber-500/15 border border-amber-400/30 rounded-full px-3 py-1 mb-2.5">
                        <Wrench size={12} /> ATOMIC Ecuador · Ecosistema Red de Técnicos
                    </div>
                    <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight">Checklist Paso a Paso — Técnicos Afiliados</h1>
                    <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-2xl">
                        Todo el estándar oficial desde el primer contacto hasta el pago en <strong>máx. 2 horas</strong>, factura SRI y garantía escrita de 3 meses. Guardado automático en tiempo real.
                    </p>
                    <div className="flex flex-wrap gap-2 mt-3 text-[11px]">
                        <Link href="/tecnicos/evaluacion" className="px-3.5 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold inline-flex items-center gap-1">
                            Llenar Formulario & Evaluación Oficial <ArrowRight size={12} />
                        </Link>
                        <Link href="/checklist" className="px-3 py-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 border border-slate-600/50 text-sky-300 font-semibold inline-flex items-center gap-1">
                            Ver Checklist Ventas <ArrowRight size={12} />
                        </Link>
                    </div>
                </div>

                {/* Meta */}
                <div className="rounded-2xl border border-slate-700/70 bg-[#0f172a] p-4 space-y-3">
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                        <span className="text-xs font-bold text-slate-200">Identificación de la orden (auto-guardado local)</span>
                        <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 inline-flex items-center gap-1">
                            <Check size={11} /> Guardado automático
                        </span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
                        <input value={techName} onChange={(e) => setTechName(e.target.value)} placeholder="Nombre del técnico *" className="bg-[#09101f] border border-slate-700 rounded-lg px-3 py-2 focus:outline-none focus:border-amber-400" />
                        <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="WhatsApp" className="bg-[#09101f] border border-slate-700 rounded-lg px-3 py-2 focus:outline-none focus:border-amber-400" />
                        <input value={orderRef} onChange={(e) => setOrderRef(e.target.value)} placeholder="Sitio / Cliente / Ciudad" className="bg-[#09101f] border border-slate-700 rounded-lg px-3 py-2 focus:outline-none focus:border-amber-400" />
                    </div>
                    <div>
                        <div className="flex justify-between text-xs font-bold mb-1">
                            <span className="text-slate-300">Cumplimiento del protocolo SOP-TEC-001</span>
                            <span className={pct >= 90 ? "text-emerald-400" : pct >= 65 ? "text-amber-300" : "text-rose-400"}>
                                {done} / {total} ({pct}%)
                            </span>
                        </div>
                        <div className="h-2.5 rounded-full bg-slate-800 overflow-hidden">
                            <div className="h-full bg-gradient-to-r from-amber-500 to-emerald-400 transition-all duration-200" style={{ width: `${pct}%` }} />
                        </div>
                    </div>
                </div>

                {/* Phases */}
                <div className="space-y-3">
                    {phases.map((phase) => (
                        <div key={phase} className="rounded-2xl border border-slate-700/70 bg-[#0f172a] p-4 space-y-2">
                            <h2 className="text-xs font-extrabold uppercase tracking-wider text-amber-400">{phase}</h2>
                            <div className="space-y-2">
                                {TECH_ECOSYSTEM_CHECKLIST.filter((i) => i.phase === phase).map((item) => {
                                    const checked = Boolean(items[item.id]);
                                    return (
                                        <label
                                            key={item.id}
                                            className={`flex items-start gap-3 p-3 rounded-xl border cursor-pointer transition-colors ${
                                                checked
                                                    ? "bg-emerald-500/10 border-emerald-500/40"
                                                    : "bg-[#162033] border-slate-700/60 hover:border-amber-400/50"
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
                                                            Obligatorio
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
                        Enviar Checklist a Administración
                    </button>
                    <button onClick={copySummary} className="px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer">
                        <Copy size={14} /> Copiar para WhatsApp
                    </button>
                    <button onClick={() => { setItems({}); setRemoteCode(""); }} className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-600/50 text-slate-200 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer">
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
