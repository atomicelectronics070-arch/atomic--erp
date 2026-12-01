export const dynamic = 'force-dynamic';
import { NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { prisma } from "@/lib/prisma"

export async function GET() {
    try {
        const session = await getServerSession(authOptions)
        if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

        const [user, clientsCount, quotesCount, transactions] = await Promise.all([
            prisma.user.findUnique({
                where: { id: session.user.id },
                select: {
                    id: true,
                    name: true,
                    lastName: true,
                    email: true,
                    phoneNumber: true,
                    residenceSector: true,
                    profilePicture: true,
                    role: true,
                    profileData: true,
                    area: true
                }
            }),
            prisma.client.count({ where: { salespersonId: session.user.id } }),
            prisma.quote.count({ where: { salespersonId: session.user.id } }),
            prisma.transaction.findMany({
                where: { salespersonId: session.user.id, status: { in: ['APROBADO', 'FACTURADO', 'PAGADO'] } },
                select: { amount: true, profit: true }
            })
        ])

        const salesAmount = transactions.reduce((acc, t) => acc + (t.amount || 0), 0)
        const commissionsAmount = transactions.reduce((acc, t) => acc + (t.profit || 0), 0)

        return NextResponse.json({
            ...user,
            stats: {
                clientsCount,
                quotesCount,
                salesAmount,
                commissionsAmount
            }
        })
    } catch (e) {
        return NextResponse.json({ error: "Internal server error" }, { status: 500 })
    }
}

export async function PATCH(req: Request) {
    try {
        const session = await getServerSession(authOptions)
        if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

        const body = await req.json()
        const { name, lastName, phoneNumber, residenceSector, profilePicture, requestRoleChange } = body

        const updateData: any = {}
        if (name) updateData.name = String(name).trim()
        if (lastName !== undefined) updateData.lastName = String(lastName).trim()
        if (phoneNumber !== undefined) updateData.phoneNumber = String(phoneNumber).trim()
        if (residenceSector !== undefined) updateData.residenceSector = String(residenceSector).trim()
        if (profilePicture) {
            const pic = String(profilePicture).trim()
            if (/^(\/|https?:\/\/)/i.test(pic)) {
                updateData.profilePicture = pic
            }
        }

        if (requestRoleChange) {
            const admin = await prisma.user.findFirst({ where: { role: 'ADMIN' } })
            if (admin) {
                await prisma.internalMessage.create({
                    data: {
                        senderId: session.user.id,
                        receiverId: admin.id,
                        subject: "SOLICITUD DE CAMBIO DE ROL",
                        content: `El usuario ${session.user.name} ha solicitado un cambio de rol a: ${String(requestRoleChange)}.`,
                        type: "URGENTE"
                    }
                })
            }
        }

        const user = await prisma.user.update({
            where: { id: session.user.id },
            data: updateData,
            select: {
                id: true,
                name: true,
                lastName: true,
                email: true,
                phoneNumber: true,
                residenceSector: true,
                profilePicture: true,
                role: true,
                area: true
            }
        })

        return NextResponse.json({ success: true, user })
    } catch (e) {
        console.error(e)
        return NextResponse.json({ error: "Internal server error" }, { status: 500 })
    }
}
