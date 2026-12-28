# Brenvo (was Norvelo): hand-over to the next session

Written again in full on 19 December 2026 by session_01R7sWUKMS2s3o86vv6x5pbA (brought up to date on 20 December by session_01R7sWUJa9VVa5T76rPizero and by the premium deck's session), on the owner's word: "Make sure the guidelines to the
new session are not based on your memory. Everything that you developed, your learnings, your observations, your guidelines, my
expectation, and our discussions is clearly written in the handoff document." Every figure below was read from the files on the
branch or recounted by the scripts named; where something was not checked again, it says so. This file wins where an older file
(`README.md`'s "Open", an older hand-over) says otherwise.

## 0. Read first, in this order
1. `CLAUDE.md` (repository root): the owner's working rules. They bind every session.
2. This file, whole.
3. `sample/brenvo/README.md`: what each file and folder is.
4. `docs/observations.md` from the heading "## Observation F1" (line 3023) to the end (line 3288 today): every decision of this work
   in the owner's words, with what the owner chose. The last entries (19 December) hold the premium deck's requirement.
5. `sample/brenvo/feature-matrix.md` and `sample/brenvo/not-offered.json`: which chart-type-and-option pairs the How to shows;
   `not-offered.json` holds 75 entries (40 refusals of the chart window tried by clicks, 35 settings kept but not drawn, marked
   `nominal`), each with the form, the type, the feature, the setting, the window's words and the tile.
6. `sample/brenvo/consolidated-list.md`: the 25 app observations sent to section 17's coordinator (item 7 below).
7. `sample/brenvo/number-check.md`: the last check of every figure of the business dashboards, and its nine fixes.
8. Main's own guide, `docs/guide/how-to.md` on `origin/main` (`git show origin/main:docs/guide/how-to.md`; written by main's
   `tools/make-guide.mjs`, the same as the app's Help): every capability of the app with where it is and its clicks; chapters Getting
   started, Slides (212 entries), Dashboards (65 entries), Charts, Data and sources, Files and downloads, Settings; 139 Slides entries
   carry a paragraph "**On a dashboard**" saying where the same is on a dashboard. Its names use typographic apostrophes (’). It is how
   a capability is found and its clicks learned before trying them.

## 1. What this work is
- **The owner's aim** (observation F1, 13 December 2026): "The purpose of having fictional data is to give users a feel for what
  [the studio] is capable of doing, and that includes both slides and dashboards." And (15 December): "if I don't know how to use
  it, I should be able to go to one of your dashboards, see it, and use it." Brenvo is an invented premium electric-bicycle maker;
  its story is 2026 by quarter against 2025 (`storyline.md`; the files' spec `requirement.md`).
- **It will replace the first company's data as the example a new user sees** ("As a user, I should be able to delete it if I don't
  like it"). **The swap is on hold** until the owner says so.
- **Where the work lives**: branch `claude/fictional-data`, folder `sample/brenvo/`, the generator `tools/make-fictional.py`, the
  observations in `docs/observations.md`. Never merge, never open a pull request unless the owner asks.
- **Fully fictional**: no real company, person, logo or product name anywhere; `python3 -m unittest tests.test_names
  tests.test_oldnames tests.test_rules` must pass before every commit. No model names in files or commits.

## 2. Start here: the step done, and the next ones
### 2.1 Done: the How to, the dashboard capabilities new on main (the owner, 19 December 2026: "How to new capabilities")
- **Started** in session_01R7sWUKGVNdTPkBAEFbgz1J ("Norvelo: How to, the dashboard capabilities new on main"), on this branch.
  Check that session's state (claude-code-remote `get_session`, `list_events`) before doing anything, so nothing is done twice.
- **The step**: every capability of today's main that a user can make by hand on a dashboard, and that the How to does not show yet,
  gets a How to tile made by clicks only (item 4), with its note "When to use it: ... Shows: ... How: ..." in Brenvo's business
  context, within 400 characters (the panel's limit). The owner's standing choice "Yes, each time" (16 December): every new
  capability that can be made by hand gets a How to tile with its business context and its clicks. Keep the How to readable: at
  most 40 tiles a tab, 12 tabs (it has 9); new tabs by family of capability. The business dashboards stay as they are.
- **What is new** (found 19 December on main #434, checked in main's guide on #436: the chapter Dashboards, and the Slides entries
  with a paragraph "On a dashboard"): in the guide's section "Arrange a dashboard" (14 entries), "Select and move without typing: the
  Hand", "Drive a whole dashboard with one controller", "Give a dashboard looks for different audiences", "Fill a tile’s shape to a
  figure, turn it, or draw it by hand", "Switch a dashboard’s look in one click", "Draw a cause-and-effect map: zones and connectors
  that pulse", "Write a text and place a picture on a dashboard"; the section "Shapes, icons and lines" ("Place an icon as a tile",
  "Join two tiles with a line"); "Present a dashboard" (30 entries: spotlight, stickers, a board to decide at, a lens, dive, the
  weather of the business, "Put a live chart on a website"...); "Living blocks on a dashboard"; "Steps on a dashboard" (14 entries);
  the top bar's Review (comments on a dashboard); and four new chart forms, "Figures in a row", "Every line", "List with columns",
  "Started and stopped" (36 chart-and-option pairs not shown yet in `feature-matrix.md`, 479 pairs in all). Copy the look (the editing
  screen's top line) is not on the How to either (the backup names it nowhere). Of these the How to shows so far only the texts of the
  tab "Gathering and arranging" and the text on "Put it on a website".
- **Open with the owner**: where a capability is not a thing on the page (a way of presenting, a window), what the How to shows of it
  (as the "Gathering and arranging" tab does: a text tile with When to use it / Shows / How). Ask as a selectable prompt.
- **At its end**: `build/feature-matrix.js`, the number check, the name checks, the How to's pictures, the review link at v17,
  this file brought up to date, a report with next steps as a selectable prompt (item 10, "the end of a step").

- **Progress (session_01R7sWUKGVNdTPkBAEFbgz1J, 19 December, main #436; code in `build/howto-caps.js`, parts in `PARTS` before
  `final`)**: the owner chose "Make where it lives" (the How to itself gets a steps strip, looks and the weather, each explained by a
  text; a reading tool that keeps nothing gets a text with its clicks). Done and pushed, by clicks:
  1. part `howtoforms`: the four new chart forms, 4 tiles with notes (Figures in a row on "Figures and gauges"; List with columns
     and Every line on "Tables and pivots"; Started and stopped on "Lines and areas"); what the window takes but the chart does not
     draw is in `NOMINAL` (written into the state's `not-offered.json` at the part's end; copy it to `sample/brenvo/` at the end);
  2. part `howtoshapes`: the tab "Shapes, icons and lines", 9 tiles: an oval filled to 31% (the online share, typed in Filled (%)),
     a right arrow turned to 330 degrees, the icons person-cycling (still) and truck (animated), an arrow joining the truck to the
     cyclist, and a text beside each with When to use it / Shows / How (a shape or an icon has no note).
  The state backups are scratch: a new container runs `howtoforms` then `howtoshapes` again (each restores its predecessor; safe).
- **Done in session_01R7sWUMi4paRQRvQWSdJLWY (19 December, main #440)**: `howtoforms` and `howtoshapes` run again on #440; then
  3. part `howtoctl`: the tab **"Controls, blocks, steps"** (a tab's name is cut at 24 characters, so not "Controllers, blocks and
     steps"), 11 tiles: a controller (Slider, Drives: Nothing by itself) that drives a living block (Racing bars of units by country,
     its card Motion > + > Slider); three charts with notes: "A sticker: share of the total" (revenue by region, the sticker Share
     of the total put on as a reader does), "Drag a column: what if" (revenue by channel, A drag on a mark: What if), "A board to
     decide at" (revenue by bicycle, Keep / Grow / Cut); a text whose click Highlights the board (When … then); and, for the whole
     How to (the owner's "Make where it lives"): the steps strip (Steps from: The remarkable, 9 steps found), the weather of the
     business switched on, two looks Team (first, everything) and Board (this tab's five explaining texts hidden, the text on looks
     kept); a text beside each;
  4. part `howtoread`: the tab **"Reading and presenting"**, 11 texts (spotlight, a lens, dive, follow one thing, Review with
     comments, play, read it to me, tell it as a story, present and the Time handle, where a figure comes from, the Hand);
  5. part `howtocapsend`: both saved views saved again; every How to picture again (12 tabs; the first dark and at phone width);
  then `final`, `not-offered.json` (66 entries, 26 nominal), `feature-matrix.md` (now counting a setting tried and kept off a tile
  as taken but not drawn), the number check (168 How to tiles agree), the review link at **v17** (artifact version 15).
- **Done in session_01R7sWUJa9VVa5T76rPizero (20 December, main #450)**: part `howtoopts` (`build/howto-caps.js`) tried the 9
  pairs never tried (Every line: Figures as, Decimals; List with columns: Decimals, Figures off, Legend; Started and stopped: Show N,
  Order by name, Figures as, Decimals) on three trial tiles in a scratch copy (`HOWTO_OPTS=try`); the pictures showed none drawn (every
  line keeps its figures in full with two decimals; the list keeps whole figures and its share column and has no legend; Started and
  stopped draws months, not its members, in whole counts "+1"), so no tile was kept and all 9 are in `OPTS_NOMINAL` and
  `not-offered.json` as taken but not drawn (75 entries, 35 nominal). The matrix: **405 of 479 shown, 35 taken but not drawn, 39
  refused, 0 left**. **The How to step is complete.**
- **Learned on #450**: a tile that never stands still (the animated "Columns and line") makes Playwright's click wait for ever:
  `lib.js` `more()` now scrolls it by the wheel and, as a last resort, sends the click without waiting (counted in `SYNTH`); a text's
  first click opens the right pane and moves it down about 250 pixels: measure it again before the second click (`rename.js`
  `howtoTexts`); a text's words are not in the engine's list (`eng.list()`), find a text by the class `wg-text` and what it shows;
  `PORTAL.shell.themes.list()` is an object `{def, list}`; renaming the default design theme renames the company (`company.name`, `app`).
- **Learned on #436** (beside item 5): Figures in a row takes its figures in the panel, not the window: Edit > click the tile's body >
  `button.pn-fold[aria-controls="pn-bd-ch-what"]` > `#ed-dt-o-figs-add` > a kind ("The later month, with its change", "Average a
  member a month", "The total", "How many members" counts the tile's grouping); a click on a tile's head can hit "+ Sticker";
  the Shape gallery's buttons carry `aria-label` (Oval, Right arrow, Line, Arrow...); a shape's cards: "Fills to a figure" (switch
  `#ed-o-kf`, Filled `#ed-o-kfv`, "Choose the figures" opens a chart window), "Size and position" (Rotate (°) is its last input;
  0 to 360, a negative value is ignored); the icon window is `dialog#icp` (search `input[placeholder^="Search icons"]`, no
  "bicycle" icon: "person-cycling"; Static/Animated, Add; Escape does not close it, Cancel does); a line: Shape > Arrow, then a
  click on each tile's head; texts with `newcaps.js` `text()` (it replaces "Your text"), not `dash.js` `D.text`.
- **Learned on #440** (beside item 5): the Controller window's cards are `button.cz-c` (Slider...), Place it `#ed-sg-make`; its card's
  Drives is `#ed-mc-dv` (a menu `#ed-menu`: Month, each grouping, What if: a measure, Nothing by itself; Nothing turns it into "A
  range" reading 0); Blocks: `#ed-tool-blk`, a card, `#ed-blk-make`; Steps: `#ed-tool-steps`, the card whose words hold "A strip of
  three steps" (its words start with its preview's "Step 1"), `#ed-sg-make`, then `#ed-sp-by button[data-v="rem"]`; a block's Motion
  card opens by its "+" (`section:has(h3:text-is("Motion")) button[id^=pn-add]`), not its head ("Motion style" is another card);
  a chart is chosen by its title (`D.choose`), not its body (a click there filters); Escape leaves nothing chosen (a click on the
  page's title does not); Targets and colours rows by `data-key`: `o.hd` (`button[data-v="what"]`), `o.bd` (a switch input);
  When … then `#ed-on-do button[data-v=...]` (show, hide, toggle, highlight), then the targets' heads, Done; Looks (nothing chosen):
  `#pn-add-looks`, `#ed-lk-in-N` takes a look in hand, `#ed-lk-name-0/1/2` names it Board / Team / Print; Everything on this
  dashboard (`#ed-dt-all`) lists every tile by tab, each row with a `button[aria-label=Hide]`; the weather `#ed-dt-wx`; a sticker:
  point at the chart, `+ Sticker`, a sticker's name.
- **Findings, not sent** (`docs/observations.md` and this list): with 9 or more tabs the How to's title row draws its tabs, its tool
  icons and "Also figures from" over each other; Figures in a row's average figure has no label and its total says "Jan 2025 to
  Dec 2026" for 2026 alone; List with columns, Every line and Started and stopped take settings they do not draw (`NOMINAL`). On #440: a tab's name is cut at 24 characters without
  a word; with Drives: Nothing by itself the slider reads "0" and its card says "A range"; a tile a click "Shows or hides" starts
  hidden and leaves its empty place on a page in rows (the How to uses Highlights instead); the eye in Everything on this dashboard
  says "Hidden: it is left out where the dashboard is read..." also when a look is in hand (it hides in that look only), and in one
  run the sixth eye of six hid a text from the whole dashboard (not seen again with five); the looks' names beside the tabs cannot be
  seen on the How to's crowded title row (12 tabs).

### 2.4 Done: the rename to Brenvo (the owner, 19 December 2026; done 20 December, main #450)
- "I just realized Norvelo is an already existing company. We should choose a different brand name thats doesnt exist in market";
  the name **Brenvo** (observation F1's last entries: how it was chosen, what a web search can and cannot say). Chosen: "Rename to
  sample/brenvo/" and "Green lead, blue accent". The logos: `sample/brenvo/brand/brenvo-wordmark.png`, `brenvo-mark.png` (green
  #33C74F, blue #3285F4).
- **In the app, by clicks** (`build/rename.js`, parts `rename` and `rename2`): Settings > Design themes > Manage themes…, the theme's
  Rename to Brenvo, Edit this theme: its name, brand #33C74F, accent (ink) #3285F4, deep #155E2B (a dark green for dark grounds, chosen
  by this session: the owner named two colours), its main page's words BRENVO and "Brenvo · For internal use"; the deck's cover and
  closing ("Brenvo · Leadership team · 14 January 2027", BRENVO); five How to notes and the How to text on "Put it on a website"; the
  People roster's tile "Years with Brenvo, on average, by function"; both How to saved views again. The company's name follows the
  default theme (Brenvo). The backup names Norvelo 0 times. The deck's slides wear the theme's colours, so every slide is now green and
  blue (pictures and files taken again, part `renameshots`).
- **On the branch**: `git mv sample/fictional sample/brenvo`; every script, path and document changed with it (`tools/make-fictional.py`
  and `tools/check-fictional.mjs` keep their names and now write and read `sample/brenvo/files/`; the eight files are byte-identical);
  the word Norvelo replaced by Brenvo in every file except `docs/observations.md` (the owner's words kept as they were said, paths
  changed) and `build/rename.js` (it names the old name to find it). The name checks pass.

### 2.5 Sent: the coordinator asked to merge the example as the testing baseline (the owner, 19 December 2026)
- "Once you are finished with all the dashboards, I want you to tell the coordinator to merge it into repo use that as the baseline
  testing document for all developments ahead." And: "The dashboards prepared by you, How to, and the business dashboards in the
  presentation will be part of the repo and will be made available for all users for now."
- **Sent on 20 December** to "Coordinator: section 17 (part 8)", session_01R7sWUNPsiKFvPAykJM5BUT: the owner's words, where it lives
  (branch, `sample/brenvo/`, the backup, the review link), the How to's last 9 pairs, the number check.
- **Found before sending**: the coordinator had already started worker **NV1** (session_01R7sWUKZHAzm1ZH6smpnXcK, branch
  `claude/s17-NV1`, plan `docs/briefs/NV1-build.md`), with the owner answering it directly ("Start building" on 20 December 00:26). Its
  plan read this branch at a3118b11 and meant to rename Norvelo by a script of its own; the message asks that NV1 take the renamed
  `sample/brenvo/` at bc3ee3b1 or later instead. NV1's plan, as the owner answered it: only Brenvo on the home, the built-in sections
  off the app (kept for the checks), the example there by default in every browser, deleted by its three dots; the click scripts
  brought into `sample/brenvo/build/`; the pictures, PDF and presentation files stay on this branch.

### 2.2 On hold: the premium executive deck (asked 19 December 2026; built 20 December, main #458; not accepted)
- **The owner on v19** (20 December): "The presentation is not really top-notch, what I was expecting. It's just slides with some
  animations and dashboards. Nobody presents such shitty dashboards to an executive committee." Chosen: "Board-room storyline" (every
  title the conclusion, one clean exhibit a slide, a "so what" and a source line, one grid, living blocks only where they carry the
  argument). Then "Skip for now": nothing is rebuilt until the owner picks it up. Still to ask then: how a chart on a slide loses its
  dashboard look (frame, "See the detail", alert captions; the slide's chart panel offers no way today: ask the coordinator for a
  slide chart look, or draw exhibits in shapes), and whether to make three sample slides first. The diagnosis: observation F1's last entries.
- **Sent to the coordinator** (20 December, "Coordinator: section 17 (part 8)", session_01R7sWUNPsiKFvPAykJM5BUT), on the owner's
  "Ask the coordinator": bring the branch's latest into main (at af2152fa); the message notes the deck is on hold and that putting it in
  the app's example is the owner's call; and that the artifact refuses `example/brenvo.json.gz`. The owner then answered "Include the
  deck" (sent on to the coordinator): the deck goes into the app's example beside the annual review, still on hold for the rebuild.
- **In the app's example on main** (the owner, 20 December 2026, to the coordinator and confirmed here: "Replace the old presentation
  with the new presentation"): the branch `claude/s17-brenvo-deck` from main makes `sample/brenvo/example.json.gz` (`tools/make-example.py`)
  from a backup in which the annual review was deleted by clicks (`build/main-example.js`: its card's Delete on the home, then Delete
  now in Archived and recently deleted). So every browser gets the 12 dashboards, the How to and the deck "Brenvo 2026: the year, and
  what we ask for 2027". **The annual review is not deleted from Brenvo's work**: it stays on the branch `claude/fictional-data`, in
  `sample/brenvo/showcase/workspace-backup.json` (beside the new deck), with `build/annual-review.js` and its pictures and files in
  `showcase/annual-review/`. The deck's pictures, its slide-per-step file and its PDF stay on that branch too (`showcase/premium-deck/`).
- What was built (kept in the backup, beside the annual review):
- The owner's words: "I need exclusive premium presentation created using most features or slides. This presentation should be used
  as executive presentation and also kind of display Madav Studio slides capability. Don't just created with Dashboards, try to
  cover all capabilities of slides features. Presentation can be up to 20 slides. I really need superior premium quality with a
  theme represting brand Norvelo. Every aspect of presentations should based on logic in code base that I can edit or change in
  change mode." Chosen (19 December): "Answer first", "Keep it until you approve", "The whole deck at once", "Ask me each time".
  On 20 December the owner said "Start the premium deck" and chose "Light cover, real logo", "Restrained executive", "20 as planned".
- **Built by clicks** (`build/premium-deck.js`, parts `premium` then `premium2`): the deck **"Brenvo 2026: the year, and what we ask for
  2027"**, its cover and 19 slides in seven sections (Summary, The year, Products and markets, The spring, People and money, 2027,
  Appendix), each slide with its name, speaker note and transition; the closing page taken off ("Thank you" is a slide); the annual
  review stays beside it. Slide by slide (show pictures `showcase/premium-deck/01..18, A1, A2`):
  01 cover: white ground, the wordmark as a picture (Picture chip), a deep green "Side band" from the Shapes window, words as texts in
  the deep green; 02 the year in five figures: five cards, each a live figure in a sentence (Insert a figure: Revenue 2026 151.1 m,
  Bicycles sold in 2026 39,302, Gross profit in 2026 51.37M, Defect rate fourth quarter 1.7%, Customer rating 4.34); 03 agenda: five
  cards with icons, each a click to its section's first slide; 04 a road with milestones (revenue by month); 05 the live Sales chart
  against 2025 with Play through time; 06 the live chart What changed from 2025 to 2026; 07 a podium (the top three products); 08 the
  live chart of the ten largest countries; 09 racing bars of channels scrubbed by a slider (Motion > Driven by > A new slider); 10 cause
  and effect in shapes and connectors, an animated icon, a step strip of five steps; 11 a table typed with a SUM formula and a linked
  chart; 12 two looks (the causes, then the fixes) and the live rating chart; 13 a tree that unfolds (headcount by site); 14 the live
  budget chart and a circle filled to revenue 2026 against the plan of 150,000,000 (Fills to a figure); 15 a what-if lever; 16 four
  decision cards, each heading leading to its dashboard; 17 three circles filled to 2026's figures against the 2027 targets, live from
  the Targets page; 18 Thank you on the deep green ground; A1 the Sales tile "Revenue by product line and product" put on the slide from
  its menu (Put on a slide); A2 a ready-made "Process chain" with four texts.
- **Files**: `showcase/premium-deck/brenvo-2026-executive-review.pptx` (passes `tools/check-deckfile.mjs`), the same a slide per step,
  the PDF report (the presenter window was not captured). The backup holds both decks; the review link at **v19**.
- **Found while building** (for the owner's review; not sent to the coordinator):
  1. The cover's own words (Title, Second line, Presenter) are drawn in the theme's white, so on a white cover they cannot be seen, and
     left empty they fall back to "New presentation" and the company's name: the cover's fields hold a zero-width space and the words
     are texts of the cover (they can be changed like any text).
  2. A slide's title typed in the deep green on the editing screen shows in a mid green (#25913A) in the show; it reads well.
  3. Insert a figure lists the built-in pages first and stops at 60 entries: Brenvo's figures appear only when searched.
  4. A living block's road shows only the last eight months; a bridge compares the month before with the last month, not two years;
     the tree adds the country under each site and cuts long names ("Plant 1 Aveir..."); progress rings over the Targets page read
     "4 · 4%" for a rating of 4.34 (not used).
  5. A shape filled to a figure writes the figure in whole numbers inside it ("4" for 4.34) and its card's share stays at its first value.
  6. The live What changed chart draws "Up" in orange; the live budget chart's budget line is orange; the app writes alert captions on
     slide charts ("Dec 26 jumped to 13.28M, 1190% above...").
  7. The Shapes window has no "home plate" any more; elbow and curved connectors are in the window only (the deck uses straight arrows).
  8. The tile's menu lists slides by their titles under "Put on a slide", not by their names.
- **Open**: the owner's review on the review link; then the owner decides about the annual review ("Keep it until you approve"); once
  approved, tell section 17's coordinator (a new deck is in the backup that NV1 brought into the app).

### 2.3 On hold
- The swap of the example into the app: being built by the coordinator's NV1 (item 2.5).
- NF6 at the coordinator (faults 14 and 15, item 7); when it is on main: make the backup again so it names no real company, and
  check the budget colours.

## 3. Where things stand (19 December 2026, main #434; the app opened and checked on #436)
### 3.1 The twelve dashboards (read from `showcase/workspace-backup.json`)
| Dashboard | Data it reads | Saved views (the starred one first) | Tiles | Tabs (tiles) |
|---|---|---|---|---|
| Sales | `files/sales-orders.xlsx` (93,781 rows) | Both years; 2026 only, Flagship | 38 | The year 11, Products 7, Countries and channels 9, Dealers and customers 11 |
| Service | `files/service-tickets.xlsx` (38,698) | My view | 12 | one tile on no named tab (Main), Riders in 2026 5, Warranty and workshops 6 |
| Finance | `files/finance.xlsx` (5,043) | My view | 13 | Against the budget 8, Where the money went 5 |
| Production | `files/production.xlsx` (16,254) | My view | 22 | Output against plan 9, Quality 7, Plants and lines 6 |
| Marketing | `files/marketing.xlsx` (11,977) | Both years; Social only | 17 | What a euro brings 11, Channels and campaigns 6 |
| Suppliers | `files/supplier-deliveries.xlsx` (18,153; first as `build/supplier-deliveries-to-november-2026.xlsx`, then Newer file) | My view | 12 | Batteries in 2026 5, Every supplier 7 |
| People | `build/people-2026.xlsx`, sheet People by month (26,475) | My view | 16 | Who we are 6, Joining and leaving 6, Training and engagement 4 |
| People roster | `build/people-2026.xlsx`, sheet People (1,473) | My view | 5 | The roster 5 |
| Finance by department | `files/finance.xlsx`, from the template "Budget review" | (none saved: its 6 tiles are the template's) | 6 | the template's |
| Executive overview | Pasted figures (8 rows by quarter) | My view | 16 (7 shown live from other dashboards) | From the six dashboards 7, The year at a glance 9 |
| Targets for 2027 | Typed figures (3 rows) | My view | 1 | no tabs |
| How to | `files/sales-orders.xlsx` | Both years; Only 2026 (and the app's own "Standard", As built) | 172 | Figures and gauges 21, Columns and bars 21, Lines and areas 17, Pies and rings 14, Tables and pivots 17, Flows 21, Maps and points 12, The page 8, Gathering and arranging 10, Shapes, icons and lines 9, Controls, blocks, steps 11, Reading and presenting 11; a steps strip, the weather, the looks Team and Board |

Also in the backup: the deck "Annual performance review 2026" (14 slides, from "Agenda" to "Thank you" and "Appendix: what changed,
product by product", each with its speaker note; the show adds a cover first and a closing), the template "Budget review", the design theme "Brenvo",
the app's budget file `build/revenue-plan-2026.xlsx` (12 months, 150,000,000), and the arrangement of the deleted dashboard "How to,
part 2" (two saved views, 38 tiles each; no page shows it and no control removes it; sent to the coordinator). Every tile, tab, note
and slide was made by clicks only.

### 3.2 The How to
- One dashboard, the app's manual (the owner, 15-16 December): a tab per family of charts, a tab "The page" (texts on the page's own
  tools), a tab "Gathering and arranging" (capabilities new on main 17 December). Every tile's title names the one main thing it
  shows and is short enough to show whole at 1440 pixels; its note reads "When to use it: (the question a Brenvo manager asks and
  the decision it serves) Shows: (what the tile shows, only what it really draws) How: (the path of clicks)"; the first tile's note
  adds "Every How starts at Edit > Chart; to change a tile: Edit > click it."
- Coverage on main #440 (`feature-matrix.md`): **405 of 479 chart-and-option pairs shown; 35 the window takes but the chart does not
  draw; 39 the window refuses; 0 left** (main #450). On 16 December it was 244 of 443.
- Its alert band flags 11 on purpose (months under the plan, a limit, a target, amber examples): it teaches alerts.
- The radar tile "Radar of four bicycles" spills out of its card; the owner chose "Not now".

### 3.3 The numbers
- 16 December (`number-check.md`): the app reads the eight files exactly (52 totals agree to the cent); 322 of the 364 tile settings
  of the business dashboards worked out again from the data, all agree; nine words or settings put right by clicks (the owner: "Fix
  all as listed"), among them finance's 2026 revenue budget made the plan of 150,000,000 (the owner: "150 m everywhere").
- 19 December (`build/check-howto.py`): all 133 How to tiles with figures of their own agree with the sales file; on #440 after the
  new tabs, all 168.
- The annual review's slide 12 said "13% under budget" and "87% of budget" (the old budget); put right by clicks on 17 December: "Q2
  revenue was 9% under budget", "The second quarter reached 91% of budget; the third and fourth closed the gap" (finance.xlsx: Q2
  2026 36.8 against 40.6 million; Q3 3.1 and Q4 1.4 million above).
- `capabilities.md` (288 capabilities, 192 with a place in the showcase) was last counted on 16 December, before main's new
  capabilities; it is not up to date.

### 3.4 The one review link
- **https://claude.ai/artifact/TGSSsq4edRSVfKuosrFckM**: main's app with the whole example loaded on first open. **v19** on 20
  December (the artifact service's version 17), main #459, with the premium deck. One link only (the owner, 16 December: "I expect 'How to' and all your
  other dashboards to go into a single view"; the second How to link was deleted).
- **Since main split the app** (19 December: index.html and `js/...`): the packed page is 9.6 MB, plus 113 files of the app
  (7.9 MB). The artifact takes up to 23 MB a file and 255 files a publish.
- **To publish again** (the next tag is **v20**):
  ```
  git fetch origin main
  git archive origin/main site | tar -x -C <scratch>/today --exclude=site/snapshots
  python3 sample/brenvo/build/review-link.py <scratch>/today/site/index.html <scratch>/review/index.html v19 [<a part's backup>]
  APP_HTML=<scratch>/review/index.html node sample/brenvo/build/check-review.js      # 12 dashboards, 1 deck, How to charts, no errors
  ```
  then the Artifact tool: action "read" on the link first, and action "list" with scope "files" (a file main changed, such as the
  icons and the manifest, is refused until it is read or listed); then publish `<scratch>/review/index.html` with `url` the link, `root`
  `<scratch>/review` and `files` the paths listed in `<scratch>/review/files.json` (as a list of `{ "path": ... }`).
- Since main #458 the app carries `example/brenvo.json.gz`: the artifact refuses a .gz file; leave it out of `files` (the review link
  loads the whole example from the page itself; `check-review.js` passes without it).
- The publish warns that the page offers downloads, and that it names capabilities (db, dictation, downloads, sample) it does not
  declare: that is the app's own code, the same since v1; leave it. In the review viewer the app's own download buttons do nothing.
- A part's backup (`<state>/backup-<part>.json`) as the fourth argument makes a preview of work in progress (the owner asked for
  one on 16 December: "Can you create your preview Link, but do not start the build?").

## 4. How the example is made: the rules and the commands
- **Clicks only.** Every tile, tab, note and slide is made with the app's visible controls in a Playwright browser, as a user would.
  No engine call writes anything; no evaluate writes; no storage writes; evaluate may only read (`PORTAL.kpiLive.eng[key].list()`,
  `figs`). What cannot be made by a control is left off and written down with the reason and, where known, the app's file and line.
- **The app**: always main's latest build. Main moves fast (#307 to #436 in three days; it moved during single turns): fetch it
  again before a build and before a publish. Since 19 December the app is index.html plus `js/...`; extract the site folder
  (`git archive origin/main site | tar -x -C <scratch>/today --exclude=site/snapshots`) and set
  `APP_HTML=<scratch>/today/site/index.html`; `build/lib.js` `open()` serves the files beside it at `https://portal.test/`.
  Playwright and Chromium are installed in the cloud container. The agent proxy prints "portal.test: connect_rejected" after a run:
  harmless (a stray request of the made-up address the helper serves itself); nothing to allow.
- **The parts**: `node sample/brenvo/build/all-dashboards.js <part>` with `SHOWCASE_STATE=<scratch>/state` and `APP_HTML`. A part
  restores the previous part's backup (`<state>/backup-<previous part>.json`, Settings > Restore), does its work, and saves
  `<state>/backup-<part>.json` (Settings > Back up). `final` copies the last backup to `showcase/workspace-backup.json`. The order is
  `PARTS` at the top of `all-dashboards.js`; the last parts are `... todaydeck, howtoforms, howtoshapes, howtoctl, howtoread,
  howtocapsend, howtoopts, rename, rename2, renameshots, premium, premium2, final`.
  A part run again starts again from its predecessor's backup: a rerun is safe and redoes the whole part.
- **Starting in a new container** (the scratch folder is gone): `mkdir -p <state>`; `cp sample/brenvo/showcase/workspace-backup.json
  <state>/backup-premium2.json`; a new part goes into `PARTS` before `final`, with its branch in `part()`.
- **Never re-run finished dashboards**; a fix is a new short part. Commit and push after each part.
- **State files** in `<state>` (scratch): `not-by-hand.json` (what a part could not make: part, where, what, why), `pages.json`,
  `made.json`; the How to step's `howto-all.json` (tiles made, so a part run again skips them) and `not-offered.json` (copied to
  `sample/brenvo/not-offered.json` at the end). After a part is stopped half way, take its entries out of these files before
  running it again.
- **The files of `build/`** (all committed): `lib.js` (open, go, edit, restore, backup, `more` = a tile's three dots, `tile` = the
  chart window, `steps`, `pick`, `filterIn`), `dash.js` (`make(page, key)`: tabs, notes, pills, saved views, `shots`: every tab, the
  first also dark and at phone width), `how-to-dashboard.js` (the How to's first tiles, `WHERE`, `FORM`), `howto-all.js` (every chart
  type with every option, the tried refusals, `noteOf`, `views()` that saves both saved views again), `newcaps.js` (the latest worked
  example: collect, many charts, change into a chart, texts, `typeOn`), `latest.js` (bringing the example up to a new main: the
  page's words, every picture, the deck's pictures and files, slide 12's words), `numfix.js` (the number check's fixes),
  `audit-tiles.js` and `check-howto.py` (the number check), `feature-matrix.js`, `review-link.py`, `check-review.js`,
  `check-repeat.js`, the dashboards' own scripts (`sales-dashboard.js`... `executive-dashboard.js`, `annual-review.js`), the earlier
  fixes' scripts (`exec-fix.js`, `exec-rev.js`, `exec-send.js`, `finance-more.js`, `howto-more.js`, `theme-clean.js`, `editor.js`),
  and the scripts that write the build's own spreadsheets (`make-budget-2026.py`, `make-people-workbook.py`, `make-products-sheet.py`,
  `make-suppliers-earlier.py`, beside the `.xlsx` files they write).
- **The checks after a change**: `python3 -m unittest tests.test_names tests.test_oldnames tests.test_rules`; the number check
  (`SHOWCASE_STATE=<scratch>/new APP_HTML=... node sample/brenvo/build/audit-tiles.js`, then `python3
  sample/brenvo/build/check-howto.py <scratch>/new`); `node sample/brenvo/build/feature-matrix.js <main's templates>` (main's
  templates: `git archive origin/main templates | tar -x -C <scratch>/tpl`, then `<scratch>/tpl/templates`). The number check reads
  a tile's figures before its calculation: a calculation that shows nothing is only seen on the screen, so look at the pictures.
- **The data**: `python3 tools/make-fictional.py` writes the eight files (fixed seed, same bytes every time; `--check` prints the
  story's figures); `python3 sample/brenvo/build/make-budget-2026.py` writes the app's budget file.
- **The app's limits**: 40 tiles a tab (`MAX = 40` in `templates/views/lib/widgets/model.js`), 12 named tabs a page (`tabs.js`); a
  note 400 characters; Largest only 3, 5, 10 or 20; Show N 5, 8, 10, 12, 15 or 20.

## 5. What was learned clicking on the app (worked examples in `build/newcaps.js` and `build/latest.js`)
### 5.1 Dashboards
- **A tile from the chart window** (`L.tile`): Edit > Chart (`#ed-tool-chart`) > "A new chart" > `#ed-chart-make` ("Place the
  chart"); the form `.wg-form[data-form]`, then each row `#wg-f-<key>`; `#wg-ok`. A row the window turns off throws in `pick`; the
  refusal goes to `L.CANNOT`. Read the tile back after making it (`eng.list()`): its note is written from what it kept.
- **A setting kept is not a setting drawn**: Order by name and Show N were kept but not drawn on several forms (the tree map, the
  sunburst, what changed, the box and whisker, the slicer, the histogram, the bubble); read the drawn labels or look at the picture
  before a note or a title promises them. A funnel and a Pareto take the A–Z click and keep Largest first (`lines.js:59`).
- **A note** (three dots > Add a note, `D.note`; the menu says "Change the note" once there is one): within 400 characters; it says
  only what the tile shows. A text has no three dots on the page; its panel's "Note" (Leads to > "A line under it") is kept but shown
  nowhere.
- **A text** (Edit > Text on the insert bar): a new text reads "Your text"; the first click chooses it (the right pane opens and
  narrows the canvas, so the text moves): measure it again, then the second click opens it for typing; Ctrl+A, type, Escape. A text
  beside a tall chart is as tall as it, its words at its top: click its first line; scroll it clear of the insert bar at the foot.
  Read its words back after a short wait (a read while it redraws comes back empty); the backup is the sure check.
- **Tabs**: "+ Tab" beside the tabs over the page (`#wg-tabadd`, then `.wg-tpop .wg-tin`, Enter); rename by a double click on the
  tab's name; the editing screen has no tab strip on the left any more. A tile moves with three dots > Move to a tab.
- **Saved views**: the starred view follows the page; any other saved view keeps its tiles of the day it was saved: save it again
  over its name after every change (`howto-all.js` `views()`: 2026 in the month pill for "Only 2026", none for "Both years").
- **Live tiles** (Send to > Show on, the basket, "Live from their source"): they keep the settings of the day they were sent; a tab
  holding them is drawn once per live tile on its first drawing (item 7): take pictures after visiting another tab and coming back.
- **Add a chart**: source chips (`.pz-back button`, "Sales 37"), charts as `button.cz-c` with `aria-checked`; a card's text includes
  its preview's labels, so match a column card by `innerText`; it opens on the source used last: pick the chip first; Escape does not
  close it, Cancel does; many ticked, "Live from their source" or "My own copy", then "Place N charts". The first company's built-in
  pages (Chargeback, Projects, People, Ops KPIs) are among the sources: never use them in the example.
- **Change into a chart**: Edit > choose a text > `#ed-hchart` > a source and a chart > "Put it in its place"; the chart keeps the
  text's id. A column card takes the first measure (Channel gave units by channel, not revenue): check the measure before the note.
- **The basket**: three dots > Collect; `#portal-basket` > `#bk-here` ("Add to this dashboard") puts the pieces on a tab "Main" it
  makes; move them with Move to a tab (the empty Main goes away). The pieces come in as live tiles; `#bk-empty` empties the basket.
- **The top bar on #434**: Edit, Present, Download (`#dl-as-html`, `#dl-as-pdf`, `#dl-as-deck`, `#dl-go`; "information only" is
  gone), Everything on this dashboard (the eye list: up, down, an eye, Done), Saved views, Needs attention, Actions and decisions,
  Review, Full screen, light and dark, Settings, Help, Add to this page (the Add pill: Text, Shape, Table, Chart, Blocks, Steps,
  Controller, Picture, Icon, Hand), Upload a budget. The editing screen's top line: Back, Undo, Redo, Copy the look, Everything on
  this page, Save as…, Done, Properties, Help. A tile's three dots: Change this chart, Figures from…, Move to a tab, Send to…, Put on
  a slide, Collect, Put it on a website, Add or Change the note, Move earlier, Move later, Download, Remove from this page.
- **Restore**: Settings > Restore opens the Bring in window ("Drop a file here, or choose one", `#bi-choose`); `L.restore` handles
  it and the older direct file chooser.
- **New on #434, seen**: the app writes health captions on figure tiles by itself ("Beats", "Trembles", "Breathes") and frames tiles
  amber or red with their alerts.
### 5.2 Slides (from the deck's slide 12 and its pictures, 17 December)
- The slide strip `#ed-strip li` counts the cover first; choose a slide by its name (`.ed-tn`, for example "Money" for slide 12).
- A slide's text exists several times in the page (the strip's thumbnail, a layer behind): choose the copy that lies whole inside the
  editing screen's slide area (`.ed-over`); two clicks, Ctrl+A, type, Escape twice, a click away to keep it.
- The show: `#portal-present`, ArrowRight, `.pz-label` names the slide; the presentation file: Download > `#dl-as-deck` (with
  `#dl-steps-each` for a slide per step) > `#dl-go`; the PDF report: `#dl-as-pdf` > `#dl-go`, then the print frame's `srcdoc`
  printed by the headless browser. Deck pictures at 1920 by 1080.

### 5.3 Slides on main #458 (from the premium deck, `build/premium-deck.js`)
- Blocks: `#ed-tool-blk`, the card `button.cz-c:has(> b:text-is("<name>"))`, "Place the block", then the chart window in a shadow layer
  (Playwright locators reach it; `document.querySelector` does not): `#wg-f-from` (select a page key), `L.steps`, `#wg-f-title`, `#wg-ok`.
- A block's Motion card: `#ed-mo-by` > "A new slider". A chart's Play through time: card `tplay`, switch `#ed-tp-on`.
- Shapes: the quick menu (`[data-do=sh-rect|roundRect|ellipse|...|line|arrow]`); everything else in the Shapes window (`[data-do="shapes"]`),
  cards `button.cz-c[data-sh=...]` or by their words ("Side band", "Process chain"), "On" for Fills to a figure, "Place the shape".
  A filled shape: card `shfig`, `#ed-o-kffrom` (the chart window; type a title), Target `#ed-o-kftg`.
- Steps: `#ed-tool-steps`, the card "A strip of three steps", `#ed-sg-make`, then `#pn-add-steps`, `#ed-stn-N`, `#ed-stc-N`.
- Live figure in a sentence: Text, `#ed-figin`, search `#ed-fig-q`, a `#ed-menu button.mn-r`. Picture: `#ed-tool-pic`, `#bi-choose`.
- Table: after typing, a click on the table and `#ed-hlchart` makes the linked chart. Looks: card `looks`, `#pn-add-looks`, drag.
- The cover: `#ed-de-cover`; fields `#ed-w-title`, `#ed-w-line2`, `#ed-w-by`; ground `#ed-end-ground`. The deck's name: `#ed-ctx-name`.
- Put on a slide: the tile's three dots, `getByText("Put on a slide")`, then the slide by its title.
- Give every text its height (`E.text` with `h`): a text of several lines is otherwise cut at its first line. Keep titles to one line.

## 6. The owner's expectations, in the owner's words (this work; the full record is observation F1)
- **Every choice is a selectable prompt**, the recommended option first; answer the owner's questions before proposing; before
  building, say what will be visible; capture requirements in `docs/observations.md` in the owner's words and build only after
  "start building"; end every piece of work with next steps as a selectable prompt; say when it is time for a new session.
- **Clicks only, and what a user can build** (15 December: "did you build a dashboard with the capability or feature that does not
  exist in the application? Meaning, the user should be able to build the same. Only then does that capability exist." Chosen:
  "Prove each tile by hand").
- **The latest app, always** (15 December: "Why is your preview showing me in the older version of the application?"; 16 December:
  "Can you make sure your preview is showing the latest version of the studio?"; 17 and 19 December: "Main has moved a lot. Can you
  update the how-to, your dashboards, and presentation with the latest main?"). Before a review, fetch main again and build on it.
- **Perfect numbers, every chart, every option** (16 December: "Fix any issues on the dashboard. Make sure numbers are perfect, there
  is no mismatch, all charts are covered, and all options are covered... this will be the example dashboards"; chosen "How to only",
  "Every tile against files", "150 m everywhere").
- **The How to's notes** (16 December): "Norvelo's case only" (the business context is the question a Brenvo manager asks and the
  decision it serves); "First in the tile's note" (When to use it, Shows, How); "Yes, each time" (every new capability gets a tile).
  Titles short enough to show whole; a note says only what the tile draws.
- **One review link**, its version raised on each publish; a preview of work in progress when asked ("Can you create your preview
  Link, but do not start the build?"); "Pause" means stop the running build at once (16 December; the half-made part was dropped and
  run again later).
- **App faults**: "Send to the coordinator, but not as a multiple list. List everything, all your observations in detail, and send
  one consolidated list to the coordinator" (16 December). Findings after that list go only on the owner's word (19 December: "Yes").
- **The premium deck**: item 2.2. Its gaps: "Ask me each time".
- **Sessions**: one session per step; "If you start a new session, close the existing session" (16 December): once the next session
  is started and everything is pushed, archive the old one (claude-code-remote `archive_session`). And (19 December): "Make sure the
  guidelines to the new session are not based on your memory..." (the head of this file): before handing over, everything goes into
  this file.
- Short parts, each committed and pushed; never merge, never a pull request unless asked. The owner often writes from a phone and
  sends screenshots marked in red: look at what the mark shows; read a garbled sentence by its most likely meaning and say how it
  was read (19 December: "Can update Dashboard cm axed latest main logic" was read as "update the dashboards and the How to to the
  latest main").

## 7. App faults and section 17's coordinator
- **The coordinator's session changes often**: part 3 (session_01R7sWULEtAWEnFodadF38Ni) and part 4
  (session_01R7sWULugJHgvTi48mrhpe3) are archived; on 19 December it was **"Coordinator: section 17 (part 8)",
  session_01R7sWUNPsiKFvPAykJM5BUT**. Find the newest "Coordinator: section 17" with claude-code-remote `list_sessions` before sending.
- **Sent**: the one consolidated list (`consolidated-list.md`, 25 items) on 17 December to part 4; the later findings on 19 December
  to part 8 (with the owner's "Yes"):
  1. A dashboard with live tiles of other dashboards draws a tab once per live tile on its first drawing: the Executive overview
     opens with its first tab drawn 8 times (the page 24,908 pixels tall); seen on every main from #295 to #436 (`check-repeat.js`).
  2. A text's Note line is kept in its panel and shown nowhere.
  3. The basket adds to a new tab "Main", not the tab shown.
  4. A new text starts as "Your text".
  5. Add a chart opens on the source used last.
  6. A correction: a text from the chart window is a text box since #316, its Text stands kept as its alignment.
- **Waiting at the coordinator**: NF6 (fault 14: a month on the wrong side of its budget drawn green, `forms.js:130`; fault 15: the
  app writes the first company's name into every new browser's activity, carried into the backup: today one of the backup's two
  activity entries). The coordinator (16 December): "NF6 is on hold until group OL (unification) is merged... After OL, nothing new starts until the owner has talked it
  through with me." Not checked since.
- **Noticed, not sent**: the Executive overview's live "Targets for 2027" table shows a "Share" column (70%, 26%, 3.7%: each target
  as a share of their sum), which reads oddly for targets; it was there on #307 already.
- **Known not makeable by hand** (earlier hand-overs, not checked again since 16 December): Largest only other than 3, 5, 10 or 20; a
  colour scale on a plain table; In words with a calculation; what if on small charts; a link tile's words; dragging a tile by its
  title; a dashboard as a presentation file of its tiles; clicks on drawn shapes in the show; sections of a presentation.

## 8. The step's end (every step of this work)
1. The parts done and pushed; `final`; `sample/brenvo/not-offered.json` copied from the state folder when the step touched it.
2. The checks (item 4); the pictures looked at (a tall picture can hide repeated boards or a picture taken mid-drawing).
3. The review link at the next version, checked with `check-review.js` before publishing, the link read before publishing.
4. This file, `README.md` where it names files, and observation F1 brought up to date; committed and pushed.
5. A report to the owner in plain words (what was done, what was found, what is not done) and the next steps as a selectable prompt.
6. When handing over: start the next session with a short brief that points here, check that it runs, then archive this session.

## 9. History (sessions and commits on `claude/fictional-data`)
- Before 16 December: the eight files, the dashboards, the annual review (observation F1); session_01R7sWUNntonK4mFQijtppCf: the
  number check and its nine fixes (`fdf370e`..`008d4bc`, the review link at v10).
- session_01R7sWUKMS2s3o86vv6x5pbA (16 to 19 December):

| Commit | What |
|---|---|
| `77e9e9c`..`d691f47` | Every chart type with every option on the How to: `build/howto-all.js`, `build/check-howto.py`, 51 tiles, the matrix's new columns, `not-offered.json` (16-17 December; paused once on the owner's word; previews v11, v12) |
| `1b20c6d`, `7b89053` | The consolidated list for the coordinator; the hand-over at v13 |
| `dab11e5` | The example on main #317: `build/latest.js`, The page's tabs sentence, slide 12's figures, every picture and the deck's files, v14 |
| `83db1a1` | The capabilities new on main on the How to: `build/newcaps.js`, the tab Gathering and arranging, v15 (main #318) |
| `9b04375` | The new findings sent to the coordinator's part 8; the scripts on the split app (main #433) |
| `b98b722` | Observation F1: the premium deck's requirement and the owner's four choices |
| `3614f59` | The example on main #434: two How to texts, every picture, the deck's files, the review link at v16 with the split app |
| `5915fe3`, and this hand-over | What was learned clicking on today's app; this file written again in full; `check-review.js`, `check-repeat.js` |

- session_01R7sWUKGVNdTPkBAEFbgz1J (19 December): item 2.1's first two parts, Brenvo chosen, its first logos.
- session_01R7sWUMi4paRQRvQWSdJLWY (19 December): the updated logos (`3206d04b`); item 2.1 finished on main #440 (`f14eade5`,
  `a88141b6`, and this hand-over), the review link at v17; the owner's wish to merge the example for every user and as the testing
  baseline (item 2.5); the rename's two choices (item 2.4).
- session of 20 December (main #458, #459): the premium executive deck (`build/premium-deck.js`, parts `premium`, `premium2`), its
  pictures and files, the review link at v19, and this hand-over.
- session_01R7sWUJa9VVa5T76rPizero (20 December, main #450 and #453): the How to's last 9 options (`a3118b11`), the rename to
  Brenvo by clicks and on the branch (`bc3ee3b1`), every picture and the deck's files again, the coordinator told (NV1 was already
  bringing the example in), the review link at v18, and this hand-over.
