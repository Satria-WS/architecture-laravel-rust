import MuiButton, { type ButtonProps as MuiButtonProps } from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';
import { forwardRef } from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'destructive';

export interface ButtonProps extends Omit<MuiButtonProps, 'variant' | 'color'> {
    variant?: ButtonVariant;
    loading?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = 'primary', loading = false, disabled, children, sx, ...props }, ref) => {
        const variantSx =
            variant === 'primary'
                ? {
                      bgcolor: 'accent.main',
                      color: 'accent.contrastText',
                      '&:hover': { bgcolor: 'accent.dark' },
                  }
                : variant === 'outline'
                  ? { borderWidth: 2, '&:hover': { borderWidth: 2 } }
                  : {};
        const callerSx = Array.isArray(sx) ? sx : sx ? [sx] : [];

        return (
            <MuiButton
                ref={ref}
                className={className}
                disabled={disabled || loading}
                loading={loading}
                loadingIndicator={<CircularProgress size={16} />}
                variant={
                    variant === 'primary' || variant === 'destructive'
                        ? 'contained'
                        : variant === 'ghost'
                          ? 'text'
                          : 'outlined'
                }
                color={variant === 'destructive' ? 'error' : 'primary'}
                sx={[variantSx, ...callerSx]}
                {...props}
            >
                {children}
            </MuiButton>
        );
    },
);

Button.displayName = 'Button';
