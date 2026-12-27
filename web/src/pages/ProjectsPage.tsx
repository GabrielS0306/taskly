import { usePageTitle } from '../hooks/usePageTitle';

export default function ProjectsPage() {
    usePageTitle('Projetos');

    return (
        <>
            <h1 className="text-2xl font-bold">Projetos</h1>
            <p className="mt-2 text-muted">A lista de projetos chega em breve.</p>
        </>
    );
}