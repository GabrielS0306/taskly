import { useRef, useState, type FormEvent } from 'react';
import { Link, useLocation } from 'react-router';
import { login } from '../api/auth';
import { ApiError } from '../api/client';
import Alert from '../components/Alert';
import AuthLayout from '../components/AuthLayout';
import Button from '../components/Button';
import TextField from '../components/TextField';
import { useAuth } from '../auth/useAuth';
import {
    normalizeEmail,
    validateEmail,
    validateLoginPassword,
} from '../lib/validation';

interface FieldErrors {
    email?: string;
    password?: string;
}

function validate(email: string, password: string): FieldErrors {
    const errors: FieldErrors = {};
    const emailError = validateEmail(email);
    const passwordError = validateLoginPassword(password);

    if (emailError) errors.email = emailError;
    if (passwordError) errors.password = passwordError;

    return errors;
}

function loginErrorMessage(error: unknown): string {
    if (error instanceof ApiError) {
        if (error.status === 401) return 'E-mail ou senha incorretos.';
        if (error.status === 400) return 'Confira os dados informados.';

        return error.messages[0] ?? 'Algo deu errado. Tente novamente.';
    }

    return 'Algo deu errado. Tente novamente.';
}

export default function LoginPage() {
    const location = useLocation();
    const { signIn, sessionExpired } = useAuth();
    const notice =
        (location.state as { notice?: string } | null)?.notice ??
        (sessionExpired ? 'Sua sessão expirou. Entre novamente.' : undefined);

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [errors, setErrors] = useState<FieldErrors>({});
    const [submitted, setSubmitted] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [formError, setFormError] = useState<string | null>(null);

    const emailRef = useRef<HTMLInputElement>(null);
    const passwordRef = useRef<HTMLInputElement>(null);

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        if (submitting) return;

        setSubmitted(true);
        setFormError(null);

        const found = validate(email, password);

        setErrors(found);

        if (found.email) {
            emailRef.current?.focus();

            return;
        }

        if (found.password) {
            passwordRef.current?.focus();

            return;
        }

        setSubmitting(true);

        try {
            const result = await login({
                email: normalizeEmail(email),
                password,
            });

            const stored = await signIn(result.accessToken);

            if (!stored) {
                setFormError(
                    'Não foi possível guardar a sessão neste navegador. Verifique se o armazenamento está liberado.',
                );
            }
            // Em caso de sucesso, o GuestRoute leva a pessoa para a página de destino.
        } catch (error) {
            if (error instanceof ApiError && error.status === 401) {
                setPassword('');

                passwordRef.current?.focus();
            }

            setFormError(loginErrorMessage(error));
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <AuthLayout
            title="Entrar"
            subtitle="Acesse sua conta para continuar."
            footer={
                <>
                    Ainda não tem conta?{' '}
                    <Link
                        to="/register"
                        className="font-medium text-brand underline"
                    >
                        Criar conta
                    </Link>
                </>
            }
        >
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
                {notice ? <Alert variant="info">{notice}</Alert> : null}
                {formError ? <Alert>{formError}</Alert> : null}

                <TextField
                    ref={emailRef}
                    label="E-mail"
                    name="email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    value={email}
                    error={errors.email}
                    onChange={(event) => {
                        setEmail(event.target.value);

                        if (submitted) {
                            setErrors(validate(event.target.value, password));
                        }
                    }}
                />

                <TextField
                    ref={passwordRef}
                    label="Senha"
                    name="password"
                    type="password"
                    autoComplete="current-password"
                    value={password}
                    error={errors.password}
                    onChange={(event) => {
                        setPassword(event.target.value);

                        if (submitted) {
                            setErrors(validate(email, event.target.value));
                        }
                    }}
                />

                <Button
                    type="submit"
                    loading={submitting}
                    loadingText="Entrando..."
                >
                    Entrar
                </Button>
            </form>
        </AuthLayout>
    );
}