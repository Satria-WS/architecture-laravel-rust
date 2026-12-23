# Migration Plan: Frontend Components to Material UI (MUI v9)

> Status: **Complete** — implementation and Playwright QA checklist completed.
> Design source of truth: `design-system/app-crud/MASTER.md` (palette, typography, spacing, shadows, component specs, glassmorphism, anti-patterns).
> API reference verified via MUI MCP (`@mui/material@9.6.0`, `@mui/icons-material@9.6.0`).

---

## 1. Goal and Scope

Migrate the **entire frontend UI** in `resources/js/` from custom components + Tailwind CSS v4 + Lucide + Sonner to **Material UI v9** (Emotion).

Do NOT change:

- Backend handlers/routes/endpoints (`src/`), validation, policies, or any CRUD logic.
- Inertia prop contracts (shared props `auth.user`, `flash`, `filters`, `items`, etc.).
- Form submit flow (`useForm`: `post`/`put`, `processing`, `errors`), `Link` navigation, and flash toasts.

Final target:

- No Tailwind classes left in `resources/js/`.
- No `lucide-react`, `sonner`, `clsx`, or `tailwind-merge`.
- Delete `resources/css/app.css` and remove the Tailwind Vite plugin.

### Files to migrate

| Area | Files |
| --- | --- |
| Entry | `resources/js/app.tsx`, `resources/views/app.html`, `vite.config.ts`, `package.json` |
| New theme | `resources/js/theme/theme.ts`, `resources/js/theme/providers.tsx` (new) |
| UI kit | `components/ui/button.tsx`, `card.tsx`, `input.tsx`, `label.tsx`, `dialog.tsx`, `badge.tsx` |
| Layouts | `components/layouts/app-shell.tsx`, `auth-layout.tsx` |
| Feedback | `components/flash-toasts.tsx`, `components/errors/empty-state.tsx`, `components/errors/error-fallback.tsx` |
| Items feature | `features/items/components/item-list.tsx`, `item-card.tsx`, `item-form.tsx` |
| Auth feature | `features/auth/components/login-form.tsx`, `register-form.tsx` |
| Pages | `pages/items/index.tsx`, `create.tsx`, `edit.tsx`, `pages/auth/login.tsx`, `register.tsx`, `pages/Error.tsx`, `pages/Welcome.tsx` |
| Delete | `resources/css/app.css`, `lib/utils.ts` (`cn`); keep `welcome/artwork.tsx` SVG (only replace its layout) |

> Note: `INERTIA_SSR=false` in `.env` (SSR is disabled). See SSR risk in section 9.

---

## 2. Architecture Decisions

1. **MUI v9 + Emotion** is the only UI and styling system.
   - Command: `npm install @mui/material@^9.6.0 @mui/icons-material@^9.6.0 @emotion/react@^11 @emotion/styled@^11`
   - MCP docs: default installation is `@mui/material @emotion/react @emotion/styled`; peer deps support React 17/18/19 (this project uses React 19.3).
   - `@mui/icons-material` must be the same major version (`9.x`) as `@mui/material` (per the upgrade-to-v9 guide).
2. **Remove Tailwind after migration** (keep it installed during the phased migration so the build never breaks). Remove `tailwindcss`, `@tailwindcss/vite`, `clsx`, `tailwind-merge`, `lucide-react`, `sonner` in the final phase.
3. **Light mode only** (MASTER.md: no dark mode by default). Do not use dark `colorSchemes` or `InitColorSchemeScript`.
4. **One central theme** (`createTheme`) holds all MASTER.md rules. Components must not hard-code colors/radii except when locally required.
5. **Keep Inertia `<Link>`** via `component={Link}` on MUI `Button`/`ListItemButton` (MUI forwards `href`; Inertia `Link` renders an `<a>`), so navigation stays client-side.
6. **Keep `useForm`** from Inertia (do not switch to `<Form>`); the current handlers are stable. `TextField` only replaces input/label/error markup.
7. **SSR**: SSR is disabled, so client-side Emotion is enough. Still wrap providers with `withApp` in `createInertiaApp` so it works in both CSR and SSR. If `INERTIA_SSR=true` is enabled later, add Emotion style extraction with `@emotion/server` (see section 9).

