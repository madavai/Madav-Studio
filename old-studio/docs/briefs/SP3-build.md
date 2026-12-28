# SP3, the build record: the columns' way for every data source; a file's answers kept between visits (observation 476, the third of its five steps)

Section 17, part 11. Branch `claude/s17-SP3`, 23 December 2026, decisions 5640 to 5649 (`docs/adr/5640-the-columns-way-and-answers-kept.md`).
The rule in full: `docs/reference/pages.md`, "The columns' way for every data source; a file's answers kept between visits"; in
short `.claude/rules/pages.md`. The analysis it builds: `docs/briefs/OB476-analysis.md` (part 4, row 3; causes 4 and 6). It holds for every
data source and every dashboard, never for How to alone.

## What a person sees
- **Nothing but the speed.** No figure, alert, weather, notice or story line differs: compared on the example's twelve dashboards, every tab,
  on a first visit and in a browser opened again (below, "The checks").
- **A dashboard made from a file opens sooner**, a tab too: its sums run down columns, as the built-in pages' always did.
- **On a later visit** (the page loaded afresh, the browser opened again) its figures stand without its rows being added up again: they are
  read from what this browser kept, as long as the lines are the very same. After a newer file, a row changed in the Data Factory, figures
  typed again, a column's kind changed, a column of one's own or a join added or taken away, they are worked out again: never a kept figure
  of other lines.
- **As a large dashboard opens**, the line "Reading its rows…" stands one task longer (its lines are taken in), then the page.
- **A new tile's marker ("✦ 3 ideas") comes into its head a moment after the tiles**, into a place kept for it, so nothing in the head
  moves; the head's Ideas icon stands at once and a press on it offers the ideas straight away (decision 5649, the coordinator's).
- **One thing can come a moment later**, on the very first visit of a browser only: the part of the bar's Needs attention count that comes
  from the data itself (lines that stand twice, a month missing, figures below zero). On the walk's dashboard the count read 2 as the tiles
  stood and 3 a moment later; on every later visit it stands at once. The list, when opened, is exact.

