import { useState } from 'react';
import { getProductivity } from '../api/dashboard';
import type { ProductivityPeriod } from '../api/types';
import { getBrowserTimeZone } from '../lib/datetime';
import { useFetch } from './useFetch';

const TIME_ZONE = getBrowserTimeZone();

const fetchWeek = (signal: AbortSignal) =>
    getProductivity('week', TIME_ZONE, signal);

const fetchYear = (signal: AbortSignal) =>
    getProductivity('year', TIME_ZONE, signal);

export function useProductivity() {
    const [period, setPeriod] = useState<ProductivityPeriod>('week');
    const week = useFetch(fetchWeek);
    const year = useFetch(fetchYear);

    return { period, setPeriod, state: period === 'week' ? week : year };
}