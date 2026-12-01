export const dynamic = 'force-dynamic';
import { NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { prisma } from "@/lib/prisma"

function getEcuadorContext(now: Date = new Date()) {
    const dateStr = new Intl.DateTimeFormat("en-CA", {
        timeZone: "America/Guayaquil",
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
    }).format(now)

    const timeParts = new Intl.DateTimeFormat("en-GB", {
        timeZone: "America/Guayaquil",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
    }).formatToParts(now)

    const hour = Number(timeParts.find((p) => p.type === "hour")?.value || 0)
    const minute = Number(timeParts.find((p) => p.type === "minute")?.value || 0)
    const timeLabel = `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`
    const isBeforeNoon = hour < 12 || (hour === 12 && minute === 0)

    const todayStart = new Date(`${dateStr}T00:00:00-05:00`)
    const todayEnd = new Date(`${dateStr}T23:59:59.999-05:00`)

    return { dateStr, timeLabel, hour, minute, isBeforeNoon, todayStart, todayEnd }
}

function safeParseJson(raw: string | null | undefined): Record<string, any> {
    if (!raw) return {}
    try {
        const parsed = JSON.parse(raw)
        return parsed && typeof parsed === "object" ? parsed : {}
    } catch {
        return {}
    }
}

async function computeDailyAudit(userId: string, profileDataRaw: string | null | undefined) {
    const { dateStr, timeLabel, isBeforeNoon, todayStart, todayEnd } = getEcuadorContext()
    const settingKey = `self_audit_${userId}_${dateStr}`

    const [quotesTodayCount, clientsTodayCount, settingRow] = await Promise.all([
        prisma.quote.count({
            where: {
                salespersonId: userId,
                createdAt: { gte: todayStart, lte: todayEnd },
            },
        }),
        prisma.client.count({
            where: {
                salespersonId: userId,
                createdAt: { gte: todayStart, lte: todayEnd },
            },
        }),
        prisma.systemSetting.findUnique({ where: { key: settingKey } }),
    ])

    const savedAudit = safeParseJson(settingRow?.value)
    const profileJson = safeParseJson(profileDataRaw)
    const equipmentAudit = {
        hasPhone: Boolean(profileJson?.equipmentAudit?.hasPhone),
        hasComputer: Boolean(profileJson?.equipmentAudit?.hasComputer),
        hasSafeVentilatedSpace: Boolean(profileJson?.equipmentAudit?.hasSafeVentilatedSpace),
        available9to5MonFri: Boolean(profileJson?.equipmentAudit?.available9to5MonFri),
        platformLearned: Boolean(profileJson?.equipmentAudit?.platformLearned),
    }

    const postsCount = Number(savedAudit.postsCount || 0)
    const postsBeforeNoon = Boolean(savedAudit.postsBeforeNoon)
    const zoom10amAt = savedAudit.zoom10amAt ? String(savedAudit.zoom10amAt) : null
    const zoom1pmAt = savedAudit.zoom1pmAt ? String(savedAudit.zoom1pmAt) : null
    const whatsappReportedCount = Number(savedAudit.whatsappReportedCount || 0)
    const whatsappEvidence = String(savedAudit.whatsappEvidence || "")

    const effectiveContactsCount = Math.max(clientsTodayCount, whatsappReportedCount)

    const checks = {
        postsOk: postsCount >= 10 && postsBeforeNoon,
        zoom10amOk: Boolean(zoom10amAt),
        zoom1pmOk: Boolean(zoom1pmAt),
        whatsapp5Ok: effectiveContactsCount >= 5 && whatsappEvidence.trim().length >= 8,
        quote1Ok: quotesTodayCount >= 1,
    }

    const passedCount = Object.values(checks).filter(Boolean).length
    const score = passedCount * 20

    return {
        dateStr,
        ecuadorTime: timeLabel,
        isCurrentlyBeforeNoon: isBeforeNoon,
        postsCount,
        postsBeforeNoon,
        postsSubmittedAt: savedAudit.postsSubmittedAt || null,
        zoom10amAt,
        zoom1pmAt,
        clientsTodayCount,
        whatsappReportedCount,
        effectiveContactsCount,
        whatsappEvidence,
        quotesTodayCount,
        checks,
        score,
        statusLabel: score === 100 ? "CUMPLIDO_HOY" : score >= 60 ? "EN_PROGRESO" : "ATENCION",
        equipmentAudit,
    }
}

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
        const dailyAudit = await computeDailyAudit(session.user.id, user?.profileData)

        return NextResponse.json({
            ...user,
            stats: {
                clientsCount,
                quotesCount,
                salesAmount,
                commissionsAmount
            },
            dailyAudit
        })
    } catch (e) {
        console.error(e)
        return NextResponse.json({ error: "Internal server error" }, { status: 500 })
    }
}

