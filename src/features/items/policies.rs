use laravel::auth::{Access, policy};

use crate::features::items::models::Item;
use crate::models::User;

pub struct ItemPolicy;

#[policy]
impl ItemPolicy {
    pub fn view(user: &User, item: &Item) -> Access {
        Self::owns(user, item)
    }

    pub fn update(user: &User, item: &Item) -> Access {
        Self::owns(user, item)
    }

    pub fn delete(user: &User, item: &Item) -> Access {
        Self::owns(user, item)
    }
}

impl ItemPolicy {
    fn owns(user: &User, item: &Item) -> Access {
        if user.id == item.user_id {
            Access::allow()
        } else {
            Access::deny_as_not_found()
        }
    }
}
