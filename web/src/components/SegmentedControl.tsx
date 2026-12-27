import { useId } from 'react';

interface SegmentedOption<T extends string> {
    value: T;
    label: string;
}

interface SegmentedControlProps<T extends string> {
    legend: string;
    options: SegmentedOption<T>[];
    value: T;
    onChange: (value: T) => void;
}

export default function SegmentedControl<T extends string>({
    legend,
    options,
    value,
    onChange,
}: SegmentedControlProps<T>) {
    const name = useId();

    return (
        <fieldset className="flex min-w-0 flex-wrap gap-1 rounded-lg border border-line bg-app p-1">
            <legend className="sr-only">{legend}</legend>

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