---

## 3. MUI Theme (`resources/js/theme/theme.ts`)

### 3.1 Palette (from MASTER.md)

| MUI token | Value | Contrast note |
| --- | --- | --- |
| `palette.primary.main` | `#2563EB` | ring, link, focus accent |
| `palette.primary.contrastText` | `#FFFFFF` | 5.16:1 ✓ |
| `palette.secondary.main` | `#3B82F6` | |
| `palette.secondary.contrastText` | `#000000` | matches the On Secondary token |
| `palette.error.main` | `#DC2626` | destructive, 4.83:1 with white ✓ |
| `palette.success.main` | `#15803D` | "active" status badge |
| `palette.warning.main` | `#B45309` | "draft" status badge |
| `palette.background.default` | `#F8FAFC` | |
| `palette.background.paper` | `#FFFFFF` | |
| `palette.text.primary` | `#1E293B` | 15:1 on white ✓ |
| `palette.text.secondary` | `#475569` | 7.6:1 on white ✓ |
| `palette.divider` / border | `#E2E8F0` | |
| `palette.accent.main` (custom, module augmentation) | `#EA580C` | main CTA |
| `palette.accent.contrastText` | `#000000` | **must be black** (white gives 3.54:1 ✗); black gives 5.92:1 ✓ |
| `palette.muted` (custom) | `#E9EFF8` | replaces `surface-muted` |

Module augmentation in `theme.ts`:

```ts
declare module '@mui/material/styles' {
    interface Palette {
        accent: { main: string; contrastText: string };
        muted: { main: string; contrastText: string };
    }
    interface PaletteOptions {
        accent?: { main?: string; contrastText?: string };
        muted?: { main?: string; contrastText?: string };
    }
}
```

### 3.2 Typography

- `typography.fontFamily: '"Plus Jakarta Sans", ui-sans-serif, system-ui, sans-serif'` (weights 300–700).
- Load the font from Google Fonts in `resources/views/app.html` (the link already exists; remove the CSS `@import` together with `app.css`).
- Use MUI default heading/body scale with these adjustments: `h1` 2rem/600, `h2` 1.5rem/600, `body1` 1rem, `body2` 0.875rem, `button` 0.875rem/600, `caption` 0.75rem, `overline` 0.75rem.
- Monospace font for dates/metadata: set `fontFamily` via `sx`, or optionally add `theme.typography.mono` using `JetBrains Mono, ui-monospace`.

### 3.3 Shape, Shadows, Transitions

- `shape.borderRadius: 8` (default for buttons/inputs).
- Cards: `borderRadius: 12`. Dialogs: `borderRadius: 16`. Set both via `styleOverrides`.
- `shadows`: 25-level array; map the levels used:
  - `shadows[1] = 0 1px 2px rgba(0,0,0,0.05)` (sm)
  - `shadows[2] = 0 4px 6px rgba(0,0,0,0.1)` (md)
  - `shadows[6] = 0 10px 15px rgba(0,0,0,0.1)` (lg)
  - `shadows[12] = 0 20px 25px rgba(0,0,0,0.15)` (xl)
- Standard transition: 200ms ease (`theme.transitions.duration.standard: 200`, easing `ease-out`/`ease`).

### 3.4 `components` (styleOverrides) — maps MASTER.md component specs

