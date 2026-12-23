import { usePage } from '@inertiajs/react';
import Alert from '@mui/material/Alert';
import Snackbar from '@mui/material/Snackbar';
import { useEffect, useState } from 'react';

import type { FlashProps } from '../types/shared-props';

export function FlashToasts() {
    const page = usePage();
    const flash = page.flash as FlashProps | undefined;
    const [message, setMessage] = useState<{ text: string; severity: 'success' | 'error' } | null>(null);

    useEffect(() => {
        if (typeof flash?.success === 'string') {
            setMessage({ text: flash.success, severity: 'success' });
        } else if (typeof flash?.error === 'string') {
            setMessage({ text: flash.error, severity: 'error' });
        }
    }, [flash?.success, flash?.error]);

    return (
        <Snackbar
            open={Boolean(message)}
            autoHideDuration={4000}
            onClose={() => setMessage(null)}
            anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        >
            <Alert
                severity={message?.severity}
                variant="filled"
                onClose={() => setMessage(null)}
                sx={{ width: '100%', borderRadius: 1 }}
            >
                {message?.text}
            </Alert>
        </Snackbar>
    );
}
