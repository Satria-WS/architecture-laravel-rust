import { Link, useForm } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';
import type { FormEvent } from 'react';

import { Button } from '../../../components/ui/button';
import { Card } from '../../../components/ui/card';
import { Input } from '../../../components/ui/input';
import { Label } from '../../../components/ui/label';
import { cn } from '../../../lib/utils';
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
        <div className="mx-auto flex w-full max-w-2xl flex-col gap-4">
            <Link
                href="/items"
                className="inline-flex items-center gap-1.5 self-start text-sm font-medium text-text-secondary transition-colors duration-150 hover:text-text-primary"
            >
                <ArrowLeft size={15} strokeWidth={1.75} />
                Back to items
            </Link>

            <Card className="p-6 sm:p-8">
                <div className="mb-6 flex flex-col gap-1">
                    <h1 className="text-2xl font-semibold tracking-tight text-text-primary">
                        {isEdit ? 'Edit item' : 'Create item'}
                    </h1>
                    <p className="text-sm text-text-secondary">
                        {isEdit
                            ? 'Update the details below and save your changes.'
                            : 'Fill in the details below to create a new item.'}
                    </p>
                </div>

                <form onSubmit={submit} className="flex flex-col gap-5" noValidate>
                    <div className="flex flex-col gap-1.5">
                        <Label htmlFor="title">Title</Label>
                        <Input
                            id="title"
                            name="title"
                            type="text"
                            placeholder="e.g. Quarterly planning"
                            value={form.data.title}
                            onChange={(event) => form.setData('title', event.target.value)}
                            error={form.errors.title}
                            autoFocus
                        />
                        {form.errors.title ? (
                            <p role="alert" className="text-xs text-danger">
                                {form.errors.title}
                            </p>
                        ) : null}
                    </div>

                    <div className="flex flex-col gap-1.5">
                        <Label htmlFor="description">Description</Label>
                        <textarea
                            id="description"
                            name="description"
                            rows={5}
                            placeholder="Add optional details..."
                            value={form.data.description}
                            onChange={(event) => form.setData('description', event.target.value)}
                            aria-invalid={form.errors.description ? true : undefined}
                            className={cn(
                                'w-full resize-y rounded-lg border border-border bg-surface px-3 py-2 text-sm text-text-primary placeholder:text-text-secondary',
                                'focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/20 focus-visible:outline-none',
                                form.errors.description && 'border-danger',
                            )}
                        />
                        {form.errors.description ? (
                            <p role="alert" className="text-xs text-danger">
                                {form.errors.description}
                            </p>
                        ) : null}
                    </div>

                    <div className="flex flex-col gap-1.5">
                        <Label htmlFor="status">Status</Label>
                        <select
                            id="status"
                            name="status"
                            value={form.data.status}
                            onChange={(event) => form.setData('status', event.target.value as ItemFormData['status'])}
                            aria-invalid={form.errors.status ? true : undefined}
                            className={cn(
                                'h-10 w-full rounded-lg border border-border bg-surface px-3 text-sm text-text-primary',
                                'focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/20 focus-visible:outline-none',
                                form.errors.status && 'border-danger',
                            )}
                        >
                            {ITEM_STATUSES.map((option) => (
                                <option key={option.value} value={option.value}>
                                    {option.label}
                                </option>
                            ))}
                        </select>
                        {form.errors.status ? (
                            <p role="alert" className="text-xs text-danger">
                                {form.errors.status}
                            </p>
                        ) : null}
                    </div>

                    <div className="flex flex-col-reverse gap-3 border-t border-border pt-5 sm:flex-row sm:justify-end">
                        <Link
                            href="/items"
                            className="inline-flex h-10 items-center justify-center rounded-lg border border-border bg-surface px-4 text-sm font-medium text-text-primary transition-colors duration-150 hover:bg-surface-muted focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:outline-none"
                        >
                            Cancel
                        </Link>
                        <Button type="submit" loading={form.processing}>
                            {form.processing ? 'Saving...' : isEdit ? 'Save Changes' : 'Create Item'}
                        </Button>
                    </div>
                </form>
            </Card>
        </div>
    );
}
