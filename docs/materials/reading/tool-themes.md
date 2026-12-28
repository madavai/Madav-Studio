# Design theme and templates: what the reading found

The part `packages/tool-themes`. Read from the Studio that exists at its state 1b653ab0, 27 December 2026, each file whole.

## Its files today

- `templates/shell/themes.js` (1,013 lines): Design themes: the list, made, copied, chosen, deleted; what slides, the front page's band and the app wear of it; its files; sharing it.
  - Holds pieces of other parts: Keeping and sharing: the company's theme shared through the store (lines 491-614); Data source: what a data source offers others (lines 997-1013).
  - Uses of a higher tier: Presentation, Data source, The shell.
  - Written twice: The shared list is also in functions/api/store.js
  - Worth knowing: Its last lines publish the data sources' functions. Glued piece.
- `templates/editor/sections.js` (429 lines): A design theme’s rail of sections (Basics, Hero, Dashboards, Slides, Data, Downloaded file): follow Basics or set its own, their cards and live samples.
  - Holds pieces of other parts: Hand on: a file’s foot and band (lines 150-187); Dashboard: sample tiles (lines 318-370).
  - Uses of a higher tier: Dashboard, Presentation.
  - Worth knowing: Sample tiles are built by hand from the dashboard’s styles, not by its drawing code: they can drift.
- `templates/editor/hero.js` (230 lines): The home’s band edited on the slide’s screen: its size, background, fonts, logo, its own cards and its small pop-up on a tablet.
  - Holds pieces of other parts: Values and their cleaners: band as kept (lines 23-41); Working together: two tabs (lines 42-46); Right panel: cards (lines 104-134); Parts of the screen: tablet pop-up (lines 194-229).
  - Uses of a higher tier: The shell.
  - Why this place: It is no app of its own. The band is worn by the home and is one section of a design theme; its editing is the theme tool’s, on the workbench.
- `templates/gallery.js` (173 lines): What a template is and how it is cleaned: a presentation's slides with hint words and no figures, or a dashboard's tiles. Turns a template into slides, and a presentation brought in into a template.
  - Written twice: engine/build/gallery.py holds the same cleaner
  - Worth knowing: Pure rules. The dashboard half (75-88) is only read for dashboards made earlier and for the assistant's descriptions; no template of that kind is made any more.
- `templates/views/lib/widgets/dlook.js` (120 lines): Works out what a dashboard wears of a design theme: its colours, its two fonts, its tiles' corners and its tables' colours.
  - Written twice: Its comment says the cleaners of the theme's two sections stand again in functions/api/store.js, to be changed together.
  - Worth knowing: Pure, but it answers with names of style properties, so the stylesheet and this file must agree.
- `templates/editor/preview.js` (91 lines): A theme’s Preview: one whole-window view of band, dashboard, slides and table with sample content, stepped through by its keys.
- `templates/editor/foot.js` (45 lines): The footer of a theme’s slides: its words, its date, its card, and a slide’s own switch for it.
  - Holds pieces of other parts: A free page: a slide’s own switch (lines 33-44).

## Its pieces in other files

- The band as values: fonts, ground, old forms: in `templates/filelook.js`, lines 76-334.
- A theme’s look cards: in `templates/editor/panel.js`, lines 147-320.
- Page from a file, replay: in `templates/editor/ends.js`, lines 1-162.
- Templates, themes: in `templates/shell/templates.js`, lines 210-361.
- Old themes: in `templates/canvas/slides.js`, lines 460-602.
- Main page's drawing, cover, closing: in `templates/present/pages.js`, lines 1-97.
- Pages: in `templates/editor/head.js`, lines 532-614.
- Page’s cards: in `templates/editor/ends.js`, lines 235-312.
- Template files: in `templates/shell/templates.js`, lines 1034-1106.
- The sections of a design theme: cleaned, listed in order, what each keeps and shows: in `templates/core.js`, lines 179-238.
- House look: in `templates/canvas/slides.js`, lines 310-342.
- A theme’s three pages: in `templates/editor/screen.js`, lines 606-638.
- Sample tiles: in `templates/editor/drawing.js`, lines 563-593.
- A theme's colours on a page as a slide: in `templates/present/shapes.js`, lines 118-146.
- The theme a dashboard wears, laid on its holder; a table heading's tint: in `templates/views/lib/widgets/small.js`, lines 44-63.
- The six sections of a theme: in `templates/register.json`, lines 484-491.
