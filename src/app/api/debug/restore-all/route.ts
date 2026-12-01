export const dynamic = 'force-dynamic';
import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { requireAdmin } from "@/lib/auth/guards"

export async function POST() {
    try {
        const auth = await requireAdmin()
        if (!auth.ok) return auth.response

        // Restauramos todos los productos marcados como eliminados
        const result = await (prisma as any).product.updateMany({
            where: { isDeleted: true },
            data: { isDeleted: false, isActive: true }
        })

        return NextResponse.json({
            success: true,
            message: `Se han restaurado ${result.count} productos.`,
            count: result.count
        })
    } catch {
        return NextResponse.json({ error: "Error interno del servidor" }, { status: 500 })
    }
}

export async function GET() {
    const auth = await requireAdmin()
    if (!auth.ok) return auth.response
    return NextResponse.json({ message: "Utiliza POST para restaurar todos los productos." })
}


