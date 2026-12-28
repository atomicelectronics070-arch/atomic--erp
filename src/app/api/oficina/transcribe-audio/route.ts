export const dynamic = "force-dynamic";
export const maxDuration = 30;

import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

const MAX_BYTES = 5 * 1024 * 1024; // 5 MB max per short chunk

const HALLUCINATIONS = new Set([
    "",
    ".",
    "..",
    "...",
    "[silencio]",
    "(silencio)",
    "silencio",
    "[ruido]",
    "(ruido)",
    "[música]",
    "(música)",
    "subtítulos por la comunidad de amara.org",
    "gracias por ver el video",
]);

function cleanTranscription(raw: string): string {
    const cleaned = String(raw || "")
        .replace(/```[\s\S]*?```/g, "")
        .replace(/^["'`«»]+|["'`«»]+$/g, "")
        .replace(/\s+/g, " ")
        .trim();
    if (!cleaned) return "";
    if (HALLUCINATIONS.has(cleaned.toLowerCase())) return "";
    return cleaned.slice(0, 1000);
}

async function transcribeWithGemini(base64: string, mimeType: string, lang: string): Promise<string | null> {
    const apiKey = process.env.GOOGLE_GEMINI_API_KEY || process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === "your_gemini_api_key_here") return null;

    const langLabel = lang.startsWith("en") ? "inglés" : "español";
    const models = ["gemini-2.5-flash", "gemini-2.0-flash"];

    for (const model of models) {
        try {
            const res = await fetch(
                `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
                {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    signal: AbortSignal.timeout(18000),
                    body: JSON.stringify({
                        contents: [
                            {
                                role: "user",
                                parts: [
                                    {
                                        text: `Transcribe literalmente en ${langLabel} únicamente lo que dice la voz humana en este fragmento de reunión. Si solo hay silencio, ruido de fondo, tos o audio ininteligible, responde vacío (nada). No inventes, no resumas, no agregues comillas ni explicaciones.`,
                                    },
                                    {
                                        inlineData: {
                                            mimeType: mimeType || "audio/webm",
                                            data: base64,
                                        },
                                    },
                                ],
                            },
                        ],
                        generationConfig: {
                            temperature: 0,
                            maxOutputTokens: 256,
                        },
                    }),
                }
            );
            if (!res.ok) continue;
            const data = await res.json();
            const text = data?.candidates?.[0]?.content?.parts?.[0]?.text || "";
            return cleanTranscription(text);
        } catch {
            // Try next model
        }
    }
    return null;
}

async function transcribeWithWhisperEndpoint(
    endpoint: string,
    apiKey: string,
    model: string,
    file: File,
    lang: string
): Promise<string | null> {
    try {
        const fd = new FormData();
        fd.append("file", file, file.name || "chunk.webm");
        fd.append("model", model);
        fd.append("language", lang.slice(0, 2) || "es");
        fd.append("temperature", "0");

        const res = await fetch(endpoint, {
            method: "POST",
            headers: { Authorization: `Bearer ${apiKey}` },
            body: fd,
            signal: AbortSignal.timeout(18000),
        });
        if (!res.ok) return null;
        const data = await res.json();
        return cleanTranscription(data?.text || "");
    } catch {
        return null;
    }
}

export async function POST(req: Request) {
    try {
        const session = await getServerSession(authOptions);
        if (!session?.user) {
            return NextResponse.json({ error: "No autenticado" }, { status: 401 });
        }

        const formData = await req.formData();
        const file = formData.get("audio") as File | null;
        const lang = String(formData.get("lang") || "es-EC").trim();

        if (!file || file.size < 1024) {
            return NextResponse.json({ ok: true, text: "", skipped: true });
        }
        if (file.size > MAX_BYTES) {
            return NextResponse.json({ error: "Fragmento de audio demasiado grande" }, { status: 413 });
        }

        const mimeType = (file.type || "audio/webm").split(";")[0].trim().toLowerCase();
        const buf = Buffer.from(await file.arrayBuffer());
        const base64 = buf.toString("base64");

        // 1. Prefer Groq Whisper if configured (fastest)
        const groqKey = process.env.GROQ_API_KEY;
        if (groqKey) {
            const text = await transcribeWithWhisperEndpoint(
                "https://api.groq.com/openai/v1/audio/transcriptions",
                groqKey,
                "whisper-large-v3-turbo",
                file,
                lang
            );
            if (text !== null) {
                return NextResponse.json({ ok: true, text, provider: "groq" });
            }
        }

        // 2. OpenAI Whisper if configured
        const openaiKey = process.env.OPENAI_API_KEY;
        if (openaiKey) {
            const text = await transcribeWithWhisperEndpoint(
                "https://api.openai.com/v1/audio/transcriptions",
                openaiKey,
                "whisper-1",
                file,
                lang
            );
            if (text !== null) {
                return NextResponse.json({ ok: true, text, provider: "openai" });
            }
        }

        // 3. Gemini Flash (multimodal audio, already configured on Render!)
        const geminiText = await transcribeWithGemini(base64, mimeType, lang);
        if (geminiText !== null) {
            return NextResponse.json({ ok: true, text: geminiText, provider: "gemini" });
        }

        return NextResponse.json(
            { ok: false, error: "Motor de transcripción del servidor no disponible temporalmente." },
            { status: 503 }
        );
    } catch (e: any) {
        console.error("oficina transcribe-audio error:", e);
        return NextResponse.json({ ok: false, error: e?.message || "Error interno" }, { status: 500 });
    }
}
