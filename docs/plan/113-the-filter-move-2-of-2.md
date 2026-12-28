# 113. The filter: move 2 of 2

- State: Wish
- When: Next
- Stage: 6. The tools are cut and moved
- Waits for: 112

## What we agreed

One small move for "Filter" (`packages/tool-filter`): 5 files moved. Narrowing what is shown. What each of them does is not changed.

The move list:

1. Take `old-studio/templates/filterways.js`, the rest of the file (about 118 lines): What stands over and under the ticks of a filter's list: ready times, a calendar, conditions as tiles, ends of a figure. Step 33 took stretches out of this file before: the lines are those of
the file as it was read.
   Put into `packages/tool-filter/src/filterways.ts`.
2. Take `old-studio/templates/chipf.js`, the whole file (about 86 lines): A filter chip, slider or list on a slide that filters every live chart of one page at once.
   Put into `packages/tool-filter/src/chipf.ts`.
3. Take `old-studio/templates/views/lib/widgets/sviews.js`, the rest of the file (about 67 lines): The rules of saved views: their names, how many are kept, what a filter in a view is, and what a slide's or a dashboard's view holds. Step 60 took stretches out of this file
before: the lines are those of the file as it was read.
   Put into `packages/tool-filter/src/sviews.ts`.
4. Take `old-studio/templates/views/lib/widgets/svpanel.js`, the whole file (about 51 lines): The small panel Saved views under its button: the list, show, rename, star, remove, and Save what shows with its question.
   Put into `packages/tool-filter/src/svpanel.ts`.
5. Take `old-studio/templates/editor/pagefilt.js`, the whole file (about 36 lines): Puts the dashboard’s filter bar above the slide being edited and keeps what is chosen with the slide.
   Put into `packages/tool-filter/src/pagefilt.ts`.

"The rest of the file" is what is left once the stretches of other parts are cut out. Those stretches stay in the old folder, each as a file of its own, until their own steps. The line numbers are from the reading. The new names are proposals: a clearer name is written on this
step.

## Why you want it

So that everything about "Filter" has one home, can be understood alone, and can be changed without touching the rest.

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

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 6 of the plan: The tools are cut and moved. What the reading found for this part, file by file: `docs/materials/reading/tool-filter.md`. This is move 2 of 2 for this part.

## Tried

None.
