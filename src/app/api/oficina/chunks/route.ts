export const dynamic = 'force-dynamic';

import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { writeFile, mkdir } from 'fs/promises';
import path from 'path';
import { quitoDateKey, readOfficeDay, writeOfficeDay } from '@/lib/oficina/storage';

const MAX_BYTES = 15 * 1024 * 1024; // 15 MB safety cap

export async function POST(req: Request) {
    try {
        const session = await getServerSession(authOptions);
        if (!session?.user) {
            return NextResponse.json({ error: 'No autenticado' }, { status: 401 });
        }
        const user = session.user as any;
        const userId = String(user.id || user.email);
        const userName = String(user.name || user.email || 'Asesor').slice(0, 100);

        const formData = await req.formData();
        const file = formData.get('file') as File | null;
        if (!file) {
            return NextResponse.json({ error: 'No se envió audio' }, { status: 400 });
        }
        if (file.size > MAX_BYTES) {
            return NextResponse.json({ error: 'Audio excede límite de 15 MB' }, { status: 413 });
        }

        const mode: 'TRONCO' | 'RAMA' = String(formData.get('mode') || 'TRONCO') === 'RAMA' ? 'RAMA' : 'TRONCO';
        const clientLabel = String(formData.get('clientLabel') || '').trim().slice(0, 100);
        const startedAt = String(formData.get('startedAt') || new Date().toISOString());
        const endedAt = String(formData.get('endedAt') || new Date().toISOString());
        const durationSec = Math.max(0, Math.round(Number(formData.get('durationSec') || 0)));
        const spokenSec = Math.max(0, Math.round(Number(formData.get('spokenSec') || 0)));

        const dateKey = quitoDateKey(new Date(startedAt));
        const safeUser = userId.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 20) || 'user';
        const ext = file.name.toLowerCase().endsWith('.ogg') ? '.ogg' : file.name.toLowerCase().endsWith('.mp4') ? '.mp4' : '.webm';
        const fileName = `${safeUser}_${mode}_${Date.now()}_${Math.random().toString(36).slice(2, 6)}${ext}`;

        const uploadDir = path.join(process.cwd(), 'public', 'uploads', 'oficina', dateKey);
        await mkdir(uploadDir, { recursive: true });
        const bytes = await file.arrayBuffer();
        await writeFile(path.join(uploadDir, fileName), Buffer.from(bytes));

        const publicUrl = `/uploads/oficina/${dateKey}/${fileName}`;
        const clip = {
            id: `clip_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
            userId,
            userName,
            mode,
            clientLabel: mode === 'RAMA' ? clientLabel : undefined,
            url: publicUrl,
            startedAt,
            endedAt,
            durationSec,
            spokenSec,
            sizeBytes: file.size,
        };

        const day = await readOfficeDay(dateKey);
        day.clips.push(clip);
        await writeOfficeDay(day);

        return NextResponse.json({ ok: true, clip });
    } catch (e: any) {
        console.error('oficina chunks POST error:', e);
        return NextResponse.json({ error: e?.message || 'Error al guardar clip' }, { status: 500 });
    }
}
