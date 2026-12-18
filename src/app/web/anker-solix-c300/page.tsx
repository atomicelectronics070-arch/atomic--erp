import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import AnkerSolixC300LandingClient from "@/components/landings/AnkerSolixC300LandingClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title:
    "Anker SOLIX C300 (A1722) | Generador Eléctrico Portátil 288Wh • 300W LiFePO4 | ATOMIC Ecuador",
  description:
    "Estación eléctrica portátil silenciosa Anker SOLIX C300 (A1722): batería LiFePO4 de 288Wh (3,000+ ciclos), 300W onda pura (600W SurgePad), 8 salidas (3 AC, dual 140W USB-C, 12V), recarga 0–80% en 50 min, Solar 100W MPPT y UPS <10ms.",
  openGraph: {
    title: "Anker SOLIX C300 • Generador Portátil Silencioso LiFePO4",
    description:
      "Respaldo instantáneo <10ms, 8 salidas totales, 25 dB y 4 modos de recarga incluyendo solar XT60 100W.",
    images: [{ url: "/images/anker-solix-c300/01-studio-front-c300.png" }],
  },
};

export default async function AnkerSolixC300Page() {
  let dbProduct: {
    id: string;
    name: string;
    price: number;
    compareAtPrice: number | null;
    sku: string | null;
    stock: number;
  } | null = null;

  try {
    dbProduct = await prisma.product.findFirst({
      where: { sku: "ANKER-SOLIX-C300", isDeleted: false },
      select: {
        id: true,
        name: true,
        price: true,
        compareAtPrice: true,
        sku: true,
        stock: true,
      },
    });
  } catch (err) {
    console.warn("[AnkerSolixC300Page] Error reading DB product:", err);
  }

  return <AnkerSolixC300LandingClient dbProduct={dbProduct} />;
}
