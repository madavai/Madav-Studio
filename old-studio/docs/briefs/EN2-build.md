# EN2, the build record: one menu for the whole app; the theme dropdown everywhere (observation 459, rows 1 and 12)

Section 17, part 11. Branch `claude/s17-EN2`, 23 December 2026, decisions 5610 to 5616
(`docs/adr/5610-one-menu-and-one-dropdown-of-themes.md`; 5617 to 5619 were not used). The rules: `docs/reference/ui.md`, "One menu for the
whole app, and the one dropdown of themes". The brief: `docs/briefs/EN2.md`.

## What a person sees
- **Every menu behaves the same.** The arrow keys walk its lines and go round, from the last to the first and back; Home and End reach the ends.
  With no room below its button it opens above it, and it never covers it. A press elsewhere, on another button, or Escape shuts it, and after
  Escape the button has the focus again.
- **Nothing in a menu changed**: its lines, words, icons, notes, ticks and look are as they were. No new button and no new setting.
- **A menu is never cut**: a chart's form list, Measure, By and its own filters were cut by a small tile and scrolled inside it; they now stand
  over the page whole.
- **A theme is chosen from the same dropdown everywhere**: a swatch, the name, "The default", "Manage themes…". New places: a slide's right panel
  (the row Wears, its cards gone), Make it beautiful (a presentation brought in) and the assistant's card of a presentation. House stands first
  only on a dashboard; "No theme" only where a plain slide can be made.

## Every place, and what it keeps
| Place | What it holds, as before | What is new there |
|---|---|---|
| The home: a tile's three dots | Open, Present, Rename, Save as, Make my own from this, Change icon, As it was, Archive, Delete, Folder with its folders; a data source's and a portal source's own lines | arrows; opens above at the window's foot |
| The home: New; a folder's three dots; Hidden pages | the four lines; rename, colour (the row of colours), move into, delete; Put back | arrows |
| A page of tiles (the sorter): a slide's three dots | every line and its key | goes round |
| Settings: Language, Font, Design themes; the panel itself | the font list's search, its groups, Every font on this device; a phone's window from the foot, a tablet's card in the middle | goes round; above its row at the window's foot |
| The bar: Needs attention, Download | its lines and heads | arrows |
| A watched folder's menu | its head, Check now, Stop watching, Replace or Add (acts at once, the menu stays) | arrows |
| The basket | its lines | arrows |
| "Figures from" (three sources or more) | each source, to its page | arrows |
| The Templates screen: its theme, a template's menu | the themes, No theme, Manage themes…; its lines | goes round |
| The portal's own short dropdown (a `select` of a page) | its choices, the one chosen ticked | as wide as its field |
| A chart's head: form, Measure, By, its own filters, the three dots | every tile, line, tick, search, the short lists that open inside; on a phone the sheet from below | never cut by the tile; the tiles walked as a grid |
| A tab's right click; From a layout | Show this tab, Rename, Move left, Move right, Remove the tab; the layouts | arrows |
| A page's filters: Add a filter | the filters not shown yet | arrows |
| A filter's list, the story's list, the stickers' tray | as before: their box is the one box; the list to tick itself is step EN5's | none |
| A table's column filter (Search, Select all, conditions, Apply) | as before, its own card: a list to tick, step EN5's | none |
| A data source's page: Place on…, a head's look, Hidden columns, the sheet's right click | every line, id and greyed line | goes round; Escape gives the focus back |
| The editing screen: every chip's menu, More, right clicks (a thing, a slide of the strip, a section), every short list of the right panel, the galleries (Shape, Change shape, merge, transitions, triggers), the rulers' menu, Insert a figure with its search | every line, key, tick and tile | under or over its key, never on it; goes round |
| The phrase box | typing keeps the focus; the arrows light a word, Enter and Tab take it; a reading's chip opens its list | goes round |
| Ideas | the list, its preview, Apply | its box is the one box |
| A controller's dropdown on a slide or a dashboard | its choices, drawn as large as the slide is | goes round; never cut by the slide; as wide as the controller |
| A downloaded file | a tile's head lists and three dots, as the app's | the same menu is in the file |

