// Centralized Quito, Ecuador (UTC-5, fixed, no DST) helpers driven purely by server time.
// Never rely on browser/PC local clock for scheduling, timestamps, or labels.

export const QUITO_OFFSET_MS = 5 * 60 * 60 * 1000;

export function quitoNow(serverNowMs = Date.now()): Date {
    return new Date(serverNowMs - QUITO_OFFSET_MS);
}

export function quitoDateKey(serverNowMs = Date.now()): string {
    return quitoNow(serverNowMs).toISOString().slice(0, 10);
}

export function quitoClockStr(isoOrMs: string | number, includeSeconds = false): string {
    const ms = typeof isoOrMs === 'number' ? isoOrMs : new Date(isoOrMs).getTime();
    if (Number.isNaN(ms)) return '--:--';
    const d = quitoNow(ms);
    return d.toISOString().slice(11, includeSeconds ? 19 : 16);
}

export function quitoMinutesOfDay(serverNowMs = Date.now()): number {
    const d = quitoNow(serverNowMs);
    return d.getUTCHours() * 60 + d.getUTCMinutes();
}

export interface OfficeControlConfig {
    extendedUntilMs: number | null;
    testModeUntilMs: number | null;
    breakUntilMs: number | null;
    updatedBy?: string;
    updatedAt?: string;
}

export interface OfficeScheduleStatus {
    isOpen: boolean;
    reason: 'REGULAR' | 'EXTENDED' | 'TEST_MODE' | 'LUNCH' | 'CLOSED' | 'BREAK';
    label: string;
    quitoTime: string;
    quitoDate: string;
    serverNowMs: number;
    openUntilMs: number | null;
    breakUntilMs: number | null;
}

// Regular schedule: 09:30 (570m) - 13:00 (780m), Lunch 13:00 - 14:00 (840m), Afternoon 14:00 - 17:00 (1020m)
export function evaluateOfficeSchedule(
    serverNowMs: number,
    config: OfficeControlConfig
): OfficeScheduleStatus {
    const mins = quitoMinutesOfDay(serverNowMs);
    const quitoTime = quitoClockStr(serverNowMs);
    const quitoDate = quitoDateKey(serverNowMs);

    if (config.breakUntilMs && config.breakUntilMs > serverNowMs) {
        return {
            isOpen: true,
            reason: 'BREAK',
            label: 'En descanso (Standby)',
            quitoTime,
            quitoDate,
            serverNowMs,
            openUntilMs: config.breakUntilMs,
            breakUntilMs: config.breakUntilMs,
        };
    }

    if (config.testModeUntilMs && config.testModeUntilMs > serverNowMs) {
        return {
            isOpen: true,
            reason: 'TEST_MODE',
            label: 'Sesión de prueba (Admin)',
            quitoTime,
            quitoDate,
            serverNowMs,
            openUntilMs: config.testModeUntilMs,
            breakUntilMs: null,
        };
    }

    if (config.extendedUntilMs && config.extendedUntilMs > serverNowMs) {
        return {
            isOpen: true,
            reason: 'EXTENDED',
            label: 'Sesión extendida por Admin',
            quitoTime,
            quitoDate,
            serverNowMs,
            openUntilMs: config.extendedUntilMs,
            breakUntilMs: null,
        };
    }

    // Morning: 09:30 - 13:00
    if (mins >= 9 * 60 + 30 && mins < 13 * 60) {
        return {
            isOpen: true,
            reason: 'REGULAR',
            label: 'Horario mañana (09:30 – 13:00)',
            quitoTime,
            quitoDate,
            serverNowMs,
            openUntilMs: null,
            breakUntilMs: null,
        };
    }

    // Lunch break: 13:00 - 14:00 (1 hora de almuerzo)
    if (mins >= 13 * 60 && mins < 14 * 60) {
        return {
            isOpen: false,
            reason: 'LUNCH',
            label: 'Hora de almuerzo (13:00 – 14:00 Quito)',
            quitoTime,
            quitoDate,
            serverNowMs,
            openUntilMs: null,
            breakUntilMs: null,
        };
    }

    // Afternoon: 14:00 - 17:00
    if (mins >= 14 * 60 && mins < 17 * 60) {
        return {
            isOpen: true,
            reason: 'REGULAR',
            label: 'Horario tarde (14:00 – 17:00)',
            quitoTime,
            quitoDate,
            serverNowMs,
            openUntilMs: null,
            breakUntilMs: null,
        };
    }

    return {
        isOpen: false,
        reason: 'CLOSED',
        label: 'Fuera de horario (09:30–17:00 · almuerzo 13:00–14:00 Quito)',
        quitoTime,
        quitoDate,
        serverNowMs,
        openUntilMs: null,
        breakUntilMs: null,
    };
}
