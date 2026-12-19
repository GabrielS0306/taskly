import { describe, expect, it } from 'vitest';
import {
    calculateProgress,
    progressPercent,
    withProjectProgress,
    withStageProgress,
} from './progress.js';

describe('progressPercent', () => {
    it('devolve 0 quando não há tarefas, sem dividir por zero', () => {
        expect(progressPercent(0, 0)).toBe(0);
    });

    it.each([
        [4, 1, 25],
        [4, 4, 100],
        [10, 0, 0],
        [3, 1, 33],
        [3, 2, 67],
        [8, 1, 13],
        [42, 28, 67],
    ])(
        'com %i tarefas e %i concluídas, o progresso é %i',
        (total, completed, expected) => {
            expect(progressPercent(total, completed)).toBe(expected);
        },
    );
});

describe('calculateProgress', () => {
    it('conta o total e as concluídas de uma lista', () => {
        const result = calculateProgress([
            { done: true },
            { done: false },
            { done: true },
            { done: false },
        ]);

        expect(result).toEqual({
            totalTasks: 4,
            completedTasks: 2,
            progress: 50,
        });
    });

    it('devolve tudo zerado para uma lista vazia', () => {
        expect(calculateProgress([])).toEqual({
            totalTasks: 0,
            completedTasks: 0,
            progress: 0,
        });
    });
});

describe('withProjectProgress', () => {
    it('soma as tarefas de todas as etapas e remove a lista de etapas', () => {
        const project = {
            id: 'p1',
            name: 'Projeto',
            stages: [
                { tasks: [{ done: true }, { done: false }] },
                { tasks: [{ done: true }, { done: true }] },
            ],
        };

    const result = withProjectProgress(project);

        expect(result).toEqual({
            id: 'p1',
            name: 'Projeto',
            totalTasks: 4,
            completedTasks: 3,
            progress: 75,
        });

        expect(result).not.toHaveProperty('stages');
    });

    it('devolve progresso 0 para um projeto sem etapas', () => {
        const result = withProjectProgress({ id: 'p2', stages: [] });

        expect(result.totalTasks).toBe(0);
        expect(result.progress).toBe(0);
    });

    it('devolve progresso 0 quando as etapas não têm tarefas', () => {
        const result = withProjectProgress({
            id: 'p3',
            stages: [{ tasks: [] }, { tasks: [] }],
        });

        expect(result.totalTasks).toBe(0);
        expect(result.progress).toBe(0);
    });
});

describe('withStageProgress', () => {
    it('calcula o progresso da etapa e remove a lista de tarefas', () => {
        const stage = {
            id: 's1',
            title: 'Etapa',
            tasks: [{ done: true }, { done: false }, { done: false }],
        };

        const result = withStageProgress(stage);

        expect(result).toEqual({
            id: 's1',
            title: 'Etapa',
            totalTasks: 3,
            completedTasks: 1,
            progress: 33,
        });

        expect(result).not.toHaveProperty('tasks');
    });
});