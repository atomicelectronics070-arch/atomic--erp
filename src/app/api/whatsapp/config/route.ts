export const dynamic = 'force-dynamic';
import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { requireAdmin, requireManager } from "@/lib/auth/guards"

const WHATSAPP_CONFIG_KEYS = new Set([
    'WHATSAPP_TOKEN',
    'WHATSAPP_PHONE_NUMBER_ID',
    'WHATSAPP_BUSINESS_ACCOUNT_ID',
    'WHATSAPP_VERIFY_TOKEN',
    'WHATSAPP_BOT_PLAN',
    'WHATSAPP_NEURAL_MEMORY'
])

export async function POST(req: Request) {
    try {
        const auth = await requireAdmin()
        if (!auth.ok) return auth.response

        const { key, value } = await req.json()

        if (!key || value === undefined) {
            return NextResponse.json({ error: "Key and value are required" }, { status: 400 })
        }

        // Only allow known WhatsApp config keys
        if (!WHATSAPP_CONFIG_KEYS.has(key)) {
            return NextResponse.json({ error: "Clave de configuración no permitida" }, { status: 400 })
        }

        // Never overwrite real secret if client submits masked placeholder
        if (String(value).includes('••••••••')) {
            return NextResponse.json({ success: true, key, unchanged: true })
        }

        const setting = await prisma.systemSetting.upsert({
            where: { key },
            update: { value: String(value) },
            create: {
                key,
                value: String(value),
                description: `Configuración de WhatsApp: ${key}`
            }
        })

        return NextResponse.json({ success: true, key: setting.key })
    } catch (error) {
        console.error("[WHATSAPP_CONFIG_ERROR]", error)
        return NextResponse.json({ error: "Failed to save configuration" }, { status: 500 })
    }
}

export async function GET() {
    try {
        const auth = await requireManager()
        if (!auth.ok) return auth.response

        const settings = await prisma.systemSetting.findMany({
            where: {
                key: { in: Array.from(WHATSAPP_CONFIG_KEYS) }
            }
        })

        // Mask sensitive token values
        const masked = settings.map(s => ({
            ...s,
            value: s.key === 'WHATSAPP_TOKEN' ? `${s.value.slice(0, 8)}••••••••` : s.value
        }))

        return NextResponse.json(masked)
    } catch (error) {
        return NextResponse.json({ error: "Failed to fetch settings" }, { status: 500 })
    }
}
