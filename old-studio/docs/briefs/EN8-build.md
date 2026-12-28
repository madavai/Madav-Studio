# EN8, the build record: one kind of row in every window, one small card to start from (observation 459, rows 10 and 13 of the audit EN1)

Section 17, part 11. Branch `claude/s17-EN8`, 23 December 2026, decisions 5686 to 5695 (`docs/adr/5686-one-row-and-one-small-card.md`). The rules in
full: `docs/reference/ui.md`, "The rows of a window are the panel's", and `docs/reference/templates.md`, "Small tiles"; in short
`.claude/rules/everywhere.md` and `.claude/rules/templates.md`. The mocks the owner agreed to: https://claude.ai/artifact/Ed26iFYF4SJ5nT7eLUyvde (rows) and
https://claude.ai/artifact/KcntpGHmoCspLTN7zWDah1 (small tiles).

## What a person sees
- **Every window that asks for choices has the right panel's rows**: the names at the left in one column, every bar of choices one width on one
  line, one switch. In the show's options each switch keeps what it does as a small line under its name.
- **A press anywhere on a switch's row flips it**, by mouse and by touch.
- **On a phone** a bar with no room stands under its name over the window's whole width; no word is cut.
- **The Templates screen's cards are small tiles**: a small picture with its name under it, seven to a row at 1440, three on a phone. A tap
  chooses any card; the side shows a template's first slide and its slides' names, or what a way to start does. Create stays at the foot.
- **A double click starts at once.** A template's own page is behind "See its slides", with Download and Remove.

