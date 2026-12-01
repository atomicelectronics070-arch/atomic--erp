import { getServerSession } from 'next-auth';
import { redirect } from 'next/navigation';
import { authOptions } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Escritorio Virtual PRO | ATOMIC Ecuador',
  description: 'Escritorio Virtual oficial unificado con división por carpetas, listas de precios, fichas técnicas y políticas.',
};

export default async function PreciosVendedorRedirectPage() {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    redirect('/login?callbackUrl=/dashboard/precios-vendedor');
  }
  redirect('/dashboard/precios-vendedor');
}
