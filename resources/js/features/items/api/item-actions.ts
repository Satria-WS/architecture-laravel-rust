import type { ItemFormData, ItemRecord } from '../types/item.types';

export const ITEM_STATUSES: Array<{ value: ItemFormData['status']; label: string }> = [
    { value: 'draft', label: 'Draft' },
    { value: 'active', label: 'Active' },
    { value: 'archived', label: 'Archived' },
];

export const emptyItemForm: ItemFormData = {
    title: '',
    description: '',
    status: 'draft',
};

export function itemToForm(item: ItemRecord): ItemFormData {
    return {
        title: item.title,
        description: item.description ?? '',
        status: item.status,
    };
}

export function itemEditUrl(itemId: number): string {
    return `/items/${itemId}/edit`;
}

export function itemUpdateUrl(itemId: number): string {
    return `/items/${itemId}`;
}

export function itemDeleteUrl(itemId: number): string {
    return `/items/${itemId}`;
}
