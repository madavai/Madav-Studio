Step 293: The note after a sort is missing when two figures were typed over a running total

- Build: the move. Its status file: `docs/status.md`.
- Coordinator: `session_01R7sWUKtjTrxHvv2aTGpWhh`. You report there, and ask there.
- Branch: `claude/step-293-the-note-after-a-sort`. Pull request: "Step 293: The note after a sort is missing when two figures were typed over a running total".
- Model: `claude-opus-5-6` at `high`. More than the least, because it is a mend of the app in a file that holds the sheet's rules, and the built page changes with it.

## 1. Why

It builds step 293, `docs/plan/293-the-note-after-a-sort-is-missing-when-two-figures.md`, which is Ready. Read the top of that step and
"What is always true" in `docs/blueprint.md`, and no other step. Every line of "Good looks like" and "Ifs and buts" is yours to make true.
Read also `docs/reference/how-the-move-goes.md` ("What a moving step has to know, beyond the bridge": the mark of the rules; "Which checks, and when"; "The commands of the old Studio's checks") and `docs/reference/the-old-checks.md` (its last part, the guard).

## 2. What the owner will see

- In a sheet: two figures typed over a running total, then a sort. The note under the sheet is written, as it is with one typed figure. Nothing else changes.
- In his status report, step 293 is done, with how to see it in the Studio.

## 3. What to build

Where it lands (the skill `add-feature`): a mend in `old-studio/templates/cells.js`, and a check of the old Studio's own kind beside the checks of the sheet. No part in `packages/` or `apps/`.

What is known (check each before you build on it): `stayed`, in `old-studio/templates/cells.js` (line 1276 on 29 December 2026), calls `apartBy3`, which only another function further down declares, so `stayed` cannot reach it: "ReferenceError: apartBy3 is not defined".
It was seen by running the sheet's rules with two figures typed over a running total. `old-studio/templates/gridsheet.js` (line 362) calls `stayed` after the sort. It was not yet pressed in a browser.

1. **See it in the app first**, in a browser, by hand or by a script of your own that is not committed: a sheet with a running total, two figures typed over it, a sort. Say what a person sees: is the note missing, does the sort itself stop, is anything else lost? Keep a picture for the pull request. If it cannot be made to happen in the app at all, stop and report that: it is a result.
2. **The mend, as small as it can be**: the helper is put where both functions reach it. No other statement is moved, renamed or rewritten, and what the helper does is unchanged. Say in the pull request the exact lines.
3. **A check that fails without the mend**, new, of the kind the sheet's checks already are (find them: `grep -rl "stayed\|gridsheet" tests tools` in `old-studio/`): two typed figures over a running total, a sort, the note is written and says what it should. A new check file, or a new test in an older file: the guard will name a line added to an older check, that is right, say so in your report and the reviewer decides.
4. **The built page changes**, and with it the mark of the rules (`PORTAL.RULES`), because `cells.js` is one of its six files: a kept source is worked out anew when it is opened. That is as it should be for a changed rule file; say it in the pull request, and write the marks anew (`node tools/build-page.mjs --write-marks`) and the kept site as the old Studio's build does.
   Show that the built page differs from `main`'s only by this mend.
5. **The papers**: if `docs/reference/the-red-checks.md` or another reference page names this fault, bring it in step. A new check file gets its row in `docs/reference/where-every-file-goes.md`.

## 4. What not to do, and who else is in these files

- Nothing beyond the mend: no other fault of the sheet is touched, also if you see one. Say it in one line in your report.
- No older check is changed, removed or skipped. Do not edit `CLAUDE.md`, `AGENTS.md`, the status file, the status report, `docs/history/` or the plan. Do not edit the guards (`tools/old-checks.mjs`, `tools/old-studio-checks.mjs` and its list, `tools/check-shape.mjs`).
- Add no second repository to your session.
- Step 10 (pull request 72) is in `old-studio/templates/editor/`, `old-studio/engine/` (with one line in `engine/build/portal.py`) and `old-studio/engine/scripts.json`: you do not meet it in `cells.js`. Its new check of the doors names `apartBy3` once a canvas file has a door; no file of yours has one, so write no door.
  You both may meet in `tools/page-marks.txt` only if step 10 changes the built page, which it does not. Step 284 (pull request 62) is in `.github/workflows/` and `tools/old-*`: you do not meet it.
- A choice that is the owner's: ask the coordinator, the recommended answer first, and carry on with what does not depend on it.

## 5. The checks

On your last commit, with their counts in the pull request. All but the first two run inside `old-studio/`:

- `npm run types`, `node --test "tools/*.test.mjs"`, `node tools/check-shape.mjs`, `node tools/gate.mjs --ci`, `node tools/old-checks.mjs`, `node tools/old-studio-checks.mjs`.
- Your new check: red on `main`'s `cells.js`, green with the mend.
- The unit files and the check programs of the sheet, the cells and the sort (`grep -rl "cells\.js\|gridsheet\|stayed" tests tools`), each run; and `tests.test_ruled`.
- Their blocks of the walk and pressed points: four to six you choose and name, that type in a sheet, sort it and read its note (`node tools/old-walk.mjs --only "..."`, `node tools/points.js <numbers>`). Never the full walk.
- All unit checks, once, at the top of the project: `node tools/old-red.mjs --kind units` (about an hour), unless step 284 is on `main` by then: then GitHub runs them on your pull request and you read its list.
  Known as red only beside others and not all on the page yet: `test_members`, `test_notices`, `test_ownwords`, `test_says`, `test_twotabs`. Name them and leave them.

## 6. The report

To the coordinator's session, in ten lines at most: the pull request, what a person saw before and sees now, the exact lines of the mend, the new check, how the built page differs,
the checks with their counts, what was red and what you did about it, and what is not checked or not finished. The details stand once, in the pull request.
Say in your first line, word for word, whether the app told you at your start "The locks are on".
