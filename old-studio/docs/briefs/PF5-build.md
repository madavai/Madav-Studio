# PF5 build document · A dashboard draws what changed and what is in view

Worker for step PF5 of section 17.1, on `claude/s17-PF5` (made from `origin/main` at `d7f418ca`; `origin/main` at `03933756` merged in last).
The brief: `docs/briefs/PF5.md` on `claude/charming-clarke-hi2dzl`. Coordinator: `session_01R7sWUKHxBW1P1xPdN2qBz7`. Decisions 4440 to 4469
(used 4440 to 4456; next free 4457). 19 December 2026.

## The owner's words and the design (copied whole)
- Observation 276: "I want [it] to find every detail of any possible issues on performance leakage and security leakage, and an
  innovative way to make this application work super fast ... keeping data 100% accurate on numbers and quality. No compromise on data
  quality."
- Section 17.1 (19 December 2026): "PF2 to PF10, Security leftovers - Lets do this as 17.1 before 19".
- The review's row PF5: "A dashboard draws what changed and what is in view | D3 | A change on the editing screen answers at once; a
  long dashboard is there at once | Slowed: a tile's change 0.4 to 1 s -> under 0.2 s; the freeze on opening gone | Words and downloaded
  figures drawn at once against drawn late".
- D3: "After a change only the tiles whose question or look changed are drawn again (each tile's node kept under its signature); the
  page is no longer emptied ... a check compares every tile's written words and downloaded figures drawn at once and drawn late
  (`asRead()`)."
- The brief: "Nothing changes on screen."

## RISKS (observation 258)
1. **Since PF10 every budget counted by a function's name reads 0, on `main` too.** PF10 (merged into `main` beside this step) shortens
   the inner names of the page's own scripts, so the browser's coverage no longer names `drawPart`, `redrawOne`, `drawStage`, `cube`,
   `cube0`'s caller, `figs0`, `paneFrame`'s builder and the like: `tools/perf/budget.js` after the merge reads `drawPart 0`,
   `cube 0`, `paneFrame 0` on every slide step and `cube0 0` where PF4 measured 30 and 36, and passes without measuring. Counts that come
   from the engines themselves (`made`, `sums`, `asked`, `plain`, `called`, `strKB`, `readKB`) still measure. PF5's own ceilings count
   tiles through the engine (`LIVE.eng[k].drawn()`), not by name. The others are the coordinator's to decide (a build without the
   renaming for the perf scripts, or counters in the engines as here); not changed here.
2. **Tiles below the fold are drawn a moment after the first frame, on a board's first drawing only.** On Chargeback, Projects and
   People read in rows, a plain chart tile that cannot raise an alert, well below the fold, stands as an empty tile of its width
   (at least 320 pixels, `aria-busy`) until it is within 400 pixels of the screen or its turn comes (one a task after the first frame;
   on a laptop all are drawn within about 0.2 s, on the phone profile about 1 s). A reader who scrolls down at once can see an empty
   tile for a frame. Drawn again (a filter, a preview, a change), every tile is drawn at once as before: a first try that deferred
   there too made the page shorter under a reader scrolled to the bottom and moved the ideas' preview from under the pointer (the
   walkthrough block "Ideas offered without annoying" caught it); so a filter's click is not faster.
3. **The notices (a spike, a record) are laid once every tile is drawn**, so on a page with tiles drawn late they come in after them
   (about 0.1 to 1 s later than before).
4. **A tile kept on the editing screen is trusted by its signature.** Anything a tile is drawn from that is not in `keepSig` and
   changes without changing the tile's description would leave that tile as it was until the next drawing. The signature names
   everything found that a tile's drawing reads (the list in decisions 4442 and 4443); linked charts, controllers, tables, charts of
   another source and followers are never kept. The check compares each step of the editing screen drawn whole and kept: 148
   comparisons, none differ.
