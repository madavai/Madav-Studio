# 70. Text: move 2 of 2

- State: Wish
- When: Next
- Stage: 4. The things are cut and moved
- Waits for: 69

## What we agreed

One small move for "Text" (`packages/object-text`): 6 files moved. Words on a page: typed in place, with live figures inside. What each of them does is not changed.

The move list:

1. Take `old-studio/templates/editor/typing.js`, the rest of the file (about 395 lines): Typing in place: words kept as values with their looks, Undo word by word, lists and levels, a box grown to its words; also pictures, crop and copying a look. Step 66 took stretches out of
this file before: the lines are those of the file as it was read. First cut out, each into a file of its own in the old folder, for a later step: lines 440-532, 533-542 into `old-studio/templates/editor/typing.for-object-media.js`; lines 146-191 into
`old-studio/templates/editor/typing.for-tool-undo.js`; lines 572-579 into `old-studio/templates/editor/typing.for-tool-workbench.js`.
   Put into `packages/object-text/src/typing.ts`.
2. Take `old-studio/templates/figs.js`, the rest of the file (about 153 lines): Live figures inside sentences: a chart’s figure or a clock kept as values and written anew in the words. Step 32 took stretches out of this file before: the lines are those of the file as it was read.
   Put into `packages/object-text/src/figs.ts`.
3. Take `old-studio/templates/living.js`, the rest of the file (about 114 lines): A sentence whose figures are dragged or worked out by a formula and whose words are pressed to change: its values, its sums, and the drawn words made alive. Step 44 took stretches out of this file
before: the lines are those of the file as it was read.
   Put into `packages/object-text/src/living.ts`.
4. Take `old-studio/templates/editor/leads.js`, the rest of the file (about 90 lines): Where a thing or its words lead: one small card for an address, a slide or a page; also the shortcut keys a slide’s screen adds. Step 65 took stretches out of this file before: the lines are
those of the file as it was read. First cut out, each into a file of its own in the old folder, for a later step: lines 89-98 into `old-studio/templates/editor/leads.for-tool-workbench.js`.
   Put into `packages/object-text/src/leads.ts`.
5. Take `old-studio/templates/editor/living.js`, the whole file (about 60 lines): The step Living sentence: which figures of a text can be moved or are worked out, and which words are pressed to change.
   Put into `packages/object-text/src/editor-living.ts`.
6. Take `old-studio/templates/editor/figin.js`, the rest of the file (about 43 lines): Puts a live figure of a dashboard, or one of the clock, into the words being typed, and the step that lists them. Step 30 took stretches out of this file before: the lines are those of the
file as it was read. First cut out, each into a file of its own in the old folder, for a later step: lines 82-107 into `old-studio/templates/editor/figin.for-tool-panel.js`; lines 38-60 into `old-studio/templates/editor/figin.for-tool-screen.js`.
   Put into `packages/object-text/src/figin.ts`.

"The rest of the file" is what is left once the stretches of other parts are cut out. Those stretches stay in the old folder, each as a file of its own, until their own steps. The line numbers are from the reading. The new names are proposals: a clearer name is written on this
step.

## Why you want it

So that everything about "Text" has one home, can be understood alone, and can be changed without touching the rest.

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

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 4 of the plan: The things are cut and moved. What the reading found for this part, file by file: `docs/materials/reading/object-text.md`. This is move 2 of 2 for this part.

## Tried

None.
