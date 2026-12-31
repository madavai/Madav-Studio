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

**For the one small step the owner decided on 31 December 2026 (decision 87): every row whose last cell says `no step yet`.** Its lines, each tried, stand under "The lines for the one small step".

| The check | What it no longer holds | The move that caused it | What makes it whole | The step that does it |
|---|---|---|---|---|
| `old-studio/tests/test_assist.py` | That the name of the assistant's secret key stands nowhere in the app's frame: the moved speaker is not looked through. | Step 37 | When the rest of the shell has moved and the check reads `packages/ground-words/src/speak.ts` too. | Step 145 |
| `old-studio/tests/test_away.py` | That a window shuts by the one shared rule: the moved grouping of a dive is not looked through for a rule of its own. | Step 38 | Line 62 also reads `packages/ground-counting/src/dive-grouping-comes-next.ts` for `dive.js`. | no step yet |
| `old-studio/tests/test_brand.py` | That a slide of a file is found by the presentation's own order and never by a shape's name: the moved names, words and colours are not looked through. | Step 32 | Line 101 also reads `packages/ground-words/src/brand-names-words-colours.ts`. | no step yet |
| `old-studio/tests/test_canvas.py` | That deleted things of the canvas stay deleted, that some rules stand once and that no sign of money is written in: the canvas's lengths and its rounding are not looked through. | Step 30 | Its reading of the canvas (lines 39, 127 and 392) also takes `guides-units.ts` and `model-rounding.ts` of `packages/ground-figures/src/`, and their made scripts `canvas-guides-units.js` and `canvas-model-rounding.js`. | no step yet |
| `old-studio/tests/test_canvas.py` | That the canvas's icons and lists are not written a second time inside a function of the table's rules: with `const` it is not seen there, for the check looks for `var`. At the top of the piece it is seen. | Step 43 | Line 43 takes `const` and `let` too. | no step yet |
| `old-studio/tests/test_canvas.py` | That the reader of a presentation has no forms, plan or icons of its own: the moved names, words and colours of the company are not looked through. | Step 32 | Line 40 also reads `packages/ground-words/src/brand-names-words-colours.ts`. | no step yet |
| `old-studio/tests/test_canvas.py` | That deleted names of the shell and the show stay deleted: the moved speaker and the show's words are not looked through. | Step 37 | When the rest of the shell and the show has moved and the check reads `speak.ts` and `present-words.ts` of `packages/ground-words/src/` too. | Step 145 |
| `old-studio/tests/test_cards.py` | That the canvas asks for no old colour of a chart (`q.c2`, `q.a2`): the canvas's lengths and rounding are not looked through. | Step 30 | Line 59 also reads `guides-units.ts` and `model-rounding.ts` of `packages/ground-figures/src/`. | no step yet |
| `old-studio/tests/test_cards.py` | That a dashboard's engine keeps no look and no docked pane of its own: ten pieces of the chart are not looked through. | Step 34, step 39 and step 40 | Lines 52 and 83 also read `packages/ground-words/src/plot-whether-less-measure.ts` and nine files of `packages/ground-counting/src/`: `beside-figures-several-measures.ts`, `dctl-does-line-pass.ts`, `dctl-press-mark.ts`, `fillmap-name-matched-country.ts`, `goal-borders-change-same.ts`, `lines-let-through-sums.ts`, `noted-period-over-whether.ts`, `tablook-totals-averages-changes.ts` and `times-period-line.ts`. | no step yet |
| `old-studio/tests/test_cells.py` | That no rule works a whole sheet out by itself: the table's rules are not looked through for it. | Step 43 | Line 125 also takes `RULES`, which the file already has. | no step yet |
| `old-studio/tests/test_cells.py` | That the grid, the profile, the picks of a formula and the table's cards hold no formula engine, no table's rule and no old limit of their own: the words that left those files are not looked through. | Step 33 and step 34 | Lines 51, 63, 111, 136 and 178 also read `gridsheet-french-spanish.ts`, `profile-findings-facts-said.ts`, `fpicks-functions-do-examples.ts` and `tcards-french-spanish-words.ts` of `packages/ground-words/src/`, each the piece of its own file. | no step yet |
| `old-studio/tests/test_core_engine.py` | That no second table says which drawer draws which kind, where it stands inside a function of a moved piece: there the made script keeps `const`, and the check looks for `var`. At the top of a piece it is seen, for the bridge writes `var` there. | Step 30, and every move since | Its lines 412 and 891, the searches that begin with `var`, take `const` and `let` too. | no step yet |
| `old-studio/tests/test_dashreads.py` | That a dashboard is made in one place: the moved speaker is not looked through. | Step 37 | When the rest of the shell has moved and the check reads `packages/ground-words/src/speak.ts` too. | Step 145 |
| `old-studio/tests/test_deckfile.py` | That the numbers of a downloaded slide's shapes are given by one rule: the show's moved words are not looked through. | Step 37 | When the rest of the show has moved and the check reads `packages/ground-words/src/present-words.ts` too. | Step 127 |
| `old-studio/tests/test_dlook.py` | That the app's frame never wears a dashboard's theme: the moved speaker is not looked through. | Step 37 | When the rest of the shell has moved and the check reads `packages/ground-words/src/speak.ts` too. | Step 145 |
| `old-studio/tests/test_doors.py` | That the company's emblem is read and rewritten, never searched as text: the moved names, words and colours are not looked through. | Step 32 | Line 52, the list of what is looked through, also names `packages/ground-words/src/brand-names-words-colours.ts`. | no step yet |
| `old-studio/tests/test_dsteps.py` | That a step strip is drawn by one rule: a second one in the canvas's lengths or rounding is not seen. | Step 30 | Line 43 also reads `guides-units.ts` and `model-rounding.ts` of `packages/ground-figures/src/`. | no step yet |
| `old-studio/tests/test_dsteps.py` | That the chart's engine draws and plays nothing of the steps: ten pieces of the chart are not looked through. | Step 34, step 39 and step 40 | Lines 43 and 61 also read `packages/ground-words/src/plot-whether-less-measure.ts` and nine files of `packages/ground-counting/src/`: `beside-figures-several-measures.ts`, `dctl-does-line-pass.ts`, `dctl-press-mark.ts`, `fillmap-name-matched-country.ts`, `goal-borders-change-same.ts`, `lines-let-through-sums.ts`, `noted-period-over-whether.ts`, `tablook-totals-averages-changes.ts` and `times-period-line.ts`, and their made scripts `widgets-plot-whether-less-measure.js` and `widgets-beside-figures-several-measures.js` of `old-studio/templates/views/lib/`. | no step yet |
| `old-studio/tests/test_eyes.py` | That the list of the eye is not made a second time in the engine: ten pieces of the chart are not looked through. | Step 34, step 39 and step 40 | Line 32 also reads `packages/ground-words/src/plot-whether-less-measure.ts` and nine files of `packages/ground-counting/src/`: `beside-figures-several-measures.ts`, `dctl-does-line-pass.ts`, `dctl-press-mark.ts`, `fillmap-name-matched-country.ts`, `goal-borders-change-same.ts`, `lines-let-through-sums.ts`, `noted-period-over-whether.ts`, `tablook-totals-averages-changes.ts` and `times-period-line.ts`. | no step yet |
| `old-studio/tests/test_eyes.py` | That the list of the eye is opened by one rule of the shell: the moved speaker is not looked through. | Step 37 | When the rest of the shell has moved and the check reads `packages/ground-words/src/speak.ts` too. | Step 145 |
| `old-studio/tests/test_filefoot.py` | That deleted words of a file's foot stay deleted: the moved speaker is not looked through. | Step 37 | When the rest of the shell has moved and the check reads `packages/ground-words/src/speak.ts` too. | Step 145 |
| `old-studio/tests/test_filefoot.py` | That deleted words of a file's foot stay deleted from the company's settings too: the moved names, words and colours are not looked through. | Step 32 | Line 70 also reads `packages/ground-words/src/brand-names-words-colours.ts`. | no step yet |
| `old-studio/tests/test_frame.py` | That the component's old window (`openPart`) stays deleted: ten pieces of the chart are not looked through. | Step 34, step 39 and step 40 | Line 81 also reads `packages/ground-words/src/plot-whether-less-measure.ts` and nine files of `packages/ground-counting/src/`: `beside-figures-several-measures.ts`, `dctl-does-line-pass.ts`, `dctl-press-mark.ts`, `fillmap-name-matched-country.ts`, `goal-borders-change-same.ts`, `lines-let-through-sums.ts`, `noted-period-over-whether.ts`, `tablook-totals-averages-changes.ts` and `times-period-line.ts`. | no step yet |
| `old-studio/tests/test_handon.py` | That nobody cuts a dashboard's tab into pages by itself: the moved speaker and the show's words are not looked through. | Step 37 | When the rest of the shell and the show has moved and the check reads `speak.ts` and `present-words.ts` of `packages/ground-words/src/` too. | Step 145 |
| `old-studio/tests/test_headdraw.py` | That a deleted row of the shell stays deleted: the moved speaker is not looked through. | Step 37 | When the rest of the shell has moved and the check reads `packages/ground-words/src/speak.ts` too. | Step 145 |
| `old-studio/tests/test_homeplan.py` | That deleted parts of the home stay deleted: the moved speaker is not looked through. | Step 37 | When the rest of the shell has moved and the check reads `packages/ground-words/src/speak.ts` too. | Step 145 |
| `old-studio/tests/test_join.py` | That what every tab holds is written in one place (`setItem(` with the key of a kept list): the moved speaker is not looked through. | Step 37 | When the rest of the shell has moved and line 28 reads `packages/ground-words/src/speak.ts` too. | Step 145 |
| `old-studio/tests/test_keptorder.py` | That the sheet's calculator is asked in two places and its two rules of a kept formula stand once: a further one inside the table's rules is not seen. | Step 43 | Line 32 also reads `packages/ground-sheet/src/cells-table-rules.ts` and `cells-cleaners.ts`, and `packages/ground-figures/src/cells-figures-dates.ts`. | no step yet |
| `old-studio/tests/test_layouts.py` | That the old ways to begin a slide stay deleted: the moved speaker is not looked through. | Step 37 | When the rest of the shell has moved and the check reads `packages/ground-words/src/speak.ts` too. | Step 145 |
| `old-studio/tests/test_menu.py` | That the old rows of themes stay deleted: the moved speaker is not looked through. | Step 37 | When the rest of the shell has moved and the check reads `packages/ground-words/src/speak.ts` too. | Step 145 |
| `old-studio/tests/test_merged.py` | That one rule says what a covered cell says: a second one inside the table's rules is not seen. | Step 43 | Line 19 also reads `packages/ground-sheet/src/cells-table-rules.ts` and `cells-cleaners.ts`, and `packages/ground-figures/src/cells-figures-dates.ts`. | no step yet |
| `old-studio/tests/test_newer.py` | That what is new in a file keeps no set of its own: one in the moved sentences is not seen. | Step 33 | Line 28 also reads `packages/ground-words/src/newer-sentences-three-languages.ts`. | no step yet |
| `old-studio/tests/test_oldnames.py` | The old short name and the first company's name in a note beside the moved lines. A word the app shows is still seen, for it reaches the made script; a note does not. | Step 30, and every move since | Line 25 lists the parts too, as `tests/test_names.py` does since step 37: `git ls-files . ../packages/*/src/*`. | no step yet |
| `old-studio/tests/test_opendeck.py` | That the old way to ask for a presentation (`PORTAL.brand.deck`) stays deleted: the moved names, words and colours are not looked through. | Step 32 | Line 35 also reads `packages/ground-words/src/brand-names-words-colours.ts`. | no step yet |
| `old-studio/tests/test_optrows.py` | That a chart's old rows of options stay deleted: ten pieces of the chart are not looked through. | Step 34, step 39 and step 40 | Line 36 also reads `packages/ground-words/src/plot-whether-less-measure.ts` and nine files of `packages/ground-counting/src/`: `beside-figures-several-measures.ts`, `dctl-does-line-pass.ts`, `dctl-press-mark.ts`, `fillmap-name-matched-country.ts`, `goal-borders-change-same.ts`, `lines-let-through-sums.ts`, `noted-period-over-whether.ts`, `tablook-totals-averages-changes.ts` and `times-period-line.ts`. | no step yet |
| `old-studio/tests/test_placed.py` | That no drawing puts the unseen mark into a word, which would leave the app with a figure: one piece of the chart is not looked through. | Step 34 | Line 16, the list of what is looked through, also names `packages/ground-words/src/plot-whether-less-measure.ts`. | no step yet |
| `old-studio/tests/test_portal.py` | That nothing opens a new tab of the browser: the moved speaker is not looked through. | Step 37 | When the rest of the shell has moved and the check reads `packages/ground-words/src/speak.ts` too. | Step 145 |
| `old-studio/tests/test_presenting.py` | That the show moves by the one rule of touch, and keeps no rest and no spotlight of its own: the show's moved words are not looked through. | Step 37 | When the rest of the show has moved and the check reads `packages/ground-words/src/present-words.ts` too. | Step 127 |
| `old-studio/tests/test_rails.py` | That the chart's engine makes no rail of its own: ten pieces of the chart are not looked through. | Step 34, step 39 and step 40 | Line 101 also reads `packages/ground-words/src/plot-whether-less-measure.ts` and nine files of `packages/ground-counting/src/`: `beside-figures-several-measures.ts`, `dctl-does-line-pass.ts`, `dctl-press-mark.ts`, `fillmap-name-matched-country.ts`, `goal-borders-change-same.ts`, `lines-let-through-sums.ts`, `noted-period-over-whether.ts`, `tablook-totals-averages-changes.ts` and `times-period-line.ts`. | no step yet |
| `old-studio/tests/test_sheetface.py` | That the sheet's own file holds no second of seven rules: its moved words are not looked through. | Step 33 | Line 67 also reads `packages/ground-words/src/gridsheet-french-spanish.ts`. | no step yet |
| `old-studio/tests/test_shrink.py` | That every script of the page can be made short: a made script is let through and stays long. Read and measured, no fault laid in. | Step 30, and every move since | When the page builder that shortens is written again, or it follows a made script. | Step 165 |
| `old-studio/tests/test_slice.py` | That four cut pieces are on the list of what may never go into a downloaded file: taken off that list, nobody would notice. | Step 34 and step 37 | Line 47 also names `register-json-sentence-patterns-names.js`, `views/lib/kpihost-words.js`, `shell-speak-rules.js` and `present-words-french-spanish.js`. | no step yet |
| `old-studio/tests/test_slice.py` | That an older way to finish a chart stays deleted: ten pieces of the chart are not looked through. | Step 34, step 39 and step 40 | Line 78 also reads `packages/ground-words/src/plot-whether-less-measure.ts` and nine files of `packages/ground-counting/src/`: `beside-figures-several-measures.ts`, `dctl-does-line-pass.ts`, `dctl-press-mark.ts`, `fillmap-name-matched-country.ts`, `goal-borders-change-same.ts`, `lines-let-through-sums.ts`, `noted-period-over-whether.ts`, `tablook-totals-averages-changes.ts` and `times-period-line.ts`. | no step yet |
| `old-studio/tests/test_slice.py` | That the show has no second rule for how a dashboard is laid: the show's moved words are not looked through. | Step 37 | When the rest of the show has moved and the check reads `packages/ground-words/src/present-words.ts` too. | Step 127 |
| `old-studio/tests/test_sourceout.py` | That what leaves a data source is written by the one writer and asks for no filter by itself: its moved words are not looked through. | Step 34 | Lines 23 and 31 also read `sourceout-sentences-french-spanish.ts` and `sourcepaper-sentences-french-spanish.ts` of `packages/ground-words/src/`. | no step yet |
| `old-studio/tests/test_srctabs.py` | That one rule says what stands beside a file's tab: a second one in the moved rules of a data source is not seen. | Step 39 | Line 60 also reads `packages/ground-counting/src/sources-columns-changes-headings.ts`. | no step yet |
| `old-studio/tests/test_tables.py` | That one rule draws a chart from a table: a second one in the canvas's lengths or rounding is not seen. | Step 30 | Line 65 also reads `guides-units.ts` and `model-rounding.ts` of `packages/ground-figures/src/`. | no step yet |
| `old-studio/tests/test_tables.py` | That the chart's engine has no second rule of a drawn table: ten pieces of the chart are not looked through. | Step 34, step 39 and step 40 | Lines 26 and 55 also read `packages/ground-words/src/plot-whether-less-measure.ts` and nine files of `packages/ground-counting/src/`: `beside-figures-several-measures.ts`, `dctl-does-line-pass.ts`, `dctl-press-mark.ts`, `fillmap-name-matched-country.ts`, `goal-borders-change-same.ts`, `lines-let-through-sums.ts`, `noted-period-over-whether.ts`, `tablook-totals-averages-changes.ts` and `times-period-line.ts`, and their made scripts `widgets-plot-whether-less-measure.js` and `widgets-beside-figures-several-measures.js` of `old-studio/templates/views/lib/`. | no step yet |
| `old-studio/tests/test_tabs.py` | That a new tab of a dashboard is never held aside (`LIVE.newtab`): ten pieces of the chart are not looked through. | Step 34, step 39 and step 40 | Line 29 also reads `packages/ground-words/src/plot-whether-less-measure.ts` and nine files of `packages/ground-counting/src/`: `beside-figures-several-measures.ts`, `dctl-does-line-pass.ts`, `dctl-press-mark.ts`, `fillmap-name-matched-country.ts`, `goal-borders-change-same.ts`, `lines-let-through-sums.ts`, `noted-period-over-whether.ts`, `tablook-totals-averages-changes.ts` and `times-period-line.ts`. | no step yet |
| `old-studio/tests/test_theme.py` | That ten deleted rules of an older theme stay deleted: the moved names, words and colours are not looked through. | Step 32 | Line 190 also reads `packages/ground-words/src/brand-names-words-colours.ts`. | no step yet |
| `old-studio/tests/test_ticks.py` | That the old lists of values to tick stay deleted: ten pieces of the chart are not looked through. | Step 34, step 39 and step 40 | Line 26 also reads `packages/ground-words/src/plot-whether-less-measure.ts` and nine files of `packages/ground-counting/src/`: `beside-figures-several-measures.ts`, `dctl-does-line-pass.ts`, `dctl-press-mark.ts`, `fillmap-name-matched-country.ts`, `goal-borders-change-same.ts`, `lines-let-through-sums.ts`, `noted-period-over-whether.ts`, `tablook-totals-averages-changes.ts` and `times-period-line.ts`. | no step yet |
| `old-studio/tests/test_twice.py` | That a sheet asks the reader's one word for a total, and that one rule says what adds up: a second one inside the table's rules is not seen. | Step 43 | Line 28 also reads `packages/ground-sheet/src/cells-table-rules.ts` and `cells-cleaners.ts`, and `packages/ground-figures/src/cells-figures-dates.ts`. | no step yet |
| `old-studio/tools/check-datarules.mjs` | That a data rule keeps no list of empty names and no order of its own: one in the moved words is not seen. | Step 32 | Line 17 also reads `packages/ground-words/src/datarules-check-result-said.ts` into `code`. | no step yet |
| `old-studio/tools/check-exact.mjs` | That the chart's host rounds no figure by a rule of its own: its moved words are not looked through. | Step 34 | Line 70 also reads `packages/ground-words/src/kpihost-words.ts` into `host`. | no step yet |
| `old-studio/tools/check-figures.mjs` | That the chart's host counts no average by itself: its moved words are not looked through. | Step 34 | Line 43 also reads `packages/ground-words/src/kpihost-words.ts` where it looks for `a[1]++`. | no step yet |
| `old-studio/tools/check-filters.mjs` | That the rules of a filter do not ask for the chart's host (`kpiHost`): the moved words of a filter are not looked through. | Step 32 | Line 9 also reads `packages/ground-words/src/filters-filter-said-words.ts`. | no step yet |
| `old-studio/tools/check-grid.mjs` | That a sheet's rows are drawn by one rule: a second one in the sheet's moved words is not counted. | Step 33 | Line 168 also counts `function rowsOf(` in `packages/ground-words/src/gridsheet-french-spanish.ts`. | no step yet |
| `old-studio/tools/check-history.mjs` | That three old ways of a dashboard's Undo stay deleted (`fxLast`, `state.hist`, and a step kept as one whole text, `backTo(JSON.parse(`): ten pieces of the chart are not looked through. | Step 34, step 39 and step 40 | Lines 76 and 112 also read `packages/ground-words/src/plot-whether-less-measure.ts` and nine files of `packages/ground-counting/src/`: `beside-figures-several-measures.ts`, `dctl-does-line-pass.ts`, `dctl-press-mark.ts`, `fillmap-name-matched-country.ts`, `goal-borders-change-same.ts`, `lines-let-through-sums.ts`, `noted-period-over-whether.ts`, `tablook-totals-averages-changes.ts` and `times-period-line.ts`. | no step yet |
| `old-studio/tools/check-judge.mjs` | That a business rule compares names by the one shared rule: one of its own in the moved sentence is not seen. | Step 33 | Line 18 also reads `packages/ground-words/src/judge-rule-sentence-read.ts` into `code`. | no step yet |
| `old-studio/tools/check-judge.mjs` | That no part of the shell asks for the business rules, which are not offered yet: the moved speaker is not looked through. | Step 37 | When the rest of the shell has moved and the check reads `packages/ground-words/src/speak.ts` too. | Step 145 |
| `old-studio/tools/check-masters.mjs` | That matching names asks the profile what is empty, and never reads a data source's rows itself: a list of its own in the moved sentences is not seen. | Step 33 | Line 16 also reads `packages/ground-words/src/masters-sentences-three-languages.ts` into `code`. | no step yet |
| `old-studio/tools/check-newer.mjs` | That what is new in a file is told by the shared rules: a rounding, a share or a set of its own in the moved sentences is not seen. | Step 33 | Line 14 also reads `packages/ground-words/src/newer-sentences-three-languages.ts` into `code`. | no step yet |
| `old-studio/tools/check-panel.mjs` | That what helps over a table's cards makes no field of its own to find a setting: its moved sentences are not looked through. | Step 34 | Line 182 also reads `packages/ground-words/src/tguide-sentences-search-words.ts` where it looks for `h("input"`. | no step yet |
| `old-studio/tools/check-panel.mjs` | That a table's cards hold two typed figures (`big: "typed"`) and no more: a further one in their moved words is not counted. | Step 34 | Line 121 also counts in `packages/ground-words/src/tcards-french-spanish-words.ts`. | no step yet |
| `old-studio/tools/check-parts.mjs` | That the app's own download writes its rows without a number: the moved words of the chart's host are not looked through. | Step 34 | Line 143 also reads `packages/ground-words/src/kpihost-words.ts` where it looks for `<row r=`. | no step yet |
| `old-studio/tools/check-sources.mjs` | That a data source's places are walked by one walk: a second walk in the moved rules is not counted. | Step 39 | Line 651 also reads `packages/ground-counting/src/sources-columns-changes-headings.ts` into `src9`. | no step yet |
| `old-studio/tests/test_canvas.py` | That the editing screen writes no colour, no sign of money, no unit, no style of a table and no second rule of a table's figures or of the lines that things meet: the moved words of a table's formula are not looked through. | Step 44 | Where lines 95, 155, 369, 431 and 468 read `editor.js`, they also read `editor-tabletools-formula-typed-said.js`. | no step yet |
| `old-studio/tests/test_cards.py` | That a thing's cards, its brush and its rows of look are made in one place on the editing screen: the moved words of a table's formula are not looked through. | Step 44 | Line 28 also reads `editor-tabletools-formula-typed-said.js`. | no step yet |
| `old-studio/tests/test_dlook.py` | That a table's file on the editing screen never names the rule of a dashboard's look: the moved words of a table's formula are not looked through. | Step 44 | Line 47 also looks at `editor-tabletools-formula-typed-said.js`. | no step yet |
| `old-studio/tests/test_dsteps.py` | That the steps are written once on the editing screen: a second writing in the moved words of a table's formula is not seen. | Step 44 | Line 61 also reads `editor-tabletools-formula-typed-said.js`. | no step yet |
| `old-studio/tests/test_frame.py` | That the old names of the deleted frame stay deleted from the editing screen: the moved words of a table's formula are not looked through. | Step 44 | Its list of texts (`sources`) also takes `editor-tabletools-formula-typed-said.js`. | no step yet |
| `old-studio/tests/test_icons.py` | That the editing screen keeps no list of icons of its own: the moved words of a table's formula are not looked through. | Step 44 | Line 86 also looks at `editor-tabletools-formula-typed-said.js`. | no step yet |
| `old-studio/tests/test_menu.py` | That the old rows of themes stay deleted from the editing screen: the moved words of a table's formula are not looked through. | Step 44 | Line 69 also reads `editor-tabletools-formula-typed-said.js`, into `ed` and into `whole`. | no step yet |
| `old-studio/tests/test_motion.py` | That the card Motion and the card of a click are made once: a second one in the moved words of a table's formula is not counted. | Step 44 | Line 91 also reads `editor-tabletools-formula-typed-said.js`. | no step yet |
| `old-studio/tests/test_optrows.py` | That a chart's old rows of options stay deleted from the editing screen: the moved words of a table's formula are not looked through. | Step 44 | Line 36 also reads `editor-tabletools-formula-typed-said.js`. | no step yet |
| `old-studio/tests/test_tables.py` | That one rule draws and lays a table on a slide and on a dashboard: a second one in the moved words of a table's formula is not seen. | Step 44 | Lines 29 and 44 also read `editor-tabletools-formula-typed-said.js`. | no step yet |
| `old-studio/tests/test_ticks.py` | That the old lists of values to tick stay deleted from the editing screen: the moved words of a table's formula are not looked through. | Step 44 | Line 26 also reads `editor-tabletools-formula-typed-said.js`. | no step yet |

