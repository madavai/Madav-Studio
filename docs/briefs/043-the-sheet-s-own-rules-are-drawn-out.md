Step 43: The sheet's own rules are drawn out

- Build: the move. Its status file: `docs/status.md`.
- Coordinator: `session_01R7sWUKkZaWXZGhYbZrJEDz`. You report there, and ask there.
- Branch: `claude/step-43-the-sheet-s-own-rules-are-drawn-out-3`. Pull request: "Step 43: The sheet's own rules: the third cut, the half a downloaded file leaves out". It holds the third cut of step 43 alone. The first two cuts are merged (pull requests 103 and 116).
- Model: `claude-opus-5-6` at `xhigh`. More than the least, because a move changes what runs, and the ground is what every later tier stands on.

## 0. Before anything else: this is the third and last cut

Two cuts are merged: the table's rules (pull request 103) and the half of the sheet that a downloaded file carries (pull request 116, `packages/ground-sheet/src/cells.ts`, one closed function `cellsSheet(ask)`, in the made script `cells-table-rules.js`).
What is left in `cells.js` is the half a downloaded file leaves out (from `/*app<*/`, about 1,210 lines, about 180 names, 13 caches of its own), `stayed` with it, and what is not the sheet's (the two tables of sentences, the table's styles and signs).
Read `docs/reference/notes/ground-sheet.md` whole, the body of pull request 116 and what its reviewer wrote on the step under "Tried": this brief does not repeat them. The step is Done when your cut is merged.

## 1. Why

It builds step 43, `docs/plan/043-the-sheet-s-own-rules-are-drawn-out.md`. Read its top and "What is always true" in `docs/blueprint.md`, and no other step.
Every line of "Good looks like" and "Ifs and buts" is yours to make true. What the reading found for this part: `docs/materials/reading/ground-sheet.md`.
Read first "The owner's rules for the move" in `docs/reference/how-the-move-goes.md` and "Project rules" in `CLAUDE.md`: stability comes first, and they hold for you.
Read on that page, whole: "How one part moves", "How a part is put on the bridge", "What a moving step has to know, beyond the bridge", "A move with the program" and "Which checks, and when"; `docs/reference/the-framework.md` for what the ground may use;
and, whole, the notes of the moves before you, every file in `docs/reference/notes/`: what they learned is yours to use, and the merged moves (pull requests 93, 96, 95, 104 and above all 103) are your examples.

## 2. What the owner will see

- Nothing new on a screen: the Studio opens and behaves as before. Every table behaves as before: what a cell says and wears, every change to a sheet, sorting, filtering, formats.
- In his status report, the steps are done, and `packages/ground-sheet` is a part of the ground.

## 3. What to build

Where it lands (the skill `add-feature`): the part `packages/ground-sheet`, which the first cut made (decision 73), through its front door `src/index.ts`. The first cut's files there (`cells-table-rules.ts`, `cells-cleaners.ts`) are changed only where your pieces must reach them, and you say where.
The carried files in `apps/bridge/src/carried/`, the made scripts in `old-studio/templates/`, the rows of `docs/reference/where-every-file-goes.md`: written by the program, never by hand.

1. **Use the program for the routine**, as "A move with the program" says: `node tools/move.mjs <step> --dry` first, then the four turns of its table. You write each piece as TypeScript, with its types, doing exactly what the old lines do: no behaviour is changed, mended or tidied, an old fault included.
   A carried part runs where the old scripts run: nothing newer than they use (no `?.`, no `??`); `apps/bridge/test/what-a-browser-needs.test.ts` holds it.
