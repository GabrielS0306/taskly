import { getSummary } from '../api/dashboard';
import { getMilestones } from '../api/milestones';
import { useAuth } from '../auth/useAuth';
import EmptySummary from '../components/dashboard/EmptySummary';
import MilestonesCard from '../components/dashboard/MilestonesCard';
import ProductivityCard from '../components/dashboard/ProductivityCard';
import SummaryCards from '../components/dashboard/SummaryCards';
import SummarySkeleton from '../components/dashboard/SummarySkeleton';
import TasksCard from '../components/dashboard/TasksCard';
import ErrorNotice from '../components/ErrorNotice';
import { useDueTasks } from '../hooks/useDueTasks';
import { useFetch } from '../hooks/useFetch';
import { usePageTitle } from '../hooks/usePageTitle';
import { useProductivity } from '../hooks/useProductivity';
import { todayKey } from '../lib/datetime';
import { formatLongDate } from '../lib/format';
import { firstName, greetingFor } from '../lib/greeting';

const fetchSummary = (signal: AbortSignal) => getSummary(signal);
const fetchMilestones = (signal: AbortSignal) => getMilestones(5, signal);

export default function DashboardPage() {
  usePageTitle('Dashboard');

  const { user } = useAuth();
  const summary = useFetch(fetchSummary);
  const productivity = useProductivity();
  const milestones = useFetch(fetchMilestones);
  const dueTasks = useDueTasks();

  const now = new Date();
  const today = todayKey(now);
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

      <div className="grid gap-6 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <ProductivityCard
            period={productivity.period}
            onPeriodChange={productivity.setPeriod}
            state={productivity.state}
          />
        </div>
        <MilestonesCard state={milestones} today={today} />
      </div>

      <TasksCard
        filter={dueTasks.filter}
        onFilterChange={dueTasks.setFilter}
        states={dueTasks.states}
        today={today}
      />
    </div>
  );
}