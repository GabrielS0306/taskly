import type { ReactNode } from 'react';

interface AlertProps {
    variant?: 'error' | 'info';
    children: ReactNode;
}

export default function Alert({ variant = 'error', children }: AlertProps) {
    const styles =
        variant === 'error'
            ? 'border-danger/40 bg-danger/10'
            : 'border-brand/40 bg-brand-soft';

    return (
        <div
            role={variant === 'error' ? 'alert' : 'status'}
            className={`rounded-lg border px-3 py-2.5 text-sm text-fg ${styles}`}
        >
            {children}
        </div>
    );
}