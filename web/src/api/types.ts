export interface UserSummary {
    id: string;
    name: string;
    email: string;
}

export interface User extends UserSummary {
    createdAt: string;
}

export interface LoginInput {
    email: string;
    password: string;
    }

export interface RegisterInput {
    name: string;
    email: string;
    password: string;
}

export interface UpdateProfileInput {
    name?: string;
    email?: string;
    currentPassword?: string;
}

export interface ChangePasswordInput {
    currentPassword: string;
    newPassword: string;
}

export interface LoginResponse {
    accessToken: string;
    user: UserSummary;
}

export interface TokenResponse {
    accessToken: string;
}

export type ProjectStatus = 'PLANNED' | 'IN_PROGRESS' | 'COMPLETED';
export type Priority = 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT';

export interface DashboardSummary {
    projects: {
        total: number;
        planned: number;
        inProgress: number;
        completed: number;
    };
    tasks: {
        total: number;
        completed: number;
        pending: number;
    };
    progress: number;
}

export type ProductivityPeriod = 'week' | 'year';

export interface ProductivityPoint {
    date: string;
    completed: number;
}

export interface Productivity {
    period: ProductivityPeriod;
    timezone: string;
    from: string;
    to: string;
    total: number;
    previousTotal: number;
    changePercent: number | null;
    points: ProductivityPoint[];
}

export interface Milestone {
    id: string;
    title: string;
    dueDate: string;
    projectId: string;
    projectName: string;
    progress: number;
    overdue: boolean;
}

export type DueFilter = 'overdue' | 'today' | 'week';

export interface DueTask {
    id: string;
    title: string;
    done: boolean;
    priority: Priority;
    dueDate: string | null;
    createdAt: string;
    completedAt: string | null;
    stageId: string;
    stageTitle: string;
    projectId: string;
    projectName: string;
}