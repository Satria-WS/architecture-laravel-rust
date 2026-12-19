# UI/UX DESIGN IMPLEMENTATION PLAN: LARAVEL RUST AUTH + CRUD (BULLETPROOF)

> **Single Source of Truth:** Dokumen ini mengatur seluruh sistem visual (warna, tipografi, spacing, layout, komponen, dan micro-steps UI) untuk proyek **Laravel Rust Auth + CRUD** (`resources/js/`). Ikuti aturan ini agar hasil implementasi dari AI lokal terlihat rapi, modern, responsif, dan konsisten dengan arsitektur **Bulletproof Feature-Based**.

## 1. DESIGN DIRECTION & BRAND IDENTITY

* **Project Title**   : Laravel Rust Auth + CRUD Starter (`app-crud`)
* **Design Style**    : Clean Minimalist / Modern SaaS (Linear & Vercel-inspired)
* **Mood / Tone**     : Professional, Crisp, Calm, Fast, High-Contrast
* **Theme Support**   : Light Mode Default (siap dikembangkan ke Dark Mode via CSS variables)
* **Visual References**: Linear, Vercel Dashboard, Stripe Dashboard
* **UI Library**      : Tailwind CSS + Utility Helpers (`clsx`, `tailwind-merge`)
* **Notifications**   : `sonner` (`<Toaster />` terhubung ke Inertia `flash` props)
* **Icon Set**        : `lucide-react` (`strokeWidth: 1.75`, ukuran default `16px` / `18px`)

### 3 Golden Rules for This Project
1. **Whitespace over Borders:** Gunakan ruang kosong (`padding`/`gap`) dan perbedaan surface warna tipis untuk memisahkan elemen, hindari menumpuk garis border gelap.
2. **One Primary Action per View:** Setiap halaman hanya memiliki **1 tombol aksi utama (solid)**; aksi sekunder gunakan varian `outline` atau `ghost` (contoh: di `/items`, hanya tombol **"+ New Item"** yang solid).
3. **Predictable Hierarchy:** Judul halaman, subjudul, konten utama, dan metadata (`created_at`, status) harus memiliki kontras ukuran dan warna yang jelas.

---

## 2. DESIGN TOKENS (COLOR, TYPOGRAPHY, SPACING, RADIUS)

### 2.1 Color Palette
Definisikan sebagai CSS variables di file CSS global Vite/Tailwind (`resources/css/app.css`) agar tidak ada warna hex acak di komponen:

| Token Role | Light Mode | Dark Mode (Optional) | Usage |
| :--- | :--- | :--- | :--- |
| `background` | `#F8FAFC` | `#09090B` | Kanvas utama halaman |
| `surface / card` | `#FFFFFF` | `#111113` | Card, modal, dropdown, sidebar |
| `surface-muted` | `#F1F5F9` | `#18181B` | Hover state, header tabel, input bg |
| `border` | `#E2E8F0` | `#27272A` | Garis pemisah tipis (`1px`) |
| `text-primary` | `#0F172A` | `#FAFAFA` | Judul, teks utama, angka penting |
| `text-secondary` | `#64748B` | `#A1A1AA` | Label, deskripsi, metadata, placeholder |
| `primary` | `#0F172A` | `#FAFAFA` | Tombol utama, active nav, focus ring |
| `primary-foreground` | `#FFFFFF` | `#09090B` | Teks di atas warna `primary` |
| `success` | `#16A34A` | `#22C55E` | Badge status `active`, toast sukses |
| `warning` | `#D97706` | `#F59E0B` | Badge status `draft`, peringatan ringan |
| `danger / destructive` | `#DC2626` | `#EF4444` | Error validasi, tombol **Delete**, toast error |

### 2.2 Typography Scale
* **Font Family (UI/Body):** `Inter` (fallback: `system-ui, sans-serif`)
* **Font Family (Mono/Numbers):** `JetBrains Mono` (gunakan `tabular-nums` untuk ID, tanggal, dan counter pagination)

| Element | Size / Line-Height | Weight | Tracking |
| :--- | :--- | :--- | :--- |
| Page Title (`h1`) | `24px` (`text-2xl`) / `1.2` | `600 (Semibold)` | `-0.02em` |
| Section Title (`h2`) | `18px` (`text-lg`) / `1.3` | `600 (Semibold)` | `-0.01em` |
| Card Title (`h3`) | `15px–16px` (`text-base`) / `1.4` | `600 (Semibold)` | `normal` |
| Body Text | `14px` (`text-sm`) / `1.5` | `400 (Regular)` | `normal` |
| Label / Button | `13px–14px` (`text-sm`) / `1.2` | `500 (Medium)` | `normal` |
| Helper / Meta / Badge | `12px` (`text-xs`) / `1.4` | `500 (Medium)` | `normal` |

