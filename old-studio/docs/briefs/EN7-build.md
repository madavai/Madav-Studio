# EN7, the build record: one set of cards for a chart's options, one list of forms, one answer for a chart's ideas (observation 459, rows 7 and 23 of the audit EN1)

Section 17, part 11. Branch `claude/s17-EN7`, 23 December 2026, decisions 5676 to 5685 (`docs/adr/5676-one-set-of-cards-for-a-charts-options.md`).
The rule in full: `docs/reference/everywhere.md`, "One set of cards for a chart's options"; in short `.claude/rules/everywhere.md`. The owner's
words: "Same cards as panel" (row 7), "Join all three" (row 23, with 17 and 26: nothing to see).

## What a person sees
- **"A new chart" (and "Change a KPI") holds the right panel's own cards.** Its left side is as it was: Figures from, the title (which must
  be typed), the charts as a gallery of real charts, the chart itself. Its right side, behind the divider, is no longer a form of its own:
  it is the cards a chart has in the right panel, What it counts, Grouped by, Filters of its own, Left out, Numbers and dates, Targets and
  colours, Labels, legend and scale, Look. Each row is the panel's row: its name at the left, its control at the right, a list that opens
  over the window, a short choice as the one rail, a figure with less and more, a switch.
- **What changes with that, all of it the panel's way** (each is a call listed below):
  a row that does not apply to the chart as it stands is not shown (the window greyed it and said why on hover); the filters are the
  third card, "Filters of its own", folded, its head saying "2 filters on" (the window had "Define filters" on top, with chips); a card
  folds to one line and what is folded is remembered, the same for a dashboard tile's chart panel; what the window said in small print
  is said on hover of the row; a text (the form Text) has two cards, Text and Look.
- **What the window gains**, because the panel had it and the window did not: the card Left out, A drag on a mark, Steers the page, A
  board to decide at, How many it has in its title, and every later row of the description.
- **A standard tile's chart button** (the tiles of the Ops KPI blocks) opens the same small list of drawings a chart's head opens, six to a
  row, each named on hover, "As designed" first. It had a list of tiles with words of its own.
- **A tile's ideas**: nothing to see. The same ideas show, in the same order, at the same moment.

## Every way to add or change a chart, and what it keeps
Walked on main's page before the change and on this branch after it, at 1440 light and dark, 1024 and 390 (the pictures were compared
outside the repository; none is kept in it).

| Way | Where it opens | What it keeps |
|---|---|---|
| A dashboard: the pencil, Chart, "A new chart", Place the chart | the window, in the editing screen's own root (`#ed-wg`) | every option; Add places the tile and the panel opens on it with the very same cards (the walk compares them) |
| A slide: the pencil, Chart, "A new chart" | the same window ("Add to the slide") | every option; the chart lands as the slide's own description (`kpi`) |
| Figures from changed in the window | the same window, the new source's engine | the form, the title and the look; what the new source does not have is dropped and named (N14's `carry`) |
| Figures from: Type or paste the figures | the one window of figures (`PORTAL.figuresWin`), then the window | unchanged |
| No source known yet | the small window that asks Figures from alone (`widgets/model.js`) | unchanged, not touched |
| A living block's Figures row | the same window, with `only` (the forms its kind cannot read greyed, their reason on hover), `seed`, `change` | unchanged in the gallery; its options are the cards |
| A shape's Fills to a figure, an infographic's chart | the same window | as a living block's |
| A dashboard tile's three dots, Change this chart | the editing screen with the tile chosen: the right panel | unchanged (it was the panel already) |
| The same where the editing screen cannot open | the window "Change a KPI", in the page's own root, its cards under that page's view | the tile's own values in the cards; no Figures from; Save changes keeps on the tile (walked) |
| A chart chosen on a slide or a dashboard | the right panel's Chart card and option cards | unchanged; made by the same maker now |
| A chart's head: its form, Measure, By, its filter | the head's lists | unchanged; the form's list is the one list |
| A standard tile's chart button | the one list of forms | the same forms, "As designed", the same step of Undo and words said |
| A living block tile's kind | the one list of forms, with the blocks' drawings | unchanged |
| Add a chart: an existing chart, "One of its columns", many at once | no window | unchanged |
| A tile's ideas: its marker, the three dots' Ideas, the editing screen's card In words | the one list of ideas | the same ideas; SP3's timing |

**Every option of the old window, and where it stands now** (all of them rows of `optsOf`):

