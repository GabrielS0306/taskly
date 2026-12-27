import { useCallback, useEffect, useState } from 'react';
import { ApiError, isAbortError } from '../api/client';

export type FetchStatus = 'loading' | 'success' | 'error';

export interface FetchState<T> {
    status: FetchStatus;
    data: T | null;
    error: string | null;
    refreshing: boolean;
    reload: () => void;
}

type Fetcher<T> = (signal: AbortSignal) => Promise<T>;

interface Result<T> {
    fetcher: Fetcher<T>;
    attempt: number;
    data: T | null;
    error: string | null;
}

function messageOf(error: unknown): string {
    if (error instanceof ApiError) {
        return error.messages[0] ?? 'Algo deu errado. Tente novamente.';
    }

    return 'Algo deu errado. Tente novamente.';
}

// A função "fetcher" precisa ter identidade estável: defina-a fora do
// componente ou envolva-a em useCallback. Uma função nova a cada renderização
// faria o hook buscar os dados sem parar.
export function useFetch<T>(fetcher: Fetcher<T>): FetchState<T> {
    const [result, setResult] = useState<Result<T> | null>(null);
    const [attempt, setAttempt] = useState(0);

    useEffect(() => {
        const controller = new AbortController();

        fetcher(controller.signal)
        .then((data) => {
            setResult({ fetcher, attempt, data, error: null });
        })
        .catch((error: unknown) => {
            if (isAbortError(error)) return;

            setResult((previous) => ({
                fetcher,
                attempt,
                data: previous?.data ?? null,
                error: messageOf(error),
            }));
        });

        return () => controller.abort();
    }, [fetcher, attempt]);

    const reload = useCallback(() => setAttempt((n) => n + 1), []);

    const settled =
        result !== null && result.fetcher === fetcher && result.attempt === attempt;
    const data = result?.data ?? null;
    const error = settled ? result.error : null;

    let status: FetchStatus;
    
    if (settled && result.error !== null) {
        status = 'error';
    } else if (settled || data !== null) {
        status = 'success';
    } else {
        status = 'loading';
    }

    return {
        status,
        data,
        error,
        refreshing: !settled && data !== null,
        reload,
    };
}