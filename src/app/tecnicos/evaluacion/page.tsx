"use client";

import { useState } from "react";
import Link from "next/link";
import { ShieldCheck, Wrench, Send, Loader2, CheckCircle2, Copy, ArrowRight } from "lucide-react";
import { TECH_MINI_EXAM, TECH_SPECIALTIES } from "@/lib/checklists/definitions";

export default function EvaluacionTecnicosPage() {
    const [fullName, setFullName] = useState("");
    const [businessName, setBusinessName] = useState("");
    const [phone, setPhone] = useState("");
    const [city, setCity] = useState("");
    const [coverage, setCoverage] = useState("");
    const [taxType, setTaxType] = useState<"RUC" | "RIMPE" | "TRAMITE" | "NINGUNO">("RUC");
    const [rucNumber, setRucNumber] = useState("");
    const [yearsExp, setYearsExp] = useState("2");
    const [specialties, setSpecialties] = useState<string[]>([]);
    const [tools, setTools] = useState<"COMPLETA" | "PARCIAL" | "NO">("COMPLETA");
    const [transport, setTransport] = useState<"AUTO" | "MOTO" | "PUBLICO">("AUTO");
    const [availability, setAvailability] = useState("Por proyecto / bajo agenda");
    const [portfolioUrl, setPortfolioUrl] = useState("");
    const [rateVisit, setRateVisit] = useState("");
    const [rateCamera, setRateCamera] = useState("");
    const [rateBarrier, setRateBarrier] = useState("");
    const [rateDay, setRateDay] = useState("");
    const [warranty3m, setWarranty3m] = useState(true);
    const [acceptProtocol, setAcceptProtocol] = useState(false);
    const [reference, setReference] = useState("");
    const [valuesText, setValuesText] = useState("");
    const [openCaseBarrier, setOpenCaseBarrier] = useState("");
    const [openCaseIntercom, setOpenCaseIntercom] = useState("");
    const [examAnswers, setExamAnswers] = useState<Record<string, number>>({});

    const [submitting, setSubmitting] = useState(false);
    const [result, setResult] = useState<{
        code: string;
        score: number;
        tier: string;
        examScore: number;
        examMax: number;
        savedText: string;
    } | null>(null);

    const toggleSpec = (s: string) => {
        setSpecialties((prev) => (prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!fullName.trim() || !phone.trim() || !city.trim()) {
            alert("Completa Nombre, WhatsApp y Ciudad/Provincia.");
            return;
        }
        if (!acceptProtocol) {
            alert("Debes aceptar cumplir el Protocolo SOP-TEC-001 (8 fotos + video hablado + No-Bypassing 12 meses).");
            return;
        }
        if (TECH_MINI_EXAM.some((q) => examAnswers[q.id] === undefined)) {
            alert("Responde las 5 preguntas del mini-examen técnico antes de enviar.");
            return;
        }

        // Exact 100-pt calculation
        const taxPts = taxType === "RUC" ? 20 : taxType === "RIMPE" ? 15 : taxType === "TRAMITE" ? 5 : 0;
        const toolsPts = tools === "COMPLETA" ? 10 : tools === "PARCIAL" ? 5 : 0;
        const transPts = transport === "AUTO" ? 10 : transport === "MOTO" ? 7 : 2;
        const warPts = warranty3m ? 10 : 0;
        const yrs = Math.max(0, Number(yearsExp) || 0);
        const expPts = yrs >= 3 ? 10 : yrs >= 1 ? 6 : 2;
        const portPts = portfolioUrl.trim().length >= 8 ? 15 : 0;
        const examScore = TECH_MINI_EXAM.reduce(
            (acc, q) => acc + (examAnswers[q.id] === q.correctIndex ? q.points : 0),
            0
        );
        const examMax = TECH_MINI_EXAM.reduce((acc, q) => acc + q.points, 0);
        const totalScore = taxPts + toolsPts + transPts + warPts + expPts + portPts + examScore;

        const hasTax = taxType === "RUC" || taxType === "RIMPE";
        const tier =
            totalScore >= 80 && hasTax
                ? "TIER A — ÉLITE"
                : totalScore >= 60 && hasTax
                ? "TIER B — APROBADO"
                : totalScore >= 40
                ? "TIER C — APOYO / PRUEBA"
                : "NO APTO";

        setSubmitting(true);
        try {
            const res = await fetch("/api/atomic-evaluations", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    type: "TECH_FORM",
                    name: fullName.trim(),
                    phone: phone.trim(),
                    roleOrCity: `${city.trim()}${coverage.trim() ? ` · Cobertura: ${coverage.trim()}` : ""}`,
                    score: totalScore,
                    maxScore: 100,
                    verdict: tier,
                    details: {
                        businessName: businessName.trim(),
                        city: city.trim(),
                        coverage: coverage.trim(),
                        taxType,
                        rucNumber: rucNumber.trim(),
                        yearsExp: yrs,
                        specialties,
                        tools,
                        transport,
                        availability,
                        portfolioUrl: portfolioUrl.trim(),
                        rates: {
                            visitaUrbana: rateVisit.trim(),
                            puntoCamara: rateCamera.trim(),
                            barrera: rateBarrier.trim(),
                            jornada8h: rateDay.trim(),
                        },
                        warranty3m,
                        acceptProtocol,
                        reference: reference.trim(),
                        valuesText: valuesText.trim(),
                        openCaseBarrier: openCaseBarrier.trim(),
                        openCaseIntercom: openCaseIntercom.trim(),
                        breakdown: { taxPts, toolsPts, transPts, warPts, expPts, portPts, examScore, examMax },
                        examAnswers: TECH_MINI_EXAM.map((q) => ({
                            question: q.question,
                            chosen: q.options[examAnswers[q.id]] || "",
                            correct: examAnswers[q.id] === q.correctIndex,
                        })),
                    },
                }),
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data?.error || "Error al guardar");
            const savedText = `*EVALUACIÓN TÉCNICA ATOMIC*\nCódigo: ${data.code}\nTécnico: ${fullName}\nCiudad: ${city}\nComprobante: ${taxType}\nPuntaje Total: *${totalScore}/100*\nMini-Examen: ${examScore}/${examMax}\nClasificación: *${tier}*`;
            setResult({ code: data.code, score: totalScore, tier, examScore, examMax, savedText });
            window.scrollTo({ top: 0, behavior: "smooth" });
        } catch (err: any) {
            alert(err?.message || "No se pudo enviar la evaluación. Intenta nuevamente.");
        } finally {
            setSubmitting(false);
        }
    };

    if (result) {
        return (
            <div className="min-h-screen bg-[#070b14] text-slate-100 px-3 py-10">
                <div className="max-w-xl mx-auto rounded-2xl border-2 border-emerald-500/60 bg-gradient-to-br from-[#0b1f2e] to-[#0c2620] p-6 text-center space-y-3 shadow-2xl">
                    <CheckCircle2 className="mx-auto text-emerald-400" size={44} />
                    <div className="text-[11px] font-extrabold uppercase tracking-widest text-emerald-300">Registro Oficial Guardado · ATOMIC Ecuador</div>
                    <h1 className="text-3xl font-extrabold">{result.score} / 100 pts</h1>
                    <div className="inline-block text-sm font-extrabold px-4 py-1 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-300">
                        {result.tier}
                    </div>
                    <p className="text-xs text-slate-300">Mini-examen técnico: <strong>{result.examScore} / {result.examMax}</strong></p>
                    <div className="font-mono text-sm bg-black/40 border border-slate-700 px-4 py-2 rounded-lg inline-block tracking-wider">
                        {result.code}
                    </div>
                    <p className="text-xs text-slate-400">Tu ficha ya quedó registrada en la base oficial de ATOMIC para asignación de órdenes por zona.</p>
                    <div className="flex flex-wrap justify-center gap-2 pt-2">
                        <button
                            type="button"
                            onClick={() => navigator.clipboard?.writeText(result.savedText)}
                            className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                        >
                            <Copy size={13} /> Copiar Resumen para WhatsApp
                        </button>
                        <Link href="/checklist-tecnicos" className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-600 text-slate-100 text-xs font-bold inline-flex items-center gap-1.5">
                            Ver Checklist Técnico <ArrowRight size={13} />
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#070b14] text-slate-100 px-3 py-6 sm:px-6">
            <form onSubmit={handleSubmit} className="max-w-3xl mx-auto space-y-4 pb-12">
                <div className="rounded-2xl border border-amber-500/35 bg-gradient-to-br from-[#0f172a] via-[#1c1a2e] to-[#0a2220] p-5 sm:p-6 shadow-xl">
                    <div className="inline-flex items-center gap-2 text-[10.5px] font-extrabold uppercase tracking-wider text-amber-300 bg-amber-500/15 border border-amber-400/30 rounded-full px-3 py-1 mb-2">
                        <Wrench size={12} /> Red de Técnicos Afiliados · Portal Oficial ATOMIC
                    </div>
                    <h1 className="text-xl sm:text-2xl font-extrabold">Registro y Evaluación Técnica Oficial (100 pts)</h1>
                    <p className="text-xs sm:text-sm text-slate-300 mt-1">
                        Formulario oficial propio de ATOMIC Ecuador (sin formularios externos). Clasifica tu perfil por ciudad, especialidad, experiencia real, facturación SRI y mini-examen técnico.
                    </p>
                </div>

                {/* 1. Datos Generales */}
                <div className="rounded-2xl border border-slate-700/70 bg-[#0f172a] p-4 space-y-3 text-xs">
                    <h2 className="text-xs font-extrabold uppercase tracking-wider text-sky-400">1. Datos de Contacto y Cobertura</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        <div>
                            <label className="block text-[10.5px] font-bold text-slate-400 mb-1">Nombre Completo *</label>
                            <input required value={fullName} onChange={(e) => setFullName(e.target.value)} className="w-full bg-[#09101f] border border-slate-700 rounded-lg px-3 py-2 focus:outline-none focus:border-amber-400" />
                        </div>
                        <div>
                            <label className="block text-[10.5px] font-bold text-slate-400 mb-1">Nombre Comercial / Taller (opcional)</label>
                            <input value={businessName} onChange={(e) => setBusinessName(e.target.value)} className="w-full bg-[#09101f] border border-slate-700 rounded-lg px-3 py-2 focus:outline-none focus:border-amber-400" />
                        </div>
                        <div>
                            <label className="block text-[10.5px] font-bold text-slate-400 mb-1">WhatsApp Activo *</label>
                            <input required value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="099XXXXXXX" className="w-full bg-[#09101f] border border-slate-700 rounded-lg px-3 py-2 font-mono focus:outline-none focus:border-amber-400" />
                        </div>
                        <div>
                            <label className="block text-[10.5px] font-bold text-slate-400 mb-1">Ciudad / Cantón / Provincia Base *</label>
                            <input required value={city} onChange={(e) => setCity(e.target.value)} placeholder="Ej. Quito, Guayaquil, Manta..." className="w-full bg-[#09101f] border border-slate-700 rounded-lg px-3 py-2 focus:outline-none focus:border-amber-400" />
                        </div>
                        <div>
                            <label className="block text-[10.5px] font-bold text-slate-400 mb-1">Radio de Cobertura (km o ciudades)</label>
                            <input value={coverage} onChange={(e) => setCoverage(e.target.value)} placeholder="Ej. Valles + 40 km sin hospedaje" className="w-full bg-[#09101f] border border-slate-700 rounded-lg px-3 py-2 focus:outline-none focus:border-amber-400" />
                        </div>
                        <div>
                            <label className="block text-[10.5px] font-bold text-slate-400 mb-1">Disponibilidad</label>
                            <select value={availability} onChange={(e) => setAvailability(e.target.value)} className="w-full bg-[#09101f] border border-slate-700 rounded-lg px-3 py-2">
                                <option>Por proyecto / bajo agenda</option>
                                <option>Tiempo completo</option>
                                <option>Fines de semana y tardes</option>
                                <option>Emergencias 24/7</option>
                            </select>
                        </div>
                    </div>
                </div>

                {/* 2. Facturación, Recursos & Experiencia */}
                <div className="rounded-2xl border border-slate-700/70 bg-[#0f172a] p-4 space-y-3 text-xs">
                    <h2 className="text-xs font-extrabold uppercase tracking-wider text-sky-400">2. Facturación SRI, Herramienta y Movilización (50 pts)</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        <div>
                            <label className="block text-[10.5px] font-bold text-slate-400 mb-1">Comprobante Tributario (20 pts)</label>
                            <select value={taxType} onChange={(e) => setTaxType(e.target.value as any)} className="w-full bg-[#09101f] border border-slate-700 rounded-lg px-3 py-2">
                                <option value="RUC">RUC Activo — Factura electrónica (20 pts)</option>
                                <option value="RIMPE">RIMPE Negocio Popular — Nota de venta (15 pts)</option>
                                <option value="TRAMITE">En trámite (5 pts)</option>
                                <option value="NINGUNO">Sin RUC (0 pts — máx. Tier C apoyo)</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-[10.5px] font-bold text-slate-400 mb-1">Número de RUC / RIMPE (si aplica)</label>
                            <input value={rucNumber} onChange={(e) => setRucNumber(e.target.value)} placeholder="17XXXXXXXX001" className="w-full bg-[#09101f] border border-slate-700 rounded-lg px-3 py-2 font-mono" />
                        </div>
                        <div>
                            <label className="block text-[10.5px] font-bold text-slate-400 mb-1">Herramienta propia (taladro, escalera, multímetro, ponchadora)</label>
                            <select value={tools} onChange={(e) => setTools(e.target.value as any)} className="w-full bg-[#09101f] border border-slate-700 rounded-lg px-3 py-2">
                                <option value="COMPLETA">Completa (10 pts)</option>
                                <option value="PARCIAL">Parcial (5 pts)</option>
                                <option value="NO">No tiene (0 pts)</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-[10.5px] font-bold text-slate-400 mb-1">Movilización propia</label>
                            <select value={transport} onChange={(e) => setTransport(e.target.value as any)} className="w-full bg-[#09101f] border border-slate-700 rounded-lg px-3 py-2">
                                <option value="AUTO">Auto / Camioneta (10 pts)</option>
                                <option value="MOTO">Moto (7 pts)</option>
                                <option value="PUBLICO">Transporte público (2 pts)</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-[10.5px] font-bold text-slate-400 mb-1">Años reales de experiencia en campo</label>
                            <input type="number" min="0" max="50" value={yearsExp} onChange={(e) => setYearsExp(e.target.value)} className="w-full bg-[#09101f] border border-slate-700 rounded-lg px-3 py-2" />
                        </div>
                        <div>
                            <label className="block text-[10.5px] font-bold text-slate-400 mb-1">Link a 2–4 fotos reales de trabajos (Drive/IG/Portafolio) (15 pts)</label>
                            <input value={portfolioUrl} onChange={(e) => setPortfolioUrl(e.target.value)} placeholder="https://drive.google.com/..." className="w-full bg-[#09101f] border border-slate-700 rounded-lg px-3 py-2" />
                        </div>
                    </div>

                    <div>
                        <label className="block text-[10.5px] font-bold text-slate-400 mb-1.5">Áreas donde instalas con total autonomía</label>
                        <div className="flex flex-wrap gap-1.5">
                            {TECH_SPECIALTIES.map((sp) => (
                                <button
                                    key={sp}
                                    type="button"
                                    onClick={() => toggleSpec(sp)}
                                    className={`text-[11px] font-semibold px-2.5 py-1 rounded-full border cursor-pointer ${
                                        specialties.includes(sp)
                                            ? "bg-amber-500/25 border-amber-400 text-amber-200"
                                            : "bg-slate-900 border-slate-700 text-slate-400 hover:text-white"
                                    }`}
                                >
                                    {sp}
                                </button>
                            ))}
                        </div>
                    </div>

                    <label className="flex items-center gap-2 text-xs text-slate-200 cursor-pointer pt-1">
                        <input type="checkbox" checked={warranty3m} onChange={(e) => setWarranty3m(e.target.checked)} className="w-4 h-4 accent-emerald-500" />
                        Ofrezco garantía escrita de mano de obra mínima de <strong>3 meses</strong> (10 pts).
                    </label>
                </div>

                {/* 3. Tarifas Referenciales & Valores */}
                <div className="rounded-2xl border border-slate-700/70 bg-[#0f172a] p-4 space-y-3 text-xs">
                    <h2 className="text-xs font-extrabold uppercase tracking-wider text-sky-400">3. Tarifas Referenciales, Valores y Experiencia Real</h2>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        <input value={rateVisit} onChange={(e) => setRateVisit(e.target.value)} placeholder="Visita urbana ($)" className="bg-[#09101f] border border-slate-700 rounded-lg px-2.5 py-2" />
                        <input value={rateCamera} onChange={(e) => setRateCamera(e.target.value)} placeholder="Punto cámara ($)" className="bg-[#09101f] border border-slate-700 rounded-lg px-2.5 py-2" />
                        <input value={rateBarrier} onChange={(e) => setRateBarrier(e.target.value)} placeholder="Barrera veh. ($)" className="bg-[#09101f] border border-slate-700 rounded-lg px-2.5 py-2" />
                        <input value={rateDay} onChange={(e) => setRateDay(e.target.value)} placeholder="Jornada 8h ($)" className="bg-[#09101f] border border-slate-700 rounded-lg px-2.5 py-2" />
                    </div>
                    <input value={reference} onChange={(e) => setReference(e.target.value)} placeholder="1 referencia real de cliente / empresa anterior (nombre + teléfono o proyecto)" className="w-full bg-[#09101f] border border-slate-700 rounded-lg px-3 py-2" />
                    <textarea rows={2} value={valuesText} onChange={(e) => setValuesText(e.target.value)} placeholder="Cuéntanos brevemente tus valores de trabajo y un proyecto difícil que hayas resuelto bien." className="w-full bg-[#09101f] border border-slate-700 rounded-lg px-3 py-2" />
                    <textarea rows={2} value={openCaseBarrier} onChange={(e) => setOpenCaseBarrier(e.target.value)} placeholder="Caso práctico 1: Si una barrera vehicular se abre sola o pierde fuerza en la tarde, ¿qué 3 cosas mides primero?" className="w-full bg-[#09101f] border border-slate-700 rounded-lg px-3 py-2" />
                    <textarea rows={2} value={openCaseIntercom} onChange={(e) => setOpenCaseIntercom(e.target.value)} placeholder="Caso práctico 2: Un edificio de 8 dptos pide videoportero a celular sin recablear UTP nuevo. ¿Qué propones?" className="w-full bg-[#09101f] border border-slate-700 rounded-lg px-3 py-2" />
                </div>

                {/* 4. Mini-Examen Técnico */}
                <div className="rounded-2xl border border-amber-500/35 bg-[#0f172a] p-4 space-y-3">
                    <h2 className="text-xs font-extrabold uppercase tracking-wider text-amber-400">4. Mini-Examen Técnico y Protocolo ATOMIC (25 pts)</h2>
                    {TECH_MINI_EXAM.map((q, idx) => (
                        <div key={q.id} className="rounded-xl bg-[#162033] border border-slate-700/60 p-3 space-y-2">
                            <p className="text-xs font-bold text-slate-100">
                                <span className="text-amber-400 font-mono mr-1.5">0{idx + 1}.</span>
                                {q.question}
                            </p>
                            <div className="space-y-1.5">
                                {q.options.map((opt, oi) => (
                                    <label key={oi} className="flex items-start gap-2 p-2 rounded-lg bg-[#0b1220] border border-slate-700/60 hover:border-amber-400/50 cursor-pointer text-[11.5px] text-slate-200">
                                        <input
                                            type="radio"
                                            name={q.id}
                                            checked={examAnswers[q.id] === oi}
                                            onChange={() => setExamAnswers((prev) => ({ ...prev, [q.id]: oi }))}
                                            className="mt-0.5 accent-amber-500 shrink-0"
                                        />
                                        <span>{opt}</span>
                                    </label>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Cláusula obligatoria */}
                <label className="flex items-start gap-2.5 p-4 rounded-2xl bg-rose-950/30 border border-rose-500/40 text-xs text-rose-100 cursor-pointer">
                    <input type="checkbox" checked={acceptProtocol} onChange={(e) => setAcceptProtocol(e.target.checked)} className="mt-0.5 w-4 h-4 accent-rose-500 shrink-0" />
                    <span>
                        <strong className="inline-flex items-center gap-1"><ShieldCheck size={13} /> Compromiso obligatorio:</strong> Acepto cumplir el <strong>Protocolo SOP-TEC-001</strong> (8 fotos + video hablado + Acta + GPS en &lt;=2h) y la cláusula de <strong>No-Bypassing por 12 meses</strong> (cero cotizar ni entregar contacto privado a clientes referidos por ATOMIC).
                    </span>
                </label>

                <button type="submit" disabled={submitting} className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-500 to-emerald-500 hover:opacity-95 disabled:opacity-60 text-slate-950 font-extrabold text-sm inline-flex items-center justify-center gap-2 cursor-pointer shadow-lg">
                    {submitting ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
                    Enviar Registro y Evaluar Perfil Oficial (100 pts)
                </button>
            </form>
        </div>
    );
}
