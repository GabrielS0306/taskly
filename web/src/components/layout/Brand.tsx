import { LogoMark } from '../icons';

export default function Brand() {
    return (
        <div className="flex items-center gap-2">
            <LogoMark />

            <span className="text-xl font-bold">Taskly</span>
        </div>
    );
}