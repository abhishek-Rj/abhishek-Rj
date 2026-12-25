---
name: portfolio-design
description: Design playbook for this portfolio site. Use for any change to how it looks or what it shows - styling, layout, cards, themes, animation, responsive fixes, new sections or pages, or adding and editing projects, jobs and links.
---

# Portfolio design

The look is a **blueprint**: black sheets pinned on a near-black page, with 1px hairlines running from every card edge to the edge of the viewport. Structure comes from lines and type; colour is reserved for brands, status and hover. Token values and `BentoCard` internals are in `CLAUDE.md` section 2.

## What makes it look like this site

- **Hairlines are the signature.** Cards align to shared edges, so their lines merge into one grid. Keep `gap-4` and full-width columns; a card at an odd offset adds stray lines across the whole page.
- **Flat and square.** Page-level cards have sharp corners. Rounding belongs to things inside cards (pills, inputs, badges, avatar). The white-framed Latest Post card (`rounded-3xl`) is the one deliberate exception, and it works because it is alone.
- **Hover is the event.** Link cards flip to `--invert-bg` with `--invert-text` content, a dashed border and an icon at `scale-110`. Dense reading cards stay dark.
- **Quiet text, loud headings.** White bold headings, `text-zinc-400` body, `text-zinc-500` for labels and metadata, all in Supply Mono. Only the regular weight is bundled, so bold is browser-synthesised.
- **One idea per tile.** A home tile is a single icon, headline or widget with empty space around it.

## Recipes

**Link tile (home).** Copy the GitHub card in `Home.tsx`: `BentoCard` with `group`, an `absolute inset-0 z-20` anchor with an `aria-label`, `ArrowUpRight` in the top-right corner, content at `z-10`. External links take `target="_blank" rel="noopener noreferrer"`.

**Inverting content.** Every text or icon element with its own colour needs `group-hover:text-[var(--invert-text)] transition-colors`; one that is missed goes white-on-white. Translucent fills use `bg-white/10 group-hover:bg-[var(--invert-text)]/10`.

**Home grid.** Four columns at `lg`, two at `md`, one on mobile; rows are a fixed 250px from `md` up. Adding or resizing a tile means re-balancing the spans so every row fills at both `md` and `lg`. Content taller than 250px needs `md:row-span-2`.

**Project.** Add to `projects`: `title`, `link` (without `https://`, or `""` for none), `icon`, a 1-2 sentence `description`, `stack`. `icon` is currently not rendered.

**Job.** Add to `experiences`, newest first. Bullets are HTML strings; highlight tech with `<strong class='text-white font-bold'>` (`class`, not `className`). `icon` is a 32px logo from `public/`, or the `Briefcase` fallback.

**Tech badge.** `getTechStackProps` exists separately in `Projects.tsx` and `Experience.tsx`, and the two have drifted (Linux, for example, has different icons). Add a new tech to the file that uses it, or to both if both do. An unknown name silently falls back to a white `Code` icon.

**Page.** Add the route in `src/routes.tsx` above `*`; `<SEO>` with title, description and path; the header title branch plus both nav menus in `Header.tsx`; `public/sitemap.xml`; `docs/CONTEXT.md`. Use the wrapper from `Projects.tsx` (`px-4 md:px-0`, then `mt-8 pb-8`).

**Theme.** Add an entry to `THEMES`: a dark `bg`, a darker `cardBg` and a slightly lighter `lineBg` of the same hue, a pastel `invertBg`, and `invertText` equal to `bg`. `--card-deep-bg` (X and Latest Post cards) derives from `--card-bg` in `index.css`.

## Traps

- **`className` does not reliably override `BentoCard`.** Conflicting utilities resolve by order in the compiled CSS, not in the attribute. The base `bg-[var(--card-bg)]` and `border-[var(--line-color)]` beat hex utilities, so `bg-[#FFA116]/10`, `bg-[#0A66C2]/10`, `bg-[#1c1c1c]/50` and `border-[#FFA116]/20` currently have no effect at rest: those cards render plain `--card-bg`. Their `hover:` versions do work. To force a resting tint, use Tailwind v4's important suffix (`bg-[#FFA116]/10!`) and add it to the matching `hover:` class too. Making the existing tints appear is a visible redesign, so ask first.
- **Classes that do nothing:** `animate-in fade-in slide-in-from-bottom-4` (the plugin is not installed) and `box-shadow-glow` (undefined). Subpages have no entrance animation today. Leave these out of new code.
- **Hairlines need the shell's `overflow-hidden`** and cards without their own `overflow-hidden`, which would clip the lines. Clip on an inner wrapper, as the marquee does. Because of the shell, `position: sticky` will not work inside it.
- **Header, footer and `BentoCard` each contain their own copy of the hairline markup.** Change all three together.
- **Theme choice is not saved**; every load starts at black. Saving it must happen in an effect, or hydration breaks.

## Finish

1. `npm run build`, then `npm run lint` with no errors beyond the baseline in `CLAUDE.md` section 6.
2. Look at the result. Run `npx vite preview --port 4519 --strictPort` and view each affected route by its clean URL (`/projects`; `/projects.html` falls through to Home) at about 1280, 800 and 500px wide. Headless Chrome is enough for static views: `google-chrome-stable --headless --hide-scrollbars --virtual-time-budget=2000 --window-size=1280,1500 --screenshot=<scratchpad>/x.png <url>`.
3. If colour or hover changed, use a real browser: hover the card, and click the header toggle through all five themes.
4. Stop the preview server you started, then commit as `CLAUDE.md` section 4 requires.

Done means each affected route was seen at all three widths, and anything not checked is named in the summary.
