# Templates and the Templates screen: reference

Word for word from the instruction file as it stood before step RS1 of `docs/plan-restructure.md`, then kept up to date by each step. The rules in short, with the paths they apply to: `.claude/rules/templates.md`.

## Design themes (continued)

- **A slide file as a template, exactly as designed** (round step R7; the owner's observation 41: "Inside the template, I should be able
  to upload these slides, where the user can use these beautiful slides and create a presentation"; chosen "exactly as designed", "one
  template, all its slides", "Both: built-in from Git, uploads are mine"; decisions 773 to 788). A second kind of presentation template
  beside the layout-and-words kind of observation 16c, which stays.
  - **What is kept is values**: a deck template with `"design": 1`, each slide keeping its `canvas` (`{ objs, bg, pic, own }`, a slide of
    one's own's canvas whole). Its slides wear no theme (`"none"`; `own` puts the theme's title and subtitle away), so the theme chosen is
    never laid over them. **Both cleaners keep a designed slide's canvas by its shape alone** (`canvas` in `templates/gallery.js`, `_canvas`
    in `engine/build/gallery.py`: change the two together; `tests/test_gallery.py` compares them); what each thing holds is cleaned by the
    canvas's own rule where a slide is made of it.
  - **One rule makes a slide of a file a slide of one's own, `PORTAL.canvas.design(reading, size)`** (plain values in and out, naming no
    slide, file or kind of shape): `fromFile` makes the page's own kinds, fitted to the slide (scaled to fit, centred), and four general
    rules settle what a slide of one's own keeps no file for: **a picture of the file** names its part (`make: { part }`); **a text** has one
    padding, the smallest of its insets, its box moved so its words stand where the file has them, and its words shrink rather than run past
    the box; **what the page has no twin for** (a free form, a pattern, a picture cut to a form, the form under words that is no rectangle, a
    table, a chart) is its own drawing (`make: { svg }`); **what the layout and master draw** is one drawing of the whole slide, its ground
    picture (`pic.make`), beyond 80 things the lowest that are no text drawn into it. **Every slide of a file is read by
    `PORTAL.deckRead.read(bytes, name)`** (step OP1; `PORTAL.brand.deck` before; a hidden slide left out; 30 at most; the pictures it
    names handed along). **The shell turns each `make` into a picture kept inside the slide** (`tpDesign`, `tpPicture` in `shell/`: a
    PNG, JPEG, WebP or GIF small enough as it is, anything else drawn by the browser at its size on the slide, 192 to the inch, made smaller
    until it fits 700,000 letters). A new thing a file may bring is a rule of `design`, never code in a screen.
  - **On the Templates screen**: Bring a template's first way is **A slide file** (`#tp-ways [data-v="slides"]`, its drop place `#tp-sdrop`,
    `#tp-sfile`; a .pptx or .potx of 40 MB at most); the template comes in under Yours, named after the file, opened, what was left out said.
    Its tile says **"Its own design"** (`.tp-own`) and, chosen, the theme dropdown gives way to a pill that says so (`#tp-ownd`). **Use this
    template** makes a presentation of all its slides (`tpUseDeck` through `dkSlide(.., cv)`); **New slide** adds one or all (`tpAddSlides`
    with the theme `"none"`), one step of the page of slides' Undo. A slide made from it is named only by what is typed (round step R2); the
    storyline calls it by its own title, else by its place (step FX27; by its largest text before). Its animations are not kept (said); "Make it the company's" is not offered
    for it.
  - **Where one of one's own is kept**: its slides' canvases are **a record of this browser** (`tpl:<id>`, `PORTAL.ingest.keep`; Back up and
    the workspace carry every record), the list `portal.templates` its names only; read once a visit as the screen opens (`tpDsLoad`,
    `tpDsOn`); Remove takes the record too. Download writes it whole; "A template file" reads 40 MB at most. A file of the whole portal
    carries the presentations made from it, never the template (it carries no gallery).
  - **Built in from Git**: the slide files of **`gallery/slides/`** are made into templates by **`tools/make-slide-templates.mjs`**, which runs
    `PORTAL.shell.templates.design` in the built page in the walkthrough's browser and writes `gallery/<id>.json` (with its file, `src`) and
    `gallery/index.json` (group "Designed slides"); a file taken out takes its template out. Run it by hand after changing a file of the
    folder (`python3 -m engine build && node tools/make-slide-templates.mjs && python3 -m engine build`); the same file gives the same
    template byte for byte; `tests/test_gallery.py` fails when a file of the folder has no template. Built in: none (the owner's
    observation 61, task T1: the owner's files were test material only and left the repository; the folder stays, empty, with its
    README; the walkthrough makes one built-in template in the page from a file made for the tests to check the way).
  - Its words speak French and Spanish (`WORDS`, `PATS`). Walkthrough block "Slide files as templates (round step R7"; the fixture `design`
    in `tools/check-canvas.mjs`. **Known limits (R7b, decision 788)**: a file's table is a picture of it, not the page's own table; a text's
    own wrap and four insets wait for R13; words the file lets run past their box are made smaller instead; a drawing made into a picture is
    sharp at the slide's size but not when zoomed far in; a picture of a file's own of more than 700,000 letters is made smaller.
