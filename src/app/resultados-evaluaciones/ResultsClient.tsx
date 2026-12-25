"use client";

import { useState } from "react";
import { Users, Wrench, ChevronDown, ChevronUp, ShieldCheck } from "lucide-react";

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

const TYPE_LABELS: Record<string, string> = {
    VENDOR_EXAM: "Examen Oficial Ventas",
    VENDOR_CHECKLIST: "Checklist Atención Ventas",
    TECH_FORM: "Evaluación Oficial Técnico",
    TECH_CHECKLIST: "Checklist Campo Técnico",
};

export default function ResultsClient({
    vendedores,
    tecnicos,
}: {
    vendedores: EvalRecord[];
    tecnicos: EvalRecord[];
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
                        <div className="text-xs text-slate-400 mt-0.5">Exámenes oficiales y checklists registrados</div>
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
                        <div className="text-xs text-slate-400 mt-0.5">Fichas de evaluación y checklists registrados</div>
                    </button>
                </div>

                {/* FULL RESULT CARDS (FICHAS) */}
                {list.length === 0 ? (
                    <div className="rounded-2xl border border-slate-800 bg-[#0f172a] p-10 text-center text-sm text-slate-400">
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
