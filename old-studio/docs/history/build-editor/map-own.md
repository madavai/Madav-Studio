# Map: slides of one's own, the studio, the ribbon, New slide, decks, presenting and export

Input for the people who design and build observation 6, items bb and cc (the create screen). Read-only survey of branch
`claude/charming-clarke-hi2dzl` at HEAD. Line numbers are approximate (HEAD of 9 December 2026).

---

## 0. What governs this map (read first)

The owner's later words in `docs/observations.md` (item cc, after "start building") change two things the computed task states:

1. **Dashboards are left exactly as they are.** "Do not disturb dashboards for now. Once we finish slides, we will go to
   dashboards." The observation adds: "the format ribbon stays on dashboards, My dashboard and the studio frame for now; it
   leaves only the theme screen and slides; its code is deleted once dashboards are reworked; this replaces 'into the tile's
   pane on the right' for now".
   - So **`templates/ribbon.js` is NOT deleted in this build.** It leaves the theme screen (`pl-rb`) and slides; it stays as
     `st-rb` (the studio frame's ribbon on Chargeback, Projects, People, Ops blocks, pages from files, My dashboard) and
     `wg-p-rb` (the component window, which My dashboard still uses).
   - **The dashboard tile pane does NOT take over Font and Box now.** Section 6 maps what it would take, for later.
2. **Tables on a slide are the focus**: typed in place, Tab and arrows between cells, + at the right and bottom edges,
   columns sized by dragging, a header row, paste from a spreadsheet, and the table's own panel.
3. **Presenting stays exactly as it is** (slide's control bar, list of slides with Home, build steps, story, grounds,
   presenter window, transitions); **the section's tiles, the top bar and the list of slides stay**; New slide opens the
   create screen; the slide made is added to the section's tiles and to the list of slides; a click on it opens the same
   create screen; slides of one's own made before open there too (their parts become objects; live charts stay live).
4. The owner's last remark (relayed by the harness): "in the create screen on the right tab, the text sometimes looks a little
   not so great" → the Properties panel's text is set with care: one type scale, aligned label column, no cramped or clipped
   words (labels 12px/600 as names, values in the field, units inside the field, as the mock's `mk-r`/`mk-l`/`mk-f`).

---

## 1. Where a slide of one's own lives today (the data)

### 1.1 The list of slides: `portal.slides` (shell.js ~4322-4430)
- `SL_KEY = "portal.slides"`, `SL_MAX = 120`. Entry, cleaned by `slTidy`: `{ id: /^[a-z0-9]{4,12}$/, title (80), lead (160), when (ISO) }`.
- Read at boot (or from `fp-data.slides` in a file); `slRoute(s)` for each:
  - `VIEWS["slide-<id>"] = "css-portal"`; `ROUTES["slide-<id>"] = { view, own: true, trail }` (trail: its section by
    `secOf(sk)`, its deck `["slide-<first>", deck.title]`, then the slide's title).
  - `PORTAL.kpiLive.pages[k] = title` and `PORTAL.kpiLive.bare[k] = 1` (so a slide is never offered as a source of charts).
  - `PORTAL.views[k] = PORTAL.slideView(id)`, `PORTAL.from[k] = "view-slide"`.
  - `NO_HTML.push(k)`: a slide downloads as information only, as PDF or as a presentation program (its charts are drawn by other pages).
  - `PORTAL.shell.present.page(k, true)`: the slide joins `PAGES` of present.js (the list of slides, the Present window).
- API `PORTAL.shell.slides` (shell.js ~6552): `list, get, make (= slNew), put (= slPut), rename, copy, remove, layout (= slAsLayout), can`.
  Users: `views/lib/slide.js` (get, can, remove, rename, copy, layout), `views/home.js` (`ownSlides`, `placed`: list, can,
  make), `lib/widgets.js` (`slidesOf`, `onSlide`, `slideRows`: list, get, put, can), the fp-data writer (shell.js 1137).
- Removal: `slRemove` (two clicks) → `slGone(id)` (shell.js ~6141): list, `portal.widgets["slide-<id>"]`, present page, the
  folder (`SEC.drop`), route, host, view.

### 1.2 What stands on a slide: `portal.widgets["slide-<id>"]` (the KPI engine's arrangement)
- A slide is a page of the engine (`PORTAL.kpiHost.block({ bare: true, parts: true, … })`), so its content is kept as any
  page's arrangement: `{ v: 3, star, views: [{ id, name, items, shown, f, tab, cmp }], seen, inbox }`.
- **Seeding** writes `{ inbox: [items] }` (`slMake`, `slPut`, `dkSlide`, `onSlide`, `showOn`): the engine takes the inbox into
  the view that shows when the page is next drawn (`takeIn`, widgets.js ~2701). Copies (`slCopy`) and layouts copy the whole
  record. `itemsOf(k)` in slide.js and home.js reads `inbox`, else the starred view's items.
- **A slide's items** (cleaned by `clean()` widgets.js ~384 or `foreign()` ~2653). Two kinds:

  **(a) A component of one's own** `{ id, type: "kpi", form: "text", kind, title, note, val, size, … }`
  | field | meaning |
  |---|---|
  | `kind` | `head` Heading, `para` Text, `list` List, `steps` Steps, `quote` Statement, `fig` Figure, `table` Table, `pic` Picture, `link` Link (`KINDS`, ~115); `chart` = a place a template keeps for a chart still to choose |
  | `title` (80) | heading / title / "From" of a statement / a figure's name / a link's words |
  | `note` (2000) | the body: text, lines of a list or steps (bullets/numbers stripped by `noteLines`), a table's rows as `a | b | c` lines, a figure's line under it, a statement's sentence |
  | `val` (24) | a figure's value ("1,250") |
  | `img` | a picture as a data URI (png/jpeg/webp/gif, ≤ 700,000 chars; made ≤1400px by `shrink`, ~3812) |
  | `to` | the page it leads to (`#<route>` or `bm-<id>`, a saved view) → a pill "Open <page>"; for `link` the pill alone, large |
  | `ph` | its words are a template's hints (soft, chosen whole on first click) until something is written |
  | `fx` | its format by the ribbon's value names (section 3.4) |
  | `runs` | words formatted one by one: `{ title|note|val: [{ t, b, i, u, s, c, hl, sup, sub, f, sz }] }` |
  | legacy `tsz`, `tw`, `align`, `tc` | the format bar of 7 December, read into `fx` by `clean` |

  **(b) A live chart of another page** ("far" tile) `{ id, type: "far", from, std | kpi, name, size }`
  - `from`: the page key (`chargeback`, `projects`, `people`, `ops-team`, `ops-chrs`, `ops-run`, `ops-projects`,
    `page-<id>` …; never `slide-*`, `mine`).
  - `std`: the id of a standard KPI of that page, drawn by `LIVE.eng[from].std(id)`; or `kpi`: a KPI description drawn by
    `LIVE.eng[from].draw(kpi, id)` (form, m, dims, split, f, n, title, lab, leg, look, colors, target …).
  - `name`: its name when it is a standard KPI.

  **Placement fields (both kinds)**: `size` (`w3`…`w12`, of twelve columns), `at` `[column, row, columns wide, rows high]`
  on a free canvas (rows of `ROWH = 56` px), `over` (lies over), `tab` (a tab of the page), `memo` (a note under it, 400),
  `fx` on a far tile (its box and its title's format). A page holds at most `MAX = 40` tiles.

### 1.3 Presentations: `portal.decks` (shell.js ~4427-4520)
- `DK_KEY = "portal.decks"`, `DK_MAX = 24`, cleaned by `dkTidy`:
  `{ id, title, slides: [slide ids, in order], when, from, src (brought from a file), of: { slideId: index in the file },
  off: { "si:kind:n": 1 } (changes of Make it beautiful switched off), sets: { "si:pi": dataset id }, look: { ground, own,
  move, dir, dur }, tpl }`. A slide stands in one presentation at most; a deck with no slides is dropped.
- API `PORTAL.shell.decks` (~6545): `list, get, of(key), deckOf(sid), look, setLook, add(did, after) → slNew({deck, after}),
  out, move, rename, remove, put (dkPut), make (dkNew), bring (dkBring), changes (dkChanges), present(sid)`.
- On the home a deck is one document (`deck-<id>`); its "more" menu has Present and Remove.

### 1.4 Other records about a slide
| key | what | carried |
|---|---|---|
| `portal.slide-layouts` | layouts of one's own (`slAsLayout`, ≤12): `{ id, name, items: (the whole kept record), thumb: [[kind, width]] }` | workspace part `layouts` |
| `portal.notes["slide-<id>"]` | speaker notes (4000) | fp-data `notes` |
| `portal.story["slide-<id>"]` | caption under the slide (300) | fp-data `story` |
| `portal.show.each["slide-<id>"]` | its own transition `{ m, d, s }` (present.js) | — |
| deck `look` | ground and transition of a presentation | fp-data `decks` |
| `portal.workspace` sections | the folder a slide or deck stands in (`SEC.claim/put/drop/begin`, `W.sections.of`) | workspace |
| `deck:<id>` (IndexedDB) | the file a deck was brought from | backup |
| `page-<id>` data sets | figures of one's own behind a chart on a slide (`pgQuiet`/`PORTAL.shell.pages.make`) | backup |

- Workspace `PARTS` (workspace.js 19): `slides → portal.slides`, `layouts → portal.slide-layouts`, `decks → portal.decks`,
  `arrangements → portal.widgets`. `tests/test_workspace.py` compares `PARTS` with `docs/workspace-contract.md`.
  `tools/check-workspace.mjs` seeds `portal.slides`.
- A whole-portal file carries `fp-data.kpis` (every arrangement, `PORTAL.kpiHost.layouts()`, so slide content too),
  `slides`, `decks`, `notes`, `story` (shell.js 1134-1141).

**For the new model**: if slide content leaves `portal.widgets`, the new record must be added to (1) the workspace `PARTS`
and the contract table (or ride under `more`, automatic for a `portal.` name), (2) the fp-data writer, (3) backup (automatic
for `portal.` names), (4) `slCopy`, `slGone`, `slAsLayout`, `dkSlide`, `slPut`, `onSlide`, `showOn`, the home preview, the
deck strip's thumbnails, `fromSlides` (Save as a template), the assistant's read/put.

---

## 2. The slide page today (`templates/views/lib/slide.js`, 97 lines)

`PORTAL.slideView(id)` returns a view that draws, in `.wrap.mine.slide`:
1. **The top line** (`.xp-top`): the way back (the slide's section, or "Your documents"), then, for an editor
   (`S.can()`), `.sm-acts`: "Your own slide. Kept in this browser only." and the tools:
   | id | does | where it goes in the create screen (proposal) |
   |---|---|---|
   | `#slide-remove` | remove (click twice) | top bar "…" or Slide panel; Delete with nothing chosen is NOT remove |
   | `#slide-present` | presses `#portal-present` (a deck: the whole presentation from here) | top bar **Preview** (mock) — keep Present too |
   | `#slide-pane` | "This slide": layout, ground of the slides, transition (`openSlidePane`) | the Properties panel with nothing chosen ("Slide": Theme, Transition, Speed, Background, Notes, Where it stands) |
   | `#slide-deck` | Put in a presentation (`dkPut`) | Slide panel, "Where it stands" |
   | `#slide-name` | title and subtitle (`slRename`) | typed on the slide (title and subtitle objects); the tile and list take the title |
   | `#slide-copy` | Duplicate (`slCopy`; in a deck: after it) | top bar / Slide panel |
   | `#slide-keep` | Save as a layout (`slAsLayout`) | see 7.3 (decision) |
   | `#slide-tpl` | Save as a template (`PORTAL.shell.templates.save(key)`) | Slide panel or top bar "…" |
2. **The head** (`.xp-head`): `h2.xp-title.ev-title` (the slide's title) and `p.mine-lead.ev-lead` (its subtitle). present.js
   reads these two classes for the slide's title and subtitle while presenting and exporting.
3. **The deck strip** (only for a slide of a deck, `strip(D, can)`, `.dk-strip.app-only`): head (title, count), one
   thumbnail per slide (`thumb` → `.dk-thumb` of its items, 8 at most), the one showing lit; drag to reorder
   (`text/portal.slide`), Alt+Up/Down, a cross (`.dk-x`) takes a slide out of the presentation (it stays a slide of its own);
   foot: `#dk-add` New slide (→ `slNew({ deck, after })`), `#dk-rename` Rename (in place, `#dk-name`), `#dk-changes`
   Changes (a deck brought from a file).
   - **The mock's slide screens show no strip** (only the theme screen has the Cover/Main/Closing strip, `mk-strip`). A
     presentation's strip is a capability that must not be lost: **recommend** the same left strip as the theme screen,
     listing the deck's slides, with + between slides (Claude's pattern), drag to reorder, take out, Rename, Changes.
4. **The board**: `K = PORTAL.kpiHost.block({ root, ctx, view: key, key, title, bare: true, parts: true, items: [{}], DIMS: [],
   names, val, measures: {}, F, draw, panel })`; `K.show(one); where.appendChild(K.board([]))`. Empty: "This slide is
   empty. Add a heading, a text, …" (`wg-start`).

Because the board is the engine, a slide today has (and the owner must be told what leaves): tabs, saved views (with a
star), a free canvas vs rows, notes on tiles (`memo`), alerts, undo/redo, the studio frame, the plus (`openPart`), the
ribbon, the assistant's `assist.read/put`, `LIVE.eng["slide-<id>"]` (with `slidePane`, `assist`, `shape`), Escape/Delete/
arrow keys. **What makes no sense on a designed slide** (proposal, decided by default): tabs, saved views, Compare, filters,
rows-or-canvas (the canvas is always free). Migration keeps what shows (section 9.4).

---

## 3. The components (`templates/views/lib/widgets.js`)

The component code is **shared with My dashboard** (`views/mine.js`, `parts: true`, `MINE`): it cannot be swept out when slides
move to the canvas. Slide-only parts are marked **[slide only]**.

### 3.1 Drawing a component: `part(def, why)` (~3590)
| kind | drawn as | classes |
|---|---|---|
| head | `h3.wp-h` (title, runs) + `p.wp-lead` (note) | `.wp.wp-head` |
| para | panel title (title) + `p.wg-note` (note, runs) | |
| list | `ul.wp-list > li` (noteLines, bullets stripped) | |
| steps | `ol.wp-steps > li > span.wp-n` (number in a circle) + `span.wp-st` | |
| quote | `p.wp-say` (note) + `p.wp-by` (title) | `.wp-quote` |
| fig | `div.wp-val` (val) + `div.wp-name` (title) + `p.wp-sub` (note) | `.wp-fig` |
| table | `table.tbl.wp-tbl` (first line = thead; a column whose cells are all figures is `.num`, right) | `.tbl-wrap` |
| pic | `img` + `p.wp-sub` | `.wp-pic` |
| link | the pill `a.wp-go.big` (or a button for a saved view) + `p.wp-sub` | `.wp-linkbox` |
| any with `to` | a pill `a.wp-go` "Open <page>" in `p.wp-goline` | |
| not yet written (`why`) | `.wp-wait`: its kind's icon, name or the template's hint words, the reason | `.wg-pempty` |
Each in `X.panel(def.size + " wg-kpi wg-text wg-part wg-p-<kind>" + (ph ? " wp-ph" : ""), title, "", body)`; then `fxOn(node, it)`.

### 3.2 Writing on the tile: piece 6 (~2029-2190)
- `TEXTY = { head, para, list, steps, quote, fig, table }`; `DEFAT = { text: [4,2], table: [6,4], chart: [6,5], pic: [4,4] }`.
- `typeIn(id)` (second click on a chosen text tile, a double click, or the Text tool) → `typed(def)` (~2151): contenteditable
  fields `.wp-ed` per field (`data-f`, `data-ph`, `data-lines`, `data-list`, `data-first`), a list as `ul/ol.wp-edl`, a table
  as the grid (`gridOf`), the whole as `X.panel(... wg-ptype ...)`. Enter on a one-line field goes to the next field; Escape
  ends; paste as plain text (a list splits pasted lines into items).
- `typeWrite(node, id, cells)` reads every field (`plain`, `linesOf`, list items), recomputes `runs` (`domRaw` → `normChars`
  → `charRuns`), keeps the table's cells as `a | b` lines, drops `ph`; one Undo per typing session (`typeSnap`,
  `typeMark`); saved 260 ms later quietly (`saveNow("", true, true)`, no redraw).
- `typeEnd()`: a new tile left empty goes away as if never made (undo stack cut back to `typeMark`).
- `newText(a, ov)`, `newTable(a, rows, cols, ov)`: a tile at the place dragged (`band`), typing at once.
- The runs model (~3664-3735; generic, movable to a shared module): `RUNK`, `runOf`, `runChars`, `charRuns`, `runsClean`
  (kept only while the runs spell the field exactly), `runsRebase` (a text changed elsewhere keeps its runs by common prefix
  and suffix), `runSpan` (a span with inline styles and `data-r`; a highlight sets `--wr` for deckfile.js), `putChars`,
  `fieldChars`, `cspans`, `spans`, `noteLines`.
- Words chosen while typing (`WSEL`, `wordsRead`, `textAt`, `selectIn`, `wordsSet`, ~2215-2350): font, size, b, i, u, s,
  colour, highlight, sup, sub go to the chosen words (`FXCH`); paragraph and box to the whole tile.

### 3.3 The table grid: `PORTAL.gridWith(h, icon, cells, tell, id)` (~53-100)
`ROWS = 60`, `COLS = 12`; `table.wg-ged` of `input`s (`data-r`, `data-c`, 120 chars); row 0 is the headings (`tr.hd`); a cross
per row and per column (`.wg-ged-x`); Enter/ArrowDown/ArrowUp move (Enter past the last row adds one); **paste of tab/newline
text fills from the focused cell and grows the grid** (cut beyond 60×12 and said); buttons Row and Column (`#<id>-row/-col`);
a note line. Used by: the table typed on a tile, the component window's table, "Type or paste the figures" (chart of one's
own), "Edit the figures" (`openFigures`), Bring your figures (`brOpen`).
**What the owner's table focus needs beyond it** (mock P-table + cc): typed in the table where it stands (not inputs in a
grid), **Tab / Shift+Tab** between cells (today: no Tab handling), + buttons at the right and bottom edges (`mk-tadd`),
columns sized by dragging a border (today: none; widths are not kept), a header-row switch (today: the first line always is
the header), banded rows, cell role (Body/Header), Resize "Shrink text to fit", column widths in inches, padding, fill, lines
(hairline), radius, typography. None of these is in today's table description (`note` only) → a new table object (9.2).

### 3.4 The format values `fx` (~3633-3800)
- Names (shared with ribbon.js and brand.js `plFmt`): text `font, pt, b, i, u, s, c, hl, va (sup|sub)`; paragraph
  `al (left|center|right|justify), an (t|m|b), lh, ls, ind (0-4), sb, sa`; box `fill, fill2, fa (transparency %), ln, lw (pt),
  ld (solid|dash|dot), pad (in), r (px), sh (0|1)`; ribbon-only (theme areas) `fit (shrink|grow|none), dir (h|v90|v270), lg`.
- `TOKS` (~3643, 9 tokens: brand, strong, title, tx, tx2, s2, s3, warn, bad → CSS vars); a colour is a token's name or
  `#RRGGBB` (`fxCol`). `FXK` (kinds the ribbon formats), `FXBASE` (main text size per kind in pt: head 18, para 10.5, list
  10.5, steps 10.5, quote 15.5, fig 29, table 10.5; a tile's title `FXTB = 12`), `FXN` (limits), `FXW` (word values).
- `fxClean`, `fxBase`, `fxText(d)` (a text component), `fxOn(node, d)` (applies: box styles on the tile; for a text component
  CSS classes and properties read by the block "the format ribbon on a tile" in `styles/portal.css` (`wx-*`, `wp-sz` with
  `--wk` = pt / FXBASE, `wp-col`); for any other tile its title's style), `fxOff`, `fxPaint` (transparency),
  `PORTAL.fxFile` (the same as plain styles for a downloaded viewer file: `viewer.js` ~419).
- Ribbon glue (~2191-2380): `fxState` (what the ribbon shows for the chosen tile or words), `fxPart(d)` (the same for the
  component window), `fxChange`, `fxSet` (incl. `x/y/w/h` → `fxPlace` on a free canvas in columns/rows), `fxUndo` (one
  Undo per change; a value typed repeatedly within 900 ms is one), `fxAct` (painter `FXBRUSH`, `astpl` = drop fx and runs,
  `remove`), `brushOn`, `fxKeep` (a pane's change keeps the format), `ribbonFonts` (house fonts first, then the device's:
  `PORTAL.shell.devFonts`), `adoptRibbon` (the ribbon's look in the view's shadow root).

### 3.5 Live charts of other pages ("far") (~2635-2700, 3461-3515)
- `far(it)`: `LIVE.eng[it.from]` (woken with `wake(k)`: `PORTAL.shell.mount(k)`, `PORTAL.sheetWake`, `PORTAL.kpiWake`)
  draws the node (`e.std(id)` or `e.draw(kpi, id)`); classes `wg-far`; **a click or change on it redraws the page that holds
  it (40 ms)**, so a click on a mark filters its own page and everything from that page standing here follows; the foot
  `p.wg-from` has the pill `a.wg-fromgo` "From <page>" (opens it; an Ops block sets `portal.ops-tab`) and, when that page is
  filtered, `button.wg-fromall` "N filters on · Show all" (`e.clear()`).
- `LIVE.eng[view]` API: `auto, draw, ask (that page's Add window, mounted here, hands back the description), figures
  (openFigures), list (its standard KPIs and the reader's own), std, on (filters on), shown, clear, attention, show, cols,
  byCol, addCol, slidePane [slide only], assist, shape, chartOf (a table brought in → a chart by a fixed rule)`.
- Figures of one's own: "From a file of your own" / "Type or paste the figures" (openPart chart flow) → `P.make(name, bytes,
  title, { typed })` = `pgQuiet` → a data set `page-<id>` (one of 50), then that page's Add window. `figsOf(key)` /
  `openFigures(key)`: "Edit the figures" in place; every chart drawn from them keeps its id, form, size and place.
- **Never a picture**: the owner's rule "Everything on a slide is live". The canvas must host the far node itself (inside
  the slide's shadow root, which must therefore keep `portal.css` and the engine's styles) and redraw it when its page changes.

### 3.6 The component window: `openPart(orig, begin)` (~3834-3996)
- Modal "Add to this slide" / "Change this component" or docked (`DOCKING`, `.wg-dock`, live).
- The kinds row (`.wg-forms.wg-kinds`): **Chart first** (`.wg-kchart`), then the nine kinds; a kind chosen while changing a
  component keeps its id, size, tab, at and memo (`put`).
- Chart mode: page buttons (`.wg-pagebtn[data-page]`, every page with data, not slides) → that page's KPIs (`#wg-p-new` "A
  new chart" via `LIVE.eng[k].ask`, `.wg-have` existing KPIs, live); or figures of one's own (`#wg-own-file`, `#wg-own-type`
  with a grid `#wg-own-grid`, name `#wg-own-name`, `#wg-own-use`).
- Part mode: fields per `PFIELDS` (`#wg-p-<field>`; the table as a grid `#wg-p-grid`), a picture picker (`#wg-p-pick`,
  `#wg-p-file`), **Format** = the ribbon `wg-p-rb` (sections font, paragraph, box) when not docked, "Leads to" (`#wg-p-to`,
  a long list: every route and every saved view), Width (`#wg-p-size`, SIZES), "Text stands" (`#wg-p-align`), the preview,
  `#wg-ok` / `#wg-cancel`.

### 3.7 This slide's own pane: `openSlidePane()` (~3998-4064) [slide only]
- **Layout of what stands on it**: `SLAYS` one / two / three columns / "a large one, the rest beside it" → `slideLay(k)`
  resets `at` and sets `size` by a fixed rule (headings full width). One Undo.
- **Ground**: the show's fourteen grounds and one's own colour (`PORTAL.colour` → the Colours window); in a deck, the
  deck's ground ("As every presentation" gives it back). Through `PORTAL.shell.present.look` (`ground, grounds, setGround`).
- **How this slide comes in**: the transitions by group (`look.groups, moves, art, trans, setTrans, allTrans`), "Apply to all
  slides" (`#sp-tr-all`), "As the other slides" (`#sp-tr-back`).
- Mock equivalent: Properties with nothing chosen, "Slide": Transition, Speed, Background, Notes (speaker notes), and "Where it
  stands" (Section, In the list of slides), plus "Theme" (Wears <theme>, Select a theme). **Layout** has no row in the mock:
  keep it as an action of the Slide panel ("Lay out what stands on it": four icons) so the capability stays.

### 3.8 Free canvas and hands (~1573-1680, 2029-2480)
- Geometry: twelve columns of the page, rows of 56 px; `at = [c, r, w, h]`; `atOf`, `place` (what a tile lands on moves
  down, unless `over`), `toFree`, `freeMap` (each tile where it shows), `toRows`, `fill` (a chart fills its tile's height).
- `band(e, tool)` (a dragged rectangle snapped to columns; a table says "4 rows × 3 columns": 38 px a row, 118 px a column),
  `landNew`, `handles` (eight `.wg-hd-*`), `grab` (move by the body past 6 px, size by a handle; a ghost "6 of 12 columns";
  `guides` where edges or middles meet), `nudge2` (arrows: a column / a row), `delSel` (Delete), the hands on the grid
  (`hands`: pointerdown with a tool draws; double click on empty space writes a text).
- Undo: `undos`/`redos` (50), `pushUndo`, `apply(fn, msg)`, `undoLast`, `redoLast`, `backTo`, `saveNow`, `live(done)`
  (a docked pane's change: one Undo for the pane's changes).
- **Absolute positioning in inches replaces all of this on slides** (no columns, no push-aside; objects overlap freely like
  presentation program, snapped to a tenth of an inch, guides to other objects, the slide's middle and the theme's areas). The free
  canvas stays for dashboards.

### 3.9 Studio selection and the docked pane (~1859-2027)
`sel`, `canStudio`, `studioOn`, `select(id)` (opens `openPart` docked for a component, `openWin` docked for a KPI of this page,
`otherPane` for a standard or far tile), `unselect`, `picks0` (a click selects, unless on a mark/button/link/table…),
`studioAdd(kind)` with `PART = { text: para, head, list, steps, quote, pic, link, figown: fig, tableown: table }` (on a slide
Chart opens the docked chart chooser), `otherPane` (Chart forms, "Drawn by" + Open, Edit the figures, Width, Note),
`dockTop` / `dockFoot` (Put on a slide `#wg-dock-slide`, Remove `#wg-dock-remove`, Done `#wg-dock-done`), `onSlide`,
`slideRows`, `slidePop` ("Put on a slide" from a dashboard: one of the slides or a new one, the tile stays live there).
`STUDIO = { add, sel, off, select, bare, fx: { state, set, act, tokens }, tool, undo, redo, canUndo, canRedo, del, nudge, hover,
drop, src, typing }` (~2572) is what the shell calls; editor `studio()` returns it when `canStudio()`.

---

## 4. The studio frame (`templates/shell.js` ~533-830)

- Shown when the page's editor gives `studio()` and not in a file, a one-page file, a set, for a viewer, while presenting or
  fitting; folded by `#portal-studio` (`portal.studio`, a `LOCAL` of the workspace). `paintStudio()` sets `data-studio`,
  paints the rail, the tools, the Add row, the ribbon; `stMeasure` sets `--st-bar`, `--st-top`.
- **Add row** `#studio-add` (`stPaintAdd`): Documents (`#st-docs`, the rail as a drawer below 1180px), "Add",
  `ST_ADD` = Figure, Chart, Table, Text, Picture, Link (`#st-add-<k>`), More (`#st-add-more` → `ST_MORE`: Heading, List,
  Steps, Statement, "A figure you type", "A table you type"; the last two not on a bare page), "Click a tile to change it".
- **The ribbon** `#studio-fmt` (`stRibbon`/`st-rb`, sections font, paragraph, box, size, arrange; size in columns/rows on a
  free canvas; tokens from `stApi.fx.tokens()`; `stFmtPaint` from `stApi.fx.state()`; `studioFmt` is the engine's signal).
- **Rail** `#studio-rail` (`stPaintRail`): Your documents (newest first, this one lit; New → New dashboard / New
  presentation), Sources (yours, then the built-in ones; Bring; a source opens its columns; a column is dragged
  (`colDrag`) onto the page → a chart (`stApi.hover/drop` → `dropCol`), on a slide a far chart of that source's page).
- **Strip** `#studio-tools` (`ST_TOOLS`): Select, Text, Table, Chart, Picture; Undo `#st-undo`, Redo `#st-redo`; Lay over
  `#st-over`. Keys (document keydown ~701): Ctrl+Z, Ctrl+Shift+Z / Ctrl+Y, Escape (Select), Delete/Backspace, arrows.
- APIs: `PORTAL.shell.studio = { on, api, fold }`, `studioFmt`, `studioTools`, `studioPane(open)` (`data-studio-pane`).
- CSS: shell.css "the studio frame" (~1030-1145), "the format ribbon on a slide of one's own and on a dashboard" (~1734);
  portal.css "the studio frame" `.wg-dock` (~2361-2403), "making things by hand" (~2404+), `.wp-ed` (~2432).

**In the new design**: the studio frame is **not drawn on a slide** (the create screen replaces it: its own top line, the
floating insert bar, the Properties panel). It stays on every dashboard page and My dashboard. Simplest seam: the create
screen's editor gives no `studio()` (or `paintStudio` skips routes with `own` and `/^slide-/`). Studio capabilities that
existed on slides and must find a place:
| studio on a slide | create screen |
|---|---|
| Add row Text, Heading, List, Steps, Statement, Figure, Table, Picture, Link, Chart | insert bar: Text (a menu or the text panel's look: plain, heading, list, steps, statement, figure), Table, Chart, Picture, Shape, Icon; **Link** → "Leads to" row on any object + a Link look of a text box (decision) |
| strip tools (draw a text/table/chart/picture place) | insert bar tools draw by a drag or place by a click (mock Insert-draw: size in inches while drawing, guides, Shift square, Alt from the centre) |
| Undo / Redo buttons and keys | keys; Undo/Redo in the top line (the mock shows "Saved" only: add two icons) |
| Lay over | gone: objects overlap freely; Arrange: order, front/back |
| rail: drag a column of a source onto the slide | Chart's flow: page → column, or a "Sources" list inside the Chart insert (decision; the capability stays) |
| rail: the documents list | the top line's back arrow and the slide's section; the deck strip for a presentation |
| docked pane (component fields, Put on a slide, Remove, Done) | Properties panel per object; right-click menu; Done in the top line |

---

## 5. The format ribbon (`templates/ribbon.js`, 413 lines)

- `PORTAL.ribbon({ id, label, sections, contextual, onChange(name, value), onAction(name, arg), fonts(), fallback, tokens,
  nums, size, titles, art })` → `{ el, set(state), adopt(root), shut() }`. State: `{ name, kind, v, changed, has: { font,
  paragraph, box, size, logo, arrange, arrows }, logos, canPaste, painter, actions, show, hide, words, tool, base }`.
- Groups (`GROUPS`): Font (font menu with "The house fonts" and "On this device", size + grow/shrink, B I U S sup sub,
  colour, highlight), Paragraph (bullets, numbering, indent −/+, spacing menu: line spacing, letter spacing, space before/
  after; align left/centre/right/justify; anchor top/middle/bottom), Box (fill with transparency and a gradient's second
  colour, outline with width, dash and a line's arrowheads, shadow, corner, padding, autofit, text direction), Size and
  position (X Y W H in inches or the place's units), Arrange (which logo, painter, "As the template has it", copy, paste,
  duplicate, remove), Insert (the shapes' gallery in six families `SHAPES`, text box, picture, icons `ICONS` 37 with
  `ICON_NAMES`), Rotate and order (rotate ±90, rotation, flip H/V, forward/backward/front/back, behind the template's
  drawing, group/ungroup, align 6 ways, distribute 2 ways).
- Colours: a colour menu shows the tokens, "No …", and "More colours…" (the Colours window, item z).
- **Consumers today**:
  | id | where | after this build |
  |---|---|---|
  | `st-rb` | studio frame, every page with `studio()` (dashboards, My dashboard, **slides**) | stays on dashboards and My dashboard; leaves slides |
  | `wg-p-rb` | component window, studio folded (slides and My dashboard) | stays (My dashboard) |
  | `pl-rb` | the theme's slide preview (`coOpen`, shell.js ~3552) | leaves (the theme's canvas, other worker's map) |
  | `PORTAL.ribbon.IC[...]` | the theme plan's right-click menu (shell.js ~3991) | moves with the theme canvas |
  | `PORTAL.ribbon.ICONS` | `brand.js` ~1861: an icon shape of a theme draws its path from the ribbon's gallery | **a dependency**: the icon gallery must stay reachable for brand.js (and the new insert bar's Icon) |
- **Shared constants to lift out of ribbon.js into a module both the ribbon and the canvas use** (so the ribbon can be deleted
  later without breaking the canvas): `ICONS`, `ICON_NAMES`, `SHAPES` (families and names), `HEADS`, `NUMS`/limits, `IC`
  (button icons, for the panel's own buttons if wanted). Value names stay the same (`fx`, `plFmt`), so `fxOn`, `plFmt`,
  `PORTAL.fxFile`, present.js's `bodyAttrs`/`fillXml`/`lnXml` keep reading them.
- Walkthrough checks of `st-rb` (check-served ~4387-4398 dashboards; ~4467-4497 on a slide) and `pl-rb` (~5196-5560): the
  slide ones move to the panel; the dashboard ones stay.

---

## 6. What a dashboard tile pane would take over from the ribbon (mapped; deferred by the owner)

On a dashboard the ribbon acts on the tile chosen (`fxState`): a KPI or a standard/far tile (not a text component) shows
| ribbon control | value | applies to | pane row it would become |
|---|---|---|---|
| Font menu, size, grow/shrink | `font`, `pt` | the tile's title | "Title" section: Family (house fonts first, then the device's), Size pt with − + |
| B I U S, sup, sub | `b i u s va` | the title | Style: icon row |
| Text colour, highlight | `c`, `hl` | the title | Colour, Highlight (circle → Colours window, tokens first) |
| Align left/centre/right | `al` | the title (`wx-tw`) | Align: segmented icons |
| Fill (+ transparency, gradient) | `fill fa fill2` | the tile's box | "Box": Fill, Transparency slider, Gradient to |
| Outline (+ width, dash) | `ln lw ld` | the tile's box | Border: colour, width pt, None/solid/dashed/dotted |
| Shadow | `sh` | the tile's box | Shadow: switch (None / the house shadow) |
| Corner | `r` | the tile's box | Radius px |
| Padding | `pad` | the tile's box | Padding in |
| Size and position (free canvas) | `x y w h` in columns/rows (`fxPlace`) | the tile | Column, Row, Wide, High fields (only on a free canvas) |
| Painter, As the theme has it, Remove | `painter`, `astpl`, `remove` | the tile | foot: "Copy the look" (then click a tile), "As the theme has it", Remove (exists as `#wg-dock-remove`) |
| (hidden on a KPI tile) | bullets, indent, spacing, justify, anchor, autofit, direction, copy/paste/dup | — | — |
On My dashboard's text components the full text set applies (font…va to the words chosen while typing, paragraph, box), as on
a slide today. The panes to extend later: `otherPane` (standard and far tiles), the docked `openWin` (a reader's KPI),
the docked `openPart` (a component of My dashboard). Values stay `fx`/`runs`; `fxOn` draws them unchanged; Undo by `fxUndo`.
**Not to be built now** (owner's later word), but the builders must not delete `fxState`, `fxSet`, `fxPlace`, `wordsSet`,
`fxAct`, `brushOn`, `fxKeep`, `stRibbon`, `stFmtPaint`, `studioFmt` or the ribbon's CSS: dashboards use them.

---

## 7. New slide today, and the target

### 7.1 Today
- Entry points: the section's tile `#slide-new` (`views/home.js` `ownSlides`, ~852: on the reader's own sections and the
  first section that holds tiles; `W.sections.begin(s.id)` then `S.make()`); `#dk-add` in a deck's strip (`slNew({ deck,
  after })`); New > New presentation (`slNew({ as: "deck", into })`); New > From a template (`tpOpen`, `slNew({ as:
  "template" })` path); the studio rail's New > New presentation; `PORTAL.shell.slides.make()` in checks.
- `slNew(o)` (~4384): a card with Title (`#slide-title`), Subtitle (`#slide-lead`), "Start from" (`.sl-lays`: `SL_LAYOUTS` =
  text "Title and text", two "Two columns", figs "Figures", steps "Steps", say "Statement", blank "Blank", each drawn by
  `slThumb`), the reader's own layouts (`.sl-lay.mine` with a cross `.sl-x`), "Make the slide" (`#slide-make`) / Cancel.
  `slMake(lay, title, lead, items, opt)` (~4363): adds to `slideList`, seeds `portal.widgets` (`{ inbox: seed }` or a copied
  record), puts it in a new deck (`newDeck`), a deck (`deck, after`) or a folder (`SEC.claim/put`), routes and opens it.
- Limits said in words: 120 slides, 24 decks, 12 layouts.

### 7.2 The target (mock NS-tiles, NS-window, NS-create, NS-scratch, NS-added, NS-list)
- The tile `#slide-new` stays ("New slide · A slide of your own in this section …"). A click opens **the New slide window**:
  "It goes into Organization and the list of slides. Choose how it starts." **Select a theme** (cards `mk-tcard` with a live
  mini slide of the theme's Main: title, subtitle, main area, logo, number; name and a word: "The default", "Dark ground",
  "A band behind the title", Standard "The build's own look"), "Manage themes" (→ Settings > Design themes), **or From
  scratch** ("A blank 16:9 slide in the house fonts: no logo, page number or theme shapes. A theme can be chosen later, from
  its panel."). **Nothing is chosen** at first ("Nothing is chosen yet."); "Create the slide" stays off until one is chosen.
  No title field: **the title is typed on the slide**.
- "Create the slide" → the create screen on the theme's Main page (NS-create: top line "Organization › New slide", Saved,
  rulers on, grid off, Preview, Done, the panel icon; the title selected with its panel "Title · New slide · <theme>",
  "Add a subtitle (optional)", the Main area hint "Add text, a figure, a table, a chart or a picture: the bar below, or drop a
  file here", the page number and logo as the theme has them).
- From scratch (NS-scratch): Slide panel "Theme · None yet … Pick one and your words, boxes and charts stay as they are"
  with the theme cards; Slide (Transition, Speed, Background, Notes); Where it stands (Section, In the list of slides).
- After: the slide stands among the section's tiles ("Your slide · <theme> · made today. Presented like every other page.",
  NS-added) and in the list of slides as its last page (NS-list: "22 of 25 pages in the flow", "22 Q3 2026: where the
  centres stand"). Inside a presentation too, New slide always asks (nothing preselected).

### 7.3 Decisions this needs (recommendations, taken by default while the owner is away)
1. **SL_LAYOUTS (six starting layouts) and layouts of one's own** ("Save as a layout", `portal.slide-layouts`): the window has
   no "Start from" any more. Recommend: **keep "Save as a layout" as "Save as a slide to start from"?** No: the owner chose
   "a theme holds … one main template" and "New slide always asks: a theme, or from scratch". Recommend **keeping the
   capability under Duplicate** (a slide duplicated is what a layout gave) and **retiring the layouts window** only with the
   owner's word; until then keep `slAsLayout` reachable from the Slide panel and show own layouts in the New slide window under
   the theme cards ("Your layouts", applied on the chosen theme). This keeps "never remove a capability".
2. **Title/subtitle fields**: gone from the window; `slMake` must accept an empty title (the tile and list read "New slide"
   until a title is typed; `slTidy` already defaults to "New slide"). The title typed on the slide writes `slideList[i].title`
   and re-routes (`slRoute`), the subtitle `lead`.
3. **New presentation** (New > New presentation): the same window, with a presentation title field (the deck needs one) or
   the deck takes the first slide's title as today. Recommend: keep "A new presentation" title field only in deck mode.
4. **A slide made without the window** (Put on a slide from a dashboard `slPut`, a template `tpUseDeck`, a deck brought in
   `dkMake`, the assistant `asMake`, slides made before): which theme? Recommend **"the default theme" as a live reference**
   (`theme: ""` = whichever is the default, so they look as they do today when presented), from-scratch only when chosen.
5. A slide's theme record: `theme: "" | "none" | "<theme id>"` on the slide entry (`portal.slides`), cleaned by `slTidy`;
   a theme removed → the slide falls back to the default (said on its panel).

---

## 8. Presenting and exporting a slide of one's own (present.js, deckfile.js)

### 8.1 Today
- `asSlides(h)` (~127): a route with `own` is never auto-opened as a slide; its page shows (the editor), and **Present**
  (`#portal-present`, or `#slide-present`, or a deck's Present → `S.present.deck(ids, first)`) shows it as a slide. In the
  section flow (list of slides, `secList`) slides of one's own are pages like any other (OWN excludes only `mine`, `sheet`).
- `frame(host)` (~786): `place(id, host, F.title.w, 1)` → `plan()` takes the title from `.ev-title`, the subtitle from
  `.ev-lead` (empty `.ed-empty` ignored), sizes them to fit; `fit(host, box)` lays the page out at the narrowest width ≥ 1200
  px at which it fits the Main box (WMIN/WMAX/LOOSE), scales it (`k`), centres a page with little on it; with no subtitle the
  page may use the subtitle area (`tall`). The stage (`parts`) draws the title and subtitle (`textWords` with the theme's
  area formats `fmtOf`), the logo, the template's own drawing (`.pz-under`), the legal line and the page number (`NUM` from
  the plan). `plTiles(host)` styles the slide's tiles from the theme's `tiles` values; `liftTiles(host)` moves tiles into the
  theme's `boxes` (Main keeps the first, each box takes one of the rest in reading order).
- Grounds and transitions: `groundOf(id)` (a deck's look first, `lookOf`), `trOf(id)` (`show.each[id]`, the file's, the deck's,
  the show's). Build steps: `tilesOf(host)` finds tiles by a bordered box with the theme's corner (or `data-pl-tile`).
- presentation program (`exportDeck`, ~2085-2160): per page the host is mounted off screen at 1600 px, `place(... 1.14 slack)`, then
  `PORTAL.deckfile.draw(host, { x: ox, y: oy, k: a.k / PX, id: 100 })` writes every box, text, circle, line, picture and SVG as
  shapes (a table cell is one shape; no `a:tbl`), before it the theme's shapes (`plShapes`), boxes (`boxesXml`), logos, the
  title and subtitle as text boxes in the house title font (`TFAM`); a page that fails goes in as a picture (`asPictures`).
- Downloads: a slide is `NO_HTML` (information only `plainHtml`, PDF `reportHtml`, a presentation file).

### 8.2 What changes with a designed slide (the decision for present.js)
1. **One frame per show today** (`F`, from `sl-data` after `plUse` puts the default theme's plan in): every slide wears the
   default theme. The owner chose **a theme per slide** (and from scratch: none). So present.js must take the frame from the
   slide (its theme's Main canvas: title/subtitle areas and formats, ground, shapes, logos, number, tiles) on screen and in
   the file. The simplest seam: **a designed slide draws its whole slide itself** (theme objects + its own objects on a
   16:9 stage at 128 px to the inch), marked on its host (e.g. `data-canvas`), and present.js treats such a host as
   full-bleed: no `plan()`/`fit()`, placed at `{0, 0, F.w, F.h}` with `k = 1` (no stretching), `parts.title/sub`, `.pz-under`,
   logo, footer and number hidden for it (the canvas draws its theme's own), `plTiles`/`liftTiles` skipped. What stays the
   show's: the control bar, list of slides, Home, transitions (`show.each`, deck look), the story caption, notes, drawing,
   build steps, auto-play, the presenter window.
2. **Background**: the mock's Slide panel has "Background: As the theme has it / White"; today the ground is the show's or the
   deck's for every slide. Recommend: the slide's Background row offers "As the theme has it" plus the show's grounds and a
   colour of one's own; "As the presentation" when in a deck. `groundCss()` must not paint over a canvas slide that keeps its
   theme's ground.
3. **Build steps**: `tilesOf` reads bordered rounded boxes; text boxes with no border would be skipped. Recommend each object
   of a canvas slide carries `data-pl-tile` (or a new `data-step`) in its paint order, so steps show one object at a time.
4. **presentation program**: a designed slide is written **object by object in inches** (no DOM measuring needed except for live charts):
   shapes as a presentation program presets (reuse the theme shape writer: `fillXml`, `lnXml`, `geomXml`, `shXml`, `bodyAttrs`,
   `textBox`, present.js ~1390-1500), text boxes with runs, **a table as the presentation format's own table `a:tbl`** (new; a real table is
   what "as smooth as Claude Slides" implies in the file), a picture as `p:pic` with `srcRect` (crop), `alphaModFix`
   (opacity), rounded corners; a live chart through `PORTAL.deckfile.draw(chartNode, …)` at its box. The theme's own objects come
   from the theme's Main canvas (written once per theme as a layout/master, so a deck of several themes has several layouts).
5. **Information only / PDF**: the info-only writer clones what shows; a canvas slide at its true size writes correctly.

---

## 9. Proposal: what a slide's components become as objects of the new canvas

### 9.1 One object model (values, never code), close to the theme's shapes (`brand.js plShapeClean` + `plFmt`)
```
slide entry (portal.slides): { id, title, lead, when, theme: "" | "none" | "<id>", tf?, sf?, bg? }
   tf / sf: the title's / subtitle's own format over the theme's (fx names); bg: its own background
slide objects (new record, e.g. portal.canvas["slide-<id>"] = { v: 1, objs: [...] }):
   { id, k, x, y, w, h (inches), rot?, fh?, fv?, g? (group), z?, to?, memo?, f? (fx names), ... kind fields }
```
| today's item | object `k` | kind fields | panel (mock) |
|---|---|---|---|
| para (title + note) | `text` | `paras: [{ role, runs }]` or `t` + `runs`; `look: "plain"` | Text box: Typography, Paragraph, Lists, Size and position, Box, Effects |
| head (title + note) | `text`, `look: "heading"` | first paragraph role heading, second role body | Text box |
| list | `text`, `f.list = "bullet"` | lines as paragraphs | Text box (Lists: Bullets) |
| steps | `text`, `f.list = "number"`, `look: "steps"` (numbers in brand circles, as `.wp-steps`; mock P-textbox) | | Text box (Lists: Numbers) |
| quote | `text`, `look: "statement"` (large sentence + "From" line) | | Text box |
| fig | `text`, `look: "figure"` (value, its name, a line) | `val` kept as the first paragraph | Text box |
| table | `table` | `rows: [[{ t, runs? }]]`, `head: 1`, `band: 0/1`, `cw: [in|null]` (auto), `fitText: 1`, `role` per cell, `pad`, `lines`, `f` (fill, radius, typography) | Table: Columns, Rows, Resize, Cell role, Column widths, Header row, Banded rows; Size; Layout (Padding); Appearance (Fill, Lines, Radius); Effects; Advanced Typography |
| pic | `pic` | `src` (data URI ≤ 700 KB), `fit: fill|fit|crop`, `crop` rect, `op` (opacity), `alt`, `keep` (shape) | Picture: Picture, Fit, Crop on the slide, Opacity, Alt text; Size (Keep its shape); Appearance (Radius, Border); Effects (Drop shadow); Advanced; Arrange |
| link | `link` (a pill object) or `to` on any object | `to`, words | Link row "Leads to" (every route and saved view, a long list) |
| `to` on any component | `to` on any object | | "Leads to" row in each panel |
| far (std or kpi) | `chart` | `from`, `std` or `kpi`, `name` | Chart: "Live: a click on a column filters <page>", Figures from, Form (the forms the engine can draw it in: `asForm`/`stdForms`), Measure, By, Months, Lit (its page's filters) → "Change in <page>'s own window" (`LIVE.eng[from].ask` pre-filled); Tile: Title, Figures (`lab`), Legend Below/Above/Hidden (`leg`); Appearance: Colour, Others, Look Flat/3D (`look`, `colors`); Size and position; Edit the figures (`figsOf`) |
| kind `chart` placeholder (`ph`) | `chart` with no `from` | the template's hint words | "A chart to choose": the chart flow |
| `memo` | `memo` on the object | | a "Note" row (shown under the object) |
| `ph` | `ph` on the object | | — |
| `fx` box values | `f` (fill, fill2, fa, ln, lw, ld, pad, r, sh; plus fit, dir) | | Box, Effects |
| `fx` text values | `f` (font, pt, b, i, u, s, c, hl, va, al, an, lh, ls, ind, sb, sa) | | Typography, Paragraph, Lists |
| `runs` | `runs` per paragraph / cell | | words chosen while typing take Typography |
| theme objects (title area, subtitle area, page number, logo boxes, theme shapes, theme boxes) | drawn from the slide's theme, not stored on the slide | the title's/subtitle's words are `title`/`lead`; their own format `tf`/`sf` | Title panel ("As the theme has it" chip), Page number, Logo (theme canvas only) |
New values the mock shows and the `fx` names lack: **weight** (`fw`: Regular/Medium/Bold…, today only `b` 0/1 → map b:1 to
the house fonts' 600/640), **case** (`case`: typed / Aa / AA — note the app's rule "nothing in upper case" is about the app's
own words; this is the reader's choice for their slide), **opacity** of an object, **effects** beyond one shadow (drop
shadow, inner shadow, blur, as the mock's "+"), **cell role**, **banded rows**, **column widths**, **crop**, **alt text**.
Add them to one cleaner (and to the store's strict copy if slides are ever shared; today they are not).

### 9.2 Live charts stay live
A `chart` object is the far tile: the canvas puts the node `LIVE.eng[from]` draws inside an absolutely placed box of the
object's size (the node's own height set to fill, as `fill(grid)` does on a free canvas: the chart's `hpx`/`--wg-h`), keeps
`wg-far` and its foot (`From <page>`, `Show all`), redraws it when its page's filters change (today the `again` handler calls
`env.render()` of the engine: the canvas needs its own redraw of chart objects), and never turns it into a picture. Clicks on
marks must not start a drag: the canvas starts a move only past a few pixels on the object's frame, or by its selection
handles (as `hands` does with `.wg-hr`, `.col`, `.rk`… excluded).

### 9.3 Placing descriptions that come as a flow (templates, a deck brought in, the assistant, Put on a slide)
These all produce today's items with a width of twelve (`size: "wN"`), never inches: `G8.plan(t)` (gallery), `beautify` →
`dkItems` (deckin.js), `asMake` (assist.js), `slPut`/`onSlide`/`showOn` (dashboards), `SL_LAYOUTS` seeds. Recommend **one
fixed rule** that turns a flow into boxes inside the theme's Main area: rows packed left to right by width (w/12 of Main's
width, a gap of a tenth of an inch), a row's height by its kinds (a heading or statement one line high at the theme's sizes,
the rest sharing what is left equally), so "the same description always gives the same slide". An item put on an existing
slide (inbox) lands in the first free place of Main, else below the last object, and is said.

### 9.4 Slides made before (migration, on first open in the create screen)
- Read the arrangement as `itemsOf` does (inbox, else the starred view; `slAsLayout` has a bug: it looks for `kept.cur`, which
  v3 has no longer, and falls back to the first view).
- **Tabs**: a slide with tabs shows one at a time; recommend the objects of the first tab ("Main") stay, and each other tab
  becomes a slide of its own right after it (titled with the tab's name, in the same deck), so nothing is lost; said once.
- **Saved views**: only the starred view migrates (a slide is a design, not a dashboard); the others are listed in the line
  that says the slide was converted.
- **Places**: either (a) measure the slide as present.js lays it out (the page fitted into Main: each tile's box × `k` + the
  page's offset → inches), so the converted slide looks exactly as it presented; or (b) the fixed rule of 9.3. Recommend (a)
  for slides made before (faithful), (b) for new descriptions. Keep the old record until the conversion is saved, then remove
  it (no legacy half left).
- Formats: `fx`/`runs` map one to one; `tsz/tw/tc/align` were already read into `fx` by `clean`.

### 9.5 Panels by object (mock), and what each must keep from today
- **Nothing chosen**: on a theme canvas the Look; on a slide "Slide": Theme (Wears X · Select a theme), Transition, Speed,
  Background, Notes (speaker notes: `PORTAL.shell.notes`), Story caption (keep: `PORTAL.shell.story`), Where it stands
  (Section via `SEC`, In the list of slides via `secList`/present flow, In a presentation via `dkPut`), Lay out (`SLAYS`),
  Duplicate, Save as a template, Remove.
- **Title / Subtitle** (P-title, NS-create): Typography with "As the theme has it", Paragraph, Size and position (theme's,
  read only on a slide or a per-slide override: decision), Box, Effects. Typing the title renames the slide everywhere.
- **Text box** (P-textbox): as listed in 9.1; the words chosen while typing take Typography (runs), the paragraph and box
  always the whole box (today's rule).
- **Table** (P-table): see 3.3 and 9.1; + edges add a column/row; Tab/Shift+Tab/arrows; drag a column border; paste cells.
- **Chart** (P-chart): see 9.1/9.2.
- **Picture** (P-picture): see 9.1; Replace (a new file), Crop on the slide.
- **Two things chosen** (Right-click mock): "What they share shows here", Arrange (Order, Behind the theme's drawing, Align,
  Distribute, Group/Ungroup), Size and position.
- **Right-click menu** (mock): Cut, Copy, Paste, Duplicate (Ctrl+D), Bring to front (Ctrl+Shift+]), Send to back
  (Ctrl+Shift+[), Group (Ctrl+G), Ungroup (Ctrl+Shift+G), Comment, Copy the look (the painter), Remove (Delete).
- **Insert bar** (bottom centre, the component-kinds chip design the owner approved: soft rounded chips with the name under,
  the tool in use lit): Text, Shape (gallery: the six families of `SHAPES`), Table, Chart, Picture, Icon (`ICONS`), Logo (a
  theme's canvases only), divider, Ask Madav with "Soon", divider, zoom − 78% +.

---

## 10. Capabilities of slides today that must not be lost (checklist)

| capability | today | create screen |
|---|---|---|
| heading, text, list, steps, statement, figure, table, picture, link | `KINDS`, `part`, `typed` | text box looks, table, picture, link |
| a chart of any page, existing KPI or new, live | `openPart` chart mode, `far` | Chart insert, chart object |
| figures of one's own (file, typed/pasted) and Edit the figures | `pgQuiet`, `openFigures` | Chart insert "Figures of your own"; chart panel "Edit the figures" |
| a column of a source dragged onto the slide | studio rail `colDrag` | Chart insert (decision) |
| leads to a page or a saved view | `to` | "Leads to" row |
| words formatted one by one while typing | `runs`, `wordsSet` | Typography on the words chosen |
| every format of the ribbon (font, size, B I U S, sup/sub, colour, highlight, bullets, numbering, indent, spacing, align, anchor, fill, gradient, transparency, outline, dash, shadow, corner, padding, autofit, direction, painter, As the theme has it) | `fx`, ribbon | panel sections; painter = "Copy the look" |
| move, size, guides, nudge, Delete, Undo/Redo (50), lay over | hands, grab, guides, undo stack | canvas (overlap free), keys, Undo/Redo |
| a template's hint words written over | `ph` | `ph` on objects |
| notes on a tile | `memo` | Note row |
| layout of what stands on it | `slideLay` | Slide panel "Lay out" |
| ground and transition, this slide's or all slides', deck's | `openSlidePane`, `look` API | Slide panel |
| Present (a deck: from this slide) | `#slide-present` | Present / Preview |
| title and subtitle | `slRename` | typed on the slide |
| Duplicate, Save as a layout, Save as a template, Put in a presentation, Remove | slide.js tools | Slide panel / top line |
| the deck's strip: reorder, take out, New slide, Rename, Changes | `strip` | left strip (recommended) |
| assistant: read what shows, add a tile | `LIVE.eng[k].assist` | the canvas's own read/put |
| downloaded file of the whole portal carries slides, decks, arrangements, notes, story | fp-data writer | add the canvas record |
| Save as a template from a slide or deck | `fromSlides` | read objects (width = w / Main.w × 12) |
| home preview of a slide and a deck strip thumbnail | `itemsOf`, `thumb` | one small drawing of a slide from its objects |
| a viewer reads, never changes | `S.can()`, `canStudio` | the create screen not for a viewer, not in a file |
| French and Spanish for every new word | `WORDS`, `PATS` | every panel label and window text |

---

## 11. Checks that touch this (to rework; the dashboard ones stay)

`tools/check-served.js` blocks (first comment lines, for `tools/check-block.js`):
- "A slide of the reader's own in the Organization section" (~1945): `#slide-new`, `.sl-lay`, `#slide-make`, `#wg-p-title`,
  `#slide-copy`, presenting, file carries it.
- "Presenting: notes for the speaker, …; a slide kept as a layout" (~2032): `#slide-keep`, `#slide-laysave`, `.sl-lay.mine`.
- "A workbook with several sheets …; on a slide, a KPI that already exists is used as it is" (~2197): `#wg-p-new`, `.wg-have`.
- "A component being changed can become a chart of any page" (~2616).
- "A chart of the reader's own figures on a slide (typed into a grid …)" (~2635): `#wg-p-grid`, own figures.
- "Your documents (piece 3 of the studio)" (~4106): New presentation via `#slide-make`.
- "The studio frame (piece 5 of the studio)" (~4183): dashboards (stay) and a slide (`#st-add-chart` on `[data-view^=slide]`).
- "Making things by hand (piece 6 of the studio)" (~4302): dashboard part stays; the slide part (`#st-tool-text/table` on a
  slide made with `blank`) moves to the canvas.
- "Writing a slide, and decks in (piece 7 of the studio)" (~4430): deck strip, `#st-rb` on a slide text, words' runs,
  `#slide-pane`, Present.
- "Templates (piece 8 of the studio)" (~4541): use a deck template, Save as a template from a slide.
- "piece 9, a place for Madav.ai" (~4717): a deck drawn, a tile put on a slide.
- Theme screen blocks ~4904-5600 (other map). `tests/test_workspace.py` + `docs/workspace-contract.md` if a part is added;
  `tools/check-workspace.mjs`; `tests/test_gallery.py` and `tests/test_assist.py` are unaffected while descriptions keep
  their flow shape (9.3).

---

## 12. Open points, with the recommendation taken (owner away)

1. Ribbon deletion: **not now** (owner: dashboards untouched); slides and the theme screen stop using it; lift its shared
   constants (ICONS, SHAPES, HEADS, names) into a module the canvas and brand.js read.
2. Dashboard tile pane: **not now**; section 6 is the map for later.
3. Storage: a new `portal.canvas` record (or `portal.slides` entries + a per-slide objects record), added to fp-data, the
   workspace contract and every reader in 1.4; pictures stay data URIs ≤ 700 KB as today.
4. Theme of slides made without the window and of slides made before: **the default theme, by reference**.
5. Deck strip: **kept**, as the theme screen's left strip.
6. Layouts of one's own: kept reachable (Slide panel) and offered under the theme cards; SL_LAYOUTS retired with the "Start
   from" group (the window asks only theme or scratch).
7. Tabs and saved views on old slides: tabs become following slides; the starred view migrates.
8. Migration places: measured from the presented layout (faithful), once.
9. Flow descriptions (templates, deck-in, assistant, Put on a slide): one fixed rule into the Main area.
10. Present: a canvas slide draws itself whole (its theme included) and present.js places it full-bleed; transitions, ground
    choices, steps (objects marked), notes, story, drawing, presenter window unchanged.
11. presentation program: objects written in inches; a table as `a:tbl`; charts through deckfile.js; one layout per theme used.
12. Case "AA" in Typography: offered (the reader's content), the app's own words stay never upper case.
13. The panel's text (owner's last remark): one type scale for labels, values and headings; label column aligned; units
    inside fields; no clipped words in French and Spanish (measure the longest labels).
