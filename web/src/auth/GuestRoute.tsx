import { Navigate, Outlet, useLocation } from 'react-router';
import SessionStatusScreen from './SessionStatusScreen';
import { useAuth } from './useAuth';

function safeDestination(from: unknown): string {
    return typeof from === 'string' &&
        from.startsWith('/') &&
        !from.startsWith('//')
        ? from
        : '/';
}

export default function GuestRoute() {
    const { status } = useAuth();
    const location = useLocation();

    if (status === 'loading' || status === 'error') {
        return <SessionStatusScreen />;
    }

    if (status === 'authenticated') {
        const from = (location.state as { from?: unknown } | null)?.from;

        return <Navigate to={safeDestination(from)} replace />;
    }

    return <Outlet />;
}