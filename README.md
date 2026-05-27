# theme-kaleb-one-radix

Radix Themes showcase for the **kaleb.one ecosystem** — interactive palette explorer, component gallery, and composition layouts.

## What This Is

- **Curated palettes** — 4 Radix theme configurations to evaluate: Obsidian, Crimson, Mint, Iris
- **Component gallery** — Every Radix UI component rendered with live palette switching
- **Composition layouts** — Dashboard cards, settings forms, data tables built from Radix primitives
- **Code export** — Copy-ready JSX snippets that auto-update with the current palette

## Palettes

| # | Name | accentColor | radius | scaling | Vibe |
|---|------|-------------|--------|---------|------|
| 1 | **Obsidian** | blue | medium | 100% | Cool, professional — matches kaleb.one M3 spirit |
| 2 | **Crimson** | red | medium | 100% | Warm, energetic — admin/control surfaces |
| 3 | **Mint** | mint | large | 100% | Fresh, softer — larger radius, green accent |
| 4 | **Iris** | iris | full | 105% | Bold pills — rich purple accent |

## Dev

```bash
# Install dependencies
npm install

# Run dev server (http://127.0.0.1:5173)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Architecture

React 19 + Vite + @radix-ui/themes. No backend, no database — fully static.

The `src/palettes.js` file exports palette configs that can also be consumed by other kaleb.one projects:

```js
import { palettes, getThemeConfig } from '@kaleb-one/theme-radix'
// or: import { palettes } from './path/to/theme-kaleb-one-radix/src/palettes.js'
```

## Deployment

Docker container on port 8097, tunneled at `radix.kaleb.one`.

```bash
docker compose build --no-cache && docker compose up -d
```

## Relationship to theme-kaleb-one-m3

- `theme-kaleb-one-m3` — Material Design 3 CSS tokens + static showcase (CSS-only, no React)
- `theme-kaleb-one-radix` — Radix Themes React components + interactive showcase (React, no CSS tokens)

These are separate design systems evaluated side-by-side. The naming convention (`theme-kaleb-one-{system}`) supports future additions (Carbon, Fluent, etc.).