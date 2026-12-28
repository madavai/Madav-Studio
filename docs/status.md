# Status

Rewritten at every step, never added to. What it no longer needs moves to `docs/history/`.
One file a build: a second build has its own, `docs/status-<build>.md`, with these same parts.
It is for agents. The owner reads his own page, which takes "In one line" and "Waiting for the owner" from here (the skill `status-report`).

- The report's link: https://claude.ai/artifact/22nGnXG1HKZp1EWAY2MzG3

## In one line

You agreed with the blueprint on 28 December 2026, and the move has begun. Stage 1 is being built: steps 2 to 8. Step 2 is done: the copy of the old Studio stands in the project. Step 5, the guard of the tiers, is mended and its reviewer looks again. Step 3, the old Studio's checks, is being built.

## Which build

The move: the Studio that exists is moved into this project, into three tiers, in TypeScript. Stage 1 of 11, "Before the move", is being built.

## Who coordinates

`session_01R7sWUJM9Pfy2V8BvR8bPLL`, the second coordinator of the move, since 28 December 2026, 07:00 UTC. Model: `claude-fable-5-2`.
It took over from `session_01R7sWUJiS4t6Wjso1Si98Nv`, which has stopped: if the owner writes there, it sends his words on.

## Merged

- Step 1, with the blueprint, the plan and the reference pages: pull request 4.
- Step 2, the old Studio is brought over unchanged: pull request 15, on `main` as `a3da7fe`. Its worker and its reviewer have ended.

## Running

- Step 3, the old Studio's checks run here: worker `session_01R7sWUJSLgTNCC2QAsKJSm3`, started 07:03 UTC, `claude-opus-5-6` at `high`, branch `claude/step-3-the-old-studio-s-checks-run-here`. No pull request yet.
  Its reviewer also decides on each check that tests the old project's rule pages and not the app: does it stay behind?
