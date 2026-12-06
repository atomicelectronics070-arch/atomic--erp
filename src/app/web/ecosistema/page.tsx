import { Metadata } from 'next'
import EcosistemaHubClient from './EcosistemaHubClient'

export const metadata: Metadata = {
  title: 'Ecosistema Web + Gestión Modular & IA | Constructoras & Fabricables • ATOMIC',
  description:
    'Tienda en Línea autoadministrable conectada por detrás a 16 módulos ATOMIC Systems activables por partes e Inteligencia Artificial para constructoras y empresas de fabricables.',
}

export default function EcosistemaHubPage() {
  return <EcosistemaHubClient />
}