Where a check looks for `var`, a `=`, a word between quotes, `new Set()`, an index (`a[1]`) or a function with the names it is given, it reads the made script of the piece beside the part's file: a `.ts` writes types, `const`, `!` and single quotes.
The step of a row of the shell or the show follows the decision of the reviewer of step 37 (31 December 2026): whole when the rest has moved. No step says it yet: who builds step 127 or step 145 looks here.

## The lines for the one small step

40 checks, 68 places, as they stand on `main` at `9ba9b29`. Every path stands in `old-studio/`. In the line named, the words after `-` become the words after `+`; nothing else changes. This part goes with its rows.
Tried on 31 December 2026 by step 309, through the bridge and with the page built: with the fault laid in, the check as it is stays green, and with its new line it is red; with the new lines and no fault it is green, with `main`'s count.
No line of a check is changed before the reviewer of step 309 has decided it. Which lines are written otherwise than they were tried in step 306, and why, stands in the pull request of step 309.
Not here: `test_twice.py`, `test_merged.py`, `test_keptorder.py`, line 125 of `test_cells.py` and line 43 of `test_canvas.py`. The third cut of step 43 brings their lines.

```diff
tools/check-datarules.mjs:17
- code = SRC.replace
+ code = (SRC + read("..", "packages", "ground-words", "src", "datarules-check-result-said.ts")).replace

tools/check-exact.mjs:70
- "kpihost.js")
+ "kpihost.js") + read("..", "packages", "ground-words", "src", "kpihost-words.ts") + read("templates", "views", "lib", "kpihost-words.js")

tools/check-figures.mjs:43
- !/a\[1\]\+\+/.test(kh)
+ !/a\[1\]\+\+/.test(kh + read("..", "packages", "ground-words", "src", "kpihost-words.ts") + read("templates", "views", "lib", "kpihost-words.js"))

tools/check-filters.mjs:9
- read("filters.js")
+ (read("filters.js") + read("../../packages/ground-words/src/filters-filter-said-words.ts"))

tools/check-grid.mjs:168
- (SRC + SHEET).split("function rowsOf(")
+ (SRC + SHEET + read("..", "packages", "ground-words", "src", "gridsheet-french-spanish.ts")).split("function rowsOf(")

tools/check-history.mjs:76
- script("views/lib/widgets.js")
+ script("views/lib/widgets.js") + script("../../packages/ground-words/src/plot-whether-less-measure.ts") + ["beside-figures-several-measures", "dctl-does-line-pass", "dctl-press-mark", "fillmap-name-matched-country", "goal-borders-change-same", "lines-let-through-sums", "noted-period-over-whether", "tablook-totals-averages-changes", "times-period-line"].map((f) => script("../../packages/ground-counting/src/" + f + ".ts")).join("")
tools/check-history.mjs:112
- script("views/lib/widgets.js")
+ script("views/lib/widgets.js") + script("../../packages/ground-words/src/plot-whether-less-measure.ts") + ["beside-figures-several-measures", "dctl-does-line-pass", "dctl-press-mark", "fillmap-name-matched-country", "goal-borders-change-same", "lines-let-through-sums", "noted-period-over-whether", "tablook-totals-averages-changes", "times-period-line"].map((f) => script("../../packages/ground-counting/src/" + f + ".ts")).join("")

tools/check-judge.mjs:18
- code = SRC.replace
+ code = (SRC + read("..", "packages", "ground-words", "src", "judge-rule-sentence-read.ts")).replace

tools/check-masters.mjs:16
- code = SRC.replace
+ code = (SRC + read("..", "packages", "ground-words", "src", "masters-sentences-three-languages.ts") + read("templates", "masters-sentences-three-languages.js")).replace

tools/check-newer.mjs:14
- code = SRC.replace
+ code = (SRC + read("..", "packages", "ground-words", "src", "newer-sentences-three-languages.ts") + read("templates", "newer-sentences-three-languages.js")).replace

tools/check-panel.mjs:121
- T(...f.split("/")).split(k)
+ (T(...f.split("/")) + (f === "tcards.js" ? T("..", "..", "packages", "ground-words", "src", "tcards-french-spanish-words.ts") + T("tcards-french-spanish-words.js") : "")).split(k)
tools/check-panel.mjs:182
- !/h\("input"/.test(T("tguide.js"))
+ !/h\("input"/.test(T("tguide.js") + T("..", "..", "packages", "ground-words", "src", "tguide-sentences-search-words.ts") + T("tguide-sentences-search-words.js"))

tools/check-parts.mjs:143
- !/<row r=/.test(kh)
+ !/<row r=/.test(kh + fs.readFileSync(path.join(ROOT, "..", "packages", "ground-words", "src", "kpihost-words.ts"), "utf8"))

tools/check-sources.mjs:651
- "sources-workbook-formulas.ts"), "utf8");
+ "sources-workbook-formulas.ts"), "utf8") + fs.readFileSync(path.join(ROOT, "templates", "sources-columns-changes-headings.js"), "utf8");

tests/test_away.py:62
- read("templates", *p.split("/"))
+ read("templates", *p.split("/")) + (read("..", "packages", "ground-counting", "src", "dive-grouping-comes-next.ts") if p == "dive.js" else "")

tests/test_brand.py:101
- "brand.js"), encoding="utf-8").read()
+ "brand.js"), encoding="utf-8").read() + io.open(os.path.join(ROOT, "..", "packages", "ground-words", "src", "brand-names-words-colours.ts"), encoding="utf-8").read() + io.open(os.path.join(ROOT, "templates", "brand-names-words-colours.js"), encoding="utf-8").read()

tests/test_canvas.py:39
- parts.read("canvas.js")
+ parts.read("canvas.js") + parts.read("../../packages/ground-figures/src/guides-units.ts") + parts.read("../../packages/ground-figures/src/model-rounding.ts") + parts.read("canvas-guides-units.js") + parts.read("canvas-model-rounding.js")
tests/test_canvas.py:40
- (TEMPLATES / "brand.js").read_text(encoding="utf-8")
+ (TEMPLATES / "brand.js").read_text(encoding="utf-8") + (ROOT.parent / "packages" / "ground-words" / "src" / "brand-names-words-colours.ts").read_text(encoding="utf-8")
tests/test_canvas.py:96
- parts.read(f)
+ parts.read(f) + (parts.read("editor-tabletools-formula-typed-said.js") if f == "editor.js" else "")
tests/test_canvas.py:127
- parts.read("canvas.js")
+ parts.read("canvas.js") + parts.read("../../packages/ground-figures/src/guides-units.ts") + parts.read("../../packages/ground-figures/src/model-rounding.ts") + parts.read("canvas-guides-units.js") + parts.read("canvas-model-rounding.js")
tests/test_canvas.py:155
- parts.read("editor.js")
+ parts.read("editor.js") + parts.read("editor-tabletools-formula-typed-said.js")
tests/test_canvas.py:369
- parts.read("editor.js")
+ parts.read("editor.js") + parts.read("editor-tabletools-formula-typed-said.js")
tests/test_canvas.py:392
- parts.read("canvas.js")
+ parts.read("canvas.js") + parts.read("../../packages/ground-figures/src/guides-units.ts") + parts.read("../../packages/ground-figures/src/model-rounding.ts") + parts.read("canvas-guides-units.js") + parts.read("canvas-model-rounding.js")
tests/test_canvas.py:431
- parts.read("editor.js")
+ parts.read("editor.js") + parts.read("editor-tabletools-formula-typed-said.js")
tests/test_canvas.py:468
- parts.read("editor.js")
+ parts.read("editor.js") + parts.read("editor-tabletools-formula-typed-said.js")

tests/test_cards.py:28
- parts.read("editor.js")
+ parts.read("editor.js") + parts.read("editor-tabletools-formula-typed-said.js")
tests/test_cards.py:52
- parts.read("views/lib/widgets.js")
+ parts.read("views/lib/widgets.js") + parts.read("../../packages/ground-words/src/plot-whether-less-measure.ts") + "".join(parts.read("../../packages/ground-counting/src/" + f + ".ts") for f in ("beside-figures-several-measures", "dctl-does-line-pass", "dctl-press-mark", "fillmap-name-matched-country", "goal-borders-change-same", "lines-let-through-sums", "noted-period-over-whether", "tablook-totals-averages-changes", "times-period-line"))
tests/test_cards.py:59
- parts.read("cells-table-rules.js")
+ parts.read("cells-table-rules.js") + parts.read("../../packages/ground-figures/src/guides-units.ts") + parts.read("../../packages/ground-figures/src/model-rounding.ts")
tests/test_cards.py:83
- parts.read("views/lib/widgets.js")
+ parts.read("views/lib/widgets.js") + parts.read("../../packages/ground-words/src/plot-whether-less-measure.ts") + "".join(parts.read("../../packages/ground-counting/src/" + f + ".ts") for f in ("beside-figures-several-measures", "dctl-does-line-pass", "dctl-press-mark", "fillmap-name-matched-country", "goal-borders-change-same", "lines-let-through-sums", "noted-period-over-whether", "tablook-totals-averages-changes", "times-period-line"))

tests/test_cells.py:51
- "templates/profile.js")
+ "templates/profile.js", "../packages/ground-words/src/gridsheet-french-spanish.ts", "../packages/ground-words/src/profile-findings-facts-said.ts", "templates/gridsheet-french-spanish.js", "templates/profile-findings-facts-said.js")
tests/test_cells.py:63
- "templates/gridsheet.js")
+ "templates/gridsheet.js", "../packages/ground-words/src/gridsheet-french-spanish.ts", "templates/gridsheet-french-spanish.js")
tests/test_cells.py:111
- "templates/gridsheet.js", 
+ "templates/gridsheet.js", "../packages/ground-words/src/gridsheet-french-spanish.ts", 
tests/test_cells.py:136
- code(read("templates", "fpicks.js"))
+ code(read("templates", "fpicks.js") + read("..", "packages", "ground-words", "src", "fpicks-functions-do-examples.ts") + read("templates", "fpicks-functions-do-examples.js"))
tests/test_cells.py:178
- code(read("templates", "tcards.js"))
+ code(read("templates", "tcards.js") + read("..", "packages", "ground-words", "src", "tcards-french-spanish-words.ts"))

tests/test_core_engine.py:412
- \bvar KINDS
+ \b(?:var|let|const) KINDS
tests/test_core_engine.py:891
- \bvar DRAW
+ \b(?:var|let|const) DRAW

tests/test_dlook.py:45
- parts.names("editor.js")
+ parts.names("editor.js") + ["../editor-tabletools-formula-typed-said.js"]

tests/test_doors.py:52
- ("templates", "brand.js"))
+ ("templates", "brand.js"), ("..", "packages", "ground-words", "src", "brand-names-words-colours.ts"))

tests/test_dsteps.py:43
- parts.read("views/lib/widgets.js")
+ parts.read("views/lib/widgets.js") + parts.read("../../packages/ground-words/src/plot-whether-less-measure.ts") + parts.read("views/lib/widgets-plot-whether-less-measure.js") + "".join(parts.read("../../packages/ground-counting/src/" + f + ".ts") + parts.read("views/lib/widgets-" + f + ".js") for f in ("beside-figures-several-measures", "dctl-does-line-pass", "dctl-press-mark", "fillmap-name-matched-country", "goal-borders-change-same", "lines-let-through-sums", "noted-period-over-whether", "tablook-totals-averages-changes", "times-period-line"))
tests/test_dsteps.py:43
- parts.read("cells-table-rules.js")
+ parts.read("cells-table-rules.js") + parts.read("../../packages/ground-figures/src/guides-units.ts") + parts.read("../../packages/ground-figures/src/model-rounding.ts")
tests/test_dsteps.py:61
- parts.read("views/lib/widgets.js"), parts.read("editor.js")
+ parts.read("views/lib/widgets.js") + parts.read("../../packages/ground-words/src/plot-whether-less-measure.ts") + parts.read("views/lib/widgets-plot-whether-less-measure.js") + "".join(parts.read("../../packages/ground-counting/src/" + f + ".ts") + parts.read("views/lib/widgets-" + f + ".js") for f in ("beside-figures-several-measures", "dctl-does-line-pass", "dctl-press-mark", "fillmap-name-matched-country", "goal-borders-change-same", "lines-let-through-sums", "noted-period-over-whether", "tablook-totals-averages-changes", "times-period-line")), parts.read("editor.js") + parts.read("editor-tabletools-formula-typed-said.js")

tests/test_eyes.py:32
- parts.read("views/lib/widgets.js")
+ parts.read("views/lib/widgets.js") + parts.read("../../packages/ground-words/src/plot-whether-less-measure.ts") + parts.read("views/lib/widgets-plot-whether-less-measure.js") + "".join(parts.read("../../packages/ground-counting/src/" + f + ".ts") + parts.read("views/lib/widgets-" + f + ".js") for f in ("beside-figures-several-measures", "dctl-does-line-pass", "dctl-press-mark", "fillmap-name-matched-country", "goal-borders-change-same", "lines-let-through-sums", "noted-period-over-whether", "tablook-totals-averages-changes", "times-period-line"))

tests/test_filefoot.py:70
- ("brand.js", read("templates", "brand.js"))
+ ("brand.js", read("templates", "brand.js") + read("..", "packages", "ground-words", "src", "brand-names-words-colours.ts"))

tests/test_frame.py:81
- "editor.js")}
+ "editor.js")}; texts["views/lib/widgets.js"] += parts.read("../../packages/ground-words/src/plot-whether-less-measure.ts") + "".join(parts.read("../../packages/ground-counting/src/" + f + ".ts") for f in ("beside-figures-several-measures", "dctl-does-line-pass", "dctl-press-mark", "fillmap-name-matched-country", "goal-borders-change-same", "lines-let-through-sums", "noted-period-over-whether", "tablook-totals-averages-changes", "times-period-line"))

tests/test_icons.py:83
- parts.read(f)
+ parts.read(f) + (parts.read("editor-tabletools-formula-typed-said.js") if f == "editor.js" else "")

tests/test_menu.py:69
- + parts.read("editor.js")
+ + parts.read("editor.js") + parts.read("editor-tabletools-formula-typed-said.js")

tests/test_motion.py:91
- if f.endswith(".js"))
+ if f.endswith(".js")) + read("templates", "editor-tabletools-formula-typed-said.js")

tests/test_newer.py:28
- read("templates", "newer.js").splitlines()
+ (read("templates", "newer.js") + read("..", "packages", "ground-words", "src", "newer-sentences-three-languages.ts") + read("templates", "newer-sentences-three-languages.js")).splitlines()

tests/test_oldnames.py:25
- "ls-files"]
+ "ls-files", ".", "../packages/*/src/*"]

tests/test_opendeck.py:35
- read("templates", "brand.js")
+ read("templates", "brand.js") + read("..", "packages", "ground-words", "src", "brand-names-words-colours.ts")

tests/test_optrows.py:36
- "views/lib/widgets.js", 
+ "views/lib/widgets.js", "../../packages/ground-words/src/plot-whether-less-measure.ts", "../../packages/ground-counting/src/beside-figures-several-measures.ts", "../../packages/ground-counting/src/dctl-does-line-pass.ts", "../../packages/ground-counting/src/dctl-press-mark.ts", "../../packages/ground-counting/src/fillmap-name-matched-country.ts", "../../packages/ground-counting/src/goal-borders-change-same.ts", "../../packages/ground-counting/src/lines-let-through-sums.ts", "../../packages/ground-counting/src/noted-period-over-whether.ts", "../../packages/ground-counting/src/tablook-totals-averages-changes.ts", "../../packages/ground-counting/src/times-period-line.ts", 
tests/test_optrows.py:36
- "editor.js", 
+ "editor.js", "editor-tabletools-formula-typed-said.js", 

tests/test_placed.py:16
- DRAWS = ["templates/viewer.js"]
+ DRAWS = ["templates/viewer.js", "../packages/ground-words/src/plot-whether-less-measure.ts"]

tests/test_rails.py:101
- parts.read("views/lib/widgets.js")
+ parts.read("views/lib/widgets.js") + parts.read("../../packages/ground-words/src/plot-whether-less-measure.ts") + "".join(parts.read("../../packages/ground-counting/src/" + f + ".ts") for f in ("beside-figures-several-measures", "dctl-does-line-pass", "dctl-press-mark", "fillmap-name-matched-country", "goal-borders-change-same", "lines-let-through-sums", "noted-period-over-whether", "tablook-totals-averages-changes", "times-period-line"))

tests/test_sheetface.py:67
- sheet, "a second
+ sheet + text("..", "packages", "ground-words", "src", "gridsheet-french-spanish.ts"), "a second

tests/test_slice.py:47
- "register-descriptions.js", 
+ "register-descriptions.js", "register-json-sentence-patterns-names.js", "views/lib/kpihost-words.js", "shell-speak-rules.js", "present-words-french-spanish.js", 
tests/test_slice.py:78
- widgets, "the finished
+ widgets + parts.read("../../packages/ground-words/src/plot-whether-less-measure.ts") + "".join(parts.read("../../packages/ground-counting/src/" + f + ".ts") for f in ("beside-figures-several-measures", "dctl-does-line-pass", "dctl-press-mark", "fillmap-name-matched-country", "goal-borders-change-same", "lines-let-through-sums", "noted-period-over-whether", "tablook-totals-averages-changes", "times-period-line")), "the finished

tests/test_sourceout.py:23
- name, out)
+ name, out + read("..", "..", "packages", "ground-words", "src", "sourceout-sentences-french-spanish.ts"))
tests/test_sourceout.py:31
- read("sourcepaper.js"), r
+ read("sourcepaper.js") + "".join(read("..", "..", "packages", "ground-words", "src", f) for f in ("sourceout-sentences-french-spanish.ts", "sourcepaper-sentences-french-spanish.ts")) + read("sourceout-sentences-french-spanish.js") + read("sourcepaper-sentences-french-spanish.js"), r

tests/test_tables.py:26
- parts.read("views/lib/widgets.js")
+ parts.read("views/lib/widgets.js") + parts.read("../../packages/ground-words/src/plot-whether-less-measure.ts") + parts.read("views/lib/widgets-plot-whether-less-measure.js") + "".join(parts.read("../../packages/ground-counting/src/" + f + ".ts") + parts.read("views/lib/widgets-" + f + ".js") for f in ("beside-figures-several-measures", "dctl-does-line-pass", "dctl-press-mark", "fillmap-name-matched-country", "goal-borders-change-same", "lines-let-through-sums", "noted-period-over-whether", "tablook-totals-averages-changes", "times-period-line"))
tests/test_tables.py:29
- parts.read("editor.js")
+ parts.read("editor.js") + parts.read("editor-tabletools-formula-typed-said.js")
tests/test_tables.py:44
- parts.read("editor.js")
+ parts.read("editor.js") + parts.read("editor-tabletools-formula-typed-said.js") + parts.read("../../packages/ground-formulas/src/tabletools-formula-typed-said.ts")
tests/test_tables.py:55
- parts.read("views/lib/widgets.js")
+ parts.read("views/lib/widgets.js") + parts.read("../../packages/ground-words/src/plot-whether-less-measure.ts") + parts.read("views/lib/widgets-plot-whether-less-measure.js") + "".join(parts.read("../../packages/ground-counting/src/" + f + ".ts") + parts.read("views/lib/widgets-" + f + ".js") for f in ("beside-figures-several-measures", "dctl-does-line-pass", "dctl-press-mark", "fillmap-name-matched-country", "goal-borders-change-same", "lines-let-through-sums", "noted-period-over-whether", "tablook-totals-averages-changes", "times-period-line"))
tests/test_tables.py:65
- parts.read("cells-table-rules.js")
+ parts.read("cells-table-rules.js") + parts.read("../../packages/ground-figures/src/guides-units.ts") + parts.read("../../packages/ground-figures/src/model-rounding.ts")

tests/test_tabs.py:29
- eng, "a new
+ eng + parts.read("../../packages/ground-words/src/plot-whether-less-measure.ts") + parts.read("views/lib/widgets-plot-whether-less-measure.js") + "".join(parts.read("../../packages/ground-counting/src/" + f + ".ts") + parts.read("views/lib/widgets-" + f + ".js") for f in ("beside-figures-several-measures", "dctl-does-line-pass", "dctl-press-mark", "fillmap-name-matched-country", "goal-borders-change-same", "lines-let-through-sums", "noted-period-over-whether", "tablook-totals-averages-changes", "times-period-line")), "a new

tests/test_theme.py:190
- (ROOT / "templates" / "brand.js").read_text(encoding="utf-8")
+ (ROOT / "templates" / "brand.js").read_text(encoding="utf-8") + (ROOT.parent / "packages" / "ground-words" / "src" / "brand-names-words-colours.ts").read_text(encoding="utf-8")

tests/test_ticks.py:26
- "views/lib/widgets.js", 
+ "views/lib/widgets.js", "../../packages/ground-words/src/plot-whether-less-measure.ts", "../../packages/ground-counting/src/beside-figures-several-measures.ts", "../../packages/ground-counting/src/dctl-does-line-pass.ts", "../../packages/ground-counting/src/dctl-press-mark.ts", "../../packages/ground-counting/src/fillmap-name-matched-country.ts", "../../packages/ground-counting/src/goal-borders-change-same.ts", "../../packages/ground-counting/src/lines-let-through-sums.ts", "../../packages/ground-counting/src/noted-period-over-whether.ts", "../../packages/ground-counting/src/tablook-totals-averages-changes.ts", "../../packages/ground-counting/src/times-period-line.ts", 
tests/test_ticks.py:26
- "editor.js", 
+ "editor.js", "editor-tabletools-formula-typed-said.js", 
```

