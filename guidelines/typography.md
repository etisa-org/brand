# ETISA Typography — v1.0.0 (Frozen)

## Locked Typefaces

- **Sans (`--etisa-font-sans`):** `Inter`
  - Weights: `400` (body), `500` (UI labels / medium), `600` (subheads / buttons), `700` (headings), `800` (display / hero).
  - Usage: marketing copy, UI controls, navigation, dashboard data labels, and documentation prose.
- **Mono (`--etisa-font-mono`):** `JetBrains Mono`
  - Weights: `400` (code / IDs), `500` (badges / metadata), `600` (inline emphasis).
  - Usage: code blocks, API routes, token names, IDs, and tabular metrics (`tabular-nums`).

## Type Scale

| Role | Size | Line Height | Tracking | Weight |
| --- | --- | ---: | ---: | ---: |
| Display | `clamp(2.5rem, 5vw, 4rem)` | `1.06` | `-0.03em` | `800` |
| H1 | `clamp(2rem, 3.5vw, 3rem)` | `1.12` | `-0.025em` | `800` |
| H2 | `1.875rem` | `1.20` | `-0.02em` | `700` |
| H3 | `1.5rem` | `1.25` | `-0.015em` | `700` |
| H4 | `1.25rem` | `1.30` | `-0.01em` | `600` |
| Body LG | `1.125rem` | `1.65` | `0` | `400` |
| Body | `1rem` | `1.60` | `0` | `400` |
| Body SM | `0.875rem` | `1.50` | `0` | `400` |
| Caption | `0.75rem` | `1.40` | `0.01em` | `500` |
| Eyebrow | `0.75rem` | `1.30` | `0.14em` | `700` (uppercase) |

Machine-readable definitions live in [`tokens/typography.json`](../tokens/typography.json).

## Recommended Loading (Self-Hosted)

Prefer `@fontsource-variable/inter` and `@fontsource-variable/jetbrains-mono` (or Google Fonts fallback) in Astro and SvelteKit so fonts render identically with zero layout shift and full offline resilience.
