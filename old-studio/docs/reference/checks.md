# Checks, the walkthrough, delivery and workflows: reference

Word for word from the instruction file as it stood before step RS1 of `docs/plan-restructure.md`, then kept up to date by each step. The rules in short, with the paths they apply to: `.claude/rules/checks.md`.

## Design themes (continued)

- The walkthrough reaches a theme's editing screen with `ED_OPEN(page, id?)` (with no id, the default; in a fresh browser a copy of
  Standard, "My theme", made the default, as the list does); blocks "Design themes" and "A theme worn by the slides". A slide's or a
  page's screen is reached with `SL_EDIT(page, key?, ms?)` (its address, which reads, then the bar's pencil; with no key, what shows).
  Not for a viewer, not in a file.
- **A check reads what the page says as it says it now** (step S17, the full walk of section 15): a panel row's name is read by its
  words (`.pn-lt`), never with the unit the row's name carries since N3 ("Size (pt)"); a figure with its − and + is one control, its
  box (`.wg-stp`, `.pn-num`), measured as a whole; a colour row is the two choices of N4 (`.cpk-def`, `.cpk-pick` and its dot
  `.cpk-rb`); a Download from inside a presentation (one of "My slides" too) offers that presentation alone (N2), so a check that
  wants other pages opens the window from the home. A check brought to what a step built says which step in its comment; a fault of
  the app is fixed in the app, never by loosening a check.
