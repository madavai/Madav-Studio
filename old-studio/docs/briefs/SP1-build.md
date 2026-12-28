# SP1, the build record: only what shows is drawn (observation 476, the first of its five steps)

Section 17, part 11. Branch `claude/s17-SP1`, 22 December 2026, decisions 5587 to 5599 (`docs/adr/5587-only-what-shows-is-drawn.md`).
The rule in full: `docs/reference/pages.md`, "A dashboard draws only what shows"; in short `.claude/rules/pages.md`. The analysis it
builds: `docs/briefs/OB476-analysis.md` (part 4, row 1; causes 1, 2 and 5). It holds for every dashboard, never for How to alone.

## What a person sees
- **Nothing but the speed**, and tiles below the fold filling in as they come near (or one after another in the moment after the page
  shows). No figure, alert, weather or story line differs once worked out: on the example's twelve dashboards, every tab, the line of KPIs
  out of range (each pill, their order), its head, the weather, the strip's steps, the bell on each drawn tile, the shell's kept list and
  the count of tiles are the same on main and on this branch (read by a script, both builds side by side; 34,624 characters, equal).
- **A dashboard opens**: the tiles of the tab that shows, those near the screen at once, the others as empty tiles of their width that
  fill in. A tile of another tab is not drawn.
- **A tab clicked**: the same: its tiles near the screen in the click's own task, the rest after.
- **The line "N KPIs out of range", the weather of the business and its light, the bar's Needs attention count, the bell and the home's
  tiles** ("Last reading, then refresh"): they say at once the tiles drawn and, for every tile that is not drawn (another tab's, one
  below the fold), its last reading: what it said when it was last read or drawn in this visit, else at this browser's last visit. A moment
  later, once the tiles left for later are drawn and what waits has been read from its figures, the two bands are drawn again once, only
  where they differ. So on later visits they stand at once as they stood; **on the very first visit of a browser the line can appear, or
  its count rise, a moment after the tiles** (How to here: "1 KPI out of range" for about 0.6 s, then "11 KPIs out of range"), and the
  tiles then stand lower by the line's height. A tile drawn shows its own bell at once. The list Needs attention, when opened, is exact:
  what still waits is read first. So is a downloaded file.
- **The story's steps** (a strip made by "The remarkable"): the kept steps show at once, as before. They are found again a moment after
  the page shows, in short pieces, and only when the data, the filters, a tile or the strip changed since they were last found to stand;
  at a later visit nothing is read for them.

## Measured (the same way before and after)
`node tools/perf/large.js 900` (added by this step; `tools/perf/`): the app as built (`site/`), the example as every browser is given it,
served from a local address, the pre-installed browser without a window, **1600 by 900**, the session's container (four cores). The page
frozen: the browser's long tasks (every stretch over 50 ms) from the click until the page has been quiet for 1.2 s, as the analysis' part 2;
"in N" is how many stretches, "longest" the longest one. The passes: `PORTAL.ledger.done.cube0`. Where the home's two cards (Executive
overview, Targets for 2027) stand is said, as part 3a asks: in a new profile they are in view (nine dashboards are made ready as the app
starts, How to is drawn once); after the other dashboards were opened they are below the fold (nothing made ready, How to drawn five times).
Seconds are this machine's and differ by a tenth or two between runs; the counts do not.

**Before** (main `089a393`):

| What a person does | The page frozen | Longest | Passes | Tiles drawn |
|---|---|---|---|---|
| The app's start, a new profile (the two cards in view) | 1.75 s in 8 | 0.69 s | 171 | 52 |
| Opens How to (a new profile) | 10.11 s in 3 | 6.10 s | 556 | 21 |
| Clicks a tab not seen yet | 0.80 s in 1 | 0.80 s | 61 | 21 |
| Clicks the tab seen before | 0.56 s in 1 | 0.56 s | 53 | 21 |
| Clicks the second tab again | 0.55 s in 1 | 0.55 s | 53 | 21 |
| Leaves How to alone | busy 1.48 s of 5 s, 299 layouts | | | |
| Goes home and opens How to again | 1.31 s in 1 | 1.31 s | 106 | 42 |
| The app's start after a fresh load (the two cards below the fold) | 0.06 s in 1 | 0.06 s | 0 | 0 |
| Opens How to after a fresh load | 12.08 s in 6 | 5.26 s | 859 | 131 |
| Clicks a tab (after a fresh load) | 0.64 s in 1 | 0.64 s | 61 | 21 |
| Opens Sales after a fresh load | 1.44 s in 3 | 1.15 s | 67 | 11 |
| Clicks a tab of Sales | 0.47 s in 2 | 0.35 s | 24 | 7 |
| Clicks its first tab again | 0.08 s in 1 | 0.08 s | 2 | 11 |

