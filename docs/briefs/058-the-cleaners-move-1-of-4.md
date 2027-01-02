Step 58: The cleaners: move 1 of 4

- Build: the move. Its status file: `docs/status.md`.
- Coordinator: `session_01R7sWUM1cUyQGuyP3sUPacT` (the sixth). You report there, and ask there.
- Branch: `claude/step-58-the-cleaners-move-1-of-4`, your ONLY branch. Pull request: "Step 58: The cleaners: move 1 of 4". It holds step 58 alone, 10 rows.
  A lock holds a session to one branch, and refuses every commit once a pull request of that branch is merged (`tools/one-step.mjs`).
  If the step comes in two pull requests, you build the first alone, and a NEW worker builds the second on `claude/step-58-the-cleaners-move-1-of-4-2`. It reads this brief and your notes.
- Model: `claude-opus-5-6` at `xhigh`. More than the least, because a move changes what runs, and a cleaner stands before everything that is kept: one that reads a value otherwise changes what every page shows.
- Step 58 waits for steps 42, 43, 49 and 56, all merged (56 last: pull request 174, `4a4a289`). The part `packages/ground-values` does not stand yet: you make it.
- Written on 2 January 2027, on `main` at `4a4a289`. Every number here is `main`'s of that hour, each with the command that gave it or the page it was read from: look again after you merge `main`.
- The step's rows may be put right after this brief was drafted. Where this brief says "the row says", go by the row as it stands when you start; today's lines stand below for every row.
- Rows 6, 7, 9 and 10 of the step were put right on 2 January 2027, after this brief was drafted. By the coordinator's word: two pull requests; the first is the part with rows 10, 6, 8 and 9; the second, rows 5 and 7, by a NEW worker on `-2`.
  Row 10 changes the mark of the rules once; the second part of Links does too, so that one starts only after this first pull request is merged.

## 1. Why