## Measured (the same way before and after)
`node tools/perf/large.js` (SP1's tool; it now says of each act how many passes ran down the columns and how many answers were read from
what was kept, and ends with the browser opened again: a new page in the same profile). The app as built (`site/`), the example as every
browser is given it, 1600 wide, the session's container (four cores). Main (`6bc2333`, the main this step started from) and this branch were
measured in turn, one after the other, twice at each height, with the same tool: the seconds of both runs are given; the counts were the
same in both. "Frozen" is the sum of the browser's stretches over 50 ms, "longest" the longest single one, "passes" the engine's passes over
the rows (`cube0`). Main counts neither the passes by columns nor the answers read from what was kept: both are 0 there (measured in a
private copy: 0 of its passes take the columns' way). The container was faster than on the days of SP1's and SP2's tables, so only the
columns beside each other are to be compared.

**900 pixels high**

| What a person does | Frozen, main | Frozen, now | Longest, main | Longest, now | Passes | By columns | Read from what was kept | Tiles drawn |
|---|---|---|---|---|---|---|---|---|
| The app's start, a new profile | 0.18, 0.20 s | 0.20, 0.18 s | 0.11, 0.10 s | 0.12, 0.09 s | 14 → 14 | 6 | 0 | 0 → 0 |
| Opens How to (a new profile) | 2.69, 3.25 s | 1.35, 1.19 s | 0.56, 0.53 s | 0.25, 0.25 s | 394 → 394 | 315 | 0 | 21 → 21 |
| Clicks a tab not seen yet | 0.21, 0.20 s | 0.07, 0.07 s | 0.15, 0.14 s | 0.07, 0.07 s | 43 → 43 | 35 | 0 | 21 → 21 |
| Clicks the tab seen before | 0.00, 0.05 s | 0.06, 0.00 s | 0.00, 0.05 s | 0.06, 0.00 s | 2 → 2 | 2 | 0 | 21 → 21 |
| Clicks the second tab again | 0.00, 0.00 s | 0.00, 0.00 s | 0.00, 0.00 s | 0.00, 0.00 s | 10 → 10 | 10 | 0 | 21 → 21 |
| Leaves How to alone | busy 0.88, 1.01 s of 5 s | 0.91, 0.81 s | | | | | | |
| Goes home and opens How to again | 0.09, 0.08 s | 0.15, 0.08 s | 0.09, 0.08 s | 0.10, 0.08 s | 2 → 2 | 2 | 0 | 21 → 21 |
| The app's start after a fresh load | 0.05, 0.00 s | 0.00, 0.00 s | 0.05, 0.00 s | 0.00, 0.00 s | 0 → 0 | 0 | 0 | 0 → 0 |
| Opens How to after a fresh load | 0.83, 0.85 s | 0.53, 0.37 s | 0.55, 0.51 s | 0.22, 0.20 s | 86 → 4 | 4 | 82 | 21 → 21 |
| Clicks a tab (after a fresh load) | 0.87, 0.53 s | 0.12, 0.13 s | 0.14, 0.14 s | 0.12, 0.13 s | 101 → 43 | 35 | 58 | 21 → 21 |
| The app's start after a fresh load, before Sales | 0.00, 0.00 s | 0.00, 0.00 s | 0.00, 0.00 s | 0.00, 0.00 s | 0 → 0 | 0 | 0 | 0 → 0 |
| Opens Sales after a fresh load | 0.47, 0.41 s | 0.27, 0.20 s | 0.47, 0.36 s | 0.11, 0.12 s | 44 → 2 | 2 | 42 | 11 → 11 |
| Clicks a tab of Sales | 0.33, 0.25 s | 0.17, 0.20 s | 0.17, 0.16 s | 0.12, 0.12 s | 29 → 29 | 25 | 0 | 7 → 7 |
| Clicks its first tab again | 0.00, 0.00 s | 0.00, 0.00 s | 0.00, 0.00 s | 0.00, 0.00 s | 2 → 2 | 2 | 0 | 11 → 11 |
| The app's start, the browser opened again | 0.00, 0.06 s | 0.06, 0.07 s | 0.00, 0.06 s | 0.06, 0.07 s | 0 → 0 | 0 | 0 | 0 → 0 |
| Opens How to, the browser opened again | 0.85, 0.78 s | 0.52, 0.44 s | 0.55, 0.52 s | 0.28, 0.27 s | 86 → 4 | 4 | 82 | 21 → 21 |
| Clicks a tab (the browser opened again) | 0.75, 0.60 s | 0.14, 0.11 s | 0.17, 0.14 s | 0.14, 0.11 s | 101 → 43 | 35 | 58 | 21 → 21 |
| Clicks a third tab (the browser opened again) | 0.47, 0.35 s | 0.10, 0.09 s | 0.16, 0.12 s | 0.10, 0.09 s | 73 → 37 | 33 | 36 | 17 → 17 |

**1,500 pixels high**

| What a person does | Frozen, main | Frozen, now | Longest, main | Longest, now | Passes | By columns | Read from what was kept | Tiles drawn |
|---|---|---|---|---|---|---|---|---|
| The app's start, a new profile | 0.18, 0.17 s | 0.20, 0.20 s | 0.10, 0.09 s | 0.11, 0.11 s | 14 → 14 | 6 | 0 | 0 → 0 |
| Opens How to (a new profile) | 2.93, 3.08 s | 1.53, 1.41 s | 0.61, 0.66 s | 0.43, 0.37 s | 394 → 394 | 315 | 0 | 21 → 21 |
| Clicks a tab not seen yet | 0.24, 0.23 s | 0.09, 0.10 s | 0.17, 0.17 s | 0.09, 0.10 s | 43 → 43 | 35 | 0 | 21 → 21 |
| Clicks the tab seen before | 0.07, 0.07 s | 0.07, 0.07 s | 0.07, 0.07 s | 0.07, 0.07 s | 2 → 2 | 2 | 0 | 21 → 21 |
| Clicks the second tab again | 0.00, 0.00 s | 0.00, 0.00 s | 0.00, 0.00 s | 0.00, 0.00 s | 10 → 10 | 10 | 0 | 21 → 21 |
| Leaves How to alone | busy 1.00, 0.88 s of 5 s | 1.04, 0.96 s | | | | | | |
| Goes home and opens How to again | 0.08, 0.11 s | 0.08, 0.10 s | 0.08, 0.11 s | 0.08, 0.10 s | 2 → 2 | 2 | 0 | 21 → 21 |
| The app's start after a fresh load | 0.07, 0.07 s | 0.09, 0.23 s | 0.07, 0.07 s | 0.09, 0.12 s | 14 → 1 | 1 | 13 | 0 → 0 |
| Opens How to after a fresh load | 1.09, 0.97 s | 0.39, 0.45 s | 0.67, 0.56 s | 0.30, 0.35 s | 81 → 4 | 4 | 77 | 21 → 21 |
| Clicks a tab (after a fresh load) | 0.82, 0.59 s | 0.12, 0.12 s | 0.19, 0.16 s | 0.12, 0.12 s | 101 → 43 | 35 | 58 | 21 → 21 |
| The app's start after a fresh load, before Sales | 0.08, 0.07 s | 0.08, 0.09 s | 0.08, 0.07 s | 0.08, 0.09 s | 14 → 1 | 1 | 13 | 0 → 0 |
| Opens Sales after a fresh load | 0.46, 0.44 s | 0.16, 0.16 s | 0.41, 0.37 s | 0.16, 0.16 s | 46 → 2 | 2 | 44 | 11 → 11 |
| Clicks a tab of Sales | 0.42, 0.39 s | 0.22, 0.15 s | 0.24, 0.21 s | 0.16, 0.15 s | 29 → 29 | 25 | 0 | 7 → 7 |
| Clicks its first tab again | 0.00, 0.05 s | 0.00, 0.00 s | 0.00, 0.05 s | 0.00, 0.00 s | 2 → 2 | 2 | 0 | 11 → 11 |
| The app's start, the browser opened again | 0.17, 0.17 s | 0.15, 0.17 s | 0.09, 0.09 s | 0.10, 0.10 s | 14 → 1 | 1 | 13 | 0 → 0 |
| Opens How to, the browser opened again | 0.83, 0.99 s | 0.38, 0.48 s | 0.58, 0.72 s | 0.29, 0.32 s | 81 → 4 | 4 | 77 | 21 → 21 |
| Clicks a tab (the browser opened again) | 0.60, 0.77 s | 0.14, 0.18 s | 0.16, 0.18 s | 0.14, 0.12 s | 101 → 43 | 35 | 58 | 21 → 21 |
| Clicks a third tab (the browser opened again) | 0.42, 0.50 s | 0.09, 0.14 s | 0.15, 0.17 s | 0.09, 0.09 s | 73 → 37 | 33 | 36 | 17 → 17 |

What the numbers say, and what they do not:
- **A later visit** (the page loaded afresh, or the browser opened again): How to opens with 4 passes over its rows for 86 (81 at 1,500),
  and 77 to 82 answers read from what was kept; frozen 0.37 to 0.53 s for 0.78 to 1.09 s; the longest single task 0.20 to 0.35 s for
  0.51 to 0.72 s. A tab's first click: 43 passes for 101 and one task of 0.11 to 0.14 s where there were seven to twelve stretches
  (0.53 to 0.87 s). Sales: 2 passes for 44 to 46, its longest task 0.11 to 0.16 s for 0.36 to 0.47 s.
- **The very first opening in a new browser**: 315 of How to's 394 passes run down the columns; frozen 1.19 to 1.53 s for 2.69 to 3.25 s, in
  16 to 18 short pieces for 26 to 35; the longest 0.25 s for 0.53 to 0.56 s at 900 (0.37 to 0.43 s for 0.61 to 0.66 s at 1,500).
- **The app's start with the presentation's card in view** (1,500 high): 1 pass for 14 on a later visit.
- **The passes that do not take the columns' way** (79 of the 394): a measure divided by another, a formula of two measures and an
  average. The columns' way holds a plain column's sum today, on the built-in pages too; these are counted line by line as before.
- **At rest**: unchanged (step 4).

### Then: a tile's ranked list of ideas worked out after the tiles show (decision 5649)
The tables above are the step as first built. The coordinator then decided the finding below it ("the ideas' marker in a tile's head ...
BUILD it"). Measured the same way, this branch before that change (`0146775`, main `50f37b0` merged in: EN2, EN9, the data build's DC1,
TE1b, TE1a2) and with it, in turn, twice at each height; How to's three openings, the other rows did not move beyond the runs' own spread:

| What a person does | Height | Frozen, before | Frozen, now | Longest, before | Longest, now | Passes |
|---|---|---|---|---|---|---|
| Opens How to (a new profile) | 900 | 1.37, 1.34 s | 2.10, 1.40 s | 0.26, 0.29 s | 0.21, 0.16 s | 394 |
| Opens How to after a fresh load | 900 | 0.42, 0.39 s | 0.29, 0.29 s | 0.23, 0.22 s | 0.12, 0.11 s | 4 |
| Opens How to, the browser opened again | 900 | 0.48, 0.59 s | 0.34, 0.28 s | 0.29, 0.29 s | 0.14, 0.13 s | 4 |
| Opens How to (a new profile) | 1,500 | 1.52, 1.74 s | 1.57, 1.37 s | 0.51, 0.54 s | 0.25, 0.22 s | 394 |
| Opens How to after a fresh load | 1,500 | 0.42, 0.36 s | 0.48, 0.32 s | 0.32, 0.27 s | 0.24, 0.21 s | 4 |
| Opens How to, the browser opened again | 1,500 | 0.47, 0.45 s | 0.34, 0.34 s | 0.36, 0.34 s | 0.20, 0.20 s | 4 |

The lists themselves are still worked out (21 of them, about 10 ms each): after the readings, one or two a task, none a stretch of its
own over 50 ms. One run's frozen time at 900 reads 2.10 s where the other reads 1.40 s (19 stretches for 18, the longest 0.21 s): the
container's spread, not a longer task. A tab's click and Sales read as before or a little shorter (a tab not seen yet: 0.05 to 0.07 s).

## The owner's ceiling, "No freeze over 0.2 s", said plainly
The longest single task of each case, both runs, in this container, with the ideas' lists worked out after the tiles (in brackets: main
before this step, from the first tables):

