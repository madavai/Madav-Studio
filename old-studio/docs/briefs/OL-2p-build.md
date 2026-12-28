# OL-2p · Slide editing made fast: Undo as a list of changes, the table's panel kept, a cell redrawn alone (build document)

> Step CL1 (19 December 2026, the owner's cleanup) deleted the briefs, build documents, mocks, screenshots and published copies of finished steps that this document may name under `docs/briefs/` and `docs/history/`, and October's snapshot; each stays in git history: `git show d5fbc6c1:<path>`.

Worker `session_01R7sWUJNcxAUSCh5zXaKT78`, 17 December 2026, branch `claude/s17-OL-2p` from `origin/main` 068dff05. Brief:
`docs/briefs/OL-2p.md` and `docs/briefs/OL.md` (on `claude/charming-clarke-hi2dzl`); the measurement
`docs/history/slide-editing-measured.md`; OL-2's "before" figures in `docs/briefs/OL-2-build.md`, section 9. Decisions **2835 to 2849**.
Read again at the start of each stretch; corrected when the coordinator or the owner decides something.

## 1. The owner's words (copied whole from `docs/observations.md` on the shared branch)

### Observation 277: editing a slide feels laggy (16 December 2026)
The owner, verbatim: "What I have observed is that, while testing, when creating slides and adding live buttons, connectors, steps, and
sometimes tables, especially slides, they feel laggy. Somewhere, performance is not great. Something is killing the smoothness of the user
experience. Technically, HTML is supposed to be faster than [the presentation program], as everything is pre-designed. It's only pick and choose the
objects. It's only the data that is not native, right? There is an opportunity to really make it a super fast and super, super great
experience." The first audit measured each change on a dashboard's editing screen at 0.3 to 0.8 s on a slow laptop (most of a board redrawn
for one tile) and typing on a slide at 24 to 64 ms; adding a living block, a connector, a step or a table on a slide was not measured.

### Observation 307: the slide-speed fixes as a step of their own, after OL-2 (17 December 2026)
OL-2's worker judged the measurement's three "for OL-2" findings (`docs/history/slide-editing-measured.md`): (a) Undo as a list of
changes driving a redraw of only what changed, several days, touching every slide-editing path; (b) the one table's panel kept, about a
day; (c) a table cell redrawing only itself, about a day. Asked (a selectable prompt), the owner chose **"Merge OL-2, fixes as own step"**:
OL-2 merges as it stands after the coordinator's checks; a step of its own (OL-2p) builds (a), (b) and (c) from main right after,
measured with `tools/perf/slide.js laptop 10` and `slow 10` before and after.

### Observation 258: no assumptions
"Do not make any assumptions. Highlight risks, highlight challenges, and bring it to notice."

## 2. Where everything is (main 068dff05; every line read on it)

