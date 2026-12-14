import type { ReactNode } from 'react';

interface FullScreenMessageProps {
    title?: string;
    busy?: boolean;
    action?: ReactNode;
    children: ReactNode;
}

export default function FullScreenMessage({
    title,
    busy = false,
    action,
    children,
}: FullScreenMessageProps) {
    return (
        <div
            role={busy ? 'status' : 'alert'}
            aria-busy={busy || undefined}
            className="flex min-h-dvh flex-col items-center justify-center gap-4 px-4 text-center"
        >
            {title ? <h1 className="text-xl font-bold">{title}</h1> : null}

            <p className="text-muted">{children}</p>
            
            {action}
        </div>
    );
}