# CT1 · build document: controllers on a dashboard, with the what-if cockpit; one controller across several slides

> Step CL1 (19 December 2026, the owner's cleanup) deleted the briefs, build documents, mocks, screenshots and published copies of finished steps that this document may name under `docs/briefs/` and `docs/history/`, and October's snapshot; each stays in git history: `git show d5fbc6c1:<path>`.

Worker of step CT1 (section 17, group OL; step 1 of SC-C), 18 December 2026. Branch `claude/s17-CT1` from `origin/main` (cfd7c157, after
OL-5a #320). Briefs: `docs/briefs/CT1.md` (it wins), `docs/briefs/SC-C.md` step 1 and the notes "CT1 (mock C6)" 1 to 6, `docs/briefs/OL.md`,
`docs/briefs/OL-status.md`; OL-3a's build document (`docs/briefs/OL-3-build.md` on `claude/s17-OL-3`); the reports of L1, SG1, CT2 (LB-B),
FD3, U9, OL-0, OL-1, OL-SD in `docs/history/round-summary.md`. Decisions **2390 to 2399**. Report to `session_01R7sWUNWzLSxcUueoCj6GoE`.
Read this again at the start of each stretch; corrected when the owner or the coordinator decides something.

## The size, said first (observation 258)
**Large: two builds, and most of the first waits for OL-3a.**
1. **Controllers on a dashboard, with the cockpit.** The rules are small (a new pure part). The wiring is not: everything a dashboard
   keeps, cleans, draws and takes in hand for a tile stands in the files OL-3a's stretch (ii) changes (`widgets/lines.js`, `kpi.js`,
   `hand.js`, `window.js`, `heads.js`, `cards.js`, `editor/insert.js`, `editor/motion.js`, `editor/stepgal.js`, `canvas/moving.js`,
   `templates/motion.js`, `templates/viewer.js`, the register's rows). **About a quarter of it can be done before OL-3a is merged, three
   quarters only after.**
2. **One controller across several slides** (observation 239, "A row in its card"). A slide-only build in other files (the canvas's
   cleaner, the show, the read slide, the presentation file, the editing screen's controller card): a controller that stands on several
   slides is a new thing for the deck's model (today everything a slide shows is its own).

## The split proposed (the coordinator answers)
- **CT1a, this session: controllers on a dashboard, with the what-if cockpit.** Stretch (i) now, none of OL-3a's files: the pure rules
  `PORTAL.dctl` (a new last part of `widgets/`), their check and unit test. Stretch (ii) after the coordinator says OL-3a is merged
  (`origin/main` merged first): the wiring listed below, the register, the Help, the walkthrough block, the speed.
- **CT1b, a new session after CT1a: "Stands on"**, one controller across several slides, and (question 2 below) the same row on a
  dashboard for its tabs. Its own walkthrough block. Why this cut: it shares no file with the cockpit but `editor/motion.js`, it needs the
  deck's model touched with care (a presentation file, the show, Undo), and CT1a alone already waits on OL-3a.
- **If the coordinator wants one session**: the order is the same (CT1a's stretch (i), CT1b's rules while OL-3a is not merged, then
  both wirings); the risk is a session that grows long (CLAUDE.md, "one session per step").

## The owner's words (copied whole from `docs/observations.md` on `claude/charming-clarke-hi2dzl`)
### Observation 174: steps and controllers, the first mock and "out of the box" (15 December 2026)

In the discussion session of observation 171 (branch `claude/s17-steps-controllers-ideas`). Asked which to draw first as a live mock
(more step options, more controllers, both, or the owner's own ideas first), the owner chose: **"Both in one mock"**. While the mock was
drawn the owner added: "Do not limit your imagination and creativity. I want out-of-the-box ideas and capabilities that HTable can offer
users to bring all possibilities and imagination to life." ("HTable" is as the message arrived, most likely dictated; read here as "the
tool". To be confirmed only if it means something else.)

So the mock (`docs/history/mocks/steps-controllers-mock.html`, published as a private artifact) holds eighteen ideas drawn live, each
with what it grows from, whether it works on a dashboard, what a presentation file keeps and what is hard:
- **More step options**: S1 how a thing comes in (fade, fly in, wipe, zoom, typewriter), S2 timing inside a step (together, one after
  another, overlapping), S3 a step points at one part (a bar, several, a table's row), S4 a timeline of the steps (reorder), S5 what came
  before and what comes after (trail, build up), S6 a step's own pace and a note for the presenter.
- **More controllers**: C1 compare switch, C2 stepper, C3 two-handle range, C4 dropdown and list, C5 a handle on the chart (a what-if),
  C6 a controller on a dashboard (and one across several slides).
- **Out of the box**: X1 the camera (a step moves the view), X2 a story that forks (the room chooses the path), X3 steps that listen to
  the data (a step with a condition), X4 draw your guess (then the real line), X5 a lens (another layer inside it), X6 controllers wired
  by a formula.
- Named, not drawn: a step's sound, steps walked backwards, a chart's months as steps, a knob with stops, a pad for two values, a search
  box, a map-region picker, a date-range picker, scrolling as a driver, one controller moving another, the room's phones as one
  controller, a spoken word that walks the steps, the loudness of the room or the hour as a driver, a game pad or a studio knob.

Nothing is built.

**The owner's choices (15 December 2026), asked as four selectable prompts, every option ticked**: out of the box "X1 camera + X5
lens", "X2 fork + X3 data steps", "X4 draw your guess", "X6 wired controllers"; steps "S1 entrances + S2 timing", "S3 point at one
part", "S4 timeline", "S5 trail + S6 pace and note"; controllers "C6 on a dashboard", "C1 switch + C2 stepper", "C3 range + C4
dropdown", "C5 handle on the chart". So all eighteen are to be planned. Asked how far the next round should go, the owner wrote:
**"I need more options."**

**Round two**, drawn into the same mock (the same link), twelve more: S7 a chart's months as steps, S8 told by scrolling, S9 a
spotlight, S10 record my pace, S11 a step that waits, S12 sound (a step's sound, a chart that is heard); C7 the whole room as one
controller, C8 a pad for two values, C9 a knob with stops, C10 pick a region on a map, C11 the chart is the slider, C12 scenes of
controllers. Status: the eighteen of round one sent to section 17's coordinator as proposed plan rows; the owner is choosing among
round two.

### Observation 175: Steps and Controller open a gallery with previews, as Living blocks does (15 December 2026)

The owner, in the discussion session of observation 171, with a screenshot of the Living blocks window on a slide's editing screen (the
window "Living blocks": "Pick a block, then its figures", the phrase box "Say it in a few words", cards each with a live preview, a name
and a line, "Cancel" and "Place the block"): "Just a side note for you to consider: steps and controller. When selected in Slides, I want
the option to be shown on possibilities/different options to use it like Living blocks with the preview, and then you select that. What
are the options? Make it more user-selecting the blocks and implementing it if it's doable that way like living block does."

What it touches: the insert bar's **Steps** chip (today it places a bare strip at once) and **Controller** chip (today a small menu of
four words: Slider, Dial, Play bar, Chips), `templates/editor/` and `PORTAL.inserts`; the window is the app's one chooser
(`PORTAL.chooser`), the previews the register's own (`templates/register.json`, each capability's `preview` beats), as the Blocks chip.
Doable that way: every step option and controller chosen in observation 174 becomes a card of such a gallery, shown playing, picked,
then placed ready to use. Nothing is built.

**The owner's choices (15 December 2026)**: how the two chips open it: **"One window per chip"** (Steps opens a window "Steps",
Controller a window "Controllers", each built like Living blocks: cards playing a live preview, a name and a line, then "Place it").
What happens to today's quick way (the chip placing a plain strip, the menu a plain slider): **"Gallery only"** (the chip always opens
the gallery and a card is picked every time; no card is chosen for the user). The plain strip and the plain slider stay as cards of the
gallery: nothing built is removed, only the way in changes.

**Round two of observation 174, every option ticked**: "S7 months as steps + S8 scrolling", "S9 spotlight", "S10 record pace + S11 a
step that waits", "S12 sound"; "C7 the room as a controller", "C8 pad + C9 knob with stops", "C10 map + C11 the chart is the slider",
"C12 scenes of controllers". So all thirty ideas of the mock are to be planned. Status: sent to section 17's coordinator as proposed
plan rows.

### Observation 176: "Think different": beyond the slider and the picker (15 December 2026)

The owner, in the discussion session of observation 171, after thirty ideas and asked what next: "You are showing options very similar
on the same design concept. You are not thinking out of the box. I need beyond what you are showing with slider and picker. Think
different."

So the thirty stay chosen (observations 174, 175), and a third round leaves the concept "a control on the slide drives a chart"
altogether: the words, the things and the arrows of the slide are themselves the controls and the steps. Drawn into the same mock, at
its top, "Think different" (T1 to T7): T1 a living sentence (a figure in a sentence is dragged, a word is pressed, everything follows),
T2 pour from one bar into another (the total stays), T3 stickers that do something (dropped on a chart: per person, against last year,
top 3), T4 the arrows are the steps (the story's path drawn on the slide), T5 the script is the steps (what the presenter will say,
a sentence a step; a thing lights when its name is said in the sentence), T6 a board to decide at (cards moved between Keep, Grow and
Cut; the budget follows and the decision is kept), T7 hold to see the working (every figure shows where it comes from). Nothing is
built.

**The owner's answers (15 December 2026)**: is this the direction: **"Closer, but still not it"**; which to plan, every option ticked:
"T1 sentence + T5 script", "T2 pour + T3 stickers", "T4 arrows are the steps", "T6 board + T7 the working". So T1 to T7 are to be
planned too, and the search goes on.

**What is still missing**, asked as one prompt with four directions, the owner ticked all four: **"It should feel alive"** (less like
office software, more like a film or a game: weight, momentum, light, depth, sound, a slide that reacts the moment it is touched),
**"It should do the work for me"** (the app looks at the data and the slide and proposes the whole staging by fixed rules; the user only
chooses and adjusts), **"The audience should take part"** (the people in the room steer, vote, explore on their own devices, each sees
what matters to them), **"It should leave the slide"** (beyond a rectangle with boxes: one endless canvas, a space to move through,
several screens, the real time and place feeding the story).

**Round four**, drawn at the top of the same mock, two ideas a direction (A1 to A8): A1 figures with weight (coins that fall, pile up
and are pushed by the pointer), A2 a slide with depth and light (things stand at heights, tilt and catch the light under the pointer),
A3 stage it for me (three whole stagings of the slide made by fixed rules, played, one picked; extends the planned "Direct this slide"),
A4 the story finds itself (the remarkable facts found by rule become the steps and their sentences, and restage when the data changes;
extends the planned "Tell it as a story"), A5 everyone holds their own view (each phone its own region's figures, a tap lights it on
the big screen), A6 pass the control (a named person's phone holds one lever of the model), A7 one endless canvas (the deck as a map of
places the show flies between), A8 the real world feeds the slide (the clock and the date: what was spent since the slide opened, the
days left).

**The owner's answers on round four (15 December 2026)**: which to plan, every option ticked: "A1 weight + A2 depth and light", "A3
stage it + A4 story finds itself", "A5 own view + A6 pass the control", "A7 endless canvas + A8 real world"; is this the kind of
thinking asked for: **"Yes, and I want more like it"**. So A1 to A8 are to be planned, and the four directions are the measure for
what comes next.

**Round five**, at the top of the same mock, two more a direction (B1 to B8): B1 figures as liquid (tanks that fill and slosh), B2
health as behaviour (a tile breathes when well, races when ahead, trembles when over budget), B3 make it clearer (one press at a time
the app takes away what matters least, by rule), B4 answers in the back pocket (every figure has its Why, Compared to what and Since
when ready behind it), B5 the room maps itself (every phone places its dots, the picture forms), B6 see where the room is (each viewer
may wander to another tile; the presenter sees who is where and calls them back), B7 several screens, one stage (a second screen shows
the detail of what is pressed on the first), B8 walk through the year (the months stand behind one another and the show flies through
them).

**The owner's answers on round five (15 December 2026)**: which to plan, every option ticked: "B1 liquid + B2 behaviour", "B3 clearer
+ B4 back pocket", "B5 room maps + B6 where the room is", "B7 screens + B8 walk the year"; what next: **"Rest for now"**. So all
fifty-three ideas of the mock are chosen (S1 to S12, C1 to C12, X1 to X6, T1 to T7, A1 to A8, B1 to B8) with the gallery of observation
175, and all are sent to section 17's coordinator as proposed plan rows. The order of building is not yet chosen by the owner. Nothing
is built. Status: resting; the session stays open for more.

### Observation 238: the open questions of CT1, SH7 and SH10; DT1's icons as built (15 December 2026)

Asked by section 17's coordinator (selectable prompts), the owner chose:
- **CT1** (controllers on a dashboard), with the page's filters and saved views: **"Adds on top, saved with views"**: a controller narrows on
  top of the page's filters (both apply); its position is kept in a saved view like a filter; "Show all" leaves controllers as they are.
- **SH7** (shapes that know a figure), which figures: **"Any dashboard's"**: as for live figures in sentences (Y1), every KPI of every
  dashboard and page, this one's first; it stays live and follows that page's filters. (SH7's other question, a deleted target, is
  answered by its row: the tail stays where it was.)
- **SH10** (shapes with depth), with a gradient or picture fill: **"Front keeps the fill"**: the front face shows the gradient or picture;
  the side faces take the fill's main colour, lighter and darker.
- **DT1**, the filters icon and lines count on a dashboard: **"Right as built"**: on the title's row beside folder and cloud.
Status: for groups SC-C (CT1) and SH-C (SH10, SH7).

### Observation 239: fault 13 (the tile limit); CT1 across slides; CT3's range of amounts (15 December 2026)

Relayed by the fictional data session (`session_01R7sWUKTLV8C1yMD8KhmXwF`) at the owner's word ("One, after the app changes"): **fault 13**:
a dashboard holds at most 40 tiles in all (`templates/views/lib/widgets/model.js` 416, `MAX = 40`; enforced at `options.js` 187 and
`hand.js` 218), whatever its tabs; the Norvelo "How to" manual needs 76 tiles across 9 tabs, so it had to be split into two dashboards.
Worse, when the page is full the chart window still accepts a new chart, Add closes the window, and the tile never appears: nothing is
said and the work is silently dropped. Asked: count the limit per tab (or raise it); when full, the window says so before Add, never drops
a chart silently.
Asked by section 17's coordinator (selectable prompts), the owner chose:
- the tile limit: **"40 per tab"**: each tab holds up to 40 tiles; a full tab says so before Add; nothing is ever dropped silently (into
  step NF5);
- CT1, one controller across several slides, how the user says which: **"A row in its card"**: the controller's card has "Stands on: This
  slide / These slides…"; choosing slides shows it on each, one position shared;
- CT3, the two-handle range: **"Months and amounts"**: a window of months, or a window of a measure's values that narrows to the rows inside
  it.
Status: fault 13 built (NF5, DTCKit/DTCKit#294); CT1 and CT3 in SC-C.

### Observation 274: the extensions before the guard; every future capability built once, for every surface (16 December 2026)

The owner, verbatim: "Extension to be completed before the guard. When a capability is developed in the future, always make it available
for all capabilities. We may not use it, but it should be one core. That way, we do not duplicate multiple logics for the same purpose."
So (changing observation 273's "extensions after"): OL-3 (motion, When … then, looks, In words, the spotlight step, the last two
entrances, shapes, icons and connectors on dashboards) and CT1 (controllers on dashboards, step 1 of SC-C) are built **before** the guard
OL-6; the order: OL-2, then OL-4 beside OL-5, then OL-3, then CT1, then OL-6. And a **standing rule for every future step**: a new
capability is built once, in the core engine, for every surface (slides and dashboards, and data in where it applies), even where it will
not be used at first; where a surface does not use it, its Admin Control switch is turned off, never left unbuilt and never built twice.
Written into `.claude/rules/everywhere.md` and `docs/reference/everywhere.md` ("The core engine and Admin control"). Status: binding.

### Observation 275: every row of Admin Control is a switch; nothing hardcoded "Always on" (16 December 2026)

The owner, verbatim: "And in admin control, "always on" also should be a switch. It is up to the company or user to decide to switch off or
switch on. Do not hardcode as "always on"." Found on main (987fea41, `templates/register.json` `core.rows`): the three Bring data in rows
(`up`, `fold`, `drive`) stand `held:OL-4` on both surfaces and show "Always on"; three rows stand `none` and show "—": Logo (`logo`) and
Sections (`sections`) on dashboards, Page filters (`filt`) on slides. Asked (a selectable prompt), the owner chose **"Build them, as
switches"**. So: OL-4 makes the three Bring data in rows working switches on both surfaces with its one Bring in window, and deletes the
`held` state and its "Always on" word from the code (`templates/core.js`, `templates/shell/admin.js`); OL-3 builds Logo and Sections for
dashboards and Page filters for slides, each a working switch; after OL every row of Admin Control has a working Dashboard and a Slides
switch, and the guard (OL-6) fails on any state other than a switch (`later`, `held` or `none`). Status: written into OL-3, OL-4 and
OL-6's briefs.

### Observation 288: the extensions on dashboards, and seven ways to use them (16 December 2026)

The owner, with a screenshot of the status's two "On slides only" rows (`docs/history/screens/obs288-extensions.png`), verbatim: "I am
assuming the steps will bring this capability to the dashboard also. Is my understanding correct? Come up with an innovation for how this
can be used." Confirmed: OL-3 brings motion, When … then, looks, the spotlight step, In words, the last two entrances, shapes, icons,
connectors, Logo and Sections to dashboards and Page filters to slides; CT1 brings controllers to dashboards; one logic each, switches in
Admin Control, before the guard. Seven uses proposed; the owner chose **all seven**:
1 **Play this dashboard** (steps, spotlight, entrances and In words: a dashboard that presents itself tile by tile, always current);
2 **Alerts that move** (When … then with motion: a tile that crossed a mark pulses once and its sentence turns the bad colour; still
otherwise); 3 **A what-if cockpit** (controllers driving several tiles at once: a slider moves cost, margin and headcount together, a dial
sets the month for the page); 4 **A cause-and-effect map** (connectors join tiles to show what drives what, pulsing in the direction of the
effect when a filter changes; shapes as zones "Inputs / Work / Results"); 5 **Looks for audiences** (one click: Board, Team, Print);
6 **A dashboard that reads itself** (In words on every tile and "Read it to me": the page as a short paragraph); 7 **Filter live while
presenting** (page filters on a slide answer on the spot). Status: written into OL-3's brief (uses 1, 2, 4, 5, 6, 7) and CT1's part of
OL (use 3).

Also binding: 244, 245, 247, 249 to 253 (as `docs/briefs/OL.md` quotes them), 257 (no slower than the baseline), 258 (no assumptions),
270 (the status at every step), 294 (the house theme, the app's own objects), 315 (a mock for the owner), 317 (my own block and the blocks
of the screens changed), 321 (Logo and Sections on slides only), 322 (the four Ops KPI blocks kept as they are).

## The audit: controllers on both surfaces (today's main, cfd7c157)
| # | Part | On a slide today | On a dashboard today | What switches it off there |
|---|---|---|---|---|
| 1 | **The rules** (a controller's values, where it stands, what follows) | `templates/motion.js` (`PORTAL.motion`: `KINDS` of six :48, `ctl` :66, `span` :86, `put` :92, `state` :180, `wear` :215, `preset` :296) | none asked | nothing in the rules names a surface |
| 2 | **Drawn and moved** | `templates/canvas/moving.js`: `ctlBuild` :44, `ctlLay` :80, the one mover :264 (`drive.ctl`) | none | the mover finds `.cv-o[data-cv]` (OL-3a's branch: it moves a tile too, `o.tile`) |
| 3 | **Kept** | a thing of the slide, kind `ctl` (`canvas/objects.js`, cleaned by `PORTAL.motion.ctl`) | a tile holds a thing only of kind text or picture (`THING`, `widgets/lines.js:18`); OL-3a adds shape and icon | `widgets/lines.js:18` |
| 4 | **The chip on the rail** (place 7) | `editor/insert.js:10` (`k === "ctl" && ctlCan()`) | the rail's rule for a dashboard is its own line (`insert.js:9`), its reason `LATER` (:12) | the register's row `ctl`: `at: ["slide"]`, `dashboards: later:CT1` |
| 5 | **The Controllers window** (SG1: six cards playing) | `editor/stepgal.js` (`sgWin`, a controller placed :163, it drives the thing chosen :165) | "Controllers" opens for a slide of one's own only | `editor/motion.js:18` `ctlCan` (`ownSlide()`: `E.mode === "slide"`) |
| 6 | **Its card** (Kind, Name, Steps through, From/to, Values, Starts at, Each value) | `editor/motion.js` `ctlOwn` :152; the card table's row `ctl` (`widgets/cards.js:72`) | none: the row stands in the one table, no tile is of that kind | `widgets/cards.js:44-48` `kind()` names no controller tile |
| 7 | **What follows it** | a thing's Motion card "Driven by" (`editor/motion.js` `moDrive` :31): place, size, turn, fade, colour, text size, a figure that counts, a chart's month, lit member, How many, a block's Plays and Side shown | none (a tile's Motion: OL-3a) | row `motion` `later:OL-3` |
| 8 | **The page's filters** | none on a slide (a chart's own view, `lensMake`, `widgets/lines.js:250`) | the page's own (`kpihost.js:160` `cur()`: `rows`, `every`; a tile reads them in `own`, `widgets/lines.js:143`); "n filters on · Show all" (`widgets/model.js:264`); a saved view keeps them (`widgets/kpi.js:841` `svb`, :857 `o.f`) | — |
| 9 | **The what-if** | none | FD1 and FD3: a tile's own bar of one or two sliders (`widgets/model.js:741-770` `leversOf`, `whatBar`; the factor laid on every figure of the tile, `widgets/kpi.js:213`; kept for the moment in `LIVE.what`); the downloaded file `viewer.js:296` | — |
| 10 | **A downloaded file** | an HTML presentation plays (the engine stands outside the app's marks); a presentation file and a PDF hold the end state and say so (`PORTAL.motion.twin`) | the viewer draws a dashboard's tiles with its own code (kept apart by the owner, observation 271) | — |

## What the owner will see (CT1a)
- **The Controller chip on a dashboard's rail**, in the same place as on a slide (place 7, between Steps and Picture; one rail layout).
  It opens the same window "Controllers" with the same six cards playing. Admin Control's row "Controllers" has a working Dashboard
  switch: off hides the chip and stills the controllers there (the tiles made are kept and come back with the switch).
- **A controller is a tile of the grid** like any other: placed in the first free place, moved and sized as a tile, on a phone the full
  width (a slider is dragged by touch as on a slide). Six a tab at most, as a slide holds six (decision 2390).
- **"It should do the work for me" (176)**: a controller placed is alive at once. A Slider, a Dial, a Play bar: the page's months where
  it has more than one (named "Month"); else the members of its first grouping. Chips: the first grouping of 2 to 24 members (else the
  months). The owner changes it in the card's new row **Drives**: Month · a grouping (its members) · What if (a measure, in per cent) ·
  Nothing by itself.
- **The cockpit (288, use 3)**: one controller drives every tile of its tab at once. Month or a member: every tile that reads the
  page's lines shows that month or that member, the page's title line says it ("Month: March 2026"), the tiles' sentences and "the
  lines behind it" follow. What if: every tile whose figure the measure touches shows what it would be, the real figure beside it, as
  the tile's own what-if does ("what if hours +10%: the real figures stay beside it").
- **With the page's filters (238, "Adds on top, saved with views")**: both apply (the page's filters first, the controller on top of
  them); "Show all" takes the page's filters back and leaves every controller where it stands; a saved view keeps each controller's
  position and puts it back when the view is opened.
- **Kept**: the tile and where it starts are part of the dashboard (Undo, a reload, a saved view's own arrangement); a reader moving it
  is no edit (as a filter is none: observation 253, one Undo). A downloaded HTML page stays live; a PDF and a presentation file show
  the state at the download and say so.

## How it is built (one implementation each; nothing copied)
- **The controller is the slide's**: a tile of kind `ctl` holding the canvas's own thing (`ob`, kind `ctl`), cleaned by
  `PORTAL.motion.ctl`, drawn by `PORTAL.canvas.thingTile` with the mover's own `ctlBuild` and `ctlLay`, changed in the slide's own card
  (the one card table's row `ctl`, `ctlOwn`), exactly as OL-2's text and picture tiles and OL-3a's shape and icon tiles. No second
  slider, no second card.
- **What it drives on the page is one more value on the tile, `dv`**: `{ d: "month" }`, `{ d: "member", g: <a grouping's key> }`,
  `{ d: "what", m: <a measure's key> }`, or none. The list it steps through is then the page's own (its months, that grouping's
  members: asked of the page each time, never kept), as a slide's controller reads "a chart's months" (`src`).
- **Through the page's filter rule, never a second way of narrowing (note 2)**: the pure part `PORTAL.dctl` turns the controllers of
  the tab that shows and where they stand into the same value a filter is (`{ grouping: { member: 1 } }`, the shape of the host's `F`
  and of `lensMake`), and the engine's one reading of the page's lines (`env.cur()`, wrapped once where the engine starts) hands every
  tile `rows` that passed the page's filters **and** that value. `every` (every line of the page, read by a tile that has filters of
  its own) is not narrowed: a tile with its own filter stands apart from a controller exactly as it stands apart from the page's
  filters (FT1's rule, unchanged).
- **The what-if is FD1's rule, not a second one (note 5)**: a what-if controller holds a per cent for a measure (−50 to +50, FD1's own
  limits); `PORTAL.dctl.levers` says which of a tile's own levers it touches (`leversOf`: `w:<measure>`, `rate`, `hours`, `all`); the
  tile's one factor (`widgets/kpi.js:213`) multiplies it in beside the tile's own sliders, and the same sentence says it. FD3's
  downloaded sliders read the same value. **Y5 (then and now)** and **F3 (one handle of time)** are plan rows not built: a month
  controller that drives the page is F3's handle for a dashboard, built here by this one rule; Y5 stays its own row (two periods
  side by side is CT2's Compare switch on a block today).
- **A reader's position** is kept for the visit beside the what-if's (`LIVE.ctl[view][tile id]`), written into a saved view with its
  filters (`ct: { id: at }`), put back by the view; the kept start (`ob.at`) is the editing screen's "Starts at".
- **Tile by tile (OL-3a's Motion card)**: OL-3a gives a tile `mo`; once a controller tile exists, "Driven by" lists it, and the
  followers a tile takes from it are: **a month, a lit member, How many (a stepper), a block's Side shown (a switch) and Plays**.
  **Never place, size, turn, fade or colour** from a controller on a dashboard (note 1: "it never moves, sizes, fades or turns
  them"): `PORTAL.dctl.follows(kind)` is the one list both the card and the cleaner ask. The mover gets the controller tiles as
  things through `PORTAL.dmove.things` (one line in OL-3a's `kind()`).
- **Which tile kinds a page's controller drives**: chart tiles, big figures, tables of figures (pivot), living blocks on the page's
  own lines, and a file dashboard's tiles (they are the same engine's since OT1), each unless it has filters of its own. **Not**: text,
  picture, shape, icon and one's own table (they read no lines); a chart drawn from another page (`far`: its own page's lines); **the
  four Ops KPI blocks' tiles** follow a Month or member controller only as they follow the page's filters today (their own drawing,
  observation 322), and take no what-if.

## `PORTAL.dctl` (the pure part; `templates/views/lib/widgets/dctl.js`, the last line of `parts.txt`)
Values in, values out; no page, no screen.
`MAX` (6) · `WHAT` ([-50, 50]) · `dv(v, page)` a `dv` cleaned against the page (`page`: `{ months: [keys], dims: [{ key, n }], measures: [keys] }`) ·
`offer(ck, page)` what a controller placed drives at once (176) · `list(dv, page, names)` the list it steps through (keys and words) ·
`tile(ck, page, o)` a new controller tile's values (its thing, its `dv`, its name, its size in units) ·
`at(tile, live)` where it stands (the reader's place, else its start) ·
`pins(tiles, live, page, o)` → `{ F: { grouping: { member: 1 } }, what: { measure: per cent }, said: [words] }` for the tab that shows (`o.tab`),
switched off → nothing (`o.off`) · `keep(rows, C, F)` the lines that pass (one loop, the lens's own shape) ·
`levers(what, tileLevers, measure)` → the factor a tile takes and what is said · `follows(kind)` the followers a tile takes from a controller ·
`view(tiles, live)` / `viewPut(ct, tiles)` what a saved view keeps and puts back · `count(tiles, tab)`.
Checked by `tools/check-dctl.mjs`, run by `tests/test_dctl.py`.

## Changes that need one of OL-3a's files (done only after the coordinator says OL-3a is merged; `origin/main` merged first)
| File | The change |
|---|---|
| `templates/register.json` | the row `ctl`: `dashboards: on`, `at` with `dash`; the new descriptions (`controller:` cards "on" both, `dash:cockpit`, the `dv` choices) with their words in three languages |
| `widgets/lines.js` (:18) | `THING` gains `ctl`; a controller tile keeps `dv` (cleaned by `PORTAL.dctl.dv`) |
| `widgets/cards.js` (:44-48) | `kind()` names a controller tile (the row `ctl` exists) |
| `widgets/window.js` (:164) | `thingTile` for a controller tile, live (the mover's `ctlBuild`), its drag writing `LIVE.ctl` and drawing the page once |
| `widgets/kpi.js` (:213, :841-870, the grid) | the what-if's factor takes the cockpit's; a saved view keeps and puts back `ct`; the mover's things hold the controller tiles |
| `widgets/hand.js` | the editing screen's doorway: a controller tile made (the first free place, six a tab), taken in hand, its values and `dv` read and put, each one step of the one Undo |
| `widgets/heads.js` | the page's line says what the controllers hold ("Month: March 2026"); "Show all" leaves them |
| `widgets/dmove.js` (OL-3a's new part) | `kind()` names a controller tile `ctl` so the mover and a tile's "Driven by" find it |
| `editor/insert.js` (:9-13), `editor/stepgal.js` (:163-165), `editor/motion.js` (:18, :152) | the chip acts on a dashboard by the one question (`coreOn("ctl")`); the window places a tile through the doorway; the card's row **Drives** (shown for a tile; a slide's "Steps through" stays) |
| `templates/viewer.js`, `kpihost.js` (:292-311, the file's `spec`) | a downloaded page carries the controller tiles and narrows by the same pure part |
Not OL-3a's, changed in stretch (ii) all the same (they need the wiring to be checked): `widgets/model.js` (:493, `env.cur` wrapped once;
:264 the filters' line), `widgets/options.js` (FD3's `what` of a downloaded file), the styles (`templates/styles/portal.css`: a controller
in a tile, the house tokens only), `templates/shell/languages.js`, `templates/help/manual.json`, `tests/help_steps.json`,
`tools/check-served.js`, `tools/check-help.mjs`, `tools/check-register.mjs`, the rule and reference files, the round summary, the plan.

## The order of work
**Stretch (i), now (none of OL-3a's files):** 1 this document, pushed; the note to the coordinator. 2 `widgets/dctl.js` with
`tools/check-dctl.mjs` and `tests/test_dctl.py`; the build; the unit tests. 3 the baseline's speed measured before
(`node tools/perf/run.js`).
**Stretch (ii), after OL-3a:** the table above in this order: kept (`lines.js`), drawn (`window.js`), the page narrowed (`model.js`,
`kpi.js`), in hand (`hand.js`, `cards.js`, the editor's three files), the register and Admin Control's switch, saved views and Show all,
the downloaded file, the Help and the three languages, the block, the speed after, the plan entry, the rules, the round summary,
the status row, the report.

## Questions for the owner (sent to the coordinator; what depends on them is built on the recommended answer and said)
1. **Does a controller on a dashboard have an "All" stop?** (a, recommended) No: it always stands on one value, as on a slide and in
   the mock C6; taking the controller away (or its switch off) shows everything again; CT3's Dropdown brings "All". (b) Yes: a first
   stop "All" on every Month and member controller. *From*: observation 174 (C6), SC-C's notes CT1 1 and CT3 2.
2. **Which tiles one controller drives when the dashboard has tabs.** (a, recommended) The tiles of the tab it stands on; CT1b's row
   "Stands on" offers "This tab / These tabs…" as a slide's offers slides (one capability on both surfaces, observation 274).
   (b) Every tab of the dashboard at once, as a page filter does (then a controller narrows tabs where it is not seen).
   *From*: observations 238, 239 ("A row in its card"), 274.
3. **The split above** (CT1a now, CT1b a new session), or one session.

## Decided by the coordinator (18 December 2026, 04:00 and 04:10 UTC; inside the owner's rules, observation 317; told to the owner after)
- **2395, decided by the coordinator**: no "All" stop: a controller on a dashboard always stands on one value, as on a slide and in the
  mock C6 the owner picked; CT3's Dropdown brings "All".
- **2396, decided by the coordinator**: a controller drives the tiles of the tab it stands on; CT1b's row offers "This tab / These tabs…"
  as a slide's offers slides.
- **2397, decided by the coordinator**: the split: this session is CT1a (controllers on a dashboard with the cockpit; stretch (ii) on the
  coordinator's word that OL-3a is merged). **Changed at 04:10**: so that the session does not sit idle, CT1b's **slide part** ("Stands
  on" across slides) is built in this session as stretch (i-b), below; its tab part waits with the dashboard's wiring.
- **The fence** (the coordinator, 03:51 and 04:12): OL-3a's files are not changed, with two leaves: in `editor/motion.js` the
  controller's own code (`ctlCan`, `ctlAdd`, the controller's cards), in `canvas/moving.js` the controller's path, and **one line in
  `PORTAL.motion.ctl()`** (`sh`, approved). `parts.txt`: both lines kept, OL-3a's assertion "last" becomes "joined once" (agreed).
- **Undo** (the coordinator, 04:12: "putting the controller on or taking it off other slides should be one Undo step of the
  presentation"): it is, by the presentation's own history (`histDo` with `edits`, the precedent Apply to all slides).

## Stretch (i-b), built: one controller on several slides (CT1b's slide part)
- **What the owner sees**: in a presentation of two slides or more, a controller's card has the row **It stands on** ("This slide" or
  "n slides"); a click lists the presentation's slides by number and title; a tick puts the controller on that slide (same kind, name,
  values, place), the tick taken away takes it off there; Undo and Redo give each back. On each slide a thing follows it through its
  Motion card as any controller. Read or presented, where it is left on one slide is where it stands on the next; a new show begins on
  its kept start. A change of its name, kind or values on one slide is on the others.
- **How**: `PORTAL.dctl` (`bond`, `standCan`, `standOn`, `standPut`, `standDrop`, `standSync`); `PORTAL.shell.slides.stand` (`on`,
  `set`; `slStandSync` at `slEdKeep`); `standRow` in `editor/motion.js`; `mover.shared` in `canvas/moving.js`; cleared in
  `present/show.js` `start`. Full text: `docs/reference/canvas.md`, "One controller on several slides".
- **Decision 2398**: the row's label reads "It stands on" (the owner's words are "Stands on"): the words "Stands on" are already a
  living block's Compare switch row, written "Affiche" and "Muestra" in French and Spanish, which would misname this row.
- **Decision 2399**: a controller that reads a chart's months or the slide's looks stands on its own slide (both read that slide's
  own things); the row says why.
- **Files**: `templates/motion.js` (the one line), `templates/views/lib/widgets/dctl.js`, `templates/shell/slides.js`,
  `templates/shell/templates.js`, `templates/editor/motion.js`, `templates/canvas/moving.js`, `templates/present/show.js`,
  `templates/shell/languages.js`, `templates/register.json` (`deck:stands`, the row `ctl`'s caps), `templates/help/manual.json`
  (`ctl-across`), `docs/guide/how-to.md`, `tests/help_steps.json`, `tests/test_dctl.py`, `tools/check-dctl.mjs`,
  `tools/check-help.mjs`, `tools/check-register.mjs`, `tools/check-served.js` (the block), the rules' two files (canvas), `site/`.
- **Checks**: `tools/check-dctl.mjs` 28; every `tools/check-*.mjs`; `make-guide --check`; `tokens.py --check`; 354 unit tests; the
  block "One controller on several slides" (10 checks: the row and its menu, put, Undo and Redo, a third slide, taken off, values
  written to the others, followed on the other slide, read, presented, a controller alone, a reload, French, dark on a phone); the
  older blocks rerun and passed: The motion engine (L1), The Steps and Controllers galleries (SG1), A Compare switch and a Stepper (CT2).
- **Known limits**: a change of the controller's values made on one slide reaches the other slides when that slide is kept (400 ms
  later), outside their own Undo; the Help entry's demonstration plays the controller's card (the scene has no place for the new row
  yet); a slide duplicated with a controller gets a controller of its own (a new id, so not one with the first); a presentation file
  and a PDF hold each slide's controller at its end, as before; a downloaded HTML presentation was not walked for the carried position.

## Mended after the deep review (#324, its point 9; 18 December 2026)
The row It stands on asked the presentation's slides at every painting of the controller's card, and each asking read the kept
canvases once a slide. Measured by counting the reads of the kept canvases (`portal.canvas`) in a browser, a presentation of twelve
slides, one change of a controller's kind: **29 reads before, 6 after** (the same for a change of its name and for one Undo; the 6
left are the editing screen's own keeping, the one working out of the row and `slStandSync`'s one look, not told apart here).
How: `slStandOn` answers from memory (`standMemo`) until something of the canvases is kept again (`cvGen`, counted in `cvKeep` and
`slEdKeep`) or the presentation's slides or titles change, and reads the kept canvases once, not once a slide. Known limit: a change
made in another window of the browser is seen by the row at this window's next keep. **For the dashboard (CT1a): the page's list of
controllers and what they hold is worked out once a drawing of the page and handed down, never asked a tile.**

## Small choices inside the owner's rules (decided; said again in the report)
- 2390: six controllers a tab (a slide holds six).
- 2391: a controller narrows on top of the page's filters and not a tile that has filters of its own (the page's filters do not reach
  it either: one rule).
- 2392: a reader moving a controller is no edit (not in Undo), as a filter is none; "Starts at" on the editing screen is.
- 2393: from a controller a tile follows a month, a lit member, How many, Side shown and Plays; never place, size, turn, fade, colour.
- 2394: a what-if controller runs from −50 to +50 per cent (FD1's limits) and touches a tile's figure by FD1's own levers.

## What this step does not build
CT3 (a range, a list) and CT6 (a pad, a knob with stops); FX6's formulas between controllers; a scenario engine (CT8); Logo and Sections
on dashboards; anything of the four Ops KPI blocks; the guard (OL-6).

## Progress
- [x] the briefs, the reports, the observations, OL-3a's build document read; the audit; this document
- [x] the note to the coordinator (the size, the split), sent
- [x] stretch (i) 2 `PORTAL.dctl` (`widgets/dctl.js`, joined after `options.js`) with `tools/check-dctl.mjs` (23 checks) and `tests/test_dctl.py`; 353 unit tests OK. When OL-3a merges, its test holds that `dmove.js` is the last part: both lines are kept and that test reads "joined" (said to the coordinator)
- [x] stretch (i) 3 the speed before (`node tools/perf/run.js`, 18 December, this session's machine). **Sizes inside the ceilings**: the
  page 12,182,060 bytes (main 12,173,621: +8,439, the new part; ceiling 12,625,000), packed 3,957,075 (main 3,954,626; ceiling
  4,120,000), script compiled 6,457 KB (main 6,448; ceiling 6,600). **Timings: this machine runs above the baseline's ceilings on
  untouched main too** (main cfd7c157 measured the same way, the same hour: 11 rows above, e.g. laptop dashboard.usable 497 against
  400, slow tilePick 553 against 350; this branch: 13 rows above, dashboard.usable 487, tilePick 640), so the run exits 1 on both and
  a row's difference between the two runs is the machine's noise (rows move both ways by 10 to 30 per cent). The part is not called
  by anything yet. After the wiring both are measured again, main and the branch, one after the other.
- [x] stretch (i-b) one controller on several slides (above), pushed
- [x] OL-3a merged (#325; the coordinator's word, 06:17 UTC)
- [x] stretch (ii): the wiring, the register's row on, the Help entry `dash-cockpit`, three languages, the block, the checks
  brought to the step, the plan entry, the rules (kpi), the round summary

## Stretch (ii) as built: what differs from the plan above (said in the report's RISKS)
- **A tile follows no controller by itself** (decision 2393 changed): the plan above said a tile would follow a controller through
  OL-3a's Motion card (a month, a lit member, How many, Side shown, Plays). OL-3a left that drawing to this step and it is **not
  built**: a tile's Motion card offers no controller and the engine keeps none. `PORTAL.dctl.follows` and `mo` stand ready, unused.
- **A dashboard's own small file carries no controller**: the file shows the page without the controller's choice (the viewer
  carries no canvas, as for shapes); the portal as one file keeps it alive. SC-C's note 6 ("a downloaded HTML page stays live")
  holds for the whole portal's file only.
- **Also decided**: a controller placed in a page laid in rows stands first in its tab; a name it had from what it drove follows a
  change of Drives; the months are the latest twenty-four, a grouping's members the first twenty-four (the controller's own limit
  of a list; CT3's list brings more).
- **Speed** (18 December, main and the branch one after the other, this machine): the page 12,265,159 bytes (main 12,234,201:
  +30,958; ceiling 12,625,000), packed 3,980,495 (main 3,972,393; ceiling 4,120,000), script compiled 6,538 KB (main 6,508;
  ceiling 6,600: 62 KB of room left). Timings: both runs exit 1 on this machine and rows move both ways (main 9 rows above, the
  branch 8; e.g. dashboard.usable main 419, branch 381; tilePick 491 and 464), so they say nothing against the change.