5. **Whatever reads the tiles must draw them first.** Found and taught: the reader (`assist.read`), a downloaded file's `fileMore`,
   a tile in words, Play this dashboard, the show's lenses, the page marked to be presented or exported. A reader of the drawing not
   found would see an empty tile for the moment the late tiles take.
6. **The `dash.open` ceiling was raised** (cube0 and sums 5 -> 35, called 1.3 M -> 4.5 M) and `dash.unfilter`'s calls (5,000 ->
   60,000): the slides' steps before them draw Chargeback out of sight for their small copies, and its tiles below the fold now wait
   until it shows, so their drawing moved into the opening (not more work). Why the budget's second click on a mark now draws the page
   again (47,825 calls, no pass over the lines) where `main`'s drew nothing (211) was not found; `tools/perf/calls.js`'s same step is
   31,814 calls on both.
7. **Pre-existing failures, the same on `main`'s page** (run there for comparison): the walkthrough blocks "One panel and one formatting
   model on a dashboard" (U3's three checks of the panel's cards, the same text) and "One single logic for every tile" (OT1's "both show
   the same panel cards"); "Ideas offered without annoying" fails its marker and "More ideas" checks on both alike. Not this step's.
8. **Not reached**: a tile's change on the slowed profile is 0.33 to 0.45 s to the next task's end, not under 0.2 s: the board's part
   is now one tile (about 25 ms on a laptop), the rest is the editing screen's panel painted again (37 ms on a laptop: PF2's area) and
   choosing (`edit.pick`, not touched). The opening's first task still holds the in-view tiles' ideas (about 100 ms on a laptop on the
   first open: the ideas offered on each tile), the columns made once per data (PF4's) and About this data's first count (40 ms).

## Decisions
- 4440 One tile is drawn by one function, `tileDraw(it, B)` (`widgets/reading.js`, lifted out of `board` as it was): at once, late or again.
- 4441 On the editing screen a tile whose signature is unchanged is not drawn again: its node and what its drawing left (`EXPORT`,
  `ALERT`, `ROWSOF`, `ASD`) are put back (`keepTake`, `keepPut`, `TILES`).
- 4442 The page's part of the signature (`keepSig`): the view, `filtSig()` (filters and controllers), the lists of lines by identity
  (`cur().rows`, `all`, `every`, the data's), `HOLD`, `LIVE.drill`, `LIVE.slice`, `LIVE.mk`, `IDEA_PV`, the steps, `mvSt`, the theme
  worn, the tabs and the tab shown, rows or canvas and its fineness, the window's width, the language, the face, the two months compared,
  Admin Control's switches, the ideas window, the slides and dashboards to send to, the basket's count, `BKHOLD`, `BKKIND`, `BKCMP`, `TFS`.
- 4443 The tile's part (`tileSig`): its held and kept description and its ideas' state. Never kept: `lchart`, `ctl`, `table`, `far`, a
  tile with `mo`, a tile with a "what changed" or words waiting; nothing kept while a drag, a steer, a click or connector in hand or a
  look's flight is under way, nor read, nor on a slide, nor in a file (`/*app<*/`).
- 4444 A kept tile is chosen or not as `mark` lays it (`wg-sel`, `aria-current`, handles).
- 4445 `TILES` holds the last drawing's kept tiles alone; read, it is empty (no node held once the editing screen shuts).
- 4446 A dashboard read in rows draws a plain chart tile late when its row starts below the fold (`lateFrom`); never on a free canvas,
  the editing screen, a slide, presented, exported, in a file or a viewer, with steps, looks, motion, connectors or weather.
- 4447 A tile that can raise an alert is never late (`alertCan`: colour rules, target, budget, goals, score, forecast), so the line of
  alerts, the bar's Needs attention and the weather are worked out at once; nor one held, chosen, led to, with words waiting, motion,
  a recipe, then and now, time play, matter, callouts, height or material.
- 4448 The fold: rows reckoned shorter than such tiles stand (figures 140, every line 800, a table 600, any other 420 pixels; the
  board's top 190), at the scroll plus the window's height plus 200.
- 4449 A late tile is an empty tile of its width (`section.panel.wg.wg-late`, `data-wl`, min-height 320 px, `aria-busy`), never
  `data-wg`: a reader looking a tile up by its id finds none rather than an empty one.
- 4450 A late tile is drawn as it comes within 400 pixels of the screen (an `IntersectionObserver`), else one a task after the first
  frame; on a page out of sight, once its grid shows (the observer watches the grid too).
- 4451 Whatever reads the tiles draws every late tile first (`lateAll`): `asRead`, `fileMore`, `tileSay`, `tileLay`, the show's `things`,
  the host marked `data-present` or `data-export`.
- 4452 The notices are laid once every tile is drawn (`LT.then`).
- 4453 Late tiles only on the board's first drawing by its engine (`fresh`); a board drawn again draws every tile, and drops what the
  one before left waiting and its observer (`drop`).
- 4454 The table of every line is sorted once per list of lines, shape, column, direction and search, its foot once (`SORTED`, a
  `WeakMap` beside the list, `lib/explore.js`).
- 4455 `PORTAL.lateTiles = false` is the checks' alone (every tile at once, none kept). The check `tools/perf/late-check.js` (`quick` in
  `tests/test_budgets.py`); the budgets `dash.editForm`, `dash.editWidth`, `dash.editUndo` count tiles through `LIVE.eng[k].drawn()`.
- 4456 Not a capability: no row of the core engine's table, no switch of Admin Control, no Help entry (`tests/help_steps.json` says why).

## Measured (before: `main` at `d7f418ca` served beside; after: this branch before the last merge; `tools/perf/calls.js`, ms of the longest task)
| Step | Laptop before | Laptop after | Slowed before | Slowed after | Calls before -> after |
|---|---|---|---|---|---|
| Chargeback opened | 540 | 315 | 2,576 | 1,496 | 2.90 M -> 2.90 M (the same work, split) |
| A second visit (reloaded, home, Chargeback) | 382 | 251 | 2,322 | 1,553 | 1.70 M -> 1.70 M |
| A mark clicked (a filter) | 75 | 81 | 340 | 336 | 0.38 M -> 0.38 M |
| Its editing screen opened | 142 | 109 | 789 | 521 | 53 K -> 53 K |
| A tile's form changed | 144 | 91 | 1,221 | 448 | 102 K -> 71 K |
| A tile's width changed | 137 | 70 | 814 | 334 | 97 K -> 66 K |
| Undo | 140 | 62 | 744 | 386 | 93 K -> 62 K |
| A tile dragged / its Undo | 381 / 234 | 369 / 214 | 1,867 / 1,318 | 1,553 / 964 | 0.69 M / 0.28 M, the same |
| Done (the editing screen shut) | 103 | 68 | 640 | 322 | 43 K -> 43 K |

Phone profile (`incl.js`-style runs, three each): Chargeback opened, longest task 2,010 to 2,060 ms -> 1,252 to 1,329 ms. The
Organization section first opened: laptop 679 to 724 ms -> 382 to 397 ms; phone profile 123 to 162 ms -> 121 to 139 ms (noise).
Tiles drawn by one change on the editing screen (`budget.js`): 9 -> 1 (form, width and Undo alike).

## Exactness
`node tools/perf/late-check.js` (all): 148 comparisons, none differ: every tile's id, classes and words and the reader's figures of
Chargeback, Projects and People, laptop and phone, drawn at once against late, read after and read at once; the editing screen's six
steps drawn whole against kept (seven of eight tiles kept at each change). Tiles left for later at the first read: Projects 5, People 6
(laptop and phone), Chargeback 1. `tools/perf/budget.js`: the ledger's comparisons still equal (`differCount` 0).
