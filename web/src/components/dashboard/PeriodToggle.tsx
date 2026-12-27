import type { ProductivityPeriod } from '../../api/types';
import SegmentedControl from '../SegmentedControl';

interface PeriodToggleProps {
    value: ProductivityPeriod;
    onChange: (period: ProductivityPeriod) => void;
}

const options: { value: ProductivityPeriod; label: string }[] = [
    { value: 'week', label: 'Semana' },
    { value: 'year', label: 'Ano' },
];

export default function PeriodToggle({ value, onChange }: PeriodToggleProps) {
    return (
        <SegmentedControl
            legend="Período do gráfico"
            options={options}
            value={value}
            onChange={onChange}
        />
    );
}