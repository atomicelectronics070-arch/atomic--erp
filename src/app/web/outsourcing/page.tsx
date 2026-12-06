import { Metadata } from 'next'
import OutsourcingClient from './OutsourcingClient'

export const metadata: Metadata = {
  title: 'Servicio de Outsourcing Corporativo | Edición Multimedia, Gestión ERP, Web, RR.HH. y Coordinación • ATOMIC',
  description:
    'Externaliza con ATOMIC áreas clave de tu empresa: Edición y Multimedia, Gestión ERP y facturación SRI, Desarrollo Web a medida, Recursos Humanos y Coordinación Operativa con seguimiento diario.',
  openGraph: {
    title: 'Servicios de Outsourcing ATOMIC • Equipo Externo Especializado',
    description:
      'Delegación profesional en 5 áreas activas: Edición y Multimedia, Gestión ERP, Desarrollo Web, Recursos Humanos y Coordinación.',
    images: ['/images/software/facturacion-cotizacion.jpg'],
  },
}

export default function OutsourcingPage() {
  return <OutsourcingClient />
}
