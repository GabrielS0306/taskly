import { useState } from 'react';
import { getTasksByDue } from '../api/tasks';
import type { DueFilter } from '../api/types';
import { useFetch } from './useFetch';

const fetchOverdue = (signal: AbortSignal) => getTasksByDue('overdue', signal);
const fetchToday   = (signal: AbortSignal) => getTasksByDue('today', signal);
const fetchWeek    = (signal: AbortSignal) => getTasksByDue('week', signal);

export function useDueTasks() {
    const [filter, setFilter] = useState<DueFilter>('today');
    const overdue = useFetch(fetchOverdue);
    const today = useFetch(fetchToday);
    const week = useFetch(fetchWeek);

    return { filter, setFilter, states: { overdue, today, week } };
}