# EN6, the build record: one window for the whole app (observation 459, rows 6 and 19 of the audit EN1)

Section 17, part 11. Branch `claude/s17-EN6`, 23 December 2026, decisions 5625 to 5634 (`docs/adr/5625-one-window-made-in-one-place.md`). The
rule in full: `docs/reference/ui.md`, "The one window"; in short `.claude/rules/ui.md`. The mock the owner agreed to:
https://claude.ai/artifact/XYhWsusVsZLnzzsHZ9D85p.

## What a person sees
- **Every window over the page is the same window**: its title and a line under it, a × at the corner, full screen beside the × on the large
  ones, its buttons at the foot's right with the main one last, the page behind only dimmed. The charts' blur and green tint are gone, and the
  slight blur behind the Colours window and the icons with them.
- **A window with nothing to confirm has no foot**: the messages, Admin Control, Design themes, Archived and recently deleted, What needs
  attention, Bring in, Save as…, Changes made to…, the lines behind a figure, About this data. Its × says what its Close or Cancel said.
- **On a phone a chart's window rises from the foot** with the grabber, the swipe and the way back, as the others already did.
- **"Figures of your own" and "Edit the figures" are one window** round the one grid; each keeps its title, its words and what it does.
- **What stays**: each window's size, what it holds, its buttons' words and what they do, its keys; observation 457's closing (a press outside
  keeps where it kept; Escape is Cancel); the Colours window's backdrop as Cancel; a chart's window drawn larger by its corner.

