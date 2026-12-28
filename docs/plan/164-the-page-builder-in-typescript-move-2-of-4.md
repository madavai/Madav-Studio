# 164. The page builder in TypeScript: move 2 of 4

- State: Wish
- When: Next
- Stage: 9. The last steps
- Waits for: 163

## What we agreed

The part that puts the page together is written in another language today. It is written again in TypeScript, last.

The second readers of files, which exist only in that language, go with it.

The list for this step:

1. Take `old-studio/engine/paths.py`, the whole file (about 13 lines): Says once where every folder is.
   Written again in TypeScript as `tools/build/paths.ts`.
2. Take `old-studio/engine/snapshot.py`, the whole file (about 49 lines): Keeps the app as it stands as one file named after the latest month in the data, and a list of such files.
   Written again in TypeScript as `tools/build/snapshot.ts`.
3. Take `old-studio/engine/theme.py`, the whole file (about 275 lines): Reads the house theme and turns it into the named colours, sizes, corners, shadows and fonts that every stylesheet uses; also checks the house's own slides. Lines 41-138 belong to Words and the look (the
theme as values and steps). Lines 196-252 belong to Values and their cleaners (the check of the house's slides).
   Written again in TypeScript as `tools/build/theme.ts`.
4. Take `old-studio/templates/shell.html`, the whole file (about 494 lines): The list of all scripts, stylesheets and data blocks of the page in the order they are read, with a first small script everything else needs.
   Written again in TypeScript as `apps/studio/shell.html`.
5. Take `old-studio/engine/build/__init__.py`, the whole file (about 2 lines): One line that names the folder of the build scripts.
   Becomes nothing: TypeScript does not need it.
6. Take `old-studio/engine/build/app.py`, the whole file (about 171 lines): Makes the app installable: its name card, its icons (drawn by itself when the company gives none), the small helper that lets it open with no network, and the safety rules the web address… Lines 113-170
belong to What runs at the web address (the headers and the offline helper).
   Written again in TypeScript as `tools/build/app.ts`.
7. Take `old-studio/engine/build/artifact.py`, the whole file (about 24 lines): Writes the copy of the app that is published as the one shared link, with the example data beside it.
   Written again in TypeScript as `tools/build/artifact.ts`.
8. Take `old-studio/engine/build/assist.py`, the whole file (about 31 lines): Puts what the assistant is told, its tools and the list of pages allowed to hold the app into the page.
   Written again in TypeScript as `tools/build/assist.ts`.
9. Take `old-studio/engine/build/borders.py`, the whole file (about 17 lines): Puts the countries' outlines into the page, for maps whose countries are filled by a figure.
   Written again in TypeScript as `tools/build/borders.ts`.
10. Take `old-studio/engine/build/fonts.py`, the whole file (about 26 lines): Puts the font a reader may choose in Settings into the page itself, so letters look the same with no network.
   Written again in TypeScript as `tools/build/fonts.ts`.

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

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 9 of the plan: The last steps. This is part 2 of 4 of "The page builder in TypeScript".

## Tried

None.
