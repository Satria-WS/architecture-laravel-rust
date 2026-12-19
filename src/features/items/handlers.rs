use laravel::inertia::{self, Page, props};
use laravel::model::{create, update};
use laravel::prelude::*;

use crate::features::items::models::Item;
use crate::features::items::policies::ItemPolicy;
use crate::features::items::queries::{self, ItemFilters};
use crate::features::items::requests::{CreateItemRequest, UpdateItemRequest};
use crate::models::User;

#[laravel::auth::page(home)]
pub async fn index(
    Authenticated(user): Authenticated<User>,
    Query(filters): Query<ItemFilters>,
) -> laravel::Result<Page> {
    let items = queries::list_user_items(user.id, filters.search.as_deref(), filters.status.as_deref(), None)
        .await?
        .appends(&filters);

    Ok(inertia::render("items/index", props! { items, filters }))
}

pub async fn create() -> Page {
    inertia::render("items/create", props! {})
}

pub async fn store(
    Authenticated(user): Authenticated<User>,
    Valid(input): Valid<CreateItemRequest>,
) -> laravel::Result<Redirect> {
    create!(Item { user: &user, ..input }).await?;

    inertia::flash("success", "Item created.")?;

    Ok(redirect!(index))
}

pub async fn edit(Authenticated(user): Authenticated<User>, item: Item) -> laravel::Result<Page> {
    user.authorize(ItemPolicy::update, &item).await?;

    Ok(inertia::render("items/edit", props! { item }))
}

pub async fn update(mut item: Item, Valid(input): Valid<UpdateItemRequest>) -> laravel::Result<Redirect> {
    update!(item { ..input }).await?;

    inertia::flash("success", "Item updated.")?;

    Ok(redirect!(index))
}

pub async fn destroy(Authenticated(user): Authenticated<User>, item: Item) -> laravel::Result<Redirect> {
    user.authorize(ItemPolicy::delete, &item).await?;

    item.delete().await?;

    inertia::flash("success", "Item deleted.")?;

    Ok(redirect!(index))
}
