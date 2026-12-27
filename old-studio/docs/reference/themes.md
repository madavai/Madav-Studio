# Design themes and colours: reference

Word for word from the instruction file as it stood before step RS1 of `docs/plan-restructure.md`, then kept up to date by each step. The rules in short, with the paths they apply to: `.claude/rules/themes.md`.

## Mandatory for every build: modern, polished, premium (continued)

- **A colour is its circle; a click opens the app's one Colours window, Madav's own** (the owner, 9 December 2026, item z; redesigned
  by round step R19, observation 51, the mock's section 5 "confirmed as drawn"; item s's capsule of a hash code and red, green and blue
  beside every colour is deleted from the codebase): `PORTAL.colour(input, { swatch, label, alpha, theme })` in `shell/` takes a
  place's own `<input type="color">` (its listeners stay) and shows **nothing beside it**: the place's own swatch (`swatch`, a label
  round the input), else a round one of its own (`.cpk-sw`, returned). A click on the circle opens the Colours window
  (`PORTAL.colour.open`, also for a place with no input, the format ribbon's "More colours…"; never the device's picker), **one view, no
  tabs**, in the house theme's look (its corners, lines, floating shadow, title font, control height; a `<dialog>` in the top layer, over
  a view, a window or a presentation; on a phone a sheet from below in one column). **Left**: the theme's colours (the place's `theme`,
  then the brand's shades), **Tones** (a grid of twelve columns: eleven hues in six strengths and a grey, then a row of greys, white to
  black; one focus, the arrows move across and down) and **Used lately** (the last twelve taken on this device, `portal.colour-last`, a
  name of `LOCAL`; shown once there is one). **Right**: the field (saturation across, brightness down) with its ring, the hue bar with
  its knob (by the keys too, Shift ten), **Hex** (taken with or without its #, three digits doubled, case ignored, a pasted `rgb(…)`
  counts; what is not a colour is marked and never applied; Escape gives a wrong entry back) with the eyedropper beside it where the
  browser has one, "Colour model" as a row of two buttons (RGB, HSL) and its three fields with their arrows (Shift by ten),
  **Transparency** (a slider and a per cent) only where the place can use it (`alpha: { get, set }`, or a value given to `open`: the
  ribbon's fill, `fa`; the editing screen's Fill rows, a panel row's `alpha`), **New beside Current** (a click on Current takes it
  again); **Cancel and Use it**. While a colour is chosen it is set on the input and said as the device's picker says it (`input`); Use
  it (also Enter, a double click on a colour) says `change` once; Cancel, Escape or a click beside the window gives the colour back. A
  value or `disabled` the place's code sets shows on the circle at once; a colour that follows another (its input has no pointer events:
  a shade that follows the brand) does not open. Every key is the window's while it is open. Used by the editing screen's colours (a
  design theme's brand colour and its shades, every colour of its Properties panel), the ribbon's colour menus (the theme's colours,
  then More colours…), the front page band's colour, the show's ground of one's own and a legend's colour; **a new colour picker
  anywhere goes through it**. The circle's look is the block "one colour control" at the end of `shell.css` and of `styles/portal.css`
  (change the two together); the window's is the block "the Colours window" in `shell.css` alone. **Since step N4 (the owner's
  observation 82: "Just propose the default Madav color and then an option for the user to choose his own color... This is applicable
  everywhere") no row of preset colours stands beside a colour: a colour is two choices**, the default and "Pick a colour" (the
  Colours window), drawn by one rule, `PORTAL.colour.two(o)` (`{ id, label, def, now(), take(hex), input | pick(button), off() }` ->
  `{ el, paint }`; the pick lit while the colour is one of one's own, the default while it is the default), its default by one rule,
  `PORTAL.colour.def(o)`: on a slide or a theme's page (`o.palette`) the brand of the theme it wears, "Theme colour"; elsewhere the
  app colour, "App colour" (the colour of Settings > Brand colour since step N5). Every colour row of the panel builder is the two (a row may give its own `def(ctx)`: the Look's brand
  defaults to the house's, a shade to the one that follows the brand), and so are the format ribbon's colour menus (with None), a
  legend's colour (with Standard colour) and the band's colour (with its arrow back to the settings' colour); their look is the block
  "one default colour" of `shell.css` and `styles/portal.css` (change the two together). **A new place that chooses a colour uses
  `PORTAL.colour.two`; never a row of swatches.** The show's fourteen grounds stay (they are grounds). Walkthrough blocks "One colour
  picker", "The colour window as Madav's own (round step R19" and "One default colour and Pick a colour (step N4"; a check sets a
  colour as a reader does with `CW_SET(page, circle, hex)` (the Pick a colour button keeps the row's id and says its colour in
  `data-hex`; the default is `<id>-def`).
## Design themes

The owner (8 December 2026): "instead of your company, we will rename it as theme... create a new theme, as many themes as
the user wants. One theme can be set as default. First, build that, then we will change what should be inside a theme."
**A new theme starts with the Madav theme's values; only Duplicate copies** (the owner's review of 8 December, item a: "New theme will
always, when not copied from existing theme, by default, have Madav theme colors and details. It gets overwritten based on the
uploaded template, or the user can manually change"; and "this entire section, tiles and everything, as a core page design, should be
based on the Madav house theme"; before that a new theme started empty). `thHouse` in `shell/` gives a new theme the house
theme's accent as its brand colour (`PORTAL.theme.accent`) and, since plan step S9, the house's Cover, Main and Closing as its canvases
(carried from `plan: { house: 1 }` by `PORTAL.canvas.carry.theme`, so its Look marks nothing); no logo, template, cover or closing
slide of anyone's. Nothing of it is typed: it is read from the house theme. The built-in look is "fixed, can be duplicated" (a duplicate of it is empty, as
before); "Make it yours" left the front page (the looks are reached from Settings alone).
**A theme is made on its editing screen** (observation 6, items bb and cc; `docs/plan-editor.md`, steps S1 to S9, D1 and D2): its cover,
the main page every content slide wears and its closing, each a canvas of objects, with its Look (below). **The old theme screen was
deleted from the codebase by plan step D1** once the editing screen held all of it (S9): `coOpen` in `shell/` (its settings column and
sections, its slide plan and preview with their handlers, its format ribbon, the band preview, its uploads grid and Logos section, its
whole window and divider, the dead rows of Currency, Words and Ops), its stylesheet's rules, its 119 words and six patterns, and the
slide plan's rules (`PORTAL.brand.plan` in `brand.js`) with their strict copy in `functions/api/store.js`. What the owner chose there
lives on the editing screen; what a browser, a backup or the shared store kept of it is carried (below), so no value kept is lost.
The few controls of its ribbon the editing screen has no row for (a shadow on the main area and on places for content, a Box on the
page number and logo boxes, Fit text and Direction on the title and subtitle) are backlog for the owner's review (observation 8).

- **Settings > Design themes** (the row `#set-co`; since step N5 a dropdown of the themes, `#set-company` (`thDrop`), the default
  chosen: a theme chosen there is made the default as the list's star does (`thDefault`), and "Manage themes…" at its foot,
  `#set-company-manage`, opens **the list** (`thOpen` in `shell/`, `#th-win`; plan step S9): one line per theme with **its main page
  drawn live, 96 × 54** (`thThumb`, `PORTAL.canvas.mini`, in its own colours and with its files), its name (typed on a button), a line
  under it for Standard and the default ("The default · the slides wear it"), a star for the default, and Rename, Edit, Duplicate and
  Remove under the pointer (always on touch); "New theme" at the foot, with its name typed beside it (else "New theme", numbered): the
  theme is made in the house look and **opens at once on the editing screen**. No limit on how many. **A click on a theme (its name,
  its drawing or its pencil) opens it on the editing screen** (`thEditNew`, `PORTAL.shell.themes.edit`; the owner: "when I click on
  the design theme, it should open the current design options we had in your company").
- **A design theme dresses slides, the hero, dashboards and data; the theme chosen in Settings dresses the app** (the owner, 20 December
  2026, observation 430, choice 1: "Slides, hero, dashboards, data", and every later capability adds its own section by itself; rewritten
  by step DT3 of `docs/briefs/DT.md`, and by step TH-B for observation 464, 22 December 2026: "when in settings, if the user chooses a
  theme as Brenvo or whatever theme, the band color, title font, and reading font are what get applied across the application. The user
  can always change in settings, but this will be applied when the user chooses the theme"). **The theme chosen in Settings > Design
  themes (the default theme) gives the app three values and no more**: its Brand colour (buttons, highlights, selected tabs, links), its
  Title font (headings and names) and its Reading font (everything else); the app's shapes, sizes, grounds and logo stay the Madav house
  theme's. This replaces, for these three values, "The application should always, always be Madav design" of 9 December 2026 (item v),
  round step R1's "a theme's Brand colour and its shades act on slides only" (the owner's observation 45) and observation 430's choice 1
  ("the app's own frame keeps the Madav house theme"); item t of that day ("Let's keep this theme for a presentation program only. We
  will come to the dashboard in a while") was answered by plan step U8 and step DT3, below. A theme's shades set by hand, its tiles and
  everything of its sections act on what the theme dresses alone, its slides, its band (step DT2) and the dashboards that wear it with
  their tables (plan step U8, step DT3); the app takes the Brand colour with the shades worked out from it and the two fonts, as a
  section that follows Basics does. A colour or a font set by hand in Settings wins, in that browser, until a theme is chosen again;
  Standard brings Madav's colour and fonts back; nothing changes by itself (an app whose default was a company theme before that build
  stays Madav's until a theme is chosen). The full rule, the mark `app` and the owner's choices: `docs/reference/ui.md`, "The theme chosen
  in Settings dresses the app"; with no colour of the reader's own and no theme chosen,
  the app wears the app colour of Settings (see "The app is Madav Studio"). **What a theme holds** (`docs/canvas-contract.md`): **one
  name, the Title** (the Look's Title: the company's and the product's name wherever one shows, the short forms following it), the
  brand colour and its shades (the Look's Colours, item h: Brand, Titles and figures, Small coloured text, Dark ground; the emblem's
  two, `title` and `titleOnDark`, keep following the brand by contrast, `colours` in `brand.js`), the Look (the slide's shape, its two
  typefaces, its text sizes, the slides' tiles), its three canvases and its files (below). **Deleted from the codebase on 9 December**
  (items o, q, u, v): the Theme row (Madav house or Classic) and "Back to the house theme", the Fonts group (the theme's title and
  reading font, their font files, `fontPick(o)`), the Text group's seven sliders, "The template's fonts", and the mechanism by which a
  theme changed the app's look (`{ base, parts }` under `theme`, `tCss`, `tOf`, `plFeed`, the settings file's `"theme"`). A theme saved
  before with such values is read without them. **Taken off the screen by the owner** (red marks, "this is again specific to the
  current example"): Short form, Product, Product short, Currency, Words of your trade, Blocks of Ops KPIs, and the look's Motion and
  Colours groups (their code went with the old screen in plan step D1). **Off the screen is not out of the app**: the settings file still
  gives them, a theme that held them keeps them in force (the editing screen loads and saves a theme's values untouched), and the
  readers, `PORTAL.words`, `PORTAL.sign` and the Ops list work as before; the walkthrough sets them as kept (`portal.company`) to check
  those rules. Do not put them back on a screen. Where these instructions say "Settings > Your company has …" for one of them, read
  "the settings file gives …". The old screen's whole window and its divider went with it; this device's choice of them
  (`portal.theme-screen`) is carried once into the editing screen's (`portal.editor`: an empty layout is Sample content off) and removed.
- **A dashboard may wear a design theme, the house theme by default (plan step U8)** (14 December 2026, the owner's observation 91 ("… one table (as N15e), themes for dashboards (a design theme a dashboard may wear, the house theme by default), the same top-bar tools on both"; observation 90, "I don't want the user to feel two different objects inside the same application"; observation 82, one default colour and Pick a colour; observations 72 and 106, the app always wears the Madav house theme; observation 108, "Yes, rules first")): the app never wears a design theme (the rule above; when this was written it still read "A design theme changes the slides only, never the app"); a theme reaches **a dashboard's own tiles** when
  that dashboard wears a theme: its charts (the theme's brand and shades in the place of the app colour), its figures, its tiles' titles
  and words (the theme's two typefaces), and what the theme changes of its tiles (their corner, line and shadow). **The app's frame never
  wears a dashboard's theme**: the bar, the editing screen's panel and menus, Settings, a page's head and filters wear what the app
  wears (the house theme, with the Brand colour and the two fonts of the theme chosen in Settings: observation 464). Which theme a
  dashboard wears is a value of its view (`th`, beside `tabs` and `steps`: "" the house theme, "std" Standard, or a theme's id), cleaned
  by one rule, and chosen in the editing screen's panel with nothing chosen (the Dashboard card's row Theme, House first; until step DT3
  the themes drawn small as cards, since then the one dropdown of themes, below); one step of the dashboard's Undo. What its tiles are drawn with is the pure rule
  `PORTAL.dlook` (`templates/views/lib/widgets/dlook.js`: `clean`, `of`, `vars`, `def`, `step`), which asks the canvas's rules of a
  slide's look (`palette`, `tokens`, `hex`), never a second; the tiles' holder takes its values as the stylesheets' own tokens (`.wg-worn`
  in `styles/portal.css` reads the names that follow the brand again there). While a dashboard wears a theme, a tile's card offers the
  theme's brand as its default colour, "Theme colour" (observation 82), else "App colour" as before. A theme removed since, or one a
  file does not carry, is the house theme again. A file of the whole portal carries the themes dashboards wear (`slFiles(keys)`).
- **A theme's files** (step 1 of the owner's order, 8 December 2026: "upload a logo. The user can upload more than one logo... Cover
  Slide... Closing slide"): **logos, up to eight** (SVG, PNG, JPEG, WebP, GIF or a logo made as a web page, up to 3 MB each, animated too
  since step TH-E, the owner: "Allow animated logos"; read by the band's one rule, "Animated logos" at this file's end: `coPic`,
  `coLogos` in `shell/`, `PORTAL.shell.themes.logo`), kept as `logos: [{ name, src }]` with **the main one written as `logo`**, so
  nothing else in the app changes (a record with only `logo` shows it as its one logo); on the editing screen each is the file of a logo
  box, joined to `logos` by its place, the main logo the file of the main page's first logo box that holds one (see "The editing
  screen"). **A cover slide and a closing slide** may each be a presentation file of the theme's own whose **first slide opens or ends
  every deck** on screen, in a presentation file and, grafted onto the portal's own package, in the presentation file (`one` and `graft`
  in `templates/brand.js`, `PORTAL.brand.one`, `.graft`, `.sameSize`: the slide with its layout, master, theme and media, every part
  renamed `cv-…` or `cl-…`, its master registered in the presentation with ids that meet none; `applyTheme` lays them over `sl-data` as
  `up` before anything is drawn; only in the app, no Python twin); the editing screen's cover and closing pages take it (their switch,
  step S7) and make it editable (step S8). A slide of another size than the theme's slides is scaled to fit, centred, and said (round step R5). Pictures of the
  theme's own (`spics`, eight at most) and a picture on the ground (`gpic`, up to 5 MB, item f) are kept with them. An emblem kept
  before stays kept (no screen changes it since item i; `coUse` gives it to every block's `mark`). **An empty place shows a neutral
  state**, never the build's logo, slides, fonts or file names. Shared through the store as files in parts (`logos`, `main`, `spics`,
  `gpic`, `cover`, `closing` in `functions/api/store.js`; `coSend`, `coTake`). **The slide template is deleted from the codebase** (plan
  step D2, with what a theme derived from it: its accents, its text styles, its places); a theme kept before with a template of its own
  is carried into its canvases by the template's places once (`thLoad`, `thBase`, `PORTAL.canvas.carry.base`) and the file is dropped at
  its next save; the store removes an old template's parts at its next save.
- **What a theme derived from a template of its own (step 2) is deleted from the codebase** (plan step D2, with the template):
  its colour scheme read into swatches under the brand colour ("From the template", "As the template has it") and how its content
  slide wrote a title and a subtitle, in both readers (`coloursOf`, `stylesOf` in `brand.js`; `engine/build/slides.py`). A theme's
  brand colour is the one it holds.
- **The slide plan is deleted from the codebase** (plan step D1, with the old screen). It was step 3 of 8 December 2026 and the review
  items a to w: a theme's areas (title, subtitle, main, logo, page number), their formats, places for content, logo areas, shapes, the
  ground and its picture, a band behind the title and the slides' tiles as one record of values, `plan`, derived from one default layout
  (item r: "either from template or empty layout. That's good enough. Let's keep it simple"; the starting designs, the "Start from"
  group, the layouts picker and the thin rule under the title were deleted on 9 December). **All of it is on the editing screen**, as the
  objects of a theme's main page and its Look. **What was kept is carried, never lost**: at boot every theme with a plan gets its
  canvases by the rules that drew the plan (`PORTAL.canvas.carry.theme`: the one reader of the old fields, each value by its name, in
  `canvas/`; `tools/check-canvas.mjs` holds it to the old rule's places, frozen before that rule went; `thCarry`, `thNeeds`,
  `thCarryOne` in `shell/`) and its plan is removed in the same write (a write the browser refuses keeps the old form, tried again at
  the next start and said once); one taken in later (a backup) is carried when it is opened (`thLoad`); a plan the shared store kept from
  a page of before S9 is carried as it is taken (`coTake`; each carry, at boot or as taken, is a line of the activity trail). A plan kept with a starting design, a template's layout or a thin rule is
  read without them. **The store keeps no plan** (decision 229 of the plan: one an older page sends is dropped); a theme's canvases are
  shared instead (`canvas` in `functions/api/store.js`, cleaned by a strict copy of the canvas's rule: change the two together).
- **The slides' tiles** (item v: "What you have today on the left-hand side, keep that section, but make it applicable only for
  the slide"; "All of them, mapped to slides"): Tile corners, Box corners, Small corners, Controls (Round ends or As boxes), Control
  height, Shadows (None or the house theme's, named after it), Border, Padding and Gap are nine values of a theme's Look (`look.tiles`:
  `r`, `box`, `small`, `ends`, `ctl`, `shadow`, `border`, `pad`, `gap`), the house theme's own until changed (`PORTAL.canvas.tiles`,
  from `PORTAL.theme`), each marked and given back on the editing screen's Look and shown at once on its stage's sample tiles. **They
  act on slides only, never on the app**: a theme's Look hands what was changed to a slide as `frame.plan.tiles`
  (`PORTAL.canvas.frameOf`), and `plTiles` in `present/` lays it under `:host([data-present])` alone: a slide's tiles (found by the
  rule of build steps, `data-pl-tile`) take the corner, the shadow, the border and the padding, their rows the gap; inside the slide the
  page's corner steps (`--rd-<n>`, named after the house theme's values) are moved by one ladder between the house theme's small and box
  corners and the Look's (`plCorner`), the controls' corners (`--rd-pill`, `--rd-btn`) follow Controls and the boxes, and `--ctl` the
  control height. The presentation file follows the slide as laid out (`deckfile.js`).
- **The template's layouts picker (step 4) is deleted from the codebase** (item r): no thumbnails, no listing of layouts, no
  `plan.layout`, no field in the store; a plan kept with a layout is read without it (and since plan step D2 there is no slide
  template at all).
- **Settings' Font is a dropdown** (the owner: "Keep everything. Change the fonts option to a dropdown based on what is available in
  the system laptop."; `fontPick`, `fontOpen`, `fontGroups`, `devHas`, `DEV_COMMON` in `shell/`, `.set-font*` in `shell.css`):
  Text size and Text weight stay; the Font row is one control of the portal's own (`#set-font`, a list `#set-font-list` with a
  search), each font named in its own face: the theme's fonts and those the page carries first, then the fonts this device has,
  found by measuring a fixed list of common families; where the browser offers its own list (`queryLocalFonts`) it is asked only on a
  click ("Every font on this device…"), and a refusal is said in words. A device's font is kept as `f:<family>` in `prefs.font`
  (`portal-prefs`); one the device no longer has gives way to the standard. The same list (`PORTAL.shell.fontMenu`) gives the editing
  screen's typefaces. Walkthrough block "Settings' Font".
- **The owner's review of steps 1 to 4 (8 December 2026, items a to i; observation 6 in `docs/observations.md`)** was built on the old
  screen and stands on the editing screen since S9: one section for the look (item d: the Look), steppers on every number (item b: the
  panel's `.pl-steps`, a tenth of an inch a step, an inch with Shift), one colour picker for a text (item c: the Colours window), a
  picture on the ground (item f: the main page's Appearance, PNG, JPEG, WebP or SVG up to 5 MB, `gpic` on the record, Fill, Fit,
  Stretch or Tile and its transparency; `frame.plan.pic` on a slide, under what it draws, `.pz-plpic`, `picFill` in `present/`; in the
  presentation file the content slides' own background, `<p:bg><p:bgPr><a:blipFill>`, Tile as `<a:tile>`, the transparency as
  `alphaModFix`: `planPic`, `withPic`), no dashboard in the preview (item g), four brand colours (item h: the Look's Colours), the logo's
  and the page number's places (item i: the main page's logo boxes and page number, placed, sized and switched off like any thing; on
  screen `cvDeco`, `.pz-num`, in the presentation file a picture by `PORTAL.deckfile.objects` and the presentation format's own field by `planNum`), and the
  house theme as the base of it all (a new theme's canvases are the house's: `thHouse`). The record of it all, in the owner's words, is
  observation 6 in `docs/observations.md`.
- **The default theme is the one in force**: its settings are `portal.company` and its files the record `company`, exactly as
  before there were themes, so `brand.js`, the shared store (the default is everyone's) and a downloaded file need nothing.
  **Every other theme waits under its own name**: its settings in `portal.themes` (`{ def, list: [{ id, name, co }] }`), its
  files as the record `theme:<id>`. **Making another theme the default swaps the two** (`thDefault`) and opens the page afresh only
  where the page reads what changed as it opens (decision 217). A theme that is not the default is saved without anything in force
  changing (`thSave`, `thValues`). Settings kept before there were themes (or put back from a backup, or taken from the shared store
  while the built-in look was the default) are a theme named "My theme", the default (`thRead`).
- **"Standard" is the build's own look**: always first in the list, no Rename, no Remove, to be duplicated; it can be the
  default, and then no settings are in force. **A click on it opens the editing screen on a copy** ("My theme"), which becomes the
  default when Standard was, so a first visit reaches the options in one click and the page looks the same until something is set.
- **The default theme is the one the slides wear** (plan step S9: `applyTheme` in `shell/` writes into `sl-data` its main page
  with the files it names, `theme`, its designed cover and closing, `ends`, and its own files of them, `up`; `present/` takes its
  frame from it, the house's Main while the default is Standard; the presentation file writes it). A theme per dashboard or slide,
  chosen first when one is made (the owner's observation 4), is not built yet. Settings' light or dark, text size, text weight and font stay each reader's own comfort.
- **A design theme is one place, in sections (step DT1 of `docs/briefs/DT.md`; observation 430)** (21 December 2026; the owner: "Propose to me so
  that the user designs at one place and everything follows from there"; the mock: "Looks right"): the theme's editing screen has **a rail of
  sections at its left** (`#ed-rail`, `templates/editor/sections.js`; in a window of 900 pixels or less the house's one rail under the top line):
  **Basics** and **Slides** (the later steps add theirs: Hero, Dashboards, Data, Downloaded file). **Only a section that works is listed**: no
  empty one, no "coming soon". The app's frame, the rail included, wears what the app wears (the house theme's shapes and grounds; since
  observation 464 the Brand colour and the two fonts of the theme chosen in Settings).
  **Basics** holds what every section starts from, four rows: the Brand colour (its circle opens the one Colours window), the Title font, the
  Reading font and the Logo (a file dropped anywhere on Basics is it). The middle shows **the overview** of what the theme dresses, drawn live and
  changing together as a value changes: the main page with its sample tiles, the cover and the closing; each later section adds its piece
  (`ovPieces`). **Slides** is the whole of the screen as it was, nothing removed: its three pages, the stage, the insert bar, the Look and every
  panel. **Every section but Basics follows Basics or sets its own** (the card Basics, first in its panel: "Follow Basics" / "Set its own").
  A theme opened from Settings opens on Basics, one opened from a slide that wears it on Slides (decision 5300).
  **What is kept is values, and a theme made before is as it was** (decision 5301): while the slides follow, what the slides wear IS Basics
  (`colours`, the Look's `fonts`, the logo boxes) and nothing more is kept; only once they set their own is Basics kept beside them, the
  theme's `basics` (`{ brand, heading, body, lg }`, one cleaner `PORTAL.brand.basics` with a strict copy in `functions/api/store.js`; it goes
  along when the default theme is shared). So whatever reads what a slide wears needs no change, and opening a theme writes nothing.
  **A new Brand colour in Basics brings its shades with it**, those set by hand too (Titles and figures, Small coloured text, Dark ground), so
  the slides change together; one Undo gives them back, and the Brand row in Slides leaves them as before (decision 5302). **The brand colour or
  a typeface changed in Slides makes the slides set their own**, said on the top line; the other rows of the Look are the slides' alone and
  change nothing of Basics (decision 5303). **The logo**: following, Basics' logo is the one the main page's logo box shows (the theme's main
  logo, as before); given in Basics it takes its place in every box that showed it, or every empty box when there was none (decision 5304).
  Follow Basics gives the slides what Basics says, one Undo; Set its own changes nothing by itself. Walkthrough block "DT1: a design theme's
  rail of sections"; the helpers `ED_OPEN` and `ED_SLIDES` lead a check to the slides' section.
- **Each design theme holds its own band (step DT2 of `docs/briefs/DT.md`; observation 430)** (22 December 2026; the owner's choices: "The
  theme each one wears" and "Keep it, edits save to the theme"; "A user working for several companies keeps several heroes"). A theme
  now holds, beside its slides, **the band of the front page** (the hero, in the form `v: 2` of observation 458). The band is the one part
  of the front page a theme designs; the app's frame (the bar, the menus, Settings, the buttons) takes of the chosen theme only its Brand
  colour and its two fonts (observation 464).
  **Where it is kept** (decision 5310): the band in force is the default theme's, under the name it always had (the record `hero`), so the
  one band kept before this step is the default theme's band with nothing moved and nothing lost; every other theme's band waits with that
  theme's files (`hero` of its record `theme:<id>`; the built-in look's under `theme:std`, which holds nothing else). **Making another theme
  the default swaps the two bands as it swaps the files** (`thDefault`), and the front page shows the new default's. **A new theme starts
  with the Madav theme's band** (it keeps none of its own: the house's logo, name and mark, following its Basics); **Duplicate copies the
  band** (`thWhole`); **a theme deleted takes its band with it**, as it takes its files. A band is this browser's, as before: it is not
  sent with the default theme through the shared store (decision 5317).
  **Follow Basics / Set its own** (decision 5311): following keeps nothing; "Set its own" is the mark `own` on the band's record. Following,
  a band with no ground of its own stands on the theme's dark shade of its Brand colour (`PORTAL.brand.colours({ brand }).deep`), the
  house's logo box shows Basics' logo (where Basics names none, the theme's main logo, as before), and a band never arranged writes its name in the theme's Title font (`bandWear`, `thBasics`: Basics
  read from what is kept by the editing screen's own rule). Setting its own, it stands on the house's ground and shows the theme's main
  logo, as every band did before. The built-in look follows nothing: its band is the house's as the page wears it.
  **The first load, once** (decision 5312; `portal.bands`, `bandsFirst`): the band of a default theme of one's own is marked "Set its own"
  as it is first read after this step, so it looks exactly as it did (the walk holds it to the letter); a backup made before the step is
  marked the same way when it is restored. A new theme follows.
  **What the front page reads** (decision 5316): the shell writes the logo the band's box shows (`logo`) and what the band wears (`wear`:
  `deep`, `brand`, `face`) into the front page's block (`bandLay`, called by `applyTheme` and `heroUse`); one pure rule reads them,
  `PORTAL.filelook.given(D, o)`, for the front page, the shell and every downloaded file, and `PORTAL.filelook.band` answers the followed
  ground as the band's (`given.deep`). A dashboard's downloaded file shows the band of the theme it wears since step DT4 (below).
  **The section Hero** of a theme's editing screen (after Basics and Slides): the band on the slide's editing screen as observation 458
  built it, the same screen in the mode `hero`, with the theme's rail kept at its left and the card "Follow Basics" / "Set its own" first
  (`docs/reference/editor.md`); Basics' overview shows the band under the slides' pages, changing with the Brand colour and the logo while
  it follows (`ovHero`). **The band's pencil on the front page** opens the same screen on the band of the theme the page wears, the default,
  and what is changed is saved into that theme; one opener for both, `PORTAL.shell.hero.open` (`bandOpen`; decision 5314).
  **Settings > Design themes is cards** (decision 5315; since step TH-C a tile with the theme's logo, below; it replaces the list's "one line per theme with its main page drawn live, 96 × 54"):
  each theme a card with **its band on top and its slide cover under it** (`thBand`, `thThumb`: the Cover page as designed; a theme with no
  cover page, or whose cover is a file of its own left as its file has it, shows its main page), its name, the line under it, the star and
  Rename, Edit, Duplicate and Remove; a click on the band or the cover opens the theme. **A theme is renamed where its name stands, by the
  one rule of naming in place** (`PORTAL.inplace.edit`; the engines' review, row 5; an empty name is refused in words). Choosing a theme
  stays the one dropdown `thDrop` everywhere ("The dropdown everywhere"): `themeTiles` and `slThemeRow` are deleted since step EN2. A band is drawn small
  by one rule, `PORTAL.shell.hero.mini` (the canvas's renderer on a stage of the width the band was designed at; decision 5319), for the
  cards and the overview. Walkthrough block "DT2: the band in the theme"; `tools/check-filelook.mjs`, `tools/check-workspace.mjs`.
- **A design theme's sections Dashboards and Data (step DT3 of `docs/briefs/DT.md`; observation 430)** (22 December 2026; the owner's
  choice 1: "Slides, hero, dashboards, data"; the mock's second screen: "Dashboards (tiles, charts, figures) · Data (tables, lists, data
  views: header tint, figure colour, row lines)", every section with "Follow Basics" / "Set its own"; the third: "a dashboard whose menu
  says 'Theme: <another company>' changes its hero, tiles, charts and tables together"). A theme's rail holds **Dashboards** and **Data**
  after Basics, Slides and Hero (decisions 5320 to 5332, `docs/adr/5320-a-design-theme-dresses-dashboards-and-data.md`).
  **One rule, never a second** (decision 5321): what a dashboard that wears a theme is drawn with is `PORTAL.dlook`
  (`templates/views/lib/widgets/dlook.js`), as since plan step U8. It gained `wear(slides, values, o)` (what a dashboard wears of a
  theme: its sections, each following Basics or setting its own), the two cleaners `dash` and `data`, and in `of` and `vars` a table's
  three values. The shell hands a theme's values to it (`PORTAL.shell.slides.dwear`, `slDash`); the engine asks that (`wearOf`), a file
  carries the values as before (`board.wear`, the viewer lays every value on the holder), and the theme's own screen draws its samples
  by it: **the sample in a section's middle is a dashboard's own tiles in the dashboard's own stylesheet** (figures, a chart of columns,
  a ranked list, a table; `sampleHost` in `templates/editor/sections.js`), on a holder that takes `PORTAL.dlook.vars`, never a drawing of
  its own. Basics' overview holds, under the slides' pages and the band, **a tile with bars and a table**, which change with the Brand
  colour while their section follows.
  **What is kept** (decision 5322): following keeps nothing; "Set its own" keeps the section's values beside the theme's, `dash`
  (`{ colours: { brand, + the shades set by hand }, heading, body, r?, border?, shadow? }`) and `data` (`{ head, fig, lines }`: a header's
  tint and a figures' colour, each none, `"theme"` or a colour; the lines between rows), as `basics` is kept: cleaned by `PORTAL.dlook.dash`
  and `PORTAL.dlook.data` with strict copies in `functions/api/store.js` (`tools/check-store.mjs`), sent with the default theme
  (`coSend`, `coTake`), copied by Duplicate, carried by a backup with the theme's values. A change made in a section while it follows
  makes it set its own, said on the top line, as the slides do (decision 5325); "Set its own" changes nothing by itself; Follow Basics
  lets its values go, one step of the theme's Undo.
  **What following means** (decision 5323; since step TH-A Basics alone, never what the slides set by hand nor their tiles: below): a dashboard wears **Basics**: the Brand colour with its shades and the two fonts (while the
  slides follow too, what the slides wear, to the letter, as plan step U8 gave it), and its tiles' corner, line and shadow as the Look's
  "The slides' tiles" say them, as before. Its **tables, lists and data views** take a header tinted with Basics' Brand colour (laid thin,
  14 parts in 100, over the tile's own ground, light or dark), figures in the theme's colour, and lines between rows. Setting its own, Dashboards
  holds Chart colour, Titles and figures, Title font, Reading font, Tile corners, Lines and Shadows; Data holds Header (Tinted or Plain),
  Header tint, Figures (In colour or As the text), Figure colour and Row lines. A Data section that follows takes Basics' colours also
  while Dashboards sets its own (decision 5328: Basics' small-text shade on the light face, its brand on the dark one, `--dt-ink`).
  **A table's look is three values of the holder** (decision 5327): `--dt-head`, `--dt-fig`, `--dt-line`, read by rules of
  `templates/styles/portal.css` that are no heavier than the rules they follow (`:where(.wg-worn)`) and fall back to what stood before, so
  a table with a look of its own keeps it and a holder with none of the three is drawn to the letter as before; `.tbl`, the pivot
  (`.wg-pv`), the data grid (`.gd-t`) and a ranked list's figure (`.rk .val`).
  **Every existing dashboard looks as it did** (decision 5324; `portal.dlooks`, `dlooksFirst`, as `portal.bands` of step DT2): on the
  first load after the step, once per browser, a theme that a kept dashboard wears is marked: its Data "Set its own" with the table as
  the house has it (no tint, figures as the text, lines), and, where its slides set their own since step DT1, its Dashboards "Set its
  own" with what the slides wear, which is what its dashboards showed. A theme no dashboard wears, and every new theme, follows. A backup
  made before the step holds no mark, so it is done again after a restore. The built-in look (Standard) and a theme a file carries hold
  no sections: a dashboard wears what their slides wear, its tables as the house has them (decision 5331).
  **A dashboard's theme is chosen by the one dropdown** (decision 5326; the engines' review, row 12, the owner: "The dropdown
  everywhere"): the row Theme of the editing screen's card Dashboard is `thDrop` (`PORTAL.shell.themes.drop`, its new option `house`:
  "House", the app's own look, first; "Manage themes…" last, which leaves the dashboard's screen as Done does and opens Settings >
  Design themes), in the place of the name and the cards under it (a slide's theme cards, `themeTiles`,
  went the same way with step EN2); one step of the dashboard's Undo, as before. **The band a dashboard carries** is the
  one of the theme it wears (`PORTAL.shell.hero.worn(th)`; none, or a theme removed since: the default theme's): a dashboard's page shows
  no band (the owner, 22 December 2026: "No band on dashboards"), so nothing of it changes on screen; its downloaded file takes that
  band in step DT4 (decision 5329).
  On a phone the row of five sections shows the name of the one in hand and the icons of the others, each within a finger's reach
  (decision 5330). Walkthrough block "DT3: a design theme's Dashboards and Data"; `tools/check-dlook.mjs`, `tools/check-store.mjs`.
- **No section's values reach another (step TH-A; observations 463 and 472)** (22 December 2026; the owner: "Slides' color should be
  applicable for slides, and dashboard for dashboard"; "slides sections' color changes should not change dashboards, and dashboards'
  color changes should not change slides. That's the only careful logic we need to respect"; on the tile corners, lines and shadows:
  "Keep separate"; "Data should be controlled on the right panel of the data section ... slides, hero, dashboards, and data are controlled
  by what is defined in the right panel of that section"; decisions 5480 to 5486, `docs/adr/5480-no-sections-values-reach-another.md`).
  **The rule**: what is drawn in a section is controlled by that section's right panel alone, else by Basics; never by another section.
  It replaces DT3's "to the letter what the slides wear" and "the slides' tiles" (decision 5323).
  **What Basics say is one rule**, `PORTAL.dlook.basics(slides, values, o)`: the Brand colour with the shades the build works out from it,
  and the two fonts (kept beside the slides once those set their own, else the slides' brand and the Look's fonts). A shade set by hand
  among the slides' Colours (Small coloured text, Titles and figures, Dark ground) is the slides' alone; a theme that gives no colour of
  its own keeps the build's colours as they are. `wear` asks it for the dashboards and the tables; the theme's screen asks it for what a
  row shows while it follows (`basicsLook`, `dashFollows`, `dataTheme`), so "Set its own" copies no colour, corner, line or shadow of
  the slides' along. A following dashboard's tiles are as the app draws them.
  **Dashboards' row Titles and figures says the colour the figures are drawn in** (`dashInk`: the one set by hand, else the shade worked
  out from the chart colour); in the dark the figures take the chart colour, as before, said on hover.
  **Data is controlled by its own panel** (observation 472, the owner: "Own Total colour"): after Figure colour the rows **Total colour**
  (`tot`; until chosen the figures' colour) and **Bar colour** (`bar`; until chosen Basics' Brand colour), after Row lines **Title font**
  and **Reading font** (`heading`, `body`; until chosen Basics'), each kept in `data` only where it is set (`PORTAL.dlook.data`, its strict
  copy in the store). With Figures "As the text" the Total stands in Basics' colour, as the house draws a Total. The column Change keeps
  the house's two meaning colours.
  **How it reaches a tile**: the holder's `--dt-tot`, `--dt-bar`, `--dt-title`, `--dt-read` beside DT3's; one rule of
  `templates/styles/portal.css` gives a tile that holds a table, a pivot, the data grid or a ranked list its accent, its ink and its two
  typefaces from them (`--wd-…`), so everything of such a tile (its title, its bars, a sorted heading) is Data's; a colour or a font the
  reader gave that one tile still wins, since it is the tile's own. A tile's corner, line and shadow are Dashboards' on every tile.
  The sample of Dashboards holds figures and a chart; the ranked list stands in Data's sample alone, since Data controls it.
  Walkthrough block "TH-A: no section's values reach another"; `tools/check-dlook.mjs`, `tools/check-store.mjs`.
- **A dashboard's downloaded file wears its theme's band; the section Downloaded file (step DT4 of `docs/briefs/DT.md`; observation 430)**
  (22 December 2026; the owner's choice 2: "The theme each one wears", and choice 5: "No band on dashboards", so the file alone; decisions
  5340 to 5347, `docs/adr/5340-a-dashboards-file-wears-its-themes-band.md`). The file of a dashboard that wears a theme shows that theme's
  band, pinned while the data scrolls, with no pencil; one that wears none, or a theme removed since, the default theme's, as before (the
  writer's rules: `docs/reference/viewer.md`).
  **Downloaded file is the sixth section of a theme's rail**, after Data (the approved mock: "the hero pinned on top, notices at the foot,
  the dashboard's name"). Its first card is "Follow Basics" / "Set its own"; then **The band** (Shown or None), **Dashboard's name** (In
  the band or Below it) and **Foot** (Shown or None): only what a file does today (decision 5344). A row that cannot act is not shown.
  **What is kept** (decision 5345): following keeps nothing and shows all three; "Set its own" keeps `file` (`{ band, name, foot }`, each 1
  or 0, and since step TH-F the foot's words it sets) beside the theme's values, cleaned by `PORTAL.filelook.fileKeep` with a strict copy in `functions/api/store.js`, sent with the
  default theme, copied by Duplicate, carried by a backup. A new value a section keeps is named in the editing screen's `snap` and
  `restore` (`templates/editor/head.js`) in the same step, or its change is taken for none.
  **Its middle is the file itself, small** (decision 5346): the bar, the band and the foot by the file's own writer
  (`PORTAL.shell.fileLook`) in the file's stylesheet, round a dashboard's sample tiles, the data scrolling under the band (`ovFile`); never
  a drawing of its own. A file downloaded before keeps what it shows. Walkthrough block "DT4: a dashboard's downloaded file wears its
  theme's band"; `tools/check-filelook.mjs`, `tools/check-store.mjs`.
- **The foot's words are the theme's (step TH-F; observation 473)** (22 December 2026; the owner: "Good catch. Move this footer section from
  settings into theme download file right panel."; decisions 5550 to 5557, `docs/adr/5550-the-foot-is-the-themes.md`). The section's panel
  is one row of the one card table (`tfile`: Basics, On top and at the foot, The foot); **The foot** holds About, Website and Rights and
  the round plus "Add a link", each link a card of its own (Name, Address, Shape, Remove this link), six at most; shown while Foot is
  Shown and Admin Control has the foot on.
  **What stands**: Rights starts filled in with the settings' holder, the rest empty, so by default the foot is the date and the copyright
  line; a field left empty shows nothing. **What is kept**: `about`, `web`, `rights`, `links` inside `file`, only those that differ from the
  settings' (`footOf`, `footSet`, `fileKeep` of `PORTAL.filelook`, the store's `file`); a change made while following sets the section's own;
  Follow Basics lets them go; each is a step of the theme's Undo. An address the rule refuses is said on the top line and the one before
  stays; a link with no name or no address stands in the panel alone (`E.ftL`), never in the theme.
  **The sample** shows it as the file's writer writes it; its data is as wide as its own room, the bar for scrolling left out
  (`clientWidth`), and on a phone its table leaves its months out, so nothing in it is wider than its box and no bar for scrolling
  sideways shows. Walkthrough block "TH-F: a downloaded
  file without the logos"; `tools/check-filelook.mjs`, `tools/check-store.mjs`, `tools/check-cards.mjs`.
- **A theme's sections come from the core engine's one table (step DT5 of `docs/briefs/DT.md`; observation 430)** (22 December 2026; the
  owner's choice 1: "every later capability adds its own section by itself"; the approved mock, under the rail: "A new capability adds
  its own section here by itself, the same way it appears in Admin Control"; decisions 5350 to 5359,
  `docs/adr/5350-a-themes-sections-come-from-the-core-table.md`). The rail of a theme's editing screen is read from the table
  (`PORTAL.core.sects()`, `templates/core.js`; the list `core` of `templates/register.json`), never from a list in the screen.
  **The theme's own six stand in the table's list `sects`**, beside `groups` and `rows`: Basics, Hero, Dashboards, Slides, Data and
  Downloaded file (this order since step TH-C), each with its place (`at`), its icon, its name and line in three languages, the key of the theme's values it keeps
  while it sets its own (`keep`) and what stands in its middle (`mid`). They are no rows: a section of the theme's own is no capability
  with a switch, and Admin Control is unchanged (decision 5350).
  **A row may declare its theme section (`sect`)**: its place in the rail, its icon and words (its row's where it names none), which of
  the theme's samples stands in its middle (`mid`: `slides`, `hero`, `dash`, `data`, `file`, or `all`, the overview) and its panel's rows
  as values (a choice of two to four options, or a colour, each named in three languages). A capability registered so appears in the
  rail by itself, with **"Follow Basics" / "Set its own" first** and its rows under it, with no code of its own in the editing screen
  (decision 5351). A section has **no switch of its own**: it stands in the rail while its capability is allowed on a surface
  (`PORTAL.core.allowed`), leaves it when its row is switched off everywhere, and what it kept stays with the theme and is still read
  (decision 5354).
  **What a row's section keeps** (decision 5352): following keeps nothing (a choice shows its first option, a colour the Brand colour);
  "Set its own" keeps its values beside `basics` under the theme's ONE key `sects`, `{ "<row id>": { "<key>": 0 to 99 | "#RRGGBB" } }`,
  cleaned by `PORTAL.core.sectsKeep` with its strict copy `sects` in `functions/api/store.js` (the store knows no table, so a section
  registered later is carried with no change there), sent with the default theme, copied by Duplicate, carried by a backup. A section
  this table does not know (its row away, or a row of a newer app) is kept as it is, never dropped: a person's theme is never lost. What
  a section shows is `PORTAL.core.sectNow(id, own, brand)`.
  **A step of Undo names a section's values by the table** (decision 5353): `snap` and `restore` of `templates/editor/head.js` read the
  keys from `PORTAL.core.sectKeys()` (each of the theme's own sections' `keep`, and `sects`) and hold no list of their own, so a
  section's value can no longer be left out of a step (step DT4 found one that was: not kept, no step of Undo). This replaces DT4's
  sentence "a new value a section keeps is named in the editing screen's `snap` and `restore` in the same step": a new section's key
  is named in the table.
  **Its words** (decision 5355): a section of the theme's own is written in English and translated as every word of the app is (the
  table's French and Spanish are the app's list's, checked); a row's section speaks the table's own words in the language in use,
  left as they are (`translate="no"`).
  **The line under the rail** (decision 5356) was a word for builders: it left the screen with step FX27 (decision 5892). **Settings > Design themes** says what a theme dresses today (decision 5359): "A theme dresses your slides, the band of your front
  page and the dashboards that wear it, their tables and their downloaded file too. The star marks the default theme: the slides wear
  it and the front page shows its band; a dashboard keeps the app's look until a theme is chosen for it."
  Walkthrough block "DT5: a design theme's sections come from the core engine's table" (a made-up row, in the check only);
  `tools/check-core.mjs`, `tools/check-store.mjs`.

## One card Background; one order of cards on a theme's three pages (step TH-D, 22 December 2026; observations 469, 470 and 471; decisions 5490 to 5503)
The owner, on the design theme walkthrough: "Call it as background, not appearance, in all three pages, and the sequence should be the
same. If you are showing it on the top, show it on the top everywhere." ("Change it everywhere"); "Cover page, main page, and closing page
have different headers for the tiles in the right panel. It has to be consistent, else the user will get confused." ("Show on all
three"); "in the hero section background, the user should be able to upload a picture, even for the hero section. For the cover page,
main page, and closing page, also give gradient options like it is there in the hero section. Let's make that background consistent
across all." ("Yes, single slides too"). The record: `docs/briefs/TH-D-build.md`; the decisions: `docs/adr/5490-one-card-background-one-order-of-cards.md`.
- **ONE card "Background", one code** (`bgCard`, the editor's part `templates/editor/ground.js`), on the home's band (a theme's section
  Hero), a theme's cover, main and closing page, a presentation's own cover or closing, and a slide of one's own. Its rows, in this
  order, the same on the four: Kind (Solid, Linear, Radial or Picture: `bg.kind`), Colour, Angle, Presets, Stops, Picture (`bg.pic`),
  Fit (`bg.fit`), Transparency (`bg.a`), "As it was" (`bg.back`: back to what the page is given: the band the house's, or its theme's
  while it follows one; a slide its theme's; a theme's page the house's). A place adds its own row under them and nothing else: a
  theme's main page "Band behind the title" (kept), a slide "Apply to all slides". The card is never named Appearance or Ground; those
  cards, and the slide's rows Background and Picture in its card Slide, are deleted from the code. A new place that sets a ground asks
  `bgCard` and `bgCtx` and adds a branch of `bgWhere`; it never builds rows of its own.
- **Its gradient rows are the editing screen's own fill rows** (`ga`, `gpre`, `gstops`; their ids stay `ed-o-ga`, `ed-o-gpre`,
  `ed-o-gs`), as the band's ground has asked them since observation 458. A thing stands in for the ground for the moment of a row's own
  rule (`E.gIn`, `bgIn`, read by `chosen`): the band's is kept with its document (`heroGd`: its fill, and its picture as `pic`), a
  page's is made from its ground as it is kept (`bgGd`) and written back into it in the same step (`bgPut`, called by `edit` through
  `bgDone`). One context answers the card's keys round the place's own (`bgCtx`).
- **A ground has one of the four.** Linear or Radial takes the picture's place (a theme's main page gives its file back), a picture
  the gradient's; Solid leaves the colour; each is one step of Undo. A first gradient on a page runs downwards from its colour (towards
  a tint of the theme's brand on a light ground, towards a lighter one on a dark ground); the band's starts as it always did (from the
  house's deep colour to its brand colour, or from its own colour to a lighter one, across the band).
- **The presets are the card's own five on the four places** (`bgPresets`): the house's two colours (on a page named "The theme's":
  from the theme's dark shade to its brand), Light, Deep, Band and Sheen made from the ground's first colour. The band's are the five
  it had, at the stops they had (decision 5420, "Keep the band's own", stands); a shape's fill keeps the editor's six.
- **What is kept keeps its names.** A page's ground stays `ground` ({ `c`, `pic` }); its gradient stands in its picture's place,
  `ground.pic.g` (`docs/reference/canvas.md`); a slide's own stays `bg` and `pic`; the band's `colour`, `g` and, new, `pic` ({ `src`,
  `fit`, `a`, `w`, `h` }: a picture kept inside the band's record, read by the one rule of a ground's picture and drawn smaller until
  it fits a slide's limit; `docs/reference/workspace.md`). What was set before this step is drawn the same and kept the same.
- **With nothing chosen a page's cards and their order are asked of the one card table** (`PORTAL.cards.of`, the rows `tpage` and
  `slide`) by the one pane builder (`paneSecs({ page })`, `pageCards`, `pageCtx` in `templates/editor/pane.js`), as a thing's and the
  band's are (`hero`: `hfollow`, `bg`, `hsize`). The order on a theme's cover, main and closing page is ONE: Basics, Background, Words,
  Colours, Fonts, Text sizes, Areas and shapes, Tiles, Animation, Page file, Theme. A card a page has nothing for is not made, never
  shown empty (the main page has no Words, Animation or Page file; a page from a file has no Background: its ground is its file's).
- **The shared cards stand on all three** (Basics, Colours, Fonts, Text sizes, Tiles, Theme): a change there acts on the cover, the
  main and the closing page, as it always did. A presentation's own cover or closing holds none of them (nothing there writes a
  theme). "Back to the house look" stays the main page's foot.
- **One name a thing**: the panel's title is the page's name on all three ("Main page", never "Look"); "Words on the cover" is Words,
  "Typefaces" Fonts, "Areas of the main page" and "Shapes" Areas and shapes, "The slides' tiles" Tiles, "Animations" and "This slide"
  Animation, the page's own card (it was named after the page) Page file. The table's ids: `follow`, `bg`, `pwords` (never `words`,
  the sentence card's), `colours`, `faces`, `sizes`, `areas`, `tiles`, `anim` and `move`, `end`, `theme`.
- **On a slide of one's own** the card stands after Theme and before Slide; what a slide sets wins over its theme, as before; with no
  colour of its own its colour says "As the theme has it".
- **The word "ground" a person reads on the editing screen is "background"** (`docs/reference/languages.md`); names inside the code
  and what is kept do not change.
- Checks: the walk block "TH-D" (`tools/check-served.js`); `tools/check-cards.mjs` (the rows `tpage`, `slide`, `hero`),
  `tools/check-canvas.mjs`, `tools/check-filelook.mjs`, `tools/check-deckfile.mjs`; `tests/test_cards.py`.

## The Hero follows Basics' two fonts and has two of its own (step TH-B, 22 December 2026; observation 464 (a); decisions 5529 to 5534)
- The owner: "in basics, brand color, title font, and reading font get carried to slides, dashboards, data, and hero. But the user can
  set a different font and color in slides, hero, dashboard, and data, and in the respective section, that takes priority." What the
  owner was told will be visible: "the Hero follows Basics' colour and two fonts and gains its own font rows"; "a band arranged without
  choosing a font takes the theme's fonts". Before the step the band took Basics' colour for its ground, the Title font only on the
  name of a band never arranged, and no Reading font.
- **The band's two fonts are one rule, `PORTAL.filelook.fonts(rec, given)`**: the band's own (`fonts` on its record, `{ heading, body }`,
  the section Hero's two rows) before Basics' (`given.heading`, `given.body`: what the band wears of the theme it follows, the block's
  `wear.face` and `wear.read`); "" is the house's. **Its name wears the Title font, every other word the Reading font, wherever no font
  was chosen on the word itself.** A font chosen on a word (its card Text, the row Family) stays, as a colour chosen on it does.
- **A band that sets its own** takes the house's two fonts where its rows say none (as it takes the house's ground and logo); its own
  rows win in both states. The built-in look's band follows nothing and can still be given fonts of its own.
- **The card Fonts** stands in the band's row of the one card table where observation 470's order puts it: `hero` is `hfollow`, `bg`,
  `hfaces`, `hsize` (Basics, Background, Fonts, Size and place). Its rows Title font (`hb.heading`) and Reading font (`hb.body`) are
  the app's one font list, as the rows of a theme's page and of the section Dashboards. A row shows the family the band wears (its
  own, Basics', the house's); a family other than the one it would wear is the band's own, marked with the row's arrow; that family
  again, or the arrow, lets it go. The card Basics' sentence says the fonts too: "Following Basics, the band stands on the theme's
  brand colour, takes its two fonts and shows its logo, wherever it has none of its own."
- **On the editing screen** (`templates/editor/hero.js`, `heroFaces`) the Reading font is the page's (`E.doc.look.fonts`, which the
  renderer and every row's default read) and the name holds the Title font as its family for as long as the screen is open; the band's
  own two are kept with the document (`cv().fonts`), so Undo and Redo carry a row, the switch Follow Basics and "As it was". What is
  kept (`heroOut`) names neither: a name in the band's Title font is kept with no font, so it follows every later change; a name
  given the Reading font by hand is kept with that family.
- **Wherever the band is drawn it asks the one rule**: the front page and Settings' cards hand the canvas's renderer the band's things
  with the family each word wears (`PORTAL.filelook.faced`); a row (a band never arranged, a phone's compact row) reads the name's
  family from `PORTAL.filelook.band(...).face`; a file's band says each word's family in its plain values (`things`, `ff`), and a name
  with none takes the file's title font.
- **A band carried over** gives its name no font (`carry`); its other words stay in the face they were written in. A name kept before
  the step with the house's title face (the carry-over wrote it, never a person) is read with no font (`heroClean`), so a band arranged
  without choosing a font takes its theme's Title font.
- **A change of the default theme's Basics reaches the front page's band at once**: a save of the default theme lays the block's
  `wear` again and, where it changed, tells the front page (`portal.hero`), as a change of the default does.
- Slides, Dashboards and Data follow Basics' three values as before (steps DT1, DT3, TH-A), each section's own winning there: held by
  the walk block "TH-B" on Basics' overview.
- Not done: a word given a text style (Title, Heading) keeps the family the style wrote, as on a slide; a name kept before the step
  with a theme's Title font of that time keeps it until the band's section is opened and kept once.
- Checks: `tools/check-filelook.mjs` (the two fonts, `faced`, a file's values, the carry-over), `tools/check-cards.mjs` (the row
  `hero`), the walk block "TH-B: the theme chosen in Settings dresses the app" (part 9b), the manual's entry `band-fonts`.

## Animated logos (step TH-E, 22 December 2026; observation 468; decisions 5541 to 5548)
- **The owner**: "In slides, adding a logo: why is it not allowing animated HTML logos to be added?" Told that it was their own choice of 18
  December (observation 353: a slide's logo box and a theme's logos kept still pictures) and what each way costs, they chose **"Allow
  animated logos"**, which replaces that choice. A slide's logo box and the logo in Basics take what the band's place takes: a logo made
  as a web page (HTML), an SVG with its CSS or its own animation, a GIF, an animated PNG (`.apng` too) and an animated WebP, up to 3 MB.
- **One reader, one rule.** `PORTAL.shell.hero.pic` reads the file for the band, for Basics and for a slide (`PORTAL.shell.themes.logo`, by
  `coPic("logo")`), so one upload in Basics serves the slides and a band that follows. What is kept is the logo's one rule,
  `PORTAL.filelook.htmlLogo` (a page or a drawing) and `logoSrc` (a kept address): read tag by tag and written again as one SVG picture
  from the elements it lists, with the page's styles; no script, no event attribute, no embedded page, no address outside the file, however
  spelt; a picture or a font inside the file stays, a drawing inside it read by the same rule; the answer read again gives itself. It is
  shown by an `<img>`. An SVG given to the band goes through it too (before this step it was kept as it came).
- **On every way in and out of keeping**: Upload, a drop, a folder, a drive (the one engine hands the file to the same reader); what is
  kept (`coSrc`, `coLogos`, `heroThings`, a slide's box in the canvas's cleaning, a downloaded page's themes); a document from someone else
  (`PORTAL.filelook.keptRules`); the store, on what is saved and what is served (`docs/reference/company.md`). A new place that keeps or
  reads a logo asks `logoSrc`, never a pattern alone.
- **What each place takes is said once**: `PORTAL.shell.hero.accept` and `.takes`, handed on as `PORTAL.shell.themes.logoAccept` and
  `logoTakes`; the engine's make `logo` (`templates/bringin.js`) says the same.
- **Where it plays**: the editing screen, Settings' cards, a slide read and presented, a web page of slides, the band. In a presentation
  file and the PDF report it is a still picture (`docs/reference/deckfile.md`).
- **Checks**: `tools/logo-corpus.mjs` (what a logo may try) run by `tools/check-filelook.mjs`, `tools/check-store.mjs` and the walk block
  "TH-E"; `tests/test_doors.py` holds the page's text and the store's equal.

## Preview shows the whole theme (step TH-G, observation 474; decisions 5565 to 5570)
- **Preview in a design theme shows only what the theme designs**, with sample content: the band, a dashboard, the slide pages (cover,
  main page, closing) and a table, each dressed by the theme as its section dresses it, following Basics or with its own values; for the
  default theme and a waiting one alike. Never a slide, a dashboard or a figure of the person's own. The full text:
  `docs/reference/editor.md`, "A design theme's Preview".

## A theme's tile, one order, the way back (step TH-C, 22 December 2026; observations 466, 467, 475; decisions 5577 to 5584)
- **The tile (466)**. The owner: "Make these tiles small tiles, and in the center section, show the logo from basics for the respective
  theme ... It will just have: logo; theme name; tile button to make it star, change, copy, and delete"; on the mock "Can you follow the
  tile size of the Madav house theme design?" and **"Madav card size"**. Settings > Design themes (`thOpen`, `#th-win`) is tiles of the
  design system's card: at least 260 wide (about 300 by 166 in the window, 968 wide), 16 inside, 12 between, the corner 9, buttons a
  control high with 8 between; three in a row on a computer and a tablet, one on a phone. It replaces, on the tile, step DT2's band over
  the slide cover, the line of words under the name and the tools that showed under the pointer alone (`thBand`, `thThumb` and their
  styles are deleted; the band drawn small, `PORTAL.shell.hero.mini`, stays for Basics' overview and always says its width).
- **Its logo (`thLogo`)** is the one its band wears while it follows Basics (`bandWear`: Basics' logo, else the theme's main logo; the
  built-in look the house's), also where the band sets its own. A click on it opens the theme. A theme with none shows a dashed box "Logo",
  which opens the theme on its Basics, where a logo is given. A logo's room is white in both faces; a logo too pale for white (`PORTAL.colour.hard`
  against white, step FX28) stands on the theme's own dark colour (`deep`); a picture
  with no see-through part has a ground of its own and stands as it is.
- **Its buttons**, always in sight: the star, Change, Copy, Delete (in the house's delete colour). Standard and the default theme cannot be
  deleted: the button is there, greyed, and says why. What the line under the name said is said by the star, on hover and to a screen
  reader: "The default theme: the slides, the front page and the app wear it"; for a default the app does not wear yet "The default theme.
  Choose it again: …" (step TH-B); the default's tile has the accent edge. That Standard is the build's own look is said on its name.
- **Renaming** (the owner, asked: "Double click the name") is a double click (a double tap) on the name by `PORTAL.inplace`; a press of the name by the keyboard or a screen reader
  (Enter, Space) and F2 do the same (`ren`). A single click on a name does
  nothing: the logo and the pencil open a theme. The hint under the list says so.
- **One order (467)**. "Basics, Hero, Dashboard, Slides, Data"; Downloaded file, not named, stays last. It is the core engine's table's
  (`at` of the list `sects`: 10, 20, 30, 40, 50, 60), read by the rail, by Basics' samples (`ovPieces`) and by Preview, both through
  `themeOrder()`, which asks the table; never a second list. A row that declares a section stands by its `at` on that same scale: 25
  between Hero and Dashboards, 35 between Dashboards and Slides, 45 between Slides and Data, above 60 at the end. None did before this step.
- **The way back (475)**. "It should take them back to the Themes Manage page, always back to where the user came from." Done and the arrow
  lead to the same place, one function (`leave`, `templates/editor/screen.js`): where the theme was opened from. `PORTAL.editor.open({ mode:
  "theme", back, way })`: `back` leads there (none: Settings > Design themes), `way` says the same as a value. The section Hero carries both
  (`PORTAL.shell.hero.open`), so it leaves as the theme does. A new place that opens a theme hands its `back`, and its `way` where its
  address alone does not bring the person back.
- **Over a fresh page**: where a change of the default theme needs the page opened again (its title, colours or main logo), one value is
  kept in this tab alone, `portal.theme-way` in the session's storage: `"themes"`, or `"edit:<address>"` for a page of the portal that was
  being changed. It is written by `thFresh`, read once and removed as the first page is drawn (`thCame`, called by `begin0`), and answered
  only in its own forms (a third since step FX19: `"star:<theme>:<scroll>"`, below), the second only where the address is still the page's.
  A slide of one's own keeps nothing: its address is the page's, and it shows there. Never in a backup.
- **Checks**: the walk block "TH-C"; `tools/check-core.mjs` (the order, a section's place). The walk's other blocks go on from the page
  under the list after Done (its head shuts it by its Close; `newContext({ themeback: true })` for one that checks it).

## A deleted theme taken back; after the star, back in the list (step FX19, 23 December 2026; observation 482; decisions 5795 to 5798)
- **The owner (observation 482)**: "Undo for a deleted theme", "Stay in the themes list".
- **What a delete does (`thRemove`)**: a theme's line of the list `portal.themes` (its name, its values, its sections) and its files, the
  record `theme:<id>` (its logos and pictures, its cover's and closing's files, its band), leave this browser; nothing else is touched. What
  wears it (a slide, a page laid out as a slide, a presentation's cover and closing, a dashboard) keeps the theme's key and is drawn in the
  default's (a dashboard in the house's) for as long as no theme of that key stands. The app and the front page wear the default theme
  alone, and the shared store holds the default theme alone; the default cannot be deleted, so neither is touched. Deleted from a list
  drawn before another tab made that theme the default: nothing is deleted, nothing said.
- **Undo gives back exactly that**: `thRemove` answers with the function that puts the files back first, then the line, where it stood among
  the themes that are there now, under the same key; so what wears it wears it again by itself. A browser with no room left says so and
  keeps neither. Said by the one message (`PORTAL.said.say`, "Theme deleted: <name>", as the home does), eight seconds; no shelf, no second
  way. The window stays open, the tile in view, its Delete with the focus; by the keyboard Delete leads to that Undo. An Undo pressed while
  a copy or a new default is still being kept waits for it: the list is never written over.
- **Another tab** reads the files of a theme that came into the list, and the page it shows is drawn again (`thAgain`, on the browser's
  `storage`), so a tab opened while the theme was gone shows its logo and pictures again too; never under an editing screen or the show.
- **After the star**: where the colours differ the page opens afresh, and the list stands there again: `thFresh("star:<theme>:<scroll>")`,
  read once by `thCame`, the list scrolled to where it was, that star with the focus (`thSeat`). Never for anyone else, never a second time.
- **A theme's own page has no Delete**, so nothing was added there.
- **Checks**: the walk block "FX19".
- **One press deletes one theme (step FX20)**: the list closes up under the pointer, so the second press of a double click stood on the next theme's Delete and took it too, and Undo gave back that one. A second
  press of a double click, or one within 400 ms of a Delete by the pointer, is no Delete; the keys are not held back. The walk's block "FX20".
- **Each press on a theme's Delete deletes that theme (step WK-A, the full walk's fault A4, point F354; decision 10042)**: FX20's 400 ms held
  back every press after a Delete, also one on another theme at another place, and said nothing: of two themes deleted one right after the
  other the second stayed. What FX20 guards against is one thing alone, the press that stands where the Delete before stood (the list
  closed up under the pointer or the finger). So: the press **at the place of the Delete
  before** (`delBox`, that button's own box), within 400 ms of the last press there or the second of a slower double click (on anything but a Delete: within a second; on the foot's own Undo, which may stand there on a phone: within 400 ms alone), is held back; a press on another theme's Delete, however soon, is that theme's Delete. And a
  Delete pressed while the one before is still being kept is never dropped: it follows it (`waits` of the list's `ib`). The keys are not
  held back, as before. The walk's blocks "Design themes" (two themes removed 300 ms apart) and "FX20" (two Deletes 150 ms apart at 1440
  and by touch at 390; a double click and a double tap still take one theme).
- **A press that is held back is never swallowed (the same step, on its review: "each deletes its own, or the press says why it waits")**: the
  message at the foot says it beside "Theme deleted: …" and its Undo: "The press right after it was held back, so that a double click deletes one
  theme alone: press Delete again for the next." (three languages); the window's own line would stand below what a phone shows. The next press on
  a Delete there deletes, however soon. So four presses at one place as the list closes up, 150 or 300 ms apart, each take a theme or are told,
  by a mouse and by a finger.
- **And it opens nothing (the same step, 25 December 2026)**: at 1440 a row of tiles goes with a theme, the window shrinks, and another theme's
  Logo came to stand under the pointer: the second press of a double click on Delete opened that theme on the editing screen. So the hold is the
  window's, not the button's (`after` in `thOpen`, heard before anything else while the window stands): whatever has come to stand at that place
  hears nothing of the press. The keys and a script's own click are not held back. The walk's block "FX20" holds each of the four, both ways. On a phone the message's own Undo may
  come to stand on the Delete just pressed: it is held for the 400 ms of a double tap alone, and gives the theme back from then on.

## The footer of a theme's main page (step PS1, 24 December 2026; the point P28; decisions 5940 to 5942)
- **One text of the main page, `ofooter1`, marked by its `ft`**: "none", a day typed (`2026-12-24`) or "day", the day it is shown. Its words are its paragraph; what it says is `footSays` of
  `canvas/renderer.js` (the words, " · ", the day by `PORTAL.figs.clock` in the reader's language), asked by the slide, the show, the files and the PDF alike. The canvas keeps `ft` on a theme's
  text alone; the store's strict copy the same.
- **The card Footer of the main page** (`ftSec`, `editor/foot.js`; the card table's id `foot`): On, Words, Date, Day; switched on it stands between the number and the logo. It stands between Areas and shapes and Tiles, on the main page alone. Chosen on the
  page it shows the same card and its Typography. It is typed in the card, not in place, since a part of it is worked out. Ninety letters at most, on one line, made smaller where they are many, never cut (`fit: "shrink"` with `wrap: "none"`: `fitWords` measures the width too).
- **Not on a cover or a closing**, as the page number.
- **One slide without it**: the switch Footer in the slide's card Slide (`ftRow`), kept as the slide's `own` (`hide`); the theme is not touched.
