Step 59: The cleaners: move 2 of 4

- Build: the move. Its status file: `docs/status.md`.
- Coordinator: `session_01R7sWUKw66hDGnuRizbE6cY` (the seventh). You report there, and ask there.
- Branch: `claude/step-59-the-cleaners-move-2-of-4`, your ONLY branch. Pull request: "Step 59: The cleaners: move 2 of 4", with its rows in brackets where the step comes in parts: "(rows 4, 6, 8, 9, 10, 1, 2 and 5)".
  A lock holds a session to one branch, and refuses every commit once a pull request of that branch is merged (`tools/one-step.mjs`).
  The step comes in more than one pull request (below): you build the first alone. A NEW worker builds the next on the same name ending in `-2`, and another on `-3`. Each reads this brief and the notes before it.
- Your start names the step as "step 59", this branch, the tag `worker`, the model and the effort: a start without one of them is refused.
- Model: `claude-opus-5-6` at `xhigh`. More than the least, because a move changes what runs, and a cleaner stands before everything that is kept.
- Step 59 waits for step 58, merged in two pull requests (180 and 188). The part `packages/ground-values` stands: six pieces, 30 lines of its own `CLAUDE.md`. If it is not on `main` when you read this, stop and say so.
- Written on 2 January 2027, on `main` at `b57e659`. Every number here is of that hour, each with the command that gave it or the page it was read from: look again after you merge `main`.
- Rows 1, 4 and 6 to 10 of the step are put right by the coordinator, after this brief was drafted. Where this brief says "the row says", go by the row as it stands when you start; today's lines stand below for every row.

## 1. Why

It builds step 59, `docs/plan/059-the-cleaners-move-2-of-4.md`. Read its top and "What is always true" in `docs/blueprint.md`, and no other step.
Every line of "Good looks like" and "Ifs and buts" is yours to make true. What the reading found for this part: `docs/materials/reading/ground-values.md`.
Read first "The owner's rules for the move" in `docs/reference/how-the-move-goes.md` and "Project rules" in `CLAUDE.md`: stability comes first, and they hold for you.
Read on that page, whole: "How one part moves", "How a part is put on the bridge", "A door", "What a moving step has to know, beyond the bridge", "A move with the program" and "Which checks, and when"; `docs/reference/the-framework.md` for what the ground may use;
and, whole, every file in `docs/reference/notes/`. Read first and twice: `ground-values.md` (what the two workers of step 58 left for you, its second half for the door from outside), and in `ground-counting.md` the fourth and the fifth move:
they cut the other half out of five of your ten files, and say how a cleaner is handed to the rules that moved. Then the part's own `packages/ground-values/CLAUDE.md`.
**For the cleaners above all: what is kept is values, and the same values as before.** A cleaner that lets one thing more through opens a door; one that keeps one thing less loses a person's work the next time it is opened; one that reads a value otherwise changes a figure on every page.
Where you are not sure, the stretch stays and you ask.

## 2. What the owner will see

- Nothing new on a screen: the Studio opens and behaves as before. A filter keeps what it kept; a basket of collected charts holds the same pieces; a table typed or pasted into has the same cells; the marks dragged on a chart are the same per cents;
  a logo somebody gives is drawn as before, and nothing that runs comes through it; a data source given a newer file, more rows or another kind for a column keeps the same figures.
- In his status report, the step is done or done in part, with the rows that stay named.
- Two things he is told before they merge, each once, by the coordinator: row 5 changes the print of the code, and row 7 the mark of the rules. Each makes kept work be worked out once more, with no loss.

## 3. What to build

Where it lands (the skill `add-feature`): the part `packages/ground-values`, "Values and their cleaners", which stands. Each piece is a file of its `src/`, offered through `src/index.ts`, its front door.
The ground may use other parts of the ground only. `ground-values` brings in the types of `ground-figures` and nothing else: the sheet, counting, words, keeping and reading all ask the cleaners, and a circle of two parts is refused.
So what a cleaner needs of them is handed in by the old line (`ask`), by name, and asked when the rule runs. Never hand in the shared name whole.
The carried files in `apps/bridge/src/carried/`, the made scripts in `old-studio/templates/`, the rows of `docs/reference/where-every-file-goes.md`: written by the program, never by hand (a row cut by hand has its rows there by hand, as step 58 had).

1. **Use the program for the routine**, as "A move with the program" says: `node tools/move.mjs 59 --dry` first. What it said today, and it changed no file (`git status`):
   - With the rows as they stood: "3 refused, 1 to do". Row 2: "cut lines 23-41 of editor/hero.js into editor/hero-band-kept.js; it offers heroAs, heroDoc", and it names eight things of the editing screen the part would have to have by itself.
     Row 3: "something in it is done while the script loads". Rows 5 and 1: "the file changed after these lines were read".
     With `--lines 1:16-53 --lines 5:262-307`: row 5 "PASTED is given another value from outside it; PASTED is no function", row 1 "MAX is no function".
     Rows 4 and 6 to 10, asked by `--row`: "cut filters.for-ground-values.js out first", and so for each: those files were never made.
   - **With the rows put right, it reads rows 4 and 6 to 10 as the whole old file** ("write … and offer through … index.ts: filters"): "3 refused, 7 to do". That is not the move.
     Never run the program without `--dry` on these six rows: it would take the old script away. They go by hand, as row 6 of step 58 went: the cut, `node tools/bridge.mjs --write`, and the rows of `where-every-file-goes.md`.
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
   A break that never ends is no question kept: write that question by hand (`ground-values.md`).