### 2.3 Spacing, Radius & Elevation
* **Base Spacing Unit:** `4px` (`gap-2` = 8px, `gap-4` = 16px, `gap-6` = 24px, `p-6` = 24px)
* **Max Content Width:** `max-w-7xl mx-auto` (`1280px`) untuk `/items`; `max-w-md` (`448px`) untuk `/login` dan `/register`.
* **Border Radius:**
  * Small (`badge`, `tag`, `tooltip`): `6px` (`rounded-md`)
  * Default (`button`, `input`, `select`): `8px` (`rounded-lg`)
  * Large (`card`, `modal`, `drawer`): `12px` (`rounded-xl`)
* **Shadow / Elevation:** Utamakan `border border-slate-200` + `shadow-xs` / `shadow-sm` dibanding shadow tebal.

---

## 3. LAYOUT & RESPONSIVE WIREFRAME

### 3.1 Breakpoints Strategy (Mobile-First)
* **Mobile (`< 640px`):** Single column; sidebar berubah menjadi **Drawer/Sheet** dengan tombol menu di topbar; card item tampil penuh; tombol aksi utama bisa full-width.
* **Tablet (`640px – 1024px`):** Grid 2 kolom untuk card items (`grid-cols-2`), toolbar search & filter sejajar jika muat.
* **Desktop (`> 1024px`):** Fixed sidebar (`240px`) + Topbar (`56px`) + Main Content area dengan padding `24px–32px`.

### 3.2 Core Layout Blueprints
* **Auth Layout (`resources/js/components/layouts/auth-layout.tsx`):**
  * Centered card (`max-w-md`) di atas background lembut (`#F8FAFC`).
  * Logo/nama aplikasi di atas card, link switch antara **Login** ↔ **Register** tepat di bawah tombol submit.
* **App Shell Layout (`resources/js/components/layouts/app-shell.tsx`):**
  * **Sidebar (Kiri):** Brand logo di atas, link navigasi `Items` (dengan active indicator), profil user (`auth.user.name` & `email`) + tombol **Logout** di bagian bawah.
  * **Topbar (Atas):** Tombol hamburger (mobile only) + Breadcrumb / judul halaman aktif.
  * **Main Area (`/items`):**
    1. Page Header (`Items` + deskripsi singkat + tombol primary **"+ New Item"**)
    2. Toolbar (`Search input` + `Status filter`: All / Draft / Active / Archived)
    3. Content (`ItemList` grid/table atau `EmptyState` jika 0 data)
    4. Pagination footer (`Previous` / `Next` + jumlah data)

---

## 4. COMPONENT & STATE INVENTORY (BULLETPROOF MAPPING)

Setiap komponen interaktif **wajib** menangani 5 state: `Default`, `Hover/Focus`, `Loading/Pending`, `Empty`, dan `Error/Disabled`.

| Component | Exact Path (`resources/js/`) | Mandatory States & Specs |
| :--- | :--- | :--- |
| **Button** | `components/ui/button.tsx` | Variants: `primary`, `secondary`, `outline`, `ghost`, `destructive`. Tampilkan icon spinner (`Loader2`) & `disabled` saat Inertia `form.processing === true`. |
| **Input / Textarea / Select** | `components/ui/input.tsx` | Wajib punya `<label htmlFor=...>`, placeholder jelas, border merah + pesan error inline (`form.errors.<field>`) tepat di bawah field. |
| **Status Badge** | `components/ui/badge.tsx` | Mapping `items.status`: `active` → emerald soft, `draft` → amber soft, `archived` → slate soft. |
| **Card** | `components/ui/card.tsx` | Padding `p-5`–`p-6`, border tipis, rounded-xl. |
| **Confirm Dialog (Delete)** | `components/ui/dialog.tsx` | Wajib muncul sebelum memanggil `DELETE /items/{id}`. Tombol konfirmasi berwarna `destructive` dan disabled saat `processing`. |
| **Toast Notification** | Root `app.tsx` / `app-shell.tsx` | `<Toaster position="bottom-right" richColors />` dari `sonner`, membaca Inertia `flash.success` & `flash.error`. |
| **Empty State** | `components/errors/empty-state.tsx` | Icon Lucide lembut + judul `"No items yet"` + 1 kalimat deskripsi + tombol CTA `"Create First Item"`. |
| **Item Card & List** | `features/items/components/` | `item-card.tsx` (judul, deskripsi terpotong 2 baris, badge status, tanggal, tombol Edit & Delete) & `item-list.tsx`. |
| **Item Form (Reusable)** | `features/items/components/item-form.tsx` | Dipakai oleh `pages/items/create.tsx` dan `pages/items/edit.tsx`. |
| **Auth Forms** | `features/auth/components/` | `login-form.tsx` & `register-form.tsx` dengan validasi inline & loading state. |

---

## 5. UX, MICRO-INTERACTIONS & ACCESSIBILITY (A11Y)

