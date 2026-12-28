# DA4c1: a data source from a file is edited freely while nothing draws on it (the worker's brief)

Written 22 December 2026 by the data build's third coordinator (`session_01AxkzwYqAvZUTbuVSdqqAjA`). The first part of DA4c as
the owner reshaped it on 22 December (D-18 in `docs/handoff-data.md`: read D-17 and D-18 whole, first). Read `CLAUDE.md`, the
rule files `.claude/rules/data.md`, `data-page.md`, `ingest.md`, `ui.md`, `everywhere.md`, `checks.md`, `docs/briefs/DA.md`
("How a worker works with the coordinator"), `docs/plan-data.md` A7, and the sections of DA3c3, DA4a2, DA4b, DA3p2b and DA3p2c
under "Steps built". Decisions 9164 to 9171 (`docs/adr/index.md`: extend the data build's line). Runs on Fable.

## The owner's words this step carries out

- 22 December 2026 (D-18): "There is a genuine use case where a user may upload data from a file, and the user may want to
  modify it, so we should allow modification ... When a data source is created using a file, we should allow editing and
  modifying for the user to make necessary changes and clean it."
- Chosen: **"Careful edits allowed"** once something draws on it (two states: draft, in use); a newer file on a source whose
  cells were edited by hand: **"Ask me each time"** ("Replace: your 12 edits are lost" or "Keep mine: the new file is set
  aside", with the count; nothing lost silently).
- D-17: "A real sheet, Formula bar and Formula card - why is this functionality not available for a data source created from
  a file?"; "I don't see any real physical change": the way in must be plain to see.

## What the owner will see (say it so in your report; look at each in light, dark and at 390 px)

1. **On the page of a data source that came from a file, a line of its state**, in the head, in words:
   "Draft: nothing draws on this yet, so you can change anything." or "In use: 3 dashboards and 2 slides draw on this."
   (the count by kind, the names where the page's "Used on" already lists them). A typed or pasted source says the same.
2. **A plain button "Edit the data"** (icon and words, the house's button, first among the page's tools; the small icon
   `#ds-figures` becomes it: one way in, one id kept so the walk's older blocks still find it) on every draft source whose
   table fits the sheet's limit (`PORTAL.cells.LIMIT`: 5,000 rows by 200 columns), a file's too, whatever its size below
   that. It opens the sheet DA4a2 and DA4b built (`edit()` in `templates/views/data.js`): any cell changed, rows and columns
   deleted and inserted, the fill handle, paste, the formula bar and the Formula card, Undo, Save and Cancel.
3. **After Save** the page says what was changed in a count ("12 cells changed, 2 rows deleted, 1 column deleted.") and the
   head's line says the source was edited by hand ("Edited by hand: 15 changes since the file was loaded.").
4. **A newer file for a source edited by hand asks** (the card of `pgNewer`, and the same question wherever a newer file is
   used by itself: a watched folder, a drive, autopilot too): two buttons, "Replace: your 15 changes are lost" and "Keep
   mine: the new file is set aside"; Keep mine changes nothing and the file is not offered again (the watch's own skip);
   a source never edited by hand gets today's card, word for word.
5. **A draft past the sheet's limit, and a file's source in use**: the button is there, greyed, with its reason on hover and
   on a tap ("A table this large is changed a cell at a time: coming next." is NOT to be written: say what is true today:
   "This table is larger than a sheet holds (5,000 rows by 200 columns). Changing a cell of it comes in a later step.";
   in use: see 6). No capability goes: a small file's source in use (59 rows by 12 columns or fewer) keeps Edit the data as
   it has it today.
6. **In use**: a file's source larger than today's small one keeps no free editing (as today); its greyed button says "N
   dashboards draw on this. Careful corrections come in a later step; Copy it to change it freely." (Copy is step DA4i,
   built beside you: do not build it, and name it only in this sentence.)

## What to build, rules first

1. **One pure rule of the state, `PORTAL.sources.state(id, recs, used)`** (`templates/sources.js`): `{ state: "draft" | "use",
   dashboards: [ids], elsewhere: n }` from what draws on the source: the dashboards drawn from it and the sources linked with
   it (`PORTAL.sources.readers`, DA3p2c) and what the shell hands in of charts elsewhere (`pgUsed`, `pgUsers`, `pgDerived`
   in `templates/shell/documents.js`: read them; hand values in, never read storage in the rule). Its words in one function
   (`stateSaid`), through the app's words (French, Spanish). `PORTAL.sources.record` gives `state`. Checked in
   `tools/check-sources.mjs` (a new part).
2. **One pure rule of what a save changed, `PORTAL.sources.edits(before, after)`** (cells as rows of words, row 0 the
   headings): `{ cells, rows, cols }` (a row or a column deleted or inserted counted once, never as its cells); its words in
   one function. Kept with the record as values: `source.edits` (the three counts added up since the newest file was
   loaded; `pgRetype` adds to it; a newer file used resets it; a record kept before has none and reads as never edited).
3. **`pgCells` and `pgSheet` for a file's source up to the sheet's limit** (today `pgSmall`: 59 by 12): the cells written
   out from the kept record as today's small one is, in slices where it is large (the screen's turn between; the rows are
   in by `pgLoad`/`pgThen`, DA3p2b; DA3p2d cuts `typed` and `sheet` in parts beside you: merge `main` often). `pages.figures`
   answers by the state rule and the limit: one function says whether and why not (`pgEditable(id)` -> `{ ok, why }`),
   asked by the page; never a second rule in the view.
4. **Save is `pgRetype` as it is** (read by the same reader, aligned by `IN.page.align`, `pgFresh`): measure it at 5,000 by
   200 (`tools/perf/`; the budget's `sheet.*` steps show how) and say the times in your report; if a save of a large sheet
   takes more than about a second, show "Saving…" on the button, never a frozen page.
5. **The question on a newer file**: one function decides (`pgEdited(id)` from `source.edits`); every path that uses a
   newer file for a source of the reader's own asks it before `pgSave(…, newer)`: by hand (`pgNewer`), a folder's and a
   drive's (`templates/shell/watch.js` and `drive.js`: the notice's "Use it", and autopilot, which must ask instead of
   using at once). Name each path in your report. "Keep mine" for a watched file is the watch's own "Not now"/skip.
6. **The page** (`templates/views/data.js`): the state's line, the button with its words, the greyed forms, what was said
   after Save; the sheet's lead and cap say "the data" for a file's source where they say "the figures" for a typed one
   only if both stay true sentences; no second edit screen.
7. **Help** (`templates/help/manual.json`: the data source's page) and the three languages for every new sentence.
8. **The rules**: `docs/reference/data-page.md` in full and one line each in `.claude/rules/data-page.md` (it is near its 200
   lines: if it would pass them, split by subject as DA3's was and add the row; `tests/test_rules.py` says how).

## What not to do

- No change of a cell on a table past the sheet's limit, no own column from picks, no typed column by the row's ID (DA4c2,
  DA4c3); no marked corrections or list of steps (DA4d); no Copy (DA4i).
- No lock that removes a capability a source has today. No row of Admin Control. No data act on a dashboard
  (`tests/test_dashreads.py`).
- Never change `templates/canvas/`, `templates/editor/`, `templates/present/`, `templates/deckfile.js`, `templates/brand.js`.

## Shared files, and who else is in them

- **DA3p2d** (`claude/da-da3p2d`, two pull requests): `templates/ingest.js`, the read mode of `templates/grid.js`,
  `pgCells`/`pgSheet` waiting for rows, `pgRetype` through `pgFresh`, `PORTAL.sources.derive`/`record`. **DA4i** (Copy a data
  source, `claude/da-da4i`): a new `pgCopy` in `templates/shell/documents.js`, one line of `PORTAL.sources.menu`, one tool
  `#ds-copy` on the page, the home's tile menu. Stay out of their functions; merge `origin/main` before your first commit,
  whenever the coordinator says one of them merged, and before your last checks. **Push after every commit.**

## Checks

The skill `check-step`: the unit tests, `python3 tools/tokens.py --check`, `node tools/check-sources.mjs`, `check-grid`,
`check-cells`, `check-watch`, `check-drive`, `check-help`, `node tools/make-guide.mjs --check`, `node tools/perf/budget.js`
(the `data.*` and `sheet.*` steps), and with `node tools/check-block.js` the walk's blocks of DA3c3, DA4a2, DA4b, U12, U13
and your own new block "DA4c1: a file's data source edited freely" (a file brought in, the line Draft, Edit the data, a cell
changed, a row and a column deleted, a formula, Save, the count; Make a dashboard, the line In use; a newer file: both
answers; a file past the limit: greyed with its words; light, dark and 390 px). Each block once.

## Report to the coordinator

As `docs/briefs/DA.md` says, and: where each change is seen on screen, step by step from the home (the coordinator takes the
pictures for the owner from your branch at review; commit no picture), the measured times, every path of a newer file, and
what you would cut into DA4c2 (a cell changed on a table of any size, rows and columns deleted there).
