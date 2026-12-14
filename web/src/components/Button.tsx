import type { ComponentPropsWithRef } from 'react';

interface ButtonProps extends ComponentPropsWithRef<'button'> {
    loading?: boolean;
    loadingText?: string;
}

export default function Button({
    loading = false,
    loadingText = 'Aguarde...',
    children,
    disabled,
    className = '',
    ...props
}: ButtonProps) {
    return (
        <button
            {...props}
            disabled={disabled || loading}
            aria-busy={loading || undefined}
            className={`inline-flex w-full items-center justify-center rounded-lg bg-brand px-4 py-2.5 font-semibold text-brand-fg transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:cursor-not-allowed disabled:opacity-60 ${className}`}
        >
            {loading ? loadingText : children}
        </button>
    );
}