import { Link, router } from '@inertiajs/react';
import { Pencil, Trash2 } from 'lucide-react';
import { useState } from 'react';

import { Badge } from '../../../components/ui/badge';
import { Button } from '../../../components/ui/button';
import { Card } from '../../../components/ui/card';
import { Dialog, DialogDescription, DialogFooter, DialogTitle } from '../../../components/ui/dialog';
import { formatDate, formatStatus } from '../../../lib/utils';
import { itemDeleteUrl, itemEditUrl } from '../api/item-actions';
import type { ItemRecord } from '../types/item.types';

interface ItemCardProps {
    item: ItemRecord;
}

export function ItemCard({ item }: ItemCardProps) {
    const [confirmOpen, setConfirmOpen] = useState(false);
    const [deleting, setDeleting] = useState(false);

    function destroy() {
        setDeleting(true);

        router.delete(itemDeleteUrl(item.id), {
            preserveScroll: true,
            onSuccess: () => setConfirmOpen(false),
            onFinish: () => setDeleting(false),
        });
    }

    return (
        <>
            <Card className="flex flex-col gap-4 transition-shadow duration-150 hover:shadow-sm">
                <div className="flex items-start justify-between gap-3">
                    <h3 className="line-clamp-2 text-base font-semibold text-text-primary">{item.title}</h3>
                    <Badge variant={item.status}>{formatStatus(item.status)}</Badge>
                </div>

                <p className="line-clamp-2 min-h-10 text-sm text-text-secondary">
                    {item.description || 'No description provided.'}
                </p>

                <div className="mt-auto flex items-center justify-between gap-3 border-t border-border pt-4">
                    <span className="font-mono text-xs text-text-secondary tabular-nums">
                        {formatDate(item.updated_at)}
                    </span>

                    <div className="flex items-center gap-1.5">
                        <Link
                            href={itemEditUrl(item.id)}
                            aria-label={`Edit ${item.title}`}
                            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-border bg-surface px-3 text-sm font-medium text-text-primary transition-colors duration-150 hover:bg-surface-muted focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:outline-none"
                        >
                            <Pencil size={14} strokeWidth={1.75} />
                            Edit
                        </Link>

                        <Button
                            type="button"
                            variant="ghost"
                            aria-label={`Delete ${item.title}`}
                            className="h-9 px-3 text-danger hover:bg-danger/10"
                            onClick={() => setConfirmOpen(true)}
                        >
                            <Trash2 size={14} strokeWidth={1.75} />
                            Delete
                        </Button>
                    </div>
                </div>
            </Card>

            <Dialog open={confirmOpen} onOpenChange={setConfirmOpen}>
                <DialogTitle>Delete item</DialogTitle>
                <DialogDescription>
                    Are you sure you want to delete &ldquo;{item.title}&rdquo;? This action cannot be undone.
                </DialogDescription>
                <DialogFooter>
                    <Button type="button" variant="outline" disabled={deleting} onClick={() => setConfirmOpen(false)}>
                        Cancel
                    </Button>
                    <Button type="button" variant="destructive" loading={deleting} onClick={destroy}>
                        {deleting ? 'Deleting...' : 'Delete item'}
                    </Button>
                </DialogFooter>
            </Dialog>
        </>
    );
}
