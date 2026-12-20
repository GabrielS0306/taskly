import { request } from './client';
import type {
    DashboardSummary,
    Productivity,
    ProductivityPeriod,
} from './types';

export function getSummary(signal?: AbortSignal) {
    return request<DashboardSummary>('/dashboard/summary', { signal });
}

export function getProductivity(
    period: ProductivityPeriod,
    timeZone: string,
    signal?: AbortSignal,
) {
    const query = new URLSearchParams({ period, timezone: timeZone });

    return request<Productivity>(`/dashboard/productivity?${query.toString()}`, {
        signal,
    });
}