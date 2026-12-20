import { request } from './client';
import { todayKey } from '../lib/dateTime';
import type { DueFilter, DueTask } from './types';

export function getTasksByDue(due: DueFilter, signal?: AbortSignal) {
    const query = new URLSearchParams({ due, today: todayKey() });

    return request<DueTask[]>(`/tasks?${query.toString()}`, { signal });
}