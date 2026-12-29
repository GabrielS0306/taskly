export const DUE_FILTERS = ['overdue', 'today', 'week'] as const;
export type DueFilter = (typeof DUE_FILTERS)[number];

const DAY_MS = 24 * 60 * 60 * 1000;

export function getDayStart(today?: string): Date {
    if (today) {
        return new Date(`${today}T00:00:00.000Z`);
    }
    const now = new Date();

    return new Date(
        Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()),
    );
}

export function getDueRange(
    due: DueFilter,
    start: Date,
): { gte?: Date; lt?: Date } {
    const tomorrow = new Date(start.getTime() + DAY_MS);
    const weekEnd = new Date(start.getTime() + 7 * DAY_MS);

    switch (due) {
        case 'overdue':
            return { lt: start };
        case 'today':
            return { gte: start, lt: tomorrow };
        case 'week':
            return { gte: start, lt: weekEnd };
    }
}

export const DATE_KEY_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

export function isOverdue(dueDate: Date | null, dayStart: Date): boolean {
    return dueDate !== null && dueDate.getTime() < dayStart.getTime();
}