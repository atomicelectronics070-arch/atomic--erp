export const dynamic = 'force-dynamic';

import { NextResponse } from 'next/server';
import { quitoClockStr, quitoDateKey } from '@/lib/time/quito';

// Lightweight public server clock endpoint pinned to Quito, Ecuador (UTC-5)
export async function GET() {
    const serverNowMs = Date.now();
    return NextResponse.json({
        serverNowMs,
        quitoDate: quitoDateKey(serverNowMs),
        quitoTime: quitoClockStr(serverNowMs, true),
        timezone: 'America/Guayaquil',
        utcOffset: '-05:00',
    });
}
