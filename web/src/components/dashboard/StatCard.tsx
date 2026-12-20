import type { ComponentType, ReactNode } from 'react';

interface StatCardProps {
    label: string;
    value: string;
    detail?: string;
    icon: ComponentType<{ className?: string }>;
    children?: ReactNode;
}

export default function StatCard({
    label,
    value,
    detail,
    icon: Icon,
    children,
}: StatCardProps) {
    return (
        <div className="rounded-2xl border border-line bg-surface p-4 sm:p-5">
            <dt className="flex items-center justify-between gap-2 text-sm font-medium text-muted">
                <span>{label}</span>

                <span
                    aria-hidden="true"
                    className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand sm:flex"
                >
                    <Icon />
                </span>
            </dt>
            <dd className="mt-3">
                <span className="block break-words text-2xl font-bold tabular-nums text-fg sm:text-3xl">
                    {value}
                </span>

                {detail ? (
                    <span className="mt-1 block text-sm text-muted">{detail}</span>
                ) : null}
                
                {children ? <div className="mt-3">{children}</div> : null}
            </dd>
        </div>
    );
}