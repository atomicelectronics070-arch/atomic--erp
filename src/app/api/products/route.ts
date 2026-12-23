import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { getServerSession } from "next-auth/next"
import { authOptions } from "@/lib/auth"
import { isStaff } from "@/lib/roles"

export const dynamic = "force-dynamic"

export async function GET() {
    try {
        const session = await getServerSession(authOptions)
        if (!isStaff(session)) {
            return NextResponse.json({ error: "Unauthorized access to inventory" }, { status: 403 })
        }

        const products = await (prisma as any).product.findMany({
            where: {
                NOT: { isDeleted: true }
            },
            orderBy: { name: 'asc' }
        })
        return NextResponse.json(products)
    } catch (error) {
        return NextResponse.json({ error: "Failed to fetch products" }, { status: 500 })
    }
}

export async function POST(req: Request) {
    try {
        const session = await getServerSession(authOptions)
        const userRole = (session?.user as any)?.role
        if (userRole !== 'ADMIN' && userRole !== 'COORDINATOR') {
            return NextResponse.json({ error: "Unauthorized. Solo Administradores y Coordinación pueden crear productos." }, { status: 403 })
        }


        const data = await req.json()
        
        // Soporte para creación masiva (Bulk) con prevención de duplicados por nombre
        if (Array.isArray(data)) {
            const existingNames = new Set(
                (await prisma.product.findMany({ select: { name: true } }))
                    .map(p => p.name.trim().toLowerCase())
            );

            const filteredData = data.filter(p => p.name && !existingNames.has(p.name.trim().toLowerCase()));

            if (filteredData.length === 0) {
                return NextResponse.json({ success: true, count: 0, message: "Todos los productos ya existían (Duplicados omitidos)" })
            }

            const products = await (prisma as any).product.createMany({
                data: filteredData.map(p => {
                    const isConsult = Boolean(p.isConsultOnly) || /consultar|cotizar/i.test(String(p.price ?? ''))
                    const baseKw = String(p.keywords || '').trim()
                    const kw = isConsult ? (/\bconsultar\b/i.test(baseKw) ? baseKw : (baseKw ? `CONSULTAR,${baseKw}` : 'CONSULTAR')) : (baseKw || null)
                    return {
                        name: p.name.trim(),
                        description: p.description || '',
                        price: isConsult ? 0 : (parseFloat(p.price) || 0),
                        sku: p.sku || null,
                        images: p.images || null,
                        isActive: p.isActive ?? true,
                        featured: p.featured ?? false,
                        stock: p.stock ?? 0,
                        keywords: kw,
                        specs: p.specs || null,
                        provider: p.provider || null,
                    }
                }),
                skipDuplicates: true 
            })
            return NextResponse.json({ success: true, count: products.count })
        }

        // Creación individual con prevención de duplicados
        const cleanName = data.name.trim();
        const existing = await prisma.product.findFirst({
            where: { name: { equals: cleanName, mode: 'insensitive' } }
        });

        const isConsultSingle = Boolean(data.isConsultOnly) || /consultar|cotizar/i.test(String(data.price ?? ''))
        const parsedSinglePrice = isConsultSingle ? 0 : (parseFloat(data.price) || 0)
        const baseKwSingle = String(data.keywords || '').trim()
        const singleKw = isConsultSingle
            ? (/\bconsultar\b/i.test(baseKwSingle) ? baseKwSingle : (baseKwSingle ? `CONSULTAR,${baseKwSingle}` : 'CONSULTAR'))
            : (baseKwSingle || null)

        if (existing) {
            // Actualizar producto existente conservando proveedor y margen
            const updated = await prisma.product.update({
                where: { id: existing.id },
                data: {
                    price: isConsultSingle ? 0 : (parseFloat(data.price) || existing.price),
                    provider: data.provider || existing.provider,
                    images: data.images || existing.images,
                    description: data.description || existing.description,
                    keywords: singleKw ?? existing.keywords,
                    stock: data.stock !== undefined ? data.stock : existing.stock
                }
            });
            return NextResponse.json(updated);
        }

        const product = await prisma.product.create({
            data: {
                name: cleanName,
                description: data.description || '',
                price: parsedSinglePrice,
                sku: data.sku || null,
                images: data.images || null,
                isActive: data.isActive ?? true,
                featured: data.featured ?? false,
                stock: data.stock ?? 0,
                keywords: singleKw,
                specs: data.specs || null,
                provider: data.provider || null,
            }
        })
        return NextResponse.json(product)
    } catch (error) {
        console.error("Create product error:", error)
        return NextResponse.json({ error: "Failed to create product" }, { status: 500 })
    }
}
