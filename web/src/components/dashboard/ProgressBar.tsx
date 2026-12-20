interface ProgressBarProps {
    value: number;
    label: string;
    valueSuffix?: string;
}

export default function ProgressBar({
    value,
    label,
    valueSuffix,
}: ProgressBarProps) {
    const percent = Math.min(100, Math.max(0, Math.round(value)));

    return (
        <div
            role="progressbar"
            aria-label={label}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={percent}
            aria-valuetext={`${percent}%${valueSuffix ? ` ${valueSuffix}` : ''}`}
            className="h-2 w-full overflow-hidden rounded-full bg-brand-soft"
        >
            <div
                className="h-full rounded-full bg-brand transition-[width] duration-500 motion-reduce:transition-none"
                style={{ width: `${percent}%` }}
            />
        </div>
    );
}