export async function POST(req: Request) {
    try {
        const session = await getServerSession(authOptions)
        if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

        const body = await req.json()
        const action = String(body?.action || "")
        const { dateStr, timeLabel, isBeforeNoon } = getEcuadorContext()
        const settingKey = `self_audit_${session.user.id}_${dateStr}`

        const user = await prisma.user.findUnique({
            where: { id: session.user.id },
            select: { profileData: true }
        })

        if (action === "save_equipment") {
            const existingProfile = safeParseJson(user?.profileData)
            const nextProfile = {
                ...existingProfile,
                equipmentAudit: {
                    hasPhone: Boolean(body.hasPhone),
                    hasComputer: Boolean(body.hasComputer),
                    hasSafeVentilatedSpace: Boolean(body.hasSafeVentilatedSpace),
                    available9to5MonFri: Boolean(body.available9to5MonFri),
                    platformLearned: Boolean(body.platformLearned),
                    updatedAt: new Date().toISOString(),
                }
            }
            await prisma.user.update({
                where: { id: session.user.id },
                data: { profileData: JSON.stringify(nextProfile) }
            })
            const dailyAudit = await computeDailyAudit(session.user.id, JSON.stringify(nextProfile))
            return NextResponse.json({ success: true, dailyAudit })
        }

        const existingSetting = await prisma.systemSetting.findUnique({ where: { key: settingKey } })
        const current = safeParseJson(existingSetting?.value)

        if (action === "record_posts") {
            const count = Math.max(0, Math.min(30, Number(body.postsCount) || 0))
            current.postsCount = count
            current.postsSubmittedAt = timeLabel
            if (current.postsBeforeNoon !== true) {
                current.postsBeforeNoon = count >= 10 ? isBeforeNoon : false
            }
        } else if (action === "checkin_zoom_10am") {
            current.zoom10amAt = current.zoom10amAt || `${timeLabel} EC`
        } else if (action === "checkin_zoom_1pm") {
            current.zoom1pmAt = current.zoom1pmAt || `${timeLabel} EC`
        } else if (action === "save_whatsapp_evidence") {
            current.whatsappReportedCount = Math.max(0, Math.min(25, Number(body.whatsappReportedCount) || 0))
            current.whatsappEvidence = String(body.whatsappEvidence || "").trim().slice(0, 1500)
        } else {
            return NextResponse.json({ error: "Acción de auto-auditoría no válida" }, { status: 400 })
        }

        await prisma.systemSetting.upsert({
            where: { key: settingKey },
            create: { key: settingKey, value: JSON.stringify(current) },
            update: { value: JSON.stringify(current) },
        })

        const dailyAudit = await computeDailyAudit(session.user.id, user?.profileData)
        return NextResponse.json({ success: true, dailyAudit })
    } catch (e) {
        console.error("[POST /api/user/profile] audit error:", e)
        return NextResponse.json({ error: "Error guardando auto-auditoría" }, { status: 500 })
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
