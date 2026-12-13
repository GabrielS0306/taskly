import { request } from './client';
import type {
    ChangePasswordInput,
    LoginInput,
    LoginResponse,
    RegisterInput,
    TokenResponse,
    UpdateProfileInput,
    User,
} from './types';

export function register(input: RegisterInput) {
    return request<User>('/auth/register', {
        method: 'POST',
        body: input,
        authenticated: false,
    });
}

export function login(input: LoginInput) {
    return request<LoginResponse>('/auth/login', {
        method: 'POST',
        body: input,
        authenticated: false,
    });
}

export function getMe() {
    return request<User>('/auth/me');
}

export function updateProfile(input: UpdateProfileInput) {
    return request<User>('/auth/me', { method: 'PATCH', body: input });
}

export function changePassword(input: ChangePasswordInput) {
    return request<TokenResponse>('/auth/password', {
        method: 'PATCH',
        body: input,
    });
}