**After** (this branch):

| What a person does | The page frozen | Longest | Passes | Tiles drawn (in the click's task) | Alerts read from figures |
|---|---|---|---|---|---|
| The app's start, a new profile (the two cards in view) | 1.14 s in 8 | 0.31 s | 81 | 51 | 9 |
| Opens How to (a new profile) | 5.76 s in 56 | 0.65 s | 394 | 21 | 11 |
| Clicks a tab not seen yet | 0.59 s in 7 | 0.21 s | 43 | 21 (5) | 0 |
| Clicks the tab seen before | 0.06 s in 1 | 0.06 s | 2 | 21 (12) | 0 |
| Clicks the second tab again | 0 s | 0 s | 10 | 21 (5) | 0 |
| Leaves How to alone | busy 1.38 s of 5 s, 300 layouts | | | | |
| Goes home and opens How to again | 0.22 s in 1 | 0.22 s | 4 | 42 | 0 |
| The app's start after a fresh load (the two cards below the fold) | 0 s | 0 s | 0 | 0 | 0 |
| Opens How to after a fresh load | 2.40 s in 6 | 0.67 s | 132 | 131 | 18 |
| Clicks a tab (after a fresh load) | 1.39 s in 17 | 0.15 s | 101 | 21 (5) | 0 |
| Opens Sales after a fresh load | 0.63 s in 3 | 0.49 s | 44 | 11 | 3 |
| Clicks a tab of Sales | 0.60 s in 5 | 0.25 s | 29 | 7 (5) | 0 |
| Clicks its first tab again | 0 s | 0 s | 2 | 11 (6) | 0 |

What the numbers say, and what they do not:
- **The opening after a fresh load**: about 9.7 s less frozen (12.1 s to 2.4 s) and the longest stretch 5.3 s to about 0.7 s. What is
  left is the opening's own task (the tiles in view, drawn for the first time) and the four other dashboards How to borrows figures from,
  made ready one after another with How to drawn again after each (131 tiles as before: causes 3 and 9, step 2).
- **The very first opening in a browser** (a new profile): the longest stretch 6.1 s to about 0.65 s. The sum of the stretches is still
  5 to 6 s, in 50 to 55 pieces of 0.05 to 0.2 s between which the page answers: the story's steps are found once in this browser (134
  tiles' figures; there is no key yet to say they stand). From the next visit on nothing is read for them.
- **A tab seen before in this visit**: 0.56 s to under 0.1 s. A tab clicked again: nothing.
- **A tab not seen yet in this visit**: its own tiles' sums are worked out the first time they show. Before, that was paid inside the
  opening's freeze; now it is paid at the tab's first click, in pieces: 0.6 s in 7 (new profile) to 1.4 s in 17 (after a fresh load), the
  longest 0.15 to 0.2 s, where it was one stretch of 0.6 to 0.8 s. The sum is larger the first time; no stretch is longer. A pass over the
  rows is as long as before (15 to 86 ms): that is step 3's.
- **The app's start** with the two cards in view: 171 passes to 81 (the nine dashboards made ready draw their first tab's tiles in view
  alone); still step 2's.
- **At rest**: unchanged (step 4).
- **Not reached**: the ceiling "No freeze over 0.2 s". The opening's own task is 0.5 to 0.7 s here (the first drawing of the tiles in
  view), as the analysis reckoned for the steps after this one.

The budgets on counts (`node tools/perf/budget.js`, 50 steps): **no count moved** against main (compared step by step; `called` within
5%). `dash.addBlock` still reads `cube0` 18 and `sums` 18 over 16, as on main: that step adds a block on the editing screen of a dashboard
without tabs, where this step changes nothing. No ceiling was changed.

## Where the last reading is kept
- **In a visit**: in the page's engine (`READ`, `templates/views/lib/widgets/reading.js`): each tile that can raise an alert, with the
  key it was read under (the page's lines and filters, what the visit holds on tiles, the tile's description) and what it said.
