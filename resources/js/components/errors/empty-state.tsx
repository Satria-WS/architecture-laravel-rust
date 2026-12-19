import { Inbox } from 'lucide-react';
import type { ReactNode } from 'react';

interface EmptyStateProps {
    icon?: ReactNode;
    title: string;
    description: string;
    action?: ReactNode;
}

export function EmptyState({ icon, title, description, action }: EmptyStateProps) {
    return (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-surface px-6 py-14 text-center">
            <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-surface-muted text-text-secondary">
                {icon ?? <Inbox size={22} strokeWidth={1.75} />}
            </span>
            <h2 className="text-base font-semibold text-text-primary">{title}</h2>
            <p className="mt-1.5 max-w-sm text-sm text-text-secondary">{description}</p>
            {action ? <div className="mt-5">{action}</div> : null}
        </div>
    );
}
