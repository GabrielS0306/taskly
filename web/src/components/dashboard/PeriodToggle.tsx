import { useId } from 'react';
import type { ProductivityPeriod } from '../../api/types';

interface PeriodToggleProps {
    value: ProductivityPeriod;
    onChange: (period: ProductivityPeriod) => void;
}

const options: { value: ProductivityPeriod; label: string }[] = [
    { value: 'week', label: 'Semana' },
    { value: 'year', label: 'Ano' },
];

export default function PeriodToggle({ value, onChange }: PeriodToggleProps) {
    const name = useId();

    return (
        <fieldset className="inline-flex min-w-0 rounded-lg border border-line bg-app p-1">
            <legend className="sr-only">Período do gráfico</legend>

            {options.map((option) => (
                <label key={option.value} className="relative cursor-pointer">
                    <input
                        type="radio"
                        name={name}
                        value={option.value}
                        checked={value === option.value}
                        onChange={() => onChange(option.value)}
                        className="peer sr-only"
                    />

                    <span className="block rounded-md px-3 py-1.5 text-sm font-medium text-muted transition-colors peer-checked:bg-brand peer-checked:text-brand-fg peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brand">
                        {option.label}
                    </span>
                </label>
            ))}
        </fieldset>
    );
}