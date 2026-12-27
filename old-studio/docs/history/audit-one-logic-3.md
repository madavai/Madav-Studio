# Audit, third run: one logic for slides and dashboards? (18 December 2026)

Step AU3 of section 17, read-only: no app code changed. Run on main at `704666cf` (AF-H, #357), after the audit's fixes AF-A to AF-H
(#336 to #357) and the day's other steps (Y-A to Y-D, SH-D, SH-D2, SH-E, LB-C, LB-D). The method, the 43 rows and the words are those of
AU2 (`docs/history/audit-one-logic-after.md`): every claim read in the code, nothing taken from a step's report. File and line are of
`templates/` at that commit unless said.

## Short answer

**Almost finished.** AU2 found 14 of 43 one logic; today **38 of 43 are one logic**, 2 more are one logic and differ only by nature (a
connector between tiles; a free page against a grid), 3 are one engine with a part left, and **none is "not one"**. The three owner's
choices stand as before. Of AU2's fourteen findings, eleven are fixed in the code, three partly.

| | AU2 | AU3 |
|---|---|---|
| One logic | 14 | 38 |
| One logic, different by nature (written as such) | — | 2 |
| One engine, a part still twice or decided by the surface ("mostly") | 20 | 3 |
| Not one logic | 9 | 0 |
| The owner's choice (271, 321, 322) | 3 | 3 |

**For the owner, in one line: 38 of 43 capabilities are one logic now (40 counting the two that differ by nature); three have a small part
left, and the day's new capabilities brought two small twins (the Window card, steps that change the view).**

Checks run once: the unit tests, 425 tests, OK (3 skipped); the guard (`tests/test_core_engine.py`), 31 tests, OK.

## The table

| # | Capability | AU2 | AU3 | Why (what is left, or what made it one) |
|---|---|---|---|---|
| 1 | Admin Control | Mostly | **Mostly** | The table is asked everywhere AU2 named. Left: the Window's drawing asks its row on dashboards only (`views/lib/widgets/reading.js:498` asks `shwin`; `canvas/renderer.js:755` draws a slide's window without asking). |
| 2 | The bottom rail | Mostly | **Yes** | `editor/insert.js:8-10`: what is left is a slide's kinds of page (locked, a theme's page), the guard's entry `theme-rail`, by nature. |
| 3 | Right pane, card table | Mostly | **Yes** | The twins of rows 17, 18, 28, 37, 41 are gone; three cards a tile makes by nature (`tile-cards`). See N1 for the Window card. |
| 4 | A chart | Yes | **Yes** | |
| 5 | A chart from another source | No | **Yes** | Its row is the chart's (`views/lib/widgets/cards.js:44`), drawn by `PORTAL.farNode` on both (`reading.js:488`); `far` of `heads.js` deleted. |
| 6 | Big figure, table of figures | Yes | **Yes** | |
| 7 | A chart's own filter, budget, what-if | Yes | **Yes** | |
| 8 | Page filters | Mostly | **Yes** | One rule of a line that passes, `PORTAL.dctl.pass` (`dctl.js:132`, asked by `kpihost.js:892`, `lines.js:272`); the built-in pages' bar asks `filtOn` (`explore.js:572`). |
| 9 | A chart's head | No | **Yes** | The row `chead` (Dashboard on, Slides off) asked by `chead.js` `parts` and `dots`; nothing decided by `where` but two words. |
| 10 | Linked chart | Yes | **Yes** | F13 written in the code (`editor/drawing.js:611` writes `c1`, read by `canvas/renderer.js:650`); not looked at in a browser here. |
| 11 | Text | Mostly | **Yes** | The tile's box drawn by the renderer's `boxLook`; `TILE_BOX`, `thingBox` deleted. |
| 12 | Picture | Mostly | **Yes** | One `picPlaceSec` (`editor/pane.js:18`, asked by `dashpanel.js:91`), one `picTile`. |
| 13 | Table of one's own | Mostly | **Yes** | One list of actions (`tables.js` `ACTS`), `OWN`/`TILE` deleted. |
| 14 | Shapes, icons | Yes | **Yes** | |
| 15 | Lines and connectors | Mostly | **By nature** | A connector is a record of two tiles (F12), written as such in the status; drawn by one code, its dashes flow on the one mover (SH-E, `canvas/moving.js:377`). |
| 16 | Living blocks | Mostly | **Yes** | Plays, comes into view, sample figures, the colour row on both (`editor/blocks.js:403`, `:503`); what `E.dash` still decides is how a colour is kept and where the block's values live (`colour-kept`). |
| 17 | Steps | No | **Yes** | One drawer `stripDraw`, one laying `stepShow`, one player `stepper`; `stepRow`, `stepPaint`, `FLOW`, `flowTick` deleted; `PORTAL.dsteps` keeps and reads only. |
| 18 | Shows in, coming in and going out | Mostly | **Yes** | The slide's `showsSec` for a tile (`dashpanel.js:107`). |
| 19 | Timeline, a step points at a part | Yes | **Yes** | |
| 20 | Spotlight step | No | **Yes** | One card `spSec` (`editor/spotstep.js:12` lets a tile in); the light on tiles by `PORTAL.spotlight.round`. |
| 21 | Spotlight on double click | Yes | **Yes** | |
| 22 | Motion | Yes | **Yes** | |
| 23 | When … then, On click | Mostly | **Yes** | One `onTake` (`canvas/guides.js:141`) asked by `editor/steps.js:437` and `kpi.js:631`. |
| 24 | Looks | Mostly | **Yes** | `kpi.js:671` hands its tiles to the canvas's `lookLay`. |
| 25 | Ideas, In words | Mostly | **Mostly** | Motion and recipe ideas of a tile by `forThing` (`editor/ideas.js:42`); a tile's chart ideas still by the dashboard's own route (`views/lib/widgets/heads.js:234` `ideaOf`), a slide's chart's by `forThing`. |
| 26 | Controllers | Mostly | **Yes** | One card, the same sources on both (`editor/motion.js:340`); Drives on both (AF-G2), where it acts by nature (`slide-filters`). |
| 27 | Play, Read it to me, the looks' row | No | **Yes** | One thing player, one paragraph rule, one mover; on a slide while presented, as the owner's mock places them (326, decision 3104). |
| 28 | Typography, Fill, Border, Effects | Mostly | **Yes** | One maker of a colour row (`editor/panel.js:374`), a dashboard hands how its colour is kept (`dashpanel.js:41`). |
| 29 | Size and position | Mostly | **By nature** | Written as such (AF-E1; `tile-cards`). |
| 30 | Copy the look | Yes | **Yes** | |
| 31 | Undo | Yes | **Yes** | |
| 32 | Bring data in | Mostly | **Yes** | Every drop of a data file asks `dropWhy` (`shell/shared.js:80`, `editor/gestures.js:704`, `panel.js:305`, the templates' slides drop, the start window). |
| 33 | Starting, templates | Yes | **Yes** | |
| 34 | Save as | Mostly | **Yes** | Asked at `views/sheet.js:95`, `views/home.js:892`, `editor/ends.js:572`. |
| 35 | Rename by a double click | Mostly | **Yes** | Asked for a slide, a section, a tab, the list (`editor/screen.js:66`, `:487`, `kpi.js:956`, `gestures.js:125`). |
| 36 | Collect | Yes | **Yes** | |
| 37 | Everything on this … | No | **Yes** | One `layList`; drag and rename on both (`editor/gestures.js:108`, `:126`); `dashLayers` deleted. |
| 38 | The keyboard | No | **Yes** | One `keyAct`; a tile chosen goes through `act` to `dashAct` (`editor/steps.js:547`, `:720`; `editor/dash.js:59`). |
| 39 | Download | No | **Yes** | One window; `via` deleted (`barplan.js:34`). |
| 40 | Presenting | Yes | **Yes** | |
| 41 | Choosing a design theme | Mostly | **Yes** | One `themeTiles` (`editor/ends.js:387`, asked by `dashpanel.js:25`). |
| 42 | The Help | Yes | **Yes** | |
| 43 | The built-in pages | No | **Mostly** | The summary is the engine's tiles and the filter state is `PORTAL.kpiHost.state` (`explore.js:69`, `:497-505`). Left: the page is still its own host (`explore.js` `render`), with its own table of lines (`table`, `:322`, search, sort and pages). |
| A, B, C | Viewer; Logo and Sections; Ops KPI blocks | Owner's choice | **Owner's choice** | Unchanged, the guard's entries. |

### The day's new capabilities (rows added to the core table since AU2)

| Row | Capability | AU3 | Why |
|---|---|---|---|
| `chead` | A chart's head | Yes | Row 9. |
| `figin` | Live figures in words | Yes | One menu (`editor/figin.js`), drawn by the renderer for a slide and a tile's text. |
| `notes` | Callouts | Yes | One card (`editor/notes.js`), one cleaner and layer (`PORTAL.callouts.lay`: `renderer.js:616`, `reading.js:507`). |
| `lvs` | Living sentence | Yes | One card, one wiring (`renderer.js:273`). |
| `tn` | Then and now | Yes | One card, one layer (`renderer.js:615`, `reading.js:508`). |
| `chipf` | Filter chips | By nature | The guard's `slide-filters`: a slide's chips choose the pages they filter. |
| `stepvw` | Steps that change the view | **Mostly** | N2 below: the walk of a step's view written twice. |
| `rec` | Record a walkthrough | Yes | In the strip's one card set (`editor/steps.js:178`, `:245`). |
| `shfollow` | A shape as a traffic light | Yes | One card (`editor/shapes.js:156`), one drawing (`renderer.js:658`). |
| `infog` | Infographics | Yes | In the one blocks gallery (`editor/blocks.js:136`). |
| `shwin` | Any shape as a window | **Mostly** | N1 below: the card made twice, the row asked on one surface. |

LB-C and LB-D (24 living blocks, a presented dashboard's three buttons) and SH-E (shapes that multiply and move, diagrams, grounds,
patterns, dividers) add no test of a surface: they stand on row 16's one engine and the canvas's thing as a tile.

## AU2's findings, one by one

| # | Finding | Now | What is left |
|---|---|---|---|
| F1 | Steps a second implementation | **Fixed** | — |
| F2 | A chart from another source a lesser kind | **Fixed** | — |
| F3 | Thirty differences decided by the surface | **Fixed** | Each deleted or made a row (`chead`); what stays is written by nature in the guard's five entries. |
| F4 | Play, Read, looks' row dashboards only | **Fixed** | — |
| F5 | Switches that do not switch everywhere; `coreOk` fixed | **Fixed** | `coreOk` asks the surface it draws for (`heads.js:308`). |
| F6 | Small twins of cards and rows | **Fixed** | — |
| F7 | A tile's ideas by a second route | **Partly** | Chart ideas of a tile: `heads.js:234` `ideaOf`, not `forThing` (`editor/ideas.js:30`, `:42`). |
| F8 | Engine twins | **Fixed** | — |
| F9 | A text's box on a tile | **Fixed** | — |
| F10 | The built-in pages' summary and host | **Partly** | The page's own host and table of lines (`explore.js` `render`, `table` `:322`). |
| F11 | The guard's limits | **Partly** | (b) counts a card as a dashboard's only in `editor/dash*` (`tests/test_core_engine.py:381`, `DASH_MAKERS`), so `wnTileSec` in `editor/window.js:90` passes; a twin of a rule under two names in two hosts (N2) is not looked for. |
| F12 | Connectors their own record | **Fixed** | Written as by nature. |
| F13 | A linked chart's colour on a slide | **Fixed** in the code | Not looked at in a browser in this audit. |
| F14 | Dead code, wrong comments | **Fixed** | `dmove.enterKind`, `dmove.stop` gone; the comment says eight entrances. |

## New differences the day's steps brought

- **N1 · The Window card made twice (SH-D, SH-D2).** `editor/window.js:20` `wnSec` (a slide's thing, and a tile's text or picture) and
  `:90` `wnTileSec` (a chart or block tile) make the card `shwin` with the same rows (Shape, Across, Up and down, Zoom); the gallery is
  already one (`wnGal` takes the tile's `o`). And the row is asked where it is drawn on a dashboard only (`reading.js:498`), never on a
  slide (`renderer.js:755`): switched off, a slide still draws its windows, a dashboard does not.
- **N2 · Steps that change the view, walked twice (Y-C).** `views/lib/slide.js:115` `stepView` and `views/lib/widgets/kpi.js:429-445`
  `stepViewOf`, `stepViewGo` each keep the view before the first step, put a step's view on, give the first one back and carry the
  marks (`markSizes`, `markMorph`). Which filters it touches differs by nature (a slide's several pages against one page, as
  `slide-filters`); the walk itself is the same code twice.
- **A note, not a difference:** the day's capabilities reach a tile's values by a branch of their own each (`if (E.dash) O_DASH.api.…`:
  `editor/notes.js:8`, `:12`; `editor/thennow.js:7`, `:9`, `:15`; `editor/stepparts.js:9`, `:35`, `:38`; `editor/figin.js:19`) rather
  than through the one adapter (`tileQ`, `editor/motion.js:24`). One card and one rule each, so counted one logic; it is how the steps'
  twin of AU2 began.
- **A note for the owner, the same on both surfaces:** "off hides it" is read two ways. `lvs`, `tn`, the dashes' flow and (on dashboards)
  `shwin` stop drawing what was made when switched off; `notes`, `figin`, `shfollow` keep drawing it and only hide their card.

## What is left, as proposed fixes

| # | Fix | Size |
|---|---|---|
| P1 | N1: one maker of the Window card (`wnSec` takes the tile's values as `wnGal` does; `wnTileSec` deleted); the drawing asks `shwin` on both surfaces or on neither, by the owner's reading of "off" (P6). | S |
| P2 | N2: one walk of a step's view in the canvas (keep, put on, give back, carry the marks), each surface handing only how it filters. | S-M |
| P3 | F11: the guard's (b) compares a card's id over every maker of the editing screen (with the cards made by nature as entries), and looks for a step's view walked twice; it fails on main until P1 and P2. | S |
| P4 | F7: a tile's chart ideas through `forThing` with the chart's description (`heads.js` `ideaOf` left with reading only). | M |
| P5 | F10: the owner's choice: the built-in pages' host and their table of lines into the engine (M-L), or kept apart by choice as the Ops KPI blocks. | owner's choice |
| P6 | The owner's question: when a switch is off, is what was made still drawn where it is read? Then every row the same way. | S after the answer |

## What was not checked

- Nothing was run in a browser; F13 and every "fixed" are from the code.
- The tests of the surface were read where AU2 named them and in the files the day's steps touched; `E.dash` (132 in `editor/`),
  `q.tile` (65), `E.dt` (52) were sampled, not read whole.
- Not read again: `engine/build/lean.py`, the inside of a budget and a what-if, `views/sheet.js` and `views/people.js` for drawings of
  their own, the Help's tags against the switches.
