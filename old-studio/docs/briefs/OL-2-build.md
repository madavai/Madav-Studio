# OL-2 build document: words and pictures as one, one look, one Copy the look, one Undo (OL2, OL3)

> Step CL1 (19 December 2026, the owner's cleanup) deleted the briefs, build documents, mocks, screenshots and published copies of finished steps that this document may name under `docs/briefs/` and `docs/history/`, and October's snapshot; each stays in git history: `git show d5fbc6c1:<path>`.

Worker of step OL-2, section 17, 16 December 2026. Branch `claude/s17-OL-2` from `origin/main` (b6531852: OL-1 #302 and OL-1b #303
merged). Decisions 2500 to 2529. Briefs: `docs/briefs/OL.md`, `docs/briefs/OL-2.md` and `docs/briefs/OL-status.md` on
`claude/charming-clarke-hi2dzl`; read with `docs/briefs/OL-1-build.md`, `docs/briefs/OL-1b-build.md`, `docs/briefs/OT1-report.md` and the
round summary's entries of OT1, OL-0, OL-1 and OL-1b. Written before any code; read again at the start of each stretch; corrected when
something is decided. `docs/history/slide-editing-measured.md` is on neither main nor `claude/s17-PF-slide` today (that branch does not
exist yet: observation 278 schedules it for 17 December); looked for again at each merge of main.

## 1. The owner's words (copied whole from `docs/observations.md` on the shared branch)

## Observation 244: every capability of a chosen tile or thing in the right pane, the same on slides and dashboards (16 December 2026)

The owner, to section 17's coordinator, with a screenshot (`docs/history/screens/obs244-tile-panel.webp`) of the dashboard "2026 YTD Conso
DTC CB" (a document made from a file) on its editing screen, a red box round the chosen tile "CB IN EUR" (a big figure, 92,709,619, its head:
the form icon, Measure CB IN E…, the filter, the three dots) and a red box round the right pane, which shows only Chart (Form, Note),
Typography, Fill (Fill, Padding), Border (Colour, Width, Corner), Effects (Shadow) and Size and position (Width: 3, 4, 6, 8, 12): "When I'm
trying to change a tile, why am I not getting all of its properties on the right pane to change? For example, in this, I should be able to
change everything about its feature. Why? The same goes for slides. The user experience and behavior should be the same. When a user
clicks on a tile, be it on a slide or on a dashboard, all of its capabilities should be shown in the right pane so the user can change that
particular tile. Before you fix, I want to understand: do we have a different understanding?"
The coordinator's reading, confirmed by the owner (a selectable prompt, **"Yes, that's it"**): today a tile's capabilities are spread:
Measure, By and the filter in the tile's head; number format, comparison, targets and colours, the figure's words and sorting in the chart
window or not offered for that tile kind; and a chart on a slide shows more cards than the same chart on a dashboard. What the owner wants:
**one rule for every tile and thing, on a slide and a dashboard alike: when chosen, the right pane shows ALL its capabilities as cards**
(Measure, By, filters, figures' format, comparison, targets and colours, labels, sort, steps, motion, look), the head and the window keeping
their shortcuts. Planned as one step, **PN2**: first an audit of every tile kind and thing, slide and dashboard, listing each capability and
where it lives today; then every capability given its card in the right pane, the same on both. For the next coordinator (the owner: start
nothing new before the handover).

## Observation 245: one single logic for every tile, wherever it came from and wherever it stands (16 December 2026)

The owner, to section 17's coordinator, after observation 244: "Whether a tile is created via uploading a file or whether it is created by
the user by adding a tile doesn't matter. The user experience and behavior should be the same. There should be one single logic. If a tile
is added in the dashboard or if a tile is added in slides, it should refer to the same codebase, same behavior, same experience. That is
not how it is designed. Fix it. Ask me questions if it is not clear."
Asked (selectable prompts), the owner chose:
- how a file's tiles become the same: **"Made as ordinary charts"**: reading a file creates ordinary chart tiles, exactly as if each had
  been added with Chart; existing dashboards are converted once when opened, looking the same; one code path from then on; the old
  standard-tile code is deleted;
- when: **"Start it now"** (before the handover, beside WK1 and SH-C).
Planned as step **OT1** (one tile; brief `docs/briefs/OT1.md`), the stronger model; PN2 (observation 244, every capability in the right
pane) is built on it after.

## Observation 247: one logic for everything, shapes on dashboards too (16 December 2026)

Shown the audit's table (observation 246, `docs/briefs/audit-one-logic.md`) and asked whether everything beyond charts should become one
logic (a selectable prompt), the owner chose **"Yes, and shapes on dashboards too"**: every kind of thing uses the same code and the same
right pane on slides and dashboards: one right-pane builder for both (one card table, not `THING` and `TILE`); text and pictures as one;
one Undo; each slide-only capability (motion, When … then, looks, controllers, In words, the spotlight step) brought to dashboards; and
shapes, icons and connectors on dashboards too (this changes the owner's earlier choice in observation 94). Planned after OT1 as group
**OL** (one logic), for the next coordinator: its steps cut by the audit's rows (OL1 one pane builder and card table, with PN2; OL2 text and
pictures as one; OL3 one Undo; OL4 motion, When … then, looks and In words on dashboards; OL5 shapes, icons and connectors on dashboards;
the controllers on dashboards are CT1 in SC-C; the spotlight step on dashboards with OL4). Status: planned.

## Observation 249: the core engine (16 December 2026)

The owner, verbatim: "I call this the core engine. Any capability works one way. Now, whether we allow that capability on the dashboard,
data sources, or slides can vary, but the codebase, the way the solution is rendered on the screen, and the controls should be unified. Any
questions?" So: the **core engine** is the one implementation of every capability (one code path, one way of drawing it, one set of
controls in the right pane); which surfaces offer a capability (slides, dashboards, data sources) is a separate, per-surface allowance and
the only thing that may differ. Status: the rule for group OL; open questions asked of the owner.

