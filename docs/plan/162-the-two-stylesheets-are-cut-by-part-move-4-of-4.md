# 162. The two stylesheets are cut by part: move 4 of 4

- State: Wish
- When: Next
- Stage: 8. What is written twice is made one
- Waits for: 160

## What we agreed

Two large stylesheets dress nearly every part. Later rules correct earlier ones, whole blocks stand in both, and some names serve two things.

The list for this step:

1. Take `old-studio/templates/styles/portal.css`, the rest of the file (about 2,419 lines): The look inside a page: dashboards, charts, tables, home, data source, slide read. Step 160 took stretches out of this file before: the lines are those of the file as it was read. Left
behind, not moved: lines 420-693, leftovers of pages that were removed.
   Put into `packages/object-chart/src/object-chart.css`.
2. Take `old-studio/templates/styles/gridedit.css`, the rest of the file (about 121 lines): How a sheet of cells looks: headings, numbers, what is chosen, merged cells, groups, a formula's marks. Steps 159 and 160 took stretches out of this file before: the lines are those of
the file as it was read.
   Put into `packages/object-table/src/object-table.css`.
3. Take `old-studio/templates/styles/ib.css`, the rest of the file (about 11 lines): How the one small icon button looks, and the small tag and arrows of a field for figures. Step 160 took stretches out of this file before: the lines are those of the file as it was read.
   Put into `packages/tool-screen/src/tool-screen.css`.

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

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 8 of the plan: What is written twice is made one. This is part 4 of 4 of "The two stylesheets are cut by part".

## Tried

None.
