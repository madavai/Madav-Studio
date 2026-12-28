# 127. Presenting: move 3 of 3

- State: Wish
- When: Next
- Stage: 6. The tools are cut and moved
- Waits for: 126

## What we agreed

One small move for "Presenting" (`packages/tool-presenting`): 7 files moved. The show, the presenter's window, full screen. What each of them does is not changed.

The move list:

1. Take `old-studio/templates/present/time.js`, the whole file (about 106 lines): One handle of months while presenting, kept from slide to slide, and the presenter's keys to pause, replay and move month by month.
   Put into `packages/tool-presenting/src/time.ts`.
2. Take `old-studio/templates/present/paging.js`, the whole file (about 97 lines): Cuts a presented dashboard into pages, tab after tab, and moves through them like slides, keeping filters and steps from page to page.
   Put into `packages/tool-presenting/src/paging.ts`.
3. Take `old-studio/templates/spotlight.js`, the rest of the file (about 78 lines): The rules behind the spotlight: when a double click enlarges, how large and where to, and the place, shape and glide of the light of a spotlight step. Step 120 took stretches out of this file
before: the lines are those of the file as it was read.
   Put into `packages/tool-presenting/src/spotlight.ts`.
4. Take `old-studio/templates/dashfit.js`, the rest of the file (about 63 lines): Fits a dashboard onto a presented screen as one picture, and cuts a long one into pages between its rows of tiles, for the show, a file, slides and paper. Step 94 took stretches out of this file
before: the lines are those of the file as it was read.
   Put into `packages/tool-presenting/src/dashfit.ts`.
5. Take `old-studio/templates/present/corner.js`, the whole file (about 49 lines): Finds a free place at the top of a presented slide for the two small keys, slide list and Home, so they never cover its words.
   Put into `packages/tool-presenting/src/corner.ts`.
6. Take `old-studio/templates/fullscale.js`, the whole file (about 26 lines): Works out how much larger a page is shown in full screen, so a projector or a television shows it as a laptop does.
   Put into `packages/tool-presenting/src/fullscale.ts`.
7. Take `old-studio/templates/present/see.js`, the whole file (about 22 lines): The show's two buttons for the year-before lens and for diving into a chart.
   Put into `packages/tool-presenting/src/see.ts`.

"The rest of the file" is what is left once the stretches of other parts are cut out. Those stretches stay in the old folder, each as a file of its own, until their own steps. The line numbers are from the reading. The new names are proposals: a clearer name is written on this
step.

## Why you want it

So that everything about "Presenting" has one home, can be understood alone, and can be changed without touching the rest.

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

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 6 of the plan: The tools are cut and moved. What the reading found for this part, file by file: `docs/materials/reading/tool-presenting.md`. This is move 3 of 3 for this part.

## Tried

None.
