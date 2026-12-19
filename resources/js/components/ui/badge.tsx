import type { HTMLAttributes } from 'react';

import { cn } from '../../lib/utils';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
    variant?: 'active' | 'draft' | 'archived' | 'neutral';
}

const variants = {
    active: 'bg-success/10 text-success',
    draft: 'bg-warning/10 text-warning',
    archived: 'bg-surface-muted text-text-secondary',
    neutral: 'bg-surface-muted text-text-primary',
};

export function Badge({ className, variant = 'neutral', ...props }: BadgeProps) {
    return (
        <span
            className={cn(
                'inline-flex items-center rounded-md px-2 py-1 text-xs font-medium',
                variants[variant],
                className,
            )}
            {...props}
        />
    );
}