| What a person does | 900 high | 1,500 high | The ceiling |
|---|---|---|---|
| Opens How to after a fresh load of the page (a later visit) | 0.12, 0.11 s (0.55, 0.51 s) | 0.24, 0.21 s (0.67, 0.56 s) | reached at 900; at it or just over at 1,500 |
| Opens How to in a browser opened again | 0.14, 0.13 s (0.55, 0.52 s) | 0.20, 0.20 s (0.58, 0.72 s) | reached at 900; at it at 1,500 |
| Opens How to for the very first time in a new browser | 0.21, 0.16 s (0.56, 0.53 s) | 0.25, 0.22 s (0.61, 0.66 s) | at it at 900; just over at 1,500 |
| Opens How to again from the home, in the same visit | 0.10, 0.10 s (0.09, 0.08 s) | 0.07, 0.10 s | reached |
| A tab's first click | 0.07, 0.00 s (0.15, 0.14 s) | 0.05, 0.06 s (0.17 s) | reached |
| A tab's first click on a later visit | 0.08 to 0.09 s (0.14 to 0.17 s) | 0.09 to 0.15 s (0.16 to 0.19 s) | reached |
| A tab seen before | 0.05 s | 0.06 to 0.09 s | reached |
| Opens Sales (38 tiles, four tabs) on a later visit | 0.12, 0.10 s (0.47, 0.36 s) | 0.13, 0.08 s (0.41, 0.37 s) | reached |

