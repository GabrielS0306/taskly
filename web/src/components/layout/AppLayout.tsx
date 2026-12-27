import { useEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router';
import ThemeToggle from '../ThemeToggle';
import AccountMenu from './AccountMenu';
import BottomNav from './BottomNav';
import Brand from './Brand';
import Sidebar from './Sidebar';

export default function AppLayout() {
    const { pathname } = useLocation();
    const mainRef = useRef<HTMLElement>(null);
    const previousPath = useRef(pathname);

    // Numa SPA o navegador não recarrega a página: levamos o foco para o
    // conteúdo quando a rota muda, para leitores de tela perceberem a troca.
    useEffect(() => {
        if (previousPath.current !== pathname) {
            previousPath.current = pathname;
            mainRef.current?.focus();
        }
    }, [pathname]);

    return (
        <div className="min-h-dvh">
            <a
                href="#conteudo"
                onClick={(event) => {
                event.preventDefault();
                mainRef.current?.focus();
                }}
                className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-brand focus:px-4 focus:py-2 focus:text-brand-fg"
            >
                Pular para o conteúdo
            </a>

            <Sidebar />

            <div className="lg:pl-64">
                <header className="sticky top-0 z-20 flex h-[calc(4rem+env(safe-area-inset-top))] items-center justify-between gap-3 border-b border-line bg-surface px-4 pt-[env(safe-area-inset-top)] lg:justify-end lg:px-8">
                    <div className="lg:hidden">
                        <Brand />
                    </div>

                    <div className="flex items-center gap-3">
                        <ThemeToggle />
                        <AccountMenu />
                    </div>
                </header>

                <main
                    id="conteudo"
                    ref={mainRef}
                    tabIndex={-1}
                    className="mx-auto w-full max-w-6xl px-4 py-6 pb-[calc(5.5rem+env(safe-area-inset-bottom))] outline-hidden lg:px-8 lg:pb-8"
                >
                    <Outlet />
                </main>
            </div>

            <BottomNav />
        </div>
    );
}