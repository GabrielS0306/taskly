import { useRef, useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router';
import { register } from '../api/auth';
import { ApiError } from '../api/client';
import Alert from '../components/Alert';
import AuthLayout from '../components/AuthLayout';
import Button from '../components/Button';
import TextField from '../components/TextField';
import {
    normalizeEmail,
    validateEmail,
    validateName,
    validateNewPassword,
} from '../lib/validation';

interface FieldErrors {
    name?: string;
    email?: string;
    password?: string;
}

function validate(name: string, email: string, password: string): FieldErrors {
    const errors: FieldErrors = {};
    const nameError = validateName(name);
    const emailError = validateEmail(email);
    const passwordError = validateNewPassword(password);

    if (nameError) errors.name = nameError;
    if (emailError) errors.email = emailError;
    if (passwordError) errors.password = passwordError;

    return errors;
}

function registerErrorMessage(error: unknown): string {
    if (error instanceof ApiError) {
        if (error.status === 400) return 'Confira os dados informados.';

        return error.messages[0] ?? 'Algo deu errado. Tente novamente.';
    }

    return 'Algo deu errado. Tente novamente.';
}

export default function RegisterPage() {
    const navigate = useNavigate();

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [errors, setErrors] = useState<FieldErrors>({});
    const [submitted, setSubmitted] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [formError, setFormError] = useState<string | null>(null);

    const nameRef = useRef<HTMLInputElement>(null);
    const emailRef = useRef<HTMLInputElement>(null);
    const passwordRef = useRef<HTMLInputElement>(null);

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        if (submitting) return;

        setSubmitted(true);
        setFormError(null);

        const found = validate(name, email, password);

        setErrors(found);

        if (found.name) {
            nameRef.current?.focus();

            return;
        }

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
            await register({
                name: name.trim(),
                email: normalizeEmail(email),
                password,
            });

            navigate('/login', {
                replace: true,
                state: { notice: 'Conta criada! Entre para continuar.' },
            });
        } catch (error) {
            if (error instanceof ApiError && error.status === 409) {
                setErrors({ email: 'Este e-mail já está cadastrado.' });

                emailRef.current?.focus();
            } else {
                setFormError(registerErrorMessage(error));
            }
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <AuthLayout
            title="Criar conta"
            subtitle="Comece a organizar seus projetos e tarefas."
            footer={
                <>
                    Já tem conta?{' '}

                    <Link to="/login" className="font-medium text-brand underline">
                        Entrar
                    </Link>
                </>
            }
        >

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
            {formError ? <Alert>{formError}</Alert> : null}

            <TextField
                ref={nameRef}
                label="Nome"
                name="name"
                autoComplete="name"
                value={name}
                error={errors.name}
                onChange={(event) => {
                    setName(event.target.value);

                    if (submitted) {
                        setErrors(validate(event.target.value, email, password));
                    }
                }}
            />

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
                        setErrors(validate(name, event.target.value, password));
                    }
                }}
            />

            <TextField
                ref={passwordRef}
                label="Senha"
                name="password"
                type="password"
                autoComplete="new-password"
                hint="Use de 8 a 64 caracteres."
                value={password}
                error={errors.password}
                onChange={(event) => {
                    setPassword(event.target.value);

                    if (submitted) {
                        setErrors(validate(name, email, event.target.value));
                    }
                }}
            />

            <Button
                type="submit"
                loading={submitting}
                loadingText="Criando conta..."
            >
                Criar conta
            </Button>
        </form>
        
        </AuthLayout>
    );
}