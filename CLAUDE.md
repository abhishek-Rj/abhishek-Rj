# Portfolio version 2

`AGENTS.md` is a symlink to this file. Edit `CLAUDE.md`.

Abhishek Raj's portfolio, rebuilt from scratch in Next.js. It replaces the black bento-grid site at abhishekraj.xyz, which is kept at the git tag `v1`. Carry nothing over from that look: no hairline grid, monospace type, sharp corners or five-theme switcher.

Two things in this repo are not part of the site, and must survive any clean-up:

- `README.md` is Abhishek's GitHub profile page.
- `backend/` is the Cloudflare Worker behind the contact form. It has its own `package.json` and is deployed separately with Wrangler.

The design is finished and approved. The job is to build it faithfully, not to redesign it.

## Sources, in order of authority

1. `docs/design/home.html`, `about.html`, `projects.html`: the approved pages, working in a browser. Exact markup, spacing and behaviour. Add `?theme=dark` for dark mode. The script block marked "Small helper" only runs these files; do not port it. The `Component` class below it holds the real behaviour.
2. `docs/screenshots/`: what each page should look like at 1280px (light and dark) and 500px. Like `docs/references/`, it is gitignored because the repo is public, so it exists only on Abhishek's machine.
3. `docs/DESIGN.md`: the rules and reasons behind the design. Read it before building any UI.
4. `docs/design/styles.css`: the same CSS as the pages, readable and grouped by page.
   For the eight project pages, `docs/PROJECT-PAGES.md` is the spec and `docs/design/project-pages/` the design. Where they differ from the built site on a shared piece, the site wins.
5. `docs/REFERENCES.md`: where ideas and images came from. Inspiration and credits only; when a reference and `docs/design/` disagree, `docs/design/` wins.

| Need | Where |
| --- | --- |
| All copy, links, jobs | `content/site.json` |
| Projects, in display order | `content/projects.json` |
| Text and media of the project pages | `content/project-pages.json` |
| Icon files and their tile colours | `content/icons.json`, `icons/` |
| Images, already optimised | `public/images/` |

## Build

- Next.js App Router, TypeScript, latest stable release. Read the docs shipped in `node_modules/next/dist/docs/` before using an API from memory.
- Routes: `/`, `/about`, `/projects`, `/projects/[slug]`. Permanently redirect the old `/experience` to `/about`.
- Fonts: Geist and Geist Mono through `next/font`, as variable fonts. The design uses in-between weights (450, 650).
- Styling: keep the CSS variables and port `docs/design/styles.css`. CSS Modules or Tailwind are both fine for the rest, as long as the computed result matches.
- Render on the server by default. Only these need client code: theme button, message dialog, project strip arrows, commit graph, hover glide, project filter, next project button.
- The browser tab says "abhishek, software engineer" on every page, and "nothing's here!!" on the 404 page, by request. Give every page a description, canonical URL and Open Graph image; add a sitemap.
- Theme: follow the system setting on a first visit, remember the visitor's choice, and set `data-theme` before first paint so there is no flash. The design files do not do this.

## Not wired in the design

- **Message dialog.** POST JSON `{ email, message? }` to `https://backend.abhishekr2077.workers.dev/contact`. It worked only if the response is ok and contains `success: true`; a validation error comes back as status 200 with `error`. Design sending, sent and failed states in the same quiet style, and keep what was typed on failure.
  The backend accepts requests only from `https://www.abhishekraj.xyz`, `https://abhishek-rj.vercel.app` and `http://localhost:5173`. Run the dev server on port 5173, and add any new domain to that Worker's CORS list in `backend/src/index.ts`. The form therefore fails on Vercel preview links. Never test against the real endpoint; it sends an email.
- **Commit graph.** `content/contributions-sample.json` is a snapshot. Read live data on the server from `https://github.com/users/abhishek-Rj/contributions`, the public page behind the profile graph, and cache it for 6 hours. It needs no token, unlike GitHub's GraphQL API, but its markup can change without notice. If a build cannot reach it, use the snapshot; if a later refresh fails, keep the last good graph. Compute the total, streak and busiest day from the data.
- **CV button.** Uses the Dropbox link in `content/site.json`.

## Rules

- All text displays in lowercase through CSS, except bold underlined links (`.t`) and terminal output (`.raw`). Keep normal capitals in the content itself.
- Motion stays small. No autoplaying video, no entrance animations. The only things that move by themselves are the wave inside "northern lights" and the cursors on the CollabNote page.
- Respect `prefers-reduced-motion` everywhere, and keep everything reachable by keyboard with a visible focus ring.
- Nothing may shift the layout when it opens, loads or is hovered. Give every image a size.
- Do not invent copy, numbers, dates or links. Ask.
- Do not redesign, add sections or add project pages unless asked.
- Never commit `.env` files or tokens. Never push unless asked.

## Git

- **Commit before moving on.** One topic per commit. Finish it, check it and commit it before starting anything else. If the tree is dirty at the start, commit that first.
- **Every commit has a title and a description.** The description covers every change since the last commit: what changed, why, and how it was checked.
- **Title:** `type(area): summary`, imperative, 72 characters or fewer, no full stop.
- Never push unless asked.

| Type | For |
| --- | --- |
| `feat` | something new |
| `upt` | update to something that exists: content, behaviour, dependencies |
| `improve` | making something existing better: polish, accessibility |
| `fix` | a bug |
| `style` | visual or CSS changes only |
| `refactor` | restructuring with no visible change |
| `perf` | speed |
| `docs` | documentation |
| `test` | tests |
| `chore` | setup, config, removing files |
| `revert` | undoing a commit |

```text
feat(home): add message dialog that opens from the link

- Add MessageDialog with open, close and focus return
- Port the clip-path unfold from docs/design/home.html
- Shift sideways on phones so the card fits

Visitors can write without leaving the page. Checked in Chrome at
1280px and 500px: Escape, X and click outside all close it.
```

## Done means

1. Build, type check and lint pass.
2. Each page was compared with its screenshot at 1280px in both themes and at 500px.
3. These were tried in a real browser: theme spread, dialog (open, Escape, click outside, X, focus returns to the link), strip arrows, drawing on the graph, experience hover, every project filter.
4. Anything not checked is named in the summary.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
