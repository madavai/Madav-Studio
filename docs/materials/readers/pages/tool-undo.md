# tool-undo: what it must do

## Read from
- Day: 27 December 2026. Commit of the old Studio: 220bd77.
- templates/history.js, versions.js, verslist.js, versdiff.js, unsaved.js (heads and rules); tools/check-history.mjs, check-versions.mjs; docs/briefs/VS1.md; docs/reference/ingest.md ("Earlier versions…"), studio.md, data-sheet.md, ui.md; tests/points.json.

## What a person can do

### Undo and Redo (card 054)
- Do something: type in a cell, move a tile, change a colour. Press Undo in the top line, or Ctrl+Z (Cmd+Z): the last thing done is taken back. Press again: the one before.
- Press Redo, or Ctrl+Y, or Ctrl+Shift+Z: it is done again.
- See the buttons greyed when there is nothing to take back or to do again.
- Read the message after an act ("Moved to Recently deleted") and press the Undo beside it: exactly that act is taken back.
- After Undo the message says what was undone ("Undone: …"), with Redo beside it.

### The window Earlier versions (card 055)
- Press the clock "Earlier versions" on a data source's page, or the line in its three dots on the home. A window opens.
- Read the list: the days ("Today", "Yesterday", then the date), and under each day its versions with their time and what changed: "3 cells changed, 1 row added", "Sorted", "A newer file, 40 rows more", "Column renamed".
- Press a version: beside the list the sheet stands as it was then, to look at only. The one of now says "In use".
- See what was changed since the version before it: changed cells, new rows and columns, and a line where some were taken out are marked. Point at a mark: "Before: 95".
- Press "Next change": the sheet goes to the next mark, with "Change 2 of 5" and what it is. After the last it goes round to the first.
- Press "Bring back" on the version's line: it becomes the data source again, with its looks and formulas. Every chart that draws on it follows. The one you left joins the list. A message says so, with Undo.
- Press "Close", ×, Escape or outside: nothing was changed.

## The rules

