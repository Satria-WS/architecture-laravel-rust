import { forwardRef, type InputHTMLAttributes } from 'react';

import { cn } from '../../lib/utils';

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
    error?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(({ className, error, ...props }, ref) => (
    <input
        ref={ref}
        aria-invalid={error ? true : undefined}
        className={cn(
            'h-10 w-full rounded-lg border border-border bg-surface px-3 text-sm text-text-primary',
            'placeholder:text-text-secondary',
            'focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/20 focus-visible:outline-none',
            'disabled:cursor-not-allowed disabled:opacity-50',
            error && 'border-danger',
            className,
        )}
        {...props}
    />
));

Input.displayName = 'Input';
