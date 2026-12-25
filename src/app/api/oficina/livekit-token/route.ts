export const dynamic = 'force-dynamic';

import crypto from 'crypto';
import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';

function base64url(input: Buffer | string): string {
    return Buffer.from(input)
        .toString('base64')
        .replace(/=/g, '')
        .replace(/\+/g, '-')
        .replace(/\//g, '_');
}

// Zero-dependency LiveKit HS256 JWT signer (ready for LiveKit Cloud or self-hosted VPS)
export async function GET() {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
        return NextResponse.json({ error: 'No autenticado' }, { status: 401 });
    }

    const url = process.env.LIVEKIT_URL || '';
    const apiKey = process.env.LIVEKIT_API_KEY || '';
    const apiSecret = process.env.LIVEKIT_API_SECRET || '';

    if (!url || !apiKey || !apiSecret) {
        return NextResponse.json({
            configured: false,
            message: 'LIVEKIT_URL / LIVEKIT_API_KEY / LIVEKIT_API_SECRET no configurados aún. Operando en modo WebRTC Mesh Directo (Piloto) + Grabación Multitrack.',
        });
    }

    const user = session.user as any;
    const now = Math.floor(Date.now() / 1000);
    const header = { alg: 'HS256', typ: 'JWT' };
    const payload = {
        iss: apiKey,
        sub: String(user.id || user.email),
        name: String(user.name || user.email || 'Asesor'),
        iat: now,
        nbf: now,
        exp: now + 6 * 60 * 60, // 6 hours
        video: {
            room: 'atomic-oficina-norte',
            roomJoin: true,
            canPublish: true,
            canSubscribe: true,
            canPublishData: true,
        },
    };

    const data = `${base64url(JSON.stringify(header))}.${base64url(JSON.stringify(payload))}`;
    const sig = base64url(crypto.createHmac('sha256', apiSecret).update(data).digest());

    return NextResponse.json({
        configured: true,
        url,
        room: 'atomic-oficina-norte',
        token: `${data}.${sig}`,
    });
}
