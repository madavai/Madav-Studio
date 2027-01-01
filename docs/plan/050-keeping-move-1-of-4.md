# 50. Keeping: move 1 of 4

- State: Building
- When: Next
- Agreed: 29 December 2026, "yes"
- Stage: 3. The ground is drawn out
- Waits for: 48

## What we agreed

One small move for "Keeping and sharing" (`packages/ground-keeping`): 10 pieces cut out of other files. Saving a person's work, on the device and at the store. What each of them does is not changed.

The move list:

1. Take `old-studio/functions/api/store.js`, lines 48-70 (about 23 lines): joining lists.
   Put into `packages/ground-keeping/src/store-joining-lists.ts`.
2. Take `old-studio/templates/assist.js`, lines 203-213 (about 11 lines): the talk kept.
   Put into `packages/ground-keeping/src/assist-talk-kept.ts`.
3. Take `old-studio/templates/collect.js`, lines 55-70 (about 16 lines): read and kept.
   Put into `packages/ground-keeping/src/collect-read-kept.ts`.
4. Take `old-studio/templates/drive.js`, lines 108-194 (about 87 lines): the saved copy: parts, timing, newer copy, status words.
   Put into `packages/ground-keeping/src/drive-saved-copy-parts.ts`.
5. Take `old-studio/templates/editor/head.js`, lines 906-948 (about 43 lines): keeping.
   Put into `packages/ground-keeping/src/head-keeping.ts`.
6. Take `old-studio/templates/gridsheet.js`, lines 653-654, 1333 (about 3 lines): small choices kept on this device. Step 33 took stretches out of this file before: the lines are those of the file as it was read.
   Put into `packages/ground-keeping/src/gridsheet-small-choices-kept.ts`.
   This file changed after it was read: find the stretch by what it does, not by the line numbers.
7. Take `old-studio/templates/icons.js`, lines 228-289 (about 62 lines): one’s own icons.
   Put into `packages/ground-keeping/src/icons.ts`.
8. Take `old-studio/templates/ideabox.js`, lines 32-46 (about 15 lines): what is kept on this device.
   Put into `packages/ground-keeping/src/ideabox-kept-this-device.ts`.
9. Take `old-studio/templates/ingest.js`: what is left of it for this part, the browser's store and unsaved typing. Step 48 left it there and made no file of its own for it (about lines 1176-1326 and 1398-1564 of that file as it is on 1 January 2027, after step 48).
   Put into `packages/ground-keeping/src/ingest-browser-store-unsaved.ts`.
   This file changed after it was read: find the stretch by what it does, not by the line numbers.
10. Take `old-studio/templates/sendto.js`, lines 62-76 (about 15 lines): the old one moved.
   Put into `packages/ground-keeping/src/sendto-old-moved.ts`.

A piece is first cut out inside the old folder and the checks are run. Then it is moved, made TypeScript, and the checks are run again. The file it came from reaches it through the bridge. The line numbers are from the reading. The new names are proposals: a clearer name is
written on this step.

## Why you want it

So that everything about "Keeping and sharing" has one home, can be understood alone, and can be changed without touching the rest.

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

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 3 of the plan: The ground is drawn out. What the reading found for this part, file by file: `docs/materials/reading/ground-keeping.md`. This is move 1 of 4 for this part.

## Tried

None.
