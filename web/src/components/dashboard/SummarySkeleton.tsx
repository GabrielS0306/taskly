export default function SummarySkeleton() {
    return (
        <div
            role="status"
            aria-busy="true"
            className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4"
        >
            <span className="sr-only">Carregando o resumo...</span>

            {Array.from({ length: 4 }, (_, index) => (
                <div
                    key={index}
                    aria-hidden="true"
                    className="h-32 animate-pulse rounded-2xl border border-line bg-surface motion-reduce:animate-none sm:h-36"
                />
            ))}
        </div>
    );
}