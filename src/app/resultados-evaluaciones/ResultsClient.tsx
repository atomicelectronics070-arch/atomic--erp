"use client";

import { useState } from "react";
import { Users, Wrench, ChevronDown, ChevronUp, ShieldCheck, Radio } from "lucide-react";

export interface EvalRecord {
    id: string;
    code: string;
    type: string;
    group: "VENDEDORES" | "TECNICOS";
    name: string;
    phone: string;
    roleOrCity: string;
    score: number;
    maxScore: number;
    pct: number;
    verdict: string;
    duration?: string;
    details: Record<string, any>;
    submittedAt: string;
}

export interface OfficeDaySummary {
    date: string;
    eventsCount: number;
    clipsCount: number;
    ramaClipsCount: number;
    spokenByUser: Record<string, { userName: string; troncoSec: number; ramaSec: number }>;
}

const TYPE_LABELS: Record<string, string> = {
    VENDOR_EXAM: "Examen Oficial Ventas",
    VENDOR_CHECKLIST: "Checklist Atención Ventas",
    TECH_FORM: "Evaluación Oficial Técnico",
    TECH_CHECKLIST: "Checklist Campo Técnico",
};

const ZOOM_HISTORIC = [
    { name: "Andrés Rosales", d14: "778.0 s", d15: "322.0 s", d16: "2,628.1 s", d22: "2,444.0 s", total: "1h 42m 52s", usePct: "6.09%", pay: "$4.82" },
    { name: "Elizabeth Mariela Becerra", d14: "389.0 s", d15: "287.0 s", d16: "736.8 s", d22: "0.0 s (aus.)", total: "0h 23m 33s", usePct: "1.39%", pay: "$1.10" },
    { name: "María Isabel Reyes (prueba)", d14: "—", d15: "—", d16: "—", d22: "648.2 s", total: "0h 10m 48s", usePct: "0.64%", pay: "$0.51 ref.*" },
    { name: "Voz baja no atribuida", d14: "43.0 s", d15: "26.0 s", d16: "0.0 s", d22: "0.0 s", total: "0h 01m 09s", usePct: "0.07%", pay: "$0.05" },
];

function fmtSec(sec: number): string {
    const s = Math.max(0, Math.round(sec));
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const r = s % 60;
    return h > 0 ? `${h}h ${m}m ${r}s` : `${m}m ${String(r).padStart(2, "0")}s`;
}

