import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import AsesoriaParqueaderosClient from "@/components/landings/AsesoriaParqueaderosClient";
import { PARQUEADEROS_PRODUCT_DEFAULTS } from "@/lib/data/parqueaderosIntegracionContent";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title:
    "Asesoría para Integración de Parqueaderos Inteligentes | Tótems a Medida & Barreras | ATOMIC",
  description:
    "Diseño e integración integral de parqueaderos inteligentes en Ecuador: elaboración de tótems a medida (autos y camiones), validación QR, facial, TAG UHF, tarjetas RFID, palma/huella, cámaras LPR, aplicativo móvil y barreras Brushless.",
  openGraph: {
    title: "Asesoría para Integración de Parqueaderos Inteligentes | ATOMIC",
    description:
      "Automatización vehicular completa: Tótems a medida, control multimodal, software cloud y barreras de alto tráfico.",
    images: [{ url: PARQUEADEROS_PRODUCT_DEFAULTS.images[0] }],
  },
};

export default async function AsesoriaParqueaderosPage() {
  let dbProduct: {
    id: string;
    name: string;
    price: number;
    compareAtPrice: number | null;
    sku: string | null;
  } | null = null;

  try {
    dbProduct = await prisma.product.findFirst({
      where: { sku: PARQUEADEROS_PRODUCT_DEFAULTS.sku, isDeleted: false },
      select: {
        id: true,
        name: true,
        price: true,
        compareAtPrice: true,
        sku: true,
      },
    });
  } catch (err) {
    console.warn("[AsesoriaParqueaderosPage] Error reading DB product:", err);
  }

  return <AsesoriaParqueaderosClient dbProduct={dbProduct} />;
}
