use laravel::auth::Auth;
use laravel::auth::events::Registered;
use laravel::inertia::{self, Inertia, Page, props};
use laravel::model::create;
use laravel::prelude::*;
use laravel::rate_limit::Limit;

use crate::features::auth::requests::{LoginRequest, RegisterRequest};
use crate::features::items::handlers as items;
use crate::models::User;

#[laravel::auth::page(login)]
pub async fn show_login() -> Page {
    inertia::render("auth/login", props! {})
}

pub async fn login(auth: Auth<User>, Valid(form): Valid<LoginRequest>) -> laravel::Result<Redirect> {
    auth.attempt(&form.email, &form.password)
        .remember(form.remember)
        .throttle(Limit::per_minute(5))
        .await?;

    Ok(Redirect::intended(items::index, ()))
}

pub async fn show_register() -> Page {
    inertia::render("auth/register", props! {})
}

pub async fn register(auth: Auth<User>, Valid(form): Valid<RegisterRequest>) -> laravel::Result<Redirect> {
    let user = create!(User { ..form }).await?;

    laravel::event::dispatch(Registered { user: user.clone() }).await?;
    auth.login(&user).await?;

    inertia::flash("success", "Welcome! Your account has been created.")?;

    Ok(redirect!(items::index))
}

pub async fn logout(auth: Auth<User>, inertia: Inertia) -> laravel::Result<Redirect> {
    auth.logout().await?;

    inertia.clear_history();

    Ok(Redirect::to("/"))
}
