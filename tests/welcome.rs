use laravel::testing::prelude::*;

#[laravel::test]
async fn the_welcome_route_redirects_to_items(app: Application) {
    app.get("/").await.assert_redirect_to("/items");
}
