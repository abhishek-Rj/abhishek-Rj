# Portfolio Context (`abhishekraj.xyz`)

Reference documentation for the personal portfolio (`https://abhishekraj.xyz/`) and its serverless contact API backend, kept separate from the root `README.md` so the root file remains focused on the GitHub profile page.

---

## Overview

- **Swiss Brutalist / Bento Grid UI:** Built around `BentoGrid` and `BentoCard` components featuring `1px` hairline borders that extend across the viewport, solid card backing layers (`z-[-1]`), dashed hover borders, hover color inversion, and compact `Supply Mono` monospace typography.
- **Dynamic 5-Theme Cycler:** Managed via `ThemeContext` (`src/contexts/ThemeContext.tsx`) and toggled from the header (`src/components/Header.tsx`), cycling through 5 dark palettes (default black, crimson, indigo, forest green, and olive/amber) with paired pastel hover-inversion CSS variables (`--bg-color`, `--card-bg`, `--line-color`, `--invert-bg`, `--invert-text`).
- **Static Site Generation (SSG) & SEO:** Pre-rendered with `vite-react-ssg` (`createRoot = ViteReactSSG({ routes })` in `src/main.tsx`) for fast loads and crawlable HTML, paired with per-route metadata via `src/components/SEO.tsx` (`Head` title, meta description, canonical URL, Open Graph, Twitter Card, and JSON-LD `Person` schema on `/`), `public/robots.txt`, `public/sitemap.xml`, and `vercel.json` clean-URL configuration.

---

## Tech Stack

### Frontend
- **Framework & Routing:** React 19, TypeScript, `react-router-dom` v6 (`^6.30.6`)
- **Build & SSG:** Vite 7 (`@vitejs/plugin-react-swc`), `vite-react-ssg` (`^0.9.3`)
- **Styling & Icons:** Tailwind CSS v4 (`@tailwindcss/vite`), custom CSS variables & local fonts (`PPSupplyMono-Regular.otf`, `GeistPixel-Square.otf`), `lucide-react`, `react-icons`

### Backend (`backend/`)
- **Runtime:** Cloudflare Workers (`wrangler`)
- **API & Validation:** Hono (`hono`), Zod (`zod`)
- **Email Delivery:** Resend (`resend`) via `POST /contact`
- **Testing:** Vitest (`vitest` + `@cloudflare/vitest-pool-workers`)

---

## Routes & Pages

Routes are defined in `src/routes.tsx` under the root `App` layout (`Header`, `<Outlet />`, and footer), with `*` falling back to `Home`:

| Route | Page | Highlights |
| --- | --- | --- |
| `/` | `src/pages/Home.tsx` | Bento grid with bio card, GitHub/LeetCode/LinkedIn/X links, latest Medium post card, YouTube "Currently Listening" card (uses `VITE_GOOGLE_API` when configured), dual-row tech stack marquee, contact form (`POST /contact`), and 30-min Cal.com booking card. |
| `/experience` | `src/pages/Experience.tsx` | Interactive timeline of roles (**AfterQuery**, **Wiranium**, **Topprix**) with `IntersectionObserver` scroll tracking, responsibilities, and tech stack badges. |
| `/projects` | `src/pages/Projects.tsx` | 2-column Bento grid of featured engineering projects and stack tags. |

### Featured Projects (`src/pages/Projects.tsx`)

