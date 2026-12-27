import { NavLink } from 'react-router';
import { navItems } from './navigation';

export default function BottomNav() {
    return (
        <nav
            aria-label="Principal"
            className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-surface pb-[env(safe-area-inset-bottom)] lg:hidden"
        >
            <ul className="flex">
                {navItems.map(({ to, label, end, icon: Icon }) => (
                    <li key={to} className="flex-1">
                        <NavLink
                            to={to}
                            end={end}
                            className="flex min-h-14 flex-col items-center justify-center gap-1 px-2 text-xs font-medium text-muted transition-colors aria-[current=page]:font-semibold aria-[current=page]:text-brand"
                        >
                            <Icon />

                            {label}
                        </NavLink>
                    </li>
                ))}
            </ul>
        </nav>
    );
}