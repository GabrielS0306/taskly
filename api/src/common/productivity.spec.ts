import { describe, expect, it } from 'vitest';
import {
    addDays,
    buildProductivity,
    getFetchWindow,
    getTodayKey,
    isValidTimeZone,
    type ProductivityResult,
} from './productivity.js';

const NOW = new Date('2026-12-09T15:00:00.000Z');

function dates(...isoStrings: string[]): Date[] {
    return isoStrings.map((iso) => new Date(iso));
}

function completedOn(
    result: ProductivityResult,
    date: string,
): number | undefined {
    return result.points.find((point) => point.date === date)?.completed;
}

describe('isValidTimeZone', () => {
    it('aceita fusos reais', () => {
        expect(isValidTimeZone('UTC')).toBe(true);
        expect(isValidTimeZone('America/Sao_Paulo')).toBe(true);
    });

    it('recusa um nome inventado', () => {
        expect(isValidTimeZone('Marte/Cratera')).toBe(false);
    });
});

describe('addDays', () => {
    it.each([
        ['2026-12-08', 0, '2026-12-08'],
        ['2026-12-30', 3, '2027-01-02'],
        ['2026-03-01', -1, '2026-02-28'],
        ['2028-03-01', -1, '2028-02-29'],
    ])('%s com %i dias dá %s', (key, days, expected) => {
        expect(addDays(key, days)).toBe(expected);
    });
});

describe('getTodayKey', () => {
    it('o mesmo instante é dias diferentes em fusos diferentes', () => {
        const instant = new Date('2026-12-09T02:30:00.000Z');

        expect(getTodayKey('UTC', instant)).toBe('2026-12-09');
        expect(getTodayKey('America/Sao_Paulo', instant)).toBe('2026-12-08');
    });

    it('um fuso à frente de UTC já está no dia seguinte', () => {
        const instant = new Date('2026-12-08T20:00:00.000Z');

        expect(getTodayKey('UTC', instant)).toBe('2026-12-08');
        expect(getTodayKey('Asia/Tokyo', instant)).toBe('2026-12-09');
    });
});

describe('getFetchWindow', () => {
    it('na semana, começa um dia antes do período anterior e termina dois dias depois de hoje', () => {
        const { start, end } = getFetchWindow('week', 'UTC', NOW);

        expect(start.toISOString()).toBe('2026-11-25T00:00:00.000Z');
        expect(end.toISOString()).toBe('2026-12-11T00:00:00.000Z');
    });

    it.each([
        ['Pacific/Kiritimati', '2026-11-26T10:00:00.000Z', '2026-12-10T09:59:59.000Z'],
        ['Pacific/Pago_Pago', '2026-11-26T11:00:00.000Z', '2026-12-10T10:59:59.000Z'],
    ])(
        'cobre o período inteiro em um fuso extremo (%s)',
        (timeZone, firstInstant, lastInstant) => {
            const { start, end } = getFetchWindow('week', timeZone, NOW);

            expect(new Date(firstInstant).getTime()).toBeGreaterThanOrEqual(
                start.getTime(),
            );
            expect(new Date(lastInstant).getTime()).toBeLessThan(end.getTime());
        },
    );
});

describe('buildProductivity: semana', () => {
    it('agrupa por dia, soma o total e compara com a semana anterior', () => {
        const completions = dates(
            '2026-12-09T10:00:00.000Z',
            '2026-12-08T09:00:00.000Z',
            '2026-12-08T18:00:00.000Z',
            '2026-12-06T12:00:00.000Z',
            '2026-12-01T12:00:00.000Z',
            '2026-11-27T12:00:00.000Z',
            '2026-11-20T12:00:00.000Z',
            '2026-12-10T12:00:00.000Z',
        );

        const result = buildProductivity(completions, 'week', 'UTC', NOW);

        expect(result.period).toBe('week');
        expect(result.timezone).toBe('UTC');
        expect(result.from).toBe('2026-12-03');
        expect(result.to).toBe('2026-12-09');
        expect(result.points.map((point) => point.date)).toEqual([
            '2026-12-03',
            '2026-12-04',
            '2026-12-05',
            '2026-12-06',
            '2026-12-07',
            '2026-12-08',
            '2026-12-09',
        ]);

        expect(result.points.map((point) => point.completed)).toEqual([
            0, 0, 0, 1, 0, 2, 1,
        ]);
        expect(result.total).toBe(4);
        expect(result.previousTotal).toBe(2);
        expect(result.changePercent).toBe(100);
    });

    it('devolve sempre 7 pontos zerados quando não há conclusões', () => {
        const result = buildProductivity([], 'week', 'UTC', NOW);

        expect(result.points).toHaveLength(7);
        expect(result.points.every((point) => point.completed === 0)).toBe(true);
        expect(result.total).toBe(0);
        expect(result.previousTotal).toBe(0);
        expect(result.changePercent).toBeNull();
    });

    it('a variação é nula quando a semana anterior não teve conclusões', () => {
        const result = buildProductivity(
            dates('2026-12-09T10:00:00.000Z'),
            'week',
            'UTC',
            NOW,
        );

        expect(result.total).toBe(1);
        expect(result.previousTotal).toBe(0);
        expect(result.changePercent).toBeNull();
    });

    it('a variação pode ser negativa', () => {
        const completions = dates(
            '2026-12-09T10:00:00.000Z',
            '2026-12-02T10:00:00.000Z',
            '2026-12-01T10:00:00.000Z',
            '2026-11-30T10:00:00.000Z',
            '2026-11-29T10:00:00.000Z',
            '2026-11-28T10:00:00.000Z',
        );

        const result = buildProductivity(completions, 'week', 'UTC', NOW);

        expect(result.total).toBe(1);
        expect(result.previousTotal).toBe(5);
        expect(result.changePercent).toBe(-80);
    });
});

