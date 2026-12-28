# 126. Presenting: move 2 of 3

- State: Wish
- When: Next
- Stage: 6. The tools are cut and moved
- Waits for: 118, 125

## What we agreed

One small move for "Presenting" (`packages/tool-presenting`): 10 files moved. The show, the presenter's window, full screen. What each of them does is not changed.

The move list:

1. Take `old-studio/templates/present/show.js`, the whole file (about 522 lines): Starts the show and builds its bar, the list of slides, the notes, the pen, and keeps the show's choices: how slides follow each other, their ground, and how both slides move.
   Put into `packages/tool-presenting/src/show.ts`.
2. Take `old-studio/templates/present/shapes.js`, the rest of the file (about 381 lines): The look of a slide's title, number and content boxes, then much of the show itself: tiles one by one, playing by itself, captions, transitions, options and keys. Steps 92, 108 and 118 took
stretches out of this file before: the lines are those of the file as it was read.
   Put into `packages/tool-presenting/src/shapes.ts`.
3. Take `old-studio/templates/present/deck.js`, the rest of the file (about 317 lines): Opens the show's script: which pages are presented and in what order, how a slide's frame and fonts are set, and the two windows Present and Download with their one list of pages. Steps 107
and 108 took stretches out of this file before: the lines are those of the file as it was read.
   Put into `packages/tool-presenting/src/deck.ts`.
4. Take `old-studio/templates/present/pview.js`, the whole file (about 285 lines): The presenter's own window: this slide as the room sees it, the next one, the notes, the clock, small slides to jump to, a blank screen, and a slide by its number.
   Put into `packages/tool-presenting/src/pview.ts`.
5. Take `old-studio/templates/present/mode.js`, the rest of the file (about 168 lines): Moves the show from slide to slide and builds the frame round a slide. Steps 92 and 120 took stretches out of this file before: the lines are those of the file as it was read.
   Put into `packages/tool-presenting/src/mode.ts`.
6. Take `old-studio/templates/present/pages.js`, the rest of the file (about 156 lines): Lays the page that shows out as a slide on the screen: fitted, with title and number, on a phone as it reads. Step 118 took stretches out of this file before: the lines are those of the file
as it was read.
   Put into `packages/tool-presenting/src/pages.ts`.
7. Take `old-studio/templates/present/map.js`, the whole file (about 150 lines): Shows a whole presentation as one map of small slides, and flies from place to place when the slide changes.
   Put into `packages/tool-presenting/src/map.ts`.
8. Take `old-studio/templates/spotbox.js`, the rest of the file (about 141 lines): A double click on a tile, a chart or a living block enlarges it to the middle and dims the rest. Step 120 took stretches out of this file before: the lines are those of the file as it was read.
   Put into `packages/tool-presenting/src/spotbox.ts`.
9. Take `old-studio/templates/dive.js`, the rest of the file (about 125 lines): Opens a chart large over the page; a press on a mark zooms into that member, again and again, down to single lines, with a trail back up. Step 38 took stretches out of this file before: the lines are
those of the file as it was read.
   Put into `packages/tool-presenting/src/dive.ts`.
10. Take `old-studio/templates/presenting.js`, the whole file (about 117 lines): Says whether something is being presented.
   Put into `packages/tool-presenting/src/presenting.ts`.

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

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 6 of the plan: The tools are cut and moved. What the reading found for this part, file by file: `docs/materials/reading/tool-presenting.md`. This is move 2 of 3 for this part.

## Tried

None.
