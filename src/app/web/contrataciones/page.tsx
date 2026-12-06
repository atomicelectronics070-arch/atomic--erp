import { Metadata } from 'next';
import ContratacionesClient from '@/app/contrataciones/ContratacionesClient';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export const metadata: Metadata = {
  title: 'Ecosistema ATOMIC | Presentación Oficial de Áreas, Comisiones y Academia',
  description:
    'Presentación oficial del Ecosistema ATOMIC: Comunidad 100% Bajo Comisión (15%), Plan Laboral Escalonado ($100–$450 + 20%), Empleo Fijo Directo ($450 + 20%), Técnicos Asociados (+100 especialistas) y Academia ATOMIC ($100/mes).',
  openGraph: {
    title: 'Ecosistema ATOMIC | Presentación Oficial y Ramificación de Áreas',
    description:
      'Explora las 5 áreas independientes del Ecosistema ATOMIC, sus requisitos, reglas generales de 30 días, cobro de comisiones a 15 días y bono +10% en ciclo de 30 días.',
    type: 'website',
  },
};

export default function WebContratacionesPage() {
  return <ContratacionesClient />;
}
