import { Link } from '@inertiajs/react';
import ChevronLeftOutlined from '@mui/icons-material/ChevronLeftOutlined';
import ChevronRightOutlined from '@mui/icons-material/ChevronRightOutlined';
import DescriptionOutlined from '@mui/icons-material/DescriptionOutlined';
import AddOutlined from '@mui/icons-material/AddOutlined';
import SearchOutlined from '@mui/icons-material/SearchOutlined';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import InputAdornment from '@mui/material/InputAdornment';
import MenuItem from '@mui/material/MenuItem';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';

import { EmptyState } from '../../../components/errors/empty-state';
import { Button } from '../../../components/ui/button';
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
        <Stack spacing={3}>
            <Box
                sx={{
                    display: 'flex',
                    flexDirection: { xs: 'column', sm: 'row' },
                    alignItems: { sm: 'center' },
                    justifyContent: 'space-between',
                    gap: 2,
                }}
            >
                <Box>
                    <Typography variant="h2">Items</Typography>
                    <Typography variant="body2" color="text.secondary">
                        Manage and track everything you are working on.
                    </Typography>
                </Box>
                <Button
                    component={Link}
                    href="/items/create"
                    startIcon={<AddOutlined />}
                    sx={{ alignSelf: { xs: 'flex-start', sm: 'auto' } }}
                >
                    New Item
                </Button>
            </Box>

            <Box
                sx={{
                    display: 'flex',
                    flexDirection: { xs: 'column', sm: 'row' },
                    alignItems: { sm: 'center' },
                    gap: 1.5,
                    p: 2,
                    bgcolor: 'background.paper',
                    border: 1,
                    borderColor: 'divider',
                    borderRadius: 3,
                    boxShadow: 1,
                }}
            >
                <Box sx={{ flex: 1 }}>
                    <TextField
                        type="search"
                        aria-label="Search items"
                        placeholder="Search items..."
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                        fullWidth
                        slotProps={{
                            input: {
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <SearchOutlined sx={{ fontSize: 18 }} />
                                    </InputAdornment>
                                ),
                            },
                        }}
                    />
                </Box>

                <TextField
                    select
                    aria-label="Filter by status"
                    value={status}
                    onChange={(event) => setStatus(event.target.value)}
                    slotProps={{ select: { displayEmpty: true } }}
                    sx={{ width: { xs: '100%', sm: 192 } }}
                >
                    <MenuItem value="">All statuses</MenuItem>
                    {ITEM_STATUSES.map((option) => (
                        <MenuItem key={option.value} value={option.value}>
                            {option.label}
                        </MenuItem>
                    ))}
                </TextField>
            </Box>

            {items.data.length === 0 ? (
                <EmptyState
                    icon={<DescriptionOutlined />}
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
                            <Button component={Link} href="/items/create" startIcon={<AddOutlined />}>
                                Create First Item
                            </Button>
                        )
                    }
                />
            ) : (
                <Grid container spacing={2}>
                    {items.data.map((item) => (
                        <Grid key={item.id} size={{ xs: 12, sm: 6, xl: 4 }}>
                            <ItemCard item={item} />
                        </Grid>
                    ))}
                </Grid>
            )}

            {items.total > 0 ? (
                <Box
                    sx={{
                        display: 'flex',
                        flexDirection: { xs: 'column', sm: 'row' },
                        alignItems: { sm: 'center' },
                        justifyContent: 'space-between',
                        gap: 1.5,
                        borderTop: 1,
                        borderColor: 'divider',
                        pt: 2,
                    }}
                >
                    <Typography variant="caption" color="text.secondary">
                        Showing {items.from ?? 0}–{items.to ?? 0} of {items.total}{' '}
                        {items.total === 1 ? 'item' : 'items'}
                    </Typography>

                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        {items.prev_page_url ? (
                            <Button component={Link} href={items.prev_page_url} variant="outline" size="small">
                                <ChevronLeftOutlined sx={{ fontSize: 16 }} />
                                Previous
                            </Button>
                        ) : (
                            <Button variant="outline" size="small" disabled>
                                <ChevronLeftOutlined sx={{ fontSize: 16 }} />
                                Previous
                            </Button>
                        )}

                        <Typography variant="caption" color="text.secondary" sx={{ px: 1 }}>
                            Page {items.current_page} of {items.last_page}
                        </Typography>

                        {items.next_page_url ? (
                            <Button component={Link} href={items.next_page_url} variant="outline" size="small">
                                Next
                                <ChevronRightOutlined sx={{ fontSize: 16 }} />
                            </Button>
                        ) : (
                            <Button variant="outline" size="small" disabled>
                                Next
                                <ChevronRightOutlined sx={{ fontSize: 16 }} />
                            </Button>
                        )}
                    </Box>
                </Box>
            ) : null}
        </Stack>
    );
}
