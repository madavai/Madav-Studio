Step 45: Formulas: move 2 of 3

- Build: the move. Its status file: `docs/status.md`.
- Coordinator: `session_01R7sWUKkZaWXZGhYbZrJEDz`. You report there, and ask there.
- Branch: `claude/step-45-formulas-move-2-of-3`. Pull request: "Step 45: Formulas: move 2 of 3". It holds step 45 alone, 5 rows.
- Model: `claude-opus-5-6` at `xhigh`. More than the least, because a move changes what runs, and the ground is what every later tier stands on.

## 1. Why

It builds step 45, `docs/plan/045-formulas-move-2-of-3.md`. Read its top and "What is always true" in `docs/blueprint.md`, and no other step.
Every line of "Good looks like" and "Ifs and buts" is yours to make true. What the reading found for this part: `docs/materials/reading/ground-formulas.md`.
Read first "The owner's rules for the move" in `docs/reference/how-the-move-goes.md` and "Project rules" in `CLAUDE.md`: stability comes first, and they hold for you.
Read on that page, whole: "How one part moves", "How a part is put on the bridge", "What a moving step has to know, beyond the bridge", "A move with the program" and "Which checks, and when"; `docs/reference/the-framework.md` for what the ground may use;
and, whole, the notes of the moves before you, every file in `docs/reference/notes/`: what they learned is yours to use, and the merged moves (pull requests 93, 96, 95 and 104) are your examples.

## 2. What the owner will see

- Nothing new on a screen: the Studio opens and behaves as before. Totals, periods, pivots, checks and business rules give the same answers.
- In his status report, the steps are done, and `packages/ground-formulas` is a part of the ground.

## 3. What to build

Where it lands (the skill `add-feature`): the part `packages/ground-formulas`, which the first move of this part made (pull request 124): you add to it, through its front door `src/index.ts`, and keep its `CLAUDE.md` true.
The carried files in `apps/bridge/src/carried/`, the made scripts in `old-studio/templates/`, the rows of `docs/reference/where-every-file-goes.md`: written by the program, never by hand.

1. **Use the program for the routine**, as "A move with the program" says: `node tools/move.mjs <step> --dry` first, then the four turns of its table. You write each piece as TypeScript, with its types, doing exactly what the old lines do: no behaviour is changed, mended or tidied, an old fault included.
   A carried part runs where the old scripts run: nothing newer than they use (no `?.`, no `??`); `apps/bridge/test/what-a-browser-needs.test.ts` holds it.
