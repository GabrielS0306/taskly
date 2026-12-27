import type { ProductivityPeriod } from '../../api/types';
import { formatNumber } from '../../lib/format';
import { ArrowDownIcon, ArrowUpIcon } from '../icons';

interface ChangeIndicatorProps {
    changePercent: number | null;
    period: ProductivityPeriod;
}

export default function ChangeIndicator({
    changePercent,
    period,
}: ChangeIndicatorProps) {
    const reference =
        period === 'week' ? 'aos 7 dias anteriores' : 'ao mesmo período do ano anterior';

    if (changePercent === null) {
        return (
            <p className="text-sm text-muted">
                Sem dados no período anterior para comparar
            </p>
        );
    }

    if (changePercent === 0) {
        return <p className="text-sm text-muted">Igual {reference}</p>;
    }

    const positive = changePercent > 0;
    const sign = positive ? '+' : '';

    return (
        <p className="flex items-center gap-1.5 text-sm text-fg">
            <span
                aria-hidden="true"
                className={positive ? 'text-success' : 'text-danger'}
            >
                {positive ? <ArrowUpIcon /> : <ArrowDownIcon />}
            </span>

            <span>
                {sign}
                {formatNumber(changePercent)}% em relação {reference}
            </span>
        </p>
    );
}