| MUI component | Override |
| --- | --- |
| `MuiButton` | `borderRadius: 8`, `fontWeight: 600`, padding `12px 24px`, `textTransform: none`, `boxShadow: shadows[2]`, `transition: all 200ms ease`, `&:hover { opacity: 0.9; transform: translateY(-1px); boxShadow: shadows[6] }` (disable transform under reduced motion). `variants`: `contained` + `color: accent` → bg `#EA580C`, color `#000000`; `outlined` + `color: primary` → border `2px solid #2563EB`, transparent bg, color `#2563EB`; `color: error` → bg `#DC2626`, white text. |
| `MuiButtonBase` | `&.Mui-focusVisible` ring `2px solid #2563EB` + 2px offset (satisfies visible-focus checklist). |
| `MuiIconButton` | radius 8, hover bg `muted`. |
| `MuiCard` / `MuiPaper` | bg `#FFFFFF`, border `1px solid #E2E8F0`, radius 12, padding 24 (via `CardContent` `p: 3`), `boxShadow: shadows[2]`, 200ms transition. Hover-lift variant (`translateY(-2px)` + `shadows[6]`) only for item cards. |
| `MuiTextField` / `MuiOutlinedInput` | radius 8, padding `12px 16px`, font-size 16px, border `1px solid #E2E8F0`, focus border `#2563EB` + `boxShadow: 0 0 0 3px #2563EB20`, label `text.primary`, error `error.main`. Override `notchedOutline` so radius and color stay consistent. |
| `MuiInputAdornment` | color `text.secondary`; placed on the left for search icon. |
| `MuiDialog` | white paper, radius 16, padding 32, `maxWidth: 'sm'` (MUI `sm` = 600px; set a custom 500px max width via `slotProps.paper.sx` / `maxWidth: 500` override), `boxShadow: shadows[12]`. |
| `MuiBackdrop` | `backgroundColor: rgba(0,0,0,0.5)`, `backdropFilter: blur(4px)`. |
| `MuiDialogTitle` / `MuiDialogContent` / `MuiDialogActions` | spacing matching 32px padding; Actions gap 12, margin-top 24. |
| `MuiChip` | status badge: `size="small"`, radius 6–8; colors: active → `bg success/10 + text success`, draft → warning, archived → `muted` + `text.secondary`, neutral → `muted` + `text.primary`. |
| `MuiAlert` / `MuiSnackbar` | toast: radius 8, `shadow-lg`, success/error/info colors from the palette. |
| `MuiAppBar` | `backgroundColor: rgba(255,255,255,0.75)`, `backdropFilter: blur(16px)` (glassmorphism 10–20px), bottom border `#E2E8F0`, `color: text.primary`, `boxShadow: none`. |
| `MuiDrawer` | glass paper: `backgroundColor: rgba(255,255,255,0.75)`, `backdropFilter: blur(16px)`, right border `#E2E8F0`; permanent 240px (`w-60`) on `lg+`, temporary below `lg`. |
| `MuiListItemButton` | radius 8, `transition: 200ms`, selected: `bg rgba(37,99,235,0.1)` + `color primary`; hover: `muted`. |
| `MuiDivider` | `borderColor: #E2E8F0`. |
| `MuiTooltip` | radius 8, bg `text.primary`. |
| `MuiCircularProgress` | `color: inherit` (button loading indicator). |

### 3.5 Global styles (`CssBaseline` + `GlobalStyles`)

- Body background `#F8FAFC` + subtle radial gradient light source (transparent blue/orange) so the glass effect is visible.
- `@media (prefers-reduced-motion: reduce)`: disable animation/transition/scroll-behavior (same as today).
- Consistent global focus ring.

### 3.6 Providers (`resources/js/theme/providers.tsx`)

```tsx
export function AppProviders({ children }: { children: ReactNode }) {
    return (
        <ThemeProvider theme={theme}>
            <CssBaseline enableColorScheme={false} />
            <GlobalStyles styles={globalStyles} />
            {children}
        </ThemeProvider>
    );
}
```

`app.tsx` uses the `withApp` option of `createInertiaApp` (verified in `@inertiajs/react` v3.11 types: `withApp: (app, { ssr, page }) => ReactElement`) so the provider wraps the app in both CSR and SSR. Keep the progress bar `color: '#2563EB'`; remove `import '../css/app.css'` in the cleanup phase.

---

