# ETISA UI Patterns & Overflow Safety — Frozen Rules

Every ETISA interface (`website`, `docs`, `dashboard`) follows official **shadcn/ui (`base-nova` / Tailwind v4)** composition patterns powered solely by `@etisa/brand` tokens.

## 1. Overflow Safety Contract

Apply these four rules to eliminate horizontal overflow across **Mobile (`< 768px`)**, **Tablet (`768–1023px`)**, and **Desktop (`>= 1024px`)**:

1. **Sections own horizontal clipping:** Every `<section>` uses `w-full overflow-x-clip scroll-mt-16`, wrapping an inner `mx-auto w-full max-w-[var(--etisa-container-max)] px-4 md:px-6 lg:px-8` container. Never put `overflow-hidden` on `<html>` or `<body>` (it breaks `position: sticky`).
2. **Flex & grid children shrink cleanly:** Put **`min-w-0`** on flex/grid content wrappers and prefer **`minmax(0, 1fr)`** for tracks with text (`CardHeader` already enforces `grid-cols-[minmax(0,1fr)_auto]` when `CardAction` is present).
3. **Never bare fixed widths:** Replace `w-[480px]` or `min-w-[360px]` with **`w-full max-w-[480px]`** or **`w-[min(480px,calc(100vw-2rem))]`**. Use `w-full` (not `w-screen`) for normal layout containers.
4. **Long/wide content scrolls inside its own container:** Wrap code blocks (`<pre>`), wide tables, and horizontal tab strips in **`overflow-x-auto`**. Use `flex-wrap` for pill/button rows and `break-words` for long text.

## 2. Official shadcn/ui Surface & Component Rules

- **Cards (`Card`):**
  - Default ring surface: `rounded-xl bg-card ring-1 ring-foreground/10 overflow-hidden min-w-0`.
  - Responsive internal spacing: `--card-spacing` (`20px` Mobile, `24px` Tablet/Desktop; `16px` for `size="sm"`).
  - Compose with `CardHeader`, `CardTitle`, `CardDescription`, `CardAction`, `CardContent`, and `CardFooter` (`border-t bg-muted/40 flex-wrap gap-2`).
- **Badges (`Badge`):**
  - Rounded pill (`rounded-4xl h-5 px-2 text-xs font-medium`).
  - Use `variant="outline"` / `secondary` for tags and `bg-accent text-accent-foreground` for brand-cyan highlights (never raw `#18B3D2` text on white).
- **Buttons (`Button`):**
  - Primary actions: solid `--primary` (`#191E5B` light / `#18B3D2` dark).
  - Inside `.tsx` components: when rendering a link via `render={<a href="..." />}`, **always pass `nativeButton={false}`**.
  - Inside `.astro` templates: use `buttonVariants(...)` directly on native `<a href="...">` tags (JSX props like `render={<a />}` are not React elements in `.astro`).
- **Sections (`Section` + `SectionHeader`):**
  - Alternate surfaces (`background` ↔ `card`) with crisp `1px` `border-border` dividers instead of heavy drop shadows.
  - Vertical rhythm: `py-14 md:py-20 lg:py-24` (`hero`: `py-14 md:py-20 lg:py-28`).
  - Header stack: mono uppercase eyebrow (`text-link`), balanced heading (`text-etisa-indigo`), relaxed description (`text-muted-foreground`), optional right-aligned `aside` slot on `md:+`.
- **Icons (`lucide-react`):**
  - Consistent stroke icons sized `size-4` (inline/nav) or `size-5` (card header chips) inside tinted Indigo (`bg-etisa-indigo-50 text-primary`) or Cyan (`bg-accent text-link`) rounded containers.
