import type { ComponentType } from 'react';
import { DashboardIcon, FolderIcon } from '../icons';

export interface NavItem {
    to: string;
    label: string;
    end?: boolean;
    icon: ComponentType<{ className?: string }>;
}

export const navItems: NavItem[] = [
    { to: '/', label: 'Dashboard', end: true, icon: DashboardIcon },
    { to: '/projects', label: 'Projetos', icon: FolderIcon },
];