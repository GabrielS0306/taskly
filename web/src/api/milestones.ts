import { request } from './client';
import { todayKey } from '../lib/datetime';
import type { Milestone } from './types';

export function getMilestones(limit = 5, signal?: AbortSignal) {
    const query = new URLSearchParams({
        limit: String(limit),
        today: todayKey(),
    });

    return request<Milestone[]>(`/milestones?${query.toString()}`, { signal });
}