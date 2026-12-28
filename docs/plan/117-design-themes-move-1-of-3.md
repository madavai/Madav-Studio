# 117. Design themes: move 1 of 3

- State: Wish
- When: Next
- Stage: 6. The tools are cut and moved
- Waits for: 57, 101, 102, 111

## What we agreed

One small move for "Design theme and templates" (`packages/tool-themes`): 10 pieces cut out of other files. What a presentation or a dashboard wears. What each of them does is not changed.

The move list:

1. Take `old-studio/templates/canvas/slides.for-tool-themes.js`: old themes. Step 93 cut it out of `slides.js` (lines 460-602 of that file as it was read).
   Put into `packages/tool-themes/src/slides-old-themes.ts`.
2. Take `old-studio/templates/canvas/slides.for-tool-themes.js`: house look. Step 93 cut it out of `slides.js` (lines 310-342 of that file as it was read).
   Put into `packages/tool-themes/src/slides-house-look.ts`.
3. Take `old-studio/templates/core.for-tool-themes.js`: the sections of a design theme: cleaned, listed in order, what each keeps and shows. Step 57 cut it out of `core.js` (lines 179-238 of that file as it was read).
   Put into `packages/tool-themes/src/core-sections-design-theme.ts`.
4. Take `old-studio/templates/editor/drawing.js`, lines 563-593 (about 31 lines): sample tiles. Steps 30 and 79 took stretches out of this file before: the lines are those of the file as it was read.
   Put into `packages/tool-themes/src/drawing-sample-tiles.ts`.
5. Take `old-studio/templates/editor/ends.js`, lines 1-162 (about 162 lines): page from a file, replay. Step 99 took stretches out of this file before: the lines are those of the file as it was read.
   Put into `packages/tool-themes/src/ends-page-file-replay.ts`.
6. Take `old-studio/templates/editor/ends.js`, lines 235-312 (about 78 lines): page’s cards. Step 99 took stretches out of this file before: the lines are those of the file as it was read.
   Put into `packages/tool-themes/src/ends-page-cards.ts`.
7. Take `old-studio/templates/editor/head.js`, lines 532-614 (about 83 lines): pages. Steps 50, 92 and 102 took stretches out of this file before: the lines are those of the file as it was read.
   Put into `packages/tool-themes/src/head-pages.ts`.
8. Take `old-studio/templates/editor/panel.for-tool-themes.js`: a theme’s look cards. Step 101 cut it out of `panel.js` (lines 147-320 of that file as it was read).
   Put into `packages/tool-themes/src/panel-theme-look-cards.ts`.
9. Take `old-studio/templates/editor/screen.js`, lines 606-638 (about 33 lines): a theme’s three pages. Step 96 took stretches out of this file before: the lines are those of the file as it was read.
   Put into `packages/tool-themes/src/screen-theme-three-pages.ts`.
10. Take `old-studio/templates/filelook.for-tool-themes.js`: the band as values: fonts, ground, old forms. Step 111 cut it out of `filelook.js` (lines 76-334 of that file as it was read).
   Put into `packages/tool-themes/src/filelook-band-values-fonts.ts`.

A piece is first cut out inside the old folder and the checks are run. Then it is moved, made TypeScript, and the checks are run again. The file it came from reaches it through the bridge. The line numbers are from the reading. The new names are proposals: a clearer name is
written on this step.

## Why you want it

So that everything about "Design theme and templates" has one home, can be understood alone, and can be changed without touching the rest.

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

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 6 of the plan: The tools are cut and moved. What the reading found for this part, file by file: `docs/materials/reading/tool-themes.md`. This is move 1 of 3 for this part.

## Tried

None.
