Step 60: The cleaners: move 3 of 4

- Build: the move. Its status file: `docs/status.md`.
- Coordinator: `session_01R7sWUKw66hDGnuRizbE6cY` (the seventh). You report there, and ask there.
- Branch: `claude/step-60-the-cleaners-move-3-of-4`, your ONLY branch. Pull request: "Step 60: The cleaners: move 3 of 4", with its rows in brackets if the step comes in parts: "(row 1)".
  A lock holds a session to one branch, and refuses every commit once a pull request of that branch is merged (`tools/one-step.mjs`).
  If the step comes in two pull requests (below), you build the first alone. A NEW worker builds the second on the same name ending in `-2`, and reads this brief and the notes before it.
- Your start names the step as "step 60", this branch, the tag `worker`, the model and the effort: a start without one of them is refused.
- Model: `claude-opus-5-6` at `xhigh`. More than the least, because a move changes what runs, and a cleaner stands before everything that is kept.
- Step 60 waits for steps 16 and 59. Step 16, "The chart engine gets doors: part 1 of 6", is Done: it gave `sviews.js` its door (its row 9), four lines at the top of the file.
  Step 59 is Done once its rows 3 and 7 are merged too (the logo's cleaner, and the record's rules of `ingest.js`): never two workers in one part. If step 59 is not Done on `main` when you read this, stop and say so.
- Written on 2 January 2027, on `main` at `8077d76`. Every number here is of that hour, each with the command that gave it or the page it was read from: look again after you merge `main`.
- Row 1 of the step is put right by the coordinator, after this brief was drafted. Where this brief says "the row says", go by the row as it stands when you start; today's lines stand below for every row.

## 1. Why

It builds step 60, `docs/plan/060-the-cleaners-move-3-of-4.md`. Read its top and "What is always true" in `docs/blueprint.md`, and no other step.
Every line of "Good looks like" and "Ifs and buts" is yours to make true. What the reading found for this part: `docs/materials/reading/ground-values.md`.
Read first "The owner's rules for the move" in `docs/reference/how-the-move-goes.md` and "Project rules" in `CLAUDE.md`: stability comes first, and they hold for you.
Read on that page, whole: "How one part moves", "How a part is put on the bridge", "A door", "What a moving step has to know, beyond the bridge", "A move with the program" and "Which checks, and when"; `docs/reference/the-framework.md` for what the ground may use;
and, whole, every file in `docs/reference/notes/`. Read first and twice: `ground-values.md`, above all what the workers of step 59 left: "Two halves that ask each other, with no call more",
"Row 5" (a made script in the tag `view-lib-kpi`, and the print of the code), and which checks read the part's own file.
Then `ground-keeping.md`, "The print of the code changed, once", and the part's own `packages/ground-values/CLAUDE.md`.
**For the cleaners above all: what is kept is values, and the same values as before.** A cleaner that lets one thing more through opens a door; one that keeps one thing less loses a person's work the next time it is opened; one that reads a value otherwise changes a figure on every page.
Where you are not sure, the stretch stays and you ask.

## 2. What the owner will see

- Nothing new on a screen: the Studio opens and behaves as before. A pivot table keeps its four boxes, its order and its groups opened or shut, and one kept before the boxes is read as it was; a saved view keeps its name, its filters and where its tiles stood;
  a tile shows what its head was changed to for the moment.
- In his status report, the step is done or done in part, with the rows that stay named.
- One thing he is told before it merges, once, by the coordinator: rows 2 and 3 change the print of the code. Every dashboard works its kept answers out once more at its next opening, with no loss.

## 3. What to build

Where it lands (the skill `add-feature`): the part `packages/ground-values`, "Values and their cleaners", which stands. Each piece is a file of its `src/`, offered through `src/index.ts`, its front door.
The ground may use other parts of the ground only. `ground-values` brings in the types of `ground-figures` and nothing else: the sheet, counting, words, keeping and reading all ask the cleaners, and a circle of two parts is refused.
So what a cleaner needs of them is handed in by the old line (`ask`), by name, and asked when the rule runs. Never hand in the shared name whole.
The carried files in `apps/bridge/src/carried/`, the made scripts in `old-studio/templates/`, the rows of `docs/reference/where-every-file-goes.md`: written by the program, never by hand (a row cut by hand has its rows there by hand, as steps 58 and 59 had).