| What | Where | What it does today |
|---|---|---|
| The one rule of a line of steps | `templates/history.js` (`PORTAL.history.make`) | holds states as its document gives them; fifty; a burst of one key in 900 ms is one step; `mark`, `back`, `drop`, `calm` |
| A slide's or a theme's state | `editor/head.js:568` `snap()` | `{ doc: JSON.stringify(E.doc), name, values, rec }`: the whole document as one text, made before AND after every change, kept fifty times |
| A change | `head.js:611` `edit(fn, o)` | `snap()`, `fn()`, the tidying (`rejoinAll`, `onTidy`, `moTidy`, `lkTidy`, `tbCalc`, `dtPin`), `snap()`, `sameAs`, `pushUndo`, `refresh(o)`, `keep()` |
| Undo, Redo | `head.js:575` `restore(s)`, `undo`, `redo` | the whole document parsed back, `refresh()`, `keep()` |
| The redraw | `head.js:620` `refresh` -> `editor/drawing.js:3` `drawAll` -> `drawStage` (every thing copied and drawn again), `drawOver`, `idOver`, `rulers`, `paintStrip` (the slide's small copy, `screen.js:285` `miniNow`), then `paintPanel`, `paintTop` |
| One thing drawn alone | `editor/gestures.js:258` `redrawOne(list)`; `moveNodes(list)` | used while a thing is sized, turned or bent and by typing (`retype`, `grow`, `tbEdit`) |
| Other takers of a state | gestures (`G.before = snap()` at a press, `gestures.js:308, 322, 639`; the drop `:612`, points `:567`, crop `:585`), a table's own gesture (`tables.js:706`), typing (`typing.js:117` `T0.before`, `typeEnd` `:239, :245`; a cell `tables.js:481`), a colour followed live (`panel.js:133-142, 370-373` `E.cSnap`), a step's name (`steps.js:71, 100`), a page built again (`drawing.js:172`), a theme worn (`ends.js:362`), a new text (`insert.js:667`) |
| A thing of a tile in hand on a dashboard | `editor/dashtable.js` (`E.dt`): `pushUndo` returns at once; `dtKeep` gives the thing to the dashboard, whose line takes the step |
| A dashboard's state | `views/lib/widgets/kpi.js:806` `snapNow()` | one text of `{ l: layout, v: views, c, s, sh, t, st, w }` (every tile, and every saved view's tiles); `apply(fn)` `:882` keeps one before every change; `backTo(u)` `:895` puts one back and draws the board again (`refresh()`); other takers: `hand.js:509` (`BKSET`), `:576-590` (`lookHold`), `:748-759` (`TBED`, `LINE.back`), `fxUndo` |
| The Table panel | `editor/panel.js:16` `paintPanel` (the pane is made again when `kind` changes: another thing chosen, its effects, a step or a look in hand), `editor/tabletools.js:513` `tbSecs` (its cards), `templates/panel.js` (`PORTAL.panel.build`, `paint`, `measure`) |
| A cell typed | `editor/tables.js:470` `tbEdit`, `bindCell`, `onCell` (each key: `cellPut`, `keep`, `paintTop`, then `tbSync` measures EVERY table of the slide), `typeEnd` (`typing.js:227`: `refresh()`, the whole slide) |
| A text typed | `editor/typing.js:160` `onType` (the browser writes the letters; `grow(q)` measures the box; `keep`; `paintTop`), `retype` (`redrawOne` of the text alone), `typeEnd` (`refresh()`, the whole slide) |
| The timing | `tools/perf/slide.js`, `slidekit.js`, `slide-focus.js`; `tools/perf/run.js` with `baseline.json` |
| The checks | `tools/check-history.mjs`; the walkthrough's OL-2 block in `tools/check-served.js` |

## 3. What is built

### 3a. Undo as a list of changes (`PORTAL.history`, one rule for a slide, a theme and a dashboard)
- **A state is a picture**: each thing's values as its own text under its id, and the rest (the order, the ground, the theme worn, looks…)
  as one small text. `PORTAL.history.picture(parts, rest, before)` makes one and **shares** with the picture before it the text of every
  thing that did not change; `PORTAL.history.changed(a, b)` says which things differ and whether the rest does. So a step keeps only the
  things that changed and the order (a list of ids); fifty steps of a slide with a picture on it hold that picture's text once, not fifty
  times. Pure, checked by `tools/check-history.mjs`.
- The line's own rule (`push`, `undo`, `redo`, `mark`, `back`, `drop`, `calm`, a burst) is untouched, so every taker of a state in the
  table above keeps its meaning: nothing about what is one step changes.
- **A slide, a theme** (`head.js`): `snap()` gives a picture; `restore(s)` puts back only the things that differ (the rest too when it
  differs); `sameAs` asks `changed`.
