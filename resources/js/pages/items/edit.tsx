import { AppShell } from '../../components/layouts/app-shell';
import { itemEditUrl } from '../../features/items/api/item-actions';
import { ItemForm } from '../../features/items/components/item-form';
import type { ItemRecord } from '../../features/items/types/item.types';

interface Props {
    item: ItemRecord;
}

export default function ItemsEdit({ item }: Props) {
    return (
        <AppShell title="Edit Item">
            <ItemForm mode="edit" item={item} actionUrl={itemEditUrl(item.id)} />
        </AppShell>
    );
}
