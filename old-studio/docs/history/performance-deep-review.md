# The deep performance and security review (observation 276)

> Step CL1 (19 December 2026, the owner's cleanup) deleted the briefs, build documents, mocks, screenshots and published copies of finished steps that this document may name under `docs/briefs/` and `docs/history/`, and October's snapshot; each stays in git history: `git show d5fbc6c1:<path>`.

Read and measured on 18 December 2026 on `main` at `022c922b` (CT1b, #322), for section 17; every line number is that commit's. `main` moved once
meanwhile (`d3227365`, BG1, #323: icons, three words and where the focus goes after a click); its changes touch none of the causes named here.
**Nothing in the app was changed**: this page and five measuring scripts in `tools/perf/` (`calls.js`, `moments.js`, `idle.js`, `leaks.js`,
`columns.js`) are the only output. The owner (observation 276): "I want [it] to find every detail of any possible issues on performance
leakage and security leakage, and an innovative way to make this application work super fast ... keeping data 100% accurate on numbers and
quality. No compromise on data quality." It follows the first audit (`docs/history/performance-audit.md`, 16 December, `24b0a7c8`) and the
slide measurement (`docs/history/slide-editing-measured.md`, 17 December, `e37a4ce2`); the four Ops KPI blocks are left aside (observation 322).

## Risks first (observation 258)

1. **Three doors are open, and two were proved here.** A person who uploads data files can run a program inside the refresh job, which holds
   every secret of the repository and may push to `main` (S1, proved in a scratch folder with the job's exact command). One signed-in person can
   store a script that runs in every other reader's page (S2, proved end to end with the store's own code and today's page). Who is asking is
   taken from a header that nobody checks, the roles fail open, and `docs/data-home.md` itself says the preview addresses may not be behind the
   sign-in and "today they carry the real data" (S3: only the host's settings can say how open this is). These should be closed before anything
   else, and before the app is opened to more people. Nothing was tried against the live app, the store or any service.
2. **The first company's real data is still in this repository and in what it publishes** (S11): the page, a snapshot, two older published
   copies under `docs/history/artifacts/`, the published artifact, each downloaded file. Counted, not opened; for the owner to judge.
3. **Today the app shows one total as two different figures** (part 4.2): 1,234,567 hours as a big figure and 1,234,568 as the end of a
   running total, because binary sums depend on the order of adding. Any faster way that changes the order of adding would move about one
   whole-unit figure in a thousand by one. The design therefore offers "the same additions, only faster" first, and exact decimal sums as a
   decision of the owner's.
4. **The numbers come from a headless browser in a cloud container** (4 cores of a server processor). *Slow* is the first audit's stand-in for
   an older laptop (the processor slowed four times by the browser), *phone* the same with a narrow touch screen and a mid network: neither is
   a real device. One run is noisy by about a quarter; where it mattered the page was measured three times, alternately with the first audit's
   page. Counts (how often a function ran, how much was read) are exact and repeat.
5. **Three reviewers read the code on the same machine while part of the timings ran** (part 3 and 4 were read in parallel); they ran no
   browser, and every timing quoted from a single pass is said to be one.
6. **Not traced to their root**: the leaks of part 2 (measured to the element, the listener and the timer; what stays is named, the whole
   layer of every editing screen ever opened, but not what holds it). **Not run**: S4, S6, S7, S9 and the
   smaller security findings were read in the code; the downloaded file's viewer was not traced panel by panel; the full walk was not run.
   **Not measured**: a block or a controller sized by a handle (their drag, nudge and Undo were), pictures on slides, a real device.
7. **The gains of part 6 are estimates** from what was measured (a cost that is no longer paid), except the columns model, which was run.
   Each step measures before and after with the same scripts.

## In plain words: the ten things that matter most

1. **Before speed: three doors are open** (risk 1). Small to close; nothing on the screen changes.
2. **A living block on a slide freezes the screen at every change**: 1.3 to 1.6 seconds on a laptop and 8 to 10 seconds on an older one, for
   a nudge, a drag, an Undo or any change in its card; adding one keeps the page busy for 6 seconds on a laptop and about 30 on an older one.
   The block's card works the block's figures out again, from every line of its page, for every row it paints. This is the largest part of
   "something is killing the smoothness".
3. **Every change on a slide does the work of the whole slide, the whole pane and the whole presentation.** One press of an arrow key on a
   slide of 8 KB makes 160 KB of text and reads 118 KB back, reads sizes 97 times, paints every row of the pane, writes the presentation to
   the browser's storage and reads it back three times. On a laptop that still fits in two frames (24 ms); on an older laptop a nudge takes
   90 to 130 ms, choosing a thing 450 to 800 ms, adding a table half a second, and the page stays busy about a second after every drop.
4. **A dashboard is worked out and drawn whole at every click.** Opening Chargeback runs 4.5 million function calls and freezes the screen for
   a third of a second on a laptop and about 2 seconds on a phone; every change on its editing screen draws every tile again (0.4 to 1 second on
   an older laptop). This got slower since the first audit: choosing a tile by 57%, moving one by 56%.
5. **The first open on a phone takes 5.2 seconds.** The page arrives in the wrong order (the program that draws the first screen starts at
   81% of the download), the home reads 7.7 MB of data to draw itself (the chargeback lines, the leadership page with its photographs twice),
   and 6.5 MB of program is compiled of which a third is used.
6. **Going from page to page reads and draws again.** Every return to the home reads the leadership page's data twice and 6 MB from the
   browser's storage (0.1 to 0.2 s on a laptop, 0.6 s on a phone, each time); the first opening of the Organization section on a laptop reads
   116 MB from the browser's storage in 2,438 reads and freezes for three quarters of a second.
7. **The app leaks while it is used.** Each time a slide's editing screen is opened and shut, 1,500 elements and 520 listeners stay behind for
   good; a dashboard's editing screen leaves 425 and 90; the Steps window leaves four timers running each time it is opened. Over a working day
   the app grows and slows.
8. **The home is never still.** Left alone it runs 78 animation callbacks and 57 layouts a second (a tenth of a laptop's processor, about
   four tenths of an older one's), for as long as it shows. A slide with a living block does the same.
9. **A controller on a slide (its row "It stands on", merged yesterday) reads the whole kept presentation 58 times at every change**: a
   megabyte for the kit's small presentation of 30 slides, about 11 MB for one with pictures.
10. **Nothing keeps the app fast.** The first audit's ceilings (`tools/perf/baseline.json`) are run by no check, skill or job; run once here,
    eleven of its lines failed, and two stay above their ceiling over three passes, and nobody was told. The design proposes budgets on *counts* (exact, quick, no noise) held by the unit tests.

**What is already good**: dragging holds 60 frames a second on a laptop; typing answers in 16 to 24 ms a key; presenting and moving between
slides is quick; the build takes under three seconds and is repeatable; the page escapes its data correctly everywhere but the emblem; charts
and tables are drawn without ever building markup from data; no `eval` in the app; the assistant's answers are plain text and change nothing
without a person's click.

## How it was measured (to run again)

- **Machine, profiles and words** as the first audit (its "How it was measured"): *laptop* 1440 by 900 at the machine's speed; *slow* the same,
  the processor slowed four times; *phone* 390 by 844, touch, slowed four times, a mid network. *To next frame* = from the event to the next
  frame; *busy* = until the last long task ends; a *long task* is over 50 ms.
- `python3 -m engine build`, `node tools/perf/serve.js`, then:
  - `node tools/perf/run.js`: the first audit's kit against its ceilings (four minutes).
  - `node tools/perf/slide.js laptop|slow 1,10,40` and `node tools/perf/slide-focus.js laptop|slow`: the slide measurement's scripts, unchanged.
  - **`node tools/perf/calls.js laptop|slow [dashboard|edit|slide|present|all]`** (new): per action, how many times each function of the page
    ran (the browser's precise coverage with call counts), its own time (a CPU profile), text made and parsed, storage read and written, sizes
    read. It proves "the same work done twice" by a number.
  - **`node tools/perf/moments.js laptop|slow|phone [pages]`** (new): at the start and as each page is opened for the first time, left and
    opened again: which data blocks were parsed and by whom, what was read from storage and by whom, the long tasks, and what is held after
    (elements, stylesheet text in shadow roots, memory, listeners).
  - **`node tools/perf/idle.js`** (new): five seconds of stillness in eight places: animation callbacks, timers fired, layouts.
  - **`node tools/perf/leaks.js [rounds]`** (new): one gesture repeated n and 2n times, the garbage collected each time: what stays.
- **The comparison with the first audit**: the first audit's page (`git show 24b0a7c8:site/index.html`) served beside today's, each with its
  own kit (`0966ee6f`), three passes each, alternately.
- **The security proofs** ran on the store's own code imported as it is, on the built page in a browser with the store's answers given by
  that same code, and in scratch folders; each with a harmless marker. The reading of the code was done by three reviewers in parallel
  (page sinks; the functions, the build and the jobs; the figures), and every finding quoted as proved was run again here.

## 1. The owner's first case: editing a slide (observation 277)

A presentation of 30 slides, one slide holding 1, 10 or 40 things, each action by the screen's own controls (`tools/perf/slide.js`). To next
frame / busy, in ms; "d" = frames dropped during the 20 moves of a drag. The target: **under 50 ms to the next frame, 60 frames a second
while dragging.**

| Action | Laptop 1 | 10 | 40 | Slow 1 | 10 | 40 |
|---|---|---|---|---|---|---|
| The editing screen opened | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 800 | 0 / 838 | 0 / 471 |
| A shape chosen (the pane built) | 152 / 115 | 96 / 0 | 88 / 0 | **808** / 917 | **448** / 543 | **456** / 590 |
| A shape dragged (the drop) | 32 / 0 | 32 / 0 | 32 / 0 | 104 / 916 d2 | 128 / 1095 d11 | 112 / 939 d1 |
| A shape sized by a handle | 24 / 0 | 32 / 0 | 32 / 0 | 120 / 980 d4 | 104 / 1065 d11 | 112 / 1097 d10 |
| The words' size, a step in the pane | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 58 | 0 / 63 |
| An arrow key (nudge) | 24 / 0 | 24 / 0 | 24 / 0 | 88 / 0 | 104 / 71 | 112 / 78 |
| Undo | 24 / 0 | 24 / 0 | 24 / 0 | 72 / 95 | 128 / 170 | 128 / 152 |
| A text opened and typed in | | 64 / 0 | 64 / 0 | | 360 / 875 | 328 / 1051 |
| A joined shape dragged (its line follows) | 32 / 0 | 24 / 0 | 32 / 0 | 112 / 815 d2 | 192 / 1340 d17 | 80 / 742 d0 |
| A table added | 88 / 78 | 96 / 0 | 80 / 0 | **536** / 769 | **576** / 856 | **488** / 698 |
| A cell typed | 24 / 0 | 32 / 0 | 32 / 0 | 104 / 339 | 88 / 302 | 112 / 321 |
| The table dragged | 24 / 0 | 24 / 0 | 32 / 0 | 112 / 1297 **d21** | 96 / 1515 **d35** | 168 / 1454 **d28** |
| Undo of the table | 24 / 0 | 32 / 0 | 32 / 0 | 112 / 128 | 160 / 171 | 104 / 115 |
| **A living block added** | **1520 / 6689** | **1552 / 6053** | **1608 / 6460** | **9376 / 32944** | **9544 / 30942** | **9784 / 28754** |
| **The block dragged (it is chosen)** | **1352 / 1681** | **1328 / 1665** | **1528 / 1850** | **9560 / 11199** d21 | **8128 / 9966** d31 | **8488 / 9702** |
| **Undo (the block chosen)** | **1432** | **1304** | **1496** | **8856** | **7904** | **9168** |
| A controller added | 80 / 769 | 72 / 760 | 80 / 759 | 368 / 1631 | 384 / 1680 | **776** / 2258 |
| The controller dragged | 32 / 0 | 40 / 0 | 40 / 0 | 256 / 1547 d8 | 112 / 1265 | 176 / 1687 d11 |
| Undo of the controller | 40 / 0 | 40 / 0 | 40 / 0 | 192 / 200 | 128 / 139 | 288 / 279 |
| A step added (on a shape) | 72 / 0 | 64 / 0 | 64 / 0 | 336 / 1905 | 256 / 1712 | 464 / 2209 |
| Undo of the step | 48 / 0 | 48 / 0 | 56 / 0 | 264 / 282 | 248 / 242 | 280 / 297 |

The closer looks (`slide-focus.js`, 10 things; laptop / slow): typing in a text, a key: median 16 / 32 ms, worst 24 / 40; in a cell: median
16 / 32, worst 32 / 120 (three keys over 50 ms on the slow profile); a connector grown: 96 / 432 ms; a joined shape dragged: 59 / 47 frames a
second (0 / 14 dropped); a living block chosen and nudged: 1336 ms on a laptop; another thing nudged with the block on the slide: under 16 ms;
the slide with the block presented, next, back: 0, 0, 32 / 24, 24, 160 ms.

**Against the 17 December measurement** (before OL-2p; one run each, so only large differences count): on a laptop every action but the
block's is where it was, one or two frames. Slowed, with 10 things: choosing a thing 376 then, 448 now; a text typed in 240 then, 360 now; a
table added 424 then, 576 now; Undo 88 then, 128 now; an arrow key 88 then, 104 now. OL-2p's part redraw did what it set out to do (the stage
draws only the thing changed: `drawPart` once, `drawStage` not at all, part 1.1) and its own report said the target was not met slowed; what
remains is everything around the stage.

### 1.1 What one change does in full (counted)

One press of an arrow key with a shape chosen, 10 things on the slide, the presentation of 30 slides (`tools/perf/calls.js laptop slide`):

- 19,348 function calls.
- **The stage does the right thing**: `drawPart` once and `redrawOne` once: only the shape that moved is drawn; `drawStage` (the whole slide) not at
  all (OL-2p).
- **Around the stage**: `snap` twice (the slide as text before and after); 473 calls of `JSON.stringify` making 141 KB of text, and 116 KB
  parsed back; the cleaning rules of motion and of recipes run 77 and 50 times (every thing of the slide and of its theme's page cleaned
  again); the handles, the rulers and the ideas' marker laid once each for the whole slide (`drawOver`, `rulers`, `idOver`); `paintPanel` once,
  which paints every row of the pane; 48 sizes read, 11 layouts.
- **400 ms later**: `save` -> `slEdKeep` once: three writes to storage (12.6 KB), and `cvRead` three times, each a read of the whole
  presentation (58.5 KB); the slide's small copy drawn once (`miniNow`).

What each of the other actions does beyond that:

| Action (40 things, laptop) | Text made (`JSON.stringify`) | Text parsed | Storage written / read | Sizes read | Layouts | Elements made |
|---|---|---|---|---|---|---|
| A shape chosen | 203 KB in 554 calls | 198 KB | none | 132 | 126 | +1,837 |
| An arrow key | 162 KB in 619 calls | 118 KB | 2 writes, 14.5 KB / 57.5 KB | 97 | 12 | 0 |
| Undo | 155 KB in 572 calls | 111 KB | 2 writes, 14.5 KB / 57.5 KB | 97 | 12 | 0 |
| A drop after a drag | 254 KB in 684 calls | 210 KB | 2 writes, 14.5 KB / 58 KB | 139 | 53 | +2 |
| A table added | 127 KB in 538 calls | 77 KB | 5 writes, 17 KB / 60 KB | 356 | 172 | |
| The block dragged (chosen) | 973 KB in 990 calls | 846 KB | 2 writes, 19 KB / 74 KB | 254 | 64 | |
| A controller added | 1,288 KB in 1,164 calls | 1,166 KB | 2 writes, 19 KB / 205 KB | 355 | 85 | |
| The controller dragged (10 things) | 178 KB in 225 calls | 119 KB | 2 writes, 16 KB / **1,044 KB** | 127 | | |
| A step added | 694 KB in 716 calls | 601 KB | 3 writes, 20 KB / 95 KB | 271 | 89 | |

The slide is kept as 7.8 KB and the presentation as 18.7 KB: a nudge turns twenty times the slide into text.

### 1.2 The causes, in the order of what they cost

1. **A living block's card asks for the block's figures for every row** (the freeze). Counted on today's page: one arrow key with a block chosen
   calls the page engine's `figs` **158 times** and `cube` **475 times**: 43 million function calls (a shape's nudge: 19 thousand); adding a
   block: `cube` 1,483 times, 135 million calls. Each asking goes `bkF` (`templates/editor/blocks.js:214`) ->
   `blkFigsNow` (`:37`) -> `PORTAL.canvas.blkFigs` (`templates/canvas/moving.js:180-187`) -> the page engine's `figs`
   (`templates/views/lib/widgets/reading.js:338-369`), which runs `cube` three or four times over every line of the page (38,664 here). Nothing is
   kept between two askings; `bkAbout` keeps the description for 1.5 s by the clock (`blocks.js:372-375`). The pane paints every row on every
   change (`templates/panel.js:481`). With another thing chosen the same block costs under 16 ms. A page from a file may hold five times the
   lines: the freeze grows with them.
2. **Each change turns the whole slide into text twice to find what changed** (`snap()` before and after in `edit()`,
   `templates/editor/head.js:642-651`; `docPic` makes each thing's text), copies things by `JSON.parse(JSON.stringify())` (`copy`, `head.js:62`), and
   the cleaning rules copy again. That is the 130 to 250 KB of text per change in the table above. The values that changed are known to the
   gesture that changed them; nothing needs to be compared.
3. **The pane paints every row, measures, and is built from nothing when another thing is chosen** (`templates/editor/panel.js:16-48`,
   `templates/panel.js:479-498`): about 1,840 elements for a shape, 126 layouts, 132 sizes read; every card's rows are built whether the card is
   open or folded. A panel also sets a watcher of its words and a watcher of its width on itself (`templates/panel.js:501-508`), never let go.
4. **400 ms after each change the whole presentation is written to one name of the browser's storage and read back** (`save`,
   `head.js:662-675` -> `slEdKeep`, `templates/shell/slides.js:389-400`: `JSON.stringify(doc)` of every slide's canvas; `cvRead`, `slides.js:194-200`, reads
   the whole of `portal.canvas` at every call to see whether it changed; the workspace's wrapper reads the old value before every write,
   `templates/workspace.js:69-70`). On the slow profile this is the "busy" second after every drop. It grows with the presentation, not with the
   change (the 17 December measurement: 309 KB read and 77 KB written per nudge for a presentation kept as 80 KB), and the browser gives one
   site about 5 MB.
5. **A controller's card reads the whole kept presentation 58 times at every change** (new with CT1b, #322): its row It stands on
   (`standNow`, `templates/editor/motion.js:130-131`, asked twice at every paint of the pane) asks for the canvas of every other slide of the
   presentation, and each asking reads the whole of `portal.canvas` from storage (`slCanvas` -> `cvRead`): 2 x 29 whole reads with 30 slides
   (who asks was read from the callers of each read). That is the megabyte in the table for a presentation kept as 17 KB; it grows with the
   square of the presentation: 11 MB per change for one kept as 200 KB.
6. **Adding a thing draws the whole slide and builds a pane**, and a gallery window (Steps, Controllers) leaves long tasks behind as it shuts
   (busy 0.76 s on a laptop, 1.6 to 2.3 s slowed) and four timers that never stop (part 2, P13).
7. **A table dragged drops 21 to 35 of its frames on the slow profile**: its tools and frame are laid at every move.

### 1.3 The target and how it is reached

Under 50 ms to the next frame for every action in the table on the slow profile (so one frame on a laptop), 60 frames a second while
dragging, no long task after a drop. Reached by three steps of part 6: PF1 (a figure asked once: the block's change from 1.3 s to about
30 ms on a laptop, the cost it already has when another thing is chosen), PF2 (a change touches one thing: no text made to compare, the pane
kept per kind and painted by the rows whose value changed, handles laid for what is chosen, a keyed stage for a thing added or removed), PF3
(a slide is saved, not the presentation, and nothing is read back). Each carries a budget of counts that the unit tests hold (part 5, D7):
one nudge draws one thing, makes under 10 KB of text, reads nothing from storage and writes one slide.

## 2. Performance leaks: every finding

Numbered P1 to P20. P1 to P6 are part 1's causes (the slide). The others:

### P7. Opening a dashboard works everything out and draws everything (Chargeback: 8 tiles, 38,664 lines)
Counted (`calls.js laptop dashboard`): **4.55 million function calls**. `cube` runs 18 times and its older copy `agg` 34 times, each a pass
over all 38,664 lines (the measures' `add` runs 2.67 million times); the chargeback block is parsed again (2.4 MB: the home had parsed it
already); `JSON.stringify` is called 44,217 times and makes 4.1 MB of text, 38,664 of them to find lines that stand twice; the ideas offered on
the tiles try the living blocks against every tile (the blocks' `figs` 480 times, their `fits` 9,600 times); every tile is drawn, in view or not.
One long task: 341 ms on a laptop, 1.9 s on the phone profile (medians of three; one pass 2.4 s). By own time on a laptop: `cube` 53 ms, `agg`
40 ms, sizes read while drawing 30 ms, `JSON.stringify` 19 ms, `JSON.parse` 15 ms. Coming back to a dashboard already drawn works its summary
out again (`agg` 11 times, 0.55 million calls: 70 to 150 ms on a laptop, 0.4 to 0.8 s slowed). On the phone profile the first opening of
People takes 2.8 s (one task of 2.6 s) and of Projects 2.5 s; each parses the chargeback lines again, and so do the Executive summary (0.67 s)
and the Americas page (0.52 s).

### P8. One change on a dashboard's editing screen draws the whole page again
`render()` empties the page and builds it again (`app.textContent = ""`, `templates/views/lib/explore.js:639-690`); `refresh()` after every change
of a tile calls it (`templates/views/lib/widgets/kpi.js:929`); `board()` (`templates/views/lib/widgets/reading.js:449-512`) draws every tile and works
out the tiles of other tabs too "for its alerts" (`:469`). Counted (`calls.js`, the form or the width of one
tile changed, or Undo): `render` runs **twice** (the page under the editing screen and the screen's own copy), `cube` 15 times, 2.27 million
function calls, 430 KB of text made in about 1,010 calls, the blocks' `figs` 60 times for the ideas: one long task of 200 ms on a laptop and
1.1 s slowed. Choosing a tile builds its pane (1,024 elements): 104 ms on a laptop, 560 ms slowed.

**It got slower since the first audit.** The first audit's page and today's, alternately, three passes each on the slow profile (median, ms
to usable):

| Action | First audit's page (`24b0a7c8`) | Today (`022c922b`) | |
|---|---|---|---|
| The Charts step of a file | 1100 | 1491 | +36% |
| The dashboard made from the file, opened | 1038 | 1279 | +23% |
| A tile chosen | 249 | 392 | **+57%** |
| A tile's chart type changed | 505 | 653 | +29% |
| A tile moved | 674 | 1052 | **+56%** |
| Done (the editing screen shut) | 370 | 432 | +17% |
| A ten-slide presentation made | 623 | 762 | +22% |
| A slide's editing screen opened | 453 | 629 | +39% |
| Present started / next slide at most | 241 / 247 | 195 / 214 | better |
| JS memory after the dashboard and its editing screen | 24.9 MB, 7,531 elements, 2,754 listeners | 30.0 MB, 8,775, 3,395 | +5 MB |

### P9. The start reads and compiles far more than the home shows
- **Data read to draw the home** (`moments.js`, the same on every profile): 7.7 MB of JSON parsed: the chargeback lines (2.4 MB, kept by
  the home, `templates/views/home.js:194-195`), the leadership page with its photographs **twice** (1.4 MB, `home.js:291`: `other("lt-data")` is
  not kept), the front page's own block three times and written back once (0.55 MB each time, by `coUse` and `applyTheme` of the shell and then by the
  home; 545 of its 551 KB are nine pictures written into it), the icons' block (0.36 MB) and the icons unpacked from it into 1.7 MB of text
  and parsed (`templates/icons.js:48`).
- **Program**: 6.47 MB compiled at start, 33% of it used for the home; 176 ms compiling and 318 ms running on a laptop (four times that on a
  phone). The least used: the editing screen 921 KB (3% used), the explorer 666 KB (2%), presenting 250 KB (6%), the presentation package
  151 KB (2%), the theme reader 103 KB (9%); the Help's book (1,063 KB) and the register (187 KB) are data run as program at start.
  Together about 260 of the 494 ms.
- **Order**: the script that draws the first screen (`shell-app`) starts at byte 9.58 MB of 12.2 MB: 3.22 MB of the 3.97 MB that travel
  come before it. On the phone profile nothing can be painted before 3.4 s. What the home needs (its styles, the shell, its own script and
  block) is 1.45 MB of the 3.97 MB, and under 1 MB once the pictures stand in blocks of their own.
- **Measured** (three passes, median):

  | | Laptop | Phone |
  |---|---|---|
  | Page downloaded | 0.18 s | 3.4 s |
  | First paint | 0.37 s | 3.3 s |
  | The home usable, first visit | 0.61 s | **5.2 s** (5.1 to 5.25; blocking 1.7 s, longest task 0.8 s) |
  | Chargeback usable, from the home | 0.35 s (one task of 0.34 s) | **2.05 s** (1.8 to 2.2; one task of 1.9 s) |
  | Back to the home | 0.09 s | 0.47 s |
  | The home usable, repeat visit | 0.44 s | 2.7 s (first paint 1.0 s) |

### P10. Every return to the home reads and draws it again
Each time (`moments.js`): 1.5 MB of JSON parsed (the leadership page twice, the roster twice) and one long task of 90 to 200 ms on a laptop,
550 to 580 ms on a phone; on a wide screen also 6.3 MB read from the browser's storage in 98 reads. Who asks (`moments.js`, its `asked`): `team` of the home
(`templates/views/home.js:290-291`) parses the leadership block twice per drawing; `plDue` (`templates/shell/slides.js:666`) asks `plGet` (`:598`) 21 times,
each a read of the whole of `portal.canvas` (287 KB once the Organization pages have been opened: they are carried into it).

### P11. Pages opened again, and the Organization section
- Opening one of the Organization pages again reads 7 to 12.6 MB from storage in 81 to 147 reads and parses the front page's block again
  (552 KB, nine pictures); 50 to 180 ms on a laptop.
- **The Organization section, first opened on a laptop**: 13.5 MB of JSON parsed (the chargeback lines three times, the sections' block 117
  times), 6.8 MB of text made, **116 MB read from storage in 2,438 reads**, 2 MB written, one long task of 753 ms; opened again: 43 MB read in
  343 reads. On the phone profile the same page reads 26 KB: the cost is the row of small slides a wide screen shows. Who asks: `plOwn`
  (`templates/shell/slides.js:730`) -> `plGet` (`:598`) -> `cvRead` (`:194-200`), which reads the whole of `portal.canvas` at every call to see whether
  it changed: 576 reads on the first opening (114.6 MB), 80 on the next, `plDue` and the shell's own top level 62 more. The chargeback lines
  are parsed once each for the small slides of the Executive summary, the Americas page and People.
- After that one page the app holds 40 MB of JS memory (12 MB on the home), 9,000 elements and 2,600 listeners.

### P12. Stillness
Five seconds without a touch (`idle.js`, laptop; a callback is one `requestAnimationFrame` answered, several tiles ask in the same frame):

| Place | Animation callbacks | Layouts | Work in 5 s |
|---|---|---|---|
| The home | 391 | 287 | 514 ms (a tenth of one processor; about four tenths slowed) |
| A dashboard; a slide read; the editing screen with nothing, a shape or a block chosen | 0 | 0 to 5 | under 20 ms |
| A slide read that holds a living block | 258 | 255 | 615 ms |
| The same slide presented | 241 | 238 | 488 ms |
| The home again, after all of it | 294 | 265 | 634 ms |

The home's turning tiles and counting figures run on every frame for as long as the home shows (`templates/views/home.js:146, 198-200`); they
stop when the tab is hidden (`:199`), not when nothing on the screen is changing. A living block draws every frame while it plays and plays
again for as long as its slide shows.

### P13. Leaks (`leaks.js`, 20 and 40 rounds, the garbage collected each time)

| Gesture, once | Elements left | Listeners left | JS memory left | Timers left |
|---|---|---|---|---|
| A slide's editing screen opened and shut | **1,504** | **524** | 195 to 225 KB | 0 |
| A dashboard's editing screen opened and shut | **425** | **90** | 92 to 133 KB | 0 |
| The Steps window opened and shut | **510** | **64** | 41 KB | **4** (13, 93, 173 after 0, 20, 40 rounds) |
| A presentation started, one slide on, ended | 60 | 0 | 20 to 31 KB | 0 |
| A thing chosen; an arrow key; Settings opened and shut; every page in turn | 0 | 0 | 0 | 0 |

Each grows by the same amount in the second twenty rounds as in the first: kept, not waiting to be collected. The timers are `alive` of
`templates/editor/stepgal.js:70` (the first audit's finding 11, now counted: four per opening, each firing for ever). **What stays of a slide's
editing screen is the screen itself**: a count of the elements alive and off the page after 3 and after 8 rounds found 2,016 and then 4,161
under layers `#ed` (about 430 HTML elements a round, the drawings beside them), and 841 then 1,140 under the page of slides' wrapper
(`.dk-wrap`). What holds each closed layer was not traced (`shutNow`, `templates/editor/head.js:740-757`, takes its page-level listeners off
correctly); candidates read in the code are the watchers a panel sets on itself and never lets go (`templates/panel.js:176, 501, 508`) and the
lists of those who listen to the language, the theme and the history. Over the leak test the app went from 50 to 78 MB; the first audit's
soak of three minutes (pages in turn, an editing screen every fourth round) rises from 66.5 to 68.7 MB. The first audit found no leak because
switching pages does not leak; the editing screens do.

### P14. The stylesheet is copied into every view
After the home and one section: 93 `<style>` elements in 23 shadow roots hold **7.6 MB of stylesheet text** (the 319 KB portal stylesheet and
its copies, `templates/shell/views.js:126-135`, `templates/shell/settings.js:52-90`), as the first audit found (6.8 MB then). The show already shares
one parsed sheet (`templates/present/show.js:10-30`).

### P15. The offline copy
The service worker (`engine/build/app.py:110-124`) asks for the page twice when it installs (`./` and `index.html`: 3.9 MB more on a first
visit), always asks the network first (so a repeat visit waits for the network and then reads all 12 MB again: the home usable after
0.44 s on a laptop and 2.7 s on the phone profile) and writes every answer into its store again, the 12 MB page included, on every visit. Scripts written into the page are compiled afresh at every visit: a
browser keeps the compiled form only of scripts that are files of their own.

### P16. Nothing holds the ceilings
`tools/perf/run.js` is named by no check, skill, rule or job (searched in `.claude/`, `.github/`, `tests/`, the handoff). Run once here it
failed eleven lines on today's `main`; measured three times, two stay above their ceiling by the median (a tile chosen 392 against 350, a
tile moved 1052 against 950) and the table of P8 shows the rest drifting towards theirs: real, not noise. Times are also the wrong thing to
hold step by step: one run is noisy by a quarter (the dashboard made from a file read 1184 to 3487 ms over nine passes).

### P17. What the browser keeps
Every presentation's slides live under one name (`portal.canvas`); pictures put on slides are kept inside it as text. Opening the
Organization section once on a wide screen carries its pages into it: 287 KB; the soak ended with 406 KB kept, 201 KB of it one ten-slide
presentation. The browser gives about 5 MB; when it is full every change says "Not saved". Each read of a name hands back a new copy of its whole
text, which is why 2,438 reads cost 116 MB.

### P18. The build and the checks
The build 2.8 s and repeatable (a fresh build left `site/` unchanged). The unit tests: 354 in 1 min 51 s, all passing with this page and the new scripts in place (3 skipped). The walkthrough is 24,474 lines and about 2,700 checks, over
twenty minutes, and waits by the clock far more than by what it waits for (the first audit's remark stands).

### P19. The downloaded file
Its scripts are scrambled, written in base64 and run through `eval` (S10): a third larger, slower to open, and closed to any content policy.
The first audit's finding 1 (an error on every dashboard of a downloaded file) was mended by WK1 and is guarded (`tests/test_parts_names.py`).

### P20. Smaller ones
- The reading tools turn every line into text to find lines that stand twice (38,664 calls, 4 MB of text) at a page's first drawing
  (`templates/views/lib/widgets/reading.js:63-64`); kept afterwards while the lines are the same (`QKEPT`).
- The ideas offered on tiles try every living block against every tile at each drawing (the blocks' `figs` 480 times on opening Chargeback, 60 times
  at every change of a tile).
- `ctx.data` parses a block again at every call (`templates/shell/views.js:4`): the chargeback lines once per page that shows them
  (Chargeback, Projects, People, three Ops blocks) and again by the reader (`templates/ingest.js:1727`).
- Two memories by the clock (1.5 s; `templates/editor/drawing.js:473-477`, `templates/editor/blocks.js:372-375`): slow when the answer is old,
  stale when it is young.

## 3. Security leaks, ranked by severity

How to read this part. *Proved* means it was run here: on the store's own code (`functions/api/store.js` imported as it is), on the built page in a
browser, or as the exact command of the code in a scratch folder, each time with a harmless marker (a variable set, a file written). *Read* means
it was traced in the code and not run. The proof inputs are left out of this page on purpose (the page is kept in the repository); the
coordinator can have them. Nothing was sent to the live app, to the store or to any service. What only the host's settings can answer is listed
as questions at the end of this part.

| | Finding | Severity | State |
|---|---|---|---|
| S1 | A person who uploads data files can run a program inside the refresh job, which holds every secret and may push to `main` | Critical | proved |
| S2 | One signed-in person can store a script that runs in every other reader's page (the shared emblem) | High (Critical if S3's questions are answered badly) | proved end to end |
| S3 | Who is asking is taken from a header nobody checks, the roles fail open, and the preview addresses may be open | High | read; the host's settings decide |
| S4 | An uploaded HTML export is published as it is, as a page of the app's own address | High | read |
| S5 | A backup file from someone else runs script after Restore | Medium to High | proved (the emblem); read (a cover's kept drawing) |
| S6 | The assistant is an unmetered way to spend the owner's key | High with S3, else Medium | read |
| S7 | The jobs hand every secret to every step; a settings file can send any secret to an outside address | Medium | read |
| S8 | Any signed-in person, a viewer too, can erase the shared actions and the trail for everyone, for good | Medium | proved on the store's own rule |
| S9 | The offline copy keeps signed-in answers and the whole page on the computer, and answers from them | Medium | read |
| S10 | No protective headers, no content policy; three outside scripts run unchecked; a downloaded file runs its code through `eval` | Medium | read |
| S11 | The first company's real data stands in more places than the plan says | For the owner to judge | counted |
| S12 | Smaller ones (twelve) | Low | read |

### S1. A data uploader can run a program in the refresh job (Critical, proved)
- **What**: the refresh job reads the newest file of each folder of the data repository. To learn which is newest it runs `git log` *inside that
  folder* (`engine/inbox.py:42-52`, `_when`: line 46, `cwd=str(path.parent)`; called for every file of the folder by `newest`, `:55-58`). A folder that
  itself carries git's own files (a `HEAD`, a `config`, `objects/`, `refs/`) is taken by git as a repository of its own, and its `config` is obeyed.
  A `config` can name a program for git to start. The files are ordinary files: no special right is needed to commit them.
- **Proved**: in a scratch folder laid out as the job lays it (`opsdata/Chargeback/` inside a checkout), the exact call of line 46, with git
  2.43 at its defaults, started a command named by the folder's own `config`; the command saw the environment of the step (a marker variable
  was written out by it).
- **What it reaches**: the step's environment holds every secret of the repository at once (`CONNECTOR_SECRETS: ${{ toJSON(secrets) }}`,
  `.github/workflows/refresh-data.yml:53`): the token that decides who may sign in, the mail password, every connector's secret, the data
  repository's token. Both checkouts keep their tokens on disk (no `persist-credentials: false`, `refresh-data.yml:34-44`) and the job may write to
  `main` (`permissions: contents: write`, `:20-21`), which is what the live app serves.
- **Who**: anyone who can put files into the data repository: by the owner's design the people who must never see the code ("I don't want to
  give access to code to anyone", `engine/inbox.py:28-30`). Not known from here: whether the hosted runner's git behaves as 2.43 does (its default
  has not changed in the versions known here), and whether uploaders can create folders with those names through the web upload (a push can).
- **Fix (small)**: ask the enclosing checkout by name, never the folder (`git --git-dir=<opsdata>/.git --work-tree=<opsdata> -c safe.bareRepository=explicit log … -- <path>`);
  give the step only the secrets `connectors.json` names, one by one; `persist-credentials: false` on both checkouts; ignore in `newest` any
  entry that is not a data file (a known extension). A check: the folder with git's files in it is read and nothing is started.

### S2. A stored script for every reader, through the shared emblem (High, proved end to end)
- **What**: the company's settings in the shared store may carry an emblem as SVG text. The store keeps it after taking out only whole
  `<script>…</script>` pairs (`functions/api/store.js:147`). Each browser takes the settings (`templates/shell/shared.js:149`, `coTake`), cleans the
  emblem by searching for bad words (`templates/brand.js:1494-1497`: script and foreignObject pairs, a handler only when a space stands before it,
  a `javascript:` address only when quoted and spelt plainly; anything after `</svg>` is kept), writes it into the `mark` of every data block
  (`templates/shell/themes.js:12-20`, `coUse`) and 23 places then set it as markup: `markBox.innerHTML = D.mark` in 21 views (`templates/views/home.js:494, 511, 775`,
  `overview.js:57`, `executive.js:60` and the others), `templates/present/mode.js:138`, and raw into downloaded files (`templates/shell/views.js:524, 532`).
- **Proved**: the store's own `onRequest` was given one person's save and then served a second person's browser the built page (a stand-in KV,
  `site/roles.json` as built). A drawing with a handler came through the store's rule and the page's cleaner unchanged; the second person's page
  kept the settings, opened again by itself, and on opening the Organization section the first person's marker ran 28 times, on the app's own
  address, with no click. Six kinds of markup pass both cleaners (run on the two rules by the reviewer; one of them run
  end to end here).
- **What it reaches**: everything that reader's page can: the files they uploaded (kept in the browser), the drive tokens of the visit, the store
  and the assistant in their name. It stays in each browser's own record and is sent on by later honest saves (`themes.js:289`); a file downloaded
  from that browser carries it.
- **Who**: any "editor". With the roles as built (`site/roles.json`: both lists empty) that is every signed-in person; with S3 possibly anyone.
  No screen sets an emblem any more (`themes.js:10-11`: "no screen changes it since item i"), so nobody loses a capability by closing it.
- **The same pattern costs time too (proved)**: the strip of `<script` pairs is quadratic on many unclosed openings: 5, 20, 80, 322 ms for 35,
  70, 140, 280 KB; the store accepts 2.2 MB, which each browser would then chew at every start.
- **Fix (small)**: an emblem is a picture, shown with `<img>` from a data address, or rebuilt from a parsed drawing through an allow-list of
  drawing elements and attributes (as `PORTAL.canvas.svgOf` already does for outlines, `templates/canvas/forms.js:652-727`), in the store and in
  the page, also for a record already kept. A check with the six kinds.

### S3. Identity from an unchecked header, roles that fail open, previews (High; the host's settings decide)
- **What**: both functions take the caller's address from the header `cf-access-authenticated-user-email` (`functions/api/store.js:613`,
  `functions/api/assist.js:79`) and never verify the sign-in proxy's signed token. `editor()` answers yes when the roles cannot be read
  (`store.js:516`, `assist.js:28`: `if (!roles || typeof roles !== "object") return true;`) and when both lists are empty (`store.js:518`); `site/roles.json`
  is built with both empty. So today a request with *no identity at all* is an editor (run: `editor(null, "")` and `editor(empty lists, "")` are
  both true). The store's main read needs no identity (`store.js:620`).
- **Why it matters**: the roles are read from the static files of the *same deployment* (`store.js:526`), so every older deployment and every
  branch preview keeps its own roles file and its own function code while sharing the store and the key where those are bound.
  `docs/data-home.md:60-61` says of the preview addresses: "Worth checking … whether the preview addresses are behind the sign-in too: today they
  carry the real data."
- **If any address that serves the project is not behind the sign-in**, anyone on the internet reads the actions, the trail and people's
  addresses, writes all of it (S2 then needs no account), spends the assistant's key, and reads the page with the real data. Then this is Critical.
- **Fix (small to medium)**: verify the proxy's signed token in both functions (its keys, its audience), take the address from it, refuse when
  it is absent; refuse when the roles cannot be read; an editor for the main save.

### S4. An uploaded HTML export becomes a page of the app (High, read)
`engine/ingest/chargeback.py:269-280` (`keep_detail`) copies an HTML export "as it is, with one link back" to `site/chargeback-detail.html`; the
refresh job commits and serves it (`refresh-data.yml:61-70`), the Chargeback page links to it (`engine/build/chargeback.py:18`,
`templates/views/chargeback.js:76`). Whatever script that file holds runs on the app's own address, beside the store and the assistant, for every
reader who opens "detail"; the offline copy then keeps it. Who: a data uploader. **Fix (small to medium)**: never copy a source page into
`site/`; build the detail from the rows read, with the app's own page.

### S5. A backup from someone else (Medium to High, proved)
Restore writes every record of the file back as given (`templates/shell/documents.js:1165-1186`, `templates/workspace.js:259-266, 282-284`,
`templates/ingest.js:1691-1694`); only some are cleaned when used. **Proved**: a backup holding an emblem (S2's kind) was given to the app's own
restore rule; after the page opened again, its marker ran 29 times on the Organization section. **Read, not run**: a cover's kept drawing (`screen`)
is set as markup with no cleaner (`templates/shell/themes.js:36-45, 92-110`, `templates/present/mode.js:267, 285`). "Continue from my drive" takes the
same path. **Fix (small to medium)**: on restore keep only the shapes the app knows; never trust a kept drawing: read a cover or closing again
from its own bytes, or drop it; S2's fix for the emblem.

### S6. The assistant spends the owner's key without a meter (read)
`functions/api/assist.js`: a body of 1.5 MB, 80 messages, `max_tokens: 16000`, the costliest tier of model, adaptive thinking (`:19, :92`); no limit
per person or per day, nothing kept, no user id sent on. The checker of a conversation (`:52-75`) looks at the kinds of blocks only: what stands
inside a tool's answer is not checked (pictures or documents pass), assistant turns can be invented, so the fixed instructions are a soft limit:
anyone the function takes for an editor has a general model at the owner's cost. What leaves the app: the rows and figures the tools read
(people's names among them) go to the model's provider while someone asks. **Fix (medium)**: a budget per person and per day kept in the
store, a smaller body, words only inside a tool's answer, a hashed id sent on. In the page the answers are drawn as plain text and no tool
changes anything without a person pressing Draw (`templates/assist.js:433-439, 472-476`): sound.

### S7. Every secret to every step (read)
`refresh-data.yml:53` and `email-report.yml:30` hand the whole bundle (`toJSON(secrets)`); `access.yml:34` and `refresh-data.yml:31-32` set secrets
for the whole job, so the test step and the setup actions see them. `engine/pull.py:98` takes any name as a connector's secret and sends it to
the connector's address (`:133-143`); `engine/report.py:34, 123-125` the same for the mail. A change to `connectors.json` or `report.json` alone can
therefore send any secret out. No protected environment: anyone with write access can start `access.yml` from a branch of their own and change
who may sign in. The actions are pinned by tag, not by commit. **Fix (small)**: secrets named one by one per step, an allow-list of secret
names per connector, protected environments bound to `main`.

### S8. The shared actions and the trail can be erased by anyone signed in (Medium, proved)
The stamps are the sender's (`store.js:37, 43, 49`), the newest win and the lists are cut at 300 and 500 (`:56, :65-66`), and the main save checks no
role (`:621-628`). Run on `merge()`: one save with removal stamps of the year 2099 left 0 of 3 real actions, and they stayed gone when their
author sent them again; 300 actions stamped 2099 pushed every real one out; three saves of 200 trail lines stamped 2099 pushed the real trail
out. Two saves at the same moment also lose one (read, merge, write with no version: `:619, 627-628`). **Fix (small)**: the store sets every
stamp and refuses one later than now; an editor for the main save; a version checked before a write.

### S9. The offline copy (read)
`engine/build/app.py:119-123` (the service worker): every same-address GET that succeeds is kept: the store's answers (people's addresses among
them), the proxy's answer of who is signed in (`/cdn-cgi/access/get-identity`, asked at `templates/shell/shared.js:96`), a cover's file parts of up to
20 MB each, and the 12 MB page with all its data. Nothing is cleared at sign-out, so the installed app opens without a sign-in on a shared
computer. When a request fails, the fallback `caches.match(e.request, { ignoreSearch: true })` may answer with the kept answer of *another*
question of the same path, or of the person before. **Fix (small)**: never keep `/api/` and `/cdn-cgi/`; no `ignoreSearch` but for the page;
one key for the page; clear at sign-out. (Its cost in time is finding P11.)

### S10. Headers, outside scripts, `eval` (read)
- No `_headers` file and no policy in `templates/shell.html`: no content security policy, nothing against being framed, no `nosniff`. A policy
  would have stopped S2's handler. It is within reach: the page has about 77 inline scripts whose hashes the build can write, no inline
  handlers, no `eval` in the app.
- Three scripts come from outside with no check of their content: a presentation-writing library from a public package address, version
  pinned, no integrity value (`templates/views/leadership.js:434-439`, loaded at `:520`); two unpinned scripts of the first drive provider
  (`templates/shell/drive.js:23`). They run with everything the reader keeps.
- A downloaded file runs all of its code through `eval` (`templates/shell.html:27`, `PORTAL.run`): each script is scrambled with a fixed key and
  written in base64 (`templates/shell/views.js:272-279`). The key stands in the same file, so it hides nothing from anyone who looks; it makes the
  file a third larger and slower to open (the first audit: 0.8 s more on a phone), and no content policy can be given to such a file.
- An editor can store bytes of any kind under any stamp, up to 20 MB a part, that nothing removes and that are served from the app's address
  without `nosniff` (`store.js:538, 545-547`): room filled without limit, and a way round a later policy.

### S11. Where the first company's real data stands (for the owner to judge)
`docs/data-home.md:22-30` records that the real data was copied to a private repository and that here it is "still here, unchanged". Counted in the
tracked files of this repository, without opening or quoting any of it:
- `data/chargeback.json`: everyone who charged time by name and id, their managers, amounts and hours per person, month and project; `data/resources.json`
  the support team; `data/leadership.json` with `assets/people/` the leaders with portraits; `inbox/` (one workbook of 18.8 MB), `sources/`.
- `site/index.html` (all of it, portraits included), `site/snapshots/2026-10.html`, `site/chargeback-detail.html` (lines to the person).
- `docs/history/artifacts/portal-published.html` and `preview-v28.html` (each the whole portal as it was published, with the same people);
  517 screenshots under `docs/` (not opened).
- Outside the repository: the published artifact (one current and three retired addresses in `portal.config.json`), the preview addresses (S3),
  each downloaded portal file, each offline copy (S9), and the assistant's requests (S6).
- `portal.config.json` also holds the first drive provider's public client id and browser key (public by their nature; whether the key is
  limited to the app's address is the owner's setting). No password, token or private key was found in the tracked files.

### S12. Smaller ones
1. A link from a page's own texts kept in the browser or in the artifact's database is used as it stands (`templates/views/lib/edit.js:46, 201-206`
   to `templates/views/overview.js:73`, `capabilities.js:42`): a `javascript:` address would run on a click. Read. Fix: `#name` links only.
2. A theme picture's address is tested by its beginning only before it is written into a markup string (`templates/present/shapes.js:63-66, 195`).
   Read. Fix: the strict rule at that place, or `setAttribute`.
3. The print frame is filled with the pages' markup and is not sandboxed (`templates/shell/views.js:623-625`): a second place where S2 and S5 run.
4. A live object (a slide's HTML file) is well locked (`sandbox="allow-scripts"` alone, a policy of its own, `templates/canvas/objects.js:417-429`); its
   advisory rule is easy to pass, which leaves it one request to an outside address (a sign that the slide was opened) and an endless loop.
5. CSV downloads do not disarm a cell that begins a formula (`templates/viewer.js:1256`, `templates/views/lib/kpihost.js:18`,
   `templates/canvas/tabletools.js:173`). Fix: a leading apostrophe.
6. `#constructor` and the like pass the router's test (`templates/shell/views.js:145`): a broken page from a crafted link, no script.
7. Pictures may be asked from any outside address named by data (`templates/views/leadership.js:55`, `templates/blocks.js:227` and others): a
   tracking request, no script.
8. Paths in data and settings are read by the build without holding them to their folder (`engine/build/leadership.py:14-19`,
   `engine/company.py:441, 474-478`, `engine/build/frontpage.py:23-26, 39-42`): a hostile data file could put a file of the build computer into the page.
9. The hashes of people's addresses in the page are unsalted SHA-256 (`engine/build/roles.py:21-22, 45-48`): an address guessed is an address
   confirmed. Empty today.
10. Every signed-in reader is given the address of whoever saved last and of each action's author (`store.js:534, 620, 629`).
11. Connectors: a redirect to another port or to plain http on the same host keeps the sign-in header; answers have no size limit
    (`engine/pull.py:147-158, 175-191`). The readers unpack a workbook whole with no limit (`engine/ingest/table.py:238-243`).
12. The drive picker's message listener checks the window and a random channel but not the origin (`templates/shell/drive.js:81-91`).

**Sound, checked**: the build escapes `<` in every data block (`engine/pages.py:29`, `engine/company.py:483`) and so does the page when it writes a
file; chart and table drawing builds no markup from data (DOM calls and `textContent`); a drawing of one's own is read into numbers only
(`svgOf`); logos are only ever pictures; the store's cleaners refuse `__proto__`; the mail report escapes its values and names no secret; no
`eval`, no `Function`, no string timers in the app; the assistant's answers are plain text.

**Questions only the owner's settings can answer**
1. Is every address that serves the project behind the sign-in: the main one, each branch address, each deployment's own address, any
   name of the owner's own? Is any path let through, do service tokens exist?
2. Does the sign-in proxy remove a header of that name sent by a caller? Which audience would the functions verify against?
3. Are the store and the assistant's key bound for previews as well as for production?
4. Who can push to the data repository, with git or only by the web upload? Can they change its job, which holds the shared token?
5. Is `main` protected, are the secrets in protected environments, who has write access?
6. Is the drive provider's browser key limited to the app's address and to the picker?
7. Are the four artifact addresses private?

## 4. The data's exactness: where a figure is made, and what a faster engine must keep

### 4.1 How a figure is made today
- **What is kept**: a line of `data/chargeback.json` is not a line of the source file. The reader groups the source lines by month and thirteen
  groupings, adds each group up and rounds it: `round(v[0], 2), round(v[1], 1)` (`engine/ingest/chargeback.py:236-237`; the browser's twin
  `templates/ingest.js:540`). 57,228 source lines became 38,664 kept lines; every kept amount is whole cents and every kept figure of hours whole
  tenths (checked on all 38,664: none is not). A file's own dashboard keeps its figures to four decimals (`templates/ingest.js:1201`). Months are
  texts ("2026-03") from the reader on; no date and no time zone enters any sum.
- **How it is added**: every sum is plain binary arithmetic, one line after the other in the lines' kept order:
  `add: function (a, r) { return (a || 0) + r[C.amount]; }` (`templates/views/lib/widgets/model.js:548-549`). `cube`
  (`templates/views/lib/widgets/lines.js:181-217`) keeps four separate running sums in one pass (the whole, each member, each member of the split,
  each cell); nothing is rounded until a figure is written.
- **How it is written**: whole units by `grouped` (`Math.round(Math.abs(v))`, `templates/views/lib/explore.js:124`), short forms by `money`
  (`:117-123`), two decimals in a tile's downloaded figures (`Math.round(v * 100) / 100`, `templates/views/lib/widgets/kpi.js:256`).
- **Nothing is remembered**: there is no kept answer of `cube` anywhere; every drawing works every tile out again (`explore.js:643`), tiles of
  other tabs included, "worked out for its alerts, not shown" (`templates/views/lib/widgets/reading.js:469`). Two memories go by the clock and can
  serve an answer up to 1.5 s old (`templates/editor/drawing.js:473-477`, `templates/editor/blocks.js:372-375`).

### 4.2 The order of adding already moves a figure today (proved on the data)
Binary sums of decimal figures depend on the order of adding in their last digits. That never shows at two decimals; it does show where a
figure is written in whole units and the true sum ends in exactly a half.
- (Step CL3, 22 December 2026: the totals of hours in this document are made up, of the same shape as the ones measured.)
- The total of hours as the engine adds it (line order) is 1234567.4999999998 and is written **1,234,567**. The exact sum (in whole tenths) is
  1,234,567.5, written **1,234,568**. A running total by month, a year to date or a forecast of the same hours adds the ten month totals
  instead and ends at 1234567.5: **1,234,568** (`kpi.js:124, 132, 30` against `lines.js:200`). So two tiles of one dashboard show the same total
  one hour apart today, and the big figure is the one that is off.
- The foot of "Every line" adds the lines in the order they are sorted (`templates/views/lib/widgets/more.js:94`): sorted by hours it says
  1,234,568, otherwise 1,234,567.
- Over 39,267 group totals of the sample (the whole, each month, each grouping, each grouping by month, 21 pairs of groupings): adding in
  another order changes the last digits of 4,556 amounts and 460 hours; written in whole units, 35 amounts and 22 hours move by one; written to
  two decimals, none. Adding a group from its months' sub-totals (what a kept cube of months would do) moves 5 whole-unit amounts and 12
  whole-unit hours. (The second reviewer's count, `order.py` and `disp.js` in its scratch folder; the three figures above were run again here.)

**What follows for any faster way**: a kept cube, an update of a sum instead of adding it again, or sums made on several threads change the
order of adding. With today's binary sums that would move about one whole-unit figure in a thousand by one. So the design has two honest
ways, and they can follow one another:
- **A. The same additions in the same order, only faster** (columns, kept answers): every figure the same to the last bit, proved by
  comparing each number with `Object.is`.
- **B. Exact decimal sums** (whole cents, whole tenths, whole ten-thousandths for a file's figures, added as whole numbers): every sum is then
  exact and the same in any order, the page can no longer disagree with itself, and cubes, updates and threads become safe. It changes a
  handful of whole-unit figures by one, *to the right figure* (the 35 and 22 above are the upper bound on this data); each is listed for the
  owner before anything is switched. This is a decision of the owner's: "exactly as today" and "exactly right" differ in those few figures.

### 4.3 The same figure made in more than one place
| Figure | Made by | Can they differ today? |
|---|---|---|
| A page's totals and breakdowns | `cube` (tiles); `agg`, `total`, `ranked` (`explore.js:140-176`: the slide summaries and the filter lists, an older copy of the same arithmetic) | no (same order), but two copies |
| The home's and the executive page's figures | the build, rounded to whole units (`engine/build/frontpage.py:102-118`); with a saved filter or an upload the browser's `front` (`templates/ingest.js:550-585`) | yes: vendors 12 without a filter and 32 with one that lets every line through (the build keeps the largest twelve, `chargeback.py:259`); the home follows a saved filter, the executive page and the mail do not |
| The mail report | `engine/report.py:68-75`, Python's own rounding | yes on an exact tie: 1,125,000 is "1.12M" in the mail and "1.13M" on the page |
| A downloaded file's tiles | `templates/viewer.js:75-89, 448-456`, its own code by the owner's choice (observation 271) | yes in three small ways: a what-if mark kept at zero for a member below zero (`viewer.js:329` against `kpi.js:250`), members of zero left out (`viewer.js:450`), the order of "what changed" (`viewer.js:1263`) |
| Percent | three rules: `explore.js:126`, `templates/views/lib/kpihost.js:77`, the home's `Math.round` | yes: "0.0%" against "0%", "-12%" against "13%" for the same value |
| Short money | two rules: `explore.js:117-123` and `templates/views/home.js:26-31` | yes: 5,432 is "5.4k" on a dashboard and "5k" on the home |
| Kept pre-sums in the data (`vendors`, `costCenters`) | summed from source lines, then rounded | some cost centres differ at two decimals from the same sum made from the kept lines; only their counts are shown today |

### 4.4 Smaller faults seen on the way (each a figure that is or can be wrong today)
1. A tile's downloaded figures are rounded with `Math.round(v * 100) / 100`: 1.255 becomes 1.25, -0.125 becomes -0.12 where the screen's rule
   gives 1.26 and -0.13 (`kpi.js:256`); it bites on worked-out values (a rate, an average, a forecast, a what-if), not on kept sums.
2. Tier edges of the short form: 999,999 is written "1000k", 9,999.5 "10.0k" (`explore.js:119-122`).
3. "(-5)" is read as +5 by both readers (brackets make it negative, the minus turns it back: `engine/ingest/table.py:434-438`, `templates/ingest.js:288-290`).
4. The two readers differ on a cell with a line break inside ("(12" and a new line and ")": -12 in Python, no amount in the browser), on a
   number in a text column written with an exponent, and on "1e400", which the Python build writes as `Infinity`, a word the page cannot read.
5. Whether a comma is the decimal sign is decided over the amount and hours columns together (`chargeback.py:70`, `ingest.js:429-430`): hours
   written "7,5" make an amount "1,234" read as 1.234.
6. The bell's alert texts carry written figures and stay in the browser's storage after new data until each page is drawn again
   (`templates/shell/bar.js:80, 259`).
7. Names sorted by `localeCompare` with no fixed language (`lines.js:210` and nine other places): the order of members, and so which stand on a
   page of a list, can differ between two computers. Totals do not.
8. The unit tests that tie the kept chargeback data to a fresh read skip with today's data (`tests/test_portal.py:192-223`: its source file is
   not in `sources/`), so only the browser walkthrough holds the two readers together.
9. Read in the code, not run: a percent column of a file is multiplied by 100 when no row is above 1.5 (`kpihost.js:685`); a calculated column
   divides line by line and is then added up (`templates/views/sheet.js:33`); under a filter a member with a budget and no line in the months
   shown drops out of the budget's total (`model.js:725`).

### 4.5 What a faster engine must keep (the list a check holds)
1. Its input is the kept lines, never the source lines (they were rounded group by group).
2. Each running sum (the whole, a member, a split member, a cell, the rest "~") adds its lines left to right in the kept order; the whole is
   its own sum, not the sum of the members (way A), or every sum is exact (way B).
3. Nothing is rounded between adding and writing; each place writes with its own rule, tier edges and the three percent rules included.
4. Worked-out figures keep their formula and their order: a running total from the month totals, a share against the whole's own sum, a pie's
   share against the sum of the members shown, a what-if as the whole times the factor.
5. The largest n are found by a full pass over the tile's own lines; no "rest" when the members are n + 1 or fewer; never for months; the
   rest of a count of people is counted once.
6. Ties: the lower member first (its first appearance in the source); stable sorts; "~" last.
7. A person stands under one member (their latest month in the tile's lines, there the most hours, the first seen on a tie): it depends on the
   lines the filters let through.
8. A tile with a filter of its own ignores the page's filters and months; a slide's chart never follows its page's filters; unknown names in
   a filter are said, never dropped.
9. Each tile, drawn or not, leaves what others read: its figures for a download and the assistant, its alert for the bell, also for the tiles
   of other tabs.
10. The kept data stays byte for byte (the rounding at the reader, the order of lines, the members' order).
11. The downloaded file's viewer stays its own code, fed the same values.

**The check that proves it** (new, small): `cube`, `own` and the measures are lifted into a part with no page (as `figures.js`, `tabs.js` and
`dctl.js` already are), so Node can run the old way and the new way on the same data. One run compares, with `Object.is` under way A and to the
cent under way B, every tile of the three pages (29) under no filter, each single member (4,460), each month (10) and each run of months (55):
about 131,000 tile answers, in seconds, run by a unit test. `asRead()` (`reading.js:225-241`) already gives each tile's downloaded figures and
written words for the same comparison in the browser. Today the three checks named in the brief prove none of this: `tools/check-figures.mjs`
holds the rule of an average and a label, `tools/check-budget.mjs` the two budget readers on four files, `tools/check-fullscale.mjs` a zoom.

## 5. The design: a much faster app, every figure the same

Seven ideas. None puts a model in the loop (the scripts stay the only makers of pages), and none adds a second logic: each makes the one
engine faster or asks it less often. The owner's example ("only when that slide is in the presentation mode ... data can be retrieved") is
D1 and D3 together.

### D1. A figure is asked once: the ledger
Every figure on the screen answers one question: *which data, which lines, which grouping, which measure*. Today nothing remembers an answer:
a tile asks again at every drawing, a block's card at every row, a slide and its small copy each for themselves. The ledger is one small
table per page: the question's signature -> the answer, valid for one **fingerprint of the data**. The build writes the fingerprint of each
data block (a hash: by the scripts, the same bytes every time); an upload in the browser makes a new one. A question is the description's
fields that change a figure and the filters in force, written in one fixed order.
- **Exact invalidation**: an answer is used again only for the same data and the same question; nothing goes by the clock (the two 1.5 s
  memories go). New data, a filter, a changed description are a new question.
- **Kept across visits**: the answers of a page's opening state are kept in the browser's own database under the fingerprint, so opening a
  dashboard a second time reads thirty small answers instead of 38,664 lines; the lines are read when a filter or a download first needs them.
- **Gain (counted)**: a block chosen and nudged asks the engine 158 times -> once (1.3 s -> about 30 ms on a laptop); a block
  added runs `cube` 1,483 times -> 3; a slide and its small copy ask twice -> once; a change of one tile on a dashboard's editing screen runs
  15 passes of `cube` -> that tile's; a dashboard opened again reads its answers; the ideas' trials (480 block figures per opening) are
  answered from the same few sums.
- **Exactness**: a kept answer is the same number, not a number made again. The check: every tile's figures with the ledger on and off are
  the same by `Object.is`, over the 131,000 answers of part 4.5.
- **Size**: small for slides (PF1), medium for dashboards (PF4). **Risk**: a field that changes a figure and is missing from the
  signature would serve a wrong answer: the signature is made from the description as cleaned by the engine's own `clean`, whole, and the
  check runs with and without the ledger.

### D2. The lines as columns, added in the same order
The lines are kept as 38,664 small arrays and added through accumulators under text keys (`a + "|" + b`). The same lines as sixteen columns
of whole numbers and two of figures, the keys as whole numbers, the sums in typed arrays, **in the same line order**, give the same sums to the
last bit, faster.
- **Measured on the sample** (a model of the engine's loop beside today's way, each total compared with `Object.is`):
  - seven questions a dashboard asks (by month; by CoE; by CoE and month; the ten largest projects and the rest; by project and month; by
    person and month; the twelve largest cost centres by type): **31.3 ms today, 1.9 ms over columns** (each 5 to 47 times faster),
    **0 of 32,116 figures differ**; the columns made from the lines once in 5.2 ms;
  - one CoE picked: the filter 0.36 -> 0.05 ms, the sums over its 6,156 lines 1.0 -> 0.55 ms, 0 of 1,570 differ; people counted once by
    CoE: 1.33 -> 0.16 ms, no count differs;
  - the block as columns is smaller and quicker to read: 2.15 MB (399 KB as it travels, read in 9.8 ms) -> 1.77 MB (250 KB, 6.7 ms); in
    memory 1.66 MB against about 6.5 MB for the lines as arrays;
  - the same run shows why sub-totals are not way A: a month's total made from its CoE sub-totals differs in its last digits for 10 of 10
    months (by 4.4e-8 at most; never at two decimals).
  The model is `tools/perf/columns.js` (`node tools/perf/columns.js data/chargeback.json`): the loop of `cube` for a measure that adds up, not the
  engine itself; PF4 measures the engine.
- **Filters** become lists of line numbers instead of new arrays of lines.
- **Exactness**: way A of part 4.2: the same additions in the same order; the differential check of part 4.5 holds it.
- **Size**: medium (the engine's pure part lifted first, which the check needs anyway). **Risk**: the two engines side by side while the
  check runs must not stay: the old loop is deleted in the same step (one logic).

### D3. Compute what is asked, draw what is in front of the user
A tile is two things today done as one: its figures and its drawing. Apart, the figures of every tile (cheap after D1 and D2, and needed for
the bell, a download and the assistant, part 4.5 point 9) are made at once, and the drawing is made for the tiles in view first, the others
as they come near the screen or when the page is idle, a few at a time. After a change only the tiles whose question or look changed are
drawn again (each tile's node kept under its signature); the page is no longer emptied.
- **Gain**: the freeze on opening Chargeback (341 ms on a laptop, 1.9 s on the phone profile) is working out and drawing eight tiles in
  one task. With the figures from D1 and D2 (a few ms) and the three or four tiles in view drawn first, the first frame comes after roughly
  a third of today's drawing: about 0.1 s on a laptop and 0.5 s on the phone profile (estimated). A change of one tile draws one tile instead
  of the whole page twice (2.27 million calls; 0.2 s on a laptop, 1.1 s slowed): under 30 ms and under 0.2 s (estimated).
- **Exactness**: what is drawn is made from the same figures; a check compares every tile's written words and downloaded figures drawn at
  once and drawn late (`asRead()`).
- **Size**: medium. **Risk**: whatever reads a tile's drawing instead of its figures (a download of "what the tile shows") must be found
  and fed from the figures; the part redraw on slides found such cases (OL-2p's list of fallbacks).

### D4. A change touches one thing
On a slide: the gesture says which things it changed, so nothing is turned into text to find out; the stage draws those things (it does
already), the handles are laid for what is chosen, the pane is kept per kind of thing and paints the rows whose value changed, a card's rows
are built when the card is opened. The save writes the slide that changed under its own name (the browser's database, where a file's rows
already are), at an idle moment; the presentation as read is kept in memory with a version number, so nothing is read back to compare.
Pictures are kept once under a key, never as text inside a slide.
- **Gain**: part 1.3. **Exactness of what is kept**: a carry-over check: every slide of every presentation is the same values after the
  move to its own name, and a backup of before restores into the new shape.
- **Size**: large, in three steps (PF2, PF3). **Risk**: OL-2p's: a thing drawn alone that should have been drawn with others; its block of
  checks (the stage against a whole redraw) already guards this and is extended.

### D5. The page arrives in the order it is needed (still one file)
Nothing forces the first screen to wait for the last byte. The same single file, laid out so that the home's styles, the shell, the home's
script and the home's own block come first, and everything else after: the other pages' data, the pictures (in blocks of their own, named by
key), the Help's book as data, and the scripts of what is opened later (the editing screen, the explorer, presenting, the presentation
package, the readers) **as text until first used**, as `viewer-src` already is. The home reads only its own block (the build already writes
its figures there; the leadership names it shows are a few lines, not 0.7 MB of photographs).
- **Gain (estimated from the measured sizes and times)**: on the phone profile the first paint from 3.4 s to about 1.5 s (1 MB to travel
  instead of 3.2 MB before the shell starts) and the home usable from 5.4 s to about 3 s; on a laptop the start loses about 260 ms of the
  494 ms of compiling and running, and the 7.7 MB of data read falls to about 0.6 MB.
- **The offline copy**: the page asked for once; the kept copy shown at once and checked against the network in the background ("a new
  version is ready"); the store's answers never kept (S9). A repeat visit then costs what the home costs.
- **One decision for the owner, not a first step**: at the web address the scripts could also be files of their own beside the page (the
  browser then keeps their compiled form between visits), while the downloaded file and the artifact stay one file from the same parts.
- **Exactness**: no figure is touched. **Size**: medium to large (the build's order, the shell's loading of a part, one area at a time).
  **Risk**: a script that reads a block or calls a part before it has arrived; each part is asked for through one function that waits.

### D6. Exact numbers by construction (the owner's decision)
Way B of part 4.2: amounts as whole cents, hours as whole tenths, a file's figures as whole ten-thousandths, added as whole numbers. Every
sum is exact and the same in any order; the page cannot disagree with itself; cubes kept by the build, sums updated instead of added again,
and work on other threads become safe. **What the owner would see**: the few whole-unit figures that are off by one today become right (on
the sample at most 35 amounts and 22 hours of 39,267 group totals; the hours total 1,234,567 becomes 1,234,568); the list is shown first.

### D7. Budgets on counts, held by the unit tests
Times are noisy; counts are not. One script (`calls.js` and `moments.js` as they are, with a table of ceilings) run by a unit test in under a
minute, on every step:
- one arrow key on a slide draws one thing, makes under 10 KB of text, reads 0 KB from storage, writes one slide;
- one change of a chosen block or chart asks the engine once;
- opening a dashboard asks each different question once and reads each data block once;
- a change of one tile draws one tile;
- the home at rest asks for no frame; a return to the home parses nothing;
- an editing screen opened and shut twenty times leaves nothing;
- the start parses under 1 MB of data and compiles under 3 MB of program.
The first audit's times stay for the session's end (`run.js`), with the ceilings lowered as each step lands.

**Not proposals**: a model that picks or sums anything; a second engine for slides or for files (the downloaded file's viewer stays the one
exception the owner chose); a server that works figures out.

## 6. The proposed sequence (each step asked of the owner before it starts)

| Step | What it builds | What the owner will see | Gain | The exactness check | Size |
|---|---|---|---|---|---|
| **PF0** Close the doors | S1 (the job asks its own checkout, a step gets only its secrets), S2 (the emblem as a picture or through an allow-list, in the store and the page), S3 (the signed token verified, roles fail closed), S4 (no source page published), S8 (the store sets the stamps), S9 (the store's answers never kept offline) | Nothing changes on the screen | The three proved doors closed | Checks with the kinds of input that passed here; none touches a figure | Small, several places |
| **PF1** A figure asked once, on slides; the budgets | D7's check; D1 for a living block and a chart on a slide (their card, the stage, the small copy); the two clock memories deleted | A block chosen moves, sizes and undoes at once; adding one no longer stalls | The block's change 1.3 to 1.6 s -> about 30 ms on a laptop, 8 to 10 s -> about 150 ms slowed; adding one 6 s busy -> under 0.3 s | Each block kind's figures with and without the ledger, `Object.is` | Small to medium |
| **PF2** A slide's change touches one thing | D4, first half: no text made to compare; the pane kept per kind, rows painted by value, cards built when opened; handles for what is chosen; a keyed stage for add, remove and order; gallery windows shut cleanly | Choosing, nudging, adding answer at once on an older laptop | Slowed: a nudge 90 to 130 -> under 50 ms; a thing chosen 450 to 800 -> about 130; a table added 490 to 580 -> about 200; a table dragged without dropped frames | OL-2p's block (the stage against a whole redraw) extended; Undo's own check | Large (three or four small steps) |
| **PF3** A slide is saved, not the presentation | D4, second half: a slide under its own name in the browser's database, pictures by key, the presentation in memory with a version, no read to compare; a controller on several slides without the megabyte | Nothing but "Saved" sooner; no "Not saved" when many presentations are kept | Per change: four to five times the presentation read and written -> one slide written; no busy second after a drop | Every slide the same values after the carry; a backup of before restores | Medium |
| **PF4** The engine on columns, with the ledger | The engine's pure part lifted; the differential check; D2; D1 for dashboards; lines found twice once per data; a block parsed once | A dashboard opens and filters sooner | A dashboard's figures worked out in about 5 ms instead of about 95 ms on a laptop (the own time of `cube` and `agg`, 53 + 40 ms, against the model's 1.9 ms for seven questions), four times that on a phone; the lines read in 6.7 instead of 9.8 ms and 150 KB less to travel; 4 MB of text for the lines that stand twice made once per data | The 131,000 answers, `Object.is` | Medium |
| **PF5** A dashboard draws what changed and what is in view | D3 | A change on the editing screen answers at once; a long dashboard is there at once | Slowed: a tile's change 0.4 to 1 s -> under 0.2 s; the freeze on opening gone | Words and downloaded figures drawn at once against drawn late | Medium |
| **PF6** The page in the order it is needed | D5 with the offline copy | The home appears much sooner on a phone; a second visit opens at once | Phone: first paint 3.4 -> about 1.5 s, the home usable 5.4 -> about 3 s | No figure touched; the page's files compared block by block with today's | Medium to large |
| **PF7** Nothing left behind, nothing moving unseen | The three leaks (their holders found with a heap snapshot first); the Steps window's timers; the home still when nothing changes; one shared stylesheet | A long session stays as quick as its start | Memory flat; a tenth of a processor given back on the home; 7 MB of style text -> 0.3 MB | None needed | Small to medium |
| **PF8** Page to page | The home drawn again only when something it shows changed; the Organization section's small slides drawn as they come into view | Back to the home at once | A return to the home 0.1 to 0.2 s (0.6 s on a phone) -> a frame; the section's first open 0.75 s -> under 0.2 s | None needed | Small to medium |
| **PF9** Exact decimals | D6, if the owner chooses it | A handful of whole-unit figures change by one, to the right figure; the list first | The page agrees with itself; cubes and threads become safe | Every figure against the exact sum; the list of what changed | Medium |
| **PF10** The downloaded file | Its scripts as they are (no scramble, no `eval`), if the owner agrees; its size | A file opens sooner | A third smaller; 0.8 s sooner on a phone | The file's figures against the app's (U11's and FD3's checks) | Small |

The order is by what the owner feels and by what protects the rest: PF0 first; PF1 gives the largest felt gain for the least work and brings
the budgets every later step is held by; PF4 before PF5 (drawing late needs figures that are cheap); PF6 can run beside PF2 to PF5 (it
touches the build and the shell, not the engine or the editor).

## 7. Open, for the owner

1. PF0: now, before the guard, or with it? (The doors are open on `main` today.)
2. Exactness: way A only ("exactly as today"), or way B after it ("exactly right": a handful of figures change by one, listed first)?
3. The scrambling of a downloaded file's scripts: keep it (it hides nothing, costs size and time, closes the file to a content policy) or
   let it go?
4. At the web address: scripts as files of their own beside the page (faster repeat visits), with the one file kept for downloads and the
   artifact, or one file everywhere?
5. The seven questions of part 3 that only the host's settings answer.
