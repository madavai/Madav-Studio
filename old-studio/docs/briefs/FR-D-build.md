# FR-D build document: F1 with FX1 (things that travel; the camera), LO2's Scenes with CT8, AL7 (one endless canvas)

Written first, before any code (observation 181). Read again at the start of each stretch; corrected when the owner decides something. The
brief is `docs/briefs/FR-D.md` on `claude/charming-clarke-hi2dzl`. Branch `claude/s17-FR-D` from `origin/main` at 8e0b4044 (SC-E, #372).
Decisions 3720 to 3759. No pull request, nothing merged, nothing published; the coordinator (`session_01R7sWUKHxBW1P1xPdN2qBz7`) is told by
`send_message`.

## The plan rows, word for word (`docs/plan-editor.md` on the shared branch)
- **F1** | Things that travel: data identity carried between slides, a camera through one world (on L3's looks) | Stage
- **FX1** | 174 (X1) | The camera: a step moves the view (zoom, pan) on a slide; on a dashboard a tour from tile to tile; beside L3's looks
  (`PORTAL.looks.between`); in a file a slide per stop with morph. **One rule with F1 (things that travel, the camera through one world)**
- **CT8** | 174 (C12) | Scenes of controllers: where every controller stands kept as a named scene, a press glides back; **one rule with
  LO2's Scenes**, beside L3's looks (the difference said in words)
- **LO2** (its Scenes) | 163 | Scenes (several blocks as one piece)
- **AL7** | 176 (A7) | One endless canvas: a presentation as a map of places, the show flying between them and up to the whole. Extends FX1
  across slides, NF4's sections; in a file the places as slides with morph. Large; beside section 22's F1

## The owner's words that bind (copied from `docs/observations.md`)
- **Observation 163** (the frontier): "Don't just offer me variations. Think out of the box: how users can create fantastic, beautiful slides
  and dashboards, something that no other tool provides." A stage nobody else has: "Things that travel" (the same member moves and changes
  shape from slide to slide, the camera flying through one world). The fifth batch: "Scenes" (several blocks playing as one piece).
- **Observation 174**: "X1 the camera (a step moves the view)"; "C12 scenes of controllers"; every option ticked.
- **Observation 176**: "It should leave the slide" (beyond a rectangle with boxes: one endless canvas, a space to move through); "A7 one
  endless canvas (the deck as a map of places the show flies between)".
- **Observation 274**: "When a capability is developed in the future, always make it available for all capabilities. We may not use it, but it
  should be one core." Built once, for slides and dashboards; a surface that does not use it has its switch off.
- **Observation 333**: "Keep showing what was made": a switch off removes the controls, never what was made.
- **Observations 329, 330**: the stronger model only for large rebuilds; light checks (the unit tests and one short new browser check a row).
- **Observation 217**: a panel row's name left, its controls right. Never remove a capability; French and Spanish for every new word; no
  product name of another company; no model names.

## What stands (where everything is)
- **Steps**: one rule `PORTAL.canvas.step`, one drawer `stepShow(root, at, o)` and one player `stepper` (`templates/canvas/guides.js`) for a
  slide and a dashboard (`o.tile`); a step's values are cleaned on the strip (`canvas/objects.js`, kind "steps": `lk`, `c`, `s`, `sl`, `vw`,
  `nt`) and, for a dashboard, by the same cleaning through `PORTAL.dsteps.strip` (`views/lib/widgets/dsteps.js`); the chips say them
  (`stripDraw` in `canvas/renderer.js`: `data-step`, `data-s`, `data-nt`, `data-sl`). The model to follow is the spotlight step (ST7,
  AF-B3): `editor/spotstep.js` (its ring, its card on both surfaces), `stepShow`'s dark, the file's slide per step (`present/export.js`).
- **Looks**: `PORTAL.looks` (`templates/looks.js`), a file's slide per look with the format's morph (`lookMorph`, things named "!!" and
  their id).
