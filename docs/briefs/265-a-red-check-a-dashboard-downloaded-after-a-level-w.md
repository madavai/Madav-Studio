Step 265: A red check: A dashboard downloaded after a level was gone down to, a table sorted or a colour put away (F516)

- Build: the move. Its status file: `docs/status.md`.
- Coordinator: `session_01R7sWUJM9Pfy2V8BvR8bPLL`. You report there, and ask there.
- Branch: `claude/step-265-a-red-check-f516`. Pull request: "Step 265: A red check: A dashboard downloaded after a level was gone down to, a table sorted or a colour put away (F516)".
- Model: `claude-opus-5-6` at `medium`.

## 1. Why

It builds step 265, `docs/plan/265-a-red-check-a-dashboard-downloaded-after-a-level-w.md`, which is Ready. Read the top of that step and
"What is always true" in `docs/blueprint.md`, and no other step. Every line of "Good looks like" and "Ifs and buts" is yours to make true.
Read also its entry on `docs/reference/the-red-checks.md`, and decisions 38, 51 and 58 in `docs/decisions.md`.

## 2. What the owner will see

- Nothing on a screen: the app is not changed. In his status report, step 265 is done, and the page of red checks is one entry shorter.

## 3. What to build

Where it lands: in the old Studio's own check, inside `old-studio/`. This step may change that one check, and nothing of the app.

The pressed point `F516` (`old-studio/tests/points.json`, pressed by `old-studio/tools/points.js`): a dashboard downloaded after a level was gone down to, a table sorted. The check presses the heading at the very moment the table gets a new line over it, and the press is lost; 0.2 seconds later it sorts.
Find where the press is made, and let it wait until the table has settled.

The mend makes the check wait for the thing it needs to be there, never for a longer set time alone: a longer wait only moves the fault to a slower machine.
What the check tries stays exactly the same: no line of it is taken out, loosened or skipped. If the only honest mend would change the app, stop and tell the coordinator.

Then, in the same pull request: its line leaves `tools/old-red-known.json`, and its entry leaves `docs/reference/the-red-checks.md` (the counts at the top with it; the other entries keep their numbers, say on the page that one is gone).
`docs/reference/the-copy.md` says "nothing has been changed in the copy": bring that sentence in line, naming this one check as changed, by which step.

## 4. What not to do, and who else is in these files

- No file of the app (`old-studio/templates/`, `old-studio/engine/`) is changed. The built page stays the same byte for byte: `python3 -m engine build` in `old-studio/`, and `git status` shows nothing but your check.
- No other check is changed.
- Do not edit `CLAUDE.md`, `AGENTS.md`, the status file, the status report, `docs/history/`, or the project's tools but `tools/old-red-known.json`.
- Add no second repository to your session.
- The worker of step 245 mends another check at the same time and meets you in `tools/old-red-known.json`, `docs/reference/the-red-checks.md` and `docs/reference/the-copy.md`: change only your own lines, and merge `main` before you report.
- A walkthrough session runs every check on `main` as it was before you; it does not meet you.

## 5. The checks

On your last commit, all of them, with their counts in the pull request:

- The check itself: pressed alone twenty times, and twenty times beside three other runs at once: green every time. Before the mend, show it red at least once the same way.
- `node tools/old-red.mjs --only` for your check, and for five others near it that you did not touch: nothing green turns red.
- `node --test "tools/*.test.mjs"` (it holds the page and the known list to each other), `node tools/check-shape.mjs`, `npm run types`, `npm test`, `node tools/gate.mjs --ci`, `node tools/old-checks.mjs`.
  `node tools/old-checks.mjs` may name the check you changed as an older check that was changed: that is this step's work. Name it in the pull request; the reviewer decides on it.

## 6. The report

To the coordinator's session, in ten lines at most: the pull request, what the check waited for before and what it waits for now, how often it was green and under what load,
the checks with their counts, what was red and what you did about it, and what is not checked or not finished. The details stand once, in the pull request.
