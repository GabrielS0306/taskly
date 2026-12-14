export const TOKEN_KEY = 'taskly.token';

export function getToken(): string | null {
    try {
        return localStorage.getItem(TOKEN_KEY);
    } catch {
        return null;
    }
}

export function setToken(token: string): boolean {
    try {
        localStorage.setItem(TOKEN_KEY, token);
        return true;
    } catch {
        return false;
    }
}

export function clearToken(): void {
    try {
        localStorage.removeItem(TOKEN_KEY);
    } catch {
        // armazenamento bloqueado: não há o que limpar
    }
}