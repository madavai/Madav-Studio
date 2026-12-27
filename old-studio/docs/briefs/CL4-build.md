# CL4: the ground for the cleanup, as built (section 17, 23 December 2026)

Brief: `docs/briefs/CL4.md`. The list it follows: `docs/briefs/CL2-list.md` (part 2f, 2 and 3a). Decisions 5708 to 5712
(`docs/adr/5708-the-walks-own-small-dashboard.md`). The rule: `docs/reference/checks.md`, "The walk's own small dashboard".
A person sees nothing of this step: no page, control or word of the app changed.

## The four things
1. **The map's land its own block: it was already done** by step FX6 (22 December, decisions 5460 to 5463), after the list was written: the
   block `wm-data`, read by `PORTAL.land` alone, in every build. Checked again here on the app's page: the walk's block "FX6" is green, and a
   search finds no reader of the land in an old page's data. `fo-data` holds only the Footprint page's own sea and grid lines and goes with it.
2. **`PORTAL.flow` in the engine**: moved word for word from `views/lib/explore.js` to `views/lib/widgets/model.js` (beside `PORTAL.land`).
3. **The walk's own small dashboard** and one helper (below).
4. **47 blocks moved onto it**, each with the number of checks it had (the table below).

## The walk's own small dashboard
- "Walk sales", made from a made-up file: a month (January to October 2026), five groupings (Shop 12, Country 7, Way 2, Product 20, Seller 36), three
  measures (Sales in EUR, Hours, Units), 360 rows, no two months alike. Beside it a presentation of three slides: words, a chart, shapes.
- `tests/walk_dashboard.json` (16 KB) is a workspace document as the example is. `node tools/make-walkdash.js` writes it in 5 seconds, making it as
  a person does (the file brought in, Make a dashboard, Got it); the same script gives the same bytes.
- `tools/walkdash.js` gives it to a browser before its page opens and holds its names. From nothing to every tile drawn: about 1.3 s.
- The walk's block "CL4: the walk's own small dashboard" holds what it is, and that the app's own way of giving a document draws the same.

## How a block is moved (for the batches after this one)
1. The browser: `newContext({ dash: true, ... })` (or `newPage`). It also keeps "Empty one", as every browser of the walk.
2. The names, the same in the block and inside `evaluate` and `addInitScript` (`window.WD`):

| It said | It says |
|---|---|
| `#chargeback`, `"chargeback"` | `"#" + WD.key`, `WD.key` |
| `{ chargeback: { v: 1, items } }`, `.chargeback` | `{ [WD.key]: ... }`, `[WD.key]` |
| `[data-view=chargeback]`, `hosts.chargeback` | `[data-view=sheet]`, `hosts.sheet` |
| `"amount"`, `"hours"` | `WD.sales`, `WD.hours` (a third: `WD.units`) |
| `"coe"` (12), `"country"` (7), `"project"`, `"type"` or `"fn"`, `"person"` or `"cc"` | `WD.shop` (12), `WD.land` (7), `WD.thing`, `WD.way`, `WD.who` |
| `"cb-total"`, `"cb-trend"` | `WD.total`, `WD.trend` |
| the months read from `data/chargeback.json` | `WD.months` |
| any page, any slide | `WD.slide` (words), `WD.chart`, `WD.shapes`, `WD.deck` |

   A search and replace did about three blocks in four; the others needed one to five words by hand. The one used here, to run with a file of
   block names (one a line, as each header begins after `// ---- `), then `node --check`:

```python
import re, sys
P = "tools/check-served.js"; L = open(P, encoding="utf-8").read().split("\n"); H = [i for i, l in enumerate(L) if l.startswith("  // ---- ")]
NAMES = [("amount", "sales"), ("hours", "hours"), ("coe", "shop"), ("country", "land"), ("project", "thing"), ("cc", "who"), ("cb-trend", "trend"), ("cb-total", "total")]
def move(s):
    if s.strip().startswith("//"): return s                                   # a note keeps its words
    for a, b in ([(r'#chargeback"', '#" + WD.key'), (r"\{ chargeback:", "{ [WD.key]:"), (r"(?<=data-view=)chargeback\b", "sheet"), (r"hosts\.chargeback\b", "hosts.sheet"),
                 (r"\bchargeback\|", "page-walkdash|"), (r"(?<=[\w)\]}])\.chargeback\b", "[WD.key]"), (r'"chargeback"', "WD.key"), (r'(data-wg="?)cb-trend\b', r"\1page-walkdash-month")]
                + [('"%s"(?!:)' % a, "WD." + b) for a, b in NAMES]): s = re.sub(a, b, s)
    return s.replace("/^cb-/", "/^page-walkdash-/").replace("newContext({ ", "newContext({ dash: true, ").replace("newContext(Object.assign({ ", "newContext(Object.assign({ dash: true, ")
for name in filter(None, open(sys.argv[1], encoding="utf-8").read().split("\n")):
    k = [i for i, h in enumerate(H) if L[h][10:].startswith(name)]; assert len(k) == 1, name
    for i in range(H[k[0]] + 1, H[k[0] + 1]): L[i] = move(L[i])
open(P, "w", encoding="utf-8").write("\n".join(L))
```

