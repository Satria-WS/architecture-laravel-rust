import { AppShell } from '../../components/layouts/app-shell';
import { ItemList } from '../../features/items/components/item-list';
import type { ItemFilters, ItemRecord, Paginator } from '../../features/items/types/item.types';

interface Props {
    items: Paginator<ItemRecord>;
    filters: ItemFilters;
}

export default function ItemsIndex({ items, filters }: Props) {
    return (
        <AppShell title="Items">
            <ItemList items={items} filters={filters} />
        </AppShell>
    );
}