- **The Templates screen, the one place to start** (round step R4; the owner's observations 39 and 43: "Let's have one template, and
  I would like to use the template that we have"; "Always start with this 'from template' option"; "Replace it too"; "Drop the seven
  layouts"; "Two cards: both"; the mock's section 3, "confirmed as drawn"; decisions 711 to 727). It wins over every older rule of this
  file that names the New slide window, its seven layouts, New > From a template or New > From a description.
  - **One screen from a description** (`tpOpen(into, o)` in `shell/`, `#tp-win`; `PORTAL.shell.templates.open`): `o` = `{ kind
    ("deck", "dashboard", "" every kind), slide ({ deck, after, into, edit }: a slide is added), focus, bring ("file", "desc") }`.
    **New presentation** (`documents.newDeck`, the home's New, which makes it in the folder shown) opens it as
    "Start a presentation", **New dashboard** as "Start a dashboard", **New slide** (a page of slides' dashed tile, the editing screen's
    strip, `decks.add`, `slides.make`: `slNew` is a thin way in) as "Add a slide"; `documents.fromTemplate` opens it on every kind. The
    New menu holds New dashboard, New presentation, Bring in a presentation, Create with Madav and Your data sources (step N2: an icon and a name a line, about 240 px, the longer words under the pointer): **From a template and From a
    description left it**.
  - **Its first cards** (`.tp-start`, `data-tp`; chosen by a click, made by Create `#tp-make`, a double click or Enter): **Blank
    presentation** (`blank:deck`: one empty slide in the theme of the dropdown, its title typed at once, the presentation named "New
    presentation"), **Blank dashboard** (`blank:dashboard`: what New dashboard opened before, `docNewDash`: your figures, or the KPIs you
    have); when a slide is added **Blank slide** (`blank:slide`: the theme's ground, logo and page number, a title to type) and **Empty
    white slide** (`blank:white`: no theme, nothing on it), then **Your layouts** (`lay:<id>`, `#tp-lays`, each drawn in the theme
    chosen, a cross removes one; "Save as a layout" stays). Blank stands first in the templates' grid (with layouts: its own row).
  (Step NW1: Save as is out of the code; "The New screen; Save as out of the code", `docs/reference/templates.md`.)
  (Step SL1: Blank slide and Empty white slide left this screen; both are Blank of the card of slide layouts, `docs/reference/editor.md`.)
  - **The theme is a small dropdown beside the search** (`thDrop` in `shell/`, `PORTAL.shell.themes.drop(o)`: one control of the
    shell from a description, `{ id, value, none, manage, picked }` -> `{ el, ready, value(), key(), wear(), name(), set(), shut() }`;
    `#tp-theme`, its list `#tp-theme-list`, each theme with its main page drawn tiny and its brand colour beside it, then **No theme**
    (plain white slides, `none`), then "Manage themes…" `#tp-theme-manage`, the Design themes list; keys: the arrows, Home, End,
    Escape). The default theme is chosen; **when a slide is added it starts on the theme of the slide it follows** (observation 43; a
    presentation keeps no theme of its own). Never shown for dashboards (a theme acts on slides only). **A presentation's templates
    are drawn in the theme chosen**: each slide's parts laid on a canvas by the one rule of tiles on a slide (`PORTAL.canvas.carry
    .slide`), drawn by the canvas's renderer (`drawn` in `tpOpen`), turning through its slides under the pointer.
  - **A template's detail** (a click on its tile): its slides large and small in the theme chosen, its storyline and transition; for
    a new presentation its name and **Use this template** (`#tp-use`, `tpUseDeck` with the dropdown's theme); **when a slide is added
    Add this slide (`#tp-add1`, the slide shown) and Add all N slides (`#tp-addall`)**, put after the slide the screen was opened on
    (`tpAddSlides`: in its presentation, else its section), its notes from the template, **one step of the page of slides' Undo**
    (`histDo`; a blank, white or layout slide stays out of it, as New slide always did: decision 409). A dashboard's detail is as
    before (Bring new figures, a source of yours).
  - **A built-in template is taken off the list** (the build's and the company's: its three dots `.tp-more` > "Remove from the list";
    "For now, make it editable for everyone"), **in this browser only** (`portal.tpl-off`, a list of keys; carried by Back up and the
    workspace's `more`), and **put back** from the foot (`#tp-offs`, "1 removed · Put back": a small menu of the templates taken off,
    each "Put back", and "Put them all back", `#tp-putall`). The reader's own keep their Remove in the detail.
  - **Bring a template** (`#tp-in`, at the foot; the owner's observation 41: "one option where the user can bring templates from
    outside"): a view of the screen with its ways as a row of buttons (`#tp-ways`): **A slide file** (since round step R7, the first: see
    "A slide file as a template, exactly as designed"), **A template file** (a drop zone `#tp-drop` and
    `#tp-file`; `tpFileRead`: cleaned, kept under Yours) and **Paste a description** (the assistant's own window hosted in the screen:
    `PORTAL.assist.fromWindow(into, { host, theme, done })`, its theme the screen's dropdown).
    `PORTAL.shell.assist.fromDescription(into)` opens the screen on Paste a description.
  - **The Draw fault** (observation 39.5: "When I enter JSON and click on Draw, nothing happens"), found in this step: a description
    pasted as people paste it (curly quotes from a phone, code fences from a chat, words around the object, a comma before a closing
    bracket) was refused and Draw stayed greyed with the reason under the preview; and the folder the window was opened from was lost
    (a comment had swallowed `into` of the shell's kit since piece 9). Now **one rule reads such text leniently** (`loose` in
    `assist.js`, before `clean`; the same text always reads the same way), **Draw stays pressable while there is text** (pressed before
    the text was read it reads it first), **what cannot be drawn is said beside Draw** (`#as-dwhy`), **a drawing the browser does not
    finish in 20 seconds is said** (Draw stays off until it answers: never drawn twice), and the folder is handed on again (`KIT.into`).
  - **Deleted from the codebase**: the New slide window (its description in `slNew`, its ids `#ns-win`, `#ns-themes`, `#ns-layouts`,
    `#ns-lays`, `#ns-scratch`, `#ns-manage`, `#ns-state`, `#slide-make`, `#slide-title`, its words) and the seven layouts (`LAYOUTS`,
    `layout`, `sampled` in `canvas/` and their words). A slide made from a layout before keeps its places.
  - **The chooser stays one central component** (`templates/chooser.js`, `PORTAL.chooser.open(desc)` and `.row(group, desc)`, its own
    script `#shell-chooser` before the shell; its look the block "the chooser" in `shell.css`; it names no slide, theme or layout):
    the slide's chart window opens with it (`editor/`); the theme of a presentation brought in and of the assistant's card is
    the one dropdown `thDrop` since step EN2 (`slThemeRow` deleted). **A new window of cards to start from goes through it**, never markup of its own. **Since round step R17
    it is also a gallery**: `desc.search` (a search over the cards' words), a group of `chips` (a bar of chips with their `count`, a
    `dash`ed one to bring something new; never searched) and cards whose drawing is `live` (the larger gallery card), and
    **`PORTAL.chooser.live(o)`, the one rule that draws a thing small only once it comes into view** (one IntersectionObserver, one
    queue made a few a frame, refitted as its box changes; drawn at its own width and fitted, centred; `o.shadow` a root of its own
    that wears the pages' look and `o.tokens` its colours; nothing in it answers the pointer; the block "the chooser as a gallery" in
    `shell.css`, `.cz-th` also in `styles/portal.css`). **A new gallery of real things drawn small goes through it**: the slide's chart
    window and the dashboards' Add window do.
    **Since step N11 a group may be ticked** (`group.multi`; the owner's observation 89: "the user is given options to
    select and add rather than creating it"): `desc.chosen` then gives a list of keys, several cards are lit with a tick at their corner
    (role checkbox) and the arrows move without choosing; a front page tile's "+ Add a block" ticks figures and charts so.
  - **Compact, and Bring a template in the house theme** (step N7; the owner's observations 68 and 69: "tile are very big, make these
    tile compact"; "all tile should be Madv Huse theme design"; decisions 1048 to 1058). **Six tiles to a row at 1440 px** (`.tp-card
    .tp-grid`, at least 168 px each; two on a phone), a smaller drawing, **the name and one line** (`.tp-foot`: the kind's icon, its kind
    and its count, "Presentation · 7 slides"; a first card's own: "Presentation · 1 slide", "Dashboard · Your figures", "Slide · In the
    theme"); **the description on hover** (the tile's `title`; kept for a screen reader, `.tp-about` hidden) and in the template's
    detail; "Its own design" and Yours or Your company's as small marks on the drawing's corner (`.tp-marks`). **The line never cuts a
    word**: where it is wider than its tile its icon is put away, then its kind (`fitFeet` in `tpOpen`, again whenever the grid's width
    or its words change). **Bring a template**: the back arrow stands in the Templates icon's place (`#tp-bback`, "Back to the
    templates"; Escape too), the head reads "Templates › Bring a template" with its sentence under it, and its ways stand on the head's
    line beside the theme (`.tp-wayhost`); no "All templates" button and no heading in the body (the detail keeps its "All templates",
    `#tp-back`). **Every box is a tile of the house theme** (9 px corners, the face's line, its ground and shadow) across the window's
    whole width and height: the drop zones (`#tp-sdrop`, `#tp-drop`), and in Paste a description the text field and the preview,
    side by side at one height, Choose a file and Draw on one line under them (`.tp-bpane .as-inside`: the assistant's own window
    elsewhere is unchanged); on a phone one column that scrolls. A dashboard's templates and Blank dashboard get the same tiles.
    Walkthrough block "The Templates screen compact, and Bring a template in the house theme (step N7".
  - Its look: the block "round step R4: the Templates screen" in `shell.css` (`.thd…`, `.tp-start`, `.tp-bk`, `.tp-more`, `.tp-mmenu`,
    `.tp-offs`, `.tp-bring`, `.tp-drop`, `.as-inside`, `.as-dwhy`). Every new word speaks French and Spanish (`WORDS`, `PATS`: "Add all
    7 slides", "2 removed", "1 slide added"). Walkthrough block "The Templates screen (round step R4)"; the older blocks make a slide
    or a presentation through it with `TP_MAKE(page, pick?)` and `TP_DECK(page, title)`. **Known limits**: a template's tile draws its
    words at the slide's true size, so they are small; a presentation made with No theme gets no cover and no closing
    of its own since round step R5 (both kept hidden, to be put back); dashboards' templates are still drawn as maps.
## Templates

The owner (7 December 2026, `docs/history/studio-plan.md`, piece 8; chosen: the built-in set "Reviews, Projects, People, Money and
operations" and any other an industry must have, "one or the other", "ground and transition", the company's own "both"):
**a gallery of templates, each a look, a layout and an approach, always in the company's design.**

- **A template is a description, never code** (`templates/gallery.js`, `PORTAL.gallery`, its own script `#shell-gallery`;
  `engine/build/gallery.py`, block `tp-data`; the contract in `docs/data-contract.md`, "Templates"): a presentation (its
  slides, each with a title, a subtitle, what to say there and up to twelve parts with their widths and hint words; and its
  look, its transition: **a template brings its layout and words only**, the owner's observation 16c, so it holds no ground and its
  slides wear the theme chosen when it is used, that theme's whole look) or a dashboard (its tiles, each a chart's form over **roles**, never over
  columns: `m0` the figure that leads, `g0` the first grouping, `gs`, `id`, `month`, `rows`). It names no colour, font or
  company. **`clean` in the build and in the page are the same rule: change the two together** (`tests/test_gallery.py`
  compares them on every template and on untidy and hostile ones). **A figure never travels in a template**: a value with
  a digit becomes a dash, and saving keeps words with each figure a dash (`nofig`).
- **Where they come from**: the build's gallery (`gallery/*.json`, in the order and groups of `gallery/index.json`:
  seventeen presentations and six dashboards); **the company's own**, a folder its settings name (`"templates"` in
  `portal.config.json`, `docs/company-settings.md`) and, with the shared store on, **"Make it the company's"** in the
  gallery (`templates` in `functions/api/store.js`: the whole list as values, an editor's only, kept under the address
  that signed in; each browser keeps a copy, `portal.tpl-company`, this device's, and takes a newer list at its next look);
  and **the reader's own** (`portal.templates`, up to 24, the workspace part `templates`). The company's stand first, under
  "Your company's"; the reader's under "Yours".
- **The gallery** (`tpOpen` in `shell/`, `#tp-win`; since round step R4 the Templates screen, opened by New presentation, New dashboard and New slide: see "The Templates screen, the one place to start" under "Design themes"; a document made stands in the folder chosen): a search,
  All, Presentations or Dashboards as a row of buttons with icons, the groups as chips, and every template as a tile
  **drawn live from its description** (`tpPrev`: a presentation's first slide, turning through its
  slides under the pointer; a dashboard's map of tiles). A template's detail: its slides large with their thumbnails and
  its storyline (each slide's title and what to say), or what each tile will show **in words** (`tpWords`); **the theme its slides wear,
  chosen there** (the screen's dropdown since round step R4, the default chosen: observation 16b); its transition; a
  name; Use this template; Download; for the reader's own Remove and Make it the company's.
- **A presentation from a template** (`tpUseDeck`): its slides in the theme chosen, each its parts and hint words laid on its canvas
  (`ph` on each thing; a picture to choose a place for a picture; since plan step S15 by `dkSlide` and `slOn`), what to say as each
  slide's notes, and **its transition as the presentation's own** (`look` on a deck: `dkLook` in `shell/`, the deck-aware `trOf` in
  `present/`). A template kept with a ground is read without it (`clean` in both cleaners and the store's `templates`).
- **A dashboard from a template** (`tpUseDash`; `fill` and `roles` in `views/lib/kpihost.js`, `tpl` on the page's record):
  on **new figures** (the Bring your figures window, its map laid out as the template; `brOpen(.., tpl)`) or on **one of the
  reader's sources** (a dashboard drawn from that source, as Link's "a new dashboard of the two" is). The roles are filled
  by the fixed rules of a dashboard built at once; a tile whose role the figures lack is left out and said
  (`#sheet-built`). **The same template on the same figures always gives the same dashboard.**
- **Save as a template** (`tpSaveDeck`, `tpSaveDash`, `tpSaveWin`; `fromSlides`, `fromPlan`, `fromTiles`): every
  presentation and slide of the user's own (the slide's line, the home's three dots: **words and layout**, or **layout
  only**, each part then holding its kind's hint, `HINT`), every dashboard whose page is a view of its own (the home's
  three dots, a page from a file's line, **Saved views** on every page of the engine: `shape` on `LIVE.eng`, `abstract` in
  `kpihost.js`; a text, a tile from another page or a drawing of the page's own stays out and is said), and **Keep its
  layouts as a template** when a deck is brought in (`#dk-tpl`). Used again, a dashboard's template gives the same layout.
- **A template file**: Download writes one (the shape of the company's folder); Add a template file reads one or a list,
  cleaned, into Yours. Not for a viewer, not in a file (a file of the whole portal carries no gallery: `tp-data` is
  emptied). Everything new speaks French and Spanish (`WORDS`, `PATS`), the built-in templates' names, purposes and
  storylines included; **the hint words written on a slide stay as the template gives them** (they are the user's to
  write over).
- A new built-in template is a file in `gallery/` and a line of `gallery/index.json` (with its words in `WORDS` for the
  two languages); a new part or tile form is a line of `KINDS`/`FORMS` in both cleaners, its drawing in `tpPart`/`TP_DRAW`
  and its words in `tpWords`. The walkthrough block "Templates" checks the gallery, both uses, every Save, the round trip
  of a file, the store and French and a phone.

## Rules (continued)

- **A slide kept as a layout** (the owner chose "duplicate and template slides"): "Duplicate" and "Save as a layout" stand in a
  reader's slide's Slide panel (its editing screen); a layout is what stands on the slide under a name (`portal.slide-layouts`, up to twelve, `slAsLayout` in `shell/`;
  since plan step S12 kept as objects with the main area they stood in, `{ id, name, objs, at }`), offered on the Templates screen when a
  slide is added ("Your layouts") and removed there with its cross. A slide made from it holds copies with ids of their own, what a click or a
  joined line names naming the copy (`PORTAL.canvas.fresh`, plan step S15, decision 622).

## A template's tiles in the Charts step (plan step U10)
- A dashboard template brought figures (`brOpen(.., tpl)`) proposes its tiles, filled from the file by `PORTAL.kpiHost.fill`, as the
  Charts step's proposals ("Proposed by the template “…”"); unticked, added to or reordered, the dashboard keeps exactly those charts
  (`charts`), else it is laid out as the template, as before. The window's map of tiles is gone (observation 93).

## The one start window; no built-in template; From what you have; one Save as (step OL-SD)
**Step NW1 replaces the window, the picker and Save as below** ("The New screen; Save as out of the code", at the end of this file).
The owner (16 December 2026, observations 286, 290, 292, 293, 296, 300): "I think we should not propose any templates. Only if a user
saves in the dashboard as a template in Change should it appear here"; "Remove all templates. The only template that will be shown here is
what the user stores as a saved template. I prefer to have this new options screen consistent for dashboards and presentation"; "Why
can't we use the same design for the create pop-up screen ... Just remove unnecessary things and templates, and add options that are
relevant for the dashboard and slides"; "A new dashboard doesn't always mean a new file. It is creating a dashboard from existing data,
existing charts, and existing tiles"; a template and a layout: "Merge into one".
- **No built-in template**: the 23 of `gallery/` (17 presentations, 6 dashboards), its index, its folder of slide files and
  `tools/make-slide-templates.mjs` are deleted from the codebase, with their words; `engine/build/gallery.py` hands the page the
  company's own folder alone; the categories are gone (`paintChips`, `groups`). Templates people save, the company's own (shared, or
  its folder), "Bring your own template" and design themes stay. Where none was saved the window says how to save one.
- **The one start window** is the Templates window trimmed (`tpOpen`): the Theme (a presentation) and the search kept; the switch
  **Presentations | Dashboards** (no All); the cards, the same card, are the ways: Blank, each template saved, From what you have,
  Upload, and for a presentation Bring your own template (`starts`, `ways`); the foot Close and Create. New > New dashboard and New
  presentation open it on their kind; "Bring in a presentation" left the New menu (it is Upload of Start a presentation, `dkPick`,
  never a second reader); the small window "A new dashboard" is deleted (its ways are Blank and Upload).
- **From what you have** is the picker inside the same window (`have`, `haveMake`): where the pieces come from as chips (every
  dashboard and loaded source; an empty dashboard by the tiles it holds; for a presentation its presentations first), the source's
  tiles and the chart each column makes, drawn live, ticked across sources, Pick all, Live from their dashboard or My own copy, Create
  with n pieces. What a source offers is the engine's one rule (`PORTAL.farTiles`, `farCols`, `farShot`), read by the one Add a
  chart window too. A dashboard's pieces land as tiles drawn by their own page (`inbox`); a presentation's as copies of the slides
  ticked and a slide a tile.
- **Remix is out of the code (step CD1, the point F197)**: "Make my own from this" stood in a dashboard's three dots on the home and opened the picker
  with every tile ticked; Copy stands there and copies the whole dashboard. Single tiles are picked at New dashboard > From an existing dashboard.
- **One Save as…** (`PORTAL.shell.templates.saveAs`): the same button in the same place on a slide's and a dashboard's editing screen
  (`ed-saveas`), a dashboard's page tools and a document's three dots: the whole presentation or dashboard as a template, or this
  slide / this tab as a layout. "Save as a template" and "Save as a layout" as two buttons are deleted. A tab's layout
  (`portal.tab-layouts`, twelve at most) is its charts as the engine describes them and their widths, no figure (`tabShape`); "+ From a
  layout" beside "+ Tab", only where one is kept, makes a tab of the charts this dashboard's own figures can draw, the others left
  out and said (`tabFrom`), one Undo. Its row of the core table: `saveas`.
- **The small Present icon is deleted** (observation 301): it ran the same `preview()` as Preview; it stood on a slide's and a
  portal page's top line of the editing screen.

## Small tiles: the cards to start from come from the chooser (step EN8, observation 459, row 13 of the audit EN1; decisions 5690 to 5692)
The owner (22 December 2026), of the cards to start from, after a mock: **"Small tiles"**; "I want more compact tiles for this starting card."
It replaces, for the Templates screen, step N7's six tiles to a row with a name and a line, the tile's foot and marks, and round step R4's
first cards of their own (`.tp-start`, `.tp-tile`, `.tp-foot`, `.tp-marks`, `fitFeet`: deleted from the codebase).
- **One maker, `PORTAL.chooser.row`** for every card of `tpOpen` (`templates/shell/templates.js`: `startItem`, `tplItem`, `tiles`' size): a small
  picture with its whole name under it, seven to a row at 1440, three on a phone; its line on hover. A template's picture still turns through
  its slides under the pointer. A template of the company keeps its three dots (Remove from the list); a layout of one's own its cross.
- **A tap chooses every card alike**, a template too (`data-tp`, `data-for`); the side (`PORTAL.chooser.side`) says what is in it: a template's
  first slide, its kind and count, whose it is ("Yours", "Its own design"), what it is for and its slides' names (`#tp-in-it`); of a way to
  start, what it does and its line. **Create stays at the foot** (`#tp-make`; "Add all N slides" where a slide is added and a template chosen).
- **A double click, or Enter, starts at once** (promised to the owner). A dashboard's template with one data source opens Make a dashboard on it
  at once; with none or several its own page, which asks.
- **A template's own page is behind "See its slides"** (`#tp-see`; a dashboard's "See its tiles"), as it was: its slides large and small, its
  storyline, its name, Download and Remove; its main button stands at the window's foot (`#tp-use`; `#tp-add1`, `#tp-addall`).
- **Only the cards to start from are small**: the galleries whose pictures play keep their larger cards.
- The guard: a card to start from made outside `templates/chooser.js` fails. Walkthrough blocks "The Templates screen ..." (three) and "EN8: ...".

## The New screen; Save as out of the code (step NW1, observations 486 and 489; decisions 5825 to 5835)
The owner (23 December 2026), of the start window: **"The user experience is not great. The way a user comes to the screen, the way it should start on
the top row: the user will select "Blank Dashboard", "From Data Sources", or "From Existing Dashboard" ... with a nice, colorful icon based on the band
color ... It has to be on one screen so the user can decide, pick, and choose. The way tiles are presented is very, very, very pale"**; on the mock:
**"Show the dashboard name and, under that, show all the individual tiles so the user can pick an individual tile from a dashboard, and show the current
view of it"**, and the same for a presentation's slides; of Upload and Bring your own template: **"Don't change anything on this"**; of Save as: **"Also
remove this "Save As" option"**, chosen "Out of the code everywhere". It replaces the start window of step OL-SD, From what you have, the one Save as…,
From your data as a first row (step DA3d2) and, of the small tiles of step EN8, the cards to start from (the templates keep them).
- **One screen, three things to start** (`tpOpen`, `templates/shell/templates.js`): Dashboards, Presentations, Data sources, by the rail in its head. On
  top the ways as large cards (`#nw-ways`), each with an icon filled in the Brand colour, each its own shade; what the way chosen offers stands under them
  at once (`#nw-under`, the table `UNDER`), and nothing opens over the screen. One way is chosen as it opens (`first`): From a data source; From an existing
  presentation, Blank where there is none; Upload.
- **The ways** (`ways`): a dashboard: Blank dashboard, From a data source, From an existing dashboard; a presentation: Blank presentation, Upload, Bring
  your own template, From an existing presentation; a data source: Upload, Blank data source (`PORTAL.shell.pages.startEmpty()`), From an existing data
  source; a slide added comes by the card of slide layouts since step SL1 (`docs/reference/editor.md`), whose From a template opens this screen on the templates alone.
- **The card at the right says in words what Create makes** (`what`; `PORTAL.chooser.side`): its title, a sentence, what is picked and from where, the
  theme where one is worn (never with picked slides: each looks as it does today). Create waits until there is something to make; where a file is dropped
  there is none, the file's own reader goes on.
- **From an existing dashboard, From an existing presentation** (`have`): a row with every one as a key (a data source by itself is no dashboard), the
  chosen one's name, its tiles as they look today and one of its columns, or its slides, each with its name and "Slide N", its live charts drawn as the slide shows them (`chart` of `PORTAL.canvas.mini`, asked by `slMini`; every other small slide keeps the chart's sign); Pick all; ticks are kept from one
  to the next and per kind, counted on each key. No tiles of dashboards in a presentation. (A whole dashboard is copied by Copy in its three dots, step CD1.)
- **A file, a folder and a drive come through `PORTAL.bringin` alone** (`zone`: its one rail in its one drop zone); a way switched off in Admin Control is
  not there, all off is said. A data source is copied by the data build's own ways (`PORTAL.shell.pages.copyWays`, `copy`), asked in the card.
- **The cards are the chooser's**: `size: "way"` (the ways) and `size: "line"` (the data sources), `PORTAL.chooser.row`; never cards of the screen's own.
- **Templates are a presentation's alone**: a slide file exactly as designed, a template file, the layouts of a presentation file (Upload's "Keep its layouts
  as a template", `tpFromFile`), and the company's (its folder, the shared store); they stand under Bring your own template, and each has its page (See its
  slides: Download, Make it the company's, Remove). A dashboard starts from none: a dashboard's template in a file, the company's folder or the store is
  left out, and said. **A dashboard made from one before keeps it** (`tpl` of its record), read by `PORTAL.gallery.clean` and `kpiHost.fill`.
- **Save as is out of the code**: the tool on a dashboard's title row and on both editing screens, the home's row, "Keep this layout as a template" in Saved
  views, its window, the layouts of a slide and of a tab with "+ From a layout", `tabShape`, `tabFrom`, `shape`, `abstract`, `fromTiles`, the core row
  `saveas`, its Help. Never bring one back: nothing of one's own is saved as a template or a layout. What a browser still keeps of it
  (`portal.slide-layouts`, `portal.tab-layouts`, a dashboard's in `portal.templates`) is said once where it was offered (`tpLeft`; `portal.saveas-said`,
  this device's) and **never deleted by an update**: it stays there and in a backup, read by nothing (`tpKeepMine` carries it over; so does a save of
  the shared store's list for a dashboard's template shared before).
- The walk: the blocks "NW1" and "Save as left the app"; "OL-SD", "templates", R4, R7, N7, EN8 and DA3d2 brought to it.
