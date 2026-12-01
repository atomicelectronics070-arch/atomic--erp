import crypto from "crypto"
import { prisma } from "@/lib/prisma"
import { escapeHtml } from "@/lib/auth/guards"

export interface RegistrationDraft {
    name: string
    lastName: string
    cedula: string
    cityOrigin: string
    cityResidence: string
    email: string
    phone: string
    role: string // CONSUMIDOR | SALESPERSON | TECNICO | USER | ACADEMIA
}

/**
 * Genera un código criptográfico numérico de 6 dígitos
 */
export function generateVerificationCode(): string {
    return crypto.randomInt(100000, 1000000).toString()
}

/**
 * Envía el correo electrónico con el código de confirmación.
 */
export async function sendVerificationEmail(email: string, code: string, name: string): Promise<boolean> {
    const safeName = escapeHtml(name)

    const htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="utf-8">
        <style>
            body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #040714; color: #ffffff; margin: 0; padding: 20px; }
            .card { max-width: 520px; margin: 0 auto; background-color: #090d1e; border: 1px solid rgba(6, 182, 212, 0.4); border-radius: 20px; padding: 32px; box-shadow: 0 10px 40px rgba(0,0,0,0.8); }
            .header { text-align: center; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 20px; }
            .logo { font-size: 24px; font-weight: 900; letter-spacing: 2px; color: #06b6d4; text-transform: uppercase; }
            .code-box { background: linear-gradient(135deg, rgba(6, 182, 212, 0.15), rgba(16, 185, 129, 0.15)); border: 2px dashed #06b6d4; border-radius: 16px; padding: 20px; text-align: center; margin: 24px 0; }
            .code { font-size: 38px; font-weight: 900; letter-spacing: 8px; color: #10b981; font-family: monospace; }
            .footer { font-size: 11px; color: #94a3b8; text-align: center; margin-top: 24px; border-top: 1px solid rgba(255,255,255,0.06); padding-top: 16px; }
        </style>
    </head>
    <body>
        <div class="card">
            <div class="header">
                <div class="logo">ATOMIC SOLUTIONS</div>
                <p style="font-size: 13px; color: #94a3b8; margin: 4px 0 0 0;">Ecosistema Mayorista de Seguridad & Tecnología</p>
            </div>
            <p style="font-size: 15px; margin-top: 20px;">¡Hola, <strong>${safeName}</strong>!</p>
            <p style="font-size: 13px; color: #cbd5e1; line-height: 1.6;">
                Has solicitado registrarte en la plataforma ATOMIC. Para verificar tu dirección de correo electrónico, utiliza el siguiente código de confirmación:
            </p>
            <div class="code-box">
                <div style="font-size: 11px; color: #94a3b8; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 6px;">Tu Código de Verificación</div>
                <div class="code">${escapeHtml(code)}</div>
                <div style="font-size: 11px; color: #38bdf8; margin-top: 6px;">Válido durante 24 horas</div>
            </div>
            <p style="font-size: 12px; color: #94a3b8; line-height: 1.5;">
                Ingresa este código en el chat del asistente o en la página de registro para confirmar tu correo.
            </p>
            <div class="footer">
                © 2026 ATOMIC Ecuador • Todos los derechos reservados.<br>
                Si no solicitaste este registro, puedes ignorar este mensaje.
            </div>
        </div>
    </body>
    </html>
    `

    try {
        if (process.env.RESEND_API_KEY) {
            const res = await fetch("https://api.resend.com/emails", {
                method: "POST",
                headers: {
                    "Authorization": `Bearer ${process.env.RESEND_API_KEY}`,
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    from: "ATOMIC <seguridad@atomiccotizador.shop>",
                    to: [email],
                    subject: `Tu código de verificación ATOMIC: ${code}`,
                    html: htmlContent
                })
            })
            return res.ok
        }
    } catch (err) {
        console.error("[EMAIL_DISPATCH_WARN] Falló el envío externo:", err)
        return false
    }

    return false
}

const ALLOWED_DRAFT_ROLES = new Set(["CONSUMIDOR", "USER", "SALESPERSON", "TECNICO", "ACADEMIA"])

/**
 * Crea una solicitud de registro en borrador pendiente de código (no sobreescribe cuentas existentes).
 */
export async function createOrUpdateRegistrationDraft(data: RegistrationDraft, code: string) {
    const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000)
    const cleanRole = ALLOWED_DRAFT_ROLES.has(String(data.role).toUpperCase())
        ? String(data.role).toUpperCase()
        : "CONSUMIDOR"

    const profileMetadata = {
        cityOrigin: data.cityOrigin,
        cityResidence: data.cityResidence,
        phone: data.phone,
        requestedRole: cleanRole,
        verificationCode: code,
        codeExpiresAt: expiresAt.toISOString(),
        isCodeVerified: false,
        registeredVia: "BOT_CONVERSATIONAL"
    }

    const existing = await prisma.user.findFirst({
        where: { email: data.email.toLowerCase().trim() }
    })

    if (existing) {
        throw new Error("Ya existe un registro con este correo electrónico.")
    }

    return await prisma.user.create({
        data: {
            email: data.email.toLowerCase().trim(),
            name: data.name,
            lastName: data.lastName,
            cedula: data.cedula,
            phoneNumber: data.phone,
            residenceSector: data.cityResidence,
            aspirations: data.cityOrigin,
            role: cleanRole,
            status: "PENDING_VERIFICATION",
            tempResetCode: code,
            passwordHash: "PENDING_ACTIVATION_PASSWORD",
            profileData: JSON.stringify(profileMetadata)
        }
    })
}

/**
 * Valida el código de confirmación del usuario verificando expiración y límite de usos.
 */
export async function verifyUserCode(email: string, inputCode: string): Promise<{ success: boolean; message: string; user?: any }> {
    const cleanEmail = email.toLowerCase().trim()
    const cleanCode = inputCode.trim()

    const user = await prisma.user.findFirst({
        where: { email: cleanEmail }
    })

    if (!user) {
        return { success: false, message: "No se encontró ningún registro pendiente con este correo electrónico." }
    }

    let parsedMeta: any = {}
    try {
        if (user.profileData) parsedMeta = JSON.parse(user.profileData)
    } catch (_) {}

    if (parsedMeta.codeExpiresAt && new Date(parsedMeta.codeExpiresAt).getTime() < Date.now()) {
        return { success: false, message: "El código de verificación ha expirado. Solicita uno nuevo." }
    }

    const attempts = Number(parsedMeta.verifyAttempts || 0)
    if (attempts >= 5) {
        return { success: false, message: "Demasiados intentos fallidos. Solicita un nuevo código." }
    }

    const expectedCode = user.tempResetCode || parsedMeta.verificationCode
    if (!expectedCode || expectedCode !== cleanCode) {
        parsedMeta.verifyAttempts = attempts + 1
        await prisma.user.update({
            where: { id: user.id },
            data: { profileData: JSON.stringify(parsedMeta) }
        }).catch(() => {})
        return { success: false, message: "El código ingresado es incorrecto." }
    }

    const isBuyer = user.role === "CONSUMIDOR" || user.role === "USER"
    parsedMeta.isCodeVerified = true
    parsedMeta.verifiedAt = new Date().toISOString()

    const updatedUser = await prisma.user.update({
        where: { id: user.id },
        data: {
            status: isBuyer ? "APPROVED" : "PENDING",
            isActive: isBuyer,
            tempResetCode: null,
            profileData: JSON.stringify(parsedMeta)
        }
    })

    // Crear notificación interna para el Administrador
    try {
        const adminUser = await prisma.user.findFirst({
            where: { OR: [{ role: "ADMIN" }, { role: "SUPER_ADMIN" }] }
        })
        if (adminUser) {
            await prisma.notification.create({
                data: {
                    userId: adminUser.id,
                    title: `Nueva Solicitud de Registro: ${updatedUser.name} ${updatedUser.lastName || ''}`,
                    message: `Solicita rol de ${updatedUser.role} desde ${updatedUser.residenceSector || 'Ecuador'}. Cédula: ${updatedUser.cedula}. Correo verificado: ${updatedUser.email}.`,
                    type: "REGISTRATION_REQUEST"
                }
            })
        }
    } catch (_) {}

    return {
        success: true,
        message: "¡Código verificado con éxito! Tu correo ha sido confirmado.",
        user: updatedUser
    }
}
