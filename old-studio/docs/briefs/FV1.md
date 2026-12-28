# FV1: the formula sign opens a panel for formulas alone, made for someone who never used a spreadsheet (the worker's brief)

Written 23 December 2026 by the data build's fifth coordinator (`session_01AxkzwaS5fEBkp1SgDSqFz3`). Branch `claude/da-fv1`. Decisions 9632 to 9647. Read `docs/handoff-data.md` ("CAPTURED, 23 December 2026, about 21:00 UTC, A MOCK WITH HIM: THE FORMULA SIGN OPENS A PANEL FOR FORMULAS ALONE"), `docs/briefs/FS1.md`, `FS2.md`, `FN1.md`, `PV1.md`, the rules `data-formula.md`, `data-sheet.md`, `ui.md`, `everywhere.md`, `docs/briefs/DA.md` ("How a worker works with the coordinator"). **The mock he tried**: `docs/briefs/mocks/formula-panel.html` (open it in a browser, press every tile: it shows layout and behaviour; its code and its small engine are a mock, nothing of it is copied; the look is the house theme's and PV1's form).

## The owner's words (23 December 2026, about 20:55 to 21:00 UTC)

"In the edit screen, one of the most used options will be formulas, so working with formulas should be made very friendly. I like that you're given the formula symbol above the cells. When the user clicks on it, can you make the right panel only for formulas? Every time the user clicks on a specific formula, split the right panel's top section into a formula and details on how to use that formula, even more friendly. Think of someone who's never worked in [a spreadsheet program]. Think from that level perspective to make it so easy." And: "When I click on this formula icon, everything should be about working with formulas, made simple, easy, and [awesome] feeling that [it's] easy to [use] formulas."

## What the owner sees

1. **The sign beside the field over the cells is a switch.** Pressed, it lights and the whole right panel is **Formulas**: the other cards step aside. Its cross, the sign again or Escape bring them back as they stood. It opens the panel if it was shut. A cell that holds a formula, with the sign lit, opens on that formula; without the sign the panel behaves as today. The card Formula among the other cards stays (never a capability removed), its head leading here too; one card, one state, one set of ids: **the card's own body is moved, never made twice**.
2. **It begins with one question, "What do you want to work out?"**: a field that takes the reader's own words ("total", "how many", "find", "loan"), then the tiles by what they do for a person: Add and count; For every row; Find something; Choices; Words; Dates; then Every function (the list of 132) at the end. Every sentence and function of today stays reachable; Sum and Another total ("In one press") stand first where figures are in hand.
3. **A formula chosen, the panel is in two parts.**
   - **At the top, the formula**: a back arrow to all formulas and its name; the sentence with its parts as choices ("Add up **Units** where **Country** is **France**"); **the answer at once**, large; the formula as written, small, under it; one carrying button, "Put it in E2" for one answer or "Fill the whole column" for an answer a row; Start again. A heading or cells pressed in the sheet answer the part in hand, as today.
   - **Under it, "How it works"**, on a quieter ground, scrolling by itself: one plain sentence as to someone who never used a spreadsheet ("It is like a phone book: you know the name, it finds the number."); three numbered steps that name the reader's **own** columns and counts ("That is 4 of 8 rows, lit in the sheet."); the working out "With your own numbers" for the first rows; one "Good to know". A small arrow folds this part, kept on this device, for who does not need it.
4. **The sheet shows it too**: the columns the formula reads are lit, rows it skips are pale, and the answer stands in the cells in the brand colour before it is kept; Cancel, another tile or leaving the panel takes it away; nothing is written until the button is pressed, one step of Undo then.
5. **Kind when something is off (D-4)**: words in a figure column ("2 rows hold words, not figures: they are left out."), a look-up not found ("Found for 118 rows, not for 2."), nothing chosen yet, a cell that would read itself: what, why, what to do; never an error code alone. A code met in a cell (#DIV/0! and the like) is explained in the same place.
6. **A function typed or chosen from the list by a hand that knows it** gets the same two parts: its parts named in plain words, its sentence and example of today (FN1), what each part takes.
7. Light, dark, phone (the panel as the sheet from below: the formula first, How it works under it), by keys and with a screen reader; English, French, Spanish.

## How

- **One list of words, beside the cards of `PORTAL.formula`**: for each sentence its plain sentence, its steps as patterns with the parts' names, its working out as values, its tip; read by one function, never markup, in three languages, after the first screen (`shell-tcards`; the start's ceiling is 6,430 KB: say both figures). A check holds that every sentence and every function has them, in the three languages, and that no step names a part the sentence has not.
- The preview is a value of the sheet (as `lits` are), drawn by the one drawing, never written into the record; at 250,000 rows only the rows in view are worked out for it (counts in `sheet.*`).
- The host of the card stays the one of FC1: a slide's and a dashboard's table keep their card as it is in this step; what a host must give for the panel is written down for TE4b.
- **PV4 (the bigger view: a window or a tray under the sheet) follows this step and shows the same two parts side by side**: lay the parts so that they can stand beside each other.
- `templates/panel.js` is section 17's: ask the coordinator before a line of it. PV2 (`templates/tguide.js`: which card opens), ER1 (the title row while editing), TE4a and OE1 are beside or right after you: take `main` in often.

## Checks

The walk's block "FV1: …": the sign on and off, the other cards back as they stood; each group's tiles; the field with ten words of a beginner in each language; five sentences built by clicks alone with a real mouse, the answer against the one kept; lit and pale rows; the kind lines; the list; a formula cell opened on its parts; Undo; light, dark, 390 px, French. `check-cells`, `check-late`, `check-help`, `check-panel`, `check-sheetface`, tokens, build, all unit tests; the blocks FS1, FS2, FN1, FC1, TE3, TE2d, PV1, PV5.

## Done when

Rules and Help written, in the owner's words. No product name of another company in any file. Open a draft pull request, mark it ready when the checks pass, report to the coordinator with pictures (light, dark, 390 px) beside the mock. Do not merge.
