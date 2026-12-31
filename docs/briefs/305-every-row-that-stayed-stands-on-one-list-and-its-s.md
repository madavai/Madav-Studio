Step 305: Every row that stayed stands on one list, and its step reads Done in part

- Build: the move. Its status file: `docs/status.md`.
- Coordinator: `session_01R7sWUKkZaWXZGhYbZrJEDz`. You report there, and ask there.
- Branch: `claude/step-305-every-row-that-stayed`. Pull request: "Step 305: Every row that stayed stands on one list, and its step reads Done in part". It holds steps 305 and 307, two small steps on the same programs; one commit a step, and the pull request in two parts, one a step, so that each can be signed alone (decision 85).
- Model: `claude-opus-5-6` at `high`. More than the least, because the plan's states are read by the guards of every session.

## 1. Why

It builds step 305 and step 307 (`docs/plan/305-*.md`, `docs/plan/307-*.md`): read their tops and "What is always true" in `docs/blueprint.md`, and no other step. Both are Ready. The owner's words: `docs/materials/2026-12-30-five-observations.md`, points 1 and 3; decisions 82 and 84.
Read "The owner's rules for the move" in `docs/reference/how-the-move-goes.md` and "Project rules" in `CLAUDE.md`. Nothing of the Studio changes in this step.

## 2. What the owner will see

- On his status page (`docs/status-report.html`), near the top of the status report: three numbers, "Rows that stayed", "Names that begin with cut" and "Thin lines". Each as it is on `main`.
- "Rows that stayed" opens a page with the list: each row with its step, its row, why it stayed and the step it now belongs to.
- A step that is Done and has rows that stayed reads "Done in part", in every place of the page where its state shows.

## 3. What to build

Where it lands: `tools/` (the plan's and the report's programs) and `docs/pages/`. No part, no app, nothing in `old-studio/`.

1. **The list is made by a program, from the steps**: every step of `docs/plan/` with a heading that begins "### Rows that stay" is read; its rows become `docs/pages/rows-that-stayed.md`, in the form of a page (the skill `status-report`, "A page to read"): one table, a row each, with step, row, why, and "goes with".
   Read first how the five steps that have the heading today write it (30, 32, 33, 34, 38): they are not all alike. Do not rewrite them to fit: read them as they are, and name to the coordinator each row whose reason or next step the program cannot read, so that it is written on the step by the coordinator. You never edit a step.
   A row whose only written reason is the work on older checks is marked on the page with "moves: stayed for the checks alone" (decision 82). You do not judge reasons beyond what is written; you list those you would ask about.
2. **"Done in part"**: no new state in the plan's files. A step is shown so where it is Done or Approved and its "Rows that stay" holds at least one row. One function says it (in `tools/plan.mjs` or beside it), and `tools/report.mjs` uses it wherever a state is shown; the counts of "Done" on the page say how many of them are in part.
   The guards do not change what they allow: a step that waits for one that is Done in part may still be built. Prove that with a test.
3. **The helpers' counts** (step 307): the "cut" names from `apps/bridge/src/names.json` (as `grep -c '"cut[A-Z]'` counts them today: 37 on `main`); the thin lines by one written rule, counted in `old-studio/templates/` by a program: a function whose whole body hands on to `PORTAL.cut<Name>.<name>.apply(this, arguments)`, as "A move with the program" describes. Say the rule in the program's first lines.
   Hand-carried pieces reach the part in other ways (one call, as `PORTAL.cutCellsTableRules.cellsTableRules({ … })` in `cells.js`): count those calls apart, as "old lines that call a cut name", and show that number too. A number that cannot be worked out is shown as "not counted", never as 0.
4. **Tests** in `tools/`, which fail without the change: a step with rows that stayed, one without, one whose heading is there and empty; the count of cut names and thin lines on a small copy; the report shows "Done in part" and the three numbers.
5. `node tools/report.mjs` makes the page; commit `docs/status-report.html` and `docs/pages/rows-that-stayed.md` as the program made them. The shape check must hold that the page of rows is what the steps give today, as it holds the report.

## 4. What not to do, and who else is in these files

- Nothing in `packages/`, `apps/`, `old-studio/` changes. No step file, no status file, no brief, `CLAUDE.md`, `AGENTS.md`, `docs/history/`: not yours.
- No older check of `tools/` is changed, removed or skipped. One that turns red is named with the exact line it would need; the reviewer decides.
- The form of the owner's page stays: the same sections, the same look. Three numbers and one label are added, nothing is moved.
- Four moves run beside you (steps 35 to 37, 39, 43, 57). None touches `tools/plan.mjs`, `tools/report.mjs` or `tools/check-shape.mjs`. They do change `apps/bridge/src/names.json` and `old-studio/templates/`: your counts are of `main`, whatever it holds.
- The coordinator's papers branch also changes `docs/status-report.html`: take `main` in before you report and make the report anew.
- Add no second repository to your session. Run no long check by hand: GitHub runs the unit checks on your pull request.

## 5. The checks

`npm run types`, `node --test "tools/*.test.mjs"`, `node tools/check-shape.mjs`, `node tools/gate.mjs --ci`, with their counts. Open `docs/status-report.html` in a browser, wide and as a phone: a picture of the three numbers, of a step that reads "Done in part", and of the page of rows.
Show that the built Studio is the same as `main`'s, byte for byte (nothing of it is touched).

## 6. The report

To the coordinator, in ten lines at most: the pull request; the three numbers; how many steps read "Done in part"; each row the program could not read; each row that stayed for the checks alone; what was red and what you did about it; what is unfinished or not checked.
Say in your first line, word for word, whether the app told you at your start "The locks are on". Report "built" as soon as the pull request is ready.
