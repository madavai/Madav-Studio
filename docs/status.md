# Status

Rewritten at every step, never added to. What it no longer needs moves to `docs/history/`.
One file a build: a second build has its own, `docs/status-<build>.md`, with these same parts.
It is for agents. The owner reads his own page, which takes "In one line" and "Waiting for the owner" from here (the skill `status-report`).

- The report's link: https://claude.ai/artifact/22nGnXG1HKZp1EWAY2MzG3

## In one line

You agreed with the blueprint on 28 December 2026, and the move has begun. Stage 1 is being built: steps 2 to 8. Two workers are at work: step 2, the copy of the old Studio, and step 5, the guard of the tiers.

## Which build

The move: the Studio that exists is moved into this project, into three tiers, in TypeScript. Stage 1 of 11, "Before the move", is being built.

## Who coordinates

`session_01R7sWUJiS4t6Wjso1Si98Nv`, the first coordinator of the move, started by the owner on 28 December 2026 (decision 25). Model: `claude-fable-5-2`.

## Merged

- Step 1, with the blueprint, the plan and the reference pages: pull request 4.

## Running

- Step 2, the old Studio is brought over unchanged: worker `session_01R7sWUNQkJhMhH3o7n3wZrd`, branch `claude/step-2-the-old-studio-is-brought-over`, `claude-opus-5-6` at `medium`. Started 28 December 2026, 06:49 UTC. No pull request yet.
- Step 5, the guard of the tiers: worker `session_01R7sWUKnbNB9rrdnhGLF2rd`, branch `claude/step-5-the-guard-of-the-tiers`, `claude-opus-5-6` at `high`. Started 28 December 2026, 06:51 UTC. No pull request yet.

## What comes next

- The order of stage 1: steps 2 and 5 run, two workers at once. Then steps 6 and 8, each as soon as a worker is free, with a brief written first.
  Step 6 starts once the owner has named its tool (the question below): his answer becomes a decision, and the brief names the tool and its exact version. If it is not answered when a worker is free, step 8 goes first.
  Step 8: its worker adds the repository `madavai/madav-house-theme` to read, and runs the skill `update-theme`. It reports the theme's date; the coordinator writes "The House theme" and "Screens" into `CLAUDE.md`. `old-studio/` is no screen for that check.
- Each pull request of a worker is reviewed by a session of its own, tagged `reviewer`, before it merges. The step is Done when the reviewer has tried every line and it stands under "Tried".
- The coordinator's own changes go on a branch `claude/coordinator-<number>`, a new one after each merge: a forced push is not allowed here.
- The memory check counts to 400,000 tokens. At 70% no worker starts, and the build is handed over (decision 43). Steps 3 and 4 wait for step 2. Step 7 waits for steps 2 and 6.
- The briefs: `docs/briefs/`, one a step, written before its worker starts. A worker is a session of its own, tagged `worker`; a reviewer too, tagged `reviewer`.
- The old Studio is `DTCKit/DTCKit`, branch `main`. The owner paused it on 28 December 2026, 06:20 UTC ("Pause everything."). Its newest state then: `0bb31357`, 2,183 files outside `private/`.
  Five pull requests are open and paused there, half done (its numbers 1499 to 1502 and 1504). They are not on its main branch, so they are not in the copy. By decision 13 they are done after the move.
- `private/` is tracked in the old Studio. It is never fetched: the brief of step 2 says how (a clone without that folder).
- `CLAUDE.md` asks the owner at every edit. The layout line for `old-studio/` is written (decision 41). For step 8 the worker reports the theme's date, and the coordinator writes the two settings.
- At the end of stage 1: all checks and the full walk, by a session that did not build. Before stage 2 begins, its details are asked and read back to the owner.

## The short list of the handover

Handed over by the architecture session (`session_01R7sWUM12kbxW4A6BTXovUQ`), which wrote the blueprint with the owner from 25 to 27 December 2026. It built nothing.
What this page held before, and everything a new session needs to know from that work: `docs/history/handover-architecture-2026-12-27.md`.

### Decided for the owner since the last handover

- Step 2 takes the copy from the old Studio's main branch as it stood when he paused it. The five paused pull requests there are left out (decision 13).
- Step 5: the guard holds the table "The parts, by tier" exactly as it is written. What the table does not name is refused until he decides (see the question below).
- The models: step 2 on `claude-opus-5-6` at `medium`, step 5 at `high` (decision 42).

### Faults found since the last handover

Seven faults were seen while reading the old Studio. Each is a step for after the move (steps 230 to 236). None since.

## Waiting for the owner

### Which tool turns the TypeScript parts into the page?

Step 6 needs one tool from outside, free to use, held at one exact version. It is named to you before it is taken. No worker waits for this yet.

- **esbuild** (recommended). Licence: MIT, free. For: one small program with nothing else behind it, so it is easy to hold at one version and gives the same page on every computer. Against: it joins the files and does not check the types: the type check the project has does that.
- **Rollup**. Licence: MIT, free. For: widely used, many add-ons. Against: it needs several add-ons to read TypeScript, so there are more outside pieces to hold at one version.
- **No tool from outside**: we write the joiner ourselves. For: nothing from outside. Against: weeks of work that is already done elsewhere, and faults of our own in the one place every part goes through.

## Questions waiting for their step

- Before step 65, the first of stage 4: may a thing use another thing (the chart's forms and its living blocks use the chart), a tool another tool, a layout another layout?
  The table "The parts, by tier" in `docs/reference/the-project-it-moves-into.md` names none of these, so the guard of step 5 refuses them. Asked with the details of stage 4.
- Before step 218, the first of stage 10: its details were written without a talk with the owner. They are asked before that stage begins.
