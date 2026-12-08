# Decisions

Resolutions for every `[RESOLVE VIA LOCAL PREF]` slot in the v2 brief, plus deliberate deviations.

## Preference sources

- `D:\Jasper\Projects\AGENTS.md`
- `D:\Jasper\Projects\JASPER_PROFILE.md`

No `.cursorrules`, `PREFERENCES.md`, or per-project preference files exist under `Projects\Portfolio\`.

## Resolved slots

| Slot                      | Resolution                                                                                                   | Source                                                                          |
| ------------------------- | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------- |
| Framework / SSG           | Vite 8 + React 19, static HTML prerendered at build by `scripts/prerender.mjs`                               | Profile: `Build: Vite`, React state tooling; session choice of prerender option |
| Styling                   | Tailwind CSS 3 + CSS custom property tokens in `src/styles/tokens.css`                                       | Profile: `CSS: Tailwind CSS`; Unslop rules: one accent, terminal CLI aesthetic  |
| Content format            | Typed TypeScript modules under `content/`, runtime validation with Zod 4                                     | Profile: strict typechecking; brief's preferred validation example              |
| Diagrams                  | Version-controlled SVG slots in `public/assets/`, referenced by `architecture.diagramAsset`                  | Brief fallback; none seeded yet                                                 |
| Package manager / runtime | npm 12, Node 26, committed `package-lock.json`                                                               | Profile: npm for JS/TS                                                          |
| Testing / linting         | Vitest, `tsc -b` strict, ESLint flat config, Prettier (2 spaces, single quotes, semicolons, trailing commas) | Profile formatting and testing rules                                            |
| Deployment output         | Static `dist/`; `public/_headers`, `public/_redirects`, prerendered `404.html`, generated `sitemap.xml`      | Brief fallback: portable static output                                          |
| Visual tokens             | System sans for prose, monospace for data/chrome, single cyan accent, light/dark via `prefers-color-scheme`  | Unslop rules: high contrast, one accent, no decorative motion                   |

## Deviations from the brief

- **Client JS budget (<35 KB gzipped)** — not met. React and React Router exceed it. Accepted: session chose Vite + React over a zero-JS stack.
- **`shadcn/ui`** — not installed. No dialogs, dropdowns, or popovers are needed; Tailwind primitives cover every component in scope. Installing Radix would be unused dependency weight.
- **Framer Motion** — not used. No motion is required for feedback on this site; CSS transitions plus `prefers-reduced-motion` are sufficient.
- **`/writeups`** — skipped. Marked optional in the brief.
- **Theme toggle** — skipped. Marked optional; CSS `prefers-color-scheme` avoids an inline init script and keeps CSP strict.
- **Cursor glow** — a decorative mouse-following radial light was added on explicit request, despite the profile's "animate only for useful feedback" rule. It is `aria-hidden`, `pointer-events: none`, skipped for `prefers-reduced-motion: reduce` and non-fine pointers, and rAF-throttled so it never triggers React re-renders.
- **Author-specific content** — left as `[TODO]` in `content/` rather than invented.

No recommendation in the brief conflicts with a local preference; the deviations above are relaxations of the brief, not overrides of the profile.
