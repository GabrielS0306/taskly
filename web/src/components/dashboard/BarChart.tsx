import type { ProductivityPeriod, ProductivityPoint } from '../../api/types';
import {
    GRID_STEPS,
    barHeightPercent,
    gridValues,
    niceMax,
} from '../../lib/chart';
import { formatNumber, longDateLabel, shortDateLabel } from '../../lib/format';

interface BarChartProps {
    points: ProductivityPoint[];
    period: ProductivityPeriod;
    highlight: string;
    caption: string;
}

export default function BarChart({
    points,
    period,
    highlight,
    caption,
}: BarChartProps) {
    const max = niceMax(Math.max(0, ...points.map((point) => point.completed)));
    const grid = gridValues(max);
    const isYear = period === 'year';

    return (
        <div>
            <div aria-hidden="true" className="flex gap-2 pt-6">
                <div className="relative h-48 w-8 shrink-0 text-xs tabular-nums text-muted">
                    {grid.map((value, index) => (
                        <span
                            key={value}
                            className="absolute right-0 -translate-y-1/2"
                            style={{ top: `${(index / GRID_STEPS) * 100}%` }}
                        >
                            {formatNumber(value)}
                        </span>
                    ))}
                </div>

                <div className="min-w-0 flex-1">
                    <div className="relative h-48">
                        {grid.map((value, index) => (
                            <div
                                key={value}
                                className="absolute inset-x-0 border-t border-line"
                                style={{ top: `${(index / GRID_STEPS) * 100}%` }}
                            />
                        ))}

                        <div className="absolute inset-0 flex items-end gap-1 sm:gap-2">
                            {points.map((point) => {
                                const percent = barHeightPercent(point.completed, max);
                                const hasValue = point.completed > 0;

                                return (
                                    <div
                                        key={point.date}
                                        className="flex h-full min-w-0 flex-1 items-end"
                                    >
                                        <div
                                            className={`relative w-full rounded-t-md transition-[height] duration-500 motion-reduce:transition-none ${
                                                hasValue ? 'bg-brand' : 'bg-line'
                                            }`}
                                            style={{
                                                height: hasValue ? `max(${percent}%, 4px)` : '2px',
                                            }}
                                        >
                                            <span
                                                className={`absolute -top-5 left-1/2 -translate-x-1/2 whitespace-nowrap text-[10px] font-medium tabular-nums sm:text-xs ${
                                                hasValue ? 'text-fg' : 'text-muted'
                                                }`}
                                            >
                                                {formatNumber(point.completed)}
                                            </span>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    <div className="mt-2 flex gap-1 sm:gap-2">
                        {points.map((point) => {
                            const abbreviation = shortDateLabel(point.date, period);
                            const initial = Array.from(abbreviation)[0]?.toUpperCase() ?? '';

                            return (
                                <span
                                    key={point.date}
                                    className={`min-w-0 flex-1 text-center text-xs ${
                                        point.date === highlight
                                        ? 'font-bold text-fg'
                                        : 'text-muted'
                                    }`}
                                >
                                    {isYear ? (
                                        <>
                                            <span className="sm:hidden">{initial}</span>
                                            <span className="hidden sm:inline">{abbreviation}</span>
                                        </>
                                    ) : (
                                        abbreviation
                                    )}
                                </span>
                            );
                        })}
                    </div>
                </div>
            </div>

            <table className="sr-only">
                <caption>{caption}</caption>

                <thead>
                    <tr>
                        <th scope="col">{isYear ? 'Mês' : 'Dia'}</th>
                        <th scope="col">Tarefas concluídas</th>
                    </tr>
                </thead>

                <tbody>
                    {points.map((point) => (
                        <tr key={point.date}>
                            <th scope="row">{longDateLabel(point.date, period)}</th>

                            <td>{point.completed}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}