# One engine for each kind of object: the audit

Step EN1 of section 17 (part 9), for observation 459: "I don't want separate engines... I want one engine for similar objects that is
used across." Read-only: no code, style, check or page was changed. Decisions 5360 to 5363. Coordinator:
`session_01Axkzwa9QKeJzBVSHkBQuX4`. File and line are of `templates/` on main `1ed930a7`.

## 1. In plain words, for the owner

**You are right: there are still separate engines.** The unification joined slides and dashboards, and that work holds. It did not cover
the places around them: the home, Settings, Templates, the Data Factory's small menus, the show's own panels, and the small cards that
open on a tile.

I found **26 kinds of object that are built more than once**. Sorted by whether you would see it:

| Would you notice? | How many | Which |
|---|---|---|
| Yes | 9 | menus; small cards that open from a button; lists of values to tick; renaming; a chart's options; the band; the transitions gallery; choosing a design theme; the line that says what was just done |
| A little | 10 | saved views and Needs attention; windows; the band's ground; rows of choices in windows; cards to start from; dragging into another order; the list of pages in Present; pictures brought in; the card over a chart's mark; the small bars on a home tile |
| No, only the code has it twice | 5 | floating notices; "click again" before a delete; the window to type figures; a tile's chart ideas; two small helpers |
| Only in a build made for one company | 2 | the texts of the Organization pages; the built-in pages' own frame |

**What you would notice most, in one line each:**

- **Menus**: 25 pieces of code each build their own. They look alike since step HT7, but they do not behave alike: the arrow keys walk
  the list in Settings, and do nothing in a home tile's three dots or a chart's three dots.
- **Renaming**: a slide, a tab or a dashboard's title is renamed where it stands. On the home, "Rename…" on a presentation opens a window,
  on a folder it types in place, and a dashboard's three dots have no Rename at all.
- **A chart's options**: the window "A new chart" and the right panel show the same options, made by two different pieces of code, so
  they look like two different programs.
- **Ticking values**: a page's filter, a chart's own filter, a table column's filter and the filter in "A new chart" are four different
  lists. Some act at once, some wait for Apply.
- **The band**: everything about it is its own. You have already decided this one (observation 458).

**What is already one engine.** On slides and dashboards, by the audits of 18 December (not read again here): the drawing of charts,
tables, shapes and living blocks, and the steps. Across the app, checked here: the right panel's builder; the Colours window; the icon
picker; the font list; bringing a file in; Undo; the grid of rows; the divider; a phone's sheet; full screen and the way back of a
window. The rule that shuts what is open is one too, though a few menus and cards still stand outside it (rows 1 and 2).

**The plan in short**: nine steps, EN2 to EN10. Each can be built, checked and looked at alone, and each adds a line to the guard check so
that a second engine of that kind makes the checks fail from then on. Nothing you can do today goes away.

## 2. Every duplicate

"Engine" is the one that should hold it. "Covered": what an already planned step takes. Size is the work, risk is the chance of breaking
something that works today.

### You would notice

