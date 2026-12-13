import ThemeToggle from '../components/ThemeToggle';

const swatches = [
  ['bg-app', 'app'],
  ['bg-surface', 'surface'],
  ['bg-brand', 'brand'],
  ['bg-brand-soft', 'brand-soft'],
  ['bg-success', 'success'],
  ['bg-warning', 'warning'],
  ['bg-danger', 'danger'],
] as const;

export default function HomePage() {
  return (
    <main className="mx-auto max-w-2xl space-y-6 p-8">
      <header className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Taskly</h1>
        <ThemeToggle />
      </header>

      <section className="rounded-2xl border border-line bg-surface p-6">
        <p className="font-semibold">Paleta do tema</p>
        <p className="mb-4 text-sm text-muted">
          Troque o tema e confira as cores.
        </p>
        <div className="flex flex-wrap gap-3">
          {swatches.map(([cls, name]) => (
            <div key={name} className="text-center text-xs text-muted">
              <div className={`${cls} h-12 w-12 rounded-xl border border-line`} />
              {name}
            </div>
          ))}
        </div>
        <button
          type="button"
          className="mt-6 rounded-lg bg-brand px-4 py-2 font-medium text-brand-fg"
        >
          Botão principal
        </button>
      </section>
    </main>
  );
}