import MuiCard, { type CardProps as MuiCardProps } from '@mui/material/Card';
import { forwardRef } from 'react';

export interface CardProps extends MuiCardProps {}

export const Card = forwardRef<HTMLDivElement, CardProps>(({ className, ...props }, ref) => (
    <MuiCard ref={ref} className={className} {...props} />
));

Card.displayName = 'Card';
