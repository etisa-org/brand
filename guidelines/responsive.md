# ETISA Responsive System — v1.1.0 (Frozen)

ETISA standardizes on **three viewport tiers** across `website` (`etisa.org`), `docs` (`docs.etisa.org`), and `dashboard` (`app.etisa.org`). All thresholds align directly with Tailwind CSS v4's built-in breakpoints so no custom media-query overrides are needed.

## Canonical Tiers

| Tier | Viewport | Tailwind | Columns | Gutter | Header |
| --- | --- | --- | ---: | ---: | ---: |
| **Mobile** | `< 768px` (`0–767px`) | base / `sm:` (`640px+`) | 4 | `16px` (`1rem`) | `64px` (`4rem`) |
| **Tablet** | `768px–1023px` | `md:` (`768px+`) | 8 | `24px` (`1.5rem`) | `64px` (`4rem`) |
| **Desktop** | `>= 1024px` | `lg:` (`1024px+`) / `xl:` (`1280px+`) | 12 | `32px` (`2rem`) | `64px` (`4rem`) |

### Container Limits

- **Max layout width (`--etisa-container-max`):** `1280px` (`80rem` / `max-w-7xl`).
- **Max reading width (`--etisa-reading-max`):** `720px` (`45rem`) for docs prose and long-form copy.
- **Desktop sidebar width (`--etisa-sidebar-width`):** `256px` (`16rem`) for `dashboard` and `docs`.
- **Fine-grained Tailwind breakpoints:** `sm` (`640px`), `md` (`768px`), `lg` (`1024px`), `xl` (`1280px`), `2xl` (`1536px`).

## Navigation Behavior by Tier

| Property | Mobile (`< 768px`) | Tablet (`768px–1023px`) | Desktop (`>= 1024px`) |
| --- | --- | --- | --- |
| **Website (`etisa.org`)** | Full-page sheet (`100vw × 100dvh`) with accordion groups and pinned action footer. | Slide-over sheet (`max-w-sm`, `384px`) with accordion groups and pinned action footer. | Inline top bar with mega-dropdown menus (`NavigationMenu`). |
| **Dashboard (`app.etisa.org`)** | Full-page navigation sheet triggered from top bar. | Collapsible slide-over sidebar sheet. | Persistent left sidebar (`16rem`) + top workspace bar. |
| **Docs (`docs.etisa.org`)** | Starlight mobile menu drawer. | Starlight collapsible sidebar drawer. | Persistent docs sidebar + content + right TOC on `xl:`. |

## Layout & Interaction Rules

1. **Mobile-first authoring:** Write base styles for **Mobile**, layer `md:` for **Tablet**, and `lg:` / `xl:` for **Desktop**.
2. **Minimum touch targets:** Interactive controls on Mobile and Tablet must be at least `44px` (`2.75rem`, comfortable `48px` / `3rem`) tall.
3. **Safe-area insets:** Pinned mobile footers and bottom sheets must include `pb-[max(1rem,env(safe-area-inset-bottom))]`.
4. **Sticky anchor offsets:** Anchor sections (`#about`, `#solutions`, etc.) must use `scroll-mt-16` to clear the `64px` sticky header.
5. **Logo sizing across tiers:** Header lockup `logo-primary.png` renders at `28px` height on Mobile (`h-7`) and `32px` on Tablet/Desktop (`md:h-8`), always served as lossless `1x/2x/3x` PNGs until SVG masters exist.
6. **Fluid typography:** `display` and `h1` use `clamp(...)` from [`tokens/typography.json`](../tokens/typography.json) so headings scale smoothly across Mobile, Tablet, and Desktop without abrupt jumps.
