import { Metadata } from "next"
import PageClient from "./PageClient"

export const dynamic = "force-dynamic"
export const revalidate = 0

export const metadata: Metadata = {
  title: "Técnicos Asociados (+100 Especialistas) | Ecosistema ATOMIC Ecuador",
  description:
    "Únete al área independiente de Técnicos Asociados ATOMIC: más de 100 especialistas alrededor del país capacitándose, subiendo de nivel, refiriéndose trabajos y atendiendo proyectos de la empresa.",
  openGraph: {
    title: "Técnicos Asociados (+100 Especialistas en Ecuador) | Ecosistema ATOMIC",
    description:
      "Red nacional de técnicos homologados: capacitación continua, crecimiento de nivel, referencia de trabajos y respaldo a proyectos de la empresa.",
    type: "website",
  },
}

export default function TecnicosAsociadosPage() {
  return <PageClient />
}
