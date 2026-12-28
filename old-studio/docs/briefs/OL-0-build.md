# OL-0 build document: the core engine's one table and Settings > Admin Control (OL0)

> Step CL1 (19 December 2026, the owner's cleanup) deleted the briefs, build documents, mocks, screenshots and published copies of finished steps that this document may name under `docs/briefs/` and `docs/history/`, and October's snapshot; each stays in git history: `git show d5fbc6c1:<path>`.

Worker of step OL-0, section 17, 16 December 2026. Branch `claude/s17-OL-0` from `origin/main`. Decisions 2650 to 2679. Brief:
`docs/briefs/OL.md` and `docs/briefs/OL-0.md` on `claude/charming-clarke-hi2dzl`; the approved mock `docs/briefs/mocks/admin-control.html`.
This file is read again at the start of each stretch and corrected when something is decided.

## 1. The owner's words (copied whole from `docs/observations.md`, observations 249 to 252; 253 and 255 after them)

### Observation 249: the core engine (16 December 2026)

The owner, verbatim: "I call this the core engine. Any capability works one way. Now, whether we allow that capability on the dashboard,
data sources, or slides can vary, but the codebase, the way the solution is rendered on the screen, and the controls should be unified. Any
questions?" So: the **core engine** is the one implementation of every capability (one code path, one way of drawing it, one set of
controls in the right pane); which surfaces offer a capability (slides, dashboards, data sources) is a separate, per-surface allowance and
the only thing that may differ. Status: the rule for group OL; open questions asked of the owner.

### Observation 250: the core engine's answers: allowance in Settings, one way to bring data in, a guard (16 December 2026)

Asked four selectable questions on observation 249, the owner chose:
- Where a capability's "allowed on slides / dashboards" lives: **"Switch in Settings"**: one table in the code lists each capability and
  the surfaces it is allowed on, and a company can turn a capability on or off per surface in Settings.
- What "data sources" means, verbatim: "What I was referring to is the way uploading a file (be it slides, be it dashboard), connecting to a
  folder, and connecting to Drive: all of these functionalities have to be the same. It is just that it is used in slides or dashboards. I
  don't want two separate solutions for slides and dashboards. Validate if you have understood my request." The coordinator's reading,
  given back to the owner: bringing anything in (uploading a file, connecting a folder, connecting a drive) is one solution with one
  screen and one set of controls, whether what comes in becomes slides or a dashboard; only what is made from it differs. Today the file
  pickers stand in several places (found by a search for file inputs: templates/editor/files.js, editor/insert.js, editor/blocks.js,
  editor/screen.js, editor/gestures.js, editor/drawing.js, views/home.js, views/leadership.js, views/lib/widgets/window.js,
  shell/documents.js, shell/drive.js, shell/templates.js, shell/watched.js, assist.js, panel.js); the audit of OL lists which of these are
  the same act done twice.
- A guard: **"Yes, add the guard"**: a check that fails when a second implementation appears (a second card table, pane builder, Undo,
  a way of bringing data in, a capability drawn two ways).
- Norvelo's faults (NF6): **"Wait for unification"**.
Status: planned in group OL, first for the next coordinator.

### Observation 251: Admin control, the core engine's switches (16 December 2026)

