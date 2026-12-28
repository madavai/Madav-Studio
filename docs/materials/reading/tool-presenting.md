# Presenting: what the reading found

The part `packages/tool-presenting`. Read from the Studio that exists at its state 1b653ab0, 27 December 2026, each file whole.

## Its files today

- `templates/present/shapes.js` (527 lines): The look of a slide's title, number and content boxes, then much of the show itself: tiles one by one, playing by itself, captions, transitions, options and keys.
  - Holds pieces of other parts: A free page: a box's format, tiles put into boxes (lines 1-82); Hand on: the same in the file (lines 83-117); Design theme and templates: a theme's colours on a page as a slide (lines 118-146).
  - Uses of a higher tier: Presentation, The shell.
  - Worth knowing: Its name says shapes but the shapes left. Glued piece of the show.
  - Why this place: A box's format and the places for content are its first part, the slide's layout; the rest is the show.
- `templates/present/show.js` (522 lines): Starts the show and builds its bar, the list of slides, the notes, the pen, and keeps the show's choices: how slides follow each other, their ground, and how both slides move.
  - Uses of a higher tier: Presentation, The shell.
  - Worth knowing: The transitions of every slide are kept here as the show's own choice (336-382), and the editing screen asks for them here. It borrows the top bar's own buttons while the show runs. Glued piece of the show.
- `templates/present/mode.js` (501 lines): Moves the show from slide to slide and builds the frame round a slide. Also draws a slide of a presentation file and plays that file's own animations.
  - Holds pieces of other parts: A free page: a file's slide drawn as it is (lines 164-305); Steps and motion: a file's animations played (lines 306-496).
  - Uses of a higher tier: The shell.
  - Written twice: The app's own steps are animated in templates/canvas/guides.js by other frames
  - Worth knowing: Two animation players side by side: this for a file kept as drawn, the canvas's for all else. Glued piece of the show.
  - Why this place: Drawing a file's slide and playing its animations are asked by editing and files too.
- `templates/present/deck.js` (439 lines): Opens the show's script: which pages are presented and in what order, how a slide's frame and fonts are set, and the two windows Present and Download with their one list of pages.
  - Holds pieces of other parts: Hand on: kinds of file, a page's own Download window (lines 280-341); Hand on: a presentation's Download, inside the window Present uses (lines 361-420).
  - Uses of a higher tier: Presentation, The shell.
  - Worth knowing: Glued with thirteen others into one script. It keeps the order of pages itself, in the browser and a shared database (88-101, 216-228), beside the app's one way of keeping.
  - Why this place: The two Download windows stand here too, and they are handing on; all else is the show.
- `templates/present/pview.js` (285 lines): The presenter's own window: this slide as the room sees it, the next one, the notes, the clock, small slides to jump to, a blank screen, and a slide by its number.
  - Uses of a higher tier: Presentation, Dashboard, Data source, The shell.
  - Worth knowing: This slide is a live copy kept in step with the room's window (13-55), a small engine of its own that paging.js uses too. Glued piece of the show.
- `templates/present/pages.js` (253 lines): Lays the page that shows out as a slide on the screen: fitted, with title and number, on a phone as it reads. Also draws the cover and the closing slide.
  - Holds pieces of other parts: Design theme and templates: main page's drawing, cover, closing (lines 1-97).
  - Uses of a higher tier: Presentation, The shell.
  - Worth knowing: A theme's Preview draws its cover through here, so themes lean on the show. Titles are drawn two ways: by the frame, and by the canvas once given a look. Glued piece.
  - Why this place: Only the first part draws the main page, cover and closing; most is the show's frame and fit.
- `templates/spotbox.js` (167 lines): A double click on a tile, a chart or a living block enlarges it to the middle and dims the rest. Also lays the dark with a moving light for a spotlight step.
  - Holds pieces of other parts: Steps and motion: the dark of a spotlight step (lines 139-164).
  - Worth knowing: It listens to the whole page and finds things by the marks a slide and a dashboard put on them. It decides who owns the double click: dive.js asks it.
  - Why this place: The enlarging also plays while reading, and the dark layer belongs to the steps.
