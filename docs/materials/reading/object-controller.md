# Controller: what the reading found

The part `packages/object-controller`. Read from the Studio that exists at its state 1b653ab0, 27 December 2026, each file whole.

## Its files today

- `templates/views/lib/widgets/dctl.js` (256 lines): The rules of controllers on a dashboard: what a slider, dial or range drives, where it stands, what it filters, and one controller on several slides.
  - Holds pieces of other parts: Counting and data rules: does a line pass the filters; the what-if's factor (lines 168-193); Counting and data rules: a press on a mark (lines 248-252).
  - Written twice: templates/chipf.js does the slide's half of driving.
  - Worth knowing: The rule whether a line passes the filters serves every page, yet sits under a controller's name.
  - Why this place: No drawing at all: a bundle of rules, some of them about filtering.
- `templates/timeplay.js` (117 lines): The rules of playing through time month by month, the keys of the remote, the clock that runs it, and the play bar under one chart.
  - Holds pieces of other parts: Counting and data rules: which months a frame shows, what each act does (lines 27-60).
  - Written twice: Month names and lists as in thennow.js; a second play bar beside timebar.js.
  - Worth knowing: It keeps one list of every player alive on the page. The remote's keys belong to presenting.
- `templates/scenes.js` (78 lines): Scenes: where every controller stands, kept under a name, and the way from one scene to the next.
  - Why this place: A scene is values kept on a controller and names controllers alone; no step is in it.
- `templates/timebar.js` (70 lines): Draws the one bar of time: play, a month back and forward, a handle along the months, a list to jump, up to or only.
  - Written twice: The small play bar under a single chart is drawn a second time in templates/timeplay.js.
  - Worth knowing: It holds no state: whoever shows it hands it theirs. Its look comes from the show's class names.

## Its pieces in other files

- What a click does: in `templates/editor/steps.js`, lines 428-594.
- Its card, slides, scenes: in `templates/editor/motion.js`, lines 275-407.
- Dragging a mark, a chart that steers the others: in `templates/views/lib/widgets/forms.js`, lines 43-175.
- A controller drawn: in `templates/canvas/moving.js`, lines 26-114.
- The board to decide at, drawn and kept: in `templates/views/lib/widgets/forms.js`, lines 176-252.
- Controllers’ values: in `templates/motion.js`, lines 89-164.
- What it drives, its tabs: in `templates/editor/motion.js`, lines 57-124.
- Worked out by a formula: in `templates/editor/forks.js`, lines 97-142.
- Controllers’ samples: in `templates/editor/stepgal.js`, lines 58-83.
- One placed: in `templates/editor/stepgal.js`, lines 164-171.