1. **Use the program for the routine**, as "A move with the program" says: `node tools/move.mjs 60 --dry` first. What it said today, after `npm install`, and it changed no file (`git status`):
   - With the rows as they stood: "2 refused, 0 to do". Row 2: "views/lib/widgets/sviews.js, lines 85-110: PLACE is no function (a value, a list or an object), and only a function is handed on by a line."
     Row 3: the same sentence for `ID`, `KEY` and `N`. Row 1 is passed over in silence; asked by `--row 1`: "cut pivot.for-ground-values.js out first (row 1)", "0 refused, 1 to do". That file was never made.
   - **With row 1 put right, it reads the row as the whole old file** ("write packages/ground-values/src/pivot-kept-cleaned-older.ts, and offer through … index.ts: pivot"): "2 refused, 1 to do". That is not the move.
     Never run the program without `--dry` on row 1: it would take the old script away. All three rows go by hand, as the rows of step 59 went: the cut, `node tools/bridge.mjs --write`, and the rows of `where-every-file-goes.md`.
   - `--dry` can say 0 refused where the real run refuses. Do not plan on its word.
   You write each piece as TypeScript, with its types, doing exactly what the old lines do: no behaviour is changed, mended or tidied, an old fault included. Keep `var` and the old order.
   A carried part runs where the old scripts run: nothing newer than they use (no `?.`, no `??`); `apps/bridge/test/what-a-browser-needs.test.ts` holds it.
2. **A row the program refuses**: never loosen a refusal, and never change the program to make a row pass. A row it still refuses is yours to judge:
   it can be moved by hand, exactly as "How one part moves" and the bridge page say, with the same care and the same checks; or it cannot leave yet without changing what the Studio does:
   it stays in the old folder, untouched, and you send the coordinator its row, the program's sentence and your advice. A step with rows left behind is still accepted.
3. **Tests of the part** in `packages/ground-values/test/`, which fail without the piece: for every piece, the old answers. `test/values-alone.test.ts` stays unchanged in what it refuses.
   Compare the new piece with the old one on many values before the old one is taken away, and keep those cases as tests: empty, `null`, a list where a group is expected, a figure as words, `NaN` and the two endless figures, a very long text,
   a key named `__proto__` or `constructor`, a control sign, letters of every script and a sign outside the first plane, a value nested deeper than the cleaner goes, one thing more than its limit holds. **A thing cleaned once more stays as it is**: hold that for every cleaner.
   **Each moved function has a kept test that fails when the function is emptied**: empty each one once, see its test turn red, and say the count.
   Run the breaks against the tests as they are written, never against the pool they were chosen from, and lay one fault in as a control first. **Break every limit by one** and every letter of a pattern. A list of names is broken name by name, whatever its length.
   A break that never ends is no question kept: write that question by hand. "Is it true" and "is it there" differ where `false` is handed (`ground-values.md`).
4. **The part's own `CLAUDE.md`** (60 lines at most; 44 today): a line for each new piece, and under "What never changes" its limits and forms (below); nothing a reader sees in the code.
5. **The notes for the next worker** (decision 77): add a chapter of your own at the end of `docs/reference/notes/ground-values.md`. Only what is new beside the other notes:
   which refusals you met and how each was answered, what is handed in and by whom, which old checks needed what, what the mover of step 61 and of the steps that take the rest of your two files must know, the time it took.
   Hand the program its name with `--also`. You do not write on `how-the-move-goes.md`. A fault or a limit of the program you find is told to the coordinator, not mended here.

The step has three rows, stretches of two old files, 141 old lines together. **Every row was laid against its file on this checkout** (`wc -l`, `cat -n`, `grep -n`; `pivot.js` also beside itself before step 41, `git show d73a73b:old-studio/templates/pivot.js`).
Rows 2 and 3 are right as they stand. Row 1 names a file `pivot.for-ground-values.js` that was never made (`find old-studio/templates -name '*.for-*'`: three files, none of them): step 41 took the working out and left the cleaner in `pivot.js`.
Not one of the three stretches was moved by an earlier step. Lines are counted as the plan counts them: without the file's door. `sviews.js` has one (4 lines); `pivot.js` has none. You do not change the plan: the coordinator puts the row right.