4. **The part's own `CLAUDE.md`** (60 lines at most; 30 today): a line for each new piece, and under "What never changes" its limits and forms (below); nothing a reader sees in the code.
5. **The notes for the next worker** (decision 77): add a chapter of your own at the end of `docs/reference/notes/ground-values.md`. Only what is new beside the other notes:
   which refusals you met and how each was answered, what is handed in and by whom, which old checks needed what, what the movers of steps 60 and 61 and the next pull request of this step must know, the time it took.
   Hand the program its name with `--also`. You do not write on `how-the-move-goes.md`. A fault or a limit of the program you find is told to the coordinator, not mended here.

The step has ten rows, stretches of ten old files, 1,024 old lines together. **Every row was laid against its file on this checkout** (`wc -l`, `cat -n`, `grep -n`).
The history of the checkout this brief was drafted on begins on 31 December, so a file was compared with the reading by what the row says it holds.
Three rows are right as they stand (2, 3, 5), one is stale (1), and six name a file `*.for-ground-values.js` that was never made (`find old-studio/templates -name '*.for-*'`: three files, none of them).
Earlier steps cut the other half out of those six files and left the cleaners in the old file: what is left of each old file is that file. Not one of the ten stretches was moved by an earlier step.
Lines are counted as the plan counts them: without the file's door. Only `editor/hero.js` has one (13 lines). You do not change the plan: the coordinator puts the rows right.

