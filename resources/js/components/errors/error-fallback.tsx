import { AlertTriangle } from 'lucide-react';

import { cn } from '../../lib/utils';

interface ErrorFallbackProps {
    status: number;
    message: string;
    className?: string;
}

export function ErrorFallback({ status, message, className }: ErrorFallbackProps) {
    return (
        <main
            className={cn(
                'flex min-h-[280px] w-full max-w-lg flex-col items-center justify-center gap-4 rounded-xl border border-border bg-surface p-8 text-center shadow-sm',
                className,
            )}
        >
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-danger/10 text-danger">
                <AlertTriangle size={22} strokeWidth={1.75} />
            </span>
            <div className="flex flex-col gap-1.5">
                <p className="font-mono text-xs font-medium text-text-secondary tabular-nums">Error {status}</p>
                <h1 className="text-2xl font-semibold tracking-tight text-text-primary">{message}</h1>
            </div>
        </main>
    );
}