export default function ResultsClient({
    vendedores,
    tecnicos,
    officeSummaries = [],
}: {
    vendedores: EvalRecord[];
    tecnicos: EvalRecord[];
    officeSummaries?: OfficeDaySummary[];
}) {
    const [activeGroup, setActiveGroup] = useState<"VENDEDORES" | "TECNICOS">("VENDEDORES");
    const [expandedId, setExpandedId] = useState<string | null>(null);

    const list = activeGroup === "VENDEDORES" ? vendedores : tecnicos;
    const avgV = vendedores.length
        ? Math.round(vendedores.reduce((a, b) => a + (b.pct || 0), 0) / vendedores.length)
        : 0;
    const avgT = tecnicos.length
        ? Math.round(tecnicos.reduce((a, b) => a + (b.pct || 0), 0) / tecnicos.length)
        : 0;

    return (
        <div className="min-h-screen bg-[#070b14] text-slate-100 px-3 py-6 sm:px-6">
            <div className="max-w-5xl mx-auto space-y-5">
                <div className="flex items-center justify-between flex-wrap gap-2">
                    <div>
                        <div className="text-[10.5px] font-extrabold uppercase tracking-widest text-sky-400 flex items-center gap-1.5">
                            <ShieldCheck size={13} /> Solo Administración · ATOMIC Ecuador
                        </div>
                        <h1 className="text-xl sm:text-2xl font-extrabold">Resultados de Evaluaciones</h1>
                    </div>
                </div>

                {/* STRICTLY 2 CARDS: VENDEDORES & TÉCNICOS */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <button
                        type="button"
                        onClick={() => { setActiveGroup("VENDEDORES"); setExpandedId(null); }}
                        className={`text-left rounded-2xl p-5 border transition-all cursor-pointer ${
                            activeGroup === "VENDEDORES"
                                ? "bg-gradient-to-br from-sky-950/90 to-[#0f172a] border-sky-400 shadow-lg shadow-sky-950/50"
                                : "bg-[#0f172a] border-slate-700/70 hover:border-sky-500/50"
                        }`}
                    >
                        <div className="flex items-center justify-between">
                            <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-sky-300">
                                <Users size={16} /> Vendedores
                            </span>
                            <span className="text-xs font-mono text-slate-400">Prom. {avgV}%</span>
                        </div>
                        <div className="text-3xl font-extrabold mt-2">{vendedores.length}</div>
                        <div className="text-xs text-slate-400 mt-0.5">Exámenes oficiales, checklists y resúmenes Zoom</div>
                    </button>

                    <button
                        type="button"
                        onClick={() => { setActiveGroup("TECNICOS"); setExpandedId(null); }}
                        className={`text-left rounded-2xl p-5 border transition-all cursor-pointer ${
                            activeGroup === "TECNICOS"
                                ? "bg-gradient-to-br from-amber-950/70 to-[#0f172a] border-amber-400 shadow-lg shadow-amber-950/40"
                                : "bg-[#0f172a] border-slate-700/70 hover:border-amber-500/50"
                        }`}
                    >
                        <div className="flex items-center justify-between">
                            <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-amber-300">
                                <Wrench size={16} /> Técnicos
                            </span>
                            <span className="text-xs font-mono text-slate-400">Prom. {avgT}%</span>
                        </div>
                        <div className="text-3xl font-extrabold mt-2">{tecnicos.length}</div>
                        <div className="text-xs text-slate-400 mt-0.5">Evaluaciones guiadas y checklists SOP-TEC-001</div>
                    </button>
                </div>

                {/* FULL RESULT CARDS (FICHAS) */}
                {list.length === 0 ? (
                    <div className="rounded-2xl border border-slate-800 bg-[#0f172a] p-8 text-center text-sm text-slate-400">
                        Aún no hay evaluaciones ni checklists registrados en <strong>{activeGroup}</strong>.
                    </div>
                ) : (
                    <div className="space-y-3">
                        {list.map((rec) => {
                            const open = expandedId === rec.id;
                            const badgeCls =
                                rec.pct >= 80
                                    ? "bg-emerald-500/15 border-emerald-400/40 text-emerald-300"
                                    : rec.pct >= 60
                                    ? "bg-amber-500/15 border-amber-400/40 text-amber-300"
                                    : "bg-rose-500/15 border-rose-400/40 text-rose-300";

                            return (
                                <div key={rec.id} className="rounded-2xl border border-slate-700/70 bg-[#0f172a] overflow-hidden">
                                    <button
                                        type="button"
                                        onClick={() => setExpandedId(open ? null : rec.id)}
                                        className="w-full p-4 flex items-center justify-between gap-3 text-left hover:bg-slate-800/40 cursor-pointer"
                                    >
                                        <div className="min-w-0">
                                            <div className="flex items-center gap-2 flex-wrap">
                                                <span className="font-bold text-sm text-white">{rec.name}</span>
                                                <span className="text-[10px] font-mono bg-slate-800 text-slate-300 px-2 py-0.5 rounded">{rec.code}</span>
                                                <span className="text-[10px] font-bold uppercase text-sky-300 bg-sky-500/10 border border-sky-500/25 px-2 py-0.5 rounded-full">
                                                    {TYPE_LABELS[rec.type] || rec.type}
                                                </span>
                                            </div>
                                            <div className="text-[11.5px] text-slate-400 mt-0.5">
                                                {rec.phone || "Sin WhatsApp"} · {rec.roleOrCity || "—"} · {new Date(rec.submittedAt).toLocaleString("es-EC")}
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-3 shrink-0">
                                            <div className="text-right">
                                                <div className="text-base font-extrabold text-white">
                                                    {rec.score}/{rec.maxScore} <span className="text-xs text-slate-400">({rec.pct}%)</span>
                                                </div>
                                                <span className={`inline-block text-[10px] font-extrabold px-2 py-0.5 rounded-full border ${badgeCls}`}>
                                                    {rec.verdict || `${rec.pct}%`}
                                                </span>
                                            </div>
                                            {open ? <ChevronUp size={16} className="text-slate-400" /> : <ChevronDown size={16} className="text-slate-400" />}
                                        </div>
                                    </button>

                                    {open && (
                                        <div className="border-t border-slate-800 bg-[#0a111f] p-4 text-xs space-y-2.5">
                                            {rec.duration && <div><strong className="text-slate-300">Tiempo:</strong> {rec.duration}</div>}
                                            <pre className="whitespace-pre-wrap break-words font-sans text-[11.5px] text-slate-200 bg-slate-900/70 border border-slate-800 rounded-xl p-3 max-h-96 overflow-y-auto">
                                                {formatDetailsReadable(rec.details)}
                                            </pre>
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                )}

                {/* ZOOM & OFICINA VIRTUAL SUMMARIES (shown cleanly inside Vendedores view) */}
                {activeGroup === "VENDEDORES" && (
                    <div className="rounded-2xl border border-slate-700/70 bg-[#0f172a] p-4 sm:p-5 space-y-4">
                        <div className="flex items-center justify-between flex-wrap gap-2">
                            <h2 className="text-sm font-extrabold flex items-center gap-2 text-sky-300">
                                <Radio size={15} className="text-emerald-400" />
                                Resumen de Sesiones Zoom &amp; Oficina Virtual
                            </h2>
                            <span className="text-[11px] font-mono text-slate-400">Auditoría Zoom 14–23 dic: 38 salas · 8.19% habla activa · $6.48 ref.</span>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full text-xs border-collapse min-w-[560px]">
                                <thead>
                                    <tr className="bg-[#09101f] text-slate-400 text-[10px] uppercase tracking-wider">
                                        <th className="text-left p-2">Asesor (Auditoría Zoom 14–23 dic)</th>
                                        <th className="text-right p-2">14 Dic</th>
                                        <th className="text-right p-2">15 Dic</th>
                                        <th className="text-right p-2">16–21 Dic</th>
                                        <th className="text-right p-2">22–23 Dic</th>
                                        <th className="text-right p-2">Total</th>
                                        <th className="text-right p-2">% Uso</th>
                                        <th className="text-right p-2">Pago @$2.8125/h</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {ZOOM_HISTORIC.map((z) => (
                                        <tr key={z.name} className="border-t border-slate-800">
                                            <td className="p-2 font-bold text-slate-100">{z.name}</td>
                                            <td className="p-2 text-right font-mono text-slate-300">{z.d14}</td>
                                            <td className="p-2 text-right font-mono text-slate-300">{z.d15}</td>
                                            <td className="p-2 text-right font-mono text-slate-300">{z.d16}</td>
                                            <td className="p-2 text-right font-mono text-slate-300">{z.d22}</td>
                                            <td className="p-2 text-right font-mono font-bold text-white">{z.total}</td>
                                            <td className="p-2 text-right font-mono text-amber-300">{z.usePct}</td>
                                            <td className="p-2 text-right font-mono font-bold text-emerald-300">{z.pay}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        <p className="text-[10.5px] text-slate-400">
                            * Referencial en 3 días de prueba. Detectadas 12 salas mudas (0 s) del 14–21 dic y 2 archivos Z662 del 23 dic.
                        </p>

                        {officeSummaries.length > 0 && (
                            <div className="border-t border-slate-800 pt-3 space-y-2">
                                <div className="text-[10.5px] font-extrabold uppercase tracking-wider text-emerald-400">
                                    Sesiones Registradas en Oficina Virtual (Sala / Escritorio)
                                </div>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                                    {officeSummaries.slice(0, 8).map((day) => (
                                        <div key={day.date} className="rounded-xl bg-[#09101f] border border-slate-800 p-3 text-xs space-y-1">
                                            <div className="flex justify-between font-bold">
                                                <span className="font-mono text-sky-300">{day.date}</span>
                                                <span className="text-[10.5px] text-slate-400">{day.eventsCount} switches · {day.clipsCount} clips ({day.ramaClipsCount} escritorio)</span>
                                            </div>
                                            {Object.entries(day.spokenByUser).map(([uid, s]) => (
                                                <div key={uid} className="flex justify-between text-[11px] font-mono text-slate-300">
                                                    <span className="truncate">{s.userName}</span>
                                                    <span>Sala {fmtSec(s.troncoSec)} · Esc. {fmtSec(s.ramaSec)}</span>
                                                </div>
                                            ))}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}

function formatDetailsReadable(details: Record<string, any>): string {
    if (!details || Object.keys(details).length === 0) return "Sin detalles adicionales.";
    const lines: string[] = [];
    for (const [k, v] of Object.entries(details)) {
        if (v === null || v === undefined || v === "") continue;
        if (Array.isArray(v)) {
            lines.push(`• ${k}:`);
            for (const item of v) {
                if (typeof item === "string") lines.push(`   - ${item}`);
                else if (typeof item === "object" && item) {
                    const mark = item.correct === true ? "✅" : item.correct === false ? "❌" : "•";
                    lines.push(`   ${mark} ${item.question || item.q || ""}: ${item.chosen || JSON.stringify(item)}`);
                }
            }
        } else if (typeof v === "object") {
            lines.push(`• ${k}: ${Object.entries(v).map(([sk, sv]) => `${sk}=${sv}`).join(" | ")}`);
        } else {
            lines.push(`• ${k}: ${v}`);
        }
    }
    return lines.join("\n") || "Sin detalles adicionales.";
}
