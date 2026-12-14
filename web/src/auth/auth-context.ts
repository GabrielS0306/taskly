import { createContext } from 'react';
import type { User } from '../api/types';

export type SessionStatus =
    | 'loading'
    | 'authenticated'
    | 'unauthenticated'
    | 'error';

export interface AuthContextValue {
    status: SessionStatus;
    user: User | null;
    sessionExpired: boolean;
    signIn: (accessToken: string) => Promise<boolean>;
    signOut: () => void;
    retry: () => void;
}

export const AuthContext = createContext<AuthContextValue | null>(null);