# SP2, the build record: one draw a change (observation 476, the second of its five steps)

Section 17, part 11. Branch `claude/s17-SP2`, 22 December 2026, decisions 5600 to 5607 (`docs/adr/5600-one-draw-a-change.md`; 5608 and
5609 not used). The rule in full: `docs/reference/pages.md`, "One draw a change"; in short `.claude/rules/pages.md`. The analysis it builds:
`docs/briefs/OB476-analysis.md` (part 4, row 2; causes 3 and 9). It holds for every dashboard, never for How to alone.

## What a person sees
- **Nothing but the speed.** No figure, alert, weather, notice or story line differs: compared on the example's twelve dashboards, every tab
  (below, "The checks").
- **The app's start** no longer works for a second drawing dashboards nobody sees.
- **A dashboard with charts of other dashboards** opens with those tiles saying "Reading the figures…" as before; each fills in its place
  when its rows are in, and the rest of the page stands still (before: the whole page was drawn again for each).
- **A click on a mark of such a chart** changes the tiles that show that dashboard's figures, no other tile.
- **One thing more works** (found on the way, "Calls made" 2): Executive overview and every other dashboard with borrowed charts can be told
  as a story, and presented as the board it is, also when the dashboards it borrows from were made ready after it.

## What a borrowed figure stands under (found out, and kept)
- **A chart of another dashboard on a dashboard's tile, on a card of the home; a live figure in words; a figure in a step's condition**: the
  lines of its own dashboard **under that dashboard's page filters as they are now** (the filters it opens with, its starred view's, else
  what was clicked in this visit), and its description's own filters. A click on a borrowed mark filters that dashboard.
- **A living block from another dashboard, and every chart on a slide**: every line of that dashboard under a view of its own, never its page
  filters.
- Where that dashboard's filters let no line through, the lines of before stay, as they did.

