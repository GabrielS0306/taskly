import { Navigate, Outlet, useLocation } from 'react-router';
import SessionStatusScreen from './SessionStatusScreen';
import { useAuth } from './useAuth';

export default function ProtectedRoute() {
    const { status } = useAuth();
    const location = useLocation();

    if (status === 'loading' || status === 'error') {
        return <SessionStatusScreen />;
    }

    if (status === 'unauthenticated') {
        return (
            <Navigate
                to="/login"
                replace
                state={{ from: location.pathname + location.search }}
            />
        );
    }

    return <Outlet />;
}