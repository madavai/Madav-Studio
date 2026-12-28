# Steps and motion: what the reading found

The part `packages/tool-steps`. Read from the Studio that exists at its state 1b653ab0, 27 December 2026, each file whole.

## Its files today

- `templates/canvas/guides.js` (1,168 lines): Shows a slide or dashboard step by step; also lines things up and keeps joined lines joined.
  - Holds pieces of other parts: The workbench and the hands: align (lines 668-685); Counting and data rules: sort (lines 723-746); The workbench and the hands: lining up (lines 748-874); Shape: joined lines (lines 876-1074); Counting and data rules: series (lines 1076-1144);
    How a figure and a date are written: units (lines 1146-1167).
  - Worth knowing: 705-719 names every canvas rule.
  - Why this place: Half is steps; the rest is other help.
- `templates/editor/steps.js` (834 lines): The step strip and its card, how things come in and go, what a click does; and the screen’s copy, paste, order, menus and all its keys.
  - Holds pieces of other parts: Controller: what a click does (lines 428-594); The workbench and the hands: copy, paste, order (lines 595-695); The workbench and the hands: menus (lines 696-733); The workbench and the hands: keys (lines 735-832).
  - Uses of a higher tier: Dashboard, Presentation.
  - Worth knowing: The one doorway to a dashboard’s steps (9-46) is a good model. Cut it first.
  - Why this place: Two thirds are steps and clicks; the last third is the workbench’s and only stands here.
- `templates/canvas/moving.js` (825 lines): Moves things on a slide or dashboard while shown: by time, pointer, scroll or a slider; also draws sliders and living blocks.
  - Holds pieces of other parts: Controller: a controller drawn (lines 26-114); Chart: the living blocks: living blocks drawn (lines 192-331).
  - Uses of a higher tier: Dashboard.
  - Worth knowing: A page-wide listener is set as the file loads (239-249) and asks whether the editing screen’s bar is there.
  - Why this place: The mover is motion; drawing sliders and blocks belongs to those things.
- `templates/motion.js` (426 lines): The rules of motion: what drives a thing, what follows and how, every controller’s values, and how all stands finished in a file.
  - Holds pieces of other parts: Controller: controllers’ values (lines 89-164); Hand on: finished, for a file (lines 320-382).
  - Why this place: The controllers’ values and cleaner are a good part of it.
- `templates/editor/motion.js` (410 lines): The Motion card (what a thing follows) and the card of a controller: its kind, values, what it drives, where it stands.
  - Holds pieces of other parts: Controller: what it drives, its tabs (lines 57-124); Controller: its card, slides, scenes (lines 275-407).
  - Uses of a higher tier: Dashboard.
  - Worth knowing: Drives is written twice, for a tile and for a slide.
  - Why this place: Half is motion, half is the controller’s own.
- `templates/looks.js` (289 lines): The rules of looks: the same things arranged more than once, what each look changes, the way between two, and which look a step, click or controller goes to.
  - Worth knowing: Knows tiles by a mark on the thing and the grid’s own units (66-75).
  - Why this place: Steps, not Appearance: a look keeps place, size, turn and what is hidden, and exists to be moved to. Its values stand on the page.
- `templates/recipes.js` (279 lines): The rules of “When … then …”: which triggers and effects exist, a thing’s recipes cleaned, what each shows now, and their twin in a file.
  - Holds pieces of other parts: Hand on: a file’s own triggers (lines 231-255).
  - Worth knowing: 74-77 describe a trigger that no longer exists.
- `templates/editor/stepgal.js` (215 lines): The windows Steps and Controllers: cards that play, their options, and what each does when used.
  - Holds pieces of other parts: Controller: controllers’ samples (lines 58-83); Controller: one placed (lines 164-171).
  - Uses of a higher tier: Dashboard.
  - Worth knowing: A few rules are written twice, for a slide and for a dashboard (153-183, 193-213).
- `templates/editor/looks.js` (169 lines): The card of looks (the same things arranged more than once), its scrub and play, and the look a step shows.
  - Worth knowing: One code for slides and dashboards through a small doorway: a good pattern.
  - Why this place: Steps, not Appearance. A look keeps where, how large and hidden, and steps, clicks and controllers move between them.
- `templates/camera.js` (150 lines): Works out where the view stands when a step moves closer to things on a slide or a dashboard, and how a show flies over all slides laid out as one map.
  - Holds pieces of other parts: Presenting: the map of all slides and the flight between them (lines 107-147).
  - Worth knowing: Pure rules only, no drawing: under the blueprint its working-out has no ground part of its own.
- `templates/editor/recipes.js` (145 lines): The card “When … then …”: a thing’s recipes, each with its trigger, what happens, how much and how long.
  - Uses of a higher tier: Dashboard.
  - Worth knowing: Menu-button rows built by hand again, as in Motion and Looks.
