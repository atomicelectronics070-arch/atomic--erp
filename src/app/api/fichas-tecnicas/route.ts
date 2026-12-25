export const dynamic = 'force-dynamic';

import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { isAdministrativeUser } from '@/lib/auth/crmAccess';

const STORE_KEY = 'ATOMIC_FICHAS_TECNICAS_V1';

export interface FichaTecnicaItem {
    id: string;
    title: string;
    category: string;
    brand: string;
    sku: string;
    url: string;
    fileType: 'PDF' | 'HTML' | 'LINK' | 'IMG';
    summary: string;
    specs: string[];
    createdBy: string;
    createdAt: string;
}

const DEFAULT_SEED: FichaTecnicaItem[] = [
    {
        id: 'manual_zkteco_atomic',
        title: 'Manual ZKTeco ATOMIC (Usuario Final)',
        category: 'Manuales & Guías',
        brand: 'ZKTeco / ATOMIC',
        sku: 'ZK-MAN-01',
        url: '/documentos/manuales/MANUAL_ZKATECOATOMIC.pdf',
        fileType: 'PDF',
        summary: 'Manual operativo completo para uso diario de equipos biométricos ZKTeco y control de acceso ATOMIC.',
        specs: ['ZKTeco', 'Manual PDF', '1.5 MB'],
        createdBy: 'ATOMIC Ingeniería',
        createdAt: '2026-12-25T20:00:00.000Z',
    },
    {
        id: 'manual_zkteco_gestion',
        title: 'Manual ZKTeco ATOMIC — Gestión y Administración',
        category: 'Manuales & Guías',
        brand: 'ZKTeco / ATOMIC',
        sku: 'ZK-MAN-02',
        url: '/documentos/manuales/MANUAL_ZKATECOATOMIC_GESTION.pdf',
        fileType: 'PDF',
        summary: 'Guía avanzada de administración, gestión de usuarios, horarios, permisos y configuración integral ZKTeco ATOMIC.',
        specs: ['ZKTeco', 'Gestión', '5.6 MB'],
        createdBy: 'ATOMIC Ingeniería',
        createdAt: '2026-12-25T20:00:00.000Z',
    },
    {
        id: 'guia_rostro_zkbio_zlink',
        title: 'Guía Visual: Pasos para Vincular un Rostro en ZKBio Zlink',
        category: 'Manuales & Guías',
        brand: 'ZKBio Zlink',
        sku: 'ZK-GUIA-01',
        url: '/documentos/manuales/guia-vincular-rostro-zkbio-zlink.jpeg',
        fileType: 'IMG',
        summary: 'Infografía rápida paso a paso para registrar y vincular el rostro de un usuario desde la app móvil ZKBio Zlink.',
        specs: ['Rostro', 'ZKBio Zlink', 'Infografía'],
        createdBy: 'ATOMIC Soporte',
        createdAt: '2026-12-25T20:00:00.000Z',
    },
    {
        id: 'ficha_ditec_domum',
        title: 'Informe Técnico — Barreras Vehiculares DITEC (Domum)',
        category: 'Barreras Vehiculares',
        brand: 'DITEC',
        sku: 'DITEC-QIK',
        url: '/documentos/INFORME_TECNICO_DOMUM_BARRERAS_DITEC_2026.pdf',
        fileType: 'PDF',
        summary: 'Documento técnico de ingeniería, dimensionamiento de carril, brazo y criterios de obra civil para barreras vehiculares.',
        specs: ['Barrera automática', 'Referencia obra civil', 'Caso Domum 2026'],
        createdBy: 'ATOMIC Ingeniería',
        createdAt: '2026-12-18T12:00:00.000Z',
    },
    {
        id: 'ficha_ditec_plan',
        title: 'Plan de Propuestas y Configuraciones DITEC',
        category: 'Barreras Vehiculares',
        brand: 'DITEC',
        sku: 'DITEC-PLAN',
        url: '/documentos/PLAN_DE_PROPUESTAS_DITEC.pdf',
        fileType: 'PDF',
        summary: 'Guía comercial y técnica de escenarios para presentar soluciones de acceso vehicular en urbanizaciones y parqueaderos.',
        specs: ['Escenarios B2B', 'Comparativa técnica', 'Control de acceso'],
        createdBy: 'ATOMIC Ingeniería',
        createdAt: '2026-12-18T12:00:00.000Z',
    },
    {
        id: 'ficha_domum_00056',
        title: 'Especificación / Caso DOMUM CONSTRUCCIONES-00056',
        category: 'Barreras Vehiculares',
        brand: 'ATOMIC B2B',
        sku: 'DOC-00056',
        url: '/DOMUM%20CONSTRUCCIONES-00056.pdf',
        fileType: 'PDF',
        summary: 'Referencia formal entregada a constructora para respaldo comercial y comparación de alcances.',
        specs: ['Respaldo B2B', 'Proforma referencia', 'PDF oficial'],
        createdBy: 'ATOMIC Comercial',
        createdAt: '2026-12-15T12:00:00.000Z',
    },
    {
        id: 'ficha_manta_entrega',
        title: 'Informe Técnico de Entrega — Proyecto Manta 2026',
        category: 'Protocolos & Garantías',
        brand: 'ATOMIC Campo',
        sku: 'MANTA-01',
        url: '/documentos/manta/01_INFORME_TECNICO_ENTREGA_MANTA_2026.pdf',
        fileType: 'PDF',
        summary: 'Modelo oficial de informe técnico de cierre y entrega en sitio con evidencias y alcance ejecutado.',
        specs: ['Entrega técnica', 'Evidencias', 'Modelo SOP'],
        createdBy: 'ATOMIC Ingeniería',
        createdAt: '2026-12-14T12:00:00.000Z',
    },
    {
        id: 'ficha_manta_garantia',
        title: 'Garantía y Coberturas — Proyecto Manta 2026',
        category: 'Protocolos & Garantías',
        brand: 'ATOMIC Garantía',
        sku: 'MANTA-02',
        url: '/documentos/manta/02_GARANTIA_Y_COBERTURAS_MANTA_2026.pdf',
        fileType: 'PDF',
        summary: 'Documento de referencia de garantías, exclusiones y coberturas de soporte post-instalación.',
        specs: ['Cobertura postventa', 'Condiciones garantía', 'Respaldo legal'],
        createdBy: 'ATOMIC Supervisión',
        createdAt: '2026-12-14T12:00:00.000Z',
    },
    {
        id: 'ficha_manta_propuesta',
        title: 'Propuesta Técnica de Trabajos — Manta 2026',
        category: 'Protocolos & Garantías',
        brand: 'ATOMIC Campo',
        sku: 'MANTA-03',
        url: '/documentos/manta/03_PROPUESTA_TRABAJOS_MANTA_2026.pdf',
        fileType: 'PDF',
        summary: 'Estructura formal para presentar propuestas técnicas de instalación y mantenimiento a constructoras.',
        specs: ['Alcance de obra', 'Presupuesto modular', 'Plantilla B2B'],
        createdBy: 'ATOMIC Comercial',
        createdAt: '2026-12-14T12:00:00.000Z',
    },
    {
        id: 'ficha_bloques',
        title: 'Catálogo Técnico — Máquinas de Bloques',
        category: 'Maquinaria & Obras',
        brand: 'Industrial',
        sku: 'MAQ-BLOQ',
        url: '/catalogo-maquinas-de-bloques.pdf',
        fileType: 'PDF',
        summary: 'Catálogo técnico de maquinaria industrial para fabricación de bloques y proyectos de construcción.',
        specs: ['Maquinaria pesada', 'Catálogo PDF', 'Obra civil'],
        createdBy: 'ATOMIC Catálogo',
        createdAt: '2026-12-10T12:00:00.000Z',
    },
];

