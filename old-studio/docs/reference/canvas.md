# The canvas and its objects: the model, shapes, tables, charts, steps, triggers, guides, connectors: reference

Word for word from the instruction file as it stood before step RS1 of `docs/plan-restructure.md`, then kept up to date by each step. The rules in short, with the paths they apply to: `.claude/rules/canvas.md`.

## Mandatory for every build: modern, polished, premium (continued)

- **An icon is chosen in the app's one icon picker** (the owner, 10 December 2026, observation 17: "Wherever we use an icon picker,
  this will be the central concept. We will not build something separate. We may continue to add more icons to it, but it will be one
  icon picker in the application"; chosen "Rebuilt in the app's style"; plan step S11c, decisions 317 to 335): `templates/icons.js`
  (`PORTAL.icons`, its own script `#shell-icons` after the canvas and before the ribbon; its look the block "the icon picker" in
  `shell.css`). Its icons are the package the owner sent, `assets/icons/madav-icon-picker/` (2,176 Lucide icons, each static or
  animated in plain CSS, with the words it is found by; `LICENSE.txt` kept with them) and, first, **the five Madav brand marks**
  (`assets/icons/madav-brand-icons/`, `LICENSES.txt` kept with them; the owner's observation 62, task T1: the M, the M with the web
  address, the wordmark, the MADAV.ai wordmark, the tagline), part of the core data (`brand()` in `engine/build/icons.py` puts them at
  the head, so they lead the grid as its Brand group, found by "Madav" or "brand"; filled shapes: colour and animation act on them, the
  weight does not, `filled(name)`, and a slide's file fills them); the package's own picker script is not loaded:
  its drawing rule is taken word for word (`svg`, `node`: the shapes and animations unchanged, the weight and colour set), and the
  window is the app's own: a `<dialog>` in the top layer (over the editing screen, a view, a presentation; on a phone a sheet from
  below), a search over every icon by its name and meaning, the icons drawn live in a grid (180 at a time as it scrolls), and beside
  them the one chosen, large, with **Static or Animated**, **Always or On hover**, **Weight** 0.5 to 3 and **Colour** (its circle opens
  the app's one Colours window, the place's colours first; "As the text" follows the words around it); Add (Save when changing one),
  Cancel, a double click adds, Escape changes nothing; what was chosen last starts the next (`portal.icon-last`, this device's). Its
  words speak French and Spanish; the icons' names and meanings stay as the package gives them (searched in English). **The data**:
  the package's data compressed by the build into the block `ic-data` (`engine/build/icons.py`, from a pack kept beside the package,
  `icons.pack.json`, so the build is byte-identical everywhere: it is made again when the data changes, `tests/test_icons.py` holds it
  to the data), unpacked once (`ready()`; a small gzip reader where the browser has no `DecompressionStream`); **a downloaded file
  carries only the icons it uses**, plainly (`carry`, in `portalHtml`), and none of the window (it stands between the `/*app<*/` marks).
  **What is kept is values**: an icon object of a canvas keeps `ic` (the Lucide name), `iw` (its weight), `motion: "animated"` and
  `play: "hover"` only when so, its colour as `f.c` (a theme's token or `#RRGGBB`), cleaned by `PORTAL.canvas` and its strict copy in
  `functions/api/store.js` (change the two together); **an icon kept before** (no weight) is read as its Lucide twin at the weight it was
  drawn with, 1.8 (`OLD` in `icons.js`, the cleaner's; `CV_OLD` its copy in the store; `tests/test_icons.py` compares them). **Where it
  is used**: the editing screen's Icon chip and an icon's "change it" (themes and slides), the front page's band (`icon` on its record,
  in the picture's place) and a document's tile (its three dots > Icon…, `portal.docicons`). **Drawing**: animated where chosen (a presentation, Preview, a
  downloaded presentation file), standing still on the editing screen, in small drawings and in a file of information only or the PDF
  report, and with reduced motion; **in a presentation program its static shapes as one editable freeform** at its weight and colour (`paths`,
  `deckfile.js`). **A new place that chooses an icon goes through it**, as a new colour goes through the Colours window; more icons are
  added to its data, never a second picker. Walkthrough block "One icon picker".

## Design themes (continued)

- **The format ribbon** (the owner, 9 December 2026, observation 6, items t, u and v: "I want all of this as a central capability.
  We will use this inside the dashboard, inside slides when creating an individual slide"): **one component of the app**,
  `templates/ribbon.js` (`PORTAL.ribbon(o)`, its own script `#shell-ribbon` before the views; its look the block "the format ribbon"
  in `shell.css`, every rule `.rb…`, taken into a view's shadow root by `adopt`). It holds no rule of what it formats: a place hands
  it a description (`set({ name, v, changed, base, has, actions, painter })`) and is told each change as a plain value
  (`onChange(name, value)`, `undefined` = as derived; `onAction(name)`): never code. Its sections, in the usual order, can be shown or
  hidden (`sections`): **Font** (the font, the house fonts first then this device's, each in its own face, Settings' own list
  `PORTAL.shell.fontMenu`; size in points with A+ and A-; bold, italic, underline, strikethrough, superscript, subscript; text colour
  and highlight), **Paragraph** (bullets, numbering, indent, line and letter spacing, space before and after in one small menu; left,
  centre, right, justify; top, middle, bottom), **Box** (fill: a colour, a gradient to a second, transparency; outline: colour, width,
  dash; shadow; corner; padding; autofit: shrink the text, grow the box or neither; direction: horizontal, 90°, 270°), **Size and
  position** (X, Y, Width, Height with steppers) and **Arrange** (format painter, "As the theme has it", Copy, Paste, Duplicate,
  Remove). Every colour is a small menu under its button: the theme's colours, then "More colours…", the app's one Colours
  window (`PORTAL.colour.open`; the fill's with its transparency); a group that does not apply is greyed (`has`); a changed value has a
  dot; on a narrow width the groups wrap. A place may also give the theme's colours by name (`tokens`: swatches first in a colour's
  menu, the token's name said as the value), other limits, unit and names for Size and position (`nums`, `size`: a dashboard's columns
  and rows), other names on hover (`titles`), and per state the sections that stand (`show`), single controls put away (`hide`: "fit",
  "list-bullet"…) and `words` (the values are those of words chosen while typing; the head says "Words chosen in"). **What only a
  design theme's old screen showed was swept out of it by plan step D4** (decision 661: no dashboard showed it): the Insert section,
  Rotate and order, the logo pick in Arrange, a line's arrowheads in the outline's menu and the sections shown only while they apply
  (`contextual`); those things are the editing screen's (its insert bar, Arrange, a line's panel). **On every page of the engine** (the owner chose "the ribbon replaces the format bar
  of 7 December" and "whole box, and selected words while typing"): see "A tile's format" under "Writing a slide, and decks in".
  **It left the design theme** with the old screen's preview it stood on (plan step D1): a theme's things are formatted in the editing
  screen's Properties panel, which holds what the ribbon gave there (a Fill's transparency and the areas' gradient: decisions 227 and 228;
  a few of its controls are backlog for the owner's review, observation 8). What a theme's main page sets on slides: **the main area's
  format sets the text and the look of the tiles inside it** (`mainCss` in `present/`); **a place for content** (item k; the Shape
  gallery's first line on the main page, up to twelve) takes the slide's tiles after Main, in order (`liftTiles`, `liftPlace` in
  `present/`: the live tile itself stands in it, never a picture), with its own fill and outline. Applied on screen (`boxCss`,
  `textCss`, `textWords`, `planDrawn` in `present/`) and **in the presentation file as the presentation format's own properties** (`textBox` with a
  format: italic, underline, strike, spacing, baseline, highlight, line and paragraph spacing, bullets, indent, justified, insets, anchor,
  direction, autofit, fill, gradient, outline, rounded corner, shadow; `boxesXml`; the tiles in the places drawn as shapes with the
  page, `deckfile.js` reading beyond the page when `data-pz-lift`). A tile's look on a dashboard is walked by "One panel and one formatting model on a dashboard" and
  "The studio frame deleted" (the frame's ribbon was deleted by plan step D5).
- **Shapes on a theme's slides** (the owner, 9 December 2026, observation 6, item w: "allow the user to add shapes, colour fill, to
  design the template"; chosen: every kind asked, decoration, on every content slide, as a slide master's): the editing screen's Shape,
  Text, Picture and Icon (step S6, under "The editing screen") draw them on any of a theme's pages: the usual six families of shapes
  (`SHAPES`), a text box, a picture (PNG, JPEG, WebP or SVG up to 3 MB, cleaned as a logo is, kept with the theme's files as `spics`,
  eight at most, an object naming its picture by its place) or an icon (the app's one icon picker, `PORTAL.icons`, since plan step S11c);
  the shapes' gallery is `PORTAL.canvas`'s. **A shape is
  decoration**: no content flows into it (a place for content is for that); it lies over the areas freely and may hold words of its own.
  **A kind is the presentation format's own preset**, so the screen and the file draw the same form: `geom` (`templates/canvas/`) draws it by
  `preset` (the rule an uploaded slide's reader draws by), a line corner to corner, an elbow through the middle, with its arrowheads
  (`head`; since plan step S6c also a curved connector, and an elbow or a curve by the way it takes: see "Connectors that stay
  joined" below); a theme's main page draws its shapes on screen (`PORTAL.canvas.draw`) and in the presentation file as the presentation format's own presets
  (`PORTAL.deckfile.objects`). The shapes a plan kept are carried into the theme's main page (`carry.theme`). Walkthrough block "Objects on a
  canvas".
- **The canvas** (the owner, 9 December 2026, observation 6, items bb and cc: "a theme holds three canvases: the cover, one main
  template, the closing", reused for a new slide; the build plan is `docs/plan-editor.md`, steps S1 to S4 built): **one model**,
  `templates/canvas/` (`PORTAL.canvas`, its own script `#shell-canvas`, `data-part`, before the ribbon and the reader of an uploaded slide).
  What a theme's cover, Main and closing (and, since step S10a, a slide of one's own: `portal.canvas`) hold is **objects placed in inches**, each of a
  known kind (`title`, `subtitle`, `main`, `num`, `logo`, `box`, `shape`, `text`, `pic`, `icon`, `table`, `chart`, `art`, and `steps`: a slide's one step
  strip (the kinds `page` and `live`, a built-in page's own content laid out as a slide, plan step S11b and round step R8, left with step CL8), plan step S14b, every other thing of a slide saying the steps it shows in, `shows`) with a format
  of the ribbon's names and the panel's new ones (`fw`, `case`, `op`, `grad`, `fx`, `bl`), words as paragraphs with roles and runs, a
  table's rows of cells (**a table is a slide's own kind since plan step S13a**: never on a theme's canvas; a merged cell carries `cs`
  and `rs`, the cells under it kept empty; `cw` a width per column and `rh` a height per row in inches; `tcols` gives its columns as
  drawn, `tcover` the cell that shows at each place, `figure` whether a cell's words are a figure; since plan step S13b its style
  `st`, its switches and a cell's own look `f` and edges `bd`, read by `tlook`: see "A table's look" below; since plan step S13c a
  cell's number format `nf`, its direction and list, and the table's colour by value `cv`, read by `tnum`, `tfmt` and `tsay`: see "A
  table's figures, and the extras from a spreadsheet" below); the contract of every field and
  limit is `docs/canvas-contract.md`. **One rule cleans it**,
  `clean(doc, "theme" | "slide")` (and `obj`, `fmt`, `paras`, `table`), and **the store keeps a strict copy of the theme's rule**
  (`canvas` in `functions/api/store.js`, called since plan step S9: **change the two together**; it holds no table rule, since no theme holds a table; `tools/check-store.mjs` runs both on one corpus,
  `tools/check-canvas.mjs` and `tests/test_canvas.py` check the rule on good, untidy and hostile documents). **The house's own slides**
  are `"slides"` in `themes/house.json` (its Cover, Main and Closing and their look: places in inches, colours as the theme's tokens
  only, no words and no name; `engine/theme.py` checks them, `slides`, and hands them to the page as `PORTAL.theme.slides`): `house()`
  reads them, `std()` is them ("Standard"), `scratch()` is what a slide from scratch wears (the house Main's title and subtitle on a
  white ground). **The rules that read a theme**: `unfilled` (plan step S12c: a layout's place that holds nothing yet; the seven layouts, `LAYOUTS`, `layout` and `sampled`, were deleted by round step R4), `resolve(theme, slide)` (what a slide of one's own shows: its theme's Main without
  the guides, the title and subtitle with the slide's words, each part as the theme has it or as this slide has it, `own`, then its own
  objects), `framed`, `rehome`, `lay`, `room` and `toFlow` (a slide's editing screen's: see "A slide's editing screen" below), `fresh`
  (things copied together as a paste copies them: new ids, what names another of them naming its copy; plan step S15), `frameOf(theme)` (the frame a page wears as a
  slide, present/'s `F`, from a theme's Main), `palette` and `ink` (a token read against the theme: the brand's shades and the house
  face), `fromFile` and `animFor` (an uploaded slide's shapes as objects and its animations by what stands, step S8). **The rule that
  lines boxes up**, `snap(desc)` (plan step S6b: see "Smart guides and same-size snapping" below), and **the rule that joins a
  line's ends to the dots of things**, `join(desc)` (plan step S6c: see "Connectors that stay joined" below; a line keeps `j1`,
  `j2` and its `way`), have their home here too, and know nothing of slides or themes; so do the two rules on plain words a
  fill handle and a sort ask, `series(desc)` and `order(desc)` (plan step S13c). **The renderer**, `draw(root, list, o)`, places every object in inches at `o.px` to the inch in the document or a view's root
  (words in the `.pz-tx > p` structure with their roles, shapes by present/'s own `shapeEl`, an uploaded slide's shape in its
  `.pz-an` holder, a live chart by `o.chart`, words below 4.5 to 1 on a dark ground white (a link's pill in the brand where its ink cannot be read), **the user's own words with
  `translate="no"`**, a kept shadow `sh` drawn once; **it types no colour and no font**: tokens read against the theme, the theme's
  typefaces), and `mini(view, width)` draws the same
  smaller, kept by what it shows and drawn only once in view (its copy made again once the icons are read, when it holds one drawn
  before them); their look is the block "a canvas" at the end of `shell.css` and of
  `styles/portal.css` (word for word: **change the two together**). The contrast rule (`lum`, `contrast`, `legible`) is the canvas's;
  present/ reads it there. Walkthrough block "The canvas renderer". Since plan step S9 every theme keeps its canvases (carried at boot,
  its plan removed) and the slides wear the default theme's (`applyTheme` in `shell/`, `frameOf` in `present/`). `tiles(th)` gives the slides'
  tiles as the house theme has them and `carry.theme(values, o)` a theme kept before the canvas as its canvases, by the rules that
  drew its plan (`tools/check-canvas.mjs` holds it to the places the old rule, `plan.values`, drew, frozen before plan step D1 deleted
  that rule), and `carry.base(data)` a slide template a theme kept before plan step D2 as the plain values the carry starts from. **It is also the one home of what is shared**:
  the galleries `SHAPES`, `HEADS`, `NUMS` and the buttons' drawings `IC` (moved from `ribbon.js`, which reads `NUMS` and `IC` here; the
  editing screen's names, icons and right-click menu too; the drawings only the ribbon's swept Insert and Rotate and order used went in
  plan step D4; the icons' former gallery `ICONS`, `ICON_NAMES` went to the one icon picker in plan step
  S11c: see "One icon picker"), `preset` (the presentation format's own forms; the reader of an uploaded slide in `brand.js`
  draws by it), `geom` (a shape's outline with its arrowheads; the renderer draws a shape by it) and `fixed`, `n` (numbers as Python
  writes them; `brand.js` reads them here). In Node, a check reads `canvas/` before `brand.js` (`tools/check-template.mjs`,
  `tools/check-store.mjs`).
- **A slide of one's own is drawn from its canvas** (plan step S10a; decisions 237 to 255): what stands on it is `portal.canvas`
  (`{ v: 1, slides: { <id>: { objs, own?, bg?, pic?, of? } } }`, `PORTAL.shell.slides.canvas(id)`; `pic` the slide's own ground picture since plan step S12c; this browser's, the workspace's part
  `canvas` since S10b, as the design themes are its part `themes` and a theme's files, `theme:<id>`, are files of it), in the theme it wears (`theme` of its line in `portal.slides`: none the default's, `std`, `none` or a theme's
  id; `PORTAL.shell.slides.wear(id)`; another theme's files read before the first page, `slWearIn`). **What the KPI engine kept for a slide
  made before is carried into it** by one rule, `PORTAL.canvas.carry.slide` (at boot, `slCanvas`, `slBoot` in `shell/`; one that comes
  back later, with a step of Undo or a backup, as the slide is reached): the starred view's tiles and the inbox, read as the engine reads them, in rows of twelve columns or where a free canvas
  had them, inside the Main; components as words with their roles, a table, a picture of its own, a live chart of another page (`chart`),
  sizes in proportion to the Look, a note (`memo`) drawn under its object; **a tab becomes a slide of its own right after it** (its section
  or presentation, "<title> · <tab>"; `slSplit`: the new slides' tiles and what leaves the slide are one write, the list of slides after it,
  and a write the browser refuses changes nothing), the other views are named in the activity trail. **Since plan step D3 the old record is carried once
  and then goes** (decision 650): the canvas is kept whole, the record's pictures in it, and the record (`portal.widgets["slide-<id>"]`)
  is removed, so the canvas is all the slide is; a canvas carried before D3 without the record's pictures (it holds the record's stamp,
  `of`) is carried again whole; a slide kept whole that a record was given afterwards (the old board, before S15) takes what was put by
  the rule of tiles on a slide (`slJoin`); the record goes only once all of it stands somewhere: a write the browser refuses, or a tab
  that could not become a slide of its own, keeps the record, the canvas keeping its stamp (`of`) so the slide is carried again next
  time (never joined twice), draws the carry for this visit (`cvMem`) and is said once. Nothing in the app writes such a record any more; the reader stays for backups, workspaces and downloaded files made
  before (a file's `kpis`). **Read-only, from its
  canvas** (`views/lib/slide.js`, `data-canvas` on its host): while presenting (over the whole slide: `cvFrame` in `present/`; a slide
  of the default theme keeps the still frame, its title and subtitle in the frame's places, its own things the build steps one at a time;
  a slide of another theme comes in with its own ground, title and number while the frame steps back, `.pz-stage.pz-own`, the window's
  ground following once it has come in; its words read against the reader's dark face, `face`), for a viewer, in a downloaded file, while a file of information only is written
  (`data-plain-out`), as a card at the slide's shape across the page (`.slv-card`; **since plan step S12b an editor reads it so too**,
  and the bar's pencil alone lays the editing screen over that card: see "One experience for every presentation"); its charts live
  (`PORTAL.farNode` in `lib/widgets/`; one left little room drawn smaller into its place, never cut off: `fitCharts`), what leads somewhere leading there; nothing on it changes it (its editing screen does: below). The
  home's tiles and a presentation's strip draw each slide small (`PORTAL.shell.slides.mini`). Walkthrough block "Slides on the canvas";
  fixtures in `tools/check-canvas.mjs`.
- **A table on a slide** (plan step S13a; the owner's observation 12: "The user should feel they are in a spreadsheet sheet or
  presentation program"; decisions 351 to 372; `templates/editor/`, the block "a table on a slide", every function `tb…`; its look the block
  "a table on a slide" in `shell.css`). **Tables stand on slides only**: the Table chip acts on a slide of one's own and on a page of
  the portal in the editing screen (a drag draws its place, which says and shows its rows by its columns; a click places three rows by
  three columns, its first row a header row; **the chip pressed again places one by itself in the slide's place for content**, under
  what stands there, by the rule of a tile put on a slide: `tbHome`, `PORTAL.canvas.room`), and is off on a theme's pages, where it says "Tables stand on slides"; the model's rule
  leaves a table out of a theme's canvas (`KINDS.table.where`). **What is chosen in the one table chosen is a box of whole cells**
  (`E.tb`: the cell in use, `r` and `c`, and the cell across, `r2` and `c2`; a merged cell counts whole: `tbBox`); a first click on a
  table chooses it as any thing. **Typing joins a spreadsheet's way and a presentation program's** (decision 360): a click on a cell puts the caret where
  it was pressed; a cell chosen by the keys, in a box of cells or after Escape takes what is typed in the place of its words (the key
  itself starts it: `tbEdit("over")`, never prevented); F2 types at their end; Enter keeps and moves down, Alt+Enter is a new line in
  the cell; Tab and Shift+Tab go on and back, Tab past the last cell adds a row; the arrows move between cells (from the edge of the
  words while they are typed: `cellEdge`); Escape keeps what was typed and steps out, from the words to the cell, the cell to the
  table. **A cell is typed in the cell itself** (the drawn `td`, `contenteditable`, as a text is typed in place: `E.typing` of kind
  `cell`, `bindCell`, `onCell`; what the browser writes is read back as plain letters and set against what was there, so its runs
  stay values); one step of Undo a session; nothing of the table is drawn again while it is typed. A box of cells is chosen by a
  drag, Shift and a click, Shift and an arrow or Ctrl+A, lit as in a spreadsheet program (the cell in use clear inside it), emptied by Delete.
  **Cells are copied out and pasted in by the browser's own copy, cut and paste** (`onClip`, on the screen's layer; the keys are not
  prevented while cells are chosen): text with tabs and line breaks, a cell with a tab, a line break or a quote in quotes (`tbTsv`,
  `tsvRead`); a paste grows the table to 60 rows by 12 columns and says what was left out, and **keeps a merged cell whole** (the
  words that would go under one are left out, and that is said). **A column of figures stands right**: after
  every change a column's cells are marked `v` once every cell of it that holds words under the header row holds a figure (`tbRoles`,
  the carry's rule; never set by hand). **Its tools stand round it on the screen's layer** (`tbLay`, `.ed-tb`; a press on one is the
  slide's own gesture, `tbDrag` and `tbDrop`): a grip over each column and beside each row (a drag moves it, a click chooses it
  whole; the cross that deletes stands apart from the grips since plan step S13b: "A table's look" below), the lines between columns and under rows (a drag sets a width or a height; a double click fits
  a column to its widest words, `tbFit`; no line through a merged cell), a grip at its corner (the table moves; a click chooses every
  cell), two round +, and the right-click's menu on cells (`tbMenu`). They are drawn for the slide's ground, as the handles are.
  **A key pressed while a menu or a gallery of the screen's own holds the focus is the menu's** (`onKey`: `.ed-menu` beside the
  panel, the top line, the strip and the bar): Enter and Space press its line; the table's keys (and every other key of the slide)
  act only when the focus is the slide's. **What the top line says about a table stands whole at 1440 pixels in each language**
  (its place is a third of the window; the walkthrough measures the sentences in French and Spanish).
  **Every change is one step of Undo through `tbDo`**, which brings the table to the model's rule afterwards (`tbTidy`: `C.table`,
  then the figures); **a new action on a table goes through it**, and a row or a column put in, taken out or moved keeps merged cells
  whole (`tbInsRow`, `tbInsCol`, `tbDelRow`, `tbDelCol`, `tbMoveRow`, `tbMoveCol`: one is not moved through a merged cell, said in
  words). **Widths** (`tbCols`): the table is as wide as its columns together, never wider than the slide lets it; a column that
  shares what is left stays so; a new column is as wide as the one beside it. **A table is as high as its rows** (`tbSync`: its `h`
  follows them as it is drawn, never a step of Undo, never kept by itself). **The Table panel** is a list of rows (`tbSecs`, `tbGet`,
  `tbSet`): Rows, Columns; its style and its cells' look (plan step S13b, below); its figures and its layout (plan step S13c,
  below); Insert, Remove, Merge, Distribute, Column width and
  Row height (for the cells chosen; given back by their arrow); Effects; Size and position; Arrange. **In a presentation file it is
  the presentation format's own table** (`table` in
  `PORTAL.deckfile.objects`: `a:tbl` in a `p:graphicFrame`, never in a group; `tools/check-deckfile.mjs` checks every row's cells, each
  merged cell's marks and the frame's size); a file of information only and the PDF report show it as the slide draws it. Number
  formats, margins, direction, lists in cells, totals, sort, colour by value and the fill handle are plan step S13c (built: "A
  table's figures, and the extras from a spreadsheet" below); "Make it a chart" since plan step S14 ("A chart on a slide" below). Its words speak French and Spanish.
  Walkthrough block "Tables on a slide" (it types, chooses, pastes and sizes with the keyboard and the pointer); fixtures in
  `tools/check-canvas.mjs` and `tools/check-deckfile.mjs`.
- **A table's look** (plan step S13b; the owner's observations 12, 30a, 30b and 30e; decisions 483 to 511; `templates/editor/`,
  the block "a table's look"; `docs/canvas-contract.md`, "A table's look").
  - **One rule says what a table shows, `PORTAL.canvas.tlook(table, palette, ground)`**, over a gallery of styles that are
    descriptions, never drawings (`PORTAL.canvas.TSTYLES`: Grid, Light, Accent, Banded, Dark, Ruled, Framed, Filled; a description
    names only the theme's tokens, a colour at a strength in per cent, a line with its width in points: `tests/test_canvas.py` fails
    on a typed colour). It gives every cell's part (header row, total row, first or last column), its ground, its words' colour
    (white where it cannot be read on the cell's own ground) and weight, and every line between cells and round the table. **The
    renderer (`tableOf`), the presentation writer (`table` in `deckfile.js`) and the editing screen's panel and gallery all read it**, so
    the slide, the file and the panel agree. **A new style is a line of `TSTYLES` with its name in `WORDS`; a new part of a table's
    look is a rule of `tlook`, never code in a screen or in the writer.**
  - **What is kept is values, and only what was chosen**: on the table `st` (a style's key; left out for the plain grid, which is
    what a table with no style wears) and six switches (`head`, `band`, `total`, `fcol`, `lcol`, `bcol`); on a cell `f` (its own
    look by the format's names: `font`, `pt`, `fw`, `b`, `i`, `u`, `s`, `c`, `hl`, `case`, `al`, `an`, `lh`, `fill`, `fill2`) and
    `bd` (its edges `t`, `r`, `b`, `l`: `0` for none, or `{ c, w, d }`). The cell's own wins over its style; an edge set by hand
    is written on both cells it lies between (`tbEdge`). No store twin: no theme holds a table.
  - **The dividers show** (observation 30a): the plain grid draws a thin line between columns as between rows, and round the
    table. The renderer draws each line once with separate borders (a cell draws the line over it and before it, and at the
    table's edge the one after it and under it); cells of one plain ground with no line between them lap a pixel, so no hairline of
    the slide's ground shows at any zoom (the lap is a shadow drawn a pixel short of the cell's other edges: one as large as the
    cell leaves a faint line along the row's top and foot), and every cell of a table with rounded corners carries a corner too
    small to see, so a line keeps one weight along its whole length (a browser draws the lines of a cell with a rounded corner
    softer). The table itself says its words' colour, as every thing of a canvas does, and each cell then its own (decision 511: a
    table left without one takes the app's face, and the block "The canvas renderer" reads it in both faces). **Never go back to collapsed borders, never give a table's cells a rule of their own in a stylesheet for a line or
    a band** (the look is `tlook`'s), **and after changing how a table is drawn, look at one presented, enlarged**: a slide is
    drawn at a scale that is no whole number, and that is where a seam or an uneven line shows.
  - **The Table panel** (a list of rows, like every panel): **Style** (the gallery, `tbGallery`: each style drawn small by the
    canvas's own renderer in the slide's theme, on the slide's ground, with the switches as they stand; the six switches; Corner),
    **Typography** and **Paragraph** (Align, Vertical, Line height) and **Cells** (Fill through the Colours window, then Gradient
    and Second colour; Borders: all, outside, inside, none; One side; the pen's colour, width and dash, which is this visit's and
    never a step of Undo), **Effects** (a drop shadow, added at once by its +). They act on **the cells chosen, else on every
    cell**, and show the cell in use; a value set by hand is marked and its arrow gives back what the style gives (`tbChanged`,
    `tbBack`; every key of the panel that starts `tb.` is routed there); a click that changes nothing keeps nothing.
  - **The words in cells are dressed as any text** (observation 30b): with cells chosen, the whole cell (`tbFset`); **with words
    chosen while a cell is typed, those words alone** (`cellWords`, `tbRunSet`: the cell's runs; Family, Size, Style, Colour,
    Highlight; Weight and Case are put away; Ctrl+B, I and U by the keys in the cell and on a cell chosen), the cell staying
    typed; Escape pressed in the panel steps out of the words first. **Copy the look** (`tbBrush`, `tbLookGive`: the cells' menu
    and the panel's foot): the look of the cell in use (`f`, not its edges) goes to the cell pressed next or to every cell a drag
    passes over, in this table or another; Escape lets go.
  - **The cross that deletes is set apart from the grips** (observation 30e; `tbLay`, `.ed-tx`): never under the pointer alone;
    one cross, only once a row or a column is **chosen whole by its grip** (`E.tb.whole`, `tbWhole`; kept while Shift reaches
    further), 14 pixels beyond the grips' strip at the far end of what is chosen, never touching a grip, never while a cell is
    typed; the bad colour under the pointer; named "Delete row" or "Delete column". **Delete deletes rows or columns chosen so
    and only empties cells chosen any other way** (`tbDelWhole`). Whichever way a row or a column is deleted, the top line says
    so with Undo ("Row deleted"). **Do not put a cross back on a grip, and do not show one under the pointer.**
  - **A row or a column put in wears the look of the one beside it**; a merged cell keeps its first cell's look, split cells
    each take it (`tbInsRow`, `tbInsCol`, `tbMerge`).
  - **In a presentation file the look is the cells' own properties, never a named table style** (decision 486): the switches on
    `a:tblPr`, each cell's four sides, its ground (solid, a tint with its alpha, a gradient of two stops), its anchor, its
    paragraph's alignment and line height, its runs. A table's rounded corners and shadow have no twin there.
  - Its 39 new texts speak French and Spanish. Walkthrough block "A table's look"; fixtures in `tools/check-canvas.mjs` and
    `tools/check-deckfile.mjs`. **Known limits**: no control sets a cell to no fill; copying cells carries their words, not their
    look; on a ground of the theme's own dark colour the Dark style's header row is the ground's colour.
- **A table's figures, and the extras from a spreadsheet** (plan step S13c; the owner's observations 12 and 30c: "it's spreadsheet
  capabilities inside slides"; decisions 512 to 545; `templates/editor/`, the block "a table's cells and the extras from a
  spreadsheet"; `docs/canvas-contract.md`, "A table's figures, and the extras from a spreadsheet").
  - **What is kept is values, and a figure as it was typed.** On a cell `nf` (how its figure is written: `{ k, d? }`, `k` one of
    `num`, `cur`, `pct`, `d` its decimals from 0 to 6, none said: as typed), and in its look `f.dir` (`v90`, `v270`: its words
    turned a quarter) and `f.list` (`bullet`, `number`: its lines as a list, a line break ends a line); on the table `cv` (colour by
    value: `[{ c, k, col? }]`, one rule a column, `k` `scale` or `bars`), and its `cpad` (every cell's margins) and `fit: "shrink"`
    that S13a kept now act. **A format never rewrites a cell's words**: it only says how they show. No store twin (no theme
    holds a table).
  - **One rule each says what shows, in `canvas/`**, read by the renderer (`tableOf`), the presentation writer (`table` in
    `deckfile.js`) and the editing screen, so the slide, the file and the panel agree: `tnum(text)` (a figure as it was typed:
    thousands apart by a comma, a point, a space or an apostrophe; a decimal point or comma; a minus or brackets; a currency's
    sign or its three letters; a per cent; k, M, bn), `tfmt(figure, nf)` (a figure written by a format: a number with its
    thousands apart, the currency with the sign before it, a per cent as typed with its sign, never times a hundred; a half goes
    (since step TE1d a per cent is times a hundred, 0.25 shows 25%, and "25%" is read as 0.25: `docs/reference/data.md`, "Per cent the spreadsheet way")
    up), `tsay(table)` (what every cell shows: a figure by its format, a total worked out), `tbody(table)` (the rows under the
    header row and over the total row) and, in `tlook`, a scale's fill and a data bar (`bar`). **No script types a currency's
    sign: `tfmt` asks `PORTAL.sign()`** (`tests/test_canvas.py` fails on one). **A new format is a kind of `nf` (`NFS`, `nfOf`)
    and a branch of `tfmt`; a new way of colouring by value is a kind of `cv` (`CVS`) read by `tlook`; never code in a screen or
    in the writer.**
  - **Totals** (decision 513): with Total row on, an empty cell of the last row under a column whose every cell that holds words
    is a figure shows that column's total (`data-sum`), written by the cell's own format, else as the column's first figure is
    written; it follows every figure typed; **typed over, it is kept as typed**, and emptied again the total is back. Figures >
    Totals > **"Add a total row"** (`tbTotals`) puts a row at the foot, switches Total row on and says "Total" in its first cell.
    **The cell that is typed shows its words as kept** (`tbTyped`, the renderer's `o.typed`: never the figure its format writes, a
    total or shrunk words).
  - **Sort** (decision 514; `tbSort`, `tbSortRows`, `PORTAL.canvas.order`): a one-time reorder of the rows under the header row
    and over the total row by a column: figures first, the smallest first, then words from A to Z, nothing last (the other way:
    words from Z to A, then figures, the largest first). Three ways in: **a button on the heading of the column under the
    pointer** (`tbSortLay`, `#ed-tsort`, a tool of the table's layer: at the far end of a heading that stands left, just before
    the words of one that stands right; a second click sorts the largest first), the panel's Sort and the cells' menu (the
    column of the cell in use). The top line says which way, with Undo. **Refused in words where a cell is merged across rows.**
    **The button never comes up under the pointer** (a pointer that arrives on its place finds none there until it has moved off:
    a click meant for the heading must never sort): do not show it at once, and do not put it at the start of a right-standing
    heading's cell (it then reads as the heading before it). **The cell under the pointer (`E.tbHot`, of the table `E.tbHotOf`)
    is brought to the table as it stands whenever the table's tools are laid** (`tbLay`, as the cells chosen are: decision 546):
    a column can go without the pointer moving (the cells' menu, Undo by the keys), so **a tool that reads the cell under the
    pointer never takes it for a cell the table still has.**
  - **Colour by value** (decision 515; `tbCvSet`, `tbCvMap`): for the columns of the cells chosen, a colour scale (each figure's
    cell tinted from 8 per cent for the least to 60 for the most) or data bars (a band as long as the figure is large), in the
    theme's brand colour or one chosen in the Colours window (`col`); never the header row or the total row; a cell's own fill
    stands before a scale; a column's rule goes with its column when columns are put in, taken out or moved.
  - **The fill handle, as a spreadsheet's** (decision 516; `#ed-tfh`, `tbFillPlan`, `tbFillDo`, `tbFillDown`): the small square at the
    lower right corner of the cells chosen (never while a cell is typed); dragged down, up or across it fills the cells it
    passes (outlined, `#ed-tfill`; the tip says the last word); a double click fills down as far as the column beside it is
    filled, never into the total row; Ctrl copies. **What it writes is one rule on plain words, `PORTAL.canvas.series({ src, n,
    copy, back })`** (the app's alone, beside `snap` and `join`; it names nothing of slides, themes or tables: a unit test holds
    it to that): one figure or word alone copied; two or more figures by their step; months, weekdays (whole and short, in
    English, French and Spanish) and quarters by name; a text ending in a number counted on. **A new kind of series is a rule
    there (a list of names in `RUNS_ON`), never code in the screen.** A filled cell wears the look and the number format of the
    cell it was filled from; a fill through a merged cell is refused in words. **Where the fill handle meets one of the table's
    own eight handles (the corner of its last cell, the middle of a side) the fill handle shows in its place and takes the
    press** (`tbLay` hides that handle): do not let the two lie on one another.
  - **Layout and Paragraph**: **Margins** (one pair in pixels, left and right, top and bottom, for every cell: `cpad`, marked and
    given back by its arrow) and **Shrink text to fit** (`fit`; as a spreadsheet's: a cell's words on one line, smaller in steps
    of a twentieth until they fit their column, never under half their size, then they wrap as before; never a turned cell;
    `PORTAL.canvas.tfit`, measured once the table is laid out; the cell says how much smaller, `data-k`); **Direction** (the
    words of the cells chosen turned a quarter, by the browser's own writing mode, the row as high as they need) and **Bullets**
    (a cell's lines as bullets or numbers). **A list is typed in the cell itself**: Alt+Enter is a new line with its mark, Enter
    still keeps and moves down; a new line, lines joined and a change across lines are made in the cell's words and the cell is
    drawn again (`onCellBefore`, `cellSplice`).
  - **The Table panel** gains the sections **Figures** (`tfig`: Format, Decimals, Colour by value, Its colour, Sort, Totals) and
    **Layout** (`tlay`: Margins, Shrink text to fit), and Direction and Bullets in Paragraph: rows of the same list (`tbSecs`,
    `tbGet`, `tbSet`, `tbFget`, `tbFset`, `tbChanged`, `tbBack`). The panel builder gives a pair plain ids for its fields (`ids`)
    and room for a sign in a letter's place (`.pn-sign`), and a button that is off is greyed.
  - **Every change is one step of Undo through `tbDo`**, which also puts away what the top line said of the step before with its
    way back (`unsay`: its Undo would otherwise take back the newer step). A row put in takes the number formats of the row
    beside it, a merged cell keeps its first cell's, split cells each take it; a column put in takes none.
  - **In a presentation file** a cell is written as it shows (`tsay`: a figure by its format and a total, as plain words standing
    right), a colour scale as the cells' own fills (**data bars have no twin and are left out**), the margins on every `a:tcPr`,
    turned words as `vert` or `vert270`, a list as one paragraph a line with the presentation format's own bullet or number, and shrunk words
    at the size the slide drew them (`o.fits`, from `ownSlide` in `present/`).
  - Its 27 new texts speak French and Spanish. Walkthrough block "A table's cells and the extras from a spreadsheet"; fixtures
    in `tools/check-canvas.mjs` and `tools/check-deckfile.mjs`. **Known limits**: a total is hidden only by typing over it; the
    currency format writes the company's currency whatever sign was typed; Copy the look and Ctrl+C do not carry a number
    format (the fill handle and a row put in do); the fill handle is the pointer's alone, and on a touch screen the heading's
    sort button does not show (the panel and the menu sort there); **a table carried from a slide made before the canvas holds
    `fit: "shrink"` and now shows its long cells smaller on one line** (the switch in Layout turns it off); formulas stay on
    the backlog (observation 30d).
- **A chart on a slide** (plan step S14; the owner's observation 11, 10 December 2026: (a) "Dashboard unchanged", (b) "Its own, saved
  with the slide", (c) "No, slides only"; decisions 547 to 563; `templates/editor/`, the block "a chart on a slide", every function
  `ch…`; `PORTAL.farNode` and the engine's lens in `views/lib/widgets/`).
  - **The Chart chip acts on a slide of one's own** (on a theme's pages it says
    "Charts stand on slides"; a presentation's own cover and closing have no Chart chip). It opens **"Add a chart", the app's one
    chooser as a gallery** (`chartWin`, `#ed-chart-win`; round step R17, the owner's observation 53 and the mock's "A · Gallery"): a
    search (`#ed-ch-find`: the cards whose words hold it stay; "No chart of this source has those words."), **where its figures come
    from as chips with how many charts each has** (`#ed-ch-from .cz-chip`, `data-page`: the dashboards
    and the reader's data sets; the pages not yet ready are made ready one at a time after the window opens and their counts come in;
    **"Bring figures"** dashed at their end, `@bring`, whose cards are "A file of your own", `@file`, and "Type or paste the figures",
    `@type`), then **every chart of that source as its real chart, drawn live in the slide's colours as it comes into view**
    (`#ed-ch-what`: "A new chart", described in that page's own window, then every KPI the page already has by its name, each drawn by
    `PORTAL.farNode` under a view of its own, never under its page's filters, inside `PORTAL.chooser.live`) and **Or one of its
    columns, by itself** (the fixed rules of a dashboard from a file, `byCol`; drawn the same way). Nothing in a card answers the
    pointer: a click chooses, a double click or Place the chart places. The chart stands across the room left in the slide's place for content (`PORTAL.canvas.room`),
    or in a layout's place for text still empty, chosen. Figures of one's own are kept as a data set (`PORTAL.shell.pages.make`) and
    described in that data set's own window. The engine's windows (a page's own window, Edit the figures, figures typed) stand over
    the screen in a root of their own that wears the pages' look (`#ed-wg`).
  - **A chart on a slide keeps a view of its own, kept with the slide** (11b): its description's own filters (`f`, by name: its months
    among them), the members it lights (`lit`), its colours on the object (`c1` its marks', `c2` the others', `a2` their transparency;
    none said: the theme's brand, the others at 45 per cent). **It is drawn from every line of its page under those, never under the
    page's filters** (the engine's `pin(it, lens)`: `own` reads `LENS`), so it shows the same view whatever the dashboard is filtered to.
    **A click on one of its marks filters the charts of that page that stand there** (a lens per page, `lens()`; `o.lenses` of
    `PORTAL.farNode`; the engine's `chooser`, `pick` and `press` send such a click to the lens, never to the page), "1 filter on · Show
    all" takes it back; **the slide goes back to its kept view once it is left** (another address, a presentation started or ended, a
    file written: `letGo` in `views/lib/slide.js`; in the editing screen, for the screen's visit: `E.lens`). A standard KPI is drawn from
    the description of what it shows (its `shows`); **one with no such words is drawn as its page draws it and follows
    that page's filters, as before** (`_pageOwn`; its panel says so). **A chart changed on a slide is the slide's own description
    (`kpi`); the dashboard's tile is never touched** (11a). **Never let a slide's chart filter its page, and never draw it under its
    page's filters.**
  - **Its panel** (the mock's `P-chart`; `chartSecs`, `chGet`, `chPut`, `chSet`): Chart (its note, **Figures from**: the window again, to
    put another chart in its place; **Form**: every form that can show it (round step R18; six before), drawn as the engine's chart icons, `about().forms`;
    **Measure**, **By**; **Months**: all, the latest, the last 3, 6 or 12, each year; **Lit**: the members of its one grouping, ticked;
    (**Change it · In its page** went with round step R18: every option is in the panel); **Its figures · Edit the figures**
    for figures of one's own, which keep the chart's place), Tile (Title, Figures on the chart, Legend as three icons), Appearance
    (Colour, Others with its transparency where it lights some, Look Flat or 3D), Size and position, Arrange. Every value is checked by
    its page's own rule first (`fits`, `as` on the engine: what it cannot show is said and nothing changes); one step of Undo each.
    **What reads a page is the engine's** (`about`, `as`, `fits`, `formOf`, `art`, `pin`, `lens`, `ask(mount, done, def)`,
    `figures(key, mount, done)` on `PORTAL.kpiLive.eng[page]`; `PORTAL.kpiLiveOf()`): **a new choice of a chart is a rule of the
    engine, never code in the screen.**
  - **With the chart chosen, a click (no drag) on one of its marks goes to the chart** (`chPress`: the mark under the pointer in the
    slide's drawing is clicked); its arrow to its page does not leave the screen (said); the first click chooses it, a drag moves it.
  - **Make it a chart** (the Table panel's Figures; `tbChart`; decisions 547 to 549): the rows under the header row and over the total
    row, each figure read as typed (`tnum`), the header row's words the columns' names, a currency column a measure of money in the
    company's currency, a per cent column averaged; kept as a data set of one's own (named after the slide) and drawn by the fixed rule
    of a deck's table brought in (`chartOf`); **the chart takes the table's place and its id**, one Undo gives the table back.
  - **Read, presented and written to a file**: live everywhere a slide is read (its card, presenting, a file of the whole portal); in
    presentation program as shapes in the view the slide keeps (`ownSlide`, `PORTAL.deckfile.draw`); a line may be joined to it (decision 550).
    **Every place that draws a slide's live charts fits them by one rule**,
    `PORTAL.slideKit.fit` (at the head of `views/lib/slide.js`, there whether or not a slide of one's own was shown). **A new place
    that draws a canvas with charts gives the renderer a `chart` hook**: without one, a chart stands as its icon.
  - Its words speak French and Spanish (`WORDS`; a span of months across two years is a frame of `PATS`). Walkthrough block "Charts on
    a slide stay live"; fixtures in `tools/check-canvas.mjs`. **Known limits**: Lit stands for a chart of one grouping with no split,
    drawn for columns, bars and slices; a standard tile with no words of what it shows follows its page; on the editing screen a
    chosen chart's marks answer a click, not the pointer resting on them; Months is a quick choice.
- **A chart's corner, its head and its full options** (round step R18; the owner's observation 54: "Place that from the chart back as
  an icon on the top corner... and remove the bottom space"; "I need full chart options to change anything and everything"; decisions 909
  to 925). It wins over the older rules wherever they differ (the pill "From <page>" under a chart, the Chart panel's "Change it · In its
  page", its Tile and Appearance cards).
  - **The corner, wherever a chart drawn by another page stands** (a slide, My dashboard, any page of the
    engine): one rule, `PORTAL.farCorner(node, { page, href, go, count, clear, own })` in `lib/widgets/`, asked by `PORTAL.farNode` and
    by the engine's `far`. In the tile's own row of icons (`.wg-hr`), last: **an arrow that leads to its page** (`a.wg-fromgo`, named on
    hover "From <its page>: open it") and, **only while a filter is on, a filter icon with a dot before it** (`button.wg-fromall`,
    `.wg-fdot`; a click takes the filters off); both inside `span.wg-from`, their words kept for a screen reader (`.wg-sr`). **No band
    under the chart.** Not written to a presentation file (`[data-export]`). Do not bring a line under the chart back.
  - **A KPI's options are data of the engine** (`lib/widgets/`): `tidyD(d)` (a description brought to what its form allows: the Add
    window's own rule, which calls it), `optsOf(def, cx)` (every option of the Add window as plain rows in sections: What it counts,
    Grouped by, Filters of its own, Numbers and dates, Targets and colours, Labels, legend and scale, Look; a row is `{ k, label, kind,
    v, opts, off, hint }`, kind `pick`, `seg`, `switch`, `num`, `text`, `multi` or `act`; `off` says why it does not apply; `cx.box`: the
    place sizes the tile, so no Width or Height) and `putOpt(def, k, v)` -> `{ d }` or `{ why }` (`setKey`, then `tidy`, `clean`, `fits`);
    on every engine as `opts(def, cx)` and `put(def, k, v)`. **A new choice of a KPI is a row of `optsOf` and a branch of `setKey`, never
    code in a screen**; any place that holds a chart (a dashboard's pane later) asks the same two.
  - **The editing screen's chart panel is those rows as cards** (`chOpts`, `chRow`, `chSig`, `chOptRows` in `editor/`; keys `ch.o.<k>`,
    ids `ed-ch-o-<k>`, the old ids kept for Measure, By, Figures, Legend and Look): Chart (Figures from, **Form: every form that can show
    it**, Title, Months, Lit, Edit the figures), then the engine's seven cards (the chart's colours lead Look). **A row that does not
    apply is not shown**, so the panel is made again when the rows change; a list of more than twelve has a search; an option with long
    words says short ones on the closed control (`[value, words, short]`); three or more word choices are small tiles; a figure may be
    none (the panel's `num` row with `none`). Every change is one `put`, one step of Undo (a burst of the panel is one).
  - **A dashboard tile's small head on a chart of a slide** (`PORTAL.farNode.head`: `.wg-hh` with the form's drawing `.wg-hform`,
    `.wg-hm` Measure and `.wg-hby` By, each a small menu `.wg-hpop` inside the tile; drawn for a chart under a view of its own): **on
    the editing screen a change is kept with the slide** (`o.change` of `PORTAL.farNode`), **read or presented it is for the moment**
    (held beside the views, `PORTAL.farNode.held(lenses)`; a way-back icon `.wg-hback`; gone when the views are let go:
    `PORTAL.farNode.touched(lenses)` says whether a click or a head changed something). Whoever holds `lenses` asks `touched`, never
    counts the lenses itself. Not in a small drawing, a file of information only or a presentation file.
  - Its words speak French and Spanish (`WORDS`, `PATS`). Walkthrough block "A chart on a slide: full options and its head (round step
    R18". **Known limits**: the head has Measure and By (the first grouping) only; a named measure's Keep and Forget act on the page's
    list at once (no Undo); on a phone the head is as small as the slide; the corner is not in a presentation file.
- **Steps on a slide** (plan step S14b; the owner's observation 25: "one section is linked to the other section, where it makes an
  animation. Very intuitive ... I want this capability for the user when creating new slides"; chosen: (a) steps on a slide, (b) "User
  picks: Dim, Hide, Stay", (c) "Asked when downloading"; decisions 565 to 599; `docs/canvas-contract.md`, "Steps on a slide").
  - **What is kept is values**: one **step strip** to a slide of one's own (`k: "steps"`: `steps: [{ id, name? }]`, nine at most, a
    name of 40 letters; `out` `hide` or `stay`, none said: dimmed; `play` 1 and `s` its seconds a step, 1 to 10, 2.5 none said), never on
    a theme's canvases or on a presentation's own cover and closing; **every other thing of the slide's own says the
    steps it shows in** (`shows`), kept only while the slide's strip names them; a theme's part is in no step (`resolve` drops it). No
    store twin: no theme holds a strip.
  - **One rule says what each thing does while a step is chosen, `PORTAL.canvas.step({ order, things, at, out })`** (lit, dim, hide
    or as it is; a group as one thing; the step after and before), beside **`stepShow(root, at, o)`**, its answer laid on whatever the
    renderer drew (a thing lit stands as itself with a soft glow of the theme's brand, `--cv-glow`; dimmed at 40 per cent of its
    strength, `STEP_DIM`; hidden it fades away and takes no click; the chip lit, those before it done; `o.editor`: what would be hidden
    stays faint; `o.file`: no glow), and **`stepper({ root })`**, a drawing's steps made live (chosen, walked, the flow played and
    stopped). All three stand **outside the app's marks** (a downloaded presentation and a file of the whole portal play them) and name
    no slide, theme or kind of thing (`tests/test_canvas.py`). **A new way of showing a step is a rule there, never code in a screen.**
    The renderer draws the strip (`stripOf`: numbered chips spread along it, a thin line between them, "Step 2" where a step has no
    name, a Play the flow button where it plays; chips are marks, not controls, in a small drawing and on the editing screen) and
    writes on each node the steps it shows in (`data-shows`) and its group (`data-g`). Its look is in the block "a canvas" of both
    stylesheets (`.cv-steps`, `.cv-chip`, `.cv-chn`, `.cv-play`; a chip changes colour with a motion only while the drawing steps,
    `.cv-stepping`, never while it is written).
  - **On the editing screen** (`templates/editor/`, the block "steps on a slide": `stripObj`, `chipAt`, `chipPress`, `stepTake`,
    `stepToggle`, `stepAdd`, `stepRemove`, `nameStart`, `nameEnd`, `stripSecs`, `showsSec`): the insert bar's **Steps** chip (off on a
    theme's pages, "Steps stand on slides"; not on a presentation's
    own cover and closing) draws the strip, places it by a click, or, pressed again, across the top of the place for content where that
    band is free; its first name is typed at once over its chip (`#ed-stname`; Tab the next, past the last a new step; Shift+Tab back;
    Enter or a press elsewhere keeps; Escape gives the name back; one Undo a naming; a double click on a chip or Enter names one again).
    **With the strip chosen a click on a chip takes its step in hand** (`E.stepIn`; the head says "Step 2 in hand"): the slide shows
    the step (`stepShow` with `editor`), the things in it carry the step's number (`.ed-stn`), a click on a thing puts it in or takes it
    out (its whole group), one Undo each; the chip again, Escape, a press where no thing stands or beside the slide, or choosing anything
    else puts it down. A thing's panel (and two or more) has **Steps · Shows in** (numbered buttons named on hover); the strip's panel
    has its steps (a name field and a cross each, one kept at least; a + adds one), Outside the step (Dimmed, Hidden, As they are, icons
    named on hover), Play the flow (By itself, once the slide is in; Each step), Size and position, Arrange. A strip pasted on a slide
    that has one, or grouped, is refused in words; a thing pasted keeps only the steps the slide's strip has; Lay out puts the strip
    across the top (`PORTAL.canvas.lay`).
  - **Read and presented** (`views/lib/slide.js`: one `stepper` a slide, on the drawing as it stands, `host._cvSteps`; present/:
    `stepsNow`, `stepsIn`): read as a card a chip lights its part and the same chip shows everything again, its Play button plays the
    flow (it does not start by itself there); the step chosen is the visit's, let go when the slide is left, presented or written.
    **Presented, the slide comes in showing everything (come back to by Back, with its last step on: step SW1, `docs/reference/present.md`); the right arrow, Space and Next walk its steps before the
    next slide, the left arrow back**, in the place of the show's build steps on that slide (`arm` steps aside); the show's auto-play
    walks them and waits while the flow plays; with Play the flow on, the flow plays by itself once the slide is in, after its
    transition. A file of information only and the PDF report show everything, with no Play button, also when written while a step is
    chosen on the card (the card is drawn again for the file and once more after it, every card since plan step D3, decision 658, the step let go: `pz-measure`,
    `drawnPlain` in `views/lib/slide.js`; decision 599).
  - **In a presentation program, as asked when downloading** (`#dl-steps` in the Download window, shown once a presentation program is chosen and a ticked slide
    has steps: One slide, everything shown, first; A slide per step; the slide's own Download menu: "This page as PowerPoint, a slide
    per step", `PORTAL.shell.present.exportPage(id, { steps: "each" })`, `stepsOf`): a slide per step (`ownSlide` in present/: each
    step's things written as themselves, the others at 40 per cent of their strength (`f.op`) or left out as the strip says, the strip
    drawn with that chip lit, the first with the slide's own transition and the others a quick fade, `stepFade`; the page numbers count
    them); the glow and Play the flow are the screen's.
  - Every new word speaks French and Spanish (`WORDS`, `PATS`: "Step 2", "Step 2 in hand", "3 steps"). Walkthrough block "Steps on a
    slide"; fixtures in `tools/check-canvas.mjs`. **Known limits**: a live chart in a step is dimmed as the slide draws it and was not
    checked in a presentation file of a slide per step; not walked on a touch screen; on a phone the strip reads scaled with its slide.
    Triggers on any object are plan step S14c (built: "Triggers on any object" below).
- **A step's own colour, numbers or letters, and its font** (plan step N16; the owner's observation 88: "When we add a step against each
  step number, can you give a color picker for that circle? The user will have flexibility to pick different colors if needed. By
  default, always give the theme color. If no theme is selected, then band theme color. Also, users should be able to change either
  numerical or alphabetical, the text inside, and its font"; chosen: each step's row gets its colour circle, "Circle and its glow", "1 2 3
  and A B C only", the font and size in the strip's own Typography card; decisions 1244 to 1253; `docs/canvas-contract.md`, "Steps on a
  slide").
  - **What is kept is values on the strip**: each step's own colour `c` (a theme colour by its name, which follows the theme, or a colour
    picked; none said: the default, the slide's theme colour, the app's colour where it wears none, `PORTAL.colour.def`), `num` "abc"
    (none said: 1 2 3), the circles' `font` and `pt` (6 to 40 by halves; none said: the slide's text font, as large as the strip's height
    draws it), cleaned by the canvas's rule; no store twin (no theme holds a strip).
  - **One rule says a step's mark, `PORTAL.canvas.stepMark(i, num)`**, read by the renderer and every place that names a step ("Step B",
    "Step B in hand", Shows in, the mark on a thing of the step in hand). **A new look of a step is a rule of the renderer (`stripOf`) and
    of `stepShow`, never code in a screen**: a step's own colour is written on its chip and on the line before it (`data-c`, `--cv-sc`,
    `--cv-sw`, `--cv-sg`): its circle always, its chip's edge and tint when chosen, the line once reached (`done`), the glow round its
    things when shown (`stepShow` takes the chosen chip's glow, else `--cv-glow`); the words on a coloured circle are white, or the
    slide's dark below 3 to 1. A step with no colour of its own looks as before.
  - **On the editing screen**: the strip's panel has a circle before each step's name (a click takes the step in hand), the card "Step
    B's colour" (the app's two choices, acting on the step in hand, else the first; Theme colour takes the step's colour away), Numbering
    as two tiles at the foot of the Steps card, and the strip's Typography card (Family from the app's one font list, Size (pt)); one Undo
    each. A card's name may follow what it acts on (a function `title` of the panel's builder).
  - **Read, presented, in a downloaded presentation and in a presentation file** the colours and the numbering show; a presentation file
    draws the strip from the slide as it shows, each circle in its colour with its letter or figure; the glow is the screen's.
  - Every new word speaks French and Spanish (`WORDS`, `PATS`: "Step B's colour", "Step B"). Walkthrough block "A step's own colour,
    numbers or letters, and its font (plan step N16"; fixtures in `tools/check-canvas.mjs`. **Known limits**: no colour of its own for a
    chip's ground or words; letters stop at I; a size far above the strip's height makes the chips taller than the strip.
- **Triggers on any object** (plan step S14c; the owner's observation 25a: "The user can create images or some shapes, and then clicking
  on that should trigger something else. Give that flexibility"; decisions 600 to 621; `docs/canvas-contract.md`, "Triggers on any
  object").
  - **What is kept is values, on the thing clicked** (`on`, one action a thing): `{ do: "show" | "hide" | "toggle" | "highlight", things:
    [ids] }` (other things of the same slide) or `{ go: "step" | "slide" | "page", to }` (a step of the slide's strip, another slide by
    its address, a page of the portal or a saved view). Only a slide's own shape, picture, icon, text, table or live chart keeps one
    (`ON_K` in `canvas/`, in the slide clause of `one`); never the step strip, a theme's part or a layout's empty
    place, and no theme holds one (no store twin). The list's rule (`objs`) keeps a thing named only while it stands on the slide (never
    the strip or an empty place; a show or a show-or-hide never the thing itself), a step only while the strip names
    it; an `on` left with nothing goes.
  - **One rule says what shows after a click, `PORTAL.canvas.trigger({ things: [{ id, on?, g? }], hid?, lit?, press? })`** -> `{ hid,
    lit, did, to, go }`: with no state given, the start (every thing a show or a show-or-hide names hidden, a group as one); a show brings
    its things in, a hide puts them away (the thing itself too), a show-or-hide each way in turn, a highlight lights them (one at a time,
    the same click again puts it out), a go says where and changes nothing; a thing of a group with no click of its own acts as its
    group's. It stands beside `step` **outside the app's marks** and names no slide, theme or kind of thing (`tests/test_canvas.py`).
    **`stepShow` lays its state over the step's look** (`o.hid`, `o.lit`: a thing hidden by a click is hidden, one lit is lit, over what
    the step chosen says) and **`stepper` holds it** (reads what each thing does from the drawing, `data-on`, `data-on-to`; `press(t)`
    answers a click on a thing, a chip or Play; `acts()`, `changed()`; a slide or a page handed to `o.go`; a step chosen by any way
    undoes what clicks did, decision 607; a click that acts stops the flow). The renderer writes `data-on` and, where the drawing is
    live (read or presented; never a small drawing, the editing screen, a slide drawn for a file or a file of information only),
    `.cv-act` with the focus and a hand pointer (the block "a canvas" of both stylesheets). **A new kind of action is a branch of
    `trigger` (and of `onOf`, `ON_DO`, `ON_GO`), never code in a screen.**
  - **On the editing screen** (`templates/editor/`, the block "what a click on a thing does": `trigable`, `trigTo`, `onTidy`,
    `trigMark`, `trigTake`, `trigToggle`, `goList`, `goDef`, `onSet`, `onPut`, `clickSec`, `withClick`): the panel of one thing that may
    act has **On click** just before Arrange: **Does** as six icons named on hover; one of the first four **takes the things in hand at
    once** (`E.trigIn`; a verb with no thing yet waits, `E.trigPend`, and nothing is kept until a thing is clicked): the thing has a ring
    (`.tg-src`), what it acts on a dashed ring in the brand (`.tg-to`), every other thing a dashed edge (`.tg-can`); a click on a thing
    puts it in or takes it out with its whole group, one Undo each; **Things** says how many and takes them in hand again (Done puts them
    down; Escape, a press beside the slide or choosing anything else too). **Goes somewhere** goes to the next slide by itself, then
    **Goes to** (icons) and **Which** (a menu: the strip's steps, the other slides of its presentation or section, every page and saved
    view). A thing that acts wears a bolt at its corner (`.ed-tgb`, not while chosen); the one chosen shows what it acts on. **`onTidy`
    runs in every `edit()`**, so a thing, a step or the strip removed takes what named it in the same step of Undo; a copy acts on the
    copies made with it. On a text, On click and Leads to are one action (setting one takes the other off, said). Nothing acts on the
    screen itself: Preview presents it.
  - **Where it acts** (`views/lib/slide.js`: the stepper's `go`, `follow`, `host._cvLive`; `present/`: `goTo`):
    the card (an editor's, a viewer's, a file of the whole portal's) and presenting (Preview too). A go
    to a slide of the running presentation moves it there (`PORTAL.shell.present.goTo`); any other slide or page is followed as a link
    (`PORTAL.shell.slides.follow`, shared with links, which skip a thing that acts). **A click on a chart's mark stays the chart's: the
    engine says so on the event (`e.wgMark`, set in `press` of `lib/widgets/`), and a control inside a thing (a link, a button, a
    field, `[role=button]`) keeps its click; whoever holds a chart on a slide reads that flag.** The keyboard: Tab, then Enter or Space,
    only for a thing reached by the keyboard (`:focus-visible`), so Space still moves a presentation on after a click. The show's build
    steps step aside on such a slide (`_cvLive`, as for steps); the slide comes in as its things say and is so again once it is left.
  - **In a presentation program** (`objects` in `templates/deckfile.js`: `clicks`, `one`; `o.link(to)` -> "slideN.xml" from `ownSlide`, `slideFile`):
    a show, a hide and a show-or-hide are **the presentation format's own triggers** (an interactive sequence started by a click on the thing; Fade in,
    Fade out, both on two clicks; a group as one shape; a thing's note with it; a live chart that takes part written as one group), in
    the slide's `<p:timing>` after its transition; a go to a slide of the file is **the thing's own hyperlink** (`a:hlinkClick`,
    `ppaction://hlinksldjump`); a highlight, a step, a page and a slide the file does not hold are left out and said once a slide ("On
    <page>, some clicks have no twin in a presentation program and are left out."). `tools/check-deckfile.mjs` checks that every effect names a shape of
    its slide and that a hyperlink's relation is a slide's. A file of information only and the PDF report show everything.
  - Every new word speaks French and Spanish (`WORDS`, `PATS`). Walkthrough block "Triggers on any object"; fixtures in
    `tools/check-canvas.mjs` and `tools/check-deckfile.mjs`. **Known limits**: a presentation program itself was not opened (LibreOffice renders the
    deck; whether a presentation program plays the sequences and the hyperlink as written is for the owner to see); a highlight has no twin in
    presentation program; not walked on a touch screen; a thing hidden by a click stays hidden while lit; "A step of this slide" is offered on a
    slide with no strip and says so when chosen.
- **A layout's places and a slide's ground picture** (plan step S12c; the owner's observation 24e: "Made from its Main"; decisions 412
  to 430; the seven layouts that made the places were deleted by round step R4).
  (Step SL1: the layouts are back as eight, and a chart has a place too; "The card of slide layouts", `docs/reference/editor.md`.)
  - **A layout's place** is the slide-only mark `ph` on a text with no words or a picture with no file (`PORTAL.canvas.unfilled`).
    **Nothing of it is read, presented, drawn small or written to a file**: `resolve` and `draw` leave it out unless the editing
    screen asks (`editor`), it takes no room (`room`) and is no tile (`toFlow`), so no reader of a slide needs a rule for it. **On
    the editing screen alone** it says what it is for inside a dashed edge ("Add a text", "Add a heading", "Add a
    picture": `isPlace`, `placeView`, `placeDress`, `placePick`, `placesOf` in `editor/`): a text's place is typed over (a click
    on it chosen, Enter, F2, or a letter typed while it is chosen: from nothing, in the role its layout gave it); a picture's takes a
    file (a double click, Enter or F2 chooses one; dropped on it; its panel; the bar's Picture fills the first one still empty) and
    keeps its box; **a table placed by its chip takes the first place for text still empty** (it stands there as wide as it, the
    place goes, one Undo). Left empty, or emptied again, a place stays a place, as a presentation program's does.
  - **A slide's own ground picture** (`pic` on a slide's canvas: `{ src, fit, a, w, h }`, cleaned by the
    canvas's rule; **kept inside the slide** as a picture of at most 700,000 letters, drawn smaller where it must, `slidePic`): the
    Slide panel has **Picture** under Background and, once it holds one, **Fit** (Fill, Fit, Stretch, Tile) and **Transparency**
    (`bgPicRows` in `editor/`: the theme's main page's rows), on a slide of one's own. It stands in the place of its theme's ground picture on that slide and is drawn wherever the slide is (`resolve` gives
    it as `ground.pic` with its `src`, `groundPic` draws it); **presented, such a slide brings its own frame**, as a slide of another
    theme does (`PORTAL.canvas.framed(own, slide)`), and a ground chosen in the show stands instead, as for every slide; **in a
    presentation file it is that slide's own background** (`ownSlide` in `present/`). The theme itself is never changed by it.
    **Wherever a slide's `bg` is carried, its `pic` goes along** (`slMake`, `slFiles`, `slEdKeep`, `slMini` in `shell/`).
  - **A drawing's words keep their own size and colour inside any window** (the block "a canvas", both stylesheets: `.cv .cv-t p`
    inherits them): a window's rule for its own paragraphs once made every small drawing's words small and grey.
  - **Known limits**: a picture dropped on a slide that has only a place for text stands where it was dropped. Walkthrough block "The
    New slide window's layouts and a slide's ground picture" (its slides seeded with places since round step R4); fixtures in
    `tools/check-canvas.mjs`.
- **Smart guides and same-size snapping** (plan step S6b; the owner's observation 24b, "Full smart guides": "lines when edges or
  centres line up with another shape or the slide, equal-spacing arrows when three shapes are evenly spaced, and while resizing a box
  snaps to the same width or height as a box"; decisions 448 to 461).
  - **One central rule, `PORTAL.canvas.snap(desc)`** (`templates/canvas/`, the block "lining things up" at its end, between the
    `/*app<*/` marks: a downloaded file, which changes nothing, does not carry it; the description is at its head): plain boxes in,
    a place and what to draw out. It is told what the box does (`op`: `move`, or `size` with the handle's
    `edges`), the `box` where the pointer has it, the `others` (lined up with, spaced against, sized as; one with no place is only
    sized as), the `frames` (only lined up with), how near counts (`reach`), the step that holds where nothing is near and where it
    starts (`grid`, `base`), the least a sized box may be (`least`), a shape to keep (`ratio`) and `match: false` for a box that is
    not sized as the others. It returns the box's place and size, `guides` (a line through every box that shares it), `gaps` (an
    arrow in each of two equal gaps), `sizes` (the boxes that are as wide or as high) and `by` (what holds each axis). **It keeps
    nothing, draws nothing and names no slide, theme or kind of thing** (`tests/test_canvas.py` fails on one), so any other place
    that lays boxes out by hand (a dashboard's free canvas, later) can ask it the same way. **A new way of lining things up is a rule
    there, never code in a screen.**
  - **The rules**: on each axis the nearest in reach wins (a line before a gap or a size that is as near), else the step holds.
    *Lining up*: the left, middle and right (the top, middle and foot) of what moves against those of every other box and frame.
    *Equal spacing* (a move): in the box's row or column, between the nearest box on each side, or as far from the nearest as that
    one stands from the next. *The same size* (a size): its width against the others' widths and its height against their heights,
    each by itself (a size no larger than the reach is not matched); the side a handle moves also meets lines. A box that keeps
    its shape takes the nearer of the two axes and the other follows.
  - **The editing screen asks it from its one gesture** (`gestures` in `editor/`; the block "smart guides": `hull`, `around`,
    `marks`, `marksFor`), so a theme's pages, a slide of one's own and a presentation's own cover
    and closing have it alike. What stands round a thing is everything drawn on the page (`E.drawn`), a turned thing by the box
    round it (`hull`); the frames are the slide and its main area (a theme's main page has it as a thing; a slide, in the theme it
    wears; a place for content is a thing like any other). **Six pixels on the screen are near; a guide in reach wins over the tenth
    of an inch**, which holds as before where nothing is near (a turned thing's own place, a sized side counted from where the box
    began); **Alt moves freely** (nothing is lined up, a hundredth of an inch); **the arrows of the keyboard never snap**. A group,
    or several things sized by their box, count as one thing by the box round them all; a turned thing that is sized is only sized
    as the others (its sides meet no line). **A thing drawn with a tool** starts on a line it is pressed near, and its sides end on
    lines and sizes as a sized thing's do (a line drawn with Shift stays on the tenth of an inch; a line is never sized as the
    others). A table's grips and a picture's crop keep their own gestures; a table moved or
    sized whole lines up like any thing.
  - **What is drawn** (`marks`: one SVG on the screen's layer, `.ed-marks`; its look the lines "smart guides" of the block "the
    editing screen" in `shell.css`), in the brand colour over a pale edge (a dark one on a dark ground), so it reads on any slide:
    a line a little past the things it runs through, never past the slide (`.ed-guide.v`, `.ed-guide.h`); an arrow in each equal
    gap, set beside a line that runs where it would lie (`.ed-gap`); across each thing of one size a measure line with a small "="
    (`.ed-eq.w`, `.ed-eq.h`; turned with a turned thing). Only what still holds once the thing is where it may be is drawn (what
    the slide's edge held back on an axis shows nothing on that axis); all of it goes when the thing is let go.
  - **Known limits**: places are kept to a hundredth of an inch, so a middle that meets a line may stand half a hundredth beside
    it; several things chosen that are no group are still not dragged together (a press on one of them chooses it alone: they are
    sized by their box, moved by the keys, or grouped first; decision 461, for the owner's review); equal spacing looks at the
    nearest neighbours only. It adds no words. Walkthrough block "Smart guides and same-size snapping"; fixtures in
    `tools/check-canvas.mjs`. (Lines that stay joined to things are plan step S6c, next.)
- **Connectors that stay joined** (plan step S6c; the owner's observation 24b, "Stay joined, follow": "shapes show their connection
  dots while a line is drawn; its end joins one and stays joined; moving or resizing either shape moves the line; straight, elbow
  and curved connectors with arrowheads; real connectors in presentation files"; decisions 463 to 482). It wins over the older rules
  of the editing screen wherever they differ (the one line chosen shows two ends, not eight handles).
  - **One central rule, `PORTAL.canvas.join(desc)`** (`templates/canvas/`, the block "lines that stay joined" after `snap`,
    between the `/*app<*/` marks: a downloaded file does not carry it; the description is at its head): plain boxes and points in,
    places out. `dots` (the four dots of a box: the middle of its top, 0, of its left side, 1, of its foot, 2, and of its right
    side, 3, a presentation program's order for a rectangle, turned with a turned box, each with the way a line leaves the box there), `near`
    (the dot an end let go at a point would join: the nearest in reach, never one it is told to pass over), `ends` (a line's two
    ends: corners of its box by its flips), `lay` (a line's place from one point to another, and the way an elbow or a curve
    takes) and `follow` (lines laid again as the boxes their ends name stand now). **It keeps nothing, draws nothing and names no
    slide, theme or kind of thing** (`tests/test_canvas.py` fails on one), so any other place that lays boxes out by hand can ask
    it the same way. **A new way of joining or routing a line is a rule there, never code in a screen.**
  - **What is kept is values on the line** (`docs/canvas-contract.md`): a line is still a shape (`line`, `arrow`, `elbow`, and
    `curve`, "Curved connector", the gallery's 31st preset: `LINES`, `BENDS`); each of its ends may name a thing of the same
    canvas and one of its four dots (`j1`, `j2`: `{ id, d }`), and an elbow or a curve keeps its `way` (none: across, down in the
    middle, across, the presentation format's own; `v`: down first; `hv`, `vh`: one bend). **What may hold an end** is
    `PORTAL.canvas.joins(obj)`: a shape that is no line, a text, a picture, an icon, a table, a place for content and, since plan
    step S14, a live chart (decision 550; in a presentation file a line joined to it is written free); not the title, the subtitle,
    the page number, a logo box, the main area or a drawing from a file, and never a line. The cleaner drops a join whose thing is not in the same list or may hold none, and keeps a line with a joined
    end however short (its things may stand together); **the store's strict copy does the same** (`cvJoins`, `cvJoinOf` in `functions/api/store.js`: change the
    two together). On a slide a line joins things of its own standing: the slide's own things among themselves, the theme's parts
    among themselves. `geom` draws every way, a head pointing the way its end runs; `lay` (Lay out) gives a joined line no place
    of its own.
  - **The editing screen asks the rule** (`templates/editor/`, the block "lines that stay joined": `holders`, `rejoin`,
    `rejoinAll`, `trail`, `dots`, `ghostLine`, `endsPlace`, `lineHover`, the gesture of kind `end`; its look the lines "lines that
    stay joined" of the block "the editing screen" in `shell.css`), on a theme's pages, a slide of one's own
    and a presentation's own cover and closing alike. With a line's tool in hand the dots of the things near the pointer show
    (`.ed-dots`, `.ed-dot`), the one a press would start on lit (`.on`); **a line shows as itself while it is drawn**
    (`.ed-ghost.line`), and an end within six pixels of a dot goes to it and is kept joined (Alt joins nothing). **The one line
    chosen shows its two ends** (`.ed-end`, filled while joined) in the place of a box, its eight handles and its outline; a
    joined line has no handle that turns it. An end is dragged onto a dot (it joins it), off its dot (it is free: it lines up as
    a sized side does, else the tenth of an inch; Shift keeps the line level, upright or at 45 degrees from the end that stays)
    or onto another thing's dot; a turned line whose end is dragged is laid upright from its two ends. **No line without length
    is made by hand** (decision 482): a line drawn shorter than 0.05 inches is no line, also when it was pressed on a dot
    (`addAt`), and an end is not dragged closer than that to the line's other end, unless both ends are joined. **Following**: `edit()`
    lays the joined lines of the page again before every step of Undo is taken (`rejoinAll`), so **whatever changes a thing's
    place through `edit()` brings its lines along with no code of its own** (the arrow keys, the panel's fields, Align,
    Distribute, Lay out, another theme for a slide, Undo and Redo); a gesture that moves things while it is held, and a height
    that follows words (`grow`, `tbSync`), call `trail()`. A joined thing removed, or taken off a slide, frees the end where it
    stood; copies made together stay joined to the copies and a line copied alone is free (`act`: paste, duplicate). **A line
    with a joined end, chosen by itself, is not dragged or nudged, and joined at both ends it takes no place, size, turn or flip
    typed in its panel: the screen says "This line is joined: drag one of its ends to free it."** (`JOINED`); moved together with
    other things, its free end goes along.
  - **In a presentation file a joined line is the presentation format's own connector** (`objects` in `templates/deckfile.js`): `a:stCxn` and
    `a:endCxn` in its `p:cNvCxnSpPr` name the id the thing was written with and the site of its preset nearest to the dot
    (`SITES`; a flipped thing's sides swapped; an icon's free form lists four sites, `SITES4`, only when a line names it); the
    presets are `line`, `straightConnector1`, `bentConnector3`, `bentConnector2`, `curvedConnector3` and `curvedConnector2`, a
    down-first way written as the same connector turned a quarter. Where the thing has no site (a table's frame) or is not
    written, the line is written where it stands, free, and nothing is said. `tools/check-deckfile.mjs` checks every connection (in
    its connector's own properties, naming a shape or a picture of the slide, a site that preset has). **A preset new to the
    gallery gets its line in `SITES`** when its sites are not a rectangle's four.
  - **Known limits**: a line leaves a dot straight towards its other end and is not routed round things (between two dots that
    face the same way an elbow runs straight across, and a line may cross a thing in its way; a presentation program swings a connector out
    and round: for the owner's review); a line stays on the dot it was joined at when the things move; on screen the dots are the
    middles of the box's sides, not each form's own sites (decision 464); LibreOffice lays connectors by its own routing, so how
    a presentation program draws a connector turned a quarter was not seen in the checks (the owner opens one file in a presentation program). Its four
    sentences speak French and Spanish (`WORDS`). Walkthrough block "Connectors that stay joined"; fixtures in
    `tools/check-canvas.mjs` and `tools/check-deckfile.mjs`.
- **Connectors redesigned** (round step R9; the owner's observations 50 and 60: "It's designed as a box rather than connecting points
  and reorganizing those connecting points"; "Why is the arrowhead edge not sharp? The arrow is supposed to be sharp"; chosen: a yellow
  handle on the bend, routing out of the side and round, the whole line dragged, each shape's own connection points; decisions 804 to
  817). It wins over "Connectors that stay joined" above wherever they differ.
  - **Still one central rule, `PORTAL.canvas.join(desc)`** (plain boxes and points; it names no slide, theme or kind of thing), with two
    helpers beside it in `canvas/`: **`sites(thing)`** (each form's own connection sites, a place in its box and the way out there,
    in the order a presentation file lists them: an oval eight, a triangle six, a pentagon five, a block arrow the corners of its head,
    a callout its pointer; a form with no list, and every thing that is no shape, the middles of its four sides; one table, `SITE_OF`,
    read by the editing screen's dots, the rule and the file writer) and **`route(w, h, way, bend)`** (the corners a line that bends
    runs through, in its own frame). A box handed to the rule may carry `sites`; a dot's `d` is its place in that list. New ops:
    `path` (a line's corners on the page and a handle for each bend) and `bend` (a bend moved to a point). **A new form's sites are a
    line of `SITE_OF`; a new way of routing is a branch of `corners` in `join`; never code in a screen or in the writer.**
  - **What is kept** (`docs/canvas-contract.md`; the cleaner and the store's strict copy, changed together): an end joined to a site is
    `{ id, s }` (**a join kept before as `{ id, d }` stays on the middle of that side: nothing is carried**); `way` may also be `h4`,
    `v4`, `h5`, `v5` (four or five parts, across or down first); `bend` (one to three lengths in inches from the line's start, in its
    own frame, as many as its way has bends; none: half way; a bend may lie beyond the line's box) and `hb` (set by hand).
  - **Routing** (`corners`): a line leaves a dot straight out of that side. Two dots that face one another: one bend half way (beside a
    thing that stands in the bend's way, where there is room); the far one behind: out, back between the two things and in (five parts).
    Two dots that face the same way: out a quarter of an inch (`MARGIN` in `editor/`) beyond both things and back. Square to one
    another: one corner where that leaves both straight out, else round the far thing (four parts). An end joined to nothing follows
    the other. **A bend set by hand stands while the line keeps its way, in proportion as the line grows**; another route gives the
    rule's own bend back.
  - **On the editing screen**: the dots shown and joined are the form's own sites; **a line is pressed, chosen and dragged by its body**
    (`.ed-hit`: a wide unseen stroke along it; the box round it chooses nothing); **the one line chosen that bends shows a yellow handle
    on each part a bend moves** (`.ed-bend`; the gesture of kind `bend`: on the unit's step, Alt free; back to half way keeps nothing);
    **a joined line dragged by its body lets go of its things and goes along** ("The line is free: drag an end onto a dot to join it
    again."; Undo joins it again); an end dragged onto a site joins it, as before. The arrow keys and a place typed in the panel still
    do not move a joined line (`JOINED`).
  - **A head ends in a sharp point** (`geom`, `head`, `BACK`): a filled head's tip is the line's end and the line stops inside the
    head; an open head is two strokes drawn with a mitred join (its fourth element `vee`, read by `shapeEl` in `present/`); wherever
    a canvas is drawn. A curve rounds each corner of the same route.
  - **In a presentation file** (`objects` in `deckfile.js`): the connector of two to five parts (`LINESN`), each bend the connector's own
    adjustment (a part of the line's width or height; a line of no width is written a hundredth of an inch wide so the part can be
    said), each joined end naming its site's place in `sites` (a join kept by a side's middle: the nearest site). `tools/check-deckfile.mjs`
    counts a form's sites from the same table.
  - Its three sentences speak French and Spanish (`WORDS`). Walkthrough block "Connectors redesigned (round step R9"; fixtures in
    `tools/check-canvas.mjs` (a line of the corpus the store is held to) and `tools/check-deckfile.mjs`. **Known limits**: only the bend
    half way keeps clear of a third thing (the parts that leave and arrive are not routed round other things); a line's bends are not
    scaled when it is sized with other things by their box or its width is typed; a slide file's own connector adjustments are not read
    when it is taken in; LibreOffice lays a joined connector of five parts by its own routing (the owner opens one file in a
    presentation program); some forms' lists of sites are written from the file format's definitions as best known (where unsure, the
    shorter list); the handle was not walked with a finger's drag.
- **Shapes handled as expected** (round step R10; the owner's observation 50, shapes; decisions 818 to 829). It wins over the older
  rules of the editing screen wherever they differ (decision 461: several things chosen are dragged together).
  - **A form's adjust handles are one central rule, `PORTAL.canvas.adjust(desc)`** (`templates/canvas/`, `shaping` and `adjust`,
    between the app's marks; plain values, naming no slide or theme: `tests/test_canvas.py`): `{ op: "handles", p, box, av }` says
    where each handle of a form stands in its box (flipped with a flipped box), `{ op: "move", p, box, av, i, at }` the adjustments
    with a handle brought to a point of the page (a turned box read in its own frame; whole numbers held inside what the form
    allows). **What is kept is the form's own adjustments, `av`, as before** (R6b's field: no change of the model, the cleaner or
    the store), drawn by `preset` and written to a presentation file as the form's own adjustments. Every form of the gallery that
    has adjustments has its handle (a rounded corner, a triangle's top, a hexagon's slant, a block arrow's shaft and head, a
    chevron's notch, a star's inner points, a callout's pointer, a bracket's and a brace's curl and point) and so have the further
    forms a file may bring; a rectangle, an oval, a diamond, a pentagon and a cloud have none. **A new form's handles are a branch
    of `shaping`, never code in a screen.**
  - **On the editing screen** (`adjPlace`, the gesture of kind `adj` in `editor/`): the one shape chosen shows a yellow handle
    (`.ed-adj`, R9's bend handle's look, `.ed-bend`) on each adjustment; dragged, the form follows at once, its joined lines too;
    one Undo. Not while its words are typed, not on a line, not on a file's own shape still drawn from its file.
  - **Several things chosen are dragged together** (`G.multi`): a press on one of them keeps them all chosen and a drag moves them
    by one step (lined up by the box round them all); let go without a drag, the thing pressed is chosen alone.
  - **Ctrl held as a drag ends leaves a copy there** (the pointer shows it): the thing itself goes back where it stood (its joined
    lines with it), the copy is made by the screen's own Duplicate (`act("dup", at)`: what may not be copied is refused in its
    words), chosen, one Undo. **Shift pressed while dragging keeps the drag level or upright**, whichever the pointer is nearer
    (Shift on the press still adds to what is chosen); a turn with Shift goes by 15 degrees, as before.
  - **Change shape** stands in the right-click menu of the one shape chosen (`formGal`, R6b's Form gallery of the Fill card): the
    size, the look and the words stay, the new form starts with its own adjustments, joined lines move to its sites.
  - **A letter typed while a shape is chosen goes on with its words** (the key itself is typed there, as on a layout's place; not
    a space, not on a line).
  - Its two new words speak French and Spanish (`WORDS`). Walkthrough block "Shapes handled as expected (round step R10"; fixtures
    in `tools/check-canvas.mjs` and `tools/check-deckfile.mjs`. **Known limits**: a star's handle stands on the upright through its
    middle, near its inner point, not on it; a callout's corner (`adj3`) and the half frame have no handle; Change shape acts on
    one shape at a time; Ctrl+drag shows the copy only when the drag ends; a handle may lie under one of the eight size handles on
    a very small shape; not walked with a finger.
- **Fill and line** (round step R11; the owner's observations 50 and 9b; decisions 830 to 841). It wins over the older rules of the
  editing screen wherever they differ.
  - **What is kept is values** (`docs/canvas-contract.md`, "Fill and line"; `fmt` in `canvas/` and its strict copy `cvFmt` in
    `functions/api/store.js`: change the two together): a fill's kind `fk` (`pic` with `fpic`: a theme's picture by its place, a slide's
    own inside it, tiled at a size in inches; `tex`; `pat`; `bg`, the slide's ground let through), gradients `rect` and `path` beside
    `lin` and `rad`, a line's `cmpd`, `jn`, `lt` and its own gradient `lgs`/`lga` (kept only while its first stop is the line's colour,
    `lstops`), and an arrowhead's size at each end of a line, `z1`/`z2` (width then length, `s`/`m`/`l`; `headSize`).
  - **One rule each in `canvas/`, naming no slide or theme**: `PATTERNS` (the file format's 28 presets as 8 by 8 dots) and
    `patternTile`; `TEXTURES` and `texture(name, hex)` (a PNG tile made by fixed rules, the same picture for the same name and colour;
    its own PNG writer, `png`, `b64`); `lstops`; `headSize` (read by `geom`'s heads); `paintOf` (a fill of another kind made ready to
    draw). **A new pattern, texture or line style is a line there and a branch of the renderer and the writer, never code in a screen.**
  - **Drawn** by `shapeEl` in `present/` (a picture or a texture in a pattern, stretched or tiled; a pattern's dot one pixel of the
    screen at any size, as a presentation program draws it; a rectangular gradient as four gradients from the middle; a compound line cut
    out of one wide line by a mask; a gradient line across the box) and **written** by `deckfile.js` (`a:pattFill`, the shape's own
    `a:blipFill`, `useBgFill`, `a:path` `rect`/`shape`, `cmpd`, the join, the line's alpha and gradient, `w`/`len` of the heads).
  - **On the editing screen** (rows of the one builder; `r11Get`, `r11Set`, `fkSet`, `gstops`, `gput`, `gsCtx` in `editor/`): a
    shape's Fill card chooses its kind as tiles (None, Colour, Picture, Texture, Pattern, Slide); Colour keeps the gradient tiles
    (Solid, Linear, Radial, Rectangular, Path), an angle, presets from the fill's own colour and **the stops on a bar** (the panel's row
    kind `stops`: a click on the bar adds a stop, a handle is chosen, dragged, moved by the arrows, taken off by Delete; the chosen stop's
    colour through the Colours window with its transparency, its place, its transparency); Picture a file and Tile; Texture and Pattern
    galleries drawn as themselves (`small` tiles: their words on hover and to a screen reader), with their colours; the Border card has
    the dash types; a new card **Line style** (folded) has Compound, Ends, Join, Transparency and a gradient line with its stops and
    angle, on a shape and on a line; a line's card has the arrowheads' sizes at each end (nine tiles, width by length).
  - Its words speak French and Spanish (`WORDS`). Walkthrough block "Fill and line (round step R11"; fixtures in
    `tools/check-canvas.mjs` (`r11`, also in the corpus the store is held to) and `tools/check-deckfile.mjs` (2g, rendered by LibreOffice).
    **Known limits**: a path gradient and one thick beside one thin line are drawn approximately on the page (exact in the file); a
    ground picture shows through a Slide fill as the ground's colour; a texture is the app's own, not a presentation program's picture;
    a slide's small drawing may show a pattern darker than it is; a picture fill is not cropped or offset; a text box and a picture keep
    their old fill and border controls.
- **Effects** (round step R12; the owner's observations 50 and 8; decisions 842 to 852). It wins over the older rules of the editing
  screen wherever they differ (effects are no longer four at most).
  - **What is kept is the same `fx` list, eight at most, one of each kind** (`docs/canvas-contract.md`, "Effects"; `fxOne`, `FX_KEYS`,
    `FX_LIM` in `canvas/` and its strict copy in `functions/api/store.js`: change the two together): `drop` (with its size `s` and, in
    perspective, its height `sy` and slant `kx`), `inner`, `glow`, `blur` (soft edges), `refl` (a reflection: strength, size, distance,
    blur), `3d` (a bevel of `BEVELS` with its width and height, depth and contour with their colours, a material of `MATERIALS`, a
    lighting of `LIGHTS`, the turn about each axis, the field of view), `bgblur`. Presets are values (`FX_PRESETS`; an offset from an
    angle and a distance, `shadowAt`). **A new effect is a kind there, a branch of the renderer's `effects` (and of `shapeEl` where it
    is drawn inside a shape) and of `fxXml` in `deckfile.js`, never code in a screen.**
  - **On the page as near as a browser can, in the file exactly** (said to the owner: on screen close, not identical): a shape's inner
    shadow, bevel (lit in its lighting and material), contour and depth as a filter of its own drawing (`shapeEl`), a shadow of its own
    size or in perspective a blurred copy of the form behind it, a glow soft shadows round it, a reflection the browser's own, the turns a
    3-D transform; a box takes them as its own shadows, a picture's or an icon's inner shadow lies over it. The presentation file says
    them in its own words (`fxXml`: the effect list in schema order, then the scene and the shape's 3-D properties), also on a file's
    thing that is patched. A slide file's glow is read as a glow (`as.gl`).
  - **The Effects card**: its kinds as eight tiles (None, Shadow, Inner shadow, Glow, Soft edges, Reflection, 3-D, Background blur), each
    on or off; under each its rows: a shadow's gallery of presets (outer and in perspective; an inner shadow's inner ones) drawn as small
    squares wearing them, Colour, Transparency, Size, Blur, Angle, Distance (Height and Slant in perspective); a glow's colour, size and
    transparency; soft edges' size; a reflection's six presets, transparency, size, distance, blur; the 3-D card's bevels, materials and
    lightings as small tiles drawn as themselves, the bevel's width and height, depth and contour with their colours, X, Y, Z rotation and
    perspective. A file's thing offers them too.
  - Its words speak French and Spanish (`WORDS`). Walkthrough block "Effects (round step R12"; fixtures `r12` in `tools/check-canvas.mjs`
    (also in the corpus the store is held to) and the effects deck of `tools/check-deckfile.mjs` (2h, rendered by LibreOffice). **Known
    limits**: a reflection's blur and a perspective shadow's exact slant are close on the page; the bevels differ only a little there;
    LibreOffice draws neither the 3-D format nor a reflection; depth shows only once the thing is turned.
- **Text options and word styles** (round step R13; the owner's observations 50 and 52; decisions 853 to 866). It wins over the older
  rules of the editing screen wherever they differ (Vertical moved from Paragraph into the Text box card).
  - **What is kept is values** (`docs/canvas-contract.md`, "Text options and word styles"; `fmt` in `canvas/` and its strict copy
    `cvFmt` in `functions/api/store.js`: change the two together): a text's four insets `ins` (R6c's field, now set by hand; a padding set
    by hand stands before them) and `wrap: "none"`, `dir: "stk"` (stacked letters), `cols` and `cgap` (two to six columns and the room
    between them), the letters' own fill `tfk` (`"grad"` from the words' colour to `tc2` at `tga` degrees, or `"none"`: hollow, kept only
    with an outline), their outline `tln`, `tlw`, and effects on the words `tfx` (a shadow, a glow, a reflection, one of each).
  - **One rule each in `canvas/`, naming no slide or theme**: `wordCss(f, col, k)` (how words look on the page: read by the renderer's
    text and by present/'s `shapeWords`), `TEXT_STYLES` and `textStyle(name, look, faces)` (Title, Heading, Subheading, Body, Quote,
    Caption, Label from the theme's sizes, faces and colours), `WORD_STYLES` and `wordStyle(name)` (ten decorative styles in the theme's
    colours), `styled` (a style laid on a format, clearing only the keys its kind names: `TS_KEYS`, `WS_KEYS`). **A new style is a line
    there; a new word look a branch of `wordCss` and of the file writer, never code in a screen.**
  - **In a presentation file** (`body`, `rPr` in `deckfile.js`): each run's outline, fill (a gradient or none) and effect list in the file
    format's order; the text body's `numCol`, `spcCol` and `vert="wordArtVert"`.
  - **On the editing screen** (`tboxSec`, `stylesSec`, `lettersSec`, `styleSet`, `insNow`, `scBase` in `editor/`): a text's and a
    shape's cards **Styles** (the two galleries as tiles drawn as they dress the words, one click on everything chosen), **Text box** ("Text
    in the shape" on a shape: Vertical, Left, right and Top, bottom insets in the rulers' unit, Wrap text in the box, the three fits,
    Direction with Stacked, Columns, Between columns) and **Letters** (Solid, Gradient, Hollow; Outline the letters with its colour and
    width; Shadow, Glow, Reflection on the words); Size and position has **Scale** in per cent (counted from the size when chosen, afresh
    after any other sizing), "Keep its shape" its lock. A slide made from a slide file (R7's `design`) keeps each text's own insets and wrap.
  - Its words speak French and Spanish (`WORDS`). Walkthrough block "Text options and word styles (round step R13"; fixtures `r13` in
    `tools/check-canvas.mjs` (also in the corpus the store is held to) and the text options deck of `tools/check-deckfile.mjs` (2i). **Known
    limits**: a reflection on the words reflects their box with its fill on the page; a text style names its face; the scale counts from the
    size when chosen; the words' shadow and glow have no colour row of their own; a table's cells and a slide's title and subtitle have no
    Styles or Letters card; LibreOffice draws neither a gradient in letters, an outline of letters, columns nor stacked letters.
- **Merge shapes** (round step R14; the owner's observation 52; decisions 867 to 879).
  - **One central rule, `PORTAL.canvas.merge({ op, things, grid?, least? })`**, with `outline(desc)` beside it (`templates/canvas/`,
    after `adjust`, between the app's marks; plain points in, pieces out; it names no slide, theme or kind of thing and uses no
    library: `tests/test_canvas.py`). `outline` reads a form's paths as `geom` writes them (lines, curves, arcs, closed runs) where
    its box puts them (flipped, then turned), its curves cut into chords within a thousandth of an inch. `merge` puts every point on
    a grid of a ten-thousandth of an inch, cuts every edge where another meets it and keeps each cut edge where exactly one of its
    sides is inside, counted in whole numbers: `join` (in any), `combine` (in an odd number), `overlap` (in all), `cut` (in the first
    and in no later one), `split` (a piece for every region the outlines part, each connected piece by itself). **A new way of merging
    is a branch of `keeps` there, never code in a screen.**
  - **The result is a free form**: a shape with `p: "free"` and `fp` (up to 256 closed runs of whole numbers, x then y, 0 to 100000
    across its box, 4000 points in all; a run inside another is a hole, by the even-odd rule; `freeOf` in `canvas/` and its strict
    copy `cvFree` in `functions/api/store.js`: change the two together; `docs/canvas-contract.md`, "Free forms"). `geom("free", w, h,
    { fp })` draws it as one path; it is a shape like any other (fill, border, effects, words, joined lines at its four sides,
    merged again); Change shape gives it a form of the gallery and drops its outline.
  - **On the editing screen** (`templates/editor/`, the block "merge shapes": `MERGE`, `mergeable`, `mergeCan`, `outlineOf`,
    `mergeArt`, `mergeDo`, `mergeGal`): with two or more things chosen the Arrange card has **Merge shapes**, five tiles each drawn
    as what it does (by the rule itself) with its word (`#ed-ar-merge-join`, `-combine`, `-split`, `-overlap`, `-cut`), and the
    right-click menu has "Merge shapes", which opens the five as drawings (`[data-do="mg-join"]`…). They are greyed unless everything
    chosen is a shape that is no line and no part of the theme. The result wears **the first chosen shape's look and words** (Split:
    every piece the look, the first piece the words), stands where the first stood among the things, is chosen, and is one step of
    Undo; lines joined to what was merged are free, and what a click acted on them is gone (`rejoinAll`, `onTidy` in `edit()`).
    Nothing left (two shapes apart, their overlap): said, nothing changes.
  - **In a presentation file** a free form is one custom geometry (`objects` in `deckfile.js`): one path of 100000 by 100000, each run a
    closed sub-path, so a hole stays open; a line joined to it finds four sites.
  - Its words speak French and Spanish (`WORDS`; the tile "Join" is kept apart from a line's Join by a word joiner). Walkthrough
    block "Merge shapes (round step R14"; fixtures `r14` in `tools/check-canvas.mjs` (also in the corpus the store is held to) and the
    merged shapes deck of `tools/check-deckfile.mjs` (2j, rendered by LibreOffice). **Known limits**: a curve of a merged form is many
    short straight parts, in the file too (R15's edit points will meet them as points); a group's members are merged as loose
    shapes; a shape's words, picture fill offsets and a 3-D turn are not part of its outline; Split keeps 24 pieces at most and a merge takes 30 shapes; thirty large curved
    shapes take a few seconds; texts, pictures and icons are not merged.
- **Edit points, freeform and scribble** (round step R15; the owner's observation 50; decisions 880 to 890).
  - **What is kept is values**: a free form (`p: "free"`, R14's `fp`) may keep `fq` beside it, one entry a run: `0` (closed, straight
    sides), `[1]` (open, straight) or `[open, then per point its kind (0 corner, 1 smooth, 2 straight) and its in and out handles]`, whole
    numbers across the box from -1000000 to 1100000 (`freeBoth` in `canvas/`, its strict copy `cvFree` in `functions/api/store.js`:
    change the two together; `docs/canvas-contract.md`, "Free forms"). An open run is a line, never filled.
  - **One rule on points, `PORTAL.canvas.points({ op })`** (`read` a form, any preset as its outline with its arcs as curves, flipped as
    drawn; `write` back as a free form whose box is round its curves and stays where it stood when turned; `local`, `near`, `insert`,
    `remove`, `move`, `kind`, `segment`) and **`smooth({ pts, tol?, reach? })`** (a line drawn by hand as a few smooth curves), between the
    app's marks, plain values, naming no slide or theme (`tests/test_canvas.py`). **A new edit of points is an op there, never code in a
    screen.**
  - **On the editing screen** (`templates/editor/`, the block "edit points"; its look `.ed-pt`, `.ed-cph`, `.ed-ptl`, `.ed-ffg` in
    `shell.css`): **Edit points** in the right-click menu of one shape and the Fill card's "Points" row (`#ed-o-pts`) makes a form of the
    gallery its free form (one Undo) and shows its points (size handles put away; `E.pts`); a point or a handle dragged, a click on the
    outline adds a point, Delete removes the chosen one, the arrows move it, right-click a point (Corner, Smooth, Straight point, Delete
    point) or a side (Add point, Straight or Curved segment); Escape or a press beside ends; each gesture one step of Undo. **Freeform**
    and **Scribble** stand in "Every shape" > Lines and arrows (`sh-freeform`, `sh-scribble`; `E.ffd`, `E.scrib`; `E.ff` and `E.fd` are the cover
    file's cache, never reuse it): a freeform click by click (a drag at a click a curve; a double click or Enter ends it open; a click on
    its first point closes it, filled), a scribble drawn while held and smoothed. Not on a file's own shape (`sp`) or a theme's part.
  - **In a presentation file** a curved side is `a:cubicBezTo`, an open run an `a:path` of its own with `fill="none"` (`freePaths` in
    `deckfile.js`). Its words speak French and Spanish. Walkthrough block "Edit points, freeform and scribble (round step R15"; fixtures `r15`
    in `tools/check-canvas.mjs` (also the store's corpus) and deck 2k of `tools/check-deckfile.mjs`. **Known limits**: a merged curve's many
    short parts stay many points; a point's handles show for the chosen point and its neighbours only; not walked with a finger.
- **The list of everything on a page, and icons and shapes of one's own** (round step R16; the owner's observations 52 and 55;
  decisions 891 to 901).
  - **The list** (`templates/editor/`, the block "the list of everything on the page": `layUnits`, `paintLayers`, `layHide`, `layPick`,
    `layOrder`, `layName0`, `layKey`; its look the block "round step R16" at the end of `shell.css`): the top line's button beside Copy
    the look (`#ed-layers-b`; on a phone the panel's head's, `#ed-hlay`) opens a floating panel at the room's top left (`#ed-lay`, its rows `#ed-lay-list`), on a theme's pages, a
    slide and a presentation's own cover and closing alike: every thing of the page **top first**, its icon and
    name (its own name, a text's first words, else its kind), **a group as one row with its members under it**, on a slide the theme's
    parts under the slide's own (never moved). A click chooses (Ctrl or Shift adds); **the eye hides or shows** (the thing's own `hide`:
    left out where the page is read, presented and written to a file; a theme's part hidden on a slide is kept as this slide's whole copy
    of it with `hide`, and such a slide brings its own frame: `ownOf`, `framed`); a hidden thing is not chosen; the main area and a page's
    block have no eye; **a drag by a row (or Alt and an arrow) puts it elsewhere**, a member only within its group (a group made one run in
    the order); **a double click (or F2) renames** (`nm`, one line of 60 letters, in both cleaners: `canvas/` and its strict copy in
    `functions/api/store.js`; written as the shape's name in a presentation file); each change one step of Undo. "Show all" at its foot.
  - **One rule reads a drawing of one's own, `PORTAL.canvas.svgOf({ text, as: "shape" | "icon" })`** (`canvas/`, between the app's
    marks; plain values out, naming no slide or theme): only an SVG's outlines (path, rect, circle, ellipse, line, polyline, polygon, in
    any group, with every transform; defs, clip paths, masks, styles, scripts, text and pictures passed over), as a free form
    (`{ fp, fq?, r }`: R14's and R15's values and its proportions) or as an icon's outlines (`{ s: [[0 | 1, "M…"]] }`: drawn by their line
    or filled, whole numbers on 2400 across the icon's 24), else `{ why }` in words. **A new kind of element a drawing may hold is a branch
    there, never code in a screen.**
  - **Icons of one's own** (`templates/icons.js`, "icons of one's own"; `PORTAL.icons.mine`): **Add icon** beside the picker's search
    (`#icp-add`, `#icp-file`; a file dropped on the grid too) takes an SVG (drawn by the picker's own rule: a line drawing takes the weight
    and the colour, a filled one the colour) or a PNG, JPEG or WebP (a fixed picture of its own colours); they lead the grid under
    **Yours** (`#icp-gh-yours`, `.icp-y`), are found by their names, renamed and removed beside the one chosen (`#icp-oname`, `#icp-odel`).
    Kept in this browser as values (`portal.icons-own`, sixty at most, named `u-…`; Back up and the workspace carry it); an object names
    one by `ic` like any icon, and a downloaded file carries the ones it uses. In a presentation file an icon of lines and filled marks is
    one freeform (`drawn` in `icons.js`; a PNG icon is left out and said).
  - **Shapes of one's own** (`editor/`, "shapes of one's own"): **Add shape…** in the Shape gallery (`#ed-shape-add`, `#ed-shape-file`)
    takes an SVG into **Your shapes** (`#ed-gh-yours`, a cross removes one's own) as a free form at its own proportions, which does all a
    shape does (fill, border, effects, words, joins, merging, edit points; an editable shape in a presentation file); a PNG is placed as a
    picture and not kept. Kept in this browser (`portal.shapes-own`, forty at most).
  - **Built in from Git**: files in `assets/icons/yours/` (SVG or PNG) and `assets/shapes/` (SVG) are put in by the build as they are
    (`engine/build/yours.py`, block `yo-data`, names from the file names, `y-…`) and read in the page by the same rule; `tests/test_yours.py`
    holds the build to them. Empty, each with a README. The block is emptied in a downloaded file.
  - Its words speak French and Spanish (`WORDS`). Walkthrough block "The list of everything, and your own icons and shapes (round step
    R16"; fixtures `r16` in `tools/check-canvas.mjs` (also the store's corpus) and deck 2l of `tools/check-deckfile.mjs`. **Known limits**:
    a hidden thing is not chosen from the list (show it first); a shape of one's own is named after its file and not renamed in the
    gallery; an icon or a shape of one's own lives in the browser that added it (another browser draws a slide's own icon only from a
    downloaded file or a backup); a PNG icon is left out of a presentation file; an SVG's strokes become outlines of a shape, filled.
- **The rulers, and lengths in a unit** (plan step S15b; the owner's item dd of observation 6: "Can the rulers be smaller boxed, and
  should I have the option to switch off the ruler, change ruler sizes on the blank white page?"; chosen: a slim band, the corner's menu
  and the top bar, "sizes" as units; decisions 638 to 649). On both modes of the editing screen.
  - **The rulers are slim bands** (`rulers()` in `templates/editor/`; `.ed-rx`, `.ed-ry` in the block "the editing screen" of
    `shell.css`): 16 px thick (12 until step HT3 made the figures 12.5 px, the house theme's smallest size; the corner 22 px), the panel's
    colour, a hairline edge, the theme's small corner, 4 px from the slide; a figure each inch, centimetre or 72 points in the house
    theme's smallest size, measured in its own font, its digits in the band's middle, after its tick, before it where it would pass the band's
    end, left out where it would touch the one before: **never cut**; the upright ruler's figures turn a quarter, reading upward, where
    the widest is wider than the band; ticks each tenth of an inch, millimetre or 6 points, evenly fewer where they would stand closer
    than 4 px, none where a figure stands; the chosen thing's span and edges lit. A figure's ink is measured whole by the walkthrough.
  - **The corner where they meet is a button** (`#ed-rcorner`, `.ed-rc`; its face the unit's short name, drawn as the figures are, so
    Settings' text size never cuts it; with the rulers off, the rulers' icon): a click or Enter opens the app's own small menu
    (`rulersMenu`, `.ed-rmenu`, through `galAt`): **Rulers** (a switch, `#ed-rsw`, at one with the top line's `#ed-rulers` both ways:
    `rulersSet`) and **Units** (Inches, Centimetres, Points, `#ed-unit-in|cm|pt`, the chosen one lit; `unitSet`). **The corner stays
    with the rulers off**, so they are put back from the page, also on a phone, whose top line has no Rulers icon; the slide keeps its
    room for the corner, so it never moves when the rulers are switched. Its keys are its own (`.ed-rc` is in `onKey`'s list of controls).
  - **What is kept stays in inches** (the canvas model, `docs/canvas-contract.md` and the store are unchanged); the unit is this
    device's, one for a theme's pages and a slide's (`portal.editor`: `units`, inches until changed; the rulers' on or off is one for both
    modes too, the grid each mode's own). **One central rule says lengths in a unit**: `PORTAL.canvas.unit(name)` (how many to the inch,
    decimals, a field's step, the snap, the grid, the ruler's figure, middle mark and tick), `inUnit(v, name, typed)` (the simplest figure,
    to as few decimals as it takes, that is kept as the same length; a figure typed is said again while it is kept as that length) and
    `ofUnit(f, name)`, between the app's marks of `canvas/`, naming nothing of what is measured (`tests/test_canvas.py`). **The panel
    knows no unit**: a "num" or "pair" row may carry `as: { show(kept, typed), keep(figure) }` (`templates/panel.js`), and the editing
    screen's `lenRows` hands it to every row written in inches (`unit: "in"`: Size and position, a table's Column width and Row height),
    with the unit's own limits, step (a tenth of an inch, a millimetre, a point; Shift ten) and decimals; in inches the rows are as they
    were. Also in the unit: a section's summary, the measure beside the pointer (`in2`, `un()`), a thing's name for a screen reader, a
    file's slide size, the grid, the snap of a drag and of a click's place (`snapIn`: a tenth of an inch, two millimetres, 6 points; Alt a
    hundredth of an inch, free) and the arrows on the slide. The guides' and dots' reach stays six pixels on screen; padding, corners and
    gaps stay pixels. **A new field written in inches says `unit: "in"`** and gets all of this; a new measure said by a script goes
    through `in2` and `un()`, never `+ " in"`.
  - Its six words speak French and Spanish (`WORDS`). Walkthrough block "The rulers"; fixtures in `tools/check-canvas.mjs`. **Known
    limits**: a length is kept to a hundredth of an inch, so a figure typed in centimetres or points is kept as the nearest hundredth
    (said back as typed while it is kept as that length; reached another way, said as the simplest figure).

## Logos on a slide and live objects (step N13)

- **Logos on a slide and live objects (step N13)** (the owner's observation 83, 12 December 2026: "This was working well before. What
  happened to the ability to upload a logo? ... Theme is where the user can default. That gets copied to the presentation. It is
  shown in the presentation in the edit mode, but during modifying a slide or a presentation, the user can overrule the theme's
  default. He can delete it, he can add a new one, and he can change the logo for a slide"; "What is not allowed here is uploading
  any HTML which has no context, but a user can upload HTML design, HTML animation, or HTML object, but not an HTML entire website
  page"; decisions 1130 to 1141). **A logo box on a slide keeps a file of its own** as `src`, inside the slide as a slide's
  picture is (a PNG, JPEG, WebP or GIF as a data address of at most 700,000 characters; since step TH-E an animated drawing too, as the
  logo's one rule writes it: below, "A logo that moves"): on a logo box of the slide's own (the kind
  `logo` stands on a slide since this step) and on the theme's box as the slide has it (`own`); **never on a theme's canvas**, so
  the store's strict copy of the theme's rule did not change. The renderer and the presentation writer read the slide's own file
  first, then the theme's by its place. **A live object is the kind `html`**, on slides alone (a theme's canvas holds none): its
  place, its file's text kept as text (`src`, 700,000 characters), its file's name (`nm`) and when it plays (`play`); nothing else.
  **One fixed rule says a self-contained design from a page of a website**, `PORTAL.canvas.htmlRule(text)` -> `{ ok, why }`, in
  values and naming no site (the owner: "anything loaded from the internet (scripts, styles, pictures, fonts of other sites), links
  to other pages, a site menu, forms, or more than one screen of content"); the cleaner keeps a live object only while the rule
  lets its text through. A new reason to refuse is a code there, with its words in the editing screen (`htmlWhy`), never code in a
  screen. **An uploaded file's text is untrusted**: it is only ever shown in the locked frame (`htmlFrame`: an `iframe` with
  `sandbox="allow-scripts"` and nothing else, its text after the first line of `htmlDoc`, which lets nothing load, send or post) or
  as its still picture (`htmlStill`: its markup and styles inside an SVG picture, no script); never `allow-same-origin`, never
  injected into the page, never given the pointer or the keyboard. The contract: `docs/canvas-contract.md`, "Logos on a slide and
  live objects (step N13)". Fixtures in `tools/check-canvas.mjs` and `tools/check-deckfile.mjs`.
- **A new chart from any source (step N14)** (the owner's observation 86, 12 December 2026: "When I selected 'Add a Chart New' and
  then when I go inside, how did the system choose 'Chargeback'? There could be many available dashboards... The objective of adding a
  new dashboard is giving the user flexibility to add anything and everything from the available options or create it on the slide
  itself"; chosen: "None until you pick", "One source, switchable", "Keep it under Bring figures"): **Add a chart opens with no source
  chosen for the user**: no chip is lit, "A new chart" stands first (and alone until a source is picked), the other cards of a source
  show once that source is picked; a chart whose figures are chosen anew (its panel's "Figures from") opens on its own source, lit.
  **"A new chart" is one builder, `PORTAL.farNew(mount, done, o)`** (`views/lib/widgets/`), whose first question is **"Figures
  from"**: every source of `PORTAL.farPages()` (every dashboard and block, the reader's data sets), then what the asker adds (on a
  slide: Type or paste the figures), empty until chosen. A source chosen opens that source's own Add window (the engine's `ask`, with
  `o.from` and `o.seed`) with "Figures from" first; **switched there, what is described so far goes to the new source's engine
  (`carry(def, names)`), which keeps the form, the title and the look and drops, and names, the measures, dimensions and filters it does
  not have**; up to five dimensions of that source, as in the engine's Add window. What a source can show is its engine's to say: the
  builder asks the engine of the source chosen, never a list of its own; a new thing a description may name is dropped by a rule of
  `carryDef`, never code in a screen. Typing or pasting figures stays behind the dashed "Bring figures" chip (and is the builder's last
  source where figures of one's own can be kept); figures brought by a file or typed open the same builder on their data set. Any place
  that adds a chart (a slide today; a dashboard's Add later, plan section 16's U5) asks `PORTAL.farNew`; never a builder of its own.
- **A table's filters (step N15a)** (the owner's observation 84, 12 December 2026: "Can you also give an option to add filters? If a
  filter is added, the values beneath are part of that filter. Also, an option to clear filters or remove filters from the top line,
  the same as [a spreadsheet]. Don't use the word [spreadsheet program] in the code"; chosen: "a filter button on each heading (the
  column's values with ticks and a search; by condition for figures: greater than, between, top 10; a filtered heading marked); 'Clear
  this filter', and on the table 'Clear all filters' and 'Remove the filter row'; a reader or the audience filters live while a slide is
  read or presented (back to the slide's own state once left); a presentation file and the PDF hold the rows the filter shows"): **what
  is kept is values** on the table, `fr` (the filter row, only with the header row) and `fl` (one filter a column: the values ticked,
  or a condition on its figures), cleaned by the table's own rule (`table`, `flOf`). **One rule says which rows show,
  `PORTAL.canvas.tshow(table, fl?)`**, beside `tsay` and `order`, naming no slide or theme; `tview` is the table as it shows and `tvals`
  a column's values for its menu; the renderer, the presentation writer and the editing screen read them, as they read `tlook`. The
  header row and the total row are never filtered out; the total adds up the rows shown; where a merged cell reaches across rows no row
  is left out. **A new kind of condition is a kind of `FLS` and a branch of `tshow`, never code in a screen.** The filter menu is one,
  `PORTAL.canvas.tfMenu`, the house's menu rows, never a dropdown: the editing screen and a slide read or presented open the same one.
  On the editing screen the filter row is put on by the panel's card Filters (Add the filter row; while it is on, Clear all filters and
  Remove the filter row), the cells' menu and Ctrl+Shift+L; Alt+Down opens the menu of the column in use; while the filter row is on the
  heading's sort button steps aside and the menu sorts (A → Z, Z → A: Sort keeps working on the rows shown); every change is one step
  of Undo through `tbDo`. Read or presented, a reader, a viewer or the audience filters for the moment (`draw`'s `tf`, held by
  `views/lib/slide.js` for the visit and let go once the slide is left, presented anew or written to a file); nothing kept changes. A
  presentation file, a file of information only and the PDF hold the rows the kept filters show; no filter button is drawn in a file
  or a small drawing. The contract: `docs/canvas-contract.md`, "A table's filters (plan step N15a)". Its fixtures are in
  `tools/check-canvas.mjs` and `tools/check-deckfile.mjs` (step N15a).
- **A table's formats (step N15b)** (the owner's observation 84, 12 December 2026: "Maybe more format options on the data"; chosen:
  "dates and times (12 Dec 2026, 12/12/2026, Dec 2026, Q4 2026; sorted as dates); short figures (1.2K, 3.4M, 1.1bn), negatives red, in
  brackets or with a minus, a currency per column; rules and icons (a colour when a value is above, below or between figures or its
  text holds words; arrows or dots by value; top or bottom N; duplicates marked); bars and trends in a cell (a small line or bar from
  the row's figures)"; "Don't use the word [spreadsheet program] in the code"). What is kept is values, a cell's words as typed: `nf`
  may be `short` or `date` (its way `p`), and a figure's format may say `ng` (a minus, red, brackets, red brackets) and `cur` (a
  currency of the column's own, three letters, its sign by `PORTAL.sign`); `cv` may hold the new rules `hi` (above, below, between,
  words held), `icons` (arrows or dots), `top` (top or bottom N), `dup`, `spark` (a small line or bars of the row's figures, from the
  column `f`, else the columns of figures before it), one rule a column. One rule each in `canvas/`: `tdate` and `tdfmt` (a date
  read as the day's number, written as its way), `tfmt` and `tsay` (`date`, `red`), `order` (a date by its day), `tlook` (`lit`, `icon`,
  `spark`), `sparkCols`. **A new format is a kind of `nf` and a branch of `tfmt`; a new rule or icon a kind of `cv` read by `tlook`;
  never code in a screen or in the writer.** A format never rewrites a cell's words; a filter and a sort read the words as kept. The
  Table panel's Figures card holds every row of it: Format (as tiles: As typed, Number, Currency, Per cent, Short, Date), Date as,
  Decimals, Below zero, Its currency, Colour by value (None, Colour scale, Data bars, A colour by a rule, Arrows or dots by value, Top or
  bottom, Duplicates, A small line or bars in the cell) and the rule's own rows (Rule, Figure, And, Words, Shown as, Which, How many,
  From column, Its colour); each row shows only where it applies; every change is one step of Undo. Red and the arrows' colours are the
  app face's own `bad`, `warn` and `ok`, carried in the palette. The contract: `docs/canvas-contract.md`, "A table's formats (plan step
  N15b)". Its fixtures are in `tools/check-canvas.mjs` and `tools/check-deckfile.mjs` (step N15b).
- **A table's formulas (step N15c)** (the owner's observations 84 and 85, 12 December 2026: "formulas (=SUM, AVERAGE, MIN, MAX, COUNT,
  IF, per cent, cell references A1 and B2:B9, worked out live)"; "Is it possible to give a capability where a table with all formulas,
  design, filters, and everything prepared in [a spreadsheet program] is uploaded here... and it works with all the details?"; chosen:
  "The common set": arithmetic and references, SUM, AVERAGE, MIN, MAX, COUNT, COUNTA, IF, AND, OR, ROUND, ABS, SUMIF, COUNTIF,
  AVERAGEIF, IFERROR, VLOOKUP, XLOOKUP, INDEX and MATCH, TEXT, CONCAT, LEFT, RIGHT, MID, LEN, TODAY, DATE; any other keeps the result the
  file saved, marked "from the file"). **What is kept is values**: a cell's formula is its text, `fm` (from its "=" on, one line, a
  thousand letters at the most), beside the words the cell shows, `t` (its result as it was last worked out: a figure plainly, fifteen
  figures at the most; a cell written as a per cent keeps it as one); `ff` 1 says a formula the app does not work out, whose `t` is the
  result a file saved; a cell with a formula has no words with a look of their own. **One rule works a table out**,
  `PORTAL.canvas.tcalc(table)` in `templates/canvas/`, naming no slide or theme, with `tres` (the table with every result as its
  cell's words), `tput` (the results written into the cells' words, in the editing screen at each change) and `formula` (`known`,
  `shift`, `snap`, `follow`, `dated`, `addr`, `at`, `names`). **A formula is data read by fixed rules**: its letters are read into a
  tree by one small reader and the tree is worked out by the lines of one table, `FNS`; nothing of it is ever run as a script (no
  `eval`, no `Function`), and it reaches nothing but the cells of its own table. **A new function is a line of `FNS`, never code in a
  screen.** Columns are lettered and rows numbered as the table stands (the header row is row 1); names in any capitals; values parted
  by a comma or a semicolon; a `$` holds a row or a column. A cell read by a formula is a figure (`tnum`; a per cent typed as its
  hundredth), a day's number in a cell written as a date, else its words; an empty cell is nought or no words; in a range only figures
  count. A cell says what went wrong, as a spreadsheet does: #REF! (a cell that is not there, or another sheet's), #DIV/0!, #NAME? (a
  name outside the set), #VALUE! (words where a figure is needed), #N/A (nothing found), #NUM! (too large to write), #CYCLE! (it points
  back at itself), #ERROR! (it cannot be read). **Every reader reads the results**: `tsay`, `tlook`, `tshow`, `tview`, `tvals` and the
  presentation writer start from `tres`, worked out on the whole table before any row is left out, so a result is written by its cell's
  format (step N15b), filtered and sorted (step N15a), added up by the total row and coloured by value; a range counts the rows a
  filter leaves out; the total row (step S13c) stays as it is. **A reference follows its cell**: every table step of the editing
  screen (`tbDo`) asks `formula.follow` with the cells as they stood: a row or a column put in is taken into the ranges it lies in,
  one taken out shrinks a range and leaves #REF! where a cell is gone, one moved takes its references along; after a sort only a
  reference to a cell of the formula's own row goes with its row; the fill handle carries a formula on with `formula.shift`. **On the
  editing screen** a formula is typed in the cell after "=" (the cell typed shows its formula's letters, every other cell its result)
  or in the formula bar, the Table panel's card Formula (the address of the cell in use, one field, one line of words where the cell
  needs them); a formula that answers a day gives its cell the date format where it has none. **A formula kept "from the file"** shows
  the result the file saved, is never worked out, is marked in its cell's corner on the editing screen and said in words under the
  formula bar; typed over, it is the app's to work out. **In a presentation file a formula is written as its result** (that file's
  table has no formulas: only a spreadsheet's has); the file of information only and the PDF show the results. The contract:
  `docs/canvas-contract.md`, "A table's formulas (plan step N15c)". Its fixtures are in `tools/check-canvas.mjs` and
  `tools/check-deckfile.mjs` (step N15c).
- **More functions (step DA4b of `docs/plan-data.md`, decision 9156)**: thirty more lines of `FNS` (`MORE` in `templates/formula.js`:
  ROUNDUP, ROUNDDOWN, INT, MOD, POWER, SQRT, MEDIAN, PRODUCT, COUNTBLANK, NOT, IFS, ISBLANK, ISNUMBER, ISTEXT, TRIM, UPPER, LOWER,
  PROPER, SUBSTITUTE, FIND, VALUE, TEXTJOIN, YEAR, MONTH, DAY, WEEKDAY, DAYS, DATEDIF, EDATE, EOMONTH), worked out on a slide's and a
  dashboard's table at once; `formula.names` stays N15c's list and `PORTAL.formula.all` names every one; a presentation file writes
  a cell's result (the writer reads `tres`), so no new function changes a file. The card that builds a formula from picks is on the
  handmade sheet first (`docs/reference/data-page.md`, "Formulas by clicking"); on a slide's table it is the slides round's.
- **A formula built by clicks on a table (step FC1, decisions 5430 to 5439)** (the owner's A7 of the data build, 20 December 2026:
  "avoid the user typing ... select, click"; 22 December 2026: "Data Factory now, slides later"; the core engine's rule, observations
  249 and 274: one way per capability, built once for every surface). The card that builds a formula from picks is ONE card, in one
  file: `templates/fcard.js`, `PORTAL.fcard(host)`, the Data Factory's `fcSec` and its state moved there as they stood. The handmade
  sheet is its first host; a table chosen on a slide, and a dashboard's own table in hand (typed on the slide's own stage, so by the
  same code), is its second (`tbFc` in `templates/editor/tabletools.js`). **What a person sees**: under the card Formula (the typed
  field of step N15c) a card "Build a formula" asks "What should this cell show?" and offers the same cards in plain words in five
  groups; a card picked asks its parts one at a time; a part of cells waits for a click or a drag in the table (its button reads
  "Click or drag in the table…"); the cells under the drag wear a dashed edge, and the cell in use stays where it is, with nothing
  typed in the cell pressed; answered, the cells the formula names are lit on the table in the sheet's four colours, the card says the
  formula in plain words ("Adds up B2 to B4"), its cells with their first values and the result before it is put; "Put it in the
  cell" writes it, one step of Undo (the slide's, or the dashboard's one Undo for a tile's table); a cell that holds a formula a card
  writes opens the card filled in, and a part picked again changes the formula at once; any other formula is said to be typed by
  hand, changed in the card Formula; Every function lists the engine's names, and one clicked begins in the card Formula's field.
  **A host is five things** and nothing else of a place is known to the card: `cur()` the cell in hand and what is typed in it;
  `ask(fn | null)` the next click or drag in the table answers `fn` with its box and the cell in hand stays; `shows(r, c)` what a
  cell shows, with `would(text)` what the cell in hand would show were the formula in it; `put(text)` the one act that puts a
  formula (on a table `tbFmSet`, through `tbDo`); `paint(refs)` a repaint. A place also names its ids' and keys' beginnings (`id`,
  `key`), the card's id and name there (`sec`, `title`), the word its sentences use (`on`: "sheet" or "table"), `follows` (the
  place does not say when its cell in hand changes: the card reads the cell afresh as it is painted, when the cell or its words are
  no longer those it read) and `type(text)` (a formula begun in the place's own formula field). **A click that answers `ask`
  (`templates/editor/gestures.js`, `cellsStart`)**: while `E.tbAsk` stands, a press on a cell of the table chosen is the gesture
  `ask`: `E.tb` is not touched, no words are typed, nothing takes the focus; a drag widens the box (`E.tbAskBox`, drawn `ed-task`);
  let go, the box answers `fn`. It ends when the card stops waiting or no table is chosen (`tbLay`). **Lit cells**: `tbLay` asks the
  card for `refs()` first and draws `i.ed-tlit.r0` to `.r3` over the cells named, only where `coreOn("fcard")`. **Its place and its
  switch**: the id `tfc` of the one card table's row `table`, right after `tfm` (`templates/views/lib/widgets/cards.js`), made by the
  one pane builder from `tbSecs` (the owner, 22 December 2026: "Own card: Build a formula"); `CARD.tfc` names the core engine's row
  `fcard` ("Build a formula": a working switch on Slides, on Dashboards and on Data Factory, each on at first; the owner: "Yes, a
  switch there too"; decisions 5437 to 5439). Switched off, the card and the lit cells go and what was made stays: the formula in its
  cell, worked out, typed in the card Formula. **One rule of a formula**: the card reads and writes none; `PORTAL.formula` (`cards`, `parts`, `write`, `told`, `refs`,
  `why`, `about`, `all`) does, and `templates/formula.js` was not changed. What is typed stands in a cell by one function, `tbFmIn`
  (the result before it is put and the put itself), so a formula that answers a day shows a day in both. **Checks**: the walk's block
  "FC1" on the test page and the app's own (`tools/walk-app.json`), `tools/check-cards.mjs` (the row `table`, `CARD`), the data
  build's blocks "Formulas by clicking" and "DA4b2" unchanged. **Limits**: on a phone the pane stands under the table, so a part is
  picked by a tap on a cell or typed; a merged cell is named by its first cell; a card reads only the formulas it writes, as on the
  sheet.
- **The formula rules stand in one file (step DA4a1 of `docs/plan-data.md`, decisions 9128 and 9129)** (the owner, 20 December 2026:
  "Let's use a single engine. If there is more to be added, let's upgrade the existing table engine"; 21 December 2026, asked whether
  the data build may move the formula rules out of `templates/canvas/tables.js`: "Allow this one move"). The rules of step N15c above,
  from "a table's formulas" to the end of `formula`, stand word for word in `templates/formula.js` (`PORTAL.formula`), read by
  slides, dashboards and the Data Factory alike. The file is the canvas's first part (`templates/canvas/parts.txt` names
  `../formula.js` first; `tests/test_parts.py` knows this one part beside the folder), so the app, a downloaded file and every check
  that reads the canvas have it before the canvas. `tables.js` keeps its names (`tcalc`, `tres`, `tput`, `formula`, `colNo`,
  `colAZ`, `refSay`, `fmLex`, `numSay`, `fmSay`, `fmShift`, `fmKnown`) as thin calls of `PORTAL.formula`, so nothing else of the
  canvas, the editing screen or a presentation changed; it hands in, once, how it reads a figure and a date and the canvas's limits
  (`PORTAL.formula.reads`: `LIMITS`, `MON`, `DAY0`, `RUNS_ON`, `tnum`, `tdate`, `tdOf`, `dayNo`, `roundUp`, `apartBy3`, asked when a
  rule is first used, since `RUNS_ON` is set later in the canvas), never a second reader of a figure or a date. A new function is
  still a line of `FNS`, now in `templates/formula.js`; `tests/test_cells.py` fails if a formula rule stands in `tables.js` again
  or a second formula engine appears.
- **The table's other pure rules stand in the one rules file (step TE1a of the one table engine, `docs/briefs/TE.md`; decisions
  9270 to 9277)** (the owner, 23 December 2026: "I do not want to see two engines: one table engine. In other words, one
  [spreadsheet] capability used everywhere. Whenever a user draws a table, be it in a dashboard, be it in a presentation, be it in
  a data source, or be it in future capabilities, it has to be one engine." And: "the current table already has table formatting
  and table coloring, so don't delete the existing."; section 17's coordinator, whose files these are, agreed the move on 23
  December: "YES ... word for word NOW, before EN5 and EN7"). The rules of steps S13a to S13c, N15a, N15b and N15d named above
  (the styles and switches `TMIN`, `TPAD`, `HAIR`, `FIRM`, `RULE`, `TSTYLES`, `TSTYLE`, `TPARTS`; the cell `CELL_F`, `SIDES`,
  `edgeOf`, `cellOf`; number formats `NFS`, `NF_P`, `NF_NG`, `nfOf`, `moneySigns`, `tnum`, `roundUp`, `apartBy3`, `curSign`, `tfmt`;
  dates `MON`, `DAY0`, `monthOf`, `dayNo`, `tdate`, `tdfmt`, `tdOf`; colour by value's values `CVS`, `CV_OP`, `cvOf`; merges
  `tcover`, `thid`; the cleaner `table(o)`; filters `FLS`, `flOf`; tools `dvOf`, `tbody`, `ttick`; what a cell says `tsay`; and
  from `tabletools.js` `tshow`, `tview`, `tvals`, `tgroups`, `tkeep`, `tfind`, `trepl`) stand word for word in
  `templates/cells.js`, in a scope of their own (`tableRules`), answered as `PORTAL.cells.rules`. The file is the canvas's second
  part (`templates/canvas/parts.txt`: `../cells.js` right after `../formula.js`), so the app, a downloaded file and every check
  that reads the canvas have it. `tables.js` and `tabletools.js` keep every name by reading it there (`var tnum = TRULES.tnum`; `TRULES` is
  `PORTAL.cells.rules`), a function and a value alike, never a second definition, so nothing else of the canvas, the editing screen, a presentation or a view
  changed; the canvas hands in, once, what the rules ask of it (`TRULES.reads`: `LIMITS`, `CELLS`, `RUNS_ON`, `isObj`, `num`,
  `whole`, `words`, `colour`, `fmt`, `runs`, `orderOf`, `tres`, asked when a rule is first used), never a second copy of a helper.
  Left in the canvas: `tcols` (a slide's inches), `tfigs` and `LFORMS`, the file writers, the workbook reader, `tlink`, `tfMenu`,
  and `tlook` with `sparkCols` (`slides.js`). A table's rule is changed in `templates/cells.js`; `tests/test_cells.py` fails if
  one stands in the canvas again or a second copy appears in another script. In full: `docs/reference/data.md`.
- **A table's tools (step N15d)** (the owner's observation 84, 12 December 2026: "freeze the heading row or the first column, hide and
  show rows and columns, group rows by a column with subtotals that open and shut; lists and ticks in cells (a cell that offers a list of
  allowed values, or a tick), find and replace; download the table as a spreadsheet or CSV, and link it to one of the user's data
  sources so it refreshes with a newer file"; "Don't use the word [spreadsheet program] in the code"). **What is kept is values** on the
  table, cleaned by its rule: `fzr` 1 (the heading row frozen; with the header row) and `fzc` 1 (the first column); `hr` and `hc` the
  places of the rows and columns hidden (a row between the header and the total row; never every column); `gb` `{ c, shut? }` (rows
  grouped by a column, the groups shut by their words); `dv` one rule a column, a list of values (thirty at the most) or a tick; `ln`
  `{ s, h?, c? }` (a data set's own id, a short mark of what the table last took from it and, since step OE1, which column's key had which name then: `docs/reference/data-look.md`). **One rule each in `templates/canvas/`,
  naming no slide or theme**, beside `tshow`, `tsay`, `tcalc`: `thid` (the rows and columns hidden as they act: none across a merged
  cell), `tgroups` (each run of rows that say the same words in the column is a group with a row of subtotals over it, the total of its
  rows that show in every column of figures), `ttick` (TRUE, yes, x, a tick, 1, in any capitals and the three languages), `tfind` and
  `trepl` (any capitals, a formula's own letters, words never a pattern), `tcsv` (the table as it shows, every group open) and `tsheet`
  (a workbook of one sheet written in the page with no library: every row in its place, hidden ones hidden, frozen panes, figures with
  their formats, formulas of the set with their results, the total as SUBTOTAL, ticks as TRUE or FALSE, a column's list as the sheet's
  own), `thash` and `tlink` (a heading of the data set's name takes its column, a name the table has not comes in at its right, a
  column of the table's own keeps its cells by place and its formula carried down; the rows are the data set's, the total row stays),
  and `tkeep` (hidden rows and columns, the column grouped by and a column's list follow their rows and columns: every table step of the
  editing screen, `tbDo`, asks it beside `formula.follow`). **The renderer, the writer and the editing screen read them**: `tcols` draws
  a hidden column nought wide, `tshow` leaves hidden rows out, `tview` leaves hidden columns out (`oc`) and puts each group's row of
  subtotals in (`sub`; a shut group by that row alone), so **a presentation file, the file of information only and the PDF hold the
  table as it shows** with nothing of their own; a group is opened or shut for the moment while read or presented (`draw`'s `tf`, under
  the table's id with "~g"), as a filter is. **Formulas and filters keep working by fixed rules**: a formula is worked out on the whole
  table (a range counts a hidden row and a row of a shut group, as a spreadsheet's SUM does); a group's row is none of the table's cells;
  a filter's list leaves hidden rows out; the total row adds up the rows that show (a shut group by its row of subtotals). **Frozen on a
  slide**: a slide's table grows to its rows, so where it shows more rows than its frame holds (a filter or a group opened for the
  moment, a newer data set) its frame scrolls with the heading row and the first column staying (`fitScroll`); a spreadsheet freezes its
  panes; a presentation file has no scrolling frame. **A linked table** shows its data set as it is now wherever it is read, presented,
  drawn small or written to a file (a copy), and the editing screen brings the kept table up to it as it opens, one step of Undo. **On
  the editing screen** the Table panel's cards Tools (Freeze, Hide, Show all, Group, In cells, Its values, Find) and Data (Download,
  Data set, Link) are rows of the panel's builder; the layer lays its own buttons over a group's chevron, a tick, a list's chevron and
  a hidden run's mark (`tbDrop`); its rows are measured top and foot (`tbGeo`'s `yb`), so a group's row belongs to none. A new tool on
  a table is a value of its rule and a rule here, never code in a screen or in the writer. The contract: `docs/canvas-contract.md`,
  "A table's tools (plan step N15d)". Its fixtures are in `tools/check-canvas.mjs` and `tools/check-deckfile.mjs` (step N15d).
- **A chart linked to its table, and the same table on a dashboard tile (step N15e)** (the owner's observation 84, 12 December 2026:
  "Can a table data be converted to a chart option be added?"; chosen "Chart beside, kept linked": "the table stays, a chart of its
  figures is placed beside it, a change of a figure changes the chart and a filter on the table filters it; the action also among the
  table's head icons"; and "The same table everywhere: one central table component; a dashboard tile can be this table with the same
  panel and every option above, and its filters may filter the whole dashboard"). **What is kept is values**: a linked chart is a chart
  of a slide's own that names its table on the same slide by its id (`tb`), with its form (`lf`), its title (`lt`) and its colour
  (`c1`), and no page; the table hidden is the thing's own `hide` (the eye of the list of everything), set from the chart's panel ("The
  table · Shown | Hidden"). **One rule of a chart's figures from a table**, `PORTAL.canvas.tfigs`, beside `tview`: the table as it
  shows (its filters, kept or for the moment, its hidden rows and columns, its groups, every formula's result); "Make it a chart"
  (plan step S14) and a linked chart both read it, never a second. **The renderer draws a linked chart** from the drawing's every thing
  (`o.all`: a hidden table too), as shapes, so it is the same on the editing screen, read, presented, drawn small and in every file;
  a filter or a group set for the moment draws the slide's linked charts again; a table removed leaves its chart saying so. **A hidden
  table** is read, presented and written to a file by its chart alone. **A dashboard's table tile** keeps `tb` (cleaned by the canvas's
  table rule) and `fd` (its filters filter the dashboard: a column whose heading names one of the dashboard's groupings sets that
  grouping's filter to the values it keeps); it is drawn by `PORTAL.canvas.tableTile` and changed in the slide's editing screen in tile
  mode, with the same Table panel. A tile of words typed in a grid before keeps them until its panel is first opened, when they become
  its table. A new form of a linked chart is a line of `LFORMS` and a branch of the renderer's `linkedOf`, never code in a screen or in
  the writer. The contract: `docs/canvas-contract.md`, "A chart linked to its table, and the same table on a dashboard tile (plan step
  N15e)". Its fixtures are in `tools/check-canvas.mjs` and `tools/check-deckfile.mjs` (step N15e).
- **A spreadsheet's table brought in whole (step N15f)**. The owner (12 December 2026, observation 85): "Is it possible to give a
  capability where a table with all formulas, design, filters, and everything prepared in [spreadsheet program] is uploaded here and/or
  copied and pasted here, and it works with all the details?"; chosen: formulas worked out live "The common set" (any other keeps the
  result the file saved, marked "from the file"), "Pick sheet and range" (the workbook's sheets drawn small; one picked proposes its
  used table, a range may be dragged; each pick is one table on the slide; a formula that points to another sheet keeps its saved
  result), and for a paste "Say so, offer upload" ("Formulas and filters come with the file: upload it to keep them."). **What is
  kept is nothing new**: the table of steps N15a to N15e with its own values, its name (`nm`) the sheet's; nothing of the file is
  kept. **The reader is the app's own**: the workbook is unzipped in the page (`PORTAL.brand.unzip`) and its parts are text read by
  fixed rules in `PORTAL.canvas.sheet.book(read, names)`: no library, nothing of the file is ever run, a part outside the workbook is
  never followed, and no markup of a file or of the clipboard is ever put into a page. **One rule turns a sheet's range into the
  canvas's table**, `sheet.table(book, sheet, range)`, and the same rule's other door reads cells pasted, `sheet.paste(html)`; both
  end in `gridTable` and are cleaned by the table's rule, naming no slide and no theme. It answers `{ table, said }`: `said` counts
  what came in and how (formulas live, from the file, from another sheet, outside the range; merged cells; filters kept and lost;
  frozen; hidden rows and columns; lists; colour rules kept and lost; the file's charts, pivot tables, macros and links to other
  files; rows and columns left out past sixty by twelve), so a screen says it and decides nothing. A formula is the table's own, worked
  out live, only when `formula.known` says so, every reference of it lies in the range and it is no array formula; any other keeps
  its own letters and the result the file saved (`ff`). A filter is carried whole or not at all (then the file's hidden rows stay
  hidden). Where a cell has an edge of its own every cell says its four edges, so the table shows the file's lines and not a style's.
  `sheet.used` proposes a range, `sheet.peek` says what a part of a sheet shows (to draw it), `sheet.range` and `sheet.say` read and
  write a range's words. A new thing a workbook may bring is a branch of `sheet.table` (and a count of `said`); a new number format a
  branch of `nfCode`; a new look a pasted cell may carry a branch of `sheet.paste`; never code in a screen or in the writer. **On the
  editing screen** it is offered by the Table chip's line (From a spreadsheet…), the slide's panel under Upload a slide file (Bring in
  a table), a workbook dropped on the slide and a paste on the slide; the window is the app's one chooser, its sheets a row of cards
  and the picked sheet's cells a group of the asker's own (`group.body`); placing is one step of Undo through `addAt`. Ctrl+V lets the
  browser's paste come and decides there; the things copied on the screen are pasted as before where no table of a spreadsheet is on
  the clipboard. The contract: `docs/canvas-contract.md`, "A spreadsheet's table brought in whole (plan step N15f)". Its fixtures are
  in `tools/check-canvas.mjs` and `tools/check-deckfile.mjs` (step N15f); the test workbook is made by `tools/make-sheetbook.py`.

## Copy the look and the list of everything on a dashboard (plan step U3)
- What Copy the look takes and gives is one rule of values, `PORTAL.cards.brush` and `give` (the slide's `lookFor` asks it: a title
  keeps no list, a picture and an icon no paragraph; a tile takes it all); the list of everything on a dashboard is the slide's list
  fed by `PORTAL.cards.list`.

## A dashboard lines its tiles up by the one rule (plan step U4)
- **The owner (14 December 2026, observation 91)**: smart guides and same-size snapping on dashboards too. A dashboard's tile is lined
  up by `PORTAL.canvas.snap` on boxes in pixels (`PORTAL.places.box`), six pixels near, the dashboard's sides its frame; the marks
  drawn are the rule's answer on the box where the tile lands. Never a second rule of lining up.

## A chart on a slide carries a dashboard tile's head and three dots (plan step U5)
- **The owner (14 December 2026, observations 90 and 91)**: round step R18's head on a slide's chart is the one head of a chart
  (`PORTAL.chead.head`, drawn by `PORTAL.farNode.head`), the same as on a dashboard's tile; the chart has the same three dots
  (`PORTAL.chead.dots`, `PORTAL.farNode.dots`) before its source arrow: on the editing screen Change this chart (it is chosen, its
  panel), Figures from… (the one chart window, "Another chart in its place"), Open its page, Remove from this slide; read, Open its page
  and Back to the view this slide keeps; presented, Back alone. Its menu stands over the page (never scaled with the slide).
## Steps on a dashboard: the canvas's one step rule (plan step U6)
- **The owner (14 December 2026, observation 94: "I like bringing the steps concept into the dashboard. That way, a user can build a dashboard like a storyline", chosen "Each step lights its tiles"; observations 88 and 90)**: a dashboard's steps work as a slide's: `PORTAL.dsteps.show` asks `PORTAL.canvas.step({ order, things, at, out })` with the
  dashboard's tiles as its things, and a dashboard's strip is cleaned by the slide's strip's own cleaning (`PORTAL.canvas.obj` of a
  `k: "steps"`): its steps with their names and own colours (step N16), `num`, `font`, `pt`, `out` (Play the flow is not kept on a
  dashboard). A step's mark is `PORTAL.canvas.stepMark`. A new way of showing a step is still a rule of `step`, never code in a screen.
## A drawn table and a tile's table, one rule each (plan step U3b)
- **The owner (14 December 2026, observation 110: "Why is insert table different in dashbaord ? We agreed to have the same as the slide with table insert with mouse drag and drop and all of its capabilities on the right panel"; observation 108, "Yes, rules first")**: how many rows and columns a drawn place holds is one rule, `PORTAL.tables.drawn(box, unit, lim)`
  (`views/lib/widgets/tables.js`; a click three by three, at most 60 by 12, saying what was left out), asked by a slide (inches) and a
  dashboard (pixels) alike; a dashboard tile's table typed in place is the canvas's one table (`PORTAL.tables.inPlace`, `kept`, a round
  trip of one value); the scale and the face a tile's table is drawn in are the renderer's (`tileScale`, `tileFace`), asked by `tableTile`
  and by the editing screen; `tools/check-tables.mjs`, `tests/test_tables.py`. Never a second rule of a drawn table or a second table.
## Every table capability of a slide on a dashboard, one engine (plan step U3c)
- **The owner (14 December 2026, observation 112: "I clearly said I need every capability of the table and its related topics that are available in the slide, in the dashboard. Table formulas, anything related to the table that we built in slides, should be available in the dashboard. It should be the same engine, not a separate engine. Confirm that you have not developed a different engine. If it's the same engine, then it should be available here also."; observation 108, "Yes, rules first")**: which actions a table offers is one rule, `PORTAL.tables.actions(place)`
  (`has`, `cards`; `views/lib/widgets/tables.js`): the same list on a slide and on a dashboard tile (Make a linked chart, Make it a chart,
  a spreadsheet's table, Duplicate, Delete) but for what only one place has (a dashboard: its filters filter the dashboard); the editing
  screen asks it and never holds a table capability back with a check of its own. A linked chart is values, one rule for a slide and a
  dashboard: `PORTAL.tables.link`, `linkGet`, `linkPut`, `beside` (where it stands on a slide), `linkTile` (on a dashboard a chart tile of
  its own, `kind: "lchart"`, `lk: { tb, lf, lt, c1 }`, `tb` the table tile's id, beside it), `linkObjs` (what it draws: the canvas's own
  table, hidden, and the canvas's own chart naming it); drawn by `PORTAL.canvas.chartTile` through the renderer's one rule of a chart from
  a table (`linkedOf`, `tfigs`), with the table tile's filters for the moment; `tools/check-tables.mjs`, `tests/test_tables.py`. Never a
  second table, a second chart rule of a table, or a capability of a slide's table missing on a dashboard.
- **The owner (14 December 2026, observation 91: told the differences, the owner ticked every one to become one: "… the same top-bar tools on both"; the top bar: "kept: the pencil, Present, Download, Saved views (with their count), Needs attention, Upload … the same on a dashboard and a slide")** (plan step U9): **a slide's live charts answer the bar's Saved views and Needs attention.** The slide (`views/lib/slide.js`)
  tells the bar what it has (`pt`: views and attention, only while it is read with a live chart) and opens the two windows (`tool`); a
  chart's own view gives its filters by name (`lens.get`, `lens.put`) and its head changed for the moment is `PORTAL.farNode.held`, both
  kept in a saved view by `PORTAL.sviews`; a slide that is presented, written to a file or read in a downloaded file shows neither.

- **The parts of a stacked chart, one rule (plan step U15f; the owner (14 December 2026, observation 136): "When I'm trying to add a table or a chart, I need to click two times on the icon below, check it, and fix it. If you look at the graph, why is there a white line? The graphs are inconsistent in that position, or all lines should look super professional and perfect. Review and fix it. When inserting a table, make sure the table is not inserted very close to the border of the type. If you see it's difficult to click on those options (the three dots), leave enough space on the left, top, bottom, and right so it's user-friendly for working on it.")**: `PORTAL.stack` (`templates/stack.js`): `parts(values)` gives each part's top as a cumulative share of its stack, to a hundredth, the last exactly 100; each part is drawn from the stack's base to its own top, the lower parts in front, so two parts never meet only at an edge and no seam shows at any size; there is no line between parts, anywhere. Asked by the engine's stacked columns, bars and areas (`lib/widgets/forms.js`) and a downloaded file's viewer (`viewer.js`, `viewer-src`); `tools/check-stack.mjs`. A table on a dashboard tile stands with the tile's padding on every side, its icons and three dots in a row of their own inside the padding, never on the tile's corner, edge or handles: `PORTAL.tables.inset` (`{ pad, head, gap, top, side, bottom }`).

- **The motion engine: a driver, a mapping, a follower (plan step L1 of `docs/plan-editor.md`, section 17; decisions 1508 to 1528)**. The owner (13 December 2026, observation 97): "How can we design an ecosystem in this application where, based on a certain prompt or maybe preset rules, all these animations can be included in slides? We had this on the location mix, where the user drags the mouse, and the font and the maps change, but I don't want to restrict it to that particular example"; the principle chosen: "an animation is values, never code: a driver (what makes it move) x a follower (what moves) x a mapping (how one becomes the other)"; kept simple: "Don't make it overly complicated. Don't add more unnecessary screens"; observation 141: what follows first is "The mock's set", the controllers look "As in the mock". **The rules are pure and live in `templates/motion.js` (`PORTAL.motion`)**, a part of its own before the canvas (`shell-motion`), outside the app's marks so a downloaded file plays what the app plays; no page, no screen, no element, no clock: the same values always give the same answer (`tools/check-motion.mjs`, run by `tests/test_motion.py`). **A thing's motion is kept on it as `mo`** (the name `motion` was an icon's already): `{ by, ease?, f }`. `by` is the driver: a controller on the same slide by its id (`{ d: "ctl", id }`), the pointer across the slide or over the thing (`{ d: "ptr", on: "slide" | "thing" }`), or time as the slide comes in, in a loop (there and back) or on a press (`{ d: "time", how: "in" | "loop" | "play", s }`). `f` is the followers, one to a property, at most six: place across and down (`x`, `y`, inches), size (`size`: its width, its height in proportion, about its middle), turn, fade (opacity), colour (one of the theme's by its name or a #RRGGBB), text size (`pt`), a figure that counts (`count`), a live chart's month and lit member (`month`, `member`: picked from the chart's own lists, no from and to). `ease` is Soft (none said), Spring (past its end and back) or Steady. What may follow: a shape, a text, a picture, an icon, a table (place and fade) and a live chart of the slide's own; never a line, a part of the theme, a thing of a file's own slide, a place still empty or the step strip. **A controller is a thing of the slide** (kind `ctl`, on slides of one's own alone, at most six): its kind `ck` (Slider, Dial, Play bar, Chips), its name, and what it steps through: a range (`lo`, `hi`: 0 to 100 unless said), a list of its own values (2 to 24; a play bar and chips always a list) or a live chart's months (`src`: that chart's id), where it starts (`at`) and a play bar's seconds a value. **The cleaner** (`clean`, `ctl`, and `held` for a slide's list) keeps only known kinds, properties and easings, clamps every figure, drops a driver whose controller no longer stands on the slide and a controller's chart that is gone, and never keeps markup or a script; the canvas (`canvas/objects.js`) asks it beside what a click does (`on`, S14c) and the steps a thing shows in (`shows`, S14b), and changes neither; `fresh` and a paste name the copies. **The mapping**: `ease(name, k)` and `curve` (the curves as numbers), `pick(k, n)` (a month, a member or a step of a list), `mix` (a colour between two), `figure(text, v)` (a figure written as its words write it: the home's one counting rule, `PORTAL.homeplan.count` and `write`, which U15f's `at` asks too; never a second one), `time(by, ms)`, `span`, `put` and `next` (where a controller stands, the value at a place, a play bar's next value), `state(things, drive, o)` (what every follower shows now, given where the controllers stand, the pointer, the time and a press; `o.calm`: reduced motion; `o.done`: the finished state, every driver at its end) and `wear(thing, st)` (the thing as it stands in that state, as plain values: its place, size, turn, look, words, a chart's own view `kpi.f.month` and `kpi.lit`). **The live drawing** is `PORTAL.canvas.mover({ root, host, again, px })` (`templates/canvas/moving.js`, a part before the canvas's app marks; kept across drawings as the stepper is): `worn(list)` gives the things about to be drawn (a live chart as its month and lit member stand now), `paint()` lays the rule's answer on the drawing (place, `scale`, `rotate`, opacity under what a step says of it, a shape's fill or the words' colour, the words' size, the figure in its words) and the controllers where they stand, `reset()` lets it go. It listens on what holds the drawing: a slider or a dial dragged or stepped by the arrows, Home and End (`role="slider"`), chips and the play button pressed (a press on a controller never moves the presentation on), the pointer across the slide and over a thing, a press on a thing that plays; a frame is asked only while something moves, a list's controller glides between two values in 360 ms, time starts when the drawing is seen. A controller is drawn by one builder (`ctlBuild`, which the renderer's `ctlOf` asks) in the slide's own colours, as the step strip is: slide content, never the house theme. `moLists` asks a chart's own page for its months and members (`PORTAL.farWake`, the engine's `about`). A dashboard can ask every rule as it is; no dashboard screen offers it yet.
- **Recipes, "When … then …" (plan step L2 of `docs/plan-editor.md`, section 17; decisions 1529 to 1545)**. The owner (observation 97,
  the brainstorm's way in B): "recipes, 'When ... then ...' built from menus (On click grown into On hover, On drag, While playing, When
  a value changes)"; (observation 143, "Longer lists"): When "the pointer is over it, it is clicked, the slide comes in, the pointer
  moves across the slide, a value changes, it is dragged, after another recipe ends"; Then "grows, glows, counts up, turns, travels a
  path, changes colour, draws itself, fades, shakes, blinks, shows or hides another thing"; "Kept with the On click there is today."
  What is kept is values on the thing, `rc` (six at most: `id`, `w`, `ctl` or `of` and `after`, `t`, `v`, `c`, `pa`, `dx`, `dy`, `io`,
  `do` and `things`, `s`, `ease`). One rule says them, `PORTAL.recipes` (`templates/recipes.js`, a part of its own beside the motion
  engine, outside the app's marks, pure: no page, no screen, no clock): `clean`, `held` (what names a thing, a controller or a recipe
  that is gone goes; a recipe that waits on itself in a loop is refused), `state` (what each thing shows given what happened and the
  time since; a recipe after another starts as that one ends, by rule), `wear`, `twin`, `presets`. It uses the motion engine's easing,
  colour mix, counting and controllers, never a second one. S14c's `on` stays its own value, untouched (the card's first line); L1's
  `mo` is untouched. A new When or Then is a word of `WHENS` or `THENS` and a branch of `state` (and of `twinOf` where the presentation
  format has a trigger for it), never code in a screen. `tools/check-recipes.mjs`, `tests/test_recipes.py`.

## The self-updating register (plan step RG1)
- **The register: every capability describes itself once (observation 157)**: `PORTAL.register` (`templates/register.js`) is pure,
  values in, values out; the descriptions are values in `templates/register.json` (one line each; three languages; what it needs; what
  it can drive or act on; its preview as beats; its step). A controller (`motion.KINDS`), a driver (`motion.DRIVERS`, with `motion.by`),
  a follower (`motion.PROPS`), an easing (`motion.EASES`), a When and a Then (`recipes.WHENS`, `THENS`) and a chip of the insert bar
  (`TOOLS`) each carries its description in the same step as its code. The library (every driver or controller by every follower,
  every When by every Then), the sentence of a thing (`sentence`, `choices`, `choose`) and the suggestions are made from them; whether
  a combination is valid is asked of `PORTAL.motion.clean` and `PORTAL.recipes.clean` on a thing of each kind, never a rule of the
  register's own. `recipes.PRESETS` are marked in the library. `tools/check-register.mjs`, `tests/test_register.py`.
- **Looks: the same things arranged more than once, the app moving between them (plan step L3 of `docs/plan-editor.md`, section 17; decisions 1631 to 1643)**. The owner (observation 97,
  the brainstorm's way in C): "states and morph: the user designs two or more looks of the same things and the app moves between them"; kept
  simple (13 December 2026): "Make sure the user experience is friendly and easy to bring this animation into life in slides. Don't make it
  overly complicated. Don't add more unnecessary screens."; (observation 145, chosen "A step can show a look"): "Looks stand beside Steps;
  each step may pick a look, so walking the steps moves between looks; a click or a controller can also move between looks without steps."
  So: `PORTAL.looks` (`templates/looks.js`) holds the pure rules: values in, values out, no page, no screen, no clock; it asks the motion
  engine's easing (`PORTAL.motion.ease`) and colour rule (`mix`) and never works them out again; it stands outside the app's marks, so a
  downloaded file plays what the app plays. **What is kept is values, on the slide beside its things**: `looks: { ease?, s?, list: [{ id,
  nm, at? }] }`, two to eight looks (ids `k1` to `k9`). **The slide's own arrangement is the first look**: its things as they are kept;
  every later look keeps, a thing, only what differs from the first (`at[<thing id>]`): its place and size, its turn, its opacity, its
  colour (a shape's fill, the colour of words or of an icon), its text size, hidden (the thing is not in that look: it fades in or out on
  the way, where it stands) and flipped; a table, a chart and a controller keep their place and opacity alone. Words, pictures and anything
  else of a thing are the thing's own, the same in every look; a thing changed in the first look changes in every look that says nothing
  else of it. One rule each: `clean(looks, objs)` (the canvas's `slidesOf` asks it), `held`
  (what names a look that is gone goes: a step's `lk`, a recipe "Goes to look"; a controller of the looks steps through their names),
  `stand` and `worn` (every thing's values in a look, and the things as they stand in it), `turn` and `norm` (the look in hand on the
  editing screen, and the form that is kept), `add`, `remove`, `move`, `rename`, `set`, `mix` and `between` (the in-between: numbers
  along the easing, a colour by the motion engine's mix, a turn the short way round, an opacity and a size never past their limits on a
  spring), `at` (a place along the looks, even: a scrub by hand), **`goes` (the one rule of where a slide goes: a step's look, a click's
  look, a controller's value or its place along the looks)**, `stepLook` (a step shows its own look, else the one the step before it
  shows, else the first), `frames` (a presentation file's slides) and `twin` (a file that plays nothing). `on` (S14c), `rc` (L2), `mo`
  (L1) and `shows` (S14b) are untouched: a look is named beside them (a step's `lk`, the recipes' twelfth Then `look` with its `lk`, a
  controller's `lk: 1`). The live drawing is the mover's (`canvas/moving.js`): the drawing stands in the look last arrived at; on the way
  to another, `lookLay` moves, sizes, turns, fades and tints each thing from where it was drawn (words flow in their box as it grows,
  never stretched) and once arrived the slide is drawn again in that look, crisp; what a driver or a recipe says of a thing is laid over
  what its look says; with reduced motion the slide jumps. A new value a look may keep is a word of `PROPS` and `KINDS` and a branch of
  `vals`, `put` and `mix`; a new way to go to a look is a branch of `goes`; never code in a screen or in the writer. Checked by
  `tools/check-looks.mjs` (run by `tests/test_looks.py`).
- **Living blocks, a gallery filled from data as a chart is (plan step L4 of `docs/plan-editor.md`, section 17; decisions 1644 to 1659)**. The owner (observation 97,
  13 December 2026): "a gallery of living blocks filled from data (a map that scrubs through months, racing bars, counting figures,
  flows with moving dots, a timeline that plays, before and after, a gauge that fills)"; "the first set of living blocks is the mock's
  six"; "Living blocks and controllers are chips of the insert bar that exists; a block's figures are chosen in the chart's own
  chooser". Rules first (observation 108): a block is **values plus a pure rule**. It is a thing of a slide of one's own, kind `blk`:
  its kind (`bk`: `race`, `flow`, `count`, `wipe`, `line`, `map`), where its figures come from and their description exactly as a
  live chart keeps them (`from`, `kpi`), its own options (`top`: racing bars' count, 3 to 10; `tg`: the gauge's target; `sh`: the
  figure or the gauge alone; `pa`, `pb`: before and after's two months by their keys; `c1`: its colour), its title (`name`) and the
  figures it last read (`fg`, drawn where its page is not at hand). The canvas keeps what `PORTAL.blocks.own` lets through; six at
  most a slide; never on a theme's canvas, a cover, a closing or a dashboard. **One pure engine, `PORTAL.blocks`
  (`templates/blocks.js`)**, outside the app's marks so a downloaded file plays what the app plays: `own` and `figs` (the cleaners),
  `sample` (figures for a block with none), `wish` (what a block asks of a page at first), `place`, `ranks`, `target`, `pair`,
  **`marks(q, F, t)`** (what is drawn at a moment: rectangles, dots, words, paths, the land and two clipped groups, in hundredths of
  an inch inside the block; `t`: its play place, the clock for what loops, a wipe's place, `flat` for a file), `read` (the same moment
  as plain figures) and `twin` (the presentation file's shapes and words). **No second animation engine**: a block's time is L1's.
  The motion engine has the follower `play` ("Plays": a block's own place from its start to its end) for the kind `blk` alone; a
  block is placed with `mo` { time as the slide comes in, steady, `play` }, so a controller, the pointer or time drive it from its
  Motion card; S14c's `on`, L2's `rc` and L3's looks take a block as they take a chart; easing is `PORTAL.motion.ease` and a figure
  between two months is written by `PORTAL.motion.figure` (the home's counting rule). The drawing is one builder in
  `canvas/moving.js`: `blkFigs` asks the block's page for its figures (the engine's `figs`, under the slide's view), `blkDraw` makes
  the drawing once, `blkLay` lays the marks of a moment (the mover asks it by the frame; the flow and the map keep it running),
  `blkTones` reads the block's colours against the slide's theme (its marks in its own colour, the theme's brand where it says
  none; its words in the theme's dark, white on a dark ground). A new block is a word of `KINDS`, a rule of `DRAW` and a line of the
  register; a new thing a block draws is a mark of `marks`; never code in a screen or in the writer. Checked by
  `tools/check-blocks.mjs` (run by `tests/test_blocks.py`).
- **More living blocks: process and cycle, tree and organisation chart, pictograms and progress (plan step L5 of `docs/plan-editor.md`, section 17; decisions 1660 to 1670)**. The owner (13 December 2026, observation 97): "the first set of living blocks is the mock's six and all three further families ticked: process and cycle, org and tree, pictograms and progress"; kept simple: "Living blocks and controllers are chips of the insert bar that exists; a block's figures are chosen in the chart's own chooser … A thing comes alive in one or two clicks from a preset." L5 extends L4's `PORTAL.blocks` and never builds beside it: six more words of `KINDS` (`wheel`: a wheel of stages, `funnel`: a funnel that fills, `tree`: a tree that unfolds, `ly: "org"` drawing it as an organisation chart, `icons`: icons that fill, `rings`: progress rings, `thermo`: a thermometer), their own values cleaned by `own` (`st` two to eight stages typed; `ly`; `ic` an icon name, always kept so a downloaded file carries it, "user" by default; `per` how much an icon is worth; `tg` where `TARGET` names the kind), each one pure rule of `DRAW` read by `marks`, `read` and `twin`. Each plays by L1's follower Plays (time as the slide comes in: a wheel six seconds, a funnel and a tree four, the progress three), takes a controller, When … then and looks as any block. A member's whole over the months is the engine's (`w`, `ws` of a row; none: its months added up). A mark of the kind `icon` ({ nm, x, y, s, c, cw }) is drawn by `PORTAL.icons`' own shapes in `blkLay` (`canvas/moving.js`), a part filled by a clip; in a presentation file it is the canvas's own icon kind (an editable drawing). Finished: every stage lit, the funnel filled, the tree unfolded, the icons, rings and thermometer filled; rings in a file stand as bars, as the gauge does.
- **A block's speed, and a block on a dashboard's tile, as pure rules (plan step LD1 of `docs/plan-editor.md`, section 17; decisions 1780, 1785, 1787 and 1792)**. The owner (15 December 2026, observation 162): "I should be able to control the speed of these living blocks animation." The speed is one value on L1's engine, the time of the block's "Plays" follower (`mo.by.s`), never a second clock or a second animation engine. `PORTAL.blocks` (`templates/blocks.js`, pure, checked by `tools/check-blocks.mjs`) gains: `SPEEDS` (slow, normal, fast) and `PACE` (2, 1, 0.5: what each makes of the kind's own time, the time L4 and L5 gave it); `secs(kind, v)` the seconds a preset or a number gives, held to the motion engine's own limits (`PORTAL.motion.LIM.s`), 0 for before and after, which is wiped by hand; `beats(q, F)` what a play walks through (months for racing bars, the timeline and the map; stages for a wheel and a funnel); `speed(q, F)` what a card says ({ can, why, s, preset, normal, n, unit, per }: the preset or "" for a time of its own, the seconds a month or a stage takes; `why` "hand" for before and after, "driven" where a controller or the pointer drives it); `paced(q, v)` the block's own motion with that time, its driver's way, easing and other followers kept. For a dashboard: `PLACES` (slide, dash), `tile(o)` a tile's block cleaned (its own values by `own`, `from` and `kpi` as plain values, its name, its motion by time alone: as the dashboard opens, on a press, again and again), `box(kind, W)` the box a tile W pixels wide gives it, `thing(t, id, W)` the tile's block as the canvas's thing (kind `blk`) with `z`, the largest its words are written (`geom` holds its type and inset to it, so a wide tile does not write larger than the dashboard), and `still(kind, kpi)` the chart form its finished state stands as where nothing plays. `PORTAL.canvas.blockTile(node, q, o)` (`canvas/renderer.js`) draws it as wide as its tile in the app's mode, as `chartTile` draws a linked chart; the mover that plays a slide's blocks plays it.
- **The design options of every living block, as pure rules (plan step LO1; decisions 1850 to 1858)**. The owner (15 December 2026, observation 163): "make sure each of these has the capability to change the color, control the speed, and has more options for the user to change the design"; "I want everything you showed to be part of the design"; "I will let you decide. Always show, when a user picks a building block, only the relevant chart that that building block can be used for, so that the user does not pick and choose wrong options." Every option is a value on the block, cleaned by the blocks' one cleaner (`own`, which asks `design`): colour (`pl`, `mc`, `hi`, `cr` with `cv`), drawn as (`as`), what it says (`ln`, `lv`, `lp`, `lt`, `lz`, `lw`), its members (`tn`, `ot`, `otn`, `or`), its motion's style (`sq`, `hd`), its shape (`rd`, `tk`, `gp`, `bg`, `ol`, `hw`), a member's picture (`pic`, a row's own `p`), notes (`nt`), the period before (`gh`), how it comes in (`en`), a stamp (`stp`), playing as a tile comes into view (`vw`). One table, `OPT`, says which options each of the twelve kinds takes (`takes(kind)`, `fits(kind, key)`): an option a kind does not take is dropped by the cleaner and its row is never shown, so nothing that does not fit can be picked. The one rule of a moment, `marks(q, F, t)`, first shapes the figures (`shaped`: the largest so many members, their order, the rest added up as one under its own name; a flow of two groupings, a timeline of months and a wheel whose stages are typed keep theirs), lets the kind draw itself (each kind's `DRAW` reads the few values that change its geometry: `as`, `sq`, `gh`, the thickness and gaps of `geom`), then dresses the marks (`dress`: a member's colour by its own colour, the rule, the member standing out or the palette, in that order; names, figures, shares and the title left out by their roles; a figure written short or whole; corners; an outline; a bar as a stem and a head; a picture beside a name; notes from their moment on; a stamp once the play is done and its rule is met; a ground; an entrance). A mark made while a member is drawn says whose it is (`mb`); marks gain `ol` (drawn in outline), `rot`, `top` (over the rest) and the kinds `pic` ({ src, x, y, s }) and `flip` ({ k }). The one-tap styles are `STYLES` with `styled(q, name)` (the look's options set together, only those the kind takes) and `styleOf(q)` (the style whose options a block has, else its own); Hand-drawn is one of them (`hw`), drawn by the renderer as a fixed unsteadiness of the shapes, never of the words. Copy the look is `look(q)` and `wear(q, look)` (`LOOK`: how it looks, never its members, its notes, its stamp or its figures). `ruled(q, F)` says what a rule of colour and a stamp's rule find (the largest member, who reaches the figure asked, whether the whole reaches its target, whether the last month is the best); `held(k, q)` is the play place with its pause. A block that comes in on a click (`en`: wait, curtain, guess, flip) is held at its start by the mover (`canvas/moving.js`: `enter(id)`, `waits()`, the moment's `en` from 0 to 1) and plays from its start once in; with reduced motion, on the editing screen and in a file it stands in. The stamp is `stp`, never `sp`: the canvas keeps `sp` for a thing of an uploaded slide, and a block that said `sp` lost its motion. The presentation file's twin keeps a picture kept in the file as a picture, a note and a stamp as words, an outline as a line, a rule's colours written out from the palette handed in; no entrance, no hand-drawn. A block with no option said is drawn exactly as before. `tools/check-blocks.mjs` holds it (twenty checks).
- **More living blocks, waves 1 and 2, as pure rules (plan steps L7 and L8 of `docs/plan-editor.md`, section 17; decisions 2080 to 2094 and 2099 to 2108)**. The owner (15 December 2026, observation 163): "All 56, in waves"; (observation 219): the bridge "Last two months, by grouping"; the duel, the balance and the tug of war "Either, chosen in the panel"; the bubble race "Fall back, say why"; the ticker "Rolls; file: still line". So sixteen more words of `KINDS` in `PORTAL.blocks` (`bridge`, `duel`, `slope`, `bell`, `tug`, `cross`, `scale`, `pyr`; `bubble`, `orbit`, `podium`, `board`, `runners`, `ticker`, `lrace`, `reorder`), each one rule of `DRAW` and of `READ`, a size, a small drawing (`ART`) and a line of the register; two months are `pa`/`pb` (`PAIRS`, `pairOf`: a bridge and a ticker the last two, the others the first and the last); two sides are `sides` (two members `sa`/`sb`, none the two largest, or with `sd` "ms" the measure against `mx[0]`; `SIDES`); a further measure is `mx` (a second, a bubble race's up and size), read by the engine's `figs` by the same grouping into `more` (in its place) and cleaned by `figs`; what a block cannot draw with its figures is one mark `why` with `tr`, put in the language in use by the drawing (`blkWord`), never a broken drawing; the ticker loops on the motion engine's clock over the time of its "Plays" follower and is one still text in a file (`t.flat`); a straight line of a block is the format's own line in the file's twin; a kind changed is `retype`. A new block is still a word of `KINDS`, a rule of `DRAW` and `READ` and a line of the register, never code in a screen or in the writer. `tools/check-blocks.mjs`.
- **The phrase box's reader (plan step L6 of `docs/plan-editor.md`, section 17; decisions 1671 to 1677 and 1682)**. The owner (observation 97): "a phrase box read by fixed rules"; "Said honestly: without a model the reach is the vocabulary times its combinations, not 'anything'"; observation 157: the phrase reader reads its vocabulary from the register. `PORTAL.phrase` (`templates/phrase.js`) is pure: words in, a reading out ({ block: { id, alts, how }, from, m, by, month, per, f, tg, top, not, words, ok }), no model, no page, no clock; the same words with the same register and data always give the same reading. Its vocabulary is never a list of its own: the blocks and chart forms are the register's `living` and `form` descriptions (names and synonyms in three languages); the small words of a sentence are the register's `phrase` values per language and role (`by`, `of`, `in`, `last`, `target`, `top`, `mo`, `skip`), cleaned by `cleanAll`; the data's names (each page's measures, groupings with their members, months) are handed in by the place that asks. The rules: words folded and stemmed by one rule; the longest known run wins; the page that the phrase names best; a run read by the small word before it; the first block named, the living blocks before the chart forms, each in the register's order, the others its alternatives; none named but a measure read, the register's `suggest`. A new block, chart form or small word described in the register is read and suggested with no line of the reader changed. `tools/check-phrase.mjs`, run by `tests/test_phrase.py`.
- **The ideas' rules (plan step RG2 of `docs/plan-editor.md`, section 17; decisions 1684, 1685, 1688 to 1690, 1696 to 1699)**. The owner (observation 157): "A very user-friendly way of giving this option to the user without annoying him. At the moment the data is loaded, or the moment the dashboard is created, a tile is added. The user should get this in some kind of way where he can pick and choose, see the preview, and then cancel it out and continue the regular way. We have to make it a very, very nice user experience"; chosen: "Marker on tile", "Top 3, 'more' for the rest", the preview "On the real tile". `PORTAL.ideas` (`templates/ideas.js`) is pure: values in, values out, no page, no store, no clock. Every idea is made from the register (`PORTAL.register`: its suggestion rules `suggest`, `rules`, `holds`, its library, its sentences); the rules list no chart form, no recipe, no controller and no reason of their own, so a capability described later is offered with no line changed (checked on a test copy). `forTile(d, about, o)`: the register's suggestions on what the page's data holds (measures, months, groupings, a column of countries, a target on the tile, a budget loaded), never the form the tile has, never a filter (an idea must need a measure), only what the page's own rule accepts (`o.ok`), five more for an idea that keeps the tile's own groupings; each { id, kind, of, name, why, says, w }. `tileTo(d, id, about, o)`: the description that idea gives (a chart form with the groupings it needs: the column of countries, the months, a grouping; any other capability by its description's `set`, a few plain values the register's cleaner keeps: "Set against the budget" sets `vs`). `forThing(q, o)`: the library's motions and recipes that stand on the thing's kind, each tried by its engine (`thingTo`: the motion engine's `dflt` and `clean`, the recipes' `first` and `clean`; a controller it needs said as `add`), the recipes' presets first in their order, then the motion engine's preset, then by the capabilities' `offer` and the data the thing holds (a figure in its words, a live chart's months and groupings); a live chart also by `forTile`. `top(list, 3)`. What is kept: `cleanKept`, `meet` (a place met for the first time is known quietly; one added to a known place is new; `made`: data loaded or a dashboard made, every tile new but those dismissed; what is not there now stays known), `mark`, `shown` (a slide: the newest alone). `find(text, list, o)`: the ideas searched by `PORTAL.phrase.words` (its fold and stem, never a second), the register's small words passed over, a word of the name before a synonym, the very word before its stem, another language's words last; what meets nothing is said (`not`). `tileSentence`, `tileChoices`, `tileChoose`: a tile in one sentence (the register's frames `tile`, `tile0`) and back; a thing's sentence is the register's own (`sentence`, `choices`, `choose`). The register gained the kind `idea` (`idea:marker`, `idea:list`, `idea:sentence`; `PORTAL.ideas.CAPS`), the frames `whyOn`, `whyHas`, `whyData`, `tile`, `tile0`, and a description's `set`.

## Entrances, exits and timing inside a step (plan step ST1)
- **The owner (15 December 2026, observations 174 and 191)**: chosen in the steps and controllers discussion, "S1 entrances + S2 timing"; asked before building, "Both in this build" (a thing also goes out) and "The five plus more" (Fade, Fly, Wipe, Zoom, Typewriter, and Split, Rise, Draw).
- **What is kept is values**: on a thing of a slide's own that shows in a step, `se: { in?, from?, out?, to?, d?, s? }`: the way it comes in and the way it goes out (a word of `ENTERS`: fade, fly, wipe, zoom, type, split, rise, draw), the side a fly or a wipe starts from or leaves towards (`l` none said, `r`, `t`, `b`), the seconds it waits (0 to 10) and the seconds it lasts (0.2 to 5; 0.6 none said). On the step strip, `tm`: how the things of one step follow each other, "after" (each once the one before has ended) or "lap" (each once the one before is 40 per cent through); none said: together. One cleaner, `PORTAL.canvas.enterClean(se, kind)`, with `enterCan(way, kind)`: letters one by one is a text's, an outline drawn a shape's or a line's, every other way anything's. A thing in no step keeps no `se`; a theme's part keeps none.
- **One rule says what a thing does around its steps**: `PORTAL.canvas.step` takes `en` and `ex` on a thing: while a step is chosen, a thing that comes in is hidden before its first step and a thing that goes out is hidden after its last, whatever the strip says for the others (a group as one); between two of its steps it does as the strip says; with no step chosen everything shows.
- **The pure rules, outside the app's marks** (a downloaded file plays what the app plays): `enterRead(words)` reads what the renderer wrote on a node (`data-se`: "in from out to wait length"); `enterTimes({ list, tm })` says when each thing of one step starts and how long it takes, and the step's whole length; `enterKeys({ way, side, back, curve, base, dx, dy, n })` gives the frames of a way, one a point of the curve handed in, which is the motion engine's own easing as numbers (`PORTAL.motion.curve`: Soft; Spring for a rise; Steady for a wipe, letters and an outline), `back` for going out. `enterPlay(node, se, back, time, o)` lays them with the browser's own animation; `stepShow` asks it for the things that turn lit (an entrance) and those that leave to hidden (an exit), never on the editing screen, for a file, or with reduced motion. `stepper`'s flow waits until a step's things have come in.
- **A new way** is a word of `ENTERS`, a branch of `enterKeys`, a branch of the presentation file's `enterFx` and a line of the register (kind `enter`; a way of following: kind `follow`), never code in a screen.
- **On a dashboard** (observation 161): a tile keeps `se` beside `shows`, cleaned by the same rule through `PORTAL.dsteps.enter`, changed through `enterPut` (one step of Undo); a dashboard's strip keeps `tm`; `stepPaint` asks `enterTimes` and `enterPlay`. A tile is offered the six ways that fit it; letters one by one and an outline drawn are a text's and a shape's.
- **In a presentation file**: where a slide is written whole (`PORTAL.deckfile.objects` with `enter`), its steps are the clicks of the format's own main sequence: on a step's click the things that come in play the format's own entrance (Fade, Fly In, Wipe, a zoom with a fade, a wipe iterated by letter, Split, Rise Up) and those whose last step was the one before their exit, each starting when `enterTimes` says; an outline drawn is a wipe, and the download says so. A slide per step holds no such sequence: its slides already show each step.
- **Known limits**: letters one by one are shown as a stepped reveal from the left, true for one line of text and by line for several; a thing that is turned and also flies or zooms plays over its turn for the length of the entrance; the Help's demonstration shows where to click, not the entrance itself.
- **The presentation format's own preset shapes, read from their table (plan step SH1 of `docs/plan-editor.md`, section 17; decisions 1900 to 1903 and 1907 to 1910)**. The owner (15 December 2026, observation 172): "these shapes should have the features like [presentation program] shapes, where they can be connected and shapes can be changed. I should be able to use these shapes with current shapes"; the rest of a presentation program's gallery: "All of it"; "Just make sure you're not confusing shapes with icons." The presentation format is an open standard and the standard itself defines every preset shape as data: its adjustments and their defaults, its guides as formulas (seventeen operators), its adjust handles with their limits, its connection sites, the box its words stand in and its paths. `templates/canvas/presetdefs.js` (`PDEFS`) is that data as values, one line a shape, written by `tools/make-presets.py` from the standard's own file of definitions (176 shapes; lines and connectors left out: the canvas draws those by `route`); it is never changed by hand and the definitions' file is not kept in the repository. One rule reads it, in any unit: `defOf(kind, w, h, av)` gives the paths (each `[d, filled, edged, tag?]`), the sites (`[x, y, degrees]` as parts of the box) and the words' box; `defHandles(kind, w, h, av)` gives where each handle stands and `put(px, py)`, the adjustments with the handle brought to a point, found by one fixed rule for every shape (the handle's adjustment tried at 24 places between its own limits, then again round the best, five times over; two adjustments on one handle each found with the other as it stands, four times round); whole numbers, held inside the format's limits. `geom` asks it for a kind `preset` does not draw, `sites` for a kind with no line in `SITE_OF`, `shaping` for a form with no branch of its own; the forms the canvas drew by hand keep their rule and their frozen drawings (`tests/test_brand.py`), and `tools/check-presets.mjs` holds that the reader draws each of them as the canvas does (so the reader is exact), bar the canvas's own simpler cloud. A part the format draws lighter or darker than the shape's fill (a cube's sides, a bevel's edges, an action button's mark) is a path with a fourth element "lt", "ltl", "dk" or "dkl": `shapeEl` lays white or black over it at 40 and 20 per cent; a file needs nothing, the preset's name carries it. The gallery (`SHAPES`) holds 172 shapes in fourteen families: today's six first and unchanged (31), then Rectangles (7), More basic shapes (35), More block arrows (23), Equation shapes (6), Flowchart (29), More stars and banners (17), More callouts (12) and Action buttons (12); the eight forms of the format no gallery offers are further forms a file may bring (`FORMS`). A preset that joined the gallery in this step lays its words in the format's own box for them (`PORTAL.canvas.wordsBox`), so they stand the same in the app and in a file; the first six families keep the whole box, nothing drawn before changes. A new preset is a line of `SHAPES` with its name in the word list in three languages and, where the format defines it, nothing else; a shape the format does not define is not a line of `PDEFS`. Every shape of the gallery is an ordinary shape: joined by connectors, changed into any other (Change shape reads `SHAPES`), dressed, typed on, merged; never an icon (`PORTAL.icons` stays the one icon picker; nothing stands in both). Known limits: today's 28 further forms had only the four middle sites and now have the format's own, so a line joined to one of them in a deck made before may hold on at another of its dots; a shape with lighter or darker parts merged or edited by its points is a free form without them. The store's strict copy lists the same kinds in the same order (`functions/api/store.js`).
- **A click along the presentation, and a shape's words moved by hand (plan step SH1; decisions 1905, 1906 and 1911)**. The owner (observation 180), on action buttons: "With their action"; (observation 173): "in some shapes, the text's proposed position may not be appropriate, so the user should be able to drag and position the text." What a click does (`on`) may go along the presentation: `{ go: "rel", to }` with `to` one of `ON_REL`, the next slide, the one before, the first, the last, the slide last shown; `onOf` keeps no other place; `trigger` answers it as any `go`. `buttonGo(kind)` is the one table of what an action button is placed with (Back the slide before, Forward the next, Beginning and Home the first, End the last, Return the slide last shown; Information, Video, Document, Sound, Help and Blank name nothing a slide can do by itself). Where a shape's words stand is its four insets (`f.ins`: left, top, right, foot, each at most an inch), the value the panel's Text options already keep and a presentation file already writes; moving the words by hand grows the inset of the side they move away from. One rule, beside `adjust`: `wordsIns(cx, cy, w, h)` (the insets for the words' middle `cx` right of and `cy` below the middle of their room) and `wordsAt({ op: "handle" | "move", box, f, tb, at })` (where the handle stands, in the box's own frame; the insets with the words brought to a point of the page, read in a turned or flipped box's own frame). The Shapes window's drawing and the handle on the slide both ask it; never a second value for where words stand.
- **A shape found by describing it (plan step SH2 of `docs/plan-editor.md`, section 17; decisions 1917 to 1920)**. The owner (observation 172, idea 12): "Find a shape by describing it"; "It reads by rules, so words it does not know are named, never guessed. Three languages." `PORTAL.phrase.shape(text, { reg, shapes })` is pure and stands beside the phrase box's reader in `templates/phrase.js`, with its words and stems: a shape is chosen by how many of the phrase's words its names hold in any of the three languages (`shapes`: `[{ key, n: { en, fr, es } }]`, handed in by the place that asks, from the word list), then by how much of one of its names the phrase covers, then by the gallery's order; `keys` are every shape as good, best first, `alts` the others among them; a word the chosen shape's names do not hold is not understood (a dial a shape has not, such as "rounded" on a right arrow, is said, never guessed); the last word, still being typed, may be the start of a name's word. Its small words are the register's `phrase` values in three languages: `skip`, `by`, `of`, `in`, and three roles of its own, `num` (one to twelve: a word's place in the list is its figure), `shape` (words a description of a shape passes over) and `alias` ("circle: oval"; "5: pentagon"). A new word is a line of the register, never code. The ideas' search leaves these three roles out of its small words. `tools/check-phrase.mjs` part 7.
- **A diagram grown from a shape (plan step SH5; decisions 2010 to 2016)**. The owner (observation 172, idea 10): "Grow a diagram from a shape - this is interesting. Make sure this shape has the capability to change the arrow and the box design based on the features available on the right bar. I should be able to change the box to square, rectangle, or circle, change the arrow heads, arrow end, start, everything. Keep it flexible like that"; when the place is taken, chosen "Next free place": "the new shape lands in the nearest free place further along that side and its connector bends round; nothing the user placed moves"; (observation 216) "On every chosen shape", "Half the shape's size". One rule on plain boxes beside `join`, `PORTAL.canvas.grow` (`templates/canvas/grow.js`, a part listed after `guides.js`): `side` (the side a way out leaves by), `site` (a form's own site on a side, nearest its middle), `sides` (the four sides, free where no line is joined at a site leaving that way or at that side's middle), `place` (the next shape, of the box's size, half the box's width away left or right, half its height up or down; taken by a thing, off the page, or reachable only through a thing by the way the joining rule lays the connector (out to half way, across, in), the next place further along that side, then the places beside that line, the nearest out first; none: null). It keeps nothing, draws nothing and names no kind of thing. What grows is ordinary: a shape of the same form and look (`p`, `av`, `f` without its words' insets, `w`, `h`; no words, no click, no steps) and a line joined at both ends (`j1`, `j2` at the sites the rule gives, else a side's middle), laid by `join` through `rejoinAll`. A new way of placing is a branch of `place`, never code in a screen. `tools/check-grow.mjs`, run by `tests/test_grow.py`.

## Before and after the step, a step's own seconds and a note for the presenter (plan step ST4)
- **The owner (15 December 2026, observation 174)**: "S5 what came before and what comes after (trail, build up), S6 a step's own pace and a note for the presenter"; "Do not limit your imagination and creativity."
- **Trail and Build up are words of the strip's `out`** (`OUTS`: dim, hide, stay, trail, build), answered by the one step rule `PORTAL.canvas.step`: while a step is chosen, a thing every step of which comes after it is `hide` (not there yet); a thing whose steps are past, or one between two of its steps, is `faint` with Trail and as it is (`""`) with Build up. A thing in no step stays as it is; `en` and `ex` (ST1) still win. `stepShow` lays `faint` at one fixed faintness, `TRAIL` (0.3, the mock's 30 per cent); the editing screen keeps a thing still to come faint at 0.18 to be clicked, as with Hidden. Dimmed is not written; an unknown word is Dimmed.
- **A step's own seconds and its note are values on the step**: `s` (1 to 10 seconds, a tenth at most; none: the strip's `s`, else 2.5) and `nt` (plain words, no markup and no control characters, `STEP_NT` 400 characters), cleaned with the strip. The renderer writes them on the step's chip (`data-s`, `data-nt`); `stepper.tick` waits `Math.max(secs(at), took + 0.4)` with `secs(id)` a step's own seconds, and `stepper.note()` gives the note of the step chosen.
- **On a dashboard** (observation 161): `PORTAL.dsteps.strip` keeps `play` and `s` (they were dropped before) and each step's `s` and `nt`; `set(arr, "out", "trail" | "build")`, `set(arr, "play", on)`, `set(arr, "s", v)`; `pace(arr, id, "s" | "nt", v)`; `secs(arr, id)` how long a step stays. The tiles take Trail and Build up by the same rule (`faint` is `opacity .3` in `styles/portal.css`).
- **A new word of what the others do** is a word of `OUTS`, a branch of `step`'s `other` and a line of the register (kind `out`); a new value of a strip's pace a word of `STEP_PACE` and a line of the register (kind `pace`); never code in a screen.
- **Checks**: `tools/check-steps4.mjs` (run by `tests/test_steps4.py`).

## A timeline of the steps (plan step ST3)
- **The owner (observations 174 and 235)**: "S4 timeline"; where it stands: "A band under the slide": "a fold-up band under the slide on the editing screen, opened from the step strip; rows drag to reorder".
- **What is kept is only the strip's order of its steps**: the things name their steps by id (`shows`, in the strip's order); moving a step changes nothing else.
- **Three pure rules in `canvas/guides.js`**: `stepMove(order, id, to)` (a new order; nothing moves: the same list), `stepRead({ order, things })` (the steps in reading order: a step stands where its first thing is read, top to bottom, tops within `READ_ROW` 0.25 inch one line, then left to right; a step with no thing keeps its turn after the others), `stepTrack({ order, things, tm, s, secs })` (each step's things as bars by `enterTimes`, the one timing rule, its length and its seconds). A dashboard asks them through `PORTAL.dsteps.read(arr, at)` (where its tiles stand, measured by the engine) and `track(arr)`. A new way of ordering steps is a rule there, never code in a screen.

## A step points at a part (plan step ST2)
- **The owner (observations 174 and 235)**: "S3 point at one part"; the mark filtered away: "Hide, come back": "as with callouts (Y2), the step lights nothing while its part is filtered out and lights it again when it returns; a small mark on the step strip says one step's part is hidden".
- **What is kept is values**: a thing's `pk` ({ <step id>: [names] }) beside `shows`, only for a step it shows in, on the kinds that hold parts (`PART_K`: chart, table, blk), `PART_N` 20 names a step; a dashboard tile's `pk` the same (`PORTAL.dsteps.part`, the engine's tile cleaning).
- **One naming rule, `PORTAL.canvas.partName`**: a part is named by its own words, never by its place: a chart's member as its grouping writes it (a month by its key), a table's row by its first cell's words (so it follows the row when rows are added, sorted or filtered), a block's member by its `mb`; the KPI engine's lit member (S14b's Lit, L1's follower `member`) asks the same rule, and Y2's callouts are to use it. One rule, three users.
- **Marks say their part**: `data-mb` (and `data-v`, the figure) on a chart from a table's marks, a slide table's body rows (the renderer) and a block's member marks (`blkLay`); the KPI engine's on its own marks.
- **`partWays({ names, have })`** says which named parts stand now and `hid` when none does; **`partLay(node, names, o)`** lays them on a drawing (a mark at `PART_FAINT` 0.2, a row at `ROW_FAINT` 0.3), again whenever the thing is drawn again (a filter), and tells whoever asked when the part is hidden; `stepShow` marks the step's chip (`data-ph`), a dashboard's `stepPaint` its chip. Never a second rule of what a step lights.

## A spotlight step (plan step ST7)
- **The owner (observation 174)**: "S9 spotlight": "A step lights a place on the slide, not a thing: a circle of light glides from one spot to the next and the rest goes dark"; the row: "a new word of `out`, a rule of `stepShow`; one rule with Y3 (`PORTAL.spotlight`), never a second".
- **What is kept is values**: the strip's `out` "spot" (`OUTS`' sixth word: how the strip says the spotlight is on; `step` keeps the others as they are) and each step's stop `sl` { x, y, w, h, f } in inches (its middle, its size, `SPOT_FS` circle, oval, box; a circle as high as it is wide), cleaned by `spotClean`, kept whatever the strip says.
- **One rule with Y3**: `PORTAL.spotlight` (`stopClean`, `seed`, `stop`, `glide`, `hole`, `DARK` 0.72, `GLIDE` 700 ms) and the one dark layer `PORTAL.spotbox.dark`; `stepShow` lays the dark with its light at the step's stop (the chip's `data-sl`; a step with none yet: a circle round its things as drawn), gliding on L1's soft curve, jumping with reduced motion; never Y3's enlarging, never a second animation engine.
## Shapes by rule with dials, the hand-drawn look, glass and a breath (plan step SH6)
The owner (15 December 2026, observation 172): "I want you to be more innovative because Madav Studio is built on HTML. There is room to be more creative and to have more flexible, beautiful, dynamic shapes"; "these shapes should have the features like [presentation program] shapes, where they can be connected and shapes can be changed. I should be able to use these shapes with current shapes"; shapes with dials, chosen: all four (One shape, endless forms; Soft shapes, blobs and waves; A hand-drawn look; Glass and glow); observation 235, a hatched fill: "Yes, with the looks".
- **A shape by rule is a kind of the gallery whose rule answers a free form** (`templates/canvas/ownforms.js`, `PORTAL.canvas.own`: `has`, `of`, `dials`, `breathes`, `next`, `file`, `kinds`). A rule of the table `OWN` (a kind: `dials`, `breathes`, `make(w, h, g, ph)`) answers runs of points with their handles; `ruleOf` writes them as the canvas's own free form (`fp`, `fq`), so `geom` draws it by the free form's rule, `sites` and `wordsBox` answer the rule's own connection sites and room for words, and merging, outlines and a presentation file read it as any path. The kinds of step SH6: `polyStar` "Polygon or star" (Sides 3 to 24, Depth of points 0 to 80, Roundness 0 to 100, Twist -30 to 30; a line joins it at its points, twelve at most), `blob` "Soft blob" (a number, Bumps 3 to 10, Wobble 0 to 60) and `waveBand` "Wave band" (a number, none: even waves; Waves 1 to 6, Depth 0 to 60), the family "Shapes with dials", the gallery's fifteenth.
- **The dials are the shape's own adjust values** (`av`: `adj1` to `adj8`, whole numbers), so the cleaner, the store's strict copy, Undo, Copy and Change shape keep them as they keep a preset's; a form dealt by a number keeps that number as a dial and `own.next` deals the next by rule ("Another one"): the same number always gives the same form. A dial is held inside its limits; none kept: the dial's own value. A new shape by rule is a line of `OWN` (its dials, its sites, its words' room), a line of `SHAPES` and of the store's `CV_PRESETS`, its name in `WORDS`; never code in a screen or in the writer.
- **The hand-drawn look is a value of the format**: `hw` (how rough, 1 to 40; none: not hand-drawn) and `hs` (which hand, 0 to 99; kept only with `hw`). **One rule with the living blocks' Hand-drawn style** (plan step LO1): `PORTAL.canvas.handFx(svg, id, w, h, o)` makes the one unsteadiness filter (`HAND`: a fractal noise of 0.035, two octaves, seed 7), asked by a block's drawing (`canvas/moving.js`) and a shape's (`present/shapes.js`); at the roughness 16 a shape is as unsteady as a block. A shape's outline is a marker's (round ends and joins, a point and a half at least) and drawn twice, the second time by another hand; its words are never unsteady. `PORTAL.canvas.hand({ paths, w, h, amount, seed })` answers the outline as a free form with every point moved by the same amounts, for a presentation file (the same unsteadiness, not line for line the screen's). Never a second filter.
- **Hatched is the pattern fill already built** (`fk` "pat"): Stripes `dkUpDiag`, Cross-hatch `diagCross`, in the shape's colour on white; nothing new is kept.
- **Glass is the one glass** (SH1, decision 1912): a half-clear fill, a white edge and `fx` `bgblur` (its amount the frost) with `fx` `glow`. On a drawn shape the frost lies inside the form's own outline: a layer under the drawing (`i.cv-frost`) cut by a mask of the form's filled marks (a mask holds where a card with round corners stands round the slide; a clip does not there). **Frost's cost**: a slide's small copy (`mini`: a tile, the strip, the sorter) and a drawing under 40 pixels to the inch (`FROST_PX`) show glass clear, with no frost; twenty frosted shapes over thirty shapes, twenty of them breathing, keep every frame on time in the check's browser (16.8 ms, as without frost).
- **A soft form breathes through the motion engine**: the follower `breathe` (`PORTAL.motion`: name "Breathes"; it keeps no from and to, as `play`), offered to a shape whose rule breathes and to no other thing (`props("shape", { breathe })`, `canOf`); `state` answers `br` (0 to 1; at rest when done), the mover (`lay`) draws the outline again at that place of its breath (`geom`'s `ph`); with reduced motion and in a presentation file the form is at rest. Never a second animation engine.
- **Checks**: `tools/check-ownforms.mjs` (run by `tests/test_ownforms.py`).

## Madav's own shapes, wave 1 (plan step SH3)
The owner (15 December 2026, observation 172): "I want many ... this 5, 6 is not enough. I need at least another 50 options"; the 95 new shapes, chosen: all eight families; "these shapes should have the features like [presentation program] shapes, where they can be connected and shapes can be changed. I should be able to use these shapes with current shapes"; observation 236, the shapes that are the same form as a preset of the gallery: "Drop the duplicates".
- **Thirty-nine shapes in four families**, each a line of the table `OWN1` in `templates/canvas/ownforms.js` (its kind, its dials, the size it is placed at, its words' room, a rule that answers its runs on a box of 100 by 100; `real`: in the box's own unit, where a corner stays round at any shape of box; `fit`: brought to fill the box; `sites`: its own, else its outermost point towards each side, the one nearest that side's middle): **Soft and organic** 9 (Pebble, Squircle, Egg, Bean, Petal, Leaf, Flame, Flower, Clover), **Modern geometry** 11 (Pill shape, Rounded triangle, Rounded hexagon, Curved triangle, Lens, Arch shape, Slanted card, Cut-corner card, Leaf card, Sparkle, Soft star), **Labels and badges** 12 (Tag, Bookmark, Pennant, Ticket, Rosette, Burst seal, Wavy seal, Thought bubble, Medal, Corner sash, Shield shape, Folder tab), **Arrows and flows** 7 (Tapered arrow, Ribbon arrow, Split arrow, Soft chevron, Double chevron, Dotted trail, Spiral). With SH6's Soft blob and Wave band (the mock's Blob and Wave band, already in the family Shapes with dials) wave 1 is 41 shapes; the gallery holds 214 shapes in nineteen families.
- **Left out as the same form as a preset of the gallery** (observation 236): heart, cloud, drop (the preset Teardrop), half circle, quarter circle, ring, soft plus, arrow tag, ribbon, speech bubble, turn back (the U-turn arrow), round the corner (the bent arrow), cycle (the circular arrow), and by the same rule swoosh (the preset Swoosh arrow).
- **The technical call of the plan's row**: presets of the one table by kind, each with its own `av`, never one kind with a `form` name: the gallery, Change shape, Recent and pinned, the shape reader, Grow a diagram and the store's strict copy all key on `p`, so each works with no code changed. "Another one" is a dial like any other (a pebble's number), so it is kept, Undo restores the same form and a file brought back shows the same form (the freeform is written).
- **Dials as adjust values**: roundness (Pill shape, the rounded forms, Arch shape, Leaf card, Pennant), head, shaft and notch (the arrows, Tag, Bookmark, Ticket), a count (Petals, Leaves, Sides, Waves, Dots, Coils); a pebble can breathe. `own.size(kind)` says the size a shape is placed at. A run of two curves is cut in half (`oHalve`: a free form's run has three points at least). A spiral is a line (an open run), every other a filled form; a form of several parts that do not meet (a thought bubble, a dotted trail, a double chevron) is several runs of one free form.
- A new shape is one line of `OWN1`, of `SHAPES` and of the store's `CV_PRESETS`, its name in `WORDS`; its name is new in the word list or means the same thing ("Pill shape", "Arch shape", "Shield shape", "Burst seal", "Split arrow": the bare words are the app's already); never a drawing by hand in a screen.
- **Checks**: `tools/check-ownforms.mjs` (every kind of the table), `tools/check-canvas.mjs` and `tools/check-store.mjs` (214 shapes, nineteen families).
## More living blocks, wave 3: parts of a whole (plan step L9)
The owner (observation 163): "All 56, in waves"; "make sure each of these has the capability to change the color, control the speed, and has more options for the user to change the design"; "I will let you decide. Always show ... only the relevant".
- Nine more words of `KINDS` in `PORTAL.blocks` (`waffle`, `split`, `cloud`, `tiles`, `burst`, `coins`, `mosaic`, `seats`, `stack`), each one rule of `DRAW` and of `READ`, a small drawing (`ART`), a size, a time and a line of the register. A kind's word and its name never repeat a chart form's, since the phrase box reads both: the treemap is `tiles`, "Tiles that drop into place"; the sunburst is `burst`, "Rings that fan open".
- `apportion(vs, n)` deals n things to the members by the largest remainders, so a waffle's hundred squares and a chamber's ninety seats always add up.
- **The name cloud's layout is fixed** (`cloudOf`): members by their whole, the largest first (a tie: the data's order); a name's size from the square root of its share between two limits of the block, the larger sizes brought down together until the boxes fit; each name tries the places of one fixed spiral from the middle and takes the first where its box touches no box placed before and stays inside; one that finds none is left out and counted. No random draw, no clock, no measuring of the screen: the same words in the same places every time.
- **Every member of a name cloud stands, or is named (step R-Drawn-2, point F718; decisions 10224 and 10225)**: where one finds no place, every name is written smaller, a tenth at a time, down to 8 (the smallest a name can be read in), and at
  that size a name may also take any free place, row by row; where all stood before, the cloud is the same to the point. Where one still finds none, the size that leaves out the fewest is taken, and the block's own line names who is missing
  with its figure ("Not drawn: South 1,235,000. Total with it: 4,565,000."), fewer by name where the line has no room, at last how many; the same while it plays, in the show, in print and in a file, and on a small tile too, where other blocks
  say nothing. The members past the twelve a block is handed are counted there ("Not drawn: 28."); those a person's own How many leaves out are not, as long as no total is said. **Wherever a total is said, what is drawn and what the line names or
  counts add up to it**: with a member below zero the line says the total, so those the number leaves out stand with it ("Not drawn: Returns -150, East 400, Centre 300 and 2 more (300). Total with them: 2,950."). Where the room a line would take turns the places so that all stand, they stand there and no line is said. The kinds that stand their members where they find room are `ROOMS` (`templates/blocks.js`): a
  new one of that sort gets its word there, never a line of its own. Checked: `tools/check-blocks.mjs`, the press of F718.
- **Sankey and Glass are looks, not kinds**: `as` "sankey" for the flow, `as` "glass" for the thermometer. A mark of the kind path may be filled (`fl`: the glass's wave, clipped to the glass); `loops(kind, q)` says a glass keeps moving; with reduced motion and in a file it stands as a plain level.
- A new block is still a word of `KINDS`, a rule of `DRAW`, a row of `OPT` and a line of the register, never code in a screen or in the writer. Checked by `tools/check-blocks.mjs`.
## More living blocks, waves 4 and 5: time and rhythm, places and connections (plan steps L10 and L11)
The owner (observation 163): "All 56, in waves"; "make sure each of these has the capability to change the color, control the speed, and has more options for the user to change the design".
- Thirteen more words of `KINDS` in `PORTAL.blocks`: Time and rhythm (`stream`, `road`, `beat`, `spiral`, `cdown`, `stairs`, `sand`, `cone`) and Places and connections (`web`, `spotlit`, `lights`, `corners`, `moons`), each one rule of `DRAW` and `READ`, an `ART`, a size, a time (`MO_S`), a line of the register and a Help entry; the gallery's two families; a kind's word and name never repeat a chart form's (the radar is `web`, the scatter `spotlit`, "Dots under a spotlight", the grid `lights`, the forecast `cone`).
- **The forecast's fixed rule** (`ahead`): a straight line through the last twelve months at most by least squares, three months ahead; its range ± the months' own spread from that line × √(1 + h); said in words ("Likely between"); three months needed.
- **The spotlight's outlier rule** (`apart`): each reading less its mean over its spread; the member farthest from the middle stands apart (the first, on a tie). **The four corners' lines** (`quads`): at the middle member (the median) of each reading. Up is a second measure (`mx[0]`), else the change from the first month to the last (`pairs`).
- **The countdown's date** (`dd`, "YYYY-MM-DD"): the days from the latest month's last day, counted by arithmetic (`daysTo`); the rules read no clock.
- A heartbeat's light, a radar's breath and moons keep moving on the engine's clock (`loops`), still in a file; filled paths and curves stand in a file as plain shapes (columns, bars, lines). Checked by `tools/check-blocks.mjs`.
## More living blocks, wave 6 and the fifth batch: moments and words, rates and counts (plan steps L12 and L21)
The owner (observation 163): "All 56, in waves"; the fifth batch: "Add all four" (a live rate, one in so many, a stopwatch race, days of stock).
- Eleven more words of `KINDS` in `PORTAL.blocks`: Moments and words (`sent`, `hit`, `record`, `few`, `smalls`, `lamps`, `stars`) and Rates and counts (`rate`, `onein`, `watch`, `stock`), each one rule of `DRAW` and `READ`, an `ART`, a size, a time (`MO_S`), a line of the register and a Help entry; the gallery's two families; a kind's word never a chart form's (`few`, never `pareto`; a Pareto brought to life is `few`).
- **The sentence's fixed patterns** (`phrase`): the first month against the latest by the register's frames `blkRise`, `blkFall`, `blkHeld` (within half a per cent: held), then the member that leads the latest month (`blkLead1`); no months: `blkFig`; in the language's frames; typed out letter by letter, whole in a file.
- **A target hit** (`aim`, `hitOf`): the target typed against the whole; else the latest month against the month before; a burst of light only as it passes, never in a file (the file keeps the figure, not the celebration).
- **The board's thresholds** (`lampOf`): with a target typed, green at or over it, amber from 90%, red under; else by rank of the latest figure, the top third green, the middle amber, the bottom third red.
- **A record** (`recordOf`): the best month before the latest; **the vital few** (`fewOf`): the members largest first, the few that reach 80%; **stars** (`starsOf`): 5 × the figure over its target (a figure of five or less with no target is a rating); **a live rate** (`rateOf`): the latest month's figure over its days counted by arithmetic, a day (else a week, else the month), a clock running a day in ten seconds on the engine's clock (`loops`), still in a file; **one in so many** (`oneIn`): the largest share as 1 in N, two to twenty; **a stopwatch race** (`lapsOf`): the smallest finishes first, the dial a round figure; **days of stock** (`stockOf`): the target typed, else the whole, over the pace a day of the last three months. The rules read no clock. Checked by `tools/check-blocks.mjs`.
## More living blocks, the second batch, wave 1: ordinary data (plan step L14)
The owner (observation 163): "Add all 24" (the second batch: a gap that closes, a head-to-head, ranges that breathe, an iceberg, balloons that rise, a photo finish, a medal table, a donut that pulls out a slice, a puzzle that assembles, a wall built brick by brick, a crowd of a hundred, circles within circles, tree rings, among them).
- Thirteen more words of `KINDS` in `PORTAL.blocks` (`gap`, `h2h`, `band`, `ice`, `balloon`, `photo`, `medal`, `slice`, `puzzle`, `brick`, `crowd`, `nest`, `tring`; `WL14`), each one rule of `DRAW` and `READ`, an `ART`, a size, a time (`MO_S`), a line of the register and a Help entry; they join the gallery's families they belong to (Change and comparison, Races and rankings, Parts of a whole, Time and rhythm), no family of their own; a kind's word never a chart form's (`slice`, never `ring` or `pie`; `nest`, never `bubble`).
- **Fixed rules, written once**: `twoOf` (the two largest members, by their wholes) for a gap and a head-to-head; `gapOf` (the difference in the first month and the latest of the last twelve; it closes when the latest is smaller); `h2hOf` (a round a month, the last twelve, each won by the larger figure, a tie no one's; no months: one round); `bandOf` (each member's lowest and highest month and where its latest stands); `iceOf` (the largest above the water, the others below; its share of the whole); `photoOf` (the margin between the first two, and its share of the second); `medalOf` (each month's top three take gold, silver and bronze; ordered by golds, then silvers, then bronzes); `sliceOf` (the member highlighted, `hi`, else the largest); `pieces` (twenty pieces, forty bricks, a hundred people dealt by `apportion`); `nestOf` (a circle's area its figure, the largest outside); `ringsTree` (a ring a month, the last twenty-four, its width its figure; the widest named).
- What a block cannot draw is said in one line (`why`): a gap, ranges and tree rings need two months; a medal table needs months; none reads a clock and none loops.
## More living blocks, the orange ones (plan step L13) and places and time (plan step L15)
The owner (observation 163): "All 56, in waves" (wave 7, the orange ones, last: a calendar that colours in, a clock of the day, beads that fall, ridges that rise, arcs across the world, a wheel of ties, a web that settles, circles that overlap, a plan that unrolls) and "Add all 24" (the second batch's places and time: a globe that turns, a map that fills month by month, countries that swell, a film strip of months, days since, a table of returning customers).
- Fifteen more words of `KINDS` in `PORTAL.blocks` (`cal`, `clock`, `beads`, `ridge`, `arcs`, `ties`, `settle`, `overlap`, `unroll`, `WL13`; `globe`, `mfill`, `swell`, `film`, `since`, `cohort`, `WL15`), each one rule of `DRAW` and `READ`, an `ART`, a size, a time (`MO_S`), a line of the register and a Help entry; they join the gallery's families they belong to (`LBF`: Time and rhythm, Parts of a whole, Places and connections); a kind's word never a chart form's.
- **What the engine's figures must newly give**: nothing; an orange block reads what it wants (hours, places, ties, overlaps, a first order) from the figures by a fixed rule and, when they lack it, says in one line what it needs (`why`). **What the chooser shows when the data lacks it**: it greys only what a description of figures tells (months, two months, two groupings), each saying why; a block that wants countries ranks lower without them, as the map.
- **Fixed rules, written once**: `calOf` (a cell a month, a row a year), `hourOf` and `clockOf` (hours read from members' names), `beadsOf` (a bead a unit up to sixty, else sixty dealt by `apportion`), `ridgesOf`, `linksOf` and `nodesOf` (ties of two groupings), `arcsOf` (ties between placed places), `settleOf` (120 fixed rounds from a circle, no chance), `vennOf` (members joined by "&", "+", "∩", "and"), `spansOf` (first month to last), `globeAt` (orthographic), `fillsOf` (running shares), `sinceOf` (the event rule: the date typed, else the last month past the Target, none: above zero; counted by `civil`, no clock), `cohortOf` (each member's first month its first order). A globe turns and dots travel the arcs on the engine's clock (`loops`), still in a file.
## More living blocks, stories and interaction (plan step L16) and work, money, customers (plan step L17)
The owner (observation 163): "Add all 24" (the second batch's stories: a what-if lever, a zoom from whole to part, a chart that changes shape, a story in steps, a checklist that ticks itself) and "Add all, cousins as looks" (the third batch's work and teams: a queue of tickets, a burn-down, a board where cards move, a relay of stages, seats on the bench; money: where a euro goes, a budget that drains, the break-even crossing, a snowball, pace to target; customers: a leaky bucket, a basket that fills, a wall of reviews).
- Eighteen more words of `KINDS` in `PORTAL.blocks` (`lever`, `zoom`, `morph`, `story`, `ticks`, `WL16`; `queue`, `burn`, `cards`, `relay`, `bench`, `spend`, `drain`, `even`, `snow`, `pace`, `bucket`, `basket`, `reviews`, `WL17`), each one rule of `DRAW` and `READ`, an `ART`, a size, a time (`MO_S`), a line of the register and a Help entry; two families of the gallery of their own (`LBF`: "story", Stories and interaction; "work", Work, money and customers); a kind's word never a chart form's nor an older block's (`cards`, never `board`; `bench`, never `seats`; `spend`, never `coins`).
- **The lever is the dashboard's what-if, one rule**: `leverOf` asks `PORTAL.fileplay.what` (each figure times 1 + per cent / 100); its per cent `wp` (−50 to 50, a whole number, none: +20) times its play, so a controller that drives the block's Plays (L1) drags the lever; its card's row What if (%). It offers that one formula.
- **A story's steps are its Pinned notes, one rule**: `storyOf` reads `nt` (each note's moment and member); the notes are drawn by the one rule of every block's notes, the block lights the member; none: the three largest in turn, each said by its name and figure.
- **The thresholds**: a checklist's goal is the Target typed, else the members' average (`ticksOf`); seats fill as far as the whole's share of the Target, else the target rule (`benchOf`); the break-even is the running total against the Target, else the first member's running total against the second's (`evenOf`).
- **The "runs out" rule** (`drainOf`): the budget is the Target typed, else the round figure above the months' whole; spent past it, the month it ran out; else what is left over the last three months' pace a month, counted on from the latest month (no pace: it lasts). A burn-down's scope is chosen the same way (`burnOf`).
- **Pace's sentence rule** (`paceOf`): the latest month's year so far, its pace a month and where that pace ends the year; at or past the Target (none: the round figure above where the pace ends) "On pace for"; else "Needed each month" over the months left; none left "Short by".
- **The orange ones say what they need**: a board reads statuses from the members' names (to do, doing, done; `statusOf`), a wall of reviews needs names of four words or more, at least two and half the members, not all ending in the same word (`reviewsOf`); without them each says so in one line (`why`). A queue's words are "A queue at the desk": "tickets" is a measure the phrase box reads.
## The last living blocks: sizes and time (plan step L18), classic charts and tables (plan step L19), pictures, journeys and maps (plan step L20)
The owner (observation 163): "Add all, cousins as looks" (the third batch's sizes and time: side by side to scale, one becomes many, a height chart; a week of petals, a weather strip, sun across the quarter, a timeline that zooms; the show's cousins: a curtain, guess then reveal, a flip card, a stamp, a magnifier, a wall of vital signs, signal bars, a crawl of sentences) and again for the fourth batch (classic charts brought to life: a box that opens, lollipops that pop up, layers that pile up, shares that rebalance, a rose that blooms, lines side by side, a swarm that settles, a punch card, a bullet lane; tables that live: a table that heats, bars inside a table; pictures: a shape that fills, tally marks, an abacus, a skyline; journeys and goals: a mountain to climb, levels reached, badges that unlock, a streak, laps of a track, dominoes; maps: pins that drop, a glow of density; and a style, not a block: Hand-drawn, among the one-tap styles).
- Twenty-seven more words of `KINDS` in `PORTAL.blocks` (`WL18`: `toscale`, `many`, `height`, `petals`, `weather`, `sunq`, `zoomtl`, `vitals`, `signal`; `WL19`: `layers`, `rebal`, `rose`, `bartab`; `WL20`: `shapef`, `tally`, `abacus`, `skyline`, `climb`, `levels`, `badges`, `streak`, `laps`, `domino`, `pins`, `swarm`, `punch`, `glow`), each one rule of `DRAW` and `READ`, an `ART`, a register line and a Help entry, registered into the tables from one table `LBH` (a kind's family, what it asks of a page, its first size, its own time, whether it needs two months), in the gallery's families: Change and comparison, Parts of a whole, Time and rhythm, Places and connections, Rates and counts, and two new ones, Classic charts and tables, Pictures and journeys.
- **Never a second drawing**: what a chart form or a block already draws is offered in its family under its own name (`INFO` with a family): lollipops are racing bars drawn as lollipops, lines side by side are the small charts drawn together, a bullet lane, a table that heats and a box that opens are the chart's own forms (`bullet`, `heat`, `whisker`), placed through the chart's own chooser. The curtain, guess then reveal and the flip card are LO1's entrances, a stamp by a rule is LO1's stamp, Hand-drawn is LO1's one-tap style: offered where they are, not built again. The magnifier and a crawl of sentences as the ticker's look are not built in this step.
- **Fixed rules, written once, no clock and no chance**: `weatherOf` (sun above 3% on the month before, rain below −3%, else cloud), `signalOf` (the figure's share of its target; five bars), `rebalOf` (each member's share month by month), `tallyOf` (a mark a unit up to sixty whole units, else forty marks' worth, `nice`), `lapOf` (a lap the target typed, else a third of the figure), `streakOf` (a month counts reaching the target typed, else rising on the one before; the run to the latest), `swarmOf` (each member's figure each month a dot across by its value, stacked so none overlaps). A shape that fills keeps its one icon (`ic`, through `PORTAL.icons`); levels are fifths and badges quarters of the target.
## Abilities across every living block (plan step LO2, first part)
The owner (observation 163, the fifth batch): "Bring a chart to life" (one click turns a chart into its living block and back), "Blocks that listen" (a member pointed at in one lights in all), "Suit the figures first" (the gallery ranks the blocks that fit the figures and says why another cannot be used), "Compare, small form, says itself" (a compare switch on any block, a compact form for small tiles, a plain sentence under each block). Observation 201 governs where they stand: "Do not change the chart or the window design. The only ask is to make non-relevant charts not selectable. Don't change the UI design."
- Pure rules of `PORTAL.blocks`, asked by every screen: `alive(d, about)` (the block a chart's description becomes) and `chartOf(q)` (the way back; the block keeps the form it came from as `cf`); `suits(kind, about)` → `{ ok, score, why }`; `small(q)` (a tile's block alone: its names' labels, shares, notes and stamp go first, then its title; the values are kept); `cmpOf`, `sideOf`, `compared` (a block's `cmp` "yr" or "ms" and `cs`; the switch is marks of the block with `hit`; the side shown is the moment's `t.cmp`); `sentence(q, F, frames)` (a block's `sy`; four frames of the register in three languages).
- **Blocks that listen** is one listener of the page in `canvas/moving.js` on the marks' own `data-mb` (ST2's naming rule, `partName`): pointer over and out only, in the slide's or the dashboard's own root; nothing is kept and no click is taken.
- Never a second rule of any of these in a screen; a new ability of every block is a rule here and an option of `OPT` with its line in the register.
## A living block for every chart form (step LB-I)
The owner (observation 339 (a)): "Why is 'Bring to Life' not available for all charts?"; chosen: "Give every chart one" (a living block for every chart form, tables, lists and month-only charts included).
- `alive(d, about)` names a kind for every chart: `ALIVE` gives each of the engine's 36 forms the blocks that read its figures best, in order; the first the chart's own figures can feed (`suits`, asked of the chart's measures and groupings with the page's months) is the one; where none can, the shape of the figures decides (a grouping: racing bars with months, a podium without; months alone: a line; one figure: a count). "" only for no description.
- The table of forms and their blocks is `docs/briefs/LB-I-build.md`; no new kind was needed (each shape has an existing block that reads it). A new chart form adds its line to `ALIVE` in the same step.
- A slide's "Bring it to life" asks `alive` of the description as its page reads it (`e.as`), the same the chart's card asked (`editor/blocks.js` `chAlive`); `tools/check-blocks.mjs` holds every form in every shape of its figures reading without "too little"; the walkthrough block "LB-I: a living block for every chart form".
## A Compare switch and a Stepper (plan step CT2)
The owner (observation 174): "C1 switch + C2 stepper". Two more words of `PORTAL.motion`'s `KINDS`: `switch` (exactly two words, one of them on) and `stepper` (whole numbers between two limits, one at a time: `step`). Two followers that keep no from and to (`NOAB`): `side` (a living block shows the side its driver stands on: one rule with the block's own Compare switch, the mover hands it to the block as `t.cmp`) and `top` (a block or a chart shows as many members as its driver says: a block's `top` or `tn`, a chart's own "Largest only", for the moment). A new controller is a word of `KINDS`, a branch of `ctl`, of the mover's `ctlBuild` and of the file's `still`, and a line of the register. Checked by `tools/check-motion.mjs`.

## Madav's own shapes, wave 3: shapes with depth and symbols for work (plan step SH10)
The owner (observation 172, the second round): "Shapes with depth" and "Symbols for work", chosen with the warning "Just make sure you're
not confusing shapes with icons"; Symbols for work: "Shapes, apart from icons"; observation 236: "Drop the duplicates"; observation 238,
with a gradient or picture fill: "Front keeps the fill" ("the front face shows the gradient or picture; the side faces take the fill's
main colour, lighter and darker"). Nineteen shapes in two families, each ONE line of `OWN1` (`canvas/ownforms.js`): Shapes with depth 9
(Stacked discs, Prism, Pyramid, Cone, Ball, Podium, Lifted card, Folded ribbon, Solid arrow) and Symbols for work 10 (Server, Person shape,
Team shape, Screen shape, Lock shape, Queue, Message, Timer, Building, Globe shape); 233 shapes in twenty-one families. A depth shape is
ONE free form: its silhouette (the runs with no tag, the front) and its faces (a run's `sh`, one of SH1's four tags `lt`, `ltl`, `dk`,
`dkl`); the free form keeps them as `fs` beside `fp` and `fq` (one entry a run, "" or a tag; none: no `fs`; the cleaner and the store's
strict copy keep a tag they know); `geom("free")` draws the untagged runs as the one even-odd path and each face as its own path with
its tag, laid over by ONE table of shades, `PORTAL.canvas.SHADED` (white or black at the format's two strengths, 40 and 20 per cent; the
renderer and the file's reader ask it, never a second table). With a gradient, a picture, a texture or a pattern the front wears the
fill and a face is filled with the fill's main colour (`f.fill`) before its shade. A symbol's marks are holes of its one form (even-odd),
never an icon; nothing of the two families stands in the icon picker. Left out, the same form as a preset: Cube, Tower and Tile (the
Cube in another box), Cylinder (the Can), Cloud service (Cloud shape), Database (Flowchart: magnetic disk), Document (Flowchart:
document), Folder (SH3's Folder tab), Decision (Flowchart: decision); kept though its outline is an oval's: Ball (shaded as a solid, no
preset has it). Change shape lets a form's faces go with its points (`fs` with `fp`), and the panel is made again for the new form's
cards. A new depth shape is a line of `OWN1` whose runs say `sh`, a line of `SHAPES` and of the store's list.

## Shapes that know a figure or their words (plan step SH7)
The owner (observation 172, ideas 5 to 7, chosen): "Any shape fills to a figure", "Shapes fit their words", "Callout keeps pointing";
observation 238, which figures: "Any dashboard's" (every KPI of every dashboard and page, this one's first; it stays live and follows that
page's filters); a deleted target: the tail stays where it was. Three rules, none a second engine:
- **A shape that fills to a figure** keeps `kf` ({ from, kpi } as a living block keeps them, `tg` its own target, `v` its share while no
  page is named, 0 to 100), cleaned by `PORTAL.blocks.shapeFig` and the canvas (a page and its description as a block's); its share is
  `PORTAL.blocks.shapeFill(kf, F)`: the counting figure (`F.all`) against the gauge's target (`target`), its figures read by the canvas's
  `blkFigs` with the page's lenses (its filters). The renderer hands the shape `lv` (0 to 1); the drawing lays its filled paths again inside
  the lower share of its box and leaves the rest pale (`LV_PALE`, 25 per cent); with no words of its own the shape says the figure. A line
  takes none.
- **A label that fits its words**: a line of `OWN1` that says `grow` ("w": across; "wh": both ways, a badge) is as wide as its words need on
  one line, by one rule `own.fit(q, tw)` in the form's own room (its words' box less its insets `f.ins` or `pad`), never narrower than high;
  `own.grows(kind)`. Pill shape, Tag, Ticket, Pennant, Ribbon arrow and Soft chevron grow across; Rosette, Burst seal and Wavy seal both
  ways. A tag's point, a ticket's notches, a ribbon arrow's head and notch and a chevron's point are drawn in the box's own unit by its
  height, so they keep their size at any width (`real`); a chevron's corners by a length (`oRoundBy`). Placed from the Shapes window such
  a shape is `fit` "grow" and `wrap` "none"; the editing screen measures the words and asks the rule as they are typed, the shape's middle
  where it stood.
- **A callout that keeps pointing**: `PORTAL.canvas.tail` (`of`, `at`, `to`): the tail is the callout's own adjust values (the four wedge
  callouts' pointer from its middle, the twelve line callouts' line end from its corner), turned and flipped with the callout; what it is
  joined to is `tj` (a thing's id and one of its dots, cleaned as a line's end, never itself, only on a form with a tail). The editing
  screen's one joining pass (`rejoin`) brings the tip to the dot as the thing stands now; the thing gone or hidden, or the callout changed
  to a form with no tail, the join goes and the tail stays where it was. Dropped on a thing's dot the tail joins it; dropped elsewhere it
  is free; while in hand the joining pass leaves it alone (`E.tailHeld`).

## A chart's and a living block's box and words on a slide (plan step OL1; decision 2454)
- A chart, a linked chart and a living block of a slide keep `f` as every thing does (`canvas/objects.js`, `fmt`); since plan step
  OL1 the renderer dresses them with it (`tileLook` in `canvas/renderer.js`): its fill, border, corner and effects by the one
  `boxLook` a text's box wears, its family and its colour set on the thing so the words the page's engine draws in it inherit them.
  A thing on which nothing is set is drawn as before. The cards are the pane's Typography, Fill, Border and Effects (`tileLookSecs`).

## A tile's thing, one look, one Undo (plan step OL2)
- `PORTAL.canvas.thingTile(node, q, o)` (`canvas/renderer.js`) draws a text or a picture thing into a dashboard's tile at `TILE_PX`
  pixels an inch (the renderer's `o.tile`: no box of the thing's own, the tile's box is the tile's); `tileThing(it, o)`
  (`canvas/files.js`) gives an old tile's thing (`ob`, with `title` and `memo` where the tile keeps them), `tileLook(fx, th)` a tile's
  look as a thing's, `picDims(src)` a picture's size. A second text or picture drawer is never written.
- The look: `fmt` cleans one set of fields for a thing's `f` and a tile's `fx` (`oa`, `acc`, `oth` among them); `lookRead(look, base)`
  and `lookWrite(look, k, v, base)` are the one reader and writer; `colour` accepts the canvas's names and a page's own
  (`PAGE_INKS`: title, tx, tx2, s2, s3, warn, bad), and `palette` holds a colour for every name. The store's twin
  (`functions/api/store.js`: `CV_NAMES`, `CV_F_NUM`, `CV_F_COL`) is changed together with it.
- A live chart's own colours are values of its look (`f.acc`, `f.oth`, `f.oa`); `c1`, `c2` and `a2` on the chart are converted once in
  `obj`. A chart linked to a table and a living block keep `c1`.
- The format ribbon (`templates/ribbon.js`, `PORTAL.ribbon`, `#shell-ribbon`, its styles) is deleted from the codebase: the
  component's own window was the last place that showed it.
- **One drawing of a box's look (decision 2519).** `boxStyle(f, o)` in `canvas/model.js`: values in, style declarations out
  (`{ box, title }`): the fill (a gradient of two, its transparency), the border, the padding, the corner, the shadow and the
  effects (a shadow with its size, an inner shadow, a glow), a chart's own colour and the others', the family and colour of every
  word in the box; the title's size, weight, style, highlight and alignment. `o` is how the place writes a colour (`paint`), a
  point, an inch, a corner, the title's size, a font family, its own shadow, the two weights and the box's shorter side. The
  renderer's `tileLook` and the dashboard engine's `fxOn` are the two askers; nothing else dresses a chart's box.

## Undo as a list of changes (plan step OL-2p)
- `PORTAL.history.picture(parts, rest, before)` gives `{ p: { key: text }, r: text }`: `parts` each thing's values as text under its
  key, `rest` everything else as one text; where `before` (the picture made last) holds the same text for a key, the very same text
  is kept, so the steps of a line share what did not change and a step holds only what changed and the order.
  `PORTAL.history.changed(a, b)` gives `{ keys, rest }`: the keys whose text differs or that only one picture has, and whether the
  rest differs. Pure; the line (`make`) does not know a picture from any other state.

## One controller on several slides (plan step CT1, its slide part)
- The owner (15 December 2026, observation 239), asked how the user says which slides one controller stands on: **"A row in its
  card"**: the controller's card has "Stands on: This slide / These slides…"; choosing slides shows it on each, one position shared.
  SC-C's note 4: "choosing slides shows it on each slide of the presentation, one position shared and carried as the show moves on,
  so things on each of those slides follow it."
- **How it is one**: the controller itself stands on each chosen slide, a thing of that slide like any other (so the things there
  follow it by the motion engine's own rule, `held` keeps them, and a presentation file needs nothing new). The controllers that are
  one share a key: the first has its own (its id's letters), each one put on another slide keeps it as `sh` (`PORTAL.dctl.bond`);
  `sh` is the one new value a controller keeps, through its own cleaner `PORTAL.motion.ctl`. The pure rules are
  `PORTAL.dctl.standCan`, `standOn`, `standPut`, `standDrop`, `standSync` and `VALS` (what is one across the slides: its kind, name,
  range or values, start and seconds; each keeps its own place and size).
- **The row** (`standRow` in `templates/editor/motion.js`; its label reads "It stands on", because "Stands on" is a block's Compare
  switch row with other words in French and Spanish): shown in a presentation of two slides or more; it says "This slide" or
  "n slides"; its menu (the one menu) lists the presentation's slides by number and title, this slide ticked and still; a tick puts
  the controller on that slide (same place, six a slide), a tick taken away takes it off there. Each is
  `PORTAL.shell.slides.stand.set(slide, controller, other slide, on)`: one step of the presentation's own history (`histDo` with
  `edits`, as Apply to all slides), taken on the editing screen's line as `{ hist: 1 }`, so Undo and Redo give it back.
- **Its values on every slide**: as a slide is kept (`slEdKeep`), each controller on it that stands on other slides of the same
  presentation writes its values there (`slStandSync`); Undo on one slide is therefore followed by the others at the next keep.
- **One position**: the one mover (`templates/canvas/moving.js`) keeps where the controllers of a key stand (`mover.shared`) and
  gives it to each as its slide is drawn, read or presented; only for a key seen on a controller put on another slide (`sh`), so a
  controller alone on its slide starts anew when the slide is left, as before; a show that begins lets every position go
  (`present/show.js`). A controller that reads a chart's months or the slide's looks stands on its own slide, said in words.
- Checked by `tools/check-dctl.mjs` (part 10), `tests/test_dctl.py`, and the walkthrough block "One controller on several slides".
## The one mover moves a dashboard's tiles (step OL-3, first part)

The owner (observations 247, 253, 274): one code for both surfaces; motion on a dashboard "On opening and on its step". `mover(o)`
(`canvas/moving.js`) takes `o.tile` ({ sel, attr, tint?, look? }): the things it is given are found by `sel` in the place of a
slide's `.cv-o[data-cv]`; a place across or down moves a tile inside its own cell (`translate`), never `left` and `top`; what time
drives begins, a tile, when it is first seen (`seenAt`, an observer of its own; the engines' `drive.from`, a thing's own beginning in
`motion.js` and `recipes.js`), once; `again(ids)` plays those from their start; a click on a tile is never eaten. `thingTile`
draws a shape and an icon at their own proportions, as a picture. `enterCan(way, "tile")` is true for every way. The full text of
the step: `docs/reference/kpi.md`.

## A tile's looks and click by the canvas's own rules (step OL-3b)

The owner (observation 274): "it should be one core". `onOf(v, o)` (the cleaner of what a click does) is asked for a tile with
`o.tile` and the tile's id rule (`o.id`): the things are tiles, a click may go to a tab of the dashboard (`ON_TAB`, `to` the tab's
name) and never along a presentation; asked for a slide's thing it answers as before. `trigger` follows a go to a tab as any go
(whoever asked goes there). The mover started for tiles (`o.tile`) wears no look (`worn` returns the list: the grid lays the
tiles), stands in the look in hand when it is not on its way, and hands each frame's values to `o.tile.look`. `PORTAL.looks.can`
takes a tile (`q.tile`): its place and size in the grid's units, never a turn. The full text: `docs/reference/kpi.md`.
## A tile's id as a controller's (plan step CT1c)
- The motion engine's cleaner (`PORTAL.motion.clean(m, kind, o)`, `byOf` in `templates/motion.js`) takes a controller's id that is a
  dashboard tile's id (letters, figures, `_` and `-`, forty at most) only when it is asked for a tile (`o.tile`); asked for a slide's
  thing it takes a slide's ids alone, as before. Nothing else of the engine knows a tile: `state` and `wear` are asked with the
  tiles as things (`PORTAL.dmove.follow`, `worn`; `docs/reference/kpi.md`, "A tile follows a controller by itself").

## A line that pulses (step OL-3d; a figure across its mark, "Alerts that move", out of the code by step CL7)
`PORTAL.canvas.linePulse(node, o)` (use 4, "pulsing in the direction of the effect when a filter changes"): on a line as the
canvas drew it, a short stroke runs once from its first end to its second and is taken away (`PULSE_MS`; `o.at`: it began that
long ago); nothing with reduced motion. A slide's joined lines pulse when what its charts are filtered to changed since it was
last drawn; a dashboard's connectors when its page's filters did.

## A text's box on a tile (step AF-D; the audit AU2, finding F9, row 11)
The audit (AU2): "On a tile its box is drawn a second way, and a gradient or pattern set in the Box card is not drawn."
- A dashboard's text tile wears its text's box, drawn by the renderer's own `boxLook` (the slide's: a fill, a gradient of two or of
  its own stops, linear or radial, its transparency, the border, the corner, the padding, every effect) on the tile itself:
  `PORTAL.canvas.thingTile(node, q, { box: tile })`; the words' own element draws no box. The list of values taken off a tile's
  box (`TILE_BOX`) and the engine's second drawing of it (`thingBox` in `widgets/window.js`) are deleted.
- A picture's border, corner and effects are drawn on the picture as on a slide; its tile wears nothing of the thing.
- A page's downloaded file writes the text's box from the same drawing (`PORTAL.fxFile`: `thingTile` on a node out of sight).
- Checks: the walkthrough block "AF-D" (a radial gradient of its own stops, its border, corner and glow on the tile; light, dark, French).
- **A text tile's Note (observation 361, 20 December 2026, BX6)**: the Norvelo session: "a text's Note line (the right pane's Leads to >
  Note, 'A line under it'): kept in the panel, shown nowhere when the page reads." A dashboard's text tile keeps its thing's `memo`
  (`thingClean` drops it for every other thing of a tile); `thingTile` lays it right under the words and counts it in the tile's height;
  `PORTAL.fxFile` writes it as a line of the role `by` (small, grey), so the file's viewer draws it with no code of its own.

## Any shape as a window (plan step SH8)
The owner (observation 172, idea 8, chosen with ideas 5 to 7): "Put a picture, a chart or a live object inside any shape, a blob or a star as
well as a circle, and move it behind the window to frame it"; "In a file: A picture cropped to a shape is the format's own: exact. A chart or
a live object in a window is a still picture, and the download says so"; "Hard: A chart's marks cut by the window's edge cannot be pointed
at. Words flowing inside odd shapes are not part of this." Decisions 3010 to 3016:
- **3010 One rule, `PORTAL.canvas.win`** (`canvas/window.js`): a picture, a chart, a live object or a living block may keep a window, `wn`
  ({ p, av } of any shape of the gallery, a shape by rule with its dials, or a free form `p: "free"` with `fp`, `fq`; never a line or the
  plain rectangle), and a chart, a live object or a block `wo` ([across, down, zoom]: -1 to 1 of its width and height, 1 to 4), cleaned
  by `win.clean` and `win.move` in the one cleaner of a thing (the store's strict copy `cvWin` for a picture of a theme's canvas). The
  window is the form's filled outline that has no face tag (`win.path`): a depth shape is its silhouette.
- **3011 A picture moves behind its window by its own crop** (`crop`, the Crop mode on the slide), never a second value, so a file holds
  it exactly.
- **3012 The renderer** (`winOn`) clips the thing's box to `win.path` (`clip-path: path(evenodd, …)`), lays `win.inner` on what shows
  through, and draws a picture's border along the outline; never a second drawing of a chart, a page or a block.
- **3013 A presentation file**: a picture is the format's own picture with the window's form as its geometry (`winGeom`: a preset by
  its name and adjustments, a shape by rule as `own.file` writes it, a free form as one custom geometry, faces left out); a chart, a
  live object and a block are a still picture cut to that geometry, what shows through as the picture's crop (`winCrop`, a negative crop
  room round it); the download says so once a slide ("what shows through a shape's window (a chart, a live object, a block) is a still
  picture", `wins`).
- **3014 The editing screen**: the card Window (`wnSec`, `editor/window.js`) of a picture, a chart, a live object and a block: Shape opens
  the gallery of every shape, None first (`wnGal`); a picture's Behind it (Move the picture: the Crop mode); a chart's, a live object's
  and a block's Across, Up and down, Zoom. A shape and one such thing chosen together: the card Window's "Into the shape" (`wnInto`): the
  thing takes the shape's form, dials, points (a flipped shape as its own points, as it shows), place, size and turn and its place in the
  order; the shape goes, a line joined to it stays where it is, free. One step of Undo each.
- **3015 Where it is allowed**: the core engine's row `shwin` (group Look and words, the capability `deck:window`); the card `shwin` of
  `PORTAL.cards` (`CARD.shwin`), the same row on a slide and a dashboard: a dashboard's picture tile takes it by the canvas's own thing;
  a dashboard's chart tile and block tile have no maker of the card yet (their panel is the dashboard's own, `editor/dashpanel.js`).
- **3016 What it does not do**: a chart's marks cut by the window are not pointed at; words do not flow inside odd shapes; a file read
  back does not bring a picture's window back as a window.
## Madav's own shapes, wave 2, and the Window card on a dashboard (plan step SH4)
The owner (observation 172): the 95 new shapes, chosen "all eight families" (Diagram pieces 13, Frames and windows 9, Annotations 9, Living
shapes 9 are the second wave); observation 236: "Drop the duplicates"; observation 274: every capability built once for every surface;
observation 323: on a dashboard a shape is its own tile, shown as a tile. Decisions 3120 to 3127 (next free 3128 of the block 3120 to 3139):
- **3120 Thirty-nine, not forty**: the Sticky note is the format's Folded corner (`foldedCorner`), so it is left out by observation 236.
  Kept, though near a preset, because each carries what the preset lacks: Ring part and Pie slice (Parts and Which one, so the parts fit
  one whole), Pyramid layer and Funnel slice (Layers and Which one), Gear shape (any number of teeth, the presets have 6 and 9).
- **3121 One line of `OWN1` a shape**, the four families after wave 1 (`Arrows and flows`) and before wave 3 in `SHAPES`; names that are
  no word the app uses otherwise (Gear shape, Target shape, Spotlight mark, Switch shape).
- **3122 Pieces that fit each other**: a ring's or a pie's part is drawn in the whole ring's box, a layer of a pyramid or a funnel as wide as
  the whole; so a part dragged onto another snaps to the same box, and layers edge to edge, by the canvas's one rule of lining up
  (`PORTAL.canvas.snap`), with no rule of their own.
- **3123 A frame's opening**: a line of `OWN1` may say `hole` (parts of the box, and a form where the opening has one: the arch's
  `archShape`); `own.hole(q)` gives it in inches (none for a frame turned or flipped). Into the shape (`wnInto`, SH8's card) with a frame:
  the thing chosen with it takes the opening's place and size, stands just behind the frame, and the frame stays.
- **3124 The look a shape is placed in**: a line may say `look` (`own.look`), which the editing screen's one maker of a new shape's look
  (`newF`) takes: an annotation drawn as a stroke, no fill, in the hand-drawn look of SH6 (`hw`); the tape and the marker see-through.
- **3125 A living shape's level**: its dial with `lv` (`own.level`); a shape that fills to a figure (SH7's `kf`) sets that dial from the
  figure's share (`own.lived`) instead of rising over it, in the renderer and in a presentation file (a plain freeform at that day's
  figure, the figure as its words when it has none); the part not reached a lighter face (`lt`), the part reached the front or a darker
  face (`dk`); the pulse breathes on the motion engine's follower (`breathe`).
- **3126 The card Window on a dashboard's chart tile and block tile** (left out by SH8, decision 3015): the tile keeps `wn` and `wo`,
  cleaned by the window's one rule in the description's cleaner (`winKeep`, `lines.js`; a chart of another source in `foreign`), carried
  by every rewrite of the tile (`fxKeep`, `ownSet`, the opening set); set through `O_DASH.api.win(k, v)` (`winSet`), one step of the
  dashboard's Undo (a slider's burst one); drawn by `PORTAL.canvas.win.tile` (the body masked by the window's outline on a box of 100
  stretched over it, what shows through moved and drawn larger), never the tile's card or head; the editing screen's card is the slide's
  (`wnTileSec`, the same gallery `wnGal`), where the core row `shwin` allows it.
- **3127 What it does not do**: a puzzle piece's tab does not lock into the next; Into the shape on a dashboard is not offered (a shape
  is a tile of its own there); a frame turned keeps SH8's rule (the thing takes the frame's own form).
## A dashboard's steps changed by the slide's own code (plan step AF-B, its first part)
The owner (observations 249 and 274: one code). A step's colour (a theme colour's name where it is one of the theme's, `tokOf`; a
hex else), a name's length (`LIMITS.step`), the lists of kinds (`OUTS`, `STEP_TMS`, `ENTERS`) and every cleaning are the canvas's
own on a dashboard too: the slide's makers change the dashboard's strip and tiles handed as things (`editor/steps.js`, the
adapter), and `PORTAL.dsteps.keep` makes them safe with the canvas's cleaners (`obj` for the strip, `enterClean`, `partClean`).
The timeline's reading order and track ask `stepRead` and `stepTrack` with a dashboard's tiles as things (`PORTAL.dsteps.read`,
`track`, `part`, `set` and `pace` are deleted). Nothing types a list of kinds a second time.

## One drawer and one player for steps on both surfaces (plan steps AF-B2 and AF-B3; decisions 3050 to 3069)
The owner (observations 249 and 274: one code, one way of drawing; 327: "Same card, follows tiles"). The audit's finding F1.
- **One drawer of the strip**, `stripDraw(n, q, c)` in `canvas/renderer.js`, above the renderer. A slide's drawing asks it with
  its own measures and colours (`stripOf` is one line). A dashboard asks it through `PORTAL.canvas.stripTile(q, { ink, icon })`:
  there (`c.tile`) the strip is a row of the page with no height of its own, its chips also wear the page's class names so the
  page's stylesheet dresses them in the app's colours (a step's own colour as `--wg-sc`), and an arrow stands either side
  (`cv-arr`, `data-way`). What a chip says (`data-step`, `data-s`, `data-nt`, `data-sl`) and what the strip says (`data-steps`,
  `data-out`, `data-play`, `data-s`, `data-tm`) are the same on both: `stepShow` and `stepper` read nothing else.
- **One writer of a thing's steps on its node**, `PORTAL.canvas.stepMarks(node, q)`: `data-shows`, `data-se`, `data-pk`.
- **One laying**, `stepShow(root, at, o)`: `o.tile` { sel, attr, grid } says how a dashboard's tiles are found in `root` (the
  page's board). The rule, the entrances, the parts pointed at, the chips and the spotlight are the same lines; only how a way is
  worn differs: a tile says it on its node (`data-st`) and the page's stylesheet dresses it, a slide's thing is given its opacity
  and its glow. `o.spot` false: the spotlight step is switched off there.
- **One player**, `stepper(o)`: `o.tile` as above; `o.opts()` what every laying is asked with, asked each time; `set(id)` the step
  chosen with nothing laid; an arrow of the strip walks one step on or back, back from the first to none; `change(at, playing,
  shown)` is told with what `stepShow` answered. A tile's own click stays the page's.
- **A spotlight step on a dashboard**: a step's `sl` keeps there its shape `f` and, as `w`, how large the light is against its
  tiles (1: just round them; `x` and `y` are 0: no place is kept, the tiles flow with the window); `PORTAL.spotlight.round(boxes,
  sl, pad)` gives the light round the step's tiles as they stand: a circle through the corners of their box, an oval through
  them, or a box round them (its corner a tile's), `ROUND_S` its least, its most and what a new one says. No `sl`: a box.
- A new look of a step is a rule of `stripDraw` and `stepShow`, a new way of walking a rule of `stepper`; never code in a screen
  or in the page's engine.

## Live figures in sentences (plan step Y1; decisions 3030 to 3039)
The owner (observation 95, idea B: "Live figures in sentences"; observation 158, chosen "Any dashboard's": "every KPI of every
dashboard and page, this one's first; the figure stays live and follows that page's filters").
- **What is kept is values**: a run of a text's paragraph may carry `fg` (`{ from, kpi, i }`: the page it reads, the KPI's description
  as a chart keeps it, its own id) beside its words, which are the figure as it was last written; the canvas's run cleaner keeps it only
  through `PORTAL.figs.clean` (`templates/figs.js`), never a field of its own.
- **One rule says what a figure shows**: `PORTAL.figs.live(paras, now)` (each figure as its page writes it now, kept once a paragraph,
  the paragraph spelled from its runs) with `PORTAL.figs.now(fg)` (the page's engine, `PORTAL.farWake`, its `figs(it, false)`: the
  page's own filters and its one number rule, the millions setting with it; null where the page is not at hand, so the kept words
  stand). The renderer, a presentation file (`body` in `deckfile.js`: the value as of the download) and a page's downloaded file
  (`PORTAL.fxFile`) ask it; a drawn figure says which it is (`data-fgk`, `PORTAL.figs.mark`) and is written anew when a page is shown
  or a click anywhere changes a filter (`PORTAL.figs.paint`), never while it is typed.
- **Typed as one piece**: on the editing screen a figure is not typed into (`contenteditable="false"`, a point beside it); a letter
  typed beside it takes its look, never the figure (`splice` drops `fg` from the look carried on).
- **Pure rules and their check**: `clean`, `text`, `live`, `of`, `entries` (the menu's list: every KPI of every page, this dashboard
  first), `find` (the phrase box's own fold and stem); `tools/check-figs.mjs`, `tests/test_figs.py`; the walkthrough block "Y1".

## Callouts on data points (plan step Y2; decisions 3040 to 3049)
The owner (observation 95, idea E: "Callouts on data points"; observation 158, chosen "Hide, come back": "the note hides while its point
is filtered out and reappears when the point is back; a small mark on the tile says a note is hidden").
- **What is kept is values**: a chart's `co`, at most six notes `{ p, t }`: the point by the canvas's one naming rule (`partName`, a
  member as its grouping writes it, a month by its key), the note's words on one or two lines; cleaned by `PORTAL.callouts.clean`
  (`templates/callouts.js`) on a slide's chart (`canvas/objects.js`) and a dashboard's chart tile (`widgets/lines.js`, `heads.js`).
- **One rule says where a note stands**, `PORTAL.callouts.place({ box, mark, note, taken })`, for any chart form: above a column or a
  slice, to the right of a bar lying down, below where there is no room above, inside the chart's box and clear of the notes already
  placed; its arrow from the note's facing edge to the point. `ways(co, have)` says which stand and how many are hidden.
- **Drawn over the chart's own marks** by `PORTAL.callouts.lay(node, co)` (`.co-lay`, `.co-note`, `.co-arrows`, `.co-hid`), laid again
  whenever the chart is drawn again (a filter, a click on a mark); asked by the renderer (`chartOf`) and a dashboard's tiles
  (`widgets/reading.js`). A chart split into colours, or of two groupings, has no points (ST2's rule).
- **In a file**: a presentation file writes the chart as the page draws it, the notes with it as words; the portal as one file carries
  `shell-callouts`; a dashboard's own small viewer file does not draw them (known limit).
- **Pure rules and their check**: `clean`, `ways`, `place`; `tools/check-callouts.mjs`, `tests/test_callouts.py`; the walkthrough block "Y2".

## One thing-by-thing player (step AF-F)
- **The owner (observation 326, "Build all three for slides")**: `PORTAL.canvas.thingPlay({ ids, lay, secs, change, can })` -> `{ start, stop, on, at, relay }` walks a drawing that has no steps of its own, each thing in reading order for `secs` seconds (1 to 10, else 4), laid by the drawing's own `lay(id, fresh)` ("" when none), `relay()` after the drawing is made again; `readOrder([{ id, x, y }], row)` is stepRead's rule (top to bottom, two tops nearer than `row` on one line, then left to right). Asked by a dashboard's Play (tiles) and a slide's Play this slide (things); never a second timer of turns.

## A living sentence, then and now, a filter chip (plan steps TD1, Y5, Y8)
- **A living sentence (plan step TD1; the owner's observation 176, T1: "a figure in a sentence is dragged or a word pressed, the rest of the sentence and what follows worked out by a formula kept as values")**: a text keeps `lv`, values beside its words: `n` its figures by their order (`mv` one that may be moved, with `lo` and `hi`; `fm` one worked out by a formula) and `w` its words (`ch` the choices of one pressed; `fm` one worked out). In a formula the figures are A1, B1, C1… and the words A2, B2…; the formula is the tables' own (N15c's `tcalc`), never run as a script; a figure worked out is written as the figure it stands in for is (`PORTAL.homeplan.write`). Which figures may be moved: those its author marks "Can be moved", never one worked out. One rule, `PORTAL.living` (`clean`, `tokens`, `read`, `work`, `range`, `wire`); what is moved is the visit's; a presentation file writes the sentence as typed.
- **Then and now (plan step Y5; observation 95, idea G)**: a chart keeps `tn` ({ a, b }, a month "2025-03" or a year "2025" each); which periods are offered: the page's years (where it holds two or more) and its months; none chosen, the first year against the latest, else the first month against the latest (`PORTAL.thenNow.pick`). Drawn by `lay`: the chart's own page draws it twice, each under a view of its own whose month is the period, the one over the other, a slider wiping between them as L4's before and after; a file stands half wiped.
- **A mini-dashboard on a slide (plan step Y8; observation 95, idea L)**: no new kind: Chips (step L1) whose list is "All" and the members of one grouping, `fl` [page, grouping] kept by the motion engine's cleaner; pressed, `PORTAL.chipf.lay` puts the member into the view every live chart of that page on the slide is drawn under (the slide's lens, step OL-3c), so they answer together. Which filters a chip may offer: the groupings of a page whose live charts stand on the slide, never its months; the members by lines, the largest first, seven at most. On a dashboard the same Chips drive one grouping of the page (step CT1's `dv` "member"), asked of the row `chipf`.

## A slide's controller drives the slide's page filters (step AF-G2; AU2 row 26, observation 326; decisions 3240 to 3246, docs/plan-editor.md)
- **"Drives" on a slide is the filter chip's path**: a Slider, a Dial, a Play bar or Chips keeps `fl` [page, grouping] or [page, "month"] (`PORTAL.motion.ctl`, `DRIVE`), its list "All" then the page's months in order or the grouping's members; which kind drives a month or a member is the dashboard's one rule, `PORTAL.dctl.fits` (asked by `PORTAL.chipf.chip` and `drives`); `PORTAL.chipf.lay` puts the month (by its key, `monthKey`) or the member into the slide's view of that page, the view its page filters (`pf`) set; Chips ask the row `chipf`, the others `ctl`; no what-if on a slide (a dashboard's alone); never a second value or a second way of narrowing.

## The engine's twins made one (step AF-G, audit AU2 F8; decisions 3146 to 3151, docs/plan-editor.md)
- **One rule each**: a picture's size on a tile `PORTAL.canvas.picTile`; what a click acts on taken in hand `PORTAL.canvas.onTake`; a tile's click pressed by the one `stepper` (`things`, `go`: a step taken lets clicks go on both, decision 3055 replaced); the looks' in-between `lookLay` with `tile` and `lookUnlay`; a block that plays as it comes into view waits by the mover's first-seen rule on both.

## Steps that change the view, a recorded walkthrough (plan steps Y6 and Y7)
- **Steps that change the view (plan step Y6; the owner's observation 95, idea D: "a saved view or month per step, the charts animating"; observation 274: one code for both surfaces)**: a step keeps `vw` ({ f: { <page>: { months, F } }, v: a saved view's id }), cleaned by the canvas's `stepView` with the saved views' own rule (`PORTAL.sviews.take`), never a second one. A dashboard (`stepViewGo`, `widgets/kpi.js`) puts the filters of the saved view the step names (only its filters: its tiles and steps stay as the page has them), else the filters the step keeps for this page, through the page's own filter rule (`svb().set`); a slide (`stepView`, `views/lib/slide.js`) puts them into the views its live charts are drawn under, as a saved view is shown (`PORTAL.sviews.apply`). A step with no view leaves the filters as they stand (a walk builds its story); once the steps are let go the filters stand as before the first step that changed them; nothing is kept. The charts move between the two states: each mark that stood before is carried from its size to its new size (`PORTAL.canvas.markSizes`, `markMorph`: a column's part upright, a bar across; a new mark rises as a chart always does; nothing with reduced motion). The card "Step n's view" of the strip (`vwSec`): Take them as they stand (a dashboard's page filters; a slide's page filters, the bar above the slide), Saved view (a dashboard's views saved by name; a slide's views are this browser's, so a slide's step keeps filters only), As it stands (taken off); one Undo each; the core row `stepvw`.
- **Record a walkthrough (plan step Y7; observation 95, idea C: "clicks recorded as steps")**: on the editing screen of a slide and a dashboard, the strip's Steps card's "Record a walkthrough" (`recGo`, `editor/steps.js`); while recording each click that changes what is shown is a step: a filter chosen (the step keeps the filters, its charts or the tab's tiles lit), a thing or tile chosen (lit under the filters as they stand), a tab opened (its tiles lit); Stop (the top line's `ed-rec-stop`, or the same button) keeps them after the strip's steps (its steps that held nothing let go), nine at most, one step of Undo. **Where a recording is kept and how it is edited (the row's open question, decided by the simplest rule)**: it is the document's steps, edited as any step (named, coloured, timed, its view and things changed in their cards), played back by the one player (the strip's play, Play this dashboard, presenting); the core row `rec`, on both.

## Shapes that multiply and move; ready-made diagrams, grounds, patterns and dividers (plan steps SH9 and SH11; decisions 3200 to 3215)
The owner (observation 172, idea 9: "One shape with a count: five steps, a ring of six, a staircase. Change the count and all of them make
room; each holds its own words"; idea 11: "A line that draws itself as the slide comes in, a ring around a figure made as if by hand, a
connector whose dashes flow the way the work flows, a dot that pulses where to look", "It must run on the motion engine already built
(steps, When … then), never an engine of its own"; the second round, Ready-made diagrams: "A whole diagram placed as one shape with a
count ... Each part is an ordinary shape that holds your words ... In a file: a group of ordinary shapes", and Grounds, patterns and
dividers: "Density and size are dials; each wears the design theme's colours. In a file: editable shapes, grouped (a dense pattern as one
freeform)"; observation 274: built once for slides and dashboards; observation 323: on a dashboard a shape is its own tile).
- **One shape with a count (decision 3200)**: a ready-made diagram is ONE shape by rule (`OWN2`, `canvas/ownforms.js`): its first dial is
  the count (`adj1`, "How many"), so the cleaner, the store's strict copy, Undo, Copy, Change shape, connectors and the right bar's Dials
  take it with no code of their own. Its words are the shape's own; ONE PARAGRAPH A PART, in order, each in its part's room
  (`own.rooms(q)`, drawn by the renderer's `tbs` and `shapeWords`); a line more than the parts goes into the last. A shape on the canvas,
  never a group of things: a group's members overlap in their boxes and could not be clicked one by one.
- **Thirteen (decision 3201)**: Process chain, Cycle, Steps to a goal (idea 9's Steps, Ring and Stairs: "Drop the duplicates", observation
  236), Road with milestones, Quadrant, Pyramid of layers, Funnel of stages (the format already has a `funnel` preset: the kind is
  `stageFunnel`, decision 3215), Hub and spokes, Fishbone, Timeline, Three circles, Tree, Lanes; the family "Ready-made diagrams".
- **Its look (decision 3202)**: each part a face of SH1's shades (`dkl`, `lt`, `dk`, `ltl` by turns) of the shape's one colour; what joins
  the parts (a road, a spine, spokes, a tree's lines, a flag) the colour itself, under them. Three circles is placed half clear.
- **Placed numbered (decision 3203)**: `own.seed(kind, n)` gives "1" to "n", a line a part (the insert bar, the Shapes window, a dashboard's
  tile), so the user sees at once that each line goes into its own part.
- **In a file (decision 3204)**: `own.parts(q)` gives plain free forms, each in its own box with its words placed in its room by its four
  insets (`f.ins`), what joins them first; `deckfile.js` writes them as one group (`one`). Turned or flipped, the whole is one freeform with
  its words.
- **Grounds, patterns and dividers (decisions 3205 to 3207)**: thirteen lines of `OWN1` (Dot grid, Halftone fade, Stripes, Grid lines,
  Confetti, Corner rings, Wave horizon, Mountain horizon, Scallop edge, Divider, Side band, Soft mesh, Brush stroke), each with the dials
  Density and Size (and "Another one" where it is dealt by a number), placed in the theme's brand colour half clear (`look`). A ground is
  a thing ON the slide, sent to the back as any shape, never the slide's own ground. A dense pattern is one free form under 240 runs, so a
  file holds it as one freeform.
- **Draws itself (decisions 3208, 3209)**: the step's entrance "Draws itself" and a recipe's draw trace a thing drawn as lines alone (a
  line, a connector, an annotation, Circle it; arrowheads aside) from its start to its end: one rule, `traceOf` and `traceAt`
  (`canvas/moving.js`), asked by `enterPlay` and the mover; a thing with a filled form keeps the way it had. The hand ring is SH4's Circle
  it drawn so: no new shape. In a file: the format's own wipe, as before.
- **Dashes that flow (decisions 3210, 3211)**: a dashed or dotted line's `f.fl` (1 the way it leads, −1 back; kept by both cleaners), the
  Line card's row Dashes (Still, Flow along, Flow back); its dashes move on the mover's own clock (`flows`, `flowLay`, `FLOW_PT` points a
  second); nothing with reduced motion or with Admin Control's Motion off on that surface; in a file a still dashed line. A
  dashboard's connector (its look the canvas's own, kept by `PORTAL.dmove`) is handed to the dashboard's one mover (`flowOn`), so the
  same row works there.
- **The pulse (decision 3212)** is SH4's Pulse, breathing on the motion engine's follower: nothing new. **The line to living blocks
  (decision 3213)**: these shapes hold typed words, a living block holds data; nothing is shared. **Words at eight parts (decision
  3214)**: a part's room takes a thin inset (0.03 inch) unless the shape says its own; the words do not shrink by themselves (open).
- **Pure rules and their check**: `own.many`, `rooms`, `seed`, `parts`; `tools/check-ownforms.mjs`; the walkthrough block "SH9 and SH11".

## Shapes that follow a figure, infographics (plan steps Y9 and Y10; decisions 3270 to 3279)
- **Data-driven shapes and icons (plan step Y9; the owner's observation 95, idea I: "colour, size or fill following a KPI: traffic lights, progress rings, pictograms, arrows that turn"; the rules offered: "thresholds as a KPI's colour rules")**: a shape that fills to a figure (SH7's `kf`) may follow it another way, `kf.fm`: "col" (green, amber or red, the theme's own `ok`, `warn`, `bad`), "size" (from its middle, a third of its box to all of it, at its share of the target), "turn" (up to 45 degrees, a rise of a fifth or more on the month before pointing straight up); none: it fills (SH7). Its thresholds `kf.gr` (green from) and `kf.am` (amber from) are a KPI's colour rules, written and read the same way (green below amber: less is better); with none, the board's rule (LB-D): green at or over the target, amber from 90%. One rule, the blocks' own: `PORTAL.blocks.shapeFig` cleans, `shapeFill` gives `fm`, `t` (the colour), `d` (the change), `shapeAt` where it stands; the slide, a dashboard's shape tile and the presentation file (a plain shape as it stands that day) ask it. Progress rings and pictograms are the living blocks' rings and icons (L5): offered, never built twice.
- **Infographics (plan step Y10; observation 95, idea J: "a KPI strip, a progress bar, a timeline, a comparison pair")**: a family Infographics first in the living blocks' gallery (after the phrase box), four cards of `PORTAL.blocks.INFO`: a KPI strip is the engine's own row of figures (form `figs`, made in the chart's own chooser), a progress bar the thermometer drawn as a bar, a timeline the timeline that plays drawn with flags, a comparison pair the speedometer duel drawn as bars; what the studio draws already, never a second drawing. Filled from data as a block or a chart is, on slides and dashboards alike.
- **Admin Control**: two rows of the core table, `shfollow` (A shape as a traffic light: the row Follows by and its thresholds) and `infog` (Infographics: the family), both on Slides and Dashboards.

## A range, a dropdown, a list, a pad and a knob (plan steps CT3 and CT6)
- **The owner (observation 174: "C3 range + C4 dropdown", "C8 pad + C9 knob with stops"; 239: "Months and amounts"; 176: "It should do the work for me")**: five more words of `PORTAL.motion`'s `KINDS`, each a branch of `ctl`, `span`, `still` and `ctlBuild`, and a line of the register; never a second controller rule. A range and a pad hold two values, `at` and `at2` (a reader's position `[a, b]`; `two(c)`, `pair`); `span` gives a range's window (`a`, `b`, its label "Mar to Aug"; amounts `va`, `vb`) and a pad's `k2`, `la`, `lb`; `put(c, k, list, hand)` moves one handle, `put(pad, [across, up])` the point; `stop(c)` a knob's next stop. A dropdown and a list start with "All" (`all`, nothing lit, no pin) and hold sixty (`LIM.long`). A follower keeps `ax: 2` to follow the second value; `window` (a chart's months between the handles) is laid on top of the filters as one month is (`_top`). The mover (`canvas/moving.js`): two handles by the pointer and each by its own arrows, the dropdown's list in the one menu (`.mn`, `.cv-mnu`, Escape and a press elsewhere shut it), the pad's point by the pointer (`touch-action: none`) and the arrows, the knob pressed to its next stop (the pointer held only once it turns) and turned to the nearest, its mark springing; `atOf(q)` is where a controller stands. No formula on the pad (FX6's) and no scenario engine on the knob (CT8, FD1).

## The script is the steps, the arrows are the steps (plan steps TD2, TD5; observation 176, T5 and T4; decisions 3610 to 3623, docs/plan-editor.md)
- **The owner's words (the mock, `docs/history/mocks/steps-controllers-mock.html`)**: T5 "The script is the steps. Write what you will say, a sentence a line. Each sentence is a step, and a thing lights when the sentence names it. Change the words and the steps change." T4 "The arrows are the steps. No strip and no numbers. Draw the story's path on the slide: press the things in the order you will tell them. The app walks the arrows."
- **One pure rule, `PORTAL.stepby`** (`templates/stepby.js`): `lines(text)` cuts the script (each line, again after ". ", "! ", "? ", nine at most); `script({ text, things })` lights a thing in a sentence when one of its names stands there, its words each by `PORTAL.phrase`'s own stem, one after another as whole words, the longest name first at each place; a chart's or a block's member lights it and points at it (`pk`); two things of one name both light and are said (`twins`; decision 3616); `arrows({ things, lines })` walks joined lines from their first end to their second, from a thing arrows leave and none arrive at, in reading order, a fork's arrows in reading order of where they lead, one branch whole before the next, a thing reached once; `put(strip, things, steps, lit, pk, newId)` writes the strip's steps (a step keeps its id, colour, seconds, note, look, spotlight stop and view by its place) and each thing's `shows` and `pk`.
- **What is kept is the strip's `by`** ("say", "arrows"; none: by hand), cleaned by the canvas's strip cleaning (`objects.js`) and so by a dashboard's (`PORTAL.dsteps.strip`); everything after is the existing steps: `PORTAL.canvas.step`, `stepShow`, the one `stepper`, a dashboard's player, the presentation file's click animations; a strip that says `by: "arrows"` draws its chips invisible where it is read, presented or in a file ("No strip and no numbers"; `stripDraw`, the editing screen and a small copy show them).
- **Never a second step rule**: a new way of making steps is a function of `PORTAL.stepby` that ends in `put`; `tools/check-stepby.mjs` (run by `tests/test_stepby.py`).

## Play through time (plan step Y4; decisions 3660 to 3661)
- **A chart's `tp`** ({} or { s }: its seconds a month, one of `SPEEDS`) cleaned by `PORTAL.timePlay.clean` (`templates/timeplay.js`) on a slide's chart (`canvas/objects.js`) and a chart tile (`widgets/heads.js`); drawn by `PORTAL.timePlay.lay` (the renderer, `widgets/reading.js`): read or presented a row under the chart, Play, the month, a track; Play draws the chart by its own page's engine under a view of its own, the month "up to" each month (`frame`), about a second a month, only when pressed (observation 158); it stands whole at its end. The editing screen, a presentation file and a PDF: finished, nothing added. A switch off keeps the Play row on charts that have it (observation 333). One runner a chart (`runner`), each answering the presenter's remote (`all`). `tools/check-timeplay.mjs`, `tests/test_timeplay.py`.
## The camera, scenes, things that travel (plan steps FX1 with F1, CT8 with LO2's Scenes; group FR-D, decisions 3720 to 3759)
- **The owner's words**: observation 163, "Things that travel" (the same member moves and changes shape from slide to slide, the camera flying through one world) and "Scenes" (several blocks playing as one piece); observation 174, "X1 the camera (a step moves the view)" and "C12 scenes of controllers"; observation 274, "When a capability is developed in the future, always make it available for all capabilities... it should be one core"; observation 333, "Keep showing what was made".
- **The camera is one pure rule, `PORTAL.camera`** (`templates/camera.js`): a step keeps the view it shows as `cm`: `{ f: 1 }` (the view follows the step's things: the box round them with room, `ROOM`) or `{ x, y, z }` (its middle in inches and its zoom, 1 to 8); a step that keeps none shows the whole, so walking on to it flies "up to the whole". `view(cm, boxes, size)` holds the view inside the slide (no edge of the view beyond it); `css` the drawing's move; `mix` between two; `frame(objs, view, size, scale)` the things as that view sees them; `tour(boxes, stage, max)` a dashboard's board moved and enlarged (2.5 times at most, smaller for a tile taller than the window) so the step's tiles fill what the window shows of it.
- **Kept, said, laid**: the strip's cleaning (`canvas/objects.js`, kind "steps") keeps `cm` by `PORTAL.camera.clean`, and so does a dashboard's strip (`PORTAL.dsteps.strip`, the same cleaning); the chip says it (`data-cm`: "f" or "x y z" in inches; the strip says how many pixels an inch is, `data-px`); the one drawer `stepShow` (`canvas/guides.js`) lays it for a slide and a dashboard: a slide's drawing by the properties `translate` and `scale` over the transform that fits it (read from its computed matrix), its strip counter-moved so its chips stay where they are and can be pressed, its holder clipping (`cv-camon`); a dashboard's grid by the same two properties (`wg-camgrid`, its board `wg-camon`), measured with the move taken off. 0.8 s by the stylesheet's soft curve; at once with reduced motion and on the first laying. The editing screen and a file's drawing are never moved.
- **The editing screen** (`editor/camstep.js`): the strip's card "Step n's camera" (the card `cam`, the core row `camera`): View (Whole, Its things, A place of its own; on a dashboard Whole, Its tiles: the tiles flow with the window, so a view there always follows them), Zoom; on a slide the view of the step in hand (or, the strip chosen, the step the card says) stands as a dashed frame, dragged to move it, its handle to zoom; each change one step of Undo.
- **A presentation file**: a slide whose steps keep a view is written a slide a step (as a slide with looks is a slide a look), each as its view sees it (`camSee`: `PORTAL.camera.frame` with the canvas's own `scaleObj`, so words and lines grow in proportion), every thing named "!!" and its id, the format's morph between them (`lookMorph`, 0.8 s); the Download window's line says so.
- **Scenes are one pure rule, `PORTAL.scenes`** (`templates/scenes.js`), and values on a controller: chips that step through Scenes keep `sc: [{ nm, at: { <a controller's id>: a value | [a, b] } }]` (one to eight; twenty-four controllers a scene), cleaned by the controller's one cleaner (`PORTAL.motion.ctl`), so a slide's thing and a dashboard's controller tile keep them alike and nothing is added beside a slide's things; the chips' list is the scenes' names; a controller of scenes is never part of a scene; a controller that is gone is dropped (`PORTAL.motion.held`).
- **A press glides back**: `PORTAL.canvas.mover`'s `set` on such chips calls `sceneGo`: every controller the scene names goes from where it stands (the reader's value, else as kept) to where the scene keeps it in 0.8 s (`PORTAL.scenes.at` with the motion engine's soft easing; two values each on their own; a list by its own glide through its places); a press on the chip already lit glides back too; on a dashboard each is put there once and the page follows by its own rule; reduced motion: at once. Several blocks as one piece: the living blocks that play by time play again from their start, together (`again`).
- **Beside the looks, the difference in words** (`PORTAL.scenes.said`, on the card's button and said when Scenes is chosen): "A look keeps where things stand and how they look. A scene keeps where every controller stands."
- **The Controller card** (`editor/motion.js`): "Steps through" offers Scenes on chips (the core row `scenes`); chosen, Scene 1 is where the controllers stand now; the rows Scenes (their names, a comma between them; a name taken away removes its scene), Now: "Keep as a scene", The scene lit: "Keep it again". A dashboard hands where its controller tiles stand by `ctlAll` (`widgets/hand.js`).
- **Things that travel is one pure rule, `PORTAL.travel`** (`templates/travel.js`): `key(q)` the identity a thing carries, the first it has: its data (a live chart or a living block by its page, its measure and its groupings, whatever its form: "changes shape"), its picture, its name (the list of everything), its words, its id; `pairs(a, b)` the things of two slides that are one thing, one to one, first with first. The renderer says it on each thing's node (`data-tv`), a dashboard on each chart tile (`keyOf`).
- **The transition Travel** (the show's list, group Dynamic content; `present/show.js`, `present/shapes.js`): the slide that arrives fades in while every pair travels from where it stood to where it stands (place and size, by `translate` and `scale`, 0.8 s soft), its twin on the slide that leaves hidden; the same member's mark (`data-mb`) flies as a ghost from its old mark to its new one; reduced motion: a fade. Offered where the core row `travel` allows; a transition already chosen keeps playing. A dashboard presented as a slide travels by its tiles' identity; between a dashboard's own tabs nothing travels (not built).
- **A presentation file**: where a slide of the file comes in with Travel, a thing carries one name on every slide (`PORTAL.travel.named`: "!!" and a word made from its identity) and the slide comes in with the format's morph.
- **Known limits**: a dashboard's small viewer file plays neither the tour nor scenes; a presentation file stands at the scene kept first; a chart's marks do not morph one into another (a ghost of the member flies over the chart as it arrives). **Not built: AL7, one endless canvas** (a presentation as a map of places): see `docs/briefs/FR-D-build.md`, "What AL7 needs".
- **Checks**: `tools/check-frd.mjs` (run by `tests/test_frd.py`), `tools/check-deckfile.mjs` case 2p, `tools/check-register.mjs`, `tools/check-cards.mjs`, `tools/check-help.mjs`, the walk block "FR-D".

## A chart's months as steps, a step that waits for a guess, a recorded pace (plan steps ST5, ST9, ST8; observation 174, S7, S11, S10; decisions 3760 to 3779, docs/plan-editor.md)
- **The owner's words (the mock, `docs/history/mocks/steps-controllers-mock.html`)**: S7 "A chart's months as steps. Each click adds one month. The chart is its own step strip: no strip to build." S11 "A step that waits. The step moves on only when the room has answered: set your guess, then the slide reveals the answer and how close you were." S10 "Record my pace. Walk the steps once as you would speak. The app keeps your rhythm and replays the slide by itself at that pace." Observation 274: built once for slides and dashboards; observation 333: a switch off keeps what was made.
- **One pure rule, `PORTAL.stepTime`** (`templates/steptime.js`): `months(M, max)` (a step a month, more than nine dealt evenly, each named by its last month), `byMonths(strip, things, chartId, page, M, newId)` (ordinary steps through `PORTAL.stepby.put`, each with its view `vw` up to its month, the chart in every step), `wtClean`, `waits(steps, from, to, heard)`, `close(guess, answer)`, `took(times)`, `delays(strip)`, `adv(strip)`; `tools/check-steptime.mjs` (run by `tests/test_steptime.py`).
- **What is kept is values**: the strip's `by` "months" with `mc` (the chart's id), `rp` 1 and `r0` (a recorded pace; each step's own seconds `s`, now 1 to 60, `STEP_S`), a step's `wt` ({ c: a controller's id, a?: the answer }); cleaned by `objects.js` and `PORTAL.dsteps.strip`; `stepby.put` keeps `wt` by place.
- **The one drawer and the one player**: a strip `by: "months"` stands invisible where read, presented or in a file (`stripDraw`, as the arrows'); a chip says `data-wt`, `data-wa` (`cv-wt`), the strip `data-r0`; the `stepper` refuses a move forward onto a step that waits until its controller is heard (input, change, a release, a key on its node; `blocked`, `waiting()`), the flow holds there, and a step with an answer lays "Your guess · The answer · Off by" on the controller (`reveal`, `.cv-guess`); `play` waits `r0` first. Never a second player or timer.

## Depth, weight and material (group FR-I: plan rows F15, AL1, AL2, BL1, BL8; decisions 3800 to 3812)
- **The plan rows, word for word**: F15 "Depth, weight and material (physics, tilt, glass, paper, neon)"; AL1 "Figures with weight: a chart's units as pieces that fall, bounce, pile up and are pushed by the pointer; one pure rule for the pieces' places at a moment (as `PORTAL.blocks.marks`), calm with reduced motion. Extends L9's stacks of coins to any chart; one rule with F15 (depth, weight and material)"; AL2 "Depth and light: a thing's height above the slide as a value; the slide tilts and a light follows the pointer (a phone: its tilt); in a file flat with shadows. Extends Effects, L1's driver over the slide; one rule with F15"; BL1 "Figures as liquid: a chart's marks as tanks whose level is the figure, the surface moving when it changes or is stirred; the level always the true figure; one pure rule beside AL1 (a chart "with matter")"; BL8 "Walk through the year: periods standing in depth, the show flying through them; in a file the period in front. Extends F3 (one handle of time), AL2". The owner (observation 176): "It should feel alive". Observation 274: built once for slides and dashboards; observation 333: a switch off removes the controls, never what was made.
- **One rule, `PORTAL.matter`** (`templates/matter.js`), pure but its drawing (after "// ---- the drawing"); `tools/check-matter.mjs` (run by `tests/test_matter.py`) reads it alone.
- **Depth and light (AL2)**: a thing's height above the page is a value of its look, `hz` (a whole number from 0 to 5; `F_NUM` of `PORTAL.canvas.fmt`, so one cleaner for a slide's thing and a dashboard's tile). The light is `{ x, y }` from -1 to 1: `light(px, py)` from the pointer's place across the page, `fromTilt(beta, gamma)` from a phone's tilt (upright, leaning back 45 degrees, is its rest), `REST` from the upper left. `shadow(hz, L)` is the shadow a height casts under a light, in points (away from the light; longer, softer and darker the higher); `tilt(L)` how the page leans (flat at rest, about a degree at most). `dress(node, look, o)` lays the shadow on any thing or tile as one more drop shadow after its own effects (it keeps what it set, so a thing drawn again never doubles it); `watch(root, o)` moves the light with the pointer anywhere over the page, eased, back to rest when it leaves, and leans the page after its own scale to fit (never over a page turned or moved by anything else; where a camera holds the stage, group FR-D's `scale` and `translate` on the page, the page does not lean and only the light moves). Nothing follows on the editing screen, in a small copy, in a file that plays nothing or with reduced motion: the light at rest. A dashboard's grid of tiles does not lean (`tilt: 0`). In a file `flat(look)` gives the effects written: a drop shadow at rest for a height (never over a shadow the thing has), written by `fxXml` in `templates/deckfile.js`.
- **Material (F15)**: a look's `mat`, one of glass, paper, neon (`F_ONE`). `dress` lays a skin over the thing (cut to a drawn shape's own filled outline, read from its drawing; a form whose outline cannot be read wears its light alone): glass a sheen where it catches the light (`sheen(L)`) with a bright upper edge and a frost of what stands behind it where its fill lets through; paper a grain and a close cut edge under it; neon a glow in the thing's own colour (its line's, else its fill's, else the theme's brand), a little brighter under the light. In a file neon is a glow and paper a shadow (`flat`); glass is the fill as it stands. The 3-D effect's own Depth and Material (round step R12) are not these and stay as they are.
- **A chart with matter (AL1, BL1, BL8)**: a chart keeps `mt` ({ k: "weight" | "liquid" | "walk" }), cleaned by `PORTAL.matter.clean` on a slide's chart (`canvas/objects.js`) and a chart tile (`widgets/heads.js`), laid by `lay(node, o)` from the renderer and from `widgets/reading.js` (not where Then and now or Play through time is on: that shows in its place). Its figures are the engine's own (`figs`): each member of its first grouping (twelve at most), else its one whole figure, each written as the page writes it over its pile or tank, its name under it.
- **What a dashboard's tile wears over its drawing has one cleaner, `wearIn`** (`widgets/lines.js`, F682): its notes (`co`), then and now (`tn`), and on a chart play through time (`tp`) and its matter (`mt`), each by its own rule, for an ordinary chart, a
  chart of another source and a page's standard tile alike. An ordinary chart's cleaner did not know `tp` and `mt`, so a chart drawn as liquid was a plain chart once the app was read again, and at the next change that was kept; a standard tile lost its notes, its then and now,
  its window and the way it comes in too. Kept through Save, a reload, a Duplicate, a copy and a backup (the walk's block "F682"). The shared store holds no dashboard's tile, so it has none of this to know.
- **Weight**: `unit(max, most)` is what one piece stands for (1, 2 or 5 times a power of ten, the largest figure fourteen pieces at most), said under the chart ("One piece: …"); `pile(values)` gives each member its whole pieces and one part piece for the rest (its share of a whole one; under a twentieth none), their turns row by row so the piles grow together; `spot` a piece's place at rest in its pile; `fall(t, H)` its height t milliseconds after it is let go (it falls, bounces lower each time, four times, and lies); `place(p, t, box, count)` **its place at a moment, by that one rule**; `pushed(at, ptr, R)` that place shoved aside by a pointer nearer than its reach (the drawing eases it there and back). No piece meets another freely: each has its place in its pile (decision 3805: no second physics engine). At rest at once on the editing screen, in a file and with reduced motion.
- **Liquid**: `top(max)` is what a full tank holds (1, 2, 2.5 or 5 times a power of ten, the largest figure or more), said under the chart ("A full tank: …"); `level(v, top)` the figure itself; the level rises to it from where it stood before (`rise`), and `surface(w, h, lv, t, since, n)` is the surface at a moment: whole waves across the tank, so **its mean is always the true level**, dying away after it changed or was stirred (the pointer over a tank).
- **A walk through the year**: the chart's periods are its page's months; `walk(n, at)` gives the periods that show when the walk stands at `at`: the one in front whole, those ahead smaller, higher and fainter, four deep, one passed flying by and gone; each a frame of the chart drawn by its own page's engine under a view of its own (the month alone, `pin`). Under the chart a period back and forward and a track; flown, eased (reduced motion: at once). **F3's one handle of time leads it**: where the view it stands under holds some of the months (a slide's views, a dashboard's month filter), `walkAt` puts the last of them in front. On the editing screen and in a file: the period in front alone.
- **Known limits**: a dashboard's grid does not lean; a walk's frames on a dashboard's own tile are drawn under a view of their own (the page's other filters are not on them, as Play through time's frames); a presentation file shows a chart with weight or as liquid as the chart it is.

## Art made from the figures, a living miniature (group FR-J: plan rows F13, F14; decisions 3950 to 3962)
- **The plan rows, word for word**: F13 "Art made from the figures (covers and backdrops)"; F14 "A living miniature (a drawn world of the business)". **The owner (observation 163)**: "Don't just offer me variations. Think out of the box: how users can create fantastic, beautiful slides and dashboards, something that no other tool provides"; "Art made from the figures" (covers and backdrops from the data), "A living miniature" (a small drawn world of the business moving with the figures); section 22: "Every one by fixed rules, no model in the loop; on slides and dashboards where it fits". Observation 274: built once for slides and dashboards; observation 333: a switch off keeps showing what was made.
- **One value, one way (3950)**: both are kinds of the chart's `mt`, the value FR-I gave a chart drawn another way: `{ k: "art", a: "rings" | "ribbons" | "rays" | "field", bd?: 1 }` and `{ k: "world" }`. `PORTAL.matter.clean` hands a value of these kinds to `PORTAL.figArt.clean` (rings where no drawing is said; `bd` kept only when on), so a slide's chart (`canvas/objects.js`) and a chart tile (`widgets/heads.js`) clean it by the same line as before; `PORTAL.matter.lay` hands the chart's figures (`figsOf`: each member of its first grouping, twelve at most, else its one whole figure) to `PORTAL.figArt.lay`. Never a second value, cleaner or way of laying a chart drawn another way.
- **One pure rule, `PORTAL.figArt`** (`templates/figart.js`), pure but its drawing (after "// ---- the drawing"); `tools/check-figart.mjs` (run by `tests/test_figart.py`) reads it beside `templates/matter.js`. **Nothing by chance (3951)**: `seed(names)` is a whole number from the members' names, `rnd(seed, i)` a number from 0 to 1 that is always the same for the same seed and place; the same figures and names always give the same drawing, in the app, in a copy and on another machine. No model, no random number.
- **Art made from the figures (F13; 3952 to 3956)**: `art(a, values, { seed, k })` gives the marks, one or more a member, in the members' order, each weaker than the one before (`strength`), in the chart's own colour (`--acc`, else the theme's brand). **Rings**: an arc a member, the first innermost; its sweep is its share of the largest (the largest: 340 degrees); where it starts comes from the names. **Ribbons**: a band a member, one over the other; its thickness is its share of the whole, the same all the way across (the bands together 62 per cent of the height); the wave comes from the names. **Rays**: a ray a member, fanned from the foot of the drawing, the first at the left; its length is its share of the largest. **A field of dots**: a seed head; a member's dots are its figure in round units (`dots`: the largest sixty at most, by `PORTAL.matter.unit`; one at least for any figure), the first member at the heart; what one dot stands for is said under it ("One dot: …"). A figure of nothing or less draws nothing. Each mark says its member's name and figure on hover (the figure as its page writes it), and the drawing names them all to a screen reader. **As a backdrop** (`bd`): no head, no words, soft (40 per cent), filling its box (cut where the box is not the drawing's shape), so words stand over it. It draws itself in once where it is read or presented (`k` from 0 to 1); finished at once on the editing screen and with reduced motion (a small copy shows the chart).
- **A living miniature (F14; 3957 to 3961)**: `town(values, { seed, prev, last, w })` gives a street: a house a member, as tall as its true figure against a round full height (`full`: the largest figure or a little more, a whole or a half step of its power of ten; said under it, "A house this tall: …", and marked at the left); its floors a tenth of the full height each; a flag on the largest; an empty lot where the figure is nothing. Where the chart has months, the last month is set against the month before it, each under a view of its own (`before` in `templates/matter.js`, as a walk's frames): a crane on a house that grew by more than two per cent, most windows dark on one that fell by more than two per cent (`lit`). A cart a member on the road, two lanes going opposite ways, faster the larger its figure (`cartAt`: its place at a moment; it leaves one side and comes back at the other); three clouds (`cloudAt`). Each figure is written over its house as its page writes it, its name under the road. The houses grow from where they stood when the figures change (0.9 s); carts and clouds move only while the town shows; at rest on the editing screen and with reduced motion. A wide box gets a long street (the drawing's width from 320 to 760, built again when the box changes).
- **Known limits (3962)**: a presentation file and a downloaded dashboard file show such a chart as the chart it is; on a dashboard's own tile the month comparison is drawn under a view of its own (the page's other filters are not on it, as a walk's frames).
## The story finds itself (plan row AL4; group SC-G, decisions 3840 to 3849)
- **The owner (observation 176, A4)**: "rules find the remarkable (largest, fastest riser, who fell, a share above half) and make the steps with a sentence each (RG1's sentences), restaged when the data changes"; "It should do the work for me". No model: four fixed rules.
- **One pure rule, `PORTAL.remark` (`templates/remark.js`)**: a thing's figures as its page's engine counts them (`figs`: `months`, `names`, `rows` with `v`, `s`, `w`, `ws`) in, the facts out, a thing at a time in reading order and in a fixed order of kinds (`KINDS`): `half` (a member whose whole is more than half of the thing's whole; then `big` is not said), else `big` (the largest member by its whole, two members at least), `rise` (the largest rise in per cent from the month before the last to the last, two months at least), `fall` (the largest fall so). Each fact is a sentence of the register's frames (`remHalf`, `remBig`, `remRise`, `remFall` in `templates/register.json`, `FRAME_KEYS` in `templates/register.js`; English, French, Spanish), its figures as the page writes them, its share and change in whole per cent.
- **What it makes is ordinary steps**: `steps` (a fact a step, nine at most: its sentence the step's name, cut to 40, and its note `nt`; the thing lit; its member pointed at, `pk`) written by `PORTAL.stepby.put`, which writes a step's `nt` when given; `stage(strip, things, figs, o)` makes them again only where the fingerprint of what is found (`sig`) differs from the strip's `rs`; nothing found, the steps stand.
- **What is kept is the strip's `by: "rem"` and its `rs`** (`/^r[a-z0-9]{1,14}$/`, only beside `by: "rem"`), cleaned by the canvas's strip cleaning (`objects.js`) and a dashboard's (`PORTAL.dsteps.strip`).
- **Restaged when the data changes**: on the editing screen at every change (`sbByTidy`) and on Make them again; a slide wherever it is drawn (read, presented, written to a file: `remRead` in `views/lib/slide.js`, a copy of its things restaged for that drawing from each chart's figures under a fresh view of its page); a dashboard as it opens (`remStage` in `widgets/kpi.js`, the tiles' figures by `remFigs`, kept for the visit). The core engine's row `remark` off: the steps stand as made (observation 333).
- `tools/check-remark.mjs` (run by `tests/test_remark.py`).

## The real world feeds the slide (plan row AL8; group SC-G, decisions 3850 to 3869)
- **The owner (observation 176, A8)**: "the clock and the date as L1 drivers and as figures (since the slide opened, days left), a rate by a stated rule".
- **Three drivers of the motion engine**: `{ d: "clock", at: "min" | "day" | "year" }` (`DRIVERS` "clock-min", "clock-day", "clock-year"; `CLOCKS`), where it stands by the pure `clockK(by, now)` from the time's parts handed in (`drive.now`, the mover's `wall()`); the clock is the world's, so it stands where the time is also with reduced motion; a file holds the finished state (`done`). The mover draws a thing that follows only the clock again once a second (`clocky`), never every frame. Each driver has its register line (`driver:clock-…`, the core row `motion`).
- **The clock as figures in the words**: a run's `fg` may be `{ ck: "open" | "left" | "date" | "time" | "rate", i?, to?, r?, per? }`, cleaned by `PORTAL.figs.clean` (`clockClean`: `to` a day YYYY-MM-DD, `r` 0 to 1e9, `per` "s", "m", "h", "d"), written by the pure `PORTAL.figs.clock(fg, at, lang)` (since the page opened m:ss, the days left to `to`, today's date in the language in use, the time hh:mm, `r` every `per` since the page opened, whole); `now` hands the device's time and the moment the page was opened (`OPEN`, set again on every change of address, so a presented slide counts from its own opening); `mark` starts one timer that writes drawn clock figures anew once a second and stops when none stands. A presentation file and a PDF hold the figure as of the download.
- **The core engine's row `clock`** (`deck:clock`, `dash:clock`) switches the Motion card's three drivers and the menu's group "The clock"; off, what was made keeps going (observation 333).
## A story that forks, steps with a condition on the data, controllers wired by a formula (plan steps FX3, FX4, FX6; observation 174, X2, X3, X6; decisions 3870 to 3882, docs/plan-editor.md)
- **The owner's words (the mock, `docs/history/mocks/steps-controllers-mock.html`)**: X2 "A story that forks. A step asks the room. The answer chooses the next steps, and a map shows the path taken." X3 "Steps that listen to the data. A step has a condition. Over budget, the warning step is in the story; under budget, it is skipped. Next month the deck adapts by itself." X6 "Controllers wired by a formula. Price × volume = revenue. Move any one and the others follow by the formula: a small model the room can play with." Observation 274: built once for slides and dashboards; observation 333: a switch off keeps what was made.
- **`PORTAL.forks`** (`templates/forks.js`, pure): a step's `fk` ([{ t, to }], two to four choices), `nx` (a step or "end"), `wh` ({ fg: a live figure as Y1 keeps it, op: gt | lt | ge | le with `v`; a rule kept by the figure's colour, r | a | g, is let go since step CL7}); `fkClean`, `nxClean`, `whClean`, `holds` (a figure not at hand: not known, the step kept), `skipped`, `next` (a fork's first choice, `nx`, the next in order, skipped steps passed over), `paths` (the map up to where the paths meet), `off` (the paths not taken along the trail), `said`, `held` (a file's things). Cleaned by `objects.js` (a strip's steps) and kept by `stepby.put` (`KEEP`); `tools/check-forks.mjs`.
- **The one drawer and the one player**: `stripDraw` asks `skipped` on `PORTAL.figs.val` (the engine's `all.v`) and leaves a step out of `data-steps` where read, presented or in a file (`data-skip`, its chip gone and the marks counted again; on the editing screen the chip is crossed out, `cv-skip`); a chip says `data-fk`, `data-nx`; `step` takes `skip` (a thing only in such steps hidden while a step is taken); `stepper` walks `nextOf`/`prevOf` along the path taken (`trail`), lays the choices of the step taken as buttons on the strip (`.cv-fork`, `.cv-fkc`; a press takes that path; Next, Space, the arrows and Play the flow the first), marks `took` and `cv-offp`, and hands `off` to `stepShow` as `skip`. A strip with no fork and no jump walks as before.
- **`PORTAL.wired`** (`templates/wired.js`, pure): a Slider, Dial or Stepper with a range keeps `wf` ({ fm: "=A1*B1", in: two to five controllers' ids, gw: the one that gives way }), cleaned by `PORTAL.motion.ctl`; `make`, `opOf`, `words`, `value` (the formula worked out by the tables' `tcalc`, handed in), `follow` (an input moved sets the result; the result moved sets the input that gives way by halving its range; each within its range, a stepper whole); the mover's `set` asks it once (`wire`), a dashboard's controller tiles hear it through `onCtl`; `tools/check-wired.mjs`.
## Told by scrolling, a scrolling story (plan rows ST6 with F10; group FR-G, decisions 4060 to 4065)
The owner (observation 174, S8, "told by scrolling", round two chosen; observation 163, "A scrolling story" (a dashboard as a page whose blocks play on scroll); "I don't want to skip anything for later"). Plan row ST6: "Told by scrolling: read (not presented), a slide or dashboard keeps its place and its steps change with the scroll; scrolling a new L1 driver with its register line; an HTML download yes, a presentation file no. One rule with F10 (a scrolling story)". F10: "A scrolling story: a dashboard as a scroll page".
- **One rule, `PORTAL.scrolly`** (`templates/scrolly.js`, carried into the page as a part and into a dashboard's file by the playing slice): `k(b)` where a drawing stands in its scroll (on a track, its way through the track while it keeps its place; a drawing taller than the screen, from its top at the bar to its foot at the screen's foot; else its way through the screen), `at(k, order)` the step a place picks (n steps give n + 1 stops: none first, the drawing as it came in, then each in order), `sticks`, `len` (a step takes 0.8 of a screen's height of the track). The live part `ride({ host, steps, go })` lays a `.sc-track` after the host and keeps the host sticky under the bar while it fits (its frame opened while it rides, given back after), chooses a new stop once through the one player's `go`, and is never made where the page is presented, edited or written to a file. No second player.
- **The strip keeps `sc: 1`**, cleaned by the canvas (`objects.js`) and a dashboard's strip (`dsteps.js`); the one drawer writes `data-sc`. The three read hosts call the ride: a slide's card (`views/lib/slide.js` `scRide`), a dashboard's board (`views/lib/widgets/kpi.js` `scRide`), a dashboard's file (`viewer.js` `scRide`; the file's page scrolls an inner box, which `scrolly.ear` hears).
- **The scroll driver** `{ d: "scroll" }` (`motion.js` `DRIVERS` "scroll", `byOf`; the register's `driver:scroll`): `state` reads `drive.scroll` (a number, or a tile each), which the one mover sets from `PORTAL.scrolly.of` (the ride's place, else the way through the screen); it is the reader's hand, so it works with reduced motion; presented and in a file it stands at its end.
- **Admin Control**: core row `scrolly` (group Make it move and react), Dashboard and Slides on; off hides the switch and the driver's choice, a strip or thing that keeps it still rides (observation 333).

## A small drawing lets go of what it watched (plan step PF7)
- **The observers of a small drawing and the list of live drawings (plan step PF7; the deep review's P13; decisions 4344 and 4345)**: the browser keeps an observer alive, with everything it watches, for as long as it watches anything; every small slide (`PORTAL.canvas.mini`) set a `ResizeObserver` and an `IntersectionObserver` it never let go, and the list of what is drawn again when the face changes (`MINI_LIVE`: small drawings, a tile's table, chart, block and thing) kept every node ever drawn, so every closed editing screen's strip and every dashboard drawn stayed in memory. Now a small drawing's observers stop once it has stood on the page and left it (`obsKeep`, swept as the next small drawing is made, and in their own answer), and the list holds its nodes weakly (`liveAdd`, `liveEach`). The same holds for the panel's observers (`templates/panel.js`: watched again as a panel put aside is painted), the one row-fitting observer (`templates/rowfit.js`: a row off the page is no longer watched, watched again when found), the chooser's observer of the cards waiting to come into view (`templates/chooser.js`), the long-press layer's places (`templates/working.js`: weakly) and the bar's Upload and Folder buttons (`heldList`, `templates/shell/bar.js`). A new observer is let go when what it watches leaves the page.

## A page of its own size; the band's row of the card table (observation 458, 21 December 2026; decisions 5403 and 5405)
- A document's look may say its page's own size, `look.wh` (`[width, height]` in inches, cleaned by `ownSize` in `canvas/slides.js`):
  `PORTAL.canvas.size` (`sizeOf`) answers it before the shape's own. The home's band is such a page, as wide and as high as the band at 96
  pixels to the inch.
- The one card table has the row `hero` (`KINDS.hero`: `bg` since step TH-D, before it `hground`; `hsize`), the band's two cards with nothing chosen; the cards of a
  band's text, picture, icon, line and logo box are the rows of those kinds, as on a slide.
- The band's ground card (the one card Background since step TH-D) asks the slide's fill rows with the band's own five gradient presets in the row `gpre` (decision 5420,
  `docs/reference/editor.md`); every other card keeps the six.
- Since step DT2 (observation 430) the row `hero` is `hfollow`, the ground's card, `hsize`: the card Basics ("Follow Basics" / "Set its own") first,
  made only where the band is opened as a design theme's section Hero (`docs/reference/editor.md`).

## A ground's gradient, in its picture's place (step TH-D, 22 December 2026; observation 471; decisions 5492, 5496)
- A page's ground keeps its gradient where it keeps its picture: `ground.pic.g` = { `k`: "rad" (none said: linear), `a`: the angle as a
  fill says it (0 from left to right, 90 downwards; 90 is not kept), `s`: two to eight stops by the fill's own rule (`stopsOf`) }, cleaned
  by `gradOf` (`canvas/model.js`); the ground's colour `c` is its first stop. A slide's own is `pic.g` beside its `bg` (`groundOwn`,
  `slidesOf`). One stop is no gradient: the picture's values stay. The store keeps a strict copy (`cvGrad`, `cvGround` in
  `functions/api/store.js`), held against the canvas's on the same documents (`tools/check-store.mjs`).
- Because it stands in the picture's place, whatever carries a ground's picture carries it with no line of its own (a slide's `pic`
  wherever its `bg` goes), a slide with one brings its own frame while presented (`framed`), and the dark face leaves such a ground as
  the slide has it.
- One drawer of a ground's layer, `PORTAL.canvas.groundPic(node, ground, files, px, palette)`: a gradient is a layer `.cv-gpic.cv-ggrad`
  written by `groundCss(g, palette)`, the rule of a fill's own stops (linear at its angle, radial to the farthest corner); every place
  that draws a ground hands it the palette that says the theme's colours. `resolve` gives a slide's own gradient in the place of its
  theme's ground; `frameOf` says the main page's as `plan.pic.g` with its colours said.
- A new way a ground is filled is a value of `ground.pic`, cleaned beside `gradOf` and drawn by `groundPic`; never a second layer drawn
  by a screen.
- The band's row of the card table is `hero`: `hfollow`, `bg`, `hsize` (the card Background, `docs/reference/themes.md`); a page's with
  nothing chosen `tpage`, a slide's `slide`.

## A logo that moves on a slide's logo box (step TH-E, 22 December 2026; observation 468; decision 5544)
- **A slide's logo box keeps an animated drawing** as `src` (a data address of at most 700,000 characters), only as the logo's one rule reads
  it again (`logoOwn` in `canvas/objects.js`, asking `PORTAL.filelook.logoSrc`; where that rule is not in the copy, none is kept). A
  picture of a slide (kind `pic`) keeps no drawing, as before; a theme's canvas keeps no file.
- **One that moves and is too large for a slide is refused in words** that say where it goes (the theme's Basics), never made still in
  silence; a still drawing is drawn once as before (`slideLogo`, `templates/editor/panel.js`).

## A chart's full options in one maker (step EN7, observation 459, row 7; decisions 5676 to 5680)

- **The editing screen's chart panel is the rows of `optsOf` as cards, made by `PORTAL.optRows` alone**
  (`templates/views/lib/widgets/optrows.js`): `chMenuRow`, `chOptRows` (`editor/drawing.js`) and `optCards` (`editor/pane.js`) hand it their
  keys, their ids (the rows a chart's panel always had keep theirs, `CH_ID`) and how a list opens on the screen (`menuOpen`), nothing
  more. The window "A new chart" shows the same cards. A new choice of a chart stays a row of `optsOf` and a branch of `setKey`, never
  code in a screen; a row that does not apply is not shown. The full text: `docs/reference/everywhere.md`.

## A table's panel is the one set of cards (step TE4a of the data build; decisions 9490 to 9505)

Since step TE4a the cards of the Table panel named in the sections above (Formula `tfm`, Style, Typography, Paragraph, Figures `tfig`, Filters `tfilt`,
Tools `ttools`, Data `tdata`, Layout `tlay`) are gone. A table chosen on a slide or on a dashboard shows the cards of `PORTAL.tcards` (Look, Number, Colour by
value, Table style, Rows and columns, Cells), then Tidy, Formula (`tfc`) and the card Table, which holds what only a table on a page has. Every act is the
one table engine's, laid by `tbRun`. The host, the list of what was deleted and where each went: `docs/reference/data-sheet.md`, "A table on a slide and on
a dashboard has the one panel".

## A title is never cut: how large a title and a subtitle are written (step FX27, 24 December 2026; decision 5885)
The deep dive's fault 4: "A long title is cut at the top and bottom. New presentation, type a sentence of 100 characters as the title, press Escape. The same on
every slide after the theme's title size is raised to 34." The brief: "a long title takes a second line, then shrinks, by the show's own rule, everywhere: while
editing, read, presented, in the small pictures, in the files".
- **One rule, `PORTAL.canvas.headFit(q, said, o)`** (`templates/canvas/headfit.js`) -> `{ k, h, lines }`: how much of its size it is written at, the height it takes over
  both places (0: its own box's), its lines. The renderer asks it for every title and subtitle it draws (`data-k`, `data-both`), small drawings too; the show's frame
  and the pages of a presentation file (`heads` in `present/mode.js`), the file's own things (`headAt` in `templates/deckfile.js`), and the editing screen while words are typed.
  The show's former rule and the renderer's `fitHeads` are deleted.
- **What it says**: words that fit their line stand as the theme writes them, also where the line is taller than its box and nothing is in the way (a title raised to
  34). With no subtitle a title too long takes a second line over both places at 0.86 of its size, then shrinks; one that fits its line at more than 0.86 stays on it.
  With a subtitle, or with a thing of the slide in the subtitle's place, it shrinks on its one line down to 0.66, then on more lines, to 0.3 at the least. Words in a
  box of their own that holds them stay as they are.
- **Nothing of it is hidden**: a title's box no longer cuts what stands over its edge.
- **It is measured at the size it is drawn at** (128 pixels to the inch): the house's title face runs wider the smaller it is written. In a presentation file a fifth is
  added, since its reader may write the words in another font.
- **What it asks of the slide**: the things beside it (`near`), so it knows what stands under and over it; an empty subtitle's place, which `resolve` leaves on the title
  (`none`) where the slide is read and which bears `hint` on the editing screen.
- **Left as they are**: words of a cover or a closing that is a file's own slide (they show past their box, as the file shows them), words turned, on a curve or kept to one line by hand.
- The walk's block "FX27"; `node tools/check-canvas.mjs`.

## When a thing appears (step PS1, 24 December 2026; the points P69 to P71; decisions 5930 to 5934)
- **One pure rule, `PORTAL.canvas.appears`** (`canvas/appears.js`): `of(list, id)` says when a thing comes (`way` with, press or after; `at` and `n`, which press of how
  many; `pts`, `points`, `unseen`), `set(list, ids, way)`, `points(list, id, on)`, `tidy(list)` after every change, `shut(list, strip)` where a strip is taken off,
  `groups(paras)` the points of a text (one set further in comes with the one above). It answers a word where it cannot, and writes ordinary steps: never a second
  engine, never a step written by a screen.
- **What is kept is values**: on the thing `ap` (1: it waits), `pts` (1: a step a point) beside `shows` and `se`; on a step `ow` (made by a row), `au` (it comes by
  itself), `ex` (a press in which a thing only goes), `un` (out of sight, the strip is full). A slide with no strip of its own keeps `{ k: "steps", by: "rows" }`,
  which no drawing shows (`stepsHid`). Nine steps on a strip that shows, sixty on a slide.
- **Who hides it**: only a player that says `wait` (`stepper`'s `opts`, the show, Preview, the downloaded page presented). A thing with `ap` is not there before its
  step and is never dimmed after it. A small copy, a slide read, a print and a PDF draw everything. Come back to by Back, a slide stands with all of its presses
  made (`land`); begun, what comes by itself starts once the slide is in (`begin`).
- **A thing that goes** goes with the press after the one that brought it; `se.out` needs no `shows` of its own.
- `node tools/check-appears.mjs` (`tests/test_appears.py`); the walk's block "PS1".

## Shrink text in a small picture (step FX30, 24 December 2026; decision 5958)
- **One rule, `fitWords`**, measured where the drawing is laid out. A small drawing is made before it stands in the page: its texts are marked (`data-fitw`) and made smaller as soon as it is laid out (`words` in `mini`), once the fonts are in; the drawing kept takes the result over, so the next copy stands right at once.
- `data-small` on a title or a text says how much of its size it is drawn at.
- The walk's block "FX30"; the point P35.

## What a chip stands on, and a sample's face (step FX30, second part, 24 December 2026; decisions 5965, 5966)
- **One rule, `chipFace`** (`canvas/renderer.js`), for the chips of a step strip and of a controller (`--cv-cg`, `--cv-ct`, `--cv-cb`): the theme's own; on the app's dark face (`night`) that face's raised ground,
  words and line; a controller on a slide's own dark ground stands on a ground a little lighter than the slide's, its words white. A step strip there keeps its light boxes.
- **A tile of a dashboard, a sample of the Controllers and Steps windows and of the living blocks** are drawn with the app's face (`PORTAL.canvas.tileFace`).
- **`PORTAL.chooser.live` wears the app's own face** where its place names none (`data-face="app"`), also where the reader set it by hand against the device's: the shell's one rule `PORTAL.wearFace` (`shell/views.js`), asked again as the app changes its face.
- The walk's block "FX30"; the points F117 and F121 (`tools/points.js`, the look `reads <selector>`: every word against what it stands on, three to one at least).

## A paragraph's own level, mark and indents; a link in the words (step OP1, 24 December 2026; decisions 5972, 5973, 5977 to 5979)
- **Values on a paragraph**, cleaned by `pfOf` and `markOf` (`canvas/model.js`; the store's twins `cvPf`, `cvMark`): `lv` its level (0 to 4); `mk` its own mark, `{ s, c?, z? }` a sign with its colour and its
  size beside the words', or `{ n, at?, c?, z? }` a numbering ("1.", "a)", "I." and the like) with its first number; `pf` its own room, `{ l, i, sb, sa, lh, al, pt }` (how far in, how far its first line hangs, before,
  after, its lines, its side, an empty line's size). A paragraph with none of them is a line of its text's list as before.
- **The mark is drawn, never kept in the words**: one rule says every line's mark, `PORTAL.canvas.marksOf(paras, list)` (numbers count on by level and start again under a new parent); the renderer writes it as `data-mk` and
  the stylesheets draw it (`shell.css`, `styles/portal.css`, word for word), so typing, search, copy and a screen reader have the words alone. A new line typed in such a list goes on in its place and look (`splice`,
  `editor/typing.js`), never with its link; Tab and Shift+Tab move its level.
- **A link in the words is a run's `web`**, an address by the one rule `PORTAL.canvas.web(text)` (the store's `cvWeb`): a web page, a mail, a telephone; anything else is "". The renderer writes `<a class="cv-web">`, alive where the slide is
  read, presented or stands in a page's file, opening beside the app with `noopener noreferrer`; on the editing screen and in small drawings it is words. Among words that are pasted only a web page or a mail stays a link. Set by hand since step PC1 (Ctrl+K, "Leads to": `docs/reference/editor.md`); alive on a sheet to print too (`links`).
- **`ck` on a look**: these words keep their colours on whatever ground (a file's); without it dark words on a dark ground are turned white as before. **`wb`** on a shape: its words stand in the form's own room, as the format has it.
- **A picture seen through a window** keeps its effects and its flip: they lie on the thing, the window on a layer within (`cv-winl`).
- **A cell holds 600 letters** (`LIMITS.cell`, the store's cleaner and the file writer alike).
- **Rows coloured by turns by their cells' own fills stay so when sorted** (`tbTurns`, `editor/tables.js`): the colours and lines are the places', put back in the same step of Undo; other colours go with their rows.
- **Checks**: `tools/check-canvas.mjs`, `tools/check-store.mjs`, `tools/check-deckfile.mjs`, `tools/check-opendeck.mjs`; the points P7 and P9.

## A small drawing on its slide's own ground; a chart's title and a long list on a slide (step S17-Fb, F248, F229 and F316; decisions 6030 to 6032)
- **The ground**: `mini` draws a slide with a ground of its own (`bg`) on it whatever the app's face; `slMini` and the editing screen's `miniNow` say `own` for a slide in a theme the presentation does not wear too, as the show's `_cvGround` does. A place that says its face (`face`, the presenter's window) with a ground chosen in the show keeps its rule. A slide with none of its own follows the app's face (observation 76).
- **A chart's title on a slide** breaks into two lines (the stylesheet, `.slv-tile`), then gets smaller, down to seven tenths (`titled` in `PORTAL.slideKit.fit`); only a longer one takes a third line. Read, edited, small, presented and in the files alike.
- **A list in a file** (`rowed`, the same fit, only where a slide is drawn for a file: `data-export`): rows below the box go, and one line says how many more there are, those of its further pages counted. A pivot table keeps its own (`pvFit`).

## The words "Open <dashboard>" of a slide made long ago (step HF10, 25 December 2026, point F559; decision 6094)
- **The cause**: a slide's old record is carried as the app opens (`slBoot`), before a dashboard has its address (its record is still being read), so `slToName` answered nothing
  and the words were left out for good; the link itself stayed. **The name is now its line's in the list of pages** where the address is not there yet (never a data
  source by itself, which has no dashboard).
- **A slide that lost them gets them back from its link, once** (`slSaid`; the ids of the slides looked at are kept, `portal.open-line`, so an old slide a backup brings is looked at too), by
  one rule, `PORTAL.oldLinks` (`templates/oldlinks.js`, after the shell: it is needed once in a slide's life): a text that leads to a dashboard, fitted to its box as a carry leaves it, with no
  such line in it; the page's name on a link with no words of its own, else "Open <page>" under its words; never the heading over a table or a picture, which never said it.
- **Never a link made by hand**: only a slide made until 11 December 2026, the last day slides were kept the old way, or one the trail says was carried; never one the trail says was changed since,
  or had something put on it; never a text in a layout's place (`pad` 0, `l0`); and where the trail no longer holds the carry itself, only a text that still stands on the twelve columns
  the carry laid out. Words taken off by hand stay away.
- **Its limits**: a slide that lost the words and was changed since does not get them back, since a link made by hand cannot be told from a lost one there. A link kept with neither a title nor a
  note was left out whole at the carry; nothing of it is kept, so nothing brings it back.
- **The guard**: the walk's block "Slides on the canvas" (the first opening), the press of F559, `tools/check-canvas.mjs` (the rule) and `tools/check-direct.mjs` (once, and what is left alone).

## Words of a weight and a case of their own; a box high enough for its columns and its curve (step TX1, points F187 and F189; decisions 6097 and 6098)
- **A run of words may keep `w`, `cs` and `ls`** (the room between its letters, in points) (`runOf` in `canvas/model.js`, its strict copy in the store): a weight between plain and bold (300, 500, 600),
  with `b` beside it saying the nearer of the two for every reader that knows no other, and a case (`upper`, `title`; `none`: as typed where the text itself is in
  capitals). Drawn by the renderer's `runOf` and a sheet's cell; the presentation file says the capitals as its own (`caseOf` of `deckfile.js`), each word
  capitalised as written words, and a weight as bold or not. A cell's words take a case too, never a weight (a cell has bold alone).
- **A box that grows to its words is as high as its columns need** (`grow`, `editor/typing.js`): the browser finds the least height at which they hold every word. It
  was as high as one column, so the second stayed empty. Typed in, or sized by hand, it is made higher where the words need it, never lower (`keepH`, `growHand`).
- **Columns whose box is lower than their words run on past its foot, evenly** (`fitWords`, `data-cols`, wherever a slide is drawn): the browser had stood them in
  one column more, outside the box and unseen. A text set to shrink is made smaller first.
- **Words along a curve are drawn at their own size because their box is large enough for it** (`curveBox`, `canvas/slides.js`): the drawing still fits the words to
  the curve, as the presentation file's own form of it does, so a box made larger by hand gives larger words, and one made lower grows back. As wide as it
  stands where a curve of that width holds them, else narrower or wider about its middle, never larger than the slide.
- **Straight again gives back the width a curve took** (`curveOff`, F645), and the place, in the same step of Undo; a box sized by hand meanwhile keeps its own. It is
  remembered while the editing screen is open (`E.curved`), never kept with the slide.
- `tests/panel-text-before.json` had written the fault down (a curve chosen made the box a strip); its eight values of Follows and Columns were changed by hand
  with this step, and no other.

## A living block says the right figure and can be read (step BK1; points F202, F530, F565, F121; decisions 6145 to 6148)

Written 26 December 2026 by the step's worker, from the brief `docs/briefs/BK1.md`.

- **One figure is written one way in the whole block (F530)**: a block writes a figure it works out itself after one its page wrote (`scaled`, `like` in `templates/blocks.js`). After a figure
  under a thousand it wrote 2390 where the page writes 2,390: a goal's stairs, a burn-down, a tank that drains, a snowball, a pace, a leaky bucket, a forecast, rings, a duel and runners against
  a target. `grown` writes it in the size it has; `like` takes the row's figure of the same size first. A page's short money goes from thousands to millions. Every kind is asked.
- **A block goes by its card's name (F202)**: `PORTAL.blocks.called(q)`, asked by the panel, the list of kinds, a tile's name, a downloaded page and the words read aloud. An offer of `INFO` with
  `ex` names every block of that kind in that look. A new offer needs no code. A target typed was right already, under every filter; the automatic one follows the figures.
- **An empty cell of two groupings is named (F565)**: `figs0` (`widgets/reading.js`) hands `to.no`, the cells its own sums hold as empty, beside the figures; every kind of `CROSS` says them. Its line and the one
  on what stands below zero take a row each where one row has no room for both whole (`lowRows`), so neither is cut to a count for the other.
- **A word nobody could read turns, and no other (F121)**: `standing` says of a white word, and of one in good or bad, which mark lies under it, once the block is dressed, so no kind says it
  for itself; `blkInk` (`canvas/moving.js`) writes it: under 4.5 to one, a large word (24 and more, bold 19) under 3; in shades of the theme's colours alone. Domino pieces lie on the ground before they stand, never over the names.
- **A block chosen on a dashboard asks its figures once (F702)**: the panel asks for the block at every row, most of them for its options alone; `blockOf` hands its figures only where they are
  read (`figsLate`, `widgets/hand.js`). Adding a block runs 1.2 million calls of the page's code for 3.65 million, so its ceiling in `tools/perf/budgets.json` is lowered, never raised.
- **The checks**: `tools/check-blocks.mjs` (all kinds), the presses of the four points, the look `marks <selector>` of `tools/points.js`: words against the mark under them, 4.5 to one.

## Words copied in another program as a text's values (step PC1, points P41 and P39; decision 5915)
- **One pure rule, `PORTAL.canvas.wordsIn(html, { chars, paras })`** (`canvas/wordsin.js`) gives `{ paras, cut, dressed, tables }`: the clipboard's markup read as text, tag by tag, once from its first letter to its last, never put into a page. Bold, italic, underlined, struck through, raised, lowered (from tags and from styles alike), a link by `webOf`, a list's levels; a number's line has its own mark and place (`mk`, `pf`), so what began at 3 begins at 3.
  A word processor's own lists are read by the level their paragraphs say and the mark written before them. Scripts, style sheets, pictures and hidden words are passed over; an address that is none is dropped, its words stay.
- `wordsIn.plain(text)` is the same of bare words; `wordsIn.cells(html)` says whether a table stands there with no word beside it.
- **Checks**: `tools/check-wordsin.mjs` (`tests/test_pasteany.py`): what comes out is what the canvas's cleaner keeps, letter for letter.

## A chart wears its slide's ground; a colour chosen by hand stays (step SW2, 26 December 2026; points F473 and F510; decisions 6141 and 6142)
- **A live chart on a slide wears its slide's face, light or dark, whatever face the app has**: `chartOf` of the renderer says it on the chart's place, `data-wears` "light" or "dark", by the slide's own ground
  (`dark` of the drawing). Until this step the tile took the app's face, so a chart stood on a dark tile in the middle of a light slide. The reading page, the editing screen, the show, a small copy where a chart
  is drawn live, and the downloaded page all draw by it. A file's and a print's drawing (`play: false`) keep the face they are drawn in, as before.
- **The two faces are the theme's own values, never written in a stylesheet**: `engine/theme.py` `faces()` writes them for `[data-wears]` where `styles/portal.css` holds the mark `/*@faces*/`; a rule of the
  stylesheet that asks for the dark face (`:host([data-theme="dark"])`) minds `data-wears` too. A new such rule about something a chart draws does the same in the same step.
- **A cell coloured by its value** (`widgets/tablook.js`) hands both inks, `light-dark(…)`, so its words are read against the face it stands on.
- **A colour chosen by hand is shown as chosen on the app's dark face** (`byHand` in `colourOf`): where it can be made out there, 2 to 1 at least (`ON_LEAST`, the least a word on the brand may have). Below that
  it turns white, as every colour did before: navy (#1F3864) is 1.57 to 1. A colour of the theme's keeps the theme's rule (4.5 to 1, else white). On a slide's own dark ground nothing changes.
- **A small copy and a dashboard's tile keep their own rule, `reface`**: the same hue, made lighter, since their words are small.
- **Checks**: the presses of F473 and F510; the walk's block "SW2, second part": nine forms on a light and a dark slide, the app light and dark, the same tile colour for colour and every word readable.
