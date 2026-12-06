import EmpleoFijoPageClient from './PageClient';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export const metadata = {
  title: 'Postula a Empleo Fijo Directo ($450/mes + 20% Comisión) | Ecosistema ATOMIC',
  description:
    'Gana $450 USD fijos al mes + 20% de comisión + bonos y reconocimientos como asesor con experiencia. Horario 9:00 AM a 5:00 PM, mínimo 3 llamadas diarias, 25 contactos/semana y meta de 3+1 ventas semanales.',
};

export default function EmpleoFijoPage() {
  return <EmpleoFijoPageClient />;
}
