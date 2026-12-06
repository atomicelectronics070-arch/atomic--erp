import { Metadata } from "next"
import PageClient from "./PageClient"

export const dynamic = "force-dynamic"
export const revalidate = 0

export const metadata: Metadata = {
  title: "Sigue un Plan Laboral Escalonado ($100 → $200 → $450) | Ecosistema ATOMIC",
  description:
    "Plan Laboral Escalonado ATOMIC con explicación detallada: escala progresiva de sueldo fijo ($100, $200 y $450/mes), 20% de comisión, bonos, reconocimientos y matriz de 30 días.",
  openGraph: {
    title: "Plan Laboral Escalonado ($100 → $200 → $450 + 20% Comisión) | ATOMIC",
    description:
      "Conoce las 7 actividades diarias, tabla de puntos semanal, blindaje de 30 días de ley + 1 semana de gracia y condiciones universales.",
    type: "website",
  },
}

export default function DynamicWebPage() {
  return <PageClient />
}
