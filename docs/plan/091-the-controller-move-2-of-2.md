# 91. The controller: move 2 of 2

- State: Wish
- When: Next
- Stage: 4. The things are cut and moved
- Waits for: 90

## What we agreed

One small move for "Controller" (`packages/object-controller`): 4 files moved. A slider, a dial, a play bar: something a person moves to change what is shown. What each of them does is not changed.

The move list:

1. Take `old-studio/templates/views/lib/widgets/dctl.js`, the rest of the file (about 225 lines): The rules of controllers on a dashboard: what a slider, dial or range drives, where it stands, what it filters, and one controller on several slides. Step 40 took stretches out of
this file before: the lines are those of the file as it was read.
   Put into `packages/object-controller/src/dctl.ts`.
2. Take `old-studio/templates/timeplay.js`, the rest of the file (about 83 lines): The rules of playing through time month by month, the keys of the remote, the clock that runs it, and the play bar under one chart. Step 39 took stretches out of this file before: the lines are
those of the file as it was read.
   Put into `packages/object-controller/src/timeplay.ts`.
3. Take `old-studio/templates/scenes.js`, the whole file (about 78 lines): Scenes: where every controller stands, kept under a name, and the way from one scene to the next.
   Put into `packages/object-controller/src/scenes.ts`.
4. Take `old-studio/templates/timebar.js`, the whole file (about 70 lines): Draws the one bar of time: play, a month back and forward, a handle along the months, a list to jump, up to or only.
   Put into `packages/object-controller/src/timebar.ts`.

"The rest of the file" is what is left once the stretches of other parts are cut out. Those stretches stay in the old folder, each as a file of its own, until their own steps. The line numbers are from the reading. The new names are proposals: a clearer name is written on this
step.

## Why you want it

So that everything about "Controller" has one home, can be understood alone, and can be changed without touching the rest.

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

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 4 of the plan: The things are cut and moved. What the reading found for this part, file by file: `docs/materials/reading/object-controller.md`. This is move 2 of 2 for this part.

## Tried

None.
