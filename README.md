# Portfolio v2

Static-first engineering portfolio. Vite + React + TypeScript + Tailwind, with prerendered HTML for every route.

## Run

```powershell
cd D:\Jasper\Projects\Portfolio\v2
npm install
npm run dev
```

`npm run dev` serves the client-rendered app. `npm run build` emits the production static site into `dist/`.

## Scripts

| Command                | Purpose                                                               |
| ---------------------- | --------------------------------------------------------------------- |
| `npm run dev`          | Vite dev server                                                       |
| `npm run build`        | Typecheck, client build, SSR build, prerender all routes into `dist/` |
| `npm run preview`      | Serve `dist/` locally                                                 |
| `npm run typecheck`    | `tsc -b`                                                              |
| `npm run lint`         | ESLint                                                                |
| `npm run format:check` | Prettier check                                                        |
| `npm test`             | Vitest schema, filter, and link tests                                 |
| `npm run verify`       | All of the above in sequence                                          |

## Structure

- `content/` — typed, version-controlled data. Edit this, not components.
- `src/schemas/` — Zod schemas; invalid content fails typecheck and tests.
- `src/lib/` — validated loaders, filters, route metadata.
- `src/components/`, `src/layouts/`, `src/pages/` — UI only.
- `scripts/prerender.mjs` — renders each route to static HTML and writes `sitemap.xml`.
- `public/_headers` — CSP and security headers for Netlify / Cloudflare Pages.
- `public/_redirects` — SPA fallback. GitHub Pages uses the generated `dist/404.html`.

## Routes

`/`, `/projects`, `/projects/:slug`, `/about`, `/resume`, `/404`.

## Before deploying

1. Replace `https://example.com` in `index.html`, `public/robots.txt`, and the `SITE_ORIGIN` env var used by `scripts/prerender.mjs`.
2. Fill every `[TODO]` marker listed below.
3. Confirm security headers are applied by your host; `_headers` is not read by Nginx or GitHub Pages.

## TODO inventory

| File                                            | Missing content                                                                              |
| ----------------------------------------------- | -------------------------------------------------------------------------------------------- |
| `content/profile.ts`                            | Availability, background, email, GitHub, LinkedIn, contact links                             |
| `content/projects/fleet-bench.ts`               | Repository/demo/docs links, architecture diagram, final throughput and thermal figures       |
| `content/projects/vision-classifier-service.ts` | Links, diagram, held-out accuracy and latency figures                                        |
| `content/projects/university-parking-system.ts` | Language, GUI framework, persistence layer, timeframe, links, diagram, verification evidence |
| `content/projects/monte-carlo-combat-sim.ts`    | Timeframe, links, diagram, trial counts and sanity checks                                    |
| `public/assets/resume.pdf`                      | PDF file (not yet present)                                                                   |
| `public/assets/*.svg`                           | Architecture diagrams referenced by `diagramAsset`                                           |
| `index.html`, `public/robots.txt`               | Production origin                                                                            |
