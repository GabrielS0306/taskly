import { request } from './client';
import type { Milestone } from './types';

export function getMilestones(limit = 5, signal?: AbortSignal) {
    return request<Milestone[]>(`/milestones?limit=${limit}`, { signal });
}