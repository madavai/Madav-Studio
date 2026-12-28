# A grid: what the reading found

The part `packages/layout-grid`. Read from the Studio that exists at its state 1b653ab0, 27 December 2026, each file whole.

## Its files today

- `templates/views/lib/widgets/dmove.js` (269 lines): Hands a dashboard's tiles to the engines of motion, recipes and looks as if they were things on a slide, and lays the connectors that join two tiles.
  - Holds pieces of other parts: Steps and motion: a tile seen as a thing, its motion, what follows a controller (lines 61-139); Steps and motion: a dashboard's looks (lines 219-250).
  - Uses of a higher tier: Steps and motion, Right panel.
  - Worth knowing: It asks the panel's table for a tile's kind, and the slide's drawing part for lines.
  - Why this place: The connectors are the grid's own; the rest translates between tiles and the tool of steps and motion.
- `templates/views/lib/widgets/several.js` (216 lines): Several tiles of a dashboard chosen at once: moved, lined up, made one size, coloured or removed together, and any tile moved by the arrow keys.
  - Holds pieces of other parts: The workbench and the hands: choosing several (lines 7-37); Appearance: one look for all (lines 38-56); The workbench and the hands: dragging, removing, menu (lines 162-215).
  - Uses of a higher tier: The workbench and the hands, Undo and versions, Dashboard, Parts of the screen.
  - Written twice: hand.js drags one tile; this does it for several.
  - Worth knowing: A stretch of the one engine: it changes its list of tiles and its line of Undo directly.
  - Why this place: Where tiles land is the grid's; choosing and dragging are hands of the editing screen.
- `templates/views/lib/widgets/places.js` (207 lines): The rules of where tiles stand on a dashboard: a tile moved, the others making room or closing up, the first free place, and putting everything back as it stood.
  - Worth knowing: Pure and complete: the readiest file of its part.
- `templates/editor/dashmany.js` (102 lines): Several tiles of a dashboard chosen at once: the frame drawn round them, what they share shown in the panel, and one change given to all.
  - Holds pieces of other parts: Right panel: the shared cards (lines 7-86); The workbench and the hands: frame and actions (lines 88-128).
  - Uses of a higher tier: Right panel, The workbench and the hands.
  - Worth knowing: Same question as several things on a slide, answered by other code.
  - Why this place: The hand that chooses is the workbench’s, the cards are the panel’s; both speak of grid tiles.

## Its pieces in other files

- Placing: in `templates/views/lib/widgets/kpi.js`, lines 1138-1334.
- Connectors: in `templates/views/lib/widgets/kpi.js`, lines 850-966.
- On a tile: in `templates/canvas/renderer.js`, lines 1051-1122.
- Stretch charts to their place, cut the grid into pages, show one page of it: in `templates/dashfit.js`, lines 61-131.
- Placing tiles: in `templates/styles/portal.css`, lines 2082-2108.
- Place and size of a tile: in `templates/editor/dashpanel.js`, lines 70-77.
- The room round a table in a tile: in `templates/views/lib/widgets/tables.js`, lines 126-130.
