# Rules that hold everywhere: no brand names, a universal tool: reference

Word for word from the instruction file as it stood before step RS1 of `docs/plan-restructure.md`, then kept up to date by each step. The rules in short, with the paths they apply to: `.claude/rules/everywhere.md`.

## No brand names (round step R20)

The owner (11 December 2026, observation 51): "All of this has to be designed and built such that [the vendor] should not sue me. These
are built like native Madav Studio Product. Never use anywhere in the code the [presentation program] name or tag." So **no product
name of another company stands in the code, the checks, the tools or the documents**: say "presentation file", "presentation
program", "spreadsheet", "spreadsheet file". Since round step R20 the names of things say so too: the writer of a presentation file
is `templates/deckfile.js` (`PORTAL.deckfile`, its script `#shell-deckfile`; renamed from the format's own short name), its check
`tools/check-deckfile.mjs` and `tests/test_deckfile.py`. **The one allow-list is `tests/names_allowed.json`**: `screen`, the
sentences the app shows that say what kind of file it reads or writes (the owner: "Keep the product names on screen"), with their
French and Spanish, exactly as written in the source; `names`, a name that is not the brand (a font's family); `patterns`, the file
format's own technical names a file must carry to open (its namespaces and content types; part names such as `ppt/slides` and the
`.pptx` extension are the format and are not listed). `tests/test_names.py` fails on any other occurrence (built copies under
`site/`, the owner's data and sources and the icon package are not read) and on an allowed sentence no longer
used. A feature's name, a hint or a comparison on screen never names a product. Quote the owner's words with the name in square
brackets ("[presentation program]").

## A universal tool

The owner (5 December 2026): "We are building this tool not for [the first company]. [The first company] is just one use case. I am
building this tool as a universal tool that will be plugged into Madav.ai. Always think from a perspective where this tool portal
should be able to use any company's data on any company's logo. The design and build have to be universal in nature. Don't think
and build from [the first company] data that you have. That is only for testing."

So: the data, the logo and the owner's deck in this repository are a test case. **A new rule or piece of code never depends on one
company's colours, shapes, names or files**: it reads them from what is plugged in (a theme's files, the data's columns)
and decides by a general rule (contrast, not a named colour; "the company's logo", not "the [first company's] logo"). Much of what was
built earlier still names the test company (the owner's texts on the pages, the emblem's artwork, words of its trade such as
CoE and CHR; the list is `docs/company-audit.md`): that is known, and is taken out piece by piece
when the owner asks; do not add to it. Since 7 December 2026 the internal names are neutral (`data-look="brand"`,
`.brand-mark`, `.brand-logo`, `--mark-title`, the browser's `portal.<name>`), the show takes its first pen and its dark ground
from the brand, and money is written in the company's currency (see "Money").

## The old names out (restructuring step RS4, 13 December 2026)

The owner (observation 103): "I want to change and reduce the dependency on the term [the old short name] and [the first company]"; and
(observation 104): "We also, at some point in time, will rename [the repository] as MadavStudio." So the product is Madav Studio everywhere:
**nothing is named after the repository's old short name or the first company** (an identifier, a file, a comment, a check's
name, a test's fixture, a document that describes the product). A test fixture uses neutral values (a Work ID such as
`WID_000001_J`, a host such as `store.test`); a file the app offers is named after the company's own short name (`PORTAL.stem()`).
`tests/test_oldnames.py` fails on any occurrence outside `tests/oldnames_allowed.json`, whose entries are of four kinds only:
the record documents (the observations, handoffs, plans, briefs, the retired lines), the first company's sample content and its
own pages' data keys (until RS5 and RS6), the repository's outside names (its address, the web address, the data repository, the
store's binding, a secret's name, the artifact's file: until RS8), and the one reader of what older browsers kept under the old
names (`PORTAL.renamed` and its kin). The other tests that guard against a company's name read the words from that file.

## The drives' web addresses (plan step U13)
- "Choose from my drive" calls the drives' makers at their own web addresses; the ones that carry a brand's name are one pattern of
  `tests/names_allowed.json` ("patterns"). No drive is named in the code: the drives' names stand only in the company's settings
  (`drives`) and in `docs/company-settings.md`, where the owner is told where to register.

## The core engine and Admin control (observations 249, 250, 251, 252)
- The owner (16 December 2026): "I call this the core engine. Any capability works one way. Now, whether we allow that capability on the
  dashboard, data sources, or slides can vary, but the codebase, the way the solution is rendered on the screen, and the controls should
  be unified." Every capability has one implementation, one way of being drawn and one set of controls; only where it is allowed differs.
  Bringing data in (uploading a file, connecting a folder, connecting a drive) is one solution for slides and dashboards alike.
- Admin control (observation 251): one topic, **Admin Control**, in the existing Settings (top right); a row per capability with a
  Dashboard and a Slides switch. Switched on, a capability works at once on that surface and stands in the **same position** as on the
  other (Shapes on the slides' bottom rail is on the dashboard's bottom rail in the same place). Mock: `docs/briefs/mocks/admin-control.html`.
- **Every new capability, always (observation 252, the owner: "tomorrow, if a new capability is added dynamically, it should be available
  in this Admin Control option, and the switch on/switch off should work")**: a capability is added only by registering it in the core
  engine's one table of capabilities (its name, words, icon, place on the rail or in the right pane, and the surfaces it is on by default).
  From that one entry it appears in Admin Control as a row by itself, with no screen built for it, and its two switches work: on shows and
  enables it on that surface in its one place; off hides and disables it there (what was already made with it is kept, never deleted).
  A step that adds a capability any other way, or whose switch does not work, is not finished; the guard check (OL7) fails on it.
- **Built by plan step OL0 (16 December 2026; decisions 2650 to 2666).** The core engine's one table is the register itself: the list
  `core` of `templates/register.json`, beside the descriptions (`caps`). A row is a process (the owner's word, observation 251): its `id`,
  its `group`, its `icon` (path data), its `words` (a name and a line in English, French and Spanish), the descriptions it gathers
  (`caps`: an id named outright goes before a whole kind, `kind:*`), its place on the rail (`tool`, `rail`, and `at`: the kinds of page
  whose rail holds it: a slide, a theme's page, a cover or closing, a dashboard), its state on each surface (`slides`, `dashboards`) and
  the day it was added (`since`). A state is `on` (built there, its switch works), `later:<step>` (not built there yet) or `none` (it does
  not belong there). Admin Control shows a switch only for `on`: no switch is shown that would not work. (Until step OL-4 a fourth
  state, `held:<step>`, stood for "built there and always on"; the owner, observation 275: "Do not hardcode as 'always on'"; it is
  deleted from the code, and a row that stands on a surface has its switch there.)
- The rules are pure (`templates/core.js`, `PORTAL.core`: values in, values out): `allowed(row, where)` is the one question every place
  that offers a capability asks (built on that surface, held by that kind of page's rail, not switched off); `rail(kind)` gives every
  rail its places in the one order, a tool that is off, not built or not held there an empty place; `guard(reg)` holds that every
  description of the register belongs to exactly one row. A step that adds a capability adds its description and, for a new kind, its
  row: nothing else, and it stands in Admin Control. `tools/check-core.mjs` (run by `tests/test_core.py`) and `tools/check-register.mjs`
  fail on a description with no row, on one named by two rows, on a second list of chips, and on a capability's own rule that tests a
  surface (`E.dash`).
- What is kept never asks the switch: a rule that tidies or drops a value (a motion on a thing that cannot move) asks what the thing is
  (`moFits`), so switching a capability off loses nothing that was made with it.
- **Every future capability, for every surface (observation 274, 16 December 2026)**: the owner: "When a capability is developed in the
  future, always make it available for all capabilities. We may not use it, but it should be one core. That way, we do not duplicate
  multiple logics for the same purpose." A step that adds a capability builds it once, in the core engine, for slides and dashboards
  (and data in where it applies), with its state `on` on every surface in the one table; where a surface is not to use it at first, its
  Admin Control switch is set off for that surface. A capability built for one surface only, or a second logic for the same purpose, is
  not finished; the guard (OL-6) fails on it.
- **A capability's section of a design theme is declared in its row (step DT5 of `docs/briefs/DT.md`, observation 430, 22 December 2026;
  decisions 5350 to 5354)**: the owner's choice 1: "every later capability adds its own section by itself"; the approved mock: "A new
  capability adds its own section here by itself, the same way it appears in Admin Control". A row of `core` may carry `sect`
  (`{ at, icon?, words?, mid?, rows }`, cleaned by `cleanRow`): the rail of a theme's editing screen is `PORTAL.core.sects(sw, tab)`,
  the theme's own six (the table's list `sects`) and every row's, in the table's order; `sect(id)` finds one, `sectKeys()` names the
  keys of a theme's values the sections keep, `sectsKeep(v)` cleans what the rows' sections keep and `sectNow(id, own, brand)` says
  what one shows. A theme section is no new switch and no new row: Admin Control is unchanged. A capability that dresses something a
  theme should hold declares its section in its row, in the same step; it never adds a section, a kept key or a step of Undo in the
  editing screen's code (`tools/check-core.mjs`, "a design theme's sections").

## One way to bring data in (plan step OL6, step OL-4; decisions 2570 to 2583)
- **The owner (16 December 2026, observation 250)**: "What I was referring to is the way uploading a file (be it slides, be it dashboard),
  connecting to a folder, and connecting to Drive: all of these functionalities have to be the same. It is just that it is used in slides
  or dashboards. I don't want two separate solutions for slides and dashboards." Chosen (observation 253): **"One Bring in window"**: one
  window with three ways (Upload a file, A folder, A drive), opened from every place that brings something in; only the last step differs
  (what is made from it); every old file picker deleted from the codebase.
- **One component, `templates/bringin.js` (`PORTAL.bringin`)**. It holds the only file input, the only folder chooser
  (`showDirectoryPicker`) and the only way to a drive's window of the code; a place never makes a picker of its own
  (`tools/check-bringin.mjs` reads every file of `templates/` and fails on one). A place calls `PORTAL.bringin.open({ from, where, makes,
  make, keep, done })` (the shell: `bringIn`, a source: `srcBring`; the editing screen: `bringIn`, which says the surface in hand by
  `biWhere`); the window hands back the file, the make and how it came (`via`: `up`, `fold` or `drive`); the readers stay the place's
  (`templates/ingest.js`, `templates/deckin.js`, the canvas's picture and table rules).
- **What to make** is the place's: its own make first (`MAKES`: slides, a dashboard, a picture, a table, figures, a template, an icon,
  a shape, a logo, a backup, a description; a place may narrow what one accepts), others it can make beside it (the home's two
  entrances offer slides and a dashboard; the Picture chip a picture and a spreadsheet's table). A file that fits another make of the
  place is made as that; one that fits none is refused in words that say what the place takes, and the window stays.
- **The three ways are the core engine's rows `up`, `fold`, `drive`** (the owner, observation 275: "in admin control, 'always on' also
  should be a switch ... Do not hardcode as 'always on'"): `on` for slides and dashboards, each a working switch of Admin Control. The
  window asks `PORTAL.core.allowed(way, surface)` each time it draws; a make that is of one surface (slides, a dashboard) asks that
  surface whichever place opened the window; a place of neither surface (Settings' Restore, the home's band) offers all three. With all
  three off the window says so and names Settings, Admin Control.
- **A folder and a drive for everything**: for a source they stay connected by the source's own rules (U12, U13: `keep`, Replace or Add
  asked in the window; a dashboard made from a folder's or a drive's file is connected at once, `srcConnect`); for anything else the
  folder's newest fitting file (`newest`), or the file chosen in the drive, is taken once. The watched folder and the drive hand the
  window their rules through one seam (`PORTAL.bringin.seam.folder`, `.drive`), never a window of their own.
- **A drop is not a picker**: a file dropped on a place (the home, a slide, a row of the right pane, the icon picker) lands there as
  before, with no window; since step CS1 (observation 396) through the engine's one drop zone, `PORTAL.bringin.zone` (below).
- **A new place that brings something in** opens the window with its make; a new kind of thing to make is one row of `MAKES`; a new
  way of bringing in is one row of the core engine's table and one pane of the window, for every place at once.

## A dashboard's bring-in asks the column Data Factory (step DA3d2 of the data build; decisions 9105 and 9106)

The owner (D-3, 20 December 2026): "Dashboards cannot edit data or modify data ... I'm planning to remove the upload option in the
dashboard."; for Admin Control's Dashboard column of Upload a file, Connect a folder and Connect a drive: **"A dash"** (their Data
Factory switch alone decides, also for the file brought in while making a new dashboard).

- The rows `up`, `fold` and `drive` of the core engine's table read `"dashboards": "none"`: no switch there, a dash. Their working
  switches are Slides' and the Data Factory's. This replaces, for these three rows, the sentence of step OL-4 that they are working
  switches on slides and dashboards.
- Which column a bring-in asks is said once, in `ways(where, core)` of `templates/bringin.js`: `"slides"` asks `slides`;
  `"dashboards"` (what is brought in for a dashboard or on one) and `"data"` ask `data`; a place of neither offers each way that is
  on for slides or for data. A place still names its own surface and never decides this itself. The full rule and what follows for
  each place: `docs/reference/data-make.md`, "New dashboard starts from your data".

## A place's Upload, Folder and Drive act at once; one drop engine (step CS1, observations 393, 395, 396, 398)
- **The owner (19 December 2026, observation 393)**, on Add a chart's "Bring your figures" and the Bring in window opened over it: "This is
  unnecessary: three layers just to upload. We need to simplify the upload option. In the initial screen, in the previous screen itself,
  we can give the user the option to upload from a file, folder, or drive." Chosen: "All ways in one row" (Bring your figures' top rail
  reads Upload · Folder · Drive · Paste · Type in, since step NE1 Upload · Folder · Drive · Start empty; a click on the drop zone opens the device's file chooser at once; Folder and Drive act
  at once; no Bring in window and no "What to make") and "Everywhere it stacks" (every screen that opened the Bring in window on top of
  itself acts in its own screen; the window stays only where no screen stands under it).
- **The owner (observation 395)**, on Your data sources: "When you click on Upload, take it to Windows Explorer. When you click on the
  folder, take it to the folder. When you click on Drive, take it to Sign in Drive. Keep it simple: fewer clicks for the user." Chosen:
  Replace or Add "On the source's card" (Folder and Drive start on Replace the data; once connected, the card shows the rail Replace ·
  Add, changed at any time; the long explanations move into the Help); a browser that cannot watch a folder "Greyed, reason on hover"
  (Folder stays in its place, greyed; a hover or a tap says "Chrome and Edge on a computer can watch a folder").
- **The owner (observation 398)**, on a page's own Upload, Folder and Drive: "Here also, clicking on that should straight away take to the
  folder upload option, sign option. There is no need to go into a two-layer setting. All of this has to be a single engine behind it."
  Chosen: Replace or Add "Same as data sources" (one setting per source, its card's; the page follows it).
- **The owner (observation 396)**: "Upload options are supposed to be a single engine. Do we have different engines in different
  places?" Chosen: "One drop engine too".
- **One engine acts at once**: `PORTAL.bringin.go(way, { from, where, makes, keep, done, said })` opens the device's own file chooser
  (`up`, through the engine's one file input), its folder chooser (`fold`, the watched folder through the seam) or the drive's sign-in
  and its picker (`drive`, through the seam), with the window's own rules: the same makes and make detection, the same `done`, the same
  Admin Control switches (a way switched off is not shown, and said where it is asked). `PORTAL.bringin.buttons(opts)` draws a place's
  Upload, Folder and Drive as buttons of the house's one rail (`.seg-b`, an icon and its word), each acting at once, and `rail(opts)` those
  buttons in the tray for a place's own screen; `can(way, where)` says whether a way stands and can act in this browser. The shell's and
  the editing screen's `bringIn` call `go` where a way is named (a source's `srcBring`, with `keep`) and `offer` otherwise.
- **No Bring in window stacks over a screen**: Bring your figures, Your data sources, a page's own Upload, Folder and Drive, the editing
  screen's places, the home's band picture, the icons, the assistant's file, the right pane's file rows,
  Templates' slide and template files and Settings' Restore keep Upload, Folder and Drive, nothing removed (the owner's rule "never remove
  a capability already built"): in the place's own screen as the one rail (`rail`: the assistant's row, Templates' two drop places), or,
  where the place's own control is one button in a tight spot, floating right under it (`offer`: the rail in the top layer, put away by
  Escape, a click away or a way taken), each acting at once; where Admin Control leaves one way, it acts at once with nothing shown. The
  window (`open`) stays only where no screen stands under it: a presentation's file from the Templates screen's Upload card (that screen
  shut first), with its three ways and What to make.
- **A way that cannot act stays in its place, greyed** (`aria-disabled`, the house's disabled look), its reason on hover and said on a tap:
  Folder where the browser cannot watch a folder (the watch's own words, "Chrome and Edge on a computer can watch a folder."), Drive where
  no drive is set up (shown beside Folder where a drive is set up, or where no folder can be watched).
- **Replace or Add is the source's card's**: "When a newer file arrives" (a folder) or "When it is saved again" (a drive), the one rail
  Replace the data · Add to the data, shown once the source is connected, starting on Replace; the one value the watch keeps
  (`portal.watch`, `rule`; `PORTAL.shell.watch.rule`); a page's own Folder and Drive follow it.
- **One drop engine**: every place that takes a dropped file uses `PORTAL.bringin.zone(el, { where, take, at, when, said, stop, veil })`:
  one highlight class (`bi-over`), the first file taken, Upload's switch always asked (`dropWhy`) and its words said where it is off. No
  other file reads a dropped file (`tools/check-bringin.mjs`). A place of neither surface (the home's band, the icons, the assistant)
  asks each way on either surface: Upload switched off on both is off there too.

## Every switch asked where it is used (step AF-A; audit AU2 F5; decisions 2950 to 2959)
- **The audit (AU2, F5)**: Admin Control's rows Page filters, Bring data in, Save as and Rename by a double click were asked at one
  place and offered unasked at others; the engine's `coreOk` asked "dashboards" whatever the surface.
- **A file dropped asks the switch too**: every place that takes a dropped file asks `PORTAL.bringin.dropWhy(where)` (the row `up`, Upload
  a file, on the surface of what is made: slides for a presentation file, dashboards for the rest; "" for a place of neither surface) and
  says its words ("Bringing in is switched off here. An administrator turns it on in Settings, Admin Control.") when it is off;
  since step CS1 (observation 396) the engine's one drop zone, `PORTAL.bringin.zone`, asks it for every place.
- **Every place that offers a capability asks the table**: Page filters through `PORTAL.kpiHost.filtOn(where)` (a slide's bar, a
  dashboard's); Save as on the home (by the document's surface) and on a source's page; Rename by a double click at
  a slide's, a section's and a dashboard's tab's double click (a menu's Rename and F2 stay). The engine's `coreOk`
  (`views/lib/widgets/heads.js`) asks the surface it draws for: a chart drawn under a view of its own (`LENS`, a slide's chart) slides,
  anything else dashboards.
  (Step NW1: Save as is out of the code; "The New screen; Save as out of the code", `docs/reference/templates.md`.)

## The audit's F3 made one: a chart's head, Download, a table's actions, a living block (step AF-E1)
- **The owner (18 December 2026, observation 326, "Accept the mock's proposals")**: made the same on slides and dashboards: "a living
  block's \"Plays\" and \"Plays as it comes into view\" (both), its sample figures (both)", "Download (the one window on both), a
  table of one's own's actions (both)"; "a chart's head (Measure, By, the three dots) becomes a row of Admin Control, set Dashboard on,
  Slides off (the NF3 look kept, a working switch)"; "size and position (free page against grid) kept, by nature, written down".
- **A switch that starts off.** A row of the core engine's table may carry `offAt`: the surfaces its switch starts off on. The row
  `chead` ("A chart's head": Measure, By and the three dots on a chart) is built on both surfaces with `offAt: ["slides"]`. What is
  kept stays one shape, `{ "<row>": ["slides" | "dashboards"] }`: for a row with no `offAt` the surfaces it is switched off on, as
  before; for a surface a row starts off on, that surface named there means its switch was moved, so it is on. Nothing is kept where a
  switch stands as it starts. `PORTAL.core.off`, `set`, `allowed`, `differs` say it; `engine/company.py` `admin`, `PORTAL.core.clean`
  and the shared store's cleaner are unchanged. The guard's run (`tools/check-core.mjs`, rule f) knows a switch that starts off.
- **A chart's head.** `PORTAL.chead.parts(t)` and `dots(t)` ask `PORTAL.core.allowed("chead", the surface of the place)`; where the
  core engine is not there (a downloaded file) the row answers as it starts. No entry of the three dots is switched by `where`: the
  place says what it can do as values (`can`, `tabs`, `notes`, `rows`, `others`, `slides`, `downloads`, `mine`), Collect asks the row
  `collect`. A dashboard's tile asks the same rule (`quickTools`), and the page that shows draws again when the switch turns.
- **Download.** One window for a presentation and for a page read by itself. `PORTAL.barplan.offers` answers `{ present, save }`;
  the answer `via` and a page's own menu are deleted. The shell hands the window the page's own kinds of file
  (`PORTAL.shell.present.download({ page, name, kinds: [{ k, name, line, go }] })`): HTML (Information only, its tick, deleted by step
  CS1), PDF, the lines as a spreadsheet file, a presentation file (its Steps row: a slide per step). Each is
  made by the writer that made it before. (A built-in page's data file and the small menu of the block of Ops KPIs left with step CL8.) A place may hand the
  window kinds of its own, named by their own name and icon (step DA4g1, decision 9082: a data source's "With its values" and
  "As a template", `#dl-as-values`, `#dl-as-template`), kept after the known kinds in the order handed in.
- **A table of one's own.** `PORTAL.tables.actions()` is one list, `has(k)` takes no place; `OWN`, `TILE`, `cards`, the screen's
  `dtSecs` and `tbPlace` are deleted. A table in hand on a dashboard reads the one card table's row of a table for a dashboard, the
  tile's Size, steps, On click, Motion and In words with it; Arrange and a free size are a canvas's by nature (`@thing`). "Its
  filters filter this slide" is a switch of a slide's table too (`fd`, kept with the table): a column whose heading names a grouping
  of a page whose charts stand on the slide sets that grouping's filter in that page's view, for the visit, by the one rule
  `PORTAL.tables.tofilt`; it stands where Page filters is allowed (the row `filt`).
- **A living block.** One rule of where it may stand (`blkCan`: the row `blk`, and a page that takes a new thing); one rule of the
  figures it is offered with (a block another page can feed is never greyed; with none at hand it stands on the sample's, said so);
  "Plays" (On opening, On a click, Again and again) and "Plays as it comes into view" in its card on a slide too (a slide's block
  begins when first seen by the mover's own rule of a tile); one colour row with the theme's colours on both (`bkColourRow`).
- **Size and position: different by nature.** A slide is a free page (a thing's place and size in inches, an order from back to
  front); a dashboard is a grid (a tile's width in columns, its place in rows, no order). This is not a switch of Admin Control and
  not a finding: the one card table says it (`size@thing`, `arrange@thing`, the tile's own Size card).

## A switch off keeps showing what was made (observation 333, step AF-I)
- **The owner (18 December 2026, observation 333, "Keep showing what was made")**: an Admin Control switch off removes the controls to
  add or change a capability; anything already on slides and dashboards keeps showing as made. For every capability, now and later.
- **So the drawing never asks the switch.** A capability's card, chip, gallery and menu ask `PORTAL.core.allowed` (`coreOn`, `coreOk`);
  the code that draws what was made (the renderer, a dashboard's reading part, the mover) does not. Step AF-I brought the four that
  read it the other way: a living sentence (`lvs`, `canvas/renderer.js`), then and now (`tn`, `canvas/renderer.js` and
  `views/lib/widgets/reading.js`), the flowing dashes (`canvas/moving.js` `flows`, under Motion) and a shape as a window on a
  dashboard (`shwin`, `reading.js`), as callouts, live figures in words and shapes that follow a figure already did.

## One way to rename (step EN4, 23 December 2026; observation 459; the engines' audit, row 5; decisions 5620 to 5624)
- **The owner (observation 459, asked about Rename…)**: "Type in place", everywhere, and a dashboard on the home gets Rename in its three
  dots. "I don't want separate engines... I want one engine for similar objects that is used across."
- **One rule, `PORTAL.inplace` (`templates/inplace.js`), with two doors.** `edit(node, o)`: the name turns into the house's field where it
  stands (`o.over`: laid over a chip, the node left where it is; `o.live`: the words at every letter; `o.tab`: Tab keeps and goes on;
  `_end(keep)`: ended from outside). `field(f, o)`: a field that always stands where the name is (the editing screen's top line, a page's
  tile in a section's strip, a look in its card, an icon of one's own in the picker). Both have one set of keys and ends: Enter and a
  press elsewhere keep, Escape gives the old name back and shuts nothing else, an empty name is refused and said, the same name changes
  nothing, each end comes once. The field's name is said here in the language in use. In a tile that is a link a press in the field follows
  nothing and the words are chosen with the mouse (the tile is not dragged meanwhile).
- **Where names are typed**: the home (a presentation, a slide that stands by itself, a dashboard: `docRen` through
  `PORTAL.shell.documents.name`; a folder: `fdRename`; a tile while arranging: `frRename`), the editing screen (the top line, the strip's
  head, a slide, a section, a row of the list of everything, a step over its chip, a look), a dashboard's title and tabs,
  a saved view of a dashboard and of a slide, the show's list (its pencil; a press on a name, Tab to the next), a design theme, an icon.
- **An empty name never takes a given name off** (it did in four places and was ignored in three): where a thing has a name of its own
  underneath, the words say it (`needs`: "Type “…” to give its own name back.") or name the field of the panel that does; typing it takes
  the given one off.
- **The same words everywhere a name is refused (step FX20, decision 5801)**: `PORTAL.inplace` writes them and hands them to the place (`empty(w)`): "A name cannot be empty: “…” stays.", or how
  the thing's first name comes back (`own`, or `how`: a sentence that names the panel's field). A place never writes a refusal of its own; before there were ten.
- **What stays a window asks for more than a name**: Rename a column (which column). (A section of a company's build, with its three
  texts, and a built-in page's tile, with its name and its text, left with step CL8.) The window that only asked for a presentation's title
  is deleted. A row of the right panel is a property's field, not a name typed in place (a step's and a slide's Name may be emptied there).
- **On the home a rename is said with its Undo**; a name the front page had given the tile steps aside, so the new one shows, and Undo
  brings both back.
- **The guard**: `namers` (`tests/test_core_engine.py`) finds a field put where a text stood, a field for a name kept by a blur or a change
  of its own, and a node made writable outside the typing of a slide's texts and tables (and the two files the code cleanup deletes).

## The small things made one (step EN11, 23 December 2026; observation 459; the engines' audit, rows 20, 21, 22 and 26; decisions 5650 to 5654)
- **The owner (21 December 2026, row by row)**: a picture brought in: "Make it one"; the card over a chart's mark: "Just open it"; the small
  bars on a home tile: "Dashboard's colour"; two small helpers: "Join all three" (with the notices and a tile's ideas).
- **A picture brought in: one rule, `PORTAL.pictures` (`templates/pictures.js`)**. Every place takes PNG, JPEG, WebP, GIF and SVG, up to 20 MB;
  the app makes it smaller to what the place keeps, so a phone's photo is taken everywhere. `take(file, keep)` and `fit(src, keep)`; what a
  place keeps is a row of `KEEPS` (`slide`, `slidelogo`, `theme`, `ground`, `band`, `icon`, `block`, `face`, `file`, `deck`): a new place is a new
  row, never a reader of its own. What a picker offers is `ACCEPT`, the kinds in words `TAKES`. One set of words refuses a file ("This file
  does not fit here. This place takes: PNG, JPEG, WebP, GIF or SVG.", larger than 20 MB, may be damaged, no SVG drawing).
- **A moving picture** moves in the band, as a logo (observation 468) and in a slide file brought in, as the file has it; elsewhere it stands
  still as its first picture. Where it moves it is kept whole, so it cannot be made smaller: one the place cannot keep (3 MB in the band and
  as a theme's logo, 500 KB on a slide) is refused in words, never made still in silence.
- **A drawing** is cleaned by the logo's one rule (`PORTAL.filelook.htmlLogo`), never by a second cleaner; with a theme and in the band it
  stays a drawing, elsewhere it is drawn once. An icon or a shape of one's own is made from its outlines; where they cannot be taken (too
  detailed, none found) it is taken as a picture. A picture that shows through stays a PNG: it never gets a ground of its own. An emblem stays an SVG alone.
  This takes the place of the limits written in older steps (3 MB, 5 MB, 220 KB, 400 KB).
- **The card over a mark: one function, `PORTAL.kpiHost.card(root, { finger })`**: a mouse and the keys show it; a finger opens it in the
  tile on a dashboard (`tapCard`); on the home (`finger: false`) a tap opens the document at once and no card shows on the way.
- **A home tile's small bars: the chart engine's small chart, `PORTAL.smallChart` (`views/lib/widgets/small.js`)**: the engine's own charts
  draw a bar and a column's mark by it too; `wear` and `dress` lay the theme a dashboard wears on its holder, for the dashboard's grid and for
  its tile's bars alike (the theme of the view it opens with).
- **Two helpers once**: the arrow keys through a presentation's slides, its cover and closing among them (one listener, `shell/templates.js`);
  the browser's database opened by `PORTAL.dbOpen` (`templates/dbopen.js`, carried by a copy of the portal, which has no `ingest.js`).
- **The guard**: `smalls` in `tests/test_core_engine.py`; `tools/check-pictures.mjs`.

## One set of cards for a chart's options (step EN7, 23 December 2026; observation 459; the engines' audit, rows 7 and 23; decisions 5676 to 5685)

The owner (observation 459): "I don't want separate engines... I want one engine for similar objects that is used across." On the audit's
row 7 (a chart's options, made twice: the right panel's cards and the fields of the window "A new chart"): **"Same cards as panel"**. On
row 23 (a tile's chart ideas), with rows 17 and 26: **"Join all three"**, nothing to see.

- **One maker of a chart's option rows: `PORTAL.optRows` (`templates/views/lib/widgets/optrows.js`)**. The engine says a chart's options as
  plain rows in sections (`optsOf`, `widgets/options.js`); `PORTAL.optRows` alone makes each of them a row of `PORTAL.panel` (`pick` a list,
  `rows` a section's rows, `cards` the sections as cards). A place hands only what is its own: where an option's row is read as it stands
  (`now`), what its keys start with (`pre`), its ids (`id`) and how a list opens there (`menu`). The editing screen's `chMenuRow`,
  `chOptRows` and `optCards` are calls of it (a chart on a slide, a dashboard's tile, a living block's figures); the window "A new chart"
  (and "Change a KPI") is the other caller. No rule of a chart stands in it, and nothing of it goes into a downloaded file.
- **The window shows the right panel's own cards.** Its pane holds what `PORTAL.panel.build` makes from `PORTAL.optRows.cards(optsOf(d).secs …)`:
  the cards What it counts, Grouped by, Filters of its own, Left out, Numbers and dates, Targets and colours, Labels, legend and scale,
  Look, with the panel's rows, names, hints on hover, folds and heads. The window's own fields (about forty-five, ids `wg-f-<key>`), their
  groups and their styles are deleted. What it keeps is its steps before the options: Figures from (and what a change of source said), the
  title, the gallery of charts, the chart itself, what is still missing and its two buttons.
- **The cards stand in the page, under the window's slot.** The window stands in a view's own root, whose stylesheet does not hold the
  panel's look; the panel's look stays in the shell's stylesheet alone (no copy of it: the page's weight). So the cards are built in a
  child of that root's host (`.wg-cards`, `slot="wg-cards"`) and the pane holds `<slot name="wg-cards">`; they leave the page with the
  window. `PORTAL.away` (`inside`) and `PORTAL.win` (`holds`) follow a slot when they ask whether a press or the focus is inside, so a press
  on a card is a press in the window, Tab leads from the cards to its buttons and round, and Escape from a card's field is its Cancel.
- **Every option stays; what only the window had is in the description now**, so both have it: a text's own words (`note`: the form Text
  has two cards, Text and Look, its words typed in the panel's field of several lines, EN8's `lines`), and what the window said in small
  print is a row's hint, said on hover (small charts, the what-if's sliders, Say it in words, what several dimensions make).
- **The panel's rules hold in the window**, which is what "Same cards as panel" means on the screen: a row that does not apply to the
  chart as it stands is not shown (the window greyed it and said why on hover); the sections are the panel's cards under the panel's names
  and in its order (the filters are the third card, "Filters of its own", folded, its head saying how many are on: the window had "Define
  filters" first, with chips); a card folds to one line and what a reader folded is kept per kind of panel (`tile-chart`, the kind of a
  dashboard tile's chart panel, so the two fold alike); a figure is less, the figure, more; a list of more than twelve has a search. The
  panel's own rows of a place (a chart's colours first in Look) stay that place's: the window has none.
- **A chart's forms are chosen from one list: `PORTAL.headDraw.forms(button, o)` (`widgets/headdraw.js`)**: small tiles of each form's own
  drawing, six to a row, named on hover and to a screen reader, the chosen one marked, the one a tile was made in said so. A chart's head,
  a living block's kinds and a standard tile's own chart button (`formPop` in `widgets/heads.js`, "As designed" first) all ask it; the
  standard tile's own list of words (`wg-fpop`) is deleted with its styles.
- **What a chart's ideas are asked with is the engine's.** `ideaAbout(A)` (`widgets/reading.js`): what the chart's page holds as the
  register's rules read it (its measures, its groupings without the months, how many months, the column of countries a map can be drawn
  by, the forms that can show it); `ideaOk(w)`: the page's own rule for a description an idea would give. A
  dashboard's tile (`ideaOf`, `widgets/heads.js`) and a slide's chart (`idAbout`, `editor/ideas.js`) ask the same two; the ideas
  themselves are `PORTAL.ideas.forThing`'s alone, as since step AF-I. The same ideas show (a slide's chart is asked for forms alone), and step SP3's timing stands: a tile's ranked list is worked out after the tiles show (`ideaCome`, `ideaLater`, `IDEAQ`).
- **Left alone**: a table (the data build's: nothing of `canvas/tables.js`, `canvas/tabletools.js`, `editor/tables.js`,
  `editor/tabletools.js`, `widgets/tables.js`, `fcard.js`, `cells.js`, `grid.js` is changed); the window's first question where no source
  is known yet (Figures from alone, `widgets/model.js`); Needs attention, Review, Tell it as a story and Follow one thing.
- **The guard**: `chart_twins` in `tests/test_core_engine.py` (rule b: a control made from a row of `optsOf` outside `optrows.js`, a field
  of the window's own, `forTile` called outside `templates/ideas.js`, a second answer to what a chart's page holds, a list of forms outside
  `headdraw.js`), each with its planted case; `tools/check-optrows.mjs` (`tests/test_optrows.py`); the walk's block "EN7".

## One window to add a chart (step AC1, observation 493; decisions 9776 to 9783)

The owner (23 December 2026): "This screen should be a single source engine for selecting or adding a tile, be it in a presentation or
dashboard." "Do not change anything in this screen from how it is today, except by giving an option to choose a data source. The right
panel, the functionalities, the options, everything still remains for the user to decide." "No, I don't want to have an option to create
data source. Charts have to be created either from existing types or through an existing data source." Chosen: "Charts and figures" go
through it; text, shapes, pictures, blocks and steps keep their own buttons.

- **One window, `chartWin(into, form)`** (`templates/editor/drawing.js`), on slides and on dashboards (a dashboard is lent it, `ASKS.chart`):
  Chart on the bar, a chart's "Figures from…", a text or a picture changed into a chart, and an infographic of the Blocks gallery that is a
  chart (9776). On its top two ways, the chooser's cards of a way to start (`size: "way"`, step NW1). Nothing opens a second window (9777).
- **Add an existing chart**: a row of every dashboard (`PORTAL.farDashes`; a key counts what is ticked there), under it the chosen one's
  charts, figures and tables of figures drawn live as they come into view, with those of other pages that stand on it (`farTiles(k, true)`);
  the search, one or many ticked across dashboards, Live or My own copy as before (step AM1). On a dashboard its own is lit; on a slide none is.
- **Create a chart**: the engine's one builder (`PORTAL.farNew`, `openWin`) standing in this window by `ask.pane` ({ put, told }): the place
  gives the room and the foot, the engine the rest, the same for every form, card and row (9778). The title stands first; under it "Data
  source", `PORTAL.farField`, a list on the one menu with **nothing chosen**, a search from nine on; the forms, the chart and the panel's
  cards show once one is chosen (9779). A title typed before, and each way's own choices, are kept. A block's and a shape's figures ask the
  same builder in a window of its own.
- **Two lists, so nothing stands twice** (9780; the deep dive's "Orders" twice): the row holds dashboards alone, the list data sources alone
  (`PORTAL.farSources(mine, now)`), each once with its rows, two of one name with their file. A dashboard's own source stands first, marked
  "This dashboard's own", under the dashboard's key: the chart is the dashboard's own tile and follows its filters. A chart made on a slide
  is the source's (`farWhere` leads "Open its page" to a source's own page where it stands by itself).
- **Nothing is read or counted before it is chosen** (9781): opening the window makes no page ready; `farPages(true)` reads no row,
  `PORTAL.farReady(k)` reads those of the one chosen. A press on Chart no longer waits for every source (`PG_LISTS`, `shell/documents.js`).
- **Deleted from the code** (9782): the row "One of its columns" and the card "A new chart" of this window, "+ Bring figures", a file of
  one's own and figures typed there (`chOwnFile`, `chTyped`, `chTook`, `chNew`; `MAKES.figures` of `bringin.js`). Kept, as others use them:
  `byCol`, `cols` and `PORTAL.farCols` (the New screen's "From what you have"), `PORTAL.inserts.column` (a dashboard made from its source),
  `PORTAL.figuresWin` (Edit the figures).
- **The chooser gained two small things** (9783): `group.off()` puts a group away for now, `search.at` stands the search over a group and
  leaves with it; `.cz-keys` marks a place that hears its keys itself.
- **The window goes with the page under it**: another address (the browser's Back, a link) shuts it as its Cancel. It listens itself
  (`left` in `chartWin`), not `PORTAL.win` for every window: the Download window stands while a report walks the pages by their addresses.
- **The guard**: `chart_twins` of `tests/test_core_engine.py` (`CHART_WIN`, `FAR_NEW`); what the two windows had is `tests/addchart_cases.json`,
  read from them before they were made one, each form, card and row found again by the walk's block "AC1".

## Nothing made on a slide is lost (step HF6, 25 December 2026; points F343, F426, F425 and F418; decisions 6060 to 6069)

The search of presentations (`docs/briefs/hunt-c-found.md`) found four ways in which a slide's editing screen lost what was made: a reload
or a closed tab within half a second of the last key, and steady typing never kept until its first pause (C-1); Undo greyed once another
slide was opened (C-5); a thing cut or copied on one slide that no other slide could take, and a cut gone for good (C-4); two tabs on one
slide, the later writing its whole slide over the other's, and a new slide of one tab dropped by the other (C-3). Each cause is mended where
it lives, by one rule for one thing.

- **One hearing of "the page is hidden or goes away"**: `PORTAL.unsaved.leaving(fn)` (`templates/unsaved.js`), told after the sheet's keepers
  wrote, `fn(going)` with true as the page goes away for good. Whatever keeps a moment after a change asks it; no other script listens for
  `pagehide` or `visibilitychange` in order to keep something. A slide's editing screen asks it as it opens (`keepGone` in
  `templates/editor/head.js`) and keeps at once what waits; the keeper's script comes after the shell, so the screen waits for it by
  `PORTAL.late.of`.
- **Nothing waits longer than two seconds** (`KEEP_LATEST`): `keep()` starts its 400 ms again at every change, as before; once the first
  change not kept is that old (1.6 s) as the next comes, the slide is kept in the next idle moment (`save(true)`: without the strip's small copy, drawn
  once nothing more came), at most 200 ms on, and no further key puts that off (`E.keepDue`: keys closer together than that called off every one). The time of a key is unchanged; a step that touches `keep` measures it again on a slide of 80 things in a presentation
  of 120 slides, before and after.
- **A slide's line of steps outlives its screen**: `lineAside` as the screen shuts, `lineBack` as the slide is opened next (`LINES`, forty
  slides at the most, for as long as the page stands), only where the slide as kept is what the line ended at (`sig`, as `keptSig` says it;
  a cover or a closing by `DKE.raw`). What was done with slides meanwhile is laid on the line as marks (`{ hist: 1, h: the step }`, made
  by `histStep()` wherever the screen takes such a step); `undo` passes over a mark whose step is no longer the last of the page of slides'
  line (`SL.hist.at`), `redo` cuts where it is no longer the next (`SL.hist.nextAt`). The line carried over a screen that opens afresh
  under a step (`CARRY`, step PS1) comes first, as before.
- **What was cut or copied waits for every slide**: `HAND` beside the screens (the things, when, and what the screen knew of the browser's
  own clipboard: `mark`, `markAt`), set by `handKeep()` at a copy, a cut and a paste of cells, taken by the screen of a slide of one's own,
  a cover or a closing as it opens. The paste's one rule: on the page it was taken on (`same`: the same page and the same slide, `key`)
  a little aside, each one further; on another slide where it stood, a second one there a little aside (`src.on`). A design theme's
  screen and a dashboard's keep their own.
- **One rule of joining what two tabs made**: `PORTAL.join` (`templates/join.js`, pure; `tools/check-join.mjs`, `tests/test_join.py`):
  `three(base, mine, theirs, said)`, `order(base, mine, theirs, stays)`, `pictures(base, mine, theirs)`. What one side alone changed is
  that side's; what both changed is joined part by part (records key by key, lists of records by their ids, lists of names in the order
  both tabs come to); changed on one side and taken away on the other, it stays as changed; what cannot be joined is mine and counted
  (`said.both`). The slides' store, the two lists and the editing screen ask it; none joins by a rule of its own.
- **THE ONE RULE OF TWO TABS** (the coordinator, 25 December 2026: "write down [...] the one rule all these must keep (what is kept first, what
  is joined with what, who wins, what is said)"), held by every branch that writes, takes in or gives back:
  1. **Kept first**: what stands in a tab and is not kept yet is never let go. Nothing opens a screen afresh, or takes a page, a list or a text
     in its place, before it is joined and kept.
  2. **Joined**: always three values, by `PORTAL.join` alone: what the other changed (from, to) and what stands here. Never one whole laid over another.
  3. **Who wins**: what one tab alone changed stands. Of one value both changed, the later: in a list the change written last, the same for every
     tab; in an open screen what is not kept yet, else the other tab's.
  4. **Undo**: a step takes back what it did itself; what another tab made since stays. What gave way here is a step of its own.
  5. **Said**: where a value gave way, or a thing deleted there is kept here, a line says so, with the way back.
- **What every tab holds and writes whole**: `PORTAL.join.tabs` (`TABS`, `tabKept`, `tabHear` in `templates/shell/slides.js`) for `portal.slides`,
  `portal.decks` (a presentation's own sections, cover and closing in it), `portal.notes`, `portal.story` (captions) and `portal.show` (how each slide
  comes in). A tab cannot see whether the other had taken in its last write, and guessing it (by what was written over, by the clock) lost a slide
  in six rounds of six as both wrote at once. So beside each writing stands **what it changed** (`<name>-by`: whose, the how manieth, the change, the
  sum of the whole, how far each tab's changes are in it), and every tab lays each change once, in the one order the browser tells the writings,
  its own in their place: all come to the same value. A whole that lacks a change is written again by a tab that has it. A tab opened between a
  change and its whole takes the next whole; a writing nobody announced (Restore, the app of an earlier version) is taken as what it changed.
  The names `<name>-by` are this browser's (`LOCAL`), in no backup. What a kept list names and this page's does not hold (a slide deleted
  meanwhile) is left out of what is held, never out of what is written. A new thing of this kind is one call of `tabKept`, never a joining of its own.
- **A list written by another way in this tab is a change of its own, made now** (Restore, a workspace from a drive, the example given): the shell's seam on the
  browser's storage tells it (`TABS.over`, `gone`, `settle`), so it is later than all it replaces, for every tab, also where its text is one that stood
  before. (A second tab knew the restored text from before the deletion and wrote the deletion over it: a presentation did not come back.) What
  this tab holds in memory until it is loaded again is no change against it.
- **A field in hand is never drawn anew** (`PORTAL.inplace.wait(box, again)`): the strip while a name is typed in it, the panel while a field of it is, the page of
  slides and the theme another tab gave ask it before they draw what another tab changed, and draw it once the field is let go. (The strip was drawn
  anew as the other tab made a slide: the name was cut off, and the next Backspace deleted the slide.) Whatever draws a list because another
  tab changed something asks it first; a slide whose name is being typed counts as changed here.
- **What is held against a deletion**: `tabHold` (a slide, a cover or a closing open here with something made on it), a change of this tab's own.
- **A slide's canvas in the database**: `cvSave` writes a slide only where the database still holds what this tab takes it to hold (`was`,
  asked inside the same writing); one held back (`cvLost`) leaves the journal, is read again by `cvSync` and joined against `cvSure` (what
  this tab last knew the database to hold), then written. `cvSync` joins likewise a slide whose own writing is on its way
  (`cvStored[id] !== cvSure[id]`); every other slide of another tab is taken as it is, as before. A whole presentation carried in
  (`clear`) asks nothing.
- **The editing screen**: `tabIn()` (`templates/editor/head.js`), told through `PORTAL.shell.stored` (its second word: it came from
  another tab) and asked before every keep: `E.baseCv` and `E.baseLine` are the slide as this screen last kept or read it; the three are
  joined as pictures (`keptDoc`, `picOf`, `PORTAL.join.pictures`), put back by `docPut` so that an untouched thing stays the very thing
  it is (words being typed go on), drawn by the part; the other tab's work is laid under every step of the line and under the typing's
  own start; what this tab had not kept is kept with it. Another theme given there (`E.wearTo`): the slide is
  kept as wearing it from then on, typing goes on, and `dress()` puts the theme on where the screen stands, under every step, once no words, crop or
  gesture is in hand; the screen never opens afresh for it. A step of this tab's own that changes the page under the screen (`onHist`) keeps what
  waits first (`keepFirst`). The speaker's notes the same (`ntFar`): shown at once, the later stands, this tab's words one step of Undo.
- **A step of the page of slides taken back** (`stBack`) is laid on what stands now (`PORTAL.join.three`: from, to, now): a slide changed in place, a
  section, a cover given the theme's page again; what was made on them since, in another tab too, stays.
- **A thing both tabs changed** (the coordinator's word, 24 December 2026: "where both tabs changed the same thing the later is kept and
  the line says so, and Undo in the tab that lost it brings its own back"): what this tab has not kept yet is the later and stands
  (`got.both`, "Changed in another tab too: what you changed here is kept."); where the other tab changed a thing this tab made or changed
  in this visit (`lost` in `tabIn`: a step of its line holds another form of it), the other's is kept, this tab's own form is pushed as a
  step of its line (`own`), and the line says "Changed in another tab: the later change is kept. Undo brings yours back." with its Undo.
- **A slide deleted in one tab and changed in the other** ("never lost in silence (keep it, say so)"): `tabsIn` asks the open screen
  (`PORTAL.editor.current().changed()`: something waits to be kept, is being typed, or stands on its line); such a slide stays in the
  list and in its presentation and `cvSync` writes its canvas again (gone in the database, standing in this tab's list); "Deleted in
  another tab and changed here: this slide is kept." One that is only open goes: the screen moves on by the shell's own landing
  (`opLand`) and says "This slide was deleted in another tab."
- **A list kept in an older form** (the first review's finding 1) goes through the list's own cleaner before it is compared, whole (`dkTidy(list, true)`),
  and records are compared by value (`same`), whatever order their keys were written in.
- **A presentation's cover and closing open in two tabs** (the reviewer's finding 3): `tabIn` for `E.dk`, against the page this screen
  last kept or read (`E.dkWas`): joined as a slide is, with the same words and the same Undo; files of its own given in the other tab are
  read again (`DKE.reread`); a page taken from another theme is put on by `dress()`. Deleted there, it is kept where it was
  changed here and goes where it was only open, said as for a slide. Until then the other tab's keep opened the screen afresh and what
  waited to be kept was gone, and an Undo here took the other tab's work away.
- **The guard**: the presses of F343, F426, F425 and F418 (`tests/points.json`; the words `slowly`, `tab` and `shut` of
  `tools/points.js`); `tools/check-join.mjs`; the walk's blocks "HF6", "HF6b" and "HF6c" (two real tabs
  that write at once, many rounds, what was made counted against what is kept).

## Two tabs never take each other's work (step HF13, 25 December 2026; points F672, F650 and F665; decisions 6123 to 6126)

HF6's one rule of two tabs held a slide, the lists of slides and presentations, the notes, the captions and the show's choices. Everything else a person makes
was still held by each tab, or read and written anew, and written whole: the tab that changed something last took the other's work with it. The worst was
the folders of the home: every tab held them and wrote them 0.4 seconds after ANY change in the app, so a folder made in one tab was gone as soon as the
other did anything at all, hours later too. The rule is widened, never a second one beside it.

- **A list or a table in the browser's small store is said to the one rule by one line** (6123; `tabWay` in `templates/shell/slides.js`, `way` of `PORTAL.join.tabs`):
  the folders and what is filed in them, a dashboard's arrangements, saved filters, actions and decisions, the activity, the home's arrangement, the order for
  Present, page names, Settings, the lists of sources, themes, Recently deleted, measures, icons, shapes, the basket, plans, boards, a slide's views. No writer changes: the shell's seam on the store
  hears every writing, holds what was changed against what that writer had read, and writes what stands with it. A part that holds such a value in memory hands `now` and `take`;
  one that nobody holds is not read before it is first written, so the app opens no slower. A new thing of this kind is one line there.
  - **What another tab changed is told a moment before the store holds it** (its mark comes first): whoever draws it again draws it from what the rule holds, never after asking whether the store's text differs
    (`PORTAL.docsAgain(true)` for the folders of the home; the first folder made in another tab was not shown until something else changed).
  - **What is said of a change holds what is new, and no more** (`wire`, `whole` of `PORTAL.join`): what did not change is left out ("as you have it"), a large thing that went is named by its sum, and the
    tab that hears it completes it from what it holds, to the very change it was; what it cannot complete it takes from the whole. The browser's small store is full at some five million letters: a dashboard's
    record twice in the note refused the fifth photo of a person working in one tab alone. The lists step HF6 knew (`open`) are said in full, for a tab from before this step hears those too.
  - **A note never refuses the work** (`room`, asked by the seam on the store for whatever name finds no room): first every note is shortened, then the writing is tried again; only then is it refused, in the words of before.
  **A writing refused for good was none** (`refused`): what the rule holds is what stood before it, and the other tabs, which heard of the change, hear that it is taken back; else the refused photo came back under
  Undo and Delete, and everything after it was refused with it. **"Saved" is said only of what is kept**: a dashboard's engine says whether it is (`kept`, `KEPT9`), the top line of the editing screen asks it; the
  home's folders and arrangement, whose writers say nothing, are said by the seam (`says` of `tabWay`).
  - **One reading, no text made twice**: what stood under a name is read once a writing for all who ask (`old9` in the seam), and `whole` says that what a part writes is what it holds, letter for letter (the
    activity); the budgets of a slide's change (`strKB`, `readKB`) stand where they stood.
  - **`one(at)`**: a place whose value is one value (a filter kept with a view, where a tile stands, what it is grouped by) is never joined within: the later stands whole, or two
    filters would become a third nobody chose.
  - **A tab left open from before this step** writes whole and says nothing. What it changed is taken; what other tabs made since they began to listen is laid under it and written again: rather a thing back
    that was taken away there than one lost. With no newer tab open nothing can be done for it.
- **The same dashboard in two tabs** (6124; `templates/views/lib/widgets/twotabs.js`): what stands is asked before every keep (`farIn` in `persist`) and heard as another tab keeps (`far`), joined view by view and tile by
  tile, drawn at once unless a hand holds something (`PORTAL.shell.tabs.busy`). Every step of the dashboard's line has the other tab's work laid under it (`LINE.lay`), so Undo takes back this tab's own alone; of a tile both changed, value by value (`worth`: its name, its place, each value of its look; a tile only pushed aside here and named there is no clash), what stands is
  the later one's, said, with Undo. A dashboard's first own view has one name in every tab (`firstId`): two first changes stand in one view, and what they have in
  common is the dashboard as built (`built9`), named as what the first change starts from and never said as a change itself (`farFirst`, `from`): with nothing in common the later tab's untouched tiles stood over what the other had changed.
  "Not there" and "as it was built" are one value for the rule (`as`): the one change taken back takes the record away, and what was taken back stood again as soon as the other tab had changed anything.
  A dashboard and a design theme's screen start each keep from what the rule holds, never from the store's text (`hand`, `holds`; `thNow`, `thValues`): another tab may just have written there without having heard of a delete here.
  **What is kept is the form that is read** (`tileRead`, `recOf` in `kpi.js`): a text, a shape, a table or a picture just made holds less than the same tile read back; two forms of one tile read as a change,
  and a change stands over a removal, so Undo and Delete did nothing. Tiles both put in one place are set apart by `PORTAL.places.apart`, the same in every tab. A tile's id ends in
  three letters of chance.
- **A record of files is read, joined and written in one act of the database** (6125; `join` of `PORTAL.ingest.keep`; `PORTAL.join.files`): a cover's and a closing's own files, a design theme's, the default theme's, the band. A page names a picture and
  a logo by the number of its place, and two tabs gave their new ones the same number: the one written later stands in the next free place, and what that tab made with it names it there, on the page and in every step (`filesLay` in
  `templates/editor/head.js`; `E.far9`: which things got their number from the other tab). No place left: said, never put over the other's. The database tells no other tab, so the store says it in the small one
  (`portal.records-by`), and `recFar` reads the record anew where it is held.
- **A design theme and the front page's band open in two tabs** (6126): a theme's values, its three pages and its sections (`tabTheme`), the band's things and its ground (`heroJoined`), joined as a slide is, with the same words and the same Undo.
- **What refuses instead**: a data source with its checks, column kinds and looks (step WB1b: "saved in another tab since", nothing written).
- **The guard**: `tools/check-twotabs.mjs` (`tests/test_twotabs.py`; two real tabs, at one moment, 0.3 and 1.5 seconds apart, both ways round, one slow, a third from before this step with `--old`), rounds of chance in `tools/check-join.mjs`, the presses of F672, F650 and F665 (F650's tells the two pictures apart by what they hold: with the fault both stood, the one file twice).
- **Its limits**: a tab shut within the few thousandths of a second between a picture's writing and its new place being named; the default theme changed in one tab in the very moment its files are kept in another.
