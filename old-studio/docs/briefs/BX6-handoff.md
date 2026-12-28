# Handoff: BX6, the owner's bug-fix session

Written by BX6 on 20 December 2026. Each fact below was checked that day against `git log origin/main` and the code named.

## 1. State
- Branch `claude/s17-BX6`, taken from `origin/main` once BX5's handoff merged (#456). Its finished work is already merged in two batches:
  observation 370 (#459) and observations 361, 362, 364 (#462).
- **Ready to merge**: the branch head holds observation 363 and BX5's handoff item 6e (the Help's phone tour), `origin/main` merged in
  (194a62b, #473). Checks run on that head: `python3 -m unittest discover -s tests` (620 tests), `python3 tools/tokens.py --check`,
  `node tools/check-help.mjs`, a fresh `python3 -m engine build` equal to `site/`, and the walk block "BX4/BX5"
  (`node tools/check-block.js "// ---- BX4: the phone's Redo" "// ---- CS1: the owner's logo alone"`) on `.test/index.html`.
- Nothing of BX's list is left open after it (BX5's handoff, sections 6a to 6e). Observation 366 is CS1's (the coordinator, 20 December).

## 2. What BX6 built
| Obs. | What | Where |
|---|---|---|
| 370 | On a phone and a tablet a wide table filtered by a click to its one row is one card (name, total, months drawn, other columns, each month; "All rows" gives the table back) | `rowCard` in `templates/views/lib/widgets/forms.js`; `docs/reference/pages.md` |
| 361 | A dashboard's text tile keeps its Note (Leads to > Note), drawn under its words inside the tile and written into the page's file | `thingClean` (`widgets/window.js`), `thingTile` (`canvas/renderer.js`), `PORTAL.fxFile`; `docs/reference/canvas.md` |
| 362 | The basket's "Add to this dashboard" lands on the tab shown, never on a new Main | `tabShown` (`widgets/reading.js`), `bkAddHere` (`shell/basket.js`); `docs/reference/workspace.md` |
| 364 | Not reproduced on main; no code changed; a walk check holds Add a chart on the dashboard being edited | `docs/observations.md` 364 |
| 363 | Chosen "Empty, cursor in it" and "Click anywhere types": a new text starts empty with a grey hint "Your text"; a click anywhere in a chosen text tile types at the end of its words | `SEED.text` (`editor/head.js`), `hintPaint` (`editor/typing.js`), `ASKS.type` (`widgets/hand.js`, `editor/dash.js`); `docs/reference/studio.md` |
| 6e | The Help's phone tour draws the tab bar; its last step taps Slides | scene `phone` (`templates/helpview.js`), entry `phone-menu` (`templates/help/manual.json`) |

## 3. Learned
- **Not BX6's, failing on main too** (checked 20 December on a build of `origin/main` 86e037c): the walk block "a downloaded HTML
  presentation … Under the pointer (step HT8)" fails "phone: no page scrolls sideways as a whole (benchmark)" and "One control height
  (step HT6)".
- `PORTAL.lateTiles`: a tile below the fold draws late (`wp-wait`); scroll it into view before reading it in a check.
- A dashboard's text tile is edited on the slide's editing screen (`E.mode` "slide" with `E.dt`), so it offers the slide's cards
  (Leads to); what the tile keeps is decided by `thingClean`.
- `attr()` in CSS reads the element's own attribute: a hint on a child line goes through a custom property (`--ed-hint`).
- The walk's `portal.test` and `apis.google.com` proxy notes are harmless.
