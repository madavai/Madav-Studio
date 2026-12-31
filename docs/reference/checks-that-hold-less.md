# Checks that hold less

An old check of the Studio can stay green and look at less than it did, because lines have left the file it reads. Each one stands here, so that nobody takes it for whole.
`docs/pages/checks-that-hold-less.md`, the page the owner reads, and the number on his status page are made from the table below: after a change run `node tools/report.mjs`.

**Less** means: a fault this check would have caught before the move now passes unseen, by it and by every other check. A check that only points at the new place of the lines and holds as much is not here.

## How to add one, and how to take one off

- Who reviews a move adds a row for each check that holds less after it, in the same words as on the step. One row a cause: a check may stand here twice.
- Five cells: the check, its path between two `` ` ``; what it no longer holds, in plain words; the move, as `Step <number>`; what makes it whole, the line of the check where there is one; the step that does it, as `Step <number>`, or `no step yet`.
- Try it, do not trust the reading: lay the fault into the moved lines, in the part's file and in the made script, and run that one check. Green, where it was red before the move: it holds less.
- A `|` ends a cell, so none stands inside one.
- When a check is whole again, its row goes. When another check holds what it held, the row moves to "Held by another check now".
- `node tools/checks-that-hold-less.mjs` says how many there are, which have no step, and which row it cannot read. The shape check is red where a row cannot be read or the page is behind.

## The list

| The check | What it no longer holds | The move that caused it | What makes it whole | The step that does it |
|---|---|---|---|---|
| `old-studio/tests/test_assist.py` | That the name of the assistant's secret key stands nowhere in the app's frame: the moved speaker is not looked through. | Step 37 | When the rest of the shell has moved and the check reads `packages/ground-words/src/speak.ts` too. | Step 145 |
| `old-studio/tests/test_away.py` | That a window shuts by the one shared rule: the moved grouping of a dive is not looked through for a rule of its own. | Step 38 | Line 64 also reads `packages/ground-counting/src/dive-grouping-comes-next.ts`. | no step yet |
| `old-studio/tests/test_brand.py` | That a slide of a file is found by the presentation's own order and never by a shape's name: the moved names, words and colours are not looked through. | Step 32 | Line 101 also reads `packages/ground-words/src/brand-names-words-colours.ts`. | no step yet |
| `old-studio/tests/test_canvas.py` | That deleted things of the canvas stay deleted, that some rules stand once and that no sign of money is written in: the canvas's lengths and its rounding are not looked through. | Step 30 | Its reading of the canvas also takes `guides-units.ts` and `model-rounding.ts` of `packages/ground-figures/src/`. | no step yet |
| `old-studio/tests/test_canvas.py` | That the canvas's icons and lists are not written a second time: in the table's rules they would be written `const`, and it looks for `var`. | Step 43 | Line 43 takes `const` and `let` too. | no step yet |
| `old-studio/tests/test_canvas.py` | That the reader of a presentation has no forms, plan or icons of its own: the moved names, words and colours of the company are not looked through. | Step 32 | Lines 47 to 51 also read `packages/ground-words/src/brand-names-words-colours.ts`. | no step yet |
| `old-studio/tests/test_canvas.py` | That deleted names of the shell and the show stay deleted: the moved speaker and the show's words are not looked through. | Step 37 | When the rest of the shell and the show has moved and the check reads `speak.ts` and `present-words.ts` of `packages/ground-words/src/` too. | Step 145 |
| `old-studio/tests/test_cards.py` | That a look's rules stand once and the canvas asks for no old colour: the canvas's lengths and rounding are not looked through. | Step 30 | Line 59 also reads `guides-units.ts` and `model-rounding.ts` of `packages/ground-figures/src/`. | no step yet |
| `old-studio/tests/test_cards.py` | That a dashboard's engine keeps no look and no docked pane of its own: two pieces of the chart are not looked through. | Step 34 and step 39 | Line 52 also reads `packages/ground-words/src/plot-whether-less-measure.ts` and `packages/ground-counting/src/beside-figures-several-measures.ts`. | no step yet |
| `old-studio/tests/test_cells.py` | That no rule works a whole sheet out by itself: the table's rules are not looked through for it. | Step 43 | Line 125 also takes `RULES`, which the file already has. | no step yet |
| `old-studio/tests/test_cells.py` | That the grid, the profile, the picks of a formula and the table's cards hold no formula engine and no table's rule of their own: the words that left those files are not looked through. | Step 33 and step 34 | Lines 51, 63, 136 and 178 also read `gridsheet-french-spanish.ts`, `profile-findings-facts-said.ts`, `fpicks-functions-do-examples.ts` and `tcards-french-spanish-words.ts` of `packages/ground-words/src/`. | no step yet |
| `old-studio/tests/test_core_engine.py` | That no second table says which drawer draws which kind: it is known by the old way of writing alone (`var DRAW`), and a moved piece is written `const DRAW`. | Step 30, and every move since | Its line 891 and the other searches that begin with `var` take `const` and `let` too. | no step yet |
| `old-studio/tests/test_dashreads.py` | That a dashboard is made in one place: the moved speaker is not looked through. | Step 37 | When the rest of the shell has moved and the check reads `packages/ground-words/src/speak.ts` too. | Step 145 |
| `old-studio/tests/test_deckfile.py` | That the numbers of a downloaded slide's shapes are given by one rule: the show's moved words are not looked through. | Step 37 | When the rest of the show has moved and the check reads `packages/ground-words/src/present-words.ts` too. | Step 127 |
| `old-studio/tests/test_dlook.py` | That the app's frame never wears a dashboard's theme: the moved speaker is not looked through. | Step 37 | When the rest of the shell has moved and the check reads `packages/ground-words/src/speak.ts` too. | Step 145 |
| `old-studio/tests/test_doors.py` | That the company's emblem is read and rewritten, never searched as text: the moved names, words and colours are not looked through. | Step 32 | Line 54 also reads `packages/ground-words/src/brand-names-words-colours.ts`. | no step yet |
| `old-studio/tests/test_dsteps.py` | That a step strip is drawn by one rule: a second one in the canvas's lengths or rounding is not seen. | Step 30 | Line 43 also reads `guides-units.ts` and `model-rounding.ts` of `packages/ground-figures/src/`. | no step yet |
| `old-studio/tests/test_dsteps.py` | That the chart's engine draws and plays nothing of the steps: two pieces of the chart are not looked through. | Step 34 and step 39 | Line 43 also reads `packages/ground-words/src/plot-whether-less-measure.ts` and `packages/ground-counting/src/beside-figures-several-measures.ts`. | no step yet |
| `old-studio/tests/test_eyes.py` | That the list of the eye is not made a second time in the engine: two pieces of the chart are not looked through. | Step 34 and step 39 | Line 32 also reads `packages/ground-words/src/plot-whether-less-measure.ts` and `packages/ground-counting/src/beside-figures-several-measures.ts`. | no step yet |
| `old-studio/tests/test_eyes.py` | That the list of the eye is opened by one rule of the shell: the moved speaker is not looked through. | Step 37 | When the rest of the shell has moved and the check reads `packages/ground-words/src/speak.ts` too. | Step 145 |
| `old-studio/tests/test_filefoot.py` | That deleted words of a file's foot stay deleted: the moved speaker is not looked through. | Step 37 | When the rest of the shell has moved and the check reads `packages/ground-words/src/speak.ts` too. | Step 145 |
| `old-studio/tests/test_frame.py` | That the old name of what the browser keeps and the component's old window stay deleted: two pieces of the chart are not looked through. | Step 34 and step 39 | Lines 28, 56 and 81 also read `packages/ground-words/src/plot-whether-less-measure.ts` and `packages/ground-counting/src/beside-figures-several-measures.ts`. | no step yet |
| `old-studio/tests/test_frame.py` | That the old name of what the browser keeps stays deleted from the shell: the moved speaker is not looked through. | Step 37 | When the rest of the shell has moved and the check reads `packages/ground-words/src/speak.ts` too. | Step 145 |
| `old-studio/tests/test_handon.py` | That nobody cuts a dashboard's tab into pages by itself: the moved speaker and the show's words are not looked through. | Step 37 | When the rest of the shell and the show has moved and the check reads `speak.ts` and `present-words.ts` of `packages/ground-words/src/` too. | Step 145 |
| `old-studio/tests/test_headdraw.py` | That a deleted row of the shell stays deleted: the moved speaker is not looked through. | Step 37 | When the rest of the shell has moved and the check reads `packages/ground-words/src/speak.ts` too. | Step 145 |
| `old-studio/tests/test_homeplan.py` | That deleted parts of the home stay deleted: the moved speaker is not looked through. | Step 37 | When the rest of the shell has moved and the check reads `packages/ground-words/src/speak.ts` too. | Step 145 |
| `old-studio/tests/test_keptorder.py` | That the sheet's calculator is asked in two places and its two rules of a kept formula stand once: a further one inside the table's rules is not seen. | Step 43 | Line 32 also reads `packages/ground-sheet/src/cells-table-rules.ts` and `cells-cleaners.ts`. | no step yet |
| `old-studio/tests/test_layouts.py` | That the old ways to begin a slide stay deleted: the moved speaker is not looked through. | Step 37 | When the rest of the shell has moved and the check reads `packages/ground-words/src/speak.ts` too. | Step 145 |
| `old-studio/tests/test_menu.py` | That the old rows of themes stay deleted, and one rule drops the themes down: the moved speaker is not looked through. | Step 37 | When the rest of the shell has moved and the check reads `packages/ground-words/src/speak.ts` too. | Step 145 |
| `old-studio/tests/test_merged.py` | That one rule says what a covered cell says: a second one inside the table's rules is not seen. | Step 43 | Line 19 also reads `packages/ground-sheet/src/cells-table-rules.ts` and `cells-cleaners.ts`. | no step yet |
| `old-studio/tests/test_newer.py` | That what is new in a file keeps no set of its own: one in the moved sentences is not seen. | Step 33 | Line 33 also reads `packages/ground-words/src/newer-sentences-three-languages.ts`. | no step yet |
| `old-studio/tests/test_oldnames.py` | The old short name and the first company's name in a note beside the moved lines. A word the app shows is still seen, for it reaches the made script; a note does not. | Step 30, and every move since | Line 25 lists the parts too, as `tests/test_names.py` does since step 37: `git ls-files . ../packages/*/src/*`. | no step yet |
| `old-studio/tests/test_optrows.py` | That a chart's old rows of options stay deleted: two pieces of the chart are not looked through. | Step 34 and step 39 | Line 36 also reads `packages/ground-words/src/plot-whether-less-measure.ts` and `packages/ground-counting/src/beside-figures-several-measures.ts`. | no step yet |
| `old-studio/tests/test_placed.py` | That no drawing puts the unseen mark into a word, which would leave the app with a figure: one piece of the chart is not looked through. | Step 34 | Line 31 also reads `packages/ground-words/src/plot-whether-less-measure.ts`. | no step yet |
| `old-studio/tests/test_portal.py` | That nothing opens a new tab of the browser: the moved speaker is not looked through. | Step 37 | When the rest of the shell has moved and the check reads `packages/ground-words/src/speak.ts` too. | Step 145 |
| `old-studio/tests/test_presenting.py` | That the show moves by the one rule of touch, and keeps no rest and no spotlight of its own: the show's moved words are not looked through. | Step 37 | When the rest of the show has moved and the check reads `packages/ground-words/src/present-words.ts` too. | Step 127 |
| `old-studio/tests/test_rails.py` | That the chart's engine makes no rail of its own: two pieces of the chart are not looked through. | Step 34 and step 39 | Line 101 also reads `packages/ground-words/src/plot-whether-less-measure.ts` and `packages/ground-counting/src/beside-figures-several-measures.ts`. | no step yet |
| `old-studio/tests/test_sheetface.py` | That the sheet's own file holds no second of seven rules: its moved words are not looked through. | Step 33 | Line 67 also reads `packages/ground-words/src/gridsheet-french-spanish.ts`. | no step yet |
| `old-studio/tests/test_shrink.py` | That every script of the page can be made short: a made script is let through and stays long. Seen in the size of the page: about 100 KB more by 31 December 2026. | Step 30, and every move since | When the page builder that shortens is written again, or it follows a made script. | Step 165 |
| `old-studio/tests/test_slice.py` | That four cut pieces are on the list of what may never go into a downloaded file: taken off that list, nobody would notice. | Step 34 and step 37 | Line 47 also names `register-json-sentence-patterns-names.js`, `views/lib/kpihost-words.js`, `shell-speak-rules.js` and `present-words-french-spanish.js`. | no step yet |
| `old-studio/tests/test_slice.py` | That an older way to finish a chart stays deleted: two pieces of the chart are not looked through. | Step 34 and step 39 | Line 78 also reads `packages/ground-words/src/plot-whether-less-measure.ts` and `packages/ground-counting/src/beside-figures-several-measures.ts`. | no step yet |
| `old-studio/tests/test_slice.py` | That the show has no second rule for how a dashboard is laid: the show's moved words are not looked through. | Step 37 | When the rest of the show has moved and the check reads `packages/ground-words/src/present-words.ts` too. | Step 127 |
| `old-studio/tests/test_sourceout.py` | That what leaves a data source is written by the one writer and asks for no filter by itself: its moved words are not looked through. | Step 34 | Lines 23 and 31 also read `sourceout-sentences-french-spanish.ts` and `sourcepaper-sentences-french-spanish.ts` of `packages/ground-words/src/`. | no step yet |
| `old-studio/tests/test_srctabs.py` | That one rule says what stands beside a file's tab: a second one in the moved rules of a data source is not seen. | Step 39 | Line 80 also reads `packages/ground-counting/src/sources-columns-changes-headings.ts`. | no step yet |
| `old-studio/tests/test_tables.py` | That one rule draws a chart from a table: a second one in the canvas's lengths or rounding is not seen. | Step 30 | Line 65 also reads `guides-units.ts` and `model-rounding.ts` of `packages/ground-figures/src/`. | no step yet |
| `old-studio/tests/test_tables.py` | That the chart's engine has no second rule of a drawn table: two pieces of the chart are not looked through. | Step 34 and step 39 | Lines 26 and 55 also read `packages/ground-words/src/plot-whether-less-measure.ts` and `packages/ground-counting/src/beside-figures-several-measures.ts`. | no step yet |
| `old-studio/tests/test_theme.py` | That ten deleted rules of an older theme stay deleted: the moved names, words and colours are not looked through. | Step 32 | Line 190 also reads `packages/ground-words/src/brand-names-words-colours.ts`. | no step yet |
| `old-studio/tests/test_ticks.py` | That the old lists of values to tick stay deleted: two pieces of the chart are not looked through. | Step 34 and step 39 | Line 26 also reads `packages/ground-words/src/plot-whether-less-measure.ts` and `packages/ground-counting/src/beside-figures-several-measures.ts`. | no step yet |
| `old-studio/tests/test_twice.py` | That a sheet asks the reader's one word for a total, and that one rule says what adds up: a second one inside the table's rules is not seen. | Step 43 | Line 28 also reads `packages/ground-sheet/src/cells-table-rules.ts` and `cells-cleaners.ts`. | no step yet |
| `old-studio/tools/check-datarules.mjs` | That a data rule keeps no list of empty names and no order of its own: one in the moved words is not seen. | Step 32 | Line 106 also reads `packages/ground-words/src/datarules-check-result-said.ts`. | no step yet |
| `old-studio/tools/check-history.mjs` | That a dashboard keeps one line of Undo and no second one: two pieces of the chart are not looked through. | Step 34 and step 39 | Lines 76 and 112 also read `packages/ground-words/src/plot-whether-less-measure.ts` and `packages/ground-counting/src/beside-figures-several-measures.ts`. | no step yet |
| `old-studio/tools/check-history.mjs` | That the slides keep one line of Undo and no second one: the moved speaker is not looked through. | Step 37 | When the rest of the shell has moved and the check reads `packages/ground-words/src/speak.ts` too. | Step 145 |
| `old-studio/tools/check-judge.mjs` | That a business rule compares names by the one shared rule: one of its own in the moved sentence is not seen. | Step 33 | Line 378 also reads `packages/ground-words/src/judge-rule-sentence-read.ts`. | no step yet |
| `old-studio/tools/check-judge.mjs` | That no part of the shell asks for the business rules, which are not offered yet: the moved speaker is not looked through. | Step 37 | When the rest of the shell has moved and the check reads `packages/ground-words/src/speak.ts` too. | Step 145 |
| `old-studio/tools/check-masters.mjs` | That matching names asks the profile what is empty, and never reads a data source's rows itself: a list of its own in the moved sentences is not seen. | Step 33 | Line 26 also reads `packages/ground-words/src/masters-sentences-three-languages.ts`. | no step yet |
| `old-studio/tools/check-newer.mjs` | That what is new in a file is told by the shared rules: a rounding, a share or a set of its own in the moved sentences is not seen. | Step 33 | Line 209 also reads `packages/ground-words/src/newer-sentences-three-languages.ts`. | no step yet |
| `old-studio/tools/check-sources.mjs` | That a data source's places are walked by one walk: a second walk in the moved rules is not counted. | Step 39 | Line 651 also reads `packages/ground-counting/src/sources-columns-changes-headings.ts` into `src9`. | no step yet |

The step of a row of the shell or the show follows the decision of the reviewer of step 37 (31 December 2026): whole when the rest has moved. No step says it yet: who builds step 127 or step 145 looks here.

## Held by another check now

These old checks look at less too, and the fault is seen elsewhere. They are not counted.

| The check | What it no longer sees | Step | What sees it now |
|---|---|---|---|
| `check-board.mjs`, `check-datarules.mjs`, `check-fhow.mjs`, `check-figs.mjs`, `check-filters.mjs`, `check-handle.mjs`, `check-judge.mjs`, `check-masters.mjs`, `check-newer.mjs`, `check-pivot.mjs`, `check-profile.mjs` | That the piece asks for no page, no store, no clock and no chance: they read the old file alone | 32 and 33 | `packages/ground-words/test/values-alone.test.ts` |
| `test_cells.py`, lines 136, 227 and 287 | That the picks of a formula ask for no store, that the sheet asks late for its neighbours, and that the table's rules stand once | 33 and 43 | The same test of the words, `packages/ground-sheet/test/cells-table-rules.test.ts` (no page, no shared name), and `test_core_engine.py` |
| `test_join.py` | That the kept notes are written in one place | 37 | `packages/ground-words/test/values-alone.test.ts`: no store at all |
| `test_tabs.py`, `test_opendeck.py` | That two deleted things are asked for by nobody (`LIVE.newtab`, `PORTAL.brand.deck`) | 32, 34 and 39 | `npm run types`: a part cannot name what it was not handed |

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
| `check-exact.mjs` | 31 | planted |
| `test_names.py` | 37 | planted: it reads every file of `packages/*/src/` |

## How the list was made

On 31 December 2026, by a session that built none of the moves, on `main` at `aa8c9e1`, with the old side as it stood before the first move (`bb03799`).

- **Read**: every old check file a move has changed since then, 146 of them (90 in `old-studio/tools/`, three of those no checks themselves; 56 in `old-studio/tests/`), and the 10 changed files of `tools/`. Counted from the merges of the pull requests 93, 95, 96, 98, 101, 103, 104, 110, 113, 115 and 116; 94 of them had changed when the owner counted 98 on 30 December.
- **Run side by side**: 371 old checks, changed or not, on both sides, with every search they make of a long text noted by its line. A search that looked at lines which have moved, and does not look at them today, was a suspect. So a check nobody changed was found as well.
- **Tried**: more than 250 faults, in 75 checks (42 a move has changed, 33 nobody has), laid in one at a time, on both sides: into the old file, and into the part's file with its made script. Every row above was red before the move and is green today, but for `test_shrink.py`, whose one line says it.
- **Only read**: the checks that need a browser, and seven that run for minutes (`check-parts`, `check-profile`, `check-totalacts`, `check-twice`, `check-fictional`, `test_panel_pages`, `test_twotables`): their moved lines are handed to them, and the one search that lost them (`check-profile`) stands under "Held by another check now".
- **A check that loads one old script alone** can go on without what has left it. 18 checks that load `exact.js` without the file of its adding were run with a trap in the place of the adding: none asked for it.
- **Not looked at**: the blocks of the walk that no move changed, one by one. They press the app as it is built, so they see the moved pieces.
