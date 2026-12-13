// HomePage.tsx
import { useEffect } from 'react';
import { login } from '../api/auth';

export default function HomePage() {
  // TEMPORÁRIO: só para testar o cliente da API. Apagar antes do commit.
    useEffect(() => {
        login({ email: 'ninguem@exemplo.com', password: 'senha-errada' })
        .then(console.log)
        .catch(console.error);
    }, []);

    return <h1>Taskly</h1>;
}