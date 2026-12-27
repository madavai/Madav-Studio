# OE1: one Edit for every data source; one in use is beautified and grown, never changed (the worker's brief; it replaces LK1, which was never started)

Written 23 December 2026 by the data build's fifth coordinator (`session_01AxkzwaS5fEBkp1SgDSqFz3`). Read the owner's words in `docs/handoff-data.md` ("THE QUICK BAR, AND THE LOOK OF A SOURCE THAT CANNOT BE EDITED", D-18, D-24), `docs/briefs/TE2d.md`, `docs/briefs/PV1.md`, the brief of DA4e1 and its rules ("a look is never data"),
`CLAUDE.md`, `AGENTS.md` (worker), `.claude/rules/data-sheet.md`, `.claude/rules/data-page.md`, `.claude/rules/everywhere.md`. The mock: `docs/briefs/mocks/panel-options.html`, the switch "This data source" (layout and behaviour only). Decisions 9580 to 9591. Branch `claude/da-oe1`. Starts when PV1 (#910) and PV5 (the quick bar) are on `main`: it greys their tiles and buttons through the engine, never a list of its own. Read also `docs/handoff-data.md`, "DECIDED BY THE OWNER, 23 December 2026, about 19:10 UTC: ONE VIEW, ONE EDIT" and the item under it.

## The owner's words

"Also, for the data sources that cannot be edited, I want some of the changes, like changing the color, changing the font type, and changing the table format type. Those capabilities I need for those data sources also. I will let you think through how to make it happen." Chosen in prompts: "The same Edit button"; "Whole columns and the
table".

And on 23 December, about 18:20 to 19:15 UTC, with a picture of a source in use whose Edit was greyed: "Where is the edit button? I don't want two different experiences. This is not friendly for the user. I don't want it by column. The experience to edit has to be the same: one edit button on the top." "I didn't mean always editable. I meant the screen feel for the user should be the same. The user clicks on the edit button, then the screen just stays the same. It becomes an editable view with the capability to edit." "Coming to the data source that is already in use. I am thinking of giving the user the floating bar that is there in the edit mode, where the user can only modify look and feel beautification (font change, color, size, etc.) and not change the data in the cells. In the change mode, the user can only add new columns. I'm not sure if we should allow renaming." "A user can always copy a data source and create a new dashboard, so maintaining the sanity of an existing data source which is connected to a dashboard is key." Chosen in prompts: a column may be renamed, "Yes, charts follow it"; a wrong value: "A rule, or the file itself"; a column added holds "Formula only".

## What the owner sees

- **Edit is never greyed for one who may change things.** On a data source whose data cannot be changed here (something draws on it; it is kept up from a folder or a drive; it is the portal's own), Edit opens the same sheet and the same panel as always. One quiet line says it: its data is not typed in here, and why (the reason Edit was greyed
  with until now); its look can be changed.
- **Everything about the look works**: Look (font, size, weight, colours of the fill and the words, align, wrap, borders), Number (every form, decimals, below zero), Colour by value, Table style and its parts, cell styles, widths and heights, hide and show, freeze, the columns' order.
- **Everything that changes data is greyed with the same reason**: typing in a cell, a formula, paste, fill, clear, insert and delete, a sort that moves rows, Tidy, merge, replace; in the panel, the right click, the quick bar and by the keys alike. Find still finds. Choosing, adding up and copying work as in the view.
- **A look goes on whole columns, the heading row or the whole table.** A cell pressed chooses its column, and one line says why: a newer file keeps the look of a column, and could not keep that of a cell. A single value is marked by a rule of Colour by value.
- **Save keeps the look; Cancel lets it go**; each change a step of Undo; saved, the view shows it at once (the one sheet), for everyone who sees the source.
- **A newer file keeps every look** by the columns' keys: a column that is gone lets its look go, a new one wears the table's style. A chart drawn from the source never changes; a dashboard's table that shows the source (TE5) begins with this look.
- **Pressing Edit moves nothing**: the sheet, the heading row, the search and the panel stand where they stood; Save and Cancel stand where Edit stood (measured in the block: no element of the sheet moves by a pixel).
- **A column is renamed** (a double click on its name, `PORTAL.inplace`): every chart, dashboard, slide and formula that reads it follows, since they hold its key. Prove it first: a check that renames a column read by a chart, a dashboard's table, a formula of another source and a check, and finds each still working under the new name. If one of them holds the name, say so to the coordinator before switching the rename on.
- **A column is added, and it holds a formula** (Add a column, the Formula card): its cells are worked out, never typed; a newer file works it out again. A typed column is refused there with the reason.
- **A greyed cell says the ways out, in one line**: its data is kept as it was brought in because these pages read it (their names); to change the data, make a copy ("Copy this data source", the act that exists, offered right there) or correct the file. (A correction kept as a rule, "replace this value everywhere in the column", is a later step: leave its place in the line.)
- **Deleting stays off; Hide covers it.**
- On a source that can be edited nothing changes: a look on single cells stays possible there, and everything else as today.

## How

- **One engine says it**: a sheet that takes looks alone is a value of the sheet (as `ro` marks a column that is worked out), so `PORTAL.cells.why` greys every act that writes data, for every host, with the place's reason; never a list of greyed controls in the page.
- **The look is kept where DA4e1 keeps a file's look** (`look` of the record, by the columns' keys; `PORTAL.sources.look`), grown by what a column wears (the engine's whole-column look, `wr`: font, colours, align, number form, borders), the colour rules by value and the table's style and switches; one cleaner; cut by the store's rule of
  parts; nothing of it a row's. `F.kept` reads it off the sheet as it does today; the kept data is not written at all by such a save.
- At 250,000 rows a look costs nothing a row: it is asked a column (counts in `sheet.*`).
- The words of the state (the card About, the reason of Edit) say the same sentence everywhere.

**Not here**: corrections on a source in use, also as a rule (DA4d); the one panel that shows a column's card and the table's cards in the view and in Edit alike (OE2, after CC1); who may edit; a typed cell of a connected source that nothing reads when a newer file comes; a look on single cells of such a source (the owner chose columns); the form of the cards (PV1).

## Checks

The walk's block "OE1: …": nothing moves at Edit; a rename followed by every reader; a formula column added and worked out again by a newer file, a typed one refused; the greyed cell's line and its Copy; each kind of source that cannot be edited; every look tile works and is in the view after Save; every data act greyed with the reason (panel, right click, keys, quick bar where it is in); a cell pressed chooses its column; a newer file with a column moved, one gone, one new, and rows added: every look where it belongs;
Undo, Cancel; a viewer cannot; 250,000 rows by counts. `check-cells`, `check-sources`, `check-store`, `check-sheetface`, `check-help`, tokens, build, all unit tests; the blocks DA4e1, DA4c1, TE2d, TE3, DH1, DH2, U12, U13.

## Done when

Rules and Help written in the owner's words. No product name of another company in any file. Open a draft pull request, mark it ready when the checks pass, report to the coordinator with pictures (light, dark, 390 px). Do not merge.
