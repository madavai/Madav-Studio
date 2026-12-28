# Undo and versions: what the reading found

The part `packages/tool-undo`. Read from the Studio that exists at its state 1b653ab0, 27 December 2026, each file whole.

## Its files today

- `templates/versdiff.js` (168 lines): Works out what was changed between two versions of a data source: cells, rows, columns, formulas and the look, and says it in words.
  - Holds pieces of other parts: Counting and data rules: two states of a sheet compared (lines 14-128); Words and the look: its sentences in three languages (lines 159-167).
  - Uses of a higher tier: Data source.
  - Worth knowing: Built only for a data source's sheet, though the list of versions is meant for dashboards and presentations too.
  - Why this place: It compares and has no screen, so its rules could stand in the ground beside the versions' own; its words and marks belong to the tool.
- `templates/history.js` (100 lines): The one rule of Undo and Redo: a line of up to fifty steps for each open document, which quick changes count as one step, and which parts differ between two states.
  - Worth knowing: Pure rules without a screen; it could stand in the ground, but the blueprint names no ground part for Undo.
- `templates/verslist.js` (95 lines): The window Earlier versions: the days and their versions, the one chosen shown beside them with its changes marked, and the button that brings it back.
  - Holds pieces of other parts: Data source: a data source's sheet as it stood, drawn with its marks (lines 17-33, 36-41).
  - Uses of a higher tier: Data source, Dashboard, The shell.
  - Worth knowing: The place can hand in its own way of showing a version, but the data source's way is built in here instead of being handed in like the others.

## Its pieces in other files

- Undo with slides: in `templates/shell/decks.js`, lines 617-762.
- Undo: in `templates/editor/head.js`, lines 776-861.
- Undo while typing: in `templates/editor/typing.js`, lines 146-191.
- Pictures: in `templates/editor/head.js`, lines 616-634.
- What a save did, said in words: in `templates/versions.js`, lines 136-154.
- A visit as a step, other tab: in `templates/editor/saynotes.js`, lines 11-23.
- What changed since the version before: in `templates/styles/gridedit.css`, lines 122-124.
