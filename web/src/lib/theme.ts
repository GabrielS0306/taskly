const THEME_KEY = 'taskly.theme';

export type Theme = 'light' | 'dark';

export function getInitialTheme(): Theme {
    try {
        const saved = localStorage.getItem(THEME_KEY);

        if (saved === 'light' || saved === 'dark') {
            return saved;
        }
    } catch {
        // armazenamento bloqueado: segue a preferência do sistema
    }
    return window.matchMedia('(prefers-color-scheme: dark)').matches
        ? 'dark'
        : 'light';
}

export function applyTheme(theme: Theme): void {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    
    try {
        localStorage.setItem(THEME_KEY, theme);
    } catch {
        // sem persistência, mas o tema continua valendo nesta sessão
    }
}