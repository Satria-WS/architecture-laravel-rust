import { Head } from '@inertiajs/react';
import LayersOutlined from '@mui/icons-material/LayersOutlined';
import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import type { ReactNode } from 'react';

import { FlashToasts } from '../flash-toasts';
import { Card } from '../ui/card';

interface AuthLayoutProps {
    title: string;
    description?: string;
    children: ReactNode;
}

export function AuthLayout({ title, description, children }: AuthLayoutProps) {
    return (
        <>
            <Head title={title} />
            <FlashToasts />

            <Box
                sx={{
                    minHeight: '100vh',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    px: 2,
                    py: 5,
                }}
            >
                <Box sx={{ mb: 3, display: 'flex', alignItems: 'center', gap: 1.25, color: 'text.primary' }}>
                    <Avatar sx={{ width: 36, height: 36, bgcolor: 'primary.main', borderRadius: 2 }}>
                        <LayersOutlined sx={{ fontSize: 18 }} />
                    </Avatar>
                    <Typography variant="body1" sx={{ fontWeight: 600 }}>
                        ItemFlow
                    </Typography>
                </Box>

                <Card sx={{ width: '100%', maxWidth: 448, p: { xs: 3, sm: 4 } }}>
                    <Box sx={{ mb: 3, display: 'flex', flexDirection: 'column', gap: 0.75 }}>
                        <Typography variant="h2">{title}</Typography>
                        {description ? (
                            <Typography variant="body2" color="text.secondary">
                                {description}
                            </Typography>
                        ) : null}
                    </Box>

                    {children}
                </Card>
            </Box>
        </>
    );
}
