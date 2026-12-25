# CLAUDE.md — AI Coding Agent Guidelines

`AGENTS.md` is a symlink to this file. Edit `CLAUDE.md`.

This document defines the architecture, visual design system, static-site generation (SSG) constraints, backend structure, and mandatory Git workflow that every AI coding agent must follow when modifying this portfolio repository.

---

## 1. Architecture & Tech Stack Overview

The repository is split into a statically pre-rendered frontend in the repository root and a Cloudflare Workers API under `backend/`.

### Frontend (Root `/`)

- **Framework & Language:** React 19 (`^19.2.0`), TypeScript (`~5.9.3`), Vite 7 (`^7.3.1` with `@vitejs/plugin-react-swc`).
- **Static Site Generation (SSG):** `vite-react-ssg` (`^0.9.3`).
    - Entry point: `src/main.tsx` exports `createRoot = ViteReactSSG({ routes })`.
    - Route manifest: `src/routes.tsx` defines `RouteRecord[]` with layout wrapper `App` (`src/App.tsx`) and child routes `/` (`Home`), `/experience` (`Experience`), `/projects` (`Projects`), and wildcard `*` fallback (`Home`).
- **Routing:** `react-router-dom` v6 (`^6.30.6`) (`<Outlet />`, `<Link />`, `useLocation()`).
- **Styling:** Tailwind CSS v4 (`^4.2.1`) integrated via `@tailwindcss/vite` in `vite.config.ts`, configured in `src/index.css` via `@import "tailwindcss";` and `@theme` tokens.
    - Note: `src/App.css` is an unused Vite starter file and is not imported anywhere; `src/index.css` is the active global stylesheet.
- **Icons:** `lucide-react` and `react-icons` (`react-icons/si`, `react-icons/fa`), plus custom inline SVG (`LeetCodeIcon` in `src/pages/Home.tsx`).
- **Hosting & Static Assets:** `vercel.json` configures `cleanUrls: true`, `trailingSlash: false`, and a catch-all rewrite to `/index.html`. Static assets, fonts, `robots.txt`, and `sitemap.xml` live in `public/`.
- **Root Scripts (`package.json`):**
    - `npm run dev` — `vite-react-ssg dev`
    - `npm run build` — `tsc -b && vite-react-ssg build`
    - `npm run lint` — `eslint .`
    - `npm run preview` — `vite preview`

### Backend (`backend/`)

- **Runtime:** Cloudflare Workers configured via `backend/wrangler.jsonc` (`compatibility_date: "2026-03-01"`, `nodejs_compat`, `observability.enabled: true`).
- **Framework & Libraries:** Hono (`^4.12.5`), Zod (`^4.3.6`) for payload validation, and Resend (`^6.9.3`) for transactional contact email delivery.
- **Endpoints (`backend/src/index.ts`):**
    - `GET /` — health/hello endpoint.
    - `POST /contact` — validates `{ email, message? }` with Zod and sends email via `RESEND_API` binding (called by `src/pages/Home.tsx` at `https://backend.abhishekr2077.workers.dev/contact`).
    - `OPTIONS *` + `cors(...)` middleware restricting origins to `https://abhishek-rj.vercel.app`, `http://localhost:5173`, and `https://www.abhishekraj.xyz`.
- **Testing:** Vitest (`~3.2.0`) with `@cloudflare/vitest-pool-workers` (`backend/vitest.config.mts`).
- **Backend Scripts (`backend/package.json`):**
    - `npm run dev` / `npm start` — `wrangler dev`
    - `npm run deploy` — `wrangler deploy`
    - `npm test` — `vitest`
    - `npm run cf-typegen` — `wrangler types`

---

## 2. Bento Grid & Swiss Brutalist Design System

Every page on the site adheres to a dark-first, high-contrast **Swiss Brutalist / Bento Grid** aesthetic built around sharp 1px architectural hairlines, monospaced density, and dynamic theme inversion.

### Page Shell (`src/App.tsx` & `src/components/Header.tsx`)

- **Viewport Shell:** `min-h-screen relative overflow-hidden text-zinc-300 font-supply p-4 md:p-8 lg:p-12`.
    - `overflow-hidden` on the root wrapper is mandatory so infinitely extending card borders do not trigger horizontal/vertical scrollbars.
