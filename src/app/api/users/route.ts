export const dynamic = 'force-dynamic';
import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { getServerSession } from "next-auth/next"
import { authOptions } from "@/lib/auth"

export async function GET() {
    try {
        const session = await getServerSession(authOptions)
        if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

        // Allow all authenticated team members to query the list of salespeople

        const users = await prisma.user.findMany({
            where: {
                isActive: true,
                status: { notIn: ["TRASH", "ARCHIVED"] },
            },
            select: { id: true, name: true, email: true, role: true },
            orderBy: { name: 'asc' }
        })
        return NextResponse.json(users)
    } catch (error) {
        return NextResponse.json({ error: "Failed to fetch users" }, { status: 500 })
    }
}


