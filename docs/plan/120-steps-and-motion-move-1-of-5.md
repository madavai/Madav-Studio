# 120. Steps and motion: move 1 of 5

- State: Wish
- When: Next
- Stage: 6. The tools are cut and moved
- Waits for: 112, 115, 117

## What we agreed

One small move for "Steps and motion" (`packages/tool-steps`): 10 pieces cut out of other files. Things appear, move and react, step by step. What each of them does is not changed.

The move list:

1. Take `old-studio/templates/canvas/renderer.for-tool-steps.js`: step strip. Step 93 cut it out of `renderer.js` (lines 63-170 of that file as it was read).
   Put into `packages/tool-steps/src/renderer-step-strip.ts`.
2. Take `old-studio/templates/editor/ends.js`, lines 207-233 (about 27 lines): transition. Steps 99 and 117 took stretches out of this file before: the lines are those of the file as it was read.
   Put into `packages/tool-steps/src/ends-transition.ts`.
3. Take `old-studio/templates/editor/ideas.for-tool-steps.js`: preview played. Step 115 cut it out of `ideas.js` (lines 58-91 of that file as it was read).
   Put into `packages/tool-steps/src/ideas-preview-played.ts`.
4. Take `old-studio/templates/present/mode.js`, lines 306-496 (about 191 lines): a file's animations played. Step 92 took stretches out of this file before: the lines are those of the file as it was read.
   Put into `packages/tool-steps/src/mode-file-animations-played.ts`.
5. Take `old-studio/templates/register.for-tool-steps.js`: cards of the Steps and Controllers galleries. Step 57 cut it out of `register.js` (lines 91-103 of that file as it was read).
   Put into `packages/tool-steps/src/register-cards-steps-controllers.ts`.
6. Take `old-studio/templates/remark.for-tool-steps.js`: steps made. Step 42 cut it out of `remark.js` (lines 81-92 of that file as it was read).
   Put into `packages/tool-steps/src/remark-steps-made.ts`.
7. Take `old-studio/templates/spotbox.js`, lines 139-164 (about 26 lines): the dark of a spotlight step.
   Put into `packages/tool-steps/src/spotbox-dark-spotlight-step.ts`.
8. Take `old-studio/templates/spotlight.js`, lines 75-114 (about 40 lines): the light of a spotlight step, also for a file.
   Put into `packages/tool-steps/src/spotlight-light-step-also.ts`.
9. Take `old-studio/templates/views/lib/slide.js`, lines 122-301 (about 180 lines): steps, play. Steps 92 and 112 took stretches out of this file before: the lines are those of the file as it was read.
   Put into `packages/tool-steps/src/slide-steps-play.ts`.
10. Take `old-studio/templates/views/lib/widgets/dmove.for-tool-steps.js`: a tile seen as a thing, its motion, what follows a controller. Step 95 cut it out of `dmove.js` (lines 61-139 of that file as it was read).
   Put into `packages/tool-steps/src/dmove-tile-seen-thing.ts`.

A piece is first cut out inside the old folder and the checks are run. Then it is moved, made TypeScript, and the checks are run again. The file it came from reaches it through the bridge. The line numbers are from the reading. The new names are proposals: a clearer name is
written on this step.

## Why you want it

So that everything about "Steps and motion" has one home, can be understood alone, and can be changed without touching the rest.

## Good looks like

- Every row of the list stands at its new place.
- Each new file is TypeScript, with its types.
- The old folder no longer holds what moved.
- None of the new files uses anything of a higher tier.
- The part is used only through its front door.
- You open the Studio and it behaves as before. The step's checks pass (`docs/reference/how-the-move-goes.md`, "Which checks, and when").
- `docs/reference/where-every-file-goes.md` shows these rows as moved.

## Ifs and buts

- A stretch cannot be cut out without changing what the app does: it stays where it is, and the reason is written on this step.
- Something it needs has not moved yet: that stays in the old folder and is reached through the bridge.
- A check that passed before fails after the move: the step is not accepted. The check is never changed by whoever builds.
- A row of the list turns out to be wrong (the place, or the lines): nothing is moved on a guess. The question goes to the coordinator, the recommended answer first.

## Not included

Anything that is not a row of the list. Making one what is written twice (stage 8). Any new ability. Any change to what a person sees.

---

## How we got there

(one short line for each point that mattered, "None." where there was none; nothing is built from this part)

### You asked

27 December 2026: "Finish, then convert". 27 December 2026: "Madav-Studio is home". 27 December 2026: "Yes, this way" (one part at a time, checked after each, the ground first). 27 December 2026: "Smaller cards" (each step carries its own exact list: what is taken from the copy,
and where it is put).

### Agent understood

One small move: the rows of the list are taken from the copy and put at their new place as they are, not written again.

### Options and advice

None.

### Turned down, and why

None.

### Still open

None.

## Reference

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 6 of the plan: The tools are cut and moved. What the reading found for this part, file by file: `docs/materials/reading/tool-steps.md`. This is move 1 of 5 for this part.

## Tried

None.