3. Run it on **the app's own page**: `node tools/check-block.js "<head>" "<next head>" site/index.html`. That page has no built-in page, so a block
   that is green there leans on none. Then on the test page, where the full walk runs it.
4. The number of checks is the same as before (count the `ok` lines on main first), and the checks keep their words. **So some words still say
   "Chargeback" of what is now the walk's dashboard**: they are reworded once, in one go, when the pages leave.

**The traps met**
- **A month chosen** on a file's dashboard is kept as `F: { month: [...] }`; on the old pages as `months: [...]`. Both are read.
- **A tile's title** is an `h3` there, an `h4` on the old pages' own tiles: ask for `.panel-head h3, .panel-head h4`.
- **The tiles' ids** begin `page-walkdash-`, not `cb-`; the first three are single figures, the figure by month is the fourth (`WD.trend`), so
  `items[1]` is another tile than it was.
- **A seed that writes `portal.pages`** loses the dashboard: join the list that is there.
- **A new chart or living block with no page named** reads the first page the app offers: `await WD.first(p)`, which is Chargeback on the test page
  as long as it has one.
- **A tap "somewhere else" by a distance** lands on another chart: tap a thing that is known to do nothing (the title).
- **What only the old pages can do**, so a block cannot move: the sticker "Per person" (a count of people), the HTML file of chosen pages
  (`saveHtml` carries the build's pages, never a file's dashboard), a page read into slides, uploading for a source of the portal's own.
- "Built at once from your figures" is already answered in the document; a block that checks that line makes its own dashboard.

## The blocks moved
47 blocks, 298 checks before and after. Each run alone: on main as it was, and moved on the app's own page and on the test page.

| Block | Checks before | Now |
|---|---|---|
| CT7: the chart as the slider; the map as a controller | 3 | 3 |
| TD3: pour from one mark into another | 3 | 3 |
| The sweep | 2 | 2 |
| OF1: one rule for a chart's own filter, on a slide as on a dashboard | 2 | 2 |
| More living blocks, waves 4 and 5: time and rhythm, places and connections | 3 | 3 |
| CT4: a handle on the chart | 4 | 4 |
| L14: more living blocks, the second batch, wave 1: ordinary data | 4 | 4 |
| L16 and L17: more living blocks, stories and interaction; work, money, customers | 3 | 3 |
| L13 and L15: more living blocks, the orange ones; places and time | 3 | 3 |
| L18, L19 and L20: the last living blocks | 3 | 3 |
| LB-I: a living block for every chart form | 3 | 3 |
| Observation 449: a dashboard's own tools in its head on a tablet | 8 | 8 |
| TD2, TD5, TD7: the script is the steps, the arrows are the steps, hold to see the workin | 3 | 3 |
| TD6: a board to decide at | 6 | 6 |
| Observation 450: a tap on a chart's part filters at once on a touch screen | 5 | 5 |
| The house theme kept everywhere | 9 | 9 |
| The app's web address and the foot in Settings | 8 | 8 |
| More living blocks, wave 6 and the fifth batch: moments and words, rates and counts | 4 | 4 |
| SC-G: the story finds itself, the real world feeds the slide | 6 | 6 |
| CS1: the owner's logo alone at the top (observation 394) | 12 | 12 |
| "For you" on the Help's rail | 6 | 6 |
| AF-I: the Window card made once; a switch off keeps showing what was made | 8 | 8 |
| Steps that change the view and a recorded walkthrough | 5 | 5 |
| A living block on a slide answers at once | 11 | 11 |
| Y-B: a living sentence, then and now, a filter chip | 6 | 6 |
| FR-G: told by scrolling, a scrolling story, a code to the live version | 6 | 6 |
| AF-D: a chart from another source a full chart; a text's box on a tile drawn by the canv | 6 | 6 |
| A capability that works in several places, written once | 7 | 7 |
| AF-G2: a slide's controller drives its page filters ("Drives" on slides; AU2 row 26, the | 5 | 5 |
| SH8: any shape as a window | 6 | 6 |
| The Help's entries for what step OL-3 brought to a dashboard | 5 | 5 |
| SH4: the card Window on a dashboard's chart tile; Madav's own shapes, wave 2 | 6 | 6 |
| SC-H: a chart's months as steps, a step that waits for a guess, record my pace | 5 | 5 |
| The Properties panel's head as one compact row | 9 | 9 |
| The top bar the same on every page | 10 | 10 |
| AF-F: Play this slide, Read it to me and the looks' row while a slide is presented | 11 | 11 |
| A Compare switch and a Stepper | 8 | 8 |
| A range, a dropdown, a list, a pad and a knob with stops | 7 | 7 |
| SC-I: a story that forks, a step with a condition on the data, controllers wired by a fo | 5 | 5 |
| AF-G: the small twins, a tile's ideas, the engine's twins | 9 | 9 |
| AF-A: every switch asked where it is used, a linked chart's colour | 8 | 8 |
| More living blocks, wave 1: change and comparison | 10 | 10 |
| More living blocks, wave 2: races and rankings | 11 | 11 |
| More living blocks, wave 3: parts of a whole | 11 | 11 |
| FR-D: the camera, scenes, things that travel | 6 | 6 |
| FR-J: art made from the figures, a living miniature | 11 | 11 |
| FR-O: a lens you drag; a dashboard you dive into | 6 | 6 |

