import { prisma } from '@/lib/prisma';

export const USER_PREFIX = 'OFFICE_USER:';
export const DAY_PREFIX = 'OFFICE_DAY:';
export const PING_PREFIX = 'OFFICE_PING:';
export const TRANSCRIPT_PREFIX = 'OFFICE_TRANSCRIPT:';

export function quitoDateKey(date = new Date()): string {
    // Quito is fixed UTC-5 (no DST)
    const quito = new Date(date.getTime() - 5 * 60 * 60 * 1000);
    return quito.toISOString().slice(0, 10);
}

export interface OfficeEvent {
    id: string;
    userId: string;
    userName: string;
    kind: 'JOIN' | 'SWITCH_TRONCO' | 'SWITCH_RAMA' | 'LEAVE';
    mode: 'TRONCO' | 'RAMA';
    clientLabel?: string;
    timestamp: string;
    spokenDeltaSec?: number;
}

export interface OfficeClip {
    id: string;
    userId: string;
    userName: string;
    mode: 'TRONCO' | 'RAMA';
    clientLabel?: string;
    url: string;
    startedAt: string;
    endedAt: string;
    durationSec: number;
    spokenSec: number;
    sizeBytes: number;
}

export interface OfficeTranscriptEntry {
    id: string;
    userId: string;
    userName: string;
    mode: 'TRONCO' | 'RAMA';
    clientLabel?: string;
    text: string;
    timestamp: string;
}

export interface OfficeDayData {
    date: string;
    events: OfficeEvent[];
    clips: OfficeClip[];
    spokenByUser: Record<string, { userName: string; troncoSec: number; ramaSec: number }>;
}

export async function readOfficeDay(dateKey: string): Promise<OfficeDayData> {
    const row = await prisma.systemSetting.findUnique({ where: { key: `${DAY_PREFIX}${dateKey}` } });
    if (!row?.value) {
        return { date: dateKey, events: [], clips: [], spokenByUser: {} };
    }
    try {
        const parsed = JSON.parse(row.value);
        return {
            date: dateKey,
            events: Array.isArray(parsed.events) ? parsed.events : [],
            clips: Array.isArray(parsed.clips) ? parsed.clips : [],
            spokenByUser: parsed.spokenByUser && typeof parsed.spokenByUser === 'object' ? parsed.spokenByUser : {},
        };
    } catch {
        return { date: dateKey, events: [], clips: [], spokenByUser: {} };
    }
}

export async function writeOfficeDay(day: OfficeDayData): Promise<void> {
    const trimmed: OfficeDayData = {
        ...day,
        events: day.events.slice(-400),
        clips: day.clips.slice(-300),
    };
    const key = `${DAY_PREFIX}${day.date}`;
    await prisma.systemSetting.upsert({
        where: { key },
        update: { value: JSON.stringify(trimmed), description: `Oficina Virtual ${day.date}` },
        create: { key, value: JSON.stringify(trimmed), description: `Oficina Virtual ${day.date}` },
    });
}

export async function readOfficeTranscript(dateKey: string): Promise<OfficeTranscriptEntry[]> {
    const row = await prisma.systemSetting.findUnique({ where: { key: `${TRANSCRIPT_PREFIX}${dateKey}` } });
    if (!row?.value) return [];
    try {
        const parsed = JSON.parse(row.value);
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
}

export async function writeOfficeTranscript(dateKey: string, entries: OfficeTranscriptEntry[]): Promise<void> {
    const trimmed = entries.slice(-1500);
    const key = `${TRANSCRIPT_PREFIX}${dateKey}`;
    await prisma.systemSetting.upsert({
        where: { key },
        update: { value: JSON.stringify(trimmed), description: `Transcripción Oficina Virtual ${dateKey}` },
        create: { key, value: JSON.stringify(trimmed), description: `Transcripción Oficina Virtual ${dateKey}` },
    });
}

import type { OfficeControlConfig } from '@/lib/time/quito';

export const CONTROL_KEY = 'OFFICE_CONTROL_CONFIG';

export async function readOfficeControl(): Promise<OfficeControlConfig> {
    const row = await prisma.systemSetting.findUnique({ where: { key: CONTROL_KEY } });
    if (!row?.value) {
        return { extendedUntilMs: null, testModeUntilMs: null, breakUntilMs: null };
    }
    try {
        const p = JSON.parse(row.value);
        return {
            extendedUntilMs: typeof p.extendedUntilMs === 'number' ? p.extendedUntilMs : null,
            testModeUntilMs: typeof p.testModeUntilMs === 'number' ? p.testModeUntilMs : null,
            breakUntilMs: typeof p.breakUntilMs === 'number' ? p.breakUntilMs : null,
            updatedBy: p.updatedBy,
            updatedAt: p.updatedAt,
        };
    } catch {
        return { extendedUntilMs: null, testModeUntilMs: null, breakUntilMs: null };
    }
}

export async function writeOfficeControl(cfg: OfficeControlConfig): Promise<void> {
    await prisma.systemSetting.upsert({
        where: { key: CONTROL_KEY },
        update: { value: JSON.stringify(cfg), description: 'Control de horario, extensiones y descansos Oficina Virtual' },
        create: { key: CONTROL_KEY, value: JSON.stringify(cfg), description: 'Control de horario, extensiones y descansos Oficina Virtual' },
    });
}
