// NotFoundPage.tsx
import { Link } from 'react-router';

export default function NotFoundPage() {
    return (
        <>
            <h1>Página não encontrada</h1>
            
            <Link to="/">Voltar ao início</Link>
        </>
    );
}