# Laravel for Rust Application

Full-stack Laravel for Rust app (`laravel-rust` 0.4, edition 2024, Rust 1.99+) — an Auth + CRUD starter following "Bulletproof Feature-Based" architecture, with an Inertia v3 + React 19 + TypeScript + Tailwind v4 frontend (Vite Plus toolchain) and `mimalloc` as the global allocator. The library crate is named `app`; the binary is `architecture-laravel-rust`.

## Database

- Local dev defaults to **SQLite**: `DB_CONNECTION=sqlite`, `DATABASE_URL=sqlite://storage/app/database.sqlite?mode=rwc&journal_mode=wal&synchronous=normal` (see `.env.example`). Session/cache/queue also default to `database` drivers — no Redis or queue worker needed locally.
- Both `database-sqlite` and `database-postgres` features are compiled in; switching engines is a `.env` change only.
- **CI tests run against Postgres 18** (`.github/workflows/ci.yml` overrides `DATABASE_URL=postgres://postgres:password@127.0.0.1:5432/laravel`), so migrations and tests must pass on both SQLite and Postgres. Keep migrations portable: no engine-specific raw SQL unless branched on `tx.driver()`, explicit casts for Postgres, prefer `insert_returning_id()`.
- Production is Neon Postgres: `.github/workflows/migrate-neon.yml` (push to main / manual) builds a release binary and runs `migrate --force` using the `NEON_DATABASE_URL_DIRECT` secret. `Dockerfile.vercel` (Vercel container runtime) sets `DB_CONNECTION=postgres`.

## Project Layout

- `src/lib.rs` — library root; exposes `configure()` (ApplicationBuilder) and `create()` (Application), re-exports `database/seeders/` via `#[path]`.
- `src/main.rs` — binary entry point; sets the mimalloc allocator and runs `app::configure().run()`.
- `src/app.rs` — application wiring: migrations, schema, auth, routing, middleware, health endpoint `/up`.
- `src/features/<domain>/` — **domain code lives here** (`auth`, `items`): `handlers.rs`, `requests.rs`, `models.rs`, `policies.rs`, `queries.rs`. Routes in `src/routes/` are thin and only reference feature handlers; `src/http/handlers/` holds non-domain handlers (`welcome.rs`).
- `src/models/` — shared models + factories (`User` with `UserFactory`); domain models live inside their feature.
- `src/http/middleware/` — `HandleInertiaRequests` (shares `auth.user`, `name`, `status`) and `example_middleware`.
- `src/config/` — config sections (`cors.rs` — currently GET-only on `api/*` with no origins allowed, `database.rs`, `services.rs`).
- `src/console/` — commands (`inspire`) + hourly schedule; `src/events/`, `src/listeners/` — example event wiring.
- `src/testing.rs` — test application factory (see Gotchas).
- `database/migrations/` — forward-only Rust migrations, registered in `src/app.rs` (not auto-discovered); `database/schema/` — schema snapshot dir (currently empty); `database/seeders/` — `#[seeder(default, without_events)]`.
- `resources/js/features/<domain>/` — frontend domain code (components, hooks, api, types); `resources/js/pages/` — thin Inertia page components; `resources/js/components/{ui,layouts,errors}`, `lib/utils.ts` (`cn`), `types/shared-props.ts`. `resources/js/app.tsx` is the entry.
- `resources/views/app.html` — Inertia root template; `resources/css/app.css` — Tailwind entry + design tokens.

## Commands

- Run tests: `cargo test` (filter by name, e.g. `cargo test items`)
- Run app commands: `cargo run -- <command>` (e.g. `cargo run -- migrate`, `cargo run -- route:list`). The `laravel` CLI is a separate tool and is **not installed** on this machine; if it is, `laravel <command>` also works.
- Lint Rust: `cargo clippy --all-targets -- -D warnings` (CI); format: `cargo fmt` (CI runs `cargo fmt --check`)
- Develop: `npm run dev` — three processes via nodemon + concurrently: the server (`cargo run`, auto-restarts on `src`, migrations, schema, Cargo files, `.env`), a queue worker (`cargo run --quiet -- queue:work`), and Vite (`vp dev`)
- Frontend: `npm run types:check` (tsc), `npm run check` / `check:fix` (vite-plus lint + format), `npm run build` / `build:ssr` / `ssr`
- CI gates: rust job = fmt → clippy → test (Postgres service); frontend job = `npm ci` → types:check → check → build

## Conventions

- Check the installed framework docs first. Never guess Laravel for Rust APIs from Laravel PHP or other Rust frameworks — use the `writing-laravel-rust-apps` skill to locate and read the exact Markdown docs for the installed `laravel-rust` version.
- Feature-based boundaries: new domain code goes in `src/features/<domain>/` (backend) and `resources/js/features/<domain>/` (frontend); keep routes and pages thin and domain-free. Match sibling files' patterns before adding code.
- Handler pattern (see `src/features/items/handlers.rs`): `Authenticated<User>` extractor, `Valid<T>` typed input, `Query<T>` filters, `user.authorize(Policy::action, &model)`, `inertia::render` + `props!`, `inertia::flash`, `redirect!(index)`.
- Policies deny cross-user access with `Access::deny_as_not_found()` — tests assert 404, not 403.
- UI work follows `Design_plan.md` (single source of truth for the visual system, written in Indonesian): design tokens as CSS variables in `resources/css/app.css`, Tailwind + `clsx`/`tailwind-merge`, `sonner` toasts wired to Inertia flash props, `lucide-react` icons, one primary action per view. `Plan.md` is the implementation plan.
- Formatting is enforced: Rust `max_width = 120` (`rustfmt.toml`); frontend uses 4-space indent, single quotes, width 120 (`vite.config.ts` fmt, checked by `npm run check`). TS path alias `@/*` → `resources/js/*`.

## Gotchas

- Setup: copy `.env.example` to `.env` and set `APP_KEY`. Node must be `^22.18.0 || ^24.11.0 || >=26.0.0`. `.npmrc` sets `ignore-scripts=true`.
- Tests do not use `.env` as-is: `src/testing.rs` reads `.env.testing` or `.env`, then overrides (memory session/cache/feature/workflow stores, `QUEUE_CONNECTION=sync`, `BROADCAST_CONNECTION=discard`, `BCRYPT_ROUNDS=4`, SSR off, OTEL disabled) and calls `refresh_database()`. Each test gets an isolated database copy that rolls back (locally: numbered `storage/app/database_N.sqlite` files). Tests need a real (disposable) database but no Redis or queue worker; keep `refresh_database()` enabled.
- `build.rs` re-runs the build when `database/migrations` or `database/schema` change; migrations are registered in `src/app.rs` via `laravel::db::migrations!`, not auto-discovered.
- `.cargo/config.local.toml` is optional and gitignored (included from `.cargo/config.toml`).
- `CLAUDE.md` just points to this file.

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