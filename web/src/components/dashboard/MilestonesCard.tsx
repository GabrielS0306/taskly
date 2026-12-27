import type { Milestone } from '../../api/types';
import type { FetchState } from '../../hooks/useFetch';
import { dateKeyOf, daysBetween, relativeDayLabel } from '../../lib/calendar';
import { formatShortDate } from '../../lib/format';
import ErrorNotice from '../ErrorNotice';
import { AlertIcon } from '../icons';
import ProgressBar from './ProgressBar';

interface MilestonesCardProps {
    state: FetchState<Milestone[]>;
    today: string;
}

function MilestoneItem({
    milestone,
    today,
}: {
    milestone: Milestone;
    today: string;
}) {
    const dueKey = dateKeyOf(milestone.dueDate);
    const overdue = daysBetween(today, dueKey) < 0;
    const relative = relativeDayLabel(dueKey, today);

    return (
        <li className="py-3 first:pt-0 last:pb-0">
            <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                    <p className="break-words font-medium">{milestone.title}</p>

                    <p className="break-words text-sm text-muted">
                        {milestone.projectName}
                    </p>
                </div>

                <div className="shrink-0 text-right text-sm">
                    <p className="font-medium">{formatShortDate(dueKey)}</p>

                    <p className="text-muted">
                        {overdue ? (
                            <span className="inline-flex items-center gap-1">
                                <span aria-hidden="true" className="text-danger">
                                    <AlertIcon />
                                </span>
                                
                                Atrasado, {relative}
                            </span>
                        ) : (
                            relative
                        )}
                    </p>
                </div>
            </div>

            <div className="mt-2 flex items-center gap-3">
                <div className="flex-1">
                    <ProgressBar
                        value={milestone.progress}
                        label={`Progresso de ${milestone.title}`}
                        valueSuffix="das tarefas concluídas"
                    />
                </div>

                <span className="w-10 text-right text-xs tabular-nums text-muted">
                    {milestone.progress}%
                </span>
            </div>
        </li>
    );
}

export default function MilestonesCard({ state, today }: MilestonesCardProps) {
    const items = state.data;

    return (
        <section
            aria-labelledby="marcos-titulo"
            aria-busy={state.refreshing}
            className="rounded-2xl border border-line bg-surface p-4 sm:p-6"
        >
            <h2 id="marcos-titulo" className="text-lg font-semibold">
                Próximos marcos
            </h2>

            <div className="mt-4">
                {state.error ? (
                    <div className="mb-4">
                        <ErrorNotice message={state.error} onRetry={state.reload} />
                    </div>
                ) : null}

                {items ? (
                    items.length === 0 ? (
                        <p className="rounded-xl border border-dashed border-line p-4 text-center text-sm text-muted">
                            Nenhum marco com prazo. Defina datas nas etapas dos seus projetos.
                        </p>
                    ) : (
                        <ul className="divide-y divide-line">
                            {items.map((milestone) => (
                                <MilestoneItem
                                    key={milestone.id}
                                    milestone={milestone}
                                    today={today}
                                />
                            ))}
                        </ul>
                    )
                ) : state.status === 'loading' ? (
                    <div
                        role="status"
                        aria-busy="true"
                        className="h-48 animate-pulse rounded-xl bg-app motion-reduce:animate-none"
                    >
                        <span className="sr-only">Carregando os marcos...</span>
                    </div>
                ) : null}
            </div>
        </section>
    );
}