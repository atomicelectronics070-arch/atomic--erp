import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { hasFullCatalogAndCostAccess } from '@/lib/escritorioVirtualConfig';

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      fullName,
      phone,
      email,
      city,
      experience,
      notes,
      hasPhone,
      hasComputer,
      hasSafeVentilatedSpace,
      available9to5MonFri,
      commitsPlatformAndZoom,
    } = body || {};

    if (!String(fullName || '').trim() || !String(phone || '').trim() || !String(email || '').trim()) {
      return NextResponse.json(
        { error: 'Completa nombre completo, WhatsApp y correo electrónico.' },
        { status: 400 }
      );
    }

    if (
      !hasPhone ||
      !hasComputer ||
      !hasSafeVentilatedSpace ||
      !available9to5MonFri ||
      !commitsPlatformAndZoom
    ) {
      return NextResponse.json(
        {
          error:
            'No es posible continuar sin confirmar los 5 requisitos obligatorios (experiencia y llamadas, computadora/anuncios asignados, espacio estable, disponibilidad 9:00 AM–5:00 PM y metas de asistencia, reuniones, 25 contactos y 3+1 ventas semanales).',
        },
        { status: 400 }
      );
    }

    const recordId = `empleo_fijo_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
    const payload = {
      id: recordId,
      fullName: String(fullName).trim(),
      phone: String(phone).trim(),
      email: String(email).trim().toLowerCase(),
      city: String(city || 'Quito').trim(),
      experience: String(experience || '').trim(),
      notes: String(notes || '').trim(),
      requirements: {
        hasPhone: true,
        hasComputer: true,
        hasSafeVentilatedSpace: true,
        available9to5MonFri: true,
        commitsPlatformAndZoom: true,
      },
      modality: 'PUESTO_FIJO_LV_9_17',
      createdAt: new Date().toISOString(),
    };

    await prisma.systemSetting.create({
      data: {
        key: recordId,
        value: JSON.stringify(payload),
      },
    });

    // Notify Admin/Coordinator users in ERP so Direccion & RR.HH. see the direct applicant immediately
    try {
      const staff = await prisma.user.findMany({
        where: {
          isActive: true,
          OR: [{ role: { contains: 'ADMIN' } }, { role: { contains: 'COORDINATOR' } }],
        },
        select: { id: true },
        take: 6,
      });

      if (staff.length > 0) {
        await prisma.notification.createMany({
          data: staff.map((u) => ({
            userId: u.id,
            title: 'Nueva Postulación Puesto Fijo (L-V 9-5)',
            message: `${payload.fullName} (${payload.city}) · WA: ${payload.phone} · Cumple 5/5 requisitos obligatorios.`,
            type: 'INFO',
            link: '/web/empleo-fijo',
          })),
        });
      }
    } catch (notifyErr) {
      console.warn('[empleo-fijo] Notification skipped:', notifyErr);
    }

    return NextResponse.json({ success: true, application: payload });
  } catch (error) {
    console.error('[POST /api/empleo-fijo] error:', error);
    return NextResponse.json({ error: 'Error procesando postulación fija' }, { status: 500 });
  }
}

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user || !hasFullCatalogAndCostAccess(session.user as { role?: string; email?: string; name?: string })) {
      return NextResponse.json({ error: 'No autorizado' }, { status: 401 });
    }

    const rows = await prisma.systemSetting.findMany({
      where: { key: { startsWith: 'empleo_fijo_' } },
      orderBy: { updatedAt: 'desc' },
      take: 100,
    });

    const applications = rows
      .map((r) => {
        try {
          return JSON.parse(r.value);
        } catch {
          return null;
        }
      })
      .filter(Boolean);

    return NextResponse.json({ success: true, total: applications.length, applications });
  } catch (error) {
    console.error('[GET /api/empleo-fijo] error:', error);
    return NextResponse.json({ error: 'Error listando postulaciones' }, { status: 500 });
  }
}