## Observation 250: the core engine's answers: allowance in Settings, one way to bring data in, a guard (16 December 2026)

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

## Observation 251: Admin control, the core engine's switches (16 December 2026)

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

## Observation 252: every new capability appears in Admin Control and its switches work (16 December 2026)

The owner, verbatim: "Clearly define in the instructions: tomorrow, if a new capability is added dynamically, it should be available in this
Admin Control option, and the switch on/switch off should work." Written as a rule that holds everywhere: `.claude/rules/everywhere.md`
and `docs/reference/everywhere.md`, "The core engine and Admin control": a capability is added only by registering it in the core engine's
one table; from that entry it appears in Admin Control by itself and its Dashboard and Slides switches work at once; a step that adds a
capability any other way is not finished, and the guard check (OL7) fails on it. Status: a binding rule; built with OL0 and OL7.

## Observation 253: group OL's open questions answered (16 December 2026)

Asked by section 17's third coordinator (`session_01R7sWULEtAWEnFodadF38Ni`), seven selectable prompts on group OL (observations 247 to
250), the owner chose every recommended option:
- **Shapes, icons and connectors on a dashboard (OL5)**: **"As tiles in the grid"**: a shape or an icon is a tile like any other (placed,
  sized and moved in the grid); connectors join one tile to another and follow them when tiles move; the same Shapes window and right pane
  as on slides.
- **Words and pictures as one (OL2)**: **"Converted once, old code deleted"**: opening an old dashboard converts its text and picture
  tiles once, looking the same; from then on the slide's text and picture (styles, lists, letters, crop, fit, alt text) everywhere; the
  dashboard's own text and picture code, styles and checks deleted from the codebase (the "ask each time how far" of a removal: answered,
  deleted from the codebase).
- **The built-in Organization pages (Chargeback, Projects, People, the Ops KPI blocks), left by OT1 on their own drawing**: **"Yes, in OL,
  nothing lost"**: each built-in tile becomes an ordinary chart where a chart can say what it shows; what no chart can say today (pagers,
  two years side by side, tables that open) becomes a capability of the one engine, so every tile is one logic. One more OL step (OL8).
- **The Settings switch's defaults (OL0)**: **"On everywhere"**: every capability on for slides and dashboards from the start; a company
  can turn any off per surface in Settings.
- **Motion and When … then on a dashboard (OL4)**: **"On opening and on its step"**: a tile's entrance plays once when the dashboard opens
  (or when the tile scrolls into view), and again on its step when the dashboard's steps are played; When … then fires on a click or a
  figure crossing a mark, as on a slide; never replays while someone is reading.
- **One way to bring data in (OL6)**: **"One Bring in window"**: one window with three ways (Upload a file, A folder, A drive), opened from
  every place that brings something in today (home, Your documents, a dashboard, a slide, a block, Templates); only the last step differs
  (what is made from it: slides, a dashboard, a picture, a table); every old file picker deleted from the codebase.
- **One Undo (OL3)**: **"Every change to the document"**: one history per open document, the same on slides and dashboards: every change
  of a tile or thing (place, size, look, options, words, Measure/By, its own filter) undone by the head's Undo and Ctrl+Z; a reader's page
  filters and saved views are not edits and stay out.
Status: written into the OL briefs (`docs/briefs/OL.md` and `OL-1.md` to `OL-6.md`); OL starts when OT1 is merged.

## Observation 258: no assumptions; risks and challenges brought to notice (16 December 2026)

The owner, verbatim, written into OL-1's worker session (`session_01R7sWUKvsCzzByVwLdcZo63`) while it built: "Do not make any assumptions.
Highlight risks, highlight challenges, and bring it to notice." So every worker's report and every coordinator's merge summary leads with
the risks, the choices made without asking and what was not checked, before what was built; a choice that needs the owner is asked as a
selectable prompt. Status: binding; carried into every brief from OL-2 on (`docs/briefs/OL.md`).

## Observation 259: OL-1 merged as built; its unchecked items completed now (16 December 2026)

