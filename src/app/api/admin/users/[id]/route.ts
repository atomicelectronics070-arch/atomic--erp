export const dynamic = 'force-dynamic';
import { NextResponse } from "next/server"
import crypto from "crypto"
import { prisma } from "@/lib/prisma"
import bcrypt from "bcryptjs"
import { requireManager, hasAnyRole, ADMIN_ROLES } from "@/lib/auth/guards"

const ALLOWED_ROLES = new Set([
    "ADMIN",
    "MANAGEMENT",
    "COORDINATOR",
    "SALESPERSON",
    "TECNICO",
    "EDICION",
    "ACADEMIA",
    "CURSOS",
    "CONSUMIDOR",
    "USER",
])

// PATCH /api/admin/users/[id]
// Toggle status, update info, roles, permissions or reset password
export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
    try {
        const { id } = await params
        const auth = await requireManager()
        if (!auth.ok) return auth.response
        const { session } = auth

        const body = await req.json()
        const { isActive, name, email, role, approveReset, status, profileData, area } = body

        const updateData: any = {}
        
        if (typeof isActive === 'boolean') updateData.isActive = isActive
        if (name) updateData.name = String(name).trim()
        if (email) updateData.email = String(email).trim().toLowerCase()
        if (role !== undefined) {
            if (!hasAnyRole(session, ADMIN_ROLES)) {
                return NextResponse.json({ error: "Solo un ADMIN puede modificar roles de usuario" }, { status: 403 })
            }
            const normalizedRole = String(role).trim().toUpperCase()
            if (!ALLOWED_ROLES.has(normalizedRole)) {
                return NextResponse.json({ error: "Rol inválido" }, { status: 400 })
            }
            updateData.role = normalizedRole
        }
        if (status) updateData.status = String(status).trim().toUpperCase()
        
        let mergedProfileData: any = null
        if (profileData !== undefined || area !== undefined) {
            try {
                const existing = await prisma.user.findUnique({ where: { id }, select: { profileData: true } })
                const existingParsed = existing?.profileData ? JSON.parse(existing.profileData) : {}
                const newParsed = typeof profileData === 'string' ? JSON.parse(profileData) : (profileData || {})
                mergedProfileData = { ...existingParsed, ...newParsed }
                if (area !== undefined) mergedProfileData.area = area
                updateData.profileData = JSON.stringify(mergedProfileData)
            } catch {
                updateData.profileData = typeof profileData === 'string' ? profileData : JSON.stringify(profileData || {})
            }
        }

        // Generation of Emergency Temp Code using CSPRNG
        let generatedTempCode: string | undefined
        if (approveReset) {
            generatedTempCode = `ATOMIC-${crypto.randomInt(100000, 1000000)}`
            const hashedTemp = await bcrypt.hash(generatedTempCode, 10)
            updateData.passwordHash = hashedTemp
            updateData.tempResetCode = generatedTempCode
            updateData.resetRequested = false
        }

        const user = await prisma.user.update({
            where: { id },
            data: updateData,
            select: {
                id: true,
                name: true,
                lastName: true,
                email: true,
                role: true,
                status: true,
                isActive: true,
                resetRequested: true,
                profileData: true,
                updatedAt: true,
            }
        })

        return NextResponse.json({
            success: true,
            user,
            ...(generatedTempCode ? { tempResetCode: generatedTempCode } : {}),
            message: "User updated successfully"
        })

    } catch (error) {
        console.error("Admin user PATCH error:", error)
        return NextResponse.json({ error: "Internal server error" }, { status: 500 })
    }
}

// DELETE /api/admin/users/[id]
export async function DELETE(req: Request, { params }: { params: Promise<{ id: string }> }) {
    try {
        const { id } = await params
        const { requireDirector } = await import("@/lib/auth/guards")
        const auth = await requireDirector()
        if (!auth.ok) return auth.response
        const { session } = auth

        // We delete only if it's not deleting themselves
        if ((session.user as any).id === id) {
            return NextResponse.json({ error: "Cannot delete yourself" }, { status: 400 })
        }

        await prisma.user.delete({
            where: { id }
        })

        return NextResponse.json({ success: true, message: "User deleted successfully" })

    } catch (error) {
        console.error("Admin user DELETE error:", error)
        return NextResponse.json({ error: "Internal server error" }, { status: 500 })
    }
}
