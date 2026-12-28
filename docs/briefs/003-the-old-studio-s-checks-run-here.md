Step 3: The old Studio's checks run here

- Build: the move. Its status file: `docs/status.md`.
- Coordinator: `session_01R7sWUJM9Pfy2V8BvR8bPLL`. You report there, and ask there.
- Branch: `claude/step-3-the-old-studio-s-checks-run-here`. Pull request: "Step 3: The old Studio's checks run here".
- Model: `claude-opus-5-6` at `high`. More than the least, because every later step is proved by these checks: a check wrongly called green hides a broken move.

## 1. Why

It builds step 3, `docs/plan/003-the-old-studio-s-checks-run-here.md`, which is Ready. Read the top of that step and
"What is always true" in `docs/blueprint.md`, and no other step. Every line of "Good looks like" and "Ifs and buts" is yours to make true.

## 2. What the owner will see

- Nothing on a screen. In his status report, step 3 is done.
- On the page `docs/reference/how-the-move-goes.md`: the commands of the old Studio's checks, and how long each takes here.
- A list of every check that does not pass on the copy, each with its reason.

## 3. What to build

Where it lands (the skill `add-feature`): nothing new in the product. The checks are run where they stand, inside `old-studio/`.

1. **Find every check of the old Studio**, from its own files in `old-studio/`: the unit checks, the small check programs, and the walk through the app in a browser.
   Its rule pages there (`old-studio/CLAUDE.md`, `old-studio/AGENTS.md`, `old-studio/.claude/`) say how they are run. They are read for that alone: they are not this project's rules.
2. **Run each of them on the copy**, from inside `old-studio/`, and time it. The full walk is run once here, because running it is this step.
3. **What the surroundings lack is added by this project's own set-up** (`tools/setup.mjs`, or the project's `package.json`), at one exact version.
   The browser is already on the machine: Chromium with its Playwright. Do not install another.
4. **A check that fails here**: find out whether it also fails in the old Studio at `0bb31357` (`docs/reference/the-copy.md` says how the copy was taken).
   It passes there and fails here: the cause is in the surroundings, and is mended there. It fails there too: it is listed with its reason.
5. **A check that tests the old project's rule pages, not the app**: name it, with what it tests. You do not decide whether it stays behind: the reviewer does.
6. **Write the commands** into `docs/reference/how-the-move-goes.md`, under "Which checks, and when": the quick checks, how one part is checked alone,
   and the full walk, each with its time here. Its line "Step 3 writes the commands and their times here" is replaced by them.
   The list of the checks that do not pass, with their reasons, stands on a page of its own in `docs/reference/`, named in `docs/reference/README.md`.

Keep true: `docs/reference/the-copy.md` (its row "Not checked"), and `README.md` if it says how the old Studio is checked.

## 4. What not to do, and who else is in these files

- Nothing inside `old-studio/` is changed: no check, no file of the app, no rule page. A check is never rewritten, skipped or switched off to make it pass.
  What a run writes there (a built page, a report) is not committed, unless it equals what was copied.
- `old-studio/private/` does not exist here and is never fetched.
- Do not edit `CLAUDE.md`, `AGENTS.md`, the status file, the status report or `docs/history/`. A command you think `CLAUDE.md` needs ("The full walk") is proposed in your report.
- Do not edit `tools/check-shape.mjs`, `tools/plan.mjs`, `tools/theme.mjs`, `tools/old-checks.mjs` or `tools/check-tiers.mjs`.
- The worker of step 5 mends `tools/check-tiers.mjs` and its test in pull request 16, which also touches `tools/gate.mjs` and
  `docs/reference/the-project-it-moves-into.md`. Leave those four files alone. If you must touch `tools/gate.mjs`, ask the coordinator first.

## 5. The checks

On your last commit, all of them, with their counts in the pull request:

- The old Studio's checks themselves, each with its count and its time.
- `node tools/check-shape.mjs`
- `node --test "tools/*.test.mjs"`
- `npm run types` and `npm test`
- `node tools/gate.mjs --ci`
- `node tools/old-checks.mjs`

## 6. The report

To the coordinator's session, in ten lines at most: the pull request, how many checks there are of each kind and how many pass, each one that does not with its reason,
the checks that test rule pages, what was added to the set-up, the times, and what is not checked or not finished. The details stand once, in the pull request.
