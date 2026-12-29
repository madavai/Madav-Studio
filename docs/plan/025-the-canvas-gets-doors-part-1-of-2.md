# 25. The canvas gets doors: part 1 of 2

- State: Done
- When: Now
- Agreed: 28 December 2026, "Agree, start when stage 1 closes"
- Stage: 2. The knots are opened
- Waits for: 10

## What we agreed

The canvas of a slide is one script cut into 18 files. The formula rules and the sheet's rules stand inside it and take their limits from it, so the ground leans on a layout.

The list for this step:

1. `old-studio/templates/formula.js` (2,259 lines): The one formula engine: it reads a formula's letters, works it out when its cell is asked, follows cells that move, reads other sources, and turns a workbook's formula into the app's own.
   This file changed after it was read.
2. `old-studio/templates/cells.js` (4,025 lines): The rules of every table: how a sheet of any size is held, every change to it, and what a cell says and wears.
   This file changed after it was read.
3. `old-studio/templates/canvas/model.js` (584 lines): Names everything a slide may hold and cleans whatever is read back: things, colours, looks, words.
4. `old-studio/templates/canvas/tables.js` (52 lines): Passes the table’s and the formulas’ rules on under the names a slide uses, works out column widths, and lays accounting and slanted words in a cell.
5. `old-studio/templates/canvas/tabletools.js` (434 lines): A table’s tools: a chart from it, its files as lines or a spreadsheet, filling it from a data source, cells pasted in, and its filter menu.
6. `old-studio/templates/canvas/sheetbook.js` (396 lines): Reads a spreadsheet file: its sheets, cells, formats, formulas, filters and colour rules, and turns a chosen range into a table as values.
7. `old-studio/templates/canvas/wordsin.js` (125 lines): Reads words copied in another program into clean text values: bold, links, lists, line by line; never runs or shows the copy.
8. `old-studio/templates/canvas/presetdefs.js` (182 lines): A table of the open standard’s own preset shapes, as formulas for their outlines, handles and joining points.
9. `old-studio/templates/canvas/objects.js` (1,037 lines): Cleans each thing kept on a slide or a theme’s page; holds the gallery of shapes and the rules that draw them.
10. `old-studio/templates/canvas/slides.js` (604 lines): Works out readable colours, how words and tables look, what a slide shows, and carries old themes over.

A door is a short list at the top of a file: what it offers to other files, and what it uses from them. Nothing is moved, and nothing a person sees changes. After this, a file of this script can be taken out alone.

## Why you want it

The ground cannot lean on a layout. The formulas and the sheet's rules must stand by themselves before they can go down.

## Good looks like

- Every file of the list says at its top what it offers and what it uses.
- No file of the list reaches into another, except through what that one offers.
- You open the Studio and it behaves as before. The step's checks pass (`docs/reference/how-the-move-goes.md`, "Which checks, and when").

## Ifs and buts

- A kept formula result is marked by the text of its rules: parting the rules must not make every kept source work itself out anew.
- A check that passed before fails: the step is not accepted.
- A row of the list turns out to be wrong (the place, or the lines): nothing is moved on a guess. The question goes to the coordinator, the recommended answer first.

## Not included

Anything that is not a row of the list.

---

## How we got there

(one short line for each point that mattered, "None." where there was none; nothing is built from this part)

### You asked

28 December 2026: "Nothing green turns red": a step is accepted when every check that was green before it is still green.
The old Studio's known red ones stay red and are listed.
27 December 2026: "Finish, then convert". 27 December 2026: "Madav-Studio is home". 27 December 2026: "Yes, this way" (one part at a time, checked after each, the ground first). 27 December 2026: "Smaller cards" (each step carries its own exact list: what is taken from the copy,
and where it is put).

### Agent understood

One step of moving the Studio that exists into the new structure.

### Options and advice

None.

### Turned down, and why

None.

### Still open

None.

## Reference

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 2 of the plan: The knots are opened. This is part 1 of 2 of "The canvas gets doors".

## Tried

29 December 2026, by a reviewer who did not build it. Pull request 84, steps 25 and 26 together.

The doors were written by the program. With its door taken off, each of the 20 files of the canvas is `main`'s file, byte for byte, `formula.js` and `cells.js` among them; they are the 10 and 10 rows of the two lists.
The Studio was built anew from the branch and from `main` and compared file by file, 117 files: the same, and the mark of the rules is the same in both. So no block of the walk and no pressed point was run (decision 71).
All 20 doors were read against the script by a reader of the reviewer's own: none differs. With one name taken out of a door, the check says so.
An older check changed by one line, decided by the reviewer: the test "a door is no rule" takes a file's own door off before its trial door. It still turns red when a door changes the mark.
`cells.js` uses `apartBy3`, which nobody declares: its line stands as it was and the check says "known" (step 293).
One gap, in words: the page "A door" left out three files that use what others hang on `PORTAL`. The coordinator added them with these papers.
GitHub ran the old Studio's unit checks: 208 of 208 files, none new red; three known ones were red beside others and right alone. Not tried: the walk and the pressed points.