It builds step 58, `docs/plan/058-the-cleaners-move-1-of-4.md`. Read its top and "What is always true" in `docs/blueprint.md`, and no other step.
Every line of "Good looks like" and "Ifs and buts" is yours to make true. What the reading found for this part: `docs/materials/reading/ground-values.md`.
Read first "The owner's rules for the move" in `docs/reference/how-the-move-goes.md` and "Project rules" in `CLAUDE.md`: stability comes first, and they hold for you.
Read on that page, whole: "How one part moves", "How a part is put on the bridge", "A door", "What a moving step has to know, beyond the bridge", "A move with the program" and "Which checks, and when"; `docs/reference/the-framework.md` for what the ground may use;
and, whole, every file in `docs/reference/notes/`: what the moves before you learned is yours to use. Read twice: `ground-sheet.md` (the cleaners stand there today, and how "the same" was proved) and `ground-access.md` (a new part's first move, rows that stay at the web address).
**For the cleaners above all: what is kept is values, and the same values as before.** A cleaner that lets one thing more through opens a door; one that keeps one thing less loses a person's work the next time it is opened; one that reads a value otherwise changes a figure on every page.
Each was written by the build before yours and is read by yours. Where you are not sure, the stretch stays and you ask.

## 2. What the owner will see

- Nothing new on a screen: the Studio opens and behaves as before. A table keeps the same cells, forms, colours by value and filters; a chart on a slide keeps its description; a note on a chart's point, a board's cards, an emblem and a cover's drawing are kept as they were;
  a description an assistant or a person hands in draws the same, with the same words for what is left out.
- In his status report, the step is done, and `packages/ground-values` is a part of the ground.

## 3. What to build

Where it lands (the skill `add-feature`): the new part `packages/ground-values`, "Values and their cleaners", agreed with stage 3, in the shape of a part (`CLAUDE.md`, `package.json`, `src/`, `test/`), copied from `packages/ground-access`, its front door `src/index.ts`.
After making it: `npm install`. Its row in the tiers stands already (`docs/reference/the-project-it-moves-into.md`, "The parts, by tier"; `docs/reference/tier-3-the-ground.md`, line 88), and `tools/check-tiers.mjs` judges a part by the first word of its name: you add nothing there.
The ground may use other parts of the ground only. `ground-values` may bring in `ground-figures` (its types today); it never brings in `ground-sheet`, `ground-counting`, `ground-words` or `ground-keeping`: each of them asks the cleaners, and a circle of two parts is refused.
The carried files in `apps/bridge/src/carried/`, the made scripts in `old-studio/templates/`, the rows of `docs/reference/where-every-file-goes.md`: written by the program, never by hand, except where the notes say a row was by hand and why.

1. **Use the program for the routine**, as "A move with the program" says: `node tools/move.mjs 58 --dry` first, then the four turns of its table. Where a row's lines are not today's, give them: `--lines <row>:<from>-<to>`, the door not counted.
   You write each piece as TypeScript, with its types, doing exactly what the old lines do: no behaviour is changed, mended or tidied, an old fault included. Keep `var` and the old order (`ground-sheet.md`).
   A carried part runs where the old scripts run: nothing newer than they use (no `?.`, no `??`); `apps/bridge/test/what-a-browser-needs.test.ts` holds it.
   `--dry` can say 0 refused where the real run refuses. Do not plan on its 0.
2. **A row the program refuses**: first try to get it cut without risk, as the page and the notes say. Never loosen a refusal, and never change the program to make a row pass. A row it still refuses is yours to judge:
   - it can be moved by hand, exactly as "How one part moves" and the bridge page say, with the same care and the same checks: do so, and say in the pull request which and why (every move since step 44 went mostly so);
   - it cannot leave yet without changing what the Studio does: it stays in the old folder, untouched, and you send the coordinator its row, the program's sentence and your advice. A step with rows left behind is still accepted.
3. **Tests of the part** in `packages/ground-values/test/`, which fail without the piece: for every piece, the old answers. `test/values-alone.test.ts` is copied from `packages/ground-access/test/`, unchanged in what it refuses.
   Compare the new piece with the old one on many values before the old one is taken away, and keep those cases as tests: empty, `null`, a list where a group is expected, a figure as words, `NaN` and the two endless figures, a very long text, a key named `__proto__` or `constructor`,
   a control sign, letters of every script and a sign outside the first plane, a value nested deeper than the cleaner goes, one thing more than its limit holds. **A thing cleaned once more stays as it is**: hold that for every cleaner.
   **Each moved function has a kept test that fails when the function is emptied**: empty each one once, see its test turn red, and say the count. The old lines of a strict file are recorded strict.
   Run the breaks against the tests as they are written, never against the pool they were chosen from, and lay one fault in as a control first (`ground-formulas.md`, "How it was proved").
   **For a cleaner, break every limit by one** (24 letters to 25, 5 columns to 6, depth 6 to 7, 60 keys to 61) and every letter of a pattern: a near miss finds most breaks (`ground-sheet.md`, "How the tests were chosen").
4. **The part's own `CLAUDE.md`** (60 lines at most): what it does, its front door, its checks, what is handed in, and the limits and forms that never change (below); nothing a reader sees in the code.
5. **The notes for the next worker** (decision 77), in a file of their own that begins with you: `docs/reference/notes/ground-values.md`. Only what is new beside the other notes:
   which refusals you met and how each was answered, which old checks load one old script alone and what they needed, what the movers of steps 59 to 61 must know (twelve rows of theirs name a file `*.for-ground-values.js` that was never made), the time it took.
   Hand the program its name with `--also`. You do not write on `how-the-move-goes.md`. A fault or a limit of the program you find is told to the coordinator, not mended here.

The step has ten rows. **Every row was laid against its file on this checkout** (`wc -l`, `cat -n`, `git log -- <file>`, `git diff bb03799 HEAD -- <file>`). Six are right as they stand, one is one line short at each end, and three are stale.
You do not change the plan: the coordinator puts the rows right.
Old lines that can leave: 413 (rows 5 to 9: 175, 43, 154, 21 and 20), and 196 lines that are TypeScript already (row 10). Old lines that stay at the web address: 890 (rows 1 to 4). Moves 2 to 4 of this part are later briefs (steps 59 to 61).

- **Rows 1 to 4, the two files of the web address: they stay whole.** `functions/api/assist.js` (193 lines) and `functions/api/store.js` (1,269 lines) have not changed since they were read (`git log`: one commit each, `bb03799`), so the rows' lines are today's:
  - Row 1, `assist.js` 72-97 (26 lines): `messages`, the check of a conversation.
  - Row 2, `store.js` 78-506 (429 lines; the heading of the emblem's rule begins at line 72): the emblem's rule, the logo's rule, `siteClean`, `basics`, `dash`, `data`, `file`, `sects`, `company`.
  - Row 3, `store.js` 507-917 (411 lines): a theme's canvases, `canvas`, the strict copy of the page's own rule.
  - Row 4, `store.js` 1023-1046 (24 lines; its heading begins at 1017): `templates`, `tvalues`.
  - The program refuses each: "is no script of the old page. The program moves scripts of old-studio/templates/ alone". Right: they run at the web address, which takes the file as it lies, and the bridge carries a part into the page alone.
    Step 56 left its four rows of these files whole for the same reason (`ground-access.md`). So: you do not touch `old-studio/functions/`, and each is written for "Rows that stay", with step 148.
  - The rows say "Step 56 took stretches out of this file before". It took none. That sentence alone makes the program call the lines stale; nothing hangs on it here.
- **Row 5, `templates/assist.js`** (707 lines, no door, one closed function, strict; the script `shell-assist`, alone in its tag, `never` in a downloaded file): lines 27-201, as the row says (175 lines, 16,778 bytes).
  Step 50 changed the file from line 203 on alone (`git diff -U0 bb03799 HEAD`), so the lines have not moved; the row's sentence makes the program ask for `--lines 5:27-201` all the same.
  - What it holds: the lists `KINDS`, `DASH`, `TILE`, `WIDE`, `TOPS`, the limits `MAXS`, `MAXP`, `MAXT`, `MAXR`, `MAXC`, the words `FORM` and `PART`, and `bad`, `one`, `many`, `wide`, `cell`, `isNum`, `grid`, `plural`, `KEY_RX`, `loose`, `clean`, `cleanPart`, `cleanDeck`,
    `cleanTiles`, `cleanDash`, `cleanTile`, `keyed`, `words`, `cap`, `tileWords`, `shape`, `csv`.
  - One line in it is the page and no cleaner: `coarse` (line 185, `G.matchMedia`). It stays. Nothing else in the stretch names the page (`grep -n` for `PORTAL.`, `G.`, `document`, `localStorage`, `Date`).
  - Lines 203 on stay (the panel, the conversation, who answers), with steps 62 and 115. They ask the stretch at 18 lines (`bad`, `one`, `many`, `plural`, `cap`, `isNum` and more), and `PORTAL.assist` (line 697) hangs `clean`, `words`, `tileWords`, `shape`, `keyed`, `csv`, `isNum`:
    the same names, at the same moment, each taken once from the made script as a value. Two old files ask them.
  - `words`, `tileWords`, `plural`, `FORM` and `PART` are what a description will make, said in words (English alone). Say in your plan whether they go with the cleaner or are words for another part; the sentences `clean` gives for what is left out go with it, letter by letter.
  - `isNum` (line 44) holds the signs of three currencies in a pattern. No such sign may stand in a part's file (`tools/check-shape.mjs`): write each by its number in the pattern, and hold with a kept test that the pattern takes what it took.
  - `loose` reads a description as people paste it (code fences, curly quotes, a comma before a closing bracket): "The same text always reads the same". Hold it with the row's own cases and yours.
- **Row 6, `templates/board.js`: the row is stale.** It names `old-studio/templates/board.for-ground-values.js`, which was never made (`ls old-studio/templates/*.for-*`: two files, neither this one). Step 42 left the stretch in `board.js` and says so under its "Rows that stay".
  - Today (76 lines, no door, strict; the script `shell-board`, after the made script `board-foot-words-three.js`): lines 28-70, 43 lines:
    `COLS`, `DAY`, `isObj`, `text`, `pct`, `copy`, `clean`, `cols`, `names`, `rules`, `parse`, `row`, `table`, `col`, `move`, `next`. Values in and out, nothing of the page.
  - Lines 71-75 stay: the line that makes the sums (`boardRules({ cols, row, col })`, in `ground-counting`, handed three of your functions as values), `says`, and the line that hangs `PORTAL.board`, fifteen names in the old order.
    `boardRules` is handed your functions by the old line, as today: `ground-counting` never brings `ground-values` in. No later step names what is left of `board.js`: say which you advise.
  - What never changes: a board of 2 to 5 columns, a name of 24 letters, a per cent from -100 to 200, 200 boards and 200 places a board, the key `<page>|<chart>`, a day as `YYYY-MM-DD`, the three sentences `parse` gives.
- **Row 7, `templates/brand.js`** (452 lines, no door, one closed function, strict; the script `shell-brand`, after the made script `brand-names-words-colours.js`, `never` in a downloaded file): the row is right but for one line at each end.
  It says 217-350 and 383-400; the stretches are 217-351 (the last line of `drawing`) and 383-401 (the third kept rule), 154 lines.
  - 217-351: the emblem's rule (`EM_MAX` to `emClean`, between its two marks at 222 and 332), `clean`, and the cleaner of a cover's or a closing slide's drawing (`DR_EL`, `DR_AT`, `DR_MEMO`, `DR_RULE`, `drawing`).
  - 383-401: `filesRule`, `isObj`, `keptRules`. Lines 400 and 401 ask the page (`G.PORTAL.core`, `siteClean`, `siteFoot`): they stay, and `keptRules["@files"]` is set by the old line to your function. `PORTAL.workspace.clean` asks `keptRules` of every script: the same object, the same three names.
  - **It is a door from outside.** "A drawing someone gives is read, never searched": no script, no handler, no style sheet, no link and no picture from elsewhere comes through, an address names a part of the drawing alone, every id gets a mark of its own (`emb-`).
    The limits: 2,200,000 letters (8,000,000 for a kept drawing), 40 deep, 20,000 elements, 200,000 letters a value. "The answer read again gives itself." Not one element, attribute or letter of a pattern more or less.
  - **One text in two places, held by two older checks.** `tests/test_doors.py` (lines 36, 37 and 55) holds that the text between the two marks is the same in `brand.js` and in `functions/api/store.js`, and that `clean` stands in `brand.js`;
    `tools/check-store.mjs` (lines 310 to 313) cuts both texts and runs both on one corpus. The store's copy stays (row 2). Once the page's copy is TypeScript the two are no longer one text, and both checks are red.
    That is no reason for the row to stay (decision 82), and it is a real question: the promise "the page and the store give one answer on every drawing" must hold AFTER the move as firmly as before.
    Say in your plan how it is held (the part's file and the store's run on one corpus, the store's text compared with yours once the types are off, or another way), and the exact lines the two checks would need. Your reviewer decides; you change neither.
  - `DR_MEMO` remembers the last 48 drawings: one of it, made once. `ground-words` already offers a name `emblem` in this made script (`mark` in `brand.js`, line 37): your names are others.
  - Lines 53-119 are row 3 of step 107, and what else is left of `brand.js` has no step yet (`docs/status.md`): leave both.
- **Row 8, `templates/callouts.js`** (98 lines, no door, strict; the script `shell-callouts`, alone in its tag, which a page and a downloaded file get only where a chart holds a note: `asked`, by `co`): lines 22-42, as the row says; the file has not changed since it was read. 21 lines.
  - `LIM`, `name`, `words`, `clean`, `ways`. `name` asks `PORTAL.canvas.partName` each time, after looking whether the canvas is there: a question handed in by name, asked inside the part as often as today and no oftener.
  - `LIM` is one object: `place` and `lay`, which stay (step 82), read `LIM.w` and `LIM.gap`, and `PORTAL.callouts.LIM` hangs it. The very object, never a copy.
  - What never changes: 6 notes a chart, 80 letters on two lines at most, a point once, `{ p, t }`.
- **Row 9, `templates/canvas/tabletools.js`: the row's lines are stale.** It says 416-432; steps 38 and 47 took stretches out since. Today (360 lines, door 8, a part of the canvas): lines 340-359 as the file lies, 332-351 without the door, 20 lines: `namedInks`, `chartPlain`, `plain`.
  - They ask `isObj` and `HEX` of `canvas/model.js` (step 61 takes that file): handed in by the old line, as values.
  - The door offers `chartPlain` (asked by `canvas/objects.js` at three places, as it cleans a chart on a slide) and `plain` (asked by `canvas/files.js`): both names stay declared in `tabletools.js`, so no other door changes.
    Seven more files outside the canvas name one of the two words (`grep -rl`): look at each, and say who asks yours.
  - **The canvas cleans a slide on a nudge and on Undo, and a chart on it asks `chartPlain`.** Take each name ONCE as the script is read (`var chartPlain = …`), never through a thin line that pays a call each time. See the limits below, and "A set made by a line".
  - What never changes: a text of 600 letters, 60 keys and 60 entries, 6 deep, a key of 40 letters by its pattern, never `__proto__`, `constructor` or `prototype`; a member's colour by its name of 200 letters at most, written in capitals.
- **Row 10: the row is stale, and the answer stands in the status file.** It names `old-studio/templates/cells.for-ground-values.js`, never made. Step 43 wrote the cleaners as TypeScript at once, alone in a file, for this step: `packages/ground-sheet/src/cells-cleaners.ts`
  (196 lines, 19,154 bytes; `cellsCleaners(ask)`, which gives 20 names: `NFS`, `CVS`, `NF_P`, `NF_NG`, `NF_FR`, `CV_OP`, `HOUR`, `FLS`, `MO`, `nfOf`, `cvOf`, `edgeOf`, `cellOf`, `table`, `tidy`, `tkeys`, `dvOf`, `dayAlone`, `monthKey`, `flOf`).
  - **Take that file whole into `packages/ground-values/src/`, under its name, offered through your front door; `packages/ground-sheet/src/cells-table-rules.ts` (lines 7 and 8) then brings `cellsCleaners` and `CleanersAsk` in from `@madav-studio/ground-values`.** Not one statement of it changes.
    `cells.ts` (line 13) takes the type `Edge` from there too; `ground-sheet`'s front door no longer offers the cleaners and their six types (look first who asks them: today nobody outside the part);
    `packages/ground-sheet/package.json` names the new part; line 16 of `packages/ground-sheet/CLAUDE.md` is made true. These are the only lines of `ground-sheet` you touch.
  - **"Holding" stays with the sheet.** The row says "holding, cleaners". Holding (`cells.js` 158-418 as it stood, now inside `packages/ground-sheet/src/cells.ts`) and the rest of the sheet ask each other, 45 names one way and 11 back:
    it cannot go to `ground-values` without a circle between two parts (`ground-sheet.md`). Written for "Rows that stay": it stays for good, and no step takes it.
  - The program refuses the row (its file is no script of the old page). It is moved by hand, and `where-every-file-goes.md` gets its row by hand.
  - `packages/ground-sheet/test/cells-cleaners.test.ts` and `test/old/cells-cleaners.json` ask the cleaners through `cellsTableRules`: they stay where they are, unchanged, and pass as before.
    Your part gets tests of its own that ask `cellsCleaners` directly, with stand-ins of its own for what is handed in.
    `packages/ground-sheet/test/cells-table-rules.test.ts` (line 40) reads every file of that part's `src/` and asks for three at least: four are left, and it holds the cleaners no longer. Your `values-alone.test.ts` holds them then: say so.
  - **The proof that costs a minute** (`ground-sheet.md`): take the types off both files with TypeScript and compare the statements; then the made script `cells-table-rules.js` of `main` beside yours, function by function. Say what differs, line by line.
- **The mark of the rules** (`RULED` in `old-studio/engine/build/portal.py`, ten names: `exact.js`, `exact.for-ground-counting.js`, `ingest-file-plain-values.js`, `ingest.js`, `formula.js`, `morefns.js`, `fillfns.js`, `cells.js`, `cells-table-rules.js`, `cells-app-alone.js`).
  If the text of one of them changes, `PORTAL.RULES` changes, and every kept source is worked out anew once as it is opened. On `main` it is `848ead6167` (`grep -o 'RULES: "[0-9a-f]*"' old-studio/site/index.html`).
  - **Rows 5 to 9 touch none of the ten, and none of their pieces may join one.** With them alone the mark is `main`'s, letter for letter: say so, with the command.
  - **Row 10 changes it, once.** The made script `cells-table-rules.js` names each file it is made from (line 7749 today: `// packages/ground-sheet/src/cells-cleaners.ts`), and the order of its pieces may change as well. Not one rule differs, and still the mark is another.
    So: say `main`'s mark and yours; show that the made script differs in those lines alone; and open a source kept under `main`'s mark with your build, and one kept by yours with `main`'s: worked out anew once, the same figures, nothing said.
    If the made script comes out byte for byte as `main`'s, the mark stays, and you say that instead. No name joins `RULED`: it is in a closed file.
- **The made scripts, and the page's 119 script files of a ceiling of 120** (`ls old-studio/site/js | wc -l`; `scriptFiles` in `old-studio/tools/perf/budgets.json`). There is room for ONE more file, and this step uses none: a made script inside an existing tag adds none.
  My reading, for your plan to confirm or correct (the tags and their order: `old-studio/engine/scripts.json`, and the tag itself in `shell.html`):
  - Row 6 joins `board-foot-words-three.js`, which stands right before `board.js` and is asked by it already, through its carried file: no `cut` name, no script file. That carried file then brings from three parts (`ground-counting`, `ground-words`, yours).
  - Row 7 joins `brand-names-words-colours.js`, right before `brand.js`, the same way: no `cut` name, no script file.
  - Row 9 joins `canvas-model-rounding.js`: every downloaded file carries it (`handed`), it stands right before the canvas, and it is NOT under the mark of the rules. No `cut` name, no script file.
    Never `cells-table-rules.js` for this row, and never a made script inside the canvas (`ground-sheet.md`, "A made script inside the canvas is no way out").
  - Row 8: a made script of its own inside the tag `shell-callouts`, before `callouts.js`: one `cut` name. The tag is `asked`: see how `shell-thennow` and `shell-pivot` carry a made script in such a tag, and that a downloaded dashboard with a note gets both files and one without gets neither.
  - Row 5: a made script of its own inside the tag `shell-assist`, before `assist.js`: one `cut` name. Neither is ever in a downloaded file.
  - Row 10: no made script is added or named anew; `cells-table-rules.js` is made again by `node tools/bridge.mjs --write`, and its carried file (`apps/bridge/src/carried/cells-table-rules.ts`) is not touched.
  - So: script files added 0; `cut` names 85 to 87 at most. For each new `cut` name say why no made script that stands could carry the piece. If your move would add ANY script file, stop and ask before you carry.
- **Where each made script stands**: the order of every existing script stays exactly as it is. A made script is read before the script its piece was cut out of, in the same tag; a line that hands on, never a change of order.
- **A set made by a line is not there before that line.** The old functions were there from their script's first line. Show for each piece that nothing asks earlier while its script loads, or make it when it is first asked for (`ground-formulas.md`, "Two faults of this move").
  A name given another value later is never taken back into a name of one's own (`ground-sheet.md`). Right after each cut, before any check: the compiler's look for missing names, beside `main`'s (`tsc --checkJs`; `ground-words.md` says how, ten seconds).
- **A ground part names no page and no store.** `test/values-alone.test.ts` refuses `localStorage`, `document`, `window`, `fetch`, `navigator`, `setTimeout`, `Date`, `Math.random`, `PORTAL` and more.
  `monthKey` in the cleaners names `Date` (a day counted from the first one, which is handed in): see whether `values-alone.test.ts` lets that line pass as it lies (its line 11 says which uses ask for nothing); if not, ask, and do not rewrite the line.
    Never hand in the shared name whole: a question by name, so that the bridge's list still says who asks for what.
- **No colour and no currency's sign stands in a part's files** (`tools/check-shape.mjs`): not in code, a test or a comment. Where a test needs one, make it from its number (`String.fromCharCode`).
- **Since step 310 every made script is written in older words and shortened** (`tools/bridge-older.mjs`; `docs/reference/notes/the-bridge.md`). A made script that cannot be shortened must stand on a short list in a test of the bridge with its reason: if yours is refused, say why and ask.
  A check that looks in a made script for what must NOT be there can go blind when the words change: lay the fault in and see it turn red. A made script writes each sign outside plain letters as a code: a check that looks for such a sign reads the TypeScript.
- **What must arrive before the first screen** is held at 6,430 KB (`tests/test_split.py`, `beforeAppKB`); `main` stands at 6,347.78 KB (the test's own sum, as the signature of step 56 gives it on `4a4a289`).
  A moved piece weighs about what it weighed; each made script of its own adds the bridge's code, about 1.6 KB. Say what `main` and your branch measure. Before yours is 4 KB over `main`'s, stop and tell the coordinator. Never change the limit.
- **One nudge of a slide** counts 29,773 calls on `main`, of a ceiling of 30,000, and Undo 28,388 of 29,000; a scroll through data counts 83,392 (`tests/test_budgets.py`, `old-studio/tools/perf/budgets.json`; the counts as `docs/status.md` gives them).
  227 calls are left on a nudge. Rows 9 and 10 stand on that path: the canvas cleans a slide's things, and a table on it asks the cleaners. A question handed in is a call each time it is asked, and so is a thin line.
  Measure BEFORE you push a carried script (the notes say how, in ten seconds). **Not one call more on a nudge, on Undo or on a scroll than `main`'s**: if any is more, stop and tell the coordinator.
- **The helpers are counted** (decision 84): 85 names that begin with `cut` (`grep -c '"cut[A-Z]' apps/bridge/src/names.json`; 86 once pull request 175 is merged) and 79 thin lines (`docs/status.md`; `node tools/move-helpers.mjs` says 68 until step 320 mends its count). Say both, before and after.
- **A downloaded file carries after your move exactly what it carried before**, and the bridge's own code for a made script that goes the way its old file went, nothing else. If the program wants to add something to either, stop and tell the coordinator the bytes.
  Open a downloaded dashboard and a downloaded presentation yourself.

Before you cut, send the coordinator your plan in ten lines, and wait for the coordinator's word:
one pull request or two, with the risk of each; row by row whole, in part, stays, and why, with today's lines; for each piece what is handed in and by whom, and that no rule pays a call more; whether the mark of the rules changes, in which pull request, and how that is shown;
which made script carries each piece, where it stands, and how many script files and `cut` names it adds; how the emblem's rule stays one with the store's; the limits and forms that never change, with a kept test for each;
that each downloaded file carries after exactly what it carried before; which older checks you expect to need a line, grouped by kind; and what your move adds before the first screen, to one nudge of a slide, to Undo and to a scroll.
**The coordinator's advice, yours to weigh: two pull requests.**
The first, yours: the part itself with row 10 (the cleaners lifted whole, the one place the mark of the rules changes, proved alone) and rows 6, 8 and 9, which are small and pure (84 old lines). If row 9 costs a nudge one call, it waits for the second and you say so.
The second, a new worker's on the branch ending in `-2`, reading your notes: rows 5 and 7, the two cleaners that stand at a door from outside (329 old lines): a description handed in, and a drawing someone gives, with its twin in the store and the two older checks that hold them one.
A fault in what a table keeps is then looked for in one file moved whole, and a fault at a door in 329 lines, each by a reviewer who reads nothing else. One pull request is right only if row 7 proves to need no decision on its two checks; three, if that decision takes long: row 7 alone.

## 4. What not to do, and who else is in these files

- What a person sees does not change, and nothing a person kept is read otherwise, written in another form or found no longer.
- **Cleaned by one build beside the other, letter by letter, in a real browser.** The same address for both builds, and only the files behind it exchanged; what each cleaner gives is written out as text (`JSON.stringify`) on both and compared. For each kind:
  - a table on a slide, on a dashboard and in a data source whose cells wear every form the cleaners know (`num`, `cur`, `pct`, `short`, `date`, `acc`, `text`, `sci`, `frac`, `dur`, `own`):
    whole figures, decimals, below zero in each of its ways, per cents (also a table made before per cents had one meaning, `h`),
    a currency by its three letters, a day, a month, a quarter, a day with its hour, an empty cell, words where a figure stands, a very large figure; edges, colour by value of each kind, a filter of each kind (`v`, `gt`, `lt`, `bt`, `top`, `mo`, `r`, `dye`), a list and a tick;
  - the same table kept by `main`'s build and opened by yours, and kept by yours and opened by `main`'s: the same cells, the same figures, the same month a filter names. **Where a cleaner reads a day (`monthKey`), in English, French and Spanish**; the cleaners say nothing themselves;
  - a source kept under `main`'s mark of the rules opened by yours, and the other way (the pull request of row 10);
  - a chart on a slide with colours by its members' names (a name of two words, letters of several scripts) and an order by hand: kept, the page loaded again, the same description;
  - a note on a chart's point: six notes and a seventh, two lines and a third, a point named twice, a point filtered out and back; on a slide and on a dashboard's tile, and in a downloaded dashboard;
  - a board: cards moved, a column named anew, a rule of 10 and of -100, six columns offered, two with one name, a day decided and taken back; the page loaded again;
  - an emblem given as a drawing with what must not come through (a script, a handler, a style sheet, a link, a picture from elsewhere, something after the drawing's end) and a sound one; a cover's kept drawing; a backup restored and a copy continued from a drive that hold each (`keptRules`);
    and the same drawings sent to the store (`node tools/check-store.mjs`, as it stands): one answer;
  - a description handed in at New, From a description: a presentation, a dashboard, one tile; pasted between code fences, with curly quotes, with a comma too many; a kind not known, a table too wide, a text too long: the same drawing, the same words for what is left out.
  - Say in the pull request, row by row, what was cleaned, by which build, and that the two texts are the same.
- No older check and no older test of any part is changed, removed or skipped. Run `node tools/old-checks.mjs` before every "built". An old check that loads one old script alone turns red when a piece leaves it and is right once it is handed the made script too;
  one that stays green can hold less (the notes say how to find those: note every search a check makes of a text that holds the moved words, on both builds, then show it what it forbids, laid into the moved lines, in the check's own planted form).
  By name (`grep -rlE` over `old-studio/tests` and `old-studio/tools`, 2 January; 214 unit files, 212 programs):
  - `callouts.js`, 2: `test_callouts.py`, `check-callouts.mjs`. `board.js`, 2: `test_board.py`, `check-board.mjs` (its line 9 reads the text of `board.js` alone).
  - `templates/assist.js` or `functions/api/assist.js`, 12: `test_assist.py`, `test_sec.py`, `test_host.py`, `test_slice.py`, `test_menu.py`, `test_canvas.py`, `test_away.py`, `test_doors.py`, `check-served.js`, `check-bringin.mjs`, `load/standin.mjs`, `check-assist.mjs`
    (its line 73 runs `keeping-app-alone.js` and `assist.js` in one box).
  - `brand.js`, 17: `test_site.py`, `test_brand.py`, `test_sec.py`, `test_canvas.py`, `test_theme.py`, `test_opendeck.py`, `test_doors.py`, `test_filefoot.py`, `decks.py`, `check-drawing.mjs`, `check-served.js`, `check-deckfile.mjs`, `check-core.mjs`, `check-template.mjs`,
    `check-store.mjs`, `check-opendeck.mjs`, `check-canvas.mjs`.
  - `tabletools.js`, 10: `test_daycases.py`, `test_sec.py`, `test_core_engine.py`, `test_cells.py`, `test_away.py`, `check-served.js`, `check-cells.mjs`, `table-acts.mjs`, `check-sourceout.mjs`, `check-register.mjs`. 50 files name `canvas.js` (12 tests, 38 tools).
  - `cells-cleaners.ts` by its path in `ground-sheet`, 4 unit files, each red at once when the file moves: `test_cells.py` (line 25), `test_merged.py` (19), `test_keptorder.py` (33), `test_twice.py` (28). Each needs the new path and nothing else.
  - 48 files name `cells-table-rules.js` (5 tests, 43 tools): the script stays where it is, under its name. 22 files name `store.js`: nothing of it changes.
  - More read the canvas as one text or the built page. Run all the old check programs, not those a search finds; `check-store.mjs`, `check-drawing.mjs`, `check-assist.mjs`, `check-board.mjs`, `check-callouts.mjs`, `check-canvas.mjs` and `check-cells.mjs`
    (with `node --max-old-space-size=7000`) are among them, by their names.
  - **The helper `old-studio/tests/moved.py`** (16 lines; 27 unit files ask it, `grep -rlE 'moved\.(left|shell)'`) reads what has left the shell: `shell-keeping-rules.js` and each file of a part it names.
    No piece of yours joins that script, so it reads none of yours, and needs nothing. Do not put a piece there to be read by it.
  - You do not change one. Name each in the pull request with the exact line it would need; your reviewer decides (check behind, or the work wrong), posts the "Check behind" comment on the pull request itself and sends you its lines word for word. Only then you change exactly what it names.
- Nothing outside the rows of your step is moved. No other part is made; of `packages/ground-sheet` only the lines row 10 names. `tools/move.mjs`, `tools/bridge.mjs`, `apps/bridge/src/index.ts`, `old-studio/engine/`, `old-studio/functions/` and the guards (`tools/check-shape.mjs`,
  `tools/check-tiers.mjs`, `tools/old-checks.mjs`, `tools/old-studio-checks.mjs`, `tools/plan.mjs`, `tools/memory-check.mjs`) are used as they are.
- **Nothing written twice is made one here** (the step's "Not included"; stage 8). The store's copies of the emblem's rule and of a theme's cleaner stay as they are, each beside the page's.
- Do not edit `CLAUDE.md` (the project's), `AGENTS.md`, the status file, the status report, `docs/history/` or `docs/plan/`. Where a row is wrong or stays, you tell the coordinator what "Rows that stay" and "Tried" should say, and he writes it.
- Add no second repository to your session.
- **A fault of the app found on the way is told to the coordinator and not mended**: it becomes a step for after the move (decision 90). A cleaner that looks too loose or too strict to you is carried as it is, and told.
- **Who else may be in these files.** Two builds are open beside you:
  - Pull request 175, step 54's first part (`anywhere.js`, `sources.js`, the new part `packages/ground-links`, one new `cut` name). None of your old files, and no made script of yours.
    You meet in the made lists alone, and each of you makes a new part, so `apps/bridge/package.json` and the lock file get a line at the same place.
  - Step 54's second part (`formula.js`, `shell/archive.js`, `shell/documents.js`; a new worker, not started): its piece of `formula.js` joins `cells-table-rules.js` through `apps/bridge/src/carried/cells-table-rules.ts` and changes the mark of the rules.
    **Your row 10 makes the same script anew and changes the same mark.** You touch no file it writes by hand, but the two proofs of a kept source would lie on one another: the two are never open at once. The coordinator says which goes first.
  - Step 53, "Keeping: move 4 of 4", in three pull requests (`join.js` first; then `unsaved.js`, `leftas.js`, `dbopen.js`; then `workspace.js`, `versions.js`, `shell/mine.js`). None of your files, and none of your made scripts.
    You touch at two places without sharing a file: `assist.js` (line 204) asks `keeping-app-alone.js`, which its first pull request adds to, and `workspace.js` asks `brand.js` for `keptRules` (your row 7). Each side leaves the other's line as it is: say so if yours would need one changed.
  - So step 58 may be built beside pull request 175 and beside step 53. Only row 10 waits for a word, because of the second part of step 54.
  - Every move changes the same made lists: `apps/bridge/src/names.json`, `apps/bridge/package.json`, the lock file, `old-studio/engine/scripts.json` with what is made from it, `docs/reference/where-every-file-goes.md`, the built page's marks (`old-studio/site/index.html`, `sw.js`).
    The rule of the join: whichever is merged later keeps the other side's `apps/bridge/src/names.json`, takes `main` in, runs `node tools/bridge.mjs --write --with <that file>` (`--check` is red for a carried name that lost its "moved"),
    never mends a made list by hand, runs its checks again, and pushes once; its reviewer looks at the join. An older check both sides changed is joined by hand so that both sides' decided lines stand. The coordinator tells you each time.
    After taking `main` in with another new part: `npm install`, or your session's own gate is red.
- **By the owner's word and what the last moves taught** (decisions 82 to 85 and 88; "What every coordinator of the move does" in `docs/reference/how-the-move-goes.md`):
  - "A row never stays only to save work on checks. If that is the only reason, it moves." Whatever you leave behind needs a reason that is not about checks, written for "Rows that stay" in the form "- Row N (`file`), in part: <what stays and why>. With step <number>, <what that step takes>."
    The rest of each file goes with: the two files of the web address step 148; `templates/assist.js` steps 62 and 115; `callouts.js` step 82; `canvas/tabletools.js` step 77; `brand.js` step 107 for its lines 53-119, the rest no step yet. `board.js` has no such step: say which you advise.
  - Where a check would hold less after your move (it stays green and tests less), name it in plain words in the pull request, with the line that makes it whole. The part's own tests are no reason to pass such a check over.
  - Push to your branch after each finished piece, with no pull request until the step is ready. Once the pull request is open, each push starts GitHub's checks anew: push once for each round.
  - Say the size of the page and of a downloaded dashboard and presentation, before and after, and the count of names that begin with `cut` and of thin lines.
  - Count exactly: files, tests, right answers, programs run. Never "about".
- `bridge.mjs --check` holds the downloaded files, but not a handed script that asks an old moved name while it loads: that is why you open the two downloaded files yourself. Row 9's made script is handed.
- Since step 302 the program refuses a hand-cut piece at its first carrying (the list does not know its name yet); the same command a second time carries it. `--write` remembers: a list written once with a wrong row marks it "moved" the next time; take `main`'s list back and write it anew.
- Run no long check by hand: not all the old Studio's unit checks, not the full walk. GitHub runs the unit checks on your pull request (about 14 minutes). Each push starts them anew.
  One file of them you do run, whole and alone, before "built": `tests/test_budgets.py`.
  Your session cannot rest with changes that are not pushed: keep what waits for a decision outside the project's folder, commit when all is decided, and push once.
- A choice that is the owner's goes to the coordinator as a question, the recommended answer first. Carry on with what does not depend on it.

## 5. The checks

On your last commit, with their counts in the pull request, each count exact:

- `npm run types`, `node --test "packages/ground-values/test/*.test.ts"`, `node --test "tools/*.test.mjs"`, `node tools/check-shape.mjs`, `node tools/check-tiers.mjs`, `node tools/gate.mjs --ci`.
  Where your piece joins a made script of another part, or another part brings yours in, that part's tests too: `packages/ground-sheet`, `ground-counting`, `ground-words`, `ground-reading`, `ground-figures`, and `apps/bridge/test/*.test.ts`
  (`the-sheet-in-two-halves.test.ts` among them).
- `node tools/build-page.mjs` and `node tools/bridge.mjs --check`. In `old-studio/`: `python3 -m engine build`, `python3 -m engine.scripts --check`, `python3 -m engine.doors`.
- `node tools/old-checks.mjs`, and `tests/test_budgets.py` whole and alone: before every "built".
- Say exactly which built files differ from `main`'s and why, and that every other one is the same, byte for byte. Say the mark of the rules on `main`'s page and on yours.
- All the old check programs once (two at once; `check-twotabs`, `check-totalacts` and `check-twice` alone, they need the machine's memory), each with `main`'s count of right answers or named. Say how many programs you ran.
- The blocks of the walk and the pressed points of this part, never the full walk: choose them by their first lines (`node tools/old-walk.mjs --only "<words>"`), name each, and say which were red on `main` too.
- In a browser, beside `main`'s build, going into the shadow roots: home, a data source's sheet with forms, a filter and colour by value, a dashboard with a table and a chart that holds a note, a presentation with a table and a chart and its editing screen
  (a change kept, the page loaded again), a board, Settings with an emblem, New from a description, the assistant's panel, a downloaded presentation and a downloaded dashboard: the same in every element's words, with no error. A picture of each in the pull request.
  Look at the pictures, not only at "the same" (`ground-access.md`).
- What section 4 asks: cleaned by one build beside the other, letter by letter, for each kind.

## 6. The report

To the coordinator's session, in ten lines at most: the pull request; which rows moved with the program, which by hand, which stayed and why; which built files differ and whether the mark of the rules changed; the checks with their exact counts;
every older check that is red and the line it would need; what was red and what you did about it; what is broken, unfinished or not checked. The details stand once, in the pull request.
Say in your first line, word for word, whether the app told you at your start "The locks are on". Report "built" as soon as the pull request is ready: your reviewer starts then, while GitHub runs.