- **Between visits**: one record for every page in this browser's own database `portal.answers` (where a page's sums are kept since plan
  step PF4), under `last-readings`: for a page, each tile out of range as `{ t: "r" | "a", name, text }` by its id, and the key the story's
  steps stand under. `PORTAL.keptAnswers.reading(view)` and `read(view, rec)` (`templates/shell/views.js`); values only, cleaned by one
  rule (`rdOne`) as read and as kept (400 tiles a page, 200 pages, a name 200 letters, a sentence 400); read once as the app starts,
  written 1.5 s after a page's readings are complete; never shared, never sent, in no backup.

## Calls made, for the owner to confirm
1. **Where the last reading is kept between visits**: the browser's database `portal.answers` (above), so nothing new is carried by a
   backup or shared, and a restored backup or a private window behaves as a first visit. The other way considered: the shell's
   `portal.alerts` (what the bell and the home already keep of each page), which a backup carries; it would need each alert's tile id
   kept there (`templates/shell/bar.js`, not this step's file).
2. **A tile that can raise an alert waits below the fold like any other** (before, it never waited). Its bell and its line's pill then
   come with its drawing or its reading, a moment after the tiles in view.
3. **A tab clicked is read afresh**: its tiles below the fold wait, where before every tile of the tab was drawn in the click.
4. **The bands are drawn again once**, when everything was read, not pill by pill as each tile is read.
5. **On a dashboard with steps**: every tile is drawn at once while a step is in hand, where the strip plays by itself or is told by
   scrolling, and a step taken draws the waiting tiles first, in the click's task (so that click is as long as before on a large tab).
6. **A strip made by "The remarkable" whose kept steps differ from what the figures say now** is found again at each first opening (in
   pieces), because, as before, a reading alone does not keep the dashboard.
7. **The very first opening of a dashboard with such a strip in a browser** reads every tile's figures once, in pieces, to learn that
   the steps stand (5 to 6 s of short pieces on How to).

## Where the code is
- `templates/views/lib/widgets/reading.js`: the readings (`readSig`, `readTake`, `readPut`, `alertRead`, `readGo`, `readPiece`, `readNow`,
  `readSoon`, `bandsSig`, `bandsFresh`, `bandsPaint`, `lastKeep`, `ntRead`); `board` (what does not show is read, a tab clicked read
  afresh, the bands' places kept); `lateFrom` (who waits, the heights reckoned, `seen`); the engine's `stamp` and `readings`.
- `templates/views/lib/widgets/kpi.js`: `DRY` in `kpi`, `kpi0` and `draw`; `stepOpts`, `lookFly`, `playGo`, `readOpen`, `_cvRead`,
  `storyRead` (the waiting tiles drawn first); `remOpen`, `remKey`, `remKept`, `remStage(figs)`.
- `templates/views/lib/widgets/ledger.js`: `PORTAL.ledger.print`. `widgets/heads.js` (`attnPop`), `widgets/options.js` (`fileMore`).
- `templates/shell/views.js`: `PORTAL.keptAnswers.reading`, `read`, `readState`, `rdOne`.
- `tools/perf/large.js`; the walk's block "SP1: only what shows is drawn" (`tools/check-served.js`, named in `tools/walk-app.json`).
- Not touched: `templates/views/lib/kpihost.js`, `templates/views/sheet.js`, the styles, every file of the data build.

## The checks
- **The build**: `python3 -m engine build` leaves `git status` clean after the commit of `site/`; `python3 tools/tokens.py --check` passes.
- **The pure rules** (all pass): `node tools/check-ledger.mjs` (six new checks of the print: the same lines the same print, each kind of
  change another, 0 and -0, where a line and a text end, a named list, a text), `check-tabs`, `check-dsteps`, `check-dmove`,
  `check-weather`, `check-remark`, `check-notice`, `check-core`, `check-register`, `check-cards`.
- **Every figure as before** (the perf kit, on the final code): `columns-check.js quick` 10,868 answers and 990,664 numbers, none
  differs; `exact-list.js quick` 484,464 numbers, no cent differs, `plain` 0; `joined-check.js quick` 100 compared, none differs;
  `late-check.js quick` 136 compared, none differs (tiles left for later: Chargeback 1 and 3, People 6 and 8, on a phone 8).
- **The budgets** (`budget.js`, 50 steps): no count moved against main; over only `dash.addBlock` (`cube0` and `sums` 18 > 16), as on main.
- **The step's own walk block** "SP1: only what shows is drawn": 13 checks, all pass on `.test/index.html` and on `site/index.html`
  (named in `tools/walk-app.json`). Run on main's built page, seven of its checks fail (the tiles drawn, the first visit's line, the click's
  task, nothing read again, the last reading, tiles waiting under steps, a step taken) and the story's checks cannot run: it fails
  without the change.
- **Its neighbours** on `.test/index.html`, each run alone, all pass, none changed: "FR-S F32: the weather of the business" 6; "441: the
  weather and the KPIs out of range chosen like a tile" 8; "SC-G: the story finds itself" 6; "FR-N: the dashboard notices" 7; "Steps on a
  dashboard" (U6) 14; "One drawer and one player for steps" (AF-B2, AF-B3) 10; "Tell it as a story" 5; "The looks' row, Play this
  dashboard, Read it to me, alerts that move ..." (OL-3d) 20; "440: a dashboard's tabs on their own row" 8; "A dashboard downloaded as
  HTML" (U11) 11; "A downloaded dashboard plays like the app" (DF1, the viewer) 19; "A dashboard in the slide's editing screen" (U1, its
  tabs) 21; and the walk from its start to "a downloaded HTML presentation" (the engine's first blocks, which use the walk's own page:
  KPIs, alerts on tiles and over the page, tabs inside a page, what-if, goals, saved views) 303 checks. No neighbour's check had to be
  brought to "known a moment later".
