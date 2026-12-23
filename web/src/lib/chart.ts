export const GRID_STEPS = 4;

export function niceMax(maxValue: number): number {
    return Math.max(GRID_STEPS, Math.ceil(maxValue / GRID_STEPS) * GRID_STEPS);
}

export function gridValues(max: number): number[] {
    return Array.from(
        { length: GRID_STEPS + 1 },
        (_, index) => (max / GRID_STEPS) * (GRID_STEPS - index),
    );
}

export function barHeightPercent(value: number, max: number): number {
    if (value <= 0 || max <= 0) return 0;

    return Math.min(100, (value / max) * 100);
}