- **A dashboard** (`kpi.js`): `snapNow()` gives a picture (a tile, and a saved view's tile, each its own text); `backTo` takes one. What
  the board draws after a change is asked of the coordinator (section 5, question 1).

### 3b. Only what changed is drawn again (a slide of one's own)
- The stage remembers the picture it last drew (`E.drawnPic`). After a change, Undo, Redo, a drop or the end of typing, `refresh` asks for
  the part (`{ part: true }`): the things whose text differs from what was drawn are drawn again alone (`redrawOne`), the handles, the
  ideas' marker and the rulers are laid once, and **the strip's small copy is drawn once, with the save** (400 ms later; at once when the
  screen is left).
- **It falls back to the whole redraw** (each said in the report) when: it is not a slide of one's own (a theme's page, a cover or a
  closing, a page of the portal, a tile's thing in hand); a thing was added or removed, the order changed, the ground, the theme worn or
  a look changed (the "rest"); a changed thing is not a shape, a line, a text, a picture, an icon or a table (a chart, a living block, a
  controller, the strip of steps, a logo, a live object, a page's block, a part of the theme); a changed thing's group, joins, steps,
  entrance, click, recipe, motion, hiding or kind changed; a changed text is or was a layout's empty place; a chart is linked to a
  changed table; the slide has looks; an idea is previewed; more than twelve things changed.
- A drawing of anything else (`drawAll()` called for a reason that is not a change of values: zoom, a theme arriving, a step in hand,
  sample content…) stays the whole redraw.

### 3c. The Table panel built once and kept
Section 8 says what was found (when the pane is made again while a table is chosen) and what was built.

### 3d. A cell redraws only itself
`onCell` measures the typed cell's row only; the table is laid again (`tbSync`, its frame, tools and the panel's size) only when that row
grew or shrank. The end of typing a cell or a text redraws that table or that text alone (3b). A key in a text was verified to touch only
its own box; a check guards it (no other thing's element is made again by a key).

## 4. What the owner will see (before building)
Nothing new on the screen: no control, no word, no look changes. What should be felt, on a slide's editing screen:
- a thing nudged by an arrow, dropped after a drag, sized, or changed in the right pane answers sooner, and so do Undo and Redo, most on an
  older laptop and on a full slide;
- the slide's small copy in the strip on the left follows a change about half a second later (with "Saved"), no longer at every change;
- a table chosen again shows its panel at once; typing in a cell stays smooth in a large table.
Undo and Redo take back and give again exactly what they did before, on a slide and on a dashboard.

## 5. Open choices sent to the coordinator before they are built (observation 258)
1. **A dashboard's redraw** (asked 17 December): A the dashboard's Undo keeps only what changed, its board still drawn whole; B a
   one-tile redraw in the KPI engine now; C the dashboard untouched. **Answered: the owner chose A, "Lighter Undo only"**; the
   one-tile redraw goes to the performance topic.
2. **The Table panel** (asked 17 December, with the finding of section 8): A kept per table and put back when it is chosen again, no
   new rebuild on a change of shape; B one panel for every table; C nothing. **Answered by the coordinator: A**; "My brief's sentence
   was wrong there; your measurement settles it"; B stays with the performance topic's "pane kept per kind".
3. Told, not asked, and accepted: steps as pictures that share text (3a), not literal before/after pairs.

## 6. What this step does not build
The living block's memo, the save (the whole presentation written per change), the pane kept per kind for every thing (the performance
topic, observation 276). No new capability, so no row of the core engine's table, no Help entry, no word.

## 7. The order of work and the progress list
- [x] 1. This document.
- [x] 2. "Before": `tools/perf/slide.js laptop 10`, `slow 10`, `laptop 40` on main's page (a copy kept to run back to back).
- [x] 3. `PORTAL.history.picture` / `changed`; a slide's `snap`, `sameAs`, `restore`; `tools/check-history.mjs`.
- [x] 4. The part redraw (`drawAll({ part })`), its fallbacks; the strip's small copy with the save.
- [x] 5. A dashboard's `snapNow` / `backTo` as pictures.
- [x] 6. The Table panel kept.
- [x] 7. A cell's key; the end of typing.
- [x] 8. The walkthrough's new block (Undo after add, move, resize, a look, a text, a cell, a group, an order change, on both surfaces,
  a stale-thing check after each: the stage against a whole redraw); the older blocks named in the brief.
- [x] 9. "After": the same timing, back to back with main; `tools/perf/run.js`.
- [x] 10. The plan's entry, the rules, the round summary; main merged; pushed; the report (RISKS first).

## 8. Decided, asked and found while building
- **Decisions 2835 to 2846**: in `docs/plan-editor.md`, section 17, "OL-2p". Next free 2847 (2847 to 2849 unused).
- **Found: the Table panel was already kept while the same table stays chosen.** Watched on main's page through a table session: a
  cell typed, Tab, cells chosen, a row or a column added in the pane, the header switch, a drag and Undo never made the pane again,
  not even a change of the table's shape. It was made again from nothing (2,090 elements) when a table was added, when the table was
  chosen again after anything else, and on Undo of an added table. So the brief's "rebuilt only when the table's shape changes"
  would have added rebuilds; built instead: kept when left, put back when chosen again (the coordinator: A).
- **Found: a table's cards hold the table they were made for** (`paneSecs` / `thingCards` close over the thing), so one panel cannot
  serve another table without changing every card's maker: a newly added table still builds its panel once.
