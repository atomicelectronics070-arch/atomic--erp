"use server"

import { prisma } from "../prisma"
import { revalidatePath } from "next/cache"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { isAdministrativeUser } from "@/lib/auth/crmAccess"

export async function fetchFeed(page = 1, limit = 20) {
    try {
        const skip = (page - 1) * limit
        const posts = await prisma.socialPost.findMany({
            skip,
            take: limit,
            orderBy: { createdAt: "desc" },
            include: {
                author: {
                    select: { id: true, name: true, role: true }
                },
                likes: {
                    select: { userId: true }
                },
                comments: {
                    orderBy: { createdAt: "asc" },
                    include: {
                        author: { select: { id: true, name: true, role: true } }
                    }
                },
                tags: {
                    include: {
                        user: { select: { id: true, name: true } }
                    }
                }
            }
        })
        return { success: true, posts }
    } catch (error: any) {
        console.error("Error fetching feed:", error)
        return { success: false, error: error.message }
    }
}

export async function createPost(authorId: string, content: string, mediaUrls?: string, tags?: string[]) {
    try {
        const post = await prisma.socialPost.create({
            data: {
                authorId,
                content,
                mediaUrls: mediaUrls || null,
                tags: tags && tags.length > 0 ? {
                    create: tags.map(userId => ({ userId }))
                } : undefined
            },
            include: {
                author: { select: { id: true, name: true, role: true } },
                likes: true,
                comments: true,
                tags: { include: { user: { select: { id: true, name: true } } } }
            }
        })
        revalidatePath("/dashboard")
        return { success: true, post }
    } catch (error: any) {
        console.error("Error creating post:", error)
        return { success: false, error: error.message }
    }
}

export async function toggleLike(postId: string, userId: string) {
    try {
        const existingLike = await prisma.socialLike.findUnique({
            where: { postId_userId: { postId, userId } }
        })

        if (existingLike) {
            await prisma.socialLike.delete({
                where: { postId_userId: { postId, userId } }
            })
        } else {
            await prisma.socialLike.create({
                data: { postId, userId }
            })
        }
        revalidatePath("/dashboard")
        return { success: true, liked: !existingLike }
    } catch (error: any) {
        console.error("Error toggling like:", error)
        return { success: false, error: error.message }
    }
}

export async function addComment(postId: string, authorId: string, content: string) {
    try {
        if (!content.trim()) return { success: false, error: "Comment cannot be empty" }
        const comment = await prisma.socialComment.create({
            data: {
                postId,
                authorId,
                content
            },
            include: {
                author: { select: { id: true, name: true, role: true } }
            }
        })
        revalidatePath("/dashboard")
        return { success: true, comment }
    } catch (error: any) {
        console.error("Error adding comment:", error)
        return { success: false, error: error.message }
    }
}

export async function getUsersForTagging() {
    try {
        const users = await prisma.user.findMany({
            where: {
                isActive: true,
                status: { notIn: ["TRASH", "ARCHIVED"] },
            },
            select: { id: true, name: true, role: true },
            orderBy: { name: "asc" }
        })
        return { success: true, users }
    } catch (error: any) {
        console.error("Error fetching users for tagging:", error)
        return { success: false, error: error.message }
    }
}

