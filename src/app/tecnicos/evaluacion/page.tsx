"use client";

import { useState } from "react";
import {
    ShieldCheck, Wrench, Send, Loader2, CheckCircle2, Copy, ArrowRight,
    Lock, Award, GraduationCap, Briefcase, Phone
} from "lucide-react";
import { TECH_MINI_EXAM, TECH_SPECIALTIES, TECH_ECOSYSTEM_CHECKLIST } from "@/lib/checklists/definitions";

type WizardStep = "gate" | "intro" | "form" | "checklist" | "done";

const STEP_LABELS: { id: WizardStep; label: string }[] = [
    { id: "gate", label: "1. Acceso" },
    { id: "intro", label: "2. Presentación" },
    { id: "form", label: "3. Evaluación" },
    { id: "checklist", label: "4. Checklist" },
    { id: "done", label: "5. Listo" },
];

export default function EvaluacionTecnicosPage() {
    const [step, setStep] = useState<WizardStep>("gate");

    // Step 0: CRM phone gate
    const [gatePhone, setGatePhone] = useState("");
    const [gateLoading, setGateLoading] = useState(false);
    const [gateError, setGateError] = useState("");

    // Step 2: Evaluation form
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

    // Saved evaluation result (from Step 2)
    const [evalResult, setEvalResult] = useState<{
        code: string;
        score: number;
        tier: string;
        examScore: number;
        examMax: number;
    } | null>(null);

    // Step 3: Mandatory Checklist
    const [chkItems, setChkItems] = useState<Record<string, boolean>>({});
    const [chkSubmitting, setChkSubmitting] = useState(false);
    const [chkCode, setChkCode] = useState("");

    const stepIndex = STEP_LABELS.findIndex((s) => s.id === step);

    const handleGateCheck = async (e: React.FormEvent) => {
        e.preventDefault();
        setGateError("");
        const digits = gatePhone.replace(/\D/g, "");
        if (digits.length < 7) {
            setGateError("Ingresa tu número de WhatsApp completo.");
            return;
        }
        setGateLoading(true);
        try {
            const res = await fetch("/api/tecnicos/check-access", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ phone: digits }),
            });
            const data = await res.json();
            if (!res.ok || !data?.allowed) {
                setGateError(data?.error || "Número no encontrado en consultas previas del CRM.");
                return;
            }
            setPhone(data.phone || digits);
            if (data.name && !fullName) setFullName(data.name);
            if (data.city && !city) setCity(data.city);
            setStep("intro");
            window.scrollTo({ top: 0, behavior: "smooth" });
        } catch {
            setGateError("Error de conexión. Intenta nuevamente.");
        } finally {
            setGateLoading(false);
        }
    };

    const toggleSpec = (s: string) => {
        setSpecialties((prev) => (prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]));
    };

    const handleSubmitForm = async (e: React.FormEvent) => {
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
            alert("Responde las 5 preguntas del mini-examen técnico antes de avanzar.");
            return;
        }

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
            setEvalResult({ code: data.code, score: totalScore, tier, examScore, examMax });
            setStep("checklist");
            window.scrollTo({ top: 0, behavior: "smooth" });
        } catch (err: any) {
            alert(err?.message || "No se pudo enviar la evaluación. Intenta nuevamente.");
        } finally {
            setSubmitting(false);
        }
    };

    const handleSubmitChecklist = async () => {
        const done = TECH_ECOSYSTEM_CHECKLIST.filter((i) => chkItems[i.id]).length;
        const total = TECH_ECOSYSTEM_CHECKLIST.length;
        const missingCritical = TECH_ECOSYSTEM_CHECKLIST.filter((i) => i.critical && !chkItems[i.id]);
        if (missingCritical.length > 0) {
            alert(`Debes confirmar todos los puntos obligatorios antes de finalizar (te faltan ${missingCritical.length}).`);
            return;
        }

        const pct = Math.round((done / total) * 100);
        setChkSubmitting(true);
        try {
            const res = await fetch("/api/atomic-evaluations", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    type: "TECH_CHECKLIST",
                    name: fullName.trim(),
                    phone: phone.trim(),
                    roleOrCity: city.trim(),
                    score: done,
                    maxScore: total,
                    verdict: pct >= 90 ? "PAGO HABILITADO (SOP OK)" : "CHECKLIST REVISADO",
                    details: {
                        linkedEvalCode: evalResult?.code || "",
                        checkedTitles: TECH_ECOSYSTEM_CHECKLIST.filter((i) => chkItems[i.id]).map((i) => i.title),
                        pendingTitles: TECH_ECOSYSTEM_CHECKLIST.filter((i) => !chkItems[i.id]).map((i) => i.title),
                    },
                }),
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data?.error || "error");
            setChkCode(data.code || "OK");
            setStep("done");
            window.scrollTo({ top: 0, behavior: "smooth" });
        } catch {
            alert("No se pudo registrar el checklist. Intenta de nuevo.");
        } finally {
            setChkSubmitting(false);
        }
    };

    const phases = Array.from(new Set(TECH_ECOSYSTEM_CHECKLIST.map((i) => i.phase)));
    const chkDone = TECH_ECOSYSTEM_CHECKLIST.filter((i) => chkItems[i.id]).length;

    return (
        <div className="min-h-screen bg-[#070b14] text-slate-100 px-3 py-6 sm:px-6">
            <div className="max-w-3xl mx-auto space-y-4 pb-12">
                {/* Strict Linear Progress Bar (no free jumping!) */}
                <div className="rounded-2xl border border-amber-500/35 bg-[#0f172a] p-4 space-y-3">
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                        <div className="inline-flex items-center gap-2 text-[10.5px] font-extrabold uppercase tracking-wider text-amber-300">
                            <Wrench size={13} /> Ecosistema de Evaluación — Técnicos ATOMIC Ecuador
                        </div>
                        <span className="text-[10.5px] font-mono text-slate-400">Paso {stepIndex + 1} de {STEP_LABELS.length}</span>
                    </div>
                    <div className="grid grid-cols-5 gap-1.5">
                        {STEP_LABELS.map((s, idx) => (
                            <div
                                key={s.id}
                                className={`text-center py-1.5 px-1 rounded-lg text-[10px] font-bold border ${
                                    idx === stepIndex
                                        ? "bg-amber-500/25 border-amber-400 text-amber-200"
                                        : idx < stepIndex
                                        ? "bg-emerald-500/15 border-emerald-500/40 text-emerald-300"
                                        : "bg-slate-900/70 border-slate-800 text-slate-500"
                                }`}
                            >
                                {s.label}
                            </div>
                        ))}
                    </div>
                </div>

                {/* STEP 0: RESTRICTIVE PHONE GATE (checks CRM consultations) */}
                {step === "gate" && (
                    <form onSubmit={handleGateCheck} className="rounded-2xl border border-amber-500/40 bg-gradient-to-br from-[#0f172a] to-[#1a1829] p-6 sm:p-8 text-center space-y-4 shadow-xl">
                        <div className="w-14 h-14 mx-auto rounded-2xl bg-amber-500/15 border border-amber-400/35 flex items-center justify-center text-amber-300">
                            <Lock size={24} />
                        </div>
                        <h1 className="text-xl sm:text-2xl font-extrabold">Acceso Restringido — Evaluación de Técnicos</h1>
                        <p className="text-xs sm:text-sm text-slate-300 max-w-md mx-auto">
                            Para abrir la información de evaluación, <strong>ingresa tu número de WhatsApp</strong>. Si tu número ya registra consultas en nuestro CRM de ATOMIC, entrarás automáticamente.
                        </p>
                        <div className="max-w-xs mx-auto space-y-2.5">
                            <div className="relative">
                                <Phone size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                                <input
                                    required
                                    value={gatePhone}
                                    onChange={(e) => setGatePhone(e.target.value)}
                                    placeholder="Ej. 099XXXXXXX"
                                    className="w-full bg-[#09101f] border border-slate-700 rounded-xl pl-9 pr-3 py-2.5 text-sm font-mono focus:outline-none focus:border-amber-400"
                                />
                            </div>
                            {gateError && (
                                <p className="text-[11.5px] text-rose-300 bg-rose-950/40 border border-rose-500/35 rounded-lg p-2">
                                    {gateError}
                                </p>
                            )}
                            <button
                                type="submit"
                                disabled={gateLoading}
                                className="w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-60 text-slate-950 font-extrabold text-sm inline-flex items-center justify-center gap-2 cursor-pointer"
                            >
                                {gateLoading ? <Loader2 size={16} className="animate-spin" /> : <ArrowRight size={16} />}
                                Validar WhatsApp y Entrar
                            </button>
                        </div>
                    </form>
                )}

                {/* STEP 1: MANDATORY PRESENTATION (benefits + what to fill) */}
                {step === "intro" && (
                    <div className="rounded-2xl border border-amber-500/35 bg-gradient-to-br from-[#0f172a] via-[#171c30] to-[#0b2321] p-6 space-y-5 shadow-xl">
                        <div>
                            <div className="text-[10.5px] font-extrabold uppercase tracking-wider text-emerald-300 mb-1">
                                ✓ Acceso verificado en CRM {fullName ? `· Hola, ${fullName}` : ""}
                            </div>
                            <h1 className="text-xl sm:text-2xl font-extrabold">Bienvenido a la Red Oficial de Técnicos ATOMIC Ecuador</h1>
                            <p className="text-xs sm:text-sm text-slate-300 mt-1.5">
                                Este proceso tiene un <strong>orden obligatorio</strong> (no se puede saltar pasos) para garantizar que solo técnicos serios, capacitados y comprometidos accedan a nuestros proyectos:
                            </p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                            <div className="rounded-xl bg-[#0b1220] border border-sky-500/30 p-3.5 space-y-1.5">
                                <GraduationCap size={20} className="text-sky-400" />
                                <h3 className="font-extrabold text-white">Capacitación de Vanguardia</h3>
                                <p className="text-slate-400">Información privilegiada, guías técnicas y entrenamientos en barreras, biométricos, CCTV IP y automatización.</p>
                            </div>
                            <div className="rounded-xl bg-[#0b1220] border border-amber-500/30 p-3.5 space-y-1.5">
                                <Award size={20} className="text-amber-400" />
                                <h3 className="font-extrabold text-white">Trabajos de Primera</h3>
                                <p className="text-slate-400">Proyectos reales en conjuntos, edificios y empresas con alcance delimitado, respaldo técnico y pago oportuno.</p>
                            </div>
                            <div className="rounded-xl bg-[#0b1220] border border-emerald-500/30 p-3.5 space-y-1.5">
                                <Briefcase size={20} className="text-emerald-400" />
                                <h3 className="font-extrabold text-white">Posibilidad de Trabajo Fijo</h3>
                                <p className="text-slate-400">Los perfiles destacados (Tier A) acceden a volumen continuo y posibilidad real de incorporación fija en ATOMIC.</p>
                            </div>
                        </div>

                        <div className="rounded-xl bg-slate-900/70 border border-slate-700/70 p-4 text-xs text-slate-200 space-y-1.5">
                            <div className="font-extrabold text-amber-300 uppercase text-[10.5px] tracking-wider">Qué debes completar a continuación:</div>
                            <ol className="list-decimal pl-5 space-y-1">
                                <li><strong>Formulario + Mini-Examen Técnico (100 pts):</strong> datos, zona, RUC/RIMPE, herramientas, fotos de trabajos, tarifas referenciales, valores y 5 preguntas técnicas.</li>
                                <li><strong>Checklist Oficial SOP-TEC-001:</strong> revisión obligatoria de los 14 controles desde la admisión hasta el pago en &lt;=2h y garantía de 3 meses.</li>
                            </ol>
                        </div>

                        <button
                            type="button"
                            onClick={() => { setStep("form"); window.scrollTo({ top: 0, behavior: "smooth" }); }}
                            className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-500 to-emerald-500 text-slate-950 font-extrabold text-sm inline-flex items-center justify-center gap-2 cursor-pointer shadow-lg"
                        >
                            Continuar al Formulario de Evaluación (Paso 3) <ArrowRight size={16} />
                        </button>
                    </div>
                )}

                {/* STEP 2: EVALUATION FORM (100 pts) */}
                {step === "form" && (
                    <form onSubmit={handleSubmitForm} className="space-y-4">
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
                                    <input required value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full bg-[#09101f] border border-slate-700 rounded-lg px-3 py-2 font-mono focus:outline-none focus:border-amber-400" />
                                </div>
                                <div>
                                    <label className="block text-[10.5px] font-bold text-slate-400 mb-1">Ciudad / Cantón / Provincia Base *</label>
                                    <input required value={city} onChange={(e) => setCity(e.target.value)} placeholder="Ej. Quito, Guayaquil, Manta..." className="w-full bg-[#09101f] border border-slate-700 rounded-lg px-3 py-2 focus:outline-none focus:border-amber-400" />
                                </div>
                                <div>
                                    <label className="block text-[10.5px] font-bold text-slate-400 mb-1">Radio de Cobertura (km o ciudades)</label>
                                    <input value={coverage} onChange={(e) => setCoverage(e.target.value)} placeholder="Ej. Valles + 40 km" className="w-full bg-[#09101f] border border-slate-700 rounded-lg px-3 py-2 focus:outline-none focus:border-amber-400" />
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

                        <div className="rounded-2xl border border-slate-700/70 bg-[#0f172a] p-4 space-y-3 text-xs">
                            <h2 className="text-xs font-extrabold uppercase tracking-wider text-sky-400">2. Facturación SRI, Herramienta y Experiencia (50 pts)</h2>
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
                                    <label className="block text-[10.5px] font-bold text-slate-400 mb-1">Herramienta propia completa</label>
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
                                    <label className="block text-[10.5px] font-bold text-slate-400 mb-1">Link a 2–4 fotos reales (Drive/IG) (15 pts)</label>
                                    <input value={portfolioUrl} onChange={(e) => setPortfolioUrl(e.target.value)} placeholder="https://drive.google.com/..." className="w-full bg-[#09101f] border border-slate-700 rounded-lg px-3 py-2" />
                                </div>
                            </div>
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
                            <label className="flex items-center gap-2 text-xs text-slate-200 cursor-pointer">
                                <input type="checkbox" checked={warranty3m} onChange={(e) => setWarranty3m(e.target.checked)} className="w-4 h-4 accent-emerald-500" />
                                Ofrezco garantía escrita de mano de obra mínima de <strong>3 meses</strong> (10 pts).
                            </label>
                        </div>

                        <div className="rounded-2xl border border-slate-700/70 bg-[#0f172a] p-4 space-y-3 text-xs">
                            <h2 className="text-xs font-extrabold uppercase tracking-wider text-sky-400">3. Tarifas Referenciales, Valores y Experiencia Real</h2>
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                                <input value={rateVisit} onChange={(e) => setRateVisit(e.target.value)} placeholder="Visita urbana ($)" className="bg-[#09101f] border border-slate-700 rounded-lg px-2.5 py-2" />
                                <input value={rateCamera} onChange={(e) => setRateCamera(e.target.value)} placeholder="Punto cámara ($)" className="bg-[#09101f] border border-slate-700 rounded-lg px-2.5 py-2" />
                                <input value={rateBarrier} onChange={(e) => setRateBarrier(e.target.value)} placeholder="Barrera veh. ($)" className="bg-[#09101f] border border-slate-700 rounded-lg px-2.5 py-2" />
                                <input value={rateDay} onChange={(e) => setRateDay(e.target.value)} placeholder="Jornada 8h ($)" className="bg-[#09101f] border border-slate-700 rounded-lg px-2.5 py-2" />
                            </div>
                            <input value={reference} onChange={(e) => setReference(e.target.value)} placeholder="1 referencia real de cliente / empresa anterior" className="w-full bg-[#09101f] border border-slate-700 rounded-lg px-3 py-2" />
                            <textarea rows={2} value={valuesText} onChange={(e) => setValuesText(e.target.value)} placeholder="Tus valores de trabajo y un proyecto difícil resuelto bien." className="w-full bg-[#09101f] border border-slate-700 rounded-lg px-3 py-2" />
                            <textarea rows={2} value={openCaseBarrier} onChange={(e) => setOpenCaseBarrier(e.target.value)} placeholder="Caso 1: Si una barrera se abre sola o pierde fuerza en la tarde, ¿qué 3 cosas mides primero?" className="w-full bg-[#09101f] border border-slate-700 rounded-lg px-3 py-2" />
                            <textarea rows={2} value={openCaseIntercom} onChange={(e) => setOpenCaseIntercom(e.target.value)} placeholder="Caso 2: Edificio de 8 dptos pide videoportero a celular sin recablear UTP. ¿Qué propones?" className="w-full bg-[#09101f] border border-slate-700 rounded-lg px-3 py-2" />
                        </div>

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
                                                <input type="radio" name={q.id} checked={examAnswers[q.id] === oi} onChange={() => setExamAnswers((prev) => ({ ...prev, [q.id]: oi }))} className="mt-0.5 accent-amber-500 shrink-0" />
                                                <span>{opt}</span>
                                            </label>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>

                        <label className="flex items-start gap-2.5 p-4 rounded-2xl bg-rose-950/30 border border-rose-500/40 text-xs text-rose-100 cursor-pointer">
                            <input type="checkbox" checked={acceptProtocol} onChange={(e) => setAcceptProtocol(e.target.checked)} className="mt-0.5 w-4 h-4 accent-rose-500 shrink-0" />
                            <span>
                                <strong className="inline-flex items-center gap-1"><ShieldCheck size={13} /> Compromiso obligatorio:</strong> Acepto cumplir el <strong>Protocolo SOP-TEC-001</strong> y la cláusula de <strong>No-Bypassing por 12 meses</strong>.
                            </span>
                        </label>

                        <button type="submit" disabled={submitting} className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-500 to-emerald-500 text-slate-950 font-extrabold text-sm inline-flex items-center justify-center gap-2 cursor-pointer">
                            {submitting ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
                            Guardar Evaluación y Pasar al Checklist (Paso 4)
                        </button>
                    </form>
                )}

                {/* STEP 3: MANDATORY CHECKLIST AFTER FORM */}
                {step === "checklist" && (
                    <div className="space-y-4">
                        <div className="rounded-2xl border border-emerald-500/40 bg-[#0d2220] p-4 flex flex-wrap items-center justify-between gap-2 text-xs">
                            <div>
                                <strong className="text-emerald-300">✓ Evaluación guardada ({evalResult?.code})</strong>
                                <div className="text-slate-300">Puntaje: <strong>{evalResult?.score}/100</strong> · {evalResult?.tier}</div>
                            </div>
                            <span className="font-mono text-amber-300">Checklist: {chkDone}/{TECH_ECOSYSTEM_CHECKLIST.length}</span>
                        </div>

                        <div className="rounded-2xl border border-slate-700/70 bg-[#0f172a] p-4 space-y-3">
                            <h2 className="text-sm font-extrabold text-white">Paso 4 — Revisa y Confirma el Checklist Oficial SOP-TEC-001</h2>
                            <p className="text-xs text-slate-400">Para finalizar tu ingreso en orden, marca cada compromiso del paso a paso que seguirás desde el primer contacto hasta el pago y garantía.</p>
                            {phases.map((phase) => (
                                <div key={phase} className="space-y-1.5 pt-1">
                                    <div className="text-[10.5px] font-extrabold uppercase tracking-wider text-amber-400">{phase}</div>
                                    {TECH_ECOSYSTEM_CHECKLIST.filter((i) => i.phase === phase).map((item) => {
                                        const checked = Boolean(chkItems[item.id]);
                                        return (
                                            <label
                                                key={item.id}
                                                className={`flex items-start gap-2.5 p-2.5 rounded-xl border cursor-pointer text-xs ${
                                                    checked ? "bg-emerald-500/10 border-emerald-500/40" : "bg-[#162033] border-slate-700/60"
                                                }`}
                                            >
                                                <input
                                                    type="checkbox"
                                                    checked={checked}
                                                    onChange={() => setChkItems((p) => ({ ...p, [item.id]: !p[item.id] }))}
                                                    className="mt-0.5 w-4 h-4 accent-emerald-500 shrink-0"
                                                />
                                                <div>
                                                    <div className="font-semibold text-slate-100">
                                                        {item.title}
                                                        {item.critical && <span className="ml-1.5 text-[9px] font-extrabold uppercase bg-amber-500/20 text-amber-300 px-1.5 py-0.5 rounded">Obligatorio</span>}
                                                    </div>
                                                    <div className="text-[11px] text-slate-400">{item.hint}</div>
                                                </div>
                                            </label>
                                        );
                                    })}
                                </div>
                            ))}
                        </div>

                        <button
                            type="button"
                            onClick={handleSubmitChecklist}
                            disabled={chkSubmitting}
                            className="w-full py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-sm inline-flex items-center justify-center gap-2 cursor-pointer"
                        >
                            {chkSubmitting ? <Loader2 size={16} className="animate-spin" /> : <CheckCircle2 size={16} />}
                            Confirmar Checklist y Finalizar Proceso
                        </button>
                    </div>
                )}

                {/* STEP 4: FINAL COMPLETION */}
                {step === "done" && evalResult && (
                    <div className="rounded-2xl border-2 border-emerald-500/60 bg-gradient-to-br from-[#0b1f2e] to-[#0c2620] p-6 text-center space-y-3 shadow-2xl">
                        <CheckCircle2 className="mx-auto text-emerald-400" size={46} />
                        <div className="text-[11px] font-extrabold uppercase tracking-widest text-emerald-300">Proceso Completo · Red de Técnicos ATOMIC Ecuador</div>
                        <h1 className="text-3xl font-extrabold">{evalResult.score} / 100 pts</h1>
                        <div className="inline-block text-sm font-extrabold px-4 py-1 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-300">
                            {evalResult.tier}
                        </div>
                        <p className="text-xs text-slate-300">
                            Mini-examen técnico: <strong>{evalResult.examScore}/{evalResult.examMax}</strong> · Checklist SOP-TEC-001: <strong>{chkDone}/{TECH_ECOSYSTEM_CHECKLIST.length}</strong>
                        </p>
                        <div className="flex flex-wrap justify-center gap-2 font-mono text-xs">
                            <span className="bg-black/40 border border-slate-700 px-3 py-1.5 rounded-lg">Eval: {evalResult.code}</span>
                            <span className="bg-black/40 border border-slate-700 px-3 py-1.5 rounded-lg">Checklist: {chkCode}</span>
                        </div>
                        <p className="text-xs text-slate-400 max-w-md mx-auto">
                            Coordinación revisará tu perfil para capacitaciones, asignación de trabajos en tu zona y proyección fija.
                        </p>
                        <button
                            type="button"
                            onClick={() => {
                                const txt = `*INGRESO COMPLETO — TÉCNICO ATOMIC*\nNombre: ${fullName}\nWhatsApp: ${phone}\nCiudad: ${city}\nEval: ${evalResult.code} (*${evalResult.score}/100 · ${evalResult.tier}*)\nChecklist: ${chkCode} (*${chkDone}/${TECH_ECOSYSTEM_CHECKLIST.length}*)`;
                                navigator.clipboard?.writeText(txt);
                            }}
                            className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                        >
                            <Copy size={13} /> Copiar Resumen Final para WhatsApp
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}