## How steps EN3 and EN5 use it
- **A small card** (words, a field, buttons): `PORTAL.menu.open({ by, box, walk: false, out, esc })`: `box` is the card as made, `walk: false` leaves the
  arrows to its fields, `out` is what a press elsewhere does instead of only shutting (keep what was typed), `esc` its Cancel.
- **A list to tick**: a line with `stay: true` keeps the menu open and `on` ticks it (`role: "menuitemcheckbox"`); `again: true` opens it anew
  from the same key with its lines changed; `focus: "field"` starts in its search field.
- **A gallery** made already is handed as `box`; a grid says its columns by `data-cols` and is walked by them.

## Calls made, for the owner to confirm
1. **The right panel's theme cards showed a small drawing of the slide; the dropdown shows a swatch.** That is the decision's own "a swatch, the
   name", and what Settings and Templates already show. The slide on the stage changes at once when a theme is picked.
2. **"Manage themes…" is new in the places that had cards** (a slide's panel, Make it beautiful, the assistant's card), as in every other
   dropdown of themes. It leaves the place as its Done or cross does and opens Settings > Design themes.
3. **On a slide the dropdown holds no "No theme"**: the cards had none either.
4. **A right click's menu stands at the pointer**, so the rule "never covers its button" does not apply there; it stays inside the window.
5. **The first line is lit as a menu opens, also by a mouse**, as most menus already did; a list of choices starts on the one chosen.

## Where the code is
- `templates/menu.js` (new): `PORTAL.menu` (`open`, `box`, `row`, `shut`, `of`, and the pure `spot` and `step`), its description at its top. In the page as
  `shell-menu` right after `shell-away` (`templates/shell.html`), in a downloaded file through `engine/build/slice.py`.
- `templates/shell/templates.js`: `thDrop`. `templates/shell/shared.js`: the assistant's card asks it. `templates/editor/ends.js`: `themeDrop`, a slide's.
- `templates/editor/steps.js`: `menuOpen`, `menuAt` (lines), `templates/editor/insert.js`: `galAt` (a gallery); every caller hands its key, no
  coordinates.
- Deleted: `placeMenu`, `fontShut`, `softOpen`, `softClose`, `softAway`, `menuAway`, `lookPop`, `menuHeld`, `themeTiles`, `themeCards`, `slThemeRow`,
  `slThemeItems`, `slThemeLine`, their styles (`.ed-tc…`, `.cz-themes`, `.cv-mnup`, `.ed-ph-hl`) and the three sentences only they said.
- The guard: `tests/test_core_engine.py` (`MENU_BOX`), `tests/test_menu.py`, `tests/test_away.py`; the engine's own check `tools/check-menu.mjs`.

## Lines changed in the data build's files
- `templates/shell/documents.js`: `srcFromChip` alone (the chip "Figures from N dashboards"): its own box, key handler and shutting out, one
  `PORTAL.menu.open` in.
- `templates/views/data.js`: `cardMenuShut`, `cardMenu` (Place on…), the click of its button; `lookMenuShut`, `lookPop` (deleted), `lookMenu`, `hidMenu`;
  `sheetMenuShut`, `sheetMenu`. The same lines, ids, order and acts.