The owner, verbatim: "For the decision table in settings, call it admin control, where, against a process, you have dashboard and slides.
Tomorrow, I may have a new functionality I should be able to select, and it is applicable in that space. Keep it easy, friendly, and super
dynamic. By activating it, it should work. If I activate shapes on dashboards, then shapes should work on the dashboard. For example,
adding shapes is available today in slides in the bottom rail. If I activate it for dashboard, shapes should be available in the bottom rail
in dashboard, so even the position of that functionality should be consistent."
So (OL0, refining observation 250's "Switch in Settings"): a screen in Settings named **Admin control**: one row per capability ("process"),
with a Dashboard and a Slides switch on each row. Rows come from the core engine's one table, so a capability added later appears as a new
row by itself, with nothing else to build. Turning a switch on makes the capability work on that surface at once, **in the same place**:
for example, Shapes sits on the bottom rail on slides, so turned on for dashboards it appears on the dashboard's bottom rail in the same
position. One layout of the rail and the right pane for both surfaces; a switch only shows or hides. Status: planned in group OL (OL0), for
the coordinator of part 3. The owner asked for a mock before building: `docs/briefs/mocks/admin-control.html`, published at
https://claude.ai/artifact/HZCHmASdRBm2YV9XRYGYMi (groups, a Dashboard and a Slides switch per row, search, "Not on both" and "New"
filters, a "Map" row as an example of a capability added later, and both bottom rails in one order where a tool that is off leaves its
place empty). The owner: **"Mock looks right - in the existing settings, on the top right, in that section, add one additional topic
called Admin Control. That Admin Control window will be like this. Do not create a complete settings table. Is that clear?"** So: the
existing Settings (opened from the top right) keeps everything it has and gains **one** new topic, **Admin Control**; choosing it opens a
window like the mock's main part (the table of switches, search, filters, the two rails). The mock's left list of Settings topics was only
the mock's frame: nothing else in Settings is rebuilt or rearranged.

### Observation 252: every new capability appears in Admin Control and its switches work (16 December 2026)

The owner, verbatim: "Clearly define in the instructions: tomorrow, if a new capability is added dynamically, it should be available in this
Admin Control option, and the switch on/switch off should work." Written as a rule that holds everywhere: `.claude/rules/everywhere.md`
and `docs/reference/everywhere.md`, "The core engine and Admin control": a capability is added only by registering it in the core engine's
one table; from that entry it appears in Admin Control by itself and its Dashboard and Slides switches work at once; a step that adds a
capability any other way is not finished, and the guard check (OL7) fails on it. Status: a binding rule; built with OL0 and OL7.

### Observation 253 (the answer that binds OL-0)
- **The Settings switch's defaults (OL0)**: **"On everywhere"**: every capability on for slides and dashboards from the start; a company
  can turn any off per surface in Settings.

### Observation 255
The owner, verbatim: "Finish single code approach and admin control as the highest priority before finishing or starting any new worker
session." Chosen: **"Admin Control now, beside OT1"**: OL0 is split out of OL-1 as step OL-0 and starts at once, beside OT1 and outside
OT1's files.

## 2. Where everything is (today's main, 24b0a7c8)

- **The register** `templates/register.json` (`frames`, `data`, `phrase`, `caps`: 214 descriptions of 19 kinds) and its pure rules
  `templates/register.js` (PORTAL.register); carried by `templates/shell.html` (`<script id="shell-register">`); checked by
  `tools/check-register.mjs` (run by `tests/test_register.py`).
- **The insert rail**: one rule of values already, `PORTAL.inserts.bar(kind)` (`templates/views/lib/widgets/inserts.js:36-56`: `CHIPS`
  by kind of document: slide, theme, end, dash), asked by the editing screen alone (`templates/editor/head.js:440-442` `barKind`, `barNow`,
  `chipOf`), drawn by `templates/editor/screen.js:103-126`, fitted by `fitBar` (`screen.js:637`), folded into More (`screen.js:665`);
  whether a chip acts: `acts(k)` and `whyNot(k)` (`templates/editor/insert.js:5-8`). A dashboard is edited on the same screen (`E.dash`),
  so the slide's bottom rail and the dashboard's insert bar are already one bar drawn once; what differs is the two lists of `CHIPS`.
- **Settings**: `templates/shell/settings.js` (`drawPanel`, `setRow`: the small panel under the gear at the top right); windows of the
  shell: `card(title, lines, buttons)` (`templates/shell/documents.js:86`).
- **The company's settings**: the build's `portal.config.json` "company" (`engine/company.py`: `settings`, `page`), handed to the page as
  `PORTAL.company`; what an editor sets in this browser `portal.company` (`templates/brand.js:1388` `own`, `merged`); shared with everyone
  through the store (`templates/shell/themes.js` `coSend`, `coTake`; `functions/api/store.js`); the backup takes `portal.company` already
  (`templates/workspace.js:20`).
