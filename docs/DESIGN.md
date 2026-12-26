# Design notes, version 2

Paths to `design/`, `references/` and `screenshots/` here are inside `docs/`.

A quiet, single-column page that reads like a short letter. Text does most of the work, colour comes from the projects and paintings, and rounded cards sit close together. Exact values are in `design/`; this file explains what matters and why.

## Foundations

**Column.** 640px wide, 24px side padding, centred. Sections are 52px apart, the footer 56px. The project strip on the home page is the only thing that runs wider: it bleeds off the right edge.

**Type.** Geist throughout.

| Use | Size | Weight |
| --- | --- | --- |
| Headline, page title | 20px, tracking -0.012em | 600, 650 |
| Name | 17px | 650 |
| Body | 16px / 1.65 | 450 |
| Section label ("writing", "tools") | 16px, muted | 450 |
| Item titles, list text | 15px | 600, 450 |
| Card descriptions, dates | 14px | 450 |

**Colour.**

| Token | Light | Dark | Use |
| --- | --- | --- | --- |
| `--bg` | `#fdfdfd` | `#111112` | page |
| `--ink` | `#141414` | `#f2f2f3` | headings, links |
| `--body` | `#47474b` | `#b9b9be` | text |
| `--mute` | `#6e6e73` | `#8e8e94` | labels, dates |
| `--line` | `#e4e4e6` | `#2b2b2e` | borders |
| `--soft` | `#f3f3f4` | `#1b1b1d` | cards |
| `--accent` | `#1b7a4b` | `#4fc98c` | hover, focus |
| `--g0` to `--g4` | GitHub's light greens | GitHub's dark greens | commit graph only |

The graph greens are GitHub's exact values. Do not adjust them to match the accent.

**Corners.** Cards and the dialog 20px, graph panel and tool tray 18px, inputs and thumbnails 11px, icon tiles 7 to 10px. Thumbnail screens are rounded only at the top, because they run off the bottom edge.

**Lines in text.** Link underlines are dotted, in the same colour as their text, and turn solid on hover. Green text shifts a shade on hover. The dashed lines between a title and its date are the body colour at 70%. In `design/` both are fainter and the underlines are solid; changed on request.

**Lowercase.** Everything shows in lowercase except bold underlined links and terminal output.

## Shared pieces

**Theme button** (footer, right). The new theme spreads in a soft-edged circle from the click point over 1.1s, using the View Transitions API with an animated mask. Animate the mask's size and position, not a custom property in its gradient: Firefox does not animate that on view transitions, and the theme just snaps. Without that API, or with reduced motion, the theme just switches. Colour transitions are turned off during the spread (`.swap`), or the two fight.

**Thumbnails.** A painting crop behind, blurred by 6px (sharp in `design/`; blurred on request), a screen in front, lowered and running off the bottom edge. On hover the screen slides down 8px and a small pill ("view project") fades in at the top. Nothing else moves.

- Dark mode: black and white crops, darkened to 62% brightness (`design/` has 78%; made darker on request). Crop dark, textured parts of the painting: only the top strip and sides show around the screen, so pale paper there looks wrong.
- Light mode: colour crops at 50% opacity, 85% saturation and 80% brightness on white (`design/` has 42% opacity and full brightness; made darker on request). They must stay faint so the project leads.
- Gnome Widgets has no screen. The widgets float directly on the painting as dark glass.
- Every card opens its project page. Devmint has none, so it gets no link, pill or hover.

**Stack tiles** (projects page). 28px logos in place of names; the name appears above on hover. JavaScript is yellow on black, on purpose.

## Home

1. **Sky.** Church's "Aurora Borealis" as a faded banner behind the header: 220px tall, 34% opacity in light, 40% in dark, fading to nothing. Decorative.
2. **Header.** Sticks to the top and gains a solid backing as you scroll. Nothing around it may set `overflow`, not even `clip`, or it wobbles on iPhones. The five social tiles overlap slightly; each leans its own way. The hovered one springs up, straightens and shows its name, and the others make a little room.
3. **Summary.** Personal and light, with no headline above it (`design/` still shows one; removed on request). No employers here; that is what the about page is for. "northern lights" has slow waves of teal, green and lime moving inside the letters only, never outside them.
4. **Message dialog.** Opens exactly over the words "send a message": its title lands on the clicked text and the card unfolds around it with `clip-path`. Nothing below moves. It closes back into the text with X, Escape or a click outside. On phones it shifts sideways to fit and does not focus the field, so the keyboard stays down.
5. **Featured projects.** Title only, no description. Order: Gnome Widgets, VAWD Image, Web World, Russhx, ProcWatch. "all projects" has a dotted underline.
6. **Writing.** Thumbnail, title, dashed leader, date. Built to grow to several posts.
7. **Commit history.** A year of squares with a status line underneath. Hovering a square describes that day. "draw on it" empties the grid so visitors can draw; dragging over a filled square erases it. On phones only the latest 26 weeks show.

## About

The serious page: no northern lights line here.

- **Summary.** Three project links open small pop-ups on hover: widgets and game shots fan out, the SSH manager shows one screenshot. Hidden on phones.
- **Tools.** Logo tiles in a double-bordered tray, in three groups with dividers.
- **Experience, open source, achievements.** One highlight glides from row to row and resizes to fit, trailing the pointer slightly so it feels magnetic. It appears in place on entry and fades on leave; it does not slide in from another row. This matters a lot to Abhishek, so match the timing in `styles.css` (`.glow`).
- **Painting.** Church's "Aurora Borealis" closes the page: one image at full column width, 18px corners, with the caption "Aurora Borealis by Frederic Edwin Church" underneath. It does not move or react to hover.
- Education is one sentence in the summary, not a section.

## All projects

A six-column bento grid with 12px gaps and a filter: all 9, web 4, linux 3, games 2.

| Row | Cards |
| --- | --- |
| 1 | Gnome Widgets, full width |
| 2 | VAWD Image, Russhx |
| 3 | CollabNote, full width, thumbnail left and text right |
| 4 | Web World, ProcWatch |
| 5 | Devmint, Broom, Retro Arcade |

Filtered views resize the small cards so no row has a gap. On phones it is one column. A credit line under the grid names Lawrence Yang, whose paintings are behind the thumbnails; keep it as long as they are used. Broom sits low on purpose: Abhishek is not a game developer, it was an experiment.

## Page not found

Not in `design/`; added on request. The usual page header, one sentence with two links, and "404" drawn in the commit graph's squares, the same size as on the home page (53 columns, 26 on phones). Its empty squares are a neutral gray instead of GitHub's blue-gray. It does not move.

## Project detail pages

Eight pages with one shared layout; see `PROJECT-PAGES.md`. Devmint has none. Changes from the design: the ring in the GIF player also waits for a hover, and the numbers on the VAWD Image page are the body colour, because the muted grey was too faint on its tile.

`design/collabnote-cursors.html` and `design/detail-pages/` hold the material the pages were made from.

## To settle before launch

- Get Lawrence Yang's permission to use the paintings. Three are signed; the snowmen painting carries no signature, so confirm it is his too.
- The resume and this design disagree on Topprix's dates, and the resume leaves out Wiranium.
- The ClickHouse row says "in review". Change it when the pull request is merged.
- The Devmint thumbnail is a drawing. A real screenshot would be better.
- The Russhx screenshot is a redraw with made-up servers. Never replace it with a real one that shows server addresses.