## For EN7 and EN8: how a window is handed its body and its buttons
```js
var w = PORTAL.win.open({
  root: sr,                                   // a view's own root; left out: over the page
  cls: "my-size", title: "A new chart", line: "What you choose shows at once on the chart.",
  body: [node, node],                         // one part that scrolls between the head and the foot; [] to fill it later (w.body)
  said: msg, foot: [cancelButton, okButton],  // the place's own buttons; the main one has the class pz-go and is always last
  full: { key: "kpi", id: "wg-big", changed: function (on, w) {} },
  esc: cancel, out: keepOrCancel, closed: gone });   // the × and Escape; a press outside; told once it is gone
w.body.appendChild(rows); w.buttons([back, next]); w.line("Step 2"); w.close();
```
A window drawn again as its choices change (a chart's options: `views/lib/widgets/options.js`, `draw`) empties `w.body`, fills it and gives
`w.buttons` its buttons; the head stays. The panel's rows (`PORTAL.panel.build(host, …)`) go into `w.body` as into any host (Web address does so).

## Every window, and what it keeps
| Window | Where it is asked | Its foot (main last) | Beside the × |
|---|---|---|---|
| Every gallery to choose from (Add a chart, Shapes, Steps, Controllers, Living blocks, Bring in a table, Upload a slide file, A story from a dashboard, Add to a tile) | `chooser.js` | what is said, Cancel, its own button | full screen |
| Bring in | `bringin.js` | none (its Cancel is the ×) | |
| Download, Download this presentation; Presentation | `present/deck.js` | what is said, Close, Download…; Close, Reset order, Start from this page, Start presenting | select all, none, full screen (new) |
| A page's own Download | `present/deck.js` | what is said, Close, Download | |
| The start window and Templates | `shell/templates.js` | the count and what was removed, Close, Create | full screen; the way back at its left |
| New data source, Make a dashboard | `shell/documents.js` | which of the fifty, Cancel, (Columns and filters,) its button | the two steps, full screen |
| Match the columns | `shell/documents.js` | Cancel, Read the file | full screen |
| A source's own: Copy, Column kinds, A column of your own, Join, Rename a column | `shell/documents.js` `pgWin` | Cancel, its button | |
| Reading the file | `shell/documents.js` | Cancel (stops it) | |
| The shell's small windows, `card()`: Replace or Add, a large file, sheets of a workbook, Restore, Continue from a drive, Save as a template, a layout, Put it in a presentation, A new presentation, Rename (a tile's or a section's texts; a name alone is typed in place since step EN4), Make it beautiful, Turn its figures into a dashboard, Delete it now? | `shell/*.js` | their buttons, the main one last | |
| Messages (could not be used, no room for another…) | `card()` | none | |
| Admin Control, Design themes, Archived and recently deleted, What needs attention, Bring in a presentation, Changes made to…, Save as… | `card()` | none | full screen on the first four |
| Web address | `shell/settings.js` | As the build has it, Cancel, Save | full screen |
| Everything on this dashboard, Arrange Home Page, a presentation's slides (also in a downloaded dashboard) | `eyelist.js` | Undo, Done | full screen (the app) |
| From a description | `assist.js` | what is said, Cancel, Draw | full screen |
| Put it on a website | `anywhere.js` | Open it alone, Copy the code | |
| The Help of a downloaded copy | `shell/archive.js` | none | full screen |
| The icons | `icons.js` (top layer) | the tip, Cancel, Add or Save | full screen |
| Colours | `shell/head.js` (top layer, apart from the closing rule) | the default at the left, Cancel, Use it | |
| Dive in | `dive.js` | none; its trail and Up a level inside | |
| A new chart (a source to choose), A new chart, Add a KPI, Change a KPI | `widgets/model.js`, `widgets/options.js` | what is said, Cancel, its button | full screen on the last three |
| Figures of your own, Edit the figures | `PORTAL.figuresWin` (`widgets/model.js`), asked by `editor/drawing.js`, `widgets/window.js` | what is said, Cancel, Use these figures or Save the figures | full screen |
| About this data, The lines behind a figure | `widgets/reading.js` | none | full screen |

**No window, so not made by it**: the editing screen, the Help and a theme's Preview (each the whole screen), a phone's sheet, the panels at the
side (Actions and decisions, Review, Ask Madav), the small cards from a button (EN3's), a downloaded file's own viewer (observation 271).

## Calls made, for the owner to confirm
1. **Windows whose one button was Close have no foot now** (the decision's "nothing to confirm"), Bring in and Save as… too, whose one button was
   Cancel beside choices that act at once. Download keeps its Close beside the main button, as the mock shows it.
2. **A short line was added where a window had none**: Archived and recently deleted, the eye lists, Save as…, Save as a template, Put it in a
   presentation, A new presentation, Rename, a chart's options, the icons, the Colours window without a name, a copy's Help.
3. **Full screen is offered on the lists Download and Presentation too**, as the mock draws it on Download.
4. **The × of "Reading the file" puts it away and the reading goes on**, as a press outside already did; Cancel alone stops it.
5. **On a phone the line under the title takes the window's whole width**, under the title and its keys.
6. **In the light face every window stands on white (the panel's ground)**, as the charts' windows did and as the mock draws it; Download, Admin Control
   and the page's other windows stood on the page's cream before.

## Where the code is
`templates/win.js` (`open`, `shut`, with `full` and `from` as before); the look: the blocks "the one window" and "the one window on a phone and a
tablet", the same in `templates/shell.css` and `templates/styles/portal.css`; `PORTAL.away.last()` (`away.js`); `PORTAL.phoneSheet.look` and
`PORTAL.popMid` for a window in a view's root (`shell/head.js`); `win.js` in a file's playing slice (`engine/build/slice.py`). Gone: every
other veil, head, foot, `winFull`, `.wg-win`, `.wg-top`, `.wg-foot`, `.cw-ib`, `.hp-top`, `.sx-box` and their listeners.

## The data build's files: the lines changed
- `templates/bringin.js`: `open` alone (its veil, card, head, foot, its listener for Escape and Tab, and the one on its veil gone; what it holds and
  does unchanged). `IC.x` gone with its ×.
- `templates/shell/documents.js`: `closeCards`, `unread`, `card`, `winFull` (gone); `reading` (`open`, `shut`); `rematch` and `matchWin`; the start and the
  foot of `brOpen` (its window, `shut`, the foot's buttons in `paint`); `pgWin` (one more argument, a class) and its two readers in `pgKinds` and
  `pgLink`; the `[Close]` of the messages taken out. Nothing of what a window holds or does.
- `templates/views/data.js`, `sources.js`, `grid.js`, `cells.js`, `datarules.js`, `formula.js`, `ingest.js`, `core.js`, `register.json`: untouched.
- **The table engine** (the data build's since 23 December 2026): no line of `canvas/tables.js`, `canvas/tabletools.js`, `editor/tables.js`,
  `editor/tabletools.js`, `editor/head.js`, `views/lib/widgets/tables.js`, `fcard.js` or `grid.js` is changed. The window round the typed figures changed in
  `editor/drawing.js` (`chTyped`), `widgets/window.js` (Edit the figures) and `widgets/model.js` (`PORTAL.figuresWin`, beside `gridWith`, which is as it was).

## The checks
- `python3 -m engine build` leaves the tree clean; `python3 tools/tokens.py --check` clean; `node --check tools/check-served.js`; the walk's headers: 490 before;
  after the last merge 503, main's 502 and this step's own.
- Node: `check-win` 16, `check-away` 48, `check-chooser` 11, `check-core` 73, `check-register` 47, `check-help` 64, `check-steps4` 22, `check-inserts` 22,
  `check-sources` 227, `check-grid` 54, `check-bringin` 26, `check-datarules` 16, `check-dive` 9, `check-assist` 49, `check-eyes` 14, `check-anywhere` 14,
  `check-headdraw` 10, `check-canvas` 297, `check-presets` 1236, `check-parts` 3, `check-split`, `check-start`: all pass, as do the others run beside them.
- **The walk's block "EN6: one window for the whole app"**: 25 checks at 1440, 1024 (touch) and 390, light and dark, on `.test/index.html` and on
  `site/index.html`; on main's built page every check of a window fails.
- **The touched blocks, each alone, on `.test/index.html`**: 248 blocks, 242 pass (4,121 checks); the six others fail the same on main (three named in the
  brief, three below). **Those of `tools/walk-app.json` on `site/index.html`**: 79 blocks, 77 pass (1,630 checks); the two others fail the same on main.
- **A neighbour's check brought to the step** (each names EN6 where the owner's decision changes it): the main button last (the Download window, a newer
  file's card, Join, Copy); a message with no foot ("No data source to join": its × in place of Close); the light window's ground (observation 456);
  the rest read the one window's own parts where they read an old window's.
- The whole unit suite: 678 tests, two failures, both known on main: `tests.test_budgets` (`dash.addBlock`, `cube0` and `sums` 18 over 16, nothing else)
  and `tests.test_split` (the race after the Help checks; `node tools/check-split.mjs` passes by itself, 12). Main merged once more after it (TE1a): the
  guards, the changed Node checks and the walk's blocks "EN6", "EN4" and of the tables run again on the merged page, all passing. And once more after DH2:
  eighteen blocks (EN6, DH1, DH2 and those of the data sources) run again on the merged page, all passing.
  And after EN9 (`PORTAL.said`): EN6 (25) and EN9 (41) on both pages, seven blocks both steps touch, the guards, `tests.test_said` and `tests.test_split`,
  all passing; the page before the first screen 6,528.6 KB (main's 6,528.5; the ceiling 6,530 as it was).
  And after EN2 (`PORTAL.menu`), TE1b, TE1a2 and DC1: EN6 (25), EN9 (41) and EN2 (38) on both pages, eighteen blocks where a menu, a window or a data source's
  page meet, the guards, `test_menu`, `test_said` and `test_split`, all passing. A menu opened in a window stands over it; Escape shuts the menu, then the window.
  And after DH3: EN6 on both pages, DH1, DH2 and DH3, `check-sources`, `check-bringin` and the guards, all passing.
- The blocks with their counts:
  The canvas renderer 10; A cover's animations 10; Design themes 11; The panel as cards 12; DT3: a design theme's Dashboards and Data 137; One
  colour picker 15; Cover and closing designed 17; uploading a chargeback export: read in the 18; the Organization pages always open as slides 33;
  Objects on a canvas 34; The panel's words fit 39; a link on a slide: the page it leads to opens 4; A design theme's Look and Main 51; A theme worn
  by the slides 7; the blocks of Operations KPIs: each one's 7; piece 9, a place for Madav.ai 17; A cover uploaded becomes editable 32; DT1: a
  design theme's rail of sections 71; filters apply to the whole page and to what 94; TH-A: no section's values reach another 60; DT4: a dashboard's
  downloaded file wears its 66; DT5: a design theme's sections come from the 72; TH-B: the theme chosen in Settings dresses 175; TH-F: a downloaded
  file without the logos 43; TH-E: animated logos 14; TH-D: one card Background and one order of 17; TH-G: a design theme's Preview shows the 77;
  TH-C: a theme's tiles, one order, and the way 89; The slide create screen 22; One icon picker 15; An Organization page in the editing screen 21;
  Tables on a slide 37; A table's look 15; A table's cells and the extras from a 14; The New slide window's layouts and a slide's 9; Deleting slides
  and presentations 16; One experience for every presentation 13; Themes without a cover or closing, and an 14; Everything of an uploaded slide is
  an 11; A presentation's own cover and closing 12; What R6b left of a file's things 6; A file's things are the canvas's own kinds 15; Connectors
  redesigned 13; Effects 8; Connectors that stay joined 21; Text options and word styles 7; Merge shapes 9; The list of everything, and your own
  icons 10; Edit points, freeform and scribble 9; The colour window as Madav's own 12; The chart gallery and chart icons Set 2 7; A chart on a
  slide: full options and its head 7; What R6c left of a file's things 5; The top bar and the New menu 14; Settings compact 10; What R8 left of
  Organization 17; Organization is a presentation 17; The Templates screen compact, and Bring a 8; Folders as a row of cards above the documents 14;
  The band: its own pencil, one Picture or icon 13; A front page tile's contents chosen as blocks 14; A presentation's own cover and closing take
  10; A new chart from any source 11; Logos, slide files and HTML on any slide 14; A table's filters 11; A spreadsheet's table brought in whole 17;
  A step's own colour, numbers or letters, and 13; Triggers on any object 11; Every way a slide is made writes a canvas 10; Charts on a slide stay
  live 10; Madav by default 9; A slide lives in one place 7; The Templates screen 10; Slide files as templates 8; The insert bar on a dashboard 15;
  AF-E2: the slide's keys, the one list and a 13; AF-G: the small twins, a tile's ideas, the 9; One panel and one formatting model on a 31; One tile
  and its controls, one chart window 14; The top bar the same on every page 10; Steps on a dashboard 14; The same tools on both 10; A dashboard may
  wear a design theme, the 8; Bring your figures at full width, then the 10; The app's web address and the foot in Settings 8; A dashboard
  downloaded as HTML looks and acts 11; The studio frame deleted 18; A source watches a folder 19; Choose from my drive 9; Keep my work in my drive
  24; The band pinned in files, its text box, a 11; Arrange Home Page, the folder cards compact 12; The band as a small canvas of one's own 9;
  Turning blocks of one's own, figures and 8; One click adds 14; The eye list everywhere, without the editing 7; Observation 445: a tablet's bar
  holds the 16; D5's two leftovers deleted from the code 20; The motion engine 16; The Help, the application's user manual 8; Recipes, "When … then
  …" 16; Scatter and bubble on a dashboard: every 3; The map, the budget and the what-if on a 10; Wrong figures on a dashboard 9; Downloads that
  break 9; Charts on slides 12; A budget file keeps its own columns as 8; A file's dashboard downloaded keeps its 10; A presentation's own sections
  13; Looks: the same things arranged more than 22; Living blocks: a gallery on the insert bar 23; The phrase box: a few words read by fixed 15;
  More living blocks: process and cycle, tree 20; Ideas offered without annoying: a marker on 32; Living blocks on dashboards, and every 20; The
  Shapes window and the full preset gallery 16; Finding a shape 10; The Steps and Controllers galleries 10; The design options of every living block
  23; Before and after the step, a step's own 10; More living blocks, wave 1: change and 10; Your data sources, a place to act on data 15; One row
  of controls everywhere, icons without 44; Under the pointer 137; Shapes with dials and looks 17; More living blocks, wave 2: races and rankings
  11; A step points at a part 12; Madav's own shapes, wave 1 11; DT1: a dashboard's and a presentation's head 8; The Help's left side as a chapter
  rail 8; A budget where more is better 6; The right panel tidied 10; Copy to and Show on for every tile 5; 40 tiles per tab 6; A Compare switch and
  a Stepper 8; More living blocks, wave 3: parts of a whole 11; Abilities across every living block 12; Shapes that follow a figure and infographics
  6; Madav's own shapes, wave 3: shapes with depth 10; The standard tiles of a dashboard made from a 11; Shapes that know a figure or their words
  13; One single logic for every tile 10; The core engine's one table and Settings > 26; One right-pane builder, every capability in 13; CS1: the
  Download window's kinds of file as 3; What the one pane's new values become outside 9; CS1: the logo and Back take you home 10; CS1: one field of
  the house for every place a 3; CS1: a Delete on every tile while arranging 10; Words and pictures as one 23; AF-E1: a chart's head a row of Admin
  Control 10; CS1: one rail of the house for every row of 4; CS1: Upload, Folder and Drive act at once 8; A full-screen button on every large window
  14; PT1: a dashboard's page tools as icons 7; AM1: Add a chart takes one or many 10; OL-2p: slide editing made fast 22; OL-SD: one kind of
  dashboard, one way to 15; One Bring in window for slides and dashboards 20; Admin Control kept inside its card 7; A tile's hover lights its border
  5; BG1: the owner's small bugs 9; OL-6: Rename by a double click is a switch of 7; OL-3c: page filters on a slide, and "Filter 15; SH4: the card
  Window on a dashboard's chart 6; AF-A: every switch asked where it is used, a 8; A dashboard's tile follows a controller by 15; AF-I: the Window
  card made once 8; SH9 and SH11: shapes that multiply and move 8; AF-F: Play this slide, Read it to me and the 11; More living blocks, waves 4 and
  5: time and 3; More living blocks, wave 6 and the fifth 4; L14: more living blocks, the second batch 4; L13 and L15: more living blocks, the
  orange 3; A dashboard presented fills the screen like a 8; FR-B: play through time, one handle of time 6; L16 and L17: more living blocks, stories
  and 3; FR-I: depth, weight and material 10; FR-N: the dashboard notices 7; FR-O: a lens you drag 6; L18, L19 and L20: the last living blocks 3;
  FR-J: art made from the figures, a living 11; FR-S F31: a tile that lives anywhere 7; LB-I: a living block for every chart form 3; A downloaded
  dashboard plays like the app 19; AL7b: one endless canvas in the presentation 4; AL7: one endless canvas 7; CS1: the owner's logo alone at the top
  12; BX4: the phone's Redo, Properties as a low 37; CS1: the home's and a presentation's tools in 9; One profile of a table 6; One grid, read mode
  11; Observation 444: on a tablet a presentation's 4; One grid, edit mode 7; The profile in Bring your figures 6; A data source's own page 19; The
  columns' acts on a data source's page 11; The Data Factory on the home 20; The file's acts on a data source's page 11; Edit the figures on a data
  source's page 13; The portal's own sources in the Data Factory 17; On a phone Back keeps the home's kind 17; A dashboard only reads 9; Download a
  data source 9; DA4j: Add a column and Join made plain 9; DA4g2: a sheet downloaded with its formulas 5; Link by header 18; The page of a source of
  the portal's own 23; Observation 443: a slide's pager on a 4; Observation 446: the home's wordmark deleted 6; The last data controls off the
  built-in pages 15; Observation 442: while presenting on a tablet 7; Observation 449: a slide's pager on a phone's 7; Observation 456: in the dark
  face a pop-up 40; New data source 24; Observation 457: a window and the band's 21; FX4: the band's own gradient presets, the 7; Observation 458:
  the home's band on the slide 10; No stop on a file's rows 5; Observation 460: Animate on every block's 10; Observation 455: every pop-up in the
  middle 59; New dashboard from your data 12; A data source kept in parts 16; DA3d3: a dashboard only from a data source 13; FX2: the wrong side of
  a budget is red, never 6; Observation 451: whatever a click or a tap 15; FX6: maps draw in the app 13; A source's rows read when opened 10; A
  column's card 16; No reload after a save 10; The small mends of volume 18; DA4h: a dashboard chart's figures are edited 9; DA4c1: a file's data
  source edited freely 18; DA5a: checks on a data source 17; DA4i: Copy a data source 21; DH1: a data source's head made plain 13; DA5b: a source's
  health on its tile and in 11; SP2: one draw a change 12; DA4e1: a file's table worked as a look 24; EN6: one window for the whole app 25; EN4: one
  way to rename 15; a downloaded HTML presentation 101

## Not done, and limits
- **"Join with another data source" keeps no line under its title**: the owner took it out in step DA4j ("nothing else").
- **Found on main, not of this step**: the walk's blocks "The bottom rail sized to what is on" (RL1b in the dark), "The file acts stand in the Data Factory
  alone" (it stops after eight checks), "the page's KPIs arranged by the reader" (it presses a pie's slice below the fold, which is not drawn since step
  SP1) and, on the app's page, "A design theme's Look and Main" (the place for content) fail on main's built page in the same way.
- Needs attention, Review and the story stand in the one window as they are; the owner takes them out later (observations 477 to 479).
