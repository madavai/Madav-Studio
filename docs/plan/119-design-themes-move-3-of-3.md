# 119. Design themes: move 3 of 3

- State: Wish
- When: Next
- Stage: 6. The tools are cut and moved
- Waits for: 118

## What we agreed

One small move for "Design theme and templates" (`packages/tool-themes`): 7 files moved. What a presentation or a dashboard wears. What each of them does is not changed.

The move list:

1. Take `old-studio/templates/shell/themes.js`, the rest of the file (about 872 lines): Design themes: the list, made, copied, chosen, deleted; what slides, the front page's band and the app wear of it; its files; sharing it. Step 51 took stretches out of this file before: the
lines are those of the file as it was read. First cut out, each into a file of its own in the old folder, for a later step: lines 997-1013 into `old-studio/templates/shell/themes.for-process-data-source.js`.
   Put into `packages/tool-themes/src/themes.ts`.
   This file changed after it was read: find the stretch by what it does, not by the line numbers.
2. Take `old-studio/templates/editor/sections.js`, the rest of the file (about 338 lines): A design theme’s rail of sections (Basics, Hero, Dashboards, Slides, Data, Downloaded file): follow Basics or set its own, their cards and live samples. Step 107 took stretches out of this
file before: the lines are those of the file as it was read. First cut out, each into a file of its own in the old folder, for a later step: lines 318-370 into `old-studio/templates/editor/sections.for-process-dashboard.js`.
   Put into `packages/tool-themes/src/sections.ts`.
3. Take `old-studio/templates/gallery.js`, the whole file (about 173 lines): What a template is and how it is cleaned: a presentation's slides with hint words and no figures, or a dashboard's tiles. Left behind, not moved: lines 75-88, dashboard templates of a kind that is no
longer made.
   Put into `packages/tool-themes/src/gallery.ts`.
4. Take `old-studio/templates/editor/hero.js`, the rest of the file (about 139 lines): The home’s band edited on the slide’s screen: its size, background, fonts, logo, its own cards and its small pop-up on a tablet. Steps 59, 96 and 99 took stretches out of this file before: the
lines are those of the file as it was read. First cut out, each into a file of its own in the old folder, for a later step: lines 42-46 into `old-studio/templates/editor/hero.for-tool-together.js`.
   Put into `packages/tool-themes/src/hero.ts`.
5. Take `old-studio/templates/views/lib/widgets/dlook.js`, the whole file (about 120 lines): Works out what a dashboard wears of a design theme: its colours, its two fonts, its tiles' corners and its tables' colours.
   Put into `packages/tool-themes/src/dlook.ts`.
6. Take `old-studio/templates/editor/preview.js`, the whole file (about 91 lines): A theme’s Preview: one whole-window view of band, dashboard, slides and table with sample content, stepped through by its keys.
   Put into `packages/tool-themes/src/preview.ts`.
7. Take `old-studio/templates/editor/foot.js`, the rest of the file (about 33 lines): The footer of a theme’s slides: its words, its date, its card, and a slide’s own switch for it. Step 92 took stretches out of this file before: the lines are those of the file as it was read.
   Put into `packages/tool-themes/src/foot.ts`.

"The rest of the file" is what is left once the stretches of other parts are cut out. Those stretches stay in the old folder, each as a file of its own, until their own steps. The line numbers are from the reading. The new names are proposals: a clearer name is written on this
step.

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

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 6 of the plan: The tools are cut and moved. What the reading found for this part, file by file: `docs/materials/reading/tool-themes.md`. This is move 3 of 3 for this part.

## Tried

None.
