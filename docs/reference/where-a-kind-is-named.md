# Where a kind of thing is named

The list for step 29, "a thing says its own kind": every place of the old Studio that names the kinds of thing one by one, or asks "slide or dashboard?".
Read on 29 December 2026 from `main` at `17a9202`, by a session that changed nothing. No check was run for it. Line numbers are that day's, doors included.
Paths are under `old-studio/templates/`; `W/` is `views/lib/widgets/`. A "table" is plain data, one row a kind. A "chain" is branching code.

## The kinds

- A slide and a theme page: 17 kinds, declared once in `canvas/model.js`, lines 113 to 139, `KINDS`: title, subtitle, main, num, logo, box, shape, text, pic, icon, table, chart, art, steps, html, ctl, blk.
- A dashboard's tile has no one declaration. It is told by `type` (kpi, far, or none), `form` (`W/model.js`, 613) and, for the form "text", `kind` (`W/model.js`, 623; more added by hand in `W/lines.js`, 88). Nearest to a declaration: `kind(t)` in `W/cards.js`, 46 to 52.
- The same kinds have other names on the two sides: blk and block, pic and picture, table and owntable, a linked chart.
- Older kinds of tile are still read from saved work: head, para, list, steps, quote, fig, link (`canvas/files.js`, 36; `W/window.js`, 51).
- Two copies by hand outside the page: `functions/api/store.js`, 514 (`CV_KINDS`, 11 kinds) and `engine/theme.py`, 200 (`SLIDE_KINDS`).
  The second lets a table stand on a theme page and leaves pic out; `canvas/model.js` says the opposite for both. Not found out whether that is meant.

## The places that name three kinds or more

168 places in 50 files, by one reader's sorting: 63 tables and 105 chains. By script: the editing screen 58, the chart engine 41, the canvas 33, the shell 2, twelve single scripts 34.

| What the place answers | Places | The main ones |
|---|---|---|
| How it is drawn | 13 | `canvas/renderer.js` 830 to 871, `one`: all 17 kinds, the drawing of a slide. `W/window.js` 193 to 261, `part`. `editor/drawing.js` 68, 106, 147. |
| What is kept and cleaned | 9 | `canvas/objects.js` 48 to 230, `one`: 15 kinds, the one cleaner of all that is saved on a slide. `W/lines.js` 88 to 112. `W/window.js` 49 to 65. `canvas/files.js` 537, 863. |
| Older tiles carried to slides | 7 | `canvas/files.js` 33, 36, 117, 131, 132, 207, 227. |
| What it may do, limits, sizes | 17 | `canvas/model.js` 113, 141, 170, 186, 219. `editor/head.js` 171, 196, 226, 286. Nearly all tables. |
| Press, drag, handles, keys | 8 | `editor/gestures.js` 325 to 761: 13 tests through one long function. `editor/dashtable.js`. `editor/steps.js` 784 to 870. |
| Which rows the panel shows | 21 | `W/cards.js` 65 to 113, the one card table. `editor/pane.js` 63 to 300. `editor/panel.js`. `editor/files.js` 451, 534. |
| Names, icons, the Admin switch | 19 | `editor/head.js` 174, 175. `editor/gestures.js` 41, 45. `layouts.js` 385 to 401. `register.js` 48. |
| Placing a new one | 10 | `editor/insert.js` 36 to 163 and 687, `addAt`. `W/hand.js` 105. `W/inserts.js` 63. |
| What a copy keeps | 4 | `tilecopy.js` 41 (`WAYS`) and 107. `editor/steps.js` 634. `editor/pastein.js` 33. |
| Motion, looks, recipes, ideas | 17 | `looks.js` 54, 70. `motion.js` 70, 83. `recipes.js` 57. `W/dmove.js` 71 to 116. |
| Layouts and theme pages | 23 | `layouts.js` (9). `canvas/slides.js` (8). `shell/themes.js` 80, 248. |
| Handing on and finding | 10 | `deckfile.js` 720, 806 to 1413 (`objects`), 1516 to 1847 (`patch`). `W/handon.js`. `views/lib/kpihost.js` 321, 355. |
| Which sort of tile, in the chart engine | 10 | `W/hand.js` 742 to 942. `W/kpi.js` 319, 1339. `W/reading.js` 140, 581. |

Not among the 168: about 9 lists of a template's own parts (`gallery.js`, `assist.js`, `shell/shared.js`, `shell/templates.js`); the server's strict copy of the cleaner (`functions/api/store.js`, 756 to 809);
and the places that name one or two kinds alone, about 1,415 comparisons in about 630 functions, not listed.

## "Slide or dashboard?"

- In all files: 814 tests on 633 lines in 81 files. Most stand in the workbench, the panel and the steps, which are tools.
- In what becomes a thing (by `where-every-file-goes.md`): 200 tests on 157 lines in 26 files. 125 ask slide or dashboard (`E.dash` 69, `q.tile` 35, `E.dt` 13); 75 ask theme page, cover or slide (`E.hero` 27, `E.mode` 31).
- The most: `editor/motion.js` 28, `editor/blocks.js` 27, `editor/steps.js` 25, `editor/typing.js` 25, `editor/drawing.js` 18, `editor/panel.js` 13, `editor/shapes.js` 10, `editor/ground.js` 9.
- What differs by the answer is mostly where the thing is kept: on a dashboard through `O_DASH.api`, on a slide through the slide's own edit and Undo.
- Not counted: the chart engine's silent form of the question, `LENS`, about 30 tests in 9 files; and `o.tile` in the canvas, about 10.

## What a change here meets

- **It changes what runs.** A door left the built Studio the same, byte for byte. A step here cannot, so each one runs the walk blocks of its part.
- **In every downloaded file**: 33 of the places lie in `canvas.js`, 4 in `looks.js` and `recipes.js`, 10 in the file's viewer.
- **The cleaner** is the greatest risk: all that is saved passes through it, and a field lost there is work lost at the next save. The order of its fields counts too, because things are compared as text (`editor/drawing.js`, 82).
- **The PowerPoint writer** (`deckfile.js`): a fault shows only in the file. **The drawing**: the order of the tests inside `one` is not free ("still empty" is asked before "chart").
- **Checks that quote the code word for word**, red when it is reshaped though it behaves the same: `tests/test_canvas.py` 236, 315, 317; `test_motion.py` 69; `test_frame.py` 60; `test_dsteps.py` 37; `test_inserts.py` 29;
  `tools/check-register.mjs` 46; `tools/check-cards.mjs` 29; and `tests/test_core_engine.py`, which forbids a second card table and a second table of drawers (797 to 803).
- **Every place has a later step that opens its file**: the cleaner 61; `canvas/files.js` 92 and 105; the renderer 69, 75, 79, 93; layouts 93; the panel 101; handing on 110 and 111; looks and recipes 122; the workbench 130; `tilecopy.js` 139; the things' own files 65 to 91; the server's copy 58 and 154.

## Not looked at

The blocks of the walk that press these places; tests hidden behind a helper's name (`barKind()`, `isPlace`); the file's viewer's own kinds of panel; the stylesheets and `shell.html`; what the guard of the tiers reads of such a question.
