import type { DashboardSummary } from '../../api/types';
import { formatNumber, pluralize } from '../../lib/format';
import { CheckCircleIcon, FolderIcon, GaugeIcon, ListIcon } from '../icons';
import ProgressBar from './ProgressBar';
import StatCard from './StatCard';

export default function SummaryCards({
    summary,
}: {
    summary: DashboardSummary;
}) {
    const { projects, tasks, progress } = summary;

    return (
        <dl className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
            <StatCard
                label="Projetos ativos"
                value={formatNumber(projects.inProgress)}
                detail={`de ${pluralize(projects.total, 'projeto', 'projetos')}`}
                icon={FolderIcon}
            />

            <StatCard
                label="Tarefas no total"
                value={formatNumber(tasks.total)}
                detail={pluralize(tasks.pending, 'pendente', 'pendentes')}
                icon={ListIcon}
            />

            <StatCard
                label="Concluídas"
                value={formatNumber(tasks.completed)}
                detail={`de ${formatNumber(tasks.total)}`}
                icon={CheckCircleIcon}
            />

            <StatCard
                label="Progresso geral"
                value={`${progress}%`}
                detail={tasks.total === 0 ? 'Sem tarefas ainda' : undefined}
                icon={GaugeIcon}
            >
                {tasks.total > 0 ? (
                    <ProgressBar
                        value={progress}
                        label="Progresso geral"
                        valueSuffix="das tarefas concluídas"
                    />
                ) : null}
            </StatCard>
        </dl>
    );
}