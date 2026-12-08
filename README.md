# Pipeville UI

The Porcelain design system for Pipeville apps: design tokens (light + dark), app shells, view
headers, buttons and a basic React UI kit. Extracted from Pipeville ID.

## Use it

```tsx
// main.tsx
import '@pipeville/ui/fonts.css';   // Inter + IBM Plex Mono (optional if the app ships its own)
import '@pipeville/ui/styles.css';  // tokens, base, components, shells
import { applyTheme, getTheme } from '@pipeville/ui';
applyTheme(getTheme());

// App.tsx: hand the kit your router's link and error formatter. Includes the toast host.
<UIProvider link={Link} errorMessage={errorMessage}>…</UIProvider>
```

Without a `link`, kit links render plain `<a>` (full page loads).

## What's in it

| Area | Exports |
| --- | --- |
| Shells | `SidebarShell`, `NavItem`, `NavLabel`, `SidebarUser` · `TopBarShell`, `TopBar`, `UserMenu`, `MenuItem`, `MenuSeparator` · `CenteredShell`, `AuthCard`, `FullPageLoader`, `CardLoader` |
| View headers | `PageHeader` (sidebar views: crumbs, title, description, actions) · `PageTitle` (top-bar pages) · `CardHeader` (centered cards) · `SectionHeader` (card sections, with count + actions) |
| Buttons | `Button` (primary / secondary / danger / ghost, `sm`/`xs`, `block`, `busy`) · `ButtonLink` · `IconButton` · `CopyButton` · `buttonClass()` |
| UI kit | `Field`, `Switch`, `Checkbox` · `Alert`, `ErrorAlert`, `InlineError`, `Spinner`, `Skeleton`, `SkeletonRows`, `Empty`, `LoadError` · `Dialog`, `ConfirmDialog` · `useToast` · `Card`, `Pill`, `Avatar`, `initials()` · `Brand`, `ThemeToggle` · icons (`I*`, `Logo`) |
| Theme | `getTheme`, `applyTheme` (system / light / dark, stored under `pv-theme`) |

The CSS classes behind the components (`.card`, `.row`, `.kv`, `.tr`, `.chip`, `.seg`, `.panel`, …)
are part of the kit too and can be used directly for markup that has no component yet.

## Develop

```sh
npm install
npm run build     # dist/ (ESM + .d.ts) and dist/styles
npm run dev       # rebuild on change (tsc --watch)
```

The package ships ESM with extensionless relative imports, so it is meant to be consumed through a
bundler (Vite).

### Linking into an app locally

```sh
cd ../pipeville-id/web && npm install ../../pipeville-ui   # while developing the kit; normally: npm install @pipeville/ui
```

The link is a symlink, so the app's Vite config needs `resolve.dedupe: ['react', 'react-dom']`
(one React instance) and `server.fs.allow` to include this folder (fonts in its `node_modules`).
Run `npm run dev` here while working on the kit; the app picks up the rebuilt `dist/`.
