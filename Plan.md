# PROJECT IMPLEMENTATION PLAN: LARAVEL RUST AUTH + CRUD (BULLETPROOF)

## 1. PROJECT METADATA & OVERVIEW

* **Project Title**   : Laravel Rust Auth + CRUD Starter (Bulletproof Architecture)
* **Version / Date**  : `v1.2.0` - 2026-12-19
* **Core Purpose**    : A type-safe, high-performance full-stack monolith web application providing authentication and CRUD management, built with local SQLite development, automated GitHub Actions CI + Neon migration, and single-container deployment on Vercel Container Runtime (`Dockerfile.vercel`).
* **Target Roles**    : Guest, Authenticated User, Admin
* **Architecture**    : Full-Stack Monolith (`Laravel Rust v0.4.0` + `Inertia.js` + `React` + `TypeScript`) following **Bulletproof Feature-Based Architecture** (strict unidirectional imports, thin routing, isolated domain features)

## 2. DEPENDENCIES & INSTALLATION COMMANDS

Ensure prerequisites are installed: **Rust 1.99+**, **Node.js (22.18+ / 24.11+ / 26+)**, **Git**, C linker, and latest **Laravel CLI**.

### [Step 2.1] Create Laravel Rust Project
```bash
laravel new app-crud --rust
cd app-crud
```

### [Step 2.2] Configure Database Drivers in `Cargo.toml`
Enable both SQLite (local) and PostgreSQL (Neon production) so switching environments only requires `.env` changes:
```toml
[dependencies]
laravel-rust = { version = "0.4", features = ["database-sqlite", "database-postgres"] }
```

### [Step 2.3] Frontend UI & Icon Utilities (Inertia + React)
```bash
npm install lucide-react clsx tailwind-merge sonner
```

### [Step 2.4] Local Environment Setup (`.env`)
```env
APP_ENV=local
APP_DEBUG=true
APP_URL=http://127.0.0.1:8000

DB_CONNECTION=sqlite
DATABASE_URL=sqlite://storage/app/database.sqlite?mode=rwc&journal_mode=wal&synchronous=normal
SESSION_DRIVER=database
```

### [Step 2.5] Initialize Database & Run Dev Server
```bash
mkdir -p storage/app
laravel migrate
laravel dev
```

## 3. DATABASE SCHEMA & CORE ENTITIES

Define all migrations in `database/migrations/` using Laravel Rust's **Schema Builder** (`tx.schema().create(...)`) so they compile and run cleanly on both SQLite and PostgreSQL (Neon).

* **Entity 1: `users`**
  * Fields: `id` (PK), `name`, `email` (Unique), `password_hash`, `role` (`user` | `admin`), `email_verified_at` (Nullable), `created_at`, `updated_at`
* **Entity 2: `sessions`**
  * Built-in table for `SESSION_DRIVER=database` (mandatory for stateless containers like Vercel).
* **Entity 3: `items`** *(Replace with your domain entity, e.g., `posts`, `tasks`, `products`)*
  * Fields: `id` (PK), `user_id` (FK -> `users.id`), `title`, `description` (Nullable), `status` (`draft` | `active` | `archived`), `created_at`, `updated_at`
* **Relationships:**
  * One `User` has many `Items`.
  * Deleting a `User` cascades deletion to related `Items` (enforced via foreign key constraint).
* **SQLite ↔ Neon PostgreSQL Portability Rules:**
  * Never write engine-specific raw SQL unless branched with `match tx.driver() { Driver::Postgres => ..., Driver::Sqlite => ... }`.
  * Avoid implicit type casts in raw SQL (PostgreSQL requires explicit casts such as `$1::text`).
  * Use `insert_returning_id()` for created records and built-in helpers (`db::is_foreign_key_violation`, `db::is_check_violation`, `db::is_lost_connection`).

## 4. DIRECTORY STRUCTURE (BULLETPROOF FEATURE-BASED ARCHITECTURE)

Strictly enforce **Bulletproof** boundaries on both the Rust backend (`src/`) and React/Inertia frontend (`resources/js/`). Keep routes and pages thin and domain-free.

