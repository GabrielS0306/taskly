import { useEffect, useId, useRef, useState } from 'react';
import { useAuth } from '../../auth/useAuth';

export default function AccountMenu() {
    const { user, signOut } = useAuth();
    const [open, setOpen] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);
    const buttonRef = useRef<HTMLButtonElement>(null);
    const panelId = useId();

    useEffect(() => {
        if (!open) return;

        function handlePointerDown(event: PointerEvent) {
            if (!containerRef.current?.contains(event.target as Node)) {
                setOpen(false);
            }
        }

        function handleKeyDown(event: KeyboardEvent) {
            if (event.key === 'Escape') {
                setOpen(false);

                buttonRef.current?.focus();
            }
        }

        document.addEventListener('pointerdown', handlePointerDown);
        document.addEventListener('keydown', handleKeyDown);

        return () => {
            document.removeEventListener('pointerdown', handlePointerDown);
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, [open]);

    if (!user) return null;

    const initial = Array.from(user.name.trim())[0]?.toUpperCase() ?? '?';

    return (
        <div
            ref={containerRef}
            className="relative"
            onBlur={(event) => {
                const next = event.relatedTarget;
                if (next instanceof Node && !event.currentTarget.contains(next)) {
                setOpen(false);
                }
            }}
        >
            <button
                ref={buttonRef}
                type="button"
                aria-expanded={open}
                aria-controls={panelId}
                aria-label={`Conta de ${user.name}`}
                onClick={() => setOpen((current) => !current)}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-brand font-semibold text-brand-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
                <span aria-hidden="true">{initial}</span>
            </button>

            {open ? (
                <div
                    id={panelId}
                    className="absolute right-0 top-full z-40 mt-2 w-72 max-w-[calc(100vw-2rem)] rounded-xl border border-line bg-surface p-4 shadow-lg"
                >
                    <p className="truncate font-semibold">{user.name}</p>
                    <p className="truncate text-sm text-muted">{user.email}</p>

                    <button
                        type="button"
                        onClick={signOut}
                        className="mt-4 w-full rounded-lg border border-line px-3 py-2 text-sm font-medium transition-colors hover:bg-brand-soft"
                    >
                        Sair
                    </button>
                </div>
            ) : null}
        </div>
    );
}