export async function getSalesRanking(_ignored?: boolean) {
    try {
        const session = await getServerSession(authOptions)
        const includePrivateSales = isAdministrativeUser(session?.user as any)
        const [users, attendanceRows, waMsgGroups, waConvGroups, quoteGroups] = await Promise.all([
            prisma.user.findMany({
                where: {
                    isActive: true,
                    status: { notIn: ["TRASH", "ARCHIVED"] },
                },
                select: {
                    id: true,
                    name: true,
                    email: true,
                    role: true,
                    updatedAt: true,
                    _count: {
                        select: {
                            clients: true,
                        }
                    },
                    transactions: {
                        where: { status: "PAGADO" },
                        orderBy: { date: "desc" },
                        select: {
                            id: true,
                            amount: true,
                            profit: true,
                            date: true,
                            type: true,
                            client: true,
                            quoteNumber: true,
                        }
                    }
                }
            }),
            prisma.systemSetting.findMany({
                where: { key: { startsWith: "attendance_" } },
                select: { key: true, updatedAt: true }
            }),
            prisma.wAMessage.groupBy({
                by: ["senderId"],
                where: { senderId: { not: null } },
                _count: { id: true },
                _max: { createdAt: true },
            }),
            prisma.wAConversation.groupBy({
                by: ["ownerId"],
                where: { ownerId: { not: null } },
                _count: { id: true },
                _max: { updatedAt: true },
            }),
            prisma.quote.groupBy({
                by: ["salespersonId"],
                _count: { id: true },
                _sum: { total: true },
                _max: { createdAt: true },
            }),
        ])

        const attByUser: Record<string, { count: number; lastIso: string | null }> = {}
        for (const r of attendanceRows) {
            const parts = r.key.split("_")
            const uid = parts[1]
            if (!uid) continue
            if (!attByUser[uid]) attByUser[uid] = { count: 0, lastIso: null }
            attByUser[uid].count += 1
            const dt = parts[2] && /^\d{4}-\d{2}-\d{2}$/.test(parts[2]) ? `${parts[2]}T12:00:00.000Z` : r.updatedAt.toISOString()
            if (!attByUser[uid].lastIso || dt > attByUser[uid].lastIso!) attByUser[uid].lastIso = dt
        }

        const waMsgByUser: Record<string, { count: number; lastIso: string | null }> = {}
        for (const g of waMsgGroups) {
            if (!g.senderId) continue
            waMsgByUser[g.senderId] = {
                count: g._count.id,
                lastIso: g._max.createdAt ? g._max.createdAt.toISOString() : null,
            }
        }

        const waConvByUser: Record<string, { count: number; lastIso: string | null }> = {}
        for (const g of waConvGroups) {
            if (!g.ownerId) continue
            waConvByUser[g.ownerId] = {
                count: g._count.id,
                lastIso: g._max.updatedAt ? g._max.updatedAt.toISOString() : null,
            }
        }

        const quoteByUser: Record<string, { count: number; total: number; lastIso: string | null }> = {}
        for (const g of quoteGroups) {
            quoteByUser[g.salespersonId] = {
                count: g._count.id,
                total: Number(g._sum.total || 0),
                lastIso: g._max.createdAt ? g._max.createdAt.toISOString() : null,
            }
        }

        const ranking = users.map(user => {
            const salesAmount = user.transactions.reduce((sum, tx) => sum + Number(tx.amount || 0), 0)
            const totalProfit = user.transactions.reduce((sum, tx) => sum + Number(tx.profit || tx.amount || 0), 0)
            const salesCount = user.transactions.length
            const quotesInfo = quoteByUser[user.id] || { count: 0, total: 0, lastIso: null }
            const contactsCount = user._count.clients
            const waConvsCount = waConvByUser[user.id]?.count || 0
            const waMsgsCount = waMsgByUser[user.id]?.count || 0
            const attendanceCount = attByUser[user.id]?.count || 0

            const salesItems = user.transactions.map((tx) => ({
                id: tx.id,
                amount: Number(tx.amount || 0),
                date: tx.date ? new Date(tx.date).toISOString().slice(0, 10) : "",
                summary: tx.type || "Venta de equipo",
                ...(includePrivateSales
                    ? { client: tx.client || "", quoteNumber: tx.quoteNumber || "" }
                    : {}),
            }))

            let salesPoints = 0
            user.transactions.forEach(tx => {
                const val = Number(tx.amount || tx.profit || 0)
                if (val > 1000) salesPoints += 15
                else if (val >= 300) salesPoints += 10
                else if (val >= 100) salesPoints += 8
                else if (val > 0) salesPoints += 3
            })

            const quotePoints = quotesInfo.count * 2
            const attendancePoints = attendanceCount * 1
            const waPoints = Math.min(20, Math.floor(waMsgsCount / 5))
            const totalPoints = salesPoints + quotePoints + attendancePoints + waPoints

            const dates = [
                attByUser[user.id]?.lastIso,
                waMsgByUser[user.id]?.lastIso,
                waConvByUser[user.id]?.lastIso,
                quotesInfo.lastIso,
                user.transactions[0]?.date ? new Date(user.transactions[0].date).toISOString() : null,
            ].filter(Boolean) as string[]
            const lastOperationalAt = dates.sort().pop() || null
            const hasActivity = (salesCount + quotesInfo.count + contactsCount + waConvsCount + waMsgsCount + attendanceCount) > 0

            return {
                id: user.id,
                name: user.name || user.email.split('@')[0],
                email: user.email,
                role: user.role,
                salesCount,
                salesAmount,
                salesItems,
                totalProfit,
                quotesCount: quotesInfo.count,
                quotesTotal: quotesInfo.total,
                contactsCount,
                waConvsCount,
                waMsgsCount,
                attendanceCount,
                points: totalPoints,
                score: totalPoints,
                hasActivity,
                lastOperationalAt,
            }
        }).sort((a, b) => b.points - a.points || b.salesAmount - a.salesAmount || b.quotesCount - a.quotesCount || b.waMsgsCount - a.waMsgsCount)

        return { success: true, ranking }
    } catch (error: any) {
        console.error("Error fetching ranking:", error)
        return { success: false, error: error.message }
    }
}

export async function deletePost(postId: string, userId: string) {
    try {
        console.log("Attempting to delete post:", postId, "by user:", userId);
        
        const post = await prisma.socialPost.findUnique({
            where: { id: postId },
            select: { authorId: true }
        })
        if (!post) return { success: false, error: "La publicaci�n no existe." }

        const user = await prisma.user.findUnique({
            where: { id: userId },
            select: { role: true }
        })

        console.log("User role:", user?.role, "Post author:", post.authorId);

        const isAdmin = user?.role === "ADMIN" || user?.role === "MANAGEMENT" || user?.role === "ADMINISTRADOR" || user?.role === "GERENCIA";
        const isOwner = post.authorId === userId;

        if (!isAdmin && !isOwner) {
            return { success: false, error: `No autorizado. Tu rol es ${user?.role || "desconocido"}.` }
        }

        // Cascade delete should handle it but we do it manually to be safe
        await prisma.socialLike.deleteMany({ where: { postId } })
        await prisma.socialComment.deleteMany({ where: { postId } })
        await prisma.socialTag.deleteMany({ where: { postId } })
        await prisma.socialPost.delete({ where: { id: postId } })

        console.log("Post deleted successfully");
        return { success: true }
    } catch (error: any) {
        console.error("Delete post error:", error)
        return { success: false, error: error.message }
    }
}