```text
├── .github/
│   └── workflows/
│       ├── ci.yml                    # Automated lint, typecheck, test, build (PR & push)
│       └── migrate-neon.yml          # Safe Neon migration via direct/unpooled URL
├── Dockerfile.vercel                 # Multi-stage monolith container for Vercel Runtime
├── .dockerignore                     # Exclude target/, node_modules/, .env, storage/*.sqlite
├── Cargo.toml                        # Rust dependencies & database feature flags
├── database/
│   ├── migrations/                   # Embedded Schema Builder migrations (SQLite + PG)
│   └── seeders/                      # Initial seed data scripts
├── storage/
│   └── app/
│       └── database.sqlite           # Local SQLite database (gitignored)
├── src/                              # RUST BACKEND
│   ├── main.rs                       # Application entrypoint & bootstrap
│   ├── routes/
│   │   └── web.rs                    # 1. THIN ROUTING LAYER (URLs, Auth Middleware, Binding)
│   ├── features/                     # 2. BACKEND DOMAIN LAYER (Grouped by feature)
│   │   ├── auth/
│   │   │   ├── handlers.rs           # login, register, logout handlers
│   │   │   ├── requests.rs           # #[laravel::input] validation structs
│   │   │   └── policies.rs           # Authorization policies
│   │   └── items/
│   │       ├── handlers.rs           # index, show, store, update, destroy
│   │       ├── queries.rs            # User-scoped read queries
│   │       ├── models.rs             # #[model] definition
│   │       ├── requests.rs           # #[laravel::input] + #[validate(...)]
│   │       └── policies.rs           # Ownership checks (item.user_id == user.id)
│   └── config/
│       └── database.rs               # DB pool & Neon PostgresOptions helpers
├── resources/js/                     # REACT + INERTIA FRONTEND (BULLETPROOF)
│   ├── app.tsx                       # Inertia root entrypoint
│   ├── pages/                        # 1. THIN PAGE LAYER (Matches Inertia routes)
│   │   ├── auth/
│   │   │   ├── login.tsx             # Renders LoginForm from features/auth
│   │   │   └── register.tsx          # Renders RegisterForm from features/auth
│   │   └── items/
│   │       ├── index.tsx             # Renders ItemList from features/items
│   │       ├── create.tsx            # Renders ItemForm from features/items
│   │       └── edit.tsx              # Renders ItemForm from features/items
│   ├── features/                     # 2. FRONTEND DOMAIN LAYER (Isolated modules)
│   │   ├── auth/
│   │   │   ├── api/                  # Inertia form/precognition hooks
│   │   │   ├── components/           # login-form.tsx, register-form.tsx
│   │   │   └── types/                # auth.types.ts
│   │   └── items/
│   │       ├── api/                  # create/update/delete Inertia actions
│   │       ├── components/           # item-list.tsx, item-form.tsx, item-card.tsx
│   │       ├── hooks/                # use-item-filters.ts
│   │       └── types/                # item.types.ts
│   ├── components/                   # 3. SHARED UI LAYER (Domain-agnostic)
│   │   ├── ui/                       # Base primitives (button, input, card, modal)
│   │   ├── layouts/                  # app-shell.tsx, auth-layout.tsx
│   │   └── errors/                   # error-fallback.tsx, empty-state.tsx
│   ├── lib/                          # 4. UTILITIES & CONFIG
│   │   └── utils.ts                  # cn(), date/status formatters
│   └── types/                        # 5. GLOBAL TYPES
│       └── shared-props.ts           # Shared Inertia props (auth user, flash messages)
├── .env                              # Local environment secrets (gitignored)
└── .env.example                      # Safe template for local & production env vars
```

## 5. FEATURE SPECIFICATIONS (HANDLERS, QUERIES & ACTIONS)

### [Feature 1: `auth`]
* **Routes (`src/routes/web.rs`):**
  * `GET /login`, `POST /login` (with built-in login throttling)
  * `GET /register`, `POST /register`
  * `POST /logout`
* **Security:**
  * Built-in session authentication (`SESSION_DRIVER=database`), password hashing, and auth events (`v0.4.0`).

### [Feature 2: `items` (CRUD)]
* **Queries (`src/features/items/queries.rs`):**
  * `list_user_items(user_id, search, status, page)` : Fetch paginated records scoped strictly to `user_id`.
  * `find_user_item(user_id, item_id)` : Fetch single record via route model binding & ownership policy.
* **Handlers (`src/features/items/handlers.rs`):**
  * `index`   : Call `list_user_items` -> Return Inertia page `items/index` with typed props.
  * `store`   : Validate `#[laravel::input]` -> Insert with `user_id` -> Redirect with flash message.
  * `update`  : Authorize policy -> Validate input -> Update DB -> Redirect with flash message.
  * `destroy` : Authorize policy -> Delete DB -> Redirect with flash message.

