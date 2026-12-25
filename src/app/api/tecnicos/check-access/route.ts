export const dynamic = 'force-dynamic';

import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// Checks whether a technician's WhatsApp phone appears in CRM consultations (WAContact or Client)
export async function POST(req: Request) {
    try {
        const body = await req.json().catch(() => null);
        const digits = String(body?.phone || '').replace(/\D/g, '');
        if (digits.length < 7) {
            return NextResponse.json(
                { allowed: false, error: 'Ingresa un número de WhatsApp válido (mínimo 9 dígitos).' },
                { status: 400 }
            );
        }

        const tail = digits.slice(-9);

        const [waMatch, clientMatch] = await Promise.all([
            prisma.wAContact.findFirst({
                where: { whatsappId: { contains: tail } },
                select: { id: true, name: true, whatsappId: true },
            }),
            prisma.client.findFirst({
                where: { phone: { contains: tail } },
                select: { id: true, name: true, phone: true, city: true },
            }),
        ]);

        if (waMatch || clientMatch) {
            return NextResponse.json({
                allowed: true,
                name: waMatch?.name || clientMatch?.name || '',
                city: clientMatch?.city || '',
                phone: digits,
                source: waMatch ? 'CRM_WHATSAPP' : 'CRM_CLIENTES',
            });
        }

        return NextResponse.json({
            allowed: false,
            error: 'Este número no aparece en nuestras consultas previas del CRM de ATOMIC. Escríbenos por WhatsApp para habilitar tu acceso.',
        });
    } catch (e: any) {
        console.error('tecnicos check-access error:', e);
        return NextResponse.json({ allowed: false, error: 'Error al validar número.' }, { status: 500 });
    }
}
