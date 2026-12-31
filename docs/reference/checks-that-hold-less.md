# Checks that hold less

An old check of the Studio can stay green and look at less than it did, because lines have left the file it reads. Each one stands here, so that nobody takes it for whole.
`docs/pages/checks-that-hold-less.md`, the page the owner reads, and the number on his status page are made from the table below: after a change run `node tools/report.mjs`.

**Less** means: a fault this check would have caught before the move now passes unseen, by it and by every other check. A check that only points at the new place of the lines and holds as much is not here.
A part gets what it uses handed in, so a name the types would refuse can come in that way: such a fault counts as unseen.

## How to add one, and how to take one off

- The reviewer of a move names each check that holds less on the step, or says that there is none, and hands over each row ready to write. It changes no file. The coordinator writes the rows here with the signature and makes the report. One row a cause: a check may stand here twice.
- Five cells: the check, its path between two `` ` ``; what it no longer holds, in plain words; the move, as `Step <number>`; what makes it whole, the line of the check where there is one; the step that does it, as `Step <number>`, or `no step yet`.
- Try it, do not trust the reading: lay the fault into the part's file, make the made scripts with `node tools/bridge.mjs --write`, build the page with `python3 -m engine build` in `old-studio/`, and run that one check. A fault nothing uses is left out of the made script, so use it. Green, where it was red before the move: it holds less, unless another check is red.
- A list of words is held letter for letter by its part's own test, so a fault inside such a list is seen. Lay it beside the list.
- A `|` ends a cell, so none stands inside one.
- When a check is whole again, its row goes. When another check holds what it held, the row moves to "Held by another check now".
- `node tools/checks-that-hold-less.mjs` says how many there are, which have no step, and which row it cannot read. The shape check is red where a row cannot be read or the page is behind.

## The list

The rows whose last cell says `no step yet` are the five the third cut of step 43 makes whole: it brings their lines. The others were made whole by step 309 (decision 87) and stand under "Seen whole again".

| The check | What it no longer holds | The move that caused it | What makes it whole | The step that does it |
|---|---|---|---|---|
| `old-studio/tests/test_assist.py` | That the name of the assistant's secret key stands nowhere in the app's frame: the moved speaker is not looked through. | Step 37 | When the rest of the shell has moved and the check reads `packages/ground-words/src/speak.ts` too. | Step 145 |
| `old-studio/tests/test_canvas.py` | That the canvas's icons and lists are not written a second time inside a function of the table's rules: with `const` it is not seen there, for the check looks for `var`. At the top of the piece it is seen. | Step 43 | Line 43 takes `const` and `let` too. | no step yet |
| `old-studio/tests/test_canvas.py` | That deleted names of the shell and the show stay deleted: the moved speaker and the show's words are not looked through. | Step 37 | When the rest of the shell and the show has moved and the check reads `speak.ts` and `present-words.ts` of `packages/ground-words/src/` too. | Step 145 |
| `old-studio/tests/test_cards.py` | That a dashboard's engine keeps no look and no docked pane of its own: what asks a figure once and the lines as columns are not looked through. | Step 41 | Lines 52 and 83 also read `ledger.ts` and `columns.ts` of `packages/ground-counting/src/`, and their made scripts `widgets-ledger-figure-asked-once.js` and `widgets-columns-lines-added.js` of `old-studio/templates/views/lib/`. | Step 42 |
| `old-studio/tests/test_cells.py` | That no rule works a whole sheet out by itself: the table's rules are not looked through for it. | Step 43 | Line 125 also takes `RULES`, which the file already has. | no step yet |
| `old-studio/tests/test_dashreads.py` | That a dashboard is made in one place: the moved speaker is not looked through. | Step 37 | When the rest of the shell has moved and the check reads `packages/ground-words/src/speak.ts` too. | Step 145 |
| `old-studio/tests/test_deckfile.py` | That the numbers of a downloaded slide's shapes are given by one rule: the show's moved words are not looked through. | Step 37 | When the rest of the show has moved and the check reads `packages/ground-words/src/present-words.ts` too. | Step 127 |
| `old-studio/tests/test_dlook.py` | That the app's frame never wears a dashboard's theme: the moved speaker is not looked through. | Step 37 | When the rest of the shell has moved and the check reads `packages/ground-words/src/speak.ts` too. | Step 145 |
| `old-studio/tests/test_dsteps.py` | That the chart's engine draws and plays nothing of the steps: what asks a figure once and the lines as columns are not looked through. | Step 41 | Lines 43 and 61 also read `ledger.ts` and `columns.ts` of `packages/ground-counting/src/`, and their made scripts `widgets-ledger-figure-asked-once.js` and `widgets-columns-lines-added.js` of `old-studio/templates/views/lib/`. | Step 42 |
| `old-studio/tests/test_eyes.py` | That the list of the eye is opened by one rule of the shell: the moved speaker is not looked through. | Step 37 | When the rest of the shell has moved and the check reads `packages/ground-words/src/speak.ts` too. | Step 145 |
| `old-studio/tests/test_eyes.py` | That the list of the eye is not made a second time in the engine: what asks a figure once and the lines as columns are not looked through. | Step 41 | Line 32 also read `ledger.ts` and `columns.ts` of `packages/ground-counting/src/`, and their made scripts `widgets-ledger-figure-asked-once.js` and `widgets-columns-lines-added.js` of `old-studio/templates/views/lib/`. | Step 42 |
| `old-studio/tests/test_filefoot.py` | That deleted words of a file's foot stay deleted: the moved speaker is not looked through. | Step 37 | When the rest of the shell has moved and the check reads `packages/ground-words/src/speak.ts` too. | Step 145 |
| `old-studio/tests/test_frame.py` | That the component's old window (`openPart`) stays deleted: what asks a figure once and the lines as columns are not looked through. | Step 41 | Line 81 also read `ledger.ts` and `columns.ts` of `packages/ground-counting/src/`, and their made scripts `widgets-ledger-figure-asked-once.js` and `widgets-columns-lines-added.js` of `old-studio/templates/views/lib/`. | Step 42 |
| `old-studio/tests/test_handon.py` | That nobody cuts a dashboard's tab into pages by itself: the moved speaker and the show's words are not looked through. | Step 37 | When the rest of the shell and the show has moved and the check reads `speak.ts` and `present-words.ts` of `packages/ground-words/src/` too. | Step 145 |
| `old-studio/tests/test_headdraw.py` | That a deleted row of the shell stays deleted: the moved speaker is not looked through. | Step 37 | When the rest of the shell has moved and the check reads `packages/ground-words/src/speak.ts` too. | Step 145 |
| `old-studio/tests/test_homeplan.py` | That deleted parts of the home stay deleted: the moved speaker is not looked through. | Step 37 | When the rest of the shell has moved and the check reads `packages/ground-words/src/speak.ts` too. | Step 145 |
| `old-studio/tests/test_join.py` | That what every tab holds is written in one place (`setItem(` with the key of a kept list): the moved speaker is not looked through. | Step 37 | When the rest of the shell has moved and line 28 reads `packages/ground-words/src/speak.ts` too. | Step 145 |
| `old-studio/tests/test_keptorder.py` | That the sheet's calculator is asked in two places and its two rules of a kept formula stand once: a further one inside the table's rules is not seen. | Step 43 | Line 32 also reads `packages/ground-sheet/src/cells-table-rules.ts` and `cells-cleaners.ts`, and `packages/ground-figures/src/cells-figures-dates.ts`. | no step yet |
| `old-studio/tests/test_layouts.py` | That the old ways to begin a slide stay deleted: the moved speaker is not looked through. | Step 37 | When the rest of the shell has moved and the check reads `packages/ground-words/src/speak.ts` too. | Step 145 |
| `old-studio/tests/test_menu.py` | That the old rows of themes stay deleted: the moved speaker is not looked through. | Step 37 | When the rest of the shell has moved and the check reads `packages/ground-words/src/speak.ts` too. | Step 145 |
| `old-studio/tests/test_merged.py` | That one rule says what a covered cell says: a second one inside the table's rules is not seen. | Step 43 | Line 19 also reads `packages/ground-sheet/src/cells-table-rules.ts` and `cells-cleaners.ts`, and `packages/ground-figures/src/cells-figures-dates.ts`. | no step yet |
| `old-studio/tests/test_optrows.py` | That a chart's old rows of options stay deleted: what asks a figure once and the lines as columns are not looked through. | Step 41 | Line 36 also read `ledger.ts` and `columns.ts` of `packages/ground-counting/src/`, and their made scripts `widgets-ledger-figure-asked-once.js` and `widgets-columns-lines-added.js` of `old-studio/templates/views/lib/`. | Step 42 |
| `old-studio/tests/test_portal.py` | That nothing opens a new tab of the browser: the moved speaker is not looked through. | Step 37 | When the rest of the shell has moved and the check reads `packages/ground-words/src/speak.ts` too. | Step 145 |
| `old-studio/tests/test_presenting.py` | That the show moves by the one rule of touch, and keeps no rest and no spotlight of its own: the show's moved words are not looked through. | Step 37 | When the rest of the show has moved and the check reads `packages/ground-words/src/present-words.ts` too. | Step 127 |
| `old-studio/tests/test_rails.py` | That the chart's engine makes no rail of its own: what asks a figure once and the lines as columns are not looked through. | Step 41 | Line 101 also read `ledger.ts` and `columns.ts` of `packages/ground-counting/src/`, and their made scripts `widgets-ledger-figure-asked-once.js` and `widgets-columns-lines-added.js` of `old-studio/templates/views/lib/`. | Step 42 |
| `old-studio/tests/test_shrink.py` | That every script of the page can be made short: a made script is let through and stays long. Read and measured, no fault laid in. | Step 30, and every move since | When the page builder that shortens is written again, or it follows a made script. | Step 165 |
| `old-studio/tests/test_slice.py` | That the show has no second rule for how a dashboard is laid: the show's moved words are not looked through. | Step 37 | When the rest of the show has moved and the check reads `packages/ground-words/src/present-words.ts` too. | Step 127 |
| `old-studio/tests/test_slice.py` | That an older way to finish a chart stays deleted: what asks a figure once and the lines as columns are not looked through. | Step 41 | Line 78 also read `ledger.ts` and `columns.ts` of `packages/ground-counting/src/`, and their made scripts `widgets-ledger-figure-asked-once.js` and `widgets-columns-lines-added.js` of `old-studio/templates/views/lib/`. | Step 42 |
| `old-studio/tests/test_tables.py` | That the chart's engine has no second rule of a drawn table: what asks a figure once and the lines as columns are not looked through. | Step 41 | Lines 26 and 55 also read `ledger.ts` and `columns.ts` of `packages/ground-counting/src/`, and their made scripts `widgets-ledger-figure-asked-once.js` and `widgets-columns-lines-added.js` of `old-studio/templates/views/lib/`. | Step 42 |
| `old-studio/tests/test_tabs.py` | That a new tab of a dashboard is never held aside (`LIVE.newtab`): what asks a figure once and the lines as columns are not looked through. | Step 41 | Line 29 also read `ledger.ts` and `columns.ts` of `packages/ground-counting/src/`, and their made scripts `widgets-ledger-figure-asked-once.js` and `widgets-columns-lines-added.js` of `old-studio/templates/views/lib/`. | Step 42 |
| `old-studio/tests/test_ticks.py` | That the old lists of values to tick stay deleted: what asks a figure once and the lines as columns are not looked through. | Step 41 | Line 26 also read `ledger.ts` and `columns.ts` of `packages/ground-counting/src/`, and their made scripts `widgets-ledger-figure-asked-once.js` and `widgets-columns-lines-added.js` of `old-studio/templates/views/lib/`. | Step 42 |
| `old-studio/tests/test_twice.py` | That a sheet asks the reader's one word for a total, and that one rule says what adds up: a second one inside the table's rules is not seen. | Step 43 | Line 28 also reads `packages/ground-sheet/src/cells-table-rules.ts` and `cells-cleaners.ts`, and `packages/ground-figures/src/cells-figures-dates.ts`. | no step yet |
| `old-studio/tools/check-history.mjs` | That three old ways of a dashboard's Undo stay deleted (`fxLast`, `state.hist`, `backTo(JSON.parse(`): what asks a figure once and the lines as columns are not looked through. | Step 41 | Lines 76 and 112 also read `ledger.ts` and `columns.ts` of `packages/ground-counting/src/`, and their made scripts `widgets-ledger-figure-asked-once.js` and `widgets-columns-lines-added.js` of `old-studio/templates/views/lib/`. | Step 42 |
| `old-studio/tools/check-judge.mjs` | That no part of the shell asks for the business rules, which are not offered yet: the moved speaker is not looked through. | Step 37 | When the rest of the shell has moved and the check reads `packages/ground-words/src/speak.ts` too. | Step 145 |

Where a check looks for `var`, a `=`, a word between quotes, `new Set()`, an index (`a[1]`), a name after a point, a function's name with its bracket or what stands before `===`, it reads the made script of the piece beside the part's file: a `.ts` also writes types, `const`, single quotes, `x!.`, `function f<T>(` and a cast.
The other way round, a made script writes `€` as `\u20AC` and sets a short function on several lines. So a check for a sign, or for a line as it is written, reads the part's file too.
The step of a row of the shell or the show follows the decision of the reviewer of step 37 (31 December 2026): whole when the rest has moved. No step says it yet: who builds step 127 or step 145 looks here.

## Held by another check now

These old checks look at less too, and the fault is seen elsewhere. They are not counted.

| The check | What it no longer sees | Step | What sees it now |
|---|---|---|---|
| `check-board.mjs`, `check-datarules.mjs`, `check-fhow.mjs`, `check-figs.mjs`, `check-filters.mjs`, `check-handle.mjs`, `check-judge.mjs`, `check-masters.mjs`, `check-newer.mjs`, `check-pivot.mjs`, `check-profile.mjs` | That the piece asks for no page, no store, no clock and no chance: they read the old file alone (for the word `kpiHost`, `check-filters.mjs` is whole again since step 309) | 32 and 33 | `packages/ground-words/test/values-alone.test.ts` |
| `test_cells.py`, lines 136, 227 and 287 | That the picks of a formula ask for no store, that the sheet asks late for its neighbours, and that the table's rules stand once | 33 and 43 | The same test of the words, `packages/ground-sheet/test/cells-table-rules.test.ts` (no page, no shared name), and `test_core_engine.py` |
| `check-history.mjs`, `test_cards.py`, `test_menu.py`, `test_optrows.py` line 39 | A second stack of Undo, a second rule of a look (`boxStyle`, `lookRead`, `lookWrite`), a second list of themes (`thDrop`), a list of a chart's forms of its own (`wg-fpop`) | 30, 34, 37 and 39 | `test_core_engine.py`, which reads the made scripts |
| `test_frame.py`, its old names (`portal.studio` and the others) | That they stay deleted from the moved pieces | 34, 37, 39 and 44 | The same file's check of the built page |
| `test_chartforms.py`, line 32 | That the map's rules ask for no store, no page and no clock | 40 | `packages/ground-counting/test/values-alone.test.ts` |

## Seen whole again

Named before as holding less, and looked at again on 31 December 2026:

| The check | Step | How it was looked at |
|---|---|---|
| `check-notice.mjs`, `check-thennow.mjs`, `check-timeplay.mjs`, `check-beside.mjs`, `test_daycases.py`, `test_formfollow.py` | 39 | planted |
| `check-sources.mjs` line 425, `test_sources.py`, `test_cells.py` and `test_srctabs.py` for the rules of a data source | 39 | read, and traced |
| `check-core.mjs`, `check-register.mjs`, `test_bringin.py` | 57 | planted |
| `test_filefoot.py` for the register, `test_slice.py` for the switchboard | 57 | planted |
| `test_example_rows.py` | 57 | read: none of the 117 names a note tells a person to press stands in the moved words alone |
| `check-cells.mjs` | 43, whole since its second cut | planted |
| `test_blocks.py`, `check-dive.mjs` | 38 | planted |
| `check-exact.mjs` | 31 | planted: for the lines of step 31; for step 34 see below |
| `test_names.py` | 37 | planted: it reads every file of `packages/*/src/` |

### Made whole by step 309

On 31 December 2026, 41 old checks. In each line named, the check also reads the piece that had left its file. Each was tried through the bridge with the page built: red with a fault laid into the piece, green without one, with the same count of right answers as before. A reviewer who did not write the lines decided each. Whole for the moves named here: some of them still stand on the list for another one.

| The check | The moves | Where it reads the piece again |
|---|---|---|
| `test_away.py` | 38 | line 62 |
| `test_brand.py` | 32 | line 101 |
| `test_canvas.py` | 30, 32 and 44 | lines 39, 40, 96, 127, 155, 369, 392, 431 and 468 |
| `test_cards.py` | 30, 34, 39, 40 and 44 | lines 28, 52, 59 and 83 |
| `test_cells.py` | 33 and 34 | lines 51, 63, 111, 136 and 178 |
| `test_core_engine.py` | 30, and every move since | lines 412 and 891 |
| `test_dlook.py` | 44 | line 45 |
| `test_doors.py` | 32 | line 52 |
| `test_dsteps.py` | 30, 34, 39, 40 and 44 | lines 43 and 61 |
| `test_eyes.py` | 34, 39 and 40 | line 32 |
| `test_filefoot.py` | 32 | line 70 |
| `test_frame.py` | 34, 39 and 40 | line 81 |
| `test_icons.py` | 44 | line 83 |
| `test_menu.py` | 44 | line 69 |
| `test_motion.py` | 44 | line 91 |
| `test_newer.py` | 33 | line 28 |
| `test_oldnames.py` | 30, and every move since | line 25 |
| `test_opendeck.py` | 32 | line 35 |
| `test_optrows.py` | 34, 39, 40 and 44 | line 36 |
| `test_placed.py` | 34 | line 16 |
| `test_rails.py` | 34, 39 and 40 | line 101 |
| `test_sheetface.py` | 33 | line 67 |
| `test_slice.py` | 34, 37, 39 and 40 | lines 47 and 78 |
| `test_sourceout.py` | 34 | lines 23 and 31 |
| `test_srctabs.py` | 39 | line 80, which step 44 had already changed |
| `test_tables.py` | 30, 34, 39, 40 and 44 | lines 26, 29, 44, 55 and 65 |
| `test_tabs.py` | 34, 39 and 40 | line 29 |
| `test_theme.py` | 32 | line 190 |
| `test_ticks.py` | 34, 39, 40 and 44 | line 26 |
| `check-datarules.mjs` | 32 | line 17 |
| `check-exact.mjs` | 34 | line 70 |
| `check-figures.mjs` | 34 | line 43 |
| `check-filters.mjs` | 32 | line 9 |
| `check-grid.mjs` | 33 | line 168 |
| `check-history.mjs` | 34, 39 and 40 | lines 76 and 112 |
| `check-judge.mjs` | 33 | line 18 |
| `check-masters.mjs` | 33 | line 16 |
| `check-newer.mjs` | 33 | line 14 |
| `check-panel.mjs` | 34 | lines 121 and 182 |
| `check-parts.mjs` | 34 | line 143 |
| `check-sources.mjs` | 39 | line 651 |

## How the list was made

On 31 December 2026, by a session that built none of the moves, on `main` at `8d8a49f`, with the old side as it stood before the first move (`bb03799`).

- **Read**: every old check file a move has changed since then, 146 of them (89 in `old-studio/tools/`, three of those no checks themselves; 57 in `old-studio/tests/`), and the 10 changed files of `tools/`. Counted by `git diff --name-only bb03799 aa8c9e1`; 94 of them had changed when the owner counted 98 on 30 December.
- **Run side by side**: 379 old checks, changed or not, on both sides, with every search they make of a long text noted by its line. Each of the 59 pieces that left an old file has five marks that stood in that file alone. A search that met them before and meets them no more was a suspect, so a check nobody changed was found as well. Six were stopped after a minute or more, and noted that far (`check-late`, `check-ownwords`, `check-says`, `check-totalacts`, `check-twice`, `check-twotabs`). 17 ran too long for it or need a set-up of their own (`test_core_engine`, `test_panel_pages`, `test_twotables`, `check-block`, `check-cells`, `check-datarules`, `check-fictional`, `check-grid`, `check-headrow`, `check-judge`, `check-kindpressed`, `check-namesdoc`, `check-nextfile`, `check-parts`, `check-profile`, `check-served`, `check-start`): their searches were read one by one.
- **Tried**: every row of the list but `test_shrink.py`. The fault was laid into the part's own file as the part is written, with its types, carried by the bridge and with the page built: green today. Laid into the old file it was red. With all 77 faults in one copy, the types, the 296 tests of the parts and the guard of the tiers stayed green, and `test_core_engine.py` named one, `wg-fpop`, which is therefore not on the list.
- **A check that loads one old script alone** can go on without what has left it. 18 checks that load `exact.js` without the file of its adding were run with a trap in the place of the adding: none asked for it.
- **Reviewed**: on 31 December 2026 its reviewer laid the faults in anew, through the bridge: five checks more, four more by one measure for all, two rows off, six said more narrowly, and three whose line was not enough. The builder's second reading added one row (`test_filefoot.py`, step 32), one word (`state.hist`), and the exact lines.

## Not tried

- The walk: none of its blocks, and none of the pressed points. The walk opens no old script's text, so lines that leave one cannot blind it this way: read, not tried.
- Checks that run for minutes: `check-profile`, `check-totalacts`, `check-twice`, `check-fictional`, `test_panel_pages`, `test_twotables`.
- Checks that need a browser, no fault laid in: `check-chooser`, `check-direct`, `check-endless`, `check-fileslow`, `check-headdraw`, `check-late`, `check-names`, `check-objects`, `check-ownwords`, `check-records`, `check-says`, `check-split`, `check-tilekeys`, `check-twotabs`, `check-win`, `check-workbook`.
- Only read: `check-headfigs`, `check-headrow`, `check-kindpressed`, `check-nextfile`, `check-srctabs`.
- `test_shrink`: read and measured, no fault laid in.
