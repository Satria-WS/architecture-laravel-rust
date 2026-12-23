import InboxOutlined from '@mui/icons-material/InboxOutlined';
import Avatar from '@mui/material/Avatar';
import Paper from '@mui/material/Paper';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import type { ReactNode } from 'react';

interface EmptyStateProps {
    icon?: ReactNode;
    title: string;
    description: string;
    action?: ReactNode;
}

export function EmptyState({ icon, title, description, action }: EmptyStateProps) {
    return (
        <Paper
            variant="outlined"
            sx={{
                borderStyle: 'dashed',
                borderColor: 'divider',
                borderRadius: 3,
                px: 3,
                py: 7,
                textAlign: 'center',
                boxShadow: 1,
            }}
        >
            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1.5 }}>
                <Avatar sx={{ bgcolor: 'muted.main', color: 'text.secondary', width: 48, height: 48 }}>
                    {icon ?? <InboxOutlined />}
                </Avatar>
                <Typography variant="h6">{title}</Typography>
                <Typography variant="body2" color="text.secondary" sx={{ maxWidth: 360 }}>
                    {description}
                </Typography>
                {action ? <Box sx={{ mt: 0.5 }}>{action}</Box> : null}
            </Box>
        </Paper>
    );
}
