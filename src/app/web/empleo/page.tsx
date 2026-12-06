import { Metadata } from "next"
import PageClient from "./PageClient"

export const dynamic = "force-dynamic"
export const revalidate = 0

export const metadata: Metadata = {
  title: "Plan Laboral Escalonado por Jornada ($120,50 → $241 → $482 SBU) | Ecosistema ATOMIC",
  description:
    "Plan Laboral Escalonado ATOMIC (Base SBU 2026 USD 482): Mes 1 jornada parcial 2h/día ($120,50), Mes 2 4h/día ($241), Mes 3 completa 8h/día ($482) + IESS día 1 + 20% comisión y opción pasantía ($160,67).",
  openGraph: {
    title: "Plan Laboral Escalonado por Jornada ($120,50 → $241 → $482 + 20% Com.) | ATOMIC",
    description:
      "Pre-filtro roleplay sin costo, evaluación intensiva 7–15 días bajo período legal de prueba (Art. 15 CT), 7 actividades diarias y sistema de puntos.",
    type: "website",
  },
}

export default function DynamicWebPage() {
  return <PageClient />
}
