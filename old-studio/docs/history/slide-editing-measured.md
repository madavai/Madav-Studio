# Slide editing measured (observations 277, 278)

Measured on 17 December 2026 on `main` at `e37a4ce2`, for section 17. Nothing in the app was changed: this page and three timing scripts in
`tools/perf/` (`slidekit.js`, `slide.js`, `slide-focus.js`) are the only output. The owner (observation 277): "when creating slides and
adding live buttons, connectors, steps, and sometimes tables, especially slides, they feel laggy ... There is an opportunity to really make it
a super fast and super, super great experience." The target: **under 50 ms from an action to its next frame, and 60 frames a second while
dragging.**

## Risks first (observation 258)

1. **The numbers come from a headless browser in a cloud container** (4 cores of a 2.3 GHz server processor). The *slowed* profile is the
   audit's: the processor slowed 4 times by the browser's own emulation, standing in for an older laptop; it is not a real one. One run is
   noisy (about ±25%, as the audit found): run again before calling a miss.
2. **The living block's cost depends on the data behind it.** It was measured on the sample's chargeback (38,664 lines). A block on a small
   file costs far less; a page from a file may hold 200,000 lines, about five times more, which would make each change with a block chosen
   take about 8 seconds on a laptop.
3. **The save writes the whole presentation into the browser's local storage on every change.** Besides time, this is a correctness risk:
   local storage holds about 5 MB; a presentation with pictures (the audit's soak: 200 KB for ten slides) reaches that at 20 to 25 such
   presentations, and from then on every change says "Not saved".
4. **Undo keeps the whole slide as text, fifty times.** A slide holding a picture (kept inside the slide as its data) is turned into text twice
   per change and kept fifty times in memory. Not measured with a picture (the kit has none); stated from the code.
5. **Not measured here**: pictures on slides, live charts on slides, Organization pages, a dashboard's editing screen, a phone (the editing
   screen is laid out for a wide screen), real hardware. A controller and a step were added from the first card of their windows only. A drag
   is 20 pointer moves at about 60 a second.
6. **Typing is measured by the browser's event timing**, which reports only keys slower than 16 ms; the median of a fast key is shown as 16.

## In plain words: the five things that cost most, by what the owner feels

1. **A living block, once it is chosen, freezes the screen on every change: 1.6 seconds on a laptop, 7.4 seconds on an older one.** Moving
   it, nudging it, Undo, any change in its card: the screen stops. Adding a block freezes it for about 2 seconds on a laptop and 9 on an older
   one. The reason is not the drawing: the block's card on the right asks for the block's figures **158 times** per change, and each time they
   are worked out again from every line of their page (11 ms each on a laptop). With another thing chosen the same block costs only about
   30 ms. This alone is "something is killing the smoothness".
2. **Every change draws the whole slide again, twice, and the right pane again.** A nudge, a drop, an Undo or a change in the pane draws every
   thing on the slide afresh, then draws the slide's small copy in the strip afresh, then repaints every row of the pane and measures the page.
   On a laptop this is 24 to 48 ms (just under the target); on an older laptop 88 to 160 ms, and it grows with the things on the slide.
3. **Choosing a thing and adding one rebuild the right pane from nothing.** Choosing a shape takes 88 ms on a laptop and 376 ms on an older
   one; adding a table 112 / 448 ms, a controller 128 / 584 ms, a step 96 / 400 ms, a connector (a shape grown and joined) 96 / 456 ms. The
   pane for a shape is about 1,800 new elements.
4. **400 ms after each change, the whole presentation is saved, and read back three or four times.** For a 30-slide presentation kept as 80 KB,
   one nudge reads about 310 KB from storage and writes 77 KB (a drop: 400 KB read). On an older laptop this save is a long task that lands 400 ms after a drop, right
   when the next gesture starts (a drop answers in 88 to 152 ms, but the page is busy for 730 to 870 ms). It grows with the presentation, not
   with the change.
5. **Undo works on whole copies of the slide.** Each change turns the slide into text twice (before and after) and compares the two; each Undo
   reads a whole copy back and then redraws everything (point 2). Today slides are small (4 to 8 KB), so Undo costs what the redraw costs
   (24 to 40 ms on a laptop, 88 to 160 ms older); with a picture or a large table on the slide it grows with them.