| # | Kind of object | The one engine | Places that have their own | What a user sees differ today | Size | Risk | Covered |
|---|---|---|---|---|---|---|---|
| 1 | Menus and dropdowns: a list of lines to click (25 builders) | New `PORTAL.menu`: builds the lines, places the box, the keys, hands it to `PORTAL.away` | Editor: `editor/steps.js:685`, `editor/insert.js:176`, `editor/figin.js:38`, `editor/phrase.js:78`. Shell: `shell/settings.js:248`, `:469`, `:529`, `shell/templates.js:300`, `:543`, `shell/bar.js:101`, `shell/basket.js:51`, `shell/documents.js:1057`, `shell/watched.js:226`, `shell/views.js:111`. Home: `views/home.js:947`, `:1776`, `:1816`, `:1872`. Others: `sorter.js:98`, `canvas/moving.js:668`, `views/lib/kpihost.js:636`, `views/lib/widgets/headdraw.js:29`, `:146`, `views/lib/widgets/kpi.js:1108`, `:1183` | The arrow keys walk some and not others (tried: yes in Settings and a chart's form list; no in a home tile's menu, a tile's three dots and "Add a filter"). Some open above the button when there is no room, others slide over it. Two do not use the one closing rule | Large | Medium | No. 457 changes windows only |
| 2 | Small cards that open from a button, with more than lines in them (15 builders) | `PORTAL.menu`, the same box with a body handed in | `views/lib/widgets/heads.js:175` (a note), `:451`, `:468` (change the chart), `:622`; `views/lib/slide.js:345`; `views/lib/widgets/kpi.js:1010` (new tab's name); `views/lib/widgets/lines.js:390` (a colour); `views/lib/widgets/model.js:357` (stickers); `present/see.js:13`, `present/follow.js:16`, `present/shapes.js:491`, `:527`, `present/show.js:367`; `bringin.js:262`; `views/lib/edit.js:68` | A note's card and the new tab's card stay open after a press elsewhere (tried). A colour's card shows two buttons where the right panel has one round swatch, and has a fault (part 6). In the show each card has its own shape and close | Medium | Medium | No |
| 4 | Lists of values to tick (5) | `PORTAL.kpiHost.pop` | The one: `views/lib/kpihost.js:350`. Own: `canvas/tabletools.js:792` (a table's column), `views/lib/widgets/headdraw.js:67` (a chart's own filter), `views/lib/widgets/options.js:396` ("A new chart"), `editor/drawing.js:575` (the right panel's Filters) | Page filter: a search, figures beside the values, acts at once. Table column: Select all, conditions, waits for Apply. Chart's own filter: columns first, no search. "A new chart": "Done, add another filter" | Medium | Medium | No |
| 5 | Renaming where it stands (8 of their own, one window) | `PORTAL.inplace` | `views/home.js:1197` (a home tile), `:1809` (a folder), `shell/themes.js:514` (a design theme), `editor/gestures.js:124` (a row of "Everything on this…"), `editor/steps.js:121` (a step), `present/show.js:162` (the show's list), `views/lib/widgets/heads.js:678` and `views/lib/slide.js:365` (a saved view). The window: `shell/decks.js:793` | Three ways to rename on the home alone (window, in place, not offered). An empty name is refused with words in one place, ignored in another, and gives the own name back in a third | Small | Low | DT2 redraws the themes' cards: use the engine there |
| 7 | A chart's options (2), and choosing its form (3) | The description `optsOf` drawn by `PORTAL.panel`; the form by the head's list | The one: `views/lib/widgets/options.js:116` with the right panel. Own: `views/lib/widgets/options.js:255` (the window "A new chart" and "Change a KPI", about 45 fields made one by one). Form: `views/lib/widgets/headdraw.js:29`, and `views/lib/widgets/heads.js:451`, `:468` | The same option is a dropdown in a grey fold in the window and an icon tile in the panel. A new option has to be added twice, or one of them lacks it | Large | High: every way to add a chart goes through it | No |
| 8 | The band's text, picture, icon and line | The canvas's things, typing and card table | `views/home.js:600` (`heroGrab`: typing, moving, sizing, keys), `:465` (its menu), `:799` (its panel), `filelook.js:142` to `:265` (its kit) | No fill, border, font, italic or effects on a band's text; a white frame while arranging | Large | High | **Yes, 458** |
| 11 | The gallery of transitions (2) | One gallery, the drawings and words of `PORTAL.shell.present.look` | `editor/ends.js:214` (the slide's panel), `present/shapes.js:491` (the show's panel, which draws its own pictures and rows) | The same transitions as a menu with four to a row while editing, and as a panel with other tiles while presenting | Small | Low | No |
| 12 | Choosing a design theme (3) | One list of themes in three sizes: a dropdown, a row, tiles | `shell/templates.js:300` (Templates, Settings), `shell/slides.js:151` (a presentation brought in, the assistant's), `editor/ends.js:387` (the right panel) | A dropdown with tiny drawings, a row of cards, or tiles, by where you stand | Medium | Low | **Partly: DT3 adds a dashboard's theme menu. It must use one of these, never a fourth** |
| 16 | The line that says what was just done, with its Undo (5) | `PORTAL.shell.say` | The one: `shell/bar.js:496` (it already hands to the editing screen's line, `editor/screen.js:183`). Own: `views/home.js:1721` and `:1935`, `sorter.js:89`, `views/lib/widgets/heads.js:567`, `views/lib/widgets/headdraw.js:25` | The words come at the top, over the tiles, under the tools or inside a tile. Undo stands beside them in some places only; they stay for 3, 4 or 8 seconds | Medium | Low | No |

### You would notice a little

| # | Kind of object | The one engine | Places that have their own | What a user sees differ today | Size | Risk | Covered |
|---|---|---|---|---|---|---|---|
| 3 | The panels Saved views and Needs attention | One maker, each place hands its views and its list | `views/lib/widgets/heads.js:666`, `:706` (a dashboard); `views/lib/slide.js:356`, `:389` (a slide); `shell/bar.js:101` (Needs attention on any other page) | The same look, written twice nearly line for line. A slide's Needs attention has one part, a dashboard's three, the bar's is a plain menu | Small | Low | No |
| 6 | Windows over the page (20 builders) | `PORTAL.win`, with an `open` that makes the window | `.pz-back` (14): `chooser.js:232`, `bringin.js:338`, `present/deck.js:311`, `:388`, `shell/templates.js:372`, `shell/documents.js:79`, `:154`, `:255`, `:563`, `:1169`, `shell/archive.js:394`, `anywhere.js:110`, `eyelist.js:25`, `assist.js:552`. The charts' own (6): `editor/drawing.js:513`, `views/lib/widgets/model.js:178`, `views/lib/widgets/window.js:377`, `views/lib/widgets/options.js:263`, `views/lib/widgets/reading.js:143`, `:176` | Two families of window: a chart's windows have their own head, foot and corner buttons. Until 457, only some shut on a press beside them | Medium | Medium | **Partly: 457 makes them all shut alike**, it does not make them one builder |
| 9 | A gradient's presets and card | The editing screen's fill rows | `editor/panel.js:473`, `:613`; copied in `views/home.js:686`, `:747` to `:786` for the band | Six presets on a slide, five on the band, the names nearly the same | Small | Low | **Yes, if 458 or DT2 uses the editor's rows** |
| 10 | Rows of choices inside a window: name left, control right (8 of their own) | `PORTAL.panel`'s rows | `chooser.js:286`, `views/lib/widgets/options.js:281` to `:297`, `shell/documents.js:627`, `:1175` to `:1179`, `present/shapes.js:529`, `:534`, `bringin.js:322`, `icons.js:324`, `shell/decks.js:796`, `views/leadership.js:276` | The show's options have a switch and rows of their own; labels stand above the field in some windows, to its left in others | Medium | Low | No |
| 13 | Cards to start from (2) | `PORTAL.chooser` | `shell/templates.js:499`, `:517` (the Templates screen's own cards) | Close in look, other sizes; a click on a template opens its page, a click on any other card chooses it | Medium | Medium | No |
| 14 | Dragging something to another place in a list (11) | New `PORTAL.reorder`, from the sorter's drag | `sorter.js:134`, `editor/screen.js:389` (slides), `:486` (sections), `editor/gestures.js:155`, `present/deck.js:250`, `present/show.js:177`, `views/lib/widgets/kpi.js:1143`, `views/lib/widgets/heads.js:497`, `views/home.js:1145` (tiles in order), `:1742` (into a folder), `eyelist.js:57` | The mark that shows where it lands is a line, a lit edge or the tiles moving, by the list. Some also move with Alt and an arrow | Medium | Medium | No |
| 15 | The list of pages shown (2) | One row maker, both ask it | `present/deck.js:232` (the Present window), `present/show.js:146` (the list while presenting) | Names can be changed in one and not in the other | Small | Low | No |
| 20 | A picture brought in: read, checked, made smaller (10) | New `PORTAL.pictures` | `editor/typing.js:332`, `editor/panel.js:716`, `editor/blocks.js:343`, `views/leadership.js:327`, `icons.js:272`, `shell/themes.js:220`, `:254`, `:591`, `shell/templates.js:970`, `deckin.js:20` | The largest file and the kinds taken differ by place (a moving picture on a slide and in the band, not as a ground), and the words that refuse one | Medium | Medium | No |
| 21 | The card over a chart's mark (3) | `PORTAL.kpiHost`'s, made one function | `views/lib/kpihost.js:97`, `views/lib/explore.js:238`, `views/home.js:75` | The home's has no card for a finger | Small | Low | No |
| 22 | The small bars on a home tile | The chart engine's small chart | `views/home.js:93`, `:115`, `:125` (a dashboard's three bars: `:904`) | The bars do not follow the dashboard's own look or theme | Small | Low | DT2 and DT3 come near it |

### Only the code has it twice

| # | Kind of object | The one engine | Places that have their own | Size | Risk |
|---|---|---|---|---|---|
| 17 | Floating notices (3) | One maker beside `PORTAL.shell.say` | `shell/watched.js:204`, `shell/drive.js:289`, `shell/settings.js:216` | Small | Low |
| 18 | "Click again" before a delete (7) | One small rule (`PORTAL.panel` has it: `panel.js:325`) | `views/sheet.js:47`, `views/home.js:969`, `shell/templates.js:713`, `:718`, `editor/ends.js:587`, `editor/screen.js:480` | Small | Low |
| 19 | The window to type figures (2) | One window round the one grid | `editor/drawing.js:507`, `views/lib/widgets/window.js:372` | Small | Low |
| 23 | A tile's chart ideas (the audit of 18 December, its finding F7) | `forThing` in `editor/ideas.js` | `views/lib/widgets/heads.js:238` | Medium | Medium |
| 26 | Two small helpers | One each | The arrow keys through a presentation's slides: `views/home.js:2299`, `views/lib/slide.js:647`. Opening the browser's database: `ingest.js:1610`, `shell/watched.js:15`, `shell/settings.js:206`, `shell/views.js:40` | Small | Low |

### Only in a build made for one company

The app has had no built-in page since step NV1, so nobody using the app itself meets these.

| # | Kind of object | The one engine | Places that have their own | Size | Risk |
|---|---|---|---|---|---|
| 24 | The texts of the Organization pages typed in place (2) | The canvas's typing, or left | `views/lib/edit.js:68` (19 pages use it), `views/leadership.js:62` | Large | High |
| 25 | The built-in pages' own frame: their table of lines, their filters' state | `PORTAL.kpiHost.page` | `views/lib/explore.js` (`:328` the table) | Large | High |

### The first pass of observation 459, item by item

1. **The band**: confirmed, and it goes further: it also has its own handles, keys, menu and gradient card (rows 8 and 9).
2. **A downloaded file's tiles**: not a fault, by the owner's word (observation 271, "Keep files apart").
3. **Menus**: confirmed, and larger: 25 builders where the first pass named about ten. Corrected: the closing rule of 451 does not
   reach all of them. A watched folder's menu and the lists of a chart's head each shut by a rule of their own.
4. **Naming in place**: confirmed, and larger: eight places of their own and a window, where the first pass named two.
5. **Right-panel rows**: corrected. There is one builder: the band, "Your front page" and Web and foot already use `PORTAL.panel`. What is
   built separately is the rows inside windows (row 10). Settings' own rows may stay.
6. **An Organization page's texts**: confirmed, two of them (row 24), and seen only in a company's own build.

## 3. The steps, in order

**458 and DT2 to DT5 go as planned.** Three things for their briefs, so that they do not add to this list:

- 458 or DT2 uses the editing screen's own gradient rows for the band's ground (row 9), and deletes the band's menu and keys too (row 8).
- DT2 renames a theme through `PORTAL.inplace` (row 5).
- DT3's theme menu of a dashboard is the dropdown that Templates and Settings already share (row 12).

| Step | What joins | Rows | What you will see after it | Effort |
|---|---|---|---|---|
| **EN2** One menu | `PORTAL.menu`; all 25 menus built by it | 1 | Every menu in the app opens, moves with the arrow keys and shuts the same way. No menu loses a line | high |
| **EN3** One small card | The cards from a button, the panels Saved views and Needs attention, the transitions gallery | 2, 3, 11 | A note, a new tab's name, a colour and the show's cards look and shut like each other. The transitions look the same while editing and presenting | high |
| **EN4** One way to rename | Every name through `PORTAL.inplace` | 5 | Renaming works the same on the home, in Design themes, in a list and in the show (question 3) | medium |
| **EN5** One list to tick | The four other lists use the page filter's | 4 | Filtering a chart, a table and a page is the same list with a search. A table column keeps its conditions | high |
| **EN6** One window | `PORTAL.win.open`; the 20 windows and the two for typing figures | 6, 19 | A chart's windows get the same head, foot and buttons as every other window | high |
| **EN7** A chart's options once | "A new chart" drawn from the right panel's description | 7, 23 | Adding a chart shows the same cards and icons as changing one (question 4) | xhigh |
| **EN8** Choices in windows | Rows of choices, choosing a theme, the Templates cards | 10, 12, 13 | The show's options, the data source windows and Templates use the panel's rows and one kind of card | high |
| **EN9** One line that says what was done | That line with its Undo, the floating notices, "click again" before a delete | 16, 17, 18 | What was just done is always said in one place, with its Undo beside it | medium |
| **EN10** One drag, and the rest | `PORTAL.reorder`, the list of pages in Present, pictures brought in, the card over a mark, a home tile's bars, the helpers | 14, 15, 20, 21, 22, 26 | The same mark shows where something lands in every list, and Alt with an arrow moves it everywhere. Pictures are taken by the same rule everywhere | medium |

Notes on the order:

- EN2 comes first: EN3 and EN5 stand on its box, its placing and its keys. EN4 can run beside it.
- EN3, EN5 and EN6 can run side by side after EN2. EN7 waits for EN5 and EN6. EN8, EN9 and EN10 stand alone.
- Rows 24 and 25 are in no step until the owner answers question 5.
- **Each step adds its own line to the guard** (`tests/test_core_engine.py`), so a second builder of that kind fails the checks. For EN2:
  a `.mn` box is made in one file only. That is what was missing: the guard compares slides with dashboards, and across the app it looks
  only at Undo and at bringing a file in.
- Each step is checked by its rule in Node, a unit test and the walkthrough blocks of the places it touches, as `check-step` says.

## 4. Questions for the owner

**1. When should this be built?**
- **After the design themes, before the cleanup (recommended).** For: no two workers change the home, Templates and the editing screen at
  the same time, and the cleanup then removes what is left over, once. Against: you see the one menu later.
- **Menus and renaming right after the band, the rest after the design themes.** For: what you notice most comes first. Against: DT2 and
  EN2 both change the home and the themes' screen, so one of them has to be merged by hand and checked again.
- **After section 17's full walk.** For: section 17 closes sooner. Against: the full walk has to be repeated on the most used controls,
  and until then new steps may copy the old menus.

**2. How far should it go?**
- **All nine steps (recommended).** For: it ends the matter, and the guard holds every kind from then on. Against: the last step shows you
  little.
- **Only what I would notice: EN2 to EN9.** For: one step shorter. Against: dragging and pictures stay as they are, and a later step is
  likely to copy them once more.
- **Only menus, renaming and a chart's options.** For: the shortest. Against: you would meet the other differences again.

**3. What should "Rename…" in a menu do?**
- **Type where the name stands, everywhere, and dashboards get it too (recommended).** For: one way, as a double click already does. A
  dashboard can then be renamed from the home. Against: a section of a company's build has three texts, so its window stays.
- **Always a small window.** For: room for a hint and for more than one text. Against: one more window for a single word, and it goes
  against observation 302 (double-click to rename in place).

**4. What should the window "A new chart" become?**
- **The same cards as the right panel, beside the live chart (recommended).** For: nothing is lost, and what you learn in one place holds
  in the other. Against: it is still a long window, though its cards fold.
- **A short window: where the figures come from, the chart, the measure and the grouping; everything else in the right panel once the
  chart stands.** For: quicker to add a chart. Against: a finer option takes a second step, after the chart is placed.

**5. What about the built-in pages (rows 24 and 25)?**
- **Leave them as they are, written into the guard as your choice (recommended).** For: nobody using the app meets them, and the work is
  large. You chose the same for the four operations blocks (observation 322). Against: a build made for one company keeps an older way
  of typing on those pages.
- **Bring them in as two more steps.** For: no exception is left but the downloaded file. Against: two large steps with high risk, for
  pages the app does not show.

## 5. Left out on purpose

| What | Why |
|---|---|
| The downloaded file's own drawing (`viewer.js`) | Observation 271, said again in 459: "Keep files apart" |
| The four operations blocks (`views/lib/chrkpi.js`, `views/lib/projectkpi.js`, `views/lib/incidentkpi.js`, `views/lib/support.js`), with their own dropdowns and tables | Observation 322 |
| Settings' own rows (`shell/settings.js:289`) | No object's panel: a list of settings in a menu. Its dropdowns are in row 1 |
| Logo and Sections on slides only | Observation 321 |
| The server's check of who is signed in, in both `functions/api/` files | One text on purpose, held equal by `tests/test_doors.py` |
| The server's own cleaning of slides (`functions/api/store.js`) | It must not trust the page, so it cleans by itself |
| Living blocks, the 3D figures and the presentation file's writer | Each draws something no other draws |
| Small helpers that make an element or an icon (about 60 and 40 copies) | A few lines each, no object of the app. Joining them changes every file and shows nobody anything. The cleanup could look at it |
| What each place keeps in the browser | Each keeps its own data under its own name, and `PORTAL.workspace` already knows every name |
| The Help's pictures of menus (`helpview.js`) | Drawings of the menus, not menus |

## 6. Found on the way: small faults

Not mended here (this step changes no code). By the owner's rule a bug fix does not wait for a step.

1. **A chart's colour card throws an error and stays open** (tried on main). Click a colour's dot in a chart's legend: the card opens, and
   a press elsewhere does not shut it. `views/lib/widgets/lines.js:403` names `from`, which does not exist there; it should be `anchor`.
   In the code since #627 (observation 451).
2. **A tile's note card and the new tab's name card stay open after a press elsewhere** (tried on main): `views/lib/widgets/heads.js:175`,
   `views/lib/widgets/kpi.js:1010`. Never handed to `PORTAL.away`. They belong with 457's rule.
3. **Escape does not shut a page filter's list or "Add a filter"** (tried on the test company's Chargeback page): the page draws itself
   again as the list opens, so the key is heard elsewhere. `views/lib/explore.js:305`, `views/lib/kpihost.js:644`.
4. **A watched folder's menu** (`shell/watched.js:226`) is outside the closing rule and does not hear Escape. Read in the code, not tried.
5. **No Rename in a dashboard's three dots on the home** (seen in the app with its example): question 3.
6. **The section names in the show's list of slides are not seen** (review session, 21 December 2026, measured in the example's presentation):
   each stands there with a height of 0, squeezed by the list (`.pz-dsec`, `templates/shell.css` line 404: `overflow:hidden` in a column that shrinks).
7. **A finger on a bar of a home tile shows the bar's card on its way to the document** (review session, tried at a phone's size): the tap opens the
   dashboard and the card stays up for a moment. `templates/views/home.js`, `tipOn`: it does not ask what kind of pointer it is. Goes with row 21.
8. **To look at**: a presentation presented from its three dots runs, while the show's list says "0 of 19 pages in this presentation" with every
   switch off (review session, the example's presentation). Seen, not traced.

## 7. How it was checked, and what was not

- Every row was read in the code at the lines given. The counts are of places that build the thing, not of places that use it.
- In a browser, on a computer's width: the home's, a tile's, a chart head's, the filters' and Settings' menus (arrow keys, Escape, a press
  elsewhere), the colour card, the note and the new tab's name, on the test company's build; the home's menus in the app with its example.
- Not tried: the rest of the behaviour in the tables (read only), phone and tablet widths, the show's panels, dark, and other languages.
- The walkthrough was not run: nothing in the app changed.

**Decisions.** 5360: a duplicate is a piece of code that builds, places or drives the same kind of object as another; a helper of a few lines
is not one. 5361: what an owner's word keeps apart is listed in part 5, never counted. 5362: every EN step brings its own line of the
guard. 5363: `PORTAL.menu` holds both menus and small cards, one box and one placing, since both open from a button and shut alike.

## 8. The owner's decisions, row by row

The review session of 21 December 2026 (branch `claude/s17-EN-review`), one row at a time: the owner asked for "a list" to "review and
brainstorm. Some of them may need to remain independent, so let's decide one by one." A row not listed here is not decided yet.

**Answered before this review** (part 4's questions 1 to 5, given in the capture session and passed on by the coordinator; observation 461):

| Row | Kind of object | The owner's decision |
|---|---|---|
| 5 | Renaming | One way: "Type in place" everywhere; a dashboard gets Rename on the home too |
| 7 | A chart's options | "Same cards as panel": the window "A new chart" shows the right panel's own cards |
| 8 | The band | "Band on the slide engine" (observation 458) |
| 24, 25 | The built-in pages' texts and frame | Neither joined nor kept: "Delete that old code. I don't want any such code. That should be part of the code cleanup. What stays in the application codebase is what will be used." Deleted in the cleanup, with everything of the organization features and the first company's example; skipped here |

When: "After design themes", before the cleanup. How far: "All nine steps", each row still reviewed with the owner here. A downloaded
file's own drawing stays apart ("Keep files apart", observation 271).

**Decided in this review**, one row at a time. How it is done since row 16, the owner (21 December 2026): "For all, I want you to
show me a mock first and then propose the options."

| Row | Kind of object | The owner's decision | What it means for the build |
|---|---|---|---|
| 1 | Menus and dropdowns | "Make menus one", after a mock asked for "just to make sure we are not complicating things" (https://claude.ai/artifact/G7wUupeBqP61194bJSDyQh) | All 25 use one menu. Its lines, words, icons and look stay; no new button or setting. Three habits become the same: the arrow keys walk the lines and go round; with no room below, it opens above its button and never covers it; a press elsewhere or Escape shuts it. The font list keeps its search and the phrase box its typing, inside the same frame. A chart's three dots on a phone still open the sheet from below |
| 2 | Small cards that open from a button | "Make cards one", after a mock (https://claude.ai/artifact/8atu6XBWxBnLLXX24G3xy8); the show's cards too | All about 15 use the menu's box (row 1), placing and closing rule. What each card holds stays. A press elsewhere shuts it and keeps what was typed (457, "Keep and close"; Undo takes it back): a typed note is kept, a typed tab's name adds the tab, nothing typed only shuts; Cancel and Escape drop it. A card stands by its own button inside the screen, as wide as what it holds; in the show above its own button, no longer in the middle of the bar. A legend's colour gets the right panel's one round swatch. The right panel and Ask Madav stay open as chosen in 451 |
| 4 | Lists of values to tick | "Make lists one", after a mock (https://claude.ai/artifact/SZVVJBXe5Vx8x8TFqXWyHv); offered and not taken: a table's column keeps Apply | The page filter's list is the model and does not change. All the others (a chart's funnel, a table's column, "A new chart", the right panel's Filters) get it: a search above 8 values, the figure beside each value, Clear and Done, acting at once. Nothing ticked shows everything, in a table's column too. A table's column keeps its sorting, Select all and conditions (a condition acts once its figures are typed); a chart's funnel keeps its way back to the columns. Filters already saved keep what they show |
| 11 | The gallery of transitions | "Make it one" | One gallery while editing and while presenting: the same pictures at one size, whole names (today the show cuts "Ferris wheel", "Conveyor" and "Fly through"), and the same first line to go back to the presentation's own transition. Direction, speed and "Apply to all slides" stay where each place has them, and a choice changes what it changes today. Seen on the way: the show's two buttons at the foot ("As the other slides", "Apply to all slides") do not wear the app's own font and shape: mended with it |
| 12 | Choosing a design theme | "The dropdown everywhere"; offered and not taken: one list in two sizes (dropdown and cards) | The dropdown of Settings and of starting a presentation (`thDrop`: a swatch, the name, "The default", "Manage themes…") stands in every place: a slide's and a dashboard's right panel under "Wears", and the windows that make slides from a file or with the assistant. The cards of the right panel (`themeTiles`) and the row of cards (`slThemeRow`) go. House stays first where a dashboard chooses; "No theme" stays only where plain slides are possible. **For DT3: a dashboard's theme menu is this dropdown** |
| 16 | The line that says what was just done | "Foot everywhere", after a mock (https://claude.ai/artifact/QVSYQY4aStaXn46dC4eYus); offered and not taken: the slide editor keeps its words in the top bar | The home's message is the model: at the foot in the middle, Undo beside it whenever what was done can be undone, 8 seconds. On a dashboard above "+ Add", while editing above the insert bar, on a phone above the tabs. The words stay; "Saved" stays in the editor's top bar; Undo and Redo in the bars and Ctrl+Z stay |
| 6 | Windows over the page | "Make windows one", after a mock (https://claude.ai/artifact/XYhWsusVsZLnzzsHZ9D85p); offered and not taken: leave the small questions as they are | "Add a chart" is the model. Every window: its title and a line under it, a × at the corner, full screen beside it on the large ones, its buttons at the foot's right with the main one last, the page behind only dimmed (the charts' own blur and green tint go). A window with nothing to confirm has no foot. Its size, what it holds, its buttons' words, 457's closing rule and a phone's sheet stay |
| 19 | The two windows to type figures | Joined with row 6, as said with the question | One window round the one grid ("Figures of your own" and "Edit the figures"); each keeps its title, words and what it does |
| 3 | The panels Needs attention and Saved views | "Make panels one", after a mock (https://claude.ai/artifact/VTULSKqavumv1jbZv8QTe5); offered and not taken: keep the home's list short | A dashboard's Needs attention is the model: a row has the name, its figure under it, and at the right "Show it" (on the home and other pages, its page). So the home's list shows each figure, on a phone too. What is counted, the three parts of a dashboard, the links at the foot and a newer file's row stay. Saved views looks as it does today, from one maker for a dashboard and a slide (a slide still has no star) |
| 10 | Rows of choices inside a window | "Make rows one", after a mock (https://claude.ai/artifact/Ed26iFYF4SJ5nT7eLUyvde); offered and not taken: the show's options keep their own | The right panel's rows (`PORTAL.panel`) in every window: the name at the left, every bar of choices one width on one line, the panel's switch. The show's options keep their explanations as a small line under the name. **To hold in the build, told the owner**: a switch is as easy to hit as today's larger one of the show, a press anywhere on its row flips it on a touch screen. Settings keeps its own list |
| 13 | Cards to start from | One card, as "Small tiles", after a mock drawn twice (https://claude.ai/artifact/KcntpGHmoCspLTN7zWDah1; the owner: "I want more compact tiles for this starting card"); offered and not taken: the picture beside the name, and a template that goes on opening its own page | The Templates screen's cards come from the app's one gallery (`PORTAL.chooser`), as small tiles: a small picture with the name under it. A tap chooses every card alike, a template too; the side shows what is in it (its first slide, its slides' names, or what the way to start does and its line, "19 slides"), and Create stays at the foot. A double click starts at once. A template's own page stays behind "See its slides", with Download and Remove; its three dots stay. Only the cards to start from are small: the galleries whose pictures play keep their larger cards. Seen on the way: today "Use this template" stands below all the slides of a long template, out of sight |
| 14 | Dragging something to another place in a list | "A line everywhere", after a mock (https://claude.ai/artifact/QEuUZMiKYe3pzBQtykfWFN); offered and not taken: things make way everywhere | One drag (`PORTAL.reorder`): a line between two things shows where it lands, above or below in a list, left or right among tiles; Alt and an arrow move it in every list. The home's tiles no longer make way, the list of everything no longer lights a whole row, a dashboard's tiles no longer light an edge. What can be dragged and onto what (a folder, a section, a tab) stays, several slides move together, the small up and down arrows stay, Undo takes it back |
| 15 | The list of pages to present | "Make it one", after a mock of four small rows (https://claude.ai/artifact/2jjD8g8Nac5HVxDQXDShFT) | One list in the window Present and in the show: the section names (today squeezed to nothing in the show, part 6 number 6) and the pencil for names in both; its rows by row 10, its drag by row 14 |
| 21 | The card over a chart's mark | "Just open it" (the same mock) | One card (`PORTAL.kpiHost`'s). On the home it shows for a mouse and the keys alone: a finger on a tile's bar opens the document at once, and no card flashes (part 6 number 7). A finger on a chart of a dashboard keeps its card |
| 22 | The small bars on a home tile | "Dashboard's colour" (the same mock) | The bars are the chart engine's small chart and wear the dashboard's own colour and theme; which bars show and their figures stay |
| 9 | A gradient's presets and card | **"Keep the band's own"** (the same mock); offered and not taken: the slides' own rows with "Fade out" | Kept apart by the owner's word: the band's ground keeps its own five presets (The house's, Light, Deep, Band, Sheen). The guard names it as the owner's choice. For 458 and DT2: do not replace them by the editor's six |
| 20 | A picture brought in | "Make it one", after a mock (https://claude.ai/artifact/LmdGrXywCUv4o1rvfGYwjF) | One rule (`PORTAL.pictures`) for every place: PNG, JPEG, WebP, GIF and SVG, up to 20 MB, made smaller by the app to what the place keeps; one set of words when a file is refused. A moving picture moves in the band as today and elsewhere stands still as its first picture. A drawing keeps its cleaning. An emblem stays an SVG alone (it must move and stay sharp) |
| 18 | "Click again" before a delete | "Make it one" (the same mock) | The words stand on the button itself, in red, and it is a plain button again after 4 seconds; a button that is only an icon grows for that moment. So a template's Remove no longer stays ready to delete. What deletes with a window ("Delete it now?") or at once with Undo stays so |
| 17 | Notices at the corner | "Join all three" (17, 23, 26; nothing to see) | One maker; the notices stay at the corner until they are answered, apart from row 16's message at the foot |
| 23 | A tile's chart ideas | "Join all three" | `forThing` works the ideas out for a tile too; the same ideas show |
| 26 | Two small helpers | "Join all three" | One each: the arrow keys through a presentation's slides, and opening the browser's database |

**All 26 rows, in short**: 22 become one (1 to 7, 10 to 23, 26), 1 was a step of its own and is merged (8, observation 458), 1 stays
apart (9, the band's gradient presets), 2 are deleted in the cleanup (24, 25, observation 461). A downloaded file's drawing stays apart (271).

## 9. The plan after the review

It takes the place of part 3's table. **When**: after the design themes (DT5), before the cleanup, by the owner's word. Every step is
merged as it lands. A step's worker reads its rows in part 8 (the owner's words and what they mean) and opens the row's mock.

| Step | What joins | Rows | What the owner will see | Effort |
|---|---|---|---|---|
| **EN2** One menu | `PORTAL.menu`: the box, its placing, its keys; all 25 menus. The theme dropdown (`thDrop`) becomes one of them and stands in every place a theme is chosen, the panel's cards and the windows' row of cards go | 1, 12 | Every menu opens above its button where there is no room below, the arrows walk it, a theme is chosen by the same dropdown everywhere | high |
| **EN3** One small card | The cards from a button on EN2's box; the panels Needs attention and Saved views; the gallery of transitions | 2, 3, 11 | A note and a tab's name shut on a press elsewhere and are kept; the show's cards stand above their buttons; the home's Needs attention shows each figure; one gallery of transitions with whole names | high |
| **EN4** One way to rename | Every name through `PORTAL.inplace`; Rename for a dashboard on the home | 5 | A name is typed where it stands, everywhere | medium |
| **EN5** One list to tick | The page filter's list for a chart, a table's column, "A new chart" and the right panel | 4 | The same list with a search and figures; a table's column acts at once | high |
| **EN6** One window | `PORTAL.win.open`; the 20 windows, the two to type figures | 6, 19 | A × at the corner and the main button last at the right in every window; no green tint behind | high |
| **EN7** A chart's options once | "A new chart" and "Change a KPI" from the right panel's description; the ideas of a tile | 7, 23 | Adding a chart shows the same cards as changing one | xhigh |
| **EN8** Choices and starting | The panel's rows in every window and in the show's options; the Templates cards from the one gallery, as small tiles with the side | 10, 13 | One kind of row and switch; a template is chosen by a tap, Create stays at the foot | high |
| **EN9** One message | The message at the foot; "click again" on the button; the notices at the corner | 16, 17, 18 | What was just done is said in one place with its Undo, for 8 seconds | medium |
| **EN10** One drag | `PORTAL.reorder` in the 11 lists; the one list of pages to present | 14, 15 | A line shows where a thing lands, Alt and an arrow move it in every list; names and sections in the window Present | high |
| **EN11** The small ones | `PORTAL.pictures`; the card over a mark; a home tile's bars; the helpers | 20, 21, 22, 26 | A phone's photo is taken everywhere; a tap on the home flashes no card; a tile's bars wear its dashboard's colour | medium |

**Order**: EN2 first; EN3 and EN5 stand on its box and wait for it. Then side by side, as the files allow: EN3 with EN4, EN5 with EN6. EN7 waits
for EN5 and EN6. EN8 waits for EN6 (its windows). EN9, EN10 and EN11 stand alone; EN9 goes before EN10, whose lists say their moves with it.
EN4 and EN11 both change the home, so not at once. EN4 first looks at what DT2 did already (a theme is named in place since #665).

**For every step**
- Its line in the guard (`tests/test_core_engine.py`): a second builder of that kind fails the checks. The guard names the owner's exceptions: row 9
  (the band's five gradient presets) and the downloaded file (271).
- The lines of part 2 are of main `1ed930a7`: the step finds its places again, and a new one that came since (458, DT1 to DT5) joins too.
- Nothing the owner can do today goes away. What an old builder leaves unused goes out in the same step; rows 24 and 25 wait for the cleanup.
- Row 10's switch on a touch screen, row 13's double click and row 2's Cancel are promises made to the owner: a check each.

**Part 6 since**: number 1 mended by #646, numbers 6 and 8 by FX4 (#668). Number 7 goes with EN11 (row 21), number 5 with EN4. Numbers 2 and 4
are mended by 457 (#655; read in the code, not tried again). Number 3 was not looked at again: EN5 checks it.
