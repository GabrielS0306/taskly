import { useState } from 'react';
import { applyTheme, getInitialTheme, type Theme } from '../lib/theme';

export default function ThemeToggle() {
    const [theme, setTheme] = useState<Theme>(getInitialTheme);

    function toggle() {
        const next: Theme = theme === 'dark' ? 'light' : 'dark';
        setTheme(next);
        applyTheme(next);
    }

    return (
        <button
            type="button"
            onClick={toggle}
            aria-label={
                theme === 'dark' ? 'Ativar tema claro' : 'Ativar tema escuro'
            }
            className="rounded-lg border border-line bg-surface px-3 py-2 text-sm font-medium text-fg transition-colors hover:bg-brand-soft"
        >
            {theme === 'dark' ? 'Tema claro' : 'Tema escuro'}
        </button>
    );
}