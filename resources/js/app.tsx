import { createInertiaApp, router } from '@inertiajs/react';
import { AppProviders } from './theme/providers';

void createInertiaApp({
    serverHead: true,
    progress: {
        color: '#2563EB',
    },
    withApp: (app) => <AppProviders>{app}</AppProviders>,
});

if (import.meta.env.DEV && typeof document !== 'undefined') {
    document.addEventListener('laravel:restarted', (event) => {
        event.preventDefault();
        router.reload();
    });
}
