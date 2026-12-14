import type { ReactNode } from 'react';
import ThemeToggle from './ThemeToggle';

interface AuthLayoutProps {
    title: string;
    subtitle?: string;
    footer?: ReactNode;
    children: ReactNode;
}

export default function AuthLayout({
    title,
    subtitle,
    footer,
    children,
}: AuthLayoutProps) {
    return (
        <div className="relative flex min-h-dvh flex-col items-center justify-center px-4 py-10">
            <div className="absolute right-4 top-4">
                <ThemeToggle />
            </div>

            <div className="w-full max-w-md">
                <p className="mb-6 text-center text-2xl font-bold text-brand">
                    Taskly
                </p>

                <main className="rounded-2xl border border-line bg-surface p-6 shadow-sm sm:p-8">
                    <h1 className="text-xl font-bold">{title}</h1>

                    {subtitle ? (
                        <p className="mt-1 text-sm text-muted">{subtitle}</p>
                    ) : null}

                    <div className="mt-6">{children}</div>
                </main>

                {footer ? (
                    <p className="mt-6 text-center text-sm text-muted">{footer}</p>
                ) : null}
            </div>
        </div>
    );
}