- **Ambient Background Glow:** A centered fixed radial blur (`w-[800px] h-[800px] bg-[var(--invert-bg)] opacity-5 rounded-full blur-[120px] pointer-events-none -z-10 transition-colors duration-500`).
- **Content Column:** `w-full max-w-[900px] mx-auto space-y-12 flex flex-col min-h-[calc(100vh-6rem)]`, stacking `<Header />`, `<main className="flex-grow"><Outlet /></main>`, and `<footer>`.
- **Header & Footer Consistency:** Both `<header>` (`src/components/Header.tsx`) and `<footer>` (`src/App.tsx`) share the same architectural box pattern as `BentoCard`: `bg-[var(--card-bg)] border border-[var(--line-color)]`, a solid `bg-[var(--card-bg)]` backing layer (`z-[1]` in `Header.tsx`, `z-[-1]` in `App.tsx`), and the 4 infinitely extending `1px` border lines (`z-[-2]`).

### `BentoGrid` Layout (`src/components/BentoGrid.tsx`)

- Class signature:
  `grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 auto-rows-[minmax(220px,auto)] md:auto-rows-[250px] relative`
- Used as the primary grid on `/` (`src/pages/Home.tsx`), where cards span columns/rows (`md:col-span-2 md:row-span-2`, `md:col-span-2`, `md:col-span-2 lg:col-span-3`, etc.).
- Subpages reuse `BentoCard` inside the same `max-w-[900px]` column and `gap-4` / `space-y-4` rhythm:
    - `/projects` (`src/pages/Projects.tsx`): `grid grid-cols-1 md:grid-cols-2 gap-4 pb-8 relative mt-8` of `BentoCard` items.
    - `/experience` (`src/pages/Experience.tsx`): vertical `space-y-4` stack of `.timeline-item` `BentoCard` entries with left-edge circular markers (`w-[14px] h-[14px] rounded-full border-[2px] border-[var(--invert-bg)]`) highlighted via `IntersectionObserver`.

### `BentoCard` Anatomy (`src/components/BentoCard.tsx`)

Props: `children`, `className`, `glowColor`, `disableHoverInversion`, `disableHoverBorder`, `disableInfiniteLines`, plus standard `HTMLAttributes<HTMLDivElement>`.

1. **Container:**
   `relative group bg-[var(--card-bg)] border border-[var(--line-color)] transition-all duration-300 flex flex-col`
2. **Solid Backing Layer (`z-[-1]`):**
   `<div className="absolute inset-0 rounded-[inherit] bg-[var(--card-bg)] pointer-events-none z-[-1] transition-colors duration-500" />`
   Prevents infinite grid lines from bleeding through cards that override `className` with semi-transparent backgrounds (e.g., `bg-[#1c1c1c]/50`, `bg-[#FFA116]/10`), while `rounded-[inherit]` ensures curved cards (`rounded-3xl`) do not leak dark corner tips outside their border radius.
3. **1px Infinite Hairline Extensions (`z-[-2]`):**
   Rendered unless `disableInfiniteLines` is `true`, styled with `*:bg-[var(--line-color)] *:transition-colors *:duration-500`:
    - Top horizontal: `top-[-1px] left-[-100vw] right-[-100vw] h-[1px]`
    - Bottom horizontal: `bottom-[-1px] left-[-100vw] right-[-100vw] h-[1px]`
    - Left vertical: `top-[-100vh] bottom-[-100vh] left-[-1px] w-[1px]`
    - Right vertical: `top-[-100vh] bottom-[-100vh] right-[-1px] w-[1px]`
      Solid `--line-color` prevents additive brightness where lines overlap.
4. **Dashed Hover Border:**
   `hover:border-dashed` is enabled by default and suppressed when `disableHoverBorder` is `true` (used on the Contact card in `Home.tsx` while hovering form inputs).