* **Transitions:** Cepat dan halus (`duration-150 ease-out`) untuk hover card, tombol, dropdown, dan modal.
* **Keyboard & Focus:** Semua kontrol interaktif dapat diakses via `Tab` dan menampilkan `focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-2`.
* **Contrast Ratio:** Minimal `4.5:1` untuk teks normal terhadap background.
* **Touch Target (Mobile):** Minimal tinggi `40px` (`h-10`) untuk input dan tombol.
* **Form UX (Inertia):**
  * Tampilkan error validasi backend (`form.errors`) **inline** di bawah masing-masing field.
  * Gunakan `aria-label` pada icon-only button (`aria-label="Edit item"`, `aria-label="Delete item"`, `aria-label="Close menu"`).
  * Cegah *double submit* dengan menonaktifkan tombol saat `form.processing` bernilai `true` dan mengubah label (`"Saving..."`, `"Signing in..."`, `"Deleting..."`).

---

## 6. AI AGENT UI GUARDRAILS (DO's & DON'Ts)

* **DO:** Gunakan helper `cn()` dari `resources/js/lib/utils.ts` untuk menggabungkan class Tailwind.
* **DO:** Patuhi aturan import **Bulletproof**: `components/ui/` tidak boleh mengimpor dari `features/` atau `pages/`. `features/items/` tidak boleh mengimpor dari `features/auth/`.
* **DO:** Uji semua halaman pada viewport **375px (mobile)** dan **1440px (desktop)**.
* **DON'T:** Jangan campur warna hard-coded acak di luar token Section 2.1.
* **DON'T:** Jangan gunakan `window.alert()` atau `window.confirm()` bawaan browser untuk konfirmasi hapus—selalu gunakan `components/ui/dialog.tsx`.
* **DON'T:** Jangan menumpuk logic tampilan kompleks di `resources/js/pages/**/*.tsx`—halaman harus tetap tipis (*thin pages*).

---

## 7. STEP-BY-STEP UI EXECUTION ROADMAP

> **Aturan Eksekusi untuk AI Lokal:** Kerjakan **1 langkah kecil** per prompt. Verifikasi dengan `npx tsc --noEmit` atau cek browser sebelum lanjut ke langkah berikutnya.

### [PHASE 1] Design System & UI Primitives
* **[x] 1.1 — Setup CSS Tokens & Font:** Tambahkan font `Inter` dan CSS variables semantic token (Section 2.1) di CSS global. → **Verify:** `npm run build` sukses.
* **[x] 1.2 — Core Primitives (`components/ui/`):** Buat `button.tsx`, `input.tsx`, `label.tsx`, `badge.tsx`, `card.tsx`, dan `dialog.tsx`. → **Verify:** `npx tsc --noEmit` exit `0`.

### [PHASE 2] Layout Shell & Feedback States
* **[x] 2.1 — Auth Layout:** Buat `resources/js/components/layouts/auth-layout.tsx` (`max-w-md`, centered card). → **Verify:** Rapi di `375px` & `1440px`.
* **[x] 2.2 — App Shell Layout:** Buat `resources/js/components/layouts/app-shell.tsx` (sidebar desktop, mobile drawer, topbar, user info + logout). → **Verify:** Drawer mobile bisa dibuka & ditutup.
* **[x] 2.3 — Empty State & Error Fallback:** Buat `resources/js/components/errors/empty-state.tsx` dan `error-fallback.tsx`. → **Verify:** Tidak ada import dari `features/`.
* **[x] 2.4 — Connect Sonner Toaster:** Pasang `<Toaster />` dan hubungkan dengan Inertia `flash.success` / `flash.error`. → **Verify:** Toast muncul saat ada flash message.

### [PHASE 3] Auth & CRUD Feature UI
* **[x] 3.1 — Auth Forms (`login` & `register`):** Rapikan `login-form.tsx` dan `register-form.tsx` dengan label, inline `form.errors`, dan loading state `"Signing in..."` / `"Creating account..."`. → **Verify:** Uji submit kosong dan submit valid.
* **[x] 3.2 — Items List Screen (`/items`):** Rapikan Page Header, Search + Status filter toolbar, `ItemList` / `ItemCard`, badge status (`active`/`draft`/`archived`), pagination, dan `EmptyState`. → **Verify:** Uji saat 0 item dan banyak item.
* **[x] 3.3 — Item Form (`/items/create` & `/items/{id}/edit`):** Rapikan `item-form.tsx` dengan spacing lega, inline error, dan tombol submit disabled saat `processing`. → **Verify:** Uji create & edit.
* **[x] 3.4 — Delete Confirm Dialog:** Pasang `dialog.tsx` untuk aksi Delete di `ItemCard` (tanpa `window.confirm`). → **Verify:** Klik Cancel tidak menghapus; klik Delete menghapus dan memunculkan toast.

### [PHASE 4] Visual & Accessibility Audit
* **[x] 4.1 — Responsive Audit:** Cek `/login`, `/register`, `/items`, `/items/create`, dan `/items/{id}/edit` pada lebar `375px`, `768px`, dan `1440px`. → **Verify:** Tidak ada horizontal overflow.
* **[x] 4.2 — A11y & Token Audit:** Pastikan semua icon-only button memiliki `aria-label`, focus ring terlihat jelas, dan tidak ada hex hard-coded acak. → **Verify:** `npx tsc --noEmit && npm run build` exit `0`.