async function readStore(): Promise<FichaTecnicaItem[]> {
    const row = await prisma.systemSetting.findUnique({ where: { key: STORE_KEY } });
    if (!row?.value) {
        await prisma.systemSetting.upsert({
            where: { key: STORE_KEY },
            update: { value: JSON.stringify(DEFAULT_SEED), description: 'Repositorio Oficial de Fichas Técnicas ATOMIC' },
            create: { key: STORE_KEY, value: JSON.stringify(DEFAULT_SEED), description: 'Repositorio Oficial de Fichas Técnicas ATOMIC' },
        });
        return DEFAULT_SEED;
    }
    try {
        const parsed = JSON.parse(row.value);
        return Array.isArray(parsed) ? parsed : DEFAULT_SEED;
    } catch {
        return DEFAULT_SEED;
    }
}

async function writeStore(items: FichaTecnicaItem[]) {
    await prisma.systemSetting.upsert({
        where: { key: STORE_KEY },
        update: { value: JSON.stringify(items), description: 'Repositorio Oficial de Fichas Técnicas ATOMIC' },
        create: { key: STORE_KEY, value: JSON.stringify(items), description: 'Repositorio Oficial de Fichas Técnicas ATOMIC' },
    });
}

export async function GET() {
    try {
        const session = await getServerSession(authOptions);
        if (!session?.user) return NextResponse.json({ error: 'No autenticado' }, { status: 401 });
        const items = await readStore();
        return NextResponse.json({ ok: true, items });
    } catch (e: any) {
        console.error('fichas GET error:', e);
        return NextResponse.json({ error: e?.message || 'Error interno' }, { status: 500 });
    }
}