**So the ceiling is reached for every tab click and every opening at 900 high but the very first opening in a new browser, which stands
at it (0.16 to 0.21 s); at 1,500 high, with all 21 tiles of How to's first tab in view, How to's own first opening of a visit stands at
the ceiling or just over it (0.20 to 0.25 s, for 0.56 to 0.72 s on main).** What is left in that one task is the drawing of the tiles in
view itself: measured in a private copy with the functions' names kept (1,500 high), about 0.13 s for the 21 charts and their heads, what
a tile's sentence needs of its ideas (about 1 ms a tile), then the layout. No sums (4 passes), no reading of the data for the bar's
count, no ranked list of ideas. Drawing fewer tiles in the first task is SP1's rule (only what shows is drawn); making a chart's drawing
itself shorter is no rule of this series yet. These are seconds of this container: the owner's computer and a phone were not measured.

## How large the kept answers are, and the one rule
- **The rule is the built-in pages' as it was** (`PORTAL.keptAnswers`, `templates/shell/views.js`): one record a data source in the
  browser's database `portal.answers`, the first 300 answers made, none of more than 6,000 cells, replaced when the lines' name is another;
  when the browser's store is full the writing fails quietly and nothing is kept, as before. No second rule. One thing was added: the record
  of a page that is no longer among this browser's pages is let go once a visit (a built-in block's record is replaced by its next name; a
  removed page's would have stayed for good).
- **How to**: its 300 answers are **1.0 MB** as text (1,035 KB). A dashboard of 10 to 40 tiles keeps 5 to 150 answers (Sales 13 KB after its
  opening; the walk's dashboard of four charts 46 answers).
- **What 300 means for How to**: its opening and its twelve tabs together ask 703 passes on a first visit. With the first 300 kept, a later
  visit asks 4 of the opening's 86 again, and 374 of the 703 over the whole walk of the tabs, each a short pass down the columns (no tab's
  task over 0.14 s). To ask nothing again anywhere the rule's number would be about 800 for every record (about 2.7 MB for How to).

## Calls made, for the owner to confirm
1. **The first 300 answers a data source are kept, the built-in pages' rule unchanged** (above): the opening of a large dashboard is kept
   whole, its later tabs are not. The other way: about 800, for every record alike. The coordinator records it for the owner with step 5,
   where the ceilings are set.
2. **What a file's lines are named by**: the store's mark of the writing of its rows together with a print of everything of its head the
   lines are made from (its columns, which are added up and averaged, its month, the kinds chosen, the reader's own columns, its renames,
   its joins with the joined sources' marks, each grouping's names) and the app's code. A rename of a column, which changes no figure, gives
   another name too: the answers are worked out once more. Agreed with the data build's coordinator; one line was added in its
   `templates/ingest.js` (`mark`).
3. **A data source whose rows have no mark keeps nothing** (kept before step DA3p2d and never saved since; a save still being written):
   its figures are worked out at each visit, as before.
