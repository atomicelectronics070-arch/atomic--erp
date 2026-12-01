import EmpleoFijoPageClient from './PageClient';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Postulación Directa Puesto Fijo (L-V 9h–17h) | ATOMIC Ecuador',
  description:
    'Convocatoria directa a puesto fijo comercial Lunes a Viernes 09:00 a 17:00 con Oficina Virtual Zoom (10 AM y 1 PM), 10 publicaciones hasta mediodía, 5 WhatsApps de negocios y 1 cotización diaria.',
};

export default function EmpleoFijoPage() {
  return <EmpleoFijoPageClient />;
}