- **A phone in a check is a touch screen** (step S18, section 16 closed): since U16 a control keeps its compact size on a narrow
  window and takes a finger's reach (44) only on a touch screen (`pointer: coarse`), so a check that measures a finger's reach at a
  phone width opens its browser with `hasTouch` (U15b's turning dots, brought to it by S18); a check of a narrow window alone expects
  the compact sizes.

## Rules (continued)

- **Push and merge every finished build, by role** (the owner, 22 December 2026, step WR1, decision 5536; the roles are `AGENTS.md`'s).
  A finished build is: built, tests and the checks of what changed passing. **A direct session** pushes it, opens the pull request,
  publishes it, says where to look, and merges on the owner's word: "the build is good", or "push" (the owner: "When I say push, I want
  you to create a pull request and merge. Don't wait for me"). **A coordinator** merges after its own review, without waiting for the
  owner, and updates the one link after each merge. **A worker** never merges and never publishes. This replaces "without being asked"
  for every session alike ("Every time you build and finish, push it, merge it, and finish all the points before I give you more
  features to add").
  **What is said after a merge**: a direct session gives the complete list of what was completed in it (the owner: "Every time you
  merge I want a complete list of what you've completed"): every feature, fix and check, what is left for the owner to do, and the
  known limits, not only the headline. A coordinator gives one short summary after each merge, and the complete list when the section
  or round closes. Work through the whole backlog before stopping; nothing the owner asked for is dropped.
  The app is served from `main`. This needs a session started on `DTCKit/DTCKit`; where the session cannot open or merge the pull
  request, say so and give the compare link. Do not start or wait for checks on GitHub: the workflow runs only when started by hand.
  Run the tests and the step's targeted checks here instead.
- **Push everything unless the owner says "do not push".** Data, photos, the emblem, source files and the
  built pages are all committed and pushed. The owner decides what is sensitive and will say so item by
  item; do not withhold, strip or ignore anything on your own judgment, and do not ask again each time.
  When the owner names something as "do not push", add it to the DO NOT PUSH block in `.gitignore`,
  remove it from git if it is already tracked, and say so. The owner knows the repository is public.
- **The walkthrough holds for any company** (piece 4 of the universal tool, audit 3.6). **A check never types the company's or the
  product's name, a brand colour, the emblem or a shape or colour of the house's slides: it reads what to expect from the page it walks**
  (`CO`, `SLUG`, `RGB`, `EMBLEM`, `LOGO`, `THEME`, `HOUSE`, `MAIN`, `TOKEN`, `TITLEC`, `BRAND` at the head of
  `tools/check-served.js`: the boot script's `company` and `theme`, `fp-data`), and what must be legible is worked out by contrast
  against the slide's own ground. A new check is written that way. **It is run on the main company alone** (the owner, 10 December
  2026, observation 10: "The full work can be done on the main company"; chosen "Delete it from the codebase"): the made-up second
  company of the checks (`tests/company/`, `npm run check:other`, the `.other` build) is deleted. Building for another company stays
  (`python3 -m engine build --company <settings.json>`, `other` in `engine/build/portal.py`; `tests/test_company.py` builds one from
  a settings file it writes itself), and so does the empty start of `npm run check:start` (below), built from the main company's own
  settings.
- **After publishing, load what was actually served.** See the `publish` skill.

## Workflows (skills in `.claude/skills/`)

- New data for an existing section: `refresh-data`.
- A new section or sub-page: `add-section`.
- Publish the shareable link: `publish`. The portal is one Claude artifact; its address is in `portal.config.json`.
- Connectors (pulling data from a tool instead of a file): `connectors.json` and `engine/pull.py`. See the rule "Connectors" above.
- **The working rules' guard (step WR1)**: `tests/test_rules.py` holds that `CLAUDE.md` has the line `@AGENTS.md`, that `AGENTS.md` stays at or under 120 lines, none longer than 200 characters, and that the root's table names it as the short form of `docs/reference/working.md`.
- **The walkthrough without My dashboard (plan step U18)**: every browser of the walk holds one dashboard of sent tiles, "Sent tiles"
  (`page-zzsent01` in `portal.pages`), where blocks written before U18 used My dashboard; a block that needs a browser without it asks
  `newContext({ nosent: true })`. The block "No special My dashboard; Send to any dashboard; Compare deleted" checks U18 itself; the checks of
  Compare are deleted with it.

- **The motion engine's checks (plan step L1)**. `node tools/check-motion.mjs` reads `templates/motion.js` in Node, alone with the counting rule it shares (`templates/homeplan.js`) and the canvas that keeps the values: the vocabulary, a controller's values and their cleaner (markup and unknown fields refused), where a controller stands, a thing's motion and its cleaner, what the canvas keeps beside `on` and `shows`, the easing curves as numbers, what every follower shows (the same values, the same answer; reduced motion; the finished state), `wear`, the presentation file's twin, the presets. `tests/test_motion.py` runs it and holds that the rules name no screen and no clock, that the part and the mover stand outside the app's marks, that the canvas, the mover, the slide's holder, the editing screen and the file writer ask the one rule, that a figure counts by the home's rule, that steps and clicks are untouched, that nothing of it is offered on a dashboard, and that the new words speak French and Spanish. The walkthrough's block is "The motion engine" (`tools/check-served.js`, before "no script errors"); the insert bar's rule is checked in `tools/check-inserts.mjs`, the file's in `tools/check-deckfile.mjs` (2g).
- **The recipes' checks (plan step L2)**. `node tools/check-recipes.mjs` reads `templates/recipes.js` in Node with the motion engine,
  the counting rule and the canvas, run by `tests/test_recipes.py`, which also holds that the rule names no screen and no clock,
  travels in a downloaded file and is asked by the canvas, the mover, the card and the file; `tools/check-deckfile.mjs` 2h; the
  walkthrough block "Recipes, \"When … then …\"".
- **The manual's checks (plan step H1)**. `node tools/check-help.mjs` reads `templates/help.js` in Node with the manual's file
  (`tools/help-book.mjs` loads both and reads the app's word list): the model and its cleaner (markup, unknown fields and unknown
  beats refused; the file is its own clean form), the chapters shown, every entry whole in three languages with its things in the
  app's word list, search's fixed rule, the film (every step its span, the steps lighting in turn, a jump, the stills of reduced
  motion, a click, a drag, typing), every place a beat names drawn by its scene, the guard, the guide. `tests/test_help.py` runs it
  and `node tools/make-guide.mjs --check` (the guide document `docs/guide/how-to.md` is written from the same values and never edited
  by hand), and holds that the manual is a part of the app, that its rules name no screen and that the bar's plan places the icon.
  `tools/check-barplan.mjs` 11 holds the icon's place. The walkthrough block "The Help, the application's user manual".
- **Every step of sections 17 and 19 that adds something a user does adds its manual entry (plan step H1; the owner's observation
  144: "prepare steps on how to use these functionalities. This is applicable for all steps or features that you will develop in
  sections 17 and 19")**. The step adds one block of values to `entries` in `templates/help/manual.json`, placed where its user is and named by
  what the user does, never by the step (observation 147: its chapter is the place of the app, its `part` the thing the user sets out
  to do, its position the reading order; a new thing to do is a new part with its opening line): id, its chapter (`ch`), its
  plan step (`step`, hidden from users), slide, dashboard or both (`on`), an icon's name, title, one line, where it is found, the numbered steps (what
  to click with "{1}" for each thing named as the app names it, and what is seen), an example, what plays where, the demonstration's
  beats (each with the step it belongs to: move, click, type, set, drag, wait, on the scene's named places), Try it (the place, the
  seed, the thing chosen, the card, the ids to ring) and keywords, all in English, French and Spanish. It adds its line to
  `tests/help_steps.json` (true; false for a step that adds nothing a user does), runs `node tools/make-guide.mjs` and
  `node tools/check-help.mjs`. A place the film shows for the first time is drawn in the scene (`templates/helpview.js`, a
  `data-spot`) and named in the check's list. The guard fails when a built step of the plan's sections 17 and 19 has no line, or a
  step that adds something a user does has no entry.

## A presentation's own sections' checks (plan step NF4)
- `node tools/check-decksecs.mjs` (the pure rules), run by `tests/test_decksecs.py`, which also holds that the presentation's cleaner and
  the screen ask them; `tools/check-deckfile.mjs` 2m; the walkthrough block "A presentation's own sections".

## An entry of the manual extended by a later step (step FD2)
- An entry of the manual may name later plan steps that extend it (`also`), read by the guard alone. (The step's own check, a budget file's own
  columns, left with step BU1.)

## A file's dashboard downloaded, checked (step FD3)
- `node tools/check-fileplay.mjs` (the pure rule of `templates/fileplay.js`: the sliders' product, asked by the engine and the viewer, carried in
  `viewer-src`), run by `tests/test_fileplay.py`; the walkthrough block "A file's dashboard downloaded keeps its sliders" (a small sales
  file written in the check; the file downloaded from the Download menu and opened by itself, at a phone's width and dark).

## The self-updating register (plan step RG1, observations 156 and 157)
- **The owner's firm requirement (observation 157)**: "Did you take care of updating this library every time I add new animations?"
  From step RG1 on, every capability built in sections 17 and 19 (a control, a motion, a recipe's When or Then, a block, a chart form,
  a dashboard capability) carries its description in the register in the same step; a check refuses a capability without one; the
  library of recipes, the object sentences and the suggestion rules are made from the descriptions by every build; the capabilities
  that stand before RG1 are described once inside RG1.
- **How a step adds its description**: (1) the capability goes into the code's own list as before (`PORTAL.motion`'s `KINDS`,
  `DRIVERS`, `PROPS` or `EASES`; `PORTAL.recipes`' `WHENS` or `THENS`; the insert bar's `TOOLS`; the KPI engine's `FORMS`; a chart's
  options for a dashboard capability); (2) one line in `templates/register.json`'s `caps`: `id` "<kind>:<the code's key>", `kind`,
  `words` in `en`, `fr`, `es` (`name`: the app's own word where `WORDS` has it, `syn`: synonyms people would type, `say`: the words
  the sentence uses), `needs` (`data`, `any`, `thing`), `acts` (what it can drive or act on), `offer` (0 to 3), `preview` (`on`,
  `beats`), `step`; (3) a new kind of list (none of the above) adds its reader to `SOURCES` in `tools/check-register.mjs` and its kind
  to `KINDS`/`SRC` in `templates/register.js`; (4) `node tools/check-register.mjs`, then the build.
- **The checks**: `node tools/check-register.mjs` (the rules name no page and no clock; the descriptions clean as written; the cleaner;
  the guard on the code's lists, which fails on a test copy with a driver, a follower, a Then, a chip, a form or a dashboard capability
  added without a description, and on a description of nothing; every follower and Then acts where the engines let it; names agree with
  the app's words; the library equal to every combination the engines accept, no invalid pair, the presets marked, the same register
  always the same library; the sentence in three languages and back; the suggestions with their reasons; the search; the page carries
  it), run by `tests/test_register.py` (which also holds the JSON's three languages and the built page). Nothing shows in the app in
  RG1, so there is no walkthrough block; RG2 brings the ideas to the screen.
- **The looks' checks (plan step L3)**. `node tools/check-looks.mjs` reads `templates/looks.js` in Node with the motion engine, the
  recipes and the canvas: the cleaner, every thing's values in a look, the look in hand and the kept form, + Look, remove, reorder, the
  in-between on the motion engine's curves and mix, a scrub, the one rule `goes`, `stepLook`, a file's frames, the twin, what the canvas
  keeps, and that the rules are pure; run by `tests/test_looks.py`, which also holds that every place asks the one rule.
  `tools/check-register.mjs` reads the looks' capabilities by their reader in `SOURCES` (the kind `look`). The walkthrough block "Looks:
  the same things arranged more than once" walks it in a browser.
- **The living blocks' checks (plan step L4)**. `node tools/check-blocks.mjs` reads `templates/blocks.js` in Node with the motion
  engine, the recipes, the looks and the home's counting rule: the cleaners, each block's first figures, the follower Plays, what
  each of the six draws at a moment (ranks, volumes and dots, the count and the fill, the wipe, lit milestones, sizes and breath),
  the same values giving the same marks, every mark inside its block, and the file's twin; run by `tests/test_blocks.py`, which also
  holds that the rules name no screen and no clock, travel in a downloaded file, use no second easing, and are asked by the canvas,
  the drawing, the engine, the editing screen and the file. `tools/check-register.mjs` reads the six from `PORTAL.blocks.KINDS`
  (`livings` in `SOURCES`); the walkthrough block "Living blocks: a gallery on the insert bar".
- **More living blocks' checks (plan step L5)**. `node tools/check-blocks.mjs` holds L5's rules (own values, a member's whole, first figures, the wheel's lit stages, the funnel's fill, the tree's levels and the organisation chart, icons per unit and the last part filled, rings against a target, the thermometer, the file's twin); `tools/check-register.mjs` the six described and the suggestions (stages in order: a funnel; a hierarchy of groupings: a tree; a figure with a target: rings and a thermometer); `tools/check-inserts.mjs` the twelve kinds of the chip; `tools/check-help.mjs` the part "Living blocks" with three more entries; the walkthrough block "More living blocks: process and cycle, tree and organisation chart, pictograms and progress".
- **LD1's checks (plan step LD1)**. `node tools/check-blocks.mjs` holds the speed (the three presets of every kind that plays, each a motion the motion engine keeps as written, the limits, before and after and a driven block, the motion engine playing it at that speed) and a tile's block (`tile`, `box`, `thing`, `PLACES`); `tools/check-inserts.mjs` holds that a dashboard's bar is Text, Table, Chart, Blocks, Steps with the same twelve; `tools/check-register.mjs` reads the block's place "dashboard" from `PORTAL.blocks.PLACES` and its speed from `PORTAL.blocks.SPEEDS` (`dash:blocks`, `dash:blockspeed` in `SOURCES`), and holds that neither makes a suggestion rule or a library line; `tools/check-ideas.mjs` holds a living block as a tile's idea where the place takes them (`kinds`); `tools/check-help.mjs` holds the two entries and the places their scenes draw. The walkthrough block "Living blocks on dashboards, and every block's speed" places a block from a dashboard's bar, reads its kept values, measures how fast it plays (its play place read twice: the share of the play a second) on a tile and on a slide at Slow, Normal and Fast, filters, reloads and downloads. A view seeded by a walkthrough into `portal.widgets` needs an id of four to twelve lower-case letters and digits, else the page opens on its standard view.
- **LO1's checks (plan step LO1)**. `node tools/check-blocks.mjs` gains twenty checks of the design options: the table of kinds against options and the cleaner (an option kept only where its kind takes it; cleaning twice changes nothing), a block with no option drawn as before, Members (so many, their order, the rest as one), Colours (the palette, a member's own, one standing out, a rule), Labels and figures, Drawn as for every kind, Shape, the one-tap styles, Motion style and the pause, the period before, notes, the stamp, the entrances, pictures (an icon, one's own, a row's own), Copy the look and the presentation file's twin. `node tools/check-register.mjs` reads the options from the code (`SOURCES.options`: `PORTAL.blocks.OPTIONS`) and holds that each of the twenty-eight has its description in three languages; a test copy with one more option finds it undescribed. `node tools/check-help.mjs` holds the five entries of LO1 (block-style, block-colours, block-labels, block-notes, block-entrance) after block-speed, their spots in the scene and `tests/help_steps.json` ("LO1": true). The browser walkthrough has one block, "The design options of every living block" (fourteen checks: the cards a kind shows and does not show; every option set through its row and kept; Start like this one; Copy the look; a reload; read, the curtain and its click, the note, the stamp, a picture; the presentation file's twin; a dashboard's tile in French; the dark face; a phone), run alone by `tools/check-block.js`. Found while building and worth a check for every later block step: a block's value must not take a name the canvas keeps for every thing (`sp`, a thing of an uploaded slide): the canvas's cleaner then drops the block's motion.
- **LB-A's checks (plan steps L7 and L8; decisions 2080 to 2109)**: `node tools/check-blocks.mjs` holds the sixteen blocks' pure rules (what each keeps, its figures and further measures, each drawing at a moment, too little data said in one line, the table of kinds against options, a kind changed, the presentation file's twin with straight lines as lines and the ticker as one still line); `tools/check-register.mjs` the sixteen described in three languages; `tools/check-inserts.mjs` the chip's 28 kinds; `tools/check-help.mjs` the part "Living blocks" with its sixteen new entries; the walkthrough blocks "More living blocks, wave 1: change and comparison" (the family in the gallery, a block placed, the eight read, From and To, Sides and Against, a speed, an LO1 option, too little data, the presentation file, a block tile's head with its kind changed there, French, a phone in the dark face) and "More living blocks, wave 2: races and rankings" (the family, a podium placed, the eight read, the ticker rolling and standing with reduced motion, the bubble race's fallback and Up, Drawn as, the file's still line, a tile's head in French, a phone). A gallery card below the fold draws as it comes into view, so a check scrolls it in before counting its marks.
- **The phrase box's checks (plan step L6)**. `node tools/check-phrase.mjs` holds the reader pure (no page, no model, no network), the mock's five tries read as the mock says them, about forty phrases in English, French and Spanish with their readings (block, page, measure, groupings, months, period, members, target), what is refused and said, the same reading every time, the suggestions while typing, and a block and a small word added to a test copy of the register read with no code changed; run by `tests/test_phrase.py`, which also holds that the reader names no sentence word of its own and that the gallery asks it. `tools/check-register.mjs` holds `phrase:box` described (its reader in `SOURCES`) and the `phrase` words cleaned; `tools/check-help.mjs` the entry "Make a block from a few words". The walkthrough block "The phrase box: a few words read by fixed rules into a block" (run on the page and on the published copy).
- **The ideas' checks (plan step RG2)**. `node tools/check-ideas.mjs` holds the rules pure (no page, no store, no clock) and without a list of their own (no chart form, recipe or controller named in them); what is kept (a place met for the first time quietly, a tile added new, data loaded new again but what was dismissed, the newest thing alone on a slide, the cleaner); a tile's ideas (the top 3 on the sample shape with their reasons in three languages, never the form it has or a filter, only what the page's rule accepts, the budget only when one is loaded, what applying one gives, the tile handed in untouched); a slide's thing's ideas (the presets first, a figure counts first, never what the thing cannot do, the recipes' and the motion engine's own clean values, a controller said to be placed, what it already does not offered again, then its sentence); the search (endings, synonyms, French and Spanish, what meets nothing said); a tile's sentence and its words both ways; and a chart form and a dashboard capability added to a test copy of the register offered and applied with no line of the rules changed. Run by `tests/test_ideas.py`, which also holds that the page carries the rules and that the screens ask them. `tools/check-register.mjs` holds the kind `idea` described (its reader in `SOURCES`, a capability added to `CAPS` without a description refused) and `set` cleaned. `tools/check-help.mjs` holds the three entries (their parts, their spots drawn by the scenes). The walkthrough block "Ideas offered without annoying: a marker on the tile, the top 3, previewed on the real tile" walks a dashboard made from a file and a slide.
- **The spotlight's checks (plan step Y3)**. `node tools/check-spotlight.mjs` holds the rules pure (no page, no screen, no clock, no
  store), where it plays (read, presented, a file; never an editing screen, a control or a table typed in place), the owner's gesture
  (a double click spotlights, again or Escape or the dimmed rest puts it back, a single click changes nothing so it still filters, a
  page left drops it), the rectangle (to the middle, FILL of the stage, never above three times, a large tile made whole, a slide's
  thing inside its slide) and every step of the way on the motion engine's own soft curve; `tests/test_spotlight.py` runs it and holds
  that `templates/spotbox.js` asks the rules and that `shell-spotlight` and `viewer-src` carry them. `tools/check-register.mjs` reads
  `dash:spotlight`; `tools/check-help.mjs` the entry "Spotlight a tile while you present" and its scene's places; the walkthrough
  block "Spotlight while presenting: a double click enlarges a tile to the middle, the rest dimmed".

## Every parallel session on its own branch (observations 167 and 169)

The owner (15 December 2026): "Put it in your instructions: every parallel session runs in its own branch. I don't want everything running
on `main` at the same time." So: (1) every worker session, whether it runs alone or beside others, builds on a branch of its own,
`claude/s<section>-<step>` (section 17: `claude/s17-<step>`), made from `main`, and pushes only there, its documents too; (2) no worker
pushes to `main` or to the coordinator's shared branch (which holds the coordinator's documents only); (3) only the coordinator merges into
`main`, one pull request at a time: before each, `main` is merged into that branch, and the unit tests, every check, the step's own
walkthrough block and the blocks of the steps merged since it started are rerun; a conflict or a failure stops that merge until fixed;
(4) steps run side by side only when their files do not overlap; (5) no worker publishes the shared preview while others run; the
coordinator publishes it from `main` after each merge; (6) every brief carries these rules; every coordinator passes them on.
- **The entrances' checks (plan step ST1)**. `node tools/check-enter.mjs` reads the canvas in Node with the motion engine's easing: the vocabulary and the cleaner, what a thing does before its first step and after its last, when each thing of a step starts (together, one after another, overlapping), the frames of each way and what the renderer writes read back. `tests/test_enter.py` runs it and holds that the rules stand outside the app's marks and name no page, that the editing screen, the dashboard and the presentation file ask the one rule, and that the register, the words in French and Spanish and the Help hold it. `tools/check-deckfile.mjs` 2n holds the file's main sequence. `tools/check-register.mjs` reads `ENTERS` and `STEP_TMS` from the canvas's own code (`CANVAS`). The walkthrough block "Entrances and timing inside a step (plan step ST1" walks a slide read, the editing screen, reduced motion, French on the dark face, a phone and a dashboard.
- **The Help covers every capability of section 17 (plan step H2; the owner's observation 164: "make sure to cover a maximum of these
  capabilities in help. I don't want any awesome functionality available, but the user does not know how to do it")**. Every
  capability of sections 17 and 19 a user can use gets its entry of the manual by default; "no entry" only for a step that adds nothing
  a user does, and then its line in `tests/help_steps.json` is the reason (twenty letters or more), never a bare `false`:
  `tools/check-help.mjs` and `tests/test_help.py` refuse a `false`, an empty reason and anything that is neither `true` nor a reason. An
  entry stands in the chapter of the place it is used (Getting started, Slides, Dashboards, Charts, Data and sources, Files and
  downloads...), after the entry it extends; its demonstration uses one of the two scenes of `templates/helpview.js` (editor, dashboard),
  grown by the places it names (each listed in `tools/check-help.mjs`). H1's walkthrough block reads the chapters, parts, cards and
  numbers it expects from the manual's own values (`PORTAL.help.shown`); H2's block ("The Help covers every capability of section 17")
  finds new entries by place and by search, plays a demonstration, runs Try it, French on the dark face and a phone.
- **SH1's checks (plan step SH1 of `docs/plan-editor.md`, section 17)**. `node tools/check-presets.mjs` (run by `tests/test_presets.py`, which also holds that the table is values and that the canvas asks the one rule): the table holds the format's 176 shapes that are no line; the reader draws every form the canvas draws by hand as the canvas does, at two sizes (area and box within a hundredth; the canvas's own cloud passed over); every shape of the table is drawn as paths of numbers, stands in or near its box, has sites that are a place and a way out and a box for its words; every handle of a shape drawn from the table names whole adjustments and, brought to where it stands, stays there (within a fiftieth of the box); the canvas's handles and sites rules answer for a shape of the table; a click along the presentation is kept and no other place; an action button's action. `node tools/check-chooser.mjs` (run by `tests/test_chooser.py` where a browser is at hand; with none it says so and passes): the gallery window opened by a second caller that is not the Shapes window, as the Steps and Controllers windows will be: cards in two sizes, the marker that follows the scroll and jumps, each row of the panel calling the caller's `set`, the drawing made again, the field that narrows, says what was read and makes, full screen and Escape, a phone's width, a double click that makes; and a window that names none of the new parts has none of them. `tools/check-deckfile.mjs` 2f-2 (each of the 141 written as the format's own preset by its name; adjustments by their names) and the deck with clicks (an action button's jump). `tools/check-canvas.mjs` and `tools/check-store.mjs` read the gallery as it stands (172 shapes in fourteen families, the first six families' 31 unchanged; a name that is no form is still no shape). `tools/check-register.mjs`: `deck:shapes`, read from the editing screen's `shapesWin`. `tools/check-help.mjs`: the Slides chapter's part "Shapes" after "Organize the slides", its two entries. The walkthrough block "The Shapes window and the full preset gallery" (`tools/check-served.js`). The older blocks that took a shape's tool from "Every shape" (Objects on a canvas, Connectors that stay joined, Connectors redesigned, Shapes handled as expected, Edit points, The list of everything) take it from the window: the shape's tile, then "Draw it on the slide".
- **SH2's checks (plan step SH2)**: `node tools/check-phrase.mjs` part 7 (the shape reader in three languages, what is not understood, the cards kept, an alias added to a test copy of the register); `tools/check-register.mjs` (`deck:shapefind`, its reader in `SOURCES`: the editing screen's `shrRow`); `tools/check-ideas.mjs` (the search leaves a shape's words out of its small words); `tools/check-help.mjs` (the part "Shapes": five entries, the drawn Shapes window's places); the walkthrough block "Finding a shape" (a phrase read and shown before placing, a word not known said, French and Spanish, the recent row after placing, a pin kept after a reload, the theme's shapes, dark, a phone). SH1's block reads the families shown (the two rows at the top are put away while empty) and the panel's Pin row.
- **SH5's checks (plan step SH5)**: `node tools/check-grow.mjs` (the pure rule: sides, sites, the place, the next free place, a way through a thing passed over, off the page, nothing moved), run by `tests/test_grow.py`, which also holds that the rule is a part of the canvas and the editing screen asks it; `tools/check-help.mjs` (the entry "Grow a diagram from a shape" and its scene's places); the walkthrough block "Grow a diagram from a shape" (the pluses, a growth joined and alike, Undo, the next free place with nothing moved, Form and the lines' End for several chosen, a presentation file, French, dark, a phone).

## SG1's and ST4's checks
- `node tools/check-steps4.mjs`, run by `tests/test_steps4.py` (which also holds that the windows stand on the one chooser, that the Controller menu is gone from the editing screen, `PORTAL.inserts`, the Help and the walkthrough, and that every card has its line in three languages).
- `tools/check-register.mjs`: the kinds `out` (read from the canvas's `OUTS`) and `pace` (`STEP_PACE`), `follow` read from `STEP_FOLLOW` (Together a card), `dash:stepplay` (read from the widgets' `flowPlay`), `deck:steps` and `deck:controllers` (the editing screen's `sgWin`). `tools/check-inserts.mjs`: the Controller chip has no `kinds`. `tools/check-dsteps.mjs`: a dashboard's strip keeps Play the flow. `tools/check-help.mjs`: the new places of the scenes, the parts' entries.
- The walkthrough blocks "The Steps and Controllers galleries" and "Before and after the step, a step's own seconds, a note for the presenter". Older blocks brought to the window: L1's "The motion engine" (the Controllers window's four cards, the Slider card placed), ST1's "Entrances and timing inside a step" (Comes in and Goes out open the Steps window; "Take its exit away"), S14b's "Steps on a slide" and U6's "Steps on a dashboard" (the card Steps, Place it; the card off where the strip stands), the Help's block (its parts and entries brought up to date: Shapes, Steps, Steps on a dashboard; the stage's gallery window).

## SC-B's checks (plan steps ST3, ST2, ST7)
- `node tools/check-stepsb.mjs` (a step moved, reading order, a step's track, a dashboard's `read` and `track`; a part's name, `partClean`, `partWays`, a tile's `part`; Spotlight's `out`, a step's `sl`, `PORTAL.spotlight`'s `stopClean`, `seed`, `stop`, `glide`, `hole`), run by `tests/test_stepsb.py` (also: one band for a slide and a dashboard, one naming rule, one spotlight rule with Y3, the words). `check-register` reads `deck:timeline`, `dash:timeline`, `deck:point` and `out:spot`; `check-steps4` the window's cards and `OUTS`; `check-help` the entries `step-timeline`, `step-point`, `step-spot`.
- The walkthrough blocks "A timeline of the steps", "A step points at a part" and "A spotlight step". Older blocks rerun: S14b's, U6's, L1's, ST1's, SG1's (brought to twenty-two cards and the group "A step points at a part"), ST4's and the Help's.
## SH6's checks
`tools/check-ownforms.mjs` (run by `tests/test_ownforms.py`: every shape by rule a free form inside its box with its own sites and words' room; the dials and their limits; a form dealt by a number and "Another one"; a breath that comes back to rest; a file's preset or freeform; the hand-drawn look's one filter and its outline for a file; the follower Breathes); `tools/check-register.mjs` (`follower:breathe`, `deck:shapedials`, `deck:shapelooks`; eight deck capabilities); `tools/check-canvas.mjs` (fifteen families, 175 shapes); `tools/check-cards.mjs` (a shape's cards begin with `dials` and `shlook`); `tools/check-deckfile.mjs` (the full gallery's presets are the eight families of SH1); `tools/check-help.mjs` (the part Shapes holds seven entries; the scene's places `gb.sides5`, `gb.sides9`, `gb.solid`, `gb.hand`, `gb.glass`); the walkthrough block "Shapes with dials and looks".

## SH3's checks
`tools/check-ownforms.mjs` (every kind of `OWN1` a free form inside its box at four sizes, with its sites and words' room); `tools/check-canvas.mjs` and `tools/check-store.mjs` (214 shapes, nineteen families); `tools/check-register.mjs` (`deck:shapesown`, nine deck capabilities); `tools/check-help.mjs` (the part Shapes holds eight entries); the walkthrough block "Madav's own shapes, wave 1"; SH1's block reads the families after its fourteen from the gallery itself.

## DT1's checks (plan step DT1, observations 233 and 234)
`tools/check-barplan.mjs` holds that a presentation's eye list stands first on its page's bar, before the pencil, only while the page says it can, and on no other kind of page; `tools/check-tabs.mjs` that `PORTAL.tabs.strip` gives each tab's count and nothing of a small drawing; `tests/test_eyes.py` that the bar opens the page's own list and that `eyes` is in the bar's plan for "deck" alone; `tools/check-help.mjs` the entry `dash-tabs` and the dashboard scene's spots `tab.add`, `tab.2`, `tab.ren`, `tab.del`. The walkthrough block "DT1: a dashboard's and a presentation's head tidied"; plan step U1's block reads the tabs beside the title on the stage (the column of tabs is deleted); the tile tools and the compact tools blocks read the line's icons on the title's row.

## HW's checks (plan steps HW1, HW2, HW3)
`tools/check-help.mjs` 8 (a chapter's short name and icon, the rail against the manual, the fold at nine, a part for every entry past eight, a search by chapter, "On this screen" for each kind of screen, the left side's words in French and Spanish, "Opened lately") and 9 (every entry that works on both listed in the other chapter, the marks' direction, where each entry works, the other place's steps whole in three languages with a beat a step and no word of the other place, an entry read for a place, a search finding it once, the new values cleaned, the guide); 5 holds the other place's spots. The walkthrough blocks "The Help's left side as a chapter rail", "“For you” on the Help's rail" and "A capability that works in several places, written once". A check reaches an entry as a user does: its chapter on the rail, its part unfolded, its row (`ENT` in H1's and H2's blocks). **A later step that adds an entry that works on both places lists it in the other chapter (`listed`), and gives the other place its own steps (`alt`) when the clicks differ.**
## LB-B's checks (plan steps L9, LO2, CT2)
`tools/check-blocks.mjs` (eleven checks of the nine kinds and the two looks, seven of LO2's rules), `tools/check-motion.mjs` (three of CT2's), `tools/check-register.mjs` (the nine described, thirty-four options of which six of step LO2, the two controllers and the two followers), `tools/check-inserts.mjs` (37 kinds), `tools/check-steps4.mjs` (six controller cards), `tools/check-help.mjs` (the part Living blocks of forty-six entries, two more in Bring a slide to life). The walkthrough blocks "More living blocks, wave 3: parts of a whole", "Abilities across every living block" (the owner's path among its checks: Your documents, a document made from a file, Edit) and "A Compare switch and a Stepper". The older living-blocks blocks read the gallery's order by membership (it is ranked by fit) and the Block card's rows with Compare and Chart.

## SH10's checks
`tools/check-ownforms.mjs` 7 (the two families and their order, the duplicates left out, every depth shape's front and faces, the faces
following the dials, one table of shades, `fs` in a file and the cleaner, the store's list, nothing of the two families in the icon
picker, a symbol's sites); `tools/check-deckfile.mjs` 2k-2 (a depth shape one freeform with the format's shades, no group); 233 shapes in
twenty-one families (`check-canvas`); `deck:shapesdepth` (`check-register`); the Help's part Shapes of nine entries (`check-help`); the
walkthrough block "Madav's own shapes, wave 3: shapes with depth and symbols for work".

## SH7's checks
`tools/check-ownforms.mjs` 8 (the share by the blocks' rule, `kf` cleaned, a label's fit and its point kept, a callout's tail at a point,
turned and flipped, `tj` cleaned); `tools/check-deckfile.mjs` 2k-3 (the shape pale with its figure, its filled part a freeform; it now
loads `blocks.js`); `tools/check-cards.mjs` (a shape's cards `dials`, `shlook`, `shfig`); `deck:shapefigure`, `deck:shapefit`,
`deck:shapetail` (`check-register`); the Help's part Shapes of twelve entries; the walkthrough block "Shapes that know a figure or their
words"; SH1's block reads the window's row Fills to a figure, SH3's a ticket placed with words as wide as they need.

- **WK1's checks (step WK1, the full walk mended on main; the owner's rule "the full walk once, at the end of a session"; brief:
  "Never weaken a check to pass; never delete one without the owner's word")**: a check that no longer matches the app is brought to what
  the app now rightly does and names, in a comment or its words, the step that changed it (", since DT1 … (WK1)"); a fault of the app is
  fixed in the app. `tests/test_parts_names.py` holds that no function of the editing screen (`templates/editor/`, one script in parts) is
  declared in two parts. `tests/names_allowed.json` `quoted`: words the app no longer shows, allowed quoted in `docs/` and `tests/rules/`
  alone, refused in the app. A check that depends on the day sets its clock from today. The walk may be run in slices of whole blocks, each
  with the walk's head (the first 575 lines), when one process cannot run it whole.
- **No two functions of one name in a script joined from parts (step WK-A, the full walk's fault A1, point F351; decision 10040)**: the
  five largest scripts are folders of parts that `engine/parts.py` joins as they are (`templates/shell/`, `editor/`, `canvas/`,
  `present/`, `views/lib/widgets/`), and many parts share one scope: a function declared in one part and again, by the same name, in
  another takes the first one's place without a word, for both callers. So "Edit the figures in Data Factory" left a chart's three dots
  and the window of a chart's own figures stopped opening: `figsOf(key)` of `widgets/window.js` was replaced by `figsOf(it)` of
  `widgets/handon.js`. `tests/test_onename.py` reads every script `engine.parts.scripts()` names, scope by scope, from the script's own
  text (texts, patterns, notes and what stands in backticks told apart): a name declared `function name(` twice in the body of one
  function, or at the top of the script, fails with both places; the same name in a scope inside another is a name of its own there
  (`tableRules` of `templates/cells.js`) and no fault; a function written as a value names nothing outside itself. A script newly cut
  into parts is held by itself. It goes further than `tests/test_parts_names.py` (the editing screen's and the shell's parts alone, by
  their indent, across parts only), which stays for the shell's `var` named as a function. **The pair of A1 itself was mended by step OP1-2a
  (pull request 1156: `takenOf`), not a second time in step WK-A**; that step's own check (`tests/test_split.py`, four scripts by their indent) left
  for this one. A pair another step is mending at this moment may be named with that step (`WAITS`, empty now): an entry whose pair is no longer
  there fails the check. The reader also takes `async function`, `function*` and a declaration after a line with no semicolon; it was held against
  a parser by the reviewer (the same 5,983 declarations, the same one pair).
- **The points' hand gains two words (step WK-A, decision 10046)**: `"sheet"`, a data source typed by hand (New data source, Start empty; its cells are
  then typed and kept as any sheet's), and `"go example <name>"`, a dashboard of the example every browser gets, by its name: the example is given
  to that press's browser as the app fetches it (`sample/brenvo/example.json.gz`), since no check's browser has it unless it serves it itself (step
  NV1). F351's and F355's presses use them (`tools/points.js`).
- **A step mends every block that reads what it changed, on every size (step FX1, decision 5190)**: U7, PT1 and H2 failed on main
  because S19b (a phone's note under the bar), DA3c4b (two page tools) and DA3h (Data and sources in parts) changed what those blocks
  read and only some of the blocks were brought along (PT1's computer half, not its phone half). A step that changes the bar, a page's
  tools or the Help's chapters runs and mends the blocks that read them, the phone's half too, in the same step.

## The core engine's check (plan step OL0, 16 December 2026)
- `node tools/check-core.mjs` reads `templates/core.js` alone with the register, in Node: a row cleaned (unknown fields dropped), every
  description of the register in exactly one row (and a test copy with a capability added and no row, or one named by two rows, fails),
  every rail in the one order with an empty place for what is off, the switches (only what is off is kept; on everywhere by default),
  the one question `allowed`, Admin Control's filters, and a capability "added tomorrow" as one entry whose row, place and switches are
  there. It also holds the code to the rule: the rail's rule of values holds no list of chips, the editing screen's rules ask the table
  and none tests a surface, what is kept asks what a thing is, the page carries the rules before the company's settings are read, and
  Admin Control names no capability of its own. `tests/test_core.py` runs it and holds the build's cleaner (`engine/company.py` `admin`)
  equal to the page's (`PORTAL.core.clean`). The walkthrough's block is "The core engine's one table and Settings > Admin Control".

## The one pane's checks (plan step OL1)
- `tools/check-cards.mjs` reads `widgets/cards.js` alone (and `templates/core.js` with the register for the last three checks): one
  table keyed by kind, no table of a dashboard's and none of a slide's; a chart's row on a slide and on a dashboard differ only by
  Arrange and by what the core engine allows today; every card that is a capability names a row that stands in the core table; a
  switch turned off takes its card out there and not on the other surface. `tests/test_cards.py` holds that `P.cards.of(` stands
  three times on the editing screen, all in `paneSecs`, that twelve old builders are deleted, and that `chartCard` is one function
  asked twice. The walkthrough block "One right-pane builder, every capability in the right pane" walks the owner's case (the big
  figure of a dashboard made from a file), the same cards on a slide, and the switches.

## OL1b's checks (plan step OL1b; observation 258)
- The owner: "Do not make any assumptions. Highlight risks, highlight challenges, and bring it to notice." A step that adds a value a
  thing keeps checks, in the same step, what that value becomes in every file the app writes and in every language, and says first
  what it did not check. The walkthrough block "What the one pane's new values become outside the app" reads the presentation file
  (through `check-deckfile`'s own checker), the PDF report's page, the page's downloaded file opened as a page (the tile's colour, and
  the figure against the app's own), and compares every label of the pane in Spanish with English. `tools/check-cards.mjs` holds that
  the look's cleaner keeps `acc`, `oth`, `oa` only as colours and a strength, and that the viewer's pattern refuses anything else;
  `tools/check-store.mjs` that the company's settings keep none of it.

## OL2's checks
- `node tools/check-history.mjs` (run by `tests/test_history.py`): the one rule of Undo (a line of steps, a burst, the limit, marks,
  lazy states), and that the editing screen, the dashboard's engine and the shell each make their line by it and keep no stack.
- `tools/check-cards.mjs`: `PORTAL.cards` keeps no cleaner, reader or writer of a look and no colour names; the look's tests run on
  the canvas's `fmt`, `lookRead` and `lookWrite`; every colour name of both sets is a colour of a look and of the palette.
  `tools/check-canvas.mjs`: a chart's colours converted into its look. `tools/check-inserts.mjs`, `tools/check-core.mjs`,
  `tools/check-help.mjs` (the entry `dash-words`), `tests/test_cards.py`, `tests/test_frame.py`, `tests/test_canvas.py`.
- The walkthrough block "Words and pictures as one; one Copy the look; one Undo"; the older blocks of U2, U3, U3b, N15e, D5, U15f,
  D6, LD1, OL0 and RL1 read a dashboard's rail with Picture and a text tile as the one text.

## OL-2p's checks
- The block "OL-2p: slide editing made fast" of `tools/check-served.js` (a slide in light and in dark and French, a dashboard, a
  phone): every thing's element is marked, then after each change and each Undo it counts the things made again and holds the stage
  and its handles against a whole redraw (`redraw()` of the editing screen): a nudge, a size, a look, a text typed, a cell typed, a
  group nudged (the part), a group taken apart, the order changed, a thing added, a thing with a note under it (the whole), a text
  and a table that shrink their words to fit; a key in a text or a cell makes nothing again; the strip's small copy follows with
  the save; the Table panel kept; on a dashboard a tile's words, look, size, a cell and a chart added, each taken back.
- `tools/check-history.mjs` 6: pictures share text, `changed` names what differs, fifty steps of a slide with a picture hold the
  picture's text once, and neither the editing screen nor a dashboard keeps a document whole in a step.
- Timing: `node tools/perf/slide.js laptop 10`, `slow 10`, `laptop 40` (the rows of `docs/briefs/OL-2p-build.md`, section 9).

## OL-SD's checks
- **The walkthrough's empty dashboard**: every browser of the walk holds "Empty one" (`page-zzempty01`), an ordinary dashboard with no
  file, where it held a dashboard of sent tiles; its record is written into the browser's store before the app reads it (the head's
  second init script: every dashboard of the walk's own listed with no file, an id that starts "zz"); `newContext({ nosent: true })`
  for a browser without it. U18's block is removed. `tools/check-register.mjs` (`collect`, `saveas` on both), `tools/check-help.mjs`
  (four entries), `tests/test_gallery.py` (no template of the build's own, the cleaners alike), the walkthrough blocks of step OL-SD.

## OL-4's checks (plan step OL6; decision 2580)
- **The walk feeds a file through the one Bring in window.** Since every place opens `PORTAL.bringin`, no block clicks a button and
  meets the device's picker, or feeds a place's own hidden input. Two helpers at the head of `tools/check-served.js`:
  `biChooser(page)` stands where `page.waitForEvent("filechooser")` stood in a `Promise.all` with the place's click (the click opens
  the window; the helper presses its "Upload a file" drop place and gives the chooser back); `biFeed(page, "#<the old input's id>",
  files)` stands where `page.setInputFiles` fed a place's input: it presses the place's own button unless the window is open
  (`BI_OPENERS`, else the row's `-upload` or `-replace`) and feeds `#bi-file`. `tools/check-start.js` does the same by hand.
- **`tools/check-bringin.mjs`** (run by `tests/test_bringin.py`) reads `templates/bringin.js` alone with the core engine's table: what
  a make accepts, which make a file is, which ways stand on a surface (a way off on slides stays on dashboards), a folder's newest
  fitting file; and it reads every `.js` and `.html` of `templates/`: a file input, a folder chooser or a file chooser anywhere but
  `bringin.js` fails it, as does a place of its list that no longer opens the window. The guard of step OL-6 can stand on it.
- **The walkthrough block** "One Bring in window for slides and dashboards" (just before the walk's end): the home's two entrances, a
  slide, a dashboard, a block and Templates; a file, a folder and a drive (stood in for) each making slides and a dashboard; the three
  switches of Admin Control; dark, French, a phone. The blocks of U12, U13, DS1 and U17 read the window in the place of the deleted ones.

## OL-3h's checks (the Help's entries for step OL-3; decisions 2560 to 2569)
- **The guard reads a built step in both of the plan's forms.** OL-3 was written in `docs/plan-editor.md` as a heading
  (`### OL-3, first part (…). Status: built (…)`), and the guard of `tools/check-help.mjs` (part 6) read only the bold form
  (`**X. …**` with `- **Status: built` on the next line), so OL-3 had no line in `tests/help_steps.json` and no failure said so. The
  guard now reads both forms (`builtIn`): the bold line, its name allowed a hyphen, and a heading `### X … Status: built` on one
  line; a name is written as `tests/help_steps.json` has it, the hyphen taken out (OL-3 is OL3, OL-2p is OL2p). A test copy of a plan
  holds that both forms are found and that a planned step is not. Reading both forms found three more built steps with no line: OL3
  (true), BG1a and BG1 (each with its reason: nothing new a user does).
- **The entries**: a capability that works on a slide and on a dashboard is written once, in its home chapter, `listed` in the other
  and given the other place's own steps (`alt`) where the clicks differ (HW3); one that works on a dashboard alone is a Dashboards
  entry. `tools/check-help.mjs` part 9 holds where each works (a spotlight step, a motion by the pointer or time, a recipe, In words
  and a shape on both; an icon tile and a line between tiles a dashboard's; a slider a slide's).
- **The walkthrough block** "The Help's entries for what step OL-3 brought to a dashboard" (just before the walk's end): the two new
  parts of Dashboards and what they list; each of the eight entries opened from Dashboards, read for a dashboard, its film played to
  its end on the dashboard's drawing; Try it on "Empty one"; French on the dark face; a phone.

## CT1c's checks
- `node tools/check-dmove.mjs`, its part 9: what a tile may follow from a controller (`fol`), what it keeps (`clean` with `ctls`), the
  tiles that follow (`followers`), what each shows now by the motion engine's own `state` (`follow`) and a chart's description worn
  by its own `wear` (`worn`); that the motion engine takes a tile's id only when asked for a tile. The walkthrough block "A
  dashboard's tile follows a controller by itself" (a chart by its month, a Stepper's how many on a chart and a block, a filter of
  the page on top, the cockpit beside it, a tile with a filter of its own, a controller removed, Admin Control, French, dark on a
  phone). SG1's block of a dashboard's Steps window was out of date since OL-3 (six entrances, no spotlight card, nineteen cards):
  it reads the slide's own twenty-two.

## The core engine's guard (plan step OL7, step OL-6, 18 December 2026)
The owner (observation 250): **"Yes, add the guard"**: a check that fails when a second implementation appears (a second card table,
pane builder, Undo, a way of bringing data in, a capability drawn two ways). And (observation 274): "When a capability is developed
in the future, always make it available for all capabilities. We may not use it, but it should be one core. That way, we do not
duplicate multiple logics for the same purpose."
- **Where it is**: `tests/test_core_engine.py` reads the page code as text (every script and page of `templates/` but the languages'
  words, and the register), so each rule is a function of that text; what must be run is run by `tools/check-core.mjs`, part 7
  ("the guard, run"). It is one of the unit tests and has a step of its own in `.github/workflows/checks.yml`. It needs no browser
  and no walkthrough block.
- **(a) The table and the code agree**: a row the code asks by name (`coreOn("…")`, `coreOk("…")`, `.allowed("…"`, the core
  engine's `row`, `state`, `built`, `can`, `off`) is a row of the table; a row is asked on each surface where it is `on` (by one
  of those, by its tool on the rail, by its card or its tile in the card table, by a way of the Bring in window): a row nobody
  asks there is a switch that does nothing. Run: every description of the register in exactly one row (since OL-0); every card
  with a switch, every kind of tile and every way of bringing in names a row.
- **(b) No second single point**: a component (`PORTAL.<name>`) made in two files; a table of cards by kind or a list of four or
  more of the pane's own cards outside `templates/views/lib/widgets/cards.js`; `cards.of` read outside `templates/editor/pane.js`; a
  `panel.build` of `templates/editor/` whose sections are not `paneSecs(…)` or one of the four shown with nothing chosen
  (`SECTIONS`); a stack of Undo (a name holding "undo" or "redo" set to an empty list, or pushed, popped, shifted or spliced) outside
  `templates/history.js`, or a line made by `PORTAL.history.make()` in a file that is none of the three documents' (`LINES`); a
  file input, a folder chooser or a file chooser outside `templates/bringin.js`.
- **(c) A surface decides no capability**: in a function that asks the table, no `!E.dash`, `E.dash ? false :`, `if (E.dash)
  return false;`, `E.dash ||` or a comparison of `E.dash` (the surface may be named to say which is asked, or to reach what is in
  hand there). Run: with everything allowed, a kind's cards on a dashboard are its cards on a slide but what the table marks as a
  canvas's. One rule for a chart's own filter with the page's filters (step OF1, #333, which closed the difference the guard
  named while it stood open, and its allow-list entry with it): the mark of a month a controller lays on top (`_top`) is set in
  `templates/motion.js` (`wear`) and `widgets/reading.js` (a pinned chart) alone and read in `widgets/lines.js` (`apart`, `own`)
  and `widgets/reading.js` alone (`TOP_SAYS`, `TOP_READS`).
- **(d) No kind drawn by two code paths**: each function of `ONCE` (`paneSecs`, `lookSecs`, `thingTile`, `boxStyle`, `lookRead`,
  `lookWrite`, `kpi0`, `coreOn`, `coreOk`) defined once, in its file; a table of drawers by kind (`var DRAW… = {`) in
  `templates/blocks.js` alone; three or more chart forms told apart (`form === "…"`, `<form>: function`) only in the chart's homes
  (`CHART_HOMES`: the engine and its host, the canvas, the living blocks, the Templates screen's words and sketches); `kpiHost.block`
  or a board's `draw:` only in the host (and, until step CL8, the four Ops KPI files).
- **(e) Built once, for every surface**: a tool of the rail is held by a slide's rail and a dashboard's (`at`).
- **(f) Every row a working switch on both surfaces** (observation 275): no state but `on`; run: on by default, off there once
  switched off, the other surface untouched, on again once switched on.
- **The allow-list is one file, `tests/core_engine_allowed.json`**, each entry with its reason and by whose word; the names of its
  entries are held in the test (`ALLOWED`), so an entry added to the file alone fails, and an entry that excuses nothing any more
  fails until it is deleted. Its entries: `templates/viewer.js`, the downloaded file's own viewer (observation 271, "Keep the
  separate viewer"); the Dashboard state `none` of the rows `logo` and `sections` (observation 321, "Keep them on slides only"); the
  four Ops KPI blocks with the standard-tile mechanism they use (observation 322, "They are just another example. Forget it, ignore
  them.": the blocks left the code with step CL8, so this entry excuses nothing any more and is deleted); nothing else. An entry is added on the owner's word alone, never to make a step pass.
- **What the guard found on main was mended in this step, not excused** (the coordinator, 18 December 2026: "unification finished,
  not excused"). (1) The row `dashname`, "Rename a dashboard" (RN1), had no Slides switch: it is **"Rename by a double click"**, a
  working switch on both surfaces; a presentation's name at the strip's head asks the same row as a dashboard's title
  (`stripHeadCan`, `templates/editor/screen.js`; observation 302: "slides and dashboards"); the register describes it for a
  presentation too (`deck:rename`). (2) Four stacks of Undo stood outside `PORTAL.history`: the Leadership page
  and a hand-kept page edited in place (both left the code with step CL8), the home's band and Arrange
  Home Page (`templates/views/home.js`). Each is a line made by `PORTAL.history.make()` now; their keys and buttons are as they
  were; a line keeps fifty steps. The guard's `LINES` names the files that make a line.
- **The walkthrough block** "OL-6: Rename by a double click is a switch of Admin Control on slides too" (just before the walk's
  end): on by default and a presentation renamed; Admin Control's row with its two switches; switched off for slides, a double
  click renames nothing; French.
- **The proof stays in the test**: the class `Planted` shows each rule a second implementation planted in a copy of the code held
  in memory, and each must be found; a step that makes a new single point writes it into the guard's lists and adds its planted case.
- **What it cannot see** (said so that nobody trusts it further than it reaches): it reads names and shapes, not meaning. A second
  implementation under new names that uses none of these shapes (a drawing of a kind inside a large function, a rule that never
  asks the table) is not found; the audit of one logic (`docs/briefs/audit-one-logic.md`), run again by the coordinator, is what finds those.

- **The guard's limits taught (step AF-H, 18 December 2026; the audit AU2, finding F11, "Why the guard did not see this")**: the
  guard read one test of the surface, `E.dash`, and only in a function that asked the table itself. It now reads:
  - **(c) every test of the surface** (`SURFACE_TESTS`): `E.dt`, `q.tile`, `sgDash()`, `tbPlace()`, `lkTiles()`, `where === "dash"`,
    as denies (`!x`, `!(x)`, `x ? false :`, `if (x) return false;`); a double `!!x` reads what a thing is and `q.tile || …` lets a tile
    in beside a slide's own thing, so neither is a deny. In every function that asks the table, and in every **capability's rule by
    its name** (`…Can`, `…On`, `…Ok`, `…able`, `…Fits`) whether it asks the table itself, one call away or not at all.
  - **(c) the mode read as the surface**: `E.mode === "slide"` is true on a dashboard too (the editing screen opens a dashboard with
    mode "slide"), so `E.mode === "slide" ? "slides" : …` is found unless the same function told `E.dash` or `E.dt` apart before it
    (`MODE_AS_SURFACE`); the screen's own answer is `barKind()`.
  - **(b) a card made by two makers**: a card (`{ id: "…", title: … }`) a dashboard's own maker (`templates/editor/dash*.js`) makes
    under the id of a card made elsewhere on the editing screen.
  - **(b) a second allowance under another name**: a row of the table compared in one expression with "slides" or "dashboards"
    outside `templates/core.js`.
  - **(e) a theme's rail against the canvas**: a tool held on a theme's rail (`at` holds "theme") whose kind the canvas's one rule of
    where a kind stands (`templates/canvas/model.js`, `where`) keeps off a theme's cover, main and closing.
  - **(a) `coreOk`'s surface**: the surfaces the engine's `coreOk` asks are read from its one definition (since step AF-A it asks the
    surface it draws for); one surface alone is found.
  - **(f) a switch that starts off** (`offAt`, step AF-E1) names only a surface of the two where its row is `on`; run
    (`tools/check-core.mjs` part 7): a chart's head read with no core engine starts as its row says.
  What it found on main and what was decided: five differences by nature or by a step's decision, each an entry of the allow-list
  with its reason, put to the owner through the coordinator (the rule above: an entry stands on the owner's word): `slide-filters`
  (a slide's filter chips, Drives and page filters bar choose which pages they filter; a dashboard's filter the dashboard: AF-G2
  3240 to 3245, OL-3c), `colour-kept` (a step's colour kept by the theme's name on a slide and by its value on a dashboard: AF-G),
  `tile-cards` (a tile's Size and position, a standard KPI's Chart card, a table tile's frame: AF-E1, OL-5), `theme-rail` (Table,
  Chart and Steps held on a theme's rail to say where they stand: S13a), `chead-alone` (a chart's head with no core engine starts as
  its row: AF-E1). Connectors between tiles (AU2 row 15, finding F12) are kept apart by nature and need no entry: the guard finds
  nothing there.
## LB-C's checks (plan steps L10 and L11)
- `tools/check-blocks.mjs` holds the thirteen's rules (the forecast's least-squares line and widening range, the spotlight's outlier, the four corners' medians, the countdown's days counted by arithmetic, what each says it cannot draw); `tools/check-register.mjs` (50 living blocks), `tools/check-inserts.mjs` (50 kinds), `tools/check-help.mjs` (thirteen entries, steps L10 and L11 in `tests/help_steps.json`); the walkthrough block "More living blocks, waves 4 and 5: time and rhythm, places and connections" places the thirteen on a slide and on a dashboard with no script error; the older living-blocks blocks count fifty.

## LB-D's checks (plan steps L12 and L21; step LB-D)
- `tools/check-blocks.mjs` holds the eleven's rules (the sentence's frames in a language, a target hit against the month before, a record, the few that reach 80%, the board's thresholds by rank and against a target, stars out of five, a rate a day by the month's days counted by arithmetic, one in so many, the race's order, days of stock, what each says it cannot draw); `tools/check-register.mjs` (61 living blocks), `tools/check-inserts.mjs` (61 kinds), `tools/check-help.mjs` (eleven entries, steps L12 and L21 in `tests/help_steps.json`); the walkthrough block "More living blocks, wave 6 and the fifth batch: moments and words, rates and counts" places the eleven on a slide and on a dashboard with no script error and presents a dashboard: Play this dashboard, Read it to me and the looks' row on the show's bar.

## LB-E's checks (plan step L14)
- `tools/check-blocks.mjs` holds the thirteen's rules (the two largest set against each other, the gap in the first month and the latest, a round a month, ranges from the lowest month to the highest, the iceberg's share, the photo finish's margin, medals to each month's top three, the slice highlighted or the largest, pieces, bricks and people dealt by the shares, circles by area, a ring a month); `tools/check-register.mjs` 74 living blocks; `tools/check-inserts.mjs` 74 kinds; `tools/check-help.mjs` thirteen entries; the walkthrough block "L14: more living blocks, the second batch, wave 1" places the thirteen on a slide and as tiles on a dashboard, each in its family, with no script error; the older living-blocks blocks count seventy-four, and the greyed list of a file with no months gains a gap, ranges, tree rings (two months) and a medal table (months).

## LB-F's checks (plan steps L13 and L15)
- `tools/check-blocks.mjs` holds the fifteen's rules (a calendar's cells and rows, hours read from names, beads dealt or a bead a unit, ridges' peaks, arcs between placed places, a wheel's ties, a web that settles the same way each time, sets and their overlaps, spans, a globe's front and back, places filled by month, days since a month past its threshold or a date, cohorts by each member's first month, what each says it cannot draw, the chooser's reasons); `tools/check-register.mjs` 89 living blocks; `tools/check-inserts.mjs` 89 kinds; `tools/check-help.mjs` fifteen entries (steps L13 and L15 in `tests/help_steps.json`); the walkthrough block "L13 and L15: more living blocks" places the fifteen on a slide (those the dashboard's figures feed draw with nothing missing, a clock of the day and circles that overlap say what they need) and as tiles on a dashboard, each in its family, with no script error; the older living-blocks blocks count eighty-nine, and the greyed list of a file with no months gains a calendar, ridges, a film strip, a plan, the cohorts (two months), days since and a map that fills (months).


## LB-G's checks (plan steps L16 and L17)
- `tools/check-blocks.mjs` holds the eighteen's rules (the lever through the dashboard's what-if and its kept per cent, the zoom's part, bars to columns to a ring, a story's steps from its notes, a checklist's goal, cards dealt, what is left of a scope, statuses read from names, a relay's legs, seats, a hundred dealt, the budget's "runs out", the crossing, the growth a month, pace's sentence, what a bucket keeps, the basket's order, reviews and their stars, what each says it cannot draw, the chooser's reasons); `tools/check-register.mjs` 107 living blocks; `tools/check-inserts.mjs` 107 kinds; `tools/check-help.mjs` eighteen entries (steps L16 and L17 in `tests/help_steps.json`); the walkthrough block "L16 and L17: more living blocks" places the eighteen on a slide (sixteen drawn from the dashboard's figures with nothing missing, a board and a wall of reviews say what they need) and as tiles on a dashboard, in their two families, with no script error; the older living-blocks blocks count a hundred and seven, and the greyed list of a file with no months gains a burn-down, the break-even, a snowball, a leaky bucket (two months), a budget that drains and pace (months).
## LB-H's checks (plan steps L18, L19 and L20)
- `tools/check-blocks.mjs` holds the twenty-seven's rules (each drawn at every moment, read as plain figures, what the figures lack said in one line, the weather, the signal, the tally, the laps, the streak, the shares, the swarm, a presentation file's twin, the gallery's reasons) and the five offered in their families; `tools/check-register.mjs` counts 116 living blocks, `tools/check-inserts.mjs` the 116 kinds, `tools/check-help.mjs` the twenty-seven entries in order.
- The walkthrough block "L18, L19 and L20: the last living blocks" places the twenty-seven on a slide (each playing and standing finished, nothing said missing) and as tiles from a dashboard's Blocks chip (a hundred and sixteen in the gallery, each in its family, the offers beside them); no script error. The older living-blocks blocks count a hundred and sixteen, and the seven that need two months are greyed for figures without months.

## PF1's checks: the budgets on counts (the deep review's D7)
- **Budgets on counts, held by the unit tests (plan step PF1; the deep review's D7: "Times are noisy; counts are not"; decision 3645)**: `node tools/perf/budget.js` serves the built page itself, opens a slide of ten things in a presentation of thirty, and counts what each action runs (the browser's own precise coverage by function name; the engines' ledgers' `asked` and `made`): an arrow key on a shape, its Undo, a living block added, the block nudged, its Undo. Each count stands under its ceiling in `tools/perf/budgets.json` (a nudge draws one thing and never the whole stage, runs `cube` not at all; a chosen block's change asks the engine for no new answer, `cube` 0; adding a block runs `cube` a few dozen times, not 1,483). Beside them the ledger's exactness: every living block kind's figures and marks, several questions of the block's page, with a click in the view and without, with the ledger on and off, equal by `Object.is`. `tests/test_budgets.py` runs it where Node, Playwright and its browser are present and says it skipped otherwise; `tests/test_ledger.py` runs `tools/check-ledger.mjs` (the pure rules) everywhere.
- **Exact decimals (plan step PF9; the owner's "Exactly right")**: `node tools/check-exact.mjs` reads `templates/exact.js` and `templates/views/lib/widgets/columns.js` alone in Node: a sum of decimals of at most four places is the exact decimal (against BigInt sums) in five orders, binary adding moves it, a figure of more places is added as before and counted, whole units go half away from zero, the columns as whole ten-thousandths equal the rule line by line; `--json <file>` writes a fixed list for `tests/test_exact.py`, which holds `engine/exact.py` against exact fractions and against the page's rule, and the home's figures against the exact sums. `node tools/perf/exact-list.js [all|quick]` asks every tile of the walk's own dashboard (Chargeback, Projects and People until step CL8) under no filter and each filter with `PORTAL.exact.on` false and true: two that differ by a cent fail it, a whole-unit figure that changed is listed (no filter) or counted. `tools/perf/columns-check.js` compares the line-by-line exact sums with the columns' (`Object.is`) and fails where an addition was not exact; `tools/perf/budgets.json` holds `plain` 0 on the dashboard's and a block's steps.
- **A ceiling is lowered by the step that makes the work smaller, raised only by the step that needs it, said in its build document**; times stay the session's end's (`tools/perf/run.js`, `calls.js`, `slide.js`). The walkthrough block "A living block on a slide answers at once".
- **The minute is held while the budgets are counted** (step CH1, point F564, decision 10117; `tools/perf/budget.js`): the trail of changes writes one line a minute, so where the clock's minute turned during a
  step a second line was written and read, and a table added or a thing moved by a key read 3 KB for 2 by chance. The times written down as now stand in one minute for the whole run, each a little later than the
  one before; what runs by the clock runs on. No ceiling moved. A check that counts what a change writes holds what the clock alone adds, never raises its ceiling for it.

## PF2's checks
- **The budgets gain counts (plan step PF2; the deep review's D7: "one arrow key on a slide draws one thing, makes under 10 KB of text, reads 0 KB from storage, writes one slide"; decision 4102)**: `tools/perf/budget.js` also counts the text made (`strKB`) and what is read back from the browser's storage (`readKB`) by `slidekit.js`'s counters, and holds `drawOver` (the layer over the slide laid whole) and `paneFrame` (a pane built) by name; the step `slide.pickBack` is a thing chosen again after another: no pane built. The ceilings stand where this step left them (a nudge: 40 KB of text, of which the save's whole presentation is 12 here, and 1 KB read); "under 10 KB" and "writes one slide" wait for PF3's second part.
- **The measuring script gains steps (decision 4103)**: `tools/perf/calls.js` measures a word typed in a text and its end, a thing chosen again after another, on a dashboard's editing screen a tile dragged by its body, its Undo and the tile chosen again, and by its own word `editblock` a living block added to a dashboard and taken back (tens of seconds today: the dashboards' engine, PF4).
- **The block "A slide's change touches one thing"** (`tools/check-served.js`): the layer over the slide after a nudge, a sizing and Undo (the same elements, the same as a whole laying), a pane put back against a pane built anew, no reading of the presentation during a change and its save, another writer's text read at the next asking.
- **PF2b's checks (plan step PF2b; decisions 4301, 4307)**: every browser of the walk asks `PORTAL.panel.whole()` in the very task a pane is built (a watcher of the page's changes), so a block that reaches a row inside a folded card waits for the card, never for a timer; `newContext({ late: true })` gives a browser as a reader has it. `tools/perf/budget.js` gains the steps `slide.pickFirst` (a thing chosen for the first time: `paneFrame` 1), `slide.addTable` and `slide.remove` (the keyed stage: `drawStage` 0), taken before a living block stands on the slide (a block's page filters draw the whole slide at a change: PF1's ceilings); PF2's ceilings lowered. `tools/perf/calls.js` gains the step `chart` (a chart on a slide: another thing nudged beside it, the chart chosen, nudged, Undo). The block "A slide's change touches one thing" holds a chart nudged and its Undo, a table added at the end and a thing removed and their Undo against a whole redraw (the chart beside the very element), and a pane's cards built when opened against the pane built whole (the label column, the heads' words, every row).

## PF4's checks
- **Every sum the same, new and old (plan step PF4; the deep review's part 4.5: "every tile of the three pages under no filter, each single member, each month and each run of months ... with `Object.is`")**: `node tools/perf/columns-check.js all` serves the built page itself and asks every tile of the walk's own dashboard (Chargeback, Projects and People until step CL8) for its sums the new way (columns, the book) and the old way (line by line, nothing kept), under no filter, each member of each grouping alone, each month and each run of months, with nothing kept apart and with the largest 10 and 5 kept apart, then a second time (the kept answer); every key, its order and every number compared by `Object.is`; then a second visit, whose answers read back from the browser's database are compared too. `tests/test_columns.py` runs it with every tenth member (`quick`) and fails when no sum ran down the columns.
- **The budgets gain a dashboard**: `tools/perf/budget.js` opens the walk's own dashboard (Chargeback until step CL8), clicks a mark and again, and on its editing screen adds a living block and takes it back (`dash.open`, `dash.filter`, `dash.unfilter`, `dash.addBlock`, `dash.blockUndo`), counting `cube0` (passes over the lines), `sums` (sums worked out) and every call; `tools/perf/calls.js` gains `dashboard.revisit` (the app loaded again, the home, then the dashboard).

## PF7's and PF8's checks
- **The budgets of nothing left behind and nothing moving unseen (plan steps PF7 and PF8; the deep review's D7: "the home at rest asks for no frame; a return to the home parses nothing; an editing screen opened and shut twenty times leaves nothing"; decision 4355)**: `node tools/perf/still.js` serves the built page itself and counts a dashboard at rest (frames and timers in three seconds: none), a return to the home from a dashboard (drawn again or not, the data parsed), a slide's editing screen, a dashboard's editing screen and the Steps window each opened and shut (three rounds, then six, the garbage collected: the elements, listeners and timers left a round) and the stylesheet text copied into roots after the home and two dashboards (and the sheets parsed for them); `tests/test_budgets.py` runs it with its ceilings in `tools/perf/budgets.json` (`still.*`, `leak.*`, `style.views`) where a browser is present.
- **A holder is found before it is let go (decision 4340)**: `node tools/perf/holders.js <gesture> [rounds]` does a gesture a few times, takes a heap snapshot and writes the shortest paths from the heap's roots to the elements left off the page. **A measuring script lets go of what it found (decision 4347)**: Playwright's `waitForSelector` hands back a handle that keeps the element, and everything it reaches, alive until it is disposed; every script of `tools/perf/` disposes it (`(await pg.waitForSelector(s)).dispose()`), so a leak counted is the app's own.

## PF5's checks
- **Drawn late or kept reads as drawn at once (plan step PF5; the deep review's D3: "a check compares every tile's written words and downloaded figures drawn at once and drawn late (`asRead()`)")**: `node tools/perf/late-check.js [quick]` serves the built page itself and opens the walk's own dashboard (Chargeback, Projects and People until step CL8) on a laptop and at phone width with every tile drawn at once (`PORTAL.lateTiles = false`) and drawn late, and compares each tile's id, classes (the notices' and the choosing's aside) and written words, and what the page hands a reader (`assist.read()`: each tile's downloaded figures and what it shows), read once every tile is drawn and read at once after opening; then on its editing screen a chart chosen, its form and width changed, Undo twice and Redo, each step's tiles drawn again against kept. It fails on any difference and when the dashboard leaves no tile for later. `quick` (the same run since step CL8: the one dashboard at both widths and the editing screen) is run by `tests/test_budgets.py`.
- **The budgets gain the editing screen's changes**: `tools/perf/budget.js` chooses the dashboard's chart of columns on its editing screen, changes its form, its width and takes it back (`dash.editForm`, `dash.editWidth`, `dash.editUndo`): `tileDraw` 1 and `kpi0` 1 (9 before). `dash.open`'s ceilings were raised with their reason (`budgets.json`): its tiles below the fold, left by the slides' steps that drew it out of sight, are drawn when it opens.

## PF11's checks
- **Every budget measures again after the shrinker (plan step PF11; PF5's build document, risk 1: "since PF10 every budget counted by a function's name reads 0, on `main` too")**: a count of work by name is counted by the engine itself, `PORTAL.ledger.did(name)` (`templates/views/lib/widgets/ledger.js`, its counts in `PORTAL.ledger.done`), in `drawPart`, `drawStage`, `drawOver` (`editor/drawing.js`), `redrawOne` (`editor/gestures.js`), `paneFrame` (`editor/panel.js`), `cube`, `cube0` (`widgets/lines.js`) and `figs0` (`widgets/reading.js`); `tools/perf/budget.js` reads those counts, never the browser's coverage by a function's name (which the shrinker, `engine/build/shrink.py`, shortens), refuses a ceiling on a count it does not know (`KNOWN`), and fails a step whose known work (`works` in `tools/perf/budgets.json`) reads 0, so a budget can never again pass without measuring. A new count by name is a `did` in its engine, a word of `KNOWN` and, where a step does that work, a line of `works`; `tests/test_budgets.py` holds it. Nothing on screen reads them.

## PF12's checks
- **A click at the top and a block's own measures read as before (plan step PF12)**: `tools/perf/late-check.js` holds a month's column at the top clicked, the tiles below the fold drawn late at their height, against every tile at once; `tools/perf/joined-check.js` (run `quick` by `tests/test_budgets.py`) a file's dashboard with the book and the lists on and off; `tools/check-ledger.mjs` part 5 the lines that stand twice; the budgets gain `tileNow`, `dash.filterTop`, `dash.unfilterTop`, `file.filter`, `file.unfilter`, `file.refilter`, and `dash.open`'s `strKB`.


## SP1's checks (observation 476, step 1)
- **Only what shows is drawn, as counts (step SP1)**: the walk's block "SP1: only what shows is drawn" (on the test company's page and, named in `tools/walk-app.json`, on the app's page) makes a dashboard from a file of 720 rows with three tabs and 23 tiles of its own, four of them figures under their targets, and holds, by counts read from the page it walks: the one drawer draws the tiles of the tab that shows alone (`kpiDraw` 11 of 23), those below the fold wait and fill in; nothing says beside those four that they are under their targets and no tile that is not drawn is read for it (step CL7: the line, the marks and the alerts' readings left the code); a tab clicked draws only its tiles near the screen in the click's own task (the engine's `drawn()` read in the task after the click); every tab clicked draws its own tiles and no other; at the next visit nothing of a last reading is shown; with a strip and a connector the tiles below the fold still wait, the two joined tiles stand at once, a step taken draws every tile first; the remarkable's steps are found again once (`remStage`), stand at the next visit with nothing read (`remSame`), and are found again when a tile changed. It fails on the code before the step. `node tools/perf/large.js [height] [dashboard] [middle dashboard]` measures a large dashboard of the example by hand (the page frozen by the browser's long tasks, the passes over the rows, the tiles drawn in all and in the click's task): seconds of the machine and counts, never run by the unit tests; a step of the series that makes the work smaller measures before and after with it.

## SC-load's checks (step SC-load, observation 340)
- **The load test runs on a copy, never the live app** (the scale review, `docs/history/scale-review.md` section 4: "Against a copy, never the live host"; observation 340: "Once at the end"). One runner, `node tools/load/run.mjs <scenario|all>`, holds the six scenarios of section 4. With `--dry` every call goes to the stand-in host of `tools/load/standin.mjs` in the same process: the store's and the assistant's own `onRequest` (`functions/api/`), the objects' rules (`objects/rules.js`), a stand-in key-value store that holds the host's published limit of one write a second to one key and takes a little time on each read and write (so the one key's read-then-write race shows as lost saves), a stand-in sign-in that signs tokens for test addresses and groups, a stand-in provider; every other address the functions ask for is refused, and the run fails a mark if one was asked. `--quick` scales every count and duration down (the unit test's run); `--objects` binds the per-object store. Without `--dry` the copy's address is given with `--copy` and `tools/load/guard.mjs` refuses, in words and before anything is sent, the live app's address: the company's settings `address` (`portal.config.json`), the report's `link` (`report.json`) and every name the main company has at the host as `python3 -m engine host` makes them (project, store, objects, files, sign-in, and any preview address under them), all read from those files, never typed in a script. Service tokens for the copy's sign-in are read only from the environment variables `LOAD_CLIENT_ID` and `LOAD_CLIENT_SECRET`, never a flag, never printed; a run prints counts, times and marks, never an address, a token or a figure. Scenario 5 at a copy refuses in words until the copy's assistant can be pointed at a stand-in (the owner's key is never bound to the copy); the company's budget (SC-ai) is a mark skipped in words. `tests/test_load.py` holds the dry run's counting on the one key and on the objects and the refusal of every live address; the owner's steps, where to run the scripts and what each number means are `docs/load-test.md`.

## WF4's checks (step WF4; the owner's choice relayed by section 17's coordinator, part 8: "Fix known walk failures")
- **A walk block runs alone from a two-space header to the next** (`  // ----`, or a two-space comment after a blank line); a four-space header stands inside a block and cannot start one. **A check that reads what a slide's change kept waits 800 ms or more**: the change is kept 400 ms later, at an idle moment at most 200 ms more (plan step PF3, second part); read sooner, it reads the state before. **A presentation file's own pictures are counted by `ownPics(x)`** (the walk's head): since plan row F11 every slide of a file carries the code to its live version in its foot corner, a picture of the file's slide, not of what the slide holds. **On a phone the bar's pencil is a key of its sheet** (step PHN1): a check presses it by `SL_EDIT`, never `#portal-edit` directly. A check out of date is brought to the step that changed the app and names it (WK1); a fault of the app is fixed in the app.

## CL1's cleanup (step CL1; the owner, 19 December 2026)
- **Nothing kept that nothing reads (decisions 4890 to 4894)**: the owner: "Clean up the kit repository by removing unnecessary documents
  or old unused data. keep it clean. Anything that is not relevant needs to be removed"; chosen: all seven groups and "Delete completely"
  (removed from main, no archive branch; git history left as it is). A merged step's brief, build document, mock-ups and screenshots are
  deleted once nothing reads them: `CLAUDE.md`, `.claude/**` (rules, skills, workflows), `docs/reference/**`, the live instructions of
  `docs/handoff.md`, the code (`engine/`, `templates/`, `functions/`, `objects/`), `tests/`, `tools/`, `.github/`, a check, the build, or
  a step still running or open. A history document, a plan, an observation or a decision page that only names a deleted file gets a note
  that it stands in git history; a test of a capability keeps its file (the chargeback export `tests/messy.py` rewrites). The list of
  what CL1 kept and what reads each: `docs/briefs/CL1-build.md`.
- **Norvelo is never deleted (decision 4896)**: the owner, 19 December 2026 (relayed by section 17's coordinator): "Do not delete Norvelo
  data." Everything of Norvelo, the fictional company, stays: all of `sample/` (the made-up and the fictional data), the branch
  `claude/fictional-data` (a cleanup never touches branches), and every brief or document that names Norvelo or the fictional data, or
  belongs to a step held until after section 19 (FD1, FD1-finish, FD2, FD3, NF1 to NF6, the skill `swap-in-data`, RS5 and RS6, CT1-build,
  OL-0-build, and every other hit of `git grep -il norvelo`).
- **The repository kept clean, always (decision 4895)**: the owner, 19 December 2026 (relayed by section 17's coordinator): "Always keep
  the Git repo clean. Every now and then, remove unused, irrelevant, old data. The Git needs to be as clean as possible." So: a step
  deletes its own scratch pictures and files (screenshots, mock-ups, measurements made only to look at) before its merge, keeping only
  what a rule, a check, a tool or an open step reads; a cleanup step by CL1's keep-rule runs at the end of every section and whenever the
  repository grows; git history is never rewritten without the owner's word. The skill `merge-and-report` carries the first part.

## The test company's page (step NV1, decision 4913)
- **The owner (20 December 2026)**: the built-in sections "Off the app, kept for testing"; the made-up company "Keep as test data only".
  So the app people open (`site/`) lists no built-in page and carries no company's data, and every check of a built-in page walks the
  same app built with every page on the made-up test company: `python3 -m engine build --test` -> `.test/index.html` (one file, in
  `.gitignore`, never served or published). `tools/testpage.js` (`file()`, `dir`, `fresh()`) builds it again whenever anything it is
  made from (`templates/`, `engine/`, `data/`, `themes/`, `assets/`, the test company's settings, `portal.config.json`) is newer, so a
  check never walks old code. `tools/check-served.js` (and `npm run check:browser`, the hand-started job's walk), `tools/check-block.js`,
  `tools/check-headdraw.mjs` and the perf tools (`budget.js`, `columns-check.js`, `exact-list.js`, `joined-check.js`, `late-check.js`,
  `still.js`, `save.js`, `start.js`, `run.js`, `calls.js`, `idle.js`, `moments.js`) open it by default; a file named on their line still
  wins. A Python check that needs the test company's words or pages holds `portal.test_settings()` (a context manager). The app's own
  page keeps its own checks: the split (`tools/check-split.mjs`), the page's budgets (`budgets.json` `page`), the freshness of `site/`,
  `tests/test_portal.py`'s "the app people open carries no company data", and the example (the walk's block "The example every browser
  gets", which serves `example/brenvo.json.gz` itself; every other block's browser is never given the example). A check that serves the app's own folder (`tools/check-split.mjs`, `tools/check-objects.mjs`) marks its browsers as given the
  example (`portal.example`), so its page never opens again under it.

## The app page's own short list (step S19b, decision 5160)
- **The owner (21 December 2026, S19's choice 1)**: "Own short list": the walk blocks that open a built-in page or the test company's
  data are the test page's alone, and the app page (`site/index.html`) and the served preview have their own short list of blocks: the
  example every browser gets (NV1), BX7, the Help, Admin Control, Settings, the home's row and any other block that needs no built-in
  page. `tools/check-served.js` reads the page it walks: a page that lists no page (`PORTAL.company.pages` empty, as the app and the
  preview are since NV1) runs only the blocks named in `tools/walk-app.json` (each by the start of its first line), one after another,
  each alone as `tools/check-block.js` runs one, and exits 1 when one fails; every block not on that list is test-page-only. The test
  page (`.test/index.html`) keeps the whole walk unchanged. A new block that needs no built-in page and passes on `site/index.html`
  is added to the list in its step.
- **Every name of the list begins exactly one block (step CL5f)**: `tests/test_walk.py` reads `tools/walk-app.json` against the walk's
  headers, without a browser; a header reworded changes its name in the list in the same step.

## A check waits for the condition it reads (step HT8s, decision 5230)
- **A check waits for the condition it reads, never a fixed time**: a block that reads the page after something the app does by
  itself (a page delivered or drawn small off screen, a presentation ending, a font loading) waits for that condition with
  `waitForFunction`, and reads in the same call as the wait when the condition can come and go (the call returns what it read), so
  nothing can start between the wait and the read. A fixed `waitForTimeout` stands only for the length of a motion the check itself
  started (a transition played, a press it made). The condition is the one the check means, never a looser one: a wait that runs out
  fails the check with what it found, never skips it. First case: "Both slides move" in the block "Under the pointer (step HT8)"
  waited 3.2 s after opening the page and read the hosts after Escape while the Organization pages' delivery (round step R8, a host
  at `left:-30000px` with `data-export` for a moment, then given back) was still going on, so it failed about one run in two; it now
  waits for the show to stand, and after Escape reads at a moment when the show has ended and no page is laid out off screen.

## After a compaction: read again before anything else (the owner, 20 December 2026)
- **The owner**: "I want you to write instructions globally and for this project: every time a session compact is done, before doing
  anything, session agents will run through these documents and brief the entire history so that they start working with a good
  understanding of the session and the worker sessions." Asked how, with pros and cons: "Rule plus automatic reminder"; asked whether
  the session says where things stand before it carries on: "A few lines each time". And, the same evening: "Four rules of reading
  context document when compact should apply even when I, as a user, manually do compact also." The rule holds after every
  compaction alike, the app's own and the one the owner asks for (`/compact`); the hook's matcher `compact` names both.
  So, for every session of this repository (a coordinator, a worker, a session of any round): after a compaction, before any other
  action, the session reads its round's handoff again (the data build: `docs/handoff-data.md`, "The coordinating session"; every
  other session: `docs/handoff.md` from its top and the running log it names) and the brief it was started with, checks what is true
  now (its branch against `main`, its pull requests; a coordinator: every worker named as running, the scheduled check-ins, the
  notifications that wait), brings the handoff up to date where it is behind (what is true wins over the summary and over the
  documents), and says in a few lines where things stand (a coordinator to the owner; a worker in its own session, nothing sent to
  its coordinator for it), then carries on. The summary of a compaction is a memory aid, never the record.
  The steps stand once, in `.claude/after-compact.md`. The app hands that file to the session by itself after every compaction: the
  `SessionStart` hook of `.claude/settings.json` with the matcher `compact`, whose command prints the file. The instruction file names
  it in its opening lines. A round that moves its handoff or its briefs changes that one file; nothing else repeats the steps.
  Not built: a word to the summary before a compaction of what it must keep (the owner's words, the session ids, the check-ins, the
  decision numbers); the handoff is kept up to date after every step and every answer instead, so a summary that misses something
  loses nothing. Globally, for the owner's other projects, the same rule is a sentence of the owner's own preferences in the app,
  which no session of this repository can write.

## SP2's checks (observation 476, step 2)
- **One draw a change, as counts (step SP2)**: the walk's block "SP2: one draw a change" (on the test company's page and, named in `tools/walk-app.json`, on the app's page) makes three dashboards from files of 600 rows; the second shows a figure, bars and a live figure in words of the first and columns and a living block of the third among eight charts of its own. After a true reload it holds that opening it draws its board once and neither of the others' (`boards()` and `drawn()` of each engine, 0 and 0), that the five tiles alone are drawn again once the others' rows are in (every other tile stands as the very node marked before), that each borrowed figure reads as the dashboard it comes from reads when opened, that the lines of a dashboard made ready without its board have the same print (`stamp`) as when it is opened, that a click on a borrowed mark filters that dashboard with three tiles drawn again and no board, that it opens under that filter with the same figure, that an opening again from the home draws one board and each tile once, that a chart on a card of the home is drawn alone, and that a data source's page puts its rows in order once an opening. Run on main's built page before the step, eight of its twelve checks fail (on the test page nine).
- **By hand**: `node tools/perf/large.js [height]` says beside the tiles the boards an act draws and how many of a dashboard that does not show.

## SP3's checks (observation 476, step 3)
- **The columns' way and answers kept, as counts (step SP3)**: the walk's block "SP3: the columns' way and answers kept" (on the test company's page and, named in `tools/walk-app.json`, on the app's page) makes a dashboard from a file of 600 rows (months, two groupings, two figures, 180 rows standing twice) with four charts. With nothing kept in the browser it holds that every pass over its rows as it opens ran down the columns (`PORTAL.ledger.done.cubeCols` rises as `cube0` does) and that every sum of its tiles, under no filter, under a member and under a month, with nothing kept apart and with the largest kept apart, is the same number down the columns as line by line with the book and the columns off (`Object.is`). The page shut and opened anew in the same profile, it holds that the dashboard opens with no pass over its rows, its answers read from what the browser kept (`sumsBook().counts.kept`) under the same name of its lines, its figures as shown before, and each kept answer equal to the one worked out afresh. Its rows written anew through the store (as a newer file, a row changed or figures typed again write them), it holds that its lines have another name, that the figure is asked again and is the new one, and that the new answers are kept in their turn. As a dashboard opens the bar counts nothing of its data: no triangle, and About this data stands without a count (step CL7). A save that changes no row (a column of one's own added, a join made, a kind changed) writes the head alone, keeps the rows' mark and gives the lines another name; a newer file gives another mark. And a tile's ranked list of ideas (`PORTAL.ledger.done.ideaList`): none worked out as the first tile stands, each a moment later; the tiles with an Ideas icon as the first tile stands are those at the end and those of a visit asked whole (`PORTAL.lateTiles = false`), the markers of a dashboard just made (`PORTAL.ideabox.made`) too; the first icon pressed in that very frame offers its ideas and works out one list. Fourteen checks; on main's built page six of its first nine fail, and with the list asked in the drawing's task the three of the ideas fail.
- **Every figure as before**: `tools/perf/joined-check.js` switches the columns' way off with the book and the lists made once, so a file's dashboard is compared down the columns against line by line (every tile's words and what a reader is handed); `columns-check.js`, `exact-list.js` and `late-check.js` as they were. `tools/check-ledger.mjs` part 7 holds the book's `peek`.
- **The budgets**: `file.filter` holds `called` at 310,000 (a filter on a file's dashboard: 597,118 calls on main, 256,604 with its passes down the columns); no other count moved.
- **By hand**: `node tools/perf/large.js [height]` says of each act how many passes ran down the columns and how many answers were read from what was kept between visits, and ends with the browser opened again (a new page in the same profile: the app's start, How to opened, two of its tabs).

## The walk's own small dashboard (step CL4; observation 461, "Move checks first, then delete")
- **What it is**: one dashboard made from a made-up file ("Walk sales": a month, January to October 2026; Shop, Country, Way, Product, Seller;
  Sales in EUR, Hours, Units; 360 rows) and one presentation of three slides (words, a chart of that dashboard, shapes). The document is
  `tests/walk_dashboard.json`, a workspace document as the example is, written by `node tools/make-walkdash.js`, which makes it as a
  person does (a file brought in, Make a dashboard) and reads the browser's work. No company, no product, no real figure.
- **How a block uses it**: `browser.newContext({ dash: true, ... })` gives it to that browser before its page opens (nothing to click, no
  second opening); `WD.key` is the dashboard's address, `WD.sales`, `WD.hours`, `WD.units` its measures, `WD.shop`, `WD.land`, `WD.way`, `WD.thing`,
  `WD.who` its groupings, `WD.months` its months, `WD.slide`, `WD.chart`, `WD.shapes` its slides. The same `WD` stands in the page. `WD.open(p)`
  opens it and waits until it is drawn, never a fixed time.
- **A new block never opens a built-in page**: those pages left the code with step CL8 (observation 461). An older block is moved with the same number of
  checks and the same words; how, with the traps met: `docs/briefs/CL4-build.md`.

## SP4's checks (observation 476, step 4)
- **The watcher alone (step SP4)**: `node tools/check-endless.mjs`, run by `tests/test_endless.py` (it needs a browser and says so where there is none): on an empty page an endless animation of a stylesheet, of a pseudo-element, of a drawing's part, of a root of its own and one a script began run in view, stand still out of view and with the page put away, and go on where they stood; what has an end and what somebody else paused are left alone; a loop's clock stands still with it. A thing whose own movement takes it out of its frame, over the window's edge or up from below the fold comes back each time, begun by a script or a stylesheet, and stands still once its place is scrolled away. Then every endless animation the stylesheets write is moved alone, a drawing's on a drawing's part: none makes a layout. An animation added later is read by it by itself.
- **On the built page**: the walk's block "SP4: what has no end moves only in view" (on the test company's page and, named in `tools/walk-app.json`, on the app's page): a slide's shape that goes to and fro, dashes that flow and a looping block; a shape that goes to and fro over the slide's edge, and an uploaded slide's motion path from outside the slide that repeats without an end; a dashboard at rest with a connector and a looping block down the page (no frame, no layout), its connector following a moved tile, its downloaded file; a moving icon. It reads the frames the page asks for and the browser's own count of layouts, and waits for what plays once to end first.
- **By hand**: `node tools/perf/large.js [height]` measures a large dashboard at rest twice: right after a tab was clicked (a notice's three pulses still play, 4.8 s) and in the five seconds after.

## SP5's checks (observation 476, step 5)
- **The measured case (step SP5)**: `node tools/perf/large.js hold`, run by `tests/test_budgets.py` (`test_how_to_is_a_measured_case`): the example's How to in the built app, its counts held under the ceilings `big.*` of `tools/perf/budgets.json` with the work each step is known to do (`works`), one JSON line, exit 1 when one is over. The frames and timers are counted by the watcher `still.js` uses (`WATCH`, now in `tools/perf/lib.js`). Run on the builds before SP1, SP2, SP3 and SP4 it goes over each time.
- **On the built page**: the walk's block "SP5: a window open over a dashboard draws no tile again" (on the test company's page and, named in `tools/walk-app.json`, on the app's page), on the walk's own dashboard: the block's windows hold the page still while they stand; a living block added and changed through them, and Undo, leave every other tile the very element it was.

## The points of the round hold themselves (step DN1, decisions 9788 to 9791)
The owner (23 December 2026): "How to ensure agents will complete all of these points without assumptions, without confusion, and done looks good?" And: "it should work like what we want it to work, not just that the UI looks like the feature, but that in the backend it fails." The rule for whoever builds or coordinates is `docs/briefs/dive/done.md`; this is what holds it.
- **One list, `tests/points.json` (9788)**: every point of the deep dive (D data sources, B dashboards, P presentations), of the charts (C, from `docs/briefs/charts-list.md`) and of the pivot (V, from `docs/briefs/PT1.md`), with its state: `open`, `work`, `done`, `agreed` (the owner's own word), `there` (stood before), `out` (taken off on the owner's word, kept in `word`). `good` says what good looks like, in plain words, written by the coordinator before the build and never by the builder; `ends` which of the six ends of `done.md` (a the result, b after Save and a reload, c what draws on it, d what leaves the app, e after Undo, f an untidy or a large file and a wrong input) its press must hold; `left` the reason for each one left out. No number is ever taken out of the list: `last` and the guard's `AT_LEAST` say how many each letter has.
- **A press follows the result to its end (9789)**: `node tools/points.js D2`, `step 1`, `suite` (`--dark`, `--phone`, `--lang fr`, `--pics <folder>`). A point's `press` is a list of lines, pressed by the hand of `tools/habits.js` (`hand`, never a second engine of presses) on a data source, a dashboard, a slide, the home or a downloaded page: a file brought in by the app's own window, Edit, Save, a true reload, a dashboard made of it, a download brought in again or opened by itself. A look, `see acf {...}`, names the ends it holds and compares with an answer worked out beforehand; after a look that is not so the press goes on, so what works in part is told from what does not work. A thing is named as a person names it (`button Save`, `tile Units by shop`, `filter Date`), never by the code's own name where it has words. The picture is made by the run (`.points/`), never committed; the line `shot` says where in the press.
- **The guard, `tests/test_points.py` (9790)**: red when a point has gone or stands in no state, when one is taken off or agreed with no word of the owner, when a `done` or `agreed` one has no `good`, no press, no ends, an end no look holds or one left out with no reason, when its press fails or made no picture; the 124 habits run with it. A planted case proves each rule, and `tests/points-planted.json` the pressing itself: on every kind of page a look that is wrong fails, for the reason it was planted for. A press is written red before the build. An `open` point's press is not run by the suite; the builder runs it by its name.
- **What it costs**: a point that works takes 5 to 15 seconds by itself, six stand side by side; a press that waits for a look that is not so takes two seconds more a look. The unit suite may grow by two minutes, so it presses the habits and the points the step last finished closed (`latest` in the list, named by the coordinator with their state; none named is red); **before each merge `node tools/points.js all` presses every finished one** (since step HF1 every point that has a press: "An error of the page is a red", below), six side by side: 25 points in 86 seconds measured, about 3.4 a point on four processors, so some 85 points in five minutes and the whole list in about a quarter of an hour. Dark, a phone and the languages by the step or before a merge.
- **The score (9791)**: `python3 tools/points-page.py` writes `.points/index.html` from the list and the last run, the pictures beside it, in the house theme, light, dark and on a phone: how many are done, each step, each point with what good looks like, its state, what works and what does not yet, its picture. Not part of the app; the coordinator puts the folder on the owner's link after a merge.

## A rule is given once
- **What happened (24 December 2026)**: step XH1's switch "a word offered while it is typed" was kept as `PORTAL.grid.offers`, the name of the grid's rule of what a
  column's filter offers. The later file wrote over the earlier one, nothing said so, and no filter opened on a list from a file.
- **The check**: `node tools/check-names.mjs [<page>]`, run by `tests/test_core_engine.py` (a browser, about 4 seconds; without one it says so). The checks' page is opened
  with a watch on `PORTAL`, on what stands on it and on what stands on that. A write that puts a function in the place of another fails it by name, whichever way
  the name is said: a short name for its place, `Object.assign`, a name made as it runs. An empty slot filled later is none, nor a stand-in made from an object.
- **What is meant** stands in its list `MEANT` with its reason: `ingest.keep`, `forget` and `restore`, each wrapped by one that calls it. An entry no longer done fails too.
- **Not seen**: a downloaded file, whose names are shortened, and what is written only after a press. It takes the place of `given_twice` of `tests/test_grid.py`, which read
  the grid's names alone.

## A workbook brought in is held cell by cell (step WB1, the check first; the coordinator's brief, 24 December 2026)

The owner (24 December 2026), with a workbook of his own: "the sheets created in the data source do not match ... Looks like we need to do
detailed testing on all scenarios." And: "the data source should replicate the same ... the user is expecting the same view and to work on it."

- **The check, `node tools/check-workbook.mjs`**: the file is read by a second, small reader of its own (the zip and its sheets, the
  shared words, which number forms write a day; nothing of the app's, held by `tests/test_workbook.py`), then brought in through the
  app's own window in a browser with what the window ticks; **each cell of each sheet is compared with the cell at the same address of
  the tab the sheet became**. What differs, a cell, is one kind: missing, extra, figure (not the same number, digit for digit), word,
  spaces (the same word but for its spaces), day, dead (a formula of the file that is a plain figure here), result (a formula alive
  here whose figure is not the file's). A sheet prints its rows and columns there and here, its kinds with their first addresses,
  the sum of its figures there and here, and what was left out with what the window said of it; never more than 24 letters of a cell.
- **The made-up books, `tools/workbooks.mjs`**: one a shape, written cell by cell at its own address: a list under a title and two
  rows of totals with an empty row inside and a total row under it; two tables on a sheet, side by side and one under the other; a
  summary as a spreadsheet program lays it, alone and beside a list; gaps, columns without a heading, hidden rows, columns and a
  sheet, merged headings; awkward words and figures, days in five writings, the count from 1904; one formula of each family, also on
  another sheet. `large()` writes 63,000 rows by 95 columns (`--large`, by hand). Nobody's file is in the repository: the owner's
  is run by the coordinator, by its path.
- **The list of what differs today, `tests/workbooks.json`**: a book, a sheet, a kind, a count, with the step each kind waits for
  (`why`). A count may fall, never rise; a kind the list does not hold is red. The step that mends writes the list anew (`--write`)
  after reading what changed, as a budget's ceiling is lowered by the step that makes the work smaller. On the day it was written:
  3,914 cells of the nineteen books differ (1,339 missing, 946 extra, 640 word, 396 result, 289 figure, 244 day, 58 dead, 2 spaces),
  and one file is not taken (`refused`: a workbook with macros).
- **The tests' own files, `tests/workbooks/`**: twelve workbooks of the kinds companies use, made up by the coordinator's fresh
  reviewer (24 December 2026: a budget with groups, an income statement with month sheets, a project plan, a timesheet, people in
  a named table, stock with look-ups, a page of charts, a form, a report of several tables, a model with macros, orders with
  awkward words and dates, dates counted from 1904). The check holds them beside the script's seven.
- **The check checks itself**: `--self` holds the second reader against what each book was written from, cell by cell (444 cells; two
  pieces of code that share nothing); in the browser a planted difference (a figure changed, a cell only the file holds) must be found
  as exactly that.

## A formula's figure that is not the file's is held cell by cell (step WB1b, after its review, 24 December 2026)
- **The coordinator, 24 December 2026**: "The 38 allowed cells: the app keeps the answer right on paper (15887.5 -> 15888). Make the reason true: programs differ where a half is reached through fractions; put the script that makes the list into the repository and let the list hold the cells, not a count alone."
- **The list holds the cells**: the kind `result` of `tests/workbooks.json` (a formula alive here whose figure is not the file's) is written cell by cell, each with the file's figure and the app's, by `node tools/check-workbook.mjs --write` (`CELLS`), and held so: a cell that differs and is not on the list is red, as is one whose figures are others; a listed cell that no longer differs asks for the list to be written anew. The other kinds stay counts, which may fall and never rise.
- **Each listed cell has its reason on paper**: `node tools/check-halves.mjs` (run by `tests/test_workbook.py`, no browser) reads the file by itself (its zip and its sheets; no part of the app, no engine) and holds every listed cell to one of two reasons: it is ROUND(…, 0) of plain figures whose first argument, worked out in whole-number fractions, stands exactly on a half, the file holding the figure below and the app the figure above (a half away from nought); or its formula reads a cell of the list. The other way round, a ROUND of the sheet that stands on a half and is not on the list holds the answer on paper in the file too. A cell planted on the list with no such reason, and the file's figure said wrong, are red (`test_every_listed_result_has_its_reason_on_paper`).

## HD1's checks (step HD1 of the ten, 24 December 2026)
- **`node tools/check-handon.mjs`** (run by `tests/test_handon.py`): the rule that cuts a tab into pages (rows, a tall tile, a row taller than a page, a heading, 166 tiles) and the names of a workbook's sheets, both pure.
- **The eight points pressed to their end** (`tools/points.js`): `go tour` opens the walk's dashboard of four tabs, `print` catches the pages handed to the print window and makes the browser's own PDF of them, "the print" reads its words and sizes, `download <kind>` keeps what the Download window gives.
- **The walk's block "S17-Fc"** (F261 to F266): as many pages in the show, the print and a file; a phone's slides; a chart of 36 and a table of 180 rows on paper; a slide's words in French; a split table's sheet.
- **The walk's block "HD1 of the ten"** on the test page and the app's page: 38 tiles in four tabs shown, printed and made into slides, each once and whole; its downloaded file presented; its spreadsheet file; one tile, in the dark and in French; a phone; sixty slides; a note longer than its sheet; no room.

## An error of the page is a red wherever a check walks the app (step HF1, the fault F323; decisions 9981 and 9982)

- **Why no check was red** when the one list lost its case of no list (#1085): `tools/check-ticks.mjs` had no such case; no block of the
  walk pressed a dashboard's filter on a figure; and the point B26, whose press would have been red, stood in the state "work", which
  `node tools/points.js all` does not press, and was marked done four minutes after the merge without a press on that head.
- **One ear a browser (9981)**: the walk (`tools/check-served.js`) hears every page of every browser it opens through the browser's own
  ear (`weberror` on the context: a page a block gave no ear, one of `browser.newPage`, a window a page opens), in `heard`; the whole
  walk ends on "no error of the page on any page of the walk", and a block run alone (`tools/check-block.js`) is red by what its pages
  said, whether or not the block looked. A block's own ear stays: it says where it was. A point's press (`tools/points.js`) hears every
  page of its browser the same way, and names the error also where the press stopped, where it was red but did not say why.
- **Held by a check that throws (9982)**: `node tools/check-heard.js` (`tests/test_heard.py`) runs the block cutter on three blocks of its
  own put before the walk's end (`WALK_SRC`, another copy of the walk) and the points on a copy of the test page that throws: red where
  a page throws, green where it is quiet. A step that finds a block red by this ear alone names it; it is a fault of the app, never of the ear.
- **Every point that has a press is pressed before a merge (9982; the coordinator, 24 December 2026: "`node tools/points.js all` presses every
  point that has a press; a finished one that is red fails the run, an unfinished one that is red is named at the end and does not")**:
  until this step `all` pressed the finished points alone (done, agreed or there), so a point whose step was on `main` and whose press was
  red went unseen until someone marked it done. The run's last line names the red ones not finished yet ("Red and not finished yet"),
  its values hold them as `later`, and they do not change how the run ends; `tests/test_points.py` holds it on a list of its own.
- **Since 27 December 2026 all of them at the end of a round (observation 594, the owner: "Shorten the group test")**: before a merge a group presses the finished points of the parts it touched beside the whole unit suite (`docs/briefs/JOIN.md`, 5).

## How sessions start, end and hand over (step HL1, 25 December 2026; decisions 10050 to 10054, 10058, 10059)

- **Why**: the eighth coordinator handed over without opening the skill `handoff`, and left out decisions, faults and the clean-up of the
  status page. The owner, 25 December 2026: "Why did you miss reading the skill? How do I make sure this is not repeating with the next
  coordinate?"; asked whether to have a lock built: "Yes". What he was told it cannot do: judge whether the lists are complete.
- **The owner's four additions, before it merged (03:04 UTC)**: "1. Don't guess a coordinator from its wording. Every new session must state
  its role, or it can't start. 2. Add the template's arrival check, which lists open pull requests missing from the status page. 3. One
  worker session, one task: refuse its commits after its task is merged or on another branch. Fit this to our branch names, and don't
  stop workers already running. 4. If I write to an old coordinator, it passes my words to the current one and changes nothing."
- **Where it stands (10050)**: two `PreToolUse` hooks of `.claude/settings.json`: `.claude/hooks/handover_lock.py` on
  `mcp__claude-code-remote__create_session`, `.claude/hooks/one_step.py` on `Bash`. Tried in a cloud session on 25 December 2026: the hook
  fires on that tool with the title, the tags and the first message in its input, its refusal reaches the session whole, and what is
  refused is never started. The hooks are read from the session's own copy of the repository, and a change of them counts at once: a
  coordinator that started before the lock was merged takes `main` in once and is held from then on (tried: let through before the
  merge, refused after it, in one running session). So the skill's first step is to take `main` in.
- **Every start states its role (10051)**, as a tag or as the first word of its title: coordinator, worker, reviewer, checker, capture,
  walkthrough (a hunt is a checker). What the title or the message says otherwise is not read: rules that guessed from the wording were built first,
  and a reviewer found 24 of 40 wordings of a coordinator's start let through and 17 of 39 of a worker's held. A start that states none
  is refused in one sentence that names the roles; `coordinator` beside another role is a coordinator; a worker's start names the
  branch of its one task, as `outcome_branch` or, with none given, in its message, or is refused in one sentence. None of these asks git or the network
  (a worker's point does since step LS1: below).
- **What must be on `main` before a coordinator starts (10052)**, fetched by name each time (15 seconds at most): the page's line
  `**Coordinator: ...` names the session that hands over; the section "The short list of the handover" is signed "Handed over by" that
  session, names a file of `docs/history/` and has words under each of its three headings ("None." counts, the skill's own line in
  brackets does not); that file is there and signed the same way. And in the session's own copy nothing of the page, the list, the plan,
  the tracker or the history is uncommitted, committed in a version `main` never had, or deleted here alone. **This handover is told from
  the last one by who signed it, never by a date**: on 25 December the ninth itself tidied the eighth's page away after it had taken
  over, so a file newer than the takeover proves nothing.
- **What it says (10053)**: everything missing at once, then the eight steps, read from `.claude/skills/handoff/SKILL.md` each time, never a
  second copy. `python3 .claude/hooks/handover_lock.py --look` says the same by hand, where no hook fires (a coordinator the owner starts
  himself, another account).
- **A fault of its own never stops anybody (10054)**: no network, no git, an input of another form, a skill that is not there: the start goes
  through with one line that says the lock could not look, and a shell command goes through without a word. Both scripts answer in words
  and always end with 0, and their commands end in `|| true`: Python ends with 2 when a script is missing, and 2 would refuse everything.
- **On arrival (10058)**: `python3 .claude/hooks/handover_lock.py --arrive` lists, a line each, the open pull requests that `docs/handoff.md` on
  `main` names neither by number nor by branch, and what was merged after the page last changed; where the pull requests cannot be read it
  says so. The new coordinator begins with it, then compares by hand what it cannot see (the running sessions, the reviewers' comments
  since the last handover), names what is missing and asks for it first; before its first start or merge it sees that every running
  session was told and the old one's reminders are cancelled. The skill's part "When you are the new coordinator" holds also for one the
  owner started by hand and for one whose forerunner stopped without a handover. **What the owner writes to an old coordinator** changes
  nothing there: it sends his words, as he wrote them, to the session the page's line names, and answers him with its link; the new
  one takes them as his own and answers him in its own session.
- **One worker session, one task (10059)**: a worker's branch is `claude/da-*`, `claude/s17-*` (not `claude/s17-capture*`), `claude/wk-*`,
  `claude/hl*` or `claude/step-*`, written once in `one_step.py`. The first commit or push of a session in its own copy writes a note into
  that copy's git folder (`.git/madav-session`: the session, the branch, the time). On a worker's branch it is that branch's worker: from then on a commit
  or a push is refused on any other branch, also one the same command checks out or pushes to, and once a pull request from its branch was
  merged after the note's time. A merge from before does not count, since a branch is taken over by a second session here. On any other
  branch the session is free for good: a coordinator, a capture, a direct session. Never held either: a detached head, the session the
  page's line `**Coordinator: ...` names, a tag. **A commit is judged by the copy it is made in, a push by where it goes**: a commit in a
  scratch worktree or clone is none of the session's; a push to a folder, a `file:` address or another repository is no push of the
  project, is never refused and writes no note, while one to the project's origin counts from any copy. The refusal for another branch
  says where this session works, never that it is finished: its step is still open, and it may only have mistyped. Only the refusal
  after the merge says that the session is finished and that the coordinator is told. A worker that already ran when this came gets its note at
  its next commit, for the branch it stands on (tried on copies of `claude/da-mn1b` and `claude/da-hf7`: `main` joined, its conflicts
  settled, commits, pushes, `main` joined again, nothing refused).
- **What it costs**: 23 ms before a shell command that is no commit and no push (the start of the script); about 0.4 s before a commit or a
  push of a worker, for one question to GitHub, 8 seconds at most.
- **What they do not see**: the lock, another copy of the repository in the same session (the skill says to look there by hand). The second script
  is a reminder, not a wall: it does not see a commit or a push inside a script the command runs, in `bash -c '...'`, behind `sudo` or
  `xargs`, after `cd -`, with `--all`, `--mirror` or `--repo=`, under a name only the shell can work out (`$(...)`), or in a command with
  an unpaired apostrophe in a comment at the end of a line. The note lies in the copy's git folder: a machine that is replaced begins a new one.
- **Held by `tests/test_handover_lock.py` and `tests/test_one_step.py`** (about 15 s, no network): the scripts as the app runs them, in small
  repositories of their own, with a stand-in for `gh`; each missing thing alone, the real form of a worker's, a reviewer's and a checker's
  start, the faults, and the skill's own example read by the lock.

## The lock on older checks (26 December 2026; observation 552, the first rule)
- **Why**: an audit found that within 90 minutes seven of ten workers changed what a check expects right after it had turned red, one with no
  reason given. The owner: "Yes to rule 1 now": a worker never changes what a check that was there before expects, its reviewer decides. On
  26 December 2026 he asked for a lock beside the rule: "Even though they had red, they went and changed the switch to green and showed
  sessions as clean. This is a very dangerous precedent."
- **Where it stands**: `.claude/hooks/older_checks.py`, a `PreToolUse` hook on `Bash` and on GitHub's own merge tool. It looks only at what merges a
  pull request (`land.sh <number>`, `pulls/<number>/merge`, that tool), compares the pull request with where it left `main`, and refuses the merge while an older
  check changed that no comment decides. GitHub's own checks run only when started by hand here, so it stands at the merge.
- **What is an older check**: what lies in `tests/`, `tools/check-*`, `tools/points.js` and the tools a check is made of, the budgets
  (`tools/perf/`), the workflows, and the lock itself. Of `tests/points.json` the press of a point and how far it is followed (`ends`), by
  the point's number. A list of values is compared by value, a script by its lines.
- **What is free**: the app's own code; a new check; lines added to an older one; a note, an empty line, a line moved; a list of exceptions
  (`*_allowed.json`, `words_twice.json`) that gets shorter; a ceiling that goes down. One more exception, or a higher ceiling, is held.
- **The decision**: a comment in the pull request by who did not build the work, a line a check, with a reason of ten letters or more:
  `Check behind: tools/check-served.js: DA3a, the filter a browser had comes back with the page` or `Check behind: F339: ...`. A group's merge
  reads the comments of its steps too: the open pull requests whose head it holds.
- **By hand**: `python3 .claude/hooks/older_checks.py <number>` before a review and before a merge; without a number: what this branch changed.
- **A fault of its own lets the merge through** with one line that says so, as the two other locks do. It costs about 2 seconds at a merge
  and nothing else. **What it does not see**: a merge inside another script than `land.sh`, a merge pressed on GitHub, and who wrote the
  comment: every session writes under one name. It makes a changed check impossible to overlook, not impossible to do.
- **Tried on what was merged from 25 December, noon**: 16 of the merges had changed older checks, group 5 alone 33; the three steps open that
  evening (FF1, FF2, FF3) none.

## Five finished points pressed again (step MP1, 24 December 2026, F322)
- **The hand brings out a button that lies under the app's bar (9976)**: where an earlier press has scrolled the page (`named` brings a thing to the middle), `press` looks at what stands at the button's place and
  scrolls it into view first, as a person does; it pressed the bar before, and said that the window never came (B76, B77, F322). A button that lies free is pressed where it stands, nothing scrolled.
- **What a file's cell is worth is asked as it is seen (9977)**: a workbook's money is a figure that wears its form (step WB1), so `cells` reads 10.5 where `seen` reads $10.50; a press on money, a per cent or a day of a
  file opened again asks `seen`, `wears`. Under a workbook's sheet the app adds no line of sums, so `total` is not asked there.
- **A press types into a source nobody reads (9978)**: once a dashboard draws on a file's source its data is not changed there; a press that goes on to type brings the file in once more (`file names.csv`), as D1, D90 and D91 do.
- **A file of the list with a `path` is one of the repository's own**: the untidy workbooks stand in `tests/workbooks/` (`tests/test_points.py` holds that each is there, and each tool of `tools/` that makes one, `make`).
- **A look aims at the thing, never at a place of the window, where the thing may move (9979)**: `face 175,447` finds the thing that says just that, wherever it stands, and answers with what a person meets at its
  middle, so what lies over it is red; where it stands and how large is asked of the slide itself (`slides`). P13 looked at a place, and met the bar beside it once a chart set at the foot kept its own width (S17-Fb).
- **How the tiles stand on the printed sheets is `the print's tiles`**: `+` side by side, `/` under it, `(cut)` over its sheet's edge, the unseen ones left out. B76 asks for it, for the number of sheets and for the last product
  of the list carried on (13 to 20 of 20): a lost last sheet was green before.

## The one list of the owner's requirements (step LS1, 25 December 2026; decisions 10060 to 10066)

- **The owner, 25 December 2026, 03:15 UTC**: "Keep `tests/points.json` as the one list of my requirements. Never start a second one. Don't stop any
  running worker for this. After the handover lock is merged, add these: 1. When I ask for something, look for a similar point first, then
  always answer me with its number, new or changed. 2. No worker starts without a point number, and that point must say what good looks
  like. About 40 unfinished points don't say it yet. Write those before they are built. 3. Make one page in plain words from the list, by
  script, that I can read on GitHub: what is waiting, being built, done and approved. 4. Ask for my approval once per round, with one
  list, not after every point."
- **Where a point stands is one rule (10060)**: `where` of `tools/pointsrule.py`, worked out of the list and of `where` and `part` in
  `docs/briefs/dive/track.json`. The owner's page, his tracker (`track.py`), through it the plan (`plan.py`), the start of a worker and the guard ask
  it; none works it out by itself. A list and a tracker that do not agree are a fault said in words, and nothing is made from them. Both files
  are written by that script alone, each in the one form it has (`list_text`, `track_text`; held by `tests/test_points.py`), so a change is its own
  lines alone and open pull requests do not meet. The coordinator's scripts `landed.py`, `faults.py` and `move.py` go through it too.
- **Looked for first, answered with the number (10061)**: `python3 tools/points-list.py --find "<words>"` prints the points most like some words, the
  likest first, with where each stands and the words they share; it reads every text of a point, in finished points and those left out too; a rare
  word tells more than a common one, one in the name more than one below it. `--new` gives the next free number of a letter; it refuses a
  twin of the same name, asks for how it is today and for what good looks like (a wish with his words may stand without it), and refuses
  while `main`'s list has gone further than this copy's, so that two sessions never give one number. `--change` is for a point that is not
  done: his words, and the texts that change. A finished one is never rewritten: what he wants now is a new point, what does not work is
  sent back. **His words stand on the point as `words`**: a list, each beginning with its day, the newest last, none taken out; a word he
  approved a point with or left it out with moves there when the point is open again. `docs/observations.md` stays the record of the
  talk (his words whole, the questions, his choices) and names the point; what is to be built stands on the point. The order of the work: the skill
  `capture-observation`.
- **No worker starts without a point (10062)**: `.claude/hooks/handover_lock.py` reads `main`'s list and tracker, fetched by name each time (about a second), and
  refuses a worker's start in one sentence unless its title or first message names at least one point that is on the list, is not finished
  and says what good looks like; it says what each named point lacks. "As it should be" and "by the report" send the reader elsewhere and are no answer (`says_good`; the guard and `--new` ask it too). One such point is enough, since a message names others too ("not
  this session: D87"); a figure like a point's number (a cell B2) counts as one, which only ever lets a start through. A reviewer, a checker, a capture, a walkthrough
  session and a coordinator need none. **It looks at a start alone: no running worker is touched.** A fault in it (no network, a list
  and a tracker that do not agree) lets the start through with one line that says so. The guard is red when a point that is being built does not say what good
  looks like.
- **A point of how the work is done (W) is held by its unit checks (10063)**: it has nothing to press in the app, so it names them as `check` (a module of `tests/`, a class or one test).
  Done with none is red, as is one that names a check that is not there, is skipped, or is the guard's own run; for the points of `latest` the
  guard runs them, and one that fails or skips as it runs is red. Every other letter needs its press as before: a `check` there is red. Like
  every point but a fault, a W is done by its state on the list, never by the tracker. W1 is the first.
- **The owner's page (10064)**: `docs/points.md`, made by `python3 tools/points-list.py --write`, never typed: the score, then Waiting, Being built, Done, Approved, and folded at the end Left
  out by you; in each the points under their area, a line a point: number, name, what good looks like in its first sentences; beside a
  finished one how to try it (`try` of the tracker). A sentence or a bracket that is for builders alone (a pull request, a file, a branch, a step's short name) is
  left out by `plain`, which leaves a text whole where nothing else would remain; **a name is never cut**; and there is no table, so it reads on a phone. There is no fifth heading: what came back, is being tried, is in part on his link or works in part says so in a few plain words beside the point. `tests/test_points_list.py` is red when it is behind the list or the tracker. Every
  command that changes the list makes it anew, as do the coordinator's scripts and `tracker.sh`. In a join it is never settled by hand: join the list, then `--write`.
- **His approval, once a round (10065)**: `--round` prints one list of what is done and has no word of his yet, each with its number and how to try it; what worked
  before the round is not asked. `--approve all --but <numbers> --says "..."` answers it in one step: those named go back, all others are approved, and his words stand on every one. `--approve <numbers> | all --says "..."` makes them `agreed`, with his words and the day as `word`; `--back <number> --says "..."` opens one again with his words: it is
  next in line on the tracker, "Sent back by the owner", and its line how to try it goes (written anew when it is finished again). A point that goes back leaves `latest`, which always keeps a finished one, so what the suite presses follows. **His answer never turns a check red**: the checks count on lists of their own, and one presses the real list in a copy with one point approved, all but two, and all. When: the skill `merge-and-report`, as a round of the plan closes, never
  after a point or a merge.
- **What followed from it (10066)**: the tracker has a status more, "Approved by you", counted with Done; the plan counts it as done. A
  fault he approves needs no press of its own: that it is done is the tracker's word (the one who found it pressed it again), and the guard holds that it stands there.
- **What it does not see**: whether a found point is the same thing (the session asks him); whether what good looks like is good; a session that writes the file by hand in another way (the guard sees its form, not a word of his
  taken out).
- **Held by** `tests/test_points_list.py` (the commands and the coordinator's scripts as they are run, on a small list of their own; the page against the tracker and the plan),
  `tests/test_handover_lock.py` (`Point`) and `tests/test_points.py`: together under half a minute, no network, but for the presses.

## PN1b's checks (step PN1b, 25 December 2026)
- **`node tools/panel-before.js`** (run by `tests/test_panel_before.py`; a browser, about three minutes): a text chosen on a slide of one's own held against two lists. `docs/briefs/PN1-list.json` is every card, row and choice as the one builder of panels was asked for it (its "Text box"); `tests/panel-text-before.json` is what a listening cannot see, written once from the app as it stood on main before the step (`--write`, never to make a check pass): what stands inside each `custom` row and behind each + of a card's head, and what a press of every choice, switch, figure, colour, field and menu item keeps on the slide. Every entry of both is found again and pressed, each press given back by one Undo and made again by one Redo. A row or a choice that has come since is no fault; one gone or changed is. Its planted case (`--list`, `--before`: a copy with a row, a choice and a press the app never had) proves each of them named.
- **`node tools/check-panel.mjs`**: the form for every kind of row in a pane that asks, and a pane that does not ask, with a card of its own form in it, as it was.
- **The walk's block "PN1b"** on the test page and the app's page: a text's pane measured in English, French and Spanish, light and dark, and at 390 by touch: every row a heading over its control and ending at the card's edge, every tile one size with its drawing over a short word, as many in a row as the panel says, one gap, the chosen tile in the app's colour, no word cut, broken or on three lines; a tile pressed and taken back; a layout's place for a chart chosen after it in the old form (a shape until step PN2a, a picture until step PN2b, a controller until step PN2c).
- **The walk reads a pane by its form**: the helper `PANEL` takes a tile's drawing in a pane of the new form (`.pn-full .pn-gi`) for a drawing, never words; the block "The right panel tidied" holds a row of the new form (`.pn-top`) by a heading over its control; a block that counts a text's choices reaches them by what they choose (`[data-v]`), never by the old tile's class.

## PN2a's checks (step PN2a, 25 December 2026)
- **`node tools/panel-before.js --set shapes`** (run by `tests/test_panel_before.py`; a browser, about three minutes): twenty things chosen, held against `tests/panel-shapes-before.json`, written from `main` before the step: a shape plain, with every effect, a gradient, a border's dashes and a figure, with a picture, a texture and a pattern in it, with dials, following a figure; a straight line, one dressed, a bent one, a connector joined at both ends; two and three shapes, a shape with a text and with a picture, two pictures, a text with a chart, two lines that differ, three things in a group; a shape's tile on a dashboard. Of each every card, row and choice, what stands inside its custom rows, and what 990 presses keep, each given back by one Undo and made again by one Redo. The list of step PN-1 is held for the three panels too. `--state <name>` runs one by hand.
- **The walk's block "PN2a"** on the test page and the app's page: seven of them measured by the text's own measure (`PANEFORM`, a helper of the walk since this step) in three languages, light and dark, at 380, 720 and 390 by touch; two lines that differ; a pattern's tile in its own colours; a shape's tile, a line of the band, a shape on a theme's page.
- **`node tools/check-panel.mjs`**: the list; a large figure's whole line, `lazy` drawings, a tile's word from an entry of the word list alone.

## PN2b's checks (step PN2b, 25 December 2026)
- **`tools/panelstates.js`**: the things whose right panel is held to what it was, and how each is opened and chosen as a person does (a slide, a theme's page, the band, a tile, a made-up file of `tests/templates/` taken in as a theme's cover), in a language, a face, and by a finger. `tools/panel-before.js` and the walk's block "PN2b" read it; a later step adds its set there.
- **`node tools/panel-before.js --set pictures`** (run by `tests/test_panel_before.py` in two halves): forty-two things chosen, held against `tests/panel-pictures-before.json`, written from `main` before the step: a picture plain, in a window, cropped, with every effect, with a look in hand; an empty place; an icon still and moving; a logo box, an empty one, the theme's; a live object; a title, a subtitle and a page number that follow the theme and with a look of their own; a theme's title, page number, main area, place for content, footer and logo; a logo of the band; a picture's tile, one that holds none, an icon's tile; a file's own shape, line, picture, words, cut picture, drawn shape, drawn line, table and animations. Of each every card, row and choice, what stands inside its custom rows, and what 1,585 presses keep; among them a file taken, a file refused with its words, and a file taken out.
- **The walk's block "PN2b"** on the test page and the app's page: thirty of them measured by `PANEFORM` in three languages, light and dark, at 380, 720 and 390 by touch; the first circle of every colour; a dash told from a solid line; a file's pattern in its own colours; the drawings of a line's kinds and of the eleven dash types compared two by two (`DRAWN` of `tools/panelstates.js`: each its own marks and gaps by one scale, none cut short, no two alike, every chip one width), which `tools/panel-before.js` asks of every thing too.
- **`node tools/check-panel.mjs`**: the list; the first circle of a colour in a pane that asks and in one that does not; `pics` before a choice's own drawing.

## PN2c's checks (step PN2c, 25 December 2026)
- **`node tools/panel-before.js --set living`** (run by `tests/test_panel_living.py` and `tests/test_panel_steps.py` in four parts): what the right panels of living blocks, a strip of steps and controllers held and did, against `tests/panel-living-before.json`, written from the app as it stood before the step. Of every one of the 134 kinds of block (`each`, twelve to a slide): the rows that show in each card, in their order, and the lines of its own menus. Pressed choice by choice, each press given back by one Undo and made again by one Redo: the rows only some kinds have, on sixteen of them; a block whole, dressed, with sample figures, shown in steps, following a controller; a strip by hand, from a chart's months, from the script, with a camera and a light, that waits, that forks, with a condition, with a pace, on a slide with looks; a controller of each of the eleven kinds, of scenes, worked out by a formula (each press of it on a page just opened, `anew`); a living sentence; a shape and an icon that follow time, a controller, the pointer; a block's tile, a controller's tile, one that drives the month, and the steps of a dashboard (`board`). A field and a button in a row of a place's own are pressed too. A slider placed from a tile's Motion card is two steps of Undo there, as before the step (`two`).
- **The walk's block "PN2c"** on the test page and the app's page: seventeen of these things and six kinds of block measured by `PANEFORM` in three languages, light and dark, at 380 and 720, half of them at 390 by touch; a formula's signs and a look's names as tiles; a dashboard's colours. The blocks "PN1" and "PN1b" take a chart and a layout's place for a chart as their panes of the old form.
- **`node tools/check-panel.mjs`**: the list; the tiles handed to a row of a place's own; a place's own colours.

## PN2d's checks (step PN2d, 26 December 2026)
- **`node tools/panel-before.js --set pages`** (run by `tests/test_panel_pages.py` in eight parts, `--half a` to `h`): what the right panels with nothing chosen held and did, against `tests/panel-pages-before.json`, written from `main` before the step: forty-nine states of `tools/panelpages.js`: a slide in a presentation and alone in its own, without a theme, of another theme, with a colour, a gradient and a picture of its own, its title moved, with a transition, with looks, of each of the eight layouts, brought in from a file; a theme's cover, main and closing page plain, with a gradient, a picture, a footer, a transition, from a file; a presentation's own cover and closing; the band whole, without its logo, with a gradient and a picture; Basics with a logo and one hard to see, Hero, Dashboards, Data, Downloaded file with links, and a made-up section of a capability. What is kept is everything the app keeps (`KEPT`), so a press that changes another slide, a presentation or the theme is seen. A press that is no step of the screen's Undo (a slide's name, its caption, its place in the list) is written so and must stay so; every other is given back by one Undo and made again by one Redo.
- **A list written on one day holds on every other**: a day a press takes from the clock (a footer's "A day you choose" starts at today) is said as "today" by the measure and in its lists; what was kept is read once the slide is in the browser's database (its journal `portal.canvas-new` gone), however busy the computer is.
- **The walk's block "PN2d"** on the test page and the app's page: twenty-one of them measured by `PANEFORM` in three languages, light and dark, at 380 and 720, half of them at 390 by touch; a background that follows its theme, let go and given back; a theme's colour that says what it follows, its contrast and its warning.
- **`node tools/check-panel.mjs`**: the list; the first circle that gives back what a page is given; the lit circle's words and the warning; a choice with nothing to choose from yet.
