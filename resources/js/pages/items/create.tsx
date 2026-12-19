import { AppShell } from '../../components/layouts/app-shell';
import { ItemForm } from '../../features/items/components/item-form';

export default function ItemsCreate() {
    return (
        <AppShell title="Create Item">
            <ItemForm mode="create" actionUrl="/items" />
        </AppShell>
    );
}
