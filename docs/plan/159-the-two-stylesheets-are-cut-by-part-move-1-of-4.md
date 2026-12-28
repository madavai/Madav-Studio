# 159. The two stylesheets are cut by part: move 1 of 4

- State: Wish
- When: Next
- Stage: 8. What is written twice is made one
- Waits for: 103, 106, 116, 127, 131, 146

## What we agreed

Two large stylesheets dress nearly every part. Later rules correct earlier ones, whole blocks stand in both, and some names serve two things.

The list for this step:

1. Take `old-studio/templates/shell.css`, lines 3493-3854 (about 362 lines): The look of: Help.
   Put into `packages/tool-find/src/tool-find.css`.
2. Take `old-studio/templates/shell.css`, lines 1655-1968 (about 314 lines): The look of: editing.
   Put into `packages/tool-workbench/src/tool-workbench.css`.
3. Take `old-studio/templates/shell.css`, lines 198-429 (about 232 lines): The look of: show.
   Put into `packages/tool-presenting/src/tool-presenting.css`.
4. Take `old-studio/templates/shell.css`, lines 1481-1653 (about 173 lines): The look of: canvas, twin.
   Put into `packages/layout-free-page/src/layout-free-page.css`.
5. Take `old-studio/templates/shell.css`, lines 2796-2919 (about 124 lines): The look of: panel.
   Put into `packages/tool-panel/src/tool-panel.css`.
6. Take `old-studio/templates/shell.css`, lines 747-861 (about 115 lines): The look of: bring in.
   Put into `packages/tool-bring-in/src/tool-bring-in.css`.
7. Take `old-studio/templates/shell.css`, lines 3377-3436 (about 60 lines): The look of: file.
   Put into `apps/viewer/src/viewer.css`.
8. Take `old-studio/templates/styles/gridedit.css`, lines 115-121 (about 7 lines): The look of: the find bar and what was found.
   Put into `packages/tool-find/src/tool-find.css`.
9. Take `old-studio/templates/styles/gridedit.css`, lines 122-124 (about 3 lines): The look of: what changed since the version before.
   Put into `packages/tool-undo/src/tool-undo.css`.
10. Take `old-studio/templates/styles/gridedit.css`, lines 131-133 (about 3 lines): The look of: the printed table.
   Put into `packages/tool-hand-on/src/tool-hand-on.css`.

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

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 8 of the plan: What is written twice is made one. This is part 1 of 4 of "The two stylesheets are cut by part".

## Tried

None.
