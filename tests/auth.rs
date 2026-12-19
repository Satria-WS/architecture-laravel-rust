use app::models::User;
use laravel::model::create;
use laravel::testing::prelude::*;

#[laravel::test]
async fn guests_can_register_and_are_logged_in(app: Application) -> laravel::Result<()> {
    let response = app
        .post("/register")
        .form([
            ("name", "Taylor"),
            ("email", "Taylor@Example.com"),
            ("password", "password123"),
            ("password_confirmation", "password123"),
        ])
        .await;

    response.assert_redirect_to("/items").assert_authenticated();

    let user = User::first_where(User::email.eq("taylor@example.com"))
        .await?
        .expect("user exists");
    assert_eq!(user.name, "Taylor");
    assert_eq!(user.role, "user");

    Ok(())
}

#[laravel::test]
async fn registration_validates_input(app: Application) {
    app.post("/register")
        .form([
            ("name", ""),
            ("email", "not-an-email"),
            ("password", "short"),
            ("password_confirmation", "different"),
        ])
        .await
        .assert_invalid(&["name", "email", "password"]);
}

#[laravel::test]
async fn users_can_login_and_logout(app: Application) -> laravel::Result<()> {
    let user = create!(User::factory() { password: "password" }).await?;

    let response = app
        .post("/login")
        .form([
            ("email", user.email.as_str()),
            ("password", "password"),
            ("remember", "1"),
        ])
        .await;

    response.assert_redirect_to("/items").assert_authenticated_as(&user);

    app.post("/logout")
        .acting_as(&user)
        .await
        .assert_redirect_to("/")
        .assert_guest();

    Ok(())
}

#[laravel::test]
async fn invalid_credentials_are_rejected(app: Application) -> laravel::Result<()> {
    let user = User::factory().create().await?;

    app.post("/login")
        .form([("email", user.email.as_str()), ("password", "wrong-password")])
        .await
        .assert_invalid(&["email"])
        .assert_guest();

    Ok(())
}

#[laravel::test]
async fn authenticated_users_are_redirected_away_from_auth_pages(app: Application) -> laravel::Result<()> {
    let user = User::factory().create().await?;

    app.get("/login").acting_as(&user).await.assert_redirect_to("/items");
    app.get("/register").acting_as(&user).await.assert_redirect_to("/items");

    Ok(())
}