- **ProcWatch** ([github.com/abhishek-Rj/ProcWatch](https://github.com/abhishek-Rj/ProcWatch)) — User-space Linux process health and resource monitor in modern C++17 tracking RSS memory, thread counts, and open file descriptors with drift-free steady clocks, anomaly alerts, and table/NDJSON output (`C++`, `Linux`, `CLI`, `CMake`).
- **CollabNote** ([github.com/abhishek-Rj/collabnote](https://github.com/abhishek-Rj/collabnote)) — Real-time collaborative document editing platform with CRDT multi-user synchronization, a concurrent Go (Gin & GORM) backend, and a Next.js 16 frontend (`Next.js`, `Go`, `Postgres`, `CRDT`, `WebSockets`).
- **Russhx** ([github.com/abhishek-Rj/russhx](https://github.com/abhishek-Rj/russhx)) — Keyboard-first terminal user interface (TUI) SSH server manager written in Rust and backed by a local SQLite database (`Rust`, `SQLite`, `TUI`).
- **VAWD Image** ([vawd.abhishekraj.xyz](https://vawd.abhishekraj.xyz)) — Microservice image search engine powered by a RAG pipeline for visual content search (`Next.js`, `Go`, `Kafka`, `Amazon Bedrock`, `Python`, `Pinecone`).
- **Web World** ([webworld.abhishekraj.xyz](https://webworld.abhishekraj.xyz)) — 2D pixelated virtual world with avatar customization, side quests, and dedicated WebRTC voice/video rooms (`Vite`, `Phaser`, `Node.js`, `WebSockets`, `Mediasoup`).
- **Broom** — 3D racing game built from scratch with custom Blender textures and Unreal Engine Blueprints + C++ (`Unreal Engine`, `Blender`, `C++`).
- **Devmint** ([devmint.tech](https://devmint.tech)) — High-conversion marketing landing page for the Devmint freelancing agency (`Frontend`, `UI/UX`).
- **Online Clipboard** — Ephemeral clipboard tool for sharing quick text snippets, links, and images across devices (`Next.js`, `Redis`).
- **Retro Arcade Emulator** — Low-level recreations of classic arcade games such as Pong and Alien Wars using raw C++ rendering loops (`C++`, `SFML`).

---

## Project Structure

```text
.
├── docs/
│   └── CONTEXT.md          # Portfolio technical context & architecture overview
├── public/                 # Static assets (pfp.jpg, company logos, fonts/, robots.txt, sitemap.xml)
├── src/
│   ├── components/         # BentoGrid, BentoCard, Header (nav + theme cycler), SEO (Head tags)
│   ├── contexts/           # ThemeContext (5-theme palette switcher & CSS variable updater)
│   ├── pages/              # Route views: Home.tsx, Experience.tsx, Projects.tsx
│   ├── App.tsx             # Root layout shell (Header, Outlet, Footer)
│   ├── routes.tsx          # vite-react-ssg RouteRecord definitions
│   ├── main.tsx            # ViteReactSSG entry point
│   └── index.css           # Tailwind CSS v4 import, @font-face rules, :root defaults, animations
├── backend/                # Cloudflare Worker contact service
│   ├── src/index.ts        # Hono app with CORS, GET /, and POST /contact (Zod + Resend)
│   ├── test/               # Vitest + Cloudflare Worker pool test suite
│   ├── wrangler.jsonc      # Wrangler Worker configuration
│   ├── vitest.config.mts   # Vitest Workers test configuration
│   └── package.json        # Worker dependencies and scripts
├── CLAUDE.md               # AI coding agent guidelines, design system & commit policy
├── AGENTS.md               # Symlink to CLAUDE.md
├── README.md               # GitHub profile README
├── index.html              # Base HTML template
├── vite.config.ts          # Vite configuration (React SWC + Tailwind v4 plugins)
├── vercel.json             # Vercel hosting config (cleanUrls, trailingSlash, rewrite)
└── package.json            # Frontend dependencies and SSG scripts
```

---

## Development & Scripts

### Frontend (Repository Root)

Install dependencies:

```bash
npm install
```

Available scripts from `package.json`:

| Command | Script | Description |
| --- | --- | --- |
| `npm run dev` | `vite-react-ssg dev` | Start the local SSG development server. |
| `npm run build` | `tsc -b && vite-react-ssg build` | Type-check and generate static pre-rendered production output. |
| `npm run preview` | `vite preview` | Preview the built production bundle locally. |
| `npm run lint` | `eslint .` | Run ESLint across the frontend codebase. |

> **Optional frontend environment variable:** `VITE_GOOGLE_API` enables the YouTube API lookup for the "Currently Listening" card in `src/pages/Home.tsx` (the card renders a fallback state when unset).

### Backend (`backend/`)

Install dependencies:

```bash
cd backend
npm install
```

Available scripts from `backend/package.json`:

| Command | Script | Description |
| --- | --- | --- |
| `npm run dev` | `wrangler dev` | Run the Cloudflare Worker locally (default `http://localhost:8787/`). |
| `npm run start` | `wrangler dev` | Alias for `wrangler dev`. |
| `npm run test` | `vitest` | Run the Worker test suite in `backend/test/`. |
| `npm run cf-typegen` | `wrangler types` | Regenerate Cloudflare Worker `Env` TypeScript bindings. |
| `npm run deploy` | `wrangler deploy` | Deploy the Worker to Cloudflare. |

> **Worker secret binding:** `POST /contact` expects the `RESEND_API` environment binding configured via Wrangler secrets / local dev environment (never commit secrets to version control).
