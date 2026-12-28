# PF2 build document · A slide's change touches one thing; what PF3 still needs

Worker for step PF2 (with PF3) of section 17.1, on `claude/s17-PF2` (made from `origin/main`). The brief: `docs/briefs/PF2.md` on
`claude/charming-clarke-hi2dzl` (the owner: "Start PF2 now"). Coordinator: `session_01R7sWUKHxBW1P1xPdN2qBz7`. Decisions 4090 to 4129.
Written 19 December 2026.

## The owner's words (copied whole)
- Observation 344 and 352: "Editing is not smooth. There is a lag of a second or two"; felt in dragging or moving, clicking to select,
  and typing.
- Observation 276: "an innovative way to make this application work super fast ... keeping data 100% accurate on numbers and quality.
  No compromise on data quality."
- The review's row PF2: "D4, first half: no text made to compare; the pane kept per kind, rows painted by value, cards built when
  opened; handles for what is chosen; a keyed stage for add, remove and order; gallery windows shut cleanly | Choosing, nudging, adding
  answer at once on an older laptop".
- The review's row PF3: "D4, second half: a slide under its own name in the browser's database, pictures by key, the presentation in
  memory with a version, no read to compare; a controller on several slides without the megabyte".

## RISKS (observation 258)
1. **Not all of PF2 and little of PF3 is built.** Built: what the measurement showed the lag is made of (below). Not built, each said
   with why under "Not built": cards built when opened, the pane painted by the rows whose value changed, the pane kept per *kind* (it
   is kept per thing chosen), a keyed stage for a thing added or removed, the gallery windows' shutting, a chart's own drawing asked of
   the ledger, and PF3's move of a slide to its own name in the browser's database with pictures by key.
2. **A pane put back is the pane that was built for that thing.** It is kept under the same key the table's pane already was (the
   pane's own signature, the theme worn and its colours, what stands on the slide: ids, kinds, groups, order), so it is put back only
   where the screen would have repainted it had the thing stayed chosen (the rule Undo already relies on). A card that reads another
   thing's values only as it is built, and not in its signature, would show them stale; the block "A slide's change touches one thing"
   holds a pane put back against a pane built anew, on the things it tries, not on every kind.
3. **The layer over the slide is no longer laid again after a change of the one plain thing chosen.** Its frame is placed by the rule
   a drag already uses (`moveNodes`); the block OL-2p already holds the layer against a whole redraw after a nudge, a sizing and a
   look, and Undo of each, and passes. Anything in hand that the layer shows (words typed, a crop, a step, a click's things, a brush,
   points, a table, a line, a place) lays the whole layer as before.
4. **The presentation as read is trusted in memory.** Whatever writes `portal.canvas` in this page goes through the browser's own
   `setItem`, `removeItem` or `clear`, where the seam is laid, and another tab is heard by the `storage` event. A write that went round
   all three (an assignment `localStorage["portal.canvas"] = …`; none in the code) would not be seen until the page is opened again.
