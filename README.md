# Felix Gröner — Portfolio

Personal portfolio for Human-LLM Interaction research, design, and prototypes.

## Stack

- Vite + React 19 + TypeScript
- Tailwind CSS 4 + shadcn/ui
- Motion

## Scripts

```bash
pnpm install
pnpm dev
pnpm build
pnpm preview
```

`prebuild` generates AVIF variants for images under `public/images`.

## Deploy notes

GitHub Pages SPA fallback is written by `scripts/pages-fallback.mjs` (`dist/404.html`).
Canonical site URL used for SEO: `https://felixgroener.de`.
