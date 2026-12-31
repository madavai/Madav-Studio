Step 309: The old checks that hold less are made whole again

- Build: the move. Its status file: `docs/status.md`.
- Coordinator: `session_01R7sWUKkZaWXZGhYbZrJEDz`. You report there, and ask there.
- Branch: `claude/step-309-the-old-checks-that-hold-less`. Pull request: "Step 309: The old checks that hold less are made whole again". It holds step 309 alone.
- Model: `claude-opus-5-6` at `xhigh`. More than the least, because every line here changes an older check, and a check loosened by mistake is a hole nobody looks at again.

## 1. Why

It builds step 309, `docs/plan/309-the-old-checks-that-hold-less-are-made-whole-again.md`: read its top and "What is always true" in `docs/blueprint.md`, and no other step. The owner's word: decision 87, "Now, one small step".
Read `docs/reference/checks-that-hold-less.md` whole: its rows, "The lines for the one small step" (40 checks, 59 places, each tried by its writer and again by its reviewer), "How to add one" and "Not tried". Read the skill `check-step` and "The owner's rules for the move" in `docs/reference/how-the-move-goes.md`.
You change older checks, and nothing else. That is allowed here, and only here, because somebody who is not you has decided each line: the reviewer of step 306 tried all 59. Your own reviewer decides them once more before you change one.

## 2. What the owner will see

- On his status page, "Old checks that hold less" goes down from 53 by the checks you made whole, and the list says which are left and which step takes each.

## 3. What to build

Where it lands: `old-studio/tests/`, `old-studio/tools/` and `tools/`, the check files the list names, and `docs/reference/checks-that-hold-less.md`. Nothing in `packages/`, `apps/`, `old-studio/templates/`, `old-studio/engine/`.

1. **First, name and try; change nothing.** For each of the 59 places: find it by its words, not by its number alone (moves merged since may have moved lines); lay the fault into the moved lines through `node tools/bridge.mjs --write` with the page built, never by hand in a made script; see the check as it is stay green and, with its new line in a copy, turn red; and with the line and no fault, green, with `main`'s count of right answers. Write every line that differs from the list, and why.
2. **Then open the pull request with the lines named and none changed**, each with its exact line, in the list's order, and report "built": your reviewer decides each file, posts the "Check behind" comment and sends you its lines. Only then you change exactly those, push once, and send the head.
3. **A check made whole turns red on the code as it is**: stop. That is a fault found in moved code, not a check to loosen. Tell the coordinator at once, with the check, the line and what it sees; it goes to the owner.
4. **A check that cannot be made whole by one line** (it needs the shell or the show to move, or reads what a made script no longer holds): it stays on the list with its reason and the step that takes it; you do not bend it.
5. **Three moves are open and change old checks too** (step 40, pull request 123; step 43's third cut, 125; step 44, 124). The reviewer of step 44 handed over eleven more checks that hold less for the lines that left the editing screen (`docs/plan/044-formulas-move-1-of-3.md`, "Tried": `test_canvas.py`, `test_cards.py`, `test_dlook.py`, `test_dsteps.py`, `test_frame.py`, `test_icons.py`, `test_menu.py`, `test_motion.py`, `test_optrows.py`, `test_tables.py`, `test_ticks.py`): they become yours once that move is merged; the coordinator tells you. The four of the table's rules (`test_twice`, `test_merged`, `test_keptorder`, `test_cells` line 125) are laid in by step 43's third cut if its reviewer decides so: ask the coordinator before you touch those four.
   Whichever is merged later joins a check both changed by hand, so that both sides' decided lines stand.
6. **The list follows**: each row you made whole leaves the table and is named under "Seen whole again", with its line and the date; `node tools/report.mjs` makes the page and the number. The coordinator writes the rows that reviewers of other moves hand over; you write only yours.

## 4. What not to do, and who else is in these files

- No line of a check beyond the decided ones. No check removed, skipped or made to ask for less. No change to what a check counts as right.
- Nothing of the Studio: `old-studio/templates/`, `packages/`, `apps/` are the same trees as `main`'s when you are done; prove it.
- Run no long check by hand: not all the unit checks, not the full walk. Run each changed check alone, one at a time; GitHub runs the whole on your pull request.
- No step file, no status file, no brief, `CLAUDE.md`, `AGENTS.md`. Add no second repository. Subscribe to no pull request. Push to your branch after each finished part, with no pull request until point 2.

## 5. The checks

Each changed check alone, with its count beside `main`'s. `npm run types`, `node --test "tools/*.test.mjs"`, `node tools/check-shape.mjs`, `node tools/gate.mjs --ci`. The built Studio the same as `main`'s, byte for byte.

## 6. The report

To the coordinator, in ten lines at most: the pull request; how many of the 59 places you found as written and how many had moved; for how many the fault turned the new line red; every line you would write otherwise than the list; any check that turns red on the code as it is; what stays on the list and why; what is unfinished or not checked.
Say in your first line, word for word, whether the app told you at your start "The locks are on".