Asked two selectable prompts on OL-1's report, the owner chose **"Merge as built"** (a dashboard tile's Steps card first, as on slides; a
slide chart's first card named by its form; Sections off keeps existing sections; Page filters off keeps the active chips) and, on what
OL-1 had not checked (a slide chart's new fill, border and note in a presentation file and a PDF; a tile's new chart colours in a page's
downloaded file; the new look values through the shared store; Spanish on screen), wrote: "No, I want this to be completed now. Is there
any reason why it did not finish?" So: OL-1 merged (#302); its worker (`session_01R7sWUKvsCzzByVwLdcZo63`) checks and fixes those now
on `claude/s17-OL-1b` (decisions from 2463), adds a check for each, and answers the owner's question; OL-2 starts once OL-1b is merged.

## Observation 270: unification first, and a status report at every step (16 December 2026)

The owner, verbatim: "Without completing the unification task, let us not move forward. I want a clear status report again at every step:
what is unified, what is not unified, and if not unified, why it is not unified." So: nothing outside group OL starts (the sign-in
discussion only talks); after every OL merge the coordinator updates `docs/briefs/OL-status.md` (one row per capability: unified or not,
and if not, why and which step unifies it) and shows the owner that report; every OL worker's report carries the same table for its part.
The coordinator's check of 16 December 2026 found two separate implementations no OL step named: Copy the look (`editor/typing.js`
`brush` for slides, `editor/dashpanel.js` `dashBrush` for dashboards) and the downloaded file's own drawing of tiles (`templates/viewer.js`,
1,396 lines). Status: binding.

## Observation 271: Copy the look unified in OL-2; the downloaded file keeps its own viewer (16 December 2026)

Asked how the two implementations no OL step named should be unified, the owner first answered "I want unification. I want an
explanation of why it cannot be unified." Told why each is separate: Copy the look for no good reason (each surface keeps its look values
in its own fields, `f` and `fx`, so each got its own copier, `brush` in `editor/typing.js` and `dashBrush` in `editor/dashpanel.js`); the
downloaded file by the owner's own earlier rule, quoted at the head of `templates/viewer.js`: "only information can still be interactive
based on the data available only in that sheet and filters and without giving the core logic in that HTML". Asked again (a selectable
prompt), the owner chose **"Keep the separate viewer"**: the file keeps its own small viewer, and the guard (OL-6) allows it as the one
named exception; **Copy the look is unified in OL-2** (one copier for slides and dashboards, on the one look model). Status: written into
OL-2 and OL-6's briefs and `docs/briefs/OL-status.md`.

## Observation 272: what "unification" means (16 December 2026)

The owner, verbatim: "The term "unification" I'm referring to here is that the dashboard and slides use the same logic for a given
capability." So the status (`docs/briefs/OL-status.md`) sorts capabilities in three: **one logic** (the same code on both); **two
logics** (a capability that exists on both, or comes in two ways, done by two codes: a unification gap); and **one logic, on slides only**
(not a unification gap: bringing it to dashboards is an extension, observation 247, and its allowance a switch in Admin Control, 249).
Status: the table rewritten; the order of OL asked of the owner.

## Observation 273: the gaps first, the extensions after (16 December 2026)

Asked the order of what remains, the owner chose **"Gaps first, extensions after"**: OL-2 (the look, Copy the look, text, picture, one's
own table, Undo), then OL-4 (bringing data in) beside OL-5 (the built-in pages' charts), then the guard OL-6, which finishes unification;
then the audit table shown to the owner; only after that, as extensions, OL-3 (motion, When … then, looks, In words, the spotlight step,
the last two entrances, shapes, icons and connectors on dashboards) and CT1 (controllers), and those only once the owner has discussed
(observation 254). Status: OL's order and briefs changed.

## Observation 274: the extensions before the guard; every future capability built once, for every surface (16 December 2026)

The owner, verbatim: "Extension to be completed before the guard. When a capability is developed in the future, always make it available
for all capabilities. We may not use it, but it should be one core. That way, we do not duplicate multiple logics for the same purpose."
So (changing observation 273's "extensions after"): OL-3 (motion, When … then, looks, In words, the spotlight step, the last two
entrances, shapes, icons and connectors on dashboards) and CT1 (controllers on dashboards, step 1 of SC-C) are built **before** the guard
OL-6; the order: OL-2, then OL-4 beside OL-5, then OL-3, then CT1, then OL-6. And a **standing rule for every future step**: a new
capability is built once, in the core engine, for every surface (slides and dashboards, and data in where it applies), even where it will
not be used at first; where a surface does not use it, its Admin Control switch is turned off, never left unbuilt and never built twice.
Written into `.claude/rules/everywhere.md` and `docs/reference/everywhere.md` ("The core engine and Admin control"). Status: binding.

## Observation 277: editing a slide feels laggy (16 December 2026)

The owner, verbatim: "What I have observed is that, while testing, when creating slides and adding live buttons, connectors, steps, and
sometimes tables, especially slides, they feel laggy. Somewhere, performance is not great. Something is killing the smoothness of the user
experience. Technically, HTML is supposed to be faster than [the presentation program], as everything is pre-designed. It's only pick and choose the
objects. It's only the data that is not native, right? There is an opportunity to really make it a super fast and super, super great
experience." The first audit measured each change on a
dashboard's editing screen at 0.3 to 0.8 s on a slow laptop (most of a board redrawn for one tile) and typing on a slide at 24 to 64 ms;
adding a living block, a connector, a step or a table on a slide was not measured. Status: the first focus of the deep review
(`docs/briefs/PF-deep.md`).

## Observation 278: the slide-editing measurement tomorrow; everything else carries on (16 December 2026)

Asked when slide editing should be measured (observation 277), the owner answered: "Do it tomorrow, as I don't have enough credit today.
Let the credit reset happen tomorrow, and then run this." Asked whether everything else should wait too, the owner chose **"Only the
measurement waits"**: OL-1b is merged when it reports and OL-2 starts at once; the measurement (a short read-only session: each slide
action timed, what each really does, its findings for OL-2 and the deep review) starts after the credit resets, 17 December 2026, 00:00
UTC. Brief: `docs/briefs/PF-slide.md`. Status: scheduled.

