use crate::features::items::models::Item;
use crate::features::items::policies::ItemPolicy;

#[laravel::input(fills = Item)]
#[validate(authenticated)]
pub struct CreateItemRequest {
    #[validate(required, max_length(255))]
    pub title: String,
    #[validate(max_length(5000))]
    pub description: Option<String>,
    #[validate(required, one_of(["draft", "active", "archived"]))]
    pub status: String,
}

#[laravel::input(fills = Item)]
#[validate(authorize(ItemPolicy::update, route))]
pub struct UpdateItemRequest {
    #[validate(required, max_length(255))]
    pub title: String,
    #[validate(max_length(5000))]
    pub description: Option<String>,
    #[validate(required, one_of(["draft", "active", "archived"]))]
    pub status: String,
}