- **The Help**: `templates/help/manual.json` (chapter `settings`), `tests/help_steps.json`, `tools/check-help.mjs`.
- **The words**: `templates/shell/languages.js` (triples English, French, Spanish).

## 3. The audit of the part: every test that decides whether a capability is offered

### 3a. Tests that switch a capability off by surface (moved onto the table by this step)
| Where | The test today | What it decides |
|---|---|---|
| `views/lib/widgets/inserts.js:36-41` `CHIPS` | four lists | which chips a slide's, a theme page's, a cover's and a dashboard's rail hold |
| `editor/insert.js:5` `acts` | `E.dash` then a list of five kinds | which chips act on a dashboard |
| `editor/insert.js:6` `acts` | `E.mode === "slide"`, `!E.dk`, `!E.pg` per kind | which chips act on a slide, a theme's page, a cover |
| `editor/motion.js:13` `moCan` | `E.mode === "slide" && !E.dk && !E.pg && !E.dash` | the Motion card |
| `editor/motion.js:14` `ctlCan` | the same | the Controller chip, and (through `blkCan`) Blocks on a slide |
| `editor/blocks.js:13` `blkCan` | `E.dash` then the dashboard's own rule, else `ctlCan()` | Blocks |
| `editor/steps.js:15` `steppable` | `E.mode === "slide" && !E.pg` | what shows in a step |
| `editor/steps.js:261-262` `trigable`, `trigTo` | `E.mode === "slide" && !E.dk` | On click and When … then (`recipes.js:9` `rcCan` asks `trigable`) |
| `editor/looks.js:12` `lkCan` | `E.mode === "slide" && !E.dk && !E.pg && !E.dash && !E.wide` | Looks |
| `editor/spotstep.js:7` `spOn` | `E.mode === "slide" && !E.pg && !E.dash` | a spotlight step's ring and card |
| `editor/stepgal.js:20` `sgCards` | `E.dash && c.id === "out:spot"` | the Steps window's Spotlight card |
| `editor/ideas.js:12` `idCan` | `E.mode === "slide" && !E.dk && !E.pg && !E.dash` | the card In words and the ideas of a thing |
| `editor/ideas.js:101` | the same | the marker of ideas |

### 3b. Tests of the same shape left where they are, and why
- **A slide's own kinds of page** (`E.mode !== "slide"`: a theme's page; `E.dk`: a presentation's own cover or closing; `E.pg`: a page
  shown as a slide; `q.of === "theme"`: a part of the theme; `lockNow()`: a slide of a file that stands locked): these are not surfaces.
  They say what a thing is, not where a capability is allowed, and the same code answers them on every surface: `shapes.js:139, 145, 282,
  351, 397` (Breathes, Fills to a figure, Grow on a slide of one's own), `panel.js:51` (a linked chart), `files.js:9, 43` (a slide file, a
  spreadsheet's table), `tables.js:17`, `typing.js`, `gestures.js`, `head.js` (how a slide is kept). The rail's part of them (a theme's
  page holds no Blocks and no Controller, a cover no table, chart, steps) is in the table (`at`), because the rail is the table's.
- **How a dashboard is drawn and kept on the editing screen** (`E.dash` in `editor/dash.js`, `dashpanel.js`, `dashtable.js`,
  `blocks.js:14-466`, `drawing.js:225-300`, `gestures.js:35-119`, `screen.js`, `stepparts.js`, `timeline.js:10`, `typing.js:430`,
  `phrase.js:63`, `files.js:153`): two implementations of one capability (a tile and a thing). They are OL-1 to OL-5's work (one right
  pane, words and pictures as one, shapes as tiles), not a switch; listed in `docs/briefs/audit-one-logic.md`.
