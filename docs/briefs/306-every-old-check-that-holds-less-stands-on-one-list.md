Step 306: Every old check that holds less stands on one list

- Build: the move. Its status file: `docs/status.md`.
- Coordinator: `session_01R7sWUKkZaWXZGhYbZrJEDz`. You report there, and ask there.
- Branch: `claude/step-306-every-old-check-that-holds-less`. Pull request: "Step 306: Every old check that holds less stands on one list". It holds step 306 alone.
- Model: `claude-opus-5-6` at `xhigh`. More than the least, because the list says what the Studio's checks no longer hold, and a check wrongly called whole is a hole nobody looks at again.

## 1. Why

It builds step 306, `docs/plan/306-every-old-check-that-holds-less-stands-on-one-list.md`: read its top and "What is always true" in `docs/blueprint.md`, and no other step. The owner's words: `docs/materials/2026-12-30-five-observations.md`, point 2; decision 83.
Read "The owner's rules for the move" in `docs/reference/how-the-move-goes.md`, the skill `check-step`, and how step 305 made its list (`tools/rows-that-stayed.mjs`, `docs/pages/rows-that-stayed.md`, and where `tools/report.mjs` shows its number): yours is made and shown the same way.
You built none of the moves. Nothing of the Studio changes in this step, and no check is changed.

## 2. What the owner will see

- On his status page (`docs/status-report.html`), beside "Rows that stayed": one more number, "Old checks that hold less".
- It opens a page with the list: each check, what it no longer holds, the move that caused it, and the step that makes it whole again.

## 3. What to build

Where it lands: `tools/` and `docs/`. No part, no app, nothing in `old-studio/`.

1. **The reading.** Every old check file that a move has changed since stage 3 began: `git log` of `old-studio/tests/`, `old-studio/tools/` and `tools/` since `03caa9d`, the pull requests of the moves (93, 95, 96, 98, 101, 103, 104, 110, 113, 115, 116) and their "Check behind" comments. The owner counted 98 files on 30 December; more were changed on 31 December. Say your number, and how you counted.
   For each changed file, compare the check before and after its change with the code before and after the move, and decide: does it hold what it held, or less? "Less" means: something the check would have caught before the move now passes unseen. Do not trust the comment's sentence "holds what it held": try it. Plant in the moved lines what the check forbids, or take out what it asks for, and see whether it turns red. Say for each file whether you tried it or only read it.
   Then the checks nobody changed: a check that reads the text of an old script, or loads one alone, stays green when lines leave that script and tests less in silence. The reviewers found many this way (the notes in `docs/reference/notes/`, and "Tried" on steps 37, 39, 43 and 57). Search all old checks for the old files that lost lines, and try those you find.
2. **What is known already, to start from and to confirm, not to copy**: eleven checks named under "Tried" on step 37, left so by its reviewer until the shell and the show move; `test_names` and `test_oldnames`, which look only inside `old-studio/` and read no part's notes (the reviewer of the sheet's second cut); what the notes of each part say under "holds less" or "held less". Those that a later line made whole again are not on the list, but say that you saw them whole.
3. **The list is kept in one file a worker or reviewer can add to**: `docs/reference/checks-that-hold-less.md`, a table: the check (its path), what it no longer holds (plain words), the move that caused it (its step), what makes it whole (the line, or "when <file> moves"), and the step that will do it. Where no step will, write "no step yet": the coordinator writes one. You never edit a step.
4. **The page and the number** are made from that file by a program, as step 305's are: `docs/pages/checks-that-hold-less.md`, and its count on the owner's page. A test fails without the change. The shape check holds the page to the file.
5. **A line for the reviewers' rule**: tell the coordinator the one sentence that should stand in "The owner's rules for the move" so that every later reviewer adds to this file; you do not write on that page.

## 4. What not to do, and who else is in these files

- Change no check, old or new, and nothing in `packages/`, `apps/`, `old-studio/`. A check you find that should be made whole now is named to the coordinator with its line; it is not yours to change.
- No step file, no status file, no brief, `CLAUDE.md`, `AGENTS.md`, `docs/history/`.
- Run no long check by hand: not all the unit checks, not the full walk. Run the single checks you try, one at a time.
- Three moves run beside you (steps 40, 43 and 44) and change old checks while you read: your list is of `main` as you last took it in; say at which commit. The second worker of step 307 changes `tools/report.mjs` and the page's template beside you: whichever merges second takes `main` in and makes the report anew.
- Add no second repository to your session. Subscribe to no pull request. Push to your branch after each finished part, with no pull request until it is ready.

## 5. The checks

`npm run types`, `node --test "tools/*.test.mjs"`, `node tools/check-shape.mjs`, `node tools/gate.mjs --ci`, with their counts. Open `docs/status-report.html` in a browser, wide and as a phone. Show that `old-studio/`, `apps/` and `packages/` are the same trees as `main`'s.

## 6. The report

To the coordinator, in ten lines at most: the pull request; how many changed check files you read, how many you tried by planting a fault; how many hold less, and of those how many have no step that makes them whole; the heaviest three in plain words; any check that should be made whole now, before the next move; what you could not decide.
Say in your first line, word for word, whether the app told you at your start "The locks are on". Report "built" as soon as the pull request is ready.
