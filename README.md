# ETISA Brand & Design System

Official brand repository for **ETISA**, containing visual identity guidelines, approved logos, design tokens, and color specifications.

## Brand Colors

- **Primary Indigo:** `#302D59`
- **Accent Cyan:** `#35B9D5`
- **Light Background:** `#F4F5F8`
- **Primary Text / Dark Surface:** `#202332`

## Logo Variants

All official logo assets are located under `assets/logo/`:

1. **`logo-symbol.png`** — Standalone geometric icon/symbol.
2. **`logo-primary.png` / `logo-wordmark.png`** — Icon + ETISA name wordmark.
3. **`logo-tagline.png`** — Icon + ETISA name + brief tagline/description.

## Design Tokens

- **`tokens/tokens.css`** — CSS Custom Properties (Variables) for themes, colors, and styling.
- **`tokens/colors.json`** — Machine-readable color definitions.

## Usage in Apps

Install this repository directly as a dependency in your application (`dashboard`, `website`, `docs`):

```bash
npm install github:etisa-org/brand
```

Import tokens in your global CSS:

```css
@import "@etisa/brand/tokens";
```
