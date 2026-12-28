# The reader of a downloaded file: what the reading found

The part `apps/viewer`. Read from the Studio that exists at its state 1b653ab0, 27 December 2026, each file whole.

## Its files today

- `templates/viewer.js` (2,447 lines): The small program inside a downloaded page. It filters, adds up and draws the figures the file holds, plays the steps, presents, and can save a smaller copy.
  - Holds pieces of other parts: Counting and data rules: adding up, order (lines 88-158); Filter: filters, chips (lines 204-431); Chart: its forms: charts drawn (lines 459-1563); Presenting: steps, stage (lines 1892-2200); Hand on: a copy (lines 2365-2443).
  - Written twice: Draws most chart forms and adds up again beside views/lib/widgets
  - Worth knowing: Knows only what the file holds. The app's scripts it leans on are copied in by name. Parts serve old built-in pages.

## Its pieces in other files

- The parts a file carries, and those refused: in `engine/build/slice.py`, lines 16-95.
- File: in `templates/shell.css`, lines 3377-3436.
- What a downloaded file carries: in `templates/shell.html`, lines 399-445.
