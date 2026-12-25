export const dynamic = 'force-dynamic';

import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { isAdministrativeUser } from '@/lib/auth/crmAccess';

const TRASH_ARCHIVE_KEY = 'USER_TRASH_ARCHIVE';
const PROTECTED_EMAILS = new Set([
    'propietario@atomic.com.ec',
    'supervisor@atomic.com.ec',
    'admin@atomic.com.ec',
    'ceo@atomic.com.ec',
]);

interface TrashSnapshot {
    userId: string;
    email: string;
    name: string;
    role: string;
    previousStatus: string;
    reason: string;
    trashedAt: string;
    trashedBy: string;
}

async function readArchive(): Promise<TrashSnapshot[]> {
    const row = await prisma.systemSetting.findUnique({ where: { key: TRASH_ARCHIVE_KEY } });
    if (!row?.value) return [];
    try {
        const parsed = JSON.parse(row.value);
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
}

async function writeArchive(list: TrashSnapshot[]) {
    await prisma.systemSetting.upsert({
        where: { key: TRASH_ARCHIVE_KEY },
        update: { value: JSON.stringify(list), description: 'Papelera y respaldo de perfiles revocados (>30d / inactivos)' },
        create: { key: TRASH_ARCHIVE_KEY, value: JSON.stringify(list), description: 'Papelera y respaldo de perfiles revocados (>30d / inactivos)' },
    });
}

export async function GET() {
    try {
        const session = await getServerSession(authOptions);
        if (!session?.user) return NextResponse.json({ error: 'No autenticado' }, { status: 401 });
        if (!isAdministrativeUser(session.user as any)) {
            return NextResponse.json({ error: 'Solo administración' }, { status: 403 });
        }

        const nowMs = Date.now();
        const [users, archive, attRows, waMsgGroups, waConvGroups, quoteGroups] = await Promise.all([
            prisma.user.findMany({
                select: {
                    id: true, email: true, name: true, role: true, status: true, isActive: true,
                    createdAt: true, updatedAt: true,
                    _count: { select: { clients: true, transactions: true, socialPosts: true } },
                },
                orderBy: { updatedAt: 'asc' },
            }),
            readArchive(),
            prisma.systemSetting.findMany({ where: { key: { startsWith: 'attendance_' } }, select: { key: true } }),
            prisma.wAMessage.groupBy({ by: ['senderId'], where: { senderId: { not: null } }, _count: { id: true }, _max: { createdAt: true } }),
            prisma.wAConversation.groupBy({ by: ['ownerId'], where: { ownerId: { not: null } }, _count: { id: true }, _max: { updatedAt: true } }),
            prisma.quote.groupBy({ by: ['salespersonId'], _count: { id: true }, _max: { createdAt: true } }),
        ]);

        const attMap: Record<string, number> = {};
        for (const r of attRows) {
            const uid = r.key.split('_')[1];
            if (uid) attMap[uid] = (attMap[uid] || 0) + 1;
        }
        const waMsgMap: Record<string, { cnt: number; dt: string | null }> = {};
        for (const g of waMsgGroups) if (g.senderId) waMsgMap[g.senderId] = { cnt: g._count.id, dt: g._max.createdAt?.toISOString() || null };
        const waConvMap: Record<string, { cnt: number; dt: string | null }> = {};
        for (const g of waConvGroups) if (g.ownerId) waConvMap[g.ownerId] = { cnt: g._count.id, dt: g._max.updatedAt?.toISOString() || null };
        const quoteMap: Record<string, { cnt: number; dt: string | null }> = {};
        for (const g of quoteGroups) quoteMap[g.salespersonId] = { cnt: g._count.id, dt: g._max.createdAt?.toISOString() || null };

        const archiveMap = new Map(archive.map((a) => [a.userId, a]));
        const enriched = users.map((u) => {
            const quotes = quoteMap[u.id]?.cnt || 0;
            const waMsgs = waMsgMap[u.id]?.cnt || 0;
            const waConvs = waConvMap[u.id]?.cnt || 0;
            const attendance = attMap[u.id] || 0;
            const totalActivity = quotes + u._count.transactions + u._count.clients + u._count.socialPosts + waMsgs + waConvs + attendance;
            const lastMs = Math.max(
                u.updatedAt.getTime(),
                waMsgMap[u.id]?.dt ? new Date(waMsgMap[u.id].dt!).getTime() : 0,
                waConvMap[u.id]?.dt ? new Date(waConvMap[u.id].dt!).getTime() : 0,
                quoteMap[u.id]?.dt ? new Date(quoteMap[u.id].dt!).getTime() : 0,
            );
            const daysInactive = Math.max(0, Math.floor((nowMs - lastMs) / 86400000));
            const snap = archiveMap.get(u.id);
            const isTrashed = u.status === 'TRASH' || u.status === 'ARCHIVED' || !u.isActive;
            const isProtected = PROTECTED_EMAILS.has(u.email.toLowerCase()) || u.id === (session.user as any).id;
            return {
                id: u.id,
                email: u.email,
                name: u.name,
                role: u.role,
                status: u.status,
                isActive: u.isActive,
                daysInactive,
                totalActivity,
                quotes,
                tx: u._count.transactions,
                clients: u._count.clients,
                waMsgs,
                attendance,
                isTrashed,
                isProtected,
                trashedAt: snap?.trashedAt || null,
                trashedReason: snap?.reason || null,
                updatedAt: u.updatedAt.toISOString(),
            };
        });

        return NextResponse.json({
            ok: true,
            active: enriched.filter((u) => !u.isTrashed),
            trashed: enriched.filter((u) => u.isTrashed),
            inactiveCandidates: enriched.filter((u) => !u.isTrashed && !u.isProtected && (u.daysInactive >= 30 || u.totalActivity === 0)),
        });
    } catch (e: any) {
        console.error('users-trash GET error:', e);
        return NextResponse.json({ error: e?.message || 'Error interno' }, { status: 500 });
    }
}

export async function POST(req: Request) {
    try {
        const session = await getServerSession(authOptions);
        if (!session?.user) return NextResponse.json({ error: 'No autenticado' }, { status: 401 });
        if (!isAdministrativeUser(session.user as any)) {
            return NextResponse.json({ error: 'Solo administración' }, { status: 403 });
        }
        const adminName = String(session.user.name || session.user.email || 'Admin');
        const adminId = String((session.user as any).id || '');
        const body = await req.json().catch(() => ({}));
        const action = String(body?.action || '');

        const archive = await readArchive();
        const archiveMap = new Map(archive.map((a) => [a.userId, a]));

        if (action === 'trash' || action === 'trash_bulk') {
            const ids: string[] = Array.isArray(body?.userIds)
                ? body.userIds.map(String)
                : body?.userId
                ? [String(body.userId)]
                : [];
            const reason = String(body?.reason || 'Perfil inactivo >30 días o sin actividad real').slice(0, 180);
            if (ids.length === 0) return NextResponse.json({ error: 'userId(s) requerido' }, { status: 400 });

            const targets = await prisma.user.findMany({
                where: { id: { in: ids } },
                select: { id: true, email: true, name: true, role: true, status: true },
            });

            const trashedIds: string[] = [];
            for (const t of targets) {
                if (PROTECTED_EMAILS.has(t.email.toLowerCase()) || t.id === adminId) continue;
                await prisma.user.update({
                    where: { id: t.id },
                    data: { status: 'TRASH', isActive: false },
                });
                archiveMap.set(t.id, {
                    userId: t.id,
                    email: t.email,
                    name: t.name || t.email,
                    role: t.role,
                    previousStatus: t.status,
                    reason,
                    trashedAt: new Date().toISOString(),
                    trashedBy: adminName,
                });
                trashedIds.push(t.id);
            }

            await writeArchive(Array.from(archiveMap.values()));
            return NextResponse.json({ ok: true, trashedCount: trashedIds.length, trashedIds });
        }

        if (action === 'restore') {
            const userId = String(body?.userId || '').trim();
            if (!userId) return NextResponse.json({ error: 'userId requerido' }, { status: 400 });
            const snap = archiveMap.get(userId);
            await prisma.user.update({
                where: { id: userId },
                data: { status: snap?.previousStatus === 'APPROVED' ? 'APPROVED' : 'ACTIVE', isActive: true },
            });
            archiveMap.delete(userId);
            await writeArchive(Array.from(archiveMap.values()));
            return NextResponse.json({ ok: true, restored: userId });
        }

        if (action === 'delete_permanent') {
            const userId = String(body?.userId || '').trim();
            if (!userId) return NextResponse.json({ error: 'userId requerido' }, { status: 400 });
            const target = await prisma.user.findUnique({ where: { id: userId }, select: { id: true, email: true } });
            if (!target) return NextResponse.json({ error: 'Usuario no encontrado' }, { status: 404 });
            if (PROTECTED_EMAILS.has(target.email.toLowerCase()) || target.id === adminId) {
                return NextResponse.json({ error: 'Cuenta protegida de dirección' }, { status: 403 });
            }
            try {
                await prisma.user.delete({ where: { id: userId } });
                archiveMap.delete(userId);
                await writeArchive(Array.from(archiveMap.values()));
                return NextResponse.json({ ok: true, deleted: userId });
            } catch (fkErr: any) {
                return NextResponse.json({
                    error: 'No se pudo borrar definitivamente porque tiene registros históricos vinculados (se mantiene en Papelera sin acceso).',
                }, { status: 409 });
            }
        }

        return NextResponse.json({ error: 'Acción inválida' }, { status: 400 });
    } catch (e: any) {
        console.error('users-trash POST error:', e);
        return NextResponse.json({ error: e?.message || 'Error interno' }, { status: 500 });
    }
}
