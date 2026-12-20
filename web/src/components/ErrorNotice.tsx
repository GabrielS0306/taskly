import Alert from './Alert';

interface ErrorNoticeProps {
    message: string;
    onRetry: () => void;
}

export default function ErrorNotice({ message, onRetry }: ErrorNoticeProps) {
    return (
        <Alert>
            <div className="flex flex-wrap items-center justify-between gap-3">
                <span>{message}</span>

                <button
                    type="button"
                    onClick={onRetry}
                    className="rounded-lg border border-line bg-surface px-3 py-1.5 text-sm font-medium transition-colors hover:bg-brand-soft"
                >
                    Tentar novamente
                </button>
            </div>
        </Alert>
    );
}