## The draws found
| Who | What it asked | What was drawn before | Now |
|---|---|---|---|
| The home's small drawing of the example's presentation ("Brenvo 2026"): its first slide's words hold five live figures (Executive overview, Sales twice, Production, Service) | four dashboards | Executive overview's board out of sight, whose seven borrowed tiles then had seven more made ready and drawn: nine boards, 51 to 58 tiles | four made ready as data, no board, no tile |
| A borrowed tile (`PORTAL.sheetWake`) | that dashboard's engine | its board out of sight, then the page that shows once more in full | its data; then the tiles that show it |
| A borrowed tile waiting for its rows (`farNode`), a click in one | "draw me again" | the whole page, 40 ms later | the tiles of that dashboard |
| The remarkable's steps (`remOpen`) | each borrowed dashboard's print | made ready with its board | its data alone |
| `views/sheet.js` | the page at a change of address | at the router's `show` and at its own `hashchange` | at `show` |
| `views/data.js` (a data source's page) | the same | the same twice | at `show` |

The analysis' part 3a names the cards of Executive overview and Targets for 2027 as what decides it; the asker is the presentation's card,
which stands beside them in the home's order. The proof by the window's height holds as it is.

## Measured (the same way before and after)
`node tools/perf/large.js` (SP1's tool; it now says the boards too), the app as built (`site/`), the example as every browser is given it, 1600
wide, the session's container (four cores). Main (`4afd1ea`) and this branch were measured in turn, one after the other, twice at each
height: the seconds of both runs are given, the counts were the same in both. "Frozen" is the sum of the browser's stretches over 50 ms,
"longest" the longest one, "passes" the engine's passes over the rows. The container was slower than on the day's first runs (main's opening
of How to after a fresh load took 2.4 s then, 3.1 s in these), so only the two columns beside each other are to be compared.

**900 pixels high** (new profile: the presentation's card and the two small dashboards' in view; after the others were opened: below the fold)

| What a person does | Frozen, main | Frozen, now | Longest, main | Longest, now | Passes | Tiles drawn | Boards now |
|---|---|---|---|---|---|---|---|
| The app's start, a new profile | 1.27, 1.45 s | 0.23, 0.27 s | 0.37, 0.42 s | 0.12, 0.16 s | 81 → 14 | 51 → 0 | 0 |
| Opens How to (a new profile) | 8.01, 8.05 s | 6.70, 6.58 s | 0.64, 0.80 s | 0.75, 0.81 s | 394 → 394 | 21 → 21 | 1 |
| Clicks a tab not seen yet | 1.04, 1.25 s | 0.68, 0.59 s | 0.24, 0.55 s | 0.22, 0.24 s | 43 → 43 | 21 → 21 | 1 |
| Clicks the tab seen before | 0.08, 0.09 s | 0.09, 0.07 s | the same | the same | 2 → 2 | 21 → 21 | 1 |
| Goes home and opens How to again | 0.28, 0.26 s | 0.13, 0.18 s | 0.28, 0.26 s | 0.13, 0.18 s | 4 → 2 | 42 → 21 | 1 |
| The app's start after a fresh load | 0.06, 0.05 s | 0.07, 0 s | the same | the same | 0 → 0 | 0 → 0 | 0 |
| Opens How to after a fresh load | 3.07, 3.14 s | 1.10, 1.31 s | 0.81, 0.95 s | 0.68, 0.77 s | 132 → 86 | 131 → 21 | 1 |
| Clicks a tab (after a fresh load) | 1.85, 1.93 s | 1.48, 1.59 s | 0.21, 0.26 s | 0.18, 0.22 s | 101 → 101 | 21 → 21 | 1 |
| Opens Sales after a fresh load | 0.87, 0.84 s | 0.81, 0.80 s | 0.65, 0.64 s | 0.57, 0.64 s | 44 → 44 | 11 → 11 | 1 |
| Clicks a tab of Sales | 0.70, 0.57 s | 0.47, 0.74 s | 0.25, 0.31 s | 0.22, 0.25 s | 29 → 29 | 7 → 7 | 1 |
| Leaves How to alone | busy 1.56, 1.78 s of 5 s | 1.58, 1.59 s | | | | | |

**1,500 pixels high** (those cards in view at every start: main draws nine boards out of sight each time)

| What a person does | Frozen, main | Frozen, now | Longest, main | Longest, now | Passes | Tiles drawn | Boards now |
|---|---|---|---|---|---|---|---|
| The app's start, a new profile | 1.62, 1.30 s | 0.28, 0.27 s | 0.47, 0.38 s | 0.15, 0.15 s | 94 → 14 | 58 → 0 | 0 |
| Opens How to (a new profile) | 7.20, 6.27 s | 6.69, 5.39 s | 0.73, 0.76 s | 0.99, 0.91 s | 394 → 394 | 21 → 21 | 1 |
| Clicks a tab not seen yet | 1.23, 0.79 s | 0.83, 0.58 s | 0.47, 0.25 s | 0.26, 0.20 s | 43 → 43 | 21 → 21 | 1 |
| Goes home and opens How to again | 0.26, 0.20 s | 0.16, 0.14 s | 0.26, 0.20 s | 0.16, 0.14 s | 4 → 2 | 42 → 21 | 1 |
| The app's start after a fresh load | 1.86, 1.21 s | 0.43, 0.36 s | 0.53, 0.42 s | 0.17, 0.11 s | 94 → 14 | 58 → 0 | 0 |
| Opens How to after a fresh load | 2.11, 1.78 s | 2.10, 1.36 s | 1.00, 0.81 s | 1.14, 1.01 s | 81 → 81 | 21 → 21 | 1 |
| Clicks a tab (after a fresh load) | 2.06, 1.93 s | 2.13, 1.49 s | 0.25, 0.21 s | 0.30, 0.30 s | 101 → 101 | 21 → 21 | 1 |
| The app's start after a fresh load, before Sales | 1.42, 1.12 s | 0.32, 0.09 s | 0.44, 0.42 s | 0.13, 0.09 s | 94 → 14 | 58 → 0 | 0 |
| Opens Sales after a fresh load | 0.66, 0.49 s | 0.76, 0.71 s | 0.58, 0.40 s | 0.67, 0.63 s | 37 → 46 | 22 → 11 | 1 |
| Clicks a tab of Sales | 0.81, 0.47 s | 0.79, 0.74 s | 0.36, 0.28 s | 0.35, 0.29 s | 29 → 29 | 7 → 7 | 1 |

What the numbers say, and what they do not:
- **After a fresh load** How to is drawn once (five times before): 131 tiles to 21, about 1.9 s less frozen. Alerts read from figures rise from
  18 to 22: four that were drawn out of sight before.
- **Opened again from the home**: one draw for two, half the time.
- **The app's start with the presentation's card in view**: about 1.1 to 1.4 s less; nothing is drawn out of sight.
- **Paid later, and seen**: with that card in view, a dashboard opened next had its first tiles' sums and the drawing itself warmed up by the
  drawing out of sight. Now its first opening pays that: Sales 46 passes for 37 (the start 80 fewer), and the longest stretch of an
  opening there is 0.1 to 0.25 s longer than main's (How to 0.9 to 1.1 s for 0.7 to 1.0 s, Sales 0.6 to 0.7 s for 0.4 to 0.6 s). The start and the opening together are
  shorter by about a second. Where nothing was drawn before the opening (900, after a fresh load), the longest stretch is no longer than before.
- **Not reached**: "No freeze over 0.2 s". The opening's own task is 0.6 to 1.1 s in these runs (the first drawing of the tiles in view):
  step 3.
- **A data source's page** (the example's Suppliers, 18,153 rows, and Sales, 93,781; `gridOrder`, the rows put in order, once a draw):

| Opened | Drawn, main | Drawn, now |
|---|---|---|
| The first time in a visit | 1 | 1 |
| Again from the home | 2 | 1 |
| From another data source's page | 2 | 1 |


## Calls made, for the owner to confirm
1. **A dashboard made ready for a figure still has its alerts read** (from figures, in short pieces, after the page that shows), so the bell
   and the home's tiles say what they said when its board was drawn out of sight. The other way: leave them until the dashboard is opened,
   which would save four readings as How to opens after a fresh load.
2. **The Story window and presenting ask the dashboard that shows.** All dashboards from files share one place in the page, and the one whose
   engine was made last answered for all: on main, after a fresh load, "Tell it as a story" on Executive overview and on Marketing finds no
   story and presenting them does not find their board. This step makes engines in another order, so the fault would have moved to other
   dashboards (Sales); it is mended at its cause: a dashboard lends these as it draws its board.
3. **On the home a chart of a dashboard on a card fills in its place** once its rows are in, where the home was drawn again.
4. **The order of the pages in the bell's list** stays as kept. On main, Service moved to the end of the pages in red for the visit, because
   its board drawn out of sight took its alert away for a moment. The alerts themselves are the same.
5. **The built-in pages are left as they were (for the owner to decide).** Chargeback, Projects and People (the test company, a company that
   lists its pages; the app people open has none) are still mounted with their board when a figure of theirs is asked elsewhere, their
   tiles near the screen drawn out of sight. One rule there too was built and measured, and taken out again: the work only moves. The
   passes of `slide.addBlock` fall from 34 to 25 and those of `dash.open` rise from 30 to 39, 64 either way; `dash.open` would need three
   ceilings raised (`cube0` 35 and `sums` 35, both 39; `strKB` 1600, 2963). They held because the budget run drew Chargeback out of sight
   one step earlier. No ceiling was touched. The coordinator (22 December): recorded for the owner; if wanted, it is built with step 5,
   where the ceilings are set.

## Where the code is
- `templates/views/sheet.js`: `desc` (a page as the engine is handed it), `draw` (the page that shows), `ready`, `PORTAL.sheetWake`,
  `PORTAL.sheetAgain`; the `hashchange` listener deleted.
- `templates/views/lib/kpihost.js`: `page`'s `draw(first)`, `readyNow`, `setSaved`; `anew` handed to the engine; the pencil's registration and
  the handle of time left to the page that shows. Nothing of `PORTAL.sheet`'s formula cell or `o.widths`.
- `templates/views/lib/widgets/model.js`: `PORTAL.farWake` (the one way; `farEng` is it), `PORTAL.farCame`, `farNode`'s `told` and `came`,
  `alertsTell`. `widgets/heads.js`: `wake`, `farAgain`. `widgets/kpi.js`: `REMW`, `lent`, `stepsLend`, `pageLend`. `widgets/reading.js`:
  `stdIn` and `ready` (lifted out of `board`), `names`, `came`, `ntLay`, `readDone`, the engine's `boards`, `came`
  and `attention`.
- `templates/views/home.js`: `fbFar` (the two places a card draws a chart of a dashboard).
- `templates/views/data.js` line 762 alone, agreed with the data build's coordinator: the listener keeps shutting the card and letting the
  typed cells go, and no longer calls `draw()`.
- `tools/perf/large.js`: the boards an act draws, and how many unseen. The walk's block "SP2: one draw a change" (`tools/check-served.js`,
  named in `tools/walk-app.json`).

