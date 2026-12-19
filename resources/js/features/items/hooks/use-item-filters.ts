import { router } from '@inertiajs/react';
import { useCallback, useEffect, useRef, useState } from 'react';

import type { ItemFilters, ItemStatus } from '../types/item.types';

function cleanStatus(value: string): ItemStatus | '' {
    return value === 'draft' || value === 'active' || value === 'archived' ? value : '';
}

export function useItemFilters(initial: ItemFilters) {
    const [search, setSearch] = useState(initial.search ?? '');
    const [status, setStatus] = useState<ItemStatus | ''>(cleanStatus(initial.status ?? ''));
    const initialRender = useRef(true);

    const apply = useCallback((nextSearch: string, nextStatus: ItemStatus | '') => {
        const params: Record<string, string> = {};
        const trimmedSearch = nextSearch.trim();

        if (trimmedSearch) {
            params.search = trimmedSearch;
        }

        if (nextStatus) {
            params.status = nextStatus;
        }

        router.get('/items', params, {
            preserveState: true,
            preserveScroll: true,
            replace: true,
        });
    }, []);

    useEffect(() => {
        if (initialRender.current) {
            initialRender.current = false;
            return;
        }

        const timer = window.setTimeout(() => apply(search, status), 300);

        return () => window.clearTimeout(timer);
    }, [search, status, apply]);

    function clearFilters() {
        setSearch('');
        setStatus('');
    }

    return {
        search,
        status,
        setSearch,
        setStatus: (value: string) => setStatus(cleanStatus(value)),
        clearFilters,
    };
}
