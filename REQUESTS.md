# Requests

## Problem: `workspace:*` dependencies break isolated install

**Target**: `package.json`
**Status**: NEW
**Date**: 2026-02-13

**Problem**:
Dependencies defined with `workspace:*` require the package to be part of the monorepo workspace. This breaks isolated installations.

**Required Action**:
Update `package.json` dependencies to use specific versions instead of `workspace:*`.

**Changes**:

- "@nan0web/test": "workspace:\*" -> "^1.1.3" (or devDependencies if not runtime)

## Problem: Universal Documentation Blocks (Phase 8 MVP)

**Target**: `src/components/*`
**Status**: NEW
**Date**: 2026-02-21

**Problem**:
The `willni` app needs to migrate from VitePress to `nan0web` UI components to avoid CSS override wars. We need generic layout and documentation components that follow the `UNIVERSAL_BLOCKS_SPEC.md` from `@nan0web/ui`. These components will not only power the Superintellect series independently but will also be reused across `ui-cli`, `ui-chat`, `ui-react` etc., in the future.

**Required Action**:
Implement the core, universal UI blocks needed for rendering a documentation/course site directly in `ui-lit`.
These components **must** be globally defined according to our standard (e.g., `<ui-page>` fetching data via the generic `Blocks.Page` mapping).

Specifically, you need to implement the following Web Components in `src/components/`, export them, and map them in `src/index.js` (or a specific registry file):

### 1. Structural Layout Components (`Layout.*`)

1. `Layout.Page` -> `<ui-page>`: A responsive layout wrapper containing navigation, a sidebar, and a main content area.
2. `Layout.Nav` -> `<ui-nav>`: Top navigation bar, supporting logo and links.
3. `Layout.Sidebar` -> `<ui-sidebar>`: Renders the navigation tree. It does **not** fetch data on its own; it receives a manifest (like `_sidebar.yaml` or global nav JSON) as a standard `data` property.

### 2. Standard Controls (`Control.*`)

4. `Control.ThemeToggle` -> `<ui-theme-toggle>`: A button to switch between Light and Dark mode. Theme state should be saved in `localStorage` explicitly (synchronous read to avoid flash of unstyled content) and toggle a `data-theme` attribute on `document.documentElement`.
5. `Control.LangSelect` -> `<ui-lang-select>`: A dropdown or toggle for language switching. State also kept in `localStorage` securely without extra server fetches.

### 3. Content Rendering (`Blocks.*`)

6. `Blocks.Markdown` -> `<ui-markdown>`: A styling wrapper for markdown content (defining typography, spacing, colors, and raw HTML elements like `pre > code` natively, without needing a custom `CodeBlock`).
7. `Blocks.Callout` -> `<ui-callout>`: Specific implementation for custom blocks like `::: tip`, `::: warning`, `::: info`.

**Architecture Details**:

- **Client**: `index.html` loads `<ui-page>`, which composes `<ui-nav>`, `<ui-sidebar>`, `<ui-theme-toggle>`, and `<ui-markdown>`.
- **Data Integration**: Components are strictly UI views. They consume the parsed JSON AST (provided by `@nan0web/markdown` or parsed via `db-browser` / props).
- **State**: Transitory runtime state (Theme/Lang) lives in standard Web APIs (`localStorage`).
- **Styling**: Uses pure CSS custom properties.
