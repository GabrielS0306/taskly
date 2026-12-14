import { useId, type ComponentPropsWithRef } from 'react';

interface TextFieldProps extends Omit<ComponentPropsWithRef<'input'>, 'id'> {
    label: string;
    error?: string | null;
    hint?: string;
}

export default function TextField({
    label,
    error,
    hint,
    className = '',
    ...props
}: TextFieldProps) {
    const id = useId();
    const errorId = `${id}-error`;
    const hintId = `${id}-hint`;
    const describedBy = error ? errorId : hint ? hintId : undefined;

    return (
        <div className="space-y-1.5">
            <label htmlFor={id} className="block text-sm font-medium">
                {label}
            </label>

            <input
                {...props}
                id={id}
                aria-invalid={error ? true : undefined}
                aria-describedby={describedBy}
                className={`w-full rounded-lg border bg-app px-3 py-2.5 text-fg outline-hidden transition-colors placeholder:text-muted focus:border-brand focus:ring-2 focus:ring-brand/30 ${
                error ? 'border-danger' : 'border-line'
                } ${className}`}
            />
            {error ? (
                <p id={errorId} className="text-sm text-danger">
                    {error}
                </p>
            ) : hint ? (
                <p id={hintId} className="text-sm text-muted">
                    {hint}
                </p>
            ) : null}
        </div>
    );
}