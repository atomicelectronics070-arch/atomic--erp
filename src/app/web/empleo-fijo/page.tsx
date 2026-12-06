import EmpleoFijoPageClient from './PageClient';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export const metadata = {
  title: 'Postula a Empleo Fijo Directo ($482/mes SBU + 20% Comisión) | Ecosistema ATOMIC',
  description:
    'Gana $482,00 USD fijos al mes (SBU 2026) + IESS desde el día 1 + 20% de comisión + bonos como asesor con experiencia. Horario 9:00 AM a 5:00 PM, pre-filtro roleplay, 3 llamadas/día y cuota 3+1.',
};

export default function EmpleoFijoPage() {
  return <EmpleoFijoPageClient />;
}
