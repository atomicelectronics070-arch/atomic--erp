export const dynamic = 'force-dynamic';
import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import bcrypt from "bcryptjs"
import { sendWhatsAppMessage } from "@/lib/whatsapp/service"

export async function POST(req: Request) {
    try {
        const body: any = await req.json()
        const { name, lastName, cedula: rawCedula, phone, email: rawEmail, password, role } = body
        const email = rawEmail?.trim().toLowerCase()

        // Validaciones básicas
        if (!name?.trim()) {
            return NextResponse.json({ error: "El nombre es obligatorio" }, { status: 400 })
        }
        if (!email || !email.includes("@")) {
            return NextResponse.json({ error: "Ingresa un correo electrónico válido" }, { status: 400 })
        }
        if (!password || String(password).length < 8) {
            return NextResponse.json({ error: "La contraseña debe tener al menos 8 caracteres" }, { status: 400 })
        }

        // Verificar si ya existe el email
        const existingUser = await prisma.user.findUnique({ where: { email } })
        if (existingUser) {
            return NextResponse.json({ error: "Ya existe una cuenta con ese correo electrónico" }, { status: 400 })
        }

        const passwordHash = await bcrypt.hash(password, 10)

        const ALLOWED_SIGNUP_ROLES = new Set(["CONSUMIDOR", "USER", "SALESPERSON", "TECNICO", "ACADEMIA"])
        const rawRole = String(role || "CONSUMIDOR").trim().toUpperCase()
        const assignedRole = ALLOWED_SIGNUP_ROLES.has(rawRole) ? rawRole : "CONSUMIDOR"
        const isPublicConsumer = assignedRole === "CONSUMIDOR" || assignedRole === "USER" || assignedRole === "ACADEMIA"
        const initialStatus = isPublicConsumer ? "APPROVED" : "PENDING"

        const cedula = rawCedula?.trim() || `REG-${Date.now()}-${Math.random().toString(36).substring(2, 6).toUpperCase()}`

        const user = await prisma.user.create({
            data: {
                name: name.trim(),
                lastName: (lastName || "").trim(),
                cedula,
                phoneNumber: phone ? String(phone).trim() : null,
                email,
                passwordHash,
                status: initialStatus,
                role: assignedRole,
                isActive: isPublicConsumer,
                profileData: `Registro web | Rol solicitado: ${assignedRole}`,
            },
        })

        // ── Notificación al Admin por WhatsApp solo con ADMIN_ACTION_TOKEN configurado ──
        const adminPhone = process.env.ADMIN_PHONE || "593969043453"
        const actionToken = process.env.ADMIN_ACTION_TOKEN
        const baseUrl = process.env.NEXTAUTH_URL || "https://atomiccotizador.shop"
        const linksText = actionToken
            ? `\n\n🟢 *APROBAR:* ${baseUrl}/api/auth/manage-user?action=approve&userId=${user.id}&token=${encodeURIComponent(actionToken)}\n🔴 *RECHAZAR:* ${baseUrl}/api/auth/manage-user?action=reject&userId=${user.id}&token=${encodeURIComponent(actionToken)}`
            : ""

        const adminMsg =
            `🔔 *NUEVO REGISTRO ATOMIC ERP*\n\n` +
            `👤 *Nombre:* ${user.name}\n` +
            `📧 *Email:* ${user.email}\n` +
            `🎭 *Rol:* ${assignedRole}\n` +
            `📌 *Estado:* ${initialStatus}${linksText}`

        try {
            await sendWhatsAppMessage(adminPhone, adminMsg)
        } catch (e) {
            console.error("WhatsApp Admin Notify Error:", e)
        }

        return NextResponse.json({
            message: "¡Cuenta creada exitosamente! Bienvenido a ATOMIC.",
            user: { id: user.id, email: user.email, name: user.name, status: initialStatus },
        }, { status: 201 })

    } catch (error: any) {
        console.error("Registration error:", error)
        // Error de constraint único de Prisma
        if (error?.code === "P2002") {
            return NextResponse.json({ error: "Ya existe una cuenta con ese correo electrónico." }, { status: 400 })
        }
        return NextResponse.json({ error: "Error al crear la cuenta. Intenta de nuevo." }, { status: 500 })
    }
}