### Undo
- Each open document has one line of steps of its own: one for a data source's sheet, one for a dashboard, one for a presentation or slide. There is one rule for all of them.
- A line keeps fifty steps. The oldest falls out first.
- The last act goes back first, always, whatever kind it was: typing, a look, a tab, a row.
- Changes of one and the same setting that follow each other within 0.9 seconds are one step (a held button, a dragged slider).
- What is typed into one cell, from its first key to Enter, Tab or a press elsewhere, is one step, however slowly it is typed.
- One act on many things is one step: a paste, a fill, "Replace all" over 250,000 rows, ticks set in one sitting of a list.
- A new act after an Undo takes away what Redo still had.
- What only changes what you look at is no step in the old Studio: a filter while reading, a saved view, the zoom, an open card. (The owner's later wish in F468: Undo takes a filter back too. The owner decides.)
- Looking changes nothing: a cell opened and left by Escape makes no step.
- A colour or slider tried and then cancelled leaves no step.
- A message's Undo stands eight seconds and goes as soon as another act is done, so it never takes back something else.
- After every act the keys go back to the thing in hand, so that Ctrl+Z works at once. In a text field that is being typed in, Ctrl+Z is the field's.
- Undo lives while the document is open. For a data source, what was typed and not saved is kept on the device with its last fifty steps, so Undo still works after the page is opened again.

### What a version is
- A version is the whole data source as it stood until a save took its place: every tab, its rows, its formulas and its looks.
- A version is made by: Save; a newer file (by hand, from a folder or a drive); Bring back; an Undo of one of these.
- No version is made by: a save that changed nothing; a column made wider while reading; a formula worked out again because another data source changed.
- An example that came with the app has no versions until you save in it.

### How many are kept
- Every version that stood today or yesterday. Of earlier days only the last one of each day. Nothing older than 30 days, counted from the day it was left (not from the day it was made).
- When the browser has no room, a quarter of the oldest versions go first and the save is tried again. The newest of each thing never goes for that. The list says it once: "This browser's room was full: the oldest versions were let go."
- A large data source is not kept twice: a version holds only what differs. One changed cell in 250,000 rows must not write the whole source again.
- Versions stay on this device. A backup, a drive and a downloaded file carry none. Restoring a backup clears them, and its window says so before.

### Words of the list
- Counts of what changed in this order: "Sorted", cells changed, rows moved, rows or columns added, deleted. At most three looks are named: "Bold, Fill colour (A2:A3)".
- A sort is said once, and no row is marked as moved. A formula's new result that only follows from another cell is not a change.
- "A newer file, 40 rows more", "1 row fewer" or "as many rows".
- When nothing was saved yet: "Nothing was changed yet. Each Save and each newer file will stand here, the last of each day for 30 days."

### Bring back
- It is itself a change: the version left behind joins the list, and the message has Undo.
- It is kept however soon the page is left: a page closed in the middle finishes the work when it is next opened and says "The version of … is back".
- If something was typed and not saved, the window says so first: "It has changes that are not saved. Once this version is back they do not fit it any more: open it and save them first, or go on without them."
- With several tabs all of them come back as they stood at that moment, or none.

## The awkward cases, and what happens

| Case | What happens |
|---|---|
| Nothing was done yet | Undo and Redo are greyed. The keys do nothing and say nothing. |
| More than fifty steps | The oldest cannot be taken back any more. |
| A long text typed | It counts as one of the fifty. No older step falls out because of its letters. |
| Undo, then something new is done | Redo is empty from then on. |
| Undo after a press on an empty part of the page | The cell typed in takes back its whole word at once, never half of it. |
| A thing tried with a slider and let go in the same place | No step. |
| Undo of a thing on another tab of the page | The page goes to that tab, so that you see what changed (proposed: the old Studio does not say). |
| Undo after a row was put in, on 250,000 rows | It is done at once; your place in the sheet stays. |
| A data source changed in another browser tab | Undo here takes back only what was done here (see the fault D87). |
| By touch | Undo and Redo stand in the top line on a phone too, each 44 high. |
| By the keys | Ctrl+Z, Ctrl+Y and Ctrl+Shift+Z; Cmd on a Mac. |
| You may only look at the document | There is no Undo and no Redo, and Earlier versions shows no "Bring back". |
| Undo of "Bring back" after a later save | It is no longer offered. That save stays. |
| A version is only looked at and typed in | Nothing happens: "An earlier version is only looked at. Bring it back to change it." |
| A version cannot be read | "This version could not be read. Nothing was changed." The others can still be opened. |
| The store cannot be read at all | "The earlier versions could not be read in this browser." |
| The first version there is | It has nothing before it to be compared with; the window says so and marks nothing. |
| A day of which only the last version is left | It is compared with the line under it, so its marks cover all that happened between. |
| A tab whose state of then is let go | The other tabs are offered: "Its state of then is let go, so it stays as it is:" with the tab's name. |
| The changed cell is in a hidden column | Its words are said, and "It is hidden here". |
| The changed row is not among those a filter shows | Its words are said, and "It is not among the rows that show". |
| A tab taken out and brought back by Undo | Its earlier versions are all there again. |
| The data source is deleted, then brought back from the bin | Its versions come back with it. After 30 days in the bin they go for good with it. |
| A column that a chart draws on was not there in the version | The chart says its column is missing. It never draws another column instead. |
| On a phone | The list stands first; a version pressed opens over it. A line is 44 high. Next change works by a finger. |
| The browser's Back while the window stands | The window shuts; the page behind stays. |
| Switched off | The clock and the menu line are not there. Versions go on being kept (proposed: not stated in the old Studio). |

## Known faults of the old Studio: do not copy
- **Ctrl+Z does nothing after a press in the panel, the quick bar or the right click** (D18). Right: the keys always go back to the cell.
- **Undo leaves half a word**: 111 typed over 100, a press beside the sheet, Undo: the cell says 11 (F94, F173). Right: 100.
- **A tab's rename comes back before the figure typed after it** (F126). Right: one order for all acts.
- **Adding a tab is no step, and Redo after a tab's act does nothing** (F127, F296). **Redo of a new tab brings it back empty** (F402). Right: Redo gives back all that Undo took.
- **A slide's steps are gone once another slide was opened** (F426). Right: Undo still works after leaving and coming back.
- **Duplicate makes no step; a figure changed in "Edit the figures" has none** (F474, F440). Right: every act has one.
- **A cell with a formula opened and left by Escape makes a step** (F90). Right: none.
- **A total row takes four to six steps to go after the page was opened again** (F50). Right: one.
- **"Bring back" stood greyed at the foot and was not seen** (F291). Right: it stands on the version's own line.
- **The list said only "1 cell changed"** (F290). The owner: "How does the user know what was changed?" Right: marks and Next change.
- **The sheet filled a third of the window** (F289). Right: it reaches down to the foot at every size.
- **The browser's Back left the window open over the home** (F152). Right: Back shuts it.
- **A version brought back on a large source was lost by a quick reload** (F340). Right: what is said to be done is kept.
- **Two windows of the same source: the later save writes over the earlier one without a word** (D87). Right: the other window says at once that the source was changed there.

## For each card

### Card 054. Undo and Redo
Ifs and buts, proposed
- nothing to take back: the button is grey (from the old Studio)
- several acts of different kinds: the last act goes back first, always (from the old Studio)
- something new is done after an Undo: Redo is empty (from the old Studio)
- a press on many cells at once: one step (from the old Studio)
- the page is closed and opened again with work not saved: the last fifty steps can still be taken back (from the old Studio)
- a filter is changed while reading: no step, or one step (not there: the owner decides)
- the step was made by another person working in the same document: your Undo leaves it (not there: the owner decides)
- the changed thing is out of sight: the page goes to it, so you see what came back (not there: the owner decides)

### Card 055. The window Earlier versions
Ifs and buts, proposed
- nothing was saved yet: the window says what will stand there (from the old Studio)
- a version is pressed: it is only shown; nothing changes until Bring back (from the old Studio)
- there is work not saved: the window says it does not fit the old version, before you go on (from the old Studio)
- a version is brought back: the one you left joins the list, and the message has Undo (from the old Studio)
- the browser is full: the oldest versions go first, and it is said (from the old Studio)
- older than 30 days: gone (from the old Studio)
- a version you want to keep for ever, with a name of its own (not there: the owner decides)
- only one tab or one cell of an old version is wanted: copy it from the version (not there: the owner decides)

## Not found
- Earlier versions of a dashboard and of a presentation. They were planned (one version at each Done where something changed) and are not built (B72, P96).
- Comparing any two versions of one's choice. Only a version with the one before it.
- The window's exact order on a phone: read from the rules, not seen on a screen.
- What Undo does with a thing on another tab, and what happens to versions while the capability is switched off.
