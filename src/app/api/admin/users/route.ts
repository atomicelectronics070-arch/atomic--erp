export const dynamic = 'force-dynamic';
import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { requireStaff, hasAnyRole, MANAGER_ROLES, DIRECTOR_ROLES } from "@/lib/auth/guards"

// GET /api/admin/users
// Returns approved users directory for staff (or all statuses + admin fields for managers/directors)
export async function GET(req: Request) {
    try {
        const auth = await requireStaff()
        if (!auth.ok) return auth.response
        const { session } = auth

        const { searchParams } = new URL(req.url)
        const statusFilter = searchParams.get("status") // optional: "APPROVED" | "ALL"
        const roleFilter = searchParams.get("role")

        const isManager = hasAnyRole(session, MANAGER_ROLES)
        const isDirector = hasAnyRole(session, DIRECTOR_ROLES)

        // Build where clause
        const where: any = {}
        if (statusFilter === "ALL" && isManager) {
            // Managers & directors can see all statuses
        } else if (statusFilter && statusFilter !== "ALL" && isManager) {
            where.status = statusFilter
        } else {
            where.status = { in: ["APPROVED", "ACTIVE"] }
            where.isActive = true
        }

        if (roleFilter) {
            where.role = { contains: roleFilter }
        }

        const users = await prisma.user.findMany({
            where,
            select: {
                id: true,
                name: true,
                lastName: true,
                email: true,
                role: true,
                status: true,
                isActive: true,
                resetRequested: isManager,
                tempResetCode: isDirector,
                aspirations: isManager,
                residenceSector: true,
                profileData: isManager,
                profilePicture: true,
                phoneNumber: true,
                cedula: isDirector,
                createdAt: true,
            },
            orderBy: [
                { role: "asc" },
                { name: "asc" }
            ]
        })

        return NextResponse.json({ users })

    } catch (error) {
        console.error("Admin users GET error:", error)
        return NextResponse.json({ error: "Internal server error" }, { status: 500 })
    }
}