export async function POST(req: Request) {
    try {
        const session = await getServerSession(authOptions);
        if (!session?.user) return NextResponse.json({ error: 'No autenticado' }, { status: 401 });
        const body = await req.json().catch(() => ({}));
        const title = String(body?.title || '').trim();
        const url = String(body?.url || '').trim();
        if (!title || !url) {
            return NextResponse.json({ error: 'Título y URL/archivo son obligatorios' }, { status: 400 });
        }

        const safeUrl = /^(https?:\/\/|\/)/i.test(url) ? url : `https://${url}`;
        const rawSpecs = Array.isArray(body?.specs)
            ? body.specs
            : String(body?.specs || '').split(',').map((s) => s.trim());

        const item: FichaTecnicaItem = {
            id: `ficha_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
            title: title.slice(0, 140),
            category: String(body?.category || 'Otros').trim().slice(0, 60),
            brand: String(body?.brand || 'ATOMIC').trim().slice(0, 60),
            sku: String(body?.sku || '').trim().slice(0, 40),
            url: safeUrl,
            fileType: ['PDF', 'HTML', 'LINK', 'IMG'].includes(body?.fileType)
                ? body.fileType
                : /\.pdf(\?|$)/i.test(safeUrl)
                ? 'PDF'
                : /\.(png|jpe?g|webp)(\?|$)/i.test(safeUrl)
                ? 'IMG'
                : 'LINK',
            summary: String(body?.summary || '').trim().slice(0, 500),
            specs: rawSpecs.filter(Boolean).slice(0, 8),
            createdBy: String(session.user.name || session.user.email || 'Staff'),
            createdAt: new Date().toISOString(),
        };

        const items = await readStore();
        items.unshift(item);
        await writeStore(items);
        return NextResponse.json({ ok: true, item });
    } catch (e: any) {
        console.error('fichas POST error:', e);
        return NextResponse.json({ error: e?.message || 'Error interno' }, { status: 500 });
    }
}

export async function DELETE(req: Request) {
    try {
        const session = await getServerSession(authOptions);
        if (!session?.user) return NextResponse.json({ error: 'No autenticado' }, { status: 401 });
        if (!isAdministrativeUser(session.user as any)) {
            return NextResponse.json({ error: 'Solo administración puede eliminar fichas' }, { status: 403 });
        }
        const id = new URL(req.url).searchParams.get('id') || '';
        if (!id) return NextResponse.json({ error: 'id requerido' }, { status: 400 });
        const items = await readStore();
        const filtered = items.filter((i) => i.id !== id);
        await writeStore(filtered);
        return NextResponse.json({ ok: true, count: filtered.length });
    } catch (e: any) {
        console.error('fichas DELETE error:', e);
        return NextResponse.json({ error: e?.message || 'Error interno' }, { status: 500 });
    }
}