- Step 5, the guard of the tiers: built by worker `session_01R7sWUKnbNB9rrdnhGLF2rd`, pull request 16, branch `claude/step-5-the-guard-of-the-tiers`, mended at `92af8ad`.
  Reviewer `session_01R7sWUKerXeLgkFDttPxLZ9`: one gap at `27eba8e`. `tools/check-tiers.mjs`, lines 92 to 97: a part reached by a path through `node_modules` is not seen (also a style's `@import` by such a path or with "~", and an "imports" entry of `package.json`).
  Needed: each refused, with a line each in the check "a use is seen however it is written". Mended by the same worker at `92af8ad` (07:00 UTC): 8 forms tried, all refused now. The reviewer was asked at 07:02 UTC to look again. Both report to the second coordinator.
  The three stricter readings of the builder are inside the brief.

### When a reviewer says "passes"

1. Look that the pull request's checks are green on its newest commit, and that no other open pull request touches its files.
2. Merge it (squash). Then on a coordinator's branch: the step is Done, with what the reviewer tried under "Tried"; it leaves "Running"; its brief is deleted; the report is made anew; the owner's link is updated.
3. Gaps instead: a new worker on a new branch with the same number, and a changed brief (the skill `write-brief`).

## What comes next

- The order of stage 1: steps 3 and 5 run. Then step 4, then steps 6 and 8, each as soon as a worker is free, with a brief written first.
  Step 6 starts once the owner has named its tool (the question below): his answer becomes a decision, and the brief names the tool and its exact version. If it is not answered when a worker is free, step 8 goes first.
  Step 8: its worker adds the repository `madavai/madav-house-theme` to read, and runs the skill `update-theme`. It reports the theme's date; the coordinator writes "The House theme" and "Screens" into `CLAUDE.md`. `old-studio/` is no screen for that check.
- Each pull request of a worker is reviewed by a session of its own, tagged `reviewer`, before it merges. The step is Done when the reviewer has tried every line and it stands under "Tried".
- The coordinator's own changes go on a branch `claude/coordinator-<number>`, a new one after each merge: a forced push is not allowed here.
- The memory check counts wrongly, to 400,000 tokens, and is repaired in the template. No handover on its count: one compact is allowed, then a handover at 70% of the second round (decision 45).
  If it refuses a new worker, wait for the repair on `main` and merge it in. Step 7 waits for steps 2 and 6.
- The briefs: `docs/briefs/`, one a step, written before its worker starts. A worker is a session of its own, tagged `worker`; a reviewer too, tagged `reviewer`.
- The old Studio is `DTCKit/DTCKit`, branch `main`. The owner paused it on 28 December 2026, 06:20 UTC ("Pause everything."). Its newest state then: `0bb31357`, 2,183 files outside `private/`.
  Five pull requests are open and paused there, half done (its numbers 1499 to 1502 and 1504). They are not on its main branch, so they are not in the copy. By decision 13 they are done after the move.
- `private/` is tracked in the old Studio. It is never fetched: the brief of step 2 says how (a clone without that folder).
- `CLAUDE.md` asks the owner at every edit. The layout line for `old-studio/` is written (decision 41). For step 8 the worker reports the theme's date, and the coordinator writes the two settings.
- At the end of stage 1: all checks and the full walk, by a session that did not build. Before stage 2 begins, its details are asked and read back to the owner.

## The short list of the handover

Handed over by `session_01R7sWUJiS4t6Wjso1Si98Nv`. What this page held before: `docs/history/handover-the-move-2026-12-28.md`.
It hands over at 66% of the memory check's count, with two reviews running: what is left of its count could not carry a merge.

### Decided for the owner since the last handover

- Step 2 took the copy from the old Studio's main branch as it stood when he paused it (`0bb31357`). The five paused pull requests there are left out (decision 13). He was told, and has not answered.
- Step 5: the guard holds the table "The parts, by tier" exactly as it is written. What the table does not name is refused until he decides (the question before step 65 below).
- The models: step 2 on `claude-opus-5-6` at `medium`, step 5 at `high`; the reviewers the same as their step (decision 42).
- His page has a new link, at the top of this file: the old one could not be reached from this account. He was told.

### Faults found since the last handover

None in the product. In the tools: the memory check counts to 400,000 tokens, and this session's own setting compacts it near 900,000. The owner was told. It is the template's to mend, not this build's.

### What the second coordinator found missing

- The review of step 2 had ended with "passes" before the handover merged; the page said "in review". Its report for "Tried" stood nowhere: the reviewer has sent it again.
- The review of step 5 ended with one gap after the handover. It stands under "Running".
- The first coordinator has no reminder set, and the owner has answered nothing since "Start building".

### For the next coordinator

- Read little. The blueprint, stage 1, the tools and the notices of the pull requests took 265,000 tokens here in 35 minutes. This file, the skill of the moment and the step being briefed are enough.
- Every notice of a pull request this session opens costs about 1,200 tokens. Read a worker's pull request with one call, never its whole diff.
- If the owner answers the question below in the old coordinator's chat, it sends his words on.

## Waiting for the owner

### Which tool turns the TypeScript parts into the page?

Step 6 needs one tool from outside, free to use, held at one exact version. It is named to you before it is taken. No worker waits for this yet.

- **esbuild** (recommended). Licence: MIT, free. For: one small program with nothing else behind it, so it is easy to hold at one version and gives the same page on every computer. Against: it joins the files and does not check the types: the type check the project has does that.
- **Rollup**. Licence: MIT, free. For: widely used, many add-ons. Against: it needs several add-ons to read TypeScript, so there are more outside pieces to hold at one version.
- **No tool from outside**: we write the joiner ourselves. For: nothing from outside. Against: weeks of work that is already done elsewhere, and faults of our own in the one place every part goes through.

## Questions waiting for their step

- For the brief of step 4: since the reading (`1b653ab0`), 39 files in `templates/` and `engine/` of the old Studio changed and one is new (`templates/views/lib/widgets/apiece.js`).
  New too: `madav/` (5 files) and `madav.product.json`. No page of the plan or the reference names them: they are read and given their place in step 4.
  Its reviewer adds: `docs/reference/the-copy.md` names only `madav/` and `madav.product.json` as new outside those two folders. More is new, among it 13 files in `tools/`, 14 in `tests/` and `site/madav-connector.js`. The command on that page lists them all.
- For the brief of the step that builds the shell: the guard of step 5 refuses a name put together as it runs in `apps/` too.
- For the brief of step 6: no short names for parts in `tsconfig.json` or in the tool that builds the page. The guard of step 5 does not see through them.
- For the owner, after step 5 merges: one line for `CLAUDE.md`, under "Commands", proposed by its worker: "The guard of the tiers: `node tools/check-tiers.mjs` (the gate runs it too)".
- For the project template, not for this build: `tools/old-checks.mjs` does not protect `tools/check-tiers.mjs` itself. Its worker advises adding it to the guards there.

- Before step 65, the first of stage 4: may a thing use another thing (the chart's forms and its living blocks use the chart), a tool another tool, a layout another layout?
  The table "The parts, by tier" in `docs/reference/the-project-it-moves-into.md` names none of these, so the guard of step 5 refuses them. Asked with the details of stage 4.
- Before step 218, the first of stage 10: its details were written without a talk with the owner. They are asked before that stage begins.
