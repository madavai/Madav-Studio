# TL1: Remove duplicates and the tidy tools (the worker's brief)

Written 23 December 2026 by the data build's fifth coordinator (`session_01AxkzwaS5fEBkp1SgDSqFz3`). The owner's observation D-29
(`docs/handoff-data.md`: his words and the ideas given to him, point 4), built as proposed (he, away: "Any open point, go ahead with your
recommendation"). Read `docs/briefs/TE.md`, `docs/briefs/TE1c.md`, `docs/briefs/DC2.md`, then `CLAUDE.md`, `AGENTS.md` (worker),
`.claude/rules/data-page.md`, `data-column.md`, `data.md`, `ui.md`. Decisions 9384 to 9395. Branch `claude/da-tl1`. TE2b
(`templates/grid.js`) and TE2f (`views/data.js`) are built beside you: merge `main` often.

## The owner's words

"Don't forget to add a capability to remove duplicates, things like that ... Make that easy."

## What the owner sees (a data source, Edit)

A section **Tidy** in the side panel of the sheet, icons with one short word, and the same in the right click menu of a column's letter:
1. **Remove duplicates**: which columns make two rows the same (all at first, each a tick by its heading); at once "312 of 9,120 rows are
   there more than once", with a few of them shown; "Keep the first" or "the last"; Remove 312 rows. One step of Undo, said in words.
2. **Trim spaces** (in front, behind, doubled inside).
3. **Capitals**: as a name (New York), all capitals, none, as a sentence.
4. **Split a column** by a comma, a space, a semicolon, a dash or a sign of one's own: the parts in new columns beside it, shown before.
5. **Fill the empty cells** with the value above (or below).
6. **Make look-alikes one**: the values the column's card names as probably one ("North", "north", "NORTH"), each group with the spelling
   proposed (the most used), each group a tick.
Each works on the columns chosen (else the column in hand), says before it acts how many cells or rows it would change with three examples
"before, after", is one act and one step of Undo, and says after what it did. Nothing to do: one calm sentence. A formula's cell is left
as it is and counted in words. Where the profile shows the need, the column's card leads here: "More than once" on an ID and "Probably one
value" (only where the source can be edited now; else its reason, as Edit says it).

## How

Pure rules first, in the one engine (`PORTAL.cells`, an act each with its count, `why` in words), the look-alikes and the doubles by the
profile's own rules (`PORTAL.profile`, `PORTAL.sources.header`), never a second; a sheet of 250,000 rows by 50 columns: counted once for a
choice, in runs with the page's turn between, guarded by counts. A removed row takes its look and height; formulas follow as at a delete. A
merge that would be cut is refused in words. The preview is a few lines, never a second table.

**Not here**: a file's source in use (marked steps that play again on a newer file: DA4d, later: say so where it stands); a look-up and the
formula sentences (their own steps); nothing on slides yet (TE3, TE4 bring the panel there: write nothing that only fits this page).

## Checks

`tools/check-cells.mjs` new parts with small sheets and known answers for each tool, and at volume by counts; a walk's block "TL1: …" with
each tool, its preview and Undo, light, dark, 390 px, French; `check-profile`, `check-sources`, `check-help`, `check-late`, the unit tests,
tokens, build; the blocks TE2a, DA4a2, DC2, DA4c1. The start's ceiling is 6,430 KB: say what the page measures.

## Done when

The pull request from `claude/da-tl1` is open, ready, mergeable, rules and Help written in the three languages, reported to the coordinator with
pictures of each tool. No product name of another company in any file. Do not merge.
