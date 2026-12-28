# 124. Steps and motion: move 5 of 5

- State: Wish
- When: Next
- Stage: 6. The tools are cut and moved
- Waits for: 123

## What we agreed

One small move for "Steps and motion" (`packages/tool-steps`): 8 files moved. Things appear, move and react, step by step. What each of them does is not changed.

The move list:

1. Take `old-studio/templates/editor/steptime.js`, the whole file (about 94 lines): A chart’s months as steps, a step that waits for a guess, and recording one’s own pace.
   Put into `packages/tool-steps/src/editor-steptime.ts`.
2. Take `old-studio/templates/steptime.js`, the whole file (about 88 lines): A chart’s months as steps, a step that waits for a guess and says how close it came, and a recorded pace.
   Put into `packages/tool-steps/src/steptime.ts`.
3. Take `old-studio/templates/scrolly.js`, the whole file (about 82 lines): Lets a slide or dashboard that is read tell its steps as the reader scrolls: scrolling on takes the next step, scrolling back the one before.
   Put into `packages/tool-steps/src/scrolly.ts`.
4. Take `old-studio/templates/travel.js`, the rest of the file (about 77 lines): Tells which things on two slides are one and the same, and flies each from its old place to its new one. First cut out, each into a file of its own in the old folder, for a later step: lines 75-109
into `old-studio/templates/travel.for-tool-presenting.js`.
   Put into `packages/tool-steps/src/travel.ts`.
5. Take `old-studio/templates/editor/stepparts.js`, the whole file (about 76 lines): A step that points at one part of a chart, a table row or a block’s member, by a click, a list or “the largest”.
   Put into `packages/tool-steps/src/stepparts.ts`.
6. Take `old-studio/templates/editor/spotstep.js`, the whole file (about 60 lines): A step’s spotlight: its place, size and shape, dragged as a ring on a slide, always round the tiles on a dashboard.
   Put into `packages/tool-steps/src/spotstep.ts`.
7. Take `old-studio/templates/editor/camstep.js`, the whole file (about 55 lines): A step’s camera: the step that chooses what the step shows, and the frame dragged on the slide.
   Put into `packages/tool-steps/src/camstep.ts`.
8. Take `old-studio/templates/editor/appear.js`, the whole file (about 39 lines): The step Appears in the panel: when a thing comes on a slide that is presented, how it comes and goes, point by point.
   Put into `packages/tool-steps/src/appear.ts`.

"The rest of the file" is what is left once the stretches of other parts are cut out. Those stretches stay in the old folder, each as a file of its own, until their own steps. The line numbers are from the reading. The new names are proposals: a clearer name is written on this
step.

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

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 6 of the plan: The tools are cut and moved. What the reading found for this part, file by file: `docs/materials/reading/tool-steps.md`. This is move 5 of 5 for this part.

## Tried

None.
