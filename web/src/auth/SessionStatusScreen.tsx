import Button from '../components/Button';
import FullScreenMessage from '../components/FullScreenMessage';
import { useAuth } from './useAuth';

export default function SessionStatusScreen() {
    const { status, retry } = useAuth();

    if (status === 'error') {
        return (
            <FullScreenMessage
                title="Sem conexão"
                action={
                    <Button type="button" onClick={retry} className="max-w-xs">
                        Tentar novamente
                    </Button>
                }
            >
                Não foi possível conectar ao servidor. Sua sessão continua guardada.
            </FullScreenMessage>
        );
    }

    return <FullScreenMessage busy>Carregando...</FullScreenMessage>;
}