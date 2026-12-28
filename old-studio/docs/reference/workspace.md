# The workspace and the home: reference

Word for word from the instruction file as it stood before step RS1 of `docs/plan-restructure.md`, then kept up to date by each step. The rules in short, with the paths they apply to: `.claude/rules/workspace.md`.

## The workspace

The owner (5 December 2026, `docs/history/studio-plan.md`, piece 2): everything a user keeps is **one document with a version**,
"this browser now, an account later": shaped so Madav.ai can store it later without a rewrite. The contract is
`docs/workspace-contract.md`; the code is `templates/workspace.js` (`PORTAL.workspace`, its own script `#shell-workspace`
before the shell; not in a downloaded file).

- **What is kept is still written under the name each tool chose** (localStorage, IndexedDB); the workspace is the one
  place that knows how those are one document: `read()` puts it together, `write(doc)` replaces everything kept, `apart`
  takes a document (or a backup made before it) apart. **Settings > Back up writes this document; Restore reads it.**
- **A part of the document is a line of `PARTS`** (its name, the name it is kept under) and a line of the contract's
  table; `tests/test_workspace.py` fails when the two differ. Whatever else is kept under a name beginning `portal.` or
  `portal-` goes along under `more`, so **a new feature that keeps something under such a name is carried without any
  work**; what is only this device's or this visit's is named in `LOCAL`.
- **One seam for an account**: `PORTAL.workspace.watch(fn)` is told a moment after anything of the workspace changed
  (every tool writes through localStorage's own `setItem` and `removeItem`; a record through `PORTAL.ingest.keep`,
  `forget`, `restore`). Nothing listens yet and nothing is sent anywhere. **A tool never keeps something another way**
  (a cookie, a global, a file): then the document would not hold it.
