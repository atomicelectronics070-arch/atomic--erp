export const dynamic = "force-dynamic"
export const revalidate = 0

import MantaDomumClient from "./MantaDomumClient"

export const metadata = {
    title: "Centro de Documentos — Proyecto Acceso Vehicular Manta | DOMUM CONSTRUCCIONES",
    description: "Centro de documentos técnicos del proyecto de acceso vehicular en Manta (TMIT-00056): Informe Técnico de Entrega Operativa y Documento de Garantía y Coberturas.",
}

export default function MantaDomumPage() {
    return <MantaDomumClient />
}