**What is already good**: dragging itself runs at 60 frames a second with no frame dropped on a laptop (the things move without being
drawn again: `moveNodes`), and at most 3 dropped on an older laptop (a table: 4 to 12). Typing answers in 16 to 24 ms a key (worst 48 ms
in a text, 96 ms once in a cell on an older laptop). Reading and presenting a slide with a living block are fine (54 ms on a laptop to
present, 231 ms older). Opening the editing screen: about 50 ms on a laptop, 460 to 500 ms on an older one.

## How it was measured (to run again)

- `python3 -m engine build`, `node tools/perf/serve.js` (port 8800), then
  - `node tools/perf/slide.js laptop 1,10,40` and `node tools/perf/slide.js slow 1,10,40`: every action below, with 1, 10 and 40 things on
    the slide (shapes with words, text boxes and plain shapes in a grid); `HEAVY=1` makes the other 29 slides hold 2.7 KB of words each
    (the presentation kept as 80 KB); `--profile` adds the costliest functions of each action (a CPU profile, 0.2 ms samples).
  - `node tools/perf/slide-focus.js laptop|slow`: typing key by key in a text and in a cell, a connector grown and moved, a living block chosen
    against another thing chosen with the block on the slide, then the slide read and presented.
- **The presentation**: the walkthrough's ten-slide deck (`tools/make-deck.py`) brought in and made, its slides duplicated twice: 30 slides.
  The slide measured is the second; its things are written into its canvas before its editing screen is opened by the pencil.
- **Profiles**: *laptop* 1440 by 900 at the machine's speed; *slowed* the same, the processor slowed 4 times (`tools/perf/lib.js`).
- **Words**: *to next frame* = the slowest input of the action, from the event to the next frame (the browser's event timing; 0 = under
  16 ms); *busy* = until the last long task of the action ends (a long task is over 50 ms; it includes the save 400 ms later); *dropped* =
  frames the page's own frame clock missed while the pointer moved; *script*, *style and layout* = the browser's own counters for the
  action (ms). The page's counters (`tools/perf/slidekit.js`, `COUNT`): text made by `JSON.stringify`, text parsed, local storage read
  and written, sizes read (`getBoundingClientRect`).

## Each action's numbers

To next frame / busy, in ms; laptop, then slowed. "n" is how many things stand on the slide.