| The window's group | Its fields | Now, the card |
|---|---|---|
| Define filters | a filter a column, chips | Filters of its own: a row a column (and Month), each the one list of values to tick |
| What it counts | Measure, Divided by, Formula, Its own name, Its own unit, Named measure, Calculation; a pivot's other measures | What it counts |
| Grouped by | Dimensions (By, Then by, One more), Split into colours by, The parts stand, Largest only, Number by rank, Show, Order, Go deeper by a click, Small charts, A filter on the tile | Grouped by ("Number by rank" reads "Number each by its rank", the panel's words) |
| Numbers, dates and text | Figures as, Decimals, Months as, Text stands, Figures stand, Show figures as, Highlight | Numbers and dates ("Show figures as" is a list with the long names; the short "% row", "% column" are no longer said) |
| Labels, legend and scale | Figures on the chart, Legend, Gridlines, Scale | Labels, legend and scale |
| Targets, colours and trend | Set against, Against the budget, What if with its two sliders, Say it in words, Target or limit, It is, Amber from, Green from, Trend | Targets and colours (What if is the panel's switch) |
| Size and look | Width on the page, Height, Look | Look |
| a text | its words | the card Text (new in the description: `note`), and Look |

## Calls made, for the owner to confirm
Each follows from "Same cards as panel"; the answer built is the first one.
1. **A row that does not apply is not shown** (the panel's standing rule). For: one rule in both places, a shorter window. Against: the old
   window greyed such a row and said why on hover ("No budget is loaded yet…", "Not with a split"); that reason is no longer said in the
   window, as it never was in the panel. If the reason is wanted, it is one change in `PORTAL.optRows.rows` for both places.
2. **The filters are the third card, folded, "Filters of its own"** (the panel's place and name), not "Define filters" on top with chips.
   For: the same place as in the panel; its head says how many are on. Against: one press more to reach them in a new chart.
3. **A card's fold is remembered together with a dashboard tile's chart panel** (the kind `tile-chart`). For: fold a card once, it is folded
   in both. Against: a reader may expect the window to start the same each time.
4. **Cards, not bare rows**: built by `PORTAL.panel.build`, not by EN8's `PORTAL.panel.rows`. For: the owner's word is cards, and the heads,
   folds and badges are the panel's. Against: none found.
5. **A standard tile's forms are drawings named on hover** (six to a row), not tiles with words (four to a row). For: one list everywhere.
   Against: a form's name is read on hover or by a screen reader, no longer under its drawing.
6. **The window gains the rows the panel had** (Left out, A drag on a mark, Steers the page, A board to decide at, …). For: one
   description. Against: a longer window, in folded cards.

## Where the code is
- `templates/views/lib/widgets/optrows.js` (new, `PORTAL.optRows`: `pick`, `rows`, `cards`), listed in `widgets/parts.txt` after `headdraw.js`.
- `templates/views/lib/widgets/options.js`: `openWin` (the window; its own fields deleted), `optsOf` (the text's cards, `note`, the hints),
  `setKey` (`note`). The page code as a whole is 176 lines shorter (256 in, 432 out).
- `templates/editor/drawing.js` (`chIo`, `chMenuRow`, `chOptRows`) and `templates/editor/pane.js` (`optCards`): calls of the maker.
- `templates/views/lib/widgets/headdraw.js` (`forms`, the one list) and `heads.js` (`formPop` asks it; `ideaOf` asks `ideaAbout`, `ideaOk`).
- `templates/views/lib/widgets/reading.js` (`ideaAbout`, `ideaOk`), `templates/editor/ideas.js` (`idAbout` asks them).
- `templates/away.js` (`inside`) and `templates/win.js` (`holds`): a slot is followed (one word each).
- `templates/styles/portal.css` (about 8 KB of the window's own styles deleted), `templates/shell.css` (the cards' holder, two selectors;
  the Help's drawn switch), `templates/views/lib/widgets/hand.js` (`stepped` deleted).
- `templates/shell/languages.js`, `templates/help/manual.json`, `templates/helpview.js`, `tests/help_steps.json`, `docs/guide/how-to.md`.

## Lines changed in the data build's files
None. `canvas/tables.js`, `canvas/tabletools.js`, `editor/tables.js`, `editor/tabletools.js`, the table rows of `editor/head.js`,
`widgets/tables.js`, `fcard.js`, `cells.js`, `grid.js`, `core.js`, `register.json`, `ingest.js`, `sources.js`, `bringin.js` are untouched.
Nothing of a table was met on the way: the window has no way to a table of its own (a table is written by the editing screen).
Three of the data build's walk blocks read the window's Measure list (DA3c1, DA3g, DA3h): each reads it by the walk's helper `WLIST` now,
one line each, nothing else of them changed.

## The checks
On the branch with main merged in (aed712f), 23 December 2026. After one more merge (a8bce94, the data build's TE3) these ran again and
pass: the guard and the small unit checks (71 OK with `tests.test_panel_rows`), `tests.test_split` (12 OK, 6,399 KB), `check-help`,
`check-optrows`, the token check, and the walk's blocks EN7 (86 and 82) and EN8 (55 and 55) on both pages.
- **The guard**: `tests/test_core_engine.py`, rule b, `chart_twins`: a control made from a row of `optsOf` outside `optrows.js`, a field of
  the window's own (`wg-f-<key>`), `forTile` called outside `templates/ideas.js`, a second answer to what a chart's page holds, a list of
  forms outside `headdraw.js`; seven planted cases, each as it stood on main; no entry of the allow-list. `tools/check-core.mjs` does not
  apply (no row of the core table is new): it passes unchanged, 73.
- **Node**: `tools/check-optrows.mjs` 25 (the maker against a stand-in page, and the source), run by `tests/test_optrows.py` (4 tests).
  Unchanged and passing: `check-menu` 37, `check-away` 48, `check-win` 16, `check-ticks` 18, `check-panel` 13, `check-chead` 37, `check-ideas`
  49, `check-register` 47, `check-help` 64, `check-late` 21, `check-cards` 56, `check-inserts` 22, `check-barplan` 75. `python3 tools/tokens.py
  --check`: clean.
- **Unit**: `tests.test_core_engine`, `test_rules`, `test_optrows`, `test_ticks`, `test_adr`, `test_help`: 69 OK. `tests.test_split` and
  `tests.test_headdraw`: 16 OK; the page before the first screen is 6,400 KB (main 6,418; the ceiling 6,430, not raised).
  `tests.test_budgets`: 9 OK. The whole unit suite was not run on the last merge (the coordinator's whole check runs it).
- **The walk's own block**, "EN7: a chart's options are the right panel's own cards…" (named in `tools/walk-app.json`), at 1440, 1024
  (touch) and 390, light and dark: 86 checks pass on `.test/index.html`, 82 on `site/index.html` (the standard tile's four are the test
  page's). On main's page it fails at all six sizes ("the window holds no cards of the panel"). It holds: the cards and the slot, no field
  of the window's own, the cards inside the pane and the screen, the hints, French, a list over the window, Escape and a press elsewhere,
  a card's fold kept as the panel's, Tab at both ends, Escape as Cancel, the rows by form, a text's two cards, the very same cards in the
  right panel after Add, the one list of forms on a chart tile and a standard tile, the ideas' one answer, and "Change a KPI".
- **The neighbours, each block alone.** On the merged test page the 30 blocks that hold what the step touched: 30 pass (28 at once, 548
  checks; "the further forms and choices of a KPI" and "combined charts, trends, small charts…" after one check each was brought to the
  walk's own dashboard, where main had moved them). On the app's page the 19 of them its list names: 19 pass, 443 checks. Before the last
  merge (main 8136ccb) every block that reads the window, the panel's chart rows, a form's list, the ideas or the Help was run: 88 on the
  test page, 85 passing at once (1,608 checks), the other three accounted for (one check brought to the walk's dashboard; one block that
  could not run alone then; two file checks failing on main itself, mended there since by #875).
- **Checks of other steps brought to the cards**, each marked "(step EN7)" in `tools/check-served.js`: the window's own checks in the
  blocks of the KPIs a reader arranges, N1, N3, N14, CS1's rail, EN5's "A new chart" part, the standard tile's chart icon, and the three
  one-line reads of the data build named above. None was loosened: each holds of the panel's row what it held of the window's field.
- **Looked at**: the window at 1440 light and dark, 1024 and 390 light and dark; a list open; a text; the panel after Add; the list of
  forms; the ideas.

- **The joined head** (this branch with main 73b04fb, FX15 at ba814c7 and FX14's faa3de0 in it; FX14's rows From and To are rows of the
  description, so the window shows them as the panel does, and FX14's walk check of the window reads the cards): the page before the first
  screen 6,408 KB; `tests.test_split` 12, `tests.test_budgets` 9, `tests.test_core_engine` 47, `tests.test_rails`, `test_rules`,
  `test_optrows`, `test_ticks`, `test_adr`, `test_help`, `test_panel_rows` OK; the walk's 32 blocks of the chart window, the panel's chart
  rows, a form's list, the ideas and EN2 to EN8, SP3, SP5, FX13 to FX15 pass on the test page, the 21 of them in the app's list on the app's
  page (EN7's 86 and 82).
- **Found by the coordinator's whole check, mended**: `tests/test_rails.py` still held the window's own rail (`seg wg-seg` in
  `widgets/options.js`); it holds the one maker's row of the kind `seg` now, and the window's dead style `.wg-box .wg-sg` is gone. The
  whole unit suite was not run by this worker before the report, which is how it was missed.

For the coordinator's review: the pull request is #886.

## Not done, and limits
- A reason why a row does not apply is not said in the window (call 1).
- `templates/viewer.js` still names `.wg-fpop` in one selector that matches nothing (a downloaded file's viewer, not touched here).
- Needs attention, Review, Tell it as a story and Follow one thing were given no work (observations 477 to 479).
- The Help's drawn window (`templates/helpview.js`) shows the cards' names and a switch for What if; it is a drawing, not the window itself.
