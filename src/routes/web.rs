use laravel::auth::{Authenticate, RedirectIfAuthenticated};
use laravel::prelude::*;

use crate::features::auth::handlers as auth;
use crate::features::items::handlers as items;

pub fn routes(route: &mut Router) {
    route.middleware(RedirectIfAuthenticated).group(|route| {
        route.get("/login", auth::show_login);
        route.post("/login", auth::login);
        route.get("/register", auth::show_register);
        route.post("/register", auth::register);
    });

    route.middleware(Authenticate).group(|route| {
        route.get("/", items::index);
        route.post("/logout", auth::logout);

        route.get("/items", items::index);
        route.get("/items/create", items::create);
        route.post("/items", items::store);
        route.get("/items/{item}/edit", items::edit);
        route.put("/items/{item}", items::update);
        route.patch("/items/{item}", items::update);
        route.delete("/items/{item}", items::destroy);
    });

    route.fallback(async || laravel::abort(404));
}
