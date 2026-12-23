import { Link, useForm } from '@inertiajs/react';
import ArrowBackOutlined from '@mui/icons-material/ArrowBackOutlined';
import Box from '@mui/material/Box';
import MenuItem from '@mui/material/MenuItem';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import type { FormEvent } from 'react';

import { Button } from '../../../components/ui/button';
import { Card } from '../../../components/ui/card';
import { ITEM_STATUSES, emptyItemForm, itemToForm } from '../api/item-actions';
import type { ItemFormData, ItemRecord } from '../types/item.types';

interface ItemFormProps {
    mode: 'create' | 'edit';
    actionUrl: string;
    item?: ItemRecord;
}

export function ItemForm({ mode, actionUrl, item }: ItemFormProps) {
    const form = useForm<ItemFormData>(item ? itemToForm(item) : { ...emptyItemForm });
    const isEdit = mode === 'edit';

    function submit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        if (isEdit) {
            form.put(actionUrl);
        } else {
            form.post(actionUrl);
        }
    }

    return (
        <Box sx={{ mx: 'auto', width: '100%', maxWidth: 672, display: 'flex', flexDirection: 'column', gap: 2 }}>
            <Button
                component={Link}
                href="/items"
                variant="ghost"
                startIcon={<ArrowBackOutlined />}
                sx={{ alignSelf: 'flex-start', color: 'text.secondary' }}
            >
                Back to items
            </Button>

            <Card sx={{ p: { xs: 3, sm: 4 } }}>
                <Box sx={{ mb: 3, display: 'flex', flexDirection: 'column', gap: 0.5 }}>
                    <Typography variant="h2">{isEdit ? 'Edit item' : 'Create item'}</Typography>
                    <Typography variant="body2" color="text.secondary">
                        {isEdit
                            ? 'Update the details below and save your changes.'
                            : 'Fill in the details below to create a new item.'}
                    </Typography>
                </Box>

                <Box
                    component="form"
                    onSubmit={submit}
                    noValidate
                    sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}
                >
                    <TextField
                        id="title"
                        name="title"
                        label="Title"
                        type="text"
                        placeholder="e.g. Quarterly planning"
                        value={form.data.title}
                        onChange={(event) => form.setData('title', event.target.value)}
                        error={Boolean(form.errors.title)}
                        helperText={form.errors.title}
                        autoFocus
                    />

                    <TextField
                        id="description"
                        name="description"
                        label="Description"
                        multiline
                        minRows={5}
                        placeholder="Add optional details..."
                        value={form.data.description}
                        onChange={(event) => form.setData('description', event.target.value)}
                        error={Boolean(form.errors.description)}
                        helperText={form.errors.description}
                    />

                    <TextField
                        select
                        id="status"
                        name="status"
                        label="Status"
                        value={form.data.status}
                        onChange={(event) => form.setData('status', event.target.value as ItemFormData['status'])}
                        error={Boolean(form.errors.status)}
                        helperText={form.errors.status}
                    >
                        {ITEM_STATUSES.map((option) => (
                            <MenuItem key={option.value} value={option.value}>
                                {option.label}
                            </MenuItem>
                        ))}
                    </TextField>

                    <Box
                        sx={{
                            display: 'flex',
                            flexDirection: { xs: 'column-reverse', sm: 'row' },
                            justifyContent: { sm: 'flex-end' },
                            gap: 1.5,
                            borderTop: 1,
                            borderColor: 'divider',
                            pt: 2.5,
                        }}
                    >
                        <Button component={Link} href="/items" variant="outline">
                            Cancel
                        </Button>
                        <Button type="submit" loading={form.processing}>
                            {form.processing ? 'Saving...' : isEdit ? 'Save Changes' : 'Create Item'}
                        </Button>
                    </Box>
                </Box>
            </Card>
        </Box>
    );
}
