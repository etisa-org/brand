/**
 * LEGACY — Tailwind CSS v3 Theme Snippet (reference only)
 *
 * ETISA v1.0.0 targets Tailwind v4 CSS-first configuration via:
 *   @import "@etisa/brand/tailwind";
 *
 * Because `@etisa/brand/tokens` now stores complete color values (hex),
 * Tailwind v3 consumers should reference `var(--...)` directly instead
 * of wrapping variables in `hsl(...)`.
 */
module.exports = {
  fontFamily: {
    sans: ["Inter", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "Roboto", "sans-serif"],
    mono: ["JetBrains Mono", "ui-monospace", "SFMono-Regular", "Menlo", "Monaco", "Consolas", "monospace"],
  },
  colors: {
    border: "var(--border)",
    input: "var(--input)",
    ring: "var(--ring)",
    background: "var(--background)",
    foreground: "var(--foreground)",
    link: "var(--link)",
    primary: {
      DEFAULT: "var(--primary)",
      foreground: "var(--primary-foreground)",
    },
    secondary: {
      DEFAULT: "var(--secondary)",
      foreground: "var(--secondary-foreground)",
    },
    destructive: {
      DEFAULT: "var(--destructive)",
      foreground: "var(--destructive-foreground)",
      subtle: "var(--destructive-subtle)",
    },
    success: {
      DEFAULT: "var(--success)",
      foreground: "var(--success-foreground)",
      subtle: "var(--success-subtle)",
    },
    warning: {
      DEFAULT: "var(--warning)",
      foreground: "var(--warning-foreground)",
      subtle: "var(--warning-subtle)",
    },
    info: {
      DEFAULT: "var(--info)",
      foreground: "var(--info-foreground)",
      subtle: "var(--info-subtle)",
    },
    muted: {
      DEFAULT: "var(--muted)",
      foreground: "var(--muted-foreground)",
    },
    accent: {
      DEFAULT: "var(--accent)",
      foreground: "var(--accent-foreground)",
    },
    popover: {
      DEFAULT: "var(--popover)",
      foreground: "var(--popover-foreground)",
    },
    card: {
      DEFAULT: "var(--card)",
      foreground: "var(--card-foreground)",
    },
    etisa: {
      indigo: "var(--etisa-indigo)",
      cyan: "var(--etisa-cyan)",
    },
  },
  borderRadius: {
    lg: "var(--radius)",
    md: "calc(var(--radius) - 2px)",
    sm: "calc(var(--radius) - 4px)",
  },
};
