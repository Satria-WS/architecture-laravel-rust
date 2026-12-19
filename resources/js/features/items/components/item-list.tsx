import { Link } from '@inertiajs/react';
import { ChevronLeft, ChevronRight, FileText, Plus, Search } from 'lucide-react';

import { EmptyState } from '../../../components/errors/empty-state';
import { Button } from '../../../components/ui/button';
import { Input } from '../../../components/ui/input';
import { ITEM_STATUSES } from '../api/item-actions';
import { useItemFilters } from '../hooks/use-item-filters';
import type { ItemFilters, ItemRecord, Paginator } from '../types/item.types';
import { ItemCard } from './item-card';

interface ItemListProps {
    items: Paginator<ItemRecord>;
    filters: ItemFilters;
}

export function ItemList({ items, filters }: ItemListProps) {
    const { search, status, setSearch, setStatus, clearFilters } = useItemFilters(filters);
    const hasFilters = Boolean(search.trim() || status);

    return (
        <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-col gap-1">
                    <h1 className="text-2xl font-semibold tracking-tight text-text-primary">Items</h1>
                    <p className="text-sm text-text-secondary">Manage and track everything you are working on.</p>
                </div>

                <Link
                    href="/items/create"
                    className="inline-flex h-10 items-center justify-center gap-2 self-start rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors duration-150 hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:outline-none sm:self-auto"
                >
                    <Plus size={16} strokeWidth={1.75} />
                    New Item
                </Link>
            </div>

            <div className="flex flex-col gap-3 rounded-xl border border-border bg-surface p-4 sm:flex-row sm:items-center">
                <div className="relative flex-1">
                    <Search
                        size={16}
                        strokeWidth={1.75}
                        className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-text-secondary"
                    />
                    <Input
                        type="search"
                        aria-label="Search items"
                        placeholder="Search items..."
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                        className="pl-9"
                    />
                </div>

                <select
                    aria-label="Filter by status"
                    value={status}
                    onChange={(event) => setStatus(event.target.value)}
                    className="h-10 rounded-lg border border-border bg-surface px-3 text-sm text-text-primary focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/20 focus-visible:outline-none sm:w-44"
                >
                    <option value="">All statuses</option>
                    {ITEM_STATUSES.map((option) => (
                        <option key={option.value} value={option.value}>
                            {option.label}
                        </option>
                    ))}
                </select>
            </div>

            {items.data.length === 0 ? (
                <EmptyState
                    icon={<FileText size={22} strokeWidth={1.75} />}
                    title={hasFilters ? 'No matching items' : 'No items yet'}
                    description={
                        hasFilters
                            ? 'Try adjusting your search or status filter to find what you need.'
                            : 'Create your first item to start organizing your work in one place.'
                    }
                    action={
                        hasFilters ? (
                            <Button type="button" variant="outline" onClick={clearFilters}>
                                Clear filters
                            </Button>
                        ) : (
                            <Link
                                href="/items/create"
                                className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors duration-150 hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:outline-none"
                            >
                                <Plus size={16} strokeWidth={1.75} />
                                Create First Item
                            </Link>
                        )
                    }
                />
            ) : (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    {items.data.map((item) => (
                        <ItemCard key={item.id} item={item} />
                    ))}
                </div>
            )}

            {items.total > 0 ? (
                <div className="flex flex-col gap-3 border-t border-border pt-4 text-xs text-text-secondary sm:flex-row sm:items-center sm:justify-between">
                    <span className="font-mono tabular-nums">
                        Showing {items.from ?? 0}–{items.to ?? 0} of {items.total}{' '}
                        {items.total === 1 ? 'item' : 'items'}
                    </span>

                    <div className="flex items-center gap-2">
                        {items.prev_page_url ? (
                            <Link
                                href={items.prev_page_url}
                                preserveState
                                preserveScroll
                                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-border bg-surface px-3 text-sm font-medium text-text-primary transition-colors duration-150 hover:bg-surface-muted"
                            >
                                <ChevronLeft size={15} strokeWidth={1.75} />
                                Previous
                            </Link>
                        ) : (
                            <span className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-border px-3 text-sm font-medium opacity-50">
                                <ChevronLeft size={15} strokeWidth={1.75} />
                                Previous
                            </span>
                        )}

                        <span className="px-2 font-mono tabular-nums">
                            Page {items.current_page} of {items.last_page}
                        </span>

                        {items.next_page_url ? (
                            <Link
                                href={items.next_page_url}
                                preserveState
                                preserveScroll
                                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-border bg-surface px-3 text-sm font-medium text-text-primary transition-colors duration-150 hover:bg-surface-muted"
                            >
                                Next
                                <ChevronRight size={15} strokeWidth={1.75} />
                            </Link>
                        ) : (
                            <span className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-border px-3 text-sm font-medium opacity-50">
                                Next
                                <ChevronRight size={15} strokeWidth={1.75} />
                            </span>
                        )}
                    </div>
                </div>
            ) : null}
        </div>
    );
}