## The checks
- **The build**: `python3 -m engine build` leaves `git status` clean after the commit of `site/`; `python3 tools/tokens.py --check` passes.
- **The pure rules** (all pass): `check-ledger`, `check-tabs`, `check-weather`, `check-remark`, `check-notice`, `check-core`,
  `check-register`, `check-cards`, `check-dsteps`, `check-dmove`, `check-chead`, `check-figures`, `check-headdraw`, `check-homeplan`,
  `check-sendto`; the data page's `check-sources`, `check-grid`.
- **Every figure as before** (the perf kit, `quick`): `columns-check.js` 10,868 answers and 990,664 numbers, none differs; `exact-list.js`
  484,464 numbers, no cent differs, `plain` 0; `joined-check.js` 100 compared, none differs; `late-check.js` 136 compared, none differs.
- **Main against this branch**, both builds side by side in one browser (a script of the session, not kept): the example's twelve dashboards,
  every tab (36), once settled: the line of alerts (each pill and its order), its head, the weather and its light, the strip's steps, every
  tile's words, classes and step, the notices, the bells, every borrowed tile's words (11), the page's head, the shell's kept list, the
  alerts at the start: 307,077 characters, none differs; once with a true reload before each dashboard, once from one to the next. The kept
  list is compared by page, not by the order its pages stand in ("Calls made", 4).
