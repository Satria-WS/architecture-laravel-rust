import { usePage } from '@inertiajs/react';
import { useEffect } from 'react';
import { Toaster, toast } from 'sonner';

import type { FlashProps } from '../types/shared-props';

export function FlashToasts() {
    const page = usePage();
    const flash = page.flash as FlashProps | undefined;

    useEffect(() => {
        if (typeof flash?.success === 'string') {
            toast.success(flash.success);
        }

        if (typeof flash?.error === 'string') {
            toast.error(flash.error);
        }
    }, [flash?.success, flash?.error]);

    return <Toaster richColors position="bottom-right" />;
}