## Held by another check now

These old checks look at less too, and the fault is seen elsewhere. They are not counted.

| The check | What it no longer sees | Step | What sees it now |
|---|---|---|---|
| `check-board.mjs`, `check-datarules.mjs`, `check-fhow.mjs`, `check-figs.mjs`, `check-filters.mjs`, `check-handle.mjs`, `check-judge.mjs`, `check-masters.mjs`, `check-newer.mjs`, `check-pivot.mjs`, `check-profile.mjs` | That the piece asks for no page, no store, no clock and no chance: they read the old file alone (the word `kpiHost` of `check-filters.mjs` stands on the list) | 32 and 33 | `packages/ground-words/test/values-alone.test.ts` |
| `test_cells.py`, lines 136, 227 and 287 | That the picks of a formula ask for no store, that the sheet asks late for its neighbours, and that the table's rules stand once | 33 and 43 | The same test of the words, `packages/ground-sheet/test/cells-table-rules.test.ts` (no page, no shared name), and `test_core_engine.py` |
| `check-history.mjs`, `test_cards.py`, `test_menu.py`, `test_optrows.py` line 39 | A second stack of Undo, a second rule of a look (`boxStyle`, `lookRead`, `lookWrite`), a second list of themes (`thDrop`), a list of a chart's forms of its own (`wg-fpop`) | 30, 34, 37 and 39 | `test_core_engine.py`, which reads the made scripts |
| `test_frame.py`, its old names (`portal.studio` and the others) | That they stay deleted from the moved pieces | 34, 37 and 39 | The same file's check of the built page |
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
| `check-exact.mjs` | 31 | planted: for the lines of step 31; for step 34 it stands on the list |
| `test_names.py` | 37 | planted: it reads every file of `packages/*/src/` |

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
