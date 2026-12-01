import { redirect } from 'next/navigation';

export const dynamic = 'force-dynamic';

export default function DashboardPreciosVendedorPage() {
  redirect('/dashboard/escritorio-virtual');
}