- `templates/editor/forks.js` (143 lines): The cards for a step’s choices, its condition on a figure, the story’s map, and a controller worked out from others by a formula.
  - Holds pieces of other parts: Controller: worked out by a formula (lines 97-142).
  - Written twice: Its menu of figures repeats the one in editor/figin
  - Why this place: One third belongs to controllers.
- `templates/stepby.js` (134 lines): Makes ordinary steps from a script (a sentence a step, things lit by their names) or from the arrows between things.
  - Worth knowing: Its list of ways (132) names two of the four there are now.
- `templates/editor/stepsby.js` (125 lines): Steps made from the script, from the arrows, from a chart’s months or from what is remarkable, with their rows on the strip’s card.
  - Uses of a higher tier: Dashboard.
- `templates/forks.js` (118 lines): A story that forks, and steps that count only while a figure meets a condition: which step is next, the paths, what is skipped.
- `templates/travel.js` (112 lines): Tells which things on two slides are one and the same, and flies each from its old place to its new one.
  - Holds pieces of other parts: Presenting: the flight (lines 75-109).
  - Why this place: Saying what is the same is motion; the flight belongs to showing.
- `templates/editor/timeline.js` (106 lines): The band under the page with the steps as rows and their things as bars: dragged to reorder, to wait and to last.
  - Worth knowing: Asks for its steps through one doorway for slides and dashboards.
- `templates/views/lib/widgets/dsteps.js` (104 lines): Keeps a dashboard's steps: the strip, which tile shows in which step, and what each tile does while a step is chosen.
  - Uses of a higher tier: Dashboard.
  - Worth knowing: It has no rule of its own for a step: it asks the slide's page part, which therefore holds a rule that belongs to steps. It asks the dashboard's tabs which tab to show.
- `templates/canvas/appears.js` (96 lines): Says when a thing comes on a slide: with the slide, on the next press or after the one before, and a text point by point. It writes ordinary steps.
  - Worth knowing: Not a file of its own at run time: a piece joined into one script, so it uses names (limits, new ids, entrance cleaner) defined in neighbouring pieces.
- `templates/editor/steptime.js` (94 lines): A chart’s months as steps, a step that waits for a guess, and recording one’s own pace.
  - Uses of a higher tier: Dashboard.
- `templates/steptime.js` (88 lines): A chart’s months as steps, a step that waits for a guess and says how close it came, and a recorded pace.
  - Worth knowing: Has month names of its own (31), in English; figs and motion hold such lists too.
- `templates/scrolly.js` (82 lines): Lets a slide or dashboard that is read tell its steps as the reader scrolls: scrolling on takes the next step, scrolling back the one before.
  - Worth knowing: The rules (27-40) are pure, the rest moves the page. It looks for the app's top bar by its class name to know how much room is taken.
  - Why this place: It chooses steps and drives motion, and never runs while something is presented.
- `templates/editor/stepparts.js` (76 lines): A step that points at one part of a chart, a table row or a block’s member, by a click, a list or “the largest”.
  - Uses of a higher tier: Dashboard.
- `templates/editor/spotstep.js` (60 lines): A step’s spotlight: its place, size and shape, dragged as a ring on a slide, always round the tiles on a dashboard.
  - Worth knowing: One card for both surfaces.
- `templates/editor/camstep.js` (55 lines): A step’s camera: the card that chooses what the step shows, and the frame dragged on the slide.
- `templates/editor/appear.js` (39 lines): The card Appears in the panel: when a thing comes on a slide that is presented, how it comes and goes, point by point.
  - Worth knowing: Writes ordinary steps by the canvas’s one rule; draws a menu row by hand.

## Its pieces in other files

- Steps, play: in `templates/views/lib/widgets/kpi.js`, lines 350-849.
- A file's animations played: in `templates/present/mode.js`, lines 306-496.
- Steps, play: in `templates/views/lib/slide.js`, lines 122-301.
- Step strip: in `templates/canvas/renderer.js`, lines 63-170.
- A tile seen as a thing, its motion, what follows a controller: in `templates/views/lib/widgets/dmove.js`, lines 61-139.
- The light of a spotlight step, also for a file: in `templates/spotlight.js`, lines 75-114.
- Preview played: in `templates/editor/ideas.js`, lines 58-91.
- A dashboard's looks: in `templates/views/lib/widgets/dmove.js`, lines 219-250.
- Transition: in `templates/editor/ends.js`, lines 207-233.
- The dark of a spotlight step: in `templates/spotbox.js`, lines 139-164.
- Cards of the Steps and Controllers galleries: in `templates/register.js`, lines 91-103.
- Steps made: in `templates/remark.js`, lines 81-92.
