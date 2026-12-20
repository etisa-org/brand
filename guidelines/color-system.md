# ETISA Color System — v1.0.0 (Frozen)

## Why Logo-Derived Tokens

All colors in `@etisa/brand` v1.0.0 are derived directly from the official approved logo PNGs (`logo-symbol.png`, `logo-primary.png`, `logo-tagline.png`), ensuring primary buttons, links, headers, and dark surfaces lock cleanly to the actual mark:

- **Canonical Indigo (`--etisa-indigo`):** `#191E5B` (`H=235° · S=58% · L=23%`) — sampled average across all three logo files.
- **Canonical Cyan (`--etisa-cyan`):** `#18B3D2` (`H=190° · S=79% · L=46%`) — sampled average across all three logo files.

> **Historical note:** Earlier mockups (such as the archived AI-generated board `assets/temp/brand-app.png`) printed `#302D59` / `#35B9D5` while painting noticeably different swatches (`#23246D` / `#25BAD9`). Those printed values are superseded by the true logo-derived `#191E5B` and `#18B3D2` frozen here.

## Theme Roles

- **Light theme (default for `etisa.org` and `app.etisa.org`):**
  - Indigo (`#191E5B`) anchors primary actions, wordmark, and dark section footers.
  - Cyan (`#18B3D2`) is reserved for decorative highlights, glows, icons, and borders.
  - Soft Cyan (`#DCF5FA`) is shadcn `--accent` for subtle hover/selected states (`#0B3E4D` text).
  - Deeper Cyan (`#0E7490`) is `--link` for readable cyan text/links on light backgrounds.
  - Neutrals are subtly tinted toward `H=235°` (`#F4F6FA` canvas, `#FFFFFF` cards, `#14172B` ink, `#525C75` muted text).
- **Dark theme (`.dark` for SvelteKit/Astro, `[data-theme="dark"]` for Starlight):**
  - Deep navy-indigo surfaces rooted in `H=235°` (`#0A0D1E` sidebar, `#0D1024` canvas, `#141833` cards, `#1C2142` muted).
  - Cyan (`#18B3D2`) becomes the **primary interactive color** with `#0D1029` foreground text.
  - `#3BC6E0` is `--link` for crisp cyan links on dark surfaces.

## Accessibility (Verified WCAG Contrast)

| Pairing | Ratio | Grade |
| --- | ---: | --- |
| Light `--primary-foreground` (`#FFFFFF`) on `--primary` (`#191E5B`) | 15.24:1 | AAA |
| Light `--foreground` (`#14172B`) on `--background` (`#F4F6FA`) | 16.35:1 | AAA |
| Light `--foreground` (`#14172B`) on `--card` (`#FFFFFF`) | 17.69:1 | AAA |
| Light `--muted-foreground` (`#525C75`) on `--background` (`#F4F6FA`) | 6.17:1 | AA |
| Light `--muted-foreground` (`#525C75`) on `--muted` (`#EAEDF5`) | 5.70:1 | AA |
| Light `--link` (`#0E7490`) on `--card` (`#FFFFFF`) | 5.36:1 | AA |
| Light `--link` (`#0E7490`) on `--background` (`#F4F6FA`) | 4.95:1 | AA |
| Light `--accent-foreground` (`#0B3E4D`) on `--accent` (`#DCF5FA`) | 10.21:1 | AAA |
| Dark `--primary-foreground` (`#0D1029`) on `--primary` (`#18B3D2`) | 7.49:1 | AAA |
| Dark `--primary` (`#18B3D2`) on `--background` (`#0D1024`) | 7.54:1 | AAA |
| Dark `--primary` (`#18B3D2`) on `--card` (`#141833`) | 6.97:1 | AA |
| Dark `--link` (`#3BC6E0`) on `--background` (`#0D1024`) | 9.26:1 | AAA |
| Dark `--foreground` (`#F2F4F9`) on `--background` (`#0D1024`) | 17.09:1 | AAA |
| Dark `--muted-foreground` (`#A8B0C6`) on `--card` (`#141833`) | 8.02:1 | AAA |
| Raw logo Cyan (`#18B3D2`) on `#FFFFFF` | 2.49:1 | **FAIL (non-text only)** |

### Rules

1. Never use raw `--etisa-cyan` (`#18B3D2`) as body or small link text on white/light surfaces — use `--link` (`#0E7490`).
2. Never use Indigo (`#191E5B`) as text or button fill on dark surfaces — use `--primary` (`#18B3D2`) with `#0D1029` text.
3. Never communicate status with color alone — pair semantic tokens with icons or labels.
4. Keep dark-mode backgrounds anchored in `H=235°` indigo-navy (`#0D1024` / `#141833`), not neutral pure black.
