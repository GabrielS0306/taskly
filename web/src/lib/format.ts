const numberFormat = new Intl.NumberFormat('pt-BR');

const longDateFormat = new Intl.DateTimeFormat('pt-BR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
});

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