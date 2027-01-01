Step 52: Keeping: move 3 of 4

- Build: the move. Its status file: `docs/status.md`.
- Coordinator: `session_01R7sWUM1cUyQGuyP3sUPacT` (the sixth). You report there, and ask there.
- Branch: `claude/step-52-keeping-move-3-of-4`, your ONLY branch. Pull request: "Step 52: Keeping: move 3 of 4". It holds step 52 alone, 1 row.
  A lock holds a session to one branch, and refuses every commit once a pull request of that branch is merged. If the step ever needs a second pull request, a NEW worker builds it, on a branch of its own that ends in `-2`.
- Model: `claude-opus-5-6` at `xhigh`. More than the least, because a move changes what runs, and the ground is what every later tier stands on.
- Step 52 waits for step 51, which comes in three pull requests (161, 166, and a third for the pure bits of `shell/slides.js`). You start only when the third is merged. The part `packages/ground-keeping` stands: you add to it.
- Written on 1 January 2027, about 19:40 UTC, before that third pull request was merged. Every number here is `main`'s of that hour (`99f3380`): look again after you merge `main`.
- The step's row was put right on 1 January 2027, after this brief was drafted: it carries today's lines (15-37). Where this brief says "the row says", go by the row as it stands now.

## 1. Why

It builds step 52, `docs/plan/052-keeping-move-3-of-4.md`. Read its top and "What is always true" in `docs/blueprint.md`, and no other step.
Every line of "Good looks like" and "Ifs and buts" is yours to make true. What the reading found for this part: `docs/materials/reading/ground-keeping.md`.
Read first "The owner's rules for the move" in `docs/reference/how-the-move-goes.md` and "Project rules" in `CLAUDE.md`: stability comes first, and they hold for you.
Read on that page, whole: "How one part moves", "How a part is put on the bridge", "A door", "What a moving step has to know, beyond the bridge", "A move with the program" and "Which checks, and when"; `docs/reference/the-framework.md` for what the ground may use;
and, whole, every file in `docs/reference/notes/`: what the moves before you learned is yours to use. `docs/reference/notes/ground-keeping.md` is this part's own, by the workers of steps 50 and 51: read it first and twice.
**For Keeping above all: what a person has saved must open the same.** Your row keeps nothing itself: it makes the NAME a page's answers are kept under.
A name that stays the same when the lines changed shows yesterday's figures as today's, and nothing says so. Where you are not sure, the stretch stays and you ask.

## 2. What the owner will see

- Nothing new on a screen: the Studio opens and behaves as before. A dashboard made from a file opens as quickly as before on a second visit, with the same figures, and shows new figures the moment its file, a column, a join or a row changed.
- In his status report, the step is done.

## 3. What to build

Where it lands (the skill `add-feature`): the part `packages/ground-keeping`, through its front door `src/index.ts`. Its own `CLAUDE.md` holds its rules: read it, and keep it true (60 lines at most; it stood at 43 today, `wc -l`).
The ground may use other parts of the ground only, and a part of its own tier is handed in by name, never brought in (only its types: `import type`).
The carried files in `apps/bridge/src/carried/`, the made scripts in `old-studio/templates/`, the rows of `docs/reference/where-every-file-goes.md`: written by the program, never by hand.

1. **Use the program for the routine**, as "A move with the program" says: `node tools/move.mjs 52 --dry` first, then the four turns of its table.
   You write the piece as TypeScript, with its types, doing exactly what the old lines do: no behaviour is changed, mended or tidied, an old fault included.
   A carried part runs where the old scripts run: nothing newer than they use (no `?.`, no `??`); `apps/bridge/test/what-a-browser-needs.test.ts` holds it.
   `--dry` can say 0 refused where the real run refuses. Do not plan on its 0.
