import { NavLink } from 'react-router';
import Brand from './Brand';
import { navItems } from './navigation';

export default function Sidebar() {
    return (
        <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r border-line bg-surface lg:flex">
            <div className="flex h-16 items-center px-6">
                <Brand />
            </div>

            <nav aria-label="Principal" className="flex-1 px-3 py-2">
                <ul className="space-y-1">
                    {navItems.map(({ to, label, end, icon: Icon }) => (
                        <li key={to}>
                            <NavLink
                                to={to}
                                end={end}
                                className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-muted transition-colors hover:bg-brand-soft hover:text-fg aria-[current=page]:bg-brand-soft aria-[current=page]:font-semibold aria-[current=page]:text-fg"
                            >
                                <Icon />

                                {label}
                            </NavLink>
                        </li>
                    ))}
                </ul>
            </nav>
        </aside>
    );
}