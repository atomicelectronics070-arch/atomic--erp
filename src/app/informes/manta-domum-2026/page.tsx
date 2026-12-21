export const dynamic = "force-dynamic"
export const revalidate = 0

import MantaDomumClient from "./MantaDomumClient"

export const metadata = {
    title: "Entrega Técnica, Garantía y Propuesta Manta | DOMUM CONSTRUCCIONES — ATOMIC",
    description: "Expediente oficial de entrega técnica en Manta (TMIT-00056): Informe Técnico Operativo, Documento de Garantía y Coberturas, y Propuesta de Albañilería, Veeduría y Expansión.",
}

export default function MantaDomumPage() {
    return <MantaDomumClient />
}