2. **A row the program refuses**: first try to get it cut without risk, as the page and the notes say (give today's lines; widen a stretch so that a value leaves with all its users; take a neighbour along; let an old file that stays hang its names on the home of a moved one).
   Never loosen a refusal, and never change the program to make a row pass. A row it still refuses is yours to judge:
   - it can be moved by hand, exactly as "How one part moves" and the bridge page say, with the same care and the same checks: do so, and say in the pull request which and why;
   - it cannot leave yet without changing what the Studio does (it needs the live state `E`, a value others set, something that has not moved): it stays in the old folder, untouched, and you send the coordinator its row, the program's sentence and your advice. A step with rows left behind is still accepted.
3. **Tests of the part** in `packages/ground-sheet/test/`, which fail without the piece: for every piece, the old answers. Compare the new piece with the old one on many values (also empty, negative, very large, odd types, other languages) before the old one is taken away, and keep those cases as tests.
4. **The part's own `CLAUDE.md`** is kept true: what the part does now, its front door, its checks; nothing a reader sees in the code.
5. **Where a piece leaves one of the files of the mark of the rules** (`RULED` in `old-studio/engine/build/portal.py`), or a file cut from one: the cut file's name joins `RULED`, as pull request 93 did, and with it `tools/move.mjs` line 28, `tools/doors.test.mjs` (its count) and the page's count. Tell the coordinator before you touch them: each is an older check or a closed file, and needs its decision. Show that a kept source opens with the same figures and nothing said.
6. **The notes for the next worker** (decision 77), in a file of their own: `docs/reference/notes/ground-sheet.md`. Add to that file, below what stands there, only what is new beside it: which refusals you met and how each was answered, which old checks load one old script alone and what they needed, what the next mover of this part must know, the time it took. Hand the program its name with `--also`.
   You do not write on `how-the-move-goes.md`. A fault or a limit of the program you find is told to the coordinator, not mended here.

What meets in this cut, each from the notes and the second cut's review:
- **A downloaded file may not carry a line of it.** So it cannot stand in the made script a downloaded file carries. It needs a made script of its own that only the page takes, or another way you can prove: say which in your plan, and prove on a downloaded dashboard and presentation that neither holds a text of this half, as on `main`.
- **It asks about 190 names of the carried half and is asked for about 35.** Since the second cut it hands those 35 to the part in one line inside the marks, and reads and sets `hit` and `AWAY` through the part. Say how the two halves ask each other after your cut, and that there is still one `hit`, one `seen` and one of each shared cache: set from one side and read from the other, both ways.
- **Its 13 caches** live once, in one made script.
- **If a second made script comes, every old check that loads the canvas by itself may need a second line** (59 programs did after the first cut). Count them before you cut and say the number in your plan. If there is a way that needs none and risks nothing, say it; a row never stays, and a way is never chosen, only to save work on checks (decision 82), but the surer way is taken.
- **`stayed`** (9 lines) asks for `apartBy3`, which nobody declares (an old fault, for after the move): it moves with this half, carried by a line that throws the same. Its line under `nobodyDeclares` in `old-studio/engine/scripts.json` is in `old-studio/engine/`, a closed folder: tell the coordinator before you touch it.
- **The two tables of sentences** (the third row of the first move of Words) stayed for the checks alone and move by decision 82. They are not the sheet's: say in your plan whether they can go into `packages/ground-words` in this pull request at no risk, with the lines of the checks that read them, or need a pull request of their own. Do not move them before the coordinator answers.
- **The table's styles and signs** (`HAIR`, `FIRM`, `RULE`, `TSTYLES`, `TSTYLE`, `signOf`) are drawing and stay in what is left of `cells.js`, handed in as today.
- **The mark of the rules** changes again with this cut: show a kept source opening with the same figures and nothing said, both ways.
- **Counts that rose with the second cut**: a scroll through data counts 83,392 calls against 81,952 before it (one question to the page for each cell read). Do not add to any count of `tests/test_budgets.py` without saying so; say every count that differs from `main`'s.
- **Prove the same the second cut's way**: the TypeScript made from the old lines by a program, `var` and the old order kept, compared name by name; then the whole old canvas beside the new, both handed the same things; then the screens.
Before you cut anything, send the coordinator your plan in ten lines: how the half is kept out of a downloaded file, how the halves ask each other, where the caches live, what is left in `cells.js` afterwards and why, how many older checks you expect to need a line, by how much the page grows, and your answer on the two tables of sentences. Then wait for the coordinator's word.

## 4. What not to do, and who else is in these files

- What a person sees does not change: every table behaves as before, cell for cell, in the page, in a downloaded file and in the file's viewer.
- No older check is changed, removed or skipped. An old check that loads one old script alone turns red when a piece leaves it and is right once it is handed the made script too; one that stays green can hold less (the notes say how to find those: put something that throws in place of a missing name, and run every green check once). Run all the old check programs, not those a search finds.
  You do not change one. Name each in the pull request with the exact line it would need; your reviewer decides (check behind, or the work wrong), and posts the "Check behind" comment. Only then you change exactly what was decided, and nothing more.
- Nothing outside the rows of your steps is moved. No other part is made. `tools/move.mjs`, `tools/bridge.mjs`, `apps/bridge/src/index.ts`, `old-studio/engine/` and the guards (`tools/check-shape.mjs`, `tools/check-tiers.mjs`, `tools/old-checks.mjs`, `tools/old-studio-checks.mjs`, `tools/plan.mjs`, `tools/memory-check.mjs`) are used as they are, but for point 5 on the coordinator's word.
- Do not edit `CLAUDE.md` (the project's), `AGENTS.md`, the status file, the status report, `docs/history/` or `docs/plan/`.
- Add no second repository to your session.
- **Other workers build other parts beside you**: "Counting", move 3 (step 40; pieces of the chart engine and of `views/sheet.js`) and "Formulas", move 1 (step 44; pieces of `fcard.js`, `sources.js`, `living.js`, `sheetface.js`, `unsaved.js`, `editor/tabletools.js`). Your old files and theirs are not the same, but every move changes the same made lists: `apps/bridge/src/names.json`, `apps/bridge/package.json`, the lock file, `old-studio/engine/scripts.json` with what is made from it, `docs/reference/where-every-file-goes.md`, the built page's marks.
  Whenever another move is merged before yours, you keep that side's `names.json`, merge `main`, and let the program make the lists anew with `node tools/bridge.mjs --write --with <the other side's names.json>` (`--check` is red for a carried name that lost its "moved"), never mend a made list by hand, run your checks again, and push once; your reviewer looks at that difference. An older check both sides changed is joined by hand so that both sides' decided lines stand. The coordinator tells you each time.
- **Since 31 December 2026, by the owner's word and what the last moves taught** (decisions 82 and 83; "What every coordinator of the move does" in `docs/reference/how-the-move-goes.md`):
  - "A row never stays only to save work on checks. If that is the only reason, it moves." Whatever you leave behind needs a reason that is not about checks, written for "Rows that stay" in the form "- Row N (`file`), in part: <what stays and why>. With step <number>, <what that step takes>."
  - Where a check would hold less after your move (it stays green and tests less), name it in plain words in the pull request, with the line that makes it whole. Look for them: plant in the moved lines what the check forbids, and see whether it turns red.
  - One nudge of a slide counts 29,773 calls on `main`, and `tests/test_budgets.py` holds a ceiling of 30,000. Say what your branch counts. If it is more than `main`, stop and tell the coordinator before you push: a question handed in as a call counts each time it is asked.
  - The page has 117 script files and an older check holds 120: say how many your move adds (a made script inside an existing tag adds none); if yours would pass 120, stop and ask.
  - Push to your branch after each finished piece, with no pull request until the step is ready. Once the pull request is open, each push starts GitHub's checks anew: push once for each round.
  - Your reviewer decides the older checks, posts the "Check behind" comment on the pull request itself and sends you its lines word for word. Change no older check before that comment stands, and then exactly what it names.
  - Say the size of the page and of a downloaded dashboard and presentation, before and after, and the count of names that begin with `cut` and of thin lines (`docs/status-report.html` shows `main`'s).
- Run no long check by hand: not all the old Studio's unit checks, not the full walk. GitHub runs the unit checks on your pull request (about 14 minutes). Each push starts them anew.
  Your session cannot rest with changes that are not pushed: keep what waits for a decision outside the project's folder, commit when all is decided, and push once.
- A choice that is the owner's goes to the coordinator as a question, the recommended answer first. Carry on with what does not depend on it.

## 5. The checks

On your last commit, with their counts in the pull request:

- `npm run types`, `node --test "packages/ground-sheet/test/*.test.ts"`, `node --test "tools/*.test.mjs"`, `node tools/check-shape.mjs`, `node tools/check-tiers.mjs`, `node tools/gate.mjs --ci`.
- `node tools/build-page.mjs` and `node tools/bridge.mjs --check`. In `old-studio/`: `python3 -m engine build`, `python3 -m engine.scripts --check`, `python3 -m engine.doors`.
- Say exactly which built files differ from `main`'s and why, and that every other one is the same, byte for byte. Say the size of the page and of a downloaded dashboard and presentation, before and after.
- All 176 old check programs once, one round at a time and no browser beside it (about a quarter of an hour, two at once; `check-totalacts` and `check-twice` alone, they need the machine's memory), each with `main`'s count of right answers or named.
- The blocks of the walk and the pressed points of this part, never the full walk: choose them by their first lines (`node tools/old-walk.mjs --only "<words>"`), name each, and say which were red on `main` too.
- In a browser, beside `main`'s build, going into the shadow roots: home, a presentation, a dashboard, the editing screen, a downloaded presentation and a downloaded dashboard: the same in every element's words, with no error. A picture of each in the pull request.

## 6. The report

To the coordinator's session, in ten lines at most: the pull request; which rows moved with the program, which by hand, which stayed and why; which built files differ; the checks with their counts; every older check that is red and the line it would need;
what was red and what you did about it; what is broken, unfinished or not checked. The details stand once, in the pull request.
Say in your first line, word for word, whether the app told you at your start "The locks are on". Report "built" as soon as the pull request is ready: your reviewer starts then, while GitHub runs.