## 2. Where everything is (main b6531852; every line read on it)

### 2a. Words
| Capability | A slide (a thing of a canvas) | A dashboard (a tile) |
|---|---|---|
| What is kept | `{ k: "text", x, y, w, h, paras: [{ t, runs, r, lv }], f }`; a paragraph's role `r`: heading `h`, bullet `b` (level `lv`), numbered `n`, a figure's value `v`, a statement `q`, the line under it `by`, a link's pill `go` (`canvas/model.js:420` `paras`, `:402` `runs`) | the description itself: `{ type: "kpi", form: "text", kind: head / para / list / steps / quote / fig, title, note, val, runs: { title, note, val }, fx, to, ph }` (`widgets/window.js:361` `PFIELDS`, `:225` `runsClean`) |
| Drawn by | `canvas/renderer.js` (the text of a thing, `boxLook` :72, `effects` :88) | `window.js:112` `part()`: `wp-head`, `wp-list`, `wp-steps`, `wp-quote`, `wp-fig`, `wg-note` (:118 to :159), runs as `.wr` spans (`runSpan` :245), the look by `fxOn` (:312) through classes `wx-*`, `wp-sz`, `wp-col` and the block "the format ribbon on a tile" of `styles/portal.css` (65 lines with `wp-`/`wx-`) |
| Typed | `editor/typing.js` (`typeStart`, `typeEnd`: runs, lists, Tab levels, paste) | `widgets/hand.js:292` `typed()` (content-editable fields `wp-ed`), `typeWrite` :268, `typeEnd` :284, `domRaw` / `normChars` / `wordsRead` (:340 to :403), `newText` :222 |
| Cards | Styles, Typography, Paragraph, Lists, Leads to, Text box, Letters, Size, Box, Effects, In words, When … then, Motion, Arrange (`cards.js` row `text`) | Text (its fields), Typography, Paragraph, Fill, Border, Effects, Size (`cards.js` row `words`; `dashpanel.js` `tileCards`) |
| Its own window when read | none (the editing screen) | `window.js:389` `openPart` (the component window with the ribbon `templates/ribbon.js`), reached from the three dots "Change" where the page is read (`heads.js:375`) and `DASH.part` (`hand.js:876`) |
| In a page's downloaded file | the slide's HTML carries the canvas | `PORTAL.filePanel` (`model.js:53`) with `PORTAL.fxFile` (`window.js:302`): the viewer writes the words with plain styles |

### 2b. Pictures
| Capability | A slide | A dashboard |
|---|---|---|
| What is kept | `{ k: "pic", src, crop, fit, op, alt, f }` (`canvas/objects.js`) | `{ form: "text", kind: "pic", img, title, note, fx }` |
| Drawn by | `canvas/renderer.js` | `window.js:158` (`wp-pic`: an `img`, a caption) |
| Cards | Picture (fit, crop, opacity, alt, Another picture), Size, Appearance, Effects, Advanced, When … then, Motion, Arrange | Picture (Another picture), Typography, Fill, Border, Effects, Size |
| Made | the insert bar's Picture, a paste, a drop | not on the insert bar since observation 113 (`inserts.js:37`); one it holds is kept, changed and removed |

### 2c. A table of one's own
One table engine already (the canvas's table, `tb` on the tile, drawn by `PORTAL.canvas.tableTile`, typed in place by the slide's own
stage laid over the tile: `editor/dashtable.js`, `E.dt`). Two rows of the card table (`table`, `owntable`), two handlings of its look
(`f` of the table, `fx` of the tile), an old form still read (a tile with no `tb`: rows typed as `a | b` lines, `window.js:150`,
`gridOf`, the table case of `typed()`), and two Undo lines (the slide's while the table is in hand, one step of the dashboard's a visit:
`hand.js:919` `tableEd`, `tableKeep`, `TBED`).

