# 166. The page builder in TypeScript: move 4 of 4

- State: Wish
- When: Next
- Stage: 9. The last steps
- Waits for: 49, 165

## What we agreed

The part that puts the page together is written in another language today. It is written again in TypeScript, last.

The second readers of files, which exist only in that language, go with it.

The list for this step:

1. Take `old-studio/engine/build/worldmap.py`, the whole file (about 17 lines): Puts the outline of the land into the page, for every map.
   Written again in TypeScript as `tools/build/worldmap.ts`.
2. Take `old-studio/engine/build/yours.py`, the whole file (about 64 lines): Hands the page the icons and shapes of one's own that lie in two folders of the repository.
   Written again in TypeScript as `tools/build/yours.ts`.
3. Take `old-studio/engine/ingest/__init__.py`, the whole file (about 2 lines): One line that names the folder of readers.
   Becomes nothing: TypeScript does not need it.
4. Take `old-studio/engine/ingest/borders.py`, the whole file (about 152 lines): Turns a public set of the world's countries into small outlines for the filled map, with fewer points and one shared line between neighbours.
   Written again in TypeScript as `tools/build/ingest-borders.ts`.
5. Take `old-studio/engine/ingest/chargeback.py`, the whole file (about 301 lines): Reads a cost export with untidy headings and turns it into rows by month, person, project and cost centre, with its totals. Lines 131-261 belong to Counting and data rules (kind of work, vendor
names, totals). Lines 264-280 belong to builder (keeping the page it came from).
   Written again in TypeScript as `packages/ground-reading/src/chargeback.ts`.
6. Take `old-studio/engine/ingest/table.py`, the whole file (about 767 lines): Reads a table out of any file people hand over (workbook, text, web page, list) and understands untidy headings, figures, days and currencies.
   Written again in TypeScript as `packages/ground-reading/src/table.ts`.
7. Take `old-studio/engine/ingest/worldmap.py`, the whole file (about 88 lines): Turns a public outline of the world's land into one drawing for the maps.
   Written again in TypeScript as `tools/build/ingest-worldmap.ts`.

Each file is written again in TypeScript and does the same work. Where the page already does the same in TypeScript by then, the two are made one. The new names are proposals: a clearer name is written on this step.

## Why you want it

It is the last part in another language. With it done, the whole project is one language.

## Good looks like

- Every file of the list is written in TypeScript and does the same work.
- The page that is built is the same as before.
- The old files of the list are gone from the old folder.
- You open the Studio and it behaves as before. The step's checks pass (`docs/reference/how-the-move-goes.md`, "Which checks, and when").
- `docs/reference/where-every-file-goes.md` shows these rows as moved.

## Ifs and buts

- The new builder writes a page that differs from the old one: the step is not done.
- A second reader in the old language is still used by a check: the check is kept and pointed at the one reader.
- A row of the list turns out to be wrong (the place, or the lines): nothing is moved on a guess. The question goes to the coordinator, the recommended answer first.

## Not included

Anything that is not a row of the list.

---

## How we got there

(one short line for each point that mattered, "None." where there was none; nothing is built from this part)

### You asked

27 December 2026: "Finish, then convert". 27 December 2026: "Madav-Studio is home". 27 December 2026: "Yes, this way" (one part at a time, checked after each, the ground first). 27 December 2026: "Smaller cards" (each step carries its own exact list: what is taken from the copy,
and where it is put). 26 December 2026: "everything has to be TypeScript".

### Agent understood

One step of moving the Studio that exists into the new structure.

### Options and advice

None.

### Turned down, and why

None.

### Still open

None.

## Reference

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 9 of the plan: The last steps. This is part 4 of 4 of "The page builder in TypeScript".

## Tried

None.
