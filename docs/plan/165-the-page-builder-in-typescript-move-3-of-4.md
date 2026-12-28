# 165. The page builder in TypeScript: move 3 of 4

- State: Wish
- When: Next
- Stage: 9. The last steps
- Waits for: 164

## What we agreed

The part that puts the page together is written in another language today. It is written again in TypeScript, last.

The second readers of files, which exist only in that language, go with it.

The list for this step:

1. Take `old-studio/engine/build/frontpage.py`, the whole file (about 59 lines): Gives the page the company's emblem and logo and the two pictures of the home's band.
   Written again in TypeScript as `tools/build/frontpage.ts`.
2. Take `old-studio/engine/build/gallery.py`, the whole file (about 203 lines): Reads the company's own presentation templates from a folder, cleans each to plain values and hands them to the page. Lines 28-170 belong to Values and their cleaners (the cleaner of a template).
   Written again in TypeScript as `tools/build/gallery.ts`.
3. Take `old-studio/engine/build/icons.py`, the whole file (about 78 lines): Packs the picker of 2,176 icons and the five brand marks small and hands them to the page.
   Written again in TypeScript as `tools/build/icons.ts`.
4. Take `old-studio/engine/build/lean.py`, the whole file (about 176 lines): Takes the notes, the indentation and the empty lines out of scripts and stylesheets before they go into the page; nothing else is changed.
   Written again in TypeScript as `tools/build/lean.ts`.
5. Take `old-studio/engine/build/portal.py`, the whole file (about 243 lines): Puts the whole app together: every script, stylesheet and data block into one page, and the variants of it (test company, another company, an empty start, a separate web address).
   Written again in TypeScript as `tools/build/portal.ts`.
6. Take `old-studio/engine/build/roles.py`, the whole file (about 76 lines): Turns the roles file (or the directory groups) into what the page and the store may know: scrambled marks of addresses or groups with a role, never a name. Lines 26-57 belong to Who may see and change
(reading the roles and the groups).
   Written again in TypeScript as `tools/build/roles.ts`.
7. Take `old-studio/engine/build/sample.py`, the whole file (about 24 lines): Hands the sample content's name, colours and logo to the page as one more design theme.
   Written again in TypeScript as `tools/build/sample.ts`.
8. Take `old-studio/engine/build/shrink.py`, the whole file (about 476 lines): Makes the scripts of the page smaller by fixed rules: spaces go and names inside a function are written shorter.
   Written again in TypeScript as `tools/build/shrink.ts`.
9. Take `old-studio/engine/build/slice.py`, the whole file (about 108 lines): The one list of which parts of the app a downloaded dashboard file carries, and which may never go into a file. Lines 16-95 belong to The reader of a downloaded file (the parts a file carries, and
those refused).
   Written again in TypeScript as `tools/build/slice.ts`.
10. Take `old-studio/engine/build/split.py`, the whole file (about 77 lines): For the web address only, takes the scripts out of the one page into files of their own, so a second visit is quick; it can put them back exactly.
   Written again in TypeScript as `tools/build/split.ts`.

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

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 9 of the plan: The last steps. This is part 3 of 4 of "The page builder in TypeScript".

## Tried

None.
