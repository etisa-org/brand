# ETISA Brand & Design System — v1.1.0 (Frozen)

Single source of truth for **ETISA**'s visual identity, logo-derived design tokens, assets, and guidelines across:

- **`website`** (`etisa.org`) — Astro + Tailwind v4
- **`docs`** (`docs.etisa.org`) — Astro + Starlight + Tailwind v4
- **`dashboard`** (`app.etisa.org`) — SvelteKit + Tailwind v4 + shadcn-svelte

## Brand Foundation

- **Canonical Indigo:** `#191E5B` *(derived from official logo PNGs)*
- **Canonical Cyan:** `#18B3D2` *(derived from official logo PNGs; primary action color in dark mode)*
- **Light Surface / Text:** `#F4F6FA` background · `#FFFFFF` cards · `#14172B` ink · `#525C75` muted
- **Dark Surface / Text:** `#0D1024` background · `#141833` cards · `#F2F4F9` ink · `#A8B0C6` muted
- **Typography:** `Inter` (sans) + `JetBrains Mono` (mono)
- **Base Radius:** `0.625rem` (`10px`)
- **Responsive Tiers:** **Mobile** `< 768px` (4 col, `16px` gutter) · **Tablet** `768–1023px` (8 col, `24px` gutter) · **Desktop** `>= 1024px` (12 col, `32px` gutter)

## Package Contents

- **`tokens/tokens.css`** — Pure CSS custom properties (brand scales, light/dark semantic tokens, sidebar, charts, status, typography, layout/responsive metrics, radius). Works in `.dark` and Starlight `[data-theme="dark"]` / `[data-theme="light"]`.
- **`tokens/tailwind.css`** — Tailwind CSS v4 `@theme inline` bridge (imports `tokens.css`).
- **`tokens/starlight.css`** — Astro Starlight `--sl-*` variable bridge (handles Starlight's dark-first default + light mode toggle).
- **`tokens/colors.json`** — Machine-readable color & radius tokens (hex + OKLCH).
- **`tokens/typography.json`** — Machine-readable Inter + JetBrains Mono type scale.
- **`tokens/breakpoints.json`** — Machine-readable Mobile / Tablet / Desktop tier tokens, containers, gutters, and touch targets.
- **`tokens/tailwind-snippet.js`** — Legacy Tailwind v3 reference only.
- **`assets/logo/`** — Approved transparent logo PNGs (`logo-primary.png`, `logo-tagline.png`, `logo-symbol.png`).
- **`assets/backgrounds/`** — Official brand wave backdrops (`wave-hero.png`, `wave-education.png`). Raw uploads and archived reference board (`brand-app.png`) live in `assets/temp/`.
- **`assets/icon/`** — Favicons, Apple touch icon, Android Chrome icons, and `site.webmanifest`.
- **`guidelines/`** — [Brand Identity](guidelines/brand-identity.md), [Color System](guidelines/color-system.md), [Typography](guidelines/typography.md), [Responsive System](guidelines/responsive.md), [UI Patterns & Overflow Safety](guidelines/ui-patterns.md), and [Logo Usage](guidelines/logo-usage.md).

## Install

```bash
bun add github:etisa-org/brand#v1.1.0
# or
npm install github:etisa-org/brand#v1.1.0
```

## Usage Across All Three Apps

### 1. Astro Website (`etisa.org`) — Tailwind v4

```css
/* src/styles/global.css */
@import "tailwindcss";
@import "@etisa/brand/tailwind";

@custom-variant dark (&:where(.dark, .dark *, [data-theme="dark"], [data-theme="dark"] *));
```

### 2. SvelteKit Dashboard (`app.etisa.org`) — Tailwind v4 + shadcn-svelte

```css
/* src/app.css */
@import "tailwindcss";
@import "tw-animate-css";
@import "@etisa/brand/tailwind";

@custom-variant dark (&:where(.dark, .dark *, [data-theme="dark"], [data-theme="dark"] *));
```

Pair with `<ModeWatcher />` from `mode-watcher` in `src/routes/+layout.svelte`. All shadcn-svelte semantic variables (`--background`, `--foreground`, `--primary`, `--accent`, `--sidebar-*`, `--chart-*`, `--destructive`, etc.) are wired out of the box.

### 3. Astro Starlight Docs (`docs.etisa.org`) — Tailwind v4

```css
/* src/styles/global.css */
@layer base, starlight, theme, components, utilities;
@import "@astrojs/starlight-tailwind";
@import "tailwindcss/theme.css" layer(theme);
@import "tailwindcss/utilities.css" layer(utilities);
@import "@etisa/brand/tailwind";
@import "@etisa/brand/starlight";

@custom-variant dark (&:where(.dark, .dark *, [data-theme="dark"], [data-theme="dark"] *));
```

Register `./src/styles/global.css` first in Starlight's `customCss` array in `astro.config.mjs`.

### 4. Plain CSS (No Tailwind)

```css
@import "@etisa/brand/tokens";
```
