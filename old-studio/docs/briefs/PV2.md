# PV2: the panel helps: it opens the card that fits, keeps what was used lately, finds a setting (the worker's brief)

Written 23 December 2026 by the data build's fifth coordinator (`session_01AxkzwaS5fEBkp1SgDSqFz3`). One of five steps the owner chose on 23 December from a mock he tried: `docs/briefs/mocks/panel-options.html` (open it in a browser: it shows layout and behaviour; its code is a mock, nothing of it is copied, the look is the house theme's). His words: `docs/handoff-data.md`, "THE TABLE'S PANEL, AS THE OWNER CHOSE IT". Read that item, `docs/briefs/PV1.md`, `docs/briefs/TE3.md`, `CLAUDE.md`, `AGENTS.md` (worker), `.claude/rules/data-sheet.md`, `.claude/rules/ui.md`, `.claude/rules/everywhere.md`. Decisions 9552 to 9559. Branch `claude/da-pv2`. Starts when TE2d (#891) is merged; PV1 changes the rows' form beside you (`templates/tcards.js`, the panel's builder): this step changes which card is open and what stands over the cards, never a row's form.

## The owner's words

Chosen in a prompt, all of them: "It opens what you need", "Used lately", "Find a setting". And: "Working in data is complex ... The right panel section is too congested." "How to make the user experience awesome by making the user feel good to work?"

## What the owner sees (a table's panel: a data source's sheet first; a slide's and a dashboard's table by the same host once TE4a is in)

- **It opens what fits**: figures chosen, Number is open; words, Look; a whole column or row, Rows and columns; an empty cell under or beside figures, Formula with Sum proposed. One quiet line says why ("Number is open because you chose figures."). **The reader's own hand wins**: once a card is opened or shut by
  hand the panel stops following for that visit to the sheet, until the next kind of choice is made by the mouse in the sheet; a card being typed in is never shut under the reader; the last card a reader opened stays open as today where nothing fits better. Nothing jumps while a range is being dragged: it follows at the end of the choice.
- **Used lately**: one row over the cards with the reader's last choices of look (a number form, a colour, a style, bold …), newest first, at most five, each a small chip with its short name (a colour with its dot); one press uses it on the cells in hand, one step of Undo. Kept on this device for the visit and the next (the app's one way of keeping a
  reader's small things; cleaned by rule; never sent). Acts that change data (delete, sort, a formula) are not kept there.
- **Find a setting**: the magnifier in the panel's head opens one field; a word ("border", "euro", "sort") lists the rows that fit, in the reader's language and in English, each with its card's name; a press opens that card, brings the row into view and lights it for a moment; Escape gives the panel back. What a card says it cannot do for
  the cells in hand is found too, greyed with its reason.
- By keys alone and by touch each works; a screen reader hears the line of why and the number of answers.

## How

- **One list says what a table's panel holds** (each row's name, its words to be found by, its card): it is the cards' own values (`PORTAL.tcards`, Tidy's and the Formula card's), never a second list written beside them: a check holds that every row of every card is found by its name.
- What fits a choice is one pure rule of the engine's (the kind of what is chosen, by counts, never a walk over a large range: `holds`, the column's facts), asked by every host.
- The house's parts only: the chip, the field, the menu's rows (`.mn`), `PORTAL.panel`; nothing floats over the sheet.
- The words in three languages come with the cards (after the shell). The start's ceiling is 6,430 KB: say both figures.

**Not here**: the rows' form (PV1), trying by pointing (PV3), the bigger view (PV4), the quick bar (PV5).

## Checks

The walk's block "PV2: …": each kind of choice and the card it opens, the hand winning, a drag, Used lately used again and kept over a reload, a setting found in English, French and Spanish and lit, a greyed one with its reason; 250,000 rows by counts. `check-panel`, `check-cells`, `check-help`, `check-late`, tokens, build, all unit tests; the blocks TE3, TE3b, PV1, TL1, FS1, TE2d.

## Done when

Rules and Help written (`.claude/rules/data-sheet.md` and its reference, in the owner's words). No product name of another company in any file. Open a draft pull request, mark it ready when the checks pass, report to the coordinator with pictures (light, dark, 390 px) beside the mock. Do not merge.
