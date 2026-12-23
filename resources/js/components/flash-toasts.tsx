import { usePage } from '@inertiajs/react';
import Alert from '@mui/material/Alert';
import Snackbar from '@mui/material/Snackbar';
import { useEffect, useState } from 'react';

import type { FlashProps } from '../types/shared-props';

interface ToastMessage {
    text: string;
    severity: 'success' | 'error';
}

export function FlashToasts() {
    const page = usePage();
    const flash = page.flash as FlashProps | undefined;
    const [queue, setQueue] = useState<ToastMessage[]>([]);

    useEffect(() => {
        const next: ToastMessage[] = [];

        if (typeof flash?.success === 'string') {
            next.push({ text: flash.success, severity: 'success' });
        }

        if (typeof flash?.error === 'string') {
            next.push({ text: flash.error, severity: 'error' });
        }

        if (next.length > 0) {
            setQueue((current) => [...current, ...next]);
        }
    }, [flash?.success, flash?.error]);

    const current = queue[0] ?? null;
    const dismiss = () => setQueue((current) => current.slice(1));

    return (
        <Snackbar
            open={Boolean(current)}
            autoHideDuration={4000}
            onClose={dismiss}
            anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        >
            <Alert
                severity={current?.severity}
                variant="filled"
                onClose={dismiss}
                sx={{ width: '100%', borderRadius: 1 }}
            >
                {current?.text}
            </Alert>
        </Snackbar>
    );
}