## Every place, and what it keeps
| Place | Its rows | Kept |
|---|---|---|
| The show's options (`present/shapes.js` `optsOpen`) | Build steps, Auto-play and its seconds, One endless canvas, Captions, This slide's caption, Only the slides with a caption, Ground of the slide | every choice and its words, the fourteen grounds and a colour of one's own, the show's keys while it is open; Space is the switch's |
| The Shapes window's side (`editor/shapes.js`) | Words, Figures, Look, Effect, Size, How many, Colour, a shape's dials, Pin, Draw it on the slide | all; the colour is the panel's one circle |
| The Steps and Controllers windows' side (`editor/stepgal.js`) | what the card chosen asks | all |
| The icon window (`icons.js`) | Its name and Remove (one's own), Style, Plays, Weight, Colour | all; Weight has a figure to type beside its slider |
| Bring in (`bringin.js`) | What to make, Your drive | both; the ways stay the rail at its top |
| Download (`present/deck.js`) | the cover's title, presented by, date; Steps on a slide (both windows) | all |
| Save as a template, Save as a layout (a slide, a tab) | Name, What it is for, It keeps | all |
| Rename (a tile's or a section's texts), A new presentation, Put it in a presentation | their names and texts | all, Enter makes or keeps |
| Make it beautiful, Changes made to…, Turn its figures into a dashboard | a switch a change or a figure | all; a switch waits while its slides are made again |
| Put it on a website (`anywhere.js`) | Size | all |
| Match the columns, Copy a data source, A column of your own, Join with another data source, Rename a column; the names in New data source and Make a dashboard (`shell/documents.js`) | each window's own | all, DC2's Change it included; "Needed", an example of the column's values and what a choice makes are lines under the name or the control |
| The rulers' card (`editor/drawing.js`) | Rulers, Units | both; it stays open on a choice |
| The Templates screen (`shell/templates.js`): Blank, a data source, a layout of one's own, a template, From what you have, Upload, Bring your own template, A story from a dashboard, New data source | small tiles of `PORTAL.chooser` | each card's words (its line stands in the side and on hover), a layout's cross, a company template's three dots, "Removed" and putting back at the foot, the search, the theme, the switch of kinds, a template's picture turning under the pointer, From what you have and Bring a template as they were |

**Not rows, so left**: Settings (the owner keeps its list), Admin Control, New data source's list of columns and Column kinds (tables: the last since DK1, main's #828, with its own search, order and filter), "Count them" inside that
window's notice, the Colours window, a window's ways at its top. **Another step's**: Direction and Speed of the show's Transitions (EN3), "A new
chart" and the Name of "Figures of your own" (EN7), Range in Bring in a table (`editor/files.js`, one field beside its drawing).

## For the data build (its step TE3): the three new kinds of row
```js
{ ctl: "tiles", id: "tb-acts", name: "Rows and columns", kind: "acts",              // "acts" (press only) | "one" | "many"; cols 2 to 4 (4; a phone 3)
  opts: [["above", "Row above", "arrow-up"], ["merge", "Merge", ["M4 4h16v16H4z"]]],   // key, word, an icon's name, its paths or a function
  act: function (ctx, k, button) {}, on: function (ctx, k) { return false; }, off: function (ctx, k) { return "why not, or nothing"; } }
{ ctl: "samples", key: "form", name: "Number", opts: [["num", "Number"], ["cur", "Currency"]],                    // cols 2, one chosen
  sample: function (ctx, k) { return k === "cur" ? ["€", "1,234.50"] : "1,234.50"; } }                             // one string, or [left, right]
{ ctl: "line", name: "Words", rows: [{ ctl: "flags", ... }, { ctl: "seg", ... }] }                                 // on one line, a divider between
```
A row with a `label` instead of `name` keeps the label column; with `name` alone it is as wide as the card. "one" reads and puts `key`, "many" each
option's own key. `paint()` asks `on`, `off` and `sample` again. `node tools/check-panel.mjs` holds them.

## Where the code is
- `templates/panel.js`: `rows` (over `build` with `bare`), `held` (a row's own `get` and `set`), `gridOf` (tiles, samples), the kind `line`, `quiet`
  (`line`, `under`), `off` with its reason on a choice. `templates/chooser.js`: `side()` takes panel rows (`PORTAL.chooser.side`), a card's `more`.
- `templates/shell/templates.js`: `startItem`, `tplItem`, `side`, `group`, `use`, `GO`. The looks: `templates/shell.css` (`.pn-bare` … `.pn-lv`, `.tp-split`).
- **Deleted**: the show's `sw` and `segRow`, the chooser's six kinds of a side's row, the icon window's rows, `up-name`, `mt-row`, `pt-seg`,
  `br-name`, `ed-rrow`, `aw-row`, `pz-form`, `pz-stepsr`, `pill` and `line` of `documents.js`; `startCard`, `tile`, `markPick`, `fitFeet` and the `tp-start`,
  `tp-tile`, `tp-foot`, `tp-marks`, `tp-grid` looks; six words no screen says any more.
- **The guard**: `tests/test_core_engine.py` (`rows_own`, a planted case a builder).
- **The panel comes after the shell** (step WL1), so a window whose rows are the panel's asks `PORTAL.late.ask("shell-panel", ...)`: pressed before it has come,
  it opens once it stands (`tools/check-late.mjs`, seven of these windows).
- **A downloaded HTML presentation carries the panel now** (`data-part` on `shell-panel`, about 33 KB): it carries the show, whose options are its rows. The
  walk's block opens such a file, its options, and flips a switch.

## The data build's files: the lines changed
- `templates/shell/documents.js`: only what builds rows (and `PORTAL.late.ask("shell-panel", ...)` at the door of each of these windows, `brOpen` and `srcDownload` too): `pick` and the two small makers beside it (`pickRow`, `ownRow`; `line` and `pills` deleted), and
  the bodies of Match the columns, `pgCopyAsk`, `pgColumn` (DC2's Change it kept, merged), `pgLink`, `pgRename`, and the name's row in `brOpen` (New
  data source, Make a dashboard). No reader, rule, kept value or word of theirs changed.
- `templates/bringin.js`: "What to make" and "Your drive" (two calls), one line that waits for the panel in `open`, and `pt-seg` taken off the rail's class.
- `tools/perf/lib.js`, one selector (a source's card in New dashboard).

## Calls made for the owner to confirm
1. A double click on a dashboard's template: with one data source it opens Make a dashboard on it at once; with none or several, its own page.
2. Where a slide is added, a double click on a template (and Create, which says so) adds all its slides; one Undo.
3. A template's own page has its main button at the window's foot, as every window; it stood in the page before.
4. "Yours" and "Its own design" stand in the side of the card chosen, no longer on the small picture.
5. The cover's three fields in Download stand one under another (they stood three beside each other).
6. The rulers' card, Put it on a website, Save as a template or a layout, Rename, Make it beautiful's changes and Match the columns joined too (the audit named eight places).

## Checks
- **Unit suite**, once, with main's EN5, EN10, EN11 and WL1 merged in: 708 tests, one failure, main's own (`tests.test_budgets`: `dash.addBlock`, `cube0` and
  `sums` 18 over 16), one skipped. `python3 tools/tokens.py --check` clean; a build leaves the tree clean; `beforeAppKB` under its ceiling.
- **In Node**: new `tools/check-panel.mjs` (13; `tests/test_panel_rows.py`); `check-chooser` (11), `check-late` (21, seven of them this step's windows), and core,
  register, help, bringin, sources, grid, datarules, win, away, split, anywhere, menu, said, cells, profile, objects, inserts, cards, headdraw, inplace: all pass.
- **The guard** (`tests/test_core_engine.py`): `rows_own` with six planted cases.
- **The walk's block "EN8"**: 55 checks on `.test/index.html` and on `site/index.html`, at 1440, 1024 (touch) and 390, light and dark. On main's built page 48 of the
  54 it had then fail. Without the panel in a downloaded file its check of that file fails.
- **The neighbours' blocks on `.test/index.html`, each alone**: the 26 whose lines this step touched and 124 more that open one of these places. The checks
  that read the old rows and cards by their names were brought to the new ones, what they expect unchanged but for the size of the cards (step N7's six to a row and two on a phone,
  R4's two on a phone, DA3d2's wrapping at 390). On `site/index.html` 54 of the blocks `tools/walk-app.json` names: 52 pass, the two below fail.
- **With EN3 merged in** (b1a65c2, and main's TP1, TE1d, TE2a): 32 blocks where the steps meet, EN3's (56), EN5's, EN10's, EN11's, DK1's and the downloaded presentation's (101)
  among them, all pass; the guard, the rules and the Node checks again.
- **Failing the same on main's page, not this step's**: the Hand chip ("The editing screen's frame"), "Looks: the same things arranged more than once" (what it says at the
  top), "Copy to and Show on for every tile" (the words of a copied text), "DA4e1" (a column hidden while a check's rows show). Named as known in the brief:
  "Spotlight while presenting", RN1c on a phone.
- **Two checks that depend on the moment**: "DH3" read a page before it was mounted (it waits for it now); "Steps on a slide", Play the flow, failed once under load and passes
  alone (16 of 16).
- **Screens looked at**: each kind of place at 1440 and 390, light and dark, the show and the Templates screen at 1024, beside the mocks.

## Not done, and seen on the way
- No part of a table uses the new kinds: TE3's work.
- Seen, not mine, not changed: in the panel's colour row the line that greys a colour (`cb.disabled = …`) stands inside a comment, so a colour's `off` never
  greys it (`templates/panel.js`).