- **The table engine's files** (the data build's since 23 December 2026), three calls that open a menu, now handed the key or the point instead of
  coordinates; every line, id and act the same: `templates/editor/tables.js` the end of the table's right-click menu (after `tb-remove`);
  `templates/editor/tabletools.js` the list of a cell's allowed values (`tb-dv-…`) and the list of tables to link (`tb-ln-…`). In
  `templates/shell.css` the line `.cv-tfm` (a column's filter card) says its own place (`position`, `z-index`), which it took from `.pl-menu`. Not
  touched: `canvas/tables.js`, `canvas/tabletools.js`, `editor/head.js`, `views/lib/widgets/tables.js`, `fcard.js`, `cells.js`, `grid.js`.

## Checks
- **Its own block "EN2"** (`tools/check-served.js`, named in `tools/walk-app.json`), at 1440, 1024 (touch) and 390, light and dark, French once: 38 checks on
  `.test/index.html`, 38 on `site/index.html`. On main's built page its first checks fail and it stops.
- **The neighbours on `.test/index.html`**: every block of the walk that opens a menu, a dropdown or a theme's choice, each alone: 238 blocks, about
  4,000 checks. Four do not pass, and none passes on main: "The editing screen's frame" (the Hand chip), "Spotlight while presenting", "Older
  sources" (two checks: the line Copy…, and Remove), and "the page's KPIs arranged by the reader", which cannot be run alone.
  Three more failed once while four ran at a time and pass by themselves (LO1's curtain, RL1's dark face, and on the app's page TH-F's Undo).
- **On `site/index.html`**: the 76 of them that `tools/walk-app.json` names, about 1,550 checks: the Hand chip and Older sources as above, and "A design theme's
  Look and Main" (a place for content put beside the main area), which fails on main's app page too.
- **The blocks that meet step SP2's files** (58) and the data build's blocks (26) were run again after SP2 and DH1 were merged in.
- **In Node**: `tools/check-menu.mjs` 33 (new), `check-away` 48, `check-headdraw` 10, `check-chooser` 11, `check-sources` 227, `check-grid` 54, `check-bringin` 26,
  `check-datarules` 16, `check-core` 73, `check-canvas` 297, `check-register` 47, `check-help` 64, `check-deckfile` 134, `check-fileplay` 14, and every other
  `tools/check-*.mjs` but `check-split.mjs`: all pass. `python3 tools/tokens.py --check` passes.
- **The whole unit suite**: 671 tests, two failures. `tests.test_split` is the unsteady one (it passed right after, by itself). `tests.test_budgets`: `dash.addBlock`
  18 over 16, as on main, and two of this step's own (`slide.addTable` and `slide.remove` read 5 KB, ceiling 2: the slide's panel read the themes again each
  time it was made), mended by handing the dropdown the themes the screen holds (`have`); run again, only main's own is left. No ceiling was touched.
- **After the last merges** (EN4, TE1a, DH2): the eighteen blocks that meet them and the dropdown on `.test/index.html` all pass but RN1c on a phone (known on
  main); EN2 38 on both pages again. After DH2, eleven blocks of the data source's page and EN2 once more: all pass but one check of "A column's card" (the
  card's colour in the dark, read 300 ms after a 200 ms fade), which fails now and then on main too (two of three runs there, one of three here).
- **Brought to the step** (row 12 changes what they expect): the blocks "Own slide", "The slide create screen", "Slides with a removed theme",
  "Every way a slide is made" (Make it beautiful, the assistant's card) and "An Organization page in the editing screen" choose a theme from the dropdown
  (`TH_LIST`, `TH_PICK`); "Filters" reads Add a filter's list by its own class.
- **Looked at**, before and after, at 1440 light and dark and at 390: a tile's three dots, New, Font, Design themes, a slide's panel, Text, Shape, a
  slide's right click, a chart's three dots, form and Measure, the Templates screen, Make it beautiful, a controller's dropdown.
- **With step EN9 merged in**: a line of the one menu may ask twice (`again`, its words on the line itself, the menu stays: `PORTAL.said.sure`). EN2 38 and EN9 41 on
  both pages; ten neighbours on `.test/index.html` pass, "Older sources" among them now; `test_split` 9; the budgets: only main's `dash.addBlock`. The page
  before the app weighs 6,518.3 KB of 6,530.

## Not done
- **The lists to tick** (a page filter's, a table column's, a chart's own, the right panel's Filters) keep their own insides: step EN5.
- **The small cards** (a note, a new tab's name, Change the chart, a colour, the show's panels) still open their own way: step EN3.
- **`CLAUDE.md`** does not name `PORTAL.menu` among the central components: that file changes only on the owner's word. Proposed: "a menu through
  `PORTAL.menu`" in "One central component per thing".