- **OT1's files** (not edited by this step; for OL-1): the tile heads' shortcuts and the dashboard's card table in
  `views/lib/widgets/{reading,kpi,heads,chead,hand,options,model,cards}.js` and `views/lib/kpihost.js`. What a switch must still hide
  there: a chart tile's head (its form chooser, Measure/By, its own filter) when Chart is off on dashboards; a text tile's and a table
  tile's head tools; the page's filter bar (Page filters); the marker of ideas on a tile (Ideas); `PORTAL.cards.of` (the card table)
  asking the table. Until OL-1 the dashboard switch of a rail tool hides its rail chip and the tile's cards in the right pane
  (`editor/dashpanel.js`); the head of a tile already made keeps its shortcuts. Page filters and Ideas on dashboards show no switch
  (their only controls are in those files).

## 4. The one table: where it is and why

**The core table is the register itself**: a new list `core` in `templates/register.json`, beside `caps`. One file, not a second: a
capability already describes itself there once (observation 157), and observation 252 asks that a new capability be one entry. A row of
`core` is a **process** (the owner's word, observation 251): what Admin Control shows as a row and what a surface test asks. Each
description of `caps` belongs to exactly one process, named by the process (`caps`: ids, or `kind:*`); the guard fails on a description
that belongs to none or to two, so a step that adds a description to the register has already put it in Admin Control. A capability of a
new kind is one new row of `core`: its row appears by itself.

A row: `{ id, group, icon, words: { en|fr|es: { name, line } }, caps: [...], rail?: n (its place on the rail), tool?: the rail chip's key,
at?: [kinds of page whose rail holds it: slide, theme, end, dash], slides, dashboards: "on" | "later:<step>" | "held:<step>" | "none",
since?: "YYYY-MM-DD" }`.
- `on`: built there and its switch works. `later:<step>`: not built there yet (no switch, a short note naming nothing but "comes
  later"); `held:<step>`: built there, its switch comes with that step (its controls are in files this step does not hold); `none`:
  does not belong there.
- The rules, pure (values in, values out): **`templates/core.js`, `PORTAL.core`**: `take`, `rows`, `groups`, `of(capId)`,
  `built(id, where)`, `allowed(id, where)`, `rail(kind)`, `off`/`set`/`clean` (the company's switches), `isNew(row, today)`,
  `guard(reg)`. `where` is a kind of page (`slide`, `theme`, `end`, `dash`) or a surface (`slides`, `dashboards`).
- **The switches**: the company's settings, one key `admin`: `{ "<process>": ["slides" | "dashboards", ...] }`, the surfaces a process
  is switched **off** on; nothing kept for what is on (on everywhere by default, observation 253). Cleaned by one rule written where it
  is needed and held equal by a test: `engine/company.py` `admin` (the build's `portal.config.json`), `PORTAL.core.clean` (asked by
  `templates/brand.js` `merged`) and the store's `company` (`functions/api/store.js`). **Corrected while building (decision 2656)**: in
  the browser the switches are kept under a name of their own, `portal.admin`, not inside `portal.company`: that record is the default
  design theme's values and is written whole when another theme becomes the default (`templates/shell/themes.js` `thDefault`,
  `thValues`), which would have carried the switches away. `portal.admin` is a part of the workspace document (`templates/workspace.js`,
  the backup); a downloaded file carries the company as it shows (`PORTAL.company.admin`); with the shared store on they are sent with
  the company's settings (`coSend` / `coTake`).

### The rows (in the rail's order, then the groups of the mock)
| Process | Rail | Slides | Dashboards | Register descriptions |
|---|---|---|---|---|
| Text | 1 | on | on | block:text, form:text |
| Shapes (lines and connectors with them) | 2 | on | later OL-3 | block:shape, deck:shapes, shapefind, grow, shapedials, shapelooks, shapesown, shapesdepth, shapefigure, shapefit, shapetail |
| Table | 3 | on | on | block:table, form:table, form:pivot |
| Chart | 4 | on | on | block:chart, form:* (the rest), dash:budget, whatif, fileplay, budgetup, copyto, stdhead |
| Living blocks | 5 | on | on | block:blk, living:*, option:*, phrase:box, dash:blocks, dash:blockspeed |
| Steps | 6 | on | on | block:steps, enter:*, follow:*, out:* (not spot), pace:*, deck:steps, deck:timeline, deck:point, dash:stepplay, dash:timeline |
| Controllers | 7 | on | later CT1 | block:ctl, controller:*, deck:controllers |
| Picture | 8 | on | later OL-2 | block:pic |
| Icons | 9 | on | later OL-3 | block:icon |
| Logo | 10 | on | none | block:logo |
| Motion | — | on | later OL-3 | driver:*, follower:*, ease:* |
| When … then | — | on | later OL-3 | when:*, then:* (not look) |
| Spotlight step | — | on | later OL-3 | out:spot, dash:spotlight |
| Looks | — | on | later OL-3 | look:*, then:look |
| In words | — | on | later OL-3 | idea:sentence |
| Ideas | — | on | held OL-1 | idea:marker, idea:list |
| Sections | — | held OL-1 | none | deck:sections |
| Page filters | — | none | held OL-1 | (none: older than the register) |
| Upload a file | — | held OL-4 | held OL-4 | (none) |
| Connect a folder | — | held OL-4 | held OL-4 | (none) |
| Connect a drive | — | held OL-4 | held OL-4 | (none) |

Against the mock: its rows "Lines and connectors" and "Big figure" are not rows of their own, because the app has no rail place for
them (a line is drawn from the Shapes tool, a big figure is the Chart's first form and the Text chip's Figure seed): a row whose switch
would hide a place that does not exist would not be true. Logo, Ideas and Sections are rows the mock did not have, because the register
holds them. The mock's "Map" row was the example of a row added later.

## 5. The rail: one order

The order is today's slide rail (Text, Shape, Table, Chart, Blocks, Steps, Controller, Picture, Icon, Logo; then More, Ask Madav, the
zoom): the dashboard's five chips already stand in that order, so nothing moves. `PORTAL.inserts.bar(kind)` takes its chips and their
order from `PORTAL.core.rail(kind)`; every rail draws every place; a tool that is off, not built or not held by that kind of page is an
empty place of a chip's width (not focusable, not read out). Where the rail has no room for the empty places they give way first
(before any chip narrows or folds into More), and a phone's rail, which scrolls sideways, has none: nothing that is on today moves out
of reach.

## 6. What the owner will see

- **Settings** (the gear, top right): one more row, **Admin Control**, with a button **Open**. Nothing else there changes. Editors
  only (not a viewer, not a downloaded file).
- **The Admin Control window**: the title, one line of what it is; a search field "Find a capability"; three chips All, Not on both,
  New; the table: the head Capability / Dashboard / Slides, the groups (Add to the page (the bottom rail); Make it move and react; Look
  and words; Bring data in), one row per process (its icon, its name, a line), a switch under Dashboard and under Slides; where a
  process is not built yet, or its switch comes with a later step, a short note stands in the switch's place ("Later", "Always on",
  "—"; the reason on hover and read out). Under the table "How it looks: the bottom rail": the dashboard's rail and the slides' rail in
  one order, a tool that is off an empty place; the place of the switch just turned flashes.
