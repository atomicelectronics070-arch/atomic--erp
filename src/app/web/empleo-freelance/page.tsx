import { Metadata } from "next"
import PageClient from "./PageClient"

export const dynamic = "force-dynamic"
export const revalidate = 0

export const metadata: Metadata = {
  title: "Programa de Afiliados ATOMIC (15% Comisión • Libre) | Ecosistema ATOMIC",
  description:
    "Únete al Programa de Afiliados ATOMIC con visión social y amigable: 15% de comisión desde tu primera venta cobrada, sin horarios fijos ni asistencia obligatoria (con RUC y factura).",
  openGraph: {
    title: "Programa de Afiliados ATOMIC (15% Comisión) | Ecosistema ATOMIC",
    description:
      "Comparte el catálogo, refiere clientes o cierra ventas a tu propio ritmo desde cualquier ciudad. Cero horarios obligatorios y cobro a 15 días.",
    type: "website",
  },
}

export default function EmpleoFreelancePage() {
  return <PageClient />
}