## 6. STRICT CODING RULES & AI AGENT GUARDRAILS (BULLETPROOF)

### [Rule 1] Unidirectional Import Flow (100% Bulletproof)
* **Allowed flow:** `shared` (`components/`, `lib/`, `types/`) → `features/` → `pages/` (`app.tsx`).
* **Forbidden:**
  * `features/` MUST NOT import from `pages/`.
  * **NO cross-feature imports** (e.g., `features/items` cannot import directly from `features/auth`). Compose cross-feature UI inside `pages/` or move shared primitives to `components/` / `lib/`.

### [Rule 2] Naming Conventions
* **Frontend files & folders:** `kebab-case` (e.g., `item-form.tsx`, `use-item-filters.ts`).
* **React components & TS types:** `PascalCase` (`ItemForm`, `ItemRecord`).
* **Rust modules & functions:** `snake_case`; Structs/Enums: `PascalCase`.

### [Rule 3] Thin Routing & Thin Pages
* `src/routes/web.rs` and `resources/js/pages/**/*.tsx` contain zero business logic or raw SQL queries. They only wire middleware, feature handlers, and feature UI components.

### [Rule 4] Server-Side Validation & Data Isolation
* Validate 100% of mutating inputs on the server using `#[laravel::input]` and `#[validate(...)]` (optionally paired with Precognition for live form feedback).
* Enforce authorization policies on every `show`, `update`, and `destroy` route (`item.user_id == auth.user.id`) to prevent IDOR vulnerabilities.

### [Rule 5] Keep AI Agent Guides in Sync
* Follow the project's built-in `AGENTS.md` / `CLAUDE.md` and `.agents/skills/` matching your `Cargo.lock` version so generated code stays aligned with `laravel-rust v0.4.0`.

## 7. GITHUB CI/CD & VERCEL CONTAINER DEPLOYMENT (FULL-STACK MONOLITH)

This project deploys as **1 unified monolith container** on **Vercel Container Runtime** using `Dockerfile.vercel`. No CORS, no split frontend/backend URLs, and zero extra hosting dashboards.

