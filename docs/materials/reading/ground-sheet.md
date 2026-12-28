# The sheet's own rules: what the reading found

The part `packages/ground-sheet`. Read from the Studio that exists at its state 1b653ab0, 27 December 2026, each file whole.

## Its files today

- `templates/cells.js` (3,903 lines): The rules of every table: how a sheet of any size is held, every change to it, and what a cell says and wears.
  - Holds pieces of other parts: Words and the look: sentences (lines 142-154, 2993-2995); Values and their cleaners: holding, cleaners (lines 155-410, 1878-2060); Table: styles, drawing (lines 1840-1859, 2494-2495, 2729-2818); How a figure and a date are written: figures, dates
    (lines 2087-2451).
  - Uses of a higher tier: A free page, Table, Chart: what every chart shares, Dashboard, Data source, Filter, The shell.
  - Written twice: templates/ingest.js reads a figure by its own copy
  - Worth knowing: Second part of the slides' canvas, which hands it limits.
  - Why this place: Holding and changing a sheet is most of it and is more than counting; no part is named for it.
