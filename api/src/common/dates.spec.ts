import { afterEach, describe, expect, it, vi } from 'vitest';
import { DUE_FILTERS, getDayStart, getDueRange } from './dates.js';

type Range = { gte?: Date; lt?: Date };

function contains(range: Range, instant: string): boolean {
    const time = new Date(instant).getTime();
    const afterStart = range.gte ? time >= range.gte.getTime() : true;
    const beforeEnd = range.lt ? time < range.lt.getTime() : true;

    return afterStart && beforeEnd;
}

describe('DUE_FILTERS', () => {
    it('aceita exatamente os três filtros da API', () => {
        expect([...DUE_FILTERS]).toEqual(['overdue', 'today', 'week']);
    });
});

describe('getDayStart', () => {
    afterEach(() => {
        vi.useRealTimers();
    });

    it('usa a data informada, à meia-noite UTC', () => {
        expect(getDayStart('2026-12-08').toISOString()).toBe(
            '2026-12-08T00:00:00.000Z',
        );
    });

    it('sem data informada, usa o início do dia UTC atual', () => {
        vi.useFakeTimers();
        vi.setSystemTime(new Date('2026-12-08T23:30:00.000Z'));

        expect(getDayStart().toISOString()).toBe('2026-12-08T00:00:00.000Z');
    });

    it('gera uma data inválida quando o dia não existe', () => {
        expect(Number.isNaN(getDayStart('2026-13-45').getTime())).toBe(true);
    });
});

describe('getDueRange', () => {
    const start = getDayStart('2026-12-08');

    it('atrasadas: tudo antes do início de hoje', () => {
        const range = getDueRange('overdue', start);

        expect(range).toEqual({ lt: start });
        expect(contains(range, '2026-12-07T23:59:59.000Z')).toBe(true);
        expect(contains(range, '2026-12-08T00:00:00.000Z')).toBe(false);
    });

    it('hoje: do início do dia até o início do dia seguinte', () => {
        const range = getDueRange('today', start);

        expect(contains(range, '2026-12-07T23:59:59.000Z')).toBe(false);
        expect(contains(range, '2026-12-08T00:00:00.000Z')).toBe(true);
        expect(contains(range, '2026-12-08T23:59:59.000Z')).toBe(true);
        expect(contains(range, '2026-12-09T00:00:00.000Z')).toBe(false);
    });

    it('semana: hoje e os seis dias seguintes', () => {
        const range = getDueRange('week', start);

        expect(contains(range, '2026-12-07T23:59:59.000Z')).toBe(false);
        expect(contains(range, '2026-12-08T00:00:00.000Z')).toBe(true);
        expect(contains(range, '2026-12-14T23:59:59.000Z')).toBe(true);
        expect(contains(range, '2026-12-15T00:00:00.000Z')).toBe(false);
    });

    it('semana: atravessa a virada do ano', () => {
        const range = getDueRange('week', getDayStart('2026-12-28'));

        expect(contains(range, '2027-01-03T12:00:00.000Z')).toBe(true);
        expect(contains(range, '2027-01-04T00:00:00.000Z')).toBe(false);
    });
});