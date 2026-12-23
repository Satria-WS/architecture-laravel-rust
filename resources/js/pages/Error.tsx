import { ErrorFallback } from '../components/errors/error-fallback';
import Box from '@mui/material/Box';

interface Props {
    error: {
        status: number;
        message: string;
    };
}

export default function Error({ error }: Props) {
    return (
        <Box sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', px: 2, py: 5 }}>
            <ErrorFallback status={error.status} message={error.message} />
        </Box>
    );
}