5. **Hover Inversion (`--invert-bg` / `--invert-text`):**
   `hover:bg-[var(--invert-bg)] hover:text-[var(--invert-text)]` is enabled by default. Child elements invert via `group-hover:text-[var(--invert-text)]` and `group-hover:bg-[var(--invert-text)]`.
   Use `disableHoverInversion` on brand-tinted cards (LeetCode, LinkedIn), dense multi-paragraph/list cards (`Experience.tsx`, `Projects.tsx`), the marquee card, or when hovering form controls (`disableHoverInversion={isInputHovered}`).
6. **Optional Radial Glow:**
   When `glowColor` is provided, renders an `opacity-0 group-hover:opacity-20` radial gradient layer at `z-0`.

### Typography (`src/index.css` & Pages)

- **Default Font:** `"Supply Mono", monospace` (`font-supply`), set on `body` in `src/index.css` and on the root wrapper in `src/App.tsx`, loaded locally from `/fonts/PPSupplyMono-Regular.otf`.
- **Configured `@theme` Font Tokens in `src/index.css`:**
    - `--font-inter`: `"Inter", sans-serif`
    - `--font-supply`: `"Supply Mono", monospace` (default)
    - `--font-doto`: `"Doto", sans-serif`
    - `--font-geistpixels-square`: `"GeistPixels-Square", sans-serif` (local `/fonts/GeistPixel-Square.otf`, weight `600`)
    - `--font-space-mono`: `"Space Mono", monospace`
- **Compact Information Density:**
    - Body text, bio paragraphs, and bullet lists use `text-xs` or `text-sm` with `leading-relaxed tracking-wide`.
    - Section subheaders use uppercase micro-labels (`text-xs md:text-sm font-bold text-zinc-500 uppercase tracking-widest`).
    - Card headings use tight tracking (`tracking-tighter leading-none` or `tracking-tight`).
    - Tech stack badges use `text-[11px] flex items-center gap-1.5 font-medium px-2 py-1 rounded-md border border-dashed`.

### Color Themes (`src/contexts/ThemeContext.tsx` & `:root` in `src/index.css`)

`:root` in `src/index.css` defines the initial dark defaults (also applied to `body` with `#0a0a0a` background and `#ffffff` text, and `::selection` at `rgba(255, 255, 255, 0.2)`):

| CSS Variable    | Default (`#0a0a0a` Black) | Crimson (`#3d1f1f`) | Indigo (`#2b284a`) | Forest (`#284029`) | Amber/Olive (`#40391f`) |
| --------------- | ------------------------- | ------------------- | ------------------ | ------------------ | ----------------------- |
| `--bg-color`    | `#0a0a0a`                 | `#3d1f1f`           | `#2b284a`          | `#284029`          | `#40391f`               |
| `--invert-bg`   | `#ffffff`                 | `#fecaca`           | `#c7d2fe`          | `#bbf7d0`          | `#fef08a`               |
| `--invert-text` | `#0a0a0a`                 | `#3d1f1f`           | `#2b284a`          | `#284029`          | `#40391f`               |
| `--card-bg`     | `#000000`                 | `#2e1010`           | `#1c193b`          | `#19311a`          | `#312a10`               |
| `--line-color`  | `#1c1c1c`                 | `#4d2a2a`           | `#39365c`          | `#365237`          | `#4f472b`               |

`ThemeProvider` (`src/contexts/ThemeContext.tsx`) cycles through `THEMES` on `toggleTheme()` and updates `document.body.style.backgroundColor` (`transition: background-color 0.5s ease`) plus all five CSS variables on `document.documentElement.style`.

### Animations & Responsive Spacing

