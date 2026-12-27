const DAY_MS = 24 * 60 * 60 * 1000;

export function dateKeyOf(isoDate: string): string {
    return isoDate.slice(0, 10);
}

function utcDay(key: string): number {
    return Date.parse(`${key}T00:00:00.000Z`);
}

export function daysBetween(fromKey: string, toKey: string): number {
    return Math.round((utcDay(toKey) - utcDay(fromKey)) / DAY_MS);
}

export function relativeDayLabel(dueKey: string, today: string): string {
    const diff = daysBetween(today, dueKey);

    if (diff === 0) return 'hoje';
    if (diff === 1) return 'amanhã';
    if (diff === -1) return 'ontem';
    if (diff > 1) return `em ${diff} dias`;

    return `há ${Math.abs(diff)} dias`;
}