## Not moved though tried
- **"TD4: stickers"**: it checks "Per person" on every chart. **A finding**: no dashboard made from a file has a count of people, so in the app people
  use today that sticker is always dimmed ("This data has no count of people to divide by."). When the pages leave it can never work. Either it learns
  to count a grouping of people, or it leaves with them: a question for the owner, not answered here.
- **"a downloaded HTML file of chosen pages"**: it checks a file only the built-in pages can go into; it goes with them, or is rewritten for a
  presentation's slides.

## The blocks left, by kind, with a guess of the effort
163 blocks of the walk still open an old page or read its data (counted by CL2's rule, 5442, on this step's main; 210 before).

| Group | Blocks | Checks | Effort |
|---|---|---|---|
| **The same kind as this batch, touched by no running step** | 58 | 787 | Small each: a search and replace, one run, a trap or two. The first 40 of these are the next batch; about two hours for a worker with this record, most of it waiting for runs |
| **Chargeback with a second old page beside it** (Projects, People, or an Organization page as "any page") | 23 | 297 | Medium: the second page becomes a slide of the walk, or a second dashboard; the document may need one more small dashboard with a link to the first |
| **An Organization page as "any page"** (a slide to present, a page to go to) | 21 | 244 | Medium: `WD.slide` and its presentation; some only name such a page inside a downloaded file and lose nothing |
| **Held by a running step**, each after that step is merged | 21 | 217 | As the first group |
| **A figure joined on an ID, or a source of the portal's own** | 7 | 102 | Large: a second made-up file joined to the first; two or three of them check only what leaves |
| **The data build's** (its coordinator's word first) | 12 | 144 | Medium to large: half of them check the portal's own sources, which leave |
| **The three largest** | 3 | 342 | Large, a worker each: cut into blocks first, then moved; part of each leaves with the pages |
| **Waits for the owner**: "Per person" (above) | 1 | 5 | Small once answered |
| **Leaves with the four removals** (observations 477 and 478), whole or in half | 5 | 30 | Nothing to move but what stays: chapters, the notices that need no range |
| **Leaves with the old pages** | 12 | 154 | Nothing to move; the step that deletes each page deletes its block |

