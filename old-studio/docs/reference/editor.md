# The editing screen, a slide's editing screen, and one experience for every presentation: reference

Word for word from the instruction file as it stood before step RS1 of `docs/plan-restructure.md`, then kept up to date by each step. The rules in short, with the paths they apply to: `.claude/rules/editor.md`.

## Design themes (continued)

- **The editing screen** (steps S4 to S9 of `docs/plan-editor.md`; **in the menus since S9**: the Design themes list opens it, and the
  slides wear the default theme): `templates/editor/` (`PORTAL.editor`, its
  own script `#shell-editor`) and `templates/panel.js` (`PORTAL.panel`, `#shell-panel`), after the shell, app only (not for a viewer,
  not in a file, not while presenting); their look is the block "the editing screen" at the end of `shell.css` (the stage's sample
  tiles in `styles/portal.css`). The way in is the Design themes list, through `PORTAL.shell.themes.edit(id)` (Standard opens a copy, "My theme"). One
  full-window layer: the top line (Back, "Design themes › <name>", Saved, Undo, Redo, Rulers, Grid, Sample content, **Preview**
  (`#ed-preview`, since step TH-G: what the theme designs, with sample content, in one view over the screen, never a slide of one's own:
  "A design theme's Preview" at the end of this file), Done, the panel), the strip of the theme's cover, main and closing pages as live drawings (from 1180 px; a narrower window
  has them as a row of buttons at the room's top), the stage (the slide drawn by `PORTAL.canvas.draw`, rulers as slim bands with their corner's menu, in the unit chosen, and a grid
  of half an inch, a centimetre or 36 points: see "The rulers, and lengths in a unit" below; zoom, in the middle of the room the open panel leaves free: the panel keeps its room in every window wider than a
  phone, so the slide is never under it; **since step N6 two dividers of the app's one divider size them**: the strip from today's 192
  pixels down to 120, its drawings smaller, and dragged fully to the left put away, a handle of 14 pixels at the edge (`#ed-sback`) bringing
  it back (`#ed-dv-strip`, none below 1180 pixels); the panel from today's 380 pixels up to half the window, its rows widening with it
  (`#ed-dv-panel`, none on a phone); remembered on this device, one width for every editing screen), the insert bar in the component kinds' chips (**no chip acts before its own step**: Text, Shape, Picture, Icon and Logo act
  since S6; Table acts on a slide since S13a and says "Tables stand on slides" on a theme's page; Chart says "Charts stand on slides" there and makes a live chart on a slide since S14 (see "A chart on a slide"); it stands whole in the free room: where the room is short its chips take only their words' width, then
  the last ones fold into More, a menu of the app's own whose lines do what their chips do, `fitBar`), and the Properties panel: the theme's
  **Look** when nothing is chosen, a thing's **Size and position** when one or more are. A click chooses, Shift adds, a marquee
  takes what it covers, eight handles, a handle that turns, smart guides (since plan step S6b: see "Smart guides and same-size
  snapping" below), a tenth of an inch where nothing is near (Alt free), the keys, the right-click menu,
  Undo and Redo of fifty steps (a step holds the theme's files too: a picture taken back or given again is written to its record);
  things may lie on one another (the old no-overlap rule is not kept). What is changed is kept 400 ms
  later where the theme's values always were (`PORTAL.shell.themes.load`, `.save`), its canvases as `canvas` (a theme kept before the
  canvas is carried at boot, its plan removed; one taken in later, from a backup or the shared store, when it is opened); Done sends
  the default theme to the shared store as the old Save did and **lays it over the slides at once** (`PORTAL.shell.themes.apply`), opening
  the page afresh only for the Title, the brand colour and its shades, a default swapped that needs it and a change of the main logo
  (the front page's band reads it as the page opens; decision 217); while the screen is open, settings newer in the shared store wait. **A panel is data**: `PORTAL.panel.build(host, sections, ctx)` draws rows (text, number, pair, row of buttons, place,
  switch, colour through the Colours window, font through the app's font list, slider, file, button, turn) with one type scale
  (14/500 names, 14 values, 12.5/500 labels, 12.5 notes, the rows of buttons' 12), one label column measured per panel and
  language from the labels' own words (88 to 176 px since step N3, never more than 47 parts in a hundred of the panel), every field starting and ending at one place (since step N3 no room is kept at the right: a changed
  value's arrow stands at the end of the row's name), **no word cut**: a sentence field grows to every word it holds
  whenever its width changes, a colour's words take a second line where a narrow phone has no room, a label or a choice too long gets
  shorter words in `WORDS`, a short choice that an icon says is icons alone (Fit, Controls); a switch never a tick box, a field named
  for a screen reader in the language in use (a text field
  by its label, a pair's fields by their own words), a value set by hand marked with its arrow, which gives back **the value the
  theme follows where nothing is set** (`follows` from `PORTAL.shell.themes.load`: the house's, or the slides in use for a theme
  carried from them), so a theme nobody has touched shows no mark; **a new panel is a list of rows, never markup of its own**.
  **Since step N3 one layout for every panel** (the owner's observations 81 and 87, the mock's sections 9 and 14; decisions 1006 to
  1017; the block "one panel layout for the whole app" of `shell.css`): **every row is one line**, its name at the left and its control
  filling the column to the panel's edge, so every control has one width and ends at one place; what belongs to a row but is no control
  (the give-back arrow, a pair's lock) stands at the end of its name (`nameOf`); **every figure is less, the figure, more**
  (`.pl-less`, `.pl-more`; a pair too, which keeps a width of its own at the panel's edge, `pn-pr`) and **its unit stands once, in the
  row's name** ("Width (pt)": `.pn-lu`, never translated; a gradient stop's figures, which have no row, keep theirs, `uin`; on a panel
  too narrow for the names with their units they stand beside the figures, `pn-nou`); **a file is one line**: with none, a control of
  its name and the upload icon ("Upload a picture", `empty.name`; a file dropped on it is taken), with one, its small picture, its
  name, Upload another and Remove, what it is on hover; **a sentence of explanation is said on hover** (a section's `note`: a quiet
  mark beside the card's name, `.pn-info`; the sentence stays in the card for a screen reader, `.pn-sr`); **picker tiles are small and
  as many to a row as there are**, up to six, more in even rows; a picker of four or fewer with a name of its own stands on its row's
  line, beside its name; where a word would be cut the builder takes, in order, the card's whole width, words a step smaller, fewer to
  a row (`fitTiles`, again whenever the words change: the language in use), never a cut word; **the house corner, 9 pixels,
  everywhere**. The type scale gains a tile's word (11, 10 where tight). **A new row gets all of it from the builder; a row never sets
  a width, a corner or a unit of its own.**
  **Since round step R3 every section is a CARD** (the owner's observation 56: "too long, too much scrolling", "looks like a plain
  form", "the icons are too small or unclear"; the mock's "A · Cards with visual pickers"): a soft card whose head says its name and,
  at its right, its value in a few words ("Brand · 100%", "Solid · 1 pt", "6.4 × 2.7 in": a section's `summary`, else the first two
  rows that can say a value; `say: false` leaves a row out, `summary: false` says nothing); **every card folds to that one line** on a
  click of its head, the data's `fold` says where it starts and **the reader's own choice is kept per kind of panel on this device**
  (`portal.panel`; `build(host, sections, ctx, { kind })`). **Visual pickers are kinds of row of the one builder**, owing nothing to
  slides or themes: **tiles** (`seg` with `tiles: true`: each choice its drawing large and its word under it, `cols` to a row; `on`,
  `act`, `off` make tiles that act: the Effects' tiles), **words** (a grid of buttons with words, each acting once: Arrange), a colour
  row's **swatches** (the theme's colours as circles over its button: a fill's), and the slider with its figure beside it; a visual
  picker stands under its name, as wide as the card (its name for a screen reader alone where it is the card's own; `dkey` where two rows
  set one key). **What is tiles**: the owner's five icon rows (Gradient drawn as fills, Border kinds drawn as lines, Fit text, Direction,
  On click's Does) and their twins (a line's dash, a picture's fit, the blend mode, a table's gradient, borders, direction and pen dash),
  Corners (Square, Soft, Round, Pill over the exact figure) and Effects (None and one small square wearing each kind; a tile puts it on
  or takes it off; the + stays); a toolbar's rows that a reader knows as icons stay icons (weight, style, alignment, case, bullets,
  arrowheads). **A shape's panel**: Fill (its colour: the default and Pick a colour since step N4, gradient, second colour, opacity), Border (its kind,
  colour, width), Text in the shape (folded), Typography (folded), Effects, Advanced, Arrange, Size and position (last, folded, saying
  its size). **Arrange is words in a grid, no icon** (observation 46: Order: Bring to front, Send to back, Bring forward, Send backward;
  Align: Left, Centre, Right, Top, Middle, Bottom; Distribute: Across, Down; Group: Group, Ungroup; greyed where they do not apply, a
  part of the theme's Order and Group too). **The panel's head carries the thing's icon, name and where it stands and its quick actions**
  (`headActs` in `editor/`: Copy the look `#ed-brush`, Duplicate `#ed-hdup`, Delete `#ed-hdel`, where the thing allows them). **A
  new row that shows a choice is drawn as what it does where a drawing says it**, through these kinds, never markup of its own. In a
  window of 900 px or less the top line shows the state of what is kept as its icon and what is said for a moment in a pill under the
  row of the three pages (a phone: under the insert bar), never over a control; a phone's panel is a sheet from below. This device
  keeps the screen's own choices (`portal.editor`, `LOCAL`).
  Its words speak French and Spanish (`WORDS`); the pages are "Cover page", "Main page", "Closing page" ("Cover" alone is a
  transition's word there). Walkthrough blocks "The editing screen's frame" (`ED_OPEN`; the marquee and the logo box read where the
  page puts things; the screen measured from 1440 down to 761 px in three languages, More's menu) and "The panel's words fit"
  (`PANEL`, in three languages, at 1440, 800, 390 and 360 px); the choices taken are decisions 67 to 85 of the plan, 86 to 91 in its
  first fix round, 92 to 102 in its second and 103 to 107 in its third.
  **The main page's own things (step S5)**: a click on the title or the subtitle opens Typography (family, size, weight as five
  "Aa" in their weights, style, colour, highlight, case; "As the Look has it" in its head), Paragraph, Size and position and Box; the
  page number its reading (3, 3 of 8, Page 3), where it starts, "On the cover" (off until chosen since step PS1: the cover is then counted), "Show the page number", its words and
  place; the main area its guide's panel: its Box and words, which dress the tiles in it on a slide (the old ribbon's format of Main,
  `mainCss`; `frameOf` keeps its whole format, its weight as set and a border that is none; the stage's sample tiles wear it). **Where
  the main area sets nothing its panel reads what its tiles wear** (the Look's tile corner and padding, 10.5 points, the tiles' own
  colour, fill, border, weight, alignment and line height: "As the tiles have it", "Auto"; `fdef` in `editor/`), so whatever is typed
  is kept. **The Logo chip acts on the three pages** (its tool: a drag draws a logo box, a click places one at its own size, the chip
  pressed again in the first free place; eight to a page; a logo box keeps its shape) and, on the main page, **the Shape chip's first
  line is a place for content** (twelve; the shapes follow it since S6), put beside the main area where there is room, else inside it and said
  so. **A logo box is upload only**: its own file in its panel or dropped on the box (the logo reader the old screen had, `coPic`,
  `PORTAL.shell.themes.logo`), else (since round step R1: no company's logo stands in by itself) "Drop a logo" on the
  screen's layer (its icon and words where both fit, else its words, else its icon); its files join the theme's
  `logos` by their place, and the main logo (`logo`) is the file of the main page's first logo box that holds one. A colour chosen that
  is one of the theme's is kept by its token's name. The panel builder gains a row of things on or off (`flags`), icons drawn as words
  (`glyph`), words and icons each as wide as they need (`pn-mixed`), a file's tile as wide as its section (`wide`) and a file not to be
  removed (`fixed`) and a figure's words where it has none (`place`: "Auto"). Walkthrough block "A design theme's Look and Main";
  decisions 109 to 126, and 127 to 132 in its first fix round.
  **Objects on any canvas (step S6)**: **Text** opens its six seeds (Text, Heading, List, Steps, Statement, Figure; a link is a
  slide's), placed by a click at their own size or drawn by a drag and typed at once, their seed's words chosen; **Shape** its quick
  gallery (a place for content first on the main page, sixteen shapes, "Every shape": the usual six families), drawn by a drag (Shift
  square; a line keeps the way it was drawn, turned across and up) or placed by a click; **Picture** its gallery (a picture of one's own,
  PNG, JPEG, WebP or SVG up to 3 MB cleaned as a logo is, kept with the theme's pictures `spics` and placed at its own shape) and, since
  plan step S11c, **Icon** the app's one icon picker (see "One icon picker"; what is chosen arms the tool: a drag draws it, a click places
  it); a picture file dropped on the slide stands there. **Typing in place**
  (a double click, Enter or F2; a second click on a text chosen): the words are paragraphs with roles and runs, read back from the
  browser as plain letters and set against what was there (`rebase`, `splice`: what stayed keeps its look, a new letter the look before
  it, a new line its line's role; a new line and a deletion across lines made in the values), Tab a bullet's level, pasted words plain,
  a text box growing to its words; **words chosen while typed take the Typography section alone** (runs; Ctrl+B, I, U); one Undo a
  typing session; a new text left empty goes away; a shape's words are plain lines. **The panels**: a text box (Typography, Paragraph,
  Lists, Size and position, Box with Fit text and Direction, Effects, Arrange), a shape (Size and position, Appearance with a gradient
  linear or radial, opacity, border, padding, Fit text and Direction, its words' Typography, Effects, Advanced: the blend mode, Arrange),
  a line (colour, width, dash, its heads), a picture (its file, Fit, **Crop on the slide**, Opacity, Alt text, Keep its shape, corner,
  border, Effects, Advanced, Arrange), an icon (which, changed in the one icon picker that opens on its settings, its Weight, Animation,
  Plays and Colour: step S11c), two or more (Arrange, Size and position); a
  title's and a subtitle's panels have Effects, a logo box's Arrange. **Effects** (the + in its head: drop and inner shadow, layer and
  background blur, four at most), **Arrange** (order, align to the slide or to one another, distribute three or more, group a unit that
  moves as one; in words since round step R3), **Copy the look** (the right-click's menu, the panel's head and, since round step R3,
  **the brush on the top line beside Undo and Redo**, `#ed-paint`, the owner's observation 52: one click and the next thing pressed takes
  the look; a double click keeps it on, ringed, for every thing pressed until Escape or the brush pressed again; shapes, texts, pictures,
  icons and a table's cells, by the same rules: `brush`, `tbBrush`, `brushTop`; on a phone the top line puts it away and the panel's head
  keeps it) and **As the Look has
  it** (the look a new one starts with). Since S9, what the old screen's ribbon gave and its panels lacked: **a Fill's transparency** is set in its own Colours
  window (`alpha` on a panel's colour row; the circle drawn over a checkerboard and said under the pointer, decision 227), and the
  title's, subtitle's, main area's, a place for content's and a text box's **Box has a gradient** (Solid or Linear once there is a
  fill, a text box Radial too; decision 228). Choices that an icon says are icons alone (gradient, fit, direction, a picture's fit, the blend
  mode drawn as two rings in that mode, arrowheads). The renderer's "Shrink text" makes words smaller until they fit (`fitWords` in
  `canvas/`); present/ draws a shape's radial gradient and its words' weight and case. The panel builder gains a row of actions
  (`acts`), a button whose words and icon follow what is chosen, a + in a section's head (`add`) and a painted field of its own
  (`custom`). Walkthrough block "Objects on a canvas"; `made()` in `tools/check-canvas.mjs` (page and store alike); decisions 133 to 155.
  **A cover page and a closing page (step S7)**: a **switch over the slide**, just over its ruler (Design from scratch | Upload a cover or
  Upload a closing, the one in force lit) says whether the page is designed here or is **a presentation file of the theme's own** (its first
  slide, read by `templates/brand.js` `one` as before and kept whole with the theme's files, `cover` or `closing` of its record; the canvas's
  `made` says which is in force and `from` its file's facts; a file kept before the canvas opens as uploaded). With nothing chosen the page
  has **its own panel** ("Cover page", "Closing page"): designed here, its file (a drop card, or its tile with Replace and Remove),
  **Appearance** (Background through the Colours window; a Picture of the theme's own, `ground.pic.p`, with Fit and Transparency), **Words**
  (on the cover Title and Presenter shown, asked when downloading, `ro` fields, and Second line typed; on the closing Title, Second line and
  Contact typed), **Shapes** (the page's things but its words, a click chooses one) and **the transition it comes in with** (`move` on the
  canvas: the show's gallery of drawings, its direction as icons, its seconds; none: as the presentation has it; the cover's in Animations,
  the closing's in This slide, which says it is always the last slide). A file's slide stood as **one locked layer** until step S8 (drawn
  as a presentation draws it, `PORTAL.shell.present.thumb`; since S8 only a slide of more shapes of its own than a page can hold stands so: more than 80 then, more than 600 since round step R6), its panel the
  file and **Animations** (each step with a presentation program's name, what it moves, when it starts and its seconds; Replay `#ed-replay`; the
  transition the file gives, and the nearest one it plays as where the show has no twin; what plays as the nearest common effect; a slide of
  another size said). The file stays while the page is
  designed here, so the switch goes back and forth; Remove takes it out; a presentation file dropped on the slide is taken in. **The slides
  wear them** (`endsOf` and, since S9, `applyTheme` in `shell/`, at boot and on Done, `PORTAL.shell.themes.apply`): a default theme's cover or closing that
  differs from the house's is written into `sl-data` as `ends` (its objects, ground and picture, transition, the files it names, the
  theme's look) and is what a presentation file opens and ends with (`cvSpecial`, `endOf`, `trOf` in `present/`: the deck's title,
  presenter and date in its words) and what a presentation file holds (`PORTAL.deckfile.end`: on "Blank" of the portal's own package, `pkg`'s
  `ends`); one left as the house has it is the house's own; a file of the theme's own stands beside the portal's own package (`up`),
  grafted onto it in a presentation program (since plan step D2 there is no slide template's cover or closing to stand in their place). `PORTAL.canvas.groundPic` draws a ground's picture; `PORTAL.panel` gains `ro`, a file's `icon` and a
  section's `badge`. Walkthrough blocks "Cover and closing designed" and "A cover's animations" (rebased on the cover page); decisions 161
  to 180.
  **An uploaded cover or closing made editable (step S8)**: a file's slide in force is **the page's things**, one a shape of its first
  slide's own (`PORTAL.canvas.fromFile`, also `PORTAL.brand.objects`: a shape that holds words a text, its paragraphs and runs in the look
  the canvas holds, on a cover its title placeholder the presentation's title and its presenter's placeholder the presenter's line, both
  the download's; any other a drawing, `art`, named after its id `sp`), drawn from the file at its place over what its layout and master
  draw (`fileDraw` in `present/`: `under` at the file's own size, `file(obj)` the renderer's `o.file`, a shape's own drawing upright at its
  box, its words' insets and wrap); a slide of another size is scaled to fit, centred, and said (round step R5). Things are chosen, moved, sized, turned, removed,
  ordered and grouped as any other; **words are retyped in place**; a drawing is flipped in its box (its file's flip
  turned over in the written file) and, since round step R6, dressed (below; until then it was never recoloured), and copying one is refused in words; things of one's own may be added (the tools act again). **A strip over
  the panel** ("From your file · animations kept", or "From your file"; `.ed-from`) over the page's panel and a thing's; a file's text's
  panel is the slide's animations (as the page's panel lists them, the mock's `Cover`), Typography and Paragraph (marked against the
  file's, "As your file has it"), Size and position, Arrange; a drawing's the slide's animations, Size and position, Arrange (each has more since round step R6: below). **The animations follow what stands** (`PORTAL.canvas.animFor`): an effect whose
  thing is removed or switched off, or whose paragraph is gone, leaves the list and is said ("1 effect left out: what it moved was
  removed"); they play once on the file's layer (`#ed-up`, `.ed-play`, `data-done` when played) as the file is taken in, and on Replay.
  **The other way of making the page is kept aside** (`alt` on the canvas, page and store alike: the page designed here while the file is in
  force, the file's things as left while designed here), so the switch loses neither. **The slides wear it**: changed (`changed`, set by the
  editor against `fromFile`), it is written into `sl-data`'s `ends` with `up` and a presentation file draws it so (`fileSpecial`, its
  animations by what stands); left as its file has it, it stands grafted as before. **In a presentation file a changed one is the file's own
  slide patched** (`PORTAL.deckfile.patch`: `a:xfrm` for what moved, also a placeholder's; `p:txBody` paragraphs for what was retyped, its
  `bodyPr` and `lstStyle` kept; what was removed taken out with its effects, `prune`; a thing added with ids above the file's); a patch
  that cannot be made leaves the slide as its file has it and the export says so. **A designed page's own lines are typed on the slide too**
  (decision 167): a cover's second line, a closing's title, second line and contact, one line each (`lineOf` in `editor/`; Enter ends
  it). Walkthrough block "A cover uploaded becomes editable" (five files as a cover, the build's template as a closing);
  `tools/check-canvas.mjs` runs `fromFile` and `animFor` on every test template, `tools/check-deckfile.mjs` patches five covers; decisions 182
  to 199.
  - **The insert bar and More since step HT3** (12.5 px words; the fix of the walkthrough's narrow windows in French): a chip is 64
    pixels, wider where its word needs it ("Graphique"), a word never cut; a menu's words are given in the language in use before it is
    measured and placed (`menuAt`), so More's menu stands inside the free room in French too; the row of the three pages closes its
    buttons twice where the room is short, 8 then 4 pixels a side (`fitRow`).
- **A slide's editing screen** (plan step S11; observation 13; decisions 277 to 293): **an editor changes a slide in the editing screen,
  at every width, on the slide itself; since plan step S12b the pencil alone opens it** (a click reads the slide: see "One experience
  for every presentation" below, which wins over this rule wherever the two differ). `#slide-<id>` draws the slide's card and the bar's
  pencil lays the screen over it in slide mode (`PORTAL.shell.slides.edit(key)`, `slEdit`, `edOpen` in `shell/`;
  `PORTAL.editor.open({ mode: "slide", slide })`, `data-ed="slide"` on `<html>`; `route` in `shell/`
  shuts it when the address is no longer its slide; not for a viewer, not in a file, not while presenting). The same screen as a theme's:
  the top line (Back and Done return to the slide as it reads, `PORTAL.shell.slides.read`; the name of its presentation or section, typed
  there, and the slide's; Saved, Undo,
  Redo, Rulers, Grid, Preview), the insert bar (**no Logo chip**; Table makes a table since S13a: see "A table on a slide" below; Chart a live chart since S14: see "A chart on a slide" below), rulers
  on and the grid off (`portal.editor`: the grid's choice is each mode's own), the stage, the panel. **No board, no studio frame, no
  hand tools and no format ribbon on a slide** (observation 13d: their slide-only code was deleted by plan step D3). **On the slide**: the
  title and the subtitle are typed where they stand, one line each (a second click puts the caret there; **a double click chooses the word
  under the pointer**, which typing replaces, as a presentation program does: decision 341; **the title never names the slide since round step R2**: a
  slide's name is only what is typed in **Name**, the first row of its Slide panel (section "This slide", `#ed-sl-name`,
  `PORTAL.shell.slides.rename`), shown on the top line, its tile, the list and the trail; **an empty title says "Add a title" and an empty subtitle "Add a subtitle (optional)" on this screen
  alone**, typed they start from nothing, and an emptied title is kept empty; a slide never named is "Slide 3" by its place
  (decisions 683 to 685); a slide just made from a theme on the Templates screen reads, and the pencil then opens it with its title being typed; one made
  while the screen is open, from the strip, opens there typed at once); Text has its seeds and, on a slide, **Link** (a text whose pill leads to a page: "Leads to" and "Note" in its panel, `to`,
  `memo`); words chosen while typed are dressed alone; Shape, Icon and Picture as on a theme's pages, **a picture kept inside the slide**
  (`src`; read as a logo is, then drawn smaller until it fits 700,000 letters, `slidePic`). A live chart carried from a slide
  made before stands live where it stood and is placed and sized; a table carried from one is a table of this screen (its tools below). **The theme's parts are this slide's to change** (observation 13c: "the
  theme's parts on a slide are editable per slide"; it replaces a "Part of the theme" lock): the title, the subtitle, the page number, a
  logo box, a shape, a text, a picture or an icon of the theme's main page is chosen, moved, sized, dressed or taken off **on this slide
  alone**, kept in the slide's canvas as `own` by the part's id (`{ hide: 1 }`, or the part whole as this slide has it; `ownOf`,
  `resolve` in `canvas/`; a part changed is the slide's own until given back, and a slide that wears another theme starts from that
  theme's parts); its panel's head says "Part of the theme", once changed "changed on this slide", and **"As the theme has it"** gives
  it back (the panel's foot, the right-click menu; "Its parts" in the Slide panel for all). A part is never copied, duplicated, grouped
  or put in another order. **The Slide panel** (nothing chosen; `slideSections`, `slideCtx` in `editor/`; a list of rows
  like every panel): **Theme** ("Wears" opens the themes as cards, each its main page drawn live, the worn one lit, `themeCards`,
  `PORTAL.shell.slides.themes` and `.wearOf`; another theme keeps what stands on the slide, moved into its place for content by
  `PORTAL.canvas.rehome`, one Undo; "Change the theme" keeps the slide, opens that theme on its own editing screen and comes back),
  **Slide** (how it comes in with its direction and speed, kept where the Transitions window keeps it, `PORTAL.shell.present.look
  .setEach`; Background through the Colours window, the slide's `bg`, and under it the slide's own ground picture, `pic`, since plan step S12c: see "A layout's places and a slide's ground picture" below; Lay out in one, two or three columns or a large one and the rest,
  `PORTAL.canvas.lay`; Notes; Caption), **Where it stands** (Section; Presentation; "In the list of slides", `PORTAL.shell.present.flow`),
  **"Apply to all slides"** (round step R3, the owner's observation 47; `allRow`, `applyAll` in `editor/`, `PORTAL.shell.slides.applyAll(id,
  what)`, `slApply` in `shell/`): a quiet button under Wears (the theme: what stands on each slide is moved into the new theme's place
  for content), under the transition (with its direction and speed), under the background (its colour and picture with the picture's fit
  and transparency) and under "Its parts" once a part of the theme is changed on this slide (on every slide that wears the same theme);
  each gives just that setting to every other content slide of the presentation the slide stands in (never its cover or closing page), is
  one step of the page of slides' Undo (`histDo` with `edits`: each slide changed in place is given back whole, `slReset`) and says
  "Applied to 2 slides"; not shown for a slide in no presentation or alone in one;
  and **since step N3 as icons of the screen's top line, each named on hover** (`slideActs` in `editor/`; the owner's observation 81:
  "move them to the top row as icons"; the panel has no foot of buttons) Present, Download (the page's own Download menu for this slide,
  opened at the icon: `PORTAL.shell.slides.download`), Duplicate, Save as a layout, Save as a template and Remove (pressed twice: armed,
  it is lit and says so); in a window narrower than 1180 pixels they are one More button (`#ed-sl-more`) whose menu lists the same. **From scratch** (a slide whose theme is `none`): the
  panel says "From scratch · no theme yet" and shows the themes' cards to pick one. **A slide whose theme was removed since** wears
  the default one, as it is drawn everywhere; its panel names that one, lights it among the cards and says that its own was removed
  (`wearHit`, `wearGone`). The panels' small menus (the pages a text can lead to, the sections) are the screen's own menu
  (`ed-trg ed-tol`: a new one takes both classes). **The strip holds every slide of the presentation or the section the slide stands
  in** (since plan step S12b: see "One experience for every presentation"; each drawn small; a click opens another in the screen; Alt and
  an arrow or a drag puts one elsewhere; in a presentation its cross
  takes one out; New slide, Rename and, for one brought in from a file, Changes at its foot), **never a theme's cover or closing**
  (observation 13a). **Preview and Present play the slides only**: this slide, or its presentation from this slide, with no cover and no
  closing (observation 13b; `PORTAL.shell.present.deck`); **since plan step S12b the screen shuts as the presentation starts and the slide
  reads when it ends** (decision 387; a theme's Preview presents nothing since step TH-G). **A link on a slide that is presented, leading
  to another slide of one's own, shows that slide as it reads** (its card under the bar, whose Back is lit and leads back to the
  presentation: the owner's rule for every link on a slide;
  decision 294), as a slide reads everywhere since S12b. **What is changed is kept 400 ms later, whole in
  the slide's canvas** (`PORTAL.shell.slides.keep`, `slEdKeep` in `shell/`: the canvas first, then the engine's old record of that
  slide is removed; a write the browser refuses is said and changes nothing; the title, the subtitle and the theme on its line of
  `portal.slides`); a tile put on such a slide afterwards **joins what stands on it** (since plan step S15 written straight into its
  canvas by `slOn`: see "Every way a slide is made writes its canvas" below; under the lowest thing in the place for content while 0.8
  inches are left, else in its lower third and said; `PORTAL.canvas.room`). Save as a template and the assistant read such a slide as tiles again by `PORTAL.canvas.toFlow`; a layout
  saved from it keeps its things as objects (`{ objs, at }`, moved into the new slide's place for content). **While presenting, a slide
  that hides or changes a part other than its title's and subtitle's place and look brings its own frame**, as a slide of another theme
  does (`PORTAL.canvas.framed`). **In a presentation program a slide wearing a theme of another shape than the deck's stands in the middle of the
  deck's shape**, every thing in proportion (`ownSlide` in `present/`). The shell's windows opened from it stand over the screen and
  what the shell says is said in the screen's own place. Its words speak French and Spanish (`WORDS`), the slide's own words never.
  **The engine's board on a slide is deleted from the codebase** (plan step D3; decisions 650 to 653): `views/lib/slide.js` draws a slide
  only as it reads (its card, presented, written to a file); the board's first line (Remove, Present, This slide, Put in a presentation,
  Title and subtitle, Duplicate, Save as a layout or a template), its strip of slides that changed them, "This slide" (`openSlidePane` in
  `lib/widgets/`: its layout, ground and transition are the Slide panel's), the Title and subtitle window (`slRename`) and the walk's
  key that reached it (`portal.board`, `OLD_SLIDE`) went with it. The studio frame, the strip of hand tools, the format ribbon and the
  plus's component window stay on dashboards, on pages from files and on My dashboard, untouched; **a check of a slide is written
  against the editing screen** (`SL_EDIT`). Walkthrough block "The slide create screen"; fixtures in `tools/check-canvas.mjs`.
  (Step NW1: Save as is out of the code; "The New screen; Save as out of the code", `docs/reference/templates.md`.)
- **Every way a slide is made writes its canvas** (plan step S15; the owner's observation 16; decisions 622 to 637; `templates/shell/`).
  - **One rule lays tiles of twelve columns on a slide**, `slOn(id, items)`: the canvas's own `carry.slide` (the rule that carried every
    slide made before): on a slide with nothing of its own in rows in the Main of the theme it wears (its places for content a tile
    each); on one that holds a layout's place for text still empty, in that place, which goes; else in the room left under what stands
    there (`room`), or over its lower third, said. The canvas is then all the slide is (what the KPI engine kept for a slide made before
    goes). **The same tiles on the same slide always give the same objects.** Through it go **Put on a slide** (`slPut`; `onSlide` in
    `lib/widgets/`, the dashboard's only change: its line says "On “<slide>”" with **Open the slide**, which opens that slide's
    editing screen with the tile chosen), **a template used** (`tpUseDeck`), **a presentation brought in** (`dkMake`; `dkRedo` for
    Changes), **the assistant's presentation** (`asMake`) and **a tile the assistant describes on a slide of one's own** (`slAssist`);
    each new slide of a presentation through `dkSlide(title, lead, items, theme)`. **A new way of making a slide goes through `slOn`**
    (or `slMake` with a canvas), never the engine's record (`portal.widgets["slide-<id>"]`), which nothing writes since plan step D3
    (a step of Undo gives one back only with a slide that still kept one).
  - **The theme is chosen in each window that makes slides** (observation 16b): the Templates screen's dropdown (`thDrop`, `#tp-theme`,
    round step R4: a template used, a slide added, a description drawn there), and since step EN2 the same dropdown
    (the row of theme cards before it, `slThemeRow`, is deleted) in Make it beautiful (`#dk-themes`) and the assistant's card of a presentation
    (`KIT.themes`); the slides made wear the theme chosen and the presentation's own cover and closing are copied from it.
  - **A template brings its layout and words only** (observation 16c): no ground anywhere (`gallery/*.json`, both cleaners, the store's
    `templates`, Save as a template, a template file; one kept with a ground is read without it); the assistant's ground is left out and
    said. **The look of a slide made from a template, a deck or the assistant is the theme's whole.**
  - A slide duplicated is its canvas whole; a layout of one's own keeps what a click acts on and a slide made from it names the copies
    anew (`PORTAL.canvas.fresh`); Save as a template reads the canvas as tiles (`toFlow`) and says that a template keeps no clicks; a
    template's picture to choose is a place for a picture on the slide.
  (Step NW1: Save as is out of the code; "The New screen; Save as out of the code", `docs/reference/templates.md`.)
  - Walkthrough block "Every way a slide is made writes a canvas slide"; the blocks "Writing a slide, and decks in",
    "Templates" and "piece 9" read the canvas. **Known limits**: a template's hint words stand as ordinary words; a template's chart to
    choose stands as its hint words (saved again as a template, it is a text); a presentation made before from a template keeps the
    ground it took then.
- **Typed colours brought across light and dark: one rule, `PORTAL.canvas.reface(objs, dark)`** (plain
  values, outside the app's marks; typed colours only: a fill or a line without colour and the colour of words have their
  lightness mirrored where they stand on the wrong side; a coloured fill, a theme's token and a theme's part stay; asked twice it
  changes nothing more). It was built for a built-in page delivered as a slide (round step R8b); a dashboard's tile on a dark face
  (`tileFace`) and a table's cells still ask it. (An Organization page in the editing screen, plan step S11b, its pages delivered as
  slides of things, round step R8, and what R8 left, round step R8b, left the code with the built-in pages in step CL8: the canvas kinds
  `page` and `live`, `PORTAL.canvas.apart`, the editing screen's page mode and a page's kept layout; a record `page-<route>` and a thing
  of those kinds a person still has are read calmly. A slide of one's own made of a delivered page stays a slide: `pg: 1` on its canvas,
  it holds what a page held, 240 things, `LIMITS.pobjs`.)
  - **The theme's White and its panel as a fill** (step FX14, decision 5770): a card filled with the theme's named White is a white tile as a typed white
    is, so it turns dark with the slide; before, its words turned light on a card left white and could not be read. Words, lines and every colour stay as they were.
- **One experience for every presentation** (plan step S12b; the owner's observations 24a, 24f, 27 and 28, 10 December 2026: "A slide
  should only go into edit mode when the user clicks on Edit"; "I want one single user experience"; "keep the user experience like
  presentation program, where the user can select multiple slides and delete, with the capability to undo"; decisions 379 to 404). It wins over
  the rules of S11 and S12 above wherever they differ.
  - **A click reads, the pencil alone edits.** A slide of one's own shows as it reads (its card at the slide's shape under the bar,
    as a viewer has it: `mode` in `views/lib/slide.js` gives "page" to an editor too) after Create on the Templates screen, when a
    presentation or a Preview ends, and on a click on its tile, a line of the list of slides or a link. **The top bar's pencil** (and
    the one of the slide's bar while it is presented) **opens the editing screen** (`PORTAL.shell.slides.edit(key)`: `slEdit`,
    `edOpen` in `shell/`; a view's editor says `slide: key` and a `tip`); Done and Back return to the slide as it reads
    (`PORTAL.shell.slides.read`). **The screen is a state over the address, never an address of its own**: `#slide-<id>` and every
    page's address read. A slide of a presentation reads with its presentation's slides down its left, where it stands among them
    ("2 / 3") and arrows on its line and by the keys (`pager`, `#slide-prev`, `#slide-next`), and nothing to change it with: the row
    of tools that stood over the card (Remove, Duplicate, Save as a layout…) is the Slide panel's, the page of slides' three dots and the
    bar's (the row was deleted with the board by plan step D3).
  (Step NW1: Save as is out of the code; "The New screen; Save as out of the code", `docs/reference/templates.md`.)
  - **The sorter, one central component** (`templates/sorter.js`, `PORTAL.sorter(host, desc)`, its own script `#shell-sorter`,
    `data-part`; its look the block "the sorter" at the end of `styles/portal.css`; the description is at the head of the file). It
    owes nothing to slides: a place hands it a description (`items()` each with a key, a name, an address and `draw(width)`, `open`,
    `order(keys)`, `menu(key, keys)`, `keys { del, dup, copy, paste, undo, redo }`, `add` (dashed tiles that make something new),
    `line()` (what was just done, with its way back), `words`) and is told what was asked for; it keeps nothing. Every item is a tile
    with its content drawn small and its name under it; a click opens; **Ctrl (or Command) and a click choose one more or let it go,
    Shift and a click take the run** (a ring in the brand colour, a count); a drag puts a tile elsewhere (Alt and an arrow by the
    keys; what is chosen goes together); three dots on each tile; Delete, Ctrl+D, Ctrl+C, Ctrl+V, Ctrl+A, Ctrl+Z, Ctrl+Y and Escape,
    **which act on what is chosen, else on the tile that has the focus**. What is chosen and what was just done are said in one pill
    at the foot of the window (the tiles never move under the hand; what was done goes after eight seconds). **The one rule of
    selection is `PORTAL.sorter.pick(order, sel, anchor, key, { ctrl, shift })`**: the editing screen's strip chooses by it too. **A
    new page of tiles that are chosen, ordered and removed goes through it, never a grid of its own.** Everything that changes
    something stands between the `/*app<*/` marks: in a downloaded file it shows the tiles and opens them.
  - **The page of slides** (`slidesPage`, `deckPage` in `views/home.js`, drawn with the sorter; what it holds is the shell's to say,
    `PORTAL.shell.slides.ops.ctx(key)`: a presentation or a section, its items of kind `slide` or `dash`). **A
    presentation's tile on the home opens the page of its slides**, an address of the home view (`#deck-<id>`; the trail says the
    folder, then the presentation; a slide's trail passes through it): every slide drawn small from its canvas with its number and
    name, "New slide" at the end; its head one line (the way back, its name, the count and "Yours"; since step N2 no Present of its own: the bar's Present presents it). **A section's page (a section of one's own that holds slides)
    is the same page**: its slides ("Your slide"), a page from a file after them, "New slide" at
    the end (and "A page from a file"). (A built-in page drawn small as its slide, a copy and not a picture, `pageShot` and `pageMini`, left with step CL8.) **A tile's three dots**: Open, Edit, Duplicate, Delete and "Move to" (another
    presentation, a new one, a folder whose page is a page of slides) for a slide of one's own.
  - **The pencil opens the editing screen with every slide in its strip**, on the page of slides (the first slide chosen there,
    else the first) or on any one slide: a presentation's slides, or **every slide of the section**; a slide in no section has no strip. **The screen moves on to another
    slide of its strip without closing** (`hold()` on the screen's handle keeps its layer for the next to be built over). In the strip (`paintDeck`, `stripLi`, `stripPick`, `stripDo`, `stripMenu`,
    `stripKey` in `editor/`): Ctrl and Shift choose, Delete, Ctrl+D, Ctrl+C and Ctrl+V, a drag or Alt and an arrow, the
    right-click's menu; **the presentation's or the section's name on the
    top line** (`#ed-ctx-name`; plain words where names cannot be changed, as in the artifact without edit rights). A slide made
    while the screen is open (the strip's New slide, the panel's Duplicate, Ctrl+D, a paste) opens in the screen; made anywhere
    else it reads. **The pencil on a section's page** opens the first slide of one's own and does not show while there is none (`editFirst` in `home.js`;
    decision 401). A section's name is typed on the top line (`ctxRename` in `shell/`, kept in `PORTAL.shell.labels`; only what was changed is kept).
  - **Slides are deleted with no pop-up, and given back** (`opRemove`, `opDuplicate`, `opCopy`, `opPaste`, `opMove`, `opOrder` and
    `HIST` in `shell/`: `PORTAL.shell.slides.ops` and `.hist`). On the page of slides and in the strip alike, Delete removes what
    is chosen and a line says how many, with Undo ("2 slides deleted"); **Ctrl+Z or the Undo button brings them back where they
    stood, with their canvases, notes, captions and transitions; Redo deletes again**. One history per page of slides, **in memory
    only** (a step is what was kept before and after it and the slides it made or removed, each taken whole): **nothing of it is
    kept once the page of slides and its slides are left**, as a presentation program keeps none after closing. In the editing screen it is the
    screen's own line of Undo (a step done with slides is a step of that line, in its order). **A step taken back or given again
    puts back only what the step itself changed** (`stBack(to, from)`: the slides it removed or made, their order, the
    presentations they stood in, where they stand; the flow of slides the same way, `flow.back(to, from)` in
    `present/`; decision 409): whatever was changed since by another way (a slide made with New slide, a title typed, a
    presentation renamed, a slide taken out of a presentation) stays as it is, and a slide a step erases is first taken whole as
    it stands, so the way back gives it as it was left. **Never give a whole state back in a step's Undo**: it takes away what
    was made since.
    When the slide in the screen is deleted the screen moves on to the slide beside it that it can hold (the next, else the one
    before), else the page of slides shows (`opLand`). **Undo and Redo land by
    the slides as they stood just before the step** (`histKeys`; decision 405): a copy that Undo takes away again (after Ctrl+D or
    a paste in the strip, which opened it in the screen) leaves the screen open on the slide it was made from, never shut. A
    presentation's last slide deleted leaves the presentation, empty, with its "New slide" tile; **the bar's Present on a
    presentation with no slide says so** and never opens the portal's own Present window in its place (decision 406). **A new
    operation on slides goes through `histDo`**, so it is one step of that Undo.
  - **Archive and Recently deleted, for any document of the home** (`PORTAL.shell.shelf`: `can`, `kind`, `has`, `archive`,
    `remove`, `restore`, `purge`, `open`, `where`, `count`; what is kept and the seven days are `PORTAL.workspace.shelf`, as
    `portal.shelf`, `{ v: 1, archived: [], deleted: [] }`, the workspace's part `shelf`). **A kind of document is a description**
    (`shKind({ kind, match(key), take(key), put(doc, key), drop(doc, key) })`): presentations and single slides of one's own are
    one; dashboards join later with one
    more. (A section of the build as a kind of the shelf, and Settings > Original presentations > "Bring back the original", `#set-original`, left with step CL8.) A document put away is **taken out of what is kept and held whole on the
    shelf**, so the list of slides, the sections' pages, the flow and every file need no rule for it. A presentation's three dots
    on the home: **Archive** (off the home at once, "Archived" with Undo; Unarchive brings it back) and **Delete** (no pop-up: to
    Recently deleted for seven days, "Moved to Recently deleted" with Undo; the old Remove). The home's tool row shows a button
    with the count only while something is put away (`#docs-shelf`): one window, two parts, each with its count; an archived one
    with Unarchive and Delete, a deleted one with its days left, Restore and **"Delete now", which alone asks** (a small window,
    Cancel first: it cannot be undone). **What is past its seven days is removed the next time the app is opened** (`sweep(now)`:
    this browser's own, there is no server), with its slides and what a file kept for it. A document put away keeps an address
    that says where it is and offers Unarchive or Restore (`shelvedPage` in `home.js`; a viewer who reaches such an address reads
    where it is and gets no button: decision 407). Not for a viewer, not in a file.
  - **Known limits**: on a phone the page of slides stands in one column; dashboards are not on the shelf yet (observation 19a); the walk's first lines (a tile renamed
    through its three dots) are not a block of their own and run only with the full walk; **on a presentation's own page the
    bar's Download opens the portal's Download window**; since plan step S12d it opens with that presentation's slides alone
    ticked, in its order; **since step N2 (the owner's observation 78) inside a presentation (its page of slides, one of its slides,
    its cover or closing) Download offers that presentation alone** ("Download this presentation": its slides, no other page, no whole
    portal) and Present presents it; on the home both offer everything; a slide by itself is downloaded from the Download icon of its editing screen's top line (step N3).
  - Everything new speaks French and Spanish (`WORDS`, `PATS`); the user's own names carry `translate="no"`. Walkthrough blocks
    "One experience for every presentation" and "Deleting slides and presentations"; `tools/check-workspace.mjs` checks the shelf
    (carried as a named part, its seven days by a clock handed in).
- **A presentation's own cover and closing** (plan step S12d; the owner's observation 24d: "the new presentation should have a cover
  page and a Closing page so that, if needed, the user can modify the text and add some changes"; chosen "The deck's own copies";
  decisions 431 to 447). It wins over the rules of S11 and S12b above wherever they differ (a presentation's Present and Preview play
  its own cover and closing; a slide by itself still has none: observation 13a and b stand for it).
  - **What is kept**: a presentation's own line of `portal.decks` holds `cover` and `closing`, each **a canvas cleaned by the rule of
    a theme's cover and closing page** (`PORTAL.canvas.clean(.., "theme")`), with `th` (the theme it was copied from, `"std"` or a
    theme's id: its look, its colours and the files its things name are read from that theme by their place, never written) and
    `off` (it was deleted: hidden, kept as it was); `dkEndClean`, `dkEndFrom`, `dkEnsure` in `shell/`, the contract in
    `docs/canvas-contract.md`. **Made when the presentation is made** (`dkNew`), from the theme its first slide wears (none said or
    from scratch: the default's; a page the theme leaves as the house has it: the house's); **one kept before gets them the first
    time its page of slides opens** (`decks.ends.ensure`, called by `deckPage` in `home.js`: until then it reads and plays as before).
    A new theme chosen for a slide changes nothing of them. **Nothing here ever writes a theme.**
  - **Named "Cover page" and "Closing page"**, as a theme's pages are (decision 162: "Cover" alone is a transition's word in the word
    list). **Where they show**: first and last on the presentation's page of slides (items of kind `end` of `slides.ops.ctx`; the
    sorter's tiles of class `end`, no number, **never chosen with the slides**: `can: { choose: false, move: false }`, so nothing done
    to several slides, another order, Move, Duplicate or Copy applies to them), in the read strip beside every slide of the
    presentation (`PORTAL.deckStrip` in `views/lib/slide.js`: `a.dk-end`; the arrows lead cover, slides, closing) and in the editing
    screen's strip (`li.end[data-end]`, never `li[data-key]`). **Each is read at an address of its own**, `#cover-<id>` and
    `#closing-<id>`, a page of the home view as `#deck-<id>` is (`endPage` in `home.js`: the way back to the page of slides, the
    strip, the arrows, the page at the slide's shape, `#end-card`); never a page of the flow of slides or of a Download list.
  - **The pencil opens one in the editing screen** (`PORTAL.editor.open({ mode: "end", deck, end })`, `E.dk` in `editor/`;
    `slides.edit("cover-<id>")`; `route()` shuts or moves the screen by `current().end`): **made as a theme's cover or closing page
    is** (every rule of that page: its words, its things, its ground, its transition, a file's things when it stands on the theme's
    own presentation file), **in a slide's frame** (the presentation's strip with the page lit, its name typed on the top line, Back
    and Done to the page as it reads, Preview playing the presentation from that page, one line of Undo with the page of slides'
    steps), and **kept on the presentation alone** (`decks.ends.keep`). **On a presentation's own cover the title and the presenter's
    line are typed**, on the slide and in the panel (a theme's stay the download's): with no title typed the cover says the
    presentation's name; a presenter named when downloading stands in the typed line's place. **It keeps no file of its own**: no
    switch to a file, no Logo, Table or Chart chip, Picture off, a picture or a logo dropped or chosen is refused in words (`DK_FILES`);
    what its theme gave it (a logo box, a picture, a ground picture) is placed, sized or taken off. The page's panel starts with
    **"As the theme has it"** (`#ed-end-astheme`).
  - **Deleted like a slide, and put back**: Delete on the tile (or the strip's item) that has the focus, or its three dots, hides it
    with no pop-up (`slides.ops.remove`: `off`, its address gone), a step of the page's Undo ("Cover page deleted"); **"As the theme
    has it"** (its three dots, the strip's menu, the panel) takes again the page of the theme the presentation's first slide wears
    now, one step of Undo (`decks.ends.again`); one that was deleted is **put back** from a dashed tile of the page of slides
    (`#cover-back`, `#closing-back`: the sorter's `desc.add` may be a function) and from the strip's foot (`decks.ends.back`).
    `stBack` puts back only what such a step changed.
  - **Where they play and are written** (`decks.ends.play(routes)`: every route a slide of one presentation; `DE`, `XE`, `SE` and
    `EN()` in `present/`): Present on a presentation plays its cover, its slides and its closing unless deleted (from the
    presentation's page or its cover's: from the cover; from one of its slides: from that slide), in the place of the default
    theme's; the presentation file and the presentation file of those slides alone hold them (the Download window on a presentation's
    page opens with its slides alone ticked, in its order, and its cover's title); **a slide by itself gets none when presented and
    the default theme's in its files, as before**. A file carries them resolved (`deckends` in `fp-data`, `decks.ends.files`: a
    file holds no theme). **A file of chosen pages holds the slides of one's own it carries** (`SET_OWN` at the head of `shell/`,
    decision 446: before, a slide was dropped from a file's list of pages, and a presentation file of slides alone opened on no page).
    A cover that stands on its theme's own presentation file says the presentation's name until a title is typed (the file's sample
    title is none: `dkFileTitle`), and its title is typed in its panel.
  - **Known limits**: a cover or a closing keeps no picture or logo of its own (its theme's, by their place: one the theme replaces
    at that place later shows replaced; one copied from a theme that is removed since draws with the default's files); one that
    stands on the theme's own presentation file is not switched to a designed page there, and a file's slide that stands whole and
    locked (more than 600 things since round step R6) shows on a tile as the words "From your file"; S12c's layouts do not apply to them (decision 435);
    not shared through the shared store. Its words speak French and Spanish. Walkthrough block "A presentation's own cover and
    closing"; fixtures in `tools/check-canvas.mjs` and `tools/check-workspace.mjs`.
  - **Since step FX25 the theme's page is added, never the deleted one put back** (the owner's observation 492): see "Add cover slide and Add
    closing slide" at the end of this file; it wins over "put back" above.
  - **Since step N12 it takes files of its own** (the owner's observation 79, 12 December 2026: "What happened to the upload option in
    the cover and closing page? I don't see the option to upload now. Also, in the standard template, remove all those oval designs for
    the cover and closing page. Keep it a plain, simple cover and closing page. Let the user decide how they want to design it."; chosen:
    a presentation's own cover and closing take uploads as a theme's do, "An external presentation slide, which becomes a cover page...
    with animations", and logos and pictures, all kept with that presentation alone; decisions 1120 to 1129). This wins over "It keeps
    no file of its own" and the first of the known limits above. **The switch "Design from scratch | Upload a cover"** (or "Upload a
    closing") stands over its slide, **a slide file** in its panel, **the Logo chip and a logo box's file**, **the Picture chip**, a
    picture dropped, replaced or filling a shape, and **a picture as its ground**: every rule of a theme's cover and closing page (steps
    S7, S8, R5, R6 to R6d: its first slide, its things editable, scaled to fit, its animations played), through the same code; a table,
    a chart and a step strip stay a slide's. **What is kept**: a record of this browser per page, `deckend:<page>-<id>`, holding only
    what differs from its theme's files by place (`dkOwnKeep`), laid over its theme's wherever it is drawn, played or written (`dkRec`);
    the page says `fl` while it holds any. **Never written into its theme.** "As the theme has it" takes the theme's page with its
    theme's files alone; Undo gives its own back (the record stays until the presentation is removed). Carried by the workspace (`isFile`
    knows `deckend:`), Back up, a file of the whole portal (`deckends`, resolved), a presentation file; read before the first page
    (`dkFilesIn`). A viewer reads and presents it with them and changes nothing.
  - **The house's own Cover and Closing are plain** (step N12): the ground, the title, the second line, the presenter or contact line and an
    empty logo box (shown as "Drop a logo" only on the editing screen); no ovals. **"Also remove where they are"**: one rule of the canvas,
    `unringed` in `canvasOf` (the page and the page kept aside, `alt`), with the store's strict copy `CV_RINGS` in `functions/api/store.js`,
    takes the house's two rings and dot off a cover and its ring off a closing wherever they stand exactly as the house drew them (a theme's
    pages, a presentation's own); anything a user changed stays. Walkthrough block "A presentation's own cover and closing take files
    (step N12"; fixtures in `tools/check-canvas.mjs` and `tools/check-store.mjs`.
- **Logos, slide files and HTML on any slide (step N13)** (the owner's observation 83, 12 December 2026: "What happened to the
  ability to upload a logo? Clicking on that logo icon doesn't give me any option to upload. Fix it. Also, for any slide, I should be
  able to upload an existing [presentation program] or HTML slide file and continue from there."; decisions 1130 to 1141). This wins
  over the older sentences that say a logo box's file is the theme's on a slide and that the Logo chip is a theme's.
  - **Logos** (the owner: "User defines a theme. Whatever is in the theme gets copied to the slide, and it is shown. The real logo is
    shown in the presentation while modifying, and the user can change that logo or add new logos when creating new slides or
    modifying a presentation"): the theme's logo boxes are the default and show their real file while a slide is changed. A logo box
    chosen on a slide has the card **Logo** (`slideLogoSec`): the file it shows, said "from the theme" or "this slide's own", another
    in its place (the upload icon, or a file dropped on the box or on the row) and Remove, which leaves the box empty on this slide
    alone. The **Logo chip** stands among a slide's tools and adds a logo box of the slide's own. A slide's own file is kept inside
    the slide as a slide's picture is (`logoTake`, `slideLogo`: read as a theme's logo; one that moves kept as it moves, step TH-E; a still
    drawing drawn once 1,200 points across,
    at most 700,000 letters): on the slide's own box, or on the theme's box as this slide has it (`own`). **"As the theme has it"**
    (the panel's foot, as for every part) gives the theme's logo back. **Nothing here ever writes a theme or its files.**
  - **A slide file** (the owner chose "Pick which slides"): the row **Slide file** of the Slide's panel (nothing chosen; "Upload a
    slide file", what it takes said on hover) and a file dropped on the slide (`fileTake`). A presentation file (.pptx, .potx) is read as round step R7 reads one (`PORTAL.shell.templates.design`: every
    slide a slide of one's own, exactly as designed, wearing no theme). The file's slides are shown small in the app's one chooser
    (`bringWin`, its cards ticked, all at first): one picked replaces this slide where it stands, several make this the first and
    the rest follow right after it, in its presentation or beside it (`PORTAL.shell.slides.bring`). **One step of the page of
    slides' Undo** (`histDo`: the slide comes back whole with its words, the slides made go); the screen opens afresh on the slide.
  - **HTML** (the owner: "if another user using Studio can share slides in HTML format, a user can upload those slides into their
    system and modify that ... What is not allowed here is uploading any HTML which has no context, but a user can upload HTML
    design, HTML animation, or HTML object, but not an HTML entire website page"). A slide or a presentation downloaded from Madav
    Studio as HTML is known by its root's `data-file` and its `fp-data` block and read back as its slides
    (`PORTAL.shell.slides.htmlSlides`): the text is parsed apart from the page and read as values through the same cleaners as
    everything kept; **none of its scripts runs and nothing of it is put into the page**. A slide keeps the theme it wore where
    this browser has that theme, else it wears the theme of the slide it is brought to; a thing that bears the id of a part of that
    theme takes a new one. **Any other HTML design, animation or object is a live object** (the canvas kind `html`): placed and
    sized like a picture, playing in its locked frame, its inside not changed here (its panel's File row takes a newer file), with
    **Plays: Always, On hover, Still**; on the editing screen one that plays on hover stands still. **A whole website page is
    refused by the canvas's fixed rule, said in words** (`htmlWhy`: "“whole-site.html” can't be placed. It loads scripts from
    other sites and has links to other pages. A self-contained design, animation or object can be placed."), under the row that
    took the file. Its words speak French and Spanish. Not for a viewer, not in a file. Walkthrough block "Logos, slide files and
    HTML on any slide (step N13".

## Writing a slide, and decks in (continued)

- **A presentation holds the user's slides** (`portal.decks`, up to 24; `dk*` and `PORTAL.shell.decks` in `shell/`; the
  workspace part `decks`): `{ id, title, slides, when, from, src, of, off, sets, look, tpl, cover, closing }` (`cover` and `closing`: its own cover and closing since plan step S12d, see "A presentation's own cover and closing" under "Design themes"). New > New presentation makes one; a slide
  of one has **the strip of its slides on its left** (in the editing screen its own strip, `paintDeck` in `editor/`: a small drawing
  of each from its canvas, drag or Alt+arrows to reorder, its cross takes a slide out, New slide, Rename, Changes; beside the card of
  a slide that is read, `strip` in `views/lib/slide.js`, `.dk-strip`: the same drawings to read, with the arrows through them and
  nothing to change them with, since plan step S12b); Present on one of its slides
  presents **the whole presentation** (`S.present.deck`, `solo` as a list); "Put in a presentation" on a single slide puts
  it in one or starts one; on the home it is one document (`deck-<id>`, its count of slides; its slides are not listed
  apart), **whose tile opens the page of its slides** (`#deck-<id>`, since plan step S12b: see "One experience for every
  presentation" under "Design themes"); its "more" menu offers Present, Rename…, Save as a template, Icon…, Archive and Delete (to
  Recently deleted; the old Remove). The single slides kept before stay as they
  are. Its slides' trail is its folder, the presentation, the slide.
  (Step NW1: Save as is out of the code; "The New screen; Save as out of the code", `docs/reference/templates.md`.)

## Rules (continued)

- **A slide of the reader's own** (first asked for the Organization section, which left with step CL8; the owner: "a user should be able to add new slides or add new pages for
  the organization data section... inside that slide the user should be able to add components, charts like we did"; the owner chose
  "layouts, kept in browser"). A section's tiles end with "New slide" (the page of slides' dashed tile, `slidesPage` in `home.js`), which since round step R4
  opens **the Templates screen** as "Add a slide" (see "The Templates screen, the one place to start" under "Design themes", which wins
  over this rule wherever the two differ; the New slide window of plan steps S12 and S12c and its seven layouts are deleted): the theme
  as a small dropdown (the default chosen, or the theme of the slide it follows), **Blank slide** chosen, **Empty white slide** (a
  completely blank white slide: nothing on it, nothing presented), **"Your layouts"** in a row of their own only when some are kept
  ("Save as a layout"; a card each, drawn in the theme chosen, a cross removes one; the slide wears that theme with the layout's things
  moved into its place for content, `PORTAL.canvas.rehome`; a layout kept before the canvas is carried into objects once, `slLayAll`),
  and the slides of the presentation templates, one or all; Create, Enter or a double click on a card makes the slide at once.
  **No title field**: a slide made from a theme reads (plan step S12b: the pencil alone edits), and the pencil then opens its editing
  screen with its empty title being typed (`select: "title"`, `type: true`; `slFresh`, `edOpen` in `shell/`); made from the editing
  screen's strip it opens there typed at once; and **a slide never named is "Slide 3" by its place wherever it is named** (its tile, the
  list of slides, the trail, the top line: `slName`; round step R2: the title never names it, only the Slide panel's Name does). New > New
  presentation opens the same screen with Blank presentation (named "New presentation", renamed on its page), and a presentation's strip's
  New slide opens it too (the slide made stands after this one). The six starting layouts of the window before plan step S12 are deleted from the codebase
  (their code by S15, their styles by D3). The slide is a view of its own (`views/lib/slide.js`, `PORTAL.slideView`; address
  `#slide-<id>`): since plan step D3 it is only the slide drawn from its canvas, as it reads (the board of the KPI engine it was once
  changed on, with its plus and its components, is deleted; the components live on in My dashboard). The list of slides is kept in that
  browser only (`portal.slides`, up to 120, `SL_MAX`; `PORTAL.shell.slides`); a slide stands among the section's tiles ("Your slide"),
  in the list of slides and the Present window like every page, presents as a slide on the theme's Main, and is renamed, copied and
  removed in its editing screen's Slide panel and its tile's three dots. **Since plan step S10a it is drawn from its canvas wherever it
  is read** (presenting, a viewer, a file, information only: see "A slide of one's own is drawn from its canvas" under "Design
  themes"), **and since plan step S11 an editor changes it in its editing screen**, which the pencil alone opens since plan step S12b
  (see "A slide's editing screen" and "One experience for every presentation" there: a heading, a text, a figure, a table, a picture,
  an icon or a live chart of any page is put on it with its insert bar). A file of the whole portal carries the slides (`slides` in `fp-data`), with nothing to change them; a slide by
  itself downloads as information only, as PDF or as a presentation program, since its charts are drawn by other pages. What the
  information-only writer must leave out carries the class `app-only`.
  (Step NW1: Save as is out of the code; "The New screen; Save as out of the code", `docs/reference/templates.md`.)
- **A dashboard tile's table on the slide's screen, and Make a linked chart (step N15e)** (the owner's observation 84: "a dashboard tile
  can be this table with the same panel and every option above"; observation 90: one application). `PORTAL.editor.open({ mode: "tile",
  tile: { table, name, up, keep, back, fd, setFd } })` opens the slide's editing screen on the tile's table alone: the slides' store is
  stood in for by the tile (`tileSL`: its canvas the table, kept through `keep`, its way back `back`); the screen carries `data-tile`
  and has no strip of slides, no insert bar, no preview, no slide's actions on the top line and no Duplicate or Delete in the panel's
  head, which says "On a dashboard tile". Every card of the Table panel is there; the Filters card adds "Its filters filter this
  dashboard" (`fd`). The tile's table icon on its head row (`wg-tbed-<id>`) or a double click on it opens it; the whole visit is one step
  of the dashboard's Undo. On a slide, Make a linked chart stands among a table's head icons (`ed-hlchart`), in its Figures card
  ("Linked chart", `ed-tb-lchart`) and in its cells' menu; the linked chart's panel is one card, Chart ("Linked to · Table on this
  slide"): Linked to (a click chooses the table), Form, Title, The table (Shown, Hidden), Colour; then Size and position and Arrange.

## A dashboard in the slide's editing screen (plan step U1)
- **The owner (12 December 2026, observations 90 to 92)**: "I don't want the user to feel two different objects inside the same
  application"; "Pencil opens the editing screen"; "Its own tabs, like a slide strip"; "Home and the trail only". **A dashboard reads
  cleanly and the top pencil opens it in the same editing screen as a slide**: `PORTAL.editor.open({ mode: "dash", dash: { api, host,
  name, at, back } })`, `api` the page's engine's `dash()`. The slides' store is stood in for by the dashboard (`dashSL` in
  `templates/editor/head.js`, as a tile's table is by `tileSL`); the screen is a state over the dashboard's address, never an address
  of its own, and another address shuts it.
- **The strip is the dashboard's own tabs and nothing of another document** (`templates/editor/dash.js`): Main first, each drawn small
  as blocks of its tiles, the one that shows lit; a click shows a tab, a double click shows and names it where it stands, a drag or
  Alt and an arrow puts it elsewhere, "Tab" under the strip adds one, its menu or Delete removes it and its KPIs stand in Main again.
  Main stays first, keeps its name and is never removed. The strip's divider is the screen's own (step N6).
- **The stage is the dashboard itself**, live, at its own width (its own host, lent and given back when the screen shuts), never
  scaled into a slide's sheet; the page's own row of tabs steps aside while the screen is open.
- **One line of Undo**: the top line's Undo and Redo and Ctrl+Z are the dashboard's own line of steps; every operation on a tab is one
  step and is kept at once. Done and Back return to the dashboard as it reads; "Your documents" on the top line leads home.
- **What is decided is decided by values** (`PORTAL.tabs`, `docs/reference/kpi.md`): the screen only draws and asks. No insert bar, no
  panel, no Preview and no slide's actions on this screen until plan steps U2 to U5 bring them.
- The walkthrough block "A dashboard in the slide's editing screen (plan step U1" checks it.

## The insert bar on a dashboard (plan step U2)
- **The owner (12 December 2026, observations 92 and 94)**: "Let's make sure this section format is the same and the design format is
  the same as we have in slides... Do we really need all of it for the dashboard? I would like to add the assistant option here,
  coming soon, as well"; chosen for a dashboard's bar: Chart, Table, Text, Steps, and the chip "Ask Madav" with its "Soon" badge, not
  Picture, Icon or Shape. **A dashboard's editing screen wears the slide's own insert bar**: the same chips (icon over word, 64 pixels
  or wider), in the order Text, Table, Chart, Steps, Ask Madav; no zoom (the dashboard stands at its own width); on a phone the
  dashboard starts under the bar.
- **Which chips a document's bar holds is one rule of values**, `PORTAL.inserts.bar(kind)` ("slide", "theme", "end", "dash";
  `templates/views/lib/widgets/inserts.js`): its chips in order, Text's seeds, what a dashboard's chip folds in (Chart the Add row's
  Figure: Big figure is one of its forms; Text the Link). The screen draws them (`barNow`, `chipOf`); never filter the chips in a screen.
- **Text's seeds on a dashboard**: Text, Heading, List, Statement and Link, each a text tile of the dashboard's own; **Table** a table
  of one's own (N15e's table tile), as on a slide; a table of the dashboard's figures is a form of Chart. **Steps** says "Soon" until
  plan step U6. A tile added lands on the tab shown, after its tiles, as one step of the dashboard's Undo, and the screen says where.
- **Chart opens the one Add a chart window** (the slide's), "Figures from" this dashboard, "One of its columns" right after it ("This
  dashboard's own data"), each column drawn as the chart it makes; nothing lit until a card is picked; "Figures from" switched shows
  another source's columns and charts. A chart of this dashboard is its own KPI; of another source, a tile drawn by that source.
- A dashboard that holds a picture or an icon keeps it, changed and removed as before. The walkthrough block "The insert bar on a
  dashboard (plan step U2" checks it.

## One panel and one formatting model on a dashboard (plan step U3)
- **The owner (12 December 2026, observations 90 and 91)**: "I don't want the user to feel two different objects inside the same
  application"; "duplicate options, poor user experience. Let's remove all of this and design something that is consistent in slides
  and dashboards when the object is of similar nature"; ticked: "one editor and panel, one chart window, one formatting model";
  "Pencil opens the editing screen" with "the same Properties panel cards; Copy the look; the list of everything; one Undo". **On a
  dashboard's editing screen a chosen tile shows its cards in the slide's own panel** (`templates/editor/dashpanel.js`), in N3's
  layout, in the place of the studio frame's docked pane and format ribbon: neither stands on this screen.
- **Which cards a chosen thing shows, and in which order, is one rule of values**, `PORTAL.cards.of(kind, o)`
  (`templates/views/lib/widgets/cards.js`): a slide's thing and a dashboard's tile ask the same one; the screen only builds each card
  (`objSecs`, `dSecs`). A new kind's cards are a line of that rule, never an order decided in a screen.
- **A tile's cards**: a chart "Chart" (Figures from, Form, Title, Note) and every option of the engine as cards (`optsOf` through
  `chOptRows`, as a chart on a slide), Typography (its title), Fill, Border, Effects, Size and position; a text tile "Text" (its
  fields), Typography, Paragraph and the same box cards; a table of one's own "Table" with "Open the table" (N15e's panel). Every
  change shows on the tile at once, is kept, and is one step of the dashboard's own Undo (the top line's).
- **A colour on a dashboard is "App colour" and "Pick a colour"** (step N4); the default is kept by its name, so it follows the app's
  colour; the time the Colours window is open is one step of Undo.
- **Copy the look and the list of everything are the slide's own on a dashboard**: the brush of the top line and of the panel's head
  (pressed twice it stays in hand; Escape lets go); "Everything on this dashboard" lists each tab's tiles, a click chooses one, its
  eye hides it where the dashboard is read (`hide` kept on the tile) and shows it again. Put on a slide and Delete are icons of the
  panel's head. The walkthrough block "One panel and one formatting model on a dashboard (plan step U3" checks it.

## One way of placing on a dashboard (plan step U4)
- **The owner (14 December 2026, observations 90 and 91)**: "one way of choosing, moving, sizing"; "one way of placing (free with smart
  guides and same-size snapping on dashboards too, "Snap to columns" kept as a choice)"; "Rows or canvas a choice in the dashboard's
  panel". On a dashboard's editing screen a chosen tile shows the slide's eight handles, moves by its body and is sized by its
  handles (the engine's one gesture, `grab`, as in the studio frame); while it moves the slide's marks are drawn (lines, equal-gap
  arrows, same-size measures) from `PORTAL.canvas.snap`, and it lands by `PORTAL.places` on whole columns and rows, or on quarters
  with "Snap to columns" off (this device's choice, `portal.dash.snap`). Alt lays it over, as before. Every gesture and every arrow's
  step is one Undo of the dashboard's line. The "Dashboard" card holds Layout (In rows, Free canvas: the choice alone, since step FX23, not what a drag made) and Snap to columns; a tile's
  Size and position card holds Snap to columns and says it. No zoom on a dashboard until placing at a zoom is sound. The walkthrough
  block "One way of placing on a dashboard (plan step U4" checks it.
## Steps on a dashboard's editing screen (plan step U6)
- **The owner (14 December 2026, observation 94: "I like bringing the steps concept into the dashboard. That way, a user can build a dashboard like a storyline", chosen "Each step lights its tiles"; observations 88 and 90)**: the insert bar's Steps on a dashboard adds its one strip of three unnamed steps and chooses it (pressed again, it chooses
  the strip); a click on the strip chooses it, on a chip also its step. The strip's panel is the slide strip's cards,
  `PORTAL.cards.of("strip", { mode: "dash" })`: Steps (a step's colour circle, its name, its cross; Add a step; Numbering; Remove the
  steps), the step's colour (App colour or Pick a colour), Typography, Outside the step. A tile's panel has "Steps", "Shows in", before
  its box. The screen asks the engine (`O_DASH.api`), never `PORTAL.dsteps` itself. The studio frame's numbered list is Text → List,
  then Bullets: Numbers.
## A table on a dashboard as on a slide (plan step U3b)
- **The owner (14 December 2026, observation 110: "Why is insert table different in dashbaord ? We agreed to have the same as the slide with table insert with mouse drag and drop and all of its capabilities on the right panel"; chosen "Its own step after U6"; observations 91, "one table (as N15e)", and 90)**: on a
  dashboard's editing screen the bar's Table arms the drawing (`O_DASH.api.draw("table")`, lit, "Draw the table on the dashboard, or
  click where it goes."): a drag on the dashboard draws a table tile of as many rows and columns as its place holds, a click three by
  three, pressed again one by itself after the tab's tiles; its first row a header row; its first cell in use. A table tile chosen is
  typed where it stands: the slide's own stage is laid over the tile's body at the tile's measure (`PORTAL.canvas.tileScale`, the scale
  `tableTile` draws it at), holding the tile's table as the one thing of its canvas (`PORTAL.tables.inPlace`), in the tile's face
  (`PORTAL.canvas.tileFace`), and the panel is the slide's whole Table panel (N15a to N15f), without Size and position, Arrange and
  Click (the tile's). What is typed is kept with the tile (`O_DASH.api.tableKeep`, `PORTAL.tables.kept`): each change one step of Undo
  while the table is in hand, the visit one step of the dashboard's Undo after. Escape lets go of the cell, then of the table (the
  tile's own cards, "Its cells: Type in its cells" leading back), then of the tile. Delete with the whole table chosen removes the tile.
  `PORTAL.editor.open({ mode: "tile" })` and `tileSL` are deleted: the table icon on a tile as read, and its double click, open the
  dashboard's own editing screen with that tile chosen. The step N15e line above stands for what was built then; since U3b nothing
  opens a screen of a table alone. "Make a linked chart" stays a slide's (a live link between two tiles is not a value a tile keeps).
## Every table capability of a slide on a dashboard, one engine (plan step U3c)
- **The owner (14 December 2026, observation 112: "I clearly said I need every capability of the table and its related topics that are available in the slide, in the dashboard. Table formulas, anything related to the table that we built in slides, should be available in the dashboard. It should be the same engine, not a separate engine. Confirm that you have not developed a different engine. If it's the same engine, then it should be available here also."; observation 108, "Yes, rules first")**: a dashboard's table in hand offers everything a slide's
  table offers; the screen asks the one rule, `P.tables.has(tbPlace(), k)` and `P.tables.cards`, for the panel's head (Copy the look,
  Make a linked chart, Duplicate, Delete), the cells' menu, the Figures card and the Filters card; on a dashboard an action of the tile
  is routed to the dashboard (`tbHere`: Duplicate `dash().dup`, Delete the tile; `tbLinked`: `dash().linkMake`, a chart tile beside the
  table; `sheetPlace`: `dash().tablePut`, a spreadsheet's table as a table tile, by paste or the bar's Table, "From a spreadsheet…").
  A linked chart tile chosen shows the slide's own linked chart card (`lkCard`, shared with `linkSecs`), its values through
  `dash().link`. "Make a linked chart stays a slide's" (U3b) is overturned.
## A dashboard's theme on the editing screen (plan step U8)
- **The owner (14 December 2026, the owner's observation 91 ("… one table (as N15e), themes for dashboards (a design theme a dashboard may wear, the house theme by default), the same top-bar tools on both"; observation 90, "I don't want the user to feel two different objects inside the same application"; observation 82, one default colour and Pick a colour; observations 72 and 106, the app always wears the Madav house theme; observation 108, "Yes, rules first"))**: with nothing chosen, the panel's Dashboard card has a row Theme (the name of the theme
  worn, House by default) whose button shows House, then Standard and the design themes, each drawn small as the slide's theme rows draw
  them (`ed-dt-themes`; **since step DT3 the row is the shell's one dropdown of themes**, `thDrop` with its option `house`, each theme drawn
  tiny in its list, the cards gone from this card: the engines' review, row 12, "The dropdown everywhere", `dWearDrop`, `ed-dt-wear`,
  `ed-dt-wear-list`); a click wears it, one step of the dashboard's Undo; no new icon on the top bar (its Theme stays light and dark).
  While a dashboard wears a theme its tiles' cards offer "Theme colour" as the default (`dColourDef` asks `dash().wear()`). The screen
  decides nothing about the look: it asks the engine.
## Text and Chart drawn on a dashboard; the studio frame deleted (plan step D5)
- **The owner (12 and 14 December 2026, observations 91 and 111: "Let's remove all of this and design something that is consistent in slides and dashboards when the object is of similar nature."; chosen "Deleted, after moving")**:
  on a dashboard's editing screen a seed of Text arms drawing as on a slide (`dashArm` in `editor/dash.js`: "Draw the text's place on the
  dashboard, or click where it goes."; the same seed chosen again places the tile by itself, after the tab's tiles; a Link is placed at
  once), and the Chart chip arms it too ("Draw the chart on the dashboard, or click where it goes."; the place drawn opens Add a chart,
  whose chart lands there; the chip pressed again opens Add a chart by itself). The chip armed is lit (`dDrawing() === k`). The screen
  asks the engine (`O_DASH.api.draw(kind, part)`, `drawing()`, `drawPart()`) and decides no place itself. Escape lets an armed chip go;
  a double click on the empty dashboard writes a text there. The studio frame, which alone drew a place for a Text or a Chart until
  now, is deleted from the codebase: the full list is `docs/reference/studio.md`.
- **One press adds; the panel open (plan step U15f; the owner (14 December 2026, observation 136): "When I'm trying to add a table or a chart, I need to click two times on the icon below, check it, and fix it. If you look at the graph, why is there a white line? The graphs are inconsistent in that position, or all lines should look super professional and perfect. Review and fix it. When inserting a table, make sure the table is not inserted very close to the border of the type. If you see it's difficult to click on those options (the three dots), leave enough space on the left, top, bottom, and right so it's user-friendly for working on it." Observation 137: "Also, when a user clicks on Change, always show the right bar. Don't wait until the user clicks on the top-right bar. By default, show the right bar, but the user can hide it using that icon.")**: on the editing screen of a dashboard and of a slide (a theme's pages too), one press of the insert bar's Table adds a table of three by three at once (chosen, its first cell in use), one choice of a seed of Text adds that text at once (chosen; on a slide typed at once) and one press of Chart opens Add a chart at once; nothing is armed first and no second press is needed (D5's decisions 1364 and 1365 and U3b's 1325 are replaced). A chip, or a seed of Text's menu, dragged onto the page places its thing where it is dropped, a small floating copy of the chip under the pointer (`chipDrag` in `editor/insert.js`). On a dashboard the engine decides the place (`dash().insert(kind, part, point, said)`: the first free place of the tab shown by `PORTAL.places.free`, after the tab's tiles in rows, or the place under the point dropped); on a slide its own placing as before (`addAt`, `tbHome`, `freeAt`). Logo, Shape, Icon and Steps keep their armed tool on a slide; "From a spreadsheet…" is still offered after Table is pressed. The right-hand panel stands open whenever the pencil opens the editing screen; its icon on the top line hides it and shows it for the visit; moving on along the strip keeps it as it was.
- **The eye list everywhere and the editing screen (plan step U15d; the owner, 14 December 2026, observation 133: "Show this icon with an eye icon even on the previous screen. That way, the user can hide and unhide tiles without going to change mode. Also, bring this icon even on the home page, where, by clicking on that, the user should be able to hide and unhide the presentation or dashboard tiles on the home page... Also, once you go inside the slides or presentation window, the same button where the user can quickly hide and unhide tiles on the screen"; chosen: "One icon, one list", "Its own step after U15c")**: the editing screen's list "Everything on this dashboard" (U3) and the list where the dashboard reads are one list: the same rows (`dash().rows`, `PORTAL.cards.rows("dash")`), the same `hide`, one Undo. Inside a presentation (its page of slides, `deckPage` in `views/home.js`) the same icon (layers with an eye, `#dk-eyes`) stands at the right of its head and opens the one window on its slides, each numbered, with its grip, arrows and eye; a slide hidden keeps its place and its number, is marked "Hidden" on the sorter (`so-hid`, faint) and is skipped when presented, as a presentation program's Hide slide. The slide's line keeps `hide: 1` (`slTidy`); the eye is `PORTAL.shell.slides.ops.eye(ctx, keys, on)` (`opEye` in `shell/decks.js`, through `histDo` with `edits`, so its Undo gives each slide back whole, its eye with it); the order is `ops.order` with `PORTAL.cards.place`. Only a presentation's own slides have the icon.

- **The editing screen's rows on one line (plan step U16; observations 124 and 131)**: its top line, its insert bar and its panel's head are rows of the app's one helper `PORTAL.rowfit` (the rule `PORTAL.barplan.fit`): words go before a row would wrap, the trail gives way first; an insert-bar chip stays 64 wide or wider and keeps its height; a control keeps 32 on a narrow window.

- **Controllers on the insert bar and a thing's Motion card (plan step L1; decisions 1516 to 1518, 1523, 1528)**. The owner (13 December 2026): "Make sure the user experience is friendly and easy to bring this animation into life in slides. Don't make it overly complicated. Don't add more unnecessary screens"; so: "Motion is one card of the Properties panel that exists, shut until wanted, with one line per choice ... A thing comes alive in one or two clicks from a preset, and the finer values are there only for whoever opens the card"; chosen: "Yes, in place". No new screen, no new window, no new icon on the app's top bar. **On a slide of one's own alone**: never on a theme's canvas, a presentation's cover or closing, or a dashboard's editing screen (its bar stays Text, Table, Chart, Steps; its panel has no Motion card). **The insert bar** has one Controller chip (64 wide; which chips, in which order, is `PORTAL.inserts.bar`, whose chip says its four kinds, `kinds`), with one small menu of the four (Slider, Dial, Play bar, Chips: one chip, because the bar already holds nine and four more would fold into More); the kind chosen stands at once at its own size in the first free place, chosen, its card open; the chip dragged onto the slide drops a Slider there; a theme's page, a cover, a closing and a dashboard keep their bars as they were. A controller is a thing of the slide like any other (moved, sized, removed, ordered, one Undo), at most six to a slide. **A controller's card**: Kind (the four, drawn), Name, Steps through (a range; values of its own; a live chart's months, where the slide holds one), From and to, Values (with a comma between them), the chart where there are several, Starts at, and a play bar's seconds a value. **A thing's Motion card** stands between On click and Arrange, folded while the thing follows nothing ("Nothing"), its head saying the driver and what follows; one line a choice: Driven by (a menu: Nothing; each controller of the slide by its kind and name; A new slider, placed under the thing and followed in the same step; the pointer across the slide, the pointer over it; time as the slide comes in, in a loop, on a press); Follows (each property the thing may follow, on or off, as a row of drawings named on hover); one line a follower (its from and its to in one row; a colour's from and to as the one colour row each; a chart's months or members a quiet word and a switch); Lasts (time alone); Moves (Soft, Spring, Steady, each drawn from the curve's own numbers); Preview (the screen's own Preview: the slide as it presents). "Add what follows" is the card's + (the engine's `more`). **Alive in one or two clicks**: a driver chosen for a thing that follows nothing fills what follows at once (the engine's `preset`: a figure counts from 0 to the number its words say, a live chart follows its months, a table fades in, any other thing grows from half its size to its own). Every change is one Undo; a controller removed takes what followed it along in the same step; copied together a thing follows the copy of its controller. Nothing moves on the editing screen (Preview shows it, as steps and clicks do). Every row is the one builder's (`PORTAL.panel`), every rule the motion engine's (`PORTAL.motion`: `clean`, `ctl`, `held`, `preset`, `more`, `dflt`, `curve`); the screen's own part is `templates/editor/motion.js`.
- **On click grown into "When … then" (plan step L2; decisions 1530, 1531, 1541, 1542, 1544)**. The owner (kept simple, 13 December
  2026): "Make sure the user experience is friendly and easy to bring this animation into life in slides. Don't make it overly
  complicated. Don't add more unnecessary screens." S14c's card, in its place before Motion, is named "When … then" (its id `click`):
  its first line is On click as it was; then a line a recipe (as wide as the card, its cross at its end); under the recipe chosen one
  line a choice: When, Follows (a controller or a recipe), Then, how much (Grows to, Turns by, Counts to, Times), Colour, Path and Goes,
  Fades, Does and Things, Lasts, Moves, Preview. Its + (Add a recipe) offers the presets: two clicks bring a thing alive. On a slide of
  one's own alone (as L1's Motion card); a dashboard's editing screen unchanged. Every value goes through `PORTAL.recipes.clean` and
  `held`, one step of Undo each (`editor/recipes.js`). Ask Madav's chip word is its own key (a no-break space): "Madav" in French and
  Spanish, so the slide's insert bar holds its nine chips at 64 at 1440 with the panel open in the three languages; its tooltip and
  More's menu keep the whole words.
- **The Help on the editing screen (plan step H1; observations 144 and 146)**. The editing screen stands over the top bar; since step
  CS1 (observation 401, "Off the bar on every page") its top line has no ? (`ed-help` deleted): the ? key and F1 open the manual over
  the screen (`docs/reference/ui.md`, the last section). The manual opens over the screen and
  Escape shuts the manual alone: the slide, what is chosen, the cards open and Undo are as they were. An entry's Try it takes the
  user to the real place: `PORTAL.shell.slides.practice(title, canvas, deckName)` makes a practice slide without the Templates screen
  (a figure that reads 42% and a circle, the app's own seed values, no company's words), in one presentation kept for practice (made
  the first time, found again afterwards); the screen opens on it with the thing the entry names chosen and its card open (an editing
  screen that is open is left by its own Done first, so what it holds is kept as always), and a soft ring in the accent stands round
  the next thing to click (`PORTAL.helpview.ring`): it covers nothing, takes no click, says "Click here next" with its own cross, and
  goes when the thing is clicked, on Escape, on its cross or when the manual opens again.

## A presentation's own sections (plan step NF4)
- **The owner (15 December 2026, observation 150, relayed by the restructuring coordinator; fault 12)**: "a presentation has no
  sections of its own; the slide panel's 'Where it stands > Section' lists the home's folders." The step's row: "sections inside a
  presentation (named, a slide put in one, the strip grouped by them, moved and folded as the best presentation programs do), and the
  slide panel's 'Where it stands > Section' listing them, never the home's folders". The design the coordinator showed and the owner
  did not object to: sections are made in the slide strip; a named heading with a fold arrow and its count when folded; a double click
  renames it in place; dragging the heading moves all its slides; its own menu: Rename, Move up, Move down, Remove section (its slides
  stay), Remove section and slides (asks first). "Keep: the home's folders and filing a presentation into one stay as they are."
- **What is kept is values (decisions 1596, 1597)**: `secs` on the presentation's own line of `portal.decks`, `[{ id, name, at, fold }]`,
  `at` the id of the section's first slide; a section holds its first slide and every slide after it up to the next section's first.
  One rule cleans it, `PORTAL.decksecs.clean` (`templates/decksecs.js`), asked by the presentation's own cleaner (`dkTidy`): names plain
  text (60 characters, "Untitled section" when empty), a slide in at most one section, a section with no slide dropped, sorted by where
  it starts, 50 at most. It travels as the presentation does: the workspace document, a backup, a file of the whole portal.
- **Pure functions, one Undo each (decision 1598)**: `add` (at a slide), `rename`, `fold`, `move` and `moveTo` (a whole section and its
  slides), `remove` (its slides stay: they join the section before, or none), `removeWith` (and its slides), `put` (a slide to the end of
  a section, or to none), `follow` (the slides changed another way: a slide that kept its place keeps its section, one moved or new joins
  the section of the slide before it). The shell asks them in `opSection` (`SL.ops.section`) through `histDo`, one step of the page of
  slides' Undo; a slide dropped under a heading joins it in the same step (`SL.ops.order(ctx, keys, into)`); the screen only draws and
  asks. `tools/check-decksecs.mjs` (run by `tests/test_decksecs.py`).
- **In the strip (decision 1599)**: Add section by a right click on a slide, a right click between two slides (the strip's ground) and
  the strip's foot (`#ed-ds-sec`, the slide one is on), named in place at once; a heading (`li.sec`, one line of the row height) with its
  fold arrow, its name, its count when folded and its three dots; a double click (or F2) renames it in place; dragged by itself its
  slides go with it; Alt and an arrow move it; its menu Rename, Move up, Move down, Remove section, Remove section and slides (asked in
  the same place, with Cancel). The slides keep their numbers in the presentation; the arrows pass over a heading.
- **Where it stands (decision 1600)**: Section lists the presentation's own sections and "None" (only for a slide in a presentation);
  choosing one moves the slide to the end of that section (one Undo). Filing into a folder of the home is the row below it, **Folder**
  (what the row named Section did before: the presentation, or a slide standing by itself, filed into a folder), and the home's tile's
  three dots, its Folder list, and a drag onto a folder card, as before.
- **The Looks card (plan step L3; decisions 1635 to 1638)**. The owner (kept simple, 13 December 2026): "Don't make it overly
  complicated. Don't add more unnecessary screens."; "Looks stand beside Steps on the slide." So no chip, no window and no screen of its
  own: the card **Looks** stands in the slide's own panel (with nothing chosen, after the slide's own settings) and, beside Steps, in the
  step strip's panel. Its + in its head ("Add a look") duplicates the arrangement as it stands as a new look, right after the look in
  hand, and takes it in hand (a slide with none gets its two first: Look 1 and Look 2); a line a look: its mark (lit for the look in hand;
  a click takes that look in hand), its name typed in place, later, removed; then Scrub (the values in between shown on the slide, by
  hand), Moves (Soft, Spring, Steady), Lasts and Play (from the first look to the last, on the slide). **The look in hand**: every move,
  size, turn, colour, opacity, text size or hiding then belongs to that look; a thing's own panel says it in one line ("Look in hand ·
  Arranging") and changes it there. It is a value of the slide as it is made (`looks.on`: the things stand as that look has them, the
  first look's values wait), never kept: `slideOut` keeps `PORTAL.looks.norm` (the first look's arrangement and what each other look
  changes). Taking a look in hand is no step of Undo (nothing kept changes); adding, removing, naming, moving a look and every change in
  it is one. The strip's panel says **"Step N shows"** for the step in hand: a look of the slide by its name, or "The look before it".
  L2's card offers the Then **"Goes to look"** where the slide has looks, with its line Look; a controller's Steps through offers **"The
  looks"**. Every rule is `PORTAL.looks`; the screen's own part is `templates/editor/looks.js`. On a slide of one's own alone: never on a
  theme's canvas, a page's layout, a cover, a closing or a dashboard.
- **The Blocks chip, its gallery and a block's card (plan step L4; decisions 1649, 1654 and 1655)**. The owner (kept simple, 13
  December 2026): "Living blocks and controllers are chips of the insert bar that exists; a block's figures are chosen in the chart's
  own chooser… A thing comes alive in one or two clicks from a preset." One **Blocks** chip stands on a slide's insert bar beside
  Chart (a slide of one's own alone: `PORTAL.inserts.bar`, its `kinds` the six). It opens the gallery in the app's one chooser
  (`PORTAL.chooser`): six cards, each drawn by the block's own rule from the figures it would be placed with (a page's own, else the
  sample's) and playing; nothing is placed until one is picked. "Place the block" puts the block on the slide at its kind's own size
  in the first free place (or where the chip was dropped), alive at once (the blocks' `wish` and `mo`), chosen, and opens the
  engine's one builder for its figures (`PORTAL.farNew`, seeded with the block's description: "Figures from", a measure, a grouping,
  the months); its button keeps them with the slide, Cancel keeps the figures the block was placed with. Placing and choosing are a
  step of Undo each. The card **Block**: Kind (a menu of the six; the figures stay), Figures (the chooser again), Title, then its own
  rows (Bars; Shows and Target; Before and After), Colour (two choices) and Preview, one line a choice, every row by `PORTAL.panel`;
  When … then and Motion stand under it as on any thing. Every rule is `PORTAL.blocks`'; nothing plays on the editing screen (Preview
  shows it). **The bar's fitting rule** (`fitBar`): the eleventh chip did not fit at 1440 with the panel open, so before the chips
  narrow to their words the bar goes "snug": Ask Madav shows as its icon (its words kept for a screen reader, said on hover), the two
  separators and the bar's sides stand at the small step, 8 px from the room's edge; every chip keeps its 64 on one row, none
  folded, in English, French and Spanish. Where that is not enough the rule goes on as before (chips as wide as their words, then
  More). **The Motion card's head** says a time or a pointer driver by its first words ("Time · Plays"), so the card's name and its
  line stand whole in every language.
- **More living blocks in the Blocks gallery and the Block card (plan step L5; decisions 1660 and 1670)**. The insert bar is unchanged (eleven chips, no new chip). L4's gallery (the app's one chooser) holds L5's six after L4's six, each drawn live by its own rule from the figures it would be placed with; a pick places it alive and opens the chart's own chooser (`PORTAL.farNew`), as L4. L4's Block card adds, one line a choice and shown only for its kind: Stages (a wheel: stages typed with a comma between them, two to eight; empty, the grouping's members), Drawn as (a tree: Tree or Org chart), Target (icons, rings, a thermometer, as the counting figure; for icons 0 means none), Icon (icons: a button that opens the one icon picker, `PORTAL.icons.open`), Each icon (icons: how much one icon is worth). Every change is one step of Undo.
- **The phrase box in the Blocks gallery (plan step L6; decisions 1678 to 1681 and 1683)**. The owner (observation 97, way in E, "Kept simple"): "a phrase box read by fixed rules ('racing bars of cost by CoE by month' picks a block and fills its slots)"; "the phrase box is one field inside the living blocks' gallery"; observation 157, idea 1: "a sentence box that suggests only the words it knows ... and shows what it will make before placing it". So: the Blocks chip (no new chip, no new screen) opens the gallery with one field at its top, "Say it in a few words" (a group of the app's one chooser that is a place of the asker's own, `group.body`; the chooser gives the cursor to the element marked `data-cz-first`). As words are typed a short list under the field (the one menu rule, `.mn`, `.mn-r`; six at most) offers only the words the reader knows, blocks first until one is named; an arrow and Enter, Tab or a click takes one; Escape shuts the list (a second Escape the window). Under the field the reading stands in chips (Block or Chart, Measure, By, Over, When, Only, Target, Bars), each opening a short list to change it; a living block read lights its card. What was not understood is said ("Not understood: …"), and with no block named "No block was named, so nothing would be placed." and Place it is off. Enter or Place it places the block (or a chart form as a live chart) filled exactly as read through the screen's one way of placing (`addAt`, `chPlace`), in one step of Undo, chosen with its card; the chart's chooser is not opened. Every rule is the reader's (`PORTAL.phrase`); the screen's part is `templates/editor/phrase.js`. The counting figure and gauge's "Shows" row is a row of words (Both, Figure, Gauge), no longer icon-only buttons with no icons.
- **Blocks on a dashboard's insert bar, the Block card on a tile, and a block's speed (plan step LD1; decisions 1781, 1782, 1786, 1788 to 1790)**. The owner (15 December 2026, observations 161 and 162): "I need these blocks also in dashboards on the bottom options"; "I should be able to control the speed of these living blocks animation." A dashboard's insert bar (the rule `PORTAL.inserts.bar("dash")`) is Text, Table, Chart, Blocks, Steps and Ask Madav: the same Blocks chip beside Chart, 64 wide, one row at 1440 with the panel open in the three languages and whole on a phone (the bar's fitting rule needed nothing). It opens the same gallery (the app's one chooser) with L6's phrase box at its top and the twelve blocks, each drawn live from the figures it would be placed with: this dashboard's own first (`blockSeed`, the blocks' `wish` on this page's measures and groupings), else the first page that has them, else the sample's. A pick, or a phrase placed, adds a tile holding the block on the tab shown (`blockPut`, one step of the dashboard's Undo), chosen, and opens the chart's own window on its figures ("Figures from" this dashboard; Cancel keeps the figures it was placed with). The tile chosen shows the slide's own Block card in the panel (`blkCard` of `editor/blocks.js`: Kind, Figures, Title, the kind's own rows, Colour, Speed, Plays, Preview), then Typography (the tile's title), Fill, Border, Effects and Size and position; the card reads and writes the block in hand through `bkNow` and `bkEdit` (the thing chosen and the screen's Undo on a slide; the tile chosen, `blockOf` and `blockSet`, and the dashboard's Undo on a dashboard); its Title is the tile's own title; its Colour is the app colour or a colour picked, as every tile's. **Speed** is one line of the Block card on a slide and on a tile alike: a short list (the app's one menu) of Slow, Normal and Fast, each with the time the whole play takes; the row says the preset, the seconds of the whole play and, where the play walks through months or stages, the seconds of each ("Normal · 8 s · 0.8 s a month"); a time set with the Motion card's "Lasts" on a slide reads "Its own time"; before and after, wiped by hand, has no Speed row; a block a controller drives says "Follows its controller". On a tile alone, **Plays** (On opening, On a click, Again and again: the time driver's three ways) and Play, which plays the block where it stands (on a slide Play opens Preview, and the Motion card says the rest). Which other living capabilities fit a tile (observation 161, "whatever can serve both, on both"): of Motion, the "Plays" follower by time fits and is built (Speed and Plays); following a controller or the pointer does not (a controller is a thing of a slide; a dashboard is driven by its filters) and a tile's place, size, turn or opacity following a driver does not (tiles stand in the dashboard's grid, and nothing under the pointer may move); of When … then, "when it is clicked, it plays" fits and is Plays' "On a click"; the other Whens and Thens do not (a click on a tile's mark filters the dashboard, a hover may not move or glow, a tile is not dragged along a path where it is read); Looks do not (a dashboard arranges the same things more than once with its tabs, saved views and steps, and a block's tile is lit by a step as every tile is). A block's play scrubbed by the dashboard's own month filter is named for a later step.
- **The Block card's design cards (plan step LO1; decisions 1859 to 1866)**. The owner (15 December 2026, observation 163): "make sure each of these has the capability to change the color, control the speed, and has more options for the user to change the design"; "Always show ... only the relevant ... so that the user does not pick and choose wrong options"; on a member's picture: "Both: a column, else upload". Under the Block card stand seven cards, on a slide's editing screen and on a dashboard's tile alike (`blkDesign` in `templates/editor/blocks.js`; a tile's panel lists them by `PORTAL.cards`' `block` line): **Style** (five tiles, Clean, Bold, Outline, Soft, Hand-drawn, each drawn small with the block's own figures; Drawn as, the kind's own looks; New blocks: Start like this one), **Colours** (Palette: One colour, The theme's colours, Shades of its colour; Stands out: None or one of the block's own members; By a rule: None, The largest stands out, Good from a figure on, with The figure; Member and Its colour, with Back to the palette), **Labels and figures** (switches Title, Names, Figures, Shares and targets; Words: Small, Normal, Large; Figures as: As their page writes them, Short, Whole numbers), **Members** (Shows: All of them or the 3, 5, 8, 10 largest; The rest as one; Order; Member and Its picture: An icon, A picture of your own, No picture), **Shape** (Corners, Thickness, Gaps, Ground), **Motion style** (Its parts: One by one or Together; At its end: No pause, Brief, Lasting; Comes in: At once, Waits for a click, A curtain drawn aside, A guess first, A card turned over; on a tile, Plays as it comes into view) and **Notes and stamp** (The period before, faint behind; up to three notes, each with Shown and Pinned to once it is typed; Stamp and Stamped: Always, When the target is reached, When the last month is the best). One line a row. A row and a card are shown only where `PORTAL.blocks.fits(kind, key)` says so: a counting figure has no palette, no member and no Members card; nothing is greyed. Every value is set through `bkSet`, which cleans the block by `PORTAL.blocks.own`, on a slide as one step of Undo and on a tile through the dashboard (`blockSet`); a kind changed drops the options the new kind does not take. The member in hand is the screen's (`E.bkMem`), never kept. A picture of one's own is read in the browser, cut square, made 96 pixels a side and kept with the block as values; an icon is chosen in the app's one icon picker. Start like this one keeps `PORTAL.blocks.look` of the block in the screen's own preferences (this browser), worn by every block placed afterwards on a slide or a tile. Copy the look (the head's brush, PH1) carries a living block's look to a living block alone (`LOOKK.blk`; the brush holds `bl`; a dashboard's `FXBRUSH.bl`), by `PORTAL.blocks.wear`; any other thing says "That thing takes no look of this kind." Speed (LD1) stays in the Block card; on a slide when it plays is the Motion card's (L1), as before. **A block's figures changed as a chart's are (observations 200 and 201; decisions 1876 to 1879)**. The owner (15 December 2026): "When a living block is added to a slide or to a dashboard, I don't have options to change the filters or the dimensions. It's just what was added initially. Is it possible to give that flexibility?"; "Follow the same principles as any other chart that gets added. I don't want you to redesign the options like we have it in any chart tile ... Use the same codebase and logic, but only give users options that are relevant for this kind of living block"; "Any column, several at once"; "Make sure to apply this for all living blocks, not just the one I gave you"; and of the window: "highlight charts only that are applicable for this living block. The rest of the charts can be grayed out so that the user doesn't pick something that is not relevant". So right under the Block card, on a slide and on a dashboard's tile, stand the engine's own option cards of the block's description, built by the chart's own row builder (`chOptRows`) from the engine's `opts` and set through its `put` (checked by the page's own rule, `fits`), exactly as a chart's cards are: **What it counts** (Measure, Divided by), **Grouped by** (By; One more for a flow and a tree, which read a second grouping) and **Filters of its own** (one row a column of the data, each a list to tick, several at once; a row says what is kept, All where nothing is). Only the rows a block reads are shown (`bkOFits`); a block of one figure has no Grouped by card. A change redraws the block at once and keeps its options, its notes and its motion; before and after falls back to its first and last month. The Figures row still opens the chart's own window (`PORTAL.farNew`) for every other choice, now with `only`: the forms the block's kind can read (`PORTAL.blocks.forms(kind)`: one table, `FORMS`) stand as they are, every other form is greyed, cannot be picked and says "This living block cannot use that form."; nothing else of the window is changed. No figures card, filter or window of a block's own was made.
- **L7's and L8's rows, the gallery's families, a block tile's head (plan steps L7 and L8; decisions 2095, 2097)**. The owner (observation 219, quoted in canvas): the bridge's months and grouping "can be changed in the panel"; the two sides "Either, chosen in the panel"; (observation 230): "Yes, the same head": a living block's tile on a dashboard gets the chart tile's head (Measure, By, filter, the chart icon), as chart tiles have, with `PORTAL.farNode.head`; the panel keeps the same options. So the Block card gains, one line each and only for its kinds: From and To (two months), Sides (a seg of the panel's own: Two members, Two months or Its split, and Two measures), One side and Other side (members), Against (a measure of its page, `bkMeasures`), Up and Size and the line Uses (the bubble race), Target for the duel and the runners; every value through `bkPut`/`bkSet` and the blocks' cleaner. The Blocks gallery groups its cards in families (the first twelve, Change and comparison, Races and rankings), still the app's one chooser. A block's tile carries `PORTAL.farNode.head` with `kinds` (its kind's drawing, the twenty-eight living blocks listed, `PORTAL.blocks.retype` on a pick), Measure and By on its description, and FT1's filter button (LO1's `blockHead` in `views/lib/widgets/window.js`, one head), kept as a chart tile's head keeps a change.
- **Ideas on a slide's thing, and the card "In words" (plan step RG2; decisions 1686, 1687, 1691, 1693 to 1696)**. The owner (observation 157): "pick and choose, see the preview, and then cancel it out and continue the regular way"; observation 90: on a slide and on a dashboard alike. On a slide of one's own alone (never a theme's canvas, a page's layout, a cover, a closing or a dashboard). The editor's part `templates/editor/ideas.js`: after every drawing (`idOver`, called by `drawAll`) the slide's things are met (`PORTAL.ideabox.meet`, the place "slide:<its key>"); the newest thing that is new and has ideas carries the one marker, "✦ 3 ideas", in the overlay beside it (right of it, else above or under), never over it, never while words are typed; a newer thing takes the marker (the older is marked seen: a slide never wears a row of markers). A click opens the list of the one component (`PORTAL.ideabox.open`) beside the thing. Pointing at an idea plays it on the real thing: `idPrev` asks `PORTAL.ideas.thingTo` and `drawStage` draws the things through `idWear`, which lets the drawing alone wear the idea (a recipe held at a place by the recipes' own `state` with `pin` and `wear`; a motion at the place k of its own from, to and easing by the motion engine's `state` and `wear`, its controller's knob moved by `put`; a chart form as its description; a thing that draws itself by the mover's own clip), 1.3 seconds there, a moment at its end, then again; with reduced motion the finished state; the slide's values (`E.doc`) are never touched, so nothing is kept and nothing is saved until Apply. Apply (`idApply`) is one `edit`: the recipe, the motion or the chart's description laid on the thing, a controller the idea needs made as "A new slider" is and pushed in the same step; the top line says "Applied: … · Undo takes it back". The card "In words" (`wordsSec`, `withWords`: before the thing's When … then and Motion cards, folded while it says nothing): one row a sentence of the register's (`PORTAL.register.sentence`), on one line (a long one scrolls sideways, never wraps), the words that can change as chips (the thing's own word, "this shape", is plain), a chip opening its short list (`choices`, the one menu `menuAt`) and a choice changing the values through `choose` in one `edit`; and the row "Ideas · Show ideas", the way back to a thing's ideas once looked at or put away. A part of the editing screen holds no value of its own (its `var` initialisers never run: the screen's body returns before them): what is previewed and what was worked out stand on `E` (`E.idPv`, `E.idLib`, `E.idC`).
- **A thing's entrance and exit, and a strip's timing (plan step ST1; decisions 1960 to 1972)**. The owner (observations 174 and 191). On a slide's editing screen a thing that shows in a step has, in its Steps card under "Shows in": **Comes in** and **Goes out** (each a menu: Nothing, then the ways its kind takes; Typewriter for a text, Draw for a shape), **From** and **Towards** (left, right, top, bottom) while the way is Fly or Wipe, **Waits** and **Lasts** in seconds once a way is chosen. The step strip's panel has the card **Inside a step** with "Its things come": Together, One after another, Overlapping. The lines are built by `enterRows` (`templates/editor/steps.js`), read by `enterNow` and written by `enterPut` through the canvas's `enterClean`, a group as one, one step of Undo (a wait or a length typed quickly is one). A dashboard tile's Steps card has the same lines (`dEnterRows`, `templates/editor/dashpanel.js`) through the dashboard's own rule, and a dashboard strip the same card (`within`, a word of `PORTAL.cards`' `STRIP`).
- **The Shapes window (plan step SH1 of `docs/plan-editor.md`, section 17; decisions 1904 to 1906)**. The owner (15 December 2026, observation 173): "when the user clicks on a shape, can you propose a very similar design theme like Living Blocks, where the user can preview and see the options? ... rather than just showing a shape form?"; chosen "Two sizes" and "A side panel"; "Everything in one scroll with search and family categorization options. Also, when a user clicks on the shapes button, the pop-up screen gives the option to make that screen bigger, maybe full screen"; "I feel scroll is better than button organized on the top", the row of families "Keep it as a marker"; "More options in the panel": words on the shape, fill and outline styles, effects, size and how many; "On the right panel, the shape tile is shown too big compared to the scroll. Make sure when the user makes that shape screen big, the user experience is top-notch [and] friendly. Also ... the user should be able to drag and position the text." The Shape chip's quick gallery of sixteen stays as it is; its "Every shape" opens `shapesWin` (`templates/editor/shapes.js`), which is the app's one chooser as a gallery window (`PORTAL.chooser.open` with `wide`; never a window component of its own): the field "Say it in a few words" (in this step it finds shapes by their names; reading a phrase into a shape is plan step SH2), a row of markers naming the families (the one in view lit; a press goes there; it never filters), then one scroll of the user's own shapes and every family of `C.SHAPES` as small tiles, each drawn by the slide's own renderer (`C.draw`) in the colours the slide wears, a family's heading staying in view while its family scrolls. A click chooses; the panel at the right draws the shape small (260 px, the shape about half of it) and offers what it is placed with: its words (dragged in the drawing to where they belong: the shape's insets, by the canvas's `wordsIns`), a look (solid, outline, soft gradient, tint with an edge: the values the Fill card writes), an effect (none, shadow, glow, glass: kinds of `fx`, glass a half-clear fill with the background blurred), its size (small, medium, large: its own size times 0.6, 1, 1.6), how many (1 to 4) and its colour (the theme colour or one of one's own, through `PORTAL.colour.two`, never a row of swatches). Each is the value the right bar keeps, set early, and stays changeable there; the window keeps nothing. "Place the shape", a double click or Enter places the shapes in the first free place, in a row, evenly spaced, chosen, as one step of Undo (`shwPlace`); a line, a freeform and a scribble take their tool as before; "Draw it on the slide" takes any other shape's tool in hand, so a shape is still drawn at any size and place as its gallery let it be. An action button is placed with its action (the canvas's `buttonGo`), shown and changed on the panel's On click, whose "Goes to" gains "Along the presentation" (the next slide, the slide before, the first, the last, the slide last shown). A shape with words shows one more handle on the slide, round and white, at the middle of its words: dragged, the words go there (`wordsAt`). Full screen is made for its size (larger tiles and cards, a roomier panel, the shape chosen kept in view; Escape brings the window back, then closes it); on a phone the window stands whole, the panel under the scroll. Change shape (`formGal`) reads `C.SHAPES` and so offers every family. Not in this step: recent and pinned shapes and a phrase read into a shape (SH2).
- **Finding a shape in the Shapes window (plan step SH2; decisions 1917 to 1920)**. The owner (observation 172): "Find a shape by describing it"; Recently used shapes, chosen "Recent and pinned": "one row of the last 12 shapes, a pin on any shape keeps it there for good, kept for the user across presentations"; (observation 182) "A fresh session for SH2". "Say it in a few words" reads what is typed by `PORTAL.phrase.shape` (the gallery's names handed in in English, French and Spanish by `PORTAL.shell.lang.word`): the shape it reads is chosen and drawn in the panel before anything is placed, the line under the field says "Read as" and its name and, after "Not understood", every word it did not read; only the shapes as good as the one chosen stay (the chooser's `say.read` answers `keys`). Place it, Enter or Place the shape places it as before. At the top of the gallery, "Recent and pinned" (the pinned first, then the newest placed, twelve in all) and "This design theme's shapes" (the gallery's kinds on the theme's own pages and on this presentation's slides that wear it), each put away while empty. The panel's line "Pin" (`Pin this shape` / `Pinned: press to let go`) keeps a shape in the row for good. What is kept is `portal.shapes-recent` in this browser (`{ v, recent, pin }`, cleaned against the gallery), carried by the workspace's document under "more" and by Back up, so it is the user's in every presentation. Every shape placed is recent: from the window, from the quick sixteen, a line or a form drawn by hand (`shapePick`). A part of the editing screen that stands after the screen has started holds no `var` of its own: only its functions are there when called (found here: a constant kept so was never set).
- **A diagram grown from a shape on the slide (plan step SH5; decisions 2010 to 2016)**. The owner (observations 172 and 216, above). Whenever one shape of the slide's own is chosen (not a line, not turned, not a theme's part, not while its words are typed or its points edited), a plus (`.ed-gplus`, `#ed-grow-<side>`, named "Grow the diagram this way") sits on each of its free sides, quiet until pointed at (24 pixels, 32 for a finger), the top one beside the turning handle; pressed, the next shape stands where `PORTAL.canvas.grow` says, joined by a connector (an elbow with an arrowhead, or the look of a line already joined to the shape), and is chosen: one step of Undo (`growFrom`). Taken: said ("That place was taken: the shape stands in the next free place, its connector bends round."); no room: said, nothing placed. Several shapes and lines chosen show the card "Shapes", "Lines" or "Shapes and lines" (`manySecs`): Form turns every chosen shape into the form picked (Change shape, `formGal`, acts on all of them), Start and End set every chosen line's heads, Width its stroke; each one step of Undo. In a presentation file they are ordinary shapes and the format's own connectors.

## The Steps window and the Controllers window (plan step SG1), and the strip's pace and note (plan step ST4)
- **The owner (15 December 2026, observation 175)**: "When selected in Slides, I want the option to be shown on possibilities/different options to use it like Living blocks with the preview, and then you select that." Chosen: "One window per chip" and "Gallery only"; the plain strip and the plain slider stay as cards. Observation 214: today's Controller menu "Delete from the code".
- **One window per chip, always**: the Steps chip opens the window "Steps" on a slide of one's own and on a dashboard; the Controller chip the window "Controllers" on a slide of one's own (controllers stand on dashboards from CT1). A chip dragged onto the slide opens its window and keeps where it was dropped. The window is `PORTAL.chooser.open({ wide: true, ... })` (`sgWin`, `templates/editor/stepgal.js`), never a window of its own; no card is chosen for the user; the button is off until one is and its words say what it does ("Place it", "Comes in like this", "Goes out like this", "Use it").
- **The cards are the register's**: `PORTAL.register.gallery(reg, which, lang)` lists them by kind (Steps: the plain strip `block:steps`, the entrances `enter`, the ways of following `follow` with Together, before and after `out`, a strip's pace `pace`; Controllers: `controller`), then any description that says `gal`; a later step adds its card with one line of the register, no code here. A slide's things chosen are offered only the ways all of them take; a tile the six that fit a tile.
- **Each card plays**: a small slide (4 by 2.25 inches) drawn by the slide's own renderer in the slide's colours, its steps walked by the canvas's own `stepper` (an entrance by `enterPlay`), a controller moved by the mover's `set` with a thing following it; it plays only while it stands in the page; with reduced motion it stands still.
- **What a card does is the screen's own rules**: the plain strip `addAt("steps")` (off, with the app's words, where the slide or dashboard has its strip; "Draw it on the slide" keeps drawing it by hand); a way of following, before and after and Play by itself `stepCtxSet` on the strip, or a strip placed with that value where there is none; an entrance `enterPut` on the things chosen that show in a step (Comes in or Goes out, From or Towards in the panel; "Take its entrance away" for Nothing; off, with words, when no such thing is chosen); a step's seconds or note on the step chosen in the panel; a controller `ctlAdd`, under the thing chosen that can follow, which it drives at once (`moDrive`, "Drives: The thing chosen"). On a dashboard the same through `O_DASH.api` (`stepsStart`, `stepSet`, `enterPut`, `stepPace`).
- **Deleted from the code (observation 214)**: the Controller chip's menu of four words (`pick`'s `ctl` menu, `kinds` and `CTLS` of `PORTAL.inserts`), its checks and the Help's menu; ST1's menus of words for Comes in and Goes out (`enterMenu`, `dEnterMenu`): their rows open the window with their way lit. Slider, Dial, Play bar and Chips keep everything they do.
- **The strip's pace and note (plan step ST4)**: the strip's panel has the card "Step n's pace and note" for the step in hand (Seconds, Note: the strip's seconds given back takes the step's own away); Outside the step offers Trail and Build up as two more icons, named on hover; a dashboard's strip the same, and "Play the flow" (By itself, once the dashboard is read; Each step).

## A timeline of the steps, a step points at a part, a spotlight step (plan steps ST3, ST2, ST7)
- **The timeline (ST3)**: one band (`editor/timeline.js`), opened from the strip's panel (the row Timeline, `sp.tl` on a slide, `ed-ds-tl` on a dashboard), under the slide and over the insert bar (`layout` counts its height); a row a step (grip, circle, name, its things as bars, its seconds, Earlier and Later); a row dragged by its grip, by Arrow up and down on it or by Earlier and Later; In reading order; a bar's wait and length dragged or by the arrows (Shift: its length), through `enterClean`; every change one step of Undo; a dashboard through `O_DASH.api` only (`stepTrack`, `stepRead`, `stepOrder`, `enterPut`, `stepPace`, `tileName`). Never a card of the Steps window.
- **Pointing at a part (ST2)**: with a step in hand the press on a chart, a table or a block asks `ptPress` (`editor/stepparts.js`): the part under the pointer in or out, its ground the whole thing; without a step in hand a mark's click stays the chart's (`e.wgMark`); the thing's Steps card has Points at (a short list to tick, `menuAt`) and Point at the largest; a dashboard tile's the same through `O_DASH.api.stepPart` and `partsOf`; the Steps window's card `deck:point`.
- **The spotlight (ST7)**: Spotlight in Outside the step gives each step its stop (`spSeedAll`); with a step in hand its ring stands in the screen's layer (`spOver`, `editor/spotstep.js`), dragged and sized; the card "Step n's spotlight" (`spSec`: Shape, Size, Round its things); one step of Undo each; not on a dashboard (the window's card is not offered there).
## A shape's dials and looks on the right bar and in the Shapes window (plan step SH6)
The owner (15 December 2026, observation 172): "I want you to be more innovative because Madav Studio is built on HTML. There is room to be more creative and to have more flexible, beautiful, dynamic shapes"; "these shapes should have the features like [presentation program] shapes, where they can be connected and shapes can be changed. I should be able to use these shapes with current shapes"; shapes with dials, chosen: all four (One shape, endless forms; Soft shapes, blobs and waves; A hand-drawn look; Glass and glow); observation 235, a hatched fill: "Yes, with the looks". Observation 217: every new panel row has its name on the left and its controls on the right.
- **The Shapes window** (`shapesWin`, `editor/shapes.js`): the family "Shapes with dials" as ordinary tiles; a shape by rule chosen shows its own dials as rows of the panel (the chooser's `range` row, one a dial; a form dealt by a number a button "Another one"), read from the canvas's one description (`PORTAL.canvas.own.dials`), and is placed with them as its adjust values. The Look row offers seven looks: Solid, Outline, Soft gradient, Tint with an edge, Hand-drawn, Stripes, Cross-hatch.
- **One rule of looks** for the window and the right bar: `shwLook(f, look, c, p)` lays a look's own values of the format on a shape in a colour and leaves its effects and its words' place as they are; `shwLookOf(f)` says which look a format wears; glass is `shwGlass` and `shwGlassPut` (the one glass). Never a second list of looks.
- **The right bar** (`shCards`, listed by `PORTAL.cards` as `dials` and `shlook` before Fill): the card **Dials** on a shape by rule alone (a slider a dial, "Another one" a button, and **Breathes** a switch where the form breathes: it sets the motion engine's follower in a loop of four seconds through `PORTAL.motion.clean`), and the card **Look** on every shape that is no line (Look as seven small tiles drawn on the shape itself; Roughness and Another hand while hand-drawn; Glass a switch, then Frost, See-through and Glow). Every value through `shGet` and `shSet` (keys `av.adjN` and `sh.*` of the panel's one get and set), one step of Undo each; the Motion card says a breath as "Softly, there and back".
- **The shape reader hears dials**: the window hands `PORTAL.phrase.shape` each shape by rule with its dials' words in the three languages; a figure sets the dial that counts, a word that says a value sets it, a dial not said stands plain; a preset that holds every word still wins.

## Madav's own shapes in the Shapes window (plan step SH3)
The owner (observations 172 and 236, as in `docs/reference/canvas.md`). The Shapes window shows the four families after "Shapes with dials" with no code of their own: tiles drawn by the slide's renderer, the family row's markers, a shape's dials as rows of the panel and as the card Dials on the right bar (no card where a shape has no dial), the size a shape is placed at asked of the canvas (`PORTAL.canvas.own.size` in `shwOwn`), Recent and pinned, the reader by name, Change shape and Grow a diagram as for any shape.

## A dashboard's tabs beside its title, the column of tabs deleted (plan step DT1)
The owner (15 December 2026, observation 233, with two screenshots of a dashboard, a red box round the editing screen's side column of tabs): "Some tidy-up activities: Remove the side tab option. Against, in front of the title, always provide tab options with a plus tab. User can click there and add more tabs. That's why. Second, remove that back arrow. Your documents: it's a duplicate, as we already have a back arrow on the top. Move those two icons as shown, next to the folder and cloud icons, and keep that in the same row as the title. Now that you are removing your documents arrow, move the title above the title tabs, and the icons on the right side remain aligned." Asked how far the removal goes, the owner chose "Delete from the code" for the side column of tabs. So a dashboard's editing screen has no strip: no column of tabs on the left, no small drawing of each tab's tiles, no narrow window's row of the tab before and after (`templates/editor/dash.js` keeps `paintDash` only to put the strip away). Everything the column did is done by the tabs beside the dashboard's title on the stage, the same as read (plan step DT1 in the KPI engine's reference): a click shows a tab, "+ Tab" adds one, a double click or F2 names it, a drag or Alt and an arrow puts it elsewhere, a right click opens its menu (Show this tab, Rename, Move left, Move right, Remove the tab), Delete removes it; each one step of the dashboard's Undo, which is the screen's line of Undo; what it did is said on the screen's top line too (`onHist`). Never bring a column of tabs back on a dashboard's screen. This replaces, in plan step U1's rule, "the strip is the dashboard's own tabs".
- **A panel's rows since plan step PN1 (observation 217; decisions 2040 to 2052)**. "A panel is data" holds; how a row sits changed for every card: its name on the left and its controls on the right, wrapping in the field column; a colour one round swatch that opens the Colours window; a picker's tiles icons named on hover (see `docs/reference/ui.md`, "The right panel tidied"). The cards that drew a block of their own were brought under it: a table's Style previews and its Find and Replace (two rows, "Find" and "Replace with", each field with its actions as icons beside it; what was found a sentence under them), a recipe's line ("Recipe 1" left, its words and its cross right), a look's line ("Look 1" left), a theme's cards (in the field column under "Wears" and under a dashboard's "Theme"), a shape's Fill (its colour named "Colour" beside the kinds named "Fill"). A sentence (In words, a note), a formula and the lists of a slide's animations and shapes stay as wide as the card.
- **A panel's rows in a pane that wears the new form (step PN1b, 24 December 2026; decisions 6040 to 6059)**. The owner: "the right panel that we developed for data source has a similar theme. That is something that we will extend to the rest of the right panels."; on the mock of the text's panel: "Yes, the text's panel is right, go ahead". "A panel is data" holds, and so does every card, row and choice: only how a row is laid changes, and only in a pane of the builder's one list (`PORTAL.panel.TOP`; `docs/reference/ui.md`, "The right panel in the new form"). The editing screen hands the builder the card table's kind of what is chosen (`paneKind`, as `of`) and gives the pane's cards their icons from one table (`paneIcons`, `paneWear` in `templates/editor/pane.js`). A text is the first kind: its eighteen cards (Appears, Living sentence, Styles, Typography, Paragraph, Lists, Leads to, Text box, Letters, Size and position, Box, Effects, Depth and light, Material, In words, When … then, Motion, Arrange) are laid as groups, a heading over its tiles or its field. A maker changes nothing but what it says of a row: `short` for the word under a tile (Weight, Style, Case, Align, Indent, a shadow's and a reflection's presets, Goes to, Order), `pics` for a drawing a choice had none of (Arrange's icons, Case's "As typed"), `sub` for the line of an effect and of a recipe, `ground` for the light ground a row's samples are made for (the text styles and the word styles, which wear the theme's light colours: `smpGround`, the slide's own ground where it is light, else white). No maker lays a row, asks the surface, or knows whether its pane wears the form. Since step PN2a a shape, a line, a connector and several things wear it too: a maker says `short` (an arrowhead's form and size, a pattern's slant, a dash with two dots), `pics` (what a figure moves) and `ground` (a shape's looks), and a shape's `Form` and `Points` stay buttons under their names. Since step PN2b a picture and an empty place for one, an icon, a logo box, a live object, a title, a subtitle, a page number, a footer's text, a box, the main area and a file's own things wear it (decisions 6080 to 6089): a maker says `pics` for a line's kinds and dash types (`dashPics`, `dashTypes`) and for a live object's Plays; the band's `hard` row, a file's animations (`anim`) and why a thing stays drawn from its file (`stay`) are as wide as their card. Since step PN2c a living block of every kind, the strip of steps and a controller wear it, on a slide and on a dashboard (decisions 6110 to 6119; `dashPanel` says to the builder what a tile is, and hands the colours of the theme the dashboard wears as `theme`): a maker says `short` (Steps from, a controller's Steps through, a block's Figures as, Build up, Overlapping) and `pics` (Side shown, How many), and in a row of its own asks the builder for tiles (`make(ctx, paint, tiles)`: a formula's signs in `forks.js`, the names a look may start from in `looks.js`, whose card also stands in a slide's old pane, where `tiles` is none and the names stay as they were). Every other pane (a chart, a table, a slide, a theme's pages, a dashboard's other tiles) is as PN1 left it, until its step.

## The Help's left side (plan steps HW1 to HW3; observations 218, 220 to 223 and 231)
- **A rail of chapters, never one long list (HW1)**. The owner: "The current format looks like a big list on the left side... I want to organize it to make this help document super, super friendly, easy to search, easy to read, and easy to understand. By looking at it, the user should know, 'Okay, these are the capabilities, etc.'"; chosen "C. A chapter rail", "Fold when long", "Icons with names", "Chapter cards". The left side (356 wide) is a strip of chapters, each an icon with its short name (a chapter's `short` and `icon`, three languages), only chapters that hold entries, and beside it the chosen chapter's parts and entries; a title is never cut off; a chapter of more than eight entries folds by part with counts (`PORTAL.help.rail`, `fold`); the open entry is marked and kept in view; a search says how many it found and groups them by chapter (`found`); Keyboard shortcuts at the foot; the right side's home is a card a chapter and each chapter has its own page; an entry's page is not changed by any of this. Back: the search, the entry, the chapter, the Help. A chapter of more than eight entries gives every entry a part, named by what the user does.
- **"For you" (HW2)**. Chosen "Both, on top", "First on the rail": the rail's first item, what the Help opens on unless opened at an entry; "On this screen" (the shell tells the screen: `PORTAL.helpview.open(id, from)`, `PORTAL.help.here`; a screen with no entry reads Getting started) and "Opened lately" (three entry names in that browser, `portal.help.lately`, cleaned by `PORTAL.help.lately`; values alone, nothing at the web address).
- **A capability that works in several places is written once (HW3)**. The owner: "Some of the functionalities are applicable across different options, like living block will be available in the dashboard and in slides. How do you intend to cover that separately in each section?"; chosen "Once, listed in both". An entry keeps one home; `listed` names the other chapter and part, which shows it after its own with "also on slides" or "also on dashboards"; its page says "Works on", with a switch only where the clicks differ (`alt`: that place's where, steps, demonstration and Try it); opened from the other chapter it is read for that place first, and Before this and Next follow the list it was opened from; a search finds it once. Every entry of Slides or Dashboards whose `on` is "both" is listed in the other chapter (the check refuses one that is not); `on` says what the app does, checked against the code. Never write the same capability twice.
## L9's family and rows, LO2's entries, CT2's cards (plan steps L9, LO2, CT2)
The Blocks gallery's fourth family is Parts of a whole. Inside a family the blocks are ranked by the blocks' own rule (`suits`): on a dashboard by the dashboard's own figures, strictly; on a slide a block is greyed only when no page can feed it; a greyed card is `aria-disabled`, its line the reason, and the chooser itself is unchanged (the owner, observation 201: "The only ask is to make non-relevant charts not selectable. Don't change the UI design."). "Bring it to life" stands where a chart's actions already are: a dashboard tile's three dots (`PORTAL.chead.dots`' `alive`) and, on a slide, the chart's own card (`ed-ch-alive`, since a slide's chart has no three dots); "Back to a chart" is one row of the Block card; one step of Undo each way. The Block card gains Compare, Against (two measures), Stands on, Each coin; Labels and figures gains Says itself in a sentence; every value through `bkSet`. The Controllers window shows the Compare switch and the Stepper from the register; a controller's card offers six kinds; a switch or a stepper chosen as a thing's driver gives Side shown or How many at once.

## Shapes that know a figure or their words on the editing screen (plan step SH7)
The owner (observation 172, ideas 5 to 7; observation 238: "Any dashboard's"; observation 217: the right panel's rows). The Shapes window's
panel has the row **Fills to a figure** (Off, On) before placing ("the figure" as one more row, the review's note); placed on, the shape
fills to its sample share. A shape chosen on a slide has the card **Fills to a figure** after Look: a switch, **Figures from** (the
chart's own chooser, `PORTAL.farNew`, as a living block's figures: every KPI of every dashboard and page, this one's first), **Target**
(once a page is chosen) and **Filled** (while none is). A label that fits its words grows as it is typed (`grow` in `editor/typing.js`
asks `own.fit`). A callout's tail handle shows dots of the things near it while dragged; let go on one it is joined (the handle shows
joined, the connectors' look: `.ed-adj.joined`), elsewhere it is free; Change shape to a form with no tail lets the join go. Every change
is one step of Undo.

## The rail and a thing switched off (plan step OL0, 16 December 2026)
- The owner (observation 251): "adding shapes is available today in slides in the bottom rail. If I activate it for dashboard, shapes
  should be available in the bottom rail in dashboard, so even the position of that functionality should be consistent." The slide's
  bottom rail and the dashboard's insert bar are one rail drawn once by the editing screen (`barTools`, `templates/editor/screen.js`),
  its places and their order the core engine's one table (`PORTAL.inserts.rail(kind)`, which asks `PORTAL.core.rail`): the order is the
  slide's rail as it stood (Text, Shape, Table, Chart, Blocks, Steps, Controller, Picture, Icon, Logo), so nothing moved. A tool that is
  switched off there, not built there yet or not held by that kind of page (a theme's page, a cover) leaves an empty place a chip wide,
  neither focused nor read out. Where the rail has no room for the empty places they give way, after the closer fit (`snug`) and before
  any chip narrows or folds into More; a phone's rail, which scrolls sideways, keeps none.
- The owner (observation 252): "off hides and disables it there (what was already made with it is kept, never deleted)". A thing whose
  capability is switched off stays drawn and is still chosen, moved, sized, ordered and removed (arranging the page is no capability of
  its own); in the place of its own cards one card says it is switched off and where to turn it on, and its words are not typed in place
  (`coreHeld`, `heldSec`). A motion, a When … then, a look, a spotlight step made before stays in the slide and still plays where the
  slide is read or presented; only making and changing it is not offered. The screen follows a switch at once, with no fresh page: Admin
  Control sends the event `portal:core` and the screen makes its rail and its cards again, lets go of a tool whose capability went and
  ends a typing in a thing now held (`onCore`).

## One pane builder and one card table (plan step OL1 with PN2; decisions 2450 to 2462)
- The owner (16 December 2026, observation 244): "When a user clicks on a tile, be it on a slide or on a dashboard, all of its
  capabilities should be shown in the right pane so the user can change that particular tile." Observation 247: "Yes, and shapes on
  dashboards too". Observation 249: "I call this the core engine. Any capability works one way. Now, whether we allow that capability
  on the dashboard, data sources, or slides can vary, but the codebase, the way the solution is rendered on the screen, and the
  controls should be unified."
- **One card table.** `PORTAL.cards.of(kind, o)` (`templates/views/lib/widgets/cards.js`) reads ONE table, `KINDS`: a row a kind of
  thing (a chart, a big figure, a table of figures `pivot`, a linked chart, a living block, the strip, a controller, a text, a tile of
  words `words`, a picture, a table, a shape, a line, an icon, a theme's parts, a file's own things, several things `many`), its
  cards in their one order on every surface: Steps, Look in hand, the kind's own cards, its look (Typography, Fill, Border, Effects),
  Size, then In words, When … then, Motion, and Arrange last. The two tables it replaced (`TILE` for a dashboard, `THING` for a slide),
  the strip's list and the special cases written in `of` are deleted from the codebase. A card's suffix says the one kind of page that
  holds it (`@own` a slide's own thing, `@theme`, `@free`, `@thing` a thing of a canvas); `CARD` names the core engine's row of a card
  that is a capability with a switch (`stepsin` steps, `lookin`, `steplk` and `looks` look, `spot`, `words`, `click` when, `motion`),
  and `of` leaves such a card out where `PORTAL.core.allowed` says no: nothing else may differ between a slide and a dashboard.
  Where the two surfaces still keep two things for one idea (a text and a tile of words, a picture and a tile holding one, a table and
  the tile holding it) each has its row until plan step OL-2 makes each pair one.
- **One pane builder.** `paneSecs(S)` (`templates/editor/pane.js`) is asked by the slide's panel (`paintPanel`: `{ list }`) and the
  dashboard's (`dashPanel`: `{ A }` a tile, `{ strip }`): the card "Switched off" where the thing's own row is off, else the kind
  (`paneKind`, `tileKind`), the table's ids, and each card from a map of makers by id (`thingCards`, `tileCards`, `stripCards`).
  Deleted from the codebase: `objSections`, `objSections0`, `objSecs`, `objSecs0` (the slide), `dSecs`, `dStripSecs`' own order (the
  dashboard), `chartSecs`, `linkSecs`, `blkSecs`, and `withClick`, `withMotion`, `withWords`, which each found their own place in a
  list. A new card is an id of the table and a maker by that id; a maker may ask how a thing is kept (a canvas's thing keeps `f`, a
  tile keeps `fx`: two stores until plan steps OL-2 and OL-3), never which surface it stands on.
- **One Chart card** (`chartCard(X)`) and one set of option cards (`optCards`, over `chOptRows`) for a chart on a slide and a chart
  tile; `X` only says how this chart is asked (its keys and ids, where its figures come from and the window that changes it, its
  forms, its note's key, its months, the members it can light, whether a living block can show it). Its title follows the form (Big
  figure, Table, Chart) on both.
- **PN2, what each surface gained.** A dashboard's chart, big figure and table of figures: **Months** and **Lit** (the description's
  own `f.month` and `lit`, through the engine's `api.own`, one Undo), its **Colour** and the **Others'** colour in Look (three more
  values of the tile's look, `acc`, `oth`, `oa`, cleaned by `PORTAL.cards.clean`, worn by `fxOn` as the two properties a slide's chart
  wears), **Figures from** as a button that opens the one Add a chart window (`api.from`), **Living block** (`api.alive`, the three
  dots' own code, `aliveKind` and `aliveGo`). A slide's chart, linked chart and living block: **Note** (the thing's `memo`),
  **Typography** (family and colour), **Fill**, **Border** and **Effects** (the thing's `f`, dressed by the canvas's one `boxLook`
  through `tileLook`). Steps stands first on a tile, as on a slide's thing. Not shown where not built, by the register alone: Look in
  hand, In words, When … then, Motion and the spotlight step on a dashboard (plan step OL-3), Arrange on a tile (OL-3).
- **OL0's remainder.** A tile whose row is switched off on dashboards loses its head's shortcuts (form, Measure, By, its own filter;
  a block's head) and its marker of ideas, not only its cards and its rail place (`tileOff`, `coreOk` in the engine's `heads.js`,
  `PORTAL.cards.row`); the page's filter bar asks the row `filt`, the marker of ideas the row `ideas`, Add section the row `sections`
  (off: none is added, the sections made stay): their states went from `held:OL-1` to `on`, so their switches stand in Admin Control.
  A dashboard on the editing screen draws its tiles again when a switch turns (`api.fresh`).

## A tile's thing in hand; one Copy the look; one Undo (plan step OL2)
- `editor/dashtable.js` holds a tile's thing in hand for a table, a text and a picture alike: `dtSync` takes the chosen tile's thing
  onto the stage, `dtLay` lays the stage over the tile (a text's height measured from its words), `dtKeep` writes it back through the
  dashboard (`thingKeep`), `handCtx` is the pane's context while a thing is in hand. `paneSecs` shows the thing's own cards from the
  one row of its kind, with the tile's Steps and Size. Escape lets go of the tile.
- `E.line` (made by `PORTAL.history`) is the screen's Undo; while a thing is in hand its steps go on the dashboard's line.
- One copier: `brushFrom`, `brushSaid`, `brush`, `brushTile`, `brushTop` (`editor/typing.js`) with the dashboard's `brushOf` and
  `brushGive`; `dashBrush` and its paint are deleted.
- The insert bar on a dashboard: Text's seeds are the slide's (`seedThing`), Picture is a chip of it (`dashArm`).
- **One maker of the look cards (decision 2519; the owner, 17 December 2026: "Finish it in OL-2 now").** `lookSecs(X)` in
  `editor/pane.js` makes the four cards Typography, Fill, Border and Effects for a chart's tile on a dashboard and for a chart, a
  linked chart and a living block on a slide. One set of rows: Family, Size, Style, Colour, Highlight, Align; Fill, Second colour,
  Transparency, Padding (pixels); Colour, Width, Dash, Corners, Corner; Shadow (a switch) and the effects (a shadow, an inner
  shadow, a glow). `X` says only how this thing is asked: its keys and ids, a colour's row, a value as it stands, a colour's words,
  what "nothing set" is called, its effects' reader and writer. `thingLook(q)` is a canvas thing's (its `f`, through the pane's
  context), `tileLook()` a tile's (its `fx`, through the dashboard's `look`, one step each). The Effects card `fxSec(q, kinds, AX)`
  takes a reader and writer; `fxRead` and `fxWrite` say one value of an effect for both. On these boxes a kept `sh` is the Shadow
  switch, never folded into the effects. The dashboard's own rows of these cards and the slide's own are deleted from the codebase.
## Rename by double-clicking the name (step RN1; the owner's observation 302; decisions 2790 to 2799)
- **The owner (16 December 2026)**: "Double-clicking on those slides or presentation titles should be able to make it editable to
  rename. There is no need for another rename button at the bottom." Chosen: "From the code, now".
- **One rule of naming in place**, `PORTAL.inplace` (`templates/inplace.js`): `edit(node, o)` puts the house's field (`ipl` with the
  place's own field class) where the name stood, its words chosen; Enter or a click away keeps, Escape cancels; the words are cleaned
  (spaces folded, trimmed, cut to the place's length); an empty name is refused and said; the same name changes nothing; `o.keep(v)`
  is the place's own rule of keeping. A presentation's title at the strip's head (`.ed-shn`, `ed-ds-name`; a section's
  strip: its name, as the top line's field keeps it), a slide's name under its drawing (`ed-tn-name`, through `SL.rename`, 80 at most;
  another slide is opened first and its name turned into the field once the screen has moved on), a presentation's section
  (`ed-sec-name`) and a dashboard's tab (`wg-tab-name`, 24 at most, "Main" and a name in use refused, one Undo through `tabDo`) ask it;
  a new name changed in place goes through it, never a field of its own.
- **The strip's foot holds no Rename** (`ed-ds-ren` and its twin deleted from the code with their words); the top line's name field,
  a section's menu and F2, the right pane's Name and the home's Rename… stay. A cover and a closing keep their fixed names; a page
  tile's name in a section's strip stays its always-typed field. "+ Tab" keeps its small window (it names a tab that does not exist).
- A double click on a slide's name is read as two clicks on the same name within half a second (a first click that opens another
  slide draws the strip again); a move to a slide whose address is already set spends the pending move (`edGo`), so two quick clicks
  never open the screen twice. On a phone a double tap is the double click.

## Undo as a list of changes, only what changed drawn again (plan step OL-2p; decisions 2835 to 2849)
The owner (observation 277): "when creating slides and adding live buttons, connectors, steps, and sometimes tables, especially slides,
they feel laggy ... There is an opportunity to really make it a super fast and super, super great experience." Observation 307: the
measurement's three findings (`docs/history/slide-editing-measured.md`) built as a step of their own.
- **A state is a picture.** `snap()` (`editor/head.js`) gives `{ pic, name, values, rec }`; `pic` is `docPic()`: each thing of each
  canvas of `E.doc` as its own text under "<canvas>/<id>", and the rest of the document (the order of the things as their ids, the
  look, the ground, the theme worn, the looks) as one text, made by `PORTAL.history.picture` with the picture made before
  (`E.lastPic`), whose text it shares for every thing that did not change. `sameAs` asks `PORTAL.history.changed`. `restore(s)` calls
  `docPut(s.pic)`: only the things whose text differs are made again from the picture (the others stay the very things they are),
  and the rest only where it differs. A document whose things cannot be told apart by an id is kept whole (the rest starts with "!").
  The line's own rule (`push`, `undo`, `redo`, `mark`, `back`, `drop`, a burst) is untouched: what is one step did not change.
- **The part redraw.** `drawStage` remembers the picture it drew (`E.drawnPic`; none while an idea is previewed). `refresh({ part:
  true, also })` is asked by `edit()`, `restore()`, the end of a gesture (a drop, a size, a turn, points, a crop; a table's own
  gesture) and `typeEnd` (with `also`: the thing just typed, drawn until then as it is typed). `drawAll({ part })` asks `drawPart`:
  the things whose text differs from `E.drawnPic` are drawn again alone by `redrawOne`, the lists the screen keeps of what is drawn
  (`E.drawn`, `E.drawnAll`) follow, then the handles, the ideas' marker and the rulers are laid once.
- **It is the whole redraw** (`drawPart` answers false) when: the screen is not on a slide of one's own (a theme's page, a cover or a
  closing, a tile's thing in hand, a wide page, a file's slide); a thing was added or removed, the order, the
  ground, the theme worn or a look changed (the picture's rest); a changed thing is not a shape, a line, a text, a picture, an icon
  or a table, or is a part of the theme, a file's own thing or a thing with a note under it; its kind, group, joins, tail's join,
  hiding, steps, entrance, click, recipes, motion, part pointed at, figure, breath or role changed (`PART_SAME`); a text is or was
  a layout's empty place; a chart is linked to a changed table; the slide has looks; an idea is previewed or a look is laid; more
  than twelve things changed. `drawAll()` called with no word (zoom, a theme arriving, a step in hand, sample content, a chart's
  figures read again) is always the whole redraw.
- **Drawn where it is laid out.** `redrawOne` draws a thing into a holder that stands on the stage itself (never seen), then puts it
  in its place: words shrunk to fit their box and a table's cells shrunk to fit are measured as in a whole redraw.
- **The strip's small copy** of the slide being made is drawn once, with the save (`paintStrip(late)` sets `E.miniDue`, `save()`
  calls `miniLate`); with no save on its way it is drawn right after.
- **The Table panel built once and kept.** While the same table stays chosen its panel was already kept and painted; it was made
  again (about two thousand elements) each time the table was chosen again. `paintPanel` now puts a table's panel aside whole when
  the table is left (`E.tbPane`: its elements, its panel, where it was scrolled) and puts it back, its rows painted, when that table
  is chosen again; `tbPaneKey` says what it was built from (its kind's signature: the table, its effects, the steps and looks in
  hand; the theme worn and its colours; a file's slide). A reset of every panel (`E.panelKind = ""`: the language, the unit, an
  Admin Control switch, the list of everything) drops it. One panel is kept, the last table's.
- **A key in a cell.** `onCell` writes the cell's values and asks for the save; `cellGrown` measures the typed cell's row once, with
  the next frame, and only when it grew or shrank lays that table again (`tbSync(id)`: its height, its frame, its tools, the
  panel's size); `bindCell` keeps the row's height as it stands. A key in a text was already the browser's own in its box (`onType`).
- **For the checks**: `PORTAL.editor.current().redraw()` draws the whole stage again from its values.

## Add a chart takes one or many; Change into a chart (step AM1)
- **Add a chart ticks** (observation 311): `chartWin` keeps `st.ticks` (source, group, key, spec) in the order ticked; the cards and
  columns are the chooser's `multi` groups, "A new chart" and "Bring figures" one action each; the window's group "How they come in"
  (Live from their source, My own copy; `PORTAL.farCopy`); `goWords` says "Place n charts"; `chMake` places one by `chPlace` as before
  and many by `chPlaceMany` (a dashboard: `O_DASH.api.placeAll`; a slide: a grid in the room of the place for content, two to a row,
  three from five, one `edit`). With `into` the window takes one.
- **Change into a chart** (observation 313): `chIntoOk(q)` (a text or a picture, not a title, an empty place, a theme's part, a file's
  thing, a cover or closing; where `coreOn("chart")`), the first icon of the pane head (`ed-hchart`, `headActs`), `chInto(q)` opens
  `chartWin(q.id)`; a dashboard's tile in hand is let go first (`dtEnd`); on a slide `chPlace` puts the chart in the thing's place
  with its id, `shows` and `se`, one Undo.

## The slide's cards on a dashboard's tile; shapes, icons and connectors from the rail (step OL-3, first part)

The owner (observations 244, 247, 253): "all of its capabilities should be shown in the right pane"; "the same Shapes window and
right pane as on slides". On a dashboard the Motion, When … then and In words cards are the slide's own makers, made for the tile
as the thing it is (`tileQ`: the dashboard's `moveOf`, marked `tile`; `moOne`, `moPeers`, `moObj`, `moEdit`, `moColour`,
`moPreview`, `moFor` in `editor/motion.js`), where they stand asked of the one table (`tileCards`: `S.words`, `S.click`, `S.motion`;
with a text, a picture, a shape or an icon in hand: `paneSecs`). A rule asks what the thing is (`q.tile`), never the surface
(`moFits`, `trigable`, `trigTo`, `idCan`). A tile's click is a recipe: the card's first line "On click" (S14c) is a slide's.
Shape and Icon on a dashboard's rail place a tile (`arm` -> `dashShape`, `dashThing`; the Shapes window's `shwPlace`); a line arms a
connector (`dashJoinArm`); a shape, an icon or a connector chosen is in hand through the one stage laid over the tile (`dtSync`,
`dtLay`, `dtPin`, `dtKeep`), with the slide's cards. The full text of the step: `docs/reference/kpi.md`.

## The slide's Looks cards and On click lines on a dashboard; a tile's shape (step OL-3b)

The owner (observations 244, 251, 274): "all of its capabilities should be shown in the right pane"; "even the position of that
functionality should be consistent"; "it should be one core". The Looks card (`looksSec`), "This step shows" (`stepLookSec`) and
"Look in hand" (`lookInSec`) are one maker each for both surfaces (`editor/looks.js`): `lkTiles` is the dashboard's doorway where
the things are tiles, `lkObjs` the things or tiles as the looks ask them, `lkEdit` a change kept where they live (a slide's Undo,
or `lookSet`); `lkCan` asks the core engine's row `look` and tests no surface. On a dashboard they stand where a slide has them:
with nothing chosen under the Dashboard card, beside Steps on the strip's pane (`stripCards`: `S.steplk`, `S.looks`), and first
on a tile's pane (`S.lookin`). Scrub and Play lay the in-between on the grid (`lookShow`).
"On click" (step S14c) is no longer a slide's alone (this replaces OL-3a's decision 2536): the first lines of `clickSec` are made
for a thing and for a tile alike. For a tile (`q.tile`): `onEdit` keeps through `moEdit` (the doorway's `movePut` puts `on`),
`trigTake` arms the dashboard's engine (`trigArm` -> `clickArm`) so the tiles it acts on are chosen on the grid itself, `goList`
and `goDef` offer a tab, a step of the dashboard's strip or a page; `dashPanel` puts them down when another tile, or none, is chosen.
A shape tile's cards: "Fills to a figure" stands for a thing of one's own in hand (a slide's, or a tile's); Rotate stands on the
Size card of a shape or icon tile (`paneSecs`); Freeform and Scribble on a dashboard open a tile to draw in (`dashShape`,
`E.dtDrawWant`, `dtStart`, `freeMake`). The full text: `docs/reference/kpi.md`, "Looks, On click and a tile's shape on a dashboard".
## A slide's page filters (plan step OL-3c; decisions 2900 to 2909)
The owner (16 December 2026, observation 274): "When a capability is developed in the future, always make it available for all capabilities. We may not use it, but it should be one core. That way, we do not duplicate multiple logics for the same purpose."; (observation 275): "And in admin control, "always on" also should be a switch. It is up to the company or user to decide to switch off or switch on.", chosen: "Build them, as switches" (Page filters showed "—" under Slides); (observation 288, use 7): "Filter live while presenting (page filters on a slide answer on the spot)".
- **One bar**: a slide's page filters are the dashboard's own filter row and line (`PORTAL.kpiHost.filters`, `chips`), asked for a slide by one small host, `PORTAL.kpiHost.slideFilt` (`templates/views/lib/kpihost.js`): the same pills, lists, search, plus and cross. No second bar is written; `filters` only learned that whoever asks may keep which filters show itself (`o.set`, `o.canSet`).
- **One rule**: a filter is a grouping of a page whose figures stand on the slide (a live chart, a living block, a shape that fills to a figure). What is chosen lives in that page's view on the slide (the lens of step S14: `lens()` with `F`, `toggle`, `drop`, `names`, `set`; the page's engine answers `filt(lens)`: the groupings, a member's name, what a grouping still offers), so every chart of that page there answers, and a click on a mark and the bar are one thing. A chart with filters of its own is narrowed further, as a click on a mark narrows it since S14 (decision 2900; a dashboard's tile with filters of its own counts under those alone, the owner's earlier rule). **Since step OF1 (decisions 2940 to 2942) decision 2900 is replaced by the dashboard's rule**: a chart with a filter of its own keeps to its own filters alone on a slide too; the slide's page filters and a click on another chart's mark narrow only the charts without one (see `docs/reference/kpi.md`, "One rule for a chart's own filter (step OF1)"). A filter also narrows the charts of another page on the slide that has a grouping of the same name (decision 2901). **Since step FL1b** (9858, 9932): the page filters reach a chart with a filter of its own too, unless it stands apart; the list offers the names of every source on the slide, and a name one of them does not have leaves nothing of it (`docs/reference/filters.md`).
- **Kept as values**: `pf` beside the slide's `objs`: `{ d: [[page, grouping]], f?: { page: { months, F: { grouping: [names] } } } }`, at most eight filters, cleaned by `PORTAL.canvas.pageFilt`; a slide of one's own only (decision 2903). It rides wherever the slide's looks ride (`templates/shell/slides.js`, `editor/head.js`).
- **On the editing screen** (`templates/editor/pagefilt.js`): the row "Page filters" stands just above the slide, never on it, in a root of its own that wears the pages' stylesheet (`#ed-sfilt`); the plus adds a filter of the slide's pages, the cross takes it away, a value ticked is what the slide opens with; every change is one step of the one Undo; the kept choice is put into the editing screen's views before the charts are drawn (`pfStart`), also after Undo and on another slide. No row on a slide without a figure of a page (decision 2904).
- **Read** (`templates/views/lib/slide.js`): the bar and the line stand over the slide when it offers a filter, without the plus and the cross; what a reader chooses is the visit's and is let go when the slide is left (decision 2902); a file of information only says in words what was filtered.
- **Admin Control**: the core engine's row `filt` is a working switch for Slides (`slides: on`, its description `deck:pagefilt`); off hides the bar, the charts show everything, and what was made is kept (decision 2906).
- **What is kept stands as each page's rows come in (step FX18, decision 5790)**: the kept choice is put into the views once a page (`seen` in `slideFilt`'s `start`), not once a slide: until
  then a slide opened right after a fresh load read unfiltered, also presented, and opened in its editing screen before its rows were in it lost what it kept. A page that comes in
  later takes what stands now, so a choice the reader made meanwhile in the same grouping holds for both; what is kept of a page still being read is no change of the reader's (`reading`)
  and stays kept in its place. A dashboard's own kept filters have no such order: a dashboard is made once its rows are in.

## One code for a slide's steps and a dashboard's (plan step AF-B, its first part; decisions 2960 to 2969)
The owner (observations 249, 250 and 274): one code, one way of drawing, one set of controls on slides and dashboards. The audit
after unification (finding F1): the cards, the rows and every change of a dashboard's steps were a second writing
(`stripCards`, `dStepRow`, `dEnterRows`, `dEnterNow`, `S.stepsin`, `dStepGet`, `dStepSet` in `editor/dashpanel.js`, keys `ds.*`).
They are deleted. Since this step:
- **One adapter, at the head of `editor/steps.js`**: `tileSteps()` (on a dashboard the strip and the tiles the engine hands as
  things, `O_DASH.api.stepThings`, read once a change of the dashboard and forgotten by `dFresh`; null on a slide), `stripObj()`,
  `stepThings()`, `stepObj(id)`, `stepGroup(id)`, `stepChosen()` (a dashboard: the tile chosen), `stepHand()` and `stepHold(id)`
  (the step in hand: a slide's `E.stepIn`; a dashboard's the step its page shows, else the one whose card stands open),
  `stepEdit(fn, o)` (a change kept where the strip lives: a slide's `edit`, a dashboard's `O_DASH.api.stepsPut`, one step of its
  Undo) and `stepDef()` (the colour a step wears with none of its own). The tile chosen is one thing for every maker: `tileQ()`
  (`editor/motion.js`) carries its `shows`, `se` and `pk` too.
- **Every card, row and change of the steps is made once, by the slide's makers**: `stripOwn`, `stepRow`, `stepAdd`,
  `stepRemove`, `stepColour`, `showsSec`, `enterRows`, `enterNow`, `enterPut`, `stepCtxGet`, `stepCtxSet`; the dashboard's pane asks
  them (`paneSecs({ strip })` is `thingCards([strip], strip, "strip")`; a tile's `S.stepsin` is `showsSec()`), with the slide's
  keys (`sp.*`, `st.*`, `se.*`, `stn.*`) and the slide's ids (`ed-sp-*`, `ed-st-in`, `ed-se-*`, `ed-stn-<i>`, `ed-stc-<i>`,
  `ed-stx-<i>`, `ed-st-pk`). The Steps window (`sgDashApply`), Points at (`ptPut`) and the timeline (`tlSrc`, one source) change a
  dashboard's steps through the same adapter. A maker asks what a thing is (`q.tile`), never the surface.
- **What a card says differently for a dashboard's strip, by what the thing is**: the Steps card's note; the row "The strip ·
  Remove the steps" (`ed-sp-drop`: a dashboard's strip is no thing of a page that Delete takes away); no row of the theme's
  seven colours in the step's colour window; the circles' Size shows "Auto" with none said; Play the flow's words; no Size and
  position and no order; the default colour is the dashboard's (`dColourDef`).
- **What changed on a dashboard because the code is the slide's**: a step's name is kept as it is typed (one Undo the whole name);
  the last step's cross is off, as on a slide (Remove the steps takes the strip); a step's colour that is one of the theme's is
  kept by its name; the circles' Size is kept (it never was); a name's length is the canvas's limit.
- **Held back until the step's third part (AF-B3)**: the slide's spotlight card on a dashboard's strip (`spOn` answers no for a
  thing marked `tile`), until the rule of the light is one. **Built since (AF-B3, below)**: the card shows on both.
- A new card or row of the steps is written in `editor/steps.js` once and shows on both; never a card of its own in
  `editor/dashpanel.js`. The walk: "A dashboard's steps are the slide's steps (plan step AF-B".

## The spotlight card on a slide's strip and a dashboard's (plan step AF-B3; decisions 3060 to 3066)
The owner (observation 327, "Same card, follows tiles"): on both surfaces a spotlight step keeps its light's shape and size in
the slide's card; on a dashboard the light always sits on the step's tiles as they stand, with no dragging; a slide as today.
- `spOn` answers yes for a dashboard's strip that says Spotlight (the core engine's row `spot`, the surface in hand). The card
  is `spSec`, made once: on a dashboard's strip (`spTile`) its rows are Shape (Circle, Oval, Box) and Size as a per cent against
  the step's tiles (`sp.slk`, a slider from 50 to 300; 100: just round them); no Place row and no ring on the page; its note
  says "The light always sits on the step's tiles, wherever they stand."
- A change is kept on the step's `sl` through `stepEdit` (one step of the dashboard's Undo; a size dragged is one step); a step
  that keeps none shows Box, 100 %: the light a dashboard always had.
- A dashboard's pane is made again when Spotlight is chosen or left (`dStepSig` says so), so the card stands in the pane only
  while it applies, as on a slide.

## The slide's keys, the one list and a controller's sources on both surfaces (step AF-E2, audit AU2 F3)
The owner (18 December 2026, observation 326, "Accept the mock's proposals"): made the same on slides and dashboards: "the keyboard on
the editing screen (every key on both), "Everything on this …" (drag to reorder and double-click rename on both)", "a controller's
sources (Drives, A chart's months, The looks, A new slider on both)"; "size and position (free page against grid) kept, by nature,
written down".
- **The keys**: one map of the keys a slide and a dashboard share (`keyAct` in `editor/steps.js`: Ctrl+X, Ctrl+C, Ctrl+V, Ctrl+D,
  Ctrl+G and Ctrl+Shift+G, Ctrl+] and Ctrl+[, Shift for the front and the back), pressing the one `act`; Delete too. With a dashboard's
  tile chosen and no thing of it in hand, `act` asks `dashAct` (`editor/dash.js`): the tile copied as values (`O_DASH.api.clip`), pasted
  beside the first, or beside the tile chosen, on this dashboard or another (`O_DASH.api.paste`, by the one copying rule since step CD1:
  `docs/reference/pages.md`, "A tile copied, a dashboard copied"; it stood after the tab's tiles before), cut, duplicated, removed, and put earlier or
  later in its tab's order (the order of the list, top first, as a slide's front is its top; `dashMove` through `O_DASH.api.move`),
  each one step of the dashboard's Undo. A tile stands by itself in the grid: Ctrl+G says it is not grouped; free nudging and turning
  are a slide's (size and position kept by nature). A slide's stage has no Ctrl+A (the strip's and a table's cells' only), so none is
  brought. A slide's things are not pasted on a dashboard, nor a tile on a slide: said in words.
- **The list**: one builder of the rows (`layList` in `editor/gestures.js`) for a slide's things (a group a heading with its members)
  and a dashboard's tiles (PORTAL.cards.rows, each tab a heading); `dashLayers` is deleted. A drag by a row and Alt with an arrow put a
  tile among its own tab's tiles; a double click or F2 renames (a tile's own title, by its kind's setter: `O_DASH.api.name`; a text is
  named by its words, a page's standard tile by its page), asked of the row `dashname` (AF-A's rule) on both surfaces; the list's foot
  says only what is on.
- **A controller's sources**: a tile's Motion card offers "A new slider" (a slider tile placed on its tab by `ctlAdd`, the tile then
  follows it: `moNewTile`); a dashboard's controller offers "A chart's months" (it steps the dashboard's months, which every chart of its
  tab follows: the page's filters, `dv` month) and "The looks" (`lk` kept on the tile's thing by `thingClean`, `PORTAL.dctl.thing` and
  `movePaint`; the mover's own looks rule moves the dashboard). "Drives" on a slide (a slide's controller driving its page filters) is
  handed to step AF-G.

## Insert a figure (plan step Y1; decisions 3030 to 3039)
The owner (observation 95, placement B: "the insert bar: an 'Insert a figure' button while a text is typed"; observation 158: "Any
dashboard's").
- **Where**: while the words of a text are typed on a slide of one's own or a dashboard's text tile, the insert bar shows "Insert a
  figure" first (`#ed-figin`, `editor/figin.js`); pressed, the words keep their caret and the app's one menu (`.mn`, `.mn-r`, `.mn-h`)
  opens with a search field: every KPI of every dashboard and page under its page's name, this dashboard's first ("This dashboard").
  A figure picked lands where the caret stood, one step of the typing's Undo; a KPI that gives no single figure is refused in words.
- **The text's card "Live figures"** (`figs`, first among a text's own cards): one line a figure, its name and its page, "Open its
  page" (`PORTAL.farGo`).
- **One switch**: the core engine's row `figin` (Look and words; `at` a slide and a dashboard), descriptions `deck:figin` and
  `dash:figin`; the button and the card ask `PORTAL.core.allowed` only (`coreOn("figin")`, the card table's `CARD.figs`).

## Callouts (plan step Y2; decisions 3040 to 3049)
The owner (observation 95, placement E: "the Properties panel of the thing chosen: 'Add a callout' on a chart (then a click on a data
point)").
- **Where**: a live chart chosen on a slide of one's own, or a chart tile on a dashboard's editing screen: the card "Callouts" right after
  the Chart card (`notes`, `editor/notes.js`): "Add a callout"; then a click on a column, a month or a slice pins a note there (the
  press is found by where it lands, `ptAt`, since the screen's layer lies over the drawing; a press elsewhere lets it go; the click after
  it is never the chart's filter); the note's line in the card takes the focus, its words typed in place, Enter keeps, empty removes it.
- **Kept**: a slide's thing through `edit` (one Undo; typing one burst), a tile through `O_DASH.api.notesPut` (one step of the
  dashboard's Undo); the card made again when a line comes or goes (`E.panelKind = ""`).
- **One switch**: the core engine's row `notes` (Look and words; `at` a slide and a dashboard), descriptions `deck:notes`, `dash:notes`.

## A living sentence, then and now, a filter chip (plan steps TD1, Y5, Y8)
- **A text chosen** (a slide of one's own, a dashboard's text tile) shows the card "Living sentence": a line a figure of its words (A1, B1…: Stands, Can be moved with From and To, Worked out with its formula) and a line a word to press (its choices with commas; a word, then "=" and a formula, is worked out), the last line adding one; kept as the text's `lv` through `edit`, one Undo each; the core row `lvs`.
- **A chart chosen** (a slide's, a dashboard's tile) shows the card "Then and now": its switch, then Then and Now, each a period of the page (its years, then its months); kept as `tn` through `edit` or `O_DASH.api.tnPut`; the core row `tn`.
- **Chips chosen** on a slide of one's own offer under Steps through "A page filter" (where the slide holds live charts with a grouping), then the row Filter to choose the grouping: the chips become All and its members (`flPut`); on a dashboard a chips controller's Drives lists the groupings only while the row `chipf` is on.

## "Drives" on a slide (step AF-G2; AU2 row 26, observation 326; decisions 3240 to 3246, docs/plan-editor.md)
- **A controller chosen on a slide of one's own** whose slide holds live charts shows the row Drives of the one controller card (`dvRow`): Month, each grouping of the slide's charts, Nothing by itself (`sdvMenu`, `sdvPut`, one step of Undo); chosen, Steps through, From, to and Values step aside for a slider, a dial and a play bar (as on a dashboard), Chips keep their Y8 rows; read and presented the slide's charts of that page follow it.

## The small twins made one; a tile's ideas (step AF-G, audit AU2 F6, F7; decisions 3140 to 3145, docs/plan-editor.md)
- **One maker each**: `picPlaceSec` (a place for a picture), `colourRow` (a colour row; a place hands only how it keeps and names a colour), `thDrop` (the one dropdown of themes: a dashboard's since step DT3, a slide's since step EN2, `themeTiles` deleted), `turnRow` (Rotate); never a second card or row of these.
- **A tile's ideas are one list**: its own (forms, a block) then the motion and recipe ideas of `PORTAL.ideas.forThing` asked of the tile through `tileQ` (`idTile`, `idTileApply`), in the engine's one ideabox (`ideaOpen(id, X)`); an idea needing a controller placed waits for one on the tab.

## Steps that change the view, a recorded walkthrough (plan steps Y6 and Y7)
- **Steps that change the view (plan step Y6; the owner's observation 95, idea D: "a saved view or month per step, the charts animating"; observation 274: one code for both surfaces)**: a step keeps `vw` ({ f: { <page>: { months, F } }, v: a saved view's id }), cleaned by the canvas's `stepView` with the saved views' own rule (`PORTAL.sviews.take`), never a second one. A dashboard (`stepViewGo`, `widgets/kpi.js`) puts the filters of the saved view the step names (only its filters: its tiles and steps stay as the page has them), else the filters the step keeps for this page, through the page's own filter rule (`svb().set`); a slide (`stepView`, `views/lib/slide.js`) puts them into the views its live charts are drawn under, as a saved view is shown (`PORTAL.sviews.apply`). A step with no view leaves the filters as they stand (a walk builds its story); once the steps are let go the filters stand as before the first step that changed them; nothing is kept. The charts move between the two states: each mark that stood before is carried from its size to its new size (`PORTAL.canvas.markSizes`, `markMorph`: a column's part upright, a bar across; a new mark rises as a chart always does; nothing with reduced motion). The card "Step n's view" of the strip (`vwSec`): Take them as they stand (a dashboard's page filters; a slide's page filters, the bar above the slide), Saved view (a dashboard's views saved by name; a slide's views are this browser's, so a slide's step keeps filters only), As it stands (taken off); one Undo each; the core row `stepvw`.
- **Record a walkthrough (plan step Y7; observation 95, idea C: "clicks recorded as steps")**: on the editing screen of a slide and a dashboard, the strip's Steps card's "Record a walkthrough" (`recGo`, `editor/steps.js`); while recording each click that changes what is shown is a step: a filter chosen (the step keeps the filters, its charts or the tab's tiles lit), a thing or tile chosen (lit under the filters as they stand), a tab opened (its tiles lit); Stop (the top line's `ed-rec-stop`, or the same button) keeps them after the strip's steps (its steps that held nothing let go), nine at most, one step of Undo. **Where a recording is kept and how it is edited (the row's open question, decided by the simplest rule)**: it is the document's steps, edited as any step (named, coloured, timed, its view and things changed in their cards), played back by the one player (the strip's play, Play this dashboard, presenting); the core row `rec`, on both.

## Steps from the script or the arrows (plan steps TD2, TD5; decisions 3612, 3621 to 3623, docs/plan-editor.md)
- **The strip's Steps card, one code for a slide and a dashboard** (`templates/editor/stepsby.js`, through the steps' one adapter `stripObj`, `stepThings`, `stepEdit`; its functions named `sbBy…`, since `byKey` is `editor/motion.js`'s): the row Steps from (By hand, From the script, From the arrows; a way switched off in Admin Control is not offered unless the strip already has it), Script (a text of several lines: the place's speaker notes, `PORTAL.shell.notes` under the slide's key or the dashboard's address, so the show and a file carry the same sentences), Found (how many steps, a sentence that names nothing yet, two things of one name, a fork, a loop) and Make them again.
- **When the steps are made again**: on a slide every change (`edit`, `sbByTidy` after `onTidy`) and every change of its Notes (`sbByNotes`); on a dashboard when the script changes, when Steps from is chosen and with Make them again (a dashboard's tiles change through its own Undo). While the strip says `by`, a click on a thing with a step in hand puts nothing in or out and says the steps follow the script or the arrows; By hand gives the steps back to the hand as they stand.
- **A dashboard's tiles say their name and members** for the script (`O_DASH.api.stepThings`: `tnm`, `mb`), its connectors are `O_DASH.api.joins`.

## Nothing by the clock in a chart's and a block's card (plan step PF1)
- **The two clock memories are deleted (plan step PF1; the deep review's D1: "nothing goes by the clock (the two 1.5 s memories go)"; decision 3643)**: what a chart's card and a block's card read of their page (`chAbout` in `editor/drawing.js`, `bkAbout` in `editor/blocks.js`) is kept for the chart or block as it stands (its id, source, description and name), its page's engine and that page's data (`e.print()`), never for a second and a half: a changed description, another engine or new data is read again at once, and the same one is read once however many rows paint. A block's figures (`bkF`, `blkFigsNow`) are asked of its page's engine at every row as before; the engine's ledger answers (`.claude/rules/kpi.md`, "A figure asked once").

## Play through time (plan step Y4; decisions 3660 to 3661, 3665)
- **The owner (observation 95, idea F; observation 158, "1 s a month, on Play")**: a monthly chart chosen on a slide of one's own or a dashboard shows the card "Play through time" (`editor/timeplay.js`, between Then and now and the options): its switch (`ed-tp-on`) and, once on, its Speed (`ed-tp-s`: half a second, 1, 2 or 3 seconds a month; 1 when none is chosen); kept as the chart's `tp` (a slide's thing through `edit`, a tile's through `O_DASH.api.tpOf`, `tpPut`), one Undo each; the core row `tplay` switches the card. A chart with Then and now plays its slider instead (said in the card).

## A chart's months as steps, a step that waits for a guess, record my pace (plan steps ST5, ST9, ST8; decisions 3761 to 3776, docs/plan-editor.md)
- **One code for a slide and a dashboard** (`templates/editor/steptime.js`, functions `stT…`, through the steps' one adapter; no `var` of its own, it stands after the screen's `return api`): Steps from gains **From a chart's months** with the row **Chart** (the place's monthly charts: a slide's live charts, a dashboard's chart tiles, months by `tnMonths`; the page a tile's months filter is `O_DASH.api.viewKey()`), made again as SC-E's ways are (`sbByMake` asks `stTMonths`); the card of the step in hand gains **Waits for** (Nothing, then each controller of the place) and **The answer**; Play the flow gains **Record my pace** (then **Next step (n / N)** and **Stop**; the last Next ends it and keeps `rp`, `r0`, each step's seconds and `play`) and **Clear the pace**; one step of Undo each.
- **Each asks its core row by name**: `coreOn("msteps")`, `coreOn("guess")`, `coreOn("pace")`; switched off, the rows go and what was made stays and plays (observation 333).

## Depth, weight and material (group FR-I: plan rows F15, AL1, AL2, BL1, BL8; decisions 3806 to 3809)
- **The owner (observations 163 and 176: "It should feel alive")**: three cards (`editor/matter.js`), the same on a slide and a dashboard. **Depth and light** (`depthSec`, the card `depth` of the one card table, the core row `depth`): one row, Height, a slider from 0 to 5 (`ed-o-hz`; a tile's `ed-dt-hz`), the look's `hz`. **Material** (`matlSec`, the card `matl`, the core row `matter`): one row of four drawings named on hover, None, Glass, Paper, Neon (`ed-o-mat`, `ed-dt-mat`), the look's `mat`. Both follow Effects on every kind with a look of its own (a chart, a big figure, a table of figures, a linked chart, a living block, a page's own tile, a text, a picture, a shape, a title; never a table's cells, a line or a thing of a file's own slide), and are kept through the pane's own keys (`f.hz`, `f.mat`; a tile's `t.hz`, `t.mat`), one Undo each. **With matter** (`mtrSec`, the card `mtr` after Play through time): one row, Drawn as (`ed-mt-k`): A chart, Pieces with weight, Liquid in tanks, A walk through the year (where the chart's page has two months or more); kept as the chart's `mt` (a slide's thing through `edit`, a tile's through `O_DASH.api.mtOf`, `mtPut`), one Undo. Each choice asks its own row of the core engine's table (`weight`, `liquid`, `walk`); one switched off is offered no more, and stays named on a chart that has it (observation 333). A part's words are functions (`mtIcs`, `mtKn`), never a `var` after the editor's `return api`.
## Art made from the figures, a living miniature (group FR-J: plan rows F13, F14; decisions 3963 to 3966)
- **The owner (observation 163)**: "Art made from the figures" (covers and backdrops from the data), "A living miniature" (a small drawn world of the business moving with the figures). **Two more kinds of the card With matter's row Drawn as** (`mtrSec`, `editor/matter.js`; their own part `editor/figart.js`, functions `fa…`, never a `var`), the same on a slide and a dashboard: **Art from the figures** (the core row `art`) and **A living miniature** (the core row `mini`), kept as the chart's `mt` through `mtPut` (a slide's thing through `edit`, a tile's through `O_DASH.api.mtPut`), one step of Undo. Each asks its own row (`coreOn("art")`, `coreOn("mini")`); switched off, it leaves the list but stays named on a chart that has it, and what was made keeps showing (observation 333).
- **The art's own rows** (`faArtRows`), under Drawn as while the chart is art: **Art** (a list: Rings, Ribbons, Rays, A field of dots; `ed-fa-a`, the menu's entries `fa-…`), **As a backdrop** (a switch, `ed-fa-bd`: `bd`), and on a slide **On the slide: Fill the slide, behind everything** (`ed-fa-fill`, `faFill`): the chart takes the whole slide's size, stands under the slide's own things and over the theme's parts, and becomes a backdrop, all in one step of Undo. A dashboard has no such row (a grid has no order): a tile drawn as a backdrop is wordless art in its tile. With the row `art` switched off the rows stand but do nothing (the list and the switch are disabled, Fill is not offered).
## The remarkable's steps and the clock's figures on the editing screen (plan rows AL4, AL8; group SC-G)
- **Steps from: The remarkable** (`by: "rem"`, the strip's card on a slide and a dashboard, `editor/stepsby.js`): `sbByFigs` hands each live chart's or block's figures in reading order (a slide's by `PORTAL.farWake`, a dashboard's tiles by `O_DASH.api.remFigs`) to `PORTAL.remark`; Found says the steps made and the charts read; Make them again makes them anew; one step of Undo each; the core row `remark`.
- **The Motion card's Driven by** offers The clock, each minute; The time of day; The date, through the year (`BY_W`, keys `clock:…`) where the core row `clock` is on.
- **Insert a figure** offers the group The clock (Since the slide opened, Days left to a date, Today’s date, The time now, A rate since the slide opened; `figClock`); the text's card Live figures sets a clock figure's date (To the date), its rate (How many, Every), one Undo each (`figClockSet`).
## A story that forks, a step with a condition, controllers wired by a formula (plan steps FX3, FX4, FX6; decisions 3870 to 3882)
- **The strip's card "Step n's path"** (`fkSec` in `editor/forks.js`, after "Step n's view"; the one card table's `stepfx`): Choices (a line a choice: its words, Goes to, remove; Offer a choice, Add a choice), Then goes to (The next step, a step, The end), The story's map (each fork's paths up to where they meet), In the story (Always, While a figure holds: the one menu of every KPI's figure, this dashboard's first), Figure, Rule (Above, Below, At least, At most), Number, Now (in or skipped now, in words); through the steps' one adapter, one Undo each; rows ask `coreOn("fork")` and `coreOn("stepif")`, a step that keeps one shows its rows when switched off (observation 333).
- **The controller's card** gains Worked out from (A1, B1, C1: the place's numeric controllers), Formula (×, +, −, ÷ or the formula's own words, "Revenue = Price × Volume"), Gives way (`wfRows`); `wfSync` sets the slide's values of the model again as a controller's Starts at is set, so a file keeps the values shown; core row `wired`.
- **Names**: this part's functions are `fk…` and `wf…`; `fx…` is the Effects card's (`editor/files.js`): a part's function never takes a name another part has.
## Told by scrolling (plan rows ST6, F10; group FR-G, decisions 4060 to 4065)
- **The strip's card Play the flow** gains the row Scroll: "Told by scrolling, where the slide is read" or "… where the dashboard is read" (`scRows` in `editor/steps.js`, key `sp.sc`, through the steps' one adapter, one Undo); the screen says "Read, the slide keeps its place and its steps follow the scroll." Offered where `coreOn("scrolly")`; a strip that keeps it shows the row when off.
- **The Motion card's Driven by** gains The scroll (`BY_W` "scroll:page", its icon `MO_IC.scr`; `moDrive` refuses it where `coreOn("scrolly")` is off, the menu keeps it for a thing that has it).

## Sketch to slide; paste anything (plan rows F17, F18; group FR-L)
- **Sketch to slide (F17; the owner's observation 163, second round: "rough finger drawings become real, filled blocks and charts; a limited set of simple shapes")**: one pure rule, `PORTAL.sketch` (`templates/sketch.js`), values in and values out, no page, no screen, no clock, no chance, no model. `what(stroke)` names a stroke (a line across, up or slanted; a round, a box, a triangle, a diamond; a corner, a point, a wave; open; a dot) on 48 points spaced evenly along it, inside its own box; `groups` joins the strokes whose boxes touch (a line reaches a quarter of its length, at most 0.7 inch; a closed form 8 per cent; 0.15 inch more); `read` gives each drawing the first of the thirteen readings it is, in the order of `KINDS` (a table, a text, columns, bars, a line chart, a pie, a ring, an oval, a rectangle, a triangle, a diamond, an arrow, a line), and leaves what it does not read; `fill(as, about)` gives a chart its description from a page's measures, groupings and months (the first measure; columns and a line by month, bars and a pie by the first grouping, each the other way where its own is missing); `BLOCK` names the living block that stands for a chart where no page has figures.
- **On the editing screen** (`templates/editor/sketch.js`, a part of its own, no `var` of its own: it stands after the editor's `return`): the tool is the third of `freeTools` ("Sketch to slide", where `coreOn("sketch")`), so the Shapes gallery, the Shapes window and "find a shape" hold it; `skArm` takes it in hand; the gesture (`G.kind === "sk"`, `skPress`, `skMove`, `skUp`) keeps the strokes in `E.sk` and draws them (`.ed-skg`); the top line says the reading with "Make it real" (`skSaid`); Enter makes, Escape lets go, another tool lets go (`skDrop`). `skMake` makes each reading a thing of the page where it was drawn (`skThing`: a chart at least 2.4 by 1.6 inches, from the first page of the engine that has what it asks, a dashboard's own first, `skFigs`, `skFill`; a table of the rows and columns drawn; a text; a shape of the canvas's own presets), what is not read the free line a scribble makes (`skFree`), all in one step of Undo and chosen.
- **On a dashboard** (observation 274, plan step OL-3b's way): a tile opens as the place to draw in (`dashShape`, `E.dtDrawWant`), and `skTile` gives the tile to the first reading: a chart through the dashboard's own `place`, a living block through `blkAdd`, a table through `tablePut`, a text as its tile, a rectangle, an oval, a triangle or a diamond as the tile's shape; a line, an arrow and what is not read stay the free line. One drawing, one tile.
- **Paste anything (F18; the owner's observation 163, second round: "a pasted table lands as a finished living slide")**: one pure rule, `PORTAL.pasteany` (`templates/pasteany.js`): `cells(text)` parts words set out as a table (tabs; a table drawn with bars and dashes; semicolons, commas or bars, the same count on eight lines in ten; columns parted by two spaces or more); `num` reads a cell as a number (thousands marks, a decimal comma, a currency sign or code, per cent, brackets, a minus); `read(cells)` says figures where there are two columns or more, two rows of data or more and a column whose filled cells are numbers six in ten, names the columns by rule where the first row is no heading (Name, Value) or a heading is empty or said twice; `name` names the source from the headings ("Sales by Region", a number after a name taken); `plan(about, alive)` gives the description and the block (a grouping's bars: racing with months, a podium without; months alone a line; neither the figure); `title` the slide's title.
- **The one paste asks it** (`sheetPaste` in `templates/editor/files.js`; `paOn`, `paRead`, `paBlank`, `paMake`): the clipboard's table (read by `C.sheet.paste`, as step N15f) or, while nothing copied on this screen waits to be pasted, the plain words. The figures are read by the app's one reader alone (`PORTAL.shell.pages.make`: `templates/ingest.js`), kept as a page of the engine in this browser and listed in Sources. A slide with nothing of its own yet (`paBlank`) becomes the living slide: the block across the room left in the place for content, the title set where it is empty, one step of Undo, "As a table instead" on the top line. A slide that holds something, and a dashboard, get the table as before with a second way on beside "Upload the file": "As a living block" (`sheetPlace`'s `also`; the top line draws `act.also`). Where the reader refuses or the browser keeps no more pages, the table as before and the reason said.
- **Admin Control**: rows `sketch` (Look and words) and `pasteany` (Make it move and react) of the core table, Slides and Dashboards on; off: the tool is not offered, a paste is a table as before; what was made stays (observation 333).

## A slide's change touches one thing (plan step PF2)
- **The handles are laid for what is chosen (plan step PF2; the deep review's D4: "the handles are laid for what is chosen"; the owner's observations 344 and 352: "Editing is not smooth. There is a lag of a second or two"; decision 4093)**: after a change of the values of the one thing chosen, drawn again alone (`drawPart`), the layer over the slide is not made again: `redrawOne` has laid its frame, its adjust handles and its growing pluses where it stands, by the rule a drag uses (`moveNodes`), and every other frame is as it was. `overPart(ids)` says whether that holds: the one thing chosen, by itself, a plain shape, text, picture or icon (never a line, a table, a logo box, a layout's place, a hidden thing or one whose points are in hand), laid with its handles by `drawOver` for this very choice (`overSig`: the choice, the zoom, the grid, the unit, the language, the ground; empty while words are typed, a crop, a step, a click's things, a brush, a tool, a page's texts or a tile's thing is in hand, and off a slide); its accessible name (its place and size) is written anew. Anything else lays the whole layer, as before. The ideas' marker is taken off and laid again beside it. A new thing the layer shows for a chosen thing is a word of `overSig` or a refusal of `overPart`, held by the blocks "OL-2p" and "A slide's change touches one thing" (the layer against a whole laying).
- **Every pane of a slide of one's own is kept (decision 4097; the review: "the pane kept"; observation 352, "clicking to select")**: what was built for a thing, for several things or for the slide itself is put aside when it is left and put back, its rows painted, when it is chosen again: the eight used last (`E.panes`), under the key the table's pane already had (`tbPaneKey`: the pane's own signature, the theme worn, its colours, a file's slide, the page, and what stands on the slide: every thing's id, kind, controller kind and group, in their order). So a pane is put back only where the screen would have repainted it had its thing stayed chosen. Not on a dashboard, a tile's thing in hand or the list of everything (`paneKeeps`). Every panel asked anew (`E.panelKind = ""`: the language, the unit, an Admin Control switch) lets them all go. A card that reads another thing's values as it is built says so in the pane's signature, never in a memory of its own.
- **The small costs of every change (decisions 4092, 4094 to 4096, 4099)**: the top line's saved mark is written only when what it says changed (`E.savedSig`), so the row's fit is not measured again by every change; the focus is asked only when it is not already on the thing chosen (`focusSel`: a focus lays the page out); the stage's room is read once a gesture for the tip beside the pointer (`E.tipBox`, let go on a press and a scroll); the ideas' question leaves the thing's place out (`idList`: no idea reads where a thing stands); the picture taken after a change is handed to the part redraw (`E.picNow`) and, with no table on the slide, is the picture the stage keeps: two pictures a change, not four.
- **Not built by PF2, said in `docs/briefs/PF2-build.md`**: cards built when opened, the pane handed from one thing to another of its kind, a keyed stage for a thing added or removed, the gallery windows' shutting, a chart's own drawing asked of the ledger. PF2b built all but the pane handed on within its kind (`docs/briefs/PF2b-build.md`).
## PF2's second part (plan step PF2b, with PF3's second part)
- **A card's rows are built when it is opened (decision 4300; the review's row PF2: "cards built when opened"; the owner's observations 344 and 352, "clicking to select")**: a pane built with `lazy` (`PORTAL.panel.build(..., { lazy: true })`, the editing screen's four panes) holds a folded card's rows as data until the card is opened (its fold pressed) or `whole()` is asked (`PORTAL.panel.whole()`: every folded card of every pane on the screen built now); its head says its value from the rows' data as before (`sayRow`), and the label column counts the names its rows would write (`pendWide`: a switch's, a pair's and a wide row's are no label; a picker's, a colour's and a gradient's only while they would show), so the column, and every word on the screen, are what a whole build gives. A place that reaches a row of a folded card by its id opens the card first (as Table tools and the Help's Try it do) or asks `whole()`.
- **The walk waits for the card, not by a timer (decision 4301)**: every browser of the walk watches the page's changes and asks `PORTAL.panel.whole()` in the same task as a pane is built (a watcher runs before any step of the walk can), so every block that reaches a row inside a folded card finds it; `newContext({ late: true })` gives a browser as a reader has it, for the block that checks the cards built when opened.
- **A change writes only what differs (decision 4302)**: the pane's words (a card's summary, a badge, a colour's name, a font's name, a switch's words) are written when they differ (`tx`), a button's icon drawn again only when it is another icon; the pane's head is drawn into fresh copies of its four parts and put in place only where it differs (its actions only for the very things chosen); the rulers' figures and ticks are drawn once for their length, scale, unit and type, the span of the thing chosen laid anew (`box._sg`); the rulers' corner only when it says something else (`E.rcSig`); the top line's document name only when it differs; the page filters' bar reads no layout when it has nothing to show and shows nothing; the core table's rows are found by an index made once per list (`PORTAL.core.row`).
- **A chart moved is moved, not drawn (decision 4303; the review's row PF2: "a chart on the stage ... asks the ledger")**: a chart whose place alone changed keeps its own drawing (its figures not asked again): `drawPart` lays its holder and frame where it now stands (`moveNodes`); anything else of a chart changed draws the slide whole, as before.
- **A keyed stage (decision 4304; the review's D4: "a keyed stage for add, remove and order")**: a thing added at the end of the slide's order or a thing removed is drawn, or taken away, alone (`keyedPlan`, `keyedLay`), the others staying the very elements they are, the other things changed with it drawn by the part redraw's own rule; only when nothing else of the picture's rest changed (the slide's ground, the theme worn, the other pages, the order of what stays), at most three such things, each a plain shape, text, picture, icon or table of the slide's own (no group, join, step, entrance, click, recipe, motion, note, place, file's own part, hiding or chart linked to it), a thing of the slide's own standing before and after, no step in hand and no file's slide. A new order of what stays (to the front, to the back) still draws the whole slide.
- **The Steps and Controllers windows shut cleanly (decision 4305; the review's part 1.2, cause 6)**: a card's drawing waiting its turn is made only while its card stands in the page; a window shut lets go of its cards still waiting to be seen (`letGo`); a drawing's loop stops once it has left the page or when it never came into it, its steps' playing with it (`alive`, `ST.stop`).
- **The save at an idle moment (decision 4306; PF3's second part: "save at idle")**: 400 ms after a change the save waits for the browser to be idle, never more than 200 ms more (`requestIdleCallback`, `E.ti`); Done, a flush and every place that saved at once save at once as before; a save put off is never made after the screen is shut or the save cancelled.
- **Not built, said in `docs/briefs/PF2b-build.md`**: the pane handed from one thing to another of its kind; a slide under its own name in the browser's database and pictures by key (PF3's second part).
## A tile that lives anywhere (group FR-S: plan row F31; the weather of the business, plan row F32, and its cards of observation 441 out of the code by step CL7)
- **Put it on a website**: the Chart card's row Elsewhere (`awRows` in `editor/pane.js`, from the card's `X.web()`: a slide's chart as it
  keeps it, a dashboard's tile through its `web()`), and the dashboard tile's three dots (`web` in `PORTAL.chead.dots`, after Collect),
  both opening `PORTAL.anywhere.open`: the size, the code, Copy the code, Open it alone. The core engine's row `anywhere`.

## Nothing left behind by the editing screen and its windows (plan step PF7)
- **What the screen sets on the page is taken off as it shuts (plan step PF7; the deep review's P13, leaks found with a heap snapshot, `tools/perf/holders.js`; decisions 4340, 4343 and 4346)**: the page filters' click listener on the document stands on `E` (`E.pfOut`) and `shutNow` takes it off (left on, it held every closed screen); a card of the Steps and Controllers windows (`sgDraw`'s `alive`) stops its timer at its first beat off the page, also when the window shut before that beat (four timers a window fired for ever). A new listener a part sets on the document or the window stands on `E` and is taken off in `shutNow`.

## A slide's first choose (plan step PF12, 19 December 2026; decisions 4618 and 4619)
- **The register's library made once** (4618): `PORTAL.register.library(reg)` is kept per register (and its list of capabilities), every combination read from the descriptions and the engines' fixed rules alone; the editing screen readies it at its first idle moment (`E.idLib`, `requestIdleCallback`, at most 1 s), so the first thing chosen does not make it.
- **A pane's new labels measured in one laying out** (4619): `PORTAL.panel`'s `measure` gathers the names not read yet, writes each in a probe of its own (absolute, so as wide beside the others as alone) and reads them all in one laying out; the column is the same width as before.

## The editing screen on a phone (step PHN7, 19 December 2026; the owner's observation 356)
- The owner: "on the top row, there are too many icons to scroll. Maybe we can move that under one small icon with three lines. Click
  on that, and it will list down the options"; "The horizontal scroll, right scroll, everything is ineffective"; chosen "Sheet from
  below" and "Title and one ⋯". At 640 and narrower the editing screen's top line keeps Back, the name, Undo, Properties, ⋯ (`#ed-phm`)
  and Done, and nothing of it scrolls sideways; the quiet "Saved" mark gives the name its room (saving and a fault still say so). ⋯
  opens the one sheet from below (`PORTAL.phoneSheet`, `#ed-phm-sheet`, named by what is edited) with the line's other buttons as keys
  made by `PORTAL.phoneSheet.key`: "This page" (the slide's or the dashboard's own actions, Preview), "Editing" (Redo, Rulers, Grid,
  Sample content: a phone showed none of them before), "The app" (Help, deleted with the ? by step CS1); Copy the look and the list of everything stay in the panel's
  head, where a phone has had them. A key presses the line's own button; Remove, which asks to be pressed again, keeps the sheet open
  with its new words.
- **The sheet holds a key for every button its screen has, and for no other (step WK-A, the full walk's fault A2, point F352; decision
  10041)**: `sheetOf`'s one filter leaves out a button that is not there (a place hands in nothing for a tool it has not: a dashboard, a
  design theme and the band have no find) and one that says `hidden`, itself or what it stands in. Since step PS1 the group "Editing"
  began with the find, which is nothing outside a presentation, and the filter read that empty entry: the sheet stopped after "This
  page" with a script error, so Rulers, Grid and Sample content were gone from a theme's three dots. What a computer's top line hides
  by the screen's own mark is said on the button too: a dashboard's screen has neither Rulers nor Grid (`.ed[data-dash]`), so both say
  `hidden` there and its three dots hold no key for them; Sample content says it wherever it is not a theme's main page. Held by the
  walk's block "TH-G", part 6 (a theme's Slides: Rulers, Grid, Sample content; a section without them and a dashboard: none; no script
  error at 390, light and dark).
- The insert bar on a phone folds into More by the bar's one rule (`fitBar`, given the screen's width; it replaces decision 72's
  sideways scroll at a phone's width, which stays between 641 and 760): Text, Shape, Table, Chart, Blocks and Steps on the bar, More
  last. More opens the one sheet (`#ed-insert-sheet`) with the tools that folded, each pressing its chip (a gallery or a menu opens as
  from More, `from`), the tool in use lit on its key and on More; a slide's zoom (Smaller, its size, Larger) stands in that sheet and
  keeps it open. A dashboard's bar stands under the top line with no empty row above it. The editing screen's sheets stand over it
  (`html:has(#ed.in)`). The look is shell.css's block "the editing screen on a phone"; the code `sheetOf`, `phoneMore` and
  `phoneInsert` in `templates/editor/screen.js`.
- **Redo on the line, Properties a low sheet (observation 359 (a) and (c), 19 December 2026; asked from BX2's handoff, chosen "Back on
  the top line" and "Sheet low, pull up")**: it replaces PHN7's "Editing (Redo, ...)": at 640 and narrower the top line is Back, the
  name, Undo, Redo, Properties, ⋯ and Done; the ⋯ sheet's "Editing" holds Rulers, Grid and Sample content. At 340 and narrower the
  name gives way (the ⋯ sheet's head names what is edited), so every button stays on the line. The Properties panel is a low sheet,
  about a third of the screen (`34dvh`), with the sheet's grabber (`PORTAL.phoneSheet.grab`): a tap on the grabber or a drag up by it or
  the panel's head raises it under the top line (`.up`); a drag down lowers it; from low, a drag past a third of its height shuts it as
  Properties does. The slide is laid out for the low sheet (`E.paneLow`), so it stays large and does not move while the sheet stands
  up: at 393 points it is 337 wide (205 before), at 320 261 (126), at 430 374 (275).

## The insert bar folds into More at every width (step WF5, decision 4865)
- **The owner (19 December 2026, a selectable prompt on WF4's decision 4865; chosen "Fold extra chips into More")**: at 1440 and narrower
  the slide editor's insert bar folds its last chips into More, as on a phone. One rule for every width, PHN7's `fitBar` in
  `templates/editor/screen.js`: the chips as the owner chose them; where they do not fit the closer fit first (plan step L4's `snug`:
  Ask Madav as its icon, the separators and sides at the small step), then the last chips fold into More, Ask Madav first, Text never,
  More's menu (a phone: its sheet) holding them in the bar's order, each line doing what its chip does. Every chip keeps its 64 (wider
  where its word needs it); no chip narrows to its word any more: the old "tight" stage (`.ed-bar.tight`, chips as wide as their word,
  44 at the least) is deleted from the code. Nothing is removed: a folded tool is one click away in More. At 1440 with the panel open a
  slide's bar holds Text to Logo and folds the Hand and Ask Madav; with Shapes switched off in Admin Control they come back.

## A living block's short choices are icons (step WF5, decision 4866)
- **The owner (19 December 2026, a selectable prompt on WF4's decision 4866; chosen "Icons for the choices")**: the short choices of a
  living block's cards (LO1's Words, Figures as, Corners, Thickness, Gaps, Ground, Its parts, At its end; L5's Shows and Drawn as; L7's
  Sides)
  are icons of the house's one icon set (`PORTAL.icons`: `bkIc`, `bkSeg` in `templates/editor/blocks.js`), drawn as the panel's tiles
  (PN1: name left, controls right, icons named on hover); each says its word and its hint on hover ("Curved · Round ends", the row's
  `named` in `templates/panel.js`) and its word to a screen reader, in every language, so no French or Spanish word is cut. Thickness
  draws one line at three weights. The values kept and their cleaner are unchanged. Speed (LD1) stays a short list: its row says the
  preset, the whole time and the time a month takes, as the owner asked; in French that line is cut in the Block card (open, for the owner).

## A living block's Speed row (step S19; WF5's decision 4874)
- **The owner (19 December 2026, a selectable prompt on WF5's decision 4874; chosen "Per-month time in menu")**: a living block's Speed row
  (LD1) shows the preset and the whole time ("Normal · 8 s"); the time a month or a stage takes shows in its short list ("Normal · 8 s ·
  0.8 s a month", each preset with its own) and on hover (the row's title: "How long its play takes · 0.8 s a month"), in every language
  (`bkSpeedSaid`, `bkSpeedPer` in `templates/editor/blocks.js`). LD1's rule otherwise stays as it is; in French the row is no longer cut.

## The home's band in the editing screen (observation 458, 21 December 2026; decisions 5401 to 5412, 5416)
The owner: "It should use the same engine that is used by slides, and dashboards. I don't want a separate right sidebar for each
capability." Chosen: "Band on the slide engine" and "Like slides".
- The mode `hero` of `PORTAL.editor.open` is the slide's editing screen with the band alone on its stage, the slides' store stood in for by
  the band (`heroSL` in `editor/head.js`, the flag `E.hero`); what is the band's own stands in the part `editor/hero.js`, function
  declarations only.
- The band is a designed page for the core engine's table (`barKind()` says `end`): its rail is Text, Picture, Icon, Line and the Hand
  (`heroRail`; the Shape chip reads Line and one press adds a line, `heroLine`). No strip, no Preview or Present, no slide's own acts, no
  table, chart, steps, living block, controller, look, page filter or slide file; a text or a picture of the band is not changed into a
  chart.
- A thing chosen shows the slide's own cards of its kind from the one card table (`paneSecs`). With nothing chosen the table's row `hero`
  names the band's two cards (`heroCards`): Background (named Ground until step TH-D; since then the one card of `editor/ground.js`,
  `docs/reference/themes.md`), whose gradient rows are the editing screen's own fill rows (`ga`, `gpre`, `gstops`) asked for
  the thing that stands in for the ground (`cv().gd`, in hand for the moment of a row's own rule: `bgIn`, `E.gIn`), with "As it was: the
  house's"; and Size and place: Height (64 to 360 pixels), Places "In a row", Objects "As it was". The band's default colour is the app's
  ("App colour"). A first gradient starts from the ground as it stands and is one step of Undo.
- **The ground keeps the band's own five gradient presets** (the owner on the audit EN1's row 9: "Keep the band's own"; decision 5420):
  The house's, Light, Deep, Band, Sheen (`bgPresets` since step TH-D), at the stops the band had before observation 458, on the same row `gpre` of the
  same card (`gpresets` answers them while the ground is in hand, `E.gIn`), never a second gradient card. A slide's fill, and the
  fill of a thing on the band, keep the editor's six. A ground already made is not touched.
- The band's height is also a grip at its foot (`#ed-hero-height`, the arrows on it four pixels at a time): one step of Undo for the drag.
- No Cancel: what is changed is kept 400 ms later (`heroKeep` hands the things, the roles, the size and the ground to the home, which
  cleans and writes), Undo and Redo are the screen's own line, Done shuts, Escape does what it does on a slide.
- A thing under the pointer shows the screen's hover outline, the one chosen the accent frame with its eight handles; the frame in the
  text's own colour is deleted.
- On a tablet the pane is `PORTAL.popMid`'s card with the band drawn small at its top (`heroMid`, `heroPrev`: a copy of the stage's
  drawing, nothing in it acts, drawn again with every change) and a press outside the pane, the band and the screen's own lines is Done
  (`PORTAL.away`, `heroOwn`, `heroAway`), with the note's Undo. On a computer and a phone the pane stands as for a slide.
- A picture of the band is read by the band's own rule (`heroPicIn`: an SVG and an animated logo stay what they are) and proposed at half
  the band's height at most; a logo box takes a file of the band's own and gives the house's back when it is removed.

## A design theme's section Hero (step DT2 of `docs/briefs/DT.md`, observation 430, 22 December 2026; decision 5313)
- **The rail of a design theme lists Hero after Basics and Slides** (`sectList` in `templates/editor/sections.js`). **Its middle is the band
  on the slide's editing screen as observation 458 built it: the same screen in the mode `hero`, not a second editor.** Pressing Hero keeps
  what is pending in the theme first, as leaving does (`settle`: the files, the values, the default shared where the shared store is on),
  and opens the band over the theme's screen through the shell's one opener (`sectHero`, `PORTAL.shell.hero.open({ id, rail, need, old })`);
  that screen keeps the theme's rail at its left (a row under the top line at 900 pixels or less), its top line says "Design themes" and
  the theme's name, Back and Done lead where the theme was opened from, as from any section (`E.ht`: `go`, `leave`; step TH-C, observation 475). Basics and Slides in the
  rail open the theme again over it, on the section chosen (`E.ht.go(k, hold())`, `PORTAL.shell.themes.edit(id, { sect, need, old })`). A
  fresh page that a change of the theme's Title or colours waits for is carried from screen to screen (`need`) and given when the theme is
  left. Each side has its own line of Undo; what was changed on the other is kept.
- **The card Basics stands first in the band's panel with nothing chosen** ("Follow Basics" / "Set its own"; the card table's row `hero`:
  `hfollow`, `bg`, `hsize`; `hfollow` only in a theme's section, never from the front page's pencil). The mark is kept with the
  document (`cv().own`), so one Undo takes it back; what the band wears (its ground where it has none of its own, the file of the house's
  logo box) is read by its mark from the two the shell hands (`O_HERO.wears`, `heroWear`, `heroOf`; the stage is drawn whole when it changes).
- **Basics' overview shows the band** as a piece of `ovPieces` (`ovHero`), drawn by the shell's one small drawing of a band with what it
  wears of Basics as they stand, under the slides' pages; it says "Follows Basics" or "Sets its own".
- The walk block "DT2: the band in the theme"; "DT1" holds the rail's three sections and the overview's four pieces.
## A design theme's sections Dashboards and Data (step DT3 of `docs/briefs/DT.md`, observation 430, 22 December 2026; decision 5321)
- **The rail lists Dashboards and Data after Basics, Slides and Hero** (`sectList`). **Their middle is the overview's room, as Basics'**
  (`onOv()`: Basics, Dashboards or Data; the slides' strip, stage, insert bar and tools stand aside, their keys do nothing, a file dropped
  there is refused): the room holds the section's sample alone (`ovPieces`, `ovDash`, `ovData`), drawn again with every change, starting
  at its top when the section is chosen; side by side where the room is 700 pixels or wider, one under the other where it is narrower.
  On Basics the same room holds every piece: the slides, the band, a tile with bars and a table.
- **The right panel is the one builder's** (`sectSections()`, `sectCtx()`; written into the guard's `SECTIONS`): the card Basics
  ("Follow Basics" / "Set its own") first, then the section's rows; a colour is the one Colours window with Cancel giving all back, a
  change one step of the theme's Undo (`snap` and `restore` hold `dash` and `data`). The panel's head says the section and the theme.
- **The screen decides nothing of a dashboard's look**: `templates/editor/sections.js` is the one part of the screen that names
  `PORTAL.dlook`, and it only asks it (`wear`, `of`, `vars`, `dash`, `data`); a dashboard's own panel still asks the engine alone
  (`tests/test_dlook.py`). From the section Hero, Dashboards and Data are reached as Basics and Slides are (`E.ht.go`).
- **A phone's row of five sections** (560 pixels or less): the one in hand says its name, the others show their icon (each named for a
  screen reader), each within a finger's reach.

## A design theme's section Downloaded file (step DT4 of `docs/briefs/DT.md`, observation 430, 22 December 2026; decisions 5344 to 5347)
- **The rail's sixth section**, after Data: its middle is the overview's room (`onOv()`), holding the section's sample alone (`ovFile`): the
  file's bar, band and foot by `PORTAL.shell.fileLook`, in a root of its own that wears the file's stylesheet, round the sample tiles of
  `sampleHost`; its panel is `sectSections()` and `sectCtx()`, as Dashboards' and Data's. Basics' overview does not repeat it.
- **The rail is 84 pixels wide**, so "Downloaded file" stands whole in two lines; a phone's row of six stays one row, "Downloaded file"
  said without its icon, each within a finger's reach.

## A design theme's sections from the core engine's table (step DT5 of `docs/briefs/DT.md`, observation 430, 22 December 2026; decisions 5350 to 5359)
- **The screen holds no list of sections**: `sectList()` is `PORTAL.core.sects()`; `sectOf(k)` one section; `sectMid()` what the table
  says stands in the middle (`onOv()`: neither the slides' stage nor the band's screen; the layer says it as `data-ov`, which the
  stylesheet reads, never a section's name). One of the theme's own has its panel and its middle in the screen, by its id; one a row
  declares (`sectMade`) has none: its panel is `sectSections()` (the card Basics, then its declared rows: a choice as the panel's
  `seg`, a colour through the one Colours window) and `sectCtx()`, its middle the sample its declaration names, its panel's kind
  `sect:<id>` (never the name of another panel).
- **Where a section's own values stand** is asked in one place each way (`sectGet`, `sectKeep`): one of the theme's own under its key,
  a row's under `sects` by its id; `sectVal` cleans (a row's by `PORTAL.core.sectsKeep`), `sectNow` reads (`PORTAL.core.sectNow`),
  `sectClean` keeps a section this table does not know. `snap` and `restore` name the values by `valKeys()` (`PORTAL.core.sectKeys()`).
- **Words**: a section of the theme's own is written in English and translated; a row's section is written in the language in use from
  the table and marked `translate="no"` (the rail's button, the panel's head, its own card).
- **Under the rail** nothing stands: the line for later capabilities was a word for builders and left the screen with step FX27.
- **A phone's row of more than six** (decision 5357) runs onto a second line where it must (`.seg.many`), so the name in hand stays
  whole and each stays within a finger's reach; six stay one row, as before.
- **On a phone the screen's name gives way to the keys** (decision 5358): the top line's flexible part keeps 48 pixels on a wide window
  and none at 640 pixels or less (`topLeast`, `templates/rowfit.js`), as the top bar's name does; so with the saved mark on the line (a
  change just made) Done stays inside a window of 390 (it stood at 401), in every mode of the editing screen.

## The card Background and a page's cards from the card table (step TH-D, 22 December 2026; observations 469, 470, 471)
- The full text is `docs/reference/themes.md` ("One card Background; one order of cards on a theme's three pages"). In short, for this
  screen: with nothing chosen the pane's cards are asked of the one card table for a page too (`paneSecs({ page })`; the rows `tpage`
  and `slide`), never a list in `panel.js` or `ends.js` (`lookSections`, `endSections` and `slideSections` only make the cards, by
  their ids); the card Background is `bgCard` of the part `editor/ground.js` on the band, a theme's three pages, a presentation's own
  cover or closing and a slide; its keys are answered by `bgCtx` round the place's own context (`pageCtx`, `heroCtx`).
- `edit` writes a ground in hand back into the page's ground in the same step (`bgDone`, `bgPut`): a row of the card never writes a
  page's `ground` itself, except its picture's file (`bgPicTake`, `bgPicDrop`).

## A dashboard chart's button says Data Factory (step FX7, 22 December 2026; decision 5510)
- **The owner's choice** (asked "On a dashboard's editing screen, a typed chart's panel button still reads 'Its figures / Edit the
  figures', though it now opens the Data Factory. Reword it?"): "Reword it".
- **On a dashboard's editing screen** the chart panel's button beside "Its figures" (`d.figs`, `#ed-dt-figs`,
  `templates/editor/dashpanel.js`) reads **"Edit the figures in Data Factory"**: the very words of the chart's three dots (the entry
  `factory` of `PORTAL.chead.dots`, step DA4h), so one entry of the app's words gives French and Spanish to both.
- **It stands where the three dots' entry stands**: a chart of another source whose figures can be typed (`figsOf`), typed, pasted or
  a small file's alike, with the same words for each. What it does, its id and its place are as before (`figsLead`).
- **A panel button's icon keeps its size where its words take a second or a third line** (`.pn-btn svg` in `templates/shell.css`,
  `flex:none`): it shrank beside long words, most in French.
- **A slide's chart keeps "Edit the figures"** (`ch.figs`, `#ed-ch-figs`, `templates/editor/drawing.js`): it opens its window there.
- **Checks**: the walk's blocks "DA4h: a dashboard chart's figures are edited in the Data Factory" (the three languages, the words
  whole: a long action takes a second or a third line in the panel, never cut) and "Charts on a slide stay live" (the slide's words).

## A design theme's Preview (step TH-G, observation 474; decisions 5565 to 5570)
- **The owner (22 December 2026)**: "preview in themes should show a preview of themes, not presentations from the presentation sections
  ... The preview in themes should show a theme preview only"; chosen: **"The whole theme"**. It replaces the Preview of step S9, which
  started the show with the theme's cover, the first page of a real presentation and the closing.
- **One view over the whole window** (`themeView`, `templates/editor/preview.js`, a modal dialog `#ed-tv`), read and never edited: the
  band, a dashboard, the slide pages the theme has (cover, main page, closing) and the table with its ranked list, with sample content
  alone. The order is `themeOrder()` in `templates/editor/sections.js` (Hero, Dashboards, Slides, Data: observations 467 and 474; since step TH-C read from the core engine's table, as the rail is),
  written there once.
- **Nothing is drawn in it**: the band is `ovHero`, the dashboard `ovDash`, the table `ovData` (the section Data's own sample whole),
  the main page `pageIn` (Basics' overview's, here on the dark face where the app is dark, as a slide is), the cover and the closing the
  show's own drawing, `PORTAL.shell.present.sheet` (`docs/reference/present.md`). A new thing a theme dresses is a sample of its section
  first and its name in `themeOrder`, its place by the table; never a drawing in the Preview.
- **It is scrolled or stepped**: four keys on its line lead to the parts, the left and right arrows walk the stops (each part, each slide
  page after the first); Escape or the cross shuts it.
- **The screen under it is not touched**: nothing is kept, no address changes, no show starts; the section, the page, the panel, what is
  chosen and every scroll stand as they were, the focus goes back to the button that opened it (on a phone the ⋯). While it is open
  every key is its own (`E.tv`, asked first in `onKey`).
- The section Hero is the band's own screen (`mode: "hero"`) and has no Preview button, as before.
- Checks: the walk block "TH-G" (`tools/check-served.js`).

## One way to rename (step EN4, 23 December 2026; observation 459)
- The rule of "Rename by double-clicking the name" holds for every name of the app since step EN4: the top line's name field, a page's
  tile in a section's strip, a row of the list of everything (F2 or a double click), a step's name over its chip and a look's name in its
  card are `PORTAL.inplace`'s too. The full rule: `docs/reference/everywhere.md`, "One way to rename".

## What sizes a table never covers its cells (step TP1, 23 December 2026; decisions 9376, 9377)
- **A tap or a click at the middle of a cell takes the cell, at every size.** On a phone a row is about 11 px high, and the strips of 9 px
  over the lines between the rows left about 2 px of it. One rule, `third` in `tbLay` (`templates/editor/tables.js`), for rows and columns,
  the mouse and touch: what is laid over a line reaches at most a third into the smaller of the cells shown on its two sides, and 4.5 px at
  most (a strip of 9 px, as before, wherever a cell has 13.5 px or more). A hidden row or column has no size and is passed over.
- **By touch a strip stands away where that cell is under 27 px** (three strips): sizing stays in the panel's rows and by zooming in. A line
  in hand keeps its strip while it is dragged.
- **The other things over a table**: the fill handle reaches at most a third of the narrower column beside it (`--hw`, `templates/shell.css`);
  the frame's own handles stand further out on a small first or last row or column. The grips, the move grip, the + and the cross stand
  outside the table and cover no cell.
- **The walk**: the block "A tap takes the cell"; the blocks N15a to N15f read what was kept once the top line no longer says "Saving…".

## One set of option cards, the window's too (step EN7, observation 459, rows 7 and 23; decisions 5676 to 5682)

- **`optCards`, `chOptRows` and `chMenuRow` are calls of `PORTAL.optRows`** (`chIo` hands the screen's keys, ids and `menuOpen`): one set of
  option cards for a chart on a slide, a dashboard's tile, a living block's figures and the window "A new chart", which a slide's Chart
  chip, a living block's Figures and a shape's Fills to a figure open (`PORTAL.farNew`).
- **A slide's chart asks its ideas with the engine's answer** (`idAbout`: `e.ideaAbout`, `e.ideaOk`), the same a dashboard's tile asks
  with; `idList` and `idTile` ask `PORTAL.ideas.forThing` as before. The full text: `docs/reference/everywhere.md`.

## Add cover slide and Add closing slide (step FX25, 23 December 2026; observation 492; decisions 5865 to 5869)
The owner: "Put the closing slide. Tile size should be the same as New Slide Add Section. Change the text to Add Closing Slide. Similarly, add
a tile called Add Cover Slide. There could be a situation where the user might have created their own cover slide, but since we are using a
given theme, the user should be able to put back the theme's cover slide too. ... This is also important because if a user updates the theme
after a presentation is created, the user can create an updated cover slide or a closing slide." Chosen: "The theme's page, as now", "Add as a
slide beside it".
- **The keys**: at the foot of the editing screen's strip New slide, Add section, Add cover slide and Add closing slide always stand, of one
  height and one form (`.ed-sf`: rows of one height, so where one takes a second line, in French or in a narrow strip, all do); on the cover
  and the closing Add section keeps its place, greyed, and says why. The presentation's page of slides ends with New slide and the same two.
  Both places draw them from one list, `PORTAL.shell.decks.ends.ADD` (`w`, `name`, `tip`, `icon`), and press one code, `ends.add(page of
  slides, "cover" | "closing")` -> a promise of the address of what was added. "Put the cover back" and "Put the closing back" (`ends.back`,
  `off` of `ops.ctx`) are out of the code. A tablet and a phone have no strip: they have the two tiles of the page of slides, as before.
- **What comes** is the cover or the closing of the theme the presentation wears (its first slide's, `dkThKey`) as that theme stands now, its
  files read again (`slWearOf`), never the page that was deleted (Undo gives that one back). A theme that has none gives the page it keeps
  hidden, else the house's.
- **Where none stands** it stands as the cover or the closing, as one made with the presentation (`dkEndFrom`). **Where one stands**, what comes is a slide of one's own
  beside it: a second cover right after the first, a second closing right before the last; a folded section it lands in opens. It is chosen and in
  view, said once at the foot, one step of Undo.
- **How a theme's page is kept as a slide** (`dkEndSlide`, `shell/decks.js`): a copy at that moment. Its title is the slide's title, in the
  page's place and look (`own.title`; none typed: the presentation's name, "Thank you" on a closing); its other things are the slide's own, a
  line that says nothing yet a place to write in; the logos and pictures the page names by their place in the theme's record are kept inside
  the slide; its ground is the slide's own; the parts of the theme's main page are hidden on it. So a later change of the theme's cover moves
  nothing on it. It wears the presentation's theme, so its colours and fonts stay that theme's, as every slide's (and the presentation's theme
  is still read from its first slide). A page that is a slide of a file comes as a slide of a file does (`PORTAL.canvas.design`), its things
  where the theme's page has them now.
- **It is a slide as any other** from then on: edited, moved, duplicated, deleted, hidden, presented as the second page, written into a file.
  What only the first cover and the last closing have stays theirs: the first and the last page of the show, the title and the presenter asked
  at a download, "As the theme has it", an address of its own.
- **Known limits**: the animations of a cover that is a slide of a file are not kept on the slide (as for any slide of a file: decision of
  round step R7); the presenter's line of a second cover is typed, never filled by the download. Walk block "FX25".

## Faults a trial of the presentations met, on the editing screen (step FX27, 24 December 2026; `docs/briefs/dive/presentations.md`; decisions 5885 to 5893)
- **A title as it will be written** (decision 5885; the rule: `docs/reference/canvas.md`): the stage and the strip ask `C.headFit`. While a title or a
  subtitle is typed a key draws nothing again: `headsLay` (`editor/typing.js`) lays the size and the height on the drawing as it stands, also after a part of
  the slide was drawn again or a thing beside it moved. Under a title on two lines the empty subtitle's hint steps aside; its place is still pressed and typed in.
- **Undo while words are typed** (decision 5886): `E.words` (`editor/head.js`), a line of `PORTAL.history` for the words in hand, emptied as they are taken up. `wordsStep` sets the
  words against those before after every change (typed, a paste, a new line, a live figure, a look given to words): the same step while letters follow one
  another inside a word, a new one at the next word, at letters taken away and at anything else. `wordsBack` gives a state back (the thing's own values and the
  caret). Ctrl+Z, Ctrl+Y and the top line's keys ask it first (`undo`, `redo` in `editor/head.js`). Left, the words are one step of the document's line, as before; a
  new text with no word left goes away, and that is all that press does. A table's cell is under the same rule.
- **Ctrl+A** (decision 5887): `chooseAll` (`editor/gestures.js`): the slide's own things that show; on a page of a theme its parts. With the focus on the panel, the
  top line or the bar too. In the strip it stays the strip's slides, in a table with a cell chosen its cells, in words typed the words. On a dashboard it
  chooses the tiles of the tab that shows (step PC1b; before, nothing); on a theme's overview it does nothing; nowhere on the screen does it mark the app's words.
- **A paste that brings nothing says so** (decision 5888, its words since step PC1): `pasteNone` (`editor/pastein.js`) asks `PORTAL.pasteany.takes(clip, "slide")`: "Nothing was pasted: what was copied holds no words, no cells and no picture."
- **The insert bar inside its room** (decision 5891): `E.barLay` folds the bar and puts it in the middle again when a chip comes or goes without a new layout;
  `figPaint` asks it. In a window of 760 pixels or less the bar starts 8 pixels under the slide's pager.
- **"Apply … to all slides"** (decision 5892): theme, parts, background, transition, each with its own words (`allRow` in `editor/ends.js`).
- The walk's block "FX27".

## The row Appears, the notes under the slide, a slide hidden in the strip (step PS1, 24 December 2026; decisions 5930, 5933 to 5936, 5939)
- **Its place among the cards**: first on every thing; on a table after Size and position, beside When … then, so a table's panel begins with its Look, as the owner chose.
- **The card is one, `stepsin`** (`editor/appear.js`, functions `ap…`): on a slide it is called Appears and holds the row Appears (`#ed-ap`), Point by point
  (`#ed-ap-pts`, a text of two points or more), Shows in where the slide has a strip, How it comes, From, How it goes, Towards, Waits, Lasts. On a dashboard's tile
  it is Steps, as before, with the same rows from Shows in on. It asks `C.appears` and puts nothing down itself; a group is one thing; a strip that follows the
  script, the arrows or the months says so instead of being changed; one step of Undo each.
- **How it comes and How it goes** unfold the ways under their row (`#ed-ways-in`, `#ed-ways-out`): pictures of one size, three in a row, each playing inside its
  own under the pointer or with the focus (`wayPlay`, none with reduced motion), the first taking the way off; one the thing cannot take greyed with its reason.
  They no longer open the Steps window, whose cards stay.
- **The notes** (`editor/saynotes.js`, functions `nt…`, `#ed-notes`, `#ed-sl-notes`): a band under the slide's room, `PORTAL.shell.notes` under the page's address; a
  presentation's cover and closing have theirs. Three lines to ten, then they scroll. Open or folded is this device's choice; on a phone they and the panel's sheet
  take turns. A visit is one step of Undo (`{ nt: { was, now } }` on `E.line`). The panel's row Notes is gone. The app's message stands above them.
- **Hide this slide, Show this slide** in the strip's menu (a right click, or the three dots `.ed-thm`), for one or for those chosen: the page of slides' `ops.eye`. A
  hidden slide is pale, a crossed eye where its number stood. "Its number kept" (step U15d) holds no more.
- **The strip's numbers** are the presentation's one count (`.claude/rules/present.md`), the cover's too where the theme counts it.
- **Keys after a switch**: a switch, a slider or a round choice that holds the focus is no field that is typed in: Ctrl+Z and the slide's keys go on (`editor/steps.js`).

## Small slides with their charts; find and replace through a presentation (step PS1, 24 December 2026; the points P19 and P37; decisions 5943 to 5947)
- **A small slide draws its charts live** (`slCharts`, `slSmall` of `shell/slides.js`; `SL.mini(id, w, { live: 1 })`): in the strip, the page of slides and the list while reading, as it comes into
  view, one a task, by the chart's own drawing; the drawing is kept (`SM`) until the slide or its page's data changes. The home's tiles keep the chart's sign. Never a second drawing of a
  small chart.
- **A small slide's chart wears the colours it has on its slide, in every place that shows it small** (`slInks` of `shell/slides.js`, asked by `slCharts` and `slSmall`: its marks' and those of the members it does not light), the presenter's window and a downloaded page too (step OP1d, 26 December 2026, the point F720).
- **Find is the one bar `PORTAL.findbar`** with a presentation's own rules handed in (`o.rules`: `seek`, `act`, `replaced`; `o.how`: which lines of How to look it has); `templates/deckfind.js` holds
  the rules, pure (`PORTAL.deckfind.rules`), and the bar over the page. A place is a text as it is typed: a title, a subtitle, a paragraph, a shape's words, a cell, a note, in the
  order of the slides, the cover first. A word whose letters wear different looks is found, and keeps the look of its first letter when it is replaced.
- **Opened by Ctrl+F, Ctrl+H (Command on a Mac) and the strip's menu, "Find and replace"**; a table chosen, or a cell of it, keeps the table's own bar, as before; while its words are typed the presentation's opens. On a phone it stands in the ⋯ sheet. Read, it finds alone.
- **What does not show is counted and left alone** (a hidden thing, a table's hidden or filtered row, a shut group): "2 more are hidden.", as on a sheet.
- **The place it is at is shown**: its slide opens, a ring stands round the word; a note is chosen in its field, or said under the bar where it is read.
- **Replace all is one step of the presentation's line of Undo** (`slWords`, `shell/decks.js`), notes too, and of the editing screen's own line in its order: the bar asks the screen (`step`, `undo`,
  `redo` of `PORTAL.editor.current()`), whose line goes along where the slide in hand is opened afresh (`E.carry`, `CARRY`).
- **Two rows at most, both to the edge**: finding, then replacing.

## Titles, words taken back, the size drawn (step FX30, 24 December 2026; `docs/briefs/FX30.md`; decisions 5956, 5957, 5959)
- **Words left stay steps** (this replaces "left, they are one step of the document's line"): `wordsLeft` (`editor/typing.js`) puts every state of the words on the document's line and what was taken back on its Redo, by `line.words` of `PORTAL.history`;
  on a dashboard's tile the engine does it on the dashboard's own line (`thingWords`, `widgets/hand.js`). The words of one typing count as one of the fifty steps. A table's cell is one step, as a sheet's is; what was taken back of it comes again whole. A new text whose words were all taken back goes away, and Redo brings it back word by word.
- **A title holds 200 letters** (`SL_TITLE`, `shell/slides.js`; `PORTAL.shell.slides.titleMax`), a subtitle 160, a cover's line 120. Full, only what is new gives way (`onType`), and it is said as the last letter is typed (`lineFull`).
- **The size drawn**: where a title or a text with Shrink on is written smaller, its node says how much (`data-small`), Size says "Drawn at 18 pt" under its field and the card's head "24, drawn at 18 pt" (`ptDrawn`; a row's `say` may be a function).
- **The frame of a title is as high as its words** where they stand taller than its box (`headBox`), typed and chosen.
- **A card's head stands on one line** beside the key that gives its values back ("As the Look has it"): it then says its first value alone (`panel.js`), never cut words.
- **Ctrl+A outside a field** does nothing where nothing can be chosen (`shell/archive.js`).
- **A line of the panel that is full says so** (second part, decision 5968): the panel's kind `text` (`panel.js`), for every line that holds a number of letters: "This field holds up to 80 letters." as the last one is
  typed, as pasted words are cut and at each letter it does not take; nothing to take back. A chart's title keeps its 80.
  What the panel says (`as: "pane"`) goes as the editing screen shuts (`PORTAL.said.away`), so it never stands over the page read or the show.
- The walk's block "FX30"; the points P30, P35, P36 and F120.

## The card of slide layouts (step SL1, observation 494: "Keep slide layouts"; decisions 5990 to 5999)
- **One card** (`PORTAL.layouts.open`, `templates/layouts.js`, `#lay-win`; the mock `docs/briefs/mocks/slide-layouts.dc.html`): eight layouts by the one chooser, two to a row, four on a phone; the chosen one
  large at the right (over it on a phone: under the cards); at the head a switch between New slide and Change this slide, only where a slide stands on the editing screen. New slide of the strip,
  of a presentation's page, of a folder and on a phone open it (`slNew`, `slLayouts` in `shell/templates.js`); Change this slide also from the Slide panel's row Layout (`#ed-sl-layout`). The row under it, four pictures that put what stands in one, two or three columns or a large one and the rest beside it, is named **Columns** since this step (before: Lay out, which read like Layout); nothing else of it changed.
- **The table** `LIST`: Title and text, Two columns, Title and chart, Chart and text, Three figures, Picture and text, Section title, Blank. A place is its kind (`text`, `chart`, `fig`, `pic`) and its shares of
  the theme's Main; the theme decides sizes, fonts and colours. A new layout is a row there and its words in three languages, nothing else.
- **Two layouts move the title** (`head`): beside a picture at the slide's edge, and in the middle for a section's title; it is then the slide's own part of its theme (`own`), its subtitle under it, or away while it has
  no words. The picture ends where the theme draws its number, logo or shapes (`clear`). A title that leaves a band of the theme takes the ground's colour, and the band's again when it is back.
- **An empty place** is the canvas's own (`ph`): a text, a picture, a chart (`fig` for a figure). One press does what its chip does (`placeCan`, `placeGo`, `editor/layoutcard.js`): types, offers the ways of a picture under its
  words, opens Add a chart (at Create a chart with a figure's form for a figure; a table of figures is in that window too). Enter and F2 the same; dragged, it moves; the Chart chip fills an empty chart's place first. An empty title or
  subtitle is typed by one press too. Left empty it is nowhere but on the editing screen, so a slide made with places opens there, wherever it was made; Blank reads, as before.
  A subtitle whose hint steps aside under a title of two lines (step FX27) is not such a place: nothing is seen there, so one press chooses it and a second types.
- **What the words being typed stand on lets a press through** (`underTy`, `editor/drawing.js`), measured as both are drawn (`headBox`), and again as a title grows (`headsLay`): a press on the second line of a title,
  or a second press on the subtitle under it, stays in the words. Before, the kept box was measured, so the other one's frame took the press and what was typed next was lost.
- **Which thing takes which place** (`change`, decision 5993): title to title; figures to figures' places, charts to charts', what is over of the two to what is free of the other; a table takes a chart's place still free; pictures to theirs,
  texts to theirs, then a text's place still free and large enough takes the largest table, chart or picture left over. More things than places: the largest are taken, and stand in the order they were read in. Shapes, lines, icons, controllers,
  blocks, live objects, the strip of steps and grouped things take no place; a joined line follows its things. Only place, size and turn change; a picture cut by hand is cut anew by its place. One step of Undo.
- **What has no place never covers what has one** (decision 5994, F223): it stays where it was while it covers nothing there. What would cover the title, a moved thing or an empty place, or lie under one, stands in a row at the foot
  (`rowOf`, `atFoot`; the row's height is `band` of `places`, the places above it are shorter by it), in the order read, as near its own size as the row lets it, never smaller than it can be read (`least`, decision 6025: a chart 1.4 by 1 inches, a figure 1.2 by 0.6, words 6.5 points, a table its words whole), a group whole. **Every thing with words counts** (`readable`): a shape's own (`t`), a text's, a line's pieces, a table's cells; the smallest of them stands at 6.5 points at the least, or where it stood already. What does not fit so is said: "No room to stand clear:", or "Too little room for its words:" where a text's place is too low for it; a table that cannot be read in a place gives the place up. Where the row does not hold them all it is taken higher and over the whole width. **A card** made of a shape and what stands on it (half of it or more), grouped or not, is one block (`blocks`, F253):
  it takes no place, goes whole and is sized together; a shape over half the slide is a ground, not a card; under Picture and text the cards take the whole foot. **A table's** words and margins follow the height it gets (`tight`, F252), so its last row ends over the theme's foot and no word is broken that can be whole (F254). A shape, an icon, a block or a backdrop goes there only where it would
  newly hide words or a thing from the front. What the row has no readable room for stays and covers something. What lay on a thing that moved away counts as lying on it anew (a star on a table). All is said, in the card and after (`told`): "Kept where it was:", "Set at the foot:", "No room to stand clear:", "Set straight:" (turned before); one thing by its name where it
  has one ("the chart Revenue by month"), else how many. The places keep clear of the strip of steps where they meet it.
- **The card draws the slide one gets** (F225): on the slide's own ground, in the dark app too (`own` of `PORTAL.canvas.mini`). A hint (an empty title's, a place's) is written in the grey where it can be read on what lies behind it, else in white
  or the dark (`PORTAL.canvas.hintInk`), in the card and on the slide. An empty place says Add a text, Add a heading, Add a chart, Add a figure, Add a picture. On a phone the title and the cross stand on one line, the switch under them, the
  layout's name and what is said of it over the drawing.
- **Blank**: In the theme, or Empty white (no theme, no title); on a slide that stands it takes the empty places away and moves nothing.
- **No row of its own in Admin Control** (decision 5999): what a layout holds has its rows already. A layout with a place for what is switched off on slides (`offered`: text, chart, picture) is not offered while it is off; a slide made
  keeps what it shows.
- **From a template** stands in the card where one was brought in, and opens the New screen on the templates alone. What a browser kept of slide layouts saved before is said there once (`tpLeft`).
- Checks: `tools/check-layouts.mjs` (`tests/test_layouts.py`), the walk's block "SL1", the points P12 and P13.
- **What a change of layout keeps (step S17-Fb, F227; decisions 6026, 6027)**: a title or subtitle taken off the slide comes back with the slide's words (`words` of `change`, the screen's `headWords`), empty where a text of the slide says them
  already; a picture in a picture's place loses its cut and its outline (`wn`), so it fills the place. Every kind a slide holds has its name in `NAMES` (F255); a new kind adds one there and in three languages.
- **Where a new slide goes (F228, F255; decision 6029)**: `place(now)` of the card gives the slide's number by the presentation's one count and the line at the foot, "It goes after slide 2: Sales"; on the cover `first` puts it before every slide.
- **Every change of layout begins where the things stood first (step S17-Fb, F254; decision 6025)**: what a layout moves keeps its first place, size, turn and size of words as `l0` (`first`, `keepFirst`; numbers alone, cleaned by `layFirst` in `canvas/objects.js`), and the next change gives them back before it lays
  anew. So nothing gets smaller from one change to the next, and a layout looks the same whichever came before (margins and a table's rows to a few hundredths of an inch). **A thing that stays turned** (a picture, a shape, a group at the foot) goes back too: its turn is held against the one the layout left it (`still`). What was moved as one (a group, a card) goes back as one: with one of it moved by hand, or a new thing put on it, it all begins where it stands (`firsts`). Moved, sized or turned by hand since, a thing is where the person put it: that is then its first place. Blank moves nothing and keeps it. What a picture's place took off (a cut, an outline) does not come back.

## A field in hand keeps the keys (step TX1, point F186; decision 6096)
- While words are chosen, a control worked with the keys (`:focus-visible`: any field, a button come to by Tab) keeps them (`keysElse`, `editor/typing.js`). A look given
  to words used to put the browser's own choice back on them, and the keys went with it: the second digit of a size was typed over the word, Enter broke the
  line, Tab indented it, Escape ended the typing. Now the choice is kept in its values and marked on the slide (`wordsMark`, the stylesheet's `::highlight(ed-words)`);
  Escape in the field gives the keys back to the words, as they were chosen (`wordsHand`); a button pressed by a mouse or a finger does so at once, as ever.
- **What one field goes through until it is taken is one step of Undo** (`wordsStep(look, live)`): 2, 24, 240 is one; a stepper's presses within 900 ms are one, two
  weights pressed are two. Taken back, the same words are chosen. A colour given up in its window leaves no step.
- **A look given to words lets the box grow at once, and words typed in a box that does not grow are seen whole** while they are typed (point F187).
- Weight, Case and Letter space act on the words chosen, as size and colour do; Line height is the whole text's (a line has one height).

## What was copied in another program comes in (step PC1, points P41, P57; decisions 5915 to 5917)
- **One way in**: every paste on the page in hand (Ctrl+V, the browser's own Paste, the menu's line Paste) is read by `clipRead` and laid by `pasteTake` (`templates/editor/pastein.js`); while words are typed `onPaste`
  asks the same file. What a paste may bring is `PORTAL.pasteany.takes` alone. Cells are a table, figures a living block, as before (N15f, F18).
- **Words** are a text of the page in its middle, chosen, as wide as they need, in the theme's font, size and colour, with what is their own: bold, italics, underline, struck through, raised, lowered, links, lists with
  their levels and numbers (`PORTAL.canvas.wordsIn`, `docs/reference/canvas.md`). "Words only" stands beside what is said and takes the look off in the same step; Ctrl+Shift+V brings the bare words. An empty text place chosen takes
  them. Typed in a text, they come in at the caret (`wordsAtCaret`), over the look the words round them have; a title, a shape's words and a cell take bare words, as before, since they hold no such look while typed.
- **A table with words beside it stays a table, and none of the words is lost** (from the review; it replaces "is words"): the copy is cut into its tables and the words over, between and under them (`PORTAL.canvas.wordsIn.parts`), each table a table and
  the words a text of their own, one under the other in their order, all chosen, one step of Undo (`partsRead`, `partsPut`); what the room below does not hold stands beside; "Words only" makes one text of all. A frame of one cell is words. On a dashboard the table is a
  tile, as before, and it is said that the words stayed out. A table alone is a table. Typed in a text, its rows are lines.
- **Words chosen are never taken away by a paste that brings none**: with nothing copied they stay and it is said; a thing copied on the screen that holds no words comes onto the page beside them, as a picture does (`onPaste`).
- **What a text cannot hold**: on the page 2,000 letters and 60 lines come in and what was left out is said; at the caret nothing comes in and it is said, as before.
- **A picture** goes through `picFile` and `picReplace`, the makers of a picture dropped: the same limits, the same words when refused, an empty picture place filled, on a dashboard a picture tile. A picture copied as a file is a picture, though its name stands beside it as words.
- **What was copied last is what comes** (decision 5916): things copied or cut on the screen, a dashboard's tile too, are put on the browser's clipboard as their words with a mark (`clipOut`, `data-mv`), so a paste knows whether
  another program copied something since. Where a browser does not let the page do so, the older rule stands: the things copied here first.
- **Whose paste it is, the focus says** (`onClip`, `outerClip`): the browser hands a paste to the place of its last choice of words, which may stand in the panel still; asked of that place, a paste onto the slide was taken for the panel's and lost. A button of the top line or of the insert bar pressed just before (Undo, a chip) keeps the focus and holds no words: a paste is the page's all the same (`barHas`), on a slide and a dashboard. A picture over a table's cell is said, never silence.
- **A second thing pasted** stands a step beside the first (`midFree`), never over it.
- **The menu's Paste** asks the browser for what was copied (`pasteMenu`): a phone's only way while nothing is typed. What was copied here comes without that question.

## Where a thing or its words lead (step PC1, point P39; decisions 5918 and 5919)
- **One card, "Leads to"** (`leadCard`, `templates/editor/leads.js`): from the row Page of the card Leads to and by Ctrl+K. Its first line is a web address or a mail address; "Nowhere" under it takes it off; for a thing the other slides and the pages follow. It is the
  one menu (`PORTAL.menu`), its words in three languages. An address is read by `PORTAL.canvas.web` alone; http, https and mail are taken here, a telephone number only where a file brought it; what is no address is said in words and nothing is put.
- **On words** (a text being typed): the words chosen, else the link or the word the caret stands in; a run's `web`, underlined; one step of the words' Undo. A title and a cell hold no link and say so; with a shape's words typed the link is the shape's.
- **On things** (`leadable`: a text, a shape, a line, a picture, an icon, a table, a chart, a block of a slide's own): `web`; a page or a slide is a text's `to` and any other thing's click (`on`, step S14c). A thing leads to one place: setting one takes the others off, and that is said. A dashboard's text has the card too, its page and its address on the text; what a click on any other tile does is the tile's own (`moFor(q).tile`), its card When … then. The card stands on
  every such kind by the one card table (`leads@own`, `widgets/cards.js`), before When … then.
- **A pasted address** (`leadIn`: it says http, https, www or mail, and nothing stands beside it) over words chosen makes them lead there, with "Paste the address" beside it; at the caret and on the page its own words lead there.
- **Where it works**: read, in the show, the downloaded page and the presentation file (step OP1), and on paper and in a PDF (`links` handed to the renderer by `slide.js`; a thing holds a link of the page's own, `cv-weba`). That link is laid first in the thing and what stands on it over it: a link in the thing's own words or in a cell opens its own address, the rest of the thing the thing's, read, in the show, in the downloaded page and in the PDF (from the review). A pill keeps its look with a web address (`paras(…, q.to || q.web)`).

## The common keys, one table (step PC1, point P44; decisions 5920 and 5921)
- **`PORTAL.slideKeys`** (`templates/slidekeys.js`, pure) says every key of the editing screen of a slide once (`LIST`, `of`) and what the Help's page Keyboard shortcuts shows (`SHOWN`); `keyAct` and `slideKey` ask it. A new key is a row there, never a test of a letter in a screen (`tools/check-slidekeys.mjs`: each key once, each shown once).
- **A key with nothing to act on is left to the browser** (`slideKey`, `editor/leads.js`): Ctrl+L, E, R and the size need a text, a shape with words or a table's cell; Ctrl+K something that can lead; F5 and Shift+F5 a slide being edited. None acts while a window, a menu or a card is open. On a Mac the letters are the command key's, for Ctrl and a letter move the caret there.
- **Ctrl+M makes a slide after this one at once** (`slOnce`, `templates/shell/templates.js`): the card's first layout, Title and text, in the theme of the slide it follows, by the maker the card uses; one step of Undo. A key held down makes one. The key New slide keeps the card of layouts (step SL1).
- F5 presents from the first slide of the presentation, its cover first where it has one; Shift+F5 from this slide, as Preview does.
