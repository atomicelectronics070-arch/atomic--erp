export const dynamic = 'force-dynamic';

import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { isAdministrativeUser } from '@/lib/auth/crmAccess';
import {
    USER_PREFIX,
    PING_PREFIX,
    quitoDateKey,
    readOfficeDay,
    writeOfficeDay,
    readOfficeControl,
    writeOfficeControl,
} from '@/lib/oficina/storage';
import { evaluateOfficeSchedule } from '@/lib/time/quito';

export async function GET(req: Request) {
    try {
        const session = await getServerSession(authOptions);
        if (!session?.user) {
            return NextResponse.json({ error: 'No autenticado' }, { status: 401 });
        }
        const user = session.user as any;
        const isAdmin = isAdministrativeUser(user);
        const nowMs = Date.now();
        const url = new URL(req.url);
        const reqDate = (url.searchParams.get('date') || '').trim();
        const dateKey = /^\d{4}-\d{2}-\d{2}$/.test(reqDate) ? reqDate : quitoDateKey(new Date(nowMs));

        const [presenceRows, day, pingRow, controlCfg] = await Promise.all([
            prisma.systemSetting.findMany({ where: { key: { startsWith: USER_PREFIX } } }),
            readOfficeDay(dateKey),
            prisma.systemSetting.findUnique({ where: { key: `${PING_PREFIX}${user.id}` } }),
            readOfficeControl(),
        ]);

        const schedule = evaluateOfficeSchedule(nowMs, controlCfg);
        const participants: any[] = [];
        for (const r of presenceRows) {
            try {
                const p = JSON.parse(r.value);
                if (nowMs - Number(p.lastSeenMs || 0) <= 45000) {
                    participants.push(p);
                }
            } catch {
                // ignore
            }
        }
        participants.sort((a, b) => String(a.userName || '').localeCompare(String(b.userName || '')));

        let pendingPing: any = null;
        if (pingRow?.value) {
            try {
                const parsed = JSON.parse(pingRow.value);
                if (nowMs - Number(parsed.atMs || 0) < 120000) {
                    pendingPing = parsed;
                }
            } catch {
                pendingPing = null;
            }
        }

        const livekitConfigured = Boolean(
            process.env.LIVEKIT_URL && process.env.LIVEKIT_API_KEY && process.env.LIVEKIT_API_SECRET
        );

        return NextResponse.json({
            ok: true,
            date: dateKey,
            serverNowMs: nowMs,
            schedule,
            me: { id: user.id, name: user.name || user.email || 'Asesor', isAdmin },
            participants,
            events: isAdmin ? day.events : day.events.filter((e) => e.userId === user.id || e.mode === 'TRONCO'),
            clips: isAdmin ? day.clips : day.clips.filter((c) => c.userId === user.id),
            spokenByUser: isAdmin
                ? day.spokenByUser
                : { [user.id]: day.spokenByUser[user.id] || { userName: user.name || 'Yo', troncoSec: 0, ramaSec: 0 } },
            pendingPing,
            livekitConfigured,
            isAdmin,
        });
    } catch (e: any) {
        console.error('oficina state GET error:', e);
        return NextResponse.json({ error: e?.message || 'Error interno' }, { status: 500 });
    }
}

