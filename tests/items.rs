use app::features::items::Item;
use app::models::User;
use laravel::model::create;
use laravel::testing::prelude::*;

#[laravel::test]
async fn guests_are_redirected_to_login(app: Application) {
    app.get("/items").await.assert_redirect_to("/login");
    app.get("/items/create").await.assert_redirect_to("/login");
}

#[laravel::test]
async fn users_only_see_their_own_items(app: Application) -> laravel::Result<()> {
    let owner = User::factory().create().await?;
    let other = User::factory().create().await?;

    create!(Item {
        user: &owner,
        title: "Owner item",
        description: Some("Mine"),
        status: "active",
    })
    .await?;

    create!(Item {
        user: &other,
        title: "Other item",
        description: None,
        status: "draft",
    })
    .await?;

    app.get("/items")
        .acting_as(&owner)
        .await
        .assert_inertia()
        .component("items/index")
        .has_count("items.data", 1)
        .equals("items.data.0.title", "Owner item")
        .missing("items.data.0.user");

    app.get("/items?search=Other")
        .acting_as(&owner)
        .await
        .assert_inertia()
        .component("items/index")
        .has_count("items.data", 0);

    app.get("/items?status=draft")
        .acting_as(&owner)
        .await
        .assert_inertia()
        .component("items/index")
        .has_count("items.data", 0);

    Ok(())
}

#[laravel::test]
async fn users_can_create_update_and_delete_items(app: Application) -> laravel::Result<()> {
    let user = User::factory().create().await?;

    app.get("/items/create")
        .acting_as(&user)
        .await
        .assert_ok()
        .assert_inertia()
        .component("items/create");

    app.post("/items")
        .acting_as(&user)
        .form([
            ("title", "First item"),
            ("description", "Some details"),
            ("status", "draft"),
        ])
        .await
        .assert_redirect_to("/items");

    let item = Item::first_where(Item::user_id.eq(user.id))
        .await?
        .expect("item exists");
    assert_eq!(item.title, "First item");
    assert_eq!(item.status, "draft");

    app.get(format!("/items/{}/edit", item.id))
        .acting_as(&user)
        .await
        .assert_inertia()
        .component("items/edit")
        .equals("item.id", item.id);

    app.put(format!("/items/{}", item.id))
        .acting_as(&user)
        .json(json!({
            "title": "Updated item",
            "description": null,
            "status": "active",
        }))
        .await
        .assert_redirect_to("/items");

    let updated = Item::find_or_fail(item.id).await?;
    assert_eq!(updated.title, "Updated item");
    assert_eq!(updated.description, None);
    assert_eq!(updated.status, "active");

    app.delete(format!("/items/{}", item.id))
        .acting_as(&user)
        .await
        .assert_redirect_to("/items");

    assert!(Item::find(item.id).await?.is_none());

    Ok(())
}

#[laravel::test]
async fn item_mutations_are_validated(app: Application) -> laravel::Result<()> {
    let user = User::factory().create().await?;

    app.post("/items")
        .acting_as(&user)
        .form([("title", ""), ("description", ""), ("status", "bogus")])
        .await
        .assert_invalid(&["title", "status"]);

    let item = create!(Item {
        user: &user,
        title: "Valid",
        description: None,
        status: "draft",
    })
    .await?;

    app.put(format!("/items/{}", item.id))
        .acting_as(&user)
        .form([("title", ""), ("description", ""), ("status", "bogus")])
        .await
        .assert_invalid(&["title", "status"]);

    Ok(())
}

#[laravel::test]
async fn users_cannot_access_other_users_items(app: Application) -> laravel::Result<()> {
    let owner = User::factory().create().await?;
    let other = User::factory().create().await?;

    let item = create!(Item {
        user: &owner,
        title: "Private",
        description: None,
        status: "active",
    })
    .await?;

    app.get(format!("/items/{}/edit", item.id))
        .acting_as(&other)
        .await
        .assert_not_found();

    app.put(format!("/items/{}", item.id))
        .acting_as(&other)
        .json(json!({
            "title": "Hacked",
            "description": null,
            "status": "archived",
        }))
        .await
        .assert_not_found();

    app.delete(format!("/items/{}", item.id))
        .acting_as(&other)
        .await
        .assert_not_found();

    let unchanged = Item::find_or_fail(item.id).await?;
    assert_eq!(unchanged.title, "Private");
    assert_eq!(unchanged.status, "active");

    Ok(())
}
