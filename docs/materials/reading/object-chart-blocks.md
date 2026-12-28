# Chart: the living blocks: what the reading found

The part `packages/object-chart-blocks`. Read from the Studio that exists at its state 1b653ab0, 27 December 2026, each file whole.

## Its files today

- `templates/blocks.js` (4,303 lines): The rules of all living blocks: the options each takes, its figures, and what is drawn at each moment of its play. It draws nothing itself.
  - Holds pieces of other parts: Counting and data rules: forecast, outlier (lines 1788-1840); Counting and data rules: records, pace, stock (lines 2190-2271); Counting and data rules: budget, burn-down, break-even (lines 3108-3202); Hand on: file's plain shapes (lines
    3720-3754); Shape: shape following a figure (lines 3756-3795).
  - Uses of a higher tier: Steps and motion, Hand on.
  - Written twice: widgets/inserts.js: the list of kinds; widgets/forms.js, viewer.js, engine/geo.py: map projection
  - Worth knowing: A new kind needs a row in some ten tables down the file.
- `templates/editor/blocks.js` (545 lines): Living blocks in the editing screen: their gallery, placing one, its card of options and its design cards.
  - Uses of a higher tier: Right panel, Find, ideas and help.
  - Written twice: A menu row built by hand five times here, and again in editor/appear
  - Worth knowing: Asks at some thirty places whether it stands on a dashboard; an object should not know. The same question decides how a change is kept.

## Its pieces in other files

- Living blocks drawn: in `templates/canvas/moving.js`, lines 192-331.
