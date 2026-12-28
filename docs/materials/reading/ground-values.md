# Values and their cleaners: what the reading found

The part `packages/ground-values`. Read from the Studio that exists at its state 1b653ab0, 27 December 2026, each file whole.

## Its files today

- `templates/canvas/objects.js` (1,037 lines): Cleans each thing kept on a slide or a theme’s page; holds the gallery of shapes and the rules that draw them.
  - Holds pieces of other parts: Media: web designs in a locked frame (lines 387-489); Shape: gallery, outlines (lines 549-1011); Typography: stand-in fonts (lines 1013-1036).
  - Uses of a higher tier: Chart: what every chart shares, Chart: the living blocks, Steps and motion, Hand on.
  - Written twice: functions/api/store.js: strict copy
  - Worth knowing: A ground part that asks each thing’s own rule.
  - Why this place: Its heart is the one cleaner; the other half is shapes’ outlines.
- `templates/canvas/model.js` (584 lines): Names everything a slide may hold and cleans whatever is read back: things, colours, looks, words.
  - Holds pieces of other parts: How a figure and a date are written: rounding (lines 81-98); Appearance: patterns, textures, effects (lines 219-347); Appearance: a box’s look (lines 444-488); Text: words, web address, marks (lines 490-582).
  - Uses of a higher tier: Text, Dashboard.
  - Written twice: functions/api/store.js: strict copy of the theme cleaner
  - Why this place: Mainly lists of allowed values and their cleaners.

## Its pieces in other files

- A record: newer file, added rows, changed kind: in `templates/ingest.js`, lines 939-950, 2107-2558.
- Holding, cleaners: in `templates/cells.js`, lines 155-410, 1878-2060.
- Drawings, logos, settings: in `functions/api/store.js`, lines 78-506.
- A theme's slides: in `functions/api/store.js`, lines 507-917.
- The cleaner of a description: in `templates/assist.js`, lines 27-201.
- Cleaner of drawings: in `templates/brand.js`, lines 1561-1695, 1727-1745.
- The logo's cleaner: in `templates/filelook.js`, lines 389-542.
- The cleaner of a template: in `engine/build/gallery.py`, lines 28-170.
- Blocks, drives: in `engine/company.py`, lines 308-409.
- What is kept, cleaned, an older pivot read: in `templates/pivot.js`, lines 57-123, 420-447.
- Rules cleaned: in `templates/judge.js`, lines 135-213.
- Foot, switches: in `engine/company.py`, lines 461-522.
- The check of the house's slides: in `engine/theme.py`, lines 196-252.
- What a piece is, cleaned: in `templates/collect.js`, lines 16-62.
- Pasted text split into cells, a table of cells grown and cut: in `templates/grid.js`, lines 262-307.
- Cleaning and moving of cards: in `templates/board.js`, lines 28-69.
- What was accepted, cleaned and changed: in `templates/masters.js`, lines 96-128.
- What is kept of a comparison, cleaned: in `templates/newer.js`, lines 272-304.
- A filter cleaned: in `templates/filters.js`, lines 44-71.
- The check of a conversation: in `functions/api/assist.js`, lines 72-97.
- A tile as it shows and where tiles stood, cleaned: in `templates/views/lib/widgets/sviews.js`, lines 85-110.
- Templates: in `functions/api/store.js`, lines 1023-1046.
- What is kept of a note, and which notes have their point now: in `templates/callouts.js`, lines 22-42.
- Names of views and a filter cleaned: in `templates/views/lib/widgets/sviews.js`, lines 27-46.
- Band as kept: in `templates/editor/hero.js`, lines 23-41.
- Chart cleaner: in `templates/canvas/tabletools.js`, lines 416-432.
- The marks a person moved, cleaned: in `templates/handle.js`, lines 25-36.
