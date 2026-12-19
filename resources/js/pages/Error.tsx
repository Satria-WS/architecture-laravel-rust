import { ErrorFallback } from '../components/errors/error-fallback';

interface Props {
    error: {
        status: number;
        message: string;
    };
}

export default function Error({ error }: Props) {
    return (
        <div className="flex min-h-screen items-center justify-center bg-background px-4 py-10">
            <ErrorFallback status={error.status} message={error.message} />
        </div>
    );
}