**Their names**, by group, the smallest first (lines of code in brackets):
- **The same kind as this batch, touched by no running step**: The foot of a page downloaded as HTML (38); The mock compared, section 16 closed (42); AF-E1: a chart's head a row of Admin Control; Download one window; a table's cards and a (69); AF-E2: the slide's keys, the one list and a controller's sources on a dashboard (71); Observation 445: a tablet's bar holds the page's tools as icons, the three-line sheet on (71); 440: a dashboard's tabs on their own row; the tools that do not fit in a ⋯ (72); The top bar and the New menu (73); One row of controls everywhere, icons without words on a phone and a tablet (73); Y2: callouts on data points (75); DT1: a dashboard's and a presentation's head tidied (76); BG1 (76); A dashboard presented fills the screen like a slide (76); Y1: live figures in sentences (77); One drawer and one player for steps, and the spotlight step on both (82); Before and after the step, a step's own seconds, a note for the presenter (83); FR-I: depth, weight and material (83); What the one pane's new values become outside the app (85); PT1: a dashboard's page tools as icons; the eye list on the top bar; the file line delet (85); Controllers on a dashboard, with the what-if cockpit (85); A dashboard's tile follows a controller by itself (85); TH-A: no section's values reach another (86); One way of placing on a dashboard (86); Entrances and timing inside a step (87); A timeline of the steps (88); CS1: the logo and Back take you home (90); A dashboard's steps are the slide's steps (92); Steps on a dashboard (96); A slide's change touches one thing (99); The band as a small canvas of one's own objects (101); The right panel tidied (101); A step points at a part (104); A table on a dashboard as on a slide (106); The slide-only capabilities on a dashboard; shapes, icons and connectors as tiles (107); One right-pane builder, every capability in the right pane (108); The Help, the application's user manual (110); The band pinned in files, its text box, a document's icon, the home's one row, no More (113); Abilities across every living block (115); One panel layout for the whole app (117); Looks, On click and the slide's shapes on a dashboard (118); Living blocks on dashboards, and every block's speed (119); RN1: rename by double-clicking the name; the Rename button at the strip's foot deleted (120); The looks' row, Play this dashboard, Read it to me, alerts that move, a cause-and-effect (120); Triggers on any object (125); OL-3c: page filters on a slide, and "Filter live while presenting" (126); More living blocks: process and cycle, tree and organisation chart, pictograms and progr (129); Dividers that are dragged (134); A downloaded dashboard plays like the app (137); OL-2p: slide editing made fast (143); The canvas renderer (145); One panel and one formatting model on a dashboard (149); Living blocks: a gallery on the insert bar, filled from data as a chart is (150); The motion engine (154); DT3: a design theme's Dashboards and Data (157); The studio frame deleted (157); Recipes, "When … then …" (157); Looks: the same things arranged more than once, the app moving between them (166); The design options of every living block (171); piece 9, a place for Madav.ai (templates/assist.js, docs/assistant-interface.md): the as (177).
- **Chargeback with a second old page beside it**: a link on a slide: the page it leads to opens as it is, with a way back to the slide on (32); The names sweep (46); Full screen readable on any screen (46); CS1: the home's and a presentation's tools in the page (75); Madav by default (76); A dashboard may wear a design theme, the house theme by default (77); The same tools on both (86); A tile's hover lights its border (87); The eye list everywhere, without the editing screen (90); A front page tile's contents chosen as blocks (97); Turning blocks of one's own, figures and charts (97); TH-F: a downloaded file without the logos, its foot one line, its words the theme's (107); A dashboard downloaded as HTML looks and acts as the dashboard (111); the page's KPIs arranged by the reader (views/lib/widgets.js): add any form, mistakes ar (113); Arrange Home Page, the folder cards compact, a chart block bare, figure blocks that coun (115); The assistant's panel as the slides' right pane (120); Observation 458: the home's band on the slide engine (137); Charts on a slide stay live (146); One click adds; stacked charts without seams; room round a table; the panel open; figure (148); A dashboard in the slide's editing screen (154); Words and pictures as one; one Copy the look; one Undo (165); BX4: the phone's Redo, Properties as a low sheet, a window swiped shut (236); The slide create screen (257).
- **An Organization page as "any page"**: Observation 442: while presenting on a tablet the slides' list and Home stand in the scr (25); an export never writes a figure that is still counting up: a page shown as a slide and l (27); SEC2: a backup from someone else (33); Observation 444: on a tablet a presentation's own tools at its head's right end (46); What R6c left of a file's things (54); OL-6: Rename by a double click is a switch of Admin Control on slides too (57); What R6b left of a file's things (65); A theme worn by the slides (89); Themes without a cover or closing, and an uploaded slide read right (90); TH-C: a theme's tiles, one order, and the way back (95); Folders as a row of cards above the documents (95); A cover's animations (97); Everything of an uploaded slide is an ordinary thing (110); The New slide window's layouts and a slide's ground picture (114); One colour picker (121); A file's things are the canvas's own kinds (132); One experience for every presentation (162); TH-D: one card Background and one order of cards (176); A cover uploaded becomes editable (181); Deleting slides and presentations (190); Tables on a slide (300).
- **Held by a running step**: CS1: the tour deleted; Settings' Help row reads How to (30, the data build); D5's two leftovers deleted from the code (43, EN7); CS1: one field of the house for every place a user types (45, EN8); CS1: the Download window's kinds of file as small tiles (46, EN8); CS1: one rail of the house for every row of choices (61, EN8); FR-S F31: a tile that lives anywhere (61, EN8); FR-B: play through time, one handle of time and the presenter's remote (66, EN3); AM1: Add a chart takes one or many; a component changed into a chart again (76, EN7); Observation 451: whatever a click or a tap opens shuts at a press elsewhere or on anothe (84, EN3); The chart gallery and chart icons Set 2 (87, EN7); One tile and its controls, one chart window (90, EN7); The Steps and Controllers galleries (96, EN8); A chart on a slide: full options and its head (99, EN7); Shapes that know a figure or their words (104, EN8); A new chart from any source (112, EN7); Every way a slide is made writes a canvas slide (124, EN8); One icon picker (132, EN8); One Bring in window for slides and dashboards (134, EN3); Cover and closing designed (154, EN3); OL-SD: one kind of dashboard, one way to start, one Save as (180, EN8); The bottom rail sized to what is on, centred, and easier to see (232, FX11).
- **A figure joined on an ID, or a source of the portal's own**: one head on Projects and People too (filters above the summary, the emblem on the right) (66); SP2: one draw a change (88); The phrase box: a few words read by fixed rules into a block (92); The last data controls off the built-in pages; a template for the portal's own sources (96); The insert bar on a dashboard (101); The page of a source of the portal's own (110); Your data sources, a place to act on data; a folder linked to any dashboard (173).
- **The data build's**: DH1: a data source's head made plain (50); The window Your data sources is gone (64); A budget file keeps its own columns as groupings (68); Downloads that break (69); One profile of a table (71); One grid, read mode (77); Wrong figures on a dashboard (83); The file acts stand in the Data Factory alone (88); Link by header; Rename a column (106); A data source's own page (107); The file's acts on a data source's page (119); The portal's own sources in the Data Factory (123).
- **The three largest**: filters apply to the whole page and to what is downloaded; the front page fits one scree (705); a downloaded HTML presentation: cover, the chosen pages, closing slide (1146); Under the pointer (1847).
- **Waits for the owner**: TD4: stickers (44).
- **Leaves with the four removals**: Chapters and review mode (45); Tell it as a story (47); FR-S F32: the weather of the business (61); 441: the weather and the KPIs out of range chosen like a tile (61); FR-N: the dashboard notices; health as behaviour (65).
- **Leaves with the old pages**: a downloaded HTML file of chosen pages (the whole portal's file deleted by step CS1): it (20); Projects and People: their KPIs are arranged and added to in the same way as Chargeback' (23); Chargeback downloaded by itself: no Back, Forward, trail or "All sections", and the embl (26); the blocks of Operations KPIs: each one's KPIs are a reader's to arrange, and a cost joi (41); AF-C: the built-in pages' summary is tiles of the one engine (48); The Organization pages' tiles are ordinary charts (94); the support team's KPIs on the Operations KPIs page: counted from the roster, and everyt (119); uploading a chargeback export: read in the page with the same rules as the Python adapte (132); the Organization pages always open as slides (145); What R8 left of Organization (147); Organization is a presentation (150); An Organization page in the editing screen (266).

## Limits
- The walk's fixed waits were not shortened in the moved blocks: the small dashboard is drawn sooner, so many could be; a step of its own.
- The moved blocks are not on the app page's short list (`tools/walk-app.json`), the owner's "Own short list"; the new block is.

## Checks
- The 47 blocks and the new one, each alone, on the app's page and on the test page: green, the counts above. "FX6: maps draw in the app" green on the test page (13).
- The unit suite once: 705 tests, one failure, the one known on main (`tests.test_budgets`: `dash.addBlock` cube0 and sums 18 > 16).
- After the last merge of main: a fresh build equals `site/`; `tokens.py --check`; `check-split`, five of the blocks, `test_rules`, `test_core_engine`, `test_site`,
  `test_start`, `test_sections`; the walk has main's 367 blocks and this step's one. `check-core`, `check-late` and `check-headdraw` ran green before that merge.
- **On top of the joined head** (SP3, EN3, EN8 and FX11, #831 at 399e36c, and main at f6739c1): none of those steps changed a moved block; the 48 blocks each alone
  on the app's page and on the test page again: green, 302 checks, the counts above; `test_core_engine`, `test_rules`, `test_split`, `tokens.py --check`, `check-split`.