- **Controllers**: `PORTAL.motion.ctl` (the one cleaner of a controller's values, a slide's thing and a dashboard's tile), the live drawing
  `PORTAL.canvas.mover` (`canvas/moving.js`: `set(id, at, smooth)`, `at(id)`, `again(ids)`), a dashboard's `PORTAL.dctl`; the Controller
  card `editor/motion.js` (`ctlCard`, "Steps through": A range, Values, A chart's months, A page filter, The looks).
- **The show**: `present/show.js`: `TR` (the transitions), `trOf(id)`, `moveSet`, both slides live while one leaves (`shown`, `leaving`);
  the file's transition `fileMove` (`present/export.js`).
- **The core table**: `templates/register.json` `core` rows and `list` descriptions; `tools/check-register.mjs` counts; Help
  `templates/help/manual.json`, `tests/help_steps.json`; words `templates/shell/languages.js`.

## The decisions (3720 to 3759)
### The camera (FX1, with F1's camera)
- 3720 One pure rule, `PORTAL.camera` (`templates/camera.js`): values in, values out. A step keeps its view as `cm`: `{ f: 1 }` (follow the
  step's things: the box round them, with room) or `{ x, y, z }` (the view's middle in inches and its zoom, 1 to 8). No `cm`: the whole.
- 3721 `view(cm, boxes, size)` -> `{ x, y, z }` (the middle and the zoom, held inside the slide so no edge shows beyond it), `css(view,
  size, px)` the drawing's transform, `mix(a, b, k)` between two views, `frame(objs, view, size)` the things as that view sees them (a
  file's slide), `clean(cm)`, `line(cm)`. Zoom 1 is the whole slide: "up to the whole" is a step with no view.
- 3722 Laid by the one drawer `stepShow`: a slide's drawing is moved (a transform on the layer, gliding 0.8 s by the stylesheet's soft
  curve; at once with reduced motion); the strip stays where it is (counter-moved) so its chips can still be pressed.
- 3723 On a dashboard: a tour from tile to tile. A step with the camera on moves the board so the step's tiles fill the window (the grid
  moved and zoomed, never more than 2.5 times, and smaller, down to 0.4, for a tile taller than the window; the tiles flow with the window, so the view always follows them: `{ f: 1 }` only).
- 3724 On the editing screen nothing moves: the view of the step in hand stands on the slide as a frame (dragged to move it, its handle to
  size it), as the spotlight's ring does; a dashboard has no frame (the view follows the tiles).
- 3725 The card "Step n's camera" in the strip's panel, on both: View (Whole · Its things · A place of its own; a dashboard: Whole · Its
  tiles), Zoom (a slide, a place of its own). One step of Undo each. (Corrected while building: no "Round its things" button; choosing
  Its things does it. The frame shows for the step in hand, or, the strip chosen, the step the card says.)
- 3726 A presentation file: a slide with a camera step is written a slide per step (as a slide with looks is a slide per look), each as
  its view sees it (`frame`), with the format's own morph between them; things named alike so each moves and grows.
- 3727 Core row `camera` (group `move`, Dashboard and Slides on), `deck:camera`, `dash:camera`. Off: the card is gone; views already kept
  keep playing (333).
### Scenes (CT8 with LO2's Scenes)
- 3730 A scene is values on a controller: chips that "step through" Scenes keep `sc: [{ nm, at: { <controller id>: a value | [a, b] } }]`
  (eight at most); its list is the scenes' names. Cleaned by the controller's one cleaner (`PORTAL.motion.ctl`) with the pure rule
  `PORTAL.scenes` (`templates/scenes.js`: `clean`, `take`, `held`, `at`, `names`, `said`), so a slide's thing and a dashboard's tile keep
  them alike and no slide-level value is added.
- 3731 A press glides back: the live drawing (`PORTAL.canvas.mover`) moves every controller named from where it stands to the scene's
  value in 0.8 s by the motion engine's soft easing (a list steps through its places; two values each on their own); at once with reduced
  motion. Everything that follows a controller follows on the way.
- 3732 Several blocks as one piece: on a press, every living block that plays by time is played again from its start, together.
- 3733 Beside the looks, the difference said in words in the card: "A look keeps where things stand and how they look. A scene keeps where
  every controller stands."
- 3734 The Controller card: "Steps through" gains Scenes; then rows: each scene's name, Remove, and "Keep this as a scene" (where the
  controllers stand now). A controller of scenes is never part of a scene.
