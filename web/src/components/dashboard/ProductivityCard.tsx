import type { Productivity, ProductivityPeriod } from '../../api/types';
import type { FetchState } from '../../hooks/useFetch';
import { formatNumber, formatPeriodTitle } from '../../lib/format';
import ErrorNotice from '../ErrorNotice';
import BarChart from './BarChart';
import ChangeIndicator from './ChangeIndicator';
import PeriodToggle from './PeriodToggle';

interface ProductivityCardProps {
    period: ProductivityPeriod;
    onPeriodChange: (period: ProductivityPeriod) => void;
    state: FetchState<Productivity>;
}

export default function ProductivityCard({
    period,
    onPeriodChange,
    state,
}: ProductivityCardProps) {
    const data = state.data;
    const title = data ? formatPeriodTitle(data.period, data.from, data.to) : '';
    const highlight = data
        ? data.period === 'week'
        ? data.to
        : `${data.to.slice(0, 7)}-01`
    : '';

    return (
        <section
            aria-labelledby="produtividade-titulo"
            aria-busy={state.refreshing}
            className="rounded-2xl border border-line bg-surface p-4 sm:p-6"
        >
            <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                    <h2 id="produtividade-titulo" className="text-lg font-semibold">
                        Sua produtividade
                    </h2>

                    {data ? <p className="text-sm text-muted">{title}</p> : null}
                </div>

                <PeriodToggle value={period} onChange={onPeriodChange} />
            </div>

            <div className="mt-4">
                {state.error ? (
                    <div className="mb-4">
                        <ErrorNotice message={state.error} onRetry={state.reload} />
                    </div>
                ) : null}

                {data ? (
                    <>
                        <div className="h-16">
                            <p>
                                <span className="text-3xl font-bold tabular-nums">
                                    {formatNumber(data.total)}
                                </span>{' '}

                                <span className="text-muted">
                                    {data.total === 1
                                        ? 'tarefa concluída'
                                        : 'tarefas concluídas'}
                                </span>
                            </p>

                            <ChangeIndicator
                                changePercent={data.changePercent}
                                period={data.period}
                            />
                        </div>

                        {data.total === 0 ? (
                            <div className="mt-4 flex h-60 items-center justify-center rounded-xl border border-dashed border-line px-4 text-center text-sm text-muted">
                                Nenhuma tarefa concluída neste período
                            </div>
                        ) : (
                            <div className="mt-4">
                                <BarChart
                                    points={data.points}
                                    period={data.period}
                                    highlight={highlight}
                                    caption={`Tarefas concluídas por ${
                                        data.period === 'week' ? 'dia' : 'mês'
                                    }. ${title}`}
                                />
                            </div>
                        )}
                    </>
                ) : state.status === 'loading' ? (
                    <div
                        role="status"
                        aria-busy="true"
                        className="h-80 animate-pulse rounded-xl bg-app motion-reduce:animate-none"
                    >
                        <span className="sr-only">Carregando o gráfico...</span>
                    </div>
                ) : null}
            </div>
        </section>
    );
}