- **The whole unit suite**, once: 668 tests, 1 failure (`tests.test_budgets`: `dash.addBlock`, known on main), 1 skipped; `tests.test_split`
  passed this time.
- **Main against this branch**, both builds served side by side: the example's twelve dashboards, every tab, once settled: the line of
  alerts, the weather, the steps, the bells, the shell's kept list, the count of tiles: equal.
- **Screens looked at** (not kept in the repository): How to as it opens (the first moment and settled), a tab clicked (the first moment
  and settled), a later visit's first moment, in light, in dark and at 390: 15 pictures. Found there and on main alike, not this step's:
  the steps' strip of How to runs 75 pixels past a window of 1600, so the page scrolls sideways there.

## Not done
- The editing screen's "Make them again" and "Steps from: The remarkable" still read every tile's figures in one task (the editor's
  own act, `remFigs`; not this step's files).
- A page of slides and a data source's page draw no board of tiles with tabs: the rule reaches them through the one engine (a slide's
  chart is drawn alone by `pin`), nothing of theirs was changed.
- The published link, a phone and the owner's computer were not measured.
- No Help entry: the step adds nothing a person does.

## What it means for the next steps
- **Step 2 (one draw a change, borrowed figures)**: easier. A dashboard made ready now draws only its first tab's tiles in view, and the
  redraws of How to as each borrowed page is made ready draw less; but they still happen (131 tiles at a fresh opening, 42 at an opening
  again), and `remOpen` still makes a borrowed chart's page ready with its board to read its `stamp` (`wake`): once a borrowed figure asks
  the other dashboard's data alone, `remOpen` should ask that data's print the same way. The bands are already drawn again alone
  (`bandsPaint`); a tile drawn alone is `tileDraw`.
- **Step 3 (the columns' way, answers kept between visits)**: needed for the ceiling. What is left of an opening and of a tab's first
  click is passes over the rows. A page from a file hands the engine no list of every line as `D.rows` (`kpihost.js`: `X.D` holds `dims`
  alone), which is why `colsOf` finds nothing to add down; and its lines have no name, so nothing of it is kept. When step 3 names a
  file's lines, `PORTAL.ledger.print` reads that name (no pass of its own, about 0.1 s for 94,000 rows today, once a list) and the
  readings' key could be kept with the sums.
- **Step 4 (animations)**: untouched; the page at rest is as busy as before.
- **Step 5 (the measured case)**: `tools/perf/large.js` measures by hand; the counts to hold are there (`kpiDraw`, the tiles in a
  click's task, `alertRead`, `remStage`, `remSame`, the passes of an opening and of a tab seen before).
