import { Suspense } from 'react';
import { getServerSession } from 'next-auth';
import { redirect } from 'next/navigation';
import { authOptions } from '@/lib/auth';
import UnifiedEscritorioVirtualClient from '@/app/web/precios-vendedor/PageClient';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Escritorio Virtual PRO | ATOMIC Ecuador',
  description:
    'Escritorio Virtual oficial unificado: Carpetas Drive por categoría, listas PVP y Excel, fichas técnicas, cotizador flotante, políticas y 100 respuestas rápidas.',
};

export default async function DashboardPreciosVendedorPage() {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    redirect('/login?callbackUrl=/dashboard/precios-vendedor');
  }

  const userName = session.user.name || session.user.email || 'Usuario ATOMIC';
  const userRole = String((session.user as { role?: string }).role || 'USER').toUpperCase();

  return (
    <Suspense
      fallback={
        <div className="min-h-[60vh] flex items-center justify-center text-zinc-300 text-sm">
          Cargando Escritorio Virtual PRO ATOMIC...
        </div>
      }
    >
      <UnifiedEscritorioVirtualClient initialUserName={userName} initialUserRole={userRole} />
    </Suspense>
  );
}