- **Marquee (`src/index.css` & `src/pages/Home.tsx`):** `.animate-marquee` runs `@keyframes marquee` (`translateX(0)` to `translateX(-50%)`, `30s linear infinite`), pausing on `:hover`. Row 2 in `Home.tsx` reverses direction and sets `35s`; icon arrays are quadrupled for seamless looping.
- **Diagonal Hatch (`src/index.css`):** `.bg-diagonal-hatch` utility inside `@layer utilities` draws `-45deg` `1px` stripes (`rgba(255, 255, 255, 0.06)`) every `10px`.
- **Hover Micro-Interactions:** Subtle scales (`group-hover:scale-110` on profile photo, social icons, and calendar widget; `scale-[1.35] group-hover:scale-[1.45]` + `grayscale group-hover:grayscale-0` on music artwork), `transition-colors` / `transition-all` (`duration-300`, `duration-500`, `duration-700`), `animate-[bounce_3s_infinite]` on the music icon, and `animate-pulse` on the availability indicator dot.
- **Responsive Breakpoints:**
    - Outer shell padding scales `p-4 md:p-8 lg:p-12`; `Experience.tsx` and `Projects.tsx` wrap content in `px-4 md:px-0`.
    - `BentoGrid` shifts `1` col (`auto-rows-[minmax(220px,auto)]`) -> `2` cols at `md` (`md:auto-rows-[250px]`) -> `4` cols at `lg`.
    - `Header.tsx` switches from desktop inline links (`hidden md:flex`) to a mobile dropdown (`md:hidden`).

---

## 3. Strict Do's and Don'ts

### Design & CSS Preservation

- **DO** build all pages and sections using `BentoGrid` / `BentoCard` (or matching the `Header`/`Footer` hairline container) inside the `max-w-[900px]` centered shell.
- **DO** keep typography compact (`font-supply` default, `text-xs`/`text-sm` body density, `text-[11px]` dashed tech badges) and use the existing `@theme` font tokens in `src/index.css`.
- **DO** preserve the `1px` infinite grid lines (`left-[-100vw] right-[-100vw]` and `top-[-100vh] bottom-[-100vh]`), the `z-[-1]` solid `var(--card-bg)` backing layer, `overflow-hidden` on the root wrapper, and the `--bg-color`, `--invert-bg`, `--invert-text`, `--card-bg`, `--line-color` variables.
- **DO** pass `disableHoverInversion` on dense text cards, brand-colored cards, or interactive form containers when inputs are hovered.
- **DON'T** introduce unrequested visual redesigns, new arbitrary palettes, heavy drop shadows/glassmorphism on cards, or oversized body copy.
- **DON'T** hardcode `#000000` or `#1c1c1c` for card backgrounds or grid borders when theme variables (`var(--card-bg)`, `var(--line-color)`, `var(--invert-bg)`, `var(--invert-text)`) are required for the 5-theme cycler to work.

### SSG / SSR / Hydration Rules (`vite-react-ssg`)

- **DO** render `<SEO />` (`src/components/SEO.tsx`, backed by `Head` from `vite-react-ssg`) on every page with accurate `title`, `description`, `path`, and optional `jsonLd`.
- **DO** keep `:root` CSS variable defaults and `body` dark fallback styles in `src/index.css` so pre-rendered HTML paints cleanly before `ThemeContext`'s `useEffect` executes on the client.
- **DO** guard browser-only APIs (`window`, `document`, `IntersectionObserver`, `localStorage`, client `fetch` calls) inside `useEffect` or `vite-react-ssg`'s `<ClientOnly>` wrapper so Node-side SSG pre-rendering never fails.
- **DO** prevent React hydration mismatches: any dynamic client-dependent output (such as `new Date()` in `src/pages/Home.tsx`) must use `suppressHydrationWarning` on the dynamic text nodes or be computed inside `useEffect`.
- **DO** keep `react-router-dom` on v6 (`^6.30.6`) and export `routes: RouteRecord[]` from `src/routes.tsx` consumed by `ViteReactSSG({ routes })` in `src/main.tsx`.
- **DO** keep `vercel.json` (`cleanUrls: true`, `trailingSlash: false`) aligned with `vite-react-ssg` static HTML route outputs, and update `public/sitemap.xml` whenever routes are added or changed.
- **DON'T** reference `window` or `document` during module evaluation or synchronous render paths.
- **DON'T** upgrade `react-router-dom` to v7 without verifying `vite-react-ssg` compatibility.

### Code Quality & Backend Safety