## 4. Component Mapping (Old → MUI v9)

| Old component | MUI replacement | Verified API notes |
| --- | --- | --- |
| `Button` (variants: primary/secondary/outline/ghost/destructive, `loading`) | MUI `Button` via a thin wrapper mapping old variant names → MUI props | MUI v9 has `loading` (bool) + `loadingPosition`; `outlined`/`text`/`contained`; use `component={Link}` for Inertia links. |
| `Card`, `CardHeader`, `CardContent`, `CardFooter` | `Card`, `CardContent`, `CardActions`, `Stack`, `Typography` | `variant="outlined"` + shadow override; radius 12, padding 24. |
| `Input` (error) | `TextField` (`variant="outlined"`, `error`, `helperText`, `label`, `slotProps.htmlInput`) | Error label & helper text are automatic. For search, use `slotProps.input.startAdornment` (`InputAdornment` + `SearchIcon`). |
| `Label` | `TextField label` / `FormLabel` | Delete `label.tsx` once every label uses `TextField`. |
| `Dialog` (custom) | `Dialog`, `DialogTitle`, `DialogContent`, `DialogContentText`, `DialogActions` | `onOpenChange` → `onClose(event, reason)` (reason: `backdropClick` / `escapeKeyDown`; `disableEscapeKeyDown` was removed in v9). Style paper via `slotProps.paper`; backdrop via `slotProps.backdrop`. |
| `Badge` | `Chip` (`size="small"`, `label`) | Map active/draft/archived/neutral to `color` + `sx`, or create a `StatusChip` component. |
| `AppShell` | `Box`, `Drawer` (permanent + temporary), `AppBar`, `Toolbar`, `List`, `ListItemButton`, `ListItemIcon`, `ListItemText`, `Avatar`, `IconButton`, `Divider` | Detect breakpoint with `useMediaQuery(theme.breakpoints.up('lg'))` (replaces `lg:hidden`/`lg:block`). Offset content with a `Toolbar` spacer or `theme.mixins.toolbar`. Mobile menu button = `IconButton` (`MenuIcon`); close drawer = `CloseIcon`. |
| `AuthLayout` | `Box`, `Container`, `Card`, `Typography`, `Avatar`/`Box` logo | Keep it centered full-screen. |
| `EmptyState` | `Paper`/`Box` (`variant="outlined"`, dashed border), `Avatar`, `Typography`, `Stack`, `Button` | Icons: `DescriptionOutlined` / `InboxOutlined`. |
| `FlashToasts` | `Snackbar` + `Alert` (simple queue) | Replaces `sonner` (`<Toaster richColors />`). Auto-hide ~4s, bottom-right; read `flash` success/error from `usePage().flash`. |
| `ErrorFallback` | `Paper`, `Avatar`, `Typography`, `Stack` | Icon: `WarningAmberOutlined`. |
| `item-list.tsx` | `Stack`, `Box`, `Grid` (`size={{ xs: 12, sm: 6, xl: 4 }}` — **not** `xs`/`sm` item props; `GridLegacy` is removed in v9), `TextField` search + select, `Button`/`IconButton`, `Pagination` or Prev/Next buttons | Use `TextField select` + `MenuItem` for the status filter; `InputAdornment` for search. Keep Prev/Next as `component={Link}` pointing to `prev_page_url`/`next_page_url` (preserves filter query) — simpler than MUI `Pagination` + `router.visit`. |
| `item-card.tsx` | `Card`, `CardContent`, `CardActions`, `Chip`, `Typography`, `Button`, `IconButton`, confirmation `Dialog` | Hover lift via `sx` on `Card`; delete dialog uses MUI `Dialog`; `Button loading={deleting}`. |
| `item-form.tsx` | `TextField` (title, description `multiline minRows={5}`, status `select`+`MenuItem`), error via `helperText`, `Button`, `Box`/`Stack`, `Divider` | Per-field error: `error={Boolean(form.errors.title)}` + `helperText={form.errors.title}` (MUI keeps accessible `role="alert"` semantics). Cancel = `Button component={Link} variant="outlined" color="inherit"`. |
| `login-form.tsx` / `register-form.tsx` | `TextField` (email/password types, `autoComplete`), `Checkbox` + `FormControlLabel`, `Button loading`, MUI `Link` + `component={Link}` Inertia | Checkbox `color="primary"`; "Remember me" label gets `cursor: pointer`. |
| Pages `pages/items/*`, `pages/auth/*` | `Stack`/`Container` wrappers (keep pages thin) | No prop changes. |
| `pages/Error.tsx`, `pages/Welcome.tsx` | `Box`, `Typography`, `Button`, `Stack`; keep the SVG artwork | Welcome is migrated last (see Phase 3, step 14). |