- **Found and fixed: a thing drawn alone was not measured as a whole redraw measures it.** `redrawOne` drew into a holder that stood
  nowhere, so words that shrink to fit their box were not shrunk, and a table that shrinks its cells was fitted twice (once by the
  screen, once by the renderer's own watcher, which then forgot how much smaller the cell is drawn: the block S13c caught it). It was
  so before this step while a thing was sized; the part redraw would have left it standing. `redrawOne` now draws in a holder on the
  stage itself.
- **Found: a thing with a note under it, and a file's own thing, are more than one element on the stage**: they take the whole redraw.
- **Found, not changed (it is so on main)**: after a click on the head's Undo button, a click on a thing of a group or on a picture
  leaves the keyboard's focus on the Undo button, so an arrow key does not nudge until the thing is clicked again.
- **Found: a part's top-level `var` is not set when another part's function runs** (as OL-2 found): the part redraw's lists are
  written inside `drawPart`.
- **What is left of an arrow key's time** (a laptop, 10 things, 23 ms of script): the right pane painting every row 6 ms, the handles
  laid for every thing 4 ms, the rows' fitting 3 ms, the save with the small copy 3 ms, the focus 2 ms; the part redraw itself 1.4 ms.

## 9. The report (17 December 2026; risks first)
Branch `claude/s17-OL-2p`, on origin/main 068dff05 (main had not moved at the end). No pull request opened, nothing merged.

### RISKS (first)
1. **The gain is real but modest, and the target is not met on the older-laptop profile.** On a laptop every measured action was
   already at one or two frames and stays there. Slowed four times, 40 things: Undo 128 -> 96 ms, an arrow 120 -> 88, a drop 112 ->
   80, a resize 120 -> 72, the table dragged 168 -> 112, a joined shape dragged 128 -> 88; with 10 things the gain is 8 to 30 ms and
   partly inside the noise of one run (about 25%). Nothing slowed reaches 50 ms. What remains is not the drawing of the slide: it is
   the right pane painting every row at every change, the handles laid for every thing, the rows' fitting and the save, all the
   performance topic's.
2. **"A table added", "A thing chosen", "A text opened and typed in" and "A cell typed in" did not get faster** (within noise). Adding
   a thing draws the whole slide (a fallback) and builds its panel; choosing builds a panel; typing was already the browser's own.
3. **A new way of being stale exists.** After a change only the changed things are drawn again; a value that draws more than the
   thing's own element and is not in the fallback list would stay wrong on the stage until the next whole redraw (the kept values
   are never wrong). The block holds 14 kinds of change against a whole redraw; kinds outside it (an icon, a line's bends, a
   picture's crop, effects other than a shadow, a free form's points) take the part redraw and were not each checked.
4. **The strip's small copy of the slide now follows a change by about half a second** (with the save): a behaviour change the
   owner can see.
5. **Steps are pictures that share text, not literal before/after pairs** (told to the coordinator, accepted). Each change still
   turns every thing of the slide into text twice (before and after) to find what changed; only the kept memory and the redraw
   shrank. A picture inside a slide is still turned into text twice per change, but kept once, not fifty times.