| Action | Laptop n=1 | n=10 | n=40 | Slowed n=1 | n=10 | n=40 | Dropped (slowed) |
|---|---|---|---|---|---|---|---|
| A shape chosen (pane built) | 160 / 122 | 88 / 0 | 88 / 0 | 688 / 789 | 376 / 479 | 376 / 486 | |
| A shape dragged (drop) | 32 / 0 | 32 / 0 | 40 / 0 | 88 / 731 | 104 / 771 | 152 / 873 | 0 / 0 / 0 |
| A shape sized by a handle | 24 / 0 | 32 / 0 | 32 / 0 | 80 / 755 | 96 / 814 | 112 / 879 | 0 / 3 / 2 |
| The words' size, a step in the pane | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 53 | 0 / 57 | 0 / 78 | |
| An arrow (nudge) | 24 / 0 | 24 / 0 | 32 / 0 | 88 / 66 | 88 / 65 | 128 / 100 | |
| Undo | 24 / 0 | 24 / 0 | 32 / 0 | 88 / 104 | 88 / 117 | 120 / 147 | |
| A text opened and typed in | | 72 / 0 | 72 / 0 | | 240 / 231 | 272 / 473 | |
| A connector grown (shape and line, one click) | | 96 / 61 | | | 456 / 563 | | |
| A joined shape nudged (its line follows) | | 32 / 0 | | | 128 / 96 | | |
| A joined shape dragged | 24 / 0 | 24 / 0 | 40 / 0 | 88 / 689 | 112 / 783 | 144 / 826 | 0 / 0 / 0 |
| Undo after it | 24 / 0 | 32 / 0 | 40 / 0 | 80 / 107 | 96 / 120 | 112 / 134 | |
| A table added (its chip) | 104 / 76 | 112 / 81 | 112 / 79 | 496 / 688 | 424 / 618 | 448 / 651 | |
| A cell typed (Enter, then words) | 24 / 0 | 24 / 0 | 40 / 0 | 88 / 314 | 88 / 293 | 96 / 302 | |
| A row added (the pane) | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 58 | 0 / 71 | 0 / 94 | |
| The table dragged | 32 / 0 | 32 / 0 | 48 / 0 | 120 / 1060 | 128 / 905 | 160 / 1159 | 7 / 4 / 12 |
| Undo | 40 / 0 | 40 / 0 | 40 / 0 | 112 / 126 | 128 / 143 | 160 / 177 | |
| **A living block added** (gallery, Place, its figures' window) | **1944 / 7518** | **1936 / 7135** | **2008 / 7435** | **9048 / 29222** | **8360 / 26604** | **8408 / 27422** | |
| **The block dragged (it is chosen)** | **1696 / 2020** | **1696 / 2024** | **1768 / 2101** | **7640 / 8319** | **7864 / 8587** | **7936 / 8612** | 0 / 2 / 0 |
| **Undo (the block chosen)** | **1624** | **1720** | **1768** | **7712** | **7800** | **8368** | |
| A controller added (its window, first card) | 120 / 800 | 128 / 795 | 136 / 809 | 584 / 1562 | 512 / 1420 | 624 / 1588 | |
| The controller dragged | 48 / 0 | 48 / 0 | 56 / 0 | 184 / 838 | 192 / 858 | 224 / 958 | 0 / 0 / 0 |
| Undo | 40 / 0 | 40 / 0 | 40 / 0 | 152 / 178 | 160 / 196 | 168 / 173 | |
| A step added (its window, first card, on a shape) | 88 / 805 | 96 / 791 | 104 / 796 | 424 / 1535 | 400 / 1467 | 376 / 1456 | |
| Undo | 56 / 0 | 64 / 0 | 64 / 0 | 264 / 285 | 256 / 270 | 280 / 307 | |

The closer looks (`slide-focus.js`, 10 things; laptop / slowed):

| What | Laptop | Slowed |
|---|---|---|
| Typing in a text, key by key (median / worst) | 16 / 24 ms | 24 / 48 ms |
| Typing in a table's cell (median / worst) | 16 / 24 ms | 24 / 96 ms |
| A living block chosen, nudged / Undo | 1608 / 1624 ms | 7448 / 7408 ms |
| Another thing chosen, block on the slide, nudged / Undo | under 16 / 48 ms | 16 / 176 ms |
| Typing beside a block (another thing chosen) | 16 / 24 ms | 24 / 32 ms |
| Done, then the slide presented, next, back | 64, 54, 16, 32 ms | 232, 231, 16, 136 ms |

What a change does in full (laptop, 40 things, the slide kept as 7.8 KB, the presentation 18.7 KB):

| Action | Text made (`JSON.stringify`) | Text parsed | Storage written / read | Sizes read | Layouts | Elements |
|---|---|---|---|---|---|---|
| A shape chosen | 202 KB in 510 calls | 198 KB | none | 132 | 127 | +1,835 |
| An arrow (nudge) | 156 KB in 446 calls | 121 KB | 2 writes, 14.5 KB / 57.5 KB | 101 | 12 | 0 |
| Undo | 145 KB in 398 calls | 119 KB | 2 writes, 14.5 KB / 57.5 KB | 101 | 12 | 0 |
| A drop after a drag | 248 KB in 511 calls | 214 KB | 2 writes, 14.5 KB / 58 KB | 143 | 53 | 0 |
| A table added | 117 KB in 355 calls | 77 KB | 5 writes, 17 KB / 60 KB | 360 | 172 | |
| The block dragged (chosen) | 931 KB in 785 calls | 819 KB | 2 writes, 19 KB / 74 KB | 237 | 60 | |
| A controller added | 1,274 KB in 853 calls | 1,175 KB | 2 writes, 19 KB / 75 KB | 359 | 83 | |

With the presentation kept as 81.5 KB (`HEAVY=1`, laptop, 10 things), one nudge or one Undo reads 309 KB from local storage and writes
77 KB; a drop reads 404 KB. By caller (a stack kept for each read over 2 KB): `cvRead` from `slEdKeep` (the whole presentation, about
three times), the workspace's own `setItem` (it reads the old value before each write, `templates/workspace.js:69-70`), `cvRead` from
`slCanvas`. About four to five times the whole presentation per change, whatever the change.

## The causes, with evidence

### 1. A living block's card works its figures out again for every row (the block chosen)
- Counted (a wrapper on the page engine's `figs`): one nudge of a chosen block asks for its figures **158 times**, 1,630 ms in all: 125 from
  `bkF` (`templates/editor/blocks.js:214`), 10 each from the Before and After rows (`blocks.js:454-455`), 4 `blkMonths` (`blocks.js:143`),
  3 `bkGet` (`blocks.js:144`), 2 `blkSaid` (`blocks.js:142`), 1 `place`, 1 `bkSpeedSaid`, and **2 from the drawing** (the slide and its
  small copy). Each goes `blkFigsNow` (`blocks.js:37`) -> `PORTAL.canvas.blkFigs` (`templates/canvas/moving.js:180`) -> the page's
  `figs` (`templates/views/lib/widgets/reading.js:336`), which runs `cube` (`templates/views/lib/widgets/lines.js:179`) two or three times
  over every line of the page (38,664) and adds them up (`add`). No answer is kept between calls; only `bkAbout` keeps one, for 1.5 s
  (`blocks.js:375`).
- The pane repaints every row on every change (`templates/panel.js:481`, `paint`: every painter of every row), so every row that reads the
  figures reads them again.
- The CPU profile of the block dragged (laptop, 1,807 ms of script): `cube` 843 ms, `figs` 425 ms, `add` 292 ms, the key function of
  `cube` 120 ms. Adding a block (6,068 ms): `cube` 3,160 ms, `add` 919 ms, `figs` 668 ms.
- With another thing chosen, the block is read twice per change (the stage and the strip's copy), about 22 to 32 ms on a laptop.

### 2. Every change draws the whole slide twice and repaints the whole pane
- `edit()` (`templates/editor/head.js:609-617`): `snap()` before, the change, `rejoinAll`, `onTidy`, `moTidy`, `lkTidy`, `tbCalc`, `dtPin`,
  `snap()` after, then `refresh` -> `drawAll` (`templates/editor/drawing.js:3`) and `paintPanel` and `paintTop`, then `keep()`.
- `drawAll` -> `drawStage` (`drawing.js:13`): every thing of the slide copied by JSON (`drawing.js:16`, `copy` `head.js:62`), the stage
  emptied (`drawing.js:24`) and every thing drawn again by the renderer (`drawSlide`, `C.draw`); then `drawOver`, `idOver`, `rulers`
  (`drawing.js:692`: sizes read while writing) and `paintStrip` -> `paintDeck` (`templates/editor/screen.js:493-496`), which draws the
  slide's small copy afresh (`miniNow`, `screen.js:278`) on every change.
- `paintPanel` (`templates/editor/panel.js:16-22`) repaints every row; a text row's field is measured each time (`templates/panel.js:173`,
  `getComputedStyle` then the height set).
- The page's counters: a nudge with 40 things makes 446 texts with `JSON.stringify` (156 KB) and reads sizes 101 times, for a slide of 7.8 KB.
- The renderer can already draw one thing alone (`redrawOne`, `templates/editor/gestures.js:258`), used while a thing is sized, turned or
  bent; and a drag moves the drawn things without drawing them (`moveNodes`): this is why dragging holds 60 frames a second. The cost is the
  drop, which goes through `edit()`.

### 3. Choosing a thing, or adding one, builds the right pane from nothing
- `paintPanel` makes a new panel whenever the kind of what is chosen changes (`panel.js:21-31`): about 1,800 elements for a shape, all cards
  built, then measured twice (`panel.js:34-35`). A shape chosen: 88 ms on a laptop (127 layouts, 132 sizes read), 376 ms slowed; the first
  choice of a visit also draws the textures of the Fill card once (`templates/canvas/model.js:253`, kept after: `TEX_MEM`).
- An addition does it with the redraw of cause 2: a table 112 / 448 ms (`getBoundingClientRect` 35 ms, `focus` 17 ms, the pane's text
  fields grown 13 ms, the ideas' marker `idOver` 6 ms in the profile); a controller or a step also closes its gallery window, whose
  playing cards end with a long task (busy about 800 ms on a laptop after the first frame).

### 4. The save writes the whole presentation and reads it back several times
- 400 ms after a change, `save()` (`head.js:627-636`) -> `slideOut` (a JSON copy, `head.js:440`) -> `SL.keep` = `slEdKeep`
  (`templates/shell/slides.js:389-396`): the slide cleaned by the canvas's rule, then **the whole presentation's canvas** turned into text
  (`slides.js:395`) and written to local storage (`portal.canvas`); `keptSig` (`screen.js:183`) turns it into text again.
- `cvRead` (`slides.js:194`) reads the whole of `portal.canvas` from local storage on every call, to see whether it changed: 3 to 4 reads of
  the whole presentation per change (measured above). Local storage hands back a new string each time.
- The workspace's wrapper of `setItem` (`templates/workspace.js:69-70`) reads the old value of a key of its own before every write: one more
  read of the whole presentation per save.
- The slide list (`portal.slides`) is written whole too (`slKeep`, `slides.js:36`).
- On a slowed laptop this is a long task 400 ms after the drop: a drag is answered in 88 to 152 ms, but the page stays busy 730 to 870 ms.

### 5. Undo copies the whole slide, before and after every change
- `snap()` (`head.js:568`) is the whole document as text (the slide's look and canvas; on a theme's screen also the theme's values);
  `edit()` makes it twice and compares the two texts (`sameAs`); `pushUndo` keeps fifty (`head.js:570`). `restore` (`head.js:573`) parses a
  copy back, draws everything again and saves. The page of slides' own history (`SL.hist`) is a second line beside it.
- Today it is small (a 4 to 8 KB slide); a picture kept inside a slide, or a 60 by 12 table, is turned into text twice per change and kept
  fifty times.

## What a fix would do, and its gain

| Cause | What a fix would do | Estimated gain | For |
|---|---|---|---|
| 1. The block's card reads the figures per row | Read a block's figures once per change and keep the answer by the block's id, its `from`, its description and the data's version (the page's lines changed, a lens clicked); every row and the drawing ask the kept answer. The same for a chart on a slide (`chAbout`, `drawing.js:366`, keeps its answer 1.5 s by the clock: by version instead) | A chosen block's change from 1.6 s to about 30 ms on a laptop (7.4 s to about 120 ms slowed); adding a block from 1.9 s to under 0.2 s | the performance topic |
| 2. The whole slide drawn twice per change | One Undo that records **which things changed** (their before and after) lets the screen draw only those things (`redrawOne` already does it), lay the handles and rulers once, and draw the strip's small copy once the change has settled (with the save), not on every change; the pane repaints only rows whose value changed | A nudge, a drop and an Undo with 40 things from 128 ms to about 40 ms slowed (24 to 32 ms to under 16 on a laptop); grows with the things changed, not with the slide | **for OL-2** (the one Undo) |
| 3. The pane built from nothing | Keep each kind's pane and fill it with the new thing's values; build a card's rows when it is opened (folded cards stay empty); read sizes once after writing | A shape chosen from 88 to under 40 ms on a laptop, 376 to about 120 ms slowed; a table added from 448 to about 200 ms slowed | the performance topic (the one pane, OL-1's builder); **for OL-2** the one table's Table panel built once and kept |
| 4. The whole presentation saved per change | Keep each slide under its own key (or in IndexedDB, where a file's rows already are), keep the parsed presentation in memory instead of reading it back to compare, write only the slide changed, at an idle moment | The save no longer grows with the presentation: about four to five times the presentation per change becomes the slide alone; no long task after a drop on an older laptop; local storage no longer fills by one presentation | the performance topic |
| 5. Undo as whole copies | **One Undo built from the start as a list of changes** (the things touched, their values before and after, and what the page of slides did), never the whole slide as text; the same list drives what is drawn again (cause 2) and what is saved (cause 4). A picture is named by its key, never copied into a step | Undo and every change independent of the slide's size; no picture copied twice per change; memory of fifty steps a few KB | **for OL-2** |
| (Text and table) | One text and one table built from the start to draw and measure only the box being typed in or the cells changed (today typing is fine: 16 to 24 ms a key; a cell's worst key 96 ms slowed) | Keeps typing under 16 ms a key as text and tables grow | **for OL-2** |

**For OL-2 in one line**: build the one Undo as changes to things (never whole copies), let it tell the screen which things to draw again and
which slide to save, and build the one text and the one table so that a key or a cell redraws only itself. Measure, before and after, adding,
moving and Undo of a table and of a text on a slide with `node tools/perf/slide.js laptop 10` and `slow 10` (rows "A table added", "The table
dragged", "Undo", "A text opened and typed in", "An arrow", "Undo").