### Icons: Lucide → `@mui/icons-material` (import per path for tree-shaking)

`Layers` → `LayersOutlined`, `LogOut` → `LogoutOutlined`, `Menu` → `MenuOutlined`, `Package` → `Inventory2Outlined`, `X` → `CloseOutlined`, `Plus` → `AddOutlined`, `Search` → `SearchOutlined`, `Pencil` → `EditOutlined`, `Trash2` → `DeleteOutlineOutlined`, `ChevronLeft/Right` → `ChevronLeftOutlined`/`ChevronRightOutlined`, `FileText` → `DescriptionOutlined`, `ArrowLeft` → `ArrowBackOutlined`, `AlertTriangle` → `WarningAmberOutlined`, `Inbox` → `InboxOutlined`, `Layers` (auth logo) → `LayersOutlined`, `Sparkles`/`ExternalLink` in Welcome → MUI equivalents.

---

## 5. Implementation Phases

### Phase 0 — Foundation (Tailwind still active)
1. Install MUI + Emotion + icons (see section 2).
2. Create `resources/js/theme/theme.ts` (palette, typography, shadows, overrides) and `theme/providers.tsx`.
3. Wrap `app.tsx` with `withApp` → `<AppProviders>{app}</AppProviders>`. Do NOT remove the CSS import yet (keep old styles working).
4. Verify `npm run types:check` and `npm run build` pass.

### Phase 1 — UI Kit
5. Rewrite `components/ui/button.tsx` as an MUI wrapper. Keep old variant names so call sites stay simple; map to MUI props; support `loading`.
6. Convert `card.tsx`, `dialog.tsx`, `badge.tsx` to MUI compositions. Replace `input.tsx`/`label.tsx` usages with `TextField` (delete files after all call sites move).
7. Migrate `error-fallback.tsx`, `empty-state.tsx`, `flash-toasts.tsx` (Snackbar+Alert).

### Phase 2 — Layouts
8. `app-shell.tsx`: permanent/temporary `Drawer` + glass `AppBar` + nav `List` + user block + logout button. Close drawer via MUI `onClose` (handles Escape/backdrop).
9. `auth-layout.tsx`: `Box`/`Container`/`Card`.

### Phase 3 — Features and Pages
10. `item-list.tsx`, `item-card.tsx`, `item-form.tsx` → MUI.
11. `login-form.tsx`, `register-form.tsx` → MUI.
12. `pages/items/*`, `pages/auth/*`, `pages/Error.tsx` → MUI composition (stay thin).
13. Delete unused old component files (`input.tsx`, `label.tsx` if unused).
14. `pages/Welcome.tsx` + `welcome/artwork.tsx`: migrate layout to MUI, keep the SVG artwork (or confirm exclusion first — see section 9).

### Phase 4 — Cleanup
15. Delete `resources/css/app.css` and its import. Remove `@tailwindcss/vite` from `vite.config.ts` and Tailwind from `package.json`:
    `npm uninstall tailwindcss @tailwindcss/vite clsx tailwind-merge lucide-react sonner`
