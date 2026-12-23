import { getSummary } from '../api/dashboard';
import { useAuth } from '../auth/useAuth';
import EmptySummary from '../components/dashboard/EmptySummary';
import ProductivityCard from '../components/dashboard/ProductivityCard';
import SummaryCards from '../components/dashboard/SummaryCards';
import SummarySkeleton from '../components/dashboard/SummarySkeleton';
import ErrorNotice from '../components/ErrorNotice';
import { useFetch } from '../hooks/useFetch';
import { usePageTitle } from '../hooks/usePageTitle';
import { useProductivity } from '../hooks/useProductivity';
import { formatLongDate } from '../lib/format';
import { firstName, greetingFor } from '../lib/greeting';

const fetchSummary = (signal: AbortSignal) => getSummary(signal);

export default function DashboardPage() {
  usePageTitle('Dashboard');

  const { user } = useAuth();
  const summary = useFetch(fetchSummary);
  const productivity = useProductivity();

  const now = new Date();
  const name = user ? firstName(user.name) : '';
  const data = summary.data;
  const isEmpty =
    data !== null && data.projects.total === 0 && data.tasks.total === 0;

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold">
          {greetingFor(now.getHours())}
          {name ? `, ${name}` : ''}!
        </h1>
        <p className="mt-1 text-muted first-letter:uppercase">
          {formatLongDate(now)}
        </p>
      </header>

      <section aria-labelledby="resumo-titulo" aria-busy={summary.refreshing}>
        <h2 id="resumo-titulo" className="sr-only">
          Resumo
        </h2>

        {summary.error ? (
          <div className="mb-4">
            <ErrorNotice message={summary.error} onRetry={summary.reload} />
          </div>
        ) : null}

        {data ? (
          isEmpty ? (
            <EmptySummary />
          ) : (
            <SummaryCards summary={data} />
          )
        ) : summary.status === 'loading' ? (
          <SummarySkeleton />
        ) : null}
      </section>

      <ProductivityCard
        period={productivity.period}
        onPeriodChange={productivity.setPeriod}
        state={productivity.state}
      />
    </div>
  );
}