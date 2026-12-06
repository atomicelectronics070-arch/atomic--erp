import { Metadata } from 'next';
import ContratacionesClient from '@/app/contrataciones/ContratacionesClient';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export const metadata: Metadata = {
  title: 'Ecosistema ATOMIC | Presentación Oficial de Áreas, Afiliados y Academia',
  description:
    'Presentación oficial del Ecosistema ATOMIC: Programa de Afiliados (15%), Plan Laboral Escalonado ($120,50–$482 SBU + 20%), Empleo Fijo Directo ($482 SBU + 20%), Técnicos Asociados (+100 especialistas) y Academia ATOMIC ($100/mes).',
  openGraph: {
    title: 'Ecosistema ATOMIC | Presentación Oficial y Ramificación de Áreas',
    description:
      'Explora las 5 áreas independientes del Ecosistema ATOMIC, sus requisitos legales en Ecuador, cobro de comisiones a 15 días y bono +10% en ciclo de 30 días.',
    type: 'website',
  },
};

export default function WebContratacionesPage() {
  return <ContratacionesClient />;
}
