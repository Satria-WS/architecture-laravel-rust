use laravel::pagination::Paginator;
use serde::Serialize;

use crate::features::items::models::Item;

#[laravel::query]
#[derive(Serialize)]
pub struct ItemFilters {
    #[validate(max_length(100))]
    pub search: Option<String>,
    #[validate(one_of(["draft", "active", "archived"]))]
    pub status: Option<String>,
}

pub async fn list_user_items(
    user_id: u64,
    search: Option<&str>,
    status: Option<&str>,
    page: Option<u64>,
) -> laravel::Result<Paginator<Item>> {
    Item::query()
        .filter(Item::user_id.eq(user_id))
        .filter(Item::title.contains_if_some(search))
        .filter(Item::status.eq_if_some(status))
        .order_by(Item::created_at.desc())
        .order_by(Item::id.desc())
        .paginate(9)
        .page(page)
        .await
}

pub async fn find_user_item(user_id: u64, item_id: u64) -> laravel::Result<Item> {
    Item::query()
        .filter(Item::id.eq(item_id) & Item::user_id.eq(user_id))
        .first_or_fail()
        .await
}
