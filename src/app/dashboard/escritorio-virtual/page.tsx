import { Suspense } from 'react';
import { getServerSession } from 'next-auth';
import { redirect } from 'next/navigation';
import { authOptions } from '@/lib/auth';
import EscritorioVirtualClient from './EscritorioVirtualClient';

export const dynamic = 'force-dynamic';

export default async function EscritorioVirtualPage() {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    redirect('/login?callbackUrl=/dashboard/escritorio-virtual');
  }

  const userName = session.user.name || session.user.email || 'Usuario ATOMIC';
  const userRole = String((session.user as { role?: string }).role || 'USER').toUpperCase();

  return (
    <Suspense
      fallback={
        <div className="min-h-[60vh] flex items-center justify-center text-slate-300 text-sm">
          Cargando Escritorio Virtual ATOMIC...
        </div>
      }
    >
      <EscritorioVirtualClient initialUserName={userName} initialUserRole={userRole} />
    </Suspense>
  );
}