- **DO** keep TypeScript strictness clean (`strict: true`, `noUnusedLocals: true`, `noUnusedParameters: true` in `tsconfig.app.json`; `strict: true` in `backend/tsconfig.json`).
- **DO** verify frontend changes with `npm run build` (`tsc -b && vite-react-ssg build`) and `npm run lint`, and verify backend changes with `npx tsc --noEmit` / `npm test` inside `backend/`.
- **DO** validate request bodies in Cloudflare Workers with `zod` (`safeParse`) and maintain explicit `cors({ origin: [...] })` allowlists in `backend/src/index.ts`.
- **DO** regenerate `backend/worker-configuration.d.ts` via `npm run cf-typegen` (`wrangler types`) inside `backend/` whenever Worker bindings or `backend/wrangler.jsonc` change.
- **DON'T** commit `.env`, `.dev.vars`, `RESEND_API`, `VITE_GOOGLE_API`, or any secrets/credentials into git. Store Worker secrets via Wrangler secrets and frontend public env vars via `VITE_*`.
- **DON'T** manually edit `backend/worker-configuration.d.ts` or `src/App.css` (unless intentionally integrating or removing the unused starter file).

---

## 4. Mandatory Git Commit Policy

AI agents working in this repository **MUST** follow a strict **commit-before AND commit-after** workflow:

1. **Commit BEFORE making any new changes:**
    - Before editing any files, check `git status` and `git diff`. If there are uncommitted baseline changes (or if capturing the current state before a refactor), commit them first with an accurate descriptive commit message so your task starts from a clean working tree. (Never stage `.env`, `.dev.vars`, or secrets.)
2. **Commit AFTER completing changes:**
    - Once your changes are verified (`npm run build`, `npm run lint`, or backend tests/typecheck), stage only the relevant files and create a commit capturing your work.
3. **Never push automatically:**
    - **NEVER** run `git push` unless the user explicitly instructs you to push.

### Linus Torvalds / Linux Kernel Commit Message Style (Mandatory)

Every commit message **MUST** follow Linus Torvalds' Linux kernel commit style:

- **Subject line:** Imperative mood, `<subsystem>: <concise summary>`, **72 characters or fewer**, no trailing period.
- **Blank line** after the subject line.
- **Detailed body (wrapped at ~72 chars):**
    - Explain **why** the change is necessary (the root cause, requirement, or problem being solved) rather than merely restating the diff.
    - Provide **architectural context** and describe affected subsystems/files and how they interact.
    - Document **trade-offs, constraints, and edge cases** (e.g., SSG hydration behavior, CSS stacking `z-index` layers, CORS origins).
    - Include **verification notes** listing exact commands run and observed results.

#### Commit Message Template & Example

```text
<subsystem>: <imperative summary <= 72 chars>

<Paragraph 1: Why this change is needed and what problem or gap exists
in the current implementation.>

<Paragraph 2: Architectural context, affected files/components, and
design rationale (trade-offs, SSG/hydration safety, CSS variable
inheritance, or Worker binding behavior).>

<Paragraph 3: Verification performed (exact commands run and results).>
```

Example:

```text
ui/bento: preserve card backing layer during custom theme transitions

Semi-transparent card overrides on /experience and /projects allowed the
infinitely extending 1px grid lines (z-[-2]) to bleed through card
surfaces when switching away from the default #0a0a0a theme.

Keep the dedicated z-[-1] backing layer bound to var(--card-bg) inside
src/components/BentoCard.tsx and disable hover color inversion on dense
timeline and project cards via disableHoverInversion. This preserves the
Swiss brutalist hairline grid without sacrificing text contrast across
all five themes in src/contexts/ThemeContext.tsx.

Verified with `npm run build` (tsc -b && vite-react-ssg build) and
`npm run lint` with zero errors.
```

---

## 5. Backend File Structure (`backend/`)

Directory tree of `backend/` (excluding `node_modules/` and `.wrangler/`):

```text
backend/
├── .editorconfig
├── .gitignore
├── .prettierrc
├── .vscode/
│   └── settings.json
├── package-lock.json
├── package.json
├── src/
│   └── index.ts
├── test/
│   ├── env.d.ts
│   ├── index.spec.ts
│   └── tsconfig.json
├── tsconfig.json
├── vitest.config.mts
├── worker-configuration.d.ts
└── wrangler.jsonc
```

### File & Config Reference

