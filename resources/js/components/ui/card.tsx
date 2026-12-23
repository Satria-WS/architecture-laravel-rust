import MuiCard, { type CardProps as MuiCardProps } from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import MuiCardContent from '@mui/material/CardContent';
import Box from '@mui/material/Box';
import { forwardRef } from 'react';

export interface CardProps extends MuiCardProps {}

export const Card = forwardRef<HTMLDivElement, CardProps>(({ className, ...props }, ref) => (
    <MuiCard ref={ref} className={className} {...props} />
));

Card.displayName = 'Card';

export const CardHeader = forwardRef<HTMLDivElement, CardProps>(({ className, ...props }, ref) => (
    <Box ref={ref} className={className} sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }} {...props} />
));

CardHeader.displayName = 'CardHeader';

export const CardContent = forwardRef<HTMLDivElement, CardProps>(({ className, ...props }, ref) => (
    <MuiCardContent ref={ref} className={className} {...props} />
));

CardContent.displayName = 'CardContent';

export const CardFooter = forwardRef<HTMLDivElement, CardProps>(({ className, ...props }, ref) => (
    <CardActions ref={ref} className={className} sx={{ gap: 1.5 }} {...props} />
));

CardFooter.displayName = 'CardFooter';
