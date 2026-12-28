# 144. The shell: move 2 of 3

- State: Wish
- When: Next
- Stage: 7. The processes and what runs
- Waits for: 143

## What we agreed

One small move for "The shell" (`apps/studio`): 5 files moved. The frame round everything: the bar, the home, the addresses, Settings. What each of them does is not changed.

The move list:

1. Take `old-studio/templates/views/home.js`, the rest of the file (about 1,361 lines): The front page: every document as a tile, folders, search, the band, arranging; also a presentation's page of slides, cover and closing. Steps 69, 134 and 141 took stretches out of this file
before: the lines are those of the file as it was read.
   Put into `apps/studio/src/home.ts`.
2. Take `old-studio/templates/shell/templates.js`, the rest of the file (about 447 lines): The New screen where a dashboard, presentation or data source is started; presentation files brought in; templates and layouts of slides. Steps 118 and 141 took stretches out of this file
before: the lines are those of the file as it was read.
   Put into `apps/studio/src/templates.ts`.
3. Take `old-studio/templates/shell/bar.js`, the rest of the file (about 440 lines): The top bar and, on a phone, its menu and tab bar: which buttons show, where they stand, and the pencil that opens editing. Step 112 took stretches out of this file before: the lines are those
of the file as it was read.
   Put into `apps/studio/src/bar.ts`.
4. Take `old-studio/templates/shell/settings.js`, the rest of the file (about 358 lines): Settings: text size and weight, font, brand colour, language, backup, web address and the rest, and how they are laid on every page. Steps 51, 65 and 108 took stretches out of this file
before: the lines are those of the file as it was read.
   Put into `apps/studio/src/settings.ts`.
5. Take `old-studio/templates/shell/views.js`, the rest of the file (about 252 lines): Shows a page for an address, with back and forward, full screen and light or dark; draws short lists as buttons; keeps worked-out answers between visits; and writes downloaded files. Steps 51,
96 and 108 took stretches out of this file before: the lines are those of the file as it was read.
   Put into `apps/studio/src/views.ts`.

"The rest of the file" is what is left once the stretches of other parts are cut out. Those stretches stay in the old folder, each as a file of its own, until their own steps. The line numbers are from the reading. The new names are proposals: a clearer name is written on this
step.

## Why you want it

So that everything about "The shell" has one home, can be understood alone, and can be changed without touching the rest.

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
- The reader was not sure of the place of `templates/shell/views.js`: it is read again whole before it moves.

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

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 7 of the plan: The processes and what runs. What the reading found for this part, file by file: `docs/materials/reading/apps-studio.md`. This is move 2 of 3 for this part.

## Tried

None.
