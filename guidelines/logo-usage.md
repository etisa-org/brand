# ETISA Logo & Asset Usage — v1.0.0 (Frozen)

## Approved Assets

All approved raster assets live in `assets/logo/` and `assets/icon/`. Do **not** recreate the logo with placeholder letter boxes (`[E]`) in production applications — always use the real mark.

| File | Dimensions | Use |
| --- | --- | --- |
| `assets/logo/logo-primary.png` | 1632×574 (RGBA) | Default header/navbar lockup on light backgrounds (`website`, `docs`, `dashboard`). |
| `assets/logo/logo-tagline.png` | 1428×672 (RGBA) | Lockup with `Education Technology` descriptor (hero intros, press, footer, splash). |
| `assets/logo/logo-symbol.png` | 1024×1024 (RGBA) | Standalone isometric "E" mark (compact sidebar, app icon, avatars, small spaces). |
| `assets/backgrounds/wave-hero.png` | 1248×832 (PNG) | Light-to-indigo flowing wave backdrop (hero sections, OG images, splash screens). |
| `assets/backgrounds/wave-education.png` | 1251×686 (PNG) | Deep indigo + cyan wave backdrop with graduation cap (campaign/feature banners). |
| `assets/temp/brand-app.png` | 1536×1024 (RGB) | Archived reference sheet (historical; canonical hexes are in `color-system.md`). |
| `assets/icon/*` | 16px–512px + `.ico` + manifest | Favicons, Apple touch icon, Android Chrome icons, and `site.webmanifest`. |

## Clear Space & Minimum Size

- Maintain clear space around any logo lockup equal to at least **50% of the height of the "E" symbol** on all sides.
- Minimum digital heights:
  - `logo-primary.png`: `24px` height (recommended `28–36px` in headers).
  - `logo-tagline.png`: `36px` height (so `Education Technology` stays crisp).
  - `logo-symbol.png`: `20px` height (use `assets/icon/favicon-*` below 20px).

## Placement Rules

- **Light backgrounds:** Place transparent PNGs directly on `#FFFFFF` or `#F4F6FA`.
- **Dark backgrounds:** Because the wordmark is dark indigo (`#191E5B`), place the full logo inside a clean white container pill/badge **or** wait for the monochrome white SVG wordmark variant. Do not invert or recolor the raster mark with CSS filters in production.
- **Do not:** stretch, rotate, add drop shadows, or substitute another typeface for the `ETISA` wordmark.

## Vector Follow-Up (Post-v1.0)

Current master files are high-resolution transparent PNGs. When vector source files (`.svg`) are produced or recovered, add:
- `logo-primary.svg`, `logo-tagline.svg`, `logo-symbol.svg`
- `logo-primary-dark.svg` (white wordmark + cyan/white mark for dark navbars & footers)
- `logo-mono-dark.svg` / `logo-mono-light.svg`
