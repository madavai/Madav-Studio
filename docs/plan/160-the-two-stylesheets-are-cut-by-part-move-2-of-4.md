# 160. The two stylesheets are cut by part: move 2 of 4

- State: Wish
- When: Next
- Stage: 8. What is written twice is made one
- Waits for: 78, 86, 136, 145, 159

## What we agreed

Two large stylesheets dress nearly every part. Later rules correct earlier ones, whole blocks stand in both, and some names serve two things.

The list for this step:

1. Take `old-studio/templates/styles/gridedit.css`, lines 134-135 (about 2 lines): The look of: values under a value in a list to tick. Step 159 took stretches out of this file before: the lines are those of the file as it was read.
   Put into `packages/tool-screen/src/tool-screen.css`.
2. Take `old-studio/templates/styles/ib.css`, lines 11-24 (about 14 lines): The look of: the field of a figure.
   Put into `packages/tool-panel/src/tool-panel.css`.
3. Take `old-studio/templates/styles/portal.css`, lines 867-1063 (about 197 lines): The look of: forms.
   Put into `packages/object-chart-forms/src/object-chart-forms.css`.
4. Take `old-studio/templates/styles/portal.css`, lines 1895-2067 (about 173 lines): The look of: home.
   Put into `apps/studio/src/studio.css`.
5. Take `old-studio/templates/styles/portal.css`, lines 2211-2378 (about 168 lines): The look of: canvas, twin.
   Put into `packages/layout-free-page/src/layout-free-page.css`.
6. Take `old-studio/templates/styles/portal.css`, lines 3019-3073 (about 55 lines): The look of: its page.
   Put into `packages/process-data-source/src/process-data-source.css`.
7. Take `old-studio/templates/styles/portal.css`, lines 2729-2780 (about 52 lines): The look of: window, twin.
   Put into `packages/tool-screen/src/tool-screen.css`.
8. Take `old-studio/templates/styles/portal.css`, lines 2082-2108 (about 27 lines): The look of: placing tiles.
   Put into `packages/layout-grid/src/layout-grid.css`.
9. Take `old-studio/templates/styles/portal.css`, lines 1552-1577 (about 26 lines): The look of: table.
   Put into `packages/object-table/src/object-table.css`.

Each stretch goes to the part it dresses, unchanged. The new names are proposals: a clearer name is written on this step.

## Why you want it

A part cannot be understood or changed alone while its look stands in a sheet shared with twenty others.

## Good looks like

- Every row of the list stands at its new place.
- The old stylesheet no longer holds these stretches.
- Every screen looks as before, in light and in dark.
- You open the Studio and it behaves as before. The step's checks pass (`docs/reference/how-the-move-goes.md`, "Which checks, and when").
- `docs/reference/where-every-file-goes.md` shows these rows as moved.

## Ifs and buts

- A later rule corrects an earlier one: the order is kept until both stand in one part.
- A screen looks different after a cut, in light or in dark: the cut is not accepted.
- A row of the list turns out to be wrong (the place, or the lines): nothing is moved on a guess. The question goes to the coordinator, the recommended answer first.

## Not included

Anything that is not a row of the list.

---

## How we got there

(one short line for each point that mattered, "None." where there was none; nothing is built from this part)

### You asked

27 December 2026: "Finish, then convert". 27 December 2026: "Madav-Studio is home". 27 December 2026: "Yes, this way" (one part at a time, checked after each, the ground first). 27 December 2026: "Smaller cards" (each step carries its own exact list: what is taken from the copy,
and where it is put).

### Agent understood

One step of moving the Studio that exists into the new structure.

### Options and advice

None.

### Turned down, and why

None.

### Still open

None.

## Reference

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 8 of the plan: What is written twice is made one. This is part 2 of 4 of "The two stylesheets are cut by part".

## Tried

None.
