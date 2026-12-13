import { NextResponse } from "next/server";
import { OpenAI } from "openai";
import { composeDeterministicSpecialistReply, extractStateFromConversation, detectDeviation, searchLiveCatalogProducts } from "@/lib/whatsapp/salesSpecialist";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
    try {
        const { context, variant, type = "suggestion" } = await req.json();

        const salesRulesPrompt = `
Eres el Especialista Comercial Senior de ATOMIC Solutions Ecuador (Quito Norte, Sector El Labrador).
Enfoque 100% VENDEDOR PROFESIONAL (prohibido temas personales o empleo).
Reglas de respuesta:
1. Confirma o pregunta qué necesita exactamente el cliente y comparte opciones de atención rápidas.
2. Solicita su ubicación (aclarando que la visita presencial de asesoría dentro de Quito es GRATIS).
3. Pregunta si tiene fecha destinada y explica el proceso (1. Definir necesidad y disponibilidad -> 2. Cita presencial o videollamada -> 3. Entrega/instalación).
4. Aclara que algunos productos están totalmente disponibles y otros bajo pedido inmediato.
5. Cero alucinaciones de precios no verificados.
        `.trim();

        const openaiKey = process.env.OPENAI_API_KEY?.trim();

        if (openaiKey) {
            try {
                const openai = new OpenAI({ apiKey: openaiKey });
                const toneInstruction =
                    variant === "friendly"
                        ? "Cálido, cercano y empático."
                        : variant === "direct"
                        ? "Muy directo, ejecutivo y conciso."
                        : "Consultivo, profesional y orientado al cierre de cita.";

                const systemPrompt =
                    type === "analysis"
                        ? `${salesRulesPrompt}\n\nAnaliza brevemente el historial, indica qué falta capturar (necesidad exacta, ubicación, fecha destinada, cita) y sugiere el siguiente paso.\n\nHISTORIAL:\n${context}`
                        : `${salesRulesPrompt}\nTONO: ${toneInstruction}\n\nHISTORIAL:\n${context}\n\nDevuelve solo el mensaje sugerido listo para WhatsApp.`;

                const completion = await openai.chat.completions.create({
                    model: "gpt-4o-mini",
                    messages: [
                        { role: "system", content: systemPrompt },
                        { role: "user", content: type === "analysis" ? "Analiza el lead y siguiente acción." : "Redacta la respuesta comercial." },
                    ],
                    temperature: 0.45,
                });

                const result = completion.choices[0]?.message?.content?.trim();
                if (result) {
                    return NextResponse.json(type === "analysis" ? { report: result } : { suggestion: result });
                }
            } catch (openaiErr) {
                console.warn("[WHATSAPP_SUGGEST_LLM_FALLBACK]", openaiErr);
            }
        }

        // Resilient specialist deterministic fallback (works with 0 external LLM dependencies)
        const rawText = String(context || "");
        const lines = rawText.split(/\r?\n/).filter(Boolean);
        const lastLine = lines[lines.length - 1] || rawText;
        const { state, justCapturedNeed, justCapturedLocation, justCapturedDate, wantsAppointmentNow } = extractStateFromConversation(
            null,
            lines.slice(0, -1).map((b) => ({ direction: "INBOUND", body: b })),
            lastLine
        );
        const deviation = detectDeviation(lastLine);
        const products = state.needQuery ? await searchLiveCatalogProducts(state.needQuery) : [];

        if (type === "analysis") {
            const report = [
                `• Necesidad: ${state.need || "Pendiente por precisar"}`,
                `• Ubicación: ${state.location || "Pendiente"} (${state.isQuito ? "Aplica visita GRATIS en Quito" : "Verificar ciudad"})`,
                `• Fecha destinada: ${state.targetDate || "Por definir"}`,
                `• Siguiente paso sugerido: Pedir dato faltante y proponer cita presencial para asesorar mejor.`,
            ].join("\n");
            return NextResponse.json({ report });
        }

        const suggestion = composeDeterministicSpecialistReply({
            contactName: "Cliente",
            currentMessage: lastLine,
            state,
            nextTurn: 1,
            products,
            deviation,
            justCapturedNeed,
            justCapturedLocation,
            justCapturedDate,
            wantsAppointmentNow,
        });

        return NextResponse.json({ suggestion });
    } catch (error) {
        console.error("[WHATSAPP_AI_ERROR]", error);
        return NextResponse.json({ error: "AI Engine Failure" }, { status: 500 });
    }
}