- **A switch turned off on Slides**: at once, with no reload, the tool's place on the slide's rail is empty, More no longer lists it, its
  windows and menus do not open, and a thing of that kind already on a slide stays drawn, can still be chosen, moved, sized, ordered and
  removed, but its cards are replaced by one card that says it is switched off and where to turn it on; its words are not typed in
  place. Motion, When … then, Looks, the spotlight step, In words, Ideas: their card or marker is not offered; what was made with them
  is kept as it is and still plays where the slide is read or presented. On again: everything back, at once.
- **A switch turned off on Dashboards** (Text, Table, Chart, Living blocks, Steps): the chip's place on the dashboard's rail is empty and a
  tile of that kind shows the same one card in the right pane; the tile stays drawn. (A tile's head keeps its shortcuts until OL-1.)
- French and Spanish; light and dark; a phone (the table's lines hidden under 760 px as in the mock, the two rails one under the other).

## 7. What this step builds and does not

Builds: the table and its rules, the guard, the surface tests of 3a on the table, the one rail order with empty places, Settings >
Admin Control, the switches kept and shared, the Help entry, the words, the checks, the rules.
Does not: edit OT1's files (3b); make anything work on a surface where it is not built (OL-2, OL-3, CT1); the one Bring in window
(OL-4); the guard against a second implementation (OL-6).

## 8. The order of work and the progress list

- [x] 1. This document.
- [x] 2. `templates/register.json` `core`, `templates/core.js`, `templates/shell.html`, `templates/register.js` (take),
      `tools/check-core.mjs`, `tests/test_core.py`; the guard in `tools/check-register.mjs`.
- [x] 3. `engine/company.py` `admin`, `templates/brand.js` (`merged`, `admin.own`, `admin.set`), `templates/workspace.js`, the store
      (`functions/api/store.js`, `templates/shell/themes.js`), `docs/company-settings.md`, `docs/workspace-contract.md`, their tests.
- [x] 4. The rail from the table (`inserts.js`: `CHIPS` deleted, `rail`; `editor/screen.js` `barTools`, `fitBar`; `editor/insert.js`
      `acts`, `whyNot`), empty places (`.ed-slot`), the fit (after the closer fit, before a chip narrows; none on a phone).
- [x] 5. The surface tests of 3a on the table (`coreOn`, `coreBuilt`; `ownSlide`, `moFits`); a thing whose process is off (`coreHeld`,
      `heldSec`, `canType`; a dashboard's tile in `dashpanel.js`); at once (`portal:core`, `onCore`).
- [x] 6. Settings > Admin Control (`templates/shell/admin.js`, a row of `settings.js` after Help, the styles, the words).
- [x] 7. The Help entry `admin-control` (chapter Settings, its own scene `admin` in `templates/helpview.js`), `tests/help_steps.json`.
- [x] 8. The walkthrough block "The core engine's one table and Settings > Admin Control"; the older blocks of the part.
- [x] 9. The plan's entry (OL0), the rules of five areas in their two files, the round summary; merge main; push; report.

## 9. Decided while building (decisions 2650 to 2666; the plan's entry OL0 has them in full)

- The mock's rows "Lines and connectors" and "Big figure" are not rows of their own (2653); the rail's order is the slide's as it stood
  (2652); In words and Ideas are two rows (2665); Blocks no longer rides on the Controller's rule (2666).
- Off keeps what was made (2657, 2658): the thing drawn, chosen, moved, sized, ordered and removed, one card in the place of its own, no
  typing in place; what tidies a value asks what the thing is (`moFits`), never the switch. Found while building: `moTidy` dropped a
  thing's motion whenever `moCan` said no, which a switch would have turned into a loss.
- New is `since` plus sixty days by the reader's date (2662): the first table has no `since`, so New is empty today and says so.
- The Settings row stands after Help, not after Backup: N5's approved order of the first nine rows stays as it is.

## 10. For OL-1 (what of OL0 lives in OT1's files)

- `views/lib/widgets/cards.js` `PORTAL.cards.of`: the one card table asks `PORTAL.core.allowed` (today the editing screen filters after it:
  `objSections` for a slide's thing, `dSecs` for a tile).
- A tile's head (`heads.js`, `chead.js`, `kpi.js`, `hand.js`, `options.js`): its form chooser, Measure / By, its own filter and its
  marker of ideas hidden while its row is off on dashboards; then `chart`, `text`, `table`, `blk` need no "until OL-1" note.
- `views/lib/kpihost.js`: the page's filter bar asks the row `filt`; the tile's ideas the row `ideas`. Then those rows' dashboards state
  goes from `held:OL-1` to `on` in `templates/register.json` and their switches appear by themselves.
- `templates/shell/decks.js` / `templates/decksecs.js`: Sections asks the row `sections` (slides `held:OL-1` to `on`).
