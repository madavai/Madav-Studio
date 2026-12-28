# 97. The parts of the screen: move 2 of 3

- State: Wish
- When: Next
- Stage: 6. The tools are cut and moved
- Waits for: 96

## What we agreed

One small move for "Parts of the screen" (`packages/tool-screen`): 10 files moved. Menus, windows, lists, pickers: the small parts every screen uses. What each of them does is not changed.

The move list:

1. Take `old-studio/templates/shell/head.js`, the rest of the file (about 665 lines): Opens the shell: which addresses exist and the names an owner gave pages and tiles. First cut out, each into a file of its own in the old folder, for a later step: lines 1-70 into
`old-studio/templates/shell/head.for-apps-studio.js`.
   Put into `packages/tool-screen/src/head.ts`.
2. Take `old-studio/templates/chooser.js`, the whole file (about 361 lines): The one window of cards to start from or pick from: groups of cards with live drawings, a search, a side with options and a button that makes the choice.
   Put into `packages/tool-screen/src/chooser.ts`.
3. Take `old-studio/templates/menu.js`, the whole file (about 217 lines): The one menu of the app: its box, its lines, where it stands beside its button, its keys and a second level.
   Put into `packages/tool-screen/src/menu.ts`.
4. Take `old-studio/templates/win.js`, the whole file (about 195 lines): The one window of the app: its head, its foot, its cross, full screen, how it shuts, and the back arrow when one window came from another.
   Put into `packages/tool-screen/src/win.ts`.
5. Take `old-studio/templates/sorter.js`, the whole file (about 184 lines): A page of small tiles in order that are opened, chosen, dragged, copied and deleted with the keys, as the slides of a presentation.
   Put into `packages/tool-screen/src/sorter.ts`.
6. Take `old-studio/templates/rowfit.js`, the whole file (about 156 lines): Keeps every row of buttons on one line: where the room is short, words give way to icons, then the row scrolls or goes on to a second line.
   Put into `packages/tool-screen/src/rowfit.ts`.
7. Take `old-studio/templates/reorder.js`, the whole file (about 153 lines): The one drag that puts a thing elsewhere in its list: a line shows where it lands; the keys and a finger do the same, and the list scrolls along near an edge.
   Put into `packages/tool-screen/src/reorder.ts`.
8. Take `old-studio/templates/said.js`, the whole file (about 124 lines): What the app says: the message at the foot with its Undo, "click again" before a delete, and a notice at the corner that stays until answered.
   Put into `packages/tool-screen/src/said.ts`.
9. Take `old-studio/templates/away.js`, the whole file (about 102 lines): The one rule for whatever a click opens: a press elsewhere or Escape shuts it, a window alone and never the one under it.
   Put into `packages/tool-screen/src/away.ts`.
10. Take `old-studio/templates/inplace.js`, the whole file (about 94 lines): The one way to rename anything where its name stands: the name turns into a field; Enter keeps, Escape gives the old one back.
   Put into `packages/tool-screen/src/inplace.ts`.

"The rest of the file" is what is left once the stretches of other parts are cut out. Those stretches stay in the old folder, each as a file of its own, until their own steps. The line numbers are from the reading. The new names are proposals: a clearer name is written on this
step.

## Why you want it

So that everything about "Parts of the screen" has one home, can be understood alone, and can be changed without touching the rest.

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

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 6 of the plan: The tools are cut and moved. What the reading found for this part, file by file: `docs/materials/reading/tool-screen.md`. This is move 2 of 3 for this part.

## Tried

None.