export async function POST(req: Request) {
    try {
        const session = await getServerSession(authOptions);
        if (!session?.user) {
            return NextResponse.json({ error: 'No autenticado' }, { status: 401 });
        }
        const user = session.user as any;
        const userId = String(user.id || user.email);
        const userName = String(user.name || user.email || 'Asesor').slice(0, 100);
        const body = await req.json().catch(() => ({}));
        const action = String(body?.action || 'heartbeat');
        const dateKey = quitoDateKey();
        const nowIso = new Date().toISOString();
        const nowMs = Date.now();

        if (action === 'extend' || action === 'start_test' || action === 'clear_override' || action === 'start_break' || action === 'end_break') {
            if (!isAdministrativeUser(user)) {
                return NextResponse.json({ error: 'Solo administración puede controlar el horario de la sala' }, { status: 403 });
            }
            const cur = await readOfficeControl();
            if (action === 'extend') {
                const mins = Math.max(1, Math.min(480, Number(body?.minutes) || 10));
                const base = cur.extendedUntilMs && cur.extendedUntilMs > nowMs ? cur.extendedUntilMs : nowMs;
                cur.extendedUntilMs = base + mins * 60 * 1000;
                cur.breakUntilMs = null;
            } else if (action === 'start_test') {
                const mins = Math.max(5, Math.min(240, Number(body?.minutes) || 60));
                cur.testModeUntilMs = nowMs + mins * 60 * 1000;
                cur.breakUntilMs = null;
            } else if (action === 'start_break') {
                const mins = Math.max(1, Math.min(60, Number(body?.minutes) || 10));
                cur.breakUntilMs = nowMs + mins * 60 * 1000;
            } else if (action === 'end_break') {
                cur.breakUntilMs = null;
            } else if (action === 'clear_override') {
                cur.extendedUntilMs = null;
                cur.testModeUntilMs = null;
                cur.breakUntilMs = null;
            }
            cur.updatedBy = userName;
            cur.updatedAt = nowIso;
            await writeOfficeControl(cur);
            return NextResponse.json({ ok: true, schedule: evaluateOfficeSchedule(nowMs, cur) });
        }

        if (action === 'ping') {
            if (!isAdministrativeUser(user)) {
                return NextResponse.json({ error: 'Solo administración puede llamar de vuelta' }, { status: 403 });
            }
            const targetUserId = String(body?.targetUserId || '').trim();
            if (!targetUserId) {
                return NextResponse.json({ error: 'targetUserId requerido' }, { status: 400 });
            }
            const pingPayload = {
                fromName: userName,
                message: String(body?.message || 'Cuando cuelgues, vuelve al Tronco por favor.').slice(0, 180),
                atMs: nowMs,
                atIso: nowIso,
            };
            await prisma.systemSetting.upsert({
                where: { key: `${PING_PREFIX}${targetUserId}` },
                update: { value: JSON.stringify(pingPayload), description: `Ping a ${targetUserId}` },
                create: { key: `${PING_PREFIX}${targetUserId}`, value: JSON.stringify(pingPayload), description: `Ping a ${targetUserId}` },
            });
            return NextResponse.json({ ok: true });
        }

        if (action === 'ack_ping') {
            await prisma.systemSetting.deleteMany({ where: { key: `${PING_PREFIX}${userId}` } });
            return NextResponse.json({ ok: true });
        }

        if (action === 'leave') {
            await prisma.systemSetting.deleteMany({ where: { key: `${USER_PREFIX}${userId}` } });
            const day = await readOfficeDay(dateKey);
            day.events.push({
                id: `ev_${nowMs}_${Math.random().toString(36).slice(2, 6)}`,
                userId,
                userName,
                kind: 'LEAVE',
                mode: 'TRONCO',
                timestamp: nowIso,
            });
            await writeOfficeDay(day);
            return NextResponse.json({ ok: true });
        }

        const mode: 'TRONCO' | 'RAMA' = body?.mode === 'RAMA' ? 'RAMA' : 'TRONCO';
        const muted = Boolean(body?.muted);
        const cameraOn = Boolean(body?.cameraOn);
        const isSpeaking = Boolean(body?.isSpeaking);
        const clientLabel = String(body?.clientLabel || '').trim().slice(0, 100);
        const modeSinceMs = Number(body?.modeSinceMs) || nowMs;
        const spokenDelta = Math.max(0, Math.min(60, Number(body?.spokenDeltaSec) || 0));

        const pKey = `${USER_PREFIX}${userId}`;
        const prevRow = await prisma.systemSetting.findUnique({ where: { key: pKey } });
        let prevMode: 'TRONCO' | 'RAMA' | null = null;
        let prevSinceMs = modeSinceMs;
        if (prevRow?.value) {
            try {
                const prev = JSON.parse(prevRow.value);
                if (nowMs - Number(prev.lastSeenMs || 0) <= 60000) {
                    prevMode = prev.mode === 'RAMA' ? 'RAMA' : 'TRONCO';
                    prevSinceMs = Number(prev.modeSinceMs || modeSinceMs);
                }
            } catch {
                // ignore
            }
        }

        const finalModeSinceMs = prevMode === mode && action !== 'switch' ? prevSinceMs : nowMs;
        const presence = {
            userId,
            userName,
            role: String(user.role || ''),
            mode,
            muted,
            cameraOn,
            isSpeaking,
            clientLabel: mode === 'RAMA' ? clientLabel : '',
            modeSinceMs: finalModeSinceMs,
            lastSeenMs: nowMs,
            lastSeenIso: nowIso,
        };

        await prisma.systemSetting.upsert({
            where: { key: pKey },
            update: { value: JSON.stringify(presence), description: `Oficina presencia ${userName}` },
            create: { key: pKey, value: JSON.stringify(presence), description: `Oficina presencia ${userName}` },
        });

        // Update day ledger only on join, explicit switch, or spoken delta > 0
        if (action === 'switch' || prevMode === null || spokenDelta > 0) {
            const day = await readOfficeDay(dateKey);
            if (!day.spokenByUser[userId]) {
                day.spokenByUser[userId] = { userName, troncoSec: 0, ramaSec: 0 };
            }
            day.spokenByUser[userId].userName = userName;
            if (spokenDelta > 0) {
                if (mode === 'RAMA') day.spokenByUser[userId].ramaSec += spokenDelta;
                else day.spokenByUser[userId].troncoSec += spokenDelta;
            }
            if (prevMode === null) {
                day.events.push({
                    id: `ev_${nowMs}_${Math.random().toString(36).slice(2, 6)}`,
                    userId,
                    userName,
                    kind: 'JOIN',
                    mode,
                    timestamp: nowIso,
                });
            }
            if (action === 'switch' && prevMode !== mode) {
                day.events.push({
                    id: `ev_${nowMs}_${Math.random().toString(36).slice(2, 6)}`,
                    userId,
                    userName,
                    kind: mode === 'RAMA' ? 'SWITCH_RAMA' : 'SWITCH_TRONCO',
                    mode,
                    clientLabel: mode === 'RAMA' ? clientLabel : undefined,
                    timestamp: nowIso,
                });
            }
            await writeOfficeDay(day);
        }

        return NextResponse.json({ ok: true, mode, modeSinceMs: finalModeSinceMs });
    } catch (e: any) {
        console.error('oficina state POST error:', e);
        return NextResponse.json({ error: e?.message || 'Error interno' }, { status: 500 });
    }
}
