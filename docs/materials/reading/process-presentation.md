# Presentation: what the reading found

The part `packages/process-presentation`. Read from the Studio that exists at its state 1b653ab0, 27 December 2026, each file whole.

## Its files today

- `templates/shell/slides.js` (1,044 lines): The person's own slides: their list, kept in the browser's database and joined between open tabs; the theme each wears; small drawings.
  - Holds pieces of other parts: Keeping and sharing: two tabs joined (lines 42-105); Keeping and sharing: the database, read and written (lines 232-585).
  - Uses of a higher tier: The shell.
  - Worth knowing: It replaces the browser's own way of writing to storage (310-330): every write passes here; all shared lists are named here (70-77). Glued.
  - Why this place: The middle keeps for the whole app.
- `templates/shell/decks.js` (1,019 lines): Presentations: their list, slides, sections, look, own cover and closing with their files, and everything done with slides (delete, copy, move, order, hide), each with Undo.
  - Holds pieces of other parts: Undo and versions: Undo with slides (lines 617-762); The shell: names; opening the editor (lines 967-1018).
  - Uses of a higher tier: The shell.
  - Worth knowing: A folder of the home is also a page of slides here (561-569), and pages of dashboards are listed in it. Glued piece.
- `templates/views/lib/slide.js` (593 lines): One slide as it is read, presented or handed to a file, with steps, looks, filters and live charts; also the strip of small slides.
  - Holds pieces of other parts: A free page: charts fitted (lines 45-85); Steps and motion: steps, play (lines 122-301); Filter: saved views (lines 302-339); A free page: slide drawn (lines 402-532).
  - Uses of a higher tier: The shell.
  - Written twice: Slide arrows: views/home.js too.
  - Worth knowing: Keeps saved views itself. The show reaches it by some fifteen hooks.
  - Why this place: Drawing the slide is the free page's; address, strip, arrows the presentation's.
- `templates/editor/ends.js` (514 lines): The panel of a cover and closing page, designed here or from a file; also the panel of an ordinary slide with its theme, folder and actions.
  - Holds pieces of other parts: Design theme and templates: page from a file, replay (lines 1-162); Right panel: list of shapes (lines 163-205); Steps and motion: transition (lines 207-233); Design theme and templates: page’s cards (lines 235-312).
  - Worth knowing: Direction and Speed rows written twice (279, 370).
  - Why this place: Presentation. Two thirds is a presentation’s slide and pages; only the file of a theme’s page is themes.
- `templates/decksecs.js` (110 lines): The rules of a presentation's sections: name, fold, move, remove, and what happens to them when slides are moved, added or deleted.
  - Worth knowing: Pure rules. The code that cuts a downloaded file (filecut.js) asks it, a tool looking up at a process.
- `templates/editor/saynotes.js` (47 lines): The speaker’s notes under the slide: folded or open, grown with their words, kept at once, one visit one step of Undo.
  - Holds pieces of other parts: Undo and versions: a visit as a step, other tab (lines 11-23).
  - Why this place: Drawn on the workbench, but what they are for is presenting.
- `templates/oldlinks.js` (36 lines): Gives back the words Open and the dashboard's name to old slides that lost them when they were carried into today's form.
  - Written twice: By its own comment the measures and wording follow the carry in templates/canvas/files.js
  - Worth knowing: Needed once in a browser's life, only for slides made until 11 December 2026: a candidate to be retired rather than moved.
  - Why this place: It points at nothing and follows no link: it is a one-time repair of the texts of old slides and knows their columns and paragraphs.

## Its pieces in other files

- Old tiles and slides carried over: in `templates/canvas/files.js`, lines 2-350.
- Strip, sections, renaming: in `templates/editor/screen.js`, lines 265-605.
- Slides, layouts: in `templates/shell/templates.js`, lines 808-1033.
- A file becomes slides: in `templates/shell/templates.js`, lines 1-209.
- Page of slides: in `templates/views/home.js`, lines 1417-1546.
- The bar over a presentation, going to a slide: in `templates/deckfind.js`, lines 75-163.
- What others may ask: in `templates/shell/templates.js`, lines 1107-1159.
- The card: in `templates/layouts.js`, lines 428-479.
- Put away, back: in `templates/shell/archive.js`, lines 94-115.
- Notes and captions kept: in `templates/shell/speak.js`, lines 200-215.