- **Row 1, `templates/pivot.js`: the row names `pivot.for-ground-values.js`, never made, and its lines are the reading's.** Today (205 lines, no door, one closed function, not strict): lines 32-126, 95 lines, one stretch.
  - From the note "---- what is kept" to the closing brace of `values`: `field`, `value`, `list`, `clean`, `read`, `of`, `slots`, `merge`, `values`. The reading's two stretches (57-123 and 420-447; 447-474 on the list's page) stand one after the other since step 41.
  - Values in and out, but for one line: line 37 asks the page how a day may be grouped (`P.periods.offers`). It is handed in, asked when `field` runs. Nothing else of the page, no store, no clock (`grep -nE "PORTAL|window|document|Date|P\.[a-z]+"` over 32-126: line 37 alone).
  - **What the stretch asks of lines 20-30, which are in no row of any step**: `LIM`, `KEY`, `OPS`, `AG`, `SH`, `line`, `fid`, `vid`. Asked by the stretch alone: `KEY`, `OPS`, `AG` (filled from `AGS` at line 26) and `line`.
    Asked on both sides: `LIM` (lines 180, 199, and hung on `PORTAL.pivot` at line 203 as the very object), `SH` (line 129), `fid` (172, 191, 192) and `vid` (188, 191, 192); `AGS` and `SHOWS` are hung too.
    Say in your plan, name by name, what goes with the piece, what stays and is handed in, and that each is made once: the one `LIM` on the shared name is the one the cleaner reads. Nothing is moved on a guess: where a name is not the cleaners', ask.
  - Lines 12-19 stay (they make the counting's rules), and 127-205: the names in words, the ready pivots (`ready`, for step 114), a part moved between the boxes (`partOf`, `why`, `move`, `stand`, `out`, for step 84). `ready`, `move` and `out` ask `clean` (lines 147, 192, 202).
    Line 203 hangs `clean`, `read`, `of`, `slots`, `merge` on `PORTAL.pivot`: the same five functions, each taken once as the script is read.
  - Who asks the five (`grep -rnoE '\b(PV|PORTAL\.pivot|P\.pivot)\.(clean|read|of|slots|merge)\b' templates`): `pivotcards.js` (62, 146), `views/lib/kpihost.js` (361), `views/lib/widgets/model.js` (154), `pivots.js` (57, 68, 161, 182), `options.js` (62),
    `standing.js` (37), `filecut.js` (193) and `viewer.js` (1280, 1281), the viewer of a downloaded dashboard. You change none of them: five of them stand in the tag `view-lib-kpi`.
  - The script `shell-pivot`, with `data-part`, `asked` 10 by `pv` in `old-studio/engine/scripts.json`: a downloaded presentation carries it, and a downloaded dashboard that holds a pivot table. It stands after `shell-app`: it weighs nothing before the first screen.
  - The made script: it joins `pivot-said-sentences.js`, right before `pivot.js` in that tag and asked by it already (line 15): no `cut` name, no script file. That carried file then brings from three parts. If you find a reason against it, say so in your plan.
  - Never strict before, and every made script is strict: ask the old lines and yours again with everything handed in frozen (`ground-counting.md`).
  - What never changes: Rows holds 6 fields, Columns 2, Values 8, Filters 8; 500 names left out of a field, each of 120 letters; 200 groups opened one by one, each of 400 letters at most and beginning with a digit and a colon;
    a key of 40 letters by its pattern; the largest from 1 to 60, whole; a unit's name of 30 letters and a unit of 8; three ways to join two measures, eight ways to work a value out, twelve ways to show it;
    a field stands down the side or across, never both; a filter keeps no largest; a pivot kept before the boxes has its split's twelve largest and its groups shut; an order by a column of 400 letters at most.
  - Four files of `old-studio/tests/` and `old-studio/tools/` name `pivot.js` (`grep -rlE '\bpivot\.js'`). `tools/check-pivot.mjs`: line 14 reads the text of `periods.js`, `pivot.js` and the counting's `pivot.ts`, line 17 ("no page, no screen, no store and no clock") looks in it and holds less;
    line 15 loads `pivot-said-sentences.js` before it already, and so do `tools/check-divided.mjs` (line 16) and `tools/check-filecut.mjs` (line 8). `tests/test_pivot.py` line 35 reads the tag's lines by a pattern that sees no name with a hyphen; line 78 reads the viewer's text.
  - What is left of the file after you goes with steps 84 and 114; lines 12-31 and what hangs the set have no step: say which you advise.
- **Rows 2 and 3, `templates/views/lib/widgets/sviews.js`: right as they stand.** (116 lines, door 4, one closed function, not strict; part 9 of the joined script `views/lib/widgets.js`, in the tag `view-lib-kpi`, with `data-part`.)
  A downloaded presentation carries the tag; no downloaded dashboard carries `sviews.js` (`widgets.js` has no `viewer`; `chapters.js` holds a stand-in for it there). It is read before the first screen.
  - **Row 2**: lines 85-110 without the door, 89-114 as the file lies, 26 lines. From `var PLACE = [` to the closing brace of `stand`: `PLACE`, `tile`, `word`, `marks`, `stand`. Values alone. `stand` asks `KEY`, which is row 3's.
    Who asks: `standing.js` (45 `tile`; 59 and 89 `stand`), `kpi.js` (1575 `stand`), `heads.js` (393) and `markmenu.js` (55), which walk the list `PLACE` itself. **`tile` and `stand` are asked tile by tile (`standing`)**: the very functions, not a line round them.
  - **Row 3**: lines 27-46 without the door, 31-50 as the file lies, 20 lines. From `var N = 12,` to the closing brace of `desc`: `N`, `ID`, `KEY`, `one`, `named`, `given`, `quoted`, `fOf`, `desc`. Values in and out, but for one line:
    `fOf` asks the filter's own rule (`PORTAL.filters.rule`, `PORTAL.filters.clean`, line 42 without the door), looked up at every asking. It is handed in. Say how, and that no rule pays a call more (`ground-values.md`: one object handed over, filled by the old line).
    Who asks: `kpi.js` (522 `N`, 1560 `named`, 1562 `fOf`), `lines.js` (368, 371 `fOf`), `heads.js` (732 to 755 `quoted`, 766 `given`), `svpanel.js` (47), `views/lib/slide.js` (337), `sheetviews.js` (23, 35, 38 `named`) and `chapters.js` (23 `fOf`).
  - Lines 47-84 without the door stay, with step 113 (the filter): `take`, `vid` (it asks chance, `Math.random`), `clean`, `save`, `apply`, `remove`, `says`. They ask `N`, `ID`, `KEY`, `one`, `named`, `quoted`, `fOf` and `desc`: each taken once as the script is read.
    The last line hangs fourteen names on `PORTAL.sviews`, in the old order. **`svpanel.js` hangs `open` on that same object later (its line 20)**: the old line makes the object, as today.
  - **Both rows change the print of the code, once.** Any letter changed in the tag `view-lib-kpi` gives every dashboard's kept answers another root: they are worked out once more at its next opening. There is no way round it but to leave the rows.
    On `main` it is `1a8281d1cc` (`grep -o 'view-lib-kpi\.[0-9a-f]*' old-studio/site/index.html`). Both rows come in ONE pull request, so that it changes once and not twice.
    Say `main`'s and yours, and show on "How to", the largest dashboard of the example: worked out once, then all found, the same words each time. The coordinator tells the owner before it merges.
  - The made script: inside `view-lib-kpi`, before `views/lib/widgets.js`, one for both rows. Say which: `grid-pasted-text-split.js`, the part's own, which stands there (no `cut` name; no downloaded dashboard carries it either),
    or one of its own beside the folder, `views/lib/widgets-<its name>.js` (one `cut` name). Never a script inside the folder `views/lib/widgets/`: it holds the parts alone (`tests/test_parts.py`). In neither case a script file.
  - The door of `sviews.js` is written anew by `python3 -m engine.doors --write`, never by hand. In the other parts of the joined script only a door may change.
  - What never changes: 12 views a page; an id of 4 to 12 small letters and digits; a key of 40 letters by its pattern; a name of one line and 40 letters, without `<`, `>` and control signs, "My view" when empty, never "Standard", " 2" to " 98" after 36 letters;
    a name given by the dashboard is "My view" and a number; a typed one keeps its sign nobody sees between the quotation marks; a filter is its months and its lists or rules, or nothing; a description of 20,000 letters as JSON;
    the ten names of `PLACE` in their order; a word of 400 letters; 400 tiles; 8 names gone down through; 60 colours put away; 8 tables, 60 filters a table, 1,000 values a filter, 500 groups shut, a filter's kind of 8 letters; `c` is 0 or 1, an order is 1 or -1.
  - Six files of `old-studio/tests/` and `old-studio/tools/` name `sviews` (`grep -rlE`). `tools/check-sviews.mjs`: line 11 reads `sviews.js`, line 12 loads it alone after the filter's two scripts and is red until it is handed the made script; line 14 ("no page, no screen and no store") holds less.
    `tests/test_sviews.py` runs it (line 24) and reads the list of parts (29) and `kpi.js` (31 to 33). `tools/check-sheetorder.mjs` line 12 loads `sviews.js` in a list that has `grid-pasted-text-split.js` before it.
    `tests/test_core_engine.py` (116, 1078) and `tools/check-served.js` (17547) name the panel.
    39 files name the joined script or its list of parts: each that runs the chart engine by itself needs the made script before it. Count them by running, before the plan is sent.
- **No row is a door from outside** as the logo's or the emblem's rule: nothing is read tag by tag and written again. But each decides what of a kept record comes back into the page, also of a backup restored or a presentation from somebody else:
  `line` (row 1) and `one` (row 3) take `<`, `>` and control signs out of a name, `word` (row 2) the control signs. Not one sign more or less; hold each with near misses.
- **The mark of the rules and the print of the code, row by row.** No row touches one of the ten names of the mark (`RULED` in `old-studio/engine/build/portal.py`, line 22): it stays `1989094b2e` (`grep -o 'RULES: "[0-9a-f]*"' old-studio/site/index.html`). Say so, with the command.
  Row 1 stands in neither tag the print is made of (`view-lib-kpi`, `shell-exact`): with it alone both tags are `main`'s, byte for byte. Rows 2 and 3 change the print. No piece of row 1 may join a script under the mark or in those two tags.
- **The page's 119 script files of a ceiling of 120** (`ls old-studio/site/js | wc -l`; `scriptFiles` in `old-studio/tools/perf/budgets.json`). A made script inside an existing tag adds none, and this step uses none. If your move would add ANY script file, stop and ask before you carry.
- **The helpers are counted**: 92 names that begin with `cut` (`grep -c '"cut[A-Z]' apps/bridge/src/names.json`), and the thin lines (`docs/status.md`). Say both, before and after.
  My reading: no new `cut` name, or one (rows 2 and 3 together), and no thin line. For a new one say why no made script that stands could carry the piece.
- **Where each made script stands**: the order of every existing script stays exactly as it is. A made script is read before the script its piece was cut out of, in the same tag; a line that hands on, never a change of order.
- **A set made by a line is not there before that line.** The old functions were there from their script's first line. Show for each piece that nothing asks earlier while its script loads.
  Right after each cut, before any check: the compiler's look for missing names, beside `main`'s (`ground-words.md` says how).
  **Look at the name you take the set into**: `grep -c "\bNAME\b"` first; a second `var` of one name replaces the first without a word (`pivot.js` has `R`, `SAID`, `P` and a `PLACE` of its own). Look for a maker's name in all parts and in the old folder before you choose it.
  A cleaner stands in a closed function of its own, also where nothing is handed in (`ground-values.md`).
- **No colour and no currency's sign stands in a part's files** (`tools/check-shape.mjs`): not in code, a test or a comment. Where a test needs one, make it from its number.
- **Since step 310 every made script is written in older words and shortened** (`docs/reference/notes/the-bridge.md`). A check that looks in a made script for what must NOT be there can go blind when the words change: lay the fault in and see it turn red.
- **What must arrive before the first screen** is held at 6,430 KB (`tests/test_split.py`, `beforeAppKB`); `main` stands at 6,366.30 KB by the coordinator's count. Measure `main` yourself. Row 1 weighs nothing there; rows 2 and 3 arrive before it.
  A moved piece weighs about what it weighed; a made script of its own adds about 1.8 KB. **Before your build is 3 KB over `main`'s, stop and tell the coordinator.** Say what `main` and your branch measure. Never change the limit.
- **One nudge of a slide** counts 29,773 calls on a quiet `main`, of a ceiling of 30,000, and its Undo 28,388; a scroll through data counts 83,392 (`tests/test_budgets.py`; the coordinator's counts). A question handed in is a call each time it is asked, and so is a thin line.
  Take each name once as the script is read. Measure BEFORE you push a carried script, quiet, `main` beside yours (the notes say how, in ten seconds). **Not one call more on a nudge, on Undo or on a scroll than `main`'s**: if any is more, stop and tell the coordinator.
- **A downloaded file carries after your move exactly what it carried before**, and the lines that hand on, nothing else. If the program wants to add more to either, stop and tell the coordinator the bytes.
  Open a downloaded dashboard and a downloaded presentation yourself, each with a pivot table and a saved view: the pivot ordered and filtered, a group opened, the view shown.

Before you cut, send the coordinator your plan in ten lines, and wait for the coordinator's word:
how many pull requests, with the risk of each; row by row whole, in part, stays, and why, with today's lines and the step it goes with; for each piece what is handed in and by whom, and that no rule pays a call more;
which made script carries each piece, where it stands, and how many script files and `cut` names it adds; that the mark of the rules stays, and in which pull request the print of the code changes, and how that is shown;
the limits and forms that never change, with a kept test for each; that each downloaded file carries after exactly what it carried before;
which older checks you expect to need a line, grouped by kind; and what your move adds before the first screen, to one nudge of a slide, to Undo and to a scroll.
**The coordinator's advice, yours to weigh: ONE pull request**, rows 1, 2 and 3: 141 old lines, two old files that do not meet, one change of the print.
**Two only if step 55 is open when you start** (Links; it changes the same print, and two moves that change one print are never open at once). Then the first, yours, is row 1 alone, which changes neither mark nor print and may stand beside step 55;
the second, a new worker's on `-2`, is rows 2 and 3 together, after step 55 is merged. The coordinator says at your start which it is. Rows 2 and 3 are never parted.

## 4. What not to do, and who else is in these files

- What a person sees does not change, and nothing a person kept is read otherwise, written in another form or found no longer.
- **Cleaned by one build beside the other, letter by letter, in a real browser.** The same address for both builds, and only the files behind it exchanged; what each cleaner gives is written out as text (`JSON.stringify`) on both and compared. For each kind:
  - a pivot table on a dashboard and on a slide: a field in each box and one more than each box holds, a field down the side and across, a date by each of its groups, names left out, the largest only, an order pressed on a heading, groups opened one by one and all shut,
    a measure changed in the chart's head (`merge`), a pivot kept before its boxes (`read`), a field the data no longer holds; the page loaded again;
  - a saved view on a dashboard and on a slide: 12 and a 13th, a name twice, "Standard", an empty name, a name of 41 letters and one with `<`, a view with a list, a rule and months filtered,
    a chart's head changed, a tile moved, a table ordered and its groups shut, a legend's colours put away, a Compare switch turned; kept by `main`'s build and opened by yours, and kept by yours and opened by `main`'s: the same views, the same words; a data source's views renamed (`sheetviews.js`);
  - a link to a dashboard with a saved view and a far chart's "See the detail" (`chapters.js` asks `fOf`);
  - a downloaded dashboard and a downloaded presentation, each with a pivot and a view;
  - a dashboard's kept answers under `main`'s print and yours (the pull request of rows 2 and 3).
  - Say in the pull request, row by row, what was cleaned, by which build, and that the two texts are the same. Read what is kept after the act, not only the count; print how many a reading found. A case you could not try is named as not tried.
    A filter kept is not where one looks for it (`ground-values.md`, "In a browser, a filter kept"): set a case on a page of the same address that is not the app.
- No older check and no older test of any part is changed, removed or skipped. Run `node tools/old-checks.mjs` before every "built". An old check that loads one old script alone turns red when a piece leaves it and is right once it is handed the made script too;
  one that stays green can hold less (the notes say how to find those: note every opening of your old files by a check, then look at each reader by eye, and show it what it forbids, laid into the moved lines, in the check's own planted form, a note too).
  The checks named under each row above were found by `grep` over `old-studio/tests` and `old-studio/tools` on 2 January. Run all the old check programs, not those a search finds.
  You do not change one. Name each in the pull request with the exact line it would need; your reviewer decides (check behind, or the work wrong), posts the "Check behind" comment on the pull request itself and sends you its lines word for word. Only then you change exactly what it names.
- Nothing outside the rows of your step is moved. No other part is made. `tools/move.mjs`, `tools/bridge.mjs`, `apps/bridge/src/index.ts`, `old-studio/engine/`, `old-studio/functions/`, every other part of `packages/`
  and the guards (`tools/check-shape.mjs`, `tools/check-tiers.mjs`, `tools/old-checks.mjs`, `tools/old-studio-checks.mjs`, `tools/plan.mjs`, `tools/memory-check.mjs`) are used as they are.
- **Nothing written twice is made one here** (the step's "Not included"; stage 8). The stand-in for `fOf` in `chapters.js` stays as it is.
- Do not edit `CLAUDE.md` (the project's), `AGENTS.md`, the status file, the status report, `docs/history/` or `docs/plan/`. Where a row is wrong or stays, you tell the coordinator what "Rows that stay" and "Tried" should say, and the coordinator writes it.
- Add no second repository to your session. No key, token or real sign-in is asked for or used.
- **A fault of the app found on the way is told to the coordinator and not mended**: it becomes a step for after the move. A cleaner that looks too loose or too strict to you is carried as it is, and told.
- **The repository is public.** Anything by which something acts in the page, or comes through a cleaner that should stop it, goes to the coordinator alone: never on a pull request, in a commit, a test's name or the notes.
- **Who else is in these files.** Neither of your two old files is in another move's hands today. You meet others at these places:
  - Step 55 (Links; `chapters.js`, `viewlink.js`): `viewlink.js` stands in the tag `view-lib-kpi`, so it changes the print of the code as your rows 2 and 3 do: never open beside them.
    `chapters.js` (line 23) asks `PORTAL.sviews.fOf`, row 3's name: it stays on `PORTAL.sviews`, and each side leaves the other's line as it is.
  - Step 59, row 3 (`filelook.js`, the logo's cleaner) and row 7 (`ingest.js`; it changes the mark of the rules): none of your old files and no made script of yours. They are the same part: its `src/index.ts`, its `CLAUDE.md`, its tests and its notes.
    Both are merged before you start. No piece of yours joins `ingest-file-plain-values.js` or any script under the mark.
  - Step 61 (`canvas/objects.js`, `canvas/model.js`; the last move of this part) waits for yours. `canvas/model.js` (line 176) asks `PORTAL.sviews.take`, which stays in `sviews.js` and asks row 3's `fOf`: say in your notes what its mover must know.
  - Steps 84 and 114 take the rest of `pivot.js`, step 113 the rest of `sviews.js`: leave their lines untouched, and say in the notes what you handed in.
  - Every move changes the same made lists: `apps/bridge/src/names.json`, `apps/bridge/package.json`, the lock file, `old-studio/engine/scripts.json` with what is made from it, `docs/reference/where-every-file-goes.md`, the built page's marks.
    The rule of the join: whichever is merged later keeps `main`'s `apps/bridge/src/names.json` with its own names added, takes `main` in,
    runs `node tools/bridge.mjs --write --with <that file>` (`--check` is red for a carried name that lost its "moved"), writes the doors anew with `python3 -m engine.doors --write <the files>`,
    never mends a made list or a carried file by hand, runs its checks again, and pushes once; its reviewer looks at the join. An older check both sides changed is joined by hand so that both sides' decided lines stand. The coordinator tells you each time.
    **Count the counts of `where-every-file-goes.md` from the rows** ("The numbers": 2,283 rows and 120 files moved today): two moves raise the same counts, and git joins equal numbers silently, one too few. After each join, count them anew.
    After taking `main` in with a new part: `npm install`, or the session's own gate is red.
- **By the owner's word and what the last moves taught** (decisions 82 to 85 and 88; "What every coordinator of the move does" in `docs/reference/how-the-move-goes.md`):
  - "A row never stays only to save work on checks. If that is the only reason, it moves." Whatever you leave behind needs a reason that is not about checks, written for "Rows that stay" in the form "- Row N (`file`), in part: <what stays and why>. With step <number>, <what that step takes>."
  - Where a check would hold less after your move (it stays green and tests less), name it in plain words in the pull request, with the line that makes it whole. The part's own tests are no reason to pass such a check over.
    A check that reads the old file with its notes needs the part's own file beside the made script, for the builder drops every note.
  - Push to your branch after each finished piece, with no pull request until the step is ready. Once the pull request is open, each push starts GitHub's checks anew: push once for each round.
  - Say the size of the page and of a downloaded dashboard and presentation, before and after, and the count of names that begin with `cut` and of thin lines.
  - Count exactly: files, tests, right answers, programs run, cases proved. Never "about".
- `bridge.mjs --check` holds the downloaded files, but not a handed script that asks an old moved name while it loads: line 15 of `pivot.js` is such a line. That is why you open the two downloaded files yourself.
- Since step 302 the program refuses a hand-cut piece at its first carrying (the list does not know its name yet); the same command a second time carries it. `--write` remembers: a list written once with a wrong row marks it "moved" the next time; take `main`'s list back and write it anew.
- Run no long check by hand: not all the old Studio's unit checks, not the full walk. GitHub runs the unit checks on your pull request (about 14 minutes). Each push starts them anew.
  One file of them you do run, whole and alone, before "built": `tests/test_budgets.py`.
  Your session cannot rest with changes that are not pushed: keep what waits for a decision outside the project's folder, commit when all is decided, and push once.
- A choice that is the owner's goes to the coordinator as a question, the recommended answer first. Carry on with what does not depend on it.

## 5. The checks

On your last commit, with their counts in the pull request, each count exact:

- `npm run types`, `node --test "packages/ground-values/test/*.test.ts"`, `node --test "tools/*.test.mjs"`, `node tools/check-shape.mjs`, `node tools/check-tiers.mjs`, `node tools/gate.mjs --ci`.
  Where your piece joins a made script that brings from another part, that part's tests too: `packages/ground-counting`, `packages/ground-words`, and `apps/bridge/test/*.test.ts`.
- `node tools/build-page.mjs` and `node tools/bridge.mjs --check`. In `old-studio/`: `python3 -m engine build`, `python3 -m engine.scripts --check`, `python3 -m engine.doors`.
- `node tools/old-checks.mjs`, and `tests/test_budgets.py` whole and alone: before every "built".
- Say exactly which built files differ from `main`'s and why, and that every other one is the same, byte for byte. Say the mark of the rules and the print of the code on `main`'s page and on yours.
- All the old check programs once (two at once; `check-twotabs`, `check-totalacts` and `check-twice` alone, they need the machine's memory), each with `main`'s count of right answers or named. Say how many programs you ran.
  `check-pivot.mjs`, `check-sviews.mjs`, `check-sheetorder.mjs`, `check-divided.mjs`, `check-filecut.mjs` and `check-filters.mjs` are among them, by their names.
- The blocks of the walk and the pressed points of this part, never the full walk: choose them by their first lines (`node tools/old-walk.mjs --only "<words>"`), name each, and say which were red on `main` too. The pivot's and the saved views' are among them.
- In a browser, beside `main`'s build, going into the shadow roots: a dashboard with a pivot table, its four boxes and its cards, and with saved views and their panel; a slide with a pivot and a saved view; a data source's views;
  a downloaded presentation and a downloaded dashboard: the same in every element's words, with no error. A picture of each in the pull request. Look at the pictures, not only at "the same".
- What section 4 asks: cleaned by one build beside the other, letter by letter, for each kind.

## 6. The report

To the coordinator's session, in ten lines at most: the pull request; which rows moved with the program, which by hand, which stayed and why; which built files differ, and whether the mark of the rules or the print of the code changed;
the checks with their exact counts; every older check that is red and the line it would need; what was red and what you did about it; what is broken, unfinished or not checked. The details stand once, in the pull request.
Say in your first line, word for word, whether the app told you at your start "The locks are on". Report "built" as soon as the pull request is ready: your reviewer starts then, while GitHub runs.

## 7. The model

`claude-opus-5-6` at `xhigh`, named by your start. Why more than the least: a move changes what runs, and a cleaner stands before everything that is kept.
Why not `claude-fable-5-2`: no row is a door from outside, and none changes the mark of the rules. The print of the code changes once, as row 5 of step 59 changed it, built on this same model.
