import Chip, { type ChipProps } from '@mui/material/Chip';
import type { ReactNode } from 'react';

export interface BadgeProps {
    variant?: 'active' | 'draft' | 'archived' | 'neutral';
    children?: ReactNode;
    className?: string;
    sx?: ChipProps['sx'];
}

export function Badge({ variant = 'neutral', sx, children, className }: BadgeProps) {
    const variantSx: ChipProps['sx'] =
        variant === 'active'
            ? { bgcolor: 'success.main', color: 'success.contrastText', '& .MuiChip-label': { px: 1 } }
            : variant === 'draft'
              ? { bgcolor: 'warning.main', color: 'warning.contrastText' }
              : variant === 'archived'
                ? { bgcolor: 'muted.main', color: 'text.secondary' }
                : { bgcolor: 'muted.main', color: 'text.primary' };

    return (
        <Chip
            size="small"
            label={children}
            className={className}
            sx={[{ borderRadius: 1.25 }, ...(Array.isArray(sx) ? sx : sx ? [sx] : []), variantSx]}
        />
    );
}
