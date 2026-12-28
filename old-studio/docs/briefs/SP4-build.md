# SP4, the build record: what has no end moves only while it is in view, and without laying the page out (observation 476, the fourth of its five steps)

Section 17, part 11. Branch `claude/s17-SP4`, 23 December 2026, decisions 5700 to 5704 (`docs/adr/5700-what-has-no-end-only-in-view.md`).
The rule in full: `docs/reference/pages.md`, "What has no end moves only while it is in view"; in short `.claude/rules/pages.md`. The
analysis it builds: `docs/briefs/OB476-analysis.md` (part 4, row 4; cause 7). It holds for a dashboard, a slide, the home and a
dashboard's downloaded file, never for How to alone.

## What a person sees
- **Nothing but a page that is still.** A dashboard left alone asks nothing of the computer; scrolling and typing are not shared with a
  drawing that goes on unseen. Every motion looks as it did (below, "The look").
- **What moves without an end** (a loop, flowing dashes, a living block, a moving icon, the clouds) moves while it is in view, stands still
  when it is scrolled away or the page is put away, and goes on where it stood.

## Measured (the same way before and after)
Before: the branch of SP3 (`bcb9d5f` with main `acf6a5b`), the state this step starts from. The app as built, this session's container.

`node tools/perf/large.js 900`, How to left alone for five seconds:

