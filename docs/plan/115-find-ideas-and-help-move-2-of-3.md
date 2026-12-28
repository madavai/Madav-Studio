# 115. Find, ideas and help: move 2 of 3

- State: Wish
- When: Next
- Stage: 6. The tools are cut and moved
- Waits for: 62, 114

## What we agreed

One small move for "Find, ideas and help" (`packages/tool-find`): 10 files moved. Find and replace, ideas, the assistant, the Help. What each of them does is not changed.

The move list:

1. Take `old-studio/templates/assist.js`, the rest of the file (about 427 lines): The side panel where a person talks to the assistant: it cleans what the assistant proposes to plain values, shows a preview, draws only on a press, and keeps the talk per document. Steps 50, 58
and 62 took stretches out of this file before: the lines are those of the file as it was read.
   Put into `packages/tool-find/src/assist.ts`.
2. Take `old-studio/templates/helpview.js`, the rest of the file (about 315 lines): The Help on the screen: the manual, its search, small films of how to click, and Try it with a ring round the next thing to press.
   Put into `packages/tool-find/src/helpview.ts`.
3. Take `old-studio/templates/help.js`, the whole file (about 270 lines): The rules of the Help: which entries stand in which chapter, what a search finds, when each moment of a demonstration plays.
   Put into `packages/tool-find/src/help.ts`.
4. Take `old-studio/templates/ideas.js`, the whole file (about 270 lines): Decides which ideas a chart or a thing is offered, in what order and why, what applying one changes, and says a chart in one sentence.
   Put into `packages/tool-find/src/ideas.ts`.
5. Take `old-studio/templates/phrase.js`, the rest of the file (about 219 lines): Reads a few typed words by fixed rules into a chart or block, its figure, its grouping and its period, or into a shape, and says what it did not understand. Step 71 took stretches out of this file
before: the lines are those of the file as it was read.
   Put into `packages/tool-find/src/phrase.ts`.
6. Take `old-studio/templates/ideabox.js`, the rest of the file (about 153 lines): Shows the small mark "3 ideas" beside a chart or a thing, the short list, the preview and Apply, and remembers what was looked at or put away. Step 50 took stretches out of this file before: the
lines are those of the file as it was read.
   Put into `packages/tool-find/src/ideabox.ts`.
7. Take `old-studio/templates/editor/phrase.js`, the rest of the file (about 150 lines): The sentence box over the blocks gallery: suggests known words, shows its reading in chips and places the block or chart it read. Step 79 took stretches out of this file before: the lines
are those of the file as it was read.
   Put into `packages/tool-find/src/editor-phrase.ts`.
8. Take `old-studio/templates/assistant.json`, the whole file (about 134 lines): What the assistant is told, in plain sentences, and the four things it may do, each with the values it may hand over.
   Put into `packages/tool-find/src/assistant.json.json`.
9. Take `old-studio/templates/editor/ideas.js`, the rest of the file (about 109 lines): Offers ideas for a thing just added, shows one on the real thing before it is taken, and says a thing in words that can be changed. Step 99 took stretches out of this file before: the lines
are those of the file as it was read. First cut out, each into a file of its own in the old folder, for a later step: lines 58-91 into `old-studio/templates/editor/ideas.for-tool-steps.js`.
   Put into `packages/tool-find/src/editor-ideas.ts`.
10. Take `old-studio/templates/findbar.js`, the whole file (about 109 lines): The slim bar to find and replace words in a table of cells or, with other rules handed in, in a presentation.
   Put into `packages/tool-find/src/findbar.ts`.

"The rest of the file" is what is left once the stretches of other parts are cut out. Those stretches stay in the old folder, each as a file of its own, until their own steps. The line numbers are from the reading. The new names are proposals: a clearer name is written on this
step.

## Why you want it

So that everything about "Find, ideas and help" has one home, can be understood alone, and can be changed without touching the rest.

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

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 6 of the plan: The tools are cut and moved. What the reading found for this part, file by file: `docs/materials/reading/tool-find.md`. This is move 2 of 3 for this part.

## Tried

None.
