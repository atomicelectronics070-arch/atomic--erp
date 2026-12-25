export const dynamic = 'force-dynamic';

import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { isAdministrativeUser } from '@/lib/auth/crmAccess';

const KEY_PREFIX = 'EVAL_RECORD:';
const ALLOWED_TYPES = new Set([
    'VENDOR_EXAM',
    'VENDOR_CHECKLIST',
    'TECH_FORM',
    'TECH_CHECKLIST',
]);

function makeCode(prefix: string, seed: string): string {
    let h = 2166136261;
    for (let i = 0; i < seed.length; i++) {
        h ^= seed.charCodeAt(i);
        h = Math.imul(h, 16777619);
    }
    return `${prefix}-${((h >>> 0).toString(36).toUpperCase().padStart(7, '0')).slice(0, 7)}`;
}

// POST is intentionally public so external technician applicants and vendors on static portals can submit
export async function POST(req: Request) {
    try {
        const body = await req.json().catch(() => null);
        if (!body || typeof body !== 'object') {
            return NextResponse.json({ error: 'Payload inválido' }, { status: 400 });
        }

        const evalType = String(body.type || '').toUpperCase().trim();
        if (!ALLOWED_TYPES.has(evalType)) {
            return NextResponse.json({ error: 'Tipo de evaluación inválido' }, { status: 400 });
        }

        const name = String(body.name || '').trim().slice(0, 140);
        const phone = String(body.phone || '').trim().slice(0, 40);
        if (!name) {
            return NextResponse.json({ error: 'Nombre requerido' }, { status: 400 });
        }

        const nowIso = new Date().toISOString();
        const codePrefix =
            evalType === 'VENDOR_EXAM' ? 'ATC-EX' :
            evalType === 'TECH_FORM' ? 'ATC-TEC' :
            evalType === 'TECH_CHECKLIST' ? 'ATC-TCHK' : 'ATC-VCHK';
        const code = String(body.code || '').trim().slice(0, 40) || makeCode(codePrefix, `${evalType}|${name}|${phone}|${nowIso}`);
        const rand = Math.random().toString(36).slice(2, 8).toUpperCase();
        const key = `${KEY_PREFIX}${evalType}:${Date.now()}_${rand}`;

        const rawScore = Number(body.score);
        const rawMax = Number(body.maxScore);
        const score = Number.isFinite(rawScore) ? rawScore : 0;
        const maxScore = Number.isFinite(rawMax) && rawMax > 0 ? rawMax : 100;
        const pct = Math.round((score / maxScore) * 100);

        const record = {
            id: key,
            code,
            type: evalType,
            group: evalType.startsWith('TECH_') ? 'TECNICOS' : 'VENDEDORES',
            name,
            phone,
            roleOrCity: String(body.roleOrCity || body.city || '').trim().slice(0, 140),
            score,
            maxScore,
            pct,
            verdict: String(body.verdict || '').trim().slice(0, 120),
            duration: String(body.duration || '').trim().slice(0, 40),
            details: body.details && typeof body.details === 'object' ? body.details : {},
            submittedAt: nowIso,
        };

        const serialized = JSON.stringify(record);
        if (serialized.length > 60000) {
            return NextResponse.json({ error: 'Registro demasiado grande' }, { status: 413 });
        }

        await prisma.systemSetting.create({
            data: {
                key,
                value: serialized,
                description: `${record.group} | ${evalType} | ${code} | ${name}`,
            },
        });

        return NextResponse.json({ ok: true, id: key, code, pct });
    } catch (e: any) {
        console.error('atomic-evaluations POST error:', e);
        return NextResponse.json({ error: e?.message || 'Error interno al guardar' }, { status: 500 });
    }
}

// GET is strictly ADMIN only
export async function GET(req: Request) {
    try {
        const session = await getServerSession(authOptions);
        if (!session?.user) {
            return NextResponse.json({ error: 'No autenticado' }, { status: 401 });
        }
        const user = session.user as any;
        if (!isAdministrativeUser(user)) {
            return NextResponse.json({ error: 'Acceso denegado (solo administración)' }, { status: 403 });
        }

        const url = new URL(req.url);
        const groupFilter = (url.searchParams.get('group') || '').toUpperCase();

        const rows = await prisma.systemSetting.findMany({
            where: { key: { startsWith: KEY_PREFIX } },
            orderBy: { updatedAt: 'desc' },
            take: 500,
        });

        const parsed: any[] = [];
        for (const r of rows) {
            try {
                const obj = JSON.parse(r.value);
                if (groupFilter && obj.group !== groupFilter) continue;
                parsed.push(obj);
            } catch {
                // Skip malformed entries
            }
        }

        const vendedores = parsed.filter((x) => x.group === 'VENDEDORES');
        const tecnicos = parsed.filter((x) => x.group === 'TECNICOS');

        return NextResponse.json({
            ok: true,
            vendedores,
            tecnicos,
            summary: {
                totalVendedores: vendedores.length,
                avgVendedores: vendedores.length
                    ? Math.round(vendedores.reduce((a, b) => a + (Number(b.pct) || 0), 0) / vendedores.length)
                    : 0,
                totalTecnicos: tecnicos.length,
                avgTecnicos: tecnicos.length
                    ? Math.round(tecnicos.reduce((a, b) => a + (Number(b.pct) || 0), 0) / tecnicos.length)
                    : 0,
            },
        });
    } catch (e: any) {
        console.error('atomic-evaluations GET error:', e);
        return NextResponse.json({ error: e?.message || 'Error interno' }, { status: 500 });
    }
}
