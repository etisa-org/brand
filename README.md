# ETISA Brand & Design System

Official brand repository for **ETISA**, containing visual identity guidelines, approved logos, design tokens, and color specifications.

## Brand Colors

- **Primary Indigo:** `#302D59`
- **Accent Cyan:** `#35B9D5`
- **Light Background:** `#F4F5F8`
- **Primary Text / Dark Surface:** `#202332`

## Repository Structure

```text
brand/
├── assets/
│   └── logo/
│       ├── logo-primary.png
│       └── logo-symbol.png
├── guidelines/
│   └── brand-guidelines.md
└── tokens/
    ├── colors.json
    └── tokens.css
```

## Usage

Consuming applications (Website, Documentation, Dashboard) import `tokens/tokens.css` to maintain visual consistency across Astro, SvelteKit, and other client interfaces.
