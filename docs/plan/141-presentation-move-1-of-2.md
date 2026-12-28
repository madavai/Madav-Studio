# 141. Presentation: move 1 of 2

- State: Wish
- When: Next
- Stage: 7. The processes and what runs
- Waits for: 37, 116, 134

## What we agreed

One small move for "Presentation" (`packages/process-presentation`): 10 pieces cut out of other files. Slides in an order, with a cover, a closing and notes. What each of them does is not changed.

The move list:

1. Take `old-studio/templates/canvas/files.for-process-presentation.js`: old tiles and slides carried over. Step 105 cut it out of `files.js` (lines 2-350 of that file as it was read).
   Put into `packages/process-presentation/src/files-old-tiles-slides.ts`.
2. Take `old-studio/templates/deckfind.for-process-presentation.js`: the bar over a presentation, going to a slide. Step 116 cut it out of `deckfind.js` (lines 75-163 of that file as it was read).
   Put into `packages/process-presentation/src/deckfind-bar-over-presentation.ts`.
3. Take `old-studio/templates/editor/screen.for-process-presentation.js`: strip, sections, renaming. Step 130 cut it out of `screen.js` (lines 265-605 of that file as it was read).
   Put into `packages/process-presentation/src/screen-strip-sections-renaming.ts`.
4. Take `old-studio/templates/layouts.for-process-presentation.js`: the step. Step 93 cut it out of `layouts.js` (lines 428-479 of that file as it was read).
   Put into `packages/process-presentation/src/layouts-card.ts`.
5. Take `old-studio/templates/shell/archive.js`, lines 94-115 (about 22 lines): put away, back. Steps 54, 114, 132 and 134 took stretches out of this file before: the lines are those of the file as it was read.
   Put into `packages/process-presentation/src/archive-put-away-back.ts`.
6. Take `old-studio/templates/shell/speak.for-process-presentation.js`: notes and captions kept. Step 37 cut it out of `speak.js` (lines 200-215 of that file as it was read).
   Put into `packages/process-presentation/src/speak-notes-captions-kept.ts`.
7. Take `old-studio/templates/shell/templates.js`, lines 808-1033 (about 226 lines): slides, layouts. Step 118 took stretches out of this file before: the lines are those of the file as it was read.
   Put into `packages/process-presentation/src/templates-slides-layouts.ts`.
8. Take `old-studio/templates/shell/templates.js`, lines 1-209 (about 209 lines): a file becomes slides. Step 118 took stretches out of this file before: the lines are those of the file as it was read.
   Put into `packages/process-presentation/src/templates-file-becomes-slides.ts`.
9. Take `old-studio/templates/shell/templates.js`, lines 1107-1159 (about 53 lines): what others may ask. Step 118 took stretches out of this file before: the lines are those of the file as it was read.
   Put into `packages/process-presentation/src/templates-others-may-ask.ts`.
10. Take `old-studio/templates/views/home.js`, lines 1417-1546 (about 130 lines): page of slides. Steps 69 and 134 took stretches out of this file before: the lines are those of the file as it was read.
   Put into `packages/process-presentation/src/home-page-slides.ts`.

A piece is first cut out inside the old folder and the checks are run. Then it is moved, made TypeScript, and the checks are run again. The file it came from reaches it through the bridge. The line numbers are from the reading. The new names are proposals: a clearer name is
written on this step.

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

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 7 of the plan: The processes and what runs. What the reading found for this part, file by file: `docs/materials/reading/process-presentation.md`. This is move 1 of 2 for this part.

## Tried

None.