### 4 Mandatory Vercel Container Rules
1. **Use `Dockerfile.vercel` (not plain `Dockerfile`)** so Vercel forces Container Runtime instead of auto-detecting React/Vite from `package.json`.
2. **Match Port & Host:** Set `SERVER_HOST=0.0.0.0` and `SERVER_PORT=80` (Vercel's default container port) with `EXPOSE 80`.
3. **Stay Stateless:** Keep `SESSION_DRIVER=database` (Neon `sessions` table). Never write persistent files or sessions to local `storage/` disk.
4. **Automate Neon Migrations via GitHub Actions:** Run `./app-crud migrate --force` with the **direct/unpooled** Neon URL inside GitHub Actions on push to `main`.

### Required GitHub Repository Secrets
Add these under **GitHub Repo → Settings → Secrets and variables → Actions**:

| Secret Name | Purpose |
| :--- | :--- |
| `NEON_DATABASE_URL_DIRECT` | Neon **direct/unpooled** URL used exclusively for `migrate --force` |

### Required Vercel Project Environment Variables
Add these under **Vercel Project → Settings → Environment Variables (Production)**:

| Variable | Value / Notes |
| :--- | :--- |
| `APP_ENV` | `production` |
| `APP_DEBUG` | `false` |
| `APP_KEY` | `base64:...` (generated locally) |
| `SESSION_DRIVER` | `database` |
| `DB_CONNECTION` | `postgres` |
| `DATABASE_URL` | `postgres://<user>:<pass>@<host-pooler>.neon.tech/<db>?sslmode=require&statement_cache_capacity=0` |
| `SERVER_HOST` | `0.0.0.0` |
| `SERVER_PORT` | `80` |

### `Dockerfile.vercel` (Multi-Stage Monolith Build)
```dockerfile
# Stage 1: Build frontend assets (Vite + React + Inertia)
FROM node:22-bookworm-slim AS frontend
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# Stage 2: Build Rust binary (matches Debian bookworm GLIBC)
FROM rust:1.99-bookworm AS backend
WORKDIR /app
COPY . .
COPY --from=frontend /app/public ./public
RUN cargo build --release

# Stage 3: Minimal runtime container
FROM debian:bookworm-slim AS runtime
WORKDIR /app
RUN apt-get update && apt-get install -y --no-install-recommends ca-certificates \
    && rm -rf /var/lib/apt/lists/*
COPY --from=backend /app/target/release/app-crud ./app-crud
COPY --from=frontend /app/public ./public
COPY --from=backend /app/resources/views ./resources/views
RUN mkdir -p storage/app storage/logs

ENV SERVER_HOST=0.0.0.0
ENV SERVER_PORT=80
EXPOSE 80
CMD ["./app-crud"]
```

### Workflow 1: `.github/workflows/ci.yml` (Quality Gate — PR & Push)
```yaml
name: CI Quality Gate

on:
  pull_request:
    branches: [main]
  push:
    branches: [main]

jobs:
  frontend-check:
    name: Frontend Typecheck & Build
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '22'
          cache: 'npm'
      - run: npm ci
      - run: npx tsc --noEmit
      - run: npm run build

  rust-check:
    name: Rust Format, Lint, Test & Build
    runs-on: ubuntu-latest
    env:
      DB_CONNECTION: sqlite
      DATABASE_URL: sqlite://storage/app/ci.sqlite?mode=rwc
    steps:
      - uses: actions/checkout@v4
      - uses: dtolnay/rust-toolchain@stable
        with:
          components: rustfmt, clippy
      - uses: Swatinem/rust-cache@v2
      - run: mkdir -p storage/app
      - run: cargo fmt --all -- --check
      - run: cargo clippy --all-targets -- -D warnings
      - run: cargo test
```

### Workflow 2: `.github/workflows/migrate-neon.yml` (Automatic Neon Migration)
```yaml
name: Migrate Neon PostgreSQL

on:
  push:
    branches: [main]
  workflow_dispatch:

concurrency:
  group: neon-migrate
  cancel-in-progress: false

jobs:
  migrate:
    name: Run Migrations (Direct URL)
    runs-on: ubuntu-latest
    environment: production
    steps:
      - uses: actions/checkout@v4
      - uses: dtolnay/rust-toolchain@stable
      - uses: Swatinem/rust-cache@v2
      - name: Build release binary
        run: cargo build --release
      - name: Migrate Neon (unpooled)
        env:
          DATABASE_URL: ${{ secrets.NEON_DATABASE_URL_DIRECT }}
        run: ./target/release/app-crud migrate --force
```

## 8. STEP-BY-STEP EXECUTION PLANNING (MICRO-STEPS FOR LOCAL AI)
add mark[x] if done

> **Aturan Eksekusi untuk AI Lokal:** Kerjakan **1 langkah kecil** saja per prompt. Jangan lanjut ke langkah berikutnya sebelum perintah verifikasi (`verify`) lulus tanpa error.

### [PHASE 1] Project Setup & Local SQLite Infrastructure
* **[x] 1.1 — Scaffold Project**
  * **Action:** Jalankan `laravel new app-crud --rust && cd app-crud`.
  * **Verify:** Pastikan file `Cargo.toml` dan `src/main.rs` tersedia.
* **[x] 1.2 — Configure Database Features**
  * **Action:** Edit `Cargo.toml`, aktifkan fitur `["database-sqlite", "database-postgres"]` pada dependency `laravel-rust`.
  * **Verify:** Jalankan `cargo check`.
* **[x] 1.3 — Setup Local SQLite `.env`**
  * **Action:** Buat folder `storage/app/`, lalu set `DB_CONNECTION=sqlite`, `SESSION_DRIVER=database`, dan `DATABASE_URL=sqlite://storage/app/database.sqlite?mode=rwc&journal_mode=wal&synchronous=normal` di `.env` (salin template aman ke `.env.example`).
  * **Verify:** Pastikan `.env` terdaftar di `.gitignore`.
* **[x] 1.4 — Install Frontend Utilities**
  * **Action:** Jalankan `npm install lucide-react clsx tailwind-merge sonner`.
  * **Verify:** Cek `package.json` dan jalankan `npm run build` singkat.
* **[x] 1.5 — Migration: `users` & `sessions` Tables**
  * **Action:** Pastikan migrasi `users` dan `sessions` di `database/migrations/` memakai `tx.schema().create(...)`.
  * **Verify:** Jalankan `laravel migrate`.
* **[x] 1.6 — Migration: `items` Table**
  * **Action:** Buat migrasi `items` di `database/migrations/` menggunakan `tx.schema().create(...)` dengan kolom: `id`, `user_id` (FK -> `users.id`, cascade delete), `title`, `description` (nullable), `status`, `created_at`, `updated_at`.
  * **Verify:** Jalankan `laravel migrate` dan pastikan file `storage/app/database.sqlite` terbentuk.
* **[x] 1.7 — Boot Smoke Test**
  * **Action:** Jalankan `laravel dev`.
  * **Verify:** Buka `http://127.0.0.1:8000` dan pastikan aplikasi tampil tanpa error di terminal.

### [PHASE 2] Shared UI & Authentication Feature
* **[x] 2.1 — Shared Frontend Foundation**
  * **Action:** Buat `resources/js/lib/utils.ts` (`cn()` helper) dan `resources/js/types/shared-props.ts` (`auth.user`, `flash`).
  * **Verify:** Pastikan tidak ada error TypeScript (`npx tsc --noEmit`).
* **[x] 2.2 — Shared Layout & Empty State**
  * **Action:** Buat `resources/js/components/layouts/auth-layout.tsx`, `app-shell.tsx`, dan `resources/js/components/errors/empty-state.tsx`.
  * **Verify:** Pastikan tidak ada import dari `features/` atau `pages/`.
* **[x] 2.3 — Backend Auth Requests & Handlers**
  * **Action:** Buat `src/features/auth/requests.rs` (`#[laravel::input]` untuk login & register) dan `src/features/auth/handlers.rs` (login, register, logout).
  * **Verify:** Jalankan `cargo check`.
* **[x] 2.4 — Backend Auth Routes**
  * **Action:** Daftarkan `GET/POST /login` (dengan login throttling), `GET/POST /register`, dan `POST /logout` di `src/routes/web.rs`.
  * **Verify:** Jalankan `cargo check`.
* **[x] 2.5 — Frontend Auth Types & Components**
  * **Action:** Buat `resources/js/features/auth/types/auth.types.ts`, `components/login-form.tsx`, dan `components/register-form.tsx`.
  * **Verify:** Pastikan tidak ada cross-feature import dan jalankan `npx tsc --noEmit`.
* **[x] 2.6 — Thin Auth Pages**
  * **Action:** Buat `resources/js/pages/auth/login.tsx` dan `register.tsx` yang hanya merender form dari `features/auth/` di dalam `auth-layout.tsx`.
  * **Verify:** Uji registrasi, login, dan logout secara manual di browser.

### [PHASE 3] Core CRUD Feature (`items`)
* **[x] 3.1 — Backend Model (`models.rs`)**
  * **Action:** Buat `src/features/items/models.rs` dengan definisi `#[model]` untuk tabel `items`.
  * **Verify:** Jalankan `cargo check`.
* **[x] 3.2 — Backend Validation (`requests.rs`)**
  * **Action:** Buat `src/features/items/requests.rs` dengan struct `CreateItemRequest` dan `UpdateItemRequest` (`#[laravel::input]`, `#[validate(...)]`).
  * **Verify:** Jalankan `cargo check`.
* **[x] 3.3 — Backend Authorization (`policies.rs`)**
  * **Action:** Buat `src/features/items/policies.rs` untuk memastikan `item.user_id == auth.user.id` pada aksi `show`, `update`, dan `destroy`.
  * **Verify:** Jalankan `cargo check`.
* **[x] 3.4 — Backend Scoped Queries (`queries.rs`)**
  * **Action:** Buat `src/features/items/queries.rs` berisi `list_user_items(user_id, search, status, page)` dan `find_user_item(user_id, item_id)`.
  * **Verify:** Jalankan `cargo check`.
* **[x] 3.5 — Backend Handlers (`handlers.rs`)**
  * **Action:** Buat `src/features/items/handlers.rs` berisi `index`, `create`, `store`, `edit`, `update`, `destroy` (mengembalikan Inertia props atau redirect + flash message).
  * **Verify:** Jalankan `cargo check`.
* **[x] 3.6 — Register Protected Routes**
  * **Action:** Daftarkan route CRUD `/items` dengan auth middleware di `src/routes/web.rs`.
  * **Verify:** Jalankan `cargo check` dan pastikan akses `/items` tanpa login diarahkan ke `/login`.
* **[x] 3.7 — Frontend Item Types & API Hooks**
  * **Action:** Buat `resources/js/features/items/types/item.types.ts` dan helper form Inertia di `resources/js/features/items/api/`.
  * **Verify:** Jalankan `npx tsc --noEmit`.
* **[x] 3.8 — Frontend Item Components**
  * **Action:** Buat `resources/js/features/items/components/item-card.tsx`, `item-list.tsx` (dengan empty state), dan `item-form.tsx` (reusable untuk create/edit).
  * **Verify:** Pastikan tidak ada import dari `features/auth/` atau `pages/`.
* **[x] 3.9 — Thin Item Pages**
  * **Action:** Buat `resources/js/pages/items/index.tsx`, `create.tsx`, dan `edit.tsx` yang hanya menghubungkan props ke komponen `features/items/`.
  * **Verify:** Uji alur penuh Create → Read → Update → Delete di browser.

### [PHASE 4] Resilience, UX Polish & Local Verification
* **[x] 4.1 — Toast Notifications**
  * **Action:** Hubungkan `sonner` (`<Toaster />`) di layout/root Inertia dengan prop `flash` (`success`/`error`).
  * **Verify:** Uji create/update/delete dan pastikan toast muncul.
* **[x] 4.2 — Guardrail Audit (Bulletproof Check)**
  * **Action:** Pastikan tidak ada import silang antar `features/`, tidak ada query DB di `src/routes/web.rs`, dan semua mutasi tervalidasi di server.
  * **Verify:** Review import di `resources/js/features/`.
* **[x] 4.3 — Full Build Verification**
  * **Action:** Jalankan `npx tsc --noEmit && npm run build && cargo build --release`.
  * **Verify:** Semua perintah selesai dengan exit code `0`.

### [PHASE 5] Production Setup: Neon PostgreSQL & `Dockerfile.vercel`
* **[x] 5.1 — Prepare Neon Dev Branch**
  * **Action:** Buat **dev branch** di Neon Console untuk uji coba PostgreSQL sebelum produksi.
  * **Verify:** Salin dua URL koneksi: **direct/unpooled** dan **pooled** (`-pooler`).
* **[x] 5.2 — Create `Dockerfile.vercel` & `.dockerignore`**
  * **Action:** Buat `Dockerfile.vercel` sesuai template di Section 7 (`SERVER_HOST=0.0.0.0`, `SERVER_PORT=80`, `EXPOSE 80`) dan `.dockerignore` (mengecualikan `target/`, `node_modules/`, `.env`, `storage/app/*.sqlite`).
  * **Verify:** Pastikan base OS build dan runtime sama-sama `debian:bookworm`.
* **[x] 5.3 — Test Initial Migration on Neon**
  * **Action:** Jalankan migrasi dengan flag `--force` menggunakan URL **direct/unpooled**:
    ```bash
    DATABASE_URL='postgres://<user>:<pass>@<host-direct>.neon.tech/<db>?sslmode=require' ./app-crud migrate --force
    ```
  * **Verify:** Pastikan tabel `users`, `sessions`, dan `items` muncul di Neon Console.

### [PHASE 6] GitHub Actions CI + Vercel Container Deploy
* **[x] 6.1 — Create CI Quality Gate Workflow**
  * **Action:** Buat `.github/workflows/ci.yml` sesuai Section 7 (`frontend-check` dan `rust-check`).
  * **Verify:** Pastikan sintaks YAML valid dan tidak ada secret hard-coded.
* **[x] 6.2 — Create Neon Auto-Migration Workflow**
  * **Action:** Buat `.github/workflows/migrate-neon.yml` sesuai Section 7.
  * **Verify:** Pastikan `concurrency` aktif dan menggunakan `secrets.NEON_DATABASE_URL_DIRECT`.
* **[ ] 6.3 — Configure GitHub Secrets & Branch Protection**
  * **Action:** Tambahkan `NEON_DATABASE_URL_DIRECT` di GitHub Secrets. Aktifkan *Branch Protection Rule* pada `main` (wajib lulus `frontend-check` dan `rust-check`).
  * **Verify:** Buat PR uji coba dan pastikan tombol merge terkunci sampai CI hijau.
* **[ ] 6.4 — Connect Repo to Vercel Container & First Deploy**
  * **Action:** Import repo GitHub ke Vercel (Container Runtime akan otomatis mendeteksi `Dockerfile.vercel`). Masukkan semua Environment Variables dari Section 7 (`DATABASE_URL` **pooled** dengan `statement_cache_capacity=0`, `SESSION_DRIVER=database`, `SERVER_HOST=0.0.0.0`, `SERVER_PORT=80`).
  * **Verify:** Deploy sukses dan uji registrasi, login, CRUD, serta isolasi data antar user di URL produksi Vercel.