4. **A dashboard drawn from another data source keeps under its source's record**: every dashboard of one source shares its answers.
5. **The bar's count of what is off in the data comes a moment after the tiles on a first visit** ("Last reading, then refresh", as step
   SP1's alerts), and at once afterwards. The coordinator's call (not the owner's): kept, since it takes the opening's own task to the
   ceiling now; it falls away with Needs attention (below).
6. **"Reading its rows…" stands one task longer** as a dashboard opens whose rows were just read: its lines are taken in first, then it
   is drawn.
7. **A measure divided by another, or a formula, with a part joined from another page is asked every time** (never a kept sum), as a joined
   measure alone always was: what it is joined to can change while the lines stay. On main such a figure was kept for the visit.
8. **A small data source and one read for another page are named as they are first drawn**: a source read whole as the app starts (59 rows
   or fewer) and one whose rows were already read (its data page was opened first) work their sums out at the first drawing of a visit, as
   before; their answers are kept and serve what is asked after.
9. **A tile's ranked list of ideas is worked out after the tiles show** (decision 5649: the coordinator's, on this step's finding). How it
   was built, for the record: the Ideas icon stands at once wherever the tile may have ideas (nearly every chart has some) and is taken
   away a moment later from a tile that has none after all; a press on it before its list is there works the list out at that press. A
   new tile's marker has its place kept in the head, unseen, as wide as the marker of the top three ideas ("✦ 3 ideas"), and comes into
   it with the list; a tile with one idea has a marker one letter shorter, so its head moves by that letter then. No fade: animations are
   step 4's.

## What falls away with Needs attention (observations 477 and 478)
The owner decided, while this step was built, that Needs attention leaves the code with the cleanup. Of this step, with it: `qualSoft` and
`QSOON` (`widgets/reading.js`), `flagged(soft)` (`widgets/heads.js`), the soft `aboutN` (`widgets/kpi.js`: it asks `quality()` again) and the
book's `peek` with its checks (`widgets/ledger.js`, `tools/check-ledger.mjs` part 7; nothing else asks it), and the walk's two checks of the
bar's count in the block "SP3". `QBOOK` (About this data's findings asked through a book and kept between visits) may stay: About this data
itself stays. **A note for the cleanup's worker**: `templates/shell/bar.js` `paintEdit` asks `aboutN()` at every painting, in the app too,
where its icon shows only in a downloaded file; once `qualSoft` is gone that asking reads every line of the page inside the opening's task
again (0.2 s on How to) unless the cleanup stops it in the app. Nothing new was built for the alerts' readings.

## Where the code is
- `templates/views/lib/kpihost.js`: `PORTAL.kpiHost.block`: `FIG`, `B.row` (a line's plain columns), `colsum` on a measure, `B.all` (the list
  of every line, named), `show(records, sig)`; `PORTAL.kpiHost.page`: `filtText`, `lines` handed on. Nothing of `PORTAL.sheet`'s formula cell
  or `o.widths`.
- `templates/views/lib/widgets/lines.js`: `colsOf` (the list of every line: `D.rows`, else `bookData()`), `cubeCols` counted in `cube0`.
  `widgets/model.js`: `join` on `measure` and `formula`. `widgets/ledger.js`: the book's `peek`. `widgets/reading.js`: `QBOOK`, `qualSig`,
  `qualTwice`, `qualSoft`. `widgets/heads.js`: `flagged(soft)`. `widgets/kpi.js`: `aboutN`.