describe('buildProductivity: fuso horário', () => {
    it('a mesma conclusão cai em dias diferentes conforme o fuso', () => {
        const completion = dates('2026-12-09T02:30:00.000Z');

        const utc = buildProductivity(completion, 'week', 'UTC', NOW);
        const saoPaulo = buildProductivity(
            completion,
            'week',
            'America/Sao_Paulo',
            NOW,
        );

        expect(completedOn(utc, '2026-12-09')).toBe(1);
        expect(completedOn(utc, '2026-12-08')).toBe(0);
        expect(completedOn(saoPaulo, '2026-12-08')).toBe(1);
        expect(completedOn(saoPaulo, '2026-12-09')).toBe(0);
    });

    it('o "hoje" do período depende do fuso', () => {
        const lateNight = new Date('2026-12-09T02:30:00.000Z');

        expect(buildProductivity([], 'week', 'UTC', lateNight).to).toBe(
            '2026-12-09',
        );
        expect(
            buildProductivity([], 'week', 'America/Sao_Paulo', lateNight).to,
        ).toBe('2026-12-08');
    });

    it('respeita a mudança do horário de verão', () => {
        // Nos EUA, o horário de verão de 2026 começou em 8 de março, às 07:00 UTC.
        const now = new Date('2026-03-10T16:00:00.000Z');
        const completions = dates(
            '2026-03-08T04:59:00.000Z',
            '2026-03-08T05:01:00.000Z',
            '2026-03-09T03:59:00.000Z',
            '2026-03-09T04:01:00.000Z',
        );

        const result = buildProductivity(
            completions,
            'week',
            'America/New_York',
            now,
        );

        expect(result.points.map((point) => point.date)).toEqual([
            '2026-03-04',
            '2026-03-05',
            '2026-03-06',
            '2026-03-07',
            '2026-03-08',
            '2026-03-09',
            '2026-03-10',
        ]);
        expect(completedOn(result, '2026-03-07')).toBe(1);
        expect(completedOn(result, '2026-03-08')).toBe(2);
        expect(completedOn(result, '2026-03-09')).toBe(1);
        expect(result.total).toBe(4);
    });
});

describe('buildProductivity: ano', () => {
    it('agrupa por mês e compara com o mesmo trecho do ano anterior', () => {
        const completions = dates(
            '2026-12-09T08:00:00.000Z',
            '2026-12-05T12:00:00.000Z',
            '2026-03-20T12:00:00.000Z',
            '2026-03-15T12:00:00.000Z',
            '2025-06-10T12:00:00.000Z',
            '2025-12-20T12:00:00.000Z',
            '2024-12-01T12:00:00.000Z',
        );

        const result = buildProductivity(completions, 'year', 'UTC', NOW);

        expect(result.from).toBe('2026-01-01');
        expect(result.to).toBe('2026-12-09');
        expect(result.points).toHaveLength(12);
        expect(result.points[0]?.date).toBe('2026-01-01');
        expect(result.points[11]?.date).toBe('2026-12-01');
        expect(result.points.map((point) => point.completed)).toEqual([
            0, 0, 2, 0, 0, 0, 0, 0, 0, 0, 0, 2,
        ]);
        expect(result.total).toBe(4);
        // 20/12/2025 fica de fora: o ano anterior termina em 9/12, como o atual.
        expect(result.previousTotal).toBe(1);
        expect(result.changePercent).toBe(300);
    });

    it('os meses que ainda não chegaram vêm com 0', () => {
        const result = buildProductivity(
            dates('2026-03-15T12:00:00.000Z'),
            'year',
            'UTC',
            new Date('2026-03-31T12:00:00.000Z'),
        );

        expect(result.to).toBe('2026-03-31');
        expect(result.points.map((point) => point.completed)).toEqual([
            0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0,
        ]);
        expect(result.changePercent).toBeNull();
    });

    it('em 29 de fevereiro, o ano anterior termina em 28 de fevereiro', () => {
        const completions = dates(
            '2028-02-29T10:00:00.000Z',
            '2027-02-28T12:00:00.000Z',
            // 1º de março de 2027 é o que um cálculo ingênuo (setFullYear) incluiria
            '2027-03-01T12:00:00.000Z',
        );

        const result = buildProductivity(
            completions,
            'year',
            'UTC',
            new Date('2028-02-29T12:00:00.000Z'),
        );

        expect(result.to).toBe('2028-02-29');
        expect(result.total).toBe(1);
        expect(result.previousTotal).toBe(1);
        expect(result.changePercent).toBe(0);
    });
});