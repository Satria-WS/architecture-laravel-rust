export type ItemStatus = 'draft' | 'active' | 'archived';

export interface ItemRecord {
    id: number;
    user_id: number;
    title: string;
    description: string | null;
    status: ItemStatus;
    created_at: string;
    updated_at: string;
}

export interface ItemFormData {
    title: string;
    description: string;
    status: ItemStatus;
}

export interface ItemFilters {
    search?: string | null;
    status?: ItemStatus | null;
}

export interface PaginationLink {
    url: string | null;
    label: string;
    active: boolean;
    page?: number | null;
}

export interface Paginator<T> {
    current_page: number;
    data: T[];
    first_page_url: string;
    from: number | null;
    last_page: number;
    last_page_url: string;
    links: PaginationLink[];
    next_page_url: string | null;
    path: string;
    per_page: number;
    prev_page_url: string | null;
    to: number | null;
    total: number;
}
