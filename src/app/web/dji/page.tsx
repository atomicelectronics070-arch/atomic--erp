import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import DjiLandingClient, {
  LiveDjiDbProduct,
} from "@/components/landings/DjiLandingClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title:
    "Drones DJI Oficial Ecuador | Neo, Flip, Mini 4 Pro, Air 3S, Avata 2 + Goggles 3 & Mavic 4 Pro | ATOMIC",
  description:
    "Catálogo oficial DJI verificado en ATOMIC Ecuador: DJI Neo, Neo 2, DJI Flip (<249g), Mini 4K, Mini 3, Mini 4 Pro, Air 3S LiDAR, Avata 2 FPV con DJI Goggles 3 y serie profesional Mavic 3 Pro & Mavic 4 Pro 100MP.",
  openGraph: {
    title: "DJI Oficial Ecuador • Catálogo Completo ATOMIC",
    description:
      "Desde despegue en palma (Neo / Flip) y FPV con Goggles 3 (Avata 2) hasta cinematografía Hasselblad 100MP 6K (Mavic 4 Pro).",
    images: [{ url: "/images/dji/mavic-4-pro.png" }],
  },
};

export default async function DjiLandingPage() {
  const liveProductsBySku: Record<string, LiveDjiDbProduct> = {};

  try {
    const dbProducts = await prisma.product.findMany({
      where: {
        isDeleted: false,
        isActive: true,
        OR: [
          { sku: { startsWith: "DJI-" } },
          { sku: { startsWith: "dji-" } },
          { sku: { startsWith: "dron-dji-" } },
          { sku: { startsWith: "drone-dji-" } },
        ],
      },
      select: {
        id: true,
        sku: true,
        name: true,
        price: true,
        compareAtPrice: true,
        stock: true,
        images: true,
      },
    });

    for (const p of dbProducts) {
      if (!p.sku) continue;
      let firstImg: string | null = null;
      if (p.images) {
        try {
          const parsed = JSON.parse(p.images);
          if (Array.isArray(parsed) && parsed.length > 0) {
            firstImg = String(parsed[0]);
          }
        } catch {
          firstImg = null;
        }
      }
      liveProductsBySku[p.sku] = {
        id: p.id,
        sku: p.sku,
        name: p.name,
        price: p.price,
        compareAtPrice: p.compareAtPrice,
        stock: p.stock,
        image: firstImg,
      };
    }
  } catch (err) {
    console.warn("[DjiLandingPage] Error hydrating live DJI SKUs:", err);
  }

  return <DjiLandingClient liveProductsBySku={liveProductsBySku} />;
}