| | Before | After |
|---|---|---|
| Right after a tab was clicked (a notice's three pulses still play, 4.8 s: they have an end) | 1.27 s busy, 300 layouts, 300 style passes | 0.37 to 0.55 s (two runs), 230 layouts, 230 style passes |
| What plays once has ended (the five seconds after those) | 1.02 s busy, 300 layouts, 300 style passes | 0.004 s, 0 layouts, 0 style passes |

Each tab of How to at rest, two seconds, its top and then its tiles in view: before 120 layouts and 0.14 to 0.52 s on every tab measured
(242 where a moving icon is in view); after 0 layouts, 0 to 3 ms, on every one. How to presented: 120 layouts and
0.33 s before, 0 and 0 after; under its editing screen 0 and 0. Sales: 0 and 0 (its animations were off the screen and
moved for nobody; they stand still now).

`node tools/perf/still.js`: every count as before (frames 0, timers 0 at rest; nothing left by a gesture; `styleKB` 0, `sheets` 3).
`node tools/perf/budget.js`: every count under its ceiling but `dash.addBlock` (`cube0` and `sums` 18 over 16), known on main and not this step's.

**Still busy at rest, and why**: right after a dashboard is drawn, the notices' three pulses (a shadow that grows, painted each frame, 4.8 s;
with them the browser lays the clouds' drawing out too). It has an end, belongs to what leaves the app soon and got no work of its own.
A living block, a town or flowing dashes in view: their own drawing is drawn anew each frame, the page is not laid out.

## What laid the page out every frame, and why
| What | Why | Mended by |
|---|---|---|
| The weather's clouds (`wx-drift`) | they drifted by `translate` on a part of an SVG: the browser lays that out each frame | `transform`; the cloud's own place on an inner group |
| The connectors of a dashboard (every one that has any) | their watcher of the grid's size was put on again at each laying, and a watcher put on tells the size at once: laid, told, laid, without an end | laid again only when a tile stands elsewhere than the lines were laid for |
| A moving icon of the library | its rule moves everything in the icon, the icon's own style element too, which is never drawn: that keeps the browser from moving the icon by itself | the style element left out |
| A slide's thing that goes to and fro | moved by `left` and `top` | `translate` from where it is drawn, as a dashboard's tile |

Found on the way: the connectors' loop also hid a fault of theirs: a line was laid to where a tile's breath had it at that moment. It ends
where the tile's cell is now, and it follows a tile that is moved until the tile has settled.

## After the coordinator's review: the place, never the thing's own box
The watcher first watched each thing's own box. A browser counts a thing as out of view as soon as its frame cuts it off, so one whose own
movement takes it out of its frame was paused there and never came back; one that begins outside never moved at all. Shown on `99cc67a`: a
shape that goes to and fro over the slide's edge stood three inches left of the slide in every reading, an uploaded slide's motion path from
outside stood paused in 60 readings of 60. Now in view is the place a thing moves in: the nearest frame that cuts it off; without one
(a dashboard's tile), or in a list that scrolls, the thing itself, with as much room round the window, across and down apart, as its own
movement carries it. What this reading costs as How to opens: 5 to 10 ms once. The gain stands: How to at rest 0 layouts, a tile, a slide or
a list scrolled away stands still.

## The look, before beside after
- The weather's three clouds at three moments each: the same place to a hundredth of a pixel. The truck of How to at seven moments: the
  same place and opacity in each part. A slide's shape along its way: the same place at the same moment.
- How to's top and its tab Shapes, icons and lines at 1440 light and dark, the top at 390, both builds side by side with every endless
  animation at one moment: the same but for the edges of the clouds (at most 11 points of the picture at 1440 differ visibly).

## Calls made, for the owner to confirm
1. A page left and opened again begins its stylesheet's endless motions anew, as before; only scrolling away and putting the page away
   keep their place.
2. A tile's breath no longer pulls the end of a connector with it (it moved by up to 0.4% of the tile, never meant).
3. A clock that is out of view is not written each second; it says the time the moment it comes into view.

## Where the code is
- `templates/endless.js` (new, `PORTAL.endless`: `take`, `sees`, `loop`; `placeOf`, `reachOf`), the page's first script (`templates/shell.html`), in a file by
  `engine/build/slice.py`.
- `templates/canvas/moving.js` (`noEnd`, `shown`, `carried`, `goesOn`, `eyed`, `loopy`; `lay`), `templates/motion.js` (`drive.stood`).
- `templates/views/lib/widgets/kpi.js` (`joinAt`, `joinGo`, `joinOff`, `joinPaint`, `moveBoxes`), `templates/weather.js` with
  `styles/portal.css` (`wx-drift`), `templates/icons.js` (`parts`).
- A line or two each: `figart.js`, `figs.js`, `editor/blocks.js`, `editor/stepgal.js`, `present/mode.js`, `views/home.js`.

## The checks
- `node tools/check-endless.mjs`: 47 checks (eight on things that cross their frame or the window's edge; six of them fail on `99cc67a`); with the cloud's old drift put back it fails on it. All 105 `tools/check-*.mjs` pass.
- The walk's block "SP4: what has no end moves only in view": 16 checks, on `.test/index.html` and on `site/index.html`; on the build before
  this step 11 of the first 14 fail, and the two the review asked for fail on `99cc67a`. SP1 (13), SP2 (12) and SP3 (15) pass on both pages.
- The neighbours, each alone, on `.test/index.html`, with their counts: One icon picker 15; A cover's animations 10; Connectors that stay
  joined 21; Connectors redesigned 13; TH-E 14; FR-D 6; Arrange Home Page 12; A dashboard downloaded as HTML 11; The motion engine 16;
  Recipes 16; Living blocks 23, on dashboards 20, their design options 23, process and cycle 20, waves 1 (10), 2 (11), 3 (11), 4 and 5 (3), 6 (4),
  L14 (4), L13 and L15 (3), L16 and L17 (3), L18 to L20 (3), Abilities 12, for every chart form 3, answers at once 11; The Steps and
  Controllers galleries 10; Shapes with dials 17; SH9 and SH11 8; One controller on several slides 10; CT7 3; The slide-only capabilities
  on a dashboard 18; Controllers on a dashboard 17; Looks, On click on a dashboard 22; The looks' row 20; A tile follows a controller 15;
  AF-F 11; FR-B (the presenter's remote) 6; SC-I 5; SC-G (the clock) 6; FR-G 6; FR-I 10; FR-J 11; FR-N 7; FR-S F31 7, F32 6; 441 8;
  Observation 460 10; A downloaded dashboard plays like the app 20.
- Looks (plan step L3): 21 pass, one fails (what is said after a look is added); it fails the same on the build before this step.
- After the review's mend, with main (#842 in it) merged in: SP1, SP2, SP3 (both pages) and SP4 (both pages) pass, and eighteen of the
  neighbours above again, those that ask the watcher or the mover, each with the count above.
- The unit suite, before the review's mend (after it only the tests of the files changed were run): 711 tests with main (8ebfc70) merged in: one fails, `tests.test_budgets` on `dash.addBlock` (18 over 16), known on main; one skipped.

## Not done
- What leaves the app soon got no work of its own: the notices' pulses, a tile's breath, beat and tremble and the weather are covered by the
  one rule; the clouds got two lines because they were the first cause of the layouts.
- The table's files are the data build's: marching edges round copied cells (`gd-march`, `styles/gridedit.css`) repaint each frame without
  a layout while cells are copied; the one watcher covers them. Nothing to mend there.
- Waiting stripes (`cz-shine`, `pz-wait`, `rd-flow`) repaint without a layout and stand only while something is awaited.
- Review's own timer (`templates/review.js`) leaves with Review.

## What it means for the next step
- **Step 5 (the measured case)**: How to at rest can have a ceiling of 0 frames, 0 timers and 0 layouts once what plays once has ended (about
  five seconds after a tab is drawn); `tools/perf/large.js` measures both moments. `tools/perf/still.js` counts frames and timers of
  Chargeback at rest; its `still.dashboard` can take How to and the browser's `LayoutCount` the same way.
