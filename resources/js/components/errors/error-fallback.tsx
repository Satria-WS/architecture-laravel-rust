import WarningAmberOutlined from '@mui/icons-material/WarningAmberOutlined';
import Avatar from '@mui/material/Avatar';
import Paper from '@mui/material/Paper';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

interface ErrorFallbackProps {
    status: number;
    message: string;
    className?: string;
}

export function ErrorFallback({ status, message, className }: ErrorFallbackProps) {
    return (
        <Paper
            component="main"
            variant="outlined"
            className={className}
            sx={{
                minHeight: 280,
                width: '100%',
                maxWidth: 512,
                borderRadius: 3,
                p: 4,
                boxShadow: 1,
            }}
        >
            <Box
                sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 2,
                    textAlign: 'center',
                    height: '100%',
                }}
            >
                <Avatar sx={{ bgcolor: 'error.main', color: 'error.contrastText', width: 48, height: 48 }}>
                    <WarningAmberOutlined />
                </Avatar>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.75 }}>
                    <Typography variant="caption" color="text.secondary">
                        Error {status}
                    </Typography>
                    <Typography variant="h2">{message}</Typography>
                </Box>
            </Box>
        </Paper>
    );
}
