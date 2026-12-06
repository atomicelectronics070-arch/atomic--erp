import { Metadata } from "next"
import { prisma } from "@/lib/prisma"
import TransformadoresClient from "./PageClient"
import {
  TRANSFORMADORES_CATEGORY_SLUG,
  TRANSFORMADORES_VARIANTS,
} from "@/lib/transformadoresCatalog"

export const dynamic = "force-dynamic"
export const revalidate = 0

export const metadata: Metadata = {
  title: "Transformadores & Fuentes de Poder (10 Variantes en Ecuador) | ATOMIC",
  description:
    "Catálogo completo de las 10 variantes de transformadores más usadas y vendidas en Ecuador: 12V 1A, 12V 2A, 12V 3A, 12V 5A, 12V 10A, 12V 20A, 5V 2A, 9V 1A, 24V 2A DC y 16.5V AC 40VA para alarmas, CCTV, routers y POS.",
  openGraph: {
    title: "Transformadores & Fuentes 12V / 5V / 9V / 24V / 16.5V AC | ATOMIC Ecuador",
    description:
      "Selector de 10 variantes de voltaje y amperaje con envío nacional y garantía.",
    type: "website",
  },
}

export default async function TransformadoresPage() {
  const dbRows = await prisma.product.findMany({
    where: {
      isDeleted: false,
      isActive: true,
      category: { slug: TRANSFORMADORES_CATEGORY_SLUG },
    },
    select: {
      id: true,
      sku: true,
      name: true,
      price: true,
      stock: true,
      images: true,
      description: true,
    },
  })

  const dbBySku = new Map(dbRows.map((row) => [row.sku || "", row]))

  const items = TRANSFORMADORES_VARIANTS.map((spec) => {
    const row = dbBySku.get(spec.sku)
    let img = spec.image
    if (row?.images) {
      try {
        const parsed = JSON.parse(row.images)
        if (Array.isArray(parsed) && parsed[0]) img = parsed[0]
      } catch {}
    }
    return {
      ...spec,
      dbId: row?.id || spec.sku,
      name: row?.name || spec.name,
      pvp: row?.price ?? spec.pvp,
      stock: row?.stock ?? spec.stock,
      image: img,
      description: row?.description || spec.description,
    }
  })

  return <TransformadoresClient items={items} />
}