- `templates/dive.js` (164 lines): Opens a chart large over the page; a press on a mark zooms into that member, again and again, down to single lines, with a trail back up.
  - Holds pieces of other parts: Counting and data rules: which grouping comes next and what each level shows (lines 20-58).
  - Uses of a higher tier: The shell.
  - Worth knowing: It shares the double click with the spotlight: each asks whether the other takes it.
  - Why this place: A tool any chart can use, on a slide as on a dashboard; the place lends its charts. Presenting is the nearest tool, though it is also used while reading.
- `templates/present/map.js` (150 lines): Shows a whole presentation as one map of small slides, and flies from place to place when the slide changes.
  - Uses of a higher tier: Presentation, The shell.
  - Worth knowing: One of the fourteen glued pieces of the show; shares their hidden names. Where the places stand is worked out elsewhere (camera.js).
- `templates/dashfit.js` (134 lines): Fits a dashboard onto a presented screen as one picture, and cuts a long one into pages between its rows of tiles, for the show, a file, slides and paper.
  - Holds pieces of other parts: A grid: stretch charts to their place, cut the grid into pages, show one page of it (lines 61-131).
  - Worth knowing: The page-cutting reads class names of a dashboard's tiles straight from the drawing.
  - Why this place: The fitting is presenting, but cutting a grid of tiles into pages is asked by presenting, download and print alike and is really about the grid.
- `templates/spotlight.js` (118 lines): The rules behind the spotlight: when a double click enlarges, how large and where to, and the place, shape and glide of the light of a spotlight step.
  - Holds pieces of other parts: Steps and motion: the light of a spotlight step, also for a file (lines 75-114).
  - Worth knowing: Pure rules, no page named.
  - Why this place: Its second half is about steps only.
- `templates/presenting.js` (117 lines): Says whether something is being presented. Holds the one rule for the show's bar coming and going, for a free place for its keys, and for a finger's swipe to the next slide.
  - Worth knowing: Shared by the app and a downloaded page. Finding a free place (63-94) is a pure rule, the rest listens to the screen. Many other parts, the charts among them, ask whether it is presented, so objects look up here.
- `templates/present/time.js` (106 lines): One handle of months while presenting, kept from slide to slide, and the presenter's keys to pause, replay and move month by month.
  - Worth knowing: It asks the page that shows for its months through functions hung on the page's element, a silent agreement with slides and dashboards. Glued piece of the show.
- `templates/present/paging.js` (97 lines): Cuts a presented dashboard into pages, tab after tab, and moves through them like slides, keeping filters and steps from page to page.
  - Uses of a higher tier: Dashboard, The shell.
  - Worth knowing: It turns tabs by pressing the dashboard's own tab buttons and reads its tiles by class names, so it breaks if a dashboard's drawing changes. Glued piece of the show.
  - Why this place: It is the show's own movement; only the cutting (22-30) is also asked when printing or writing a file.
- `templates/present/corner.js` (49 lines): Finds a free place at the top of a presented slide for the two small keys, slide list and Home, so they never cover its words.
  - Worth knowing: Not a script of its own: one piece of a single script glued from fourteen pieces in a fixed order, all sharing the same hidden names. No piece of present/ can move alone before those shared names are parted.
- `templates/fullscale.js` (26 lines): Works out how much larger a page is shown in full screen, so a projector or a television shows it as a laptop does.
  - Why this place: Full screen of an ordinary page is asked by the shell and by a downloaded page, not by the show; it stands nearest to presenting.
- `templates/present/see.js` (22 lines): The show's two buttons for the year-before lens and for diving into a chart.
  - Uses of a higher tier: Dashboard.
  - Worth knowing: Dive (dive.js) carries the label process-dashboard; if it becomes a tool the look upward goes. Glued piece of the show.

## Its pieces in other files

- Steps, stage: in `templates/viewer.js`, lines 1892-2200.
- Show: in `templates/shell.css`, lines 198-429.
- The Present button and all others may ask of the show: in `templates/present/export.js`, lines 710-835.
- The map of all slides and the flight between them: in `templates/camera.js`, lines 107-147.
- The flight: in `templates/travel.js`, lines 75-109.
