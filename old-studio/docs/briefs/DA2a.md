# DA2a: one grid, its rules and read mode; the lines window draws through it (the worker's brief)

Written 20 December 2026 by the data build's coordinator (`session_01AxkzwZ1qd4m1QBsVYvgsRW`). **A short session: read mode only;
the edit mode is DA2b.** Read first `CLAUDE.md`, the rule files `.claude/rules/data.md`, `kpi.md`, `everywhere.md`, `ui.md`,
`checks.md`, `languages.md`, `viewer.md`, then `docs/briefs/DA.md` (the step DA2 and the three sections above the steps),
`docs/plan-data.md` Part A (the row "A grid of cells" and point 2 under it), and the mock `docs/briefs/mocks/data-journey.html`,
moments 4 and 10. This file wins over the group brief. What the workers before you reported is in `docs/handoff-data.md`, "Steps
built". Decisions from 9010 on (`docs/adr/index.md`).

## What the owner sees after DA2a

A dashboard's **"N records"** button (the lines window, `#wg-lines`, and a tile's "The lines behind it"): **the whole file scrolls**
in one list (Sales: 93,781 lines), no "50 a page" with arrows; the search, the sort by a click on a heading, the total's line at the
foot, the count and the download as a spreadsheet are as today; **new: a filter on each column** (a grouping: its values with ticks; a figure: at
least, at most; a month: from, to), each filter in use shown as a chip with its ×, and the count, the total and the download follow
what is filtered. Nothing else looks different. No row of Admin Control (the owner's rule: core to data).

## What to build

- **Rules first: `templates/grid.js`, `PORTAL.grid`**, with `tools/check-grid.mjs`. Two parts in one file:
  - **The pure part** (values in, values out, no page): which rows show and in what order for a search, a sort and the columns'
    filters (`order(desc, state)` → the rows' indexes; a figure sorts as a number, a month by its key, text by `localeCompare`, a
    stable sort); which rows are drawn for a scroll (`slice(n, rowHeight, scrollTop, height)` → first, last, the space above and
    below; a fixed row height); a column's filter as values (`{ in: [...] }`, `{ min, max }`, `{ from, to }`) and its cleaner; what
    a column's filter offers (its values by how often, from `PORTAL.profile.of` where it has them: never a second count). Name the
    functions as you find best and say them at the head of the file, as `profile.js` does.
  - **The drawing** `PORTAL.grid(host, desc)` in **read mode**: one grid from a description (`cols`: `label`, `kind`, `num`, how a
    value is written and searched; `n` and a row read by index; `foot`: the total's line from the rows shown; the words for "none";
    `said`: what the place hears, a row or a column chosen, the count shown). **Drawn only where it shows**: the rows in view and a
    few around them, the rest space; the head and the foot stay in place; keys (arrows, Page up and down, Home, End) move through
    rows; a screen reader hears a table with its row count (`aria-rowcount`, `aria-rowindex`). A column's head carries its name, the
    sort, the filter's button, **a slot for its kind's icon and one for a health band** (empty now: DA3 and DA5 fill them). The
    description takes `mode: "edit"` in DA2b: shape it so that is an addition, not a rewrite.
- **The lines window draws through it**: `openLines` (`templates/views/lib/widgets/reading.js`, about lines 177 to 214) keeps its
  window (`rwin`), its bar (`#wg-ln-find`, `.wg-ln-count`, `#wg-ln-xl`), its columns and how a value is written; its own table,
  its `shown()`, `paint()` and pager go, and the grid stands in their place. A row's values are worked out when first needed, not
  all 93,781 by 24 as the window opens, unless a search or a sort asks for them (measure both and say the times). The download
  (`#wg-ln-xl`) gives what is shown (searched, filtered, sorted), as today.
- **The filter's menu is not a second picker**: find the menu a page filter's chip opens today (the engine's value list with ticks
  and its search, `templates/views/lib/widgets/` and `explore.js`) and use the same component and classes; if it cannot be used as
  it is, say why in a decision and grow it, never copy it. A grid's filters are the window's own and end with it: they do not
  touch the page's filters.
- **Where `grid.js` is read**: beside `profile.js` (`templates/shell.html`, the script `view-lib-explore`, decision 9004), so the
  engine and the shell's Bring your figures (DA2b) both have it; say what it adds to what loads first, and take a decision if you
  place it elsewhere.
- **Leave alone in this step**: `PORTAL.gridWith` (`views/lib/widgets/model.js`), `openFigures` (`window.js`), Bring your figures'
  grid (`shell/documents.js`, `br-grid`) and their styles: DA2b. **`templates/editor/drawing.js` calls `PORTAL.gridWith` (a slide
  chart's figures, `ed-ch-grid`) and is never changed by the data build**: say in your report what DA2b must keep for it.
- **Styles**: a new block in `templates/styles/portal.css` (the engine's stylesheet), every value a step of the theme
  (`tools/tokens.py --check`); the lines window's classes that the walk reads (`.wg-lnwin`, `.wg-ln-body`, `.wg-ln-count`) stay;
  rules of `.wg-ln` that nothing uses any more are deleted with the table. Light, dark, 390 px (the grid scrolls sideways inside
  itself, the page never). `prefers-reduced-motion` respected.
- **Words** in French and Spanish (`templates/shell/languages.js`); **Help** (`templates/help/manual.json`: the entry of the lines
  behind a figure says the scroll and the filters; then `node tools/make-guide.mjs`); **rules**: `.claude/rules/data.md` (one line a
  rule) and `docs/reference/data.md` (in full): one grid, `PORTAL.grid`, never a second table of cells; drawn only where it shows.

## Shared files you touch, and how

`templates/views/lib/widgets/reading.js` (`openLines` only), `templates/shell.html` (one line), `templates/styles/portal.css` (a
block; dead `.wg-ln` rules out), `templates/shell/languages.js`, `templates/help/manual.json`, `tools/check-served.js` (the
assertions that count 50 rows a page, below; one new block). Say each in your report.

## Checks

The unit tests (in the background, once); `python3 tools/tokens.py --check`; `node tools/check-grid.mjs` (the order for a search, a
sort and each kind of filter on a made-up table and on `sample/brenvo/files/sales-orders.xlsx` read by `templates/ingest.js`; the
slice for a scroll at the top, the middle, the end and past it; the times), `check-profile.mjs`, `check-help.mjs`, `make-guide.mjs
--check`. **Its own walkthrough block** "One grid, read mode (plan step DA2a ...)": on the test company's Chargeback, "N records"
opens the grid with as many lines as the button says, far fewer rows drawn than lines, a scroll to the end shows the last line, the
search, the sort, one filter of each kind with its chip, the total and the count following, the download's rows equal to what is
shown; and on Sales brought in (as DA1a's block does) the window opens and scrolls within the time you set. **Blocks to rerun and
bring up to date** (they read `.wg-ln tbody tr`, `.wg-ln thead th`, `tfoot`, and one asks for exactly 50 rows; find them with `grep
-n "wg-ln\|wg-lines" tools/check-served.js`): "The reading tools over a page's KPIs" (about line 2802), "The tools over the KPIs are
one compact row of icons" (3431), "Observations of 4 December, piece 3" (3808), "Chargeback downloaded as HTML and opened" (16862),
"Undo; a presentation's page" (22047), "French; the dark face; a phone" (24878), "Chargeback dashboard a tile takes a material"
(28336), and the tile's block at about line 1020. A check's meaning stays (as many lines as the page says, a search, a sort, the
total); only how it reads the rows changes. Known on `main` and not yours: "The foot of a page downloaded as HTML" fails.
Screenshots of the window in light, dark and at 390 px, one with a filter open.

## Done when

The lines window scrolls the whole of Sales through `PORTAL.grid`, with its search, sort, filters, total, count and download; no
table of its own is left in `openLines`; the guards pass; a fresh build equals `site/`; the pull request is ready, with `main`
merged in. Report as "How a worker works with the coordinator" says, with what DA2b needs to know.