2. **If the program refuses the row**: first try to get it cut without risk, as the page and the notes say (give today's lines; leave a line out; take a neighbour along). Never loosen a refusal, and never change the program to make a row pass.
   Every row of steps 50 and 51 that moved was moved by hand, exactly as "How one part moves" and the bridge page say, with the same care and the same checks: expect the same, and say in the pull request which and why.
   What cannot leave without changing what the Studio does stays in the old folder, untouched, and you send the coordinator its lines, the program's sentence and your advice. A step with lines left behind is still accepted.
3. **Tests of the part** in `packages/ground-keeping/test/`, which fail without the piece: the old answers.
   Compare the new piece with the old lines on many values (also empty, broken, very large, odd types, a ledger that is not there, a store's mark that is not there, a page that throws when asked) before the old ones are taken away, and keep those cases as tests.
   **Each moved function has a kept test that fails when the function is emptied**: empty each one once, see its test turn red, and say the count. `views/sheet.js` is a loose file (no line says strict): its old lines are recorded loose.
4. **The notes for the next worker** (decision 77): add to `docs/reference/notes/ground-keeping.md`, under a heading of this step. Only what is new beside what stands there:
   the refusals you met and how each was answered, how each page thing is handed in, which old checks needed what, what the mover of step 53 and the movers of `views/sheet.js` after you (steps 109 and 139) must know, the time it took.
   Hand the program its name with `--also`. You do not write on `how-the-move-goes.md`. A fault or a limit of the program you find is told to the coordinator, not mended here.

Its one row is a stretch of one old file, 23 lines. Move 4 of this part is a later brief (step 53): leave its rows alone, `workspace.js`, `unsaved.js`, `dbopen.js`, `join.js` and `versions.js` among them.

- **The row's lines are stale.** The plan says `old-studio/templates/views/sheet.js`, lines 29-51. Step 40 took the figures of a joined source out above it, and the file has 172 lines today (`wc -l`).
  The stretch is lines 15-37 today (`cat -n`; the file's first commit in this project has the same 23 lines at 31-53, `git show bb03799:old-studio/templates/views/sheet.js`): the note (15-25), `markOf` (26), `linesOf` (27-33), `ahead` with its note (34-35), `after` with its note (36-37).
  The file has no door: for `--lines` give the lines as they are. Nobody made `sheet.for-ground-keeping.js` and you make none. Look again after you merge `main`; say in your plan the lines you found.
- **The whole file is one closed function**, handed to `PORTAL.view("sheet", …)`: everything in it is made anew each time the view is made, and nothing of your stretch runs as the script loads. Who asks your four names, all inside this file:
  `desc` asks `linesOf` (line 57), `drawn` asks `after` (90) and `ahead` (92), `PORTAL.sheetWake` asks `ahead` (159). No other script names them; two old programs name them in a note alone (`tools/check-served.js` line 39002, `tools/perf/columns-check.js` line 81).
- **What leaves as a pure rule** (my reading; yours decides, in your plan):
  - `markOf` (line 26): the mark the store gave the writing of a source's rows, or nothing: a list of rows is asked of `PORTAL.ingest.mark`, a head says it in `rows.v`, and only six to thirty small letters and figures count.
  - `linesOf` (27-33): the record a page's answers are kept under, `"page-" + (base.of.id or id)`, and what its lines were made of, `made`: the mark, a point, and the print of one written list. Values in, values out.
  - `ahead` (34-35): the kept answers read ahead while the rows are still read. It names no page thing either; what it asks is handed in (below). Its `try` catches `linesOf` and `derive` alone, and `K.lines` is asked outside it: keep that reach exactly.
- **What most likely stays**: `after` (36-37). It keeps nothing and names nothing: it is the drawing's own turn, the clock (`Date.now`), a timer of no delay asked again and again, a quarter of a second at most, then the page is drawn.
  In the ground both would be handed in and one comparison would be left. If it stays, the sentence for "Rows that stay" is: "- Row 1 (`views/sheet.js`), in part: `after`, which waits for the kept answers with the clock and a timer before the page is drawn, the drawing's own turn.
  With step 139, which takes the rest of `sheet.js`." Say in your plan what you advise, with a reason that is not about checks (decision 82), and the coordinator answers.
- **A ground part names no page and no store.** `test/values-alone.test.ts` refuses `localStorage`, `indexedDB`, `document`, `window`, `fetch`, `navigator`, `crypto`, `setTimeout`, `Date`, `Math.random` and more, and stays unchanged in what it refuses.
  So everything of the page is handed in by the old line that stays, as a question with a type of its own (`…Ask`), asked at each call, at the moment it is asked today. Say in your plan what is handed in and by whom:
  - the store's mark of a list of rows (`PORTAL.ingest.mark`): asked only for a list, and it may be missing (`IN && IN.mark`): then the mark is empty and nothing is kept;
  - the ledger (`PORTAL.ledger`: `print` and `once`), which is `packages/ground-counting`'s since step 41, the same tier: handed in by name, never brought in. It may be missing, or have no `print`: then `linesOf` gives `null`.
    `once` remembers on the list it is handed, by the key `"\u0001names"`: the same ledger and the same key, or a long grouping is printed anew at every drawing;
  - how many rows are one part (`PORTAL.sources.PART`, with 100,000 where it is missing). It is this part's own since step 51 (`sourceParts`): still asked by its old name, for making one what is written twice is stage 8;
  - the pages (`P.data`), handed to `linesOf` and `ahead` as today; a source worked out (`PORTAL.sources.derive`, inside the `try`); the kept answers (`PORTAL.keptAnswers`: `lines`, and `state` if `after` moves).
- **`view-sheet` is read long before the shell.** It is the 52nd script tag of the page and `shell-app` the 96th (`grep -n '<script id=' old-studio/templates/shell.html`). As `sheet.js` loads, `PORTAL.keptAnswers` is not made yet (`shell/views.js` makes it), nor the pages.
  That is right today because every one of these names is asked inside a function, when a page is drawn. A value taken once as the maker is called would be empty for ever: hand each in as a question. "What is asked at each call has to stay asked at each call" (the notes).
- **The name is a kept form, letter by letter.** `answersKept` (step 51, `src/views-answers-kept-between.ts`) keeps a block under the record `page-<id>` with the root `<id>:<made>:<print of the code>`. A kept test holds, written out, for a head with every field:
  - the order of the written list: `d.cols`, `d.sums || []`, `d.avg || []`, `d.month || ""`, `base.kinds || null`, `base.calc || []`, `base.names || null`, the joins, the groupings' names; then `base.look.mine` only where there is one, then `d.over` only where there is one;
  - a join as `[the link, the mark of the joined source's rows or ""]`; the groupings sorted by their key, each `key:print`, and `key:` alone for one longer than a part or no list;
  - `made` as the mark, a point, the print; the record's id from `base.of.id` before the page's own; `null` where the rows have no mark, where there is no ledger, no head worked out or no list of columns.
  Another name for the same lines costs only time: the block is replaced and worked out once more. **The same name for other lines is the fault to fear.** So the test also changes one thing at a time (a column, a sum, the month, a kind, a column of one's own, a rename, a join, a joined
  source's mark, a grouping's value, the look, a division, the rows' mark) and sees another name each time.
- **Which made script carries it: `views/lib/sheet-joined-source.js`**, the made script of step 40 in the same tag `view-sheet`, right before `views/sheet.js`, which asks it already as `PORTAL.cutSheetJoinedSource`.
  Its carried file then brings from two parts, as `sources-columns-changes-headings.js` does from three
  (the notes of `ground-formulas` and `ground-counting` say how, and that the two parts never bring each other in). So: no script file, no new name that begins with `cut`, and the bridge's own code is not written a second time (about 1.6 KB saved).
  - **Not `shell-keeping-rules.js`**: it stands in `shell-app`, 44 tags after `view-sheet`. A made script is read before the script its piece was cut out of; that order could not be proved, and the program refuses it.
    So `old-studio/tests/moved.py`, which reads what left the shell, does not read your piece by itself.
  - One line where the stretch began makes the piece once a view, and the old names are taken back as values (`var linesOf = …`): no thin line. Nothing calls one of the four before line 26 is run (they are asked only when a page is drawn): look again, for a hoisted function becomes a `var`.
  - If the program cannot join that made script, say its sentence and ask before you make another: a made script of its own inside `view-sheet` adds no script file either, but one `cut` name and the bridge's code once more.
- **The page has 119 script files of a ceiling of 120** (`ls old-studio/site/js | wc -l`; `scriptFiles` in `old-studio/tools/perf/budgets.json`). Yours adds none. If your move would add ANY script file, stop and ask before you carry.
- **The proposed file is `packages/ground-keeping/src/sheet-name-page-answers.ts`**; a clearer name is written on the step by the coordinator, so say yours in your plan. The part's `CLAUDE.md` gets its line, and "fifteen smaller pieces" its count.
- **`views/sheet.js` is none of the ten names of the mark of the rules** (`RULED` in `old-studio/engine/build/portal.py`), nor is `views/lib/sheet-joined-source.js`. Show that the mark on your built page is `main`'s, letter by letter.
  The root of a kept block ends in the print of the code, the text of the scripts `view-lib-kpi` and `shell-exact`: neither is yours, so the root of your build is `main`'s for the same page. Show one, letter by letter, from both builds.
- **No colour and no currency's sign stands in a part's files** (`tools/check-shape.mjs`): not in code, a test or a comment.
- **Where each made script stands**: the order of every existing script stays exactly as it is.
- **Since step 310 every made script is written in older words and shortened** (`tools/bridge-older.mjs`; `docs/reference/notes/the-bridge.md`). A made script that cannot be shortened must stand on a short list in a test of the bridge with its reason: if yours is refused, say why and ask.
  A check that looks in a made script for what must NOT be there can go blind when the words change: lay the fault in and see it turn red.
- **What must arrive before the first screen** is held at 6,430 KB (`old-studio/tests/test_split.py`, `beforeAppKB`). `main` stands at 6,346.35 KB (worked out today from `old-studio/site` the way that test does); the third pull request of step 51 adds to it and stops before 6,358.
  `view-sheet` is read before the first screen, 11.18 KB today. Your lines leave one file of that tag and come back in the other: expect less than 1 KB more.
  Say what `main` and your branch measure. Before yours is 2 KB over `main`'s, stop and tell the coordinator. Never change the limit.
- **A downloaded file carries after your move exactly what it carried before**, and nothing else. The tag `view-sheet` has `data-part`:
  a downloaded presentation carries it whole, made script and old file together, as it did. Neither file is on a list of a downloaded dashboard (`viewer`, `handed`, `asked`).
  If the program wants to add something to either, stop and tell the coordinator the bytes. Open a downloaded dashboard and a downloaded presentation yourself: the presentation has no database, and a tile of a dashboard in it shows its figures with no error.
- **One nudge of a slide** counts 29,773 calls on `main`, of a ceiling of 30,000, and its Undo 28,388 (`old-studio/tests/test_budgets.py`; `docs/status.md`). A question handed in is a call each time it is asked.
  A page is named when it is made ready, not at a nudge, so yours should add none: measure BEFORE you push a carried script (the notes say how, in ten seconds). If either count is more than `main`'s, stop and tell the coordinator.
- **The helpers are counted** (decision 84): 85 names that begin with `cut` (`grep -c '"cut[A-Z]' apps/bridge/src/names.json`) and 77 thin lines (`docs/status.md`) on `main`. Yours should leave both as they are: say both counts, before and after.

Before you cut, send the coordinator your plan in ten lines, and wait for the coordinator's word:
one pull request (or why not), with its risk; the lines you found today; function by function whole, in part, stays, and why; how each page thing is handed in, and that each is asked at each call;
the kept name that never changes, with its kept test; which made script carries the piece and where it stands; that each downloaded file carries after exactly what it carried before; how many script files, `cut` names and thin lines it adds;
which older checks you expect to need a line, grouped by kind; and what your move adds to the page before the first screen, to one nudge of a slide and to its Undo.

**One pull request.** One file, 23 lines, no store written, nothing run as the script loads, and one reviewer can hold all of it at once. A second would only be for something found later, by a new worker on `claude/step-52-keeping-move-3-of-4-2`.

## 4. What not to do, and who else is in these files

- What a person sees does not change, and nothing a person saved is lost, moved to another name or written in another form.
- **Kept by one build, opened by the other, both ways, in a real browser.** The same address for both builds, and only the files behind it exchanged, so both have the very same stores.
  Make dashboards from files of your own: a plain one; one with a join to another source; one with a column of one's own; one with kinds chosen and a rename; one with a look of one's own; one with a division; one made of another page (`of`); one with a grouping of more than 100,000 values.
  - Open each with `main`'s build so that its answers are kept (the database `portal.answers`, the record `page-<id>`), then with yours: the same root, letter by letter, the answers taken and not worked out again, the same figures. Then the other way round.
  - Then change one thing of each with one build (a newer file, a row edited in the Data Factory, a column added, a kind changed, a join made, the joined source's rows written anew) and open it with the other: another root, the same other root both builds give, and the new figures.
  - A source whose rows are still being read (a large file, the line "Reading its rows…"): its answers are asked ahead at the same moment by both builds, and the page is drawn after them, not later than `main` draws it.
  - Two windows, one of each build, open on the same dashboard at once: neither drops the other's block.
  - A private window that gives no database, a store that is full, one that refuses: each says what `main` says, at the same moment. A dashboard whose rows have no mark keeps nothing, on both.
  - Say in the pull request, page by page, what was kept, by which build, what root each gave and what was read back.
- No older check and no older test of any part is changed, removed or skipped. Run `node tools/old-checks.mjs` before every "built". A check that looks for a moved line in the old text turns red; one that stays green can hold less
  (the notes say how to find those: wrap what a check looks with, note its line on both builds, then show it what it forbids, laid into the moved lines; wrap what `parts.read` gives back too, and read by eye each check that joins files by itself).
  - 14 check files in `old-studio/tests/` and `old-studio/tools/` name `views/sheet.js` (`grep -rlE`, 1 January), and `tests/rules/retired.txt` beside them:
    `test_behind`, `test_bring`, `test_core_engine`, `test_dashreads`, `test_drive`, `test_heads`, `test_pagetools`, `test_portal`, `test_sources`, `test_tilecopy`;
    `check-divided.mjs`, `check-figures.mjs`, `check-served.js`, `perf/columns-check.js`.
    Eight name the made script `sheet-joined-source` (`check-namesdoors.mjs` beside seven of those). `test_company` names the tag `view-sheet`. More read the folder `views/` or the built page.
  - **Five of them read `sheet.js` with step 40's moved file beside it, to say what the page of a dashboard must NOT hold**: `test_behind.py` line 52, `test_dashreads.py` line 209, `test_drive.py` line 92, `test_pagetools.py` lines 16 and 25, `test_portal.py` line 142.
    Each most likely stays green and holds less until your file stands beside the other. That is yours to show, with the fault laid in, and the reviewer's to decide.
  - `check-divided.mjs` line 139 cuts `linked` out of the text of `sheet.js`, up to its closing line: your stretch begins right after it. See it still cut the same.
  - `test_pictures` holds that the shell's made script opens no database (the notes). Your piece opens none either: it asks `keptAnswers`, which has the one opener. That check does not read your made script: say whether it should.
  - Run all the old check programs (182 files `check-*` in `old-studio/tools/`; 214 unit files are GitHub's), not those a search finds.
  You do not change one. Name each in the pull request with the exact line it would need; your reviewer decides (check behind, or the work wrong),
  posts the "Check behind" comment on the pull request itself and sends you its lines word for word. Only then you change exactly what it names.
- Nothing outside the row of your step is moved: not `linked` above it (step 40's, moved), not `desc`, not `linesFile` (lines 62-79 today, step 109's), not the rest (step 139's). No other part is made.
  `tools/move.mjs`, `tools/bridge.mjs`, `apps/bridge/src/index.ts`, `old-studio/engine/`, `old-studio/functions/` and the guards (`tools/check-shape.mjs`,
  `tools/check-tiers.mjs`, `tools/old-checks.mjs`, `tools/old-studio-checks.mjs`, `tools/plan.mjs`, `tools/memory-check.mjs`) are used as they are.
- Do not edit `CLAUDE.md` (the project's), `AGENTS.md`, the status file, the status report, `docs/history/` or `docs/plan/`. Where the row is wrong or something stays, you tell the coordinator what "Rows that stay" and "Tried" should say, and he writes it.
- Add no second repository to your session.
- **A fault of the app found on the way is told to the coordinator and not mended**: it becomes a step for after the move (decisions 90 and 98). The notes name those known in this part (`settle`; a first visit that loads twice; `join` of the shared store; a kept record told twice).
- **Other moves may be open beside you**, none in this part and none in your two files: steps 54 (Links) and 56 (Who may see and change) wait for step 51 as yours does. The coordinator tells you which run.
  Every move changes the same made lists: `apps/bridge/src/names.json`, `apps/bridge/package.json`, the lock file, `old-studio/engine/scripts.json` with what is made from it, `docs/reference/where-every-file-goes.md`, the built page's marks.
  The rule of the join: whichever is merged later keeps the other side's `apps/bridge/src/names.json`, takes `main` in, runs `node tools/bridge.mjs --write --with <that file>` (`--check` is red for a carried name that lost its "moved"),
  never mends a made list by hand, runs its checks again, and pushes once; its reviewer looks at the join. An older check both sides changed is joined by hand so that both sides' decided lines stand. The coordinator tells you each time.
- **By the owner's word and what the last moves taught** (decisions 82 to 85; "What every coordinator of the move does" in `docs/reference/how-the-move-goes.md`):
  - "A row never stays only to save work on checks. If that is the only reason, it moves." Whatever you leave behind needs a reason that is not about checks, written for "Rows that stay" in the form
    "- Row 1 (`views/sheet.js`), in part: <what stays and why>. With step 139, <what that step takes>."
  - Where a check would hold less after your move (it stays green and tests less), name it in plain words in the pull request, with the line that makes it whole. The part's own tests are no reason to pass such a check over.
  - Push to your branch after each finished piece, with no pull request until the step is ready. Once the pull request is open, each push starts GitHub's checks anew: push once for each round.
  - Say the size of the page and of a downloaded dashboard and presentation, before and after, and the count of names that begin with `cut` and of thin lines.
  - Count exactly: files, tests, right answers, programs run. Never "about".
- `bridge.mjs --check` holds the downloaded files, but not a handed script that asks an old moved name while it loads: that is why you open the two downloaded files yourself.
- Since step 302 the program refuses a hand-cut piece at its first carrying (the list does not know its name yet); the same command a second time carries it. Say so in the pull request if you meet it.
- Run no long check by hand: not all the old Studio's unit checks, not the full walk. GitHub runs the unit checks on your pull request (about 14 minutes). Each push starts them anew.
  One file of them you do run, whole and alone, before "built": `tests/test_budgets.py`; and by themselves those that ask git for the files (`grep -l ls-files tests/test_*.py`).
  Your session cannot rest with changes that are not pushed: keep what waits for a decision outside the project's folder, commit when all is decided, and push once.
- A choice that is the owner's goes to the coordinator as a question, the recommended answer first. Carry on with what does not depend on it.

## 5. The checks

On your last commit, with their counts in the pull request, each count exact:

- `npm run types`, `node --test "packages/ground-keeping/test/*.test.ts"`, `node --test "tools/*.test.mjs"`, `node tools/check-shape.mjs`, `node tools/check-tiers.mjs`, `node tools/gate.mjs --ci`.
- `node tools/build-page.mjs` and `node tools/bridge.mjs --check`. In `old-studio/`: `python3 -m engine build`, `python3 -m engine.scripts --check`, `python3 -m engine.doors`.
- `node tools/old-checks.mjs`, and `tests/test_budgets.py` whole and alone: before every "built".
- Say exactly which built files differ from `main`'s and why (the file of `view-sheet`, and what names it), and that every other one is the same, byte for byte.
- All the old check programs once (two at once; `check-twotabs`, `check-totalacts` and `check-twice` alone, they need the machine's memory), each with `main`'s count of right answers or named. Say how many programs you ran.
- The blocks of the walk and the pressed points of this part and of a dashboard made from a file, never the full walk: choose them by their first lines (`node tools/old-walk.mjs --only "<words>"`), name each, and say which were red on `main` too.
- In a browser, beside `main`'s build, going into the shadow roots: home, a dashboard made from a file (opened, left, opened again), one with a join, a slide that shows a figure of a dashboard, a data source's sheet, Settings,
  a downloaded presentation and a downloaded dashboard: the same in every element's words, with no error. A picture of each in the pull request.
- What section 4 asks: kept by one build and opened by the other, both ways, for each kind of dashboard; one thing changed and another name; rows still being read; two windows, one of each build; a private window, a store that is full, one that refuses.

## 6. The report

To the coordinator's session, in ten lines at most: the pull request; what moved with the program, what by hand, what stayed and why; which built files differ; the checks with their exact counts; every older check that is red or would hold less and the line it would need;
what was red and what you did about it; what is broken, unfinished or not checked. The details stand once, in the pull request.
Say in your first line, word for word, whether the app told you at your start "The locks are on". Report "built" as soon as the pull request is ready: your reviewer starts then, while GitHub runs.

## 7. The model

`claude-opus-5-6` at `xhigh`, as every move of the ground so far: the row is small, but it is the name kept work is found by, and a wrong one is not seen by any check that stands today.