- The ideas' list after the tiles (decision 5649): `widgets/heads.js`: `quickTools` (asks `ideaOf(id, node, lite)`), `ideaMark(…, soon)`
  (the place kept), `ideaCome` (the list worked out, the marker put in its place); `widgets/reading.js`: `IDEAQ`, `ideaLater`, `readOn`,
  `readPiece` and `readGo` (the readings' one queue takes the ideas after the readings), `readings().ideas`. Counted `ideaList`.
- `templates/views/sheet.js`: `markOf`, `linesOf` (the rule of the name, written there), `ahead`, `after`, `draw` (the opening in two tasks),
  `PORTAL.sheetWake` (read ahead).
- `templates/shell/views.js`: `PORTAL.keptAnswers.lines`, `sweep`. Nothing else of the shell.
- **The data build's file, one line added, agreed with its coordinator**: `templates/ingest.js`, `mark: function (rows) { … }` right before
  `head:` (what `HELD` already knew of a list of rows: the mark of its writing). Nothing existing changed there. Only called elsewhere:
  `PORTAL.sources.derive`, `PORTAL.sources.PART`, `PORTAL.shell.pages.data`, `state`, `load`.
- `tools/perf/large.js`, `tools/perf/joined-check.js`, `tools/perf/budgets.json` (`file.filter` `called` lowered), `tools/check-ledger.mjs`
  (part 7); the walk's block "SP3: the columns' way and answers kept" (`tools/check-served.js`, named in `tools/walk-app.json`).

## The checks
- **The build**: `python3 -m engine build` leaves `git status` clean after the commit of `site/`; `python3 tools/tokens.py --check` passes.
- **The pure rules** (all pass): `check-ledger` (four new checks of the book's `peek`), `check-tabs`, `check-weather`, `check-remark`,
  `check-notice`, `check-core`, `check-register`, `check-cards`, `check-sources`, `check-store`, `check-workspace`, `check-dsteps`, `check-dmove`,
  `check-chead`, `check-figures`, `check-headdraw`, `check-homeplan`, `check-sendto`, `check-grid`, `check-profile`, `check-datarules`; after main
  was merged also `check-said`.
- **Every figure as before** (the perf kit, once in full on the final code, and `quick`): `columns-check.js all` 66,196 answers and 2,587,312
  numbers, none differs (`quick` 10,868 and 990,664); `exact-list.js` 484,464 numbers, no cent differs, `plain` 0; `joined-check.js`, which now
  switches the columns' way off with the book and the lists in its second visit, so a file's dashboard and the four blocks of Ops KPIs are
  compared down the columns against line by line, 198 compared, none differs (`quick` 100); `late-check.js` 201 compared, none differs
  (`quick` 136).
- **Every sum of the example** (a script of the session, not kept): the example's twelve dashboards, every tile's sums asked the new way
  (the columns and the book) and the old way (line by line, nothing kept), by `Object.is`, under no filter, two members of each of six
  groupings, two months, a run of months and two groupings at once, with nothing kept apart and with the largest kept apart: 9,186 answers
  and 451,958 numbers, none differs; and once more in a browser opened again, where answers come from what was kept: none differs.
- **Main against this branch**, both builds served side by side (a script of the session, not kept), the example's twelve dashboards, every
  tab (36), each read once settled (no tile left for later, no reading waiting, quiet for 1.5 s), on a first visit and once more in a
  browser opened again: every tile's words and classes, the count of tiles, the bands over the tiles (the line of KPIs out of range with
  each pill in its order, the weather, the strip's steps), the page's line of filters, its title and tabs, the bell's count and the shell's
  list of alerts: 72 tabs read, 656 tiles, 401,622 characters, none differs. On each side the first visit reads as the browser opened again.
- **The budgets** (`budget.js`, 50 steps, main against this branch, count by count, twice on the branch): `file.filter` `called` 597,118 ->
  256,604 both times (a filter on a file's dashboard: its 35 passes run down the columns), its ceiling lowered from 700,000 to 310,000; no
  other count moved. Over its ceiling: `dash.addBlock` alone (`cube0` and `sums` 18 over 16), as on main: this step does not change that
  count (the step adds a block on a built-in page's dashboard, whose sums ran down the columns already). No ceiling of counts was raised.
- **The step's own walk block** "SP3: the columns' way and answers kept": 15 checks, all pass on `.test/index.html` and on `site/index.html`
  (named in `tools/walk-app.json`): every pass by columns; every sum the same as line by line; opened again, no pass and the figures as before;
  a kept answer equal to the one worked out afresh; a row changed, another name, asked again, the new figure; kept in its turn; a column
  added, a join made and a kind changed each write the head alone, keep the rows' mark and give another name; a newer file another mark;
  the bar's count a moment after the tiles on a first visit and at once on a later one; no ranked list of ideas worked out as the first
  tile stands, each a moment later; the Ideas icons and the markers of a dashboard just made as in a visit asked whole; each marker's
  place kept, every head standing as with the marker there from the first frame; the first Ideas icon pressed in the very first frame
  offers three ideas and works out one list. Run on main's built page (before the later checks were written), six of its first nine
  checks fail; with the list asked in the drawing's task again (one line put back for the test) the checks of the ideas fail: it fails
  without the change.
- **Its neighbours** on `.test/index.html`, each run alone, on the final code: 98 blocks, 1,172 checks pass, 2 fail, both known on main and
  not this step's ("Spotlight while presenting", Y3; "RN1", its check RN1c). Among them SP1's block 13 and SP2's 12; the weather (F32) 6; 441
  8; the story finds itself (SC-G) 6; the notices (FR-N) 7; Steps on a dashboard (U6) 14; A dashboard's steps are the slide's steps 17; One
  drawer and one player 10; Tell it as a story 5; The looks' row (OL-3d) 20; 440 8; A dashboard downloaded as HTML (U11) 11; A downloaded
  dashboard plays like the app (DF1) 19; A dashboard in the slide's editing screen (U1) 21; DA5b 11, DA3a 19, DA4i 21, DH1 13; A dashboard
  presented (DP1) 8; FR-B, FR-G, FR-O; and every block that makes a dashboard from a file, changes a data source's row, replaces its file,
  reads the bell's count or names the kept answers (76 more: Bring your figures, A source watches a folder, Your data sources, Wrong figures
  on a dashboard, Downloads that break, One single logic for every tile, the data build's DA3c1 to DA5a, DA3p2c "No reload after a save",
  DA4c1, the small mends of volume ...). No neighbour's check was changed.
- **The walk's long first stretches** on `.test/index.html`, on the final code with main merged: from its start to "a downloaded HTML
  presentation" 211 checks, and from there to "Under the pointer" 101 checks (About this data, the filters, the bell's count, Needs
  attention, a data set changed in place among them): all pass. Not run: the stretch after "Under the pointer" (HT8), which cannot be cut
  as one block (step SP2's record).
- **On `site/index.html`** (the app's short list): 28 blocks, 301 checks, all pass (SP1, SP2, SP3, EN4, Bring your figures, A source
  watches a folder, Choose from my drive, Charts on slides, Copy to and Show on, One single logic for every tile, A dashboard only reads,
  Link by header, The columns' acts, Edit the figures, FX6 and more).
- **After main was merged again** (EN4, EN9, DH2): SP3 11, SP1 13, SP2 12 and EN9's block 41 on `.test/index.html`, all pass; the walk's
  block headers counted against both sides at each merge (353 and 353 gave 354; 354 and 355 gave 356).
- **After main was merged a third time** (`50f37b0`: EN2, the data build's DC1, TE1b, TE1a2) **and the ideas' list was built**
  (decision 5649): the walk's block headers 357 and 356 gave 358; `tests.test_rules` and `tests.test_split` pass (the ceiling 6,600 came
  with main). On `.test/index.html`, each block alone: SP3 15, SP1 13, SP2 12, EN2 38, EN9 41, and every block that reads a tile's ideas,
  its marker or its head's icons: Ideas offered without annoying 32, One tile and its controls 14, AF-G 9, The design options of every
  living block 23, One single logic for every tile 10, One right-pane builder 13, Living blocks on dashboards 20, Abilities across every
  living block 12, Looks, On click and the slide's shapes on a dashboard 22: 274 checks, all pass, none changed. On `site/index.html`:
  SP3 15, SP1 13, SP2 12, EN2 38, One single logic for every tile 10: all pass. The pure rules again: `check-ledger`, `check-ideas`,
  `check-chead`, `check-headdraw`, `check-core`, `check-register`, `check-cards`, `check-tabs`, `check-weather`, `check-remark`,
  `check-notice`, `check-help`, `check-inplace`, `check-bringin`, and `tokens.py --check`: all pass. The four exact checks again, `quick`:
  `columns-check` 10,868 answers and 990,664 numbers, `exact-list` no cent, `joined-check` 100, `late-check` 136 (a tile drawn at once
  against late, the ideas' lists among what comes late): none differs. The budgets again (`budget.js`, 51 steps
  with the data build's `data.card`): over its ceiling `dash.addBlock` alone (`cube0` and `sums` 18 over 16), as on main; `file.filter`
  `called` 256,603; against this branch's run before that merge only `called` and `strKB` moved (by under 3%, but `slide.addTable`
  125,699 to 114,733 and `dash.unfilter` 125 to 133), no count of work (`cube0`, `sums`, `tileDraw`, `kpi0`, `drawPart`) moved.
- **The whole unit suite**, once, on the code as first built with main merged: 676 tests, 2 failures, 1 skipped: `tests.test_budgets` (`dash.addBlock`,
  `cube0` and `sums` 18 over 16, known on main) and `tests.test_split` `test_the_page_under_its_budgets` (below).
- **After main was merged a fourth time** (`3958007`: EN6, the data build's DC2, TE1c, DH3): the walk's block headers 360 and 358 gave
  361. On `.test/index.html`, each block alone: SP3 15, SP1 13, SP2 12, EN6 25, Ideas offered without annoying 32, One tile and its
  controls 14, One single logic for every tile 10; on `site/index.html` SP3 15, SP1 13, SP2 12: all pass. The four exact checks `quick`:
  none differs (10,868 answers and 990,664 numbers; no cent; 100; 136). `tests.test_rules`, `tests.test_split` (the size among them) and
  `tests.test_core_engine`: 54 tests pass. `tokens.py --check` passes.
- **After main was merged a fifth time** (`4917059`: EN5, EN10, EN11, the data build's DK1), rehearsed first on a branch thrown away
  (EN10's head): conflicts in the decisions' index, the walk's list, the walk (both blocks kept side by side; headers 364 and 361 gave
  365) and the built site alone; no template conflicted. On `.test/index.html`, each block alone: SP3 15, SP1 13, SP2 12, Ideas offered
  without annoying 32, One tile and its controls 14, EN5 56, EN11 19 (and, on the rehearsal, EN10 60); on `site/index.html` SP3 15, SP1
  13, SP2 12: all pass. The four exact checks `quick`: none differs. `tests.test_rules`, `test_core_engine`, `test_split`, `test_adr`:
  61 tests pass. `tokens.py --check` passes.
- **After main was merged a sixth time** (`ccbe0fc`: the data build's WL1, what the first screen never uses comes after it; the
  ceiling before the app is 6,430 KB now, lowered by that step): conflicts in the built site alone (main's taken, rebuilt); headers 364
  and 365 gave 365. `tools/check-late.mjs` passes (this step asks nothing that now stands after the shell); `tests.test_rules`,
  `test_core_engine`, `test_split` (the size under the new ceiling), `test_adr`: 64 tests pass; `tokens.py --check` passes. On
  `.test/index.html`: SP3 15, SP1 13, SP2 12, Ideas offered without annoying 32; on `site/index.html`: SP3 15, SP1 13, SP2 12: all pass.
- **The whole unit suite once more**, before the fourth merge, on the final code (main `50f37b0` merged, the ideas' list built): 682 tests, 2 failures, 1 skipped:
  `tests.test_budgets` (`dash.addBlock`, known on main) and `tests.test_split` `test_the_page_served_in_a_browser`, whose browser check
  (`tools/check-split.mjs`, unchanged by this step) found its page loaded anew under it once (`PORTAL.shell` not there at its download);
  run alone three times it passes three times, and it passed in the suite before. The size ceiling passes (above).
- **Screens looked at** (not kept): How to opening in a new browser, after a fresh load and in a browser opened again, each at the first
  moment ("Reading its rows…"), as its first tile stands and settled, in light, in dark and at 390: 27 pictures, no page error. On a later
  visit the line of KPIs out of range, the weather and the bar's count stand as the first tile stands. For the ideas' list: How to said to be
  just made (so every tile is new), as its first tiles stand (the machine slowed six times, so the moment can be seen) and settled, in a new
  browser and after a fresh load, in light, in dark and at 390: 12 pictures, no page error; as the tiles stand each head shows its icons
  where they stay and an empty place where the marker comes (20 icons, 20 places, no list yet; 21 markers and 21 lists settled).

## The page's size before the app, a ceiling this step meets
`tests/test_split.py` holds what must arrive before the app's first screen under `page.beforeAppKB` of `tools/perf/budgets.json`. As first
built the step measured 6,532.28 KB against a ceiling of 6,530 (main then 6,528.52 KB; the step's code 3.76 KB, comments shrunk away:
`view-lib-explore` 1.78, `view-sheet` 1.36, `shell-app` 0.64, `shell-ingest` 0.08). The step raised nothing and cut nothing: it asked. The
owner allowed 6,600 KB that day for the data build's steps DC1 and TE1b, and that line came with main. Measured the same way now: main
(`50f37b0`) 6,539.46 KB, this branch 6,544.04 KB (the step 3.77 KB, the ideas' list after the tiles 0.81 KB), 56 KB under the ceiling.

## Found, not this step's
- **Each tile drawn worked out its ranked list of ideas in the drawing's own task** (`quickTools` -> `ideaOf`, `widgets/heads.js`;
  `PORTAL.ideas.forThing`): about 10 ms a tile, about 0.2 s of How to's opening at 1,500 high. Found by this step, decided by the
  coordinator and built in it (decision 5649, above).
- **A narrow tile's head is fitted a moment after the tile is drawn**: on a dashboard just made, the heads of the three narrowest of
  eleven tiles moved 16 to 49 pixels to the right between the first frame and the settled page, the same with every marker there from
  the first frame as with its place kept, so it is not this step's; and in such a head the three dots are cut at the right edge while
  the marker stands (seen on How to at three tiles a row). Both on main too.
- **`PORTAL.sources.derive` gives a new list of rows at every call** for a data source with a column of its own (the example's Production and
  Suppliers): such a dashboard makes its lines again at each opening in a visit. Its sums are now read from what was kept; the copy itself
  stays. On the data build's list.
- **`templates/shell/bar.js` `paintEdit` asks `aboutN()` at every painting**, in the app too (above).
- **A print of a file's dashboard's lines cost 0.2 s and its lines that stand twice 0.1 s at every first opening of a visit**: each engine
  line of a file's page holds its record, so each was written out as text. The print is gone (a named list's print is its name's); the count
  of lines twice is now asked once per name and kept.

## Not done
- **Sparing the read of a borrowed dashboard's rows where its answers are kept** (the brief's third part; decision 5648; accepted by the
  coordinator as not done). A borrowed chart is drawn by that dashboard's engine, and that engine cannot be made without its rows today: its
  months, its row count, an averaged percent's scale and its lines are read from them (`PORTAL.kpiHost.described`, `page`, `block`), and every
  holder (`farNode`, the home's cards, a slide's words, blocks) would need a way back to reading the rows the moment one answer is missing.
  That is an engine that works on names alone: a step of its own, through files that were not this step's (`figs.js`, `home.js`,
  `views/lib/slide.js`). What was built toward it: the lines' name stands in the head before a row is read, and a borrowed dashboard's kept
  answers are read ahead while its rows are being read, so its figures need no pass once the rows are in; with the presentation's card in
  view the app's start asks 1 pass for 14.
- **A ratio, a formula and an average down the columns** (79 of How to's 394 passes at a first opening): the columns' way adds one plain
  column; two columns' sums for a ratio would be the same one way, grown. Not asked for; each such pass is 5 to 10 ms on 93,781 rows.
- The published link, a phone and the owner's computer were not measured. No Help entry: the step adds nothing a person does.

## What it means for the next steps
- **Step 4 (animations)**: untouched; the page at rest is as busy as before (0.8 to 1.0 s of 5 s in these runs).
- **Step 5 (the measured case)**: the counts to hold are there: `cube0` and `cubeCols` an opening (394 and 315 the first time; 4 on a later
  visit), the answers read from what was kept (`sumsBook().counts.kept`: 77 to 82), a tab's first click (43 passes, 35 by columns), `boards()`
  1; `ideaList` 0 in the task that draws the tiles. The call that is left for the owner is the 300 answers a record (call 1). What stands
  between the ceiling and How to's first opening of a visit at 1,500 high is the drawing of 21 charts in one task (about 0.13 s of it).
  `tools/perf/large.js` measures by hand; the walk's block "SP3" holds the rule on a dashboard of 600 rows.
