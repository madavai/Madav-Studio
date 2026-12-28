# Shape: what the reading found

The part `packages/object-shape`. Read from the Studio that exists at its state 1b653ab0, 27 December 2026, each file whole.

## Its files today

- `templates/canvas/ownforms.js` (790 lines): The app’s own shapes made by rule with dials (blobs, badges, frames, diagrams, patterns), callout tails that stay joined, shapes that fit their words, and the hand-drawn look.
  - Holds pieces of other parts: Appearance: the hand-drawn look (lines 750-788).
  - Written twice: canvas/forms.js: another reader of a path (152-166 here); arcs by curves again (146-150)
  - Worth knowing: Its first and last lines close and end what other pieces open: it cannot be moved alone. Only the hand-drawn filter touches the page.
- `templates/canvas/forms.js` (731 lines): The rules of a shape’s outline: its yellow handles, moving its words, merging shapes, editing points, smoothing a drawn line, and reading a drawing file into a shape or an icon.
  - Holds pieces of other parts: Reading a file: a drawing file read into outlines as values (lines 555-727).
  - Written twice: Within itself: a path of an outline is read three times (128-169, 380-416, 586-631) and the arc sums twice (155-163, 367-378).
- `templates/editor/shapes.js` (427 lines): The Shapes window with its search, a shape’s dials and looks, a shape filled by a figure, a diagram grown from a shape, and several changed at once.
  - Holds pieces of other parts: Chart: what every chart shares: fills to a figure (lines 117-165); A free page: grows a diagram (lines 354-405).
  - Uses of a higher tier: Right panel, Find, ideas and help, Dashboard.
  - Worth knowing: 198-209 keeps recent and pinned shapes straight in the browser’s store.
- `templates/shapeart.js` (198 lines): Draws one shape with its fill, line, effects, level and words, the same on a slide, in the editor, small and in a show.
  - Holds pieces of other parts: Appearance: fills (lines 25-54); Appearance: hand-drawn, effects (lines 115-160); Text: a shape’s words (lines 175-195).
  - Written twice: A text’s words are drawn in canvas/renderer
  - Worth knowing: One long function of 160 lines.
- `templates/canvas/presetdefs.js` (182 lines): A table of the open standard’s own preset shapes, as formulas for their outlines, handles and joining points. Written by a tool, never by hand.
  - Worth knowing: 172 rows of data, no code: it is content for the shapes, made by tools/make-presets.py.
- `templates/editor/window.js` (98 lines): Any shape as a window: a picture, a chart or a block shows through it, moved and zoomed behind it.
  - Uses of a higher tier: Right panel, Dashboard.
- `templates/canvas/grow.js` (71 lines): Says where the next shape stands when a diagram is grown from a shape: which sides are free and the nearest free place its connector can reach.
- `templates/canvas/window.js` (61 lines): Any shape as a window: which part of a picture or chart is seen, and how it is moved and enlarged behind it.
  - Worth knowing: Its markers open and close the part a downloaded file leaves out. Only 47-53 touches the screen.
  - Why this place: Its outline is a shape’s, though pictures, charts and blocks wear it.

## Its pieces in other files

- Gallery, outlines: in `templates/canvas/objects.js`, lines 549-1011.
- Galleries, merge, points: in `templates/editor/insert.js`, lines 183-483.
- Joined lines: in `templates/canvas/guides.js`, lines 876-1074.
- Joined lines, handles: in `templates/editor/insert.js`, lines 509-643.
- A shape from words: in `templates/phrase.js`, lines 216-306.
- Shape following a figure: in `templates/blocks.js`, lines 3756-3795.
