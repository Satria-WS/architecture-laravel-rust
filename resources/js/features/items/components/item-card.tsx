import { Link, router } from '@inertiajs/react';
import DeleteOutlineOutlined from '@mui/icons-material/DeleteOutlineOutlined';
import EditOutlined from '@mui/icons-material/EditOutlined';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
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
    const badgeVariant =
        item.status === 'active' || item.status === 'draft' || item.status === 'archived' ? item.status : 'neutral';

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
            <Card
                sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 2,
                    transition: 'transform 200ms ease, box-shadow 200ms ease',
                    '&:hover': { transform: 'translateY(-2px)', boxShadow: 6 },
                    '@media (prefers-reduced-motion: reduce)': {
                        transition: 'none',
                        '&:hover': { transform: 'none' },
                    },
                }}
            >
                <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 1.5 }}>
                    <Typography variant="h5" sx={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {item.title}
                    </Typography>
                    <Badge variant={badgeVariant}>{formatStatus(item.status ?? '')}</Badge>
                </Box>

                <Typography variant="body2" color="text.secondary" sx={{ minHeight: 40, overflow: 'hidden' }}>
                    {item.description || 'No description provided.'}
                </Typography>

                <Box
                    sx={{
                        mt: 'auto',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: 1.5,
                        borderTop: 1,
                        borderColor: 'divider',
                        pt: 2,
                    }}
                >
                    <Typography variant="caption" color="text.secondary">
                        {formatDate(item.updated_at)}
                    </Typography>

                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
                        <Button
                            component={Link}
                            href={itemEditUrl(item.id)}
                            aria-label={`Edit ${item.title}`}
                            variant="outline"
                            size="small"
                            sx={{ color: 'text.primary' }}
                        >
                            <EditOutlined sx={{ fontSize: 16 }} />
                            Edit
                        </Button>

                        <Button
                            type="button"
                            variant="ghost"
                            aria-label={`Delete ${item.title}`}
                            onClick={() => setConfirmOpen(true)}
                            sx={{ color: 'error.main', '&:hover': { bgcolor: 'rgb(220 38 38 / 0.1)' } }}
                        >
                            <DeleteOutlineOutlined sx={{ fontSize: 16 }} />
                            Delete
                        </Button>
                    </Box>
                </Box>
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
