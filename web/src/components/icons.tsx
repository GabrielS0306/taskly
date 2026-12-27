interface IconProps {
    className?: string;
}

const svgProps = {
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
} as const;

export function DashboardIcon({ className = 'h-5 w-5' }: IconProps) {
    return (
        <svg {...svgProps} className={className}>
            <rect x="3" y="3" width="7" height="9" rx="1.5" />
            <rect x="14" y="3" width="7" height="5" rx="1.5" />
            <rect x="14" y="12" width="7" height="9" rx="1.5" />
            <rect x="3" y="16" width="7" height="5" rx="1.5" />
        </svg>
    );
}

export function FolderIcon({ className = 'h-5 w-5' }: IconProps) {
    return (
        <svg {...svgProps} className={className}>
            <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        </svg>
    );
}

export function LogoMark({ className = 'h-8 w-8' }: IconProps) {
    return (
        <svg viewBox="0 0 32 32" aria-hidden="true" className={className}>
            <rect width="32" height="32" rx="8" className="fill-brand" />

            <path
                d="M9 16.5l4.5 4.5L23 11.5"
                fill="none"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="stroke-brand-fg"
            />
        </svg>
    );
}

export function ListIcon({ className = 'h-5 w-5' }: IconProps) {
    return (
        <svg {...svgProps} className={className}>
            <path d="M9 6h11M9 12h11M9 18h11" />
            <path d="M4 6h.01M4 12h.01M4 18h.01" />
        </svg>
    );
}

export function CheckCircleIcon({ className = 'h-5 w-5' }: IconProps) {
    return (
        <svg {...svgProps} className={className}>
            <circle cx="12" cy="12" r="9" />
            <path d="M8 12.5l2.5 2.5L16 9.5" />
        </svg>
    );
}

export function GaugeIcon({ className = 'h-5 w-5' }: IconProps) {
    return (
        <svg {...svgProps} className={className}>
            <path d="M4 17a9 9 0 1 1 16 0" />
            <path d="M12 17l4-5" />
        </svg>
    );
}

export function ArrowUpIcon({ className = 'h-4 w-4' }: IconProps) {
    return (
        <svg {...svgProps} className={className}>
            <path d="M12 19V5M5 12l7-7 7 7" />
        </svg>
    );
}

export function ArrowDownIcon({ className = 'h-4 w-4' }: IconProps) {
    return (
        <svg {...svgProps} className={className}>
            <path d="M12 5v14M19 12l-7 7-7-7" />
        </svg>
    );
}

export function AlertIcon({ className = 'h-4 w-4' }: IconProps) {
    return (
        <svg {...svgProps} className={className}>
            <path d="M12 9v4M12 17h.01" />
            <path d="M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z" />
        </svg>
    );
}