6. **A dashboard**: Undo keeps only the tiles that changed (the owner's choice A); its board is still drawn whole after every
   change; a state is put back by reading every tile's text again, as before.
7. **The Table panel is kept for one table** (the last one left); a newly added table builds its panel; one panel for every table
   is not built (the coordinator: the performance topic).
8. **A cell's row is measured with the next frame, not in the key**: the table's frame follows a row that grows one frame later.
9. **`redrawOne` changed for every caller** (sizing, turning, typing): a thing drawn alone is drawn in a holder on the stage.
10. **Not checked**: the full walk; real hardware; a slide holding a large picture (the memory claim is held by `check-history`
    on values, not measured in a browser); a dashboard's timing (no script has a dashboard row); Spanish.

### What the owner will feel, and the clicks
- Open a presentation's slide, the pencil. Click a shape and press an arrow key, drag it, pull a handle, change its words' size in
  the right pane; press Ctrl+Z after each: each answers a little sooner, most on a full slide and an older laptop.
- Watch the strip on the left: the slide's small copy follows about half a second after a change, when the top line says Saved.
- Click a table, click a shape, click the table again: its panel is there at once.
- Nothing looks different; Undo and Redo take back and give again exactly what they did, on a slide and on a dashboard.

### Before and after (`tools/perf/slide.js`, this build against main's page back to back; input / busy / longest task, ms; one run each, "d" frames dropped)
| Row | Laptop, 10 things | Laptop, 40 | Slowed 4 times, 10 (two runs) | Slowed, 40 |
|---|---|---|---|---|
| A table added | 96/82/55 -> 104/79/56 | 128/81/66 -> 96/76/54 | 440/644/270 -> 456/633/266; 504/715/299 -> 424/598/271 | 496/714/309 -> 496/702/283 |
| The table dragged | 24/0/0 -> 32/0/0 | 40/0/0 -> 24/0/0 | 120/1048/107 d2 -> 112/1149/81 d12; 136/1170/104 d15 -> 88/1028/66 d11 | 168/1283/134 d20 -> 112/1188/85 d18 |
| Undo of the table | 32/0/0 -> 32/0/0 | 40/0/0 -> 32/0/0 | 128/127/97 -> 104/134/77; 128/141/99 -> 112/121/82 | 136/143/106 -> 120/132/90 |
| Undo | 24/0/0 -> 24/0/0 | 32/0/0 -> 32/0/0 | 112/185/83 -> 104/183/74; 112/198/84 -> 80/90/59 | 128/143/103 -> 96/118/66 |
| A text opened and typed in | 56/0/0 -> 48/0/0 | 64/0/0 -> 64/0/0 | 248/238/136 -> 256/462/135; 232/225/133 -> 256/247/144 | 272/494/150 -> 272/489/143 |
| A cell typed in | 32/0/0 -> 32/0/0 | 32/0/0 -> 32/0/0 | 72/0/0 -> 88/306/59; 96/316/66 -> 96/302/60 | 104/307/65 -> 104/313/66 |
| An arrow key | 24/0/0 -> 24/0/0 | 32/0/0 -> 24/0/0 | 88/67/65 -> 80/60/58; 104/76/74 -> 88/63/62 | 120/91/89 -> 88/66/64 |
| A thing dragged | 24/0/0 -> 24/0/0 | 32/0/0 -> 24/0/0 | 112/787/83 -> 88/790/69; 104/789/78 -> 88/766/64 | 112/892/88 d1 -> 80/770/61 d0 |
| A thing chosen | 120/95/91 -> 128/97/94 | 144/109/106 -> 144/109/105 | 568/679/416 -> 640/751/482; 496/603/371 -> 560/681/420 | 608/715/441 -> 544/672/408 |
| A thing sized | 24/0/0 -> 24/0/0 | 32/0/0 -> 32/0/0 | 88/764/66 -> 80/790/59; 88/777/72 -> 80/781/62 | 120/1007/96 -> 72/796/55 |
| A joined shape dragged | 24/0/0 -> 24/0/0 | 32/0/0 -> 24/0/0 | 96/746/74 -> 80/790/59; 96/753/74 -> 80/747/58 | 128/857/102 -> 88/868/66 |
"A thing chosen", slowed, 10 things, reads slower in both runs (568 -> 640, 496 -> 560) and faster with 40 (608 -> 544): nothing of
this step is in that path but the table's kept panel being put aside; taken as noise, said here because it was seen twice.
`node tools/perf/run.js`: every line within its ceiling (slow tilePick 298/350, slideTyping 32/80, presentNext 165/300). The page
12,091,950 -> 12,099,555 bytes (+7.6 KB).

### What falls back to the whole redraw
Not a slide of one's own (a theme's page, a cover or closing, a page of the portal, a tile's thing in hand on a dashboard, a wide
page, a file's slide); a thing added or removed; the order; the ground; the theme worn; a look; a changed thing that is a chart, a
linked chart, a living block, a controller, the strip of steps, a logo, a live object, a page's block, a part of the theme (the
title, the subtitle), a file's own thing or a thing with a note under it; a change of a thing's kind, group, joins, tail's join,
hiding, steps, entrance, click, recipes, motion, pointed part, figure, breath or role; a text that is or was a layout's empty
place; a table a chart is linked to; a slide that has looks; an idea previewed; more than twelve things changed; and every drawing
that is not a change of values (zoom, a theme arriving, a step taken in hand, sample content, a chart's figures read again).

### Checks
- Unit tests: 348 run, OK, 3 skipped. `tools/tokens.py --check`, every `tools/check-*.mjs` (50), `make-guide --check`: passed.
- The new block "OL-2p: slide editing made fast": passed (a slide in light and in dark and French, a dashboard, a phone).
- Older blocks rerun on the final page, all passed (22): OL-2, S6 (objects, typing, pictures), S11, S6b, S6c, R13, R6, S13a, S13b,
  S13c, N15a, N15b, N15c, N15d, N15e, N15f, S15b, U3, U3b, U3c, U11, PN1.
- Not run: the full walk (the coordinator's, at a session's end).

### Status (rows of `OL-status.md`)
Undo: unified, unchanged (one rule `PORTAL.history`, now with `picture` and `changed`, asked by a slide, a theme and a dashboard).
The redraw after a change: a slide draws the part, a dashboard the whole board: not one way, by the owner's choice A (the
performance topic).

### Files
`templates/history.js`, `templates/editor/{head,drawing,gestures,screen,typing,tables,panel}.js`,
`templates/views/lib/widgets/{kpi,hand}.js`, `tools/check-history.mjs`, `tools/check-served.js`, `tests/help_steps.json`,
`.claude/rules/{editor,canvas,checks}.md`, `docs/reference/{editor,canvas,checks}.md`, `docs/plan-editor.md`,
`docs/history/round-summary.md`, `docs/briefs/OL-2p-build.md`, `site/`.
