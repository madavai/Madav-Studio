# PF2b build document · PF2's second part and PF3's: cards built when opened, a keyed stage, a chart moved, the save at idle

Worker for step PF2b of section 17.1, on `claude/s17-PF2b` (made from `origin/main`). The brief: `docs/briefs/PF2b.md` on
`claude/charming-clarke-hi2dzl`. Coordinator: `session_01R7sWUKHxBW1P1xPdN2qBz7`. Decisions 4300 to 4307. Written 19 December 2026.

## The owner's words (copied whole)
- Observations 344 and 352: "Editing is not smooth. There is a lag of a second or two"; felt in dragging or moving, clicking to select,
  and typing.
- Observation 276: "an innovative way to make this application work super fast ... keeping data 100% accurate on numbers and quality.
  No compromise on data quality."

## RISKS (observation 258)
1. **The review's target is reached for a typed key and, on most runs, a nudge and a drag; not on every single run, and not for Undo or
   for choosing a thing the first time.** Slowed four times, one run of `calls.js`: a nudge 104 -> 64 ms, a drag (its drop) 72 -> 56,
   Undo 80 -> 80, a thing chosen the first time 704 -> 464. Profiled over sixteen nudges slowed (`keydown` to the next frame) the
   median is 40 ms, the first 56 to 72. A key typed in a text is 24 to 32 ms slowed (twelve keys profiled); `calls.js`'s "a word
   typed" step (200 ms) is the double click that opens the text, not the keys. What is left in a nudge: the browser's own style and
   layout of the editing screen (about 20 ms slowed) and the pane's painters of its open cards (about 5 ms).
2. **A folded card's rows do not exist until it is opened.** A place in the code that reaches a row of a folded card by its id, without
   opening the card, finds nothing (Table tools and the Help's Try it open the card first: they work). The walk cannot show such a place:
   every browser of the walk builds every pane whole in the task that made it (decision 4301), so the walk tests the rows as before, and
   only the block "A slide's change touches one thing" walks a reader's browser (`late`). The label column of a pane with folded cards
   counts their names from the rows' data (`pendWide`): the same as a whole build in English, French and the rest only where a row's
   name is written by the language's own rule (`tr`); a row whose name a painter changes as it paints (Recipes' line names) is counted by
   its first words until opened.