- `backend/src/index.ts` — Main Cloudflare Worker entrypoint powered by Hono. Configures CORS for `https://abhishek-rj.vercel.app`, `http://localhost:5173`, and `https://www.abhishekraj.xyz`; handles `OPTIONS *` preflight and `GET /`; and exposes `POST /contact`, which validates `{ email, message? }` with Zod and sends an email via `Resend` using `c.env.RESEND_API`.
- `backend/wrangler.jsonc` — Wrangler configuration defining the Worker name (`backend`), entry (`src/index.ts`), `compatibility_date` (`2026-03-01`), `nodejs_compat` compatibility flag, and `observability.enabled: true`.
- `backend/package.json` — Worker scripts (`deploy`, `dev`, `start`, `test`, `cf-typegen`), runtime dependencies (`hono`, `resend`, `zod`, `dotenv`), and dev dependencies (`wrangler`, `vitest`, `@cloudflare/vitest-pool-workers`, `typescript`, `@types/node`).
- `backend/package-lock.json` — Locked npm dependency tree for the backend package.
- `backend/worker-configuration.d.ts` — Auto-generated Cloudflare Worker runtime and `Env` (`RESEND_API`) TypeScript declarations produced by `npm run cf-typegen` (`wrangler types`). Do not edit manually.
- `backend/tsconfig.json` — Strict TypeScript configuration (`target: "es2024"`, `module: "es2022"`, `moduleResolution: "Bundler"`, `noEmit: true`) covering `worker-configuration.d.ts` and `src/**/*.ts` (excluding `test/`).
- `backend/vitest.config.mts` — Vitest configuration using `@cloudflare/vitest-pool-workers/config` (`defineWorkersConfig`) wired to `./wrangler.jsonc`.
- `backend/test/index.spec.ts` — Worker unit and integration tests using `cloudflare:test` (`env`, `createExecutionContext`, `waitOnExecutionContext`, `SELF`) and Vitest.
- `backend/test/tsconfig.json` — TypeScript config extending `../tsconfig.json` with `@cloudflare/vitest-pool-workers` types for `test/**/*.ts`.
- `backend/test/env.d.ts` — Module augmentation linking `cloudflare:test`'s `ProvidedEnv` interface to the generated `Env`.
- `backend/.editorconfig` — Tab indentation (`indent_style = tab`, `indent_style = space` for `*.yml`), LF line endings, UTF-8, trailing whitespace trimming, final newline.
- `backend/.prettierrc` — Prettier formatting rules (`printWidth: 140`, `singleQuote: true`, `semi: true`, `useTabs: true`).
- `backend/.gitignore` — Ignores `node_modules/`, `.wrangler/`, `.dev.vars*` (except `.dev.vars.example`), `.env*` (except `.env.example`), logs, caches, build outputs, and `AGENTS.md`.
- `backend/.vscode/settings.json` — Associates `wrangler.json` with `jsonc` in VS Code.

---

## 6. Working Notes

- For any visual, layout, copy or content change to the site, load the `portfolio-design` skill first.
- `docs/CONTEXT.md` describes every route and featured project. Update it when projects, roles or routes change.

### Where things live

| To change | Edit |
| --- | --- |
| Bio, social links, latest post, marquee icons, contact form, booking card | `src/pages/Home.tsx` (inline JSX; icon arrays at the top) |
| Jobs | `experiences` array in `src/pages/Experience.tsx` |
| Projects | `projects` array in `src/pages/Projects.tsx` |
| Nav, page title in the header, resume link | `src/components/Header.tsx` (desktop and mobile menus are separate copies) |
| Footer, page shell, background glow | `src/App.tsx` |
| Theme palettes | `THEMES` in `src/contexts/ThemeContext.tsx`; index 0 must match `:root` in `src/index.css` |
| "Currently Listening" track | the YouTube search query in `fetchMusic`, `src/pages/Home.tsx` |

### Verification baseline

- `npm run build` passes.
- `npm run lint` already fails with 4 errors (as of 2026-12-26): `backend/test/env.d.ts`, `src/contexts/ThemeContext.tsx`, and two in `src/pages/Home.tsx`. The bar is no new errors; report the existing ones as pre-existing, and fix them only when asked.
- The frontend has no tests, so check visual changes in a browser. The skill has the recipe.
