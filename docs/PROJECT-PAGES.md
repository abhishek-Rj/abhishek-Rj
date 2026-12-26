# Project detail pages

One page per project, designed and approved. Short on purpose: what it is, how it looks, a few facts. Build them faithfully and add nothing.

Paths to `design/` and `screenshots/` are inside `docs/` in the repo.

## Sources

1. `design/project-pages/<slug>.html`: the approved pages, working in a browser. Add `?theme=dark` for dark mode. The script block marked "Small helper" only runs the file; do not port it.
2. `screenshots/project-pages/<slug>-{light,dark,phone}.png`: 1280px and 500px.
3. `content/project-pages.json`: all text, links, image paths and sizes, keyed by slug. `**bold**` and `[links](url)` work as in `site.json`.
4. `design/project-pages/project-pages.css`: the same CSS, readable, grouped by page.

Where a design file and the built site differ on a shared piece, the built site wins: dotted link underlines, green link hovers, footer, theme button, column, page header. The paintings behind the hero should get the same blur, brightness and opacity as the project thumbnails, using the newer crops already in the repo.

## Build

- Route: `/projects/[slug]`, one static page for each key in `project-pages.json`. Any other slug is a 404. Devmint has no page.
- One shared page component that reads the JSON. Only items with `"type": "drawing"` need their own markup; copy it from the design file.
- Server components throughout. The only client code is the theme button and the floating next project button. CollabNote's cursors are pure CSS.
- Tab title is the same as on every other page. Description: the page's intro as plain text. Add canonical URLs and all eight pages to the sitemap.
- "Go back" links to `/projects`.

## Layout, top to bottom

1. **Header.** Title left, "go back" right, as on the other pages.
2. **Intro.** One sentence.
3. **Hero.** Double frame (1px line, 4px gap, 18px and 13px corners), 16:10, painting behind, screen in front running off the bottom edge. No credit underneath: there it reads as if the painter made the project.
4. **Facts.** Label and text in two columns, 124px for the label.
5. **Numbers.** Three small cards. Broom has none.
6. **Showcase.** Two-column grid of 16px-cornered tiles with a title and one line. `wide` items fill the row. In Gnome Widgets, `wide` applies on phones only.
7. **Notes.** Numbered rows with dashed lines.
8. **Credit.** The last line of text, naming the painter of the background. Keep it while the paintings are used.
9. **Next project.** A small floating card, "view next project" and the name. It appears after 200px of scrolling, stays at the bottom of the window while reading and settles above the footer. Follows the order of `projects.json`, skips projects without a page, and goes from the last to the first.

Sections are 52px apart. Phone rules start at 600px, with smaller terminal text at 440px and 400px.

## Per page

| Slug | Showcase | Watch for |
| --- | --- | --- |
| `gnome-widgets` | Six widgets drawn in HTML and SVG | The GIF player moves only on hover. The widgets are redraws, not screenshots |
| `vawd-image` | Upload, index, search | The results and the listed numbers are illustrations |
| `russhx` | Walkthrough video, search, help | Real app screens, made-up servers on addresses reserved for documentation |
| `collabnote` | Shared document with four moving cursors | The only thing that moves by itself; it must stop with reduced motion |
| `web-world` | Town video, clinic, fountain | Voice chat works; video chat and meetings are "coming next" |
| `procwatch` | Three terminals | Keep output inside `.raw`, so it is not lowercased |
| `broom` | Valley video and four stills | No link or repo. Shortest page, on purpose |
| `retro-arcade` | Alien Wars, Pong, three aliens, pause screen | Two repos, one per game. Pictures only; the videos were too long. Alien Wars is a real frame with a painting and glow added; Pong is redrawn from a real recording that cut off the bottom paddle. The design shows an older next project button |

## Rules that are easy to miss

- Videos never start by themselves: `controls muted playsinline preload="none"`, with a poster and a size.
- The per-page blocks in `project-pages.css` reuse class names (`.ws .wide .tile`, `.shot .term`) with different values. Scope each block to its page.
- Tiles have a 1px inner border, or the black ones vanish in dark mode.
- Never use a real Russhx recording or screenshot: they show real server addresses.
- No page may scroll sideways, down to 360px.

## Decided by Abhishek

- **Cards open these pages**, on home and all projects, and the hover pill says "view project". The live site and GitHub links are on the page itself. Devmint has no page, so its card is not a link.
- **A floating button leads to the next project.** Not in the design files.
- **The painting credit is the last line of text**, and says it is about the background. The design files show it under the hero.
- **Retro Arcade shows pictures, not videos.** The design had two videos; its copy here was changed to match.
- **Web World has voice chat.** The design files still list it as coming next.

## Done means

1. Build, type check and lint pass.
2. All eight pages were compared with their screenshots at 1280px in both themes and at 500px.
3. Tried in a real browser: each video plays, theme spread, "go back", every link, keyboard focus, and CollabNote with reduced motion on.
4. Anything not checked is named in the summary.