- **The budgets** (`budget.js`, 50 steps, main against this branch, count by count): `data.copy` puts its rows in order once for twice
  (`gridOrder` 2 to 1, `gridCol` 10 to 5: the page's one draw); no other count moved. Over their ceilings: `dash.addBlock` (`cube0` and
  `sums` 18 over 16) alone, as on main: this step does not change it (it adds a block on the editing screen of a dashboard that borrows
  nothing). `data.page` and `data.pageAgain` pass. No ceiling was changed.
- **The step's own walk block** "SP2: one draw a change": 12 checks, all pass on `.test/index.html` and on `site/index.html` (named in
  `tools/walk-app.json`). On main's built pages eight of them fail on the app's page and nine on the test page: it fails without the change.
- **Its neighbours** on `.test/index.html`, each alone, all pass, none changed: SP1's block; the weather (F32); 441; the story finds itself
  (SC-G); the notices (FR-N); Steps on a dashboard (U6); A dashboard's steps are the slide's steps; One drawer and one player; Tell it as a
  story; The looks' row (OL-3d); 440; A dashboard downloaded as HTML (U11); A downloaded dashboard plays like the app (DF1); A dashboard in
  the slide's editing screen (U1); DA5b's block; the data page's DA3a and DA4i; A dashboard presented (DP1); FR-B; FR-G; FR-O; Before and
  after the step; Controllers with the what-if cockpit; AF-D; CS1's chip; Y1; F31; U15; N11: on the final code. And every other block that
  names a figure of another dashboard, the home's cards among them (R18, S14, N14, U2, U3b, U5, U9, D5, L4, L5, OF1, OL-3c, OL-SD, AM1,
  AF-E1, TH1, Y-B, AF-G2, PF1, FR-I, FR-J, LB-I, FX6, DA1b, DA3b3, DA3p2b, observation 451 ...), before the last two changes (who lends
  the show, "Calls made" 2; the built-in pages left as they were).
- **On `site/index.html`**: SP1, DA5b, the example every browser gets, One single logic for every tile, Charts on slides, Copy to and Show
  on, A dashboard only reads, Link by header, The columns' acts, Edit the figures and seven more: pass.
- **Failing on main alike, not this step's** (run on both): Older sources (DM3, two checks), The mock compared (S18, one), Your data sources
  (U17, one), Spotlight while presenting (Y3, one). The walk's long middle after "Under the pointer" (HT8) cannot be cut as one block (it did
  not end within nine minutes); its one part that names a borrowed chart, "Slides on the canvas" (S10a), run alone: 14 checks, pass.
- **The whole unit suite**, once: 668 tests, 1 failure (`tests.test_budgets`: `dash.addBlock`, `cube0` and `sums` 18 over 16, known on main), 1 skipped;
  `tests.test_split` passed.
- **Screens looked at** (not kept): the home with the presentation's and the two small dashboards' cards in view; Executive overview and How
  to after a fresh load, the first moment and settled; in light, in dark and at 390: ten pictures, no page error.

## Found, not this step's
- **Charts of other pages put on a dashboard by the assistant share one id**: `asCheck` hands `foreign` no id, and
  `/^[\w-]{1,40}$/.test(String(undefined))` lets the word "undefined" through (`templates/views/lib/widgets/heads.js`, `foreign`), so of two
  put on one dashboard only the first is there after a reload. Seen while the walk's block was written; it gives its tiles ids of their own.
- The walk's blocks that fail on main alike: see "The checks".

## Not done
- **A slide** whose charts come from several dashboards still draws itself whole when each one's rows arrive (`views/lib/slide.js`, `again`,
  40 ms gathered): not this step's file, and its filter bar, steps and notices are laid from the whole. The dashboards it asks are made
  ready without a board, as for a tile.
- **A built-in page** is still mounted with its board ("Calls made", 5); a block of Ops KPIs draws none, as a dashboard from a file.
- The columns' way, answers kept between visits, animations, the measured case: steps 3 to 5.
- The published link, a phone and the owner's computer were not measured. No Help entry: the step adds nothing a person does.

## What it means for the next steps
- **Step 3 (the columns' way, answers kept between visits)**: what is left of an opening is passes over the rows: 86 of How to's after a fresh
  load, 14 at the app's start (a presentation's five live figures and four dashboards' alerts). A page made ready asks through the same
  book, so an answer kept between visits serves a borrowed figure without its rows being read at all: `farWake` still reads them first
  (`P.load`), which is the next thing to spare. `ready` copies the lines as `K.show` does (`B.every`), as before.
- **Step 4 (animations)**: untouched.
- **Step 5 (the measured case)**: the counts to hold are there: `boards()` an opening (1), of the dashboards that do not show (0), `drawn()`
  (the tab's tiles and those that waited for rows), `cube0`.
