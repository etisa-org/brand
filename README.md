# ETISA Brand & Design System

Official brand repository for **ETISA**, containing visual identity guidelines, approved logos, icons, design tokens, and color specifications.

## Brand Colors

- **Primary Indigo:** `#302D59`
- **Accent Cyan:** `#35B9D5`
- **Light Background:** `#F4F5F8`
- **Primary Text / Dark Surface:** `#202332`

## Logo & Asset Variants

All official logo and icon assets are located under `assets/`:

- **`assets/logo/logo-symbol.png`** — Standalone geometric icon/symbol.
- **`assets/logo/logo-primary.png`** — Primary logo variant.
- **`assets/logo/logo-tagline.png`** — Logo variant with tagline/description.
- **`assets/logo/brand-app.png`** — Application branding asset.
- **`assets/icon/`** — Complete web/mobile icon set (favicons, apple-touch-icon, android-chrome icons, webmanifest).

## Design Tokens & Theme

- **`tokens/tokens.css`** — CSS Custom Properties (Variables) structured with shadcn/ui compatible HSL channel format.
- **`tokens/colors.json`** — Machine-readable color definitions.
- **`tokens/tailwind-snippet.js`** — Tailwind CSS config snippet for shadcn integration.

## Usage in Apps

Install this repository directly as a dependency in your application (`dashboard`, `website`, `docs`):

```bash
npm install github:etisa-org/brand
```

Import tokens in your global CSS:

```css
@import "@etisa/brand/tokens";
```
