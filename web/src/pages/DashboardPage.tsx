import { usePageTitle } from '../hooks/usePageTitle';

export default function DashboardPage() {
  usePageTitle('Dashboard');

  return (
    <>
      <h1 className="text-2xl font-bold">Dashboard</h1>
      <p className="mt-2 text-muted">
        Os números e gráficos entram nas próximas fases.
      </p>
    </>
  );
}