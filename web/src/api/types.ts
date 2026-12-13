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