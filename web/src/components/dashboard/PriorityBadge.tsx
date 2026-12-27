import type { Priority } from '../../api/types';

const labels: Record<Priority, string> = {
    URGENT: 'Urgente',
    HIGH: 'Alta',
    MEDIUM: 'Média',
    LOW: 'Baixa',
};

const dots: Record<Priority, string> = {
    URGENT: 'bg-danger',
    HIGH: 'bg-warning',
    MEDIUM: 'bg-brand',
    LOW: 'bg-success',
};

export default function PriorityBadge({ priority }: { priority: Priority }) {
    return (
        <span className="inline-flex items-center gap-1.5 rounded-full border border-line px-2 py-0.5 text-xs font-medium text-fg">
            <span
                aria-hidden="true"
                className={`h-2 w-2 rounded-full ${dots[priority]}`}
            />

            {labels[priority]}
        </span>
    );
}