# 142. Presentation: move 2 of 2

- State: Wish
- When: Next
- Stage: 7. The processes and what runs
- Waits for: 141

## What we agreed

One small move for "Presentation" (`packages/process-presentation`): 6 files moved. Slides in an order, with a cover, a closing and notes. What each of them does is not changed.

The move list:

1. Take `old-studio/templates/shell/decks.js`, the rest of the file (about 821 lines): Presentations: their list, slides, sections, look, own cover and closing with their files, and everything done with slides (delete, copy, move, order, hide), each with Undo. Step 102 took
stretches out of this file before: the lines are those of the file as it was read. First cut out, each into a file of its own in the old folder, for a later step: lines 967-1018 into `old-studio/templates/shell/decks.for-apps-studio.js`.
   Put into `packages/process-presentation/src/decks.ts`.
2. Take `old-studio/templates/shell/slides.js`, the rest of the file (about 626 lines): The person's own slides: their list, kept in the browser's database and joined between open tabs; the theme each wears; small drawings. Step 51 took stretches out of this file before: the
lines are those of the file as it was read.
   Put into `packages/process-presentation/src/slides.ts`.
3. Take `old-studio/templates/editor/ends.js`, the rest of the file (about 204 lines): The panel of a cover and closing page, designed here or from a file; also the panel of an ordinary slide with its theme, folder and actions. Steps 99, 117 and 120 took stretches out of this
file before: the lines are those of the file as it was read.
   Put into `packages/process-presentation/src/ends.ts`.
4. Take `old-studio/templates/views/lib/slide.js`, the rest of the file (about 203 lines): One slide as it is read, presented or handed to a file, with steps, looks, filters and live charts; also the strip of small slides. Steps 92, 112 and 120 took stretches out of this file
before: the lines are those of the file as it was read.
   Put into `packages/process-presentation/src/slide.ts`.
5. Take `old-studio/templates/decksecs.js`, the whole file (about 110 lines): The rules of a presentation's sections: name, fold, move, remove, and what happens to them when slides are moved, added or deleted.
   Put into `packages/process-presentation/src/decksecs.ts`.
6. Take `old-studio/templates/editor/saynotes.js`, the rest of the file (about 34 lines): The speaker’s notes under the slide: folded or open, grown with their words, kept at once, one visit one step of Undo. Step 102 took stretches out of this file before: the lines are those
of the file as it was read.
   Put into `packages/process-presentation/src/saynotes.ts`.

"The rest of the file" is what is left once the stretches of other parts are cut out. Those stretches stay in the old folder, each as a file of its own, until their own steps. The line numbers are from the reading. The new names are proposals: a clearer name is written on this
step.

## Why you want it

So that everything about "Presentation" has one home, can be understood alone, and can be changed without touching the rest.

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

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 7 of the plan: The processes and what runs. What the reading found for this part, file by file: `docs/materials/reading/process-presentation.md`. This is move 2 of 2 for this part.

## Tried

None.
