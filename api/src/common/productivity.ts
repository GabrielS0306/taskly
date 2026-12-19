export const PRODUCTIVITY_PERIODS = ['week', 'year'] as const;
export type ProductivityPeriod = (typeof PRODUCTIVITY_PERIODS)[number];

const DAY_MS = 24 * 60 * 60 * 1000;

export interface ProductivityPoint {
    date: string;
    completed: number;
}

export interface ProductivityResult {
    period: ProductivityPeriod;
    timezone: string;
    from: string;
    to: string;
    total: number;
    previousTotal: number;
    changePercent: number | null;
    points: ProductivityPoint[];
}

interface DateRange {
    from: string;
    to: string;
}

export function isValidTimeZone(timeZone: string): boolean {
    try {
        new Intl.DateTimeFormat('en-US', { timeZone });
        return true;
    } catch {
        return false;
    }
}

function makeLocalDateKey(timeZone: string): (date: Date) => string {
    const formatter = new Intl.DateTimeFormat('en-US', {
        timeZone,
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
    });

    return (date) => {
        const parts = formatter.formatToParts(date);
        const part = (type: string) =>
        parts.find((item) => item.type === type)?.value ?? '';

        return `${part('year')}-${part('month')}-${part('day')}`;
    };
}

function dayStartUtc(key: string): Date {
    return new Date(`${key}T00:00:00.000Z`);
}

export function addDays(key: string, days: number): string {
    return new Date(dayStartUtc(key).getTime() + days * DAY_MS)
        .toISOString()
        .slice(0, 10);
}

export function getTodayKey(timeZone: string, now: Date = new Date()): string {
    return makeLocalDateKey(timeZone)(now);
}

function sameDayPreviousYear(key: string): string {
    const year = Number(key.slice(0, 4)) - 1;
    const monthDay = key.slice(5);

    return `${year}-${monthDay === '02-29' ? '02-28' : monthDay}`;
}

function getRanges(
    period: ProductivityPeriod,
    today: string,
): { current: DateRange; previous: DateRange } {
    if (period === 'week') {
        return {
            current: { from: addDays(today, -6), to: today },
            previous: { from: addDays(today, -13), to: addDays(today, -7) },
        };
    }

    const year = today.slice(0, 4);
    const previousYear = Number(year) - 1;

    return {
        current: { from: `${year}-01-01`, to: today },
        previous: {
            from: `${previousYear}-01-01`,
            to: sameDayPreviousYear(today),
        },
    };
}

function inRange(key: string, range: DateRange): boolean {
    return key >= range.from && key <= range.to;
}

export function getFetchWindow(
    period: ProductivityPeriod,
    timeZone: string,
    now: Date = new Date(),
): { start: Date; end: Date } {
    const { current, previous } = getRanges(period, getTodayKey(timeZone, now));

    return {
        start: new Date(dayStartUtc(previous.from).getTime() - DAY_MS),
        end: new Date(dayStartUtc(current.to).getTime() + 2 * DAY_MS),
    };
}

export function buildProductivity(
    completions: Date[],
    period: ProductivityPeriod,
    timeZone: string,
    now: Date = new Date(),
): ProductivityResult {
    const today = getTodayKey(timeZone, now);
    const { current, previous } = getRanges(period, today);
    const toLocalKey = makeLocalDateKey(timeZone);

    const buckets = new Map<string, number>();
    let previousTotal = 0;

    for (const completedAt of completions) {
        const day = toLocalKey(completedAt);

        if (inRange(day, current)) {
            const bucket = period === 'week' ? day : `${day.slice(0, 7)}-01`;

            buckets.set(bucket, (buckets.get(bucket) ?? 0) + 1);
        } else if (inRange(day, previous)) {
            previousTotal += 1;
        }
    }

    const bucketKeys =
        period === 'week'
            ? Array.from({ length: 7 }, (_, i) => addDays(current.from, i))
            : Array.from(
                { length: 12 },
                (_, i) => `${today.slice(0, 4)}-${String(i + 1).padStart(2, '0')}-01`,
    );

    const points = bucketKeys.map((date) => ({
        date,
        completed: buckets.get(date) ?? 0,
    }));

    const total = points.reduce((sum, point) => sum + point.completed, 0);
    const changePercent =
        previousTotal === 0
            ? null
            : Math.round(((total - previousTotal) / previousTotal) * 100);

    return {
        period,
        timezone: timeZone,
        from: current.from,
        to: current.to,
        total,
        previousTotal,
        changePercent,
        points,
    };
}