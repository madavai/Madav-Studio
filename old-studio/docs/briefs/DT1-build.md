# DT1, the build record: the theme's rail of sections, and Basics (observation 430)

Step 1 of 5 of `docs/briefs/DT.md`. Branch `claude/s17-DT1`, 21 December 2026, decisions 5300 to 5305.

## What was built
- **The rail** at the left of a design theme's editing screen: Basics and Slides (icons over words; at 900 pixels or less the house's one
  rail under the top line). Only sections that work are listed.
- **Basics**: Brand colour, Title font, Reading font, Logo; in the middle the overview: the main page with its sample tiles, the cover and
  the closing, changing together while a colour is chosen.
- **Slides**: today's whole editing, nothing removed, with the card Basics first in the Look: Follow Basics / Set its own.
- Code: `templates/editor/sections.js` (new), hooks in `head.js`, `screen.js`, `drawing.js`, `panel.js`, `steps.js`, `gestures.js`;
  `PORTAL.brand.basics`; `basics` in `functions/api/store.js` and in `coSend`/`coTake` (`templates/shell/themes.js`); the look in `shell.css`.

## Decisions
- **5300** A theme opens on Basics from Settings, on Slides when opened from a slide that wears it (or on one of its pages).
- **5301** Following keeps nothing new: what the slides wear is Basics. `basics` is kept only while the slides set their own, so a theme made
  before is unchanged to the letter and every reader of a theme stays as it is.
- **5302** A Brand colour chosen in Basics releases the shades set by hand (one Undo gives them back): otherwise a theme with its own shades,
  as the example's, would hardly change. The Brand row in Slides keeps them, as before.
- **5303** The brand or a typeface changed in Slides makes the slides set their own, and the top line says so.
- **5304** Following, Basics' logo is the theme's main logo (the main page's logo box), as it was; given in Basics it replaces it wherever it stood.
- **5305** The overview shows the main page too, beside the cover and closing the step asked for: the house's cover and closing stand on the
  dark ground, where a new brand colour shows only faintly.

## What DT2 needs
- A section: a line of `sectList()` (id, word, icon, hint), its panel in `paintPanel` (kind = its id) and what the middle shows; `onBasics()`
  is asked where the slides' stage must stand aside, so a section with a stage of its own needs the same places to ask for it
  (`drawAll`, `layout`, `sectPaint`, `onKey`, the drop zone in `gestures.js`).
- Its piece of the overview: a line of `ovPieces()` with `fill(box, width)`; the width is at most 960, less on a tablet and a phone.
- Follow Basics / Set its own: `followSec()` is the card. `slidesOwn`, `slidesPut` and `sectFollow` are the slides' own; the hero keeps its own
  mark with its record and reads `basicsNow()` (brand, heading, body, `lg`: the place in the theme's logos). While the slides follow, a value
  of Basics is read from the slides, so a hero that follows is right in both cases.
- `snap()`/`restore()` in `head.js` hold the names, colours, `basics` and the files: a hero kept in the theme's values must be added there.
- The front page's band still shows the theme's main logo (`applyTheme`), and it was not touched.

## Known, left as it is
- A dashboard that wears a theme still wears what the slides wear (`PORTAL.dlook`), also once the slides set their own; DT3 gives it its section.
- The theme's Name, Title, Default switch and Slide size stay in Slides, where they were; Basics holds the four rows the brief names.
- The stage is 72 pixels narrower beside the rail: at 1440 an empty logo box of its own size says "Drop a logo" without its icon until the
  window is wider (the box's own rule); the whole insert bar still stands at 1440.
- The rail has two sections today; in a phone's row six would not fit with their words: DT3 or DT4 decides (icons alone, or closer).
- `basicsSections()` is written into the core engine's guard (`SECTIONS` in `tests/test_core_engine.py`), as the Look is: a pane with nothing chosen.
- The manual has no entry on design themes yet; `tests/help_steps.json` says it is written with DT5.
