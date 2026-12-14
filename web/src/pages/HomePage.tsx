import { useAuth } from '../auth/useAuth';
import ThemeToggle from '../components/ThemeToggle';

const dateFormat = new Intl.DateTimeFormat('pt-BR', { dateStyle: 'long' });

export default function HomePage() {
  const { user, signOut } = useAuth();

  if (!user) return null;

  return (
    <main className="mx-auto max-w-2xl space-y-6 p-8">
      <header className="flex items-center justify-between gap-4">
        <h1 className="text-2xl font-bold">Taskly</h1>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <button
            type="button"
            onClick={signOut}
            className="rounded-lg border border-line bg-surface px-3 py-2 text-sm font-medium text-fg transition-colors hover:bg-brand-soft"
          >
            Sair
          </button>
        </div>
      </header>

      <section className="rounded-2xl border border-line bg-surface p-6">
        <h2 className="text-lg font-semibold">Olá, {user.name}!</h2>
        <dl className="mt-4 space-y-3 text-sm">
          <div>
            <dt className="text-muted">E-mail</dt>
            <dd>{user.email}</dd>
          </div>
          <div>
            <dt className="text-muted">Membro desde</dt>
            <dd>{dateFormat.format(new Date(user.createdAt))}</dd>
          </div>
        </dl>
        <p className="mt-6 text-sm text-muted">
          Esta página é provisória e será substituída pelo dashboard.
        </p>
      </section>
    </main>
  );
}