5. **The times are from a headless browser in a cloud container**, one run each, noisy by about a quarter (the review's risk 4); the
   counts are exact.
6. **The full walk was not run** (observation 330: light checks): the unit tests, the token check, and the blocks named under Checks.

## Measured (this machine, `tools/perf/calls.js laptop|slow slide,edit`, before = main at 11380de7, one run each)
A slide of ten things in a presentation of thirty. To the next frame in ms, before -> after.
| Action | Laptop | Slowed four times | Counts (before -> after) |
|---|---|---|---|
| A thing chosen, the first time | 280 -> 152 | 1,360 -> 624 | calls 413,481 -> 117,126; text 240 -> 63 KB |
| Another thing chosen | 120 -> 80 | 480 -> 376 | text 217 -> 39 KB |
| A thing chosen again | 104 -> 48 | 448 -> 160 | calls 33,657 -> 6,146; text 197 -> 7 KB; no pane built |
| An arrow key (nudge) | 32 -> 32 | 128 -> 112 | calls 25,263 -> 14,943; text 158 -> 32 KB; read back 58 -> 11 KB (the budget's run: under 1) |
| A drag (its drop) | 40 -> 32 | 112 -> 96 | text 246 -> 33 KB |
| Undo | 40 -> 24 | 120 -> 88 | text 153 -> 32 KB |
| A word typed in a text | 96 -> 80 | 352 -> 344 | text 285 -> 50 KB |
| The typing ended | 64 -> 40 | 168 -> 160 | |
| A table added | 152 -> 144 | 568 -> 552 | |
| A living block added | 384 -> 336 | 1,448 -> 1,552 | busy 2.9 s / 7.5 s, unchanged |
| The block nudged | 96 -> 64 | 320 -> 280 | text 1,107 -> 283 KB |
| Undo (the block chosen) | 88 -> 72 | 352 -> 288 | |
| Dashboard: a tile chosen | 176 -> 192 | 592 -> 608 | unchanged |
| Dashboard: a tile dragged | 368 -> 360 | 1,904 -> 1,736 | 5.3 million calls, 6.9 MB of text: unchanged |
| Dashboard: its form changed | busy 363 -> 406 | busy 2,528 -> 2,263 | unchanged (the engine's `cube`) |

**Not reached**: the review's targets (under 50 ms slowed for every action; a thing chosen about 130 ms). A nudge is 112 ms slowed:
what is left is the pane's painters (about 25 ms), the page filters' bar made again, the part redraw and the browser's own style and
layout. **Found**: a living block added on a dashboard's editing screen: 23.3 s to the next frame on a laptop, 504 million calls,
before and after alike (`calls.js laptop editblock`); slowed it runs past the script's thirty seconds. The dashboards' engine is PF4's.
An arrow key does nothing on a dashboard tile chosen by a click on its head (the focus stays on the page): not measured.

## What the lag was made of (profiled slowed four times, one nudge of a chosen shape: about 100 ms in the key's handler)
| Cost | Where | ms slowed |
|---|---|---|
| The whole house (its three pages) copied to read four values of its look, at every row of the pane and every move of a drag | `PORTAL.canvas.look` -> `house()` | 15 to 40 |
| Every name of the pane measured with a layout each, at every pane built | `PORTAL.panel` `measure` | 150 a pane |
| The eight textures worked out dot by dot at the first pane built | `texIc` -> `PORTAL.canvas.texture` | 110 to 340 once |
| The layer over the slide made again whole (every frame, eight handles) and the focus asked again (a layout) | `drawOver`, `focusSel` | 25 to 40 |
| Every idea tried again because the thing's place is in the question | `idList` | 12 to 20 |
| The top line's saved mark rewritten, so the row's fit was measured again 120 ms later | `paintTop`, `PORTAL.rowfit` | 13 to 26 |
| The whole of `portal.canvas` read back three times a save, and once more by the workspace before the write | `cvRead`, `templates/workspace.js` | 58 KB read four times |
| The stage's room measured at every move of a drag | `tipAt` | 90 to 120 a drag |
| A pane built from nothing each time a thing is chosen | `paintPanel` | 250 to 450 |

## Decisions
- 4090 `PORTAL.canvas.look` reads the house's look as it is kept (`houseLook`), never a copy of the whole house; what it answers is a
  new object as before.
- 4091 `PORTAL.panel`'s `measure` keeps the width of a row's name once read, by its words and the type it is written in (`WIDE`), let go
  when a font arrives: the same figure, read once.
- 4092 The top line's saved mark is written only when what it says changed (`E.savedSig`).
- 4093 **The handles are laid for what is chosen**: after a part redraw of the one plain thing chosen the layer over the slide is not
  laid again (`overPart`, `overSig`, `E.overFor`); its frame's own words (its place and size) are written anew.
- 4094 The focus is asked only when it is not already there (`focusSel`).
- 4095 The stage's room is read once a gesture for the tip (`E.tipBox`), let go on a press and a scroll.
- 4096 The ideas' question leaves the thing's place out (`x`, `y`): no idea reads it (`templates/ideas.js` reads no place or size).
- 4097 **Every pane of a slide of one's own is kept** (`E.panes`, the eight used last, `paneKeeps`, `tbPaneKey`): put aside when its
  thing is left, put back and painted when it is chosen again; the table's rule (OL-2p) made every thing's.
- 4098 A row of the pane that says `lazy` and does not show yet draws its tiles when it first shows (`PORTAL.panel`); the Texture row
  says so.
- 4099 The picture taken after a change is handed to the part redraw (`E.picNow`); with no table on the slide the picture it drew from
  is the picture it keeps (`E.drawnPic`): two pictures a change, not four.
- 4100 **PF3, first part: the presentation as read is kept in memory** (`cvSeen`, `cvSeam` in `templates/shell/slides.js`): nothing is
  read back to compare; the seam is the browser's own `setItem`, `removeItem`, `clear` and the `storage` event.
- 4101 The workspace does not read the canvases back before a write: it remembers the text last written under that name through its
  seam (`templates/workspace.js`).
- 4102 The budgets gain counts (`tools/perf/budgets.json`, `budget.js`): `strKB` (text made), `readKB` (read from storage), `drawOver`,
  `build` (panes built), with the steps `slide.pickBack`.
- 4103 The measuring script gains steps (`tools/perf/calls.js`): a word typed, a thing chosen again, and on a dashboard's editing
  screen a tile nudged, dragged, a block added.
- 4104 Not a capability: no row of the core engine's table, no Admin Control switch, no Help line (nothing changes on the screen).

## Not built, and what each needs
- **Cards built when opened.** A pane holds about 2,180 elements for a shape, 740 of them in its two open cards. Building the folded
  cards later was not done: the walkthrough (and any script) reads and presses controls inside folded cards directly, so a card built
  late would make those checks fail by timing. It needs either the walk's checks to open a card before using it, or a pane whose rows
  are data until shown; then a first choice drops by about two thirds.
- **The pane kept per kind, painted by the rows whose value changed.** The rows' makers close over what they were built for
  (`r.as`, `opts`, a card's own `make`); a pane handed from one thing to another of its kind needs every maker to read the thing chosen
  at the moment it is asked. Kept per thing instead (4097): the first choice of a thing still builds.
- **A keyed stage for a thing added, removed or put elsewhere in the order**: still the whole redraw (`drawPart` answers false when the
  picture's rest differs). It needs `redrawOne` to add and remove elements in order, held by OL-2p's block.
- **The gallery windows' shutting** (Steps, Controllers: long tasks and four timers) and **a chart's own drawing asked of the ledger**
  (the stage and the small copy): not touched.
- **PF3's second part**: a slide under its own name in the browser's database, pictures by key, the save at an idle moment. Today's
  save still writes the whole presentation as one text under one name (12 KB here, it grows with the presentation). It needs: the
  canvases read at the start before anything asks for one (the database answers later, every reader of `cvRead` today expects it at
  once), the workspace's document, the backup, the shared store and the downloaded file taught the new shape, a carry-over check
  (every slide the same values after the move; a backup of before restores), and the walk's seeds, which write `portal.canvas`
  themselves (the name stands 273 times in `tools/check-served.js`).
