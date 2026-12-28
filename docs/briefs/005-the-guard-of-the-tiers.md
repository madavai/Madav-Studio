Step 5: The guard of the tiers

- Build: the move. Its status file: `docs/status.md`.
- Coordinator: `session_01R7sWUJiS4t6Wjso1Si98Nv`. You report there, and ask there.
- Branch: `claude/step-5-the-guard-of-the-tiers`. Pull request: "Step 5: The guard of the tiers".
- Model: `claude-opus-5-6` at `high`. More than the least, because every later step leans on this check: a hole in it lets a wrong part through unseen.

## 1. Why

It builds step 5, `docs/plan/005-the-guard-of-the-tiers.md`, which is Ready. Read the top of that step and
"What is always true" in `docs/blueprint.md`, and no other step. Every line of "Good looks like" and "Ifs and buts" is yours to make true.

## 2. What the owner will see

- Nothing on a screen. In his status report, step 5 is done.
- A person who puts a wrong use into a part sees the project's checks fail, with a sentence that names the part, what it uses, and the rule.

## 3. What to build

Where it lands (the skill `add-feature`): in `tools/`, beside the project's other checks. No new part and nothing new at the top.

- `tools/check-tiers.mjs`: the guard. It follows `tools/theme.mjs` as its example: it exports a function that gives the problems as sentences,
  and run by itself (`node tools/check-tiers.mjs`) it prints them and fails, or says that it passes.
- `tools/check-tiers.test.mjs`: its own checks, in the way of `tools/check-shape.test.mjs`. They run with `node --test "tools/*.test.mjs"`.
- `tools/gate.mjs`: the guard becomes one more of the project's own checks, one command in `CHECKS`. Nothing else in that file changes.

What the guard does:

1. **A part's tier is the first word of its folder's name** in `packages/`: `ground-`, `layout-`, `object-`, `tool-`, `process-`. What stands in `apps/` is what runs.
2. **It reads what each part uses**: the names of other parts in the part's code (its `src/` and `test/`) and in its `package.json`.
   A part is used by its name, as `apps/main` uses `@madav-studio/core` today.
3. **It holds the table** "The parts, by tier" of `docs/reference/the-project-it-moves-into.md`, exactly as it is written there, and no wider:
   the ground uses the ground only; a layout uses the ground; a thing uses the ground, and Typography and Appearance; a tool uses the ground,
   layouts and things; a process uses everything below it and never another process; what runs uses packages by their names; no package uses what runs.
   Keep the table as values at the top of the guard, one line a tier, so that a later decision changes one line.
4. **It is switched on for a part when that part lands**: a part whose name begins with a tier's word is judged from the moment its folder is there.
   A part without such a word (today `packages/core`, the example of the set-up) has not moved: it is not judged, and the guard's output names it as not judged.
   `old-studio/` is never read.
5. **Each refusal is one plain sentence**: the part, what it uses, and what it may use. As `tools/check-shape.mjs` writes its sentences.

A check for each of these, which fails without the guard: a ground part that uses a tool, one that uses a thing, one that uses a process;
a process that uses another process; a package that uses what runs; what the table allows passes; a part with no tier word is not judged.

Keep true: `docs/reference/the-project-it-moves-into.md`. The guard moves from "To be added by this project" to what the project holds, with its command.

## 4. What not to do, and who else is in these files

- No part of the product is made, moved or renamed. `packages/core` and `apps/main` stay as they are.
- The rule is not bent for a case the table does not name (a tool that uses a tool, a thing that uses another thing beyond the two it wears,
  a layout that uses a layout): the guard refuses it, as the table is written. If you think the table is wrong, tell the coordinator. Do not widen it.
- Do not edit `tools/check-shape.mjs`, `tools/plan.mjs`, `tools/theme.mjs` or `tools/old-checks.mjs`: they come from the project template and are brought up to date from there.
- Do not edit `CLAUDE.md`, `AGENTS.md`, the status file, the status report or `docs/history/`. A line you think `CLAUDE.md` needs (the guard's command) is proposed in your report.
- The worker of step 2 lays the folder `old-studio/` in at the same time. Your files do not meet.

## 5. The checks

On your last commit, all of them, with their counts in the pull request:

- `node tools/check-shape.mjs`
- `node --test "tools/*.test.mjs"`
- `npm run types` and `npm test`
- `node tools/gate.mjs --ci`
- `node tools/old-checks.mjs`

## 6. The report

To the coordinator's session, in ten lines at most: the pull request, what the guard refuses and what it lets through, the checks with their counts,
what was red and what you did about it, and what is not checked or not finished. The details stand once, in the pull request.
