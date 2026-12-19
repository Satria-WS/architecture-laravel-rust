# Laravel for Rust Application

This is a full-stack Laravel for Rust application (`laravel-rust` 0.4, edition 2024, Rust 1.99+) with an Inertia v3 + React 19 + TypeScript + Tailwind v4 frontend. The backend uses PostgreSQL (`database-postgres` feature) with Redis and SQS features enabled, and `mimalloc` as the global allocator.

## Project Layout

- `src/lib.rs` — Library root; exposes `configure()` (ApplicationBuilder) and `create()` (Application), and re-exports `database/seeders/` via `#[path]`.
- `src/main.rs` — Binary entry point; sets the mimalloc allocator and runs `app::configure().run()`.
- `src/app.rs` — Application configuration (`Application::configure()`), migrations, schema, auth, routing, and middleware wiring.
- `src/routes/` — Route definitions (`web.rs`, `api.rs`, `channels.rs`).
- `src/http/handlers/` — Request handlers organized by resource.
- `src/http/middleware/` — Application middleware (including `HandleInertiaRequests`).
- `src/models/` — Database models and factories (e.g. `User` with `UserFactory`).
- `src/config/` — Application configuration structs and sections (`cors.rs`, `database.rs`, `services.rs`).
- `src/console/` — Console commands (`inspire.rs`) and scheduled tasks.
- `src/events/` & `src/listeners/` — Application events and listeners.
- `src/testing.rs` — Test application factory with testing env overrides (see Gotchas).
- `database/migrations/` — Forward-only Rust migrations (wired via `laravel::db::migrations!` in `src/app.rs`).
- `database/schema/` — Dumped schema snapshot (`laravel::db::schema!`).
- `database/seeders/` — Seeders (`#[seeder(default, without_events)]`).
- `resources/js/pages/` — Inertia React page components; `resources/js/app.tsx` is the entry.
- `resources/views/app.html` — Inertia root HTML template; `resources/css/app.css` — Tailwind entry.
- `tests/` — Feature and direct component tests (`#[laravel::test]`).

## Commands

- Run tests: `cargo test` (filter by name, e.g. `cargo test posts`)
- Run app commands: `laravel <command>` (e.g. `laravel route:list`, `laravel list`, `laravel migrate`), or `cargo run -- <command>` if the `laravel` CLI is not installed
- Lint Rust: `cargo clippy --all-targets` (CI uses `-- -D warnings`)
- Format Rust: `cargo fmt` (CI runs `cargo fmt --check`)
- Develop: `npm run dev` — runs three processes concurrently via nodemon: the server (`cargo run`, auto-restarts on `src`, migrations, schema, Cargo files, `.env`), a queue worker (`cargo run --quiet -- queue:work`), and Vite (`vp dev`)
- Typecheck frontend: `npm run types:check`
- Lint/format frontend: `npm run check` / `npm run check:fix` (vite-plus; CI runs both check and build)
- Build frontend assets: `npm run build` (or `npm run build:ssr` for SSR; run the SSR bundle with `npm run ssr`)

## Conventions

- Check the installed framework docs first. Never guess Laravel for Rust APIs from Laravel PHP or other Rust frameworks—use the `writing-laravel-rust-apps` skill to locate and read the exact Markdown docs for the installed `laravel-rust` version.
- Check sibling files before adding new code and match the application's existing patterns. Be disciplined about creating new folders—organize cleanly by domain, keep a model's factory and policy in the same file as the model, and group small sets of events or listeners together rather than splitting every type into its own file.
- Keep handlers lean and resource-oriented, using standard CRUD actions (`index`, `show`, `create`, `store`, `edit`, `update`, `destroy`). When an operation doesn't fit those verbs, create a focused sub-resource handler module rather than adding custom verb functions to an existing resource.
- Write expressive, direct, idiomatic Rust. Favor clear domain names, short cohesive functions, and shallow structure over layers of indirection (no speculative repositories or abstract wrappers). Use comments sparingly—only for a non-obvious *why*, never to narrate what the code does.
- Keep tests straightforward and focused on app behavior. Write HTTP feature tests (`app.get`, `app.post`, etc.) with subsystem fakes (`queue::fake`, `mail::fake`, etc.), and test jobs, listeners, and scheduled logic directly in their own test files. Verify changes with real tests rather than throwaway scripts, and do not test framework behavior itself.
- Formatting is enforced: Rust uses `max_width = 120` (`rustfmt.toml`); the frontend uses 4-space indent, single quotes, and width 120 (configured in `vite.config.ts`, checked by `npm run check`).

## Gotchas

- Setup: copy `.env.example` to `.env` and set `APP_KEY`; the app expects PostgreSQL at `DATABASE_URL` (default `postgres://postgres@127.0.0.1/laravel`). Node must be `^22.18.0 || ^24.11.0 || >=26.0.0`.
- Tests do not use `.env` as-is: `src/testing.rs` reads `.env.testing` or `.env`, then overrides envs (memory session/cache, `QUEUE_CONNECTION=sync`, `BROADCAST_CONNECTION=discard`, `BCRYPT_ROUNDS=4`, SSR off) and calls `refresh_database()`, so tests need a real (disposable) database but no Redis or queue worker.
- `build.rs` re-runs the build when `database/migrations` or `database/schema` change; migrations are registered in `src/app.rs` via `laravel::db::migrations!`, not auto-discovered.
- The `laravel` CLI is a separate tool from the `laravel-rust` crate; if not installed, use `cargo run -- <command>`.
- `.cargo/config.local.toml` is optional and gitignored; `.npmrc` sets `ignore-scripts=true`.

## Skills

Load the relevant skill under `.agents/skills/` when working on these areas:

- `writing-laravel-rust-apps` — Locating version-matched framework docs, application structure, resource handlers, action functions, and Rust style.
- `database-and-models` — Models, typed queries, relationships, forward-only migrations, schema builder, and factories.
- `validation-and-input` — Typed request bodies (`Valid<T>`), query structs (`Query<T>`), authorization hooks, and custom rules.
- `auth-and-authorization` — Session/request authentication, auth pages, `#[policy]` structs, and permission checks.
- `queues-and-workflows` — Queued jobs, durable workflows, events, listeners, and scheduled tasks.
- `testing-laravel-rust-apps` — Writing feature tests, database/factory/seeder setup, faking subsystems, and testing jobs and scheduled code directly.
- `inertia-frontend` — Building Inertia v3 + React + TypeScript pages, forms, shared props, and Vite Plus assets.
- `upgrading-laravel-rust` — Upgrading `laravel-rust` to the latest release and applying applicable changes from the bundled `docs/upgrade.md`.