- **Row 1, `templates/collect.js`: the row's lines are stale.** It says 16-62; step 50 took the basket read and kept (`basketKept`, in `keeping-app-alone.js`) out below. Today (57 lines, no door, one closed function, not strict): lines 16-53, 38 lines.
  - From `var MAX = 40;` to the closing brace of `tile`: `MAX`, `text`, `okKey`, `one`, `sig`, `clean`, `has`, `add`, `drop`, `empty`, `keeping`, `pages`, `says`, `tile`. Values in and out; nothing of the page (`grep -n` for `PORTAL`, `document`, `localStorage`, `Date`: none in 16-53).
  - Lines 54-56 stay: line 55 hands `clean`, `one` and `sig` to `basketKept` as values and asks the page's small store; line 56 hangs `PORTAL.collect`, fifteen names in the old order. The same functions, each taken once.
  - Who asks `PORTAL.collect`: `shell/basket.js`, `views/lib/widgets/heads.js`, `views/lib/widgets/reading.js` (`grep -rlE '(PORTAL|P)\.collect\b' templates`). A tile asks `count` and `holds` at every drawing: those are the keeping part's and not yours.
  - The script `shell-collect`, alone in its tag, no `data-part`, no place in a downloaded file: no downloaded file carries it. It is read before the first screen.
  - Never strict before, and every made script is strict: ask the old lines and yours again with everything handed in frozen (`ground-counting.md`).
  - What never changes: 40 pieces, each once; a page's key by its pattern (61 letters); a tile's id of 40 letters; a chart's description of 6,000 letters as JSON, without its eight names (`id`, `tab`, `at`, `over`, `hide`, `shows`, `se`, `pk`);
    a name of 80 letters; `keep` 1 or 0; a tile `far` of size `w6` unless its own is one of seven; the words "N from M dashboard" and "dashboards".
  - No file of `old-studio/tests/` or `old-studio/tools/` names `collect.js` (`grep -rlE 'collect\.js'`: none; the file's head names a `check-collect.mjs` that does not exist). `tools/check-served.js` presses the basket (16 lines hold `collect.` or `basket`), `check-twotabs.mjs` too.
  - What is left of the file after you goes with step 131 (the workbench).
- **Row 2, `templates/editor/hero.js`** (242 lines, door 13; a part of `editor.js`, the script `shell-editor`, no `data-part`, `never` in a downloaded file, read after the first screen): lines 23-41 without the door, 36-54 as the file lies, as the row says. 19 lines.
  - `heroDoc` (the band's ground as it is kept, laid onto the thing that stands in for it) and `heroAs` (the band as another tab kept it). From `function heroDoc() {` to the closing brace of `heroAs`.
  - **Every line asks the editing screen**: the band's record (`O_HERO.rec`), the page in hand (`cv()`), the live state `E`, `SL`, `copy`, `slideCanvas`, `heroFaces`, `heroPx`. The program names all eight.
    Values alone are a handful of lines inside `heroDoc`: the fill made from a record's colour or gradient (its stops, its angle turned by 90, `rad`), and which of them a picture takes away.
  - Who asks: `editor/head.js` line 499 (`heroDoc`, as a band is opened, so that Undo carries it) and `heroJoined` in `hero.js` (`heroAs`, twice). Both names stand in the doors of `hero.js` and `head.js`.
  - My reading, for your plan to confirm or correct: it stays whole, as row 5 of step 50 stayed (`editor/head.js`: "every line reads or sets the live state `E` or calls the screen"), with step 119, which takes the rest of `hero.js`.
    If you take the fill alone, it joins `editor-tabletools-formula-typed-said.js`, which stands before `editor.js`: no `cut` name, no script file. Never a made script inside the editing screen's own folder.
  - `tests/test_core_engine.py` (line 111) and `tests/test_away.py` (lines 65 and 66) name `editor/hero.js`; none names `heroDoc` or `heroAs`.
- **Row 3, `templates/filelook.js`, the logo's cleaner: a door from outside.** (544 lines, no door, one closed function, not strict; the script `shell-filelook`, after `stamp.js`, with `data-part`, `viewer` 270: every downloaded dashboard and presentation carries it.)
  Lines 389-542, as the row says, 154 lines; the stretch is where the reading found it.
  - 389-531: the logo's rule between its two marks ("the logo's rule: begin" and "end"): `LG_MAX`, `LG_EL`, `LG_AT`, `LG_MEMO`, `LG_TX`, `LG_RAW`, `LG_CH`, `lgText`, `lgEsc`, `lgData`, `lgWords`, `lgCss`, `lgAttr`, `lgTag`, `lgRead`, `lgSrc`.
    532-542: `htmlLogo` and `filesRule` (every logo in a theme's files from somebody else, eight deep, never under `raw`). No name of it is used above line 389 (`grep -n`).
  - Line 543 stays: it hangs `PORTAL.filelook`, with `keptRules: { "@files": filesRule }`, `htmlLogo` and `logoSrc`. `PORTAL.workspace.clean` asks `keptRules` of every script: the same object, the same name.
    Who asks the two others: `shell/themes.js` (lines 67, 256, 285), `canvas/objects.js` (46, 47), `pictures.js` (12, 13).
  - **What it lets through stays exactly as today, proved on hostile input.** A logo somebody gives is read tag by tag and written again: the elements and attributes of its two lists and no other; no script, no handler, no embedded page, no address outside the file, however it is spelt;
    an address names a part of the drawing or carries a picture or a font inside itself; a picture inside is read by the same rule, to its own depth (`deep > 3`); a style's words lose every function that fetches. "The answer read again gives itself."
    Not one element, attribute or letter of a pattern more or less. Its limits: 8 times 1,048,576 letters, 200 attributes an element, the last 24 drawings remembered, and the two sentences it gives ("This page is too large for a logo." and the one for a page with no drawing).
  - `tools/logo-corpus.mjs` holds what a logo may try. Run old and new on all of it, on the corpus of the emblem's rule, and on made-up drawings by the million, as the second worker of step 58 did; read the cleaned drawings in a real browser and see that nothing acts.
    Write the two lists out in a test: each name taken off, and each name that acts put on, turns it red. Give a name that may not pass a value that may (`ground-values.md`, "How it was proved").
  - **One text in two places.** `tests/test_doors.py` (lines 41 to 46) holds that the text between the two marks is the same in `filelook.js` and in `functions/api/store.js` (its lines 185 to 327), and is more than 5,000 letters.
    `tools/check-store.mjs` (lines 90 to 92) loads `filelook.js` alone and runs the store and the page on one corpus. The store's copy stays: it runs on the server (step 148).
    Do as row 7 of step 58 did for the emblem's rule: the two marks stay round the rule in the part's file, the types are written so that one pattern takes them off, and a test of the part holds it (`test/emblem-one-rule.test.ts` is the model).
    Say in your plan the exact lines the two checks would need. Your reviewer decides; you change neither.
  - **The rule is made once** (`LG_MEMO` remembers): one maker, asked once by the old line, as `drawingsCleaner()`. The two lists are filled while the script loads: inside the maker, at the same moment.
  - It asks the browser for `atob`, `btoa`, `escape`, `unescape`, `decodeURIComponent`, `encodeURIComponent` and `String.fromCodePoint`. `values-alone.test.ts` refuses none of them today.
    Say in your plan whether each is asked as it lies or handed in; the order of the two `try` blocks in `lgData` stays.
  - The made script: one of its own in the tag `shell-filelook`, right before `filelook.js`, by the same way (`viewer`): one `cut` name, no script file. Every downloaded file then carries the bridge's code for it once (about 1.6 KB) and nothing else: say the bytes.
    `brand-names-words-colours.js` is no home for it: no downloaded file carries that one.
  - Older checks that load `filelook.js` alone and will want the made script too: `tools/check-filelook.mjs` (line 10), `tools/check-store.mjs` (91 and 234), `tests/test_site.py` (55), `tests/test_filefoot.py` (39).
    Seven files name `filelook.js` (`grep -rlE`); `tests/test_filefoot.py` (42, 71) and `tests/test_filelook.py` (33) read its text. `tools/check-served.js` (line 8163) runs the corpus in the page.
  - The rest of `filelook.js` goes with step 111 (Hand on). The reading was not sure of the file's place; the owner answered on 28 December (decision 47): `packages/tool-hand-on`. The stretch itself was never in doubt.
- **Row 4, `templates/filters.js`: the row names `filters.for-ground-values.js`, never made.** Step 41 took what a filter lets through and left the cleaner. Today (36 lines, no door, not strict): lines 5-31, 27 lines.
  - `OF`, `DAYS`, `MON`, `KEY`, `obj`, `list`, `whole`, `word`, `fig`, `clean`, `monthsIn`, `rule`, `figure`. Values alone.
  - `clean` asks `ends`, a rule of the moved half: line 33 takes it back from the made set (`ends = MADE.ends`), which was itself handed `clean`, `rule` and `figure`. Hand `ends` in as a question asked when `clean` runs; neither side calls the other while it loads.
  - Lines 32-35 stay: they make the counting's rules, hang `clean`, `rule` and `figure` on them, and give `PORTAL.filters`. The same three functions, taken once.
  - The script `shell-filters`, with `data-part`, `viewer` 80: every downloaded file carries it. It joins `filters-filter-said-words.js`, right before it and asked by it already: no `cut` name, no script file. That carried file then brings from three parts.
  - What never changes: the last 1 to 60 months, quarters or years, 1 to 400 days or weeks; the largest 1 to 1,000; a top of 1 to 100; a word of 80 letters; a key of 40 letters by its pattern; a month as `YYYY-MM`; two ends the wrong way round are turned.
  - 22 files name `filters.js`; most load it after its made script and need nothing. `tools/check-filters.mjs` line 9 ("it reads no page, no store and no clock") reads `filters.js` and two files of other parts: it stays green and holds less.
- **Row 5, `templates/grid.js`** (640 lines, no door, strict; in the tag `view-lib-kpi`, with `data-part`): lines 262-307, as the row says, 46 lines. The row says step 38 took stretches out before: it took none (its row 9 stayed whole), so the lines are the reading's.
  - From the note "a table of typed cells (edit mode)" to the closing brace of `less`: `table`, `PASTED`, `line1`, `plain`, `split`, `paste`, `more`, `less`. Values alone.
  - `PASTED` remembers the last text split from nothing, and is emptied from outside the stretch: `grid.kit.pasted` (line 634, between the marks a downloaded file leaves out), asked by `gridsheet.js` (lines 1225, 1226, 1268). One memory, made once; `pasted` is a function of the made set.
  - Line 597 asks `paste` as a person pastes; line 638 hangs `table`, `paste`, `plain`, `more`, `less`. `gridsheet.js` and `cells.js` ask `grid.paste`, `shell/documents.js` asks `grid.plain`: the names stay on `PORTAL.grid`.
  - **It changes the print of the code, once.** Any letter changed in the tag `view-lib-kpi` gives every dashboard's kept answers another root: they are worked out once more at its next opening (`ground-keeping.md`, "The print of the code changed, once").
    On `main` it is `81a52c7bfa` (`grep -o 'view-lib-kpi\.[0-9a-f]*' old-studio/site/index.html`). There is no way round it but to leave the row. Say `main`'s and yours, and show on the largest dashboard of the example: worked out once, then all found, the same words each time.
    The coordinator tells the owner before it merges. No other open move changes that tag; step 55 will, and is never open beside yours.
  - The made script: inside `view-lib-kpi`, before `grid.js`. Say which: one of its own (one `cut` name), or one that stands there. A downloaded presentation carries the tag; no downloaded dashboard carries `grid.js`.
  - What never changes: 32,767 letters a cell; a new line in a cell is one mark; three by three when none came; every row as wide as the widest; nothing past the place's limits; a cell in quotes is one cell.
  - 19 files name `grid.js`. `tools/check-grid.mjs` line 17 reads it alone, and line 24 ("the pure part names no page") holds less once the lines have left; `tests/test_budgets.py` line 74, `tests/test_cells.py` lines 53, 116, 214, 229, 307 and `tests/test_sheetface.py` lines 52, 60 read its text.
    `sourcekit.mjs` (line 12) and 15 more programs name `grid.js`: each that loads it by itself needs the made script before it. Count them by running, before the plan is sent.
  - Lines 75-260 are row 9 of step 38, which stayed; the rest goes with step 77 (the table).
- **Row 6, `templates/handle.js`: the row names `handle.for-ground-values.js`, never made.** Step 42 left the cleaner. Today (41 lines, no door, strict): lines 25-35, 11 lines.
  - `LIM`, `NM`, `isObj`, `one`, `fin`, `pct`, `by`, `marks`. Values alone.
  - Lines 36-40 stay: line 37 hands `one`, `fin` and `marks` to the counting's rules; line 40 hangs `PORTAL.handle`, with `LIM.slice()` and `NM`. `views/lib/widgets/forms.js` asks it.
  - The script `shell-handle`, with `data-part` (a downloaded presentation carries it, no dashboard). It joins `handle-sentence-if-plan.js`, right before it: no `cut` name, no script file.
  - What never changes: -50 to 50 per cent, whole; 24 names; a name of 60 letters; no zero; a name once.
  - `tests/test_handle.py` (line 27) and `tools/check-handle.mjs` (line 10 reads `handle.js`, line 13 "no page, no clock, no chance" holds less).
- **Row 7, `templates/ingest.js`: the row names `ingest.for-ground-values.js`, never made, and it is the large one.** Steps 48 and 50 took the readers and the store and left the record's rules. Today (1,298 lines, no door, one closed function, not strict): three stretches, 564 lines.
  - 52-63 (12 lines): a column averaged by an act on its form: `pgPer`, `pgBare`, `pgNoted`.
  - 528-607 (80 lines), newer than the reading: another table of a kept sheet counted: `CHOSEN`, `READING`, `IN_LOOK`, `pgPerWorn`, `pgLookOf`, `pgRaw`, `pgFile`, `pgTurn`, `pgOthers`, `pgSleep`, `pgCounted`. Line 581 sets `JOBS.counted` while the script loads: it stays.
  - 698-1169 (472 lines): a newer file under the page's keys, rows added, a kind changed: `pgKind` to `pgRekind`, 29 functions, with `KNEW`, `MET` (a `WeakMap`: it remembers) and `PG_CARRY`.
  - **It is no cleaner alone.** The stretches name `PORTAL` at eleven lines (605, 771, 777, 886, 907, 915, 935, 945, 962, 1048, 1063), `Date` at three (983, 984, 987), `window` at two (717, 867), `Blob` and a promise at line 585.
    They ask about fifty names of the reader (`READS`, lines 36 to 49; `has`, `pgLow` and `I_MON3` stand there since step 48), and the reader is handed five of yours: `pgBare`, `pgFile`, `pgOthers`, `pgKept`, `figForm` (line 21).
    `ground-values` never brings `ground-reading` in: every one is handed in by the old line. Lines that ask the page or a clock stay, or are handed in as questions. Expect the row to move in part; say which functions.
  - `PORTAL.ingest` (lines 1188 to 1297) hangs 17 of the names; lines 64-527 and 608-697 (the five fixed readers, left behind) ask some. The reader beside the page runs both scripts of the tag `shell-ingest` as one text: a piece in that tag is there too.
  - The script `shell-ingest`, no `data-part`, `never` in a downloaded file. The piece joins `ingest-file-plain-values.js`, right before it: no `cut` name, no script file.
  - **It changes the mark of the rules, once.** `ingest.js` and `ingest-file-plain-values.js` are two of the ten names (`RULED` in `old-studio/engine/build/portal.py`, line 22).
    Any letter changed in either, a note too, gives `PORTAL.RULES` another value, and every kept source is worked out anew once as it is opened.
    On `main` it is `1715656891` (`grep -o 'RULES: "[0-9a-f]*"' old-studio/site/index.html`). Say `main`'s and yours; open a source kept under `main`'s mark with your build, and one kept by yours with `main`'s: worked out anew once, the same figures, nothing said.
    **The second part of step 54 changes the same mark and is being built now. Two moves that change one mark are never open at once: row 7 waits until that one is merged.** The coordinator says when, and tells the owner before yours merges.
  - 68 files of `old-studio/tests/` and `old-studio/tools/` name `ingest.js`. Those that load it load its made script already; those that read its text for a moved line hold less or turn red. Count both by running.
- **Rows 8, 9 and 10, `judge.js`, `masters.js`, `newer.js`: each names a `*.for-ground-values.js` file, never made.** Step 41 left the cleaners. All three are strict, with no door, and **none is on the page**: they stand under `beside` in `old-studio/engine/scripts.json` ("not on the page yet").
  No tag, nothing in a downloaded file, no weight before the first screen. Only their own check programs run them.
  - Row 8, `judge.js` (106 lines): lines 15-102, 88 lines: `has`, `list`, `isObj`, `fin`, `low`, `said`, `tidy`, `header`, then `val`, `named`, `texts`, `cond`, `tree`, `flat`, `levels`, `rule`, `clean`, `loose`.
    Lines 21 and 22 ask the page (`P.sources.tidy`, `P.sources.header`): they stay, handed in. Line 14 takes `OPS`, `DOS`, `KEY`, `MOST` and `span` back from the counting's rules, which line 12 hands nine of your functions: questions, asked when a rule runs.
    The whole file stands between the marks a downloaded file leaves out. It joins `judge-rule-sentence-read.js`. `tools/check-judge.mjs`: line 18 reads the text of `judge.js` with three files of other parts, and line 378 looks in it: it holds less.
  - Row 9, `masters.js` (68 lines): lines 19-58, 40 lines: `LONG`, `arr`, `name`, `text`, `said`, `nothing`, `clean`, `take`, `accept`, `leave`, `add`, `entries`, `listed`. `nothing` asks the page (`P.profile.empty`): handed in.
    Lines 60-67 stay: they hand `nothing`, `clean`, `entries` and `listed` to the counting's rules and hang six names. It joins `masters-sentences-three-languages.js`. `tools/check-masters.mjs`: line 16 reads the text, line 26 looks in it and holds less; line 24 holds that no page names it.
    What never changes: a name as its source writes it, never cut; a key of 80 letters; 200 letters for what a person types; a pair once, the later one wins.
  - Row 10, `newer.js` (54 lines): lines 14-50, 37 lines: `EX`, `MOST`, `SAYS`, `list`, `tidy`, `text`, `int`, `num`, `example`, `clean`, `keep`. Line 14 also takes `KINDS` and `WORDS` from the moved half: they stay there, and `KINDS` is handed in.
    Lines 52-53 stay. It joins `newer-sentences-three-languages.js`. `tools/check-newer.mjs` (line 14 reads the text, 209 looks in it and holds less, 211), `tests/test_newer.py` (28, 36, 40), `tools/check-served.js` (44027).
    What never changes: `v` is 1; 80 finds, 3 examples each, 4 sentences an example; texts of 40, 60 and 120 letters; the finds in the order of their kinds.
  - For all three, and for rows 4 and 6: when these last lines have left, what is left of each old file makes the set and hangs it. Each carried file then brings from three parts (`ground-counting.md`, "Seven pieces joined the made script of words").
- **The mark of the rules and the print of the code, row by row.** Rows 1, 2, 3, 4, 6, 8, 9 and 10 touch none of the ten names of the mark, and stand in neither tag the print is made of (`view-lib-kpi`, `shell-exact`).
  With them alone the mark is `main`'s and the two tags are `main`'s, byte for byte: say so, with the command. Row 5 changes the print; row 7 changes the mark. No piece of another row may join a script under the mark or in those two tags.
- **The page's 119 script files of a ceiling of 120** (`ls old-studio/site/js | wc -l`; `scriptFiles` in `old-studio/tools/perf/budgets.json`). A made script inside an existing tag adds none, and this step uses none. If your move would add ANY script file, stop and ask before you carry.
- **The helpers are counted**: 90 names that begin with `cut` (`grep -c '"cut[A-Z]' apps/bridge/src/names.json`) and 79 thin lines (`docs/status.md`; `node tools/move-helpers.mjs` says 68 until step 320 mends its count). Say both, before and after.
  My reading: three new `cut` names at most (rows 1, 3 and 5), no thin line. For each new one say why no made script that stands could carry the piece.
- **Where each made script stands**: the order of every existing script stays exactly as it is. A made script is read before the script its piece was cut out of, in the same tag; a line that hands on, never a change of order.
- **A set made by a line is not there before that line.** The old functions were there from their script's first line. Show for each piece that nothing asks earlier while its script loads.
  Right after each cut, before any check: the compiler's look for missing names, beside `main`'s (`ground-words.md` says how).
  **Look at the name you take the set into**: `grep -c "\bNAME\b"` first; a second `var` of one name replaces the first without a word. A cleaner stands in a closed function of its own, also where nothing is handed in (`ground-values.md`).
- **No colour and no currency's sign stands in a part's files** (`tools/check-shape.mjs`): not in code, a test or a comment. Where a test needs one, make it from its number.
- **Since step 310 every made script is written in older words and shortened** (`docs/reference/notes/the-bridge.md`). A check that looks in a made script for what must NOT be there can go blind when the words change: lay the fault in and see it turn red.
- **What must arrive before the first screen** is held at 6,430 KB (`tests/test_split.py`, `beforeAppKB`); `main` stands at about 6,358.5 KB by the coordinator's count. All your tags but `shell-editor` arrive before it; rows 8 to 10 weigh nothing there.
  A moved piece weighs about what it weighed; each made script of its own adds about 1.9 KB. Three of them are 5.7 KB. **Before yours reaches 6,365 KB, stop and tell the coordinator.** Say what `main` and your branch measure. Never change the limit.
- **One nudge of a slide** counts 29,773 calls on a quiet `main`, of a ceiling of 30,000, and its Undo 28,388; a scroll through data counts 83,392 (`tests/test_budgets.py`; the coordinator's counts). A question handed in is a call each time it is asked, and so is a thin line.
  Take each name once as the script is read. Measure BEFORE you push a carried script, quiet, `main` beside yours (the notes say how, in ten seconds). **Not one call more on a nudge, on Undo or on a scroll than `main`'s**: if any is more, stop and tell the coordinator.
- **A downloaded file carries after your move exactly what it carried before**, and the bridge's own code for a made script that goes the way its old file went (row 3), nothing else. If the program wants to add more to either, stop and tell the coordinator the bytes.
  Open a downloaded dashboard and a downloaded presentation yourself: a filter, the band with a logo, a table.

Before you cut, send the coordinator your plan in ten lines, and wait for the coordinator's word:
how many pull requests, with the risk of each; row by row whole, in part, stays, and why, with today's lines and the step it goes with; for each piece what is handed in and by whom, and that no rule pays a call more;
which made script carries each piece, where it stands, and how many script files and `cut` names it adds; whether the mark of the rules or the print of the code changes, in which pull request, and how that is shown;
how the logo's rule stays one with the store's; the limits and forms that never change, with a kept test for each; that each downloaded file carries after exactly what it carried before;
which older checks you expect to need a line, grouped by kind; and what your move adds before the first screen, to one nudge of a slide, to Undo and to a scroll.
**The coordinator's advice, yours to weigh: three pull requests, one after the other** (never two workers in one part).
The first, yours: rows 4, 6, 8, 9 and 10 (small and pure, each joining the made script its old file asks already, 203 old lines), row 1 (38 lines), row 2 (most likely it stays) and row 5 (46 lines; the print of the code changes once, proved alone).
The second, a new worker's on `-2`: row 3, the door from outside (154 old lines), with its twin in the store and the checks that hold them one; its reviewer reads nothing else.
The third, a new worker's on `-3`: row 7 (564 old lines, in part), the one place the mark of the rules changes, and only after the second part of step 54 is merged.
The groups share no old file, no made script and no mark. Two pull requests are right only if row 3 goes with the first; row 7 is always apart, for it waits. If row 5's proof of the print takes long, it goes with the second.

## 4. What not to do, and who else is in these files

- What a person sees does not change, and nothing a person kept is read otherwise, written in another form or found no longer.
- **Cleaned by one build beside the other, letter by letter, in a real browser.** The same address for both builds, and only the files behind it exchanged; what each cleaner gives is written out as text (`JSON.stringify`) on both and compared. For each kind:
  - a filter of every kind kept on a dashboard and on a data source's table (a list, a time that moves on in months and in days, from one day to another the wrong way round, the largest, at least and at most, begins with, a top by a key), the page loaded again;
  - a basket: 40 pieces and a 41st, one piece twice, a chart's description too long, a tile of each size, emptied and kept; the same `portal.basket` in the small store;
  - a table typed into: text pasted from a spreadsheet with tabs, new lines, quotes and a cell of several lines, past the place's limits; a row and a column added and taken away at the limit; a handmade sheet asked the same paste three times;
  - marks dragged on a chart: 24 and a 25th, 51 per cent, zero, a name twice; on a dashboard and on a slide, and in a downloaded presentation;
  - a logo given as a page and as a drawing with what must not come through (a script, a handler, a style sheet that fetches, a link, a picture from elsewhere, an address spelt with references) and a sound one, an animated one;
    a backup restored and a copy continued from a drive that hold each (`keptRules`); a downloaded dashboard and presentation with the band; and the same logos sent to the store (`node tools/check-store.mjs`, as it stands): one answer;
  - a data source given a newer file (a column more, one gone, one renamed, money in another currency, a unit changed), rows added, a column's kind changed there and back (a figure, a grouping, the month, averaged, left out), another table of its sheet counted and the first again:
    kept by `main`'s build and opened by yours, and kept by yours and opened by `main`'s: the same cells, the same figures, the same words;
  - a source kept under `main`'s mark of the rules opened by yours, and the other way (the pull request of row 7); a dashboard's kept answers under `main`'s print and yours (the pull request of row 5).
  - Say in the pull request, row by row, what was cleaned, by which build, and that the two texts are the same. Read what is kept after the act, not only the count; print how many a reading found. A case you could not try is named as not tried.
- No older check and no older test of any part is changed, removed or skipped. Run `node tools/old-checks.mjs` before every "built". An old check that loads one old script alone turns red when a piece leaves it and is right once it is handed the made script too;
  one that stays green can hold less (the notes say how to find those: note every opening of your old files by a check, then look at each reader by eye, and show it what it forbids, laid into the moved lines, in the check's own planted form).
  The checks named under each row above were found by `grep -rlE` over `old-studio/tests` and `old-studio/tools` on 2 January. Run all the old check programs, not those a search finds.
  You do not change one. Name each in the pull request with the exact line it would need; your reviewer decides (check behind, or the work wrong), posts the "Check behind" comment on the pull request itself and sends you its lines word for word. Only then you change exactly what it names.
- Nothing outside the rows of your step is moved. No other part is made. `tools/move.mjs`, `tools/bridge.mjs`, `apps/bridge/src/index.ts`, `old-studio/engine/`, `old-studio/functions/`, every other part of `packages/`
  and the guards (`tools/check-shape.mjs`, `tools/check-tiers.mjs`, `tools/old-checks.mjs`, `tools/old-studio-checks.mjs`, `tools/plan.mjs`, `tools/memory-check.mjs`) are used as they are.
- **Nothing written twice is made one here** (the step's "Not included"; stage 8). The store's copy of the logo's rule stays as it is, beside the page's.
- Do not edit `CLAUDE.md` (the project's), `AGENTS.md`, the status file, the status report, `docs/history/` or `docs/plan/`. Where a row is wrong or stays, you tell the coordinator what "Rows that stay" and "Tried" should say, and the coordinator writes it.
- Add no second repository to your session. No key, token or real sign-in is asked for or used.
- **A fault of the app found on the way is told to the coordinator and not mended**: it becomes a step for after the move. A cleaner that looks too loose or too strict to you is carried as it is, and told.
- **Who else is in these files.** None of your ten old files is in another move's hands today. You meet others at these places:
  - The second part of step 54 (Links; branch `claude/step-54-links-move-1-of-2-2`): `formula.js`, `shell/archive.js`, `shell/documents.js`, joining `shell-keeping-rules.js`. It changes the mark of the rules: your row 7 waits for its merge.
    `shell/documents.js` asks `PORTAL.grid.plain` (row 5): each side leaves the other's line as it is.
  - The third part of step 53 (Keeping, not started): it joins `shell-keeping-rules.js` and `keeping-app-alone.js`. `collect.js` asks `keeping-app-alone.js` (line 55): you leave that line's question as it is, and row 1 does not join that script.
  - Step 64 (`endless.js`) and step 62 (`assist.js`, a new part `ground-host`): none of your files, and no made script of yours. Step 55 (Links, not started) will change the tag `view-lib-kpi`: never open beside your row 5.
  - Every move changes the same made lists: `apps/bridge/src/names.json`, `apps/bridge/package.json`, the lock file, `old-studio/engine/scripts.json` with what is made from it, `docs/reference/where-every-file-goes.md`, the built page's marks.
    The rule of the join: whichever is merged later keeps `main`'s `apps/bridge/src/names.json` with its own names added, takes `main` in,
    runs `node tools/bridge.mjs --write --with <that file>` (`--check` is red for a carried name that lost its "moved"), writes the doors anew with `python3 -m engine.doors --write <the files>`,
    never mends a made list or a carried file by hand, runs its checks again, and pushes once; its reviewer looks at the join. An older check both sides changed is joined by hand so that both sides' decided lines stand. The coordinator tells you each time.
    **Two moves that each add a file raise the same counts in `where-every-file-goes.md`** ("The numbers": 2,281 rows and 110 files moved today), and git joins equal numbers silently, one too few: after each join, count them from the rows.
    After taking `main` in with a new part: `npm install`, or the session's own gate is red.
- **By the owner's word and what the last moves taught** (decisions 82 to 85 and 88; "What every coordinator of the move does" in `docs/reference/how-the-move-goes.md`):
  - "A row never stays only to save work on checks. If that is the only reason, it moves." Whatever you leave behind needs a reason that is not about checks, written for "Rows that stay" in the form "- Row N (`file`), in part: <what stays and why>. With step <number>, <what that step takes>."
    The rest of each file goes with: `collect.js` step 131; `editor/hero.js` step 119 (and 96, 99, 132 for their stretches); `filelook.js` step 111; `grid.js` step 77. What is left of `filters.js`, `handle.js`, `ingest.js`, `judge.js`, `masters.js` and `newer.js` has no step: say which you advise.
  - Where a check would hold less after your move (it stays green and tests less), name it in plain words in the pull request, with the line that makes it whole. The part's own tests are no reason to pass such a check over.
  - Push to your branch after each finished piece, with no pull request until the step is ready. Once the pull request is open, each push starts GitHub's checks anew: push once for each round.
  - Say the size of the page and of a downloaded dashboard and presentation, before and after, and the count of names that begin with `cut` and of thin lines.
  - Count exactly: files, tests, right answers, programs run, cases proved. Never "about".
- `bridge.mjs --check` holds the downloaded files, but not a handed script that asks an old moved name while it loads: line 543 of `filelook.js` and the last lines of `filters.js` are such lines. That is why you open the two downloaded files yourself.
- Since step 302 the program refuses a hand-cut piece at its first carrying (the list does not know its name yet); the same command a second time carries it. `--write` remembers: a list written once with a wrong row marks it "moved" the next time; take `main`'s list back and write it anew.
- Run no long check by hand: not all the old Studio's unit checks, not the full walk. GitHub runs the unit checks on your pull request (about 14 minutes). Each push starts them anew.
  One file of them you do run, whole and alone, before "built": `tests/test_budgets.py`.
  Your session cannot rest with changes that are not pushed: keep what waits for a decision outside the project's folder, commit when all is decided, and push once.
- A choice that is the owner's goes to the coordinator as a question, the recommended answer first. Carry on with what does not depend on it.

## 5. The checks

On your last commit, with their counts in the pull request, each count exact:

- `npm run types`, `node --test "packages/ground-values/test/*.test.ts"`, `node --test "tools/*.test.mjs"`, `node tools/check-shape.mjs`, `node tools/check-tiers.mjs`, `node tools/gate.mjs --ci`.
  Where your piece joins a made script of another part, that part's tests too: `packages/ground-counting`, `ground-words`, `ground-reading`, `ground-formulas`, and `apps/bridge/test/*.test.ts`.
- `node tools/build-page.mjs` and `node tools/bridge.mjs --check`. In `old-studio/`: `python3 -m engine build`, `python3 -m engine.scripts --check`, `python3 -m engine.doors`.
- `node tools/old-checks.mjs`, and `tests/test_budgets.py` whole and alone: before every "built".
- Say exactly which built files differ from `main`'s and why, and that every other one is the same, byte for byte. Say the mark of the rules and the print of the code on `main`'s page and on yours.
- All the old check programs once (two at once; `check-twotabs`, `check-totalacts` and `check-twice` alone, they need the machine's memory), each with `main`'s count of right answers or named. Say how many programs you ran.
  `check-filters.mjs`, `check-grid.mjs`, `check-handle.mjs`, `check-judge.mjs`, `check-masters.mjs`, `check-newer.mjs`, `check-filelook.mjs`, `check-store.mjs`, `check-kinds.mjs` and `check-sources.mjs` are among them, by their names.
- The blocks of the walk and the pressed points of this part, never the full walk: choose them by their first lines (`node tools/old-walk.mjs --only "<words>"`), name each, and say which were red on `main` too.
- In a browser, beside `main`'s build, going into the shadow roots: home with its band and a logo, a dashboard with a filter, a table and the basket, a data source's sheet (a paste, a newer file, a kind changed), a slide's editing screen and the band's,
  Settings with a theme's logo, a downloaded presentation and a downloaded dashboard: the same in every element's words, with no error. A picture of each in the pull request. Look at the pictures, not only at "the same".
- What section 4 asks: cleaned by one build beside the other, letter by letter, for each kind.

## 6. The report

To the coordinator's session, in ten lines at most: the pull request; which rows moved with the program, which by hand, which stayed and why; which built files differ, and whether the mark of the rules or the print of the code changed;
the checks with their exact counts; every older check that is red and the line it would need; what was red and what you did about it; what is broken, unfinished or not checked. The details stand once, in the pull request.
Say in your first line, word for word, whether the app told you at your start "The locks are on". Report "built" as soon as the pull request is ready: your reviewer starts then, while GitHub runs.

## 7. The model

`claude-opus-5-6` at `xhigh`, named by your start. Why more than the least: a move changes what runs, a cleaner stands before everything that is kept, and one row of this step is a door from outside.
