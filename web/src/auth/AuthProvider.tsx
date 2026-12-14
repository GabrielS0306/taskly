import {
    useCallback,
    useEffect,
    useMemo,
    useState,
    type ReactNode,
} from 'react';
import { getMe } from '../api/auth';
import { ApiError, SESSION_EXPIRED_EVENT } from '../api/client';
import type { User } from '../api/types';
import { clearToken, getToken, setToken, TOKEN_KEY } from '../lib/token';
import {
    AuthContext,
    type AuthContextValue,
    type SessionStatus,
} from './auth-context';

export default function AuthProvider({ children }: { children: ReactNode }) {
    const [status, setStatus] = useState<SessionStatus>(() =>
        getToken() ? 'loading' : 'unauthenticated',
    );
    const [user, setUser] = useState<User | null>(null);
    const [sessionExpired, setSessionExpired] = useState(false);
    const [attempt, setAttempt] = useState(0);

    // Pergunta à API quem é o dono do token guardado.
    useEffect(() => {
        if (!getToken()) return;

        let cancelled = false;
        getMe()
        .then((me) => {
            if (cancelled) return;
            setUser(me);
            setStatus('authenticated');
        })
        .catch((error: unknown) => {
            if (cancelled) return;
            if (error instanceof ApiError && error.status === 401) {
            setUser(null);
            setStatus('unauthenticated');
            } else {
            setStatus('error');
            }
        });

        return () => {
            cancelled = true;
        };
    }, [attempt]);

    // Refaz a consulta (tentar de novo, ou outra aba mudou o token).
    const refresh = useCallback(() => {
        if (!getToken()) {
            setUser(null);
            setStatus('unauthenticated');

            return;
        }

        setStatus((current) => (current === 'authenticated' ? current : 'loading'));
        setAttempt((n) => n + 1);
    }, []);

    // O cliente da API avisa quando uma requisição autenticada volta 401.
    useEffect(() => {
        function handleExpired() {
            setUser(null);
            setStatus('unauthenticated');
            setSessionExpired(true);
        }
        
        window.addEventListener(SESSION_EXPIRED_EVENT, handleExpired);

        return () =>
        window.removeEventListener(SESSION_EXPIRED_EVENT, handleExpired);
    }, []);

    // Outra aba entrou ou saiu da conta.
    useEffect(() => {
        function handleStorage(event: StorageEvent) {
        if (event.key !== null && event.key !== TOKEN_KEY) return;
            refresh();
        }

        window.addEventListener('storage', handleStorage);
        return () => window.removeEventListener('storage', handleStorage);
    }, [refresh]);

    const signIn = useCallback(async (accessToken: string) => {
        if (!setToken(accessToken)) return false;

        try {
            const me = await getMe();

            setUser(me);
            setSessionExpired(false);
            setStatus('authenticated');

            return true;
        } catch (error) {
            clearToken();
            throw error;
        }
    }, []);

    const signOut = useCallback(() => {
        clearToken();
        setUser(null);
        setSessionExpired(false);
        setStatus('unauthenticated');
    }, []);

    const value = useMemo<AuthContextValue>(
        () => ({ status, user, sessionExpired, signIn, signOut, retry: refresh }),
        [status, user, sessionExpired, signIn, signOut, refresh],
    );

    return <AuthContext value={value}>{children}</AuthContext>;
}