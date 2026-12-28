Step 284: The old Studio's unit checks run on GitHub's machine

- Build: the move. Its status file: `docs/status.md`.
- Coordinator: the one the status file names under "Who coordinates". You report there, and ask there.
- Branch: `claude/step-284-the-old-studio-s-checks-on-github`. Pull request: "Step 284: The old Studio's unit checks run on GitHub's machine".
- Model: `claude-opus-5-6` at `high`. More than the least, because every later step is proven by this job: one that calls a red or a skipped check green hides a broken move.

## 1. Why

It builds step 284, `docs/plan/284-the-old-studio-s-unit-checks-run-on-github-s-machi.md`, which is Ready. Read the top of that step and
"What is always true" in `docs/blueprint.md`, and no other step. Every line of "Good looks like" and "Ifs and buts" is yours to make true.
Read also `docs/reference/how-the-move-goes.md` ("Which checks, and when", and what a job of the unit checks needs), `docs/reference/the-red-checks.md`,
`docs/reference/the-old-checks.md`, and decisions 51, 61, 62 and 64 in `docs/decisions.md`.

## 2. What the owner will see

- On every pull request, a second result beside the gate: the old Studio's unit checks, with every red check by name.
- One button on GitHub ("Run workflow") that runs the full walk on many machines side by side and ends with one list. In his status report, step 284 is done.

## 3. What to build

Where it lands (the skill `add-feature`): workflows in `.github/workflows/`, and what they need of the project's tools in `tools/`. No part, nothing in `old-studio/`.

1. **The unit checks for every pull request**: a workflow of its own (not the file of the gate, which comes from the template), started by `pull_request` and by hand.
   It splits the unit check files over several machines side by side (a matrix), by a list the project's tool gives, so that a new file is taken in by itself and none is run twice or left out.
   It uses `tools/old-red.mjs` and `tools/old-red-known.json`: a known red one does not fail it, a new red one does, a skipped check is never green, and a file red only beside others is run again alone.
   The six files that test the old rule pages are left out by name, from that one file.
2. **The full walk**: a second workflow, started by hand (`workflow_dispatch`) and never by a pull request: every kind of check, the 558 blocks of the walk and the 523 pressed points among them, split over many machines side by side.
   A last job adds up what every machine ran and compares it with the totals, fails when a count is short or a red check is new, and writes one list: its counts by kind, every red one by name, every one red only beside others.
   If `tools/old-red.mjs` and `tools/old-walk.mjs` cannot yet run "one part of N", add that to them, with tests: the parts together are exactly the whole, proven by a test.
3. **What GitHub's machine needs**, each at one exact version, named in the workflow and on the reference page: Python 3.13, Node 22, Playwright 1.63.0 with its Chromium, LibreOffice. Hold what can be held between runs (a cache), so a run does not install for minutes.
   With the browser on GitHub's machine, this project's own checks that open a page (`tools/build-page.test.mjs`, the bridge's proof) run there too, where today they say "NOT CHECKED HERE".
   Do that in your own workflow, not in the gate's: the gate's file comes from the template.
4. **A stranger's pull request runs nothing by itself**: the workflows ask for no secret and no write permission (`permissions: contents: read`), and never use `pull_request_target`.
   Say in your report what the owner sets in the repository's settings (approval for workflows of outside contributors).
5. **The times**: measure them on GitHub, three runs each, and write them on `docs/reference/how-the-move-goes.md`. Put them beside the times in a session (`docs/reference/the-red-checks.md` and that page have them), kind by kind: the owner wants each kind of check run where it is faster and as sure (decision 65), so the coordinator needs both numbers. If the unit checks of a pull request need more than about fifteen minutes, or the full walk more than about half an hour, say what stands in the way.
6. **The checks that fall on a slower machine**: GitHub's machines have fewer processors than a session's. A check that is red there and green here is run again alone, as the tool does.
   One that stays red there alone and is green here is not hidden and not added to the known list by you: report it, with what it showed. The coordinator decides.

Keep true: `docs/reference/how-the-move-goes.md` ("Which checks, and when": who runs what, and that the full walk on GitHub takes the place of the three sessions once this step is Done), `docs/reference/the-old-checks.md`, and `README.md` if it says how the project is checked.

## 4. What not to do, and who else is in these files

- Nothing in `old-studio/` is changed. No check of the old Studio is changed, skipped or switched off to make a run green.
- The gate (`tools/gate.mjs`) and its workflow stay as they are.
- Do not edit `CLAUDE.md`, `AGENTS.md`, the status file, the status report or `docs/history/`. A command you think `CLAUDE.md` needs ("The full walk") is proposed in your report.
- Do not edit `tools/check-shape.mjs`, `tools/plan.mjs`, `tools/theme.mjs`, `tools/old-checks.mjs`, `tools/check-tiers.mjs` or `tools/memory-check.mjs`.
- Add no second repository to your session.
- The first steps of stage 2 (step 9 and the doors) change files in `old-studio/templates/` at the same time. You do not meet them. Their pull requests will be the first to show your job: say in your report when it is on `main`.

## 5. The checks

On your last commit, all of them, with their counts in the pull request:

- Three runs of each workflow on GitHub, with their times and their lists; the full walk's list compared with `docs/reference/the-red-checks.md`: every difference named.
- A red check planted on purpose in a scratch branch fails the job; a skip planted on purpose fails it; a part left out fails the count. Then the scratch branch is closed without a merge.
- `node --test "tools/*.test.mjs"`, `node tools/check-shape.mjs`, `npm run types`, `npm test`, `node tools/gate.mjs --ci`, `node tools/old-checks.mjs`.

## 6. The report

The owner has asked for the comparison of before and with GitHub: give the coordinator a small table, kind by kind, of the time in a session (from the reference pages) beside the three measured times on GitHub, with the number of machines used.

To the coordinator's session, in ten lines at most: the pull request, the two workflows and how they are started, the times, how the split is proven whole,
every check that behaves differently on GitHub's machines, what the owner sets in the settings, what was red and what you did about it, and what is not checked or not finished. The details stand once, in the pull request.
