import type { DueFilter, DueTask } from '../../api/types';
import type { FetchState } from '../../hooks/useFetch';
import { dateKeyOf, relativeDayLabel } from '../../lib/calendar';
import { formatShortDate, pluralize } from '../../lib/format';
import ErrorNotice from '../ErrorNotice';
import SegmentedControl from '../SegmentedControl';
import PriorityBadge from './PriorityBadge';

const MAX_VISIBLE = 8;

const filters: DueFilter[] = ['overdue', 'today', 'week'];

const baseLabels: Record<DueFilter, string> = {
    overdue: 'Atrasadas',
    today: 'Hoje',
    week: 'Semana',
};

const emptyMessages: Record<DueFilter, string> = {
    overdue: 'Nenhuma tarefa atrasada. Tudo em dia!',
    today: 'Nada com prazo para hoje.',
    week: 'Nada com prazo nos próximos 7 dias.',
};

interface TasksCardProps {
    filter: DueFilter;
    onFilterChange: (filter: DueFilter) => void;
    states: Record<DueFilter, FetchState<DueTask[]>>;
    today: string;
}

function TaskItem({ task, today }: { task: DueTask; today: string }) {
    const dueKey = task.dueDate ? dateKeyOf(task.dueDate) : null;

    return (
        <li className="flex flex-col gap-2 py-3 first:pt-0 last:pb-0 sm:flex-row sm:items-start sm:justify-between">
            <div className="min-w-0">
                <p className="break-words font-medium">{task.title}</p>

                <p className="break-words text-sm text-muted">
                    {task.projectName} · {task.stageTitle}
                </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 text-sm sm:shrink-0 sm:flex-col sm:items-end sm:gap-1">
                <PriorityBadge priority={task.priority} />

                {dueKey ? (
                    <p className="text-muted">
                        {formatShortDate(dueKey)}, {relativeDayLabel(dueKey, today)}
                    </p>
                ) : null}
            </div>
        </li>
    );
}

export default function TasksCard({
    filter,
    onFilterChange,
    states,
    today,
}: TasksCardProps) {
    const state = states[filter];
    const tasks = state.data;

    const options = filters.map((value) => {
        const count = states[value].data?.length;

        return {
        value,
            label:
                count === undefined
                ? baseLabels[value]
                : `${baseLabels[value]} (${count})`,
        };
    });

    return (
        <section
            aria-labelledby="tarefas-titulo"
            aria-busy={state.refreshing}
            className="rounded-2xl border border-line bg-surface p-4 sm:p-6"
        >
            <div className="flex flex-wrap items-start justify-between gap-3">
                <h2 id="tarefas-titulo" className="text-lg font-semibold">
                    Tarefas
                </h2>

                <SegmentedControl
                    legend="Prazo das tarefas"
                    options={options}
                    value={filter}
                    onChange={onFilterChange}
                />
            </div>

            <div className="mt-4">
                {state.error ? (
                    <div className="mb-4">
                        <ErrorNotice message={state.error} onRetry={state.reload} />
                    </div>
                ) : null}

                {tasks ? (
                    tasks.length === 0 ? (
                        <p className="rounded-xl border border-dashed border-line p-4 text-center text-sm text-muted">
                            {emptyMessages[filter]}
                        </p>
                    ) : (
                        <>
                            <ul className="divide-y divide-line">
                                {tasks.slice(0, MAX_VISIBLE).map((task) => (
                                    <TaskItem key={task.id} task={task} today={today} />
                                ))}
                            </ul>

                            {tasks.length > MAX_VISIBLE ? (
                                <p className="mt-3 text-sm text-muted">
                                    Mostrando {MAX_VISIBLE} de{' '}

                                    {pluralize(tasks.length, 'tarefa', 'tarefas')}
                                </p>
                            ) : null}
                        </>
                    )
                ) : state.status === 'loading' ? (
                    <div
                        role="status"
                        aria-busy="true"
                        className="h-48 animate-pulse rounded-xl bg-app motion-reduce:animate-none"
                    >
                        <span className="sr-only">Carregando as tarefas...</span>
                    </div>
                ) : null}
            </div>
        </section>
    );
}