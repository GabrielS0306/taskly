export default function EmptySummary() {
    return (
        <div className="rounded-2xl border border-dashed border-line bg-surface p-6 text-center">
            <p className="font-semibold">Seu painel está vazio por enquanto</p>

            <p className="mt-1 text-sm text-muted">
                Assim que você criar projetos e tarefas, os números aparecem aqui.
            </p>
        </div>
    );
}