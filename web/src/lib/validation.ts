const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function normalizeEmail(value: string): string {
    return value.trim().toLowerCase();
}

export function validateName(value: string): string | null {
    const name = value.trim();

    if (!name) return 'Informe seu nome.';
    if (name.length > 100) return 'O nome pode ter no máximo 100 caracteres.';

    return null;
}

export function validateEmail(value: string): string | null {
    const email = normalizeEmail(value);

    if (!email) return 'Informe seu e-mail.';
    if (email.length > 254) return 'O e-mail pode ter no máximo 254 caracteres.';
    if (!EMAIL_PATTERN.test(email)) return 'Informe um e-mail válido.';

    return null;
}

export function validateNewPassword(value: string): string | null {
    if (!value) return 'Crie uma senha.';
    if (value.length < 8) return 'A senha deve ter pelo menos 8 caracteres.';
    if (value.length > 64) return 'A senha pode ter no máximo 64 caracteres.';

    return null;
}

export function validateLoginPassword(value: string): string | null {
    if (!value) return 'Informe sua senha.';
    if (value.length > 64) return 'A senha pode ter no máximo 64 caracteres.';
    
    return null;
}