3. **The keyed stage and a chart moved draw less than before.** Held by the block against a whole redraw for a table added, a shape
   removed, a chart nudged and each Undo, on a slide with a shape and a chart; OL-2p's block (a table added on its slide of fourteen
   things, a note under one) passes. Not walked: an add or a removal on a slide with a step strip, a controller, a living block (those
   draw the whole slide by a block's page filters anyway), a file's slide (excluded) or a cover.
4. **The save waits for an idle moment, at most 200 ms past the 400.** A check that reads the browser's storage less than 600 ms after a
   change could read the slide before its save on a busy page (the named blocks wait 700 ms or more and pass).
5. **Not built**: the pane handed from one thing to another of its kind (the rows' makers close over the thing they were built for;
   with cards built when opened the first choice of a thing builds about a quarter of what it built, 495 elements instead of 1,937), and
   PF3's move of a slide to its own name in the browser's database with pictures by key (below, with what it needs).
6. **The times are from a headless browser in a cloud container**, one run each, noisy by about a quarter; the counts are exact. The
   full walk was not run (observation 330: light checks).

## Measured (`tools/perf/calls.js laptop|slow slide,chart`; before = main at 1fb17220, after = this branch)
A slide of ten things in a presentation of thirty. To the next frame in ms, before -> after; counts before -> after.
| Action | Laptop | Slowed four times | Counts |
|---|---|---|---|
| A thing chosen, the first time | 136 -> 88 | 704 -> 464 | elements made 1,937 -> 495; calls 118,717 -> 106,906 |
| An arrow key (nudge) | 24 -> 16 | 104 -> 64 (profiled median 40) | calls 14,943 -> 12,288; busy after it 363 -> 0 ms slowed |
| A drag (its drop) | 32 -> 24 | 72 -> 56 | calls 27,136 -> 21,803; busy 1,158 -> 0 slowed |
| Undo | 24 -> 24 | 80 -> 80 | calls 14,062 -> 11,442 |
| A word typed (the double click that opens the text, then the keys) | 72 -> 48 | 248 -> 200 | a key alone: 24 to 32 slowed |
| The typing ended | 40 -> 32 | 160 -> 128 | text made 53.5 -> 29.3 KB |
| Another thing chosen | 64 -> 48 | 272 -> 192 | elements 768 -> 474 |
| A thing chosen again | 40 -> 24 | 160 -> 88 | calls 6,146 -> 3,785 |
| A table added | 152 -> 88 | 480 -> 376 | the whole slide no longer drawn (`drawStage` 0) |
| A living block added | 632 -> 672 | 3,128 -> 3,368 | unchanged (6.3 million calls: the block's engine, PF4's) |
| The block nudged | 48 -> 48 | 280 -> 208 | |
| Undo (the block chosen) | 56 -> 64 | 216 -> 240 | |
| A chart's slide opened | | | calls 5.5 million -> 0.54 million |
| Another thing chosen beside a chart | 160 -> 48 | 536 -> 224 | |
| Another thing nudged beside a chart | 32 -> 24 | 112 -> 64 | |
| The chart nudged | 48 -> 32 | 152 -> 88 | calls 96,165 -> 14,396 (its figures not asked again) |
| Undo (the chart chosen) | 48 -> 32 | 168 -> 104 | calls 95,265 -> 13,527 |

## What the nudge was made of after PF2 (profiled slowed, sixteen nudges, ms of script in the key's handler)
| Cost | Where | Before -> after |
|---|---|---|
| The page filters' bar read the layout at every change with nothing to show | `pfPaint` | 8 -> 0 |
| The pane's painters, every card's rows, folded too | `paint` | 12.5 -> 5 |
| The rulers drawn whole | `rulers` | 1.3 -> 0.2 |
| The head, the rulers' corner, the pane's words written again unchanged (each a style and layout of the pane) | `paintHead`, `paintCorner`, painters | about 6 of the browser's own work |
| The script of the key's handler in all | `onKey` | 38 -> 18 |

## Decisions
- 4300 **A card's rows are built when it is opened** (`lazy`, `fill`, `pendWide`, `PORTAL.panel.whole()`): the editing screen's four
  panes; a card's head says its value from the rows' data; the label column counts the names the rows would write.
- 4301 **The walk waits for the card**: each browser of the walk asks `PORTAL.panel.whole()` in the task a pane is built;
  `newContext({ late: true })` for a reader's browser.
- 4302 **A change writes only what differs**: the pane's words (`tx`), a button's icon, the head (`paintHead` into copies), the rulers
  (`box._sg`), the corner (`E.rcSig`), the document's name, the page filters' bar (no layout read with nothing to show), the core
  table's rows by an index.
- 4303 **A chart moved is moved, not drawn** (`drawPart`, `moveNodes`).
- 4304 **A keyed stage** for a plain thing added at the end or removed (`keyedPlan`, `keyedLay`); a new order of what stays still draws
  the whole slide.
- 4305 **The galleries shut cleanly** (`templates/chooser.js` `letGo` and the drawing waiting its turn; `templates/editor/stepgal.js`
  `alive` stops a loop never put in the page, and the steps' playing).
- 4306 **The save at an idle moment** (`keep`, `E.ti`, at most 200 ms past the 400).
- 4307 **Budgets**: `slide.pickFirst`, `slide.addTable`, `slide.remove` added; PF2's ceilings lowered (`tools/perf/budgets.json`);
  `calls.js` gains the step `chart`. Not a capability: no row of the core engine's table, no Admin Control switch, no Help entry (a line
  in `tests/help_steps.json` with its reason).

## Not built, and what each needs
- **The pane handed from one thing to another of its kind, painted by the rows whose value changed.** Every row's maker closes over the
  thing it was built for (`r.as`, its options, a card's own `make`); handing a pane on needs each maker to read the thing chosen at the
  moment it is asked, and each painter to say the values it reads. With cards built when opened the first choice of a thing is 464 ms
  slowed (the review's estimate for the kind's pane: about 130).
- **PF3's second part: a slide under its own name in the browser's database, pictures by key.** The save is now at an idle moment and
  reads nothing back (PF2), but still writes the whole presentation as one text under `portal.canvas` (12 KB here; it grows with the
  presentation). The move needs: every reader of `cvRead` (the shell, the editor, presenting, the workspace's document, the backup, the
  shared store, the downloaded file) taught a canvas that comes later than at once (the database answers later); a carry-over at the
  start (every slide the same values after the move; a backup of before restores); and the walk taught the new home: its seeds write
  `portal.canvas` themselves and its checks read it back (the name stands 273 times in `tools/check-served.js`), so the move is a step
  of its own with the walk's seeds rewritten.
- **A chart's own drawing asked of the ledger.** A chart moved is no longer drawn (4303) and the strip's small copy draws no chart's
  figures again; a chart changed in any other way is drawn by the dashboards' engine (`kpi`, `cube`), which is PF4's step (the engine
  on columns, with the ledger for dashboards) running beside this one.

## Checks (observation 330: light)
Unit tests (540, OK, the budgets with them); `tools/tokens.py --check`; `node --check` on the joined editor and on the parts touched;
`check-ledger.mjs`, `check-workspace.mjs`, `check-history.mjs`, `check-chooser.mjs`, `check-core.mjs`; the walk blocks "A slide's
change touches one thing" (with PF2b's three new checks), "A living block on a slide answers at once", "OL-2p" and "The Steps and
Controllers galleries"; a fresh build equals `site/`.
