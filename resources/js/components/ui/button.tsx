import { forwardRef, type ButtonHTMLAttributes } from 'react';

import { cn } from '../../lib/utils';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'destructive';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: ButtonVariant;
    loading?: boolean;
}

const variants: Record<ButtonVariant, string> = {
    primary: 'bg-primary text-primary-foreground hover:bg-primary/90',
    secondary: 'bg-surface-muted text-text-primary hover:bg-border',
    outline: 'border border-border bg-surface text-text-primary hover:bg-surface-muted',
    ghost: 'text-text-primary hover:bg-surface-muted',
    destructive: 'bg-danger text-white hover:bg-danger/90',
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = 'primary', loading = false, disabled, children, ...props }, ref) => (
        <button
            ref={ref}
            className={cn(
                'inline-flex h-10 items-center justify-center gap-2 rounded-lg px-4 text-sm font-medium transition-colors duration-150',
                'focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:outline-none',
                'disabled:pointer-events-none disabled:opacity-50',
                variants[variant],
                className,
            )}
            disabled={disabled || loading}
            {...props}
        >
            {loading ? (
                <span
                    aria-hidden="true"
                    className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent"
                />
            ) : null}
            {children}
        </button>
    ),
);

Button.displayName = 'Button';