- **The document holds values and descriptions, never code**, and what it gives is cleaned as what is kept is (`sound`).
  **A document from someone else (step SEC2, 19 December 2026; the deep review's S5 first half)**: `write` asks `PORTAL.workspace.clean`
  first, so a backup or a drive's copy made in another browser is cleaned by the same rules as one's own work when it is read (values only;
  a text where markup can begin left out; each kind by its reader's own rule, published beside it as `keptRules` and gathered when the
  document is written); `clean(parts).out` counts what was left out. The full text: `docs/reference/company.md`, "The last security items".
- **Sections are the user's to make, name, order and remove**; since piece 3 they are the home's folders and the
  window is named Folders (the icon on the front page's bar,
  `#portal-sections`, off the bar and hidden since step N2; since step N9 the "Manage" card at the end of the home's folder cards, `#docs-folders`, opens it; `secOpen` in `shell/`; not for a viewer, not in a file). One fixed rule lays the user's
  own sections into the page's block (`lay` in `workspace.js`, written into `sx-data` before anything reads it): the
  user's own are added (`sec-<id>`, up to 48 since step N9), the order kept is followed. With nothing arranged the block stays the
  page's, byte for byte (empty as it is built). Save opens the page afresh, because the bar and the front page read the sections once.
  (The build's own sections, a section of the build switched off and the hidden pages of the build, `portal.hidden` and the part `hidden`,
  left with the built-in pages in step CL8: the part is kept empty, and one a document still holds is left unread.) **What is archived or recently deleted is the part `shelf`**
  (`portal.shelf`; `PORTAL.workspace.shelf`: `days`, `read`, `keep`, `left(entry, now)`, `sweep(now)`, the seven days by a clock handed
  in): see "One experience for every presentation" under "Design themes".
- **Where a slide or a page of the user's own stands is the workspace's to say** (`sections.of(key)`, `place`): a slide
  stands in the section it was made in (`begin`, `claim`) or put in, else nowhere (round step R2, the owner's observation 49: **a
  slide lives in one place**; the older rule "else in the first section that holds tiles" is gone, and a slide that stood in a
  section by it was carried once into a presentation "My slides": `slCarry` in `shell/`, `portal.one-place`); a page from a file
  in the section it was made in or put in, and always on My dashboard. A section of the user's own offers "New slide" and
  "A page from a file"; the bar's trail and the way back of a slide or page follow its section. **No script names a
  section** to decide this (`secOf` in `shell/`, `placed` in `home.js`).
- `tools/check-workspace.mjs` (run by `tests/test_workspace.py`) checks the document and the sections' rule against a
  stand-in browser; the walkthrough block "The workspace" checks them in the page.

## Your documents (the home)

The owner (6 December 2026, `docs/history/studio-plan.md`, piece 3; chosen: "one presentation" for Organization, "band on top,
figures in previews", "live figures card", "as folders"): **the front page is the user's documents**.

- **Every presentation and dashboard is a document, by one fixed rule** (`documents` in `shell/`,
  `PORTAL.shell.documents.list()`): My dashboard
  is a dashboard; each slide of the user's own that stands by itself is a presentation (**a slide of a presentation or of a
  section's page of slides is no document of its own**: round step R2, "a slide lives in one place"); each page from a file is a dashboard. **No script names
  a section or a page to decide this.** A new kind of document is a line there and gets a tile, a kind and a folder.
- **The home** (`home()` in `views/home.js`): the band stays on top; under it one row
  of tools (the title and the count, a search, the kind as a row of buttons with icons, New; Sources is New > Your data sources since step N2), the folders
  as a row of cards (step N9, below) (inside a folder no second New since observation 405: New makes it in the folder shown),
  then every document as a tile, **newest first** (the later of when it was made or changed and when it was last opened
  on this device), packed densely. A document of the user's own is a `.doc`
  with its own live preview (a slide drawn small from its canvas, a page's total and its largest three, what My
  dashboard holds). The search, kind and folder chosen are this visit's only (`sessionStorage`).
- **Folders are a row of cards above the documents** (step N9; the owner's observation 75, "A · Folder cards row", the mock's section 4;
  the block "the folders as a row of small cards" of `views/home.js`, `fd…`; `folders`, `folder`, `file`, `make`, `rename`, `colour`,
  `nest`, `order`, `remove`, `back` on `PORTAL.workspace.sections`). **The folders are the user's own sections** (`sec-<id>`, up to 48),
  each with a colour (`c`; none: the default, the app colour) and the folder it stands in (`in`; six deep at most, never inside itself);
  (`sections.of` still says where a
  slide or a page stands, for its trail and its section's page). **Which folder a document stands in is `file`** in the workspace's
  head (`{ key: "sec-…" | "none" }`; a presentation or a page from a file put in a folder of one's own before N9, by its `place`, stands
  there still; a slide filed stays a document of its own), and **a workspace kept before N9 is carried once** (`fv`). The top of the home shows the folders in none
  and the documents in no folder; a click on a card opens it and the heading becomes a path ("Your documents › Board pack › 2027",
  `#docs-path`, each step a way back) over its folders and its documents; a search looks in every folder (a tile then names its folder).
  A card: its icon in its colour, its name (`translate="no"`), what it holds ("3 documents", "2 · 1 folder", "Empty"); a grip (Alt and an
  arrow) puts the cards in order (`frDrag`); its three dots: Open, New folder inside, Rename… (typed on the card), Colour (the default and
  Pick a colour, `PORTAL.colour.two`), Move into (another folder or the top), Delete (no pop-up: what was in it, folders, documents and
  the slides of its own page, goes a level up; the line says so with Undo). **The dashed "New folder" card makes one in place** (`#fd-new`:
  its name typed, its colour from the Colours window by its circle, Enter or the tick). **A tile is filed by dragging it onto a card**: the
  browser's own drag of the tile's link (a click still opens it), and while arranging the tile's grip (`frDrag`'s `onto`); the card lights,
  the line says "Filed in …" with Undo; a tile's three dots still put it in any folder or in none. (The two quiet cards that
  closed the row are gone: "Manage" and its Folders window with plan step U15, below; "Hidden pages", `#fd-hidden`, with the pages of the build in step CL8.)
  Archive and Recently deleted stay in the row of tools
  (`#docs-shelf`). A file of the whole portal carries the folders and what is filed in its block of sections (`folders` in `sx-data`,
  written by `lay`) and shows them with nothing to change; a viewer the same. Walkthrough block "Folders as a row of cards above the
  documents (step N9"; `tools/check-workspace.mjs` (folders inside folders, the carry). A presentation made from the home with no folder chosen stands in none. **A presentation's tile opens the page of its slides**
  (`#deck-<id>`), and its three dots have Present, Rename…, **Archive and
  Delete** (to Recently deleted for seven days; the tool row's `#docs-shelf` opens what is put away while something is; a pill at the
  foot of the window says what was just put away, with Undo, `#docs-said`): plan step S12b, "One experience for every presentation" under "Design
  themes". **A tile's three dots also give it an icon** of the app's one
  icon picker (Icon…, and "Its kind's icon again"; plan step S11c), drawn in its head where its kind's icon stood, playing as the
  pointer is over the tile when it moves on hover; kept as `portal.docicons` (the workspace's `more`), carried by a file of the
  whole portal (`docicons` in `fp-data`).
- **New** offers "New dashboard" and "New presentation", each opening the Templates screen (round step R4: Blank first, then the
  templates; see "The Templates screen, the one place to start" under "Design themes"), "Bring in a presentation" and "Ask the
  assistant"; From a template and From a description left it. **A
  file dropped anywhere on the home** opens the window that makes a dashboard of it (`pgPick(file, folder)`).
- **The front page is arranged by the top pencil** (step N8; the owner's observation 70, the mock's sections 1 to 3, "B with the side
  panel"; the block "the front page arranged" of `views/home.js`, `fr…`): the pencil on the front page opens **arranging** (Undo, Save
  as Done and Cancel beside it, as for every editor; Cancel gives back what stood when it was pressed): a slim bar (`#fa-bar`: Your
  order or Newest first, `#fa-order`; Hidden with its count, `#fa-hidden`; Undo `#fa-undo`; Done `#fa-done`), on every tile its tools
  (`.fa-tools`: a grip to drag it, Alt and an arrow too; S, M, L, Wide, `.fa-size`, 2, 3 (as built), 6 and 12 of the twelve columns;
  a pin; a pencil that types its name on the front page; an eye that hides it, faded with "Show it" while arranging), the three dots
  put away until Done, and **the side panel "Your front page"** (`#fa-pane`, a panel of the one builder docked in the document by
  `PORTAL.shell.dock`; the page makes room, `html[data-arrange]`; a sheet from below on a phone): **Blocks** (Band `#set-hero`, with
  Change the band; Pinned; Recently opened, off until switched on; Documents), **Order of the blocks** (`#fa-blist`: a drag by a
  line's grip, its arrows, Alt and an arrow), **Layout** (Density: Roomy or Compact, `#fa-dense`) and **Hidden tiles** (each with
  Show it). The blocks stand in the reader's order: the band, **the pinned row** (`#fr-pinned`: the tiles pinned, in their own
  order, out of the documents' grid), **recently opened** (`#fr-recent`: the last six documents opened on this device, a row of
  links) and the documents; **the row of the title, search, kinds and New always stands** at the documents' place ("Always here"
  while arranging), Documents switched off hiding the folders and tiles alone. **What is arranged is values** (`portal.front`: `order`,
  `keys`, `blocks`, `off`, `size`, `hide`, `names`, `pin`, `dense`, only what differs from the page as built; kept at once, each change
  one step of Undo; carried by the workspace under `more` and by a file of the whole portal as `front` in `fp-data`, where the front
  page shows as arranged with nothing to change). **Your order**: a drag makes it the reader's order, a document new since stands after
  it, Newest first gives the automatic order back. A name typed on a tile is its name on the front page only (`names`; Rename… of the
  three dots still names the document). Hidden is the front page's alone: the document, its folder and its address stay. The tiles are
  ordered by a small rule shared by the grid and the panel's list (`frDrag`), not the sorter (its tiles are its own, of one size, and
  it chooses and removes). Not for a viewer, not in a file. Walkthrough block "The front page arranged by the top pencil (step N8".
- **No address and no capability goes**: every section's address still shows its tiles, every page keeps
  its address. (`#organization` and the built-in pages' addresses left with step CL8: an old page's address leads home.) Not for a viewer
  (no New, no moving), and a downloaded file shows the documents it holds with nothing to change.
- The walkthrough block "Your documents" checks the home; the workspace block checks folders.

## Rules (continued)

- **The front page's band is fixed, and its editor's own** (the owner, 8 December 2026: "the hero section has to be fixed... like a
  placeholder"; this replaces the band with the organization's lit figure turning in it). One height at every width of a laptop
  (a phone wraps it), **three parts and nothing that turns**: a logo on the left, one text, and on the right a place for a picture,
  still or animated (PNG, JPG, WebP, GIF, SVG up to 3 MB, always shown as a picture: nothing in it can act). **Its editor** (since
  step N8 the top pencil arranges the whole front page: the band's editor opens from the band's pencil while arranging, `#fa-band-pen`,
  or "Change the band" in Your front page, `#fa-band-edit`, until step N10 gives the band a pencil of its own on hover) **makes it
  editable in place** (`band`, `heroPlace`, `heroLook` in `views/home.js`; Undo, Save and Cancel are the bar's icons): upload, replace or remove each picture ("As your company's settings give it" brings the given one back), type the text
  on the band, and choose **any colour** (its circle opens the app's one Colours window; no swatches, the owner's choice), on which the words turn white or dark by
  contrast (`inkOn`). What is not changed stays as the company's settings give it: its logo (`logo` in `fp-data`, the settings'
  file), the product's name, its emblem. **The logo uploaded there is the band's alone** (the owner's
  choice): slides and files keep the company's. **The band is switched off altogether by the switch Band of Your front page**
  (`#set-hero` in the side panel while the front page is arranged, step N8; kept as `off` on its record at once, one step of the
  arranging's Undo; step N5 had moved it from Settings into the band's pencil); off, the front page starts at its next block and the
  pencil stays. **The picture's place may hold an icon of the one icon picker
  instead** (plan step S11c: "Icon" beside "Picture" when it is empty, "An icon instead" among its tools; one or the other). The record
  is values, never code (`{ text, colour, logo, art, icon, off }`, `heroClean` and `PORTAL.shell.hero` in `shell/`), kept with this browser's files (kind `hero`, so Back up carries it),
  put into `fp-data` as `hero` before the first page is drawn, so a downloaded file carries it. Not shared through the shared
  store; not for a viewer, not in a file. The organization's figures stay on its tile. Walkthrough block "the front page's band".
  **The band designed by the user (step N10; the owner, 12 December 2026, observations 70, 71, 73, 74: "For the hero section, on the
  top-right corner, give a pencil. With mouse over, the pencil should appear"; "Just replace that box with one box... Now that can be a
  picture or an icon"; "allow the user to resize the size and the position"; "give the user flexibility to design and organize his or
  her hero section based on their company needs... but within that section or within that space"; "The gradient color is good").** The
  band's own pencil (`#hero-pen`) stands at its top right, shown under the pointer, and alone makes it editable (the top pencil's
  `#fa-band-pen` while arranging and "Change the band" in Your front page stay as ways in). By default the app's own logo on the left and
  its mark on the right (`band-logo.webp`, `band-mark.png` in the app's folder of icons, fp-data.band; a logo a design theme or the
  company's settings give still comes first on the left). The right place is one box, **Picture or icon** (a menu: a picture, or an icon
  of the one icon picker; one replaces the other). While the pencil is on, the logo, the name and the picture or icon are each dragged
  anywhere inside the band and sized by their corners (shape kept; the name's text size with it), lined up by the canvas's one rule
  (`PORTAL.canvas.snap`); the band's height is dragged at its foot; a picture put in is first proposed at a size that fits the band.
  Nothing else can be added. Its ground is the editing screen's gradient card as rows of the one panel, in the side panel **The band**
  (`#hero-pane`): Solid with the default and Pick a colour, Linear and Radial with their stops, angle and presets, and the house's
  ground back; the words turn white or dark by contrast with every stop. All of it is values on the band's record (`g`, `h`, `lay`,
  cleaned by `heroClean`), carried by a downloaded file, which shows the band as designed with nothing to change; on a phone the same
  arrangement scaled. A band kept before N10 has none of them and is laid out in a row as before until it is first moved ("In a row"
  gives the row back). Walkthrough block "The band: its own pencil, one Picture or icon place".
  **A front page tile's contents chosen as blocks (step N11; the owner, 12 December 2026, observation 89: "I want to give the user
  flexibility on what tiles or KPIs the user wants to show on the tile for both the dashboard and presentations. I want a unified logic
  where the user can define it. Where there's a plus button, you can click and add one of the KPIs and the graphs that the user likes to
  see, or the user may not want to see anything... the user is given options to select and add rather than creating it"; and "Do not
  restrict it to 4 tiles, 1 graph, or 1 big number... Give that complete flexibility to the user to decide how many tiles, how many
  graphs, and how many big numbers the user wants to add"; chosen: "Its own first, then any", "Arranging mode only", "Today's set, now
  editable", "Always live").** Every tile is its heading and question, a stack of blocks and its Open line: big figures, rows of small
  figures, charts (its own small visual, any dashboard's chart drawn by its page), its figures turning, for a presentation its slides as
  a small carousel, a document's own preview; any number, any order, none at all. Each tile starts with what it showed before; "As it
  was" gives that back. Only while the top pencil arranges, each block has a grip, a size (one line, half, full) and a cross, and "+ Add a
  block" opens the app's one chooser on the tile's own figures and charts first, then any other dashboard's (chips), figures and charts
  ticked, one press adds them. Blocks lay themselves out in the room the tile has (six columns measured on the tile: a wide tile side by
  side, a narrow one stacked). Kept as values under `portal.front` (`tiles`: each block's kind, its source by key, its size, the
  source's name), one step of Undo each; carried by the workspace and a file of the whole portal; always live (a figure under its page's
  saved filters, a chart by its page's engine); a block whose source is gone says so in its place. Not for a viewer, not in a file. The
  pages a chart's figures come from are one rule of the engine, `PORTAL.farPages()` and `PORTAL.farEng(k)`. Walkthrough block "A front
  page tile's contents chosen as blocks (step N11".
  KPI tiles show a figure and its name, with **no icons** (the owner removed them: they repeated) and **every figure in the brand's strong colour**,
  as large as its tile allows. Each small tile shows **four** KPIs (the owner reduced them from five: "this looks crowded"); one is lit and shown large, the light moves along, and the four page
  through a larger pool drawn from the pages behind the tile (`rotating(pool)` in `home.js`). A section without data shows no figures.
- **Full screen on the front page** (the four-corners button in the bar, also on a section's tiles; since plan step U15e on every page,
  below): **The bar stays visible in full screen** (the owner: "I want that row to be visible even in full screen... make the page more
  wide... a wider-angle cover"): the page takes the screen's whole width. The button in the bar or Escape ends it. Leaving a slide keeps it.
- **Full screen readable on any screen (plan step U15e; the owner's observation 135: "When I click on full screen, why is the content
  becoming very small? When projected on a big screen, on a big projector, this looks very, very, very, very tiny. Fix this so that it
  appropriately presents the data in the correct pixel, when projected on a big screen projector, projected on a TV, or projected on a
  laptop, it should be dynamically adjusting")**: full screen no longer shrinks a page to fit one screen without scrolling. On every
  page (the home, a dashboard, a page of slides) the page takes the screen's whole width, enlarged on a large screen (a TV, a
  projector) and never below a laptop's size; a long page scrolls rather than shrinking; the bar is enlarged with it. The scale is one
  pure rule, `PORTAL.fullscale.scale({ width, height, natural }) -> { scale, width }` (`templates/fullscale.js`, checked by
  `tools/check-fullscale.mjs`): the screen against a laptop's 1440 × 810, never below 1, never above 3; `applyFit` in `shell/` asks it
  and sets the page's and the bar's zoom. Presenting is not changed.
- **Full screen and My dashboard in the bar's More (plan step U7; the owner's observation 91)**: Full screen (ticked while on) stands
  in the top bar's More on every page, with Actions and decisions; on the home More also holds My dashboard. Both work as before.
- **Actions and decisions** (the owner chose "actions and decisions log"; the clipboard icon in the top bar, `#portal-actions`;
  `acOpen`, `acTidy`, `PORTAL.shell.actions` in `shell/`). One panel, two lists: an action (what, who, by when; a tick closes it; past
  its date it is overdue and counts in the bar's red badge) and a decision (what, with its date). Each remembers the page it was written
  on and leads back to it. Kept in the browser (`portal.actions`, up to 300), downloaded as a spreadsheet file, carried by a file of the whole portal
  (`actions` in `fp-data`), where they are read, not changed. Nothing is shared between readers: spreadsheet or the portal's file shares them.
- **Backup and restore** (the owner ticked it; `bkSave`, `bkPick`, `bkKeys` in `shell/`; `everything` and `restore` on
  `PORTAL.ingest`). Settings has Back up and Restore: everything kept in this browser as one file (`{ kind: "portal.backup", local, kept }`:
  whatever is kept under a name beginning `portal.` or `portal-` (and, read back, the older `dtc-`), and every uploaded file and page from a file), so **a later feature that
  keeps something under such a name is carried without any work**. Restore says what the file holds and replaces everything kept here;
  a file that is no backup is refused in words. The file is written in the page and sent nowhere. Not for a viewer, not in a file.
## The band's one rule (plan step U11)
- **The owner (13 December 2026, observation 98: "any dashboard downloaded as HTML gets a hero section on the top")**: what the front
  page's band shows (its logo and whether it is drawn as it is, its ground, the ink that reads on it, its picture or icon, its height and
  the places of its three things) is one rule of values, `PORTAL.filelook.band` (`templates/filelook.js`), asked by the front page
  (`views/home.js` `band()`, `heroBg`, `heroInk`, `heroSpot`) and by every dashboard file, whose band says the dashboard's name; with the
  band off (`off` on its record) a file has none.
- **A watched folder is this browser's (plan step U12)**: the watch of a source (`portal.watch`: on, the folder's name, autopilot, Replace
  or Add, the last pick-up, the files never to take) is a name of `LOCAL`, kept for this device only and never part of the document; the
  folder's handle stays in a small store of its own (`portal-watch`), never in a backup. Another browser links its own folder.

## The band, a document's icon and the home's row (plan step U14)
- **The band pinned in a downloaded file (the owner, 14 December 2026, observation 118: "when the dashboard or anything is downloaded as
  HTML, the hero section does not scroll during the scroll. It stays fixed on the top row. The rest of the data scrolls underneath";
  chosen: "Hero section stays pinned in its current size and format. Only the data below scrolls.")**: a dashboard's file that carries the
  band (the interactive file, the information-only file of one dashboard) is marked `data-pin`; on a
  screen its page is a column of the bar, the band and the data, and the data alone scrolls, in the room under the band, never under or
  behind it; a file of several sheets does the same on the sheet that shows; printed, it reads as before.
- **The band's text box (observation 118: "I am not able to extend that window horizontally... The user should be able to type long
  text"; chosen: "Like the logo, the user should be able to move and position window wherever they want in that space. The widget should
  be able to expand horizontally.")**: the name's box is moved anywhere in the band as the logo is and has a handle at each side that
  widens it sideways freely, the name's size kept (its corners still size it with the name); Alt and the arrows left and right widen it
  from the keyboard. One rule of places for every thing of the band, `PORTAL.filelook.place(box, op, frame)` (`move`, `widen`, `size`),
  pure, checked by `tools/check-filelook.mjs`; the width is kept in the band's record (`lay.text.w`), so a file draws it too; one Undo.
- **A document's icon (the owner, observation 119: "allow the user to change these icons on all pages. Icons will come from the icon
  picker. As of now, you will propose the default icons, but the user should be able to change from the icon picker")**: every document
  keeps its default icon (a section's own, a dashboard's or a presentation's) and may have one chosen from the app's one icon picker, by a
  click on the icon on its tile or by "Change icon…" in the tile's three dots; "As it was" gives the default back. The icon chosen is a
  value kept with the document's key under `portal.docicons` (a part of the workspace by its name, carried by a file of the whole portal)
  and shown wherever that document's icon stands: its tile on the home and in a folder, the folder's head, the page's head of a section,
  a document put away (Archive and Recently deleted, its page), and before its name in the trail when one was chosen. The rule is
  `PORTAL.docicon` (`templates/docicon.js`: `KIND`, `clean`, `of`, `set`), pure, checked by `tools/check-docicon.mjs`
  (`tests/test_docicon.py`).
- **The home's row above the documents (the owner, observation 120: "Remove the text 'Your Documents, 8 Documents.' Just keep the search
  bar and move the search bar to the left... When the window of a screen is small... only show icons... I don't want them to appear in
  two rows"; asked how far the removal goes: "Off the screen only")**: one row at every width: the search at the left; at the right, next
  to each other, All · Dashboards · Presentations, then Recently deleted and New. The heading and its count are off the screen, their code
  kept; while a folder is open its path still stands in the row (the way back). As the window narrows the controls show their icons
  alone, the words dropped from the left first (the kinds, then Recently deleted, New last), each still named on hover and to a screen
  reader; the search takes what is left, never less than its least. Which controls show their icons alone for a width is the pure rule
  `PORTAL.barplan.row({ width, gap, search, parts })`, checked by `tools/check-barplan.mjs`. Room is left at the row's right for U15's
  icon.

## Arrange Home Page, nothing fixed, the folder cards compact, figures that count up (plan step U15)
- **Arrange Home Page (the owner, 14 December 2026, observation 121: "This section: there is nothing fixed... Rename this "Manage" as
  "Organize" (as an icon) and move it to the top right, next to "Recently Deleted" and "New" in the same row. Clicking on that in this
  pop-up allows users to switch off a tile or switch on a tile, and reorganize the sequence of the tile. That's it. Keep it simple. All
  tiles on the main screen: the user should be able to remove and delete, even if it's defaulted from an app"; its addendum: "Manage also
  moves there, but as an icon. Don't include text. Show text when the user hovers the mouse. Rename, manage > Arrange Home Page")**: an
  icon alone at the right of the home's one row, just before New and after Recently deleted, named "Arrange Home Page" on hover and to a
  screen reader. Its window, titled the same, lists every tile of the home in the order it shows (the app's own tiles as any other), each
  with its switch and its place (a drag or its arrows), and nothing else; each change is kept at once (`portal.front`: `hide`, `order`,
  `keys`), one step of the front page's Undo, and the home drawn again. "Manage" left the folders' row.
- **What the Folders window held besides (chosen "Out, still reachable")**: deleted from its code (the window itself, `secOpen`, is gone:
  its new section with its question, "Your slides and pages", the hidden pages' Put back); a new section is the home's New folder, a
  slide or a presentation is moved by its three dots (the home's Hidden pages card, N9, left with the pages of the build in step CL8).
  The bar's hidden Folders icon (`portal-sections`) opens Arrange Home Page.
- **The pure rule**: which tiles show and in what order is `PORTAL.homeplan.tiles(docs, front)`, a tile switched `turn(front, key, on)`,
  moved `move(docs, front, key, to)` (`templates/homeplan.js`, values in, values out, no screen named), asked by the home's own order
  (`frOrder`) and by the window; `tools/check-homeplan.mjs` (run by `tests/test_homeplan.py`).
- **The folder cards compact (observation 122: "the folders Section tiles make it compact, like the [house] theme best practice size.
  The current size is not aligned, and it's too big. Keep it compact")**: each folder card and New folder is one line at the
  control's height (`--ctl-h`): its icon, its name (14, medium) and its count (12.5) on the same line, corner 9, no resting shadow, gaps of
  the scale; as wide as its words, never more than 280 px (on a phone two to a row, in two aligned columns); the row starts at the left edge
  of the tiles under it.
- **Every figure of a home tile counts up (observation 129: "I added these two blocks. Why are numbers not animating?")**: the tile's own
  figures and every figure block added with "+ Add a block" count up by the one rule `runTo`, as each comes into view (a figure below the
  fold waits at zero until it is scrolled to), never with reduced motion. The number, its signs and unit and its decimals at each moment
  are the pure `PORTAL.homeplan.count(text)` and `PORTAL.homeplan.at(c, k)`.

- **Figure blocks that really count up, and their Animate switch (plan step U15f; the owner, 14 December 2026, observation 138: "I still don't see them getting animated. Also, when adding these blocks, give a small option to the user about whether he wants animation or not in the same block option. Not all users may want to have animation, but fix the animation.")**: seen in the artifact's own viewer, the count ran while the page was still fading in and was half over in its first tenth of a second; now a figure waits at zero for a moment once in view with the page shown (a hidden tab waits until shown), then runs evenly for 1.6 seconds: the pure `PORTAL.homeplan.anim(block, calm) -> { counts, hold, ms }`. Every figure block (a big figure, a row of small figures, figures turning) has an Animate switch, on by default, kept with the block as `anim: 0` when off: while arranging beside its size and cross (its word where the block has room, named on hover), and in "+ Add a block" (Animate: Count up, Stand still). Off, or with reduced motion, its figures stand still.

- **The trail's icon inline (plan step U15f; the owner, 14 December 2026, observation 139: "Get this fixed in full screen. All pages are not consistent. Look at this full screen inside a dashboard. The top hero or top row section looks completely shit. It's not consistent. Get it fixed." and, after Escape, "Even after Escape and exiting from full screen, it's not returning to a normal window.")**: a document's own icon (`PORTAL.shell.crumbIcon`) stands inline before its name in the trail at the trail's size (`.crumbs .crumb-ic`, 16 px), never a block that makes the bar tall; the bar is one row on the home, a dashboard and a page of slides, in and out of full screen (where U15e's rule scales it as a whole).
- **Turning blocks of one's own, figures and charts (plan step U15b; the owner, 14 December 2026, observation 130: "I need the capability that you have developed in the test scenario where I have multiple tiles, and as it moves from one tile to another, the top number animates. The user should be able to add any tiles. This is a very interesting feature. The same with graphs: the user should be able to add multiple graphs where it keeps changing."; chosen: "Yes, its own step after U15")**: in "+ Add a block" what is ticked on one dashboard stays ticked while another is chosen; two or more figures may be "Turning, one at a time" (a block `tfig`: one big figure at a time with its sentence, counting up each time it comes round, the small figures under it, all of them up to six, else four to a page) and two or more charts (a dashboard's, or a tile's own) may be "Turning, one at a time" (a block `tchart`: one chart at a time, drawn bare as a chart block is, its name a caption under it, a click opening its dashboard, small dots under it that jump). While arranging, a turning block lists its figures or charts, each with a grip (Alt and an arrow) and a cross; "Add a figure" or "Add a chart" opens the same chooser to add to its end; the last removed removes the block; one Undo each. Which turns next and when is the one pure rule `PORTAL.homeplan.turning` (the tile's own "Figures, turning" asks it too: one turning of the home moves on each beat of a second, never together); the block as values is `PORTAL.homeplan.spin` (`clean`, `add`, `drop`, `move`, `order`), checked by `tools/check-homeplan.mjs`. Its Animate switch off, or reduced motion asked for: nothing turns or counts.
- **The band as a small canvas of one's own objects (plan step U15c; the owner, 14 December 2026, observation 132: "One small addition to the hero section: I should be able to add more text boxes, divider lines, and icons. Right now, it only allows me to add or upload a picture and change the text. I should be able to add more images, more than one icon, divider lines, and more than one text window. The user should be able to organize however they want to show their hero section. Make it easy to add and modify all the added objects. The user should be able to resize all the objects horizontally, vertically, and proportionally"; chosen: "Yes, its own step after U15b")**: the band's pencil opens the panel "The band" with an insert bar Text · Picture · Icon · Line (the slide's chips, 64 wide), any number of each (at most 24 objects); every object has the slide's eight handles (a side sizes it one way, horizontally or vertically; a corner proportionally, a text's size and a line's thickness with it), moves with the smart guides (the canvas's one `snap`), is selected by a click and shows its tools (Replace or Change icon, Duplicate, Delete) and its card in the panel (a text's size, weight, alignment and colour; a picture replaced; an icon changed from the one icon picker; a line's direction, thickness and colour; its order, Duplicate, Delete); the keys: the arrows move it (Shift: ten), Alt and the arrows widen it, + and − size it, Delete removes it, Ctrl+D duplicates it; every change is one step of the one Undo. The band's logo, its mark (or picture or icon) and its name as they stood become ordinary objects, nothing lost, read at their places the first time the band is changed; the given logo and mark are named (`from`), never copied, so a theme's logo still follows. The record (`PORTAL.shell.hero`) holds `objs` and `w0` (the width it was laid out at): each object's place and size as shares of the band, a text's size and a line's thickness as shares of its width, its order the drawing order; its pure rules are `PORTAL.filelook.kit` (`templates/filelook.js`: `read`, `clean`, `add`, `remove`, `dup`, `move`, `size`, `resize`, `put`, `order`, `row`, `set`, `tall`), checked by `tools/check-filelook.mjs`. "Places: In a row" lays every object in a row across the band; a band never arranged is drawn in a row as before (and wraps on a phone).
- **The eye list everywhere: "Arrange Home Page" is the one list (plan step U15d; the owner, 14 December 2026, observation 133: "Show this icon with an eye icon even on the previous screen. That way, the user can hide and unhide tiles without going to change mode. Also, bring this icon even on the home page, where, by clicking on that, the user should be able to hide and unhide the presentation or dashboard tiles on the home page... Also, once you go inside the slides or presentation window, the same button where the user can quickly hide and unhide tiles on the screen"; chosen: "One icon, one list", "Its own step after U15c")**: the home's "Arrange Home Page" icon, at its place at the row's right, now wears the one icon of the eye list (layers with an eye, `PORTAL.cards.ICON`) and opens the one window `PORTAL.shell.eyes.open(src)` (`shell/shared.js`), the same list as a dashboard's and a presentation's: every tile of the home in the order it shows, each with its grip (drag), its arrows and its eye (hidden: faint, "Hidden"); its foot Undo and Done. The rows are `PORTAL.cards.rows("home", PORTAL.homeplan.tiles(...))`; the eye and the order stay `PORTAL.homeplan.turn` and `move` on the front page's values (`hide`, `order`, `keys`), each one step of the front page's Undo (`frUndo`), which the window's Undo takes back. Its name on hover and to a screen reader, as before. Checked by `tools/check-eyes.mjs` and the walkthrough block "The eye list everywhere, without the editing screen".

- **The home's row and folder cards keep their desktop height (plan step U16; observations 124 and 131)**: the home's row is one of the rows of the app's one helper `PORTAL.rowfit` (its own `rowFitNow` deleted), asking `PORTAL.barplan.fit`; at 1024, 768 and 390 its controls and the folder cards keep the height they have at 1440, only words become icons.
- **What was carried over an opening afresh (plan step U17)** left the code with the last source of the portal's own (step BU1): `portal.watch.carry`,
  `watch-undo:<source>`. The workspace's part `columns` (a match of columns by hand) and a kept `datasets.budget` are left unread.
- **No special My dashboard on the home (plan step U18; observation 126)**: the home's tile My dashboard (`doc-my-dashboard`) and the bar's
  shortcut (`#portal-mine`, `mine` in `PORTAL.barplan`) are deleted; New dashboard > From the KPIs you already have makes an empty dashboard
  of one's own that takes tiles sent from any other. A browser that kept My dashboard is moved once as the page opens
  (`PORTAL.sendto.moveMine`, `shell/documents.js`): one that held tiles becomes an ordinary dashboard titled "My dashboard" holding the
  same tiles (nothing lost), one that held none simply goes; every stored value of the home naming it (its place and size on the home,
  its folder, the archive, the recent list) follows it or goes (`PORTAL.sendto.rekey`); run again, nothing changes.

- **Keep my work in my drive (step DS1; the owner, 15 December 2026, observation 154: "auto-save every 5 minutes. Next time, when I open
  this application on the phone, I should be able to connect to that Google Drive and continue from there")**: Settings has one switch,
  "Keep my work" with the first drive's name (the switch reads "Keep my work in <drive>"), after Help; the first time it opens the drive's
  own sign-in window (`drive.file`). The app makes a folder of its own in the person's drive ("<product> work") holding `workspace.json`,
  the workspace's own copy (`PORTAL.workspace.read`, the copy Back up writes), with each data set and each file of a theme as a file of
  its own beside it (`data-…json`, `file-…json`), the main file naming each by its key and its text's hash. Saved by itself a few seconds
  after the last change and at the latest five minutes after the first unsaved one, only when something changed (`PORTAL.workspace.watch`;
  a record kept or forgotten is a change too); the main file each time, a data set only when its hash changed; a minute after a save that
  failed, and again when the browser is back online. A status line under the row, never silent: "Saved to <drive>, 10:42", "Saving…",
  "Not saved: offline", "Sign in to <drive> again", "Not saved: <drive> could not be reached"; when it needs the person, a note at the
  foot of the page with its button (Sign in, Save now). Each visit asks once to sign in again (a click: the drive's window cannot open by
  itself). "Continue from my drive" (Settings, while the switch is off) signs in, finds the app's file in that drive, says where and when it
  was saved, and puts the work in place by Restore's own path (`PORTAL.workspace.write`), then keeps saving there. **Never overwritten
  silently**: on signing in and before each save the drive's copy is compared; when another device saved a newer copy than this browser
  last saw, it asks "Use the newer copy from <a phone>, saved 10:42?" (Use it: put in place as Restore; Keep this one: saved over it). A
  device is named by its kind (a phone, a tablet, a computer), never by a maker. What this browser keeps for it is `portal.drive-keep`
  (on or off, a random id of this device, the hashes last sent, the drive's time last seen, what waits), never a token and never part of
  the workspace's copy. It works at the app's own web address; inside the Claude artifact the row says so and is off. Nothing goes to
  Madav: the browser talks to the drive directly. The rules are values in `templates/drive.js` (`PORTAL.drive.keep`: `split`, `join`,
  `plan`, `due`, `newer`, `device`, `status`, `offer`, `at`); `tools/check-drive.mjs`, `tests/test_drive.py`, the walkthrough block
  "Keep my work in my drive" (a stand-in drive shared by two browsers). Not in it: two people at once, sharing managed by the app, the
  second drive. Decision 1700.
- **Keep my work saves a large data set (step DRV1, part 1 of `docs/briefs/DRV-build.md`; the owner, 20 December 2026, observation 434:
  "Nothing was updated in the drive folder")**: a file the app saves into its folder goes in one multipart request only up to a limit kept
  with the rules, 4 MB (`PORTAL.drive.keep.limit`; room under the drive's own 5 MB for the request's lines); a larger one (the example's
  data sets are 10.9 MB as sent) goes by the drive's resumable way: the metadata alone opens a session (`POST`, making it, with its name,
  folder, type and properties; `PATCH /files/<id>`, saving it again, with its properties) to `uploadType=resumable` with
  `X-Upload-Content-Type: application/json`, the session's address is read from the answer's `Location`, and the whole body is put there
  in one `PUT`, whose answer is the file's record. `PORTAL.drive.keep.way(bytes)` decides, asked with the body's bytes (`new Blob([body]).size`,
  never the string's length; a size unknown: resumable); every request goes through `kdReq` (its sign-in, full and gone words); no
  `Location` handed to the page is said as "could not be reached" (`drErr("net")`), never silent. `tools/check-drive.mjs` holds the limit
  (at, under, over); the walk block "Keep my work in my drive" checks the real seam with `fetch` stood in (a 1 KB part one multipart
  request, a 6 MB part a resumable session then one `PUT`, saved again by `PATCH` then `PUT`, no `Location` said). Decision 5200.
- **Dashboards follow the person by themselves (step DRV2, part 2 of `docs/briefs/DRV-build.md`; the owner, 20 December 2026, observation
  434: "I'm expecting the dashboard to be available on the phone"; chosen, 21 December 2026: "The shared store", "The data travels too",
  "Deleted on both"; and for a cleared browser "Add to requirement")**: a dashboard made on one device is on every other device signed in
  to the same account at the app's own address, with nothing to press; a browser that holds nothing (cleared) gets its saved dashboards
  back by itself. One kind of the person's object, `dashboards` (`objects/rules.js` `KINDS`, one line of `MINE` in `templates/shell/mine.js`),
  through the store's one seam, changes only, two devices' forms joined entry by entry (the later `at` stays). The kind is an index, an
  entry a dashboard (its title, its shelf state and since when, its description's file and its figures' file; `gone` once deleted for good);
  a dashboard's description (`PORTAL.workspace.piece`, put in place by `give`) and its figures (its record, a data set of 200,000 rows and
  more) are the person's files in the host's file store, packed and in parts (`?file=`, 8 MB a part, 64 parts; the sizes said by
  `?mine=stamps`), sent only when changed, read back whole and checked before anything is kept; a file too large is not sent, said, and
  never cut. Moved to Recently deleted on one device, it is in Recently deleted on both, the same day; deleted for good, gone on both and
  out of the store. The example is never sent: each device keeps its own given copy. Without the file store nothing of this runs, said once.
  `tools/check-store.mjs`, `tools/check-workspace.mjs`, the walk block "DRV2: dashboards follow the person by themselves". Decision 5210.

## Collect while reading, and the basket (step OL-SD, observation 286, chosen idea 2)
- **Collect** is a row of a chart tile's three dots (`PORTAL.chead.dots`, `collect`): the tile as it lands anywhere
  (`PORTAL.sendto.land`) goes into the basket, or out of it again ("Collected: take it out").
- **The basket** is values (`PORTAL.collect`, `templates/collect.js`: pieces in the order collected, each once, forty at most, and
  whether it is emptied once used), kept under `portal.basket`; its pill at the bottom right (`shell/basket.js`) counts the pieces and
  the dashboards they come from and follows the reader; its menu makes a new dashboard or a new presentation of the pieces, adds
  them to the dashboard or the slide that shows, keeps or empties. Never for a viewer, in a file, while presenting or editing. Its
  row of the core table: `collect` (a Dashboard and a Slides switch).
- **The New menu**: New dashboard, New presentation, Create with Madav, Your data sources.
- **Add to this dashboard lands on the tab shown (observation 362, 20 December 2026, BX6)**: the Norvelo session: "The basket's 'Add to
  this dashboard' puts the pieces on a tab 'Main' it makes, not on the tab shown." The dashboard's engine says the tab it shows
  (`LIVE.eng[view].tabShown()`, `widgets/reading.js`: `TABS.show` of its tabs, "" for Main) and `bkAddHere` (`shell/basket.js`) gives
  every piece that tab before it waits in the dashboard's inbox; no tab is made. Checked by the walk block "BX4/BX5" (BX6's check).

## The presentation as read is kept in memory (plan step PF3, first part)
- **Nothing is read back to compare (plan step PF3; the deep review's D4: "the presentation as read is kept in memory with a version number, so nothing is read back to compare", its causes 4 and 5; decisions 4100 and 4101)**: every asking for a slide's canvas (`cvRead`, `templates/shell/slides.js`) used to read the whole of `portal.canvas` from the browser's storage to see whether it had changed: three times a save, and fifty-eight times a change with a controller that stands on several slides of a presentation of thirty. Now `cvSeen` says the text under that name is the text last read or written here, and `cvRead` answers from memory. Whatever writes, removes or clears the name in this page goes through the browser's own `setItem`, `removeItem` and `clear`, where the seam is laid once (`cvSeam`), and another tab's write is told by the browser's `storage` event: each says it is no longer seen, and the next asking reads it once. Where the seam cannot be laid every asking reads, as before. A place that writes the canvases sets `cvSeen = cvSeam` beside `cvRaw`; nothing assigns `localStorage["portal.canvas"]` directly. The workspace's own listener (`templates/workspace.js`) no longer reads the canvases back before each write to see whether they changed: it remembers the text last written under that name through its seam (`BIG`, `last`), forgotten when it is removed, cleared or written by another tab. Held by the block "A slide's change touches one thing" (no reading during a change, its save and Undo; another writer's text read at the next asking) and the budgets (`readKB`).
- **PF3's second part is built by step PF3b** (the save at an idle moment by PF2b): the section below.

## A slide saved on its own in the browser's database, pictures by key (plan step PF3b)
- **The presentation's home is the browser's database `portal-canvas`** (plan step PF3b, decisions 4570 to 4578; the brief
  `docs/briefs/PF3b.md`, the build document `docs/briefs/PF3b-build.md`; the owner's observation 276: "make this application work super
  fast ... No compromise on data quality"): the store `slides` holds each slide's text under its id, its pictures replaced by their keys
  (a sign and the key), the store `pics` each picture once under its key, its content (two hashes and its length: the same picture on
  forty slides is kept once). A save (`cvPut`, `cvKeep`, `cvSave` in `templates/shell/slides.js`) writes only the slides whose text
  changed, the pictures not yet kept, and deletes the slides gone; pictures no slide names go at the start (`cvSweep`). Measured on forty
  slides with a picture of 30 KB each (`tools/perf/save.js`, budget `save.one`): 2,416 KB written a change before, 1 KB after; the keep
  11.7 ms before, 0.3 ms after (the database's commit 1.5 ms).
- **The page holds the whole presentation in memory**, pictures inside, as it was read: every reader of `cvRead` (the shell, the editing
  screen, presenting, the workspace's document, the backup, the shared store, the downloaded file) stays as it was. The database answers
  once, before the first page is drawn (`cvReady`, waited for by `begin` and `slidesIn` in `shell/shared.js`): nothing draws empty first.
  It answers late (six seconds): the page draws, and when it answers what it holds is laid in and the page drawn again.
- **A writer of the canvases calls `cvPut()` (throws) or `cvKeep()` (true or false)**, never `localStorage.setItem("portal.canvas", …)`
  itself.
- **The marker `portal.canvas-db`** (a name of `LOCAL`) says the database holds the presentation; written after every save the database
  committed (its time and the page's id), so another tab hears it (`storage`) and reads the slides that differ (`cvSync`). Clearing the
  browser's storage clears it, and a database left behind is not believed: it is emptied.
- **The journal `portal.canvas-new`** (`LOCAL`): what a save hands the database is written first in the small store (only what changed)
  and removed once the database committed; a page closed or reloaded in between finds it at the start and lays it over.
- **`portal.canvas` stays the door for a whole presentation**: whatever writes one under that name (Restore, the walk's seeds, a page made
  before, a tab not yet moved) is taken as the presentation, carried into the database, the name removed once it is there; removing the
  name or clearing the store empties the presentation; reading the name gives the presentation as the page holds it, one text, its
  pictures inside, as before. Only the page's own writes (`cvSelf`) are none of these. So the walk keeps its seeds and reads.
- **The carry-over at the start**: no marker, or a whole presentation under the name: read from the name at once (as before, nothing
  waits), carried into the database once it opened, the journal laid over. **No database** (a private window that refuses one, an embedded
  frame without one, an error opening it): the whole presentation under its name, as before; the marker is never written. The database
  holds it and cannot be read: a change is shown and not kept, said once (`off`).
- **The workspace lists a name held elsewhere** (`PORTAL.workspace.hold(name, fn)`): the backup and the drive's keep list `portal.canvas`
  from the page's memory; a save in the database calls the workspace's `touch`, so the head's date and the drive's keep follow a change.
- **Checks**: `tools/check-cvstore.js` (carried, the same values, one slide written, a reload at once, a backup lists it and one made
  before restores, another tab, clearing, no database) and `tools/perf/save.js`, both run by `tests/test_budgets.py`.

## The home drawn again only when something it shows changed; its beat only while it shows (plan steps PF8 and PF7)
- **A return to the home draws nothing again when nothing it shows changed (plan step PF8; the deep review's P10: "Every return to the home reads and draws it again", 1.5 MB of JSON parsed and a long task of 90 to 200 ms on a laptop, 550 to 580 ms on a phone; decision 4352)**: since the home was drawn, every name of this browser's storage that is written or removed is told before the write by the shell's one seam (`PORTAL.shell.stored(fn)`, `templates/shell/slides.js`, the same `setItem`, `removeItem`, `clear` and `storage` seam as `cvSeen`), and the home keeps the text that name held before. Shown again (`show()`, never a drawing the home asks for itself), it compares each of those texts with what the name holds now (the documents opened lately only by their order and their day, which is all the home shows of them), and the day, the face, the language, a resize of the window, the Admin Control switches (`portal:core`) and the page's data blocks (a change of one is heard by a `MutationObserver`); all the same, the drawing that stands is the home: its figures count up again and its turning tiles start over as a drawing did (`again`), the page goes to its top, the side panel stands as before. Anything different, or no seam (a downloaded file), and it is drawn as before. A section's page or a presentation's page drawn by the same view is always drawn.
- **The home's beat runs only while the home shows (plan step PF7; the deep review's P12; decision 4348)**: the one-second beat that turns the tiles' figures is started as the home is drawn or shown (`beatOn`) and stops itself on any other page; before, it fired every second on every page for as long as the app was open. The turning and counting themselves are the owner's (observations 129, 130, 138) and stay: on the home at rest they are the only frames the page asks for. Asked whether the home should be still at rest, the owner chose (19 December 2026, decision 4356): "Keep the home's turning tiles as they are".

## What is kept of one's own sources (step DM3, section 17.2)

- **The plan row (section 17.2, DM3): "Old pasted sources cleaned (the 50 per browser), a rule for what is kept"**; the brief: "a source
  that any page, tile, slide or dashboard still uses is never removed; an unused one older than a set time goes to a list of older sources
  the person can open, bring back or remove themselves; nothing is deleted without the person's own click (a removal cannot be taken
  back). Today's cap of 50 never drops a used source."
- **One rule, written once**: `PORTAL.workspace.keeps` (`templates/workspace.js`; pure, the clock handed in): `opts` (the company's
  `keep` cleaned: `days` 0 or 7 to 3650, `which` "typed" or "all"; 90 and "typed" when left out; `engine/company.py` `keep` is the same
  rule), `typed`, `last` (the latest of `when`, `seen`, `back`), `older`, `due(list, used, now, o)`, `aside`, `back`, `seen` (once a
  day), `split` (in use and older), `room(list, cap)` (only sources in use count). The shell (`shell/documents.js`: `pgUsed`, `pgSweep`,
  `pgSeen`, `pgRoom`, `pgFull`) and the person's object (`shell/mine.js`: a source set aside is carried with `aside`) ask it; no second rule.
- **Used** means anything that still names the source: a dashboard drawn from it or linked to it, or any value kept under a name of the
  portal's own that names its address (`page-<id>`), its own dashboard's tiles and the names kept for this device, the trail, the ideas,
  icons and labels left out; a store that cannot be read is thought used. Wide on purpose: a source wrongly thought used is only kept.
- **Set aside** as the app opens (after the pages are read), said once; the entry stays in `portal.pages` (its `aside`), its record and
  dashboard untouched and opened at its address; **Your data sources** lists it under **Older sources** (its line: last used), with Open,
  Bring back (its `back` now: it waits a whole span again; refused while the 50 in use are full) and Remove (two clicks, `pgRemove`).
- **The cap counts sources in use**: `pgList` is no longer cut at 50 (it cut whatever stood past the fiftieth, used or not); every place
  that asked `pgList().length >= PG_MAX` asks `pgFull()`.
- **Admin Control**: the row `older` (group Keep and tidy), on both surfaces; off on either, nothing is set aside and every source stands
  among Your figures (nothing made is lost).
- **A backup** carries the times as they stand (they are values of the part `pages`); `tools/check-workspace.mjs` holds the rule, the
  walkthrough block "Older sources (step DM3" the window.

## The home on a phone (step PHN4, 19 December 2026; the owner's observation 356)
- **The compact band** (the owner circled the front page's band on a phone's screenshot; chosen "Compact band": "about half its height
  on a phone, the logo and the name on one line, the picture smaller at the right, its pencil in the band's corner; a computer's
  unchanged"): at 640 and narrower `band()` (`templates/views/home.js`) draws the band in its row (`header.brand.front`) even when it is
  arranged (`phoneBand`), from the band's own logo, name and picture as `PORTAL.filelook.band` answers them; `styles/portal.css` lays it
  as one row (the logo 24 high, the name at 16, the picture 44 high, the pencil `.hero-pen` in the corner with its room kept). This
  replaces "scaled on a phone" (N10) and "at a phone width the band keeps its arrangement, smaller" (U15c) on a phone alone: the band's
  objects and its stage stay as kept, drawn on a computer and while the band is arranged (its pencil), nothing of them is lost; the band
  picks its row when it is drawn (a phone held upright, 640 or narrower). The row of the documents: New shows its plus alone, so the
  search keeps room for its words. The walkthrough blocks N10 and U15c read the phone's band as its row (each names step PHN4).

## The home's row on a phone (observation 358, 19 December 2026)
- The owner: "On the main page, the icons are not consistent"; "In the phone, make the search line a search icon, and when clicked,
  open a search tab for the user to enter. Keep it in the same row as the rest. That way, you will get enough space." At 640 and
  narrower the row is a search key (`#docs-qb`), the three kinds as three even icons (their words kept for a screen reader, the chosen
  one tinted, not filled) and + (the row's one filled key), each 44 high. The search key opens the field across the row with its ×
  (`#docs-qx`): × or Escape closes it and clears what was typed; a search typed before opens with the field. A computer's row is
  unchanged.

## A Delete on every tile while arranging the home (step CS1, observation 399)
- **The owner (19 December 2026)**: "When in the change mode on the home screen, add a delete Icon on every tile. The user should be able
  to delete." Chosen: "To Recently deleted, Undo". While the home is arranged, each tile's tools (`frTools`, `views/home.js`) hold a
  Delete (the bin, "Delete" on hover, "Delete: <name>" to a screen reader) between its sizes and its pin, on every tile (`docDelCan`: a
  presentation or a slide of one's own, a dashboard of one's own). A dashboard of one's own (`page-<id>`) is a kind
  of the shelf of its own (`shKind` "dashboard", `shell/archive.js`): put away, its line leaves the list of pages with the dashboards
  drawn from it, its folder and its tile's icon go into the shelved document, its figures stay where the page store keeps them
  (`page:<id>`) and its tiles under its address; put back, they return and its figures are read again; past seven days or "Delete now",
  the page store's one removal (`pgRemove`) removes it for good; so its three dots gain Archive and Delete too. "Remove" in Your data
  sources stays as it was. A press does exactly what the three dots' Delete does, one delete
  (`docDel`: the shelf's `remove`, seven days in Recently deleted, "Moved to Recently deleted · Undo" on the home's line), no pop-up; the
  home stays arranged and the tile leaves it; Undo on the line brings it back.


## The example added beside what is kept (step NV1, decision 4911)
- **The owner (20 December 2026)**: "This is only for testing temporarily. This won't be given to users, so there's no such switch
  needed. Make it default available on the app. User should be able to click on the three dots and delete dashboards or
  presentations."; for a browser that already holds work, "Yes, added once beside it".
- **`PORTAL.workspace.add(doc)`** (`templates/workspace.js`): the document is taken apart and cleaned exactly as `write`'s (`apart`,
  `clean`), then added beside what is kept and nothing is replaced: under each name kept in the browser, a list takes the things it lacks
  (by their `id`, else by their value), an object takes the names it lacks and, two levels deep, joins its objects (so a presentation's
  slides join the canvas, a dashboard's arrangement joins the arrangements), and a value already kept stays; a record (a data set, a
  theme's files) is kept only where none stands under its name. The document's default design theme becomes an ordinary theme of the
  list beside the ones kept (its values as the entry's `co`, its files under `theme:<id>`), never the default, so nothing the user wears
  changes; its sections' places join the workspace's.
- **The shell's part `example.js`**: once per browser (not in a file, for a viewer, from a disk) it fetches `example/brenvo.json.gz` beside
  the page; a document of the workspace's kind is added (`add`), `portal.example` is written (carried by a backup), the activity says
  so, the page opens again. Where no such file stands (another company's build, the walk's browsers) nothing happens. Each piece is then
  the user's: deleted with its three dots (Recently deleted, seven days, Undo), it stays deleted.

## The example in every browser, every version (observation 436, decision 5180)
- **The owner (20 and 21 December 2026)**: "Brenvo used case is like [the first company's] data, appears for all users wherever they
  access their browser from. Can you get that fixed?"; on deleting, "Allow complete delete if user doesn't want it"; how far a delete
  reaches, "This browser, for good". This replaces "once per browser" above.
- **Its version beside it**: the build writes `site/example/brenvo.v` (the first sixteen characters of the file's SHA-256); each time the
  app opens `example.js` asks it (no-cache). Where none stands (an older host) the version is "1" and the example is given once, as before.
- **`portal.example` remembers piece by piece** (carried by a backup): `{ v, fp: { "<page|deck|slide>-<id>": { m, ids, names, recs } },
  gone: [keys] }`; `m` is the piece's mark as it was given ("?" until the next opening reads it, "" when the piece is the person's).
  The example is fetched again only when its version is new or a piece it gave is missing (once a visit for the same missing pieces).
- **`PORTAL.workspace.pieces(doc)`, `mark(piece[, doc])`, `give(doc, { skip, fresh })`** (`templates/workspace.js`): a piece is a
  dashboard (`page-<id>`) or a presentation (`deck-<id>` with its slides; a slide in no presentation `slide-<id>`); what belongs to it, in
  any name, is a thing of a list whose id is one of its ids or a name that is one or ends in one (`-<id>`, `:<id>`), at the top or one
  level down; its mark is those parts in the names the example holds them in, read in a steady order, with its records' names and dates
  (a dashboard's `seen` left out). **In the browser the mark reads every name (step FX3, decision 5381)**: a change kept
  under a name the example does not hold (a tile's name or icon, a saved filter, a column's look, a comment) is the person's change too,
  so a newer example keeps that piece; before, it was replaced and the change lost. `give` leaves out the pieces of `skip`, takes out what the browser keeps of the pieces
  of `fresh` (their parts and records) and adds the rest as `add` does.
- **Piece by piece**: a piece missing (never had, lost, had before this rule) is given; a piece as it was given (opened, never changed)
  is replaced by the newer one; a piece the person changed is kept as they made it and the newer version of that piece is not given;
  a piece of an earlier example that differs from the current one is the person's; a piece the example no longer holds is forgotten.
- **Deleted, gone here for good**: moved to Recently deleted (`archive.js` `shMove`), or removed for good by a source's Remove
  (`pgRemove`) or a presentation's Remove (`dkRemove`), a piece is remembered as gone and never given back, by a reload or a newer
  example; other browsers keep it. Put back from Recently deleted (`shBack`), it is no longer remembered as gone. A piece found in
  Recently deleted when the app opens is remembered as gone too.

## The home's row and a folder (observations 405 to 407, CS1)
(The row's order since step HO1: the kinds and the search at the left, New last at the right; "The home's row, one height a kind, and View" below.)
- **The owner (20 December 2026)**: "Inside a folder, I have, again, a new presentation and a new dashboard. This is duplication. Remove it. Creation of new is always on the right side (New button)"; "remove that text called "Your Documents." Just show the folder name and the tiles inside"; "On the main page, move the highlighted section to the left before the search bar, and remove that text: "Your documents." Sequence will be the following: New Rail, Search". Inside a folder no "New presentation here" or "New dashboard here" (deleted from the codebase; New makes it in the folder shown); its path starts at the folder's own name; the bar's Back steps up out of a folder first (`PORTAL.shell.upFirst`, asked by the shell's Back in `shell/views.js`), then leaves the home; on a computer and a tablet the home's row reads New, the kinds' rail, the search from the left, the page's tools (observation 401) and what is put away at the right (CSS `order` above 640 px; a phone's row keeps its own); no "Your documents" heading.

## The band arranged on a tablet (observation 447, 21 December 2026)
The owner, from an iPad (IMG_0587): the text "Studio by Madav.ai" chosen in the band being arranged, its frame much taller than its line
of words and its tools (Duplicate, Delete) half hidden at the band's top edge; the side panel "The band" covering the band's right part
(its picture). Chosen: **"Fix both"**.
- **A text's frame fits its words** (decision 5150): while the band is arranged each text's frame is as tall as its lines, never taller,
  down to the band's foot at most (`heroFit`, `templates/views/home.js`, run once the band stands in the page); its kept height follows,
  and that alone never marks the band changed (Done stays as it was). Typing grows and shrinks the frame (`grow`, both ways), so a
  smaller size, a lighter weight or words taken out leave no empty frame below the words.
- **An object's tools stay on the screen** (decision 5151): a text's, a picture's, an icon's or a line's tools stand above it only where
  the band has room for them there (the key's height and a gap of 8, in the stage's own pixels), else under it (`heroToolsAt`, the class
  `hero-tdn`, `templates/styles/portal.css`); the logo's and the picture place's tools the same by their own offsets; a drag lays them
  again as it moves.
- **On a tablet the band's panel rises from below, as on a phone** (decision 5152): on a touch screen from 641 to 1366
  (`PORTAL.phoneNav`'s tablet) the one side panel "The band" (`#hero-pane`, `PORTAL.sidePane` through `PORTAL.shell.dock`) stands at the
  foot, at the tablet's sheet width (540 at most, in the middle, as the bar's sheet, observation 367), above the tab bar, 46 % of the
  screen high, no divider; the page makes room under it (`html[data-band] .body`, `templates/shell.css`). Chosen over the band narrowing
  beside it because observation 367 carries the phone's way about the app to a tablet (the bar's sheet and a page's Filters already rise
  from below there), because the band at the page's top then keeps its whole width, so its objects stay a finger's size, and because a
  panel at the foot can never stand over the band. A computer, and a phone, unchanged; "Your front page" unchanged.
- **Checks**: the walkthrough block "Observation 447" (a tablet at 1024 by 1366 and 1366 by 1024, a phone at 390, a computer at 1440),
  and the blocks "The band: its own pencil…" and "The band as a small canvas of one's own objects".

## The band one colour to its edge on every screen (observation 453, 21 December 2026)
The owner, from an iPad (IMG_0598), the band's right end ringed: "on the hero section, why is there a separate color on the iPad hero
section, which is not there on phone?" **Measured** (1024 by 1366, 1366 by 1024, 820 by 1180, by touch): the band's ground is one colour
(`--brand-deep`, or its own colour with no glow, `.own`), and the stage of an arranged band is scaled to the band's whole width, so neither
leaves a strip; the lighter patch is the band's glow, `.brand.front::after`, a circle 440 wide of the brand colour standing 60 past the
band's right end. A phone's compact band (about 360 wide) is lit by it almost evenly; a tablet's band is two to four times wider, so the
glow stands as a lighter patch around and past its picture to the band's edge. First taken off a tablet only (decision 5251); then the
owner (21 December 2026): "Remove on computer too". **The rule** (decision 5280): the band has no glow on any screen, a computer, a tablet
or a phone: one colour (or its own colour or gradient) to its edge, at rest and while arranged. The glow and its variants are deleted from
`templates/styles/portal.css`. On a phone it showed no strip, but it tinted the title and the ground unevenly; without it the title is
white and the band matches the other screens. Checks: the walk block "Observation 453".

## The band's panel on a tablet, a pop-up in the middle (observation 454, 21 December 2026)
The owner, from an iPad (IMG_0597): the home scrolled down, the band being arranged, its panel "The band" in the middle of the screen over
the documents' tiles and the band out of sight above. First chosen "Band stays in view"; then, with observation 455 ("The pop-up screen
has to be in the center of the screen, and when the user is working on that, only that screen changes, not the background"), **"Centred,
page still"**, and from the owner's capture session: **with a live preview inside the panel**, since the centred panel may cover the band.
- **The panel is a pop-up in the middle** (decision 5252): on a touch screen from 641 to 1366 (`PORTAL.tabletNav`) the band's panel
  (`#hero-pane`) is the card of `PORTAL.popMid` (`templates/shell/head.js`, observation 455's one rule): in the middle of what the screen
  shows between the bar and the tab bar (the visual viewport, so above a keyboard), 540 wide at most, scrolling itself when longer;
  the page behind holds still while it stands (no scroll, no bounce, no shift as it is typed in) and stands where it was when Done shuts
  it. It replaces observation 447's panel from below on a tablet (decision 5152's place; its other two parts stand).
- **A live preview of the band at its top** (decision 5252): under the panel's head the band itself, small, as wide as the panel
  (`heroPrev` in `templates/views/home.js`: a copy of the band as it stands, its stage scaled to the panel, in a root of its own with the
  home's stylesheet; no handle, tool, id or typing in it, nothing in it acts), drawn again once a frame after any change of the band
  (a size typed, a word typed on the band, an object moved, a colour).
- A phone (its sheet from below) and a computer (the panel beside the band) unchanged. Checks: the walk block "Observation 454" and
  observation 447's block (a tablet's panel in the middle).

## A line of the activity removed by its cross (step FX2, 21 December 2026; decision 5282)
The test company's fault 15, on which the owner said "Check, fix if still there": the app wrote a company's name into every new browser's
activity, carried into the backup, and a person had no way to clear a line of their activity.
- **No company named**: since step NV1 the app brings no sample's design theme, so a new browser's activity says only "The example added:
  ..."; where a build does bring one, its line is "Design theme given with the sample content", without the name (`thSample`).
- **A cross on each line of Settings > Activity > Recent** (`trailDrop`, `templates/shell/shared.js`; `settings.js`): it removes that line
  from this browser, and so from later backups; the next older line comes up, the panel stays open and the focus stays on the crosses.
- **Only where the activity is this browser's own**: where it is shared by everyone who signs in, the store keeps its lines and would send
  them back, so no cross stands there; the store's rule is unchanged.
- A browser opened before step NV1 still holds its old line, and its backups carry it, until its cross is pressed. Checks: the walk block "FX2".

## Animate on every block's row (observation 460, 21 December 2026; decision 5370)
The owner: "We had the capability to animate numbers and tiles. I don't see that when I add a block. What happened to that functionality?
Was it removed?" Chosen: "Always shown".
- While the home is arranged every block's row has the switch Animate, the default "As it showed" too: a document's preview counts its figure
  up by `runTo` and stands still when it is off; slides of a presentation turn by it. One switch, one rule: `PORTAL.homeplan.look` (`counts`,
  `turns`) and `anim`, kept with the block as `anim: 0`.
- Where nothing would move (a chart, a preview with no figure, one slide) the switch stands greyed (`.fb-anoff`) and says what to choose, on
  hover and on a press; it changes nothing.
- "+ Add a block" shows the row Animate from its opening, greyed with "Tick a figure, or two charts to turn." until something ticked moves
  (`canAn` in `fbPick`), then it works at once. The row is never searched (`choice` of a chooser's group). Adding to a turning block does
  not show it: that block has its own switch.
- Checks: the walk block "Observation 460", `tools/check-homeplan.mjs`.

## The home's band on the slide engine (observation 458, 21 December 2026; decisions 5400 to 5416)
The owner: "When a user enters text on the right panel, the user should be able to decide if the user wants to add a border or not. The
right panel should give all capabilities of text. It should use the same engine that is used by slides, and dashboards. I don't want a
separate right sidebar for each capability." Chosen: "Band on the slide engine" and "Like slides".
- The band's texts, pictures, icons and lines are the canvas's own things. Its record says `v: 2`:
  `{ v, w0, h, off, colour, g, roles, objs }`, `objs` in inches at 96 pixels to the inch (`PORTAL.filelook.PX`), cleaned by the canvas's
  own rule of a slide's thing (`heroThings` in `templates/shell/themes.js`); `roles` names by id the logo, the name and the picture's
  place. It is kept through the same store under the same name (`PORTAL.shell.hero`, `hero`); `keyOf` and `follow` are not touched.
- The band's pencil (on hover, on a tap, and the top pencil's band pencil) opens the slide's editing screen with the band alone on its
  stage: `PORTAL.editor.open({ mode: "hero", hero })` (`heroStart` in `templates/views/home.js`). The home is not under it. The rules of
  that screen for the band stand in `docs/reference/editor.md` (its ground keeps the band's own five gradient presets, decision 5420).
- It replaces the band's own panel, card, insert bar, tools, menu, keys, typing and guides (step N10, plan steps U14 and U15c, observation
  447's `heroFit` and `heroToolsAt`), which are deleted from the codebase with their styles and words, and the bar's Undo, Save and Cancel
  for the band. `PORTAL.filelook.kit` keeps `read`, `clean`, `box` and `share` for the carry-over alone; `PORTAL.filelook.place` and the
  kit's editing are deleted.
- A band kept before is carried over once by the pure rule `PORTAL.filelook.carry(rec, given, at)`: each text its words, size, weight,
  alignment and colour in the house's title face, each picture its file, each icon its icon and colour, each line its direction, width and
  colour, places and sizes from shares to inches, the ground, the height and the switch as they were. A band arranged before is carried as
  the app reads the record (`heroIn`) and written once; a band never arranged stays the row it was until its pencil is used, then it is
  measured as it stands (`heroMeasure`) and kept on the first change.
- The logo and the mark the house gives are logo boxes that name the band's files by place (`lg: 0` the company's logo, `lg: 1` the house's
  picture or mark), never copied; a file of the band's own in a box is read by the band's own rule (`PORTAL.shell.hero.pic`), and taken
  away the box holds what the house gives it again.
- The home draws a band of things with the canvas's own renderer on a stage scaled to the band's width (`band()`), a phone its compact row
  from the roles (step PHN4, unchanged); `PORTAL.filelook.band` stays the one rule of what a band shows and reads both forms.
- On a tablet the screen's right panel is observation 454's pop-up in the middle with the band drawn small at its top, and a press outside
  is Done (observation 457); on a computer and a phone the panel stands as it does for a slide, and a press elsewhere shuts nothing (it
  replaces 457's shut at a press elsewhere there).
- Checks: `tools/check-filelook.mjs` (the carry-over of every older form, a file's values), the walk block "Observation 458", and the
  band's older blocks written against the editing screen (the shared `BAND` helper of `tools/check-served.js`).

## The band in the theme (step DT2 of `docs/briefs/DT.md`, observation 430, 22 December 2026; decisions 5310 to 5319)
The owner: "The theme each one wears" (which hero shows) and "Keep it, edits save to the theme" (the band's pencil). The whole rule stands in
`docs/reference/themes.md` ("Each design theme holds its own band"); what is the workspace's and the home's:
- **The home shows the default theme's band.** It is kept where the band always was (`PORTAL.shell.hero`, the record `hero`), so `IN.keep`,
  `IN.forget`, `keyOf`, `follow` and step FX3's wait at the start are as they were: the first page is still never drawn before the band is
  read, and a band kept before this step is the default theme's band, unchanged. Another theme's band waits among its files (`hero` of
  `theme:<id>`); making it the default swaps the two (the home hears `portal.hero` and reads the band, its logo and what it wears again).
- **The band's pencil edits the band of the theme the page wears and saves into that theme**: `heroStart` (`templates/views/home.js`) hands
  the shell's one opener what is the home's alone (the places measured for a band never arranged, `took`, `back`); the record's mark `own`
  goes with every keep and with the switch Band of Your front page.
- **What the band wears** stands in the front page's block as `wear` (`deep`, `brand`, `face`), written by the shell while the default
  theme's band follows Basics; the home draws a band with no ground of its own on it (`heroLook`, `heroHouse`), reads its given by the one
  rule `PORTAL.filelook.given`, and a downloaded file carries the block, so its band is the same.
- **A browser's backup carries the themes' bands**: the default's as the record `hero` (a data set of the document, as before), every other
  theme's inside that theme's files (`files["theme:<id>"].hero`), and the name `portal.bands` (the first load's mark, under `more`); Restore
  puts them back as the document holds them, each read by the band's own rule (`heroClean`) when it is used.
- **A document added beside what is kept** (`PORTAL.workspace.add`, the example): its default theme becomes an ordinary theme, and the band
  in force in the document goes with that theme, among its files; it never takes the place of the band this browser shows (decision 5318).
- Checks: `tools/check-workspace.mjs` (a backup's bands; `add`), the walk block "DT2: the band in the theme".

## The band's picture (step TH-D, 22 December 2026; observation 471; decision 5495)
- The band's record gains `pic` ({ `src`, `fit`: fill, fit, stretch or tile, `a`: its transparency 0 to 95, `w`, `h` }): a picture kept inside the record (a PNG, JPEG, WebP, GIF or SVG as an address of at most 700,000 letters), cleaned by `heroClean` (`templates/shell/themes.js`); it stands in the gradient's place (`g` is not kept beside it) over the band's `colour`. It is kept through the same store under the same name, and carried by `PORTAL.filelook.carry`.
- One rule says the band's ground wherever it is drawn: `PORTAL.filelook.ground(rec, under)` gives ONE stylesheet value: the picture over the band's own colour (else `under`, the colour it stands on: the theme's dark shade it wears, the house's), filling the band as it says, its transparency a veil of that colour. `PORTAL.filelook.cols(rec, under)` says the colours its words are read against (`ink`). The front page (`heroBg`, `heroCols`), Settings' small drawing (`bandMini`), the editing screen's stage and the file's band (`band`, `bandHtml`) all ask them; none draws a picture of its own.
- A picture taken on a band with no colour of its own writes the colour it stood on, so every drawer agrees on what shows through.

## The band's two fonts (step TH-B, 22 December 2026; observation 464 (a); decisions 5529 to 5534)
- The band's record gains `fonts` ({ `heading`, `body` }, each a font's name by the one rule of `PORTAL.brand.basics`; kept only where
  the section Hero's rows set one), cleaned by `heroClean`; the front page's block says in `wear` the Reading font of the theme the
  band follows (`read`, beside `deep`, `brand` and `face`). `PORTAL.filelook.given` answers them as `heading` and `body`,
  `PORTAL.filelook.fonts(rec, given)` the two the band wears, `faced(rec, given)` its things for the renderer. A backup carries the
  record whole, so its fonts travel with it. The full rule: `docs/reference/themes.md`.

## One way to rename (step EN4, 23 December 2026; observation 459)
- Rename… in the three dots of a presentation, a dashboard of one's own and a folder types the name on the tile or the card itself, said
  with its Undo. The full rule: `docs/reference/everywhere.md`.

## A dashboard's own figures on the home (step FX13, 23 December 2026; observation 461: "Never remove a capability already built"; decisions 5755 and 5756)
- **What was wrong**: the figures "Add a block" offers were the built-in pages' alone, so in the app people open, which
  has none of those pages, a big figure, a row of figures and turning figures could not be made at all.
- **What is offered**: a dashboard's tiles of one figure (a big figure, a gauge, a figure with its course, a bullet), in the order they stand (its
  tabs, a free canvas from the top), by their names, a tile borrowed from another dashboard too; a dashboard with no file of its own is in the list
  where it shows such a tile. With no such tile the dashboard's measures' totals, and the group says so (5756).
- **One reading, the engine's**: `ones()` (which) and `one({ std | kpi })` (one of them now) of a page's engine (`widgets/reading.js`, `solos`,
  `soloNow`). The figure is what its tile writes: the one tile drawer run dry, stopped where the figure is
  known (`ONEV` in `widgets/kpi.js`); its calculation, its own filters, the page's filters and controllers, its way of writing. Never a sum of the
  home's own, never a board drawn (step SP2: the rows are made ready).
- **What a block keeps**: where the figure stands, as a chart block does: `{ from, std: the tile's id | kpi: a description, name }`, cleaned by
  `PORTAL.homeplan.spin.fig` (`fig` on the block itself, `row` and `tfig` in `f`, each with its own `from`). So its data source knows it is in use
  (`PORTAL.sources.elsewhere`), and the figure and its name follow the tile. A block kept with a built-in page's figure (`src` and `key`, until step CL8) is read calmly.
- **Calm where it cannot be read** (`fbOne`, `fbLate` in `views/home.js`): rows being read say "Reading the figures…" and that block alone is
  drawn once they are in; nothing under the filters is a dash with words; a tile deleted says "“Sales” is no longer on “Shop”.", a dashboard
  gone "Its source, “…”, is no longer here.".
- Checks: the block "FX13: what only the built-in pages could", four older blocks on the walk's own dashboard, `tools/check-homeplan.mjs`.

## "Saved filters" on the home's tile of a dashboard (step FX15, decision 5778)
- **A dashboard whose starred view keeps filters says so** beside "Yours" (`PORTAL.saved.get`, its own key since FX14); two marks stand on a line under the name, which is never cut for them. The tile's own total and its three bars are of the whole file, so its hover says "This dashboard opens with the filters you saved on it", never that these figures follow them.

## The home's row, one height a kind, and View (step HO1, 23 December 2026; observations 483, 484 and 487; decisions 5815 to 5824)
- **The owner**: "Recently Deleted: just show it as a tile, as an icon with hover"; "There is already a left button option to add new on the left. It's a
  duplication. Remove that option"; "Move this "+ New" to the right side as the rightmost tile next to icons"; "It has to be consistent"; "In any screen, be it on
  all, on dashboards, presentation, or data source, the tile size has to be consistent"; "give the user more options to see it as: a list view; a small tiles view; a
  big tiles view, which is current". Chosen: "One per kind", "One choice for all", "Only in Big tiles", "The home's four lists".
- **The row (decisions 5815, 5816)**: from the left the kinds' rail and the search; at the right one group, `.docs-acts`: the page's tools of the top bar (the place
  `.docs-dn` handed to `PORTAL.shell.barDown`), the icon View (`#docs-view`), Recently deleted (`#docs-shelf`, an icon of the same size whose name on hover says
  "Recently deleted", "Archived" or "Archived and deleted"; no number, the window it opens shows what is in it) and New (`#docs-new`) last. Everything in it is the
  control's height, on one line, and the row ends where the tiles end, also when nothing is put away (an empty place stood there before). It replaces
  observation 407's order. While arranging, "Always here" stands before the group. A phone and a tablet with New on the top bar keep it there (observation 368).
- **No second New data source (decision 5817)**: the button in the heading of Your figures is gone; New's line does it. `#docs-bring` stays in the empty list, the one
  thing there to start with. A heading with no tile under it is not drawn any more: it stood only to hold the button.
- **One height a kind (decisions 5818, 5819)**: no tile had a height of its own, so a row of the grid was as tall as its fullest tile. In Big tiles a dashboard's and
  a presentation's tile is 352 pixels high, what a presentation with its first slide needs, and a data source's 174: its line, and under it its health and what it
  follows on one line. With Density Compact each is 8 lower, as its margins are. Every size of the reader's (S, M, L, Wide) keeps its width and has the one height. A name,
  the line under a figure, a data source's lines, the folder and the day each stand on one line, end in "…" where they are too long, and say themselves whole on
  hover; a screen reader reads them whole always. In a tile narrower than its foot needs the kind is its drawing alone, named on hover. A tile whose blocks the
  reader chose (`fb-own`) keeps the height and its blocks move inside it where they are more than it holds: nothing chosen is lost. While the front page is
  arranged a tile is as high as its tools and blocks need, because there they are worked on.
- **View (decisions 5820 to 5824)**: List, Small tiles or Big tiles (as built), kept as `view` of `portal.front` ("list" or "small"; none is Big tiles), cleaned by the
  front page's one cleaner `frClean`, so Back up, Restore and the store carry it, and another open tab reads it again at once (the browser's
  `storage` event: until then a second tab kept what it had read and wrote it back with its next change). It is set by one function, `frView`: from the row's icon,
  which opens the app's one menu with the three, and from the row View of the panel's card Layout. It stands under All, Dashboards, Presentations and Data
  sources alike and nowhere else; a viewer sees what was chosen. (A downloaded
  file has no front page since step SF1, so neither `front` nor `docicons` stands in one and the home reads neither from it.)
  - **List**: the house's card as a row (`.cd-row`), 48 high: the icon, the name, the kind, when, in columns down the list; a data source says its line (its file, its rows,
    when it was loaded) where a document says when. On a phone 60 high, the name over its kind and when.
  - **Small tiles**: the icon and the name, 48 high, at least 220 wide and as many to a row as fit; two to a row on a phone, 60 high, the name on up to two lines. The icon is the kind's; where the reader chose another
    one for the document, the kind's own drawing stands small after the name. A screen reader hears the kind.
  - Nothing in them moves, and no figure, bar or slide is worked out for them (`slimTile` never asks `fbBody`), so many documents show at once.
  - They are drawn inside the one `docTile` with the same link, heading and three dots, so opening, the three dots, naming in place, filing by a drag, a file dropped, the
    order (by the grip, by Alt and an arrow), Pin, Delete and the eye are the same code. In a list the tools stand on the line, in small tiles over it.
  - Sizes, Density and a tile's blocks show with Big tiles alone and are kept while another view is chosen. The pinned row and Recently opened are drawn in the view chosen, the folders line up with it.
- **The kinds in one order (decision 5824; the owner, observation 520: "reorder the sequence in both rail and the list. First comes Data sources, then comes Dashboards, then
  comes Presentations")**: one list, `PORTAL.homeplan.KINDS` (`templates/homeplan.js`), decides it for every place of the home that lists the kinds: the row reads All, Data
  sources, Dashboards, Presentations; New's menu New data source, New dashboard, New presentation, then Create with Madav, as it is no kind; the tab bar of a phone and a
  tablet Home, Data sources, Dashboards, Slides, Settings. It replaces the order of observations 365 and 405 and of steps DA3b1 and DA3d1. The New screen's own rail stays as the owner ordered it there.
- **A home with no document in it is no dead end (`startHere`)**: every document deleted, or none made yet, it showed a line for whoever builds the app and no New. The row stands as always and one calm
  place says how to start; where the reader has data sources, the button "Data sources" leads to them from Dashboards and Presentations; under All they stand there themselves (point F222), with no such place over them. In every view, in three languages.
- **Checked by** the walk's block "HO1" on the test page and the app's own.

## What a dashboard's tile says on the home (step FX29, 24 December 2026; decisions 5910 to 5912)
- **The large figure is what its dashboard shows first**: `PORTAL.homeplan.lead(items, can)` over the tiles of the view it opens with, tab by tab (`tilesOf` in
  `templates/views/home.js`; with none kept, the tiles its page would make, `PORTAL.shell.pages.opens`): the first that shows a figure added up or counted. An average, a tile of
  another dashboard, words, a slicer and a timeline are passed over, a figure divided or compared gives way to a plain one; none: the rows counted ("1,473 rows from …").
  Never a column no tile of it reads.
- **Its bars name something a person knows**: `PORTAL.inserts.first(dims, rows)`: the first grouping of more than one value that is not `late` (a value of its own on more than half
  of the rows, the one rule a dashboard made by itself asks too) and has at most 60. None: the last twelve months as small columns; no month: the figure alone.
- **No row is read for it**: every figure's total and bars stand in the summary kept beside the source's head (`PORTAL.sources.brief`: `docs/reference/data.md`). One kept before
  is not read (`briefOf` null): the tile says its rows counted, no bars, until its source is next read.
- List and Small tiles work out nothing, as before. Checked by the walk's block "FX29", `tools/check-homeplan.mjs`, `tools/check-sources.mjs`.

## Folders on every list of the home, each list its own (step HO2, 24 December 2026; observation 496; decisions 5950 to 5954)
- **The owner**: "Folder option is required in all pages: in dashboards, in presentation, and in data source. It is available in the main page. Make sure it is
  available in all pages. Perform this as a quick bug fix."; and "Only shows data source-related folders in data soruce page. The presentation page shows only
  presentation-related folders. Same for dashboards." It replaces the rule of step DA3b1 that a data source is filed in no folder.
- **One rule says which folders a list shows** (decision 5950): `PORTAL.homeplan.folders(list, docs, kind)` (`templates/homeplan.js`, pure) gives the folders of a list
  and what each holds there. One shows when it holds a thing of that list; when a folder inside it shows; or when nothing is in it yet and it was made under that list.
  All shows every folder, a data source's too since point F222 (decision 6020, observation 522; `folders(list, docs, kind, src)`: `src` says that the data sources
  stand under All; in a downloaded file they do not, and an empty folder of data sources is left out there). A folder opened under All shows every kind it holds, and a
  data source made while it is open stands in it. A folder of before with
  presentations and dashboards in it shows under both, each time with its own things and their count ("1 dashboard", "3 presentations"; under All "4 documents"). The
  cards, the three dots' list of folders and Move into all read it. A folder open under one list that another list does not have leads to that list's top.
- **A folder keeps the list it was made under** (decision 5951): `k` on its line of `sections.own`, "data", "dashboard" or "presentation", cleaned by `sound`; made
  under All it has none, as one of before has none. The workspace document carries it as it carries the colour (Back up, Restore, the copy in the person's drive).
  The shared store holds no folder, so its cleaner has nothing to learn.
- **Data sources has folders by the home's one folder code** (decision 5952): New folder, a tile dragged onto a card with Undo, the folders in a tile's three dots (the
  home's own rows, under what `PORTAL.sources.menu` gives), open with its path and Back, a folder inside, rename, colour, delete with Undo ("what was in it is in Data
  sources"), in Big tiles, Small tiles and List. A source is filed by its tile's key, `data-<id>` (`PLACED`; none of the portal's own since step BU1); the dashboards drawn
  from it stay where they are. The sources are still no documents: no pin, no order of the reader's.
- **What is made while a folder of data sources is open** (decision 5953): a data source stands in it, by whichever way it was made: the home remembers the folder and
  the sources there were (`DV.src`, this visit's) and files what is new when it is drawn next. A dashboard or a presentation made there stands in no folder, so a
  folder of sources stays one. A source removed for good leaves its folder in what is kept (`sections.unfile`, asked by `pgRemove` and `tbRemove`); one whose dashboard is
  only put away to Recently deleted comes back into it.
- **The path shows as the folder opens** (decision 5954): it was drawn but hidden until the home was drawn again. It is one line at every width, a long name ending in
  "…" with its whole on hover, the folders above giving way before the open one; up to 1100 wide it stands on a line of its own above the row, where it had been broken
  word by word into a narrow column.
- **Checked by** `tools/check-workspace.mjs`, part 4c, and the walk's block "HO2" on the test page and the app's own.
