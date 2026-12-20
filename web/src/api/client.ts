import { clearToken, getToken } from '../lib/token';

const API_URL = (import.meta.env.VITE_API_URL as string | undefined)?.replace(
    /\/+$/,
    '',
);

export const SESSION_EXPIRED_EVENT = 'taskly:session-expired';

export class ApiError extends Error {
    readonly status: number;
    readonly messages: string[];

    constructor(status: number, messages: string[]) {
        super(messages[0] ?? 'Erro inesperado');

        this.name = 'ApiError';
        this.status = status;
        this.messages = messages;
    }
}

interface RequestOptions {
    method?: 'GET' | 'POST' | 'PATCH' | 'DELETE';
    body?: unknown;
    authenticated?: boolean;
    signal?: AbortSignal;
}

function extractMessages(data: unknown, status: number): string[] {
    if (status === 429) {
        return ['Muitas tentativas. Aguarde um pouco e tente novamente.'];
    }

    if (status >= 500) {
        return ['Erro no servidor. Tente novamente em instantes.'];
    }

    if (data && typeof data === 'object' && 'message' in data) {
        const { message } = data as { message: unknown };

        if (typeof message === 'string') {
            return [message];
        }

        if (Array.isArray(message)) {
            return message.filter((m): m is string => typeof m === 'string');
        }
    }

    return ['Algo deu errado. Tente novamente.'];
}

export function isAbortError(error: unknown): boolean {
    return error instanceof DOMException && error.name === 'AbortError';
}

export async function request<T>(
    path: string,
    options: RequestOptions = {},
): Promise<T> {
    const { method = 'GET', body, authenticated = true, signal } = options;

    if (!API_URL) {
        throw new ApiError(0, [
            'Configuração ausente: defina VITE_API_URL no arquivo .env do front.',
        ]);
    }

    const headers: Record<string, string> = {};

    if (body !== undefined) {
        headers['Content-Type'] = 'application/json';
    }

    if (authenticated) {
        const token = getToken();

        if (token) {
            headers.Authorization = `Bearer ${token}`;
        }
    }

    let response: Response;

    try {
        response = await fetch(`${API_URL}${path}`, {
            method,
            headers,
            body: body === undefined ? undefined : JSON.stringify(body),
            signal,
        });
    } catch (error) {
        if (isAbortError(error)) {
            throw error;
        }

        throw new ApiError(0, [
            'Não foi possível conectar ao servidor. Tente novamente em instantes.',
        ]);
    }

    const data: unknown = await response.json().catch(() => null);

    if (signal?.aborted) {
        throw new DOMException('A requisição foi cancelada', 'AbortError');
    }

    if (!response.ok) {
        if (response.status === 401 && authenticated) {
            clearToken();
            window.dispatchEvent(new Event(SESSION_EXPIRED_EVENT));
        }

        throw new ApiError(response.status, extractMessages(data, response.status));
    }

    return data as T;
}