- 3735 A presentation file: the chips stand at the scene kept first (a file plays no controller; known limit, said as other controllers are).
- 3736 Core row `scenes` (group `move`, both on), `deck:scenes`, `dash:scenes`. Off: Scenes is not offered; chips made keep gliding (333).
### Things that travel (F1)
- 3740 One pure rule, `PORTAL.travel` (`templates/travel.js`): `key(thing)` the identity a thing carries: a live chart or block by its
  data (its page, measure and grouping, whatever its form: "changes shape"), a live figure by its figure, a picture by its file, else its
  name, else its id (a duplicated slide's things); `pairs(a, b)` -> the things of two slides that are the same thing, one to one.
- 3741 A transition "Travel" (the show's list, group Dynamic content): the slide that arrives fades in while every thing that is the same
  on both travels from where it stood to where it stands (place and size; 0.8 s soft); the rest fades. Reduced motion: a fade.
- 3742 The same member travels: where both drawings hold marks of one member (`data-mb`), a ghost of the member's mark flies from the old
  mark to the new one (a bar becomes a slice's place).
- 3743 A presentation file: the format's own morph; pairs carry one name ("!!" and the first thing's id) so the program moves them.
- 3744 On a dashboard: its chart tiles say their identity by their data (`PORTAL.travel.keyOf`: the page, the measure, the groupings),
  so a dashboard presented as a slide of a presentation travels to and from the slides beside it by the same rule. Between a dashboard's
  own tabs nothing travels (the tab change draws the board anew at once; not built, said in the reference).
- 3745 Core row `travel` (group `move`), `deck:travel`, `dash:travel`.
### One endless canvas (AL7)
- 3750 Not built in this session: the three above filled it. What it needs is written below ("What AL7 needs").

## What AL7 needs (one endless canvas: a presentation as a map of places)
- **What it is**: a presentation's slides laid on one large plane (NF4's sections as districts: a row or a cluster a section), the show
  flying from place to place instead of changing slides, and up to the whole map (a key, and before the first slide), where a click on a
  place flies into it. In a file: the places as slides with morph, and one slide of the whole map.
- **What stands for it now**: `PORTAL.camera` (`view`, `mix`, `css`, `frame`: a view over any plane, already used across one slide);
  `PORTAL.travel` (identity across slides); the show keeps two slides live while one leaves (`present/show.js`, `leave`/`arrive`).
- **What must be built**: (1) a pure rule that lays a deck's slides on the plane (`PORTAL.camera.map(slides, sections)` -> each slide's
  box, the whole's box), kept as one value on the presentation (`map: 1`, beside its ground and transition in `PORTAL.shell.decks.look`);
  (2) the show's stage as one plane: every slide's host placed at its box and the stage moved by the camera between them (today each
  host is fitted to the window by its own transform and only two are live at once: the fit of `present/shapes.js` `frame` has to hand
  the plane's transform to all of them, and far slides must be drawn small or as their pictures, since forty live slides are too heavy);
  (3) the keys (M or Home for the whole, a click on a place) agreed with FR-B's remote through the coordinator; (4) the file: a first
  slide holding every slide's picture at its box, each slide named alike on its own slide, morph between them; (5) a switch in the show's
  options and the core row `map`, a Help entry, a walk block.
- **Why not now**: (2) changes how every presented slide is fitted and kept alive, which FR-B (the presenter's remote) and DP1 (a presented
  dashboard) also stand on; it is a rebuild of the show's stage and wants a session of its own, after FR-B has merged.

## What it builds and what it does not
- Builds: the three rules, their screens on a slide and a dashboard, their file output, core rows, Help in three languages, rules in the
  area files, one walk block a row, unit tests and check scripts.
- Does not: change another capability; FR-B's remote and keys (the camera and scenes use the steps' and the controllers' own keys only).

## The order of work
1. `PORTAL.camera` + `stepShow` + cleaning + chips; the editing screen's card and frame; the dashboard tour; the file.
2. `PORTAL.scenes` + the cleaner + the mover + the card.
3. `PORTAL.travel` + the show's transition + the file.
4. Register, Help, words, rules, status lines, checks, walk blocks; main merged in; build equals `site/`.
5. AL7, or its report.

## Progress
- [x] 1 camera (slide, dashboard, editing screen, file)  - [x] 2 scenes (rule, cleaner, mover, card on both)  - [x] 3 travel (rule, show,
  file, tiles' identity)  - [x] 4 register, Help, words, rules, status lines, checks (`tools/check-frd.mjs`, `tests/test_frd.py`,
  `check-deckfile` 2p, the walk block "FR-D")  - [ ] 5 AL7: not built, reported ("What AL7 needs")