### 2d. The look
| | A slide's thing | A dashboard's tile |
|---|---|---|
| Kept in | `q.f`, cleaned by `PORTAL.canvas` `fmt` (`canvas/model.js:347`): `F_NUM`, `F_ONE`, `F_ON` (b, i, u, s, sh), `F_COL`, gradients, fills of other kinds, effects `fx: [...]`, letters | `d.fx`, cleaned by `PORTAL.cards.clean` (`cards.js:54`): font, pt, lh, ls, ind, sb, sa, fa, lw, pad, r, oa; b, i, u, s, sh; c, hl, fill, fill2, ln, acc, oth; va, al, an, ld |
| Colour names | `TOKENS` brand, strong, ink, deep, dark, grey, white, panel, or a hexadecimal value (`model.js:141`) | `COLOURS` brand, strong, title, tx, tx2, s2, s3, warn, bad, or a hexadecimal value (`cards.js:44`) |
| A chart's own colours | on the thing: `c1`, `c2`, `a2` (`renderer.js:523`) | in the look: `acc`, `oth`, `oa` (OL-1) |
| Worn by | `boxLook` and `effects` (`renderer.js:72`, `:88`) | `fxOn` (`window.js:312`), `fxFile` for a file |
| Read and written by | the panel's rows `f.<name>` (`editor/panel.js`, `pane.js` `rows([...], q)`), `edit()` | `PORTAL.cards.read` / `write`, the engine's `lookSet`, `lookOne`, `fxSet`, `fxState` (`hand.js:405` to `:470`, `:758`), rows `t.<name>` (`dashpanel.js`) |
The tile's names are a subset of the canvas's (the format ribbon's names, kept by both) except: the colour names, `acc` / `oth` / `oa`,
the least size (6 against 3), and `va` (a tile's superscript and subscript; a canvas keeps them on runs).

### 2e. Copy the look
- A slide: `brush`, `brushSet`, `brushTop` (`editor/typing.js:422` to `:436`), given in `gestures.js:289`; a table's cell `tbBrush`
  (`tabletools.js:442`, `tbLookGive`); a living block's design (`bl`); kept in hand by a double click; Escape (`steps.js:590`).
- A dashboard: `dashBrush`, `dashBrushPaint` (`editor/dashpanel.js:304`), the engine's `FXBRUSH`, `brushOn` (`hand.js:485`), `api.brush`,
  `api.brushing` (`hand.js:872`); a living block's design (`FXBRUSH.bl`); Escape (`steps.js:572`).
- Shared already: what is taken and given, `PORTAL.cards.brush` and `give` (`cards.js:155`).

### 2f. Undo
| Stack | Where | What it holds |
|---|---|---|
| `E.undo`, `E.redo` | `editor/head.js:551` to `:588` (`snap`, `pushUndo`, `restore`, `undo`, `redo`, `edit`: a burst of 900 ms one step; fifty) | the open slide or theme as values (`E.doc`, names, colours, files); a marker `{ hist: 1 }` for a step done with slides |
| `undos`, `redos` | `widgets/kpi.js:843` to `:867` (`pushUndo`, `apply`, `undoLast`, `redoLast`, `backTo`, `snapNow` :778; fifty), `fxUndo` (`hand.js:459`: 900 ms one step), `typeMark` / `typeSnap` (a typing session one step), `lookHold` (a colour followed live one step), `TBED` (a table's visit one step), `BKSET` | the dashboard as values (tiles, tabs, steps, theme, and the views they are kept in) |
| `HIST` | `shell/templates.js:1122` (`SL.hist`) | what is done with slides of a presentation (deleted, duplicated, ordered, sections) |
| `state.hist` | `widgets/kpi.js:812` | the engine's older arranging line (100 deep): to be read before it is touched |
The head's Undo and Ctrl+Z (`editor/screen.js:19`, `steps.js:573`, `:585`, `:605`) call `undo()`; on a dashboard `E.undo` is empty and the
dashboard stands in as the slides' store with `hist` = the engine's Undo (`head.js:278`). Where a dashboard is read (no pencil) a
reader's change on a tile shows "Take the last change back" (`heads.js:515`) and the eye list its Undo (`hand.js:842`): the same `undos`.
What takes a step of the engine's line today (every `apply(` and `pushUndo(` read): a tile added, removed, moved, sized, put on a tab,
its form, description, note, look, words, table, block, hidden, its place in the list; tabs; steps; the theme worn; rows or canvas;
what Madav drew; **and which filters show** (`reading.js:383`, "The filters that show are kept in your view"). A filter's value and a
saved view named, starred or removed take no step.

## 3. What is built

### 3a. One Undo (`templates/history.js`, `PORTAL.history`)
One rule of values for a line of steps: `make({ limit })` gives `{ push(state, o), undo(now), redo(now), can(), size(), cut(),
mark(), back(mark), drop(), clear() }`; `o.burst` (a key: changes of one key within 900 ms are one step), fifty steps. Each open
document has one line: a slide or a theme its own (`E.line`), a dashboard its own (the engine's `LINE`). `E.undo`, `E.redo`,
`E.burstAt`, `undos`, `redos`, `fxLast` and the two `pushUndo` bodies are deleted; the head's Undo, Redo and Ctrl+Z ask the open
document's line through one pair `undo()` / `redo()`. A table, a text or a picture of a tile in hand (3c) takes its steps on the
dashboard's line, one a change, never on a second line of the stage; `TBED`'s "one step a visit" is deleted. What a line holds stays
each document's own values (a slide's canvas, a dashboard's tiles). A reader's filters and saved views stay out, as today.

### 3b. One look, one Copy the look
One set of fields, one cleaner, one reader and writer: the canvas's format (`PORTAL.canvas.fmt`) is the look of every thing and
tile. A tile keeps it under `fx` (the name `f` on a chart's description is its filters), cleaned by the same rule; a tile's old
`fx` is converted once by `tidy` (colour names by one table; `va` to the runs), looking the same. `PORTAL.cards.clean`, `read`,
`write`, `COLOURS`, `NUM`, `WORD`, `FLAGS`, `INKS` are deleted (their callers ask the canvas's rule). The look cards (Typography,
Fill, Border, Effects) are made by one maker for a thing and a tile (the rows `f.<name>`; today `t.<name>` beside them).
One copier: `brush`, `brushSet`, `brushTop` take and give on both surfaces (a tile pressed takes it as a thing pressed does);
`dashBrush`, `dashBrushPaint`, `FXBRUSH`, `brushOn`, `api.brush`, `api.brushing` are deleted; kept in hand, Escape, a table's
cell and a living block's design as before.

### 3c. One words, one picture
A tile of words or a picture keeps the canvas's own thing (`ob`: `{ k: "text", paras, f }` or `{ k: "pic", src, crop, fit, op,
alt, f }`), as a table tile keeps `tb` and a living block `bk`. Drawn in the tile by the canvas's renderer (`PORTAL.canvas`
`thingTile`, beside `tableTile`, `chartTile`, `blockTile`); chosen on the editing screen it is in hand on the slide's own stage
laid over the tile (`dashtable.js` made general: a table, a text, a picture), so typing, runs, lists, levels, styles, letters,
crop, fit, opacity, alt and effects are the slide's own code, and the pane shows the slide's cards (one row `text`, one row `pic`,
one row `table` of the card table; `words`, `picture`, `owntable` deleted). The dashboard's kinds become seeds of the one text:
Heading (`h`), Text, List (`b`), Steps (`n`), Statement (`q`, `by`), Figure in words (`v`, `by`). Picture stands on the dashboard's
insert bar again. `tidy` converts an old tile once (title, note, val, runs, fx, img, to, ph to `ob`), looking the same. The
viewer (`templates/viewer.js`) draws the one text and picture from values. Deleted: `part()`'s `wp-*` cases, `typed()` and its
helpers, `PFIELDS`, `openPart`'s words and picture, `fxOn`'s words half, `fxFile`, the block of `portal.css`, their words and
checks.

## 4. What the owner will see (before building)
- **A dashboard's editing screen, Text on the bottom rail**: its seeds place a text typed where it stands, exactly as on a slide:
  the cursor in it, bold / italic / colour on the words chosen, Tab for a list's levels. The right pane shows the slide's cards:
  Styles, Typography, Paragraph, Lists, Text box, Letters, Size and position, Box, Effects.
- **Picture on a dashboard's rail** (new again): a picture chosen from a file stands as a tile; its pane: Picture (fit, crop,
  opacity, alt text, Another picture), Appearance, Effects, Size and position.
- **An old dashboard opened**: its headings, texts, lists, steps, statements, figures in words and pictures stand as before.
- **Undo**: the head's Undo and Ctrl+Z take back the last change of the document, whatever it was (a chart's form, typed words, a
  picture's crop, a tile moved or sized), one step each, the same on a slide and a dashboard; a table typed on a dashboard is no
  longer one step for the whole visit but one step a change, as on a slide.
- **Copy the look**: the same brush, the same words said, on both.
- **Nothing else moves.**

## 5. Open choices sent to the coordinator before they are built (observation 258)
Listed in section 8 as they are asked and answered.

## 6. What this step does not build
Motion, When … then, Looks, In words, the spotlight step, shapes, icons and lines on dashboards (OL-3); one Bring in window (OL-4);
the built-in pages' tiles (OL-5); the sent-tiles kind (OL-SD); the guard (OL-6). The downloaded file keeps its own viewer
(observation 271).

## 7. The order of work and the progress list
- [x] 1. This document.
- [x] 2. `tools/perf/run.js` before.
- [x] 3. One Undo: `templates/history.js`, the editing screen, the engine, the shell; `tools/check-history.mjs`.
- [x] 4. One Copy the look. One look: fields, cleaner, reader, writer, colour names, a chart's colours (after the coordinator's
  answers, observation 287). One maker of the look cards and one drawing of a box's look (decision 2519).
- [x] 5. One words, one picture; the old table of lines converted; the viewer; the deletions (the format ribbon among them).
- [x] 6. The Help's entry, the words (French, Spanish); observation 274's rule onto main. Observation 294's rule came with RL1.
- [x] 7. The walkthrough block; the older blocks rerun (named in the report).
- [x] 8. `tools/perf/run.js` after; a table's and a text's adding, moving and Undo on a slide, before and after.
- [x] 9. The plan's entry, the rules, the round summary; main merged; pushed; the report (RISKS first; the status table).

## 8. Decided, asked and found while building
- **Asked.** Seven questions went to the coordinator before the look and the words were built. The answers came late (they waited
  on the owner), after text, picture, Undo and Copy the look were built by the precedent of the canvas's existing carry; they were
  then followed: Q1 one set of fields, cleaner, reader and writer (`fx` and `f` keep their names); Q2 one rule of both colour names;
  Q3 `acc`, `oth`, `oa` on both surfaces; Q4 an old title becomes a heading paragraph; Q5 each change its own step; Q6 "which filters
  show" stays a step; Q7 Change opens the editing screen, the component's window and the ribbon deleted.
- **Decisions 2500 to 2518**: in `docs/plan-editor.md`, section 17, "OL-2".
- **One maker of the look cards (first reported as not built; built on the owner's word of 17 December, "Finish it in OL-2 now").**
  `lookSecs(X)` makes Typography, Fill, Border and Effects for a chart's tile and for a chart, a linked chart and a living block on
  a slide, one set of rows; `PORTAL.canvas.boxStyle` draws each value on both. Decisions 2519 to 2523.
- **Found.** The store keeps a twin of the canvas's cleaner (`functions/api/store.js`): the union of fields and names is written in
  both. `tests/test_motion.py` pins the order of the page's scripts: `shell-history` stands before `shell-looks`. A part's top-level
  `var` is not there at run time for a function of another part: constants are written where they are used.
- **What a converted tile looks like, against before** (the house's look wins, observation 294): body words in the canvas's ink
  (slightly darker than the page's text colour); bullets and numbers are the slide's markers; a heading line at weight 500 (600
  before); a link is the slide's pill (smaller, no arrow); a picture's caption is the tile's note; an old table of lines is the one
  table; a table tile's title keeps no runs; on a dashboard wearing a design theme a tile's text is drawn with the house's palette,
  as its tables already were.

## 9. The report (17 December 2026; risks first)
Branch `claude/s17-OL-2`, origin/main 14282e92 (RL1, RL1b, TH1, the slide-editing measurement, RN1, AS1, PT1) merged in. No pull request opened,
nothing merged. Decisions 2500 to 2523, next free 2524.

### RISKS (first)
1. **The look cards changed on both surfaces** (one maker, on the owner's word "Finish it in OL-2 now", decision 2519). A chart's
   tile gains the corners' tiles and three effects (a shadow, an inner shadow, a glow). A chart on a slide gains its title's size,
   style, highlight and alignment, the fill's transparency, padding and a Shadow switch, and loses the Solid / Linear tiles (a
   gradient is "Second colour" now; a kept gradient draws as before). Padding is in pixels on both (it was inches on a tile).
2. **A tile whose Typography family or colour was set before now shows them on every word in it**, not its title alone (2523): the
   one drawing does what a slide's chart did. A kept tile can look different.
3. **A mistake of mine, found and fixed at the last merge**: OL-2's stylesheet clean-up had also removed fifteen live rules that lay
   out the chart gallery of "Add a chart" (their selectors name the deleted class only inside `:not()`). The walkthrough did not
   catch it (the gallery worked, laid out wrongly). The stylesheet is main's again, less only the rules of what OL-2 deleted. The
   head sent on 17 December 01:05 UTC (2e68cc26) had this fault; do not merge that head.
4. **Another regression found by rerunning NF5 and fixed**: the dashboard's own `put("text", …)` with no thing was refused; it adds
   an empty text again.
5. **The slide's panel keeps its own writer of a thing's `f`** (a theme's base, the words chosen); it ends in `fmt` (2518).
6. **A converted text tile is drawn by the canvas**: slightly darker ink, the slide's bullet and number markers, heading weight 500
   (600 before), a smaller link pill, a picture's caption as the tile's note, an old table of lines as the one table.
7. **Observation 113 ("No new pictures") is replaced**, as the brief asks: Picture is on the dashboard's rail.
8. **The format ribbon and the component's own window are deleted**; `CLAUDE.md`'s table lost the ribbon's path.
9. **The store's twin cleaner changed** (`functions/api/store.js`) and must deploy with the page.
10. **Padding has no "give it back" arrow of its own** (emptied, it reads "Auto"): with the arrow, the French label widened the
   pane's label column and cut other rows' values. Two more regressions were found by rerunning blocks after main's AS1 and fixed:
   a row of "Everything on this dashboard" chose its tile but the pane kept the text in hand.
11. **Not checked**: the full walk; a presentation program opening a file with a slide chart's new values (padding, the title's
   size) or a tile's highlighted run; a shadow's slant and height are drawn on neither surface's box (as before on a slide).

### What the owner sees, with the clicks
- A dashboard, the pencil: the rail's **Text** opens the slide's seven seeds; the rail holds **Picture**.
- Click a text tile: type as on a slide; select words and press Bold or a colour; the pane shows the slide's text cards.
- Click a chart tile, then a chart on a slide: Typography, Fill, Border and Effects hold the same rows on both. In Effects press
  the Shadow tile: the tile casts it. In Border press a Corners tile.
- The head's brush copies a look between texts, charts and across. Undo, Redo and Ctrl+Z take back each change in turn.
- Where a dashboard is read: Change on a text or picture opens the editing screen with that tile chosen.

### Status (rows of OL-status.md)
| Capability | Now | How |
|---|---|---|
| Text | Unified | the canvas's text on a tile (`ob`, `thingTile`), the slide's typing and cards |
| Picture | Unified | the canvas's picture on a tile; Picture on the dashboard's rail |
| Undo | Unified | `PORTAL.history`; three lines made by it; no stack of its own anywhere |
| Copy the look | Unified | one copier (`E.brush`) |
| The look (Typography, Fill, Border, Effects) | Unified | one set of fields, `fmt`, `lookRead`, `lookWrite`, one rule of colour names, `acc`/`oth`/`oa`; one maker of the cards `lookSecs`; one drawing `boxStyle` |
| Table (one's own) | Mostly | the one table on both; its tile keeps the row `owntable` (its title, its box, by the one look cards) beside the table's cards |
| The downloaded file's tiles | Two by the owner's choice | the viewer draws plain values |

### Deleted from the codebase
See the plan's entry ("Deleted from the codebase"): the dashboard's typing, the `wp-*` drawing, `PFIELDS`, the component's window,
the format ribbon, `dashBrush`, the second Undo stacks, `PORTAL.cards.clean`/`read`/`write`, a slide chart's `c1`/`c2`/`a2`, the
two sets of look rows, 85 dead rules of `portal.css`, four sentences in three languages, their checks.

### Checks
- Unit tests: 345 run, OK, 3 skipped. Every `tools/check-*.mjs` passes (new: `check-history.mjs`). `tokens.py --check` and
  `make-guide --check` pass.
- Walkthrough blocks passed on the final page or after the last change that touches them: the OL-2 block (with the one-look
  and the one-maker checks), U2, U3, U3b, U3c, U5, U8, U10, U11, U15f, U18, N3, N15e, D4, D5, D6, S6, S11, S14, S15, R18, NF3,
  NF5 (all three), the assistant, LD1, LO1, PN1, OT1, OL0, OL1, OL1b, RL1, TH1, RN1, AS1, PT1.
- `docs/history/slide-editing-measured.md` (now on main) read: its points 2, 4 and 5 (every change redraws the slide, saves the
  whole presentation, and Undo keeps whole copies) are unchanged by OL-2; `PORTAL.history` takes a state as a function, so a later
  step can keep lighter steps without changing its callers.

### Speed (`node tools/perf/run.js`)
- Page 12,096,656 bytes before; 12,057,357 with the one maker (before the last merge of main).
- Before: above ceiling laptop repeat.homeUsable 567/550, slow tilePick 405/350, slow presentNext 343/300.
- After (the last run, with the one maker): every line within its ceiling (slow tilePick 324/350, slideTyping 40/80).
- A slide, CPU slowed 4 times, median of 5, before / after the first build: add a text 377 / 393 ms; move 90 / 103; undo the move
  100 / 115; undo the text 148 / 136; add a table 466 / 499; undo the table 66 / 59.

### The "before" figures for the step that follows (`tools/perf/slide.js`, 10 things on the slide; this branch's head 6bfd2eec; one run each)
The owner chose (17 December): OL-2 is merged as it stands; the measurement's three findings (the one Undo as changes with only those
things drawn again, the Table panel built once, a key redrawing only itself) are a step of their own. These are its starting figures:
from the action to the next frame ("input"), the time the page stayed busy, and the longest single task, in milliseconds.

| Row | Laptop: input / busy / longest | Slowed 4 times: input / busy / longest |
|---|---|---|
| A table added (`addTable`) | 104 / 84 / 60 | 368 / 583 / 225 |
| The table dragged (`tableDrag`) | 32 / 0 / 0 | 120 / 1014 / 91 |
| Undo of the table (`tableUndo`) | 32 / 0 / 0 | 120 / 119 / 88 |
| Undo (`undo`) | 32 / 0 / 0 | 104 / 117 / 77 |
| A text opened and typed in (`textType`) | 56 / 0 / 0 | 296 / 513 / 166 |
| A cell typed in (`tableType`) | 24 / 0 / 0 | 96 / 295 / 58 |
| An arrow key (`arrow`) | 24 / 0 / 0 | 96 / 73 / 71 |
| A thing dragged (`drag`) | 24 / 0 / 0 | 104 / 793 / 76 |
| A thing chosen (`pick`) | 136 / 106 / 102 | 480 / 602 / 360 |

**RN1's phone check, corrected**: the block passed on this branch after the RN1 and AS1 merge; it was not rerun after the PT1 merge
when the report was sent. Run since at 6bfd2eec: "on a phone a double tap on a dashboard's tab gives its name's field" fails
(`[[195.02, 103], null, true]`: the tab found, no field focused), as on main 14282e92's own page. It came in with PT1, not OL-2.
