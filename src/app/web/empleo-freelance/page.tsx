import { Metadata } from "next"
import PageClient from "./PageClient"

export const dynamic = "force-dynamic"
export const revalidate = 0

export const metadata: Metadata = {
  title: "Comunidad 100% Bajo Comisión (15%) | Ecosistema ATOMIC",
  description:
    "Únete a la comunidad 100% bajo comisión del Ecosistema ATOMIC: 15% de comisión, bonos, metas, recompensas y acceso a capacitaciones. Sin especialidad por 30 días.",
  openGraph: {
    title: "Comunidad 100% Bajo Comisión (15%) | Ecosistema ATOMIC",
    description:
      "Publicaciones con asignación de anuncios, prospección de prospectos, asistencia 3 veces/semana y reuniones 2 veces/semana.",
    type: "website",
  },
}

export default function EmpleoFreelancePage() {
  return <PageClient />
}
