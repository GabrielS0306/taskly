const numberFormat = new Intl.NumberFormat('pt-BR');

const longDateFormat = new Intl.DateTimeFormat('pt-BR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
});

import type { ProductivityPeriod } from '../api/types';

export function formatNumber(value: number): string {
    return numberFormat.format(value);
}

export function pluralize(
    count: number,
    singular: string,
    plural: string,
): string {
    return `${formatNumber(count)} ${count === 1 ? singular : plural}`;
}

export function formatLongDate(date: Date = new Date()): string {
    return longDateFormat.format(date);
}


const weekdayShort = new Intl.DateTimeFormat('pt-BR', {
    weekday: 'short',
    timeZone: 'UTC',
});

const monthShort = new Intl.DateTimeFormat('pt-BR', {
    month: 'short',
    timeZone: 'UTC',
});
const weekdayLong = new Intl.DateTimeFormat('pt-BR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    timeZone: 'UTC',
});

const monthLong = new Intl.DateTimeFormat('pt-BR', {
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
});

const dayMonthLong = new Intl.DateTimeFormat('pt-BR', {
    day: 'numeric',
    month: 'long',
    timeZone: 'UTC',
});

function parseDateKey(key: string): Date {
    return new Date(`${key}T00:00:00.000Z`);
}

export function shortDateLabel(
    dateKey: string,
    period: ProductivityPeriod,
): string {
    const formatter = period === 'week' ? weekdayShort : monthShort;

    return formatter.format(parseDateKey(dateKey)).replace('.', '');
}

export function longDateLabel(
    dateKey: string,
    period: ProductivityPeriod,
): string {
    const formatter = period === 'week' ? weekdayLong : monthLong;

    return formatter.format(parseDateKey(dateKey));
}

export function formatPeriodTitle(
    period: ProductivityPeriod,
    from: string,
    to: string,
): string {
    const end = dayMonthLong.format(parseDateKey(to));

    if (period === 'year') {
        return `${from.slice(0, 4)}, até ${end}`;
    }
    const start =
        from.slice(0, 7) === to.slice(0, 7)
            ? String(Number(from.slice(8, 10)))
            : dayMonthLong.format(parseDateKey(from));

    return `Últimos 7 dias, ${start} a ${end}`;
}
const shortDayMonth = new Intl.DateTimeFormat('pt-BR', {
    day: 'numeric',
    month: 'short',
    timeZone: 'UTC',
});

export function formatShortDate(dateKey: string): string {
    return shortDayMonth
        .format(new Date(`${dateKey}T00:00:00.000Z`))
        .replace('.', '');
}