16. Delete `resources/js/lib/utils.ts` if `cn` is unused.
17. `resources/views/app.html`: keep only the Plus Jakarta Sans font link and keep `<meta name="viewport" content="width=device-width, initial-scale=1">` (MUI requires this).
18. Update `AGENTS.md` / `.agents/skills/inertia-frontend/SKILL.md` so the frontend conventions describe MUI instead of Tailwind.

### Phase 5 — QA Verification
19. [x] Run all verification commands (section 6).
20. [x] Playwright-tested list, create/edit, delete dialog, flash toast, login/register, and Error page at target breakpoints.
21. [x] Check contrast, keyboard focus, reduced motion, and no horizontal scroll on mobile.

---

## 6. Verification

```sh
npm run types:check
npm run check
npm run build
# optional (SSR is off): npm run build:ssr
cargo test
```

MASTER.md checklist:

- [x] No emojis used as icons (all `@mui/icons-material`).
- [x] All clickable elements have `cursor: pointer` (MUI controls and Inertia text links).
- [x] Hover/focus transitions 150–300ms (200ms).
- [x] Contrast ≥ 4.5:1 (especially the orange CTA using black `#000000` text).
- [x] Visible focus state (ring `#2563EB`, 2px offset).
- [x] `prefers-reduced-motion` respected (GlobalStyles).
- [x] Responsive 375/768/1024/1440; mobile drawer closes via overlay.
- [x] No horizontal scroll on mobile.

---

## 7. MUI v9 API Notes (verified via MCP)

- Inertia v3.11 `createInertiaApp` supports `withApp(app, { ssr, page })` to wrap providers.
- `Button`: props `variant: 'contained' | 'outlined' | 'text'`, `loading` (bool), `loadingPosition`, `color` (including custom `accent` color).
- `TextField`: `error`, `helperText`, `label`, `select`, `multiline`, `variant="outlined"`, `slotProps: { htmlInput, input, inputLabel, formHelperText, select }`.
- `Dialog`: `onClose(event, reason)` with reason `'escapeKeyDown' | 'backdropClick'`; `slotProps: { paper, backdrop, root, transition }`; `disableEscapeKeyDown` was removed in v9.
- `Grid` v9: use `size={{ xs: 12, sm: 6, xl: 4 }}` (old item API removed; `GridLegacy` removed).
- Theme: `components: { MuiX: { defaultProps, styleOverrides: { slot: { ...variants: [{ props, style }] } } } }`; `cssVariables: true` is optional for CSS theme variables.
- `@mui/icons-material` must be 9.x to match `@mui/material` 9.x; import per path (`import EditOutlined from '@mui/icons-material/EditOutlined'`) to keep the bundle small.
- Emotion SSR requires `@emotion/cache` + `@emotion/server` (not needed now because `INERTIA_SSR=false`).

---

## 8. Impact

- Bundle: adds MUI/Emotion; removes Tailwind runtime CSS. Per-path icon imports keep bundle size in check.
- Backend: **no changes**.
- Rust tests (`cargo test`): should still pass because only frontend assets change; `npm run build` is required so the Vite manifest is updated.

---

## 9. Risks & Open Questions

1. **`pages/Welcome.tsx`** — starter page with custom SVG artwork and `dark:` classes. Plan: migrate its layout to MUI too (keep the SVG artwork). Confirm if you want it excluded or removed.
2. **SSR** — `INERTIA_SSR=false` currently. If enabled later, MUI needs Emotion style extraction (`@emotion/server`) to avoid FOUC: a custom SSR entry / `render` wrapper is required. Not in the initial scope.
3. **Dialog max-width 500px** — MUI `maxWidth` only accepts xs/sm/md/lg/xl; achieve 500px by overriding `MuiDialog-paper` (`maxWidth: 500`). Still compliant with MASTER.md.
4. **Theme CSS variables** — plain `createTheme` is enough; `cssVariables: true` can be added later if needed.
5. **Docs skill** — after migration, internal docs that mention Tailwind (`AGENTS.md`, `Design_plan.md`, `inertia-frontend` skill) must be updated to avoid misleading future agents.