2. **A row the program refuses**: first try to get it cut without risk, as the page and the notes say (give today's lines; widen a stretch so that a value leaves with all its users; take a neighbour along; let an old file that stays hang its names on the home of a moved one).
   Never loosen a refusal, and never change the program to make a row pass. A row it still refuses is yours to judge:
   - it can be moved by hand, exactly as "How one part moves" and the bridge page say, with the same care and the same checks: do so, and say in the pull request which and why;
   - it cannot leave yet without changing what the Studio does (it needs the live state `E`, a value others set, something that has not moved): it stays in the old folder, untouched, and you send the coordinator its row, the program's sentence and your advice. A step with rows left behind is still accepted.
3. **Tests of the part** in `packages/ground-formulas/test/`, which fail without the piece: for every piece, the old answers. Compare the new piece with the old one on many values (also empty, negative, very large, odd types, other languages) before the old one is taken away, and keep those cases as tests.
4. **The part's own `CLAUDE.md`**: what it does, its front door, its checks; nothing a reader sees in the code.
5. **Where a piece leaves one of the files of the mark of the rules** (`RULED` in `old-studio/engine/build/portal.py`), or a file cut from one: the cut file's name joins `RULED`, as pull request 93 did, and with it `tools/move.mjs` line 28, `tools/doors.test.mjs` (its count) and the page's count. Tell the coordinator before you touch them: each is an older check or a closed file, and needs its decision. Show that a kept source opens with the same figures and nothing said.
6. **The notes for the next worker** (decision 77), in a file of their own: `docs/reference/notes/ground-formulas.md`. Only what is new beside the first notes: which refusals you met and how each was answered, which old checks load one old script alone and what they needed, what the next mover of this part must know, the time it took. Hand the program its name with `--also`.
   You do not write on `how-the-move-goes.md`. A fault or a limit of the program you find is told to the coordinator, not mended here.

This is the heaviest move of the ground: the one formula engine itself, `formula.js` (about 1,760 lines), with `morefns.js` (some 150 rarer functions), `fillfns.js` (the functions whose answer fills several cells), `fpicks.js` and `fhow.js`. About 2,900 lines, in five rows, each "the rest of the file" or "the whole file".
Read `docs/reference/notes/ground-formulas.md` and `docs/reference/notes/ground-sheet.md` whole, and the bodies of pull requests 116 and 125: the sheet was moved the way this must be moved.
- **Three of your five files are files of the mark of the rules** (`formula.js`, `morefns.js`, `fillfns.js` in `RULED`, `old-studio/engine/build/portal.py`): with a made script in the place of one the mark changes, and a kept source is worked out anew when it is opened. Show a kept source with many formulas, chance, today and now among them, opening with the same figures and nothing said, kept by `main` and opened by your build and the other way round. Tell the coordinator before you touch `portal.py`, `tools/move.mjs` line 28 or the count in `tools/doors.test.mjs`.
- **`formula.js` is a part of the canvas**, a joined script, and a closed function of its own that reaches the canvas through `PORTAL.formula`; `tables.js` reads its rules as it loads and hands `LIMITS`, `RUNS_ON` and a few cleaners back to it and to the sheet through `reads(...)`. `renderer.js`, `tabletools.js` and the sheet ask `PORTAL.formula` too. The sheet's two made scripts now ask the engine as a question handed in: say how the engine, once moved, is handed to them at the same moment as today.
- **Nearly every old check loads the canvas by itself** (59 programs needed a line when the table's rules left `cells.js`). Count them before you cut. If the engine can join a made script that is already loaded before the canvas, no check needs a second line and no script file is added; say whether that holds, and what it costs.
- **The page has 119 script files of 120 once the sheet's last cut is merged.** Your move may add one at most; if it would add more, stop and tell the coordinator before you carry.
- **A formula is worked out on every change of a cell**: `tests/test_budgets.py` whole, alone, on both sides; every count that rises is told to the coordinator before the pull request, with what the calls are. Measure a sheet of 50,000 rows with a formula in every row, in time, on both sides.
- **Prove the same the sheet's way**: the TypeScript made from the old lines by a program, `var` and the old order kept, compared name by name; then the old engine beside the new, both handed the same things, on every function it knows, with odd values, empty cells, errors, dates, three languages and three time zones; then the screens.
Before you cut anything, send the coordinator your plan in ten lines: in how many pieces the engine goes and in what order, how it is handed to those who ask it, which made scripts, what stays and why, how many older checks you expect to need a line, by how much the page and a downloaded file grow, and whether the five rows should be one pull request or two or three. **A smaller cut that is sure is wanted more than the whole**: if you propose several, say where you would cut. Then wait for the coordinator's word.
Move 3 of this part is a later brief: leave its rows alone.

## 4. What not to do, and who else is in these files

- What a person sees does not change: every total, period, pivot, check and business rule gives the same answer, in the page, in a downloaded file and in the file's viewer.
- No older check is changed, removed or skipped. An old check that loads one old script alone turns red when a piece leaves it and is right once it is handed the made script too; one that stays green can hold less (the notes say how to find those: put something that throws in place of a missing name, and run every green check once). Run all the old check programs, not those a search finds.
  You do not change one. Name each in the pull request with the exact line it would need; your reviewer decides (check behind, or the work wrong), and posts the "Check behind" comment. Only then you change exactly what was decided, and nothing more.
- Nothing outside the rows of your steps is moved. No other part is made. `tools/move.mjs`, `tools/bridge.mjs`, `apps/bridge/src/index.ts`, `old-studio/engine/` and the guards (`tools/check-shape.mjs`, `tools/check-tiers.mjs`, `tools/old-checks.mjs`, `tools/old-studio-checks.mjs`, `tools/plan.mjs`, `tools/memory-check.mjs`) are used as they are, but for point 5 on the coordinator's word.
- Do not edit `CLAUDE.md` (the project's), `AGENTS.md`, the status file, the status report, `docs/history/` or `docs/plan/`.
- Add no second repository to your session.
- **Other workers build other parts beside you**: "Counting", move 4 (step 41: ten whole files, `pivot.js`, `judge.js`, `masters.js`, `profile.js`, `newer.js`, `filters.js`, `datarules.js`, `names.js`, `ledger.js`, `columns.js`), the third cut of "The sheet's own rules" (step 43, pull request 125, about to merge) and the step that makes the checks that hold less whole (step 309, which changes many old checks: where you both change one, the later one joins by hand). Your old files and theirs are not the same, but every move changes the same made lists: `apps/bridge/src/names.json`, `apps/bridge/package.json`, the lock file, `old-studio/engine/scripts.json` with what is made from it, `docs/reference/where-every-file-goes.md`, the built page's marks.
  Whenever another move is merged before yours, you keep that side's `names.json`, merge `main`, and let the program make the lists anew with `node tools/bridge.mjs --write --with <the other side's names.json>` (`--check` is red for a carried name that lost its "moved"), never mend a made list by hand, run your checks again, and push once; your reviewer looks at that difference. An older check both sides changed is joined by hand so that both sides' decided lines stand. The coordinator tells you each time.
- **Since 31 December 2026, by the owner's word and what the last moves taught** (decisions 82 and 83; "What every coordinator of the move does" in `docs/reference/how-the-move-goes.md`):
  - "A row never stays only to save work on checks. If that is the only reason, it moves." Whatever you leave behind needs a reason that is not about checks, written for "Rows that stay" in the form "- Row N (`file`), in part: <what stays and why>. With step <number>, <what that step takes>."
  - Where a check would hold less after your move (it stays green and tests less), name it in plain words in the pull request, with the line that makes it whole. Look for them: plant in the moved lines what the check forbids, and see whether it turns red.
  - One nudge of a slide counts 29,773 calls on `main`, and `tests/test_budgets.py` holds a ceiling of 30,000. Say what your branch counts. If it is more than `main`, stop and tell the coordinator before you push: a question handed in as a call counts each time it is asked.
  - The page has 117 script files and an older check holds 120: say how many your move adds (a made script inside an existing tag adds none); if yours would pass 120, stop and ask.
  - Push to your branch after each finished piece, with no pull request until the step is ready. Once the pull request is open, each push starts GitHub's checks anew: push once for each round.
  - Your reviewer decides the older checks, posts the "Check behind" comment on the pull request itself and sends you its lines word for word. Change no older check before that comment stands, and then exactly what it names.
  - Say the size of the page and of a downloaded dashboard and presentation, before and after, and the count of names that begin with `cut` and of thin lines (`docs/status-report.html` shows `main`'s).
- Every made script is strict since step 302: for each old file say whether it was strict before its move, and read your pieces for what strict changes. `bridge.mjs --check` holds the downloaded files, but not a handed script that asks an old moved name while it loads: open a downloaded dashboard and a downloaded presentation yourself.
- Since step 302 the program refuses a hand-cut piece at its first carrying (the list does not know its name yet); the same command a second time carries it. Say so in the pull request if you meet it.
- Run no long check by hand: not all the old Studio's unit checks, not the full walk. GitHub runs the unit checks on your pull request (about 14 minutes). Each push starts them anew.
  Your session cannot rest with changes that are not pushed: keep what waits for a decision outside the project's folder, commit when all is decided, and push once.
- A choice that is the owner's goes to the coordinator as a question, the recommended answer first. Carry on with what does not depend on it.

## 5. The checks

On your last commit, with their counts in the pull request:

- `npm run types`, `node --test "packages/ground-formulas/test/*.test.ts"`, `node --test "tools/*.test.mjs"`, `node tools/check-shape.mjs`, `node tools/check-tiers.mjs`, `node tools/gate.mjs --ci`.
- `node tools/build-page.mjs` and `node tools/bridge.mjs --check`. In `old-studio/`: `python3 -m engine build`, `python3 -m engine.scripts --check`, `python3 -m engine.doors`.
- Say exactly which built files differ from `main`'s and why, and that every other one is the same, byte for byte.
- All 176 old check programs once (about a quarter of an hour, two at once; `check-totalacts` and `check-twice` alone, they need the machine's memory), each with `main`'s count of right answers or named.
- The blocks of the walk and the pressed points of this part, never the full walk: choose them by their first lines (`node tools/old-walk.mjs --only "<words>"`), name each, and say which were red on `main` too.
- In a browser, beside `main`'s build, going into the shadow roots: home, a presentation, a dashboard, the editing screen, a downloaded presentation and a downloaded dashboard: the same in every element's words, with no error. A picture of each in the pull request.

## 6. The report

To the coordinator's session, in ten lines at most: the pull request; which rows moved with the program, which by hand, which stayed and why; which built files differ; the checks with their counts; every older check that is red and the line it would need;
what was red and what you did about it; what is broken, unfinished or not checked. The details stand once, in the pull request.
Say in your first line, word for word, whether the app told you at your start "The locks are on". Report "built" as soon as the pull request is ready: your reviewer starts then, while GitHub runs.

## 7. The second pull request: the engine (row 1), for a new worker

Written on 31 December 2026, after the first pull request (132, rows 2 to 5) was merged. Where this section says otherwise than the ones above, this section holds.

- Branch: `claude/step-45-formulas-move-2-of-3-2`. Pull request: "Step 45: Formulas: move 2 of 3: the engine". It holds row 1 of step 45 alone. Same model and effort.
- **Nothing is lost from the first worker.** Its programs stand in two comments on pull request 132, "For the worker of the engine: the programs that cut it" (1 of 2 and 2 of 2). Read both whole, take them out of GitHub, and run them on today's `main`: they make the engine anew in about a minute.
  They were checked on that day's `main`: 247 of 247 statements the very same as the old lines; 473,000 made-up formulas and 878,000 questions to its 56 other rules beside `main`'s, none different. Prove the same again on today's `main`, by yourself; do not trust the counts.
  The programs are a lead and a tool, never a proof: you read what they made, piece by piece, beside the old lines. Keep them out of the project (they are scratch); nothing of them is committed.
- **What does not go along**, as the first worker left it: the links to other sources, a workbook's formulas taken in, and the language a workbook writes months in stay INSIDE `old-studio/templates/formula.js`, handed in by the old line. They belong to later parts (Links; Reading a file).
  The plan's row says to cut them into files of their own (`formula.for-ground-links.js`, `formula.for-ground-reading.js`): do not make those files. What is left of `formula.js` is that file, as in the moves before (`core.js`, `pivot.js`, `fpicks.js`). The coordinator puts the later steps' rows right.
  Write the sentences for "Rows that stay" in the usual form, each with the step that takes it.
- **The clock.** `packages/ground-formulas/test/values-alone.test.ts` allows a calendar only as `Date.UTC(...)`, by itself or inside `new Date(...)`, and refuses a clock and the reader's own time zone. The first worker's first comment names four lines of the engine as its programs write it that this check refuses, and what to do. The clock is handed in; no question becomes a call but the clock's two. Your reviewer decides whether the line of the check holds.
- **Not done yet, all of it yours**: the part's tests (for every piece, the old answers), the old check programs, the counts of `tests/test_budgets.py`, the older checks' lines (name them, change none), the browser (the page, a downloaded dashboard, a downloaded presentation, the Formula card, a source with formulas kept by each build and opened by the other), the notes, the part's `CLAUDE.md`.
- **The weight.** Measured by the first worker: 45.8 KB before the first screen as the made scripts were written then, no script file added (the page has 119 of 120). Step 310 is being built beside you and makes every made script short again: with it the engine should add well under 10 KB.
  **Step 310 merges before you.** Until it is on `main`, push to your branch as pieces are finished but open no pull request. When the coordinator writes that it is merged: merge `main`, `node tools/bridge.mjs --write`, and measure `beforeAppKB` (`tests/test_split.py`); the limit will be 6,430 again. If you stand over it, change nothing of the limit, report the number and stop.
  Step 310 also brings a rule: a made script that cannot be shortened must stand on a short list in a test of the bridge, with its reason. If the engine's made script is refused, say why and ask; do not add it to that list by yourself.
- **The mark of the rules** changes with this move (`formula.js` is one of its nine files; say whether the made script that takes the engine joins `RULED`): a kept source with formulas, RAND, TODAY and NOW among them, opens the same both ways, nothing said.
- **Eleven checks hold less since the fourth move of Counting**, and their 15 lines stand ready in a comment on pull request 134 ("For the next step that touches these checks"). They are not yours unless you touch those checks: then name them, and your reviewer decides them with yours.
- Send your plan in ten lines before you cut, and wait for the coordinator's word. Report as section 6 says. Say in your first line, word for word, whether the app told you at your start "The locks are on".
