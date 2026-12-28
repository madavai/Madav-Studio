# A free page: what the reading found

The part `packages/layout-free-page`. Read from the Studio that exists at its state 1b653ab0, 27 December 2026, each file whole.

## Its files today

- `templates/canvas/renderer.js` (1,184 lines): Draws every thing of a slide: words, pictures, shapes, tables, linked charts; also small copies.
  - Holds pieces of other parts: Text: words (lines 18-62); Steps and motion: step strip (lines 63-170); Table: colour by value (lines 175-212); Table: table (lines 430-594); Chart: what every chart shares: linked chart (lines 618-690); A grid: on a tile (lines 1051-1122).
  - Uses of a higher tier: Steps and motion.
  - Worth knowing: Line 919 sets the button role behind a comment, so never.
  - Why this place: It draws the page, but each kind of thing is drawn inside it.
- `templates/canvas/slides.js` (604 lines): Works out readable colours, how words and tables look, what a slide shows, and carries old themes over.
  - Holds pieces of other parts: Appearance: colours (lines 1-110); Typography: words’ look (lines 111-220); Table: table’s look (lines 226-308); Design theme and templates: house look (lines 310-342); Design theme and templates: old themes (lines 460-602).
  - Written twice: engine/company.py: readable words on a colour
  - Why this place: A quarter is the slide itself; the rest is look, tables, themes.
- `templates/layouts.js` (483 lines): The eight layouts of a slide: where their places lie in a theme, how a slide moves into another one, what had no place, and the card to choose.
  - Holds pieces of other parts: Presentation: the card (lines 428-479).
  - Uses of a higher tier: Find, ideas and help.
  - Worth knowing: One long, dense rule (312-384); what it keeps on each thing (its first place) stays with the slide.
  - Why this place: The free page’s, not Presentation’s: rules on one slide and its theme that know no presentation. Only the card is Presentation’s.
- `templates/canvas/headfit.js` (55 lines): Works out how large a slide’s title and subtitle are written so they are never cut: a second line, or smaller letters.
  - Worth knowing: Rules only except that it measures words with the browser; without a browser it guesses half a letter’s height.
  - Why this place: It reads the title’s and subtitle’s places on a slide and what stands near them, so it is a rule of the slide more than of any text.
- `templates/editor/layoutcard.js` (38 lines): Lets a slide that stands take another layout, and says what a press on an empty place does.
  - Holds pieces of other parts: The workbench and the hands: press on an empty place (lines 29-37).
  - Uses of a higher tier: The workbench and the hands.

## Its pieces in other files

- Canvas, twin: in `templates/shell.css`, lines 1481-1653.
- Canvas, twin: in `templates/styles/portal.css`, lines 2211-2378.
- A file's slide drawn as it is: in `templates/present/mode.js`, lines 164-305.
- Slide drawn: in `templates/views/lib/slide.js`, lines 402-532.
- Laid out again, room for a thing: in `templates/canvas/files.js`, lines 352-445.
- A box's format, tiles put into boxes: in `templates/present/shapes.js`, lines 1-82.
- Slide: in `templates/editor/head.js`, lines 434-495.
- Grows a diagram: in `templates/editor/shapes.js`, lines 354-405.
- Charts fitted: in `templates/views/lib/slide.js`, lines 45-85.
- Free place: in `templates/editor/insert.js`, lines 494-508.
- A slide’s own switch: in `templates/editor/foot.js`, lines 33-44.
