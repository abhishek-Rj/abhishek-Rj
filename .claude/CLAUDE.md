@../AGENTS.md

# Portfolio notes for Claude

AGENTS.md above is the rulebook (architecture, tokens, commit policy). This file adds what it does not say.

- For any visual, layout, copy or content change to the site, load the `portfolio-design` skill first.
- `docs/CONTEXT.md` describes every route and featured project. Update it when projects, roles or routes change.

## Where things live

| To change | Edit |
| --- | --- |
| Bio, social links, latest post, marquee icons, contact form, booking card | `src/pages/Home.tsx` (inline JSX; icon arrays at the top) |
| Jobs | `experiences` array in `src/pages/Experience.tsx` |
| Projects | `projects` array in `src/pages/Projects.tsx` |
| Nav, page title in the header, resume link | `src/components/Header.tsx` (desktop and mobile menus are separate copies) |
| Footer, page shell, background glow | `src/App.tsx` |
| Theme palettes | `THEMES` in `src/contexts/ThemeContext.tsx`; index 0 must match `:root` in `src/index.css` |
| "Currently Listening" track | the YouTube search query in `fetchMusic`, `src/pages/Home.tsx` |

## Verification baseline

- `npm run build` passes.
- `npm run lint` already fails with 4 errors (as of 2026-12-26): `backend/test/env.d.ts`, `src/contexts/ThemeContext.tsx`, and two in `src/pages/Home.tsx`. The bar is no new errors; report the existing ones as pre-existing, and fix them only when asked.
- The frontend has no tests, so check visual changes in a browser. The skill has the recipe.
