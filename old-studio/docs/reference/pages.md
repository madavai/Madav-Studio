# Pages and views: one page many views, the KPI pages: reference

Word for word from the instruction file as it stood before step RS1 of `docs/plan-restructure.md`, then kept up to date by each step. The rules in short, with the paths they apply to: `.claude/rules/pages.md`.

## Before adding or changing a page

**Read `docs/presentation-guidelines.md` first.** It holds the owner's rules for how every page looks, in normal mode and
as a slide: one common template, the same font, colours, tiles and alignment on every page. A new page follows it from
its first version and gets no format of its own.

## One page, many views

The whole portal is a single page. The owner's rule: **clicking never opens a new tab or leaves the page**,
and Back and Forward always work.

- Every view is part of `site/index.html`. Moving between views only changes the `#name` in the address.
  Links between views are `href="#name"`; never `target="_blank"`, never a link to another HTML file.
- The shell (`templates/shell/`) owns the bar on top: Back, Forward, the trail of where you are, and five icon
  buttons: Present, Download, Edit (a pencil: edits the page that is showing; pages show no edit
  buttons of their own; while editing, Undo, Save and Cancel are icons beside the pencil; since plan step S12b it opens the slide's editing screen on a slide of one's own and on a page of slides, where it alone opens it), the theme switch and Settings (text size and font, kept in the browser;
  the owner will add more settings there. **The fonts: the theme's reading font is the standard; Poppins and Segoe UI stay as choices** (see "The theme"; the owner earlier: "just keep Segoe and Poppins"). The portal carries Poppins inside the page (a reader's choice; once the slide template's font): `assets/fonts/`, `engine/build/fonts.py`; Segoe UI is a system font, **drawn one weight step heavier than the stylesheets say** (the owner: "the weight is less... proportionally increase": 400 -> 500, 600 -> 700; `bump` in `shell/` reads the steps from each stylesheet's own rules)). The owner's rule: **on a page, Present and
  Download act on that page alone** (present it as one slide; download it as HTML or as a presentation program); on the front page
  or a section they act on the portal, each in its own window with the list of pages (tick, drag or arrows): **Present** offers
  presenting only (Start presenting; the deck is kept); **Download** offers HTML or a presentation program for the pages ticked there (all ticked
  each time it opens; the deck is not changed) and no presenting. **HTML and a presentation program are kept alike:** both ask for the cover's
  title, presenter and date, and both open with the default design theme's cover and end with its closing slide (the house's own
  Cover and Closing unless the theme designs or uploads its own: see "The slides' own package"). The HTML file carries
  `data-pages="a,b,c"` and `data-cover='{...}'` on `<html>`: it holds those pages only and is a presentation (cover, pages, closing
  slide, with the arrows) on a wide screen; on a phone it shows the pages with Previous and Next in the bar. **A cover or a closing
  slide that is a file of the theme's own is drawn exactly as its file has it**: its background, its fonts, sizes and places, and
  whatever it draws there (an emblem, a word, a logo), standing still unless it has animations of its own. The owner rejected a
  cover with the animated emblem and other fonts ("don't recreate your own design").
  **It is read by general rules that name no shape** (`special`, `one` in `templates/brand.js`; drawn by `slideOf` in
  `present/`): a slide with its layout and master, by
  the presentation format's own rules: what shows (the slide's shapes; the layout's and master's unless hidden; a placeholder only with text;
  nothing that lies outside the slide; a box of the background's colour that masks something of the master goes with what it
  covers), where (a placeholder's place from its layout), and how (fills, gradients, outlines, shadows, theme colours, groups,
  free forms, pictures, text on a circle, and each text's font, size and colour down the same chain a presentation program follows). The
  cover's title placeholder takes the deck's title and the first other text placeholder the file leaves empty takes the
  presenter and the date, **found by what a placeholder is, never by its name or index** (the roles "title" and "by").
  **a presentation program's common forms are drawn as themselves** (audit 2.3;
  the owner chose "the common ones", "tables drawn, charts as box", "both" fills): `preset` in `templates/canvas/` (the reader
  of an uploaded slide in `brand.js` draws by it), each by the presentation format's own definition and adjustments (`adjusts`); a picture fill
  is cut to its form, a pattern fill drawn in its two colours, a table by its own table style. A form the reader does not
  know and a chart are drawn as their box and named (`plain`; under the file on the editing screen: "Drawn as a box: …"). **The
  build's reader (`engine/build/draw.py`, `slides.py`) was deleted by plan step D2** after its drawings of the test files were frozen
  as `tests/templates/golden/*.json`: `tests/test_brand.py` holds the page's reader to them, reads every file with each shape
  renamed and gets the same drawing, and reads a small file of nobody's. A new form is a branch of `preset`, a line of `FORMS` in
  `tests/decks.py` (`tools/make-formdeck.py`) and a look at LibreOffice's rendering beside it; a golden is written again only on
  purpose. On a dark ground a closing slide with no picture of its own is dressed by the same rule as the presentation file
  (`dressSpecial`: below 4.5 to 1 becomes white, a dark picture is shown in white, the rest stays). **Never look a
  shape up by its name**; a new need is a new general rule in `brand.js`. Compare a slide with a rendering of its file
  (`soffice --headless --convert-to pdf`) side by side after any change. The slide's control bar has a **full-screen button**
  (also the F key); leaving full screen with the button or F keeps the slide, Escape leaves the presentation.
  A one-page HTML file carries `data-only="<page>"` on `<html>` and stays on that page. The owner removed the Side-by-side view (the list of pages on the left took too
  much room): do not bring it back. **"Edit tiles" is gone since plan step S12b** (a section's page is a page of slides: the pencil there opens the editing screen, where a tile's name and the section's are typed; a tile's three dots have Rename… for its name and text, a section's tile on the home for its name, heading and question: see "One experience for every presentation" under "Design themes"); page names changed earlier are kept
  (`PORTAL.shell.labels`, in the browser and in the artifact's database, `pages/labels`). It keeps its own history of visited addresses so its buttons work
  the same in a browser tab and inside a Claude artifact; the browser's own Back and Forward work too.
- Each view mounts into its own shadow root, so one view's styles and ids cannot collide with another's.
  A view is `PORTAL.view("name", function (root, ctx) { ... })`: look things up with `root.getElementById`,
  never `document.getElementById`; append overlays to `root`, not `document.body`. In view stylesheets,
  `:host` is the view (not `:root`), and the theme is read from `:host([data-theme="dark"])`.
- `ctx` is what a view gets from the shell: `ctx.data(id)` (its data block), `ctx.offer(filename, data, type)`
  (hand the viewer a file), `ctx.provide(id, fn)` (current data for Download HTML), `ctx.active()`.
- A new view needs: a script in `views/`, a stylesheet in `styles/` (or reuse `portal.css`), its parts listed
  in `shell.html`, a route in `ROUTES` and an entry in `VIEWS` in `shell/`, and a data module in `engine/build/`.
- The one exception is `site/chargeback-detail.html`, the owner's own stand-alone page. It is a separate file,
  opened in the same tab, with a link back to the portal.

## Rules

- **One hero on every page** (the owner: "the hero section should be consistent in terms of spacing. Each
  page has to complement each other"): the way back, then the title on the same line of every page, in one size and weight (34px at most,
  400, the text colour since step N1), on every dashboard. The title starts at the top
  of the head (`.xp-head{align-items:start}`), not in the middle beside the emblem.
- **One common template for all pages** (the owner: "same font, same approach, aligned to each other, complementing each other;
  I don't want each page having its own format"). A page may be realigned or rearranged to use its space better, so that its slide
  is readable; its sections stay in tiles. Done on every page; `docs/presentation-guidelines.md` lists each slide's size and
  how the full pages were reframed. A slide carries content, not navigation (chapter strip, "More detail" links, tabs).
- **In any table a figure is right-aligned under its right-aligned heading, also when it is a button**, and an
  amount of money carries its currency's sign (see "Money"). (Said of the Run Support block, which left with step CL8; the rule holds for every table.)
- **The owner has lifted the rule against pie and ring charts**: "Remove the exception of not having a pie chart. Allow all possible chart options" (said of the support team's chart, which left with step CL8).

- **A page's filters on one line (plan step U16; observations 124 and 131)**: a page's filters stand as wide as their words; when the first line is full they go on a second and a third (step CL6, observation 479, the owner: "when there is one first line that is full, show it on the second line ... not as scrolling"; from a tablet's width up, in a downloaded file too), a phone keeps one line that is swiped (`rf-scroll`, the app's one helper `PORTAL.rowfit`), a filter's list opening whole over the page; nothing on a page scrolls the page sideways.
- **Beside a dashboard's Upload, its source's folder (plan step U17; observations 125 and 127)**: on a dashboard
  the page's first line (beside "Your documents", where its file and Restore are named) holds Watch a folder, or Choose
  from my drive, or the folder it watches, for the source the page draws on (`PORTAL.shell.pages.here({ page, board })`); a page asks it,
  never decides it. A dashboard of tiles sent from others (My dashboard) says "Figures from: …" there, each source a link, and has no
  upload; a mixed one says "Also figures from: …" beside its own source's control.
  (Since step DA3c4b the line holds "Open in Data Factory" and "Figures from: …" alone: no Upload, Folder, Drive or "Watching …" stands beside a page's or a dashboard's title; they stand on the source's own page in the Data Factory.)
- **No special My dashboard (plan step U18; observation 126, "Delete from the code")**: the view `mine`, its script `views/mine.js`, its
  address `#my-dashboard` and its route are deleted. A dashboard of tiles sent from other dashboards is a page of one's own (`#page-<id>`,
  `sent` in `portal.pages`) drawn by `views/sheet.js` as My dashboard's page was (the engine with `bare: true`, its head "KPIs of any
  dashboard, side by side", "Figures from: …", Remove this dashboard); a page with no section leads back to the home ("Your documents").
  What My dashboard listed (the pages from files, "+ A page from a file") is reached on the home (each a dashboard) and by New dashboard >
  Bring your figures, and in Sources.

## No "Your documents" over a dashboard's or a presentation's title (plan step DT1)
The owner (15 December 2026, observation 233): "Some tidy-up activities: Remove the side tab option. Against, in front of the title, always provide tab options with a plus tab. User can click there and add more tabs. That's why. Second, remove that back arrow. Your documents: it's a duplicate, as we already have a back arrow on the top. Move those two icons as shown, next to the folder and cloud icons, and keep that in the same row as the title. Now that you are removing your documents arrow, move the title above the title tabs, and the icons on the right side remain aligned." And observation 234, with a screenshot of the presentation "Practice" (a red box round "Your documents" before the title, a red box round the filters icon at the right end of that row, a red arrow from it to the top bar left of the pencil): "Also, in slides, make these changes." Chosen: "Your documents" "Delete from the code" on both; the presentation's icon "Top bar, before the pencil". So a dashboard (one from a file, its empty state) and a presentation's page draw no way back of their own: the bar's Back and the trail do it. A dashboard's title stands on the page's first row (its tabs and actions beside it, the KPI engine's reference); a presentation's page has its title and its count alone under the bar, its eye list on the top bar first, before the pencil (`#portal-eyes`, `PORTAL.barplan`'s `eyes` on the kind "deck", the page's editor's `eyes()`).

## One kind of dashboard (step OL-SD, observation 283)
The owner (16 December 2026): "When I'm trying to create a dashboard using existing KPIs, why is it going into my old dashboard screen?
It is supposed to take me to the existing dashboard, where we can choose tiles or existing data from the already uploaded and available
options", and "it's also important that this old code is removed"; dashboards already made that way: "Removed, start fresh".
- **A dashboard of sent tiles is deleted from the codebase**: `pgSentNew`, `pgSentData`, `pgSent`, `sentDraw`, `PORTAL.shell.pages.sent`
  and `sentNew`, the engine's `bare` and `parts` of a board (`env.bare`, `env.parts`, `MINE`), its page, card, words, styles and
  checks. Never bring a second kind of dashboard back (the guard of OL-6 fails on one).
- **An empty dashboard is an ordinary one with no file** (decision 2700): the same line of `portal.pages` (`file: ""`) and the same
  record `page:<id>` of the browser's store, a table of no column and no row (`pgEmpty`, `pgBlank`), drawn by the same `H.page` of
  `views/sheet.js`. Nothing says what kind it is: a rule that must know asks what it holds (`PORTAL.shell.pages.none`, `o.none`: no
  column). So it is no source in "Figures from", it has no Upload of a newer file, no Add a column, Link or Column kinds, no "Built
  at once" note, no line of rows and no About this data; its tiles take their figures from other dashboards or loaded data
  ("Figures from…", "Send to…", the picker); its page says "Figures from: …" as every dashboard of one's own does where tiles come
  from elsewhere (`PORTAL.shell.pages.here` with `acts: false`), and says in one line how to add a tile.
- **It opens on its editing screen** (`pgEdit`): its address first, then the pencil's own way in once it is the page that shows.
- **One kept before is removed as the app opens** (`sentGone`), with its tiles and every value the home kept of it (`pgRekey`), also
  after a backup is read; no other page is touched. The one-time move of an old My dashboard (`mineMove`) makes an ordinary empty
  dashboard holding its tiles.
- **The assistant on any dashboard**: a part (`kind`) and a chart of another page's figures (`from`) on every dashboard, where only a
  dashboard of sent tiles took them.

## The dashboard notices (group FR-N: plan row F21; decisions 4010 to 4019; health as behaviour, plan row BL2, out of the code by step CL7)
- **The owner (observation 163, second round, Seeing)**: "The dashboard notices" (rules spot a spike, a broken trend, a record; the
  tile pulses and says so); (274) one code for slides and dashboards.
- **One rule, `PORTAL.notice` (`templates/notice.js`, pure but its drawing; `tools/check-notice.mjs`, `tests/test_notice.py`)**: a
  chart's figures are its page engine's (`figs`), its whole month by month (`tot`). `find`: the last month more than 2.5 standard
  deviations and a fifth from the mean of the months before it (three at least) is a spike or a dip; else above or below every month
  before it (five at least) a record high or low; else three changes at least in one direction just before it and the last against
  them a broken trend. `pick`: a chart over months (`timed`: grouped by month, a line or an area) says its whole's; any other its
  strongest member's (earlier kind, then further from its average), else its whole's. A notice is said once in a place: on its first
  chart over months, else its first chart.
- **Said in words**: a line under the chart's head, by the register's frames (`nt…`, three languages), whole on hover; the
  notice pulses three times; with reduced motion nothing moves and a mark stands before each line.
- **Where**: a dashboard's tiles read or presented (`board()` in `widgets/reading.js`: a chart tile, a chart of another source, a
  standard tile), a slide's live charts read or presented (`noticeLay` in `views/lib/slide.js`, then the charts fitted again);
  never on the editing screen or behind one (`#ed`), never for a board the engine draws under a slide's lens, never in a downloaded
  file (not in the playing slice); nothing is kept.
- **The line's step under the head (step FX18)**: a tile is a grid whose gap stands between its head and the line (12, a funnel's 8). A tile that carries the
  very class of its drawing (`wg-pie`, `wg-map`, `wg-gauge`, `wg-spark`, `wg-radar`) stands as a block and has no gap: there the line keeps 8 above itself, by one
  rule word for word in both stylesheets. A new form whose tile and drawing share a class is caught by the walk's block "FX18", which measures every form.
- **Admin Control**: the core row `notice` (group `move`, Slides and Dashboards on); a switch off stops the reading and
  the motion; nothing was made, so nothing else changes (observation 333).
- **The line speaks of the figures its tile is drawn from (step FF3, 26 December 2026; observation 553, point F698; decision 10199)**. It replaces
  "a chart's figures are its page engine's (`figs`)" and "never in a downloaded file" above; the rule's borders (2.5 deviations, a fifth, five, three) stand.
  - What was wrong: a member's months without a row stood as 0 and were counted as months, so the example's "Revenue against budget, by quarter" said "Dec 26
    jumped to 13.28M, 1190% above the average of the 23 months before" where its own rows give 14.8%, which is nothing that stands out; and a chart of
    another source spoke of all its data while its tile stood under this page's filters.
  - **The figures**: `noted(it, L)` (`widgets/noted.js`) runs the one drawer dry up to the lines it would count (`SEEN` in `draw`, `widgets/kpi.js`): the tile's
    own filter, the page's, a chart of another source under this page's (`under`, `overOf`), a level gone down to, a controller followed, without a colour
    put away on the legend (`ntShown`), as the chart's totals leave it out. Never a count of its own.
  - **What is compared**: (a) over time, by day, week, month, quarter or year, the last period against those before it, in the words of its period ("Q4 26 jumped to
    40,389, 102% above the average of the 7 quarters before", `ntB…`, `ntC…`, `ntQ`, `ntW` in the register); (b) a year beside another: the last period of the
    last year against every one before it, in all the years; (c) by a name, a column such as "2026 Q4" typed in the file too: each member's last month
    against its own months, the strongest said, else the whole's. A calculation is the chart's own; a running total and a year to date only climb and say nothing.
  - **A period that has no row is not there** (null, never 0, in the average, the count and "the months before"); a 0 in the data is a 0.
  - **A last period that is not over: what is high already is true already, what is low waits.** A count, or a sum of a measure whose rows hold nothing below nought anywhere in the source, can
    only grow until its period ends (`ntGrow`): such a period may say that it jumped, is a record high, or broke a fall, over or not; a drop, a record low and a rise broken wait until it
    is over. An average, a rate, a smallest or largest, a measure with figures below nought, a figure worked out from others or a calculation says nothing of a period that is not over.
  - The last period comes first, for the whole chart and every name of it. Only where nothing may be said of it does the line speak of the one before (`late` and `up` beside the figures, read by `find`), but never calls that a record where a later period on the
    chart stands beyond it: "Nov 26 is a record, 28,442" is not said beside December's 28,598. Then the next rule speaks, or nothing: no sentence is better than an untrue one.
  - **When a period is over**: `PORTAL.notice.over(stamps, g)` gives the last period
    that is over: the last one itself where it reaches its calendar end, or where ending so early is usual here, at least two of the earlier periods and at least one in ten of them
    having ended as early or earlier and short of their own end; else the one before it. "As early" is told by the months left to its end, then by the day itself (the 1st of every month) or
    by the days left (the last working day). So months that end on a Friday, a shop shut on Sundays and a file with one date a month speak, and one short week at Christmas is no custom:
    a week read on its Wednesday says nothing of a drop. Nothing goes by the clock.
  - **Over for the measure the line speaks of**: only rows that hold a figure of it count as reaching anywhere (a typed 0 is a figure, a blank or a word is none). A file with its Budget to
    December and its Actual to July has a finished third quarter for the budget and not for the actual. A figure worked out from two measures is over where both are (`ntBases`); people, IDs
    and rows counted go by every row. Asked of the whole source (`ntLast`), never of the filtered rows: a client who bought nothing in December has a finished quarter. Only a filter on
    time can leave a period in part (`ntSpan`, `ntCut`: a quarter with two of its months chosen), asked of the whole source under that filter alone.
  - **A name with few months**: the strongest is found by the same borders for every name, among the first twelve in the chart's own order, so one with fewer than three earlier months that hold a figure says nothing, and a record needs five;
    "the {n} months before" are that name's own. The kind first (a spike, a dip, a record high, a record low, a broken rise, a broken fall), then the further from its average, then more months.
  - **A per cent only where the average stands for its figures**: the average before is at least half of their average size, signs left out. 100, 120, -5 and 110 average 81, so 900 is
    "1008% above"; gains and losses that cancel out average near nothing, and a per cent of that says "6027% above": there the records and the broken trends speak, or nothing.
  - **The downloaded page** works it out from its own rows by the same rule (`notedOf` in `viewer.js`; what the app alone knows goes along as `noted`: `over` and `grow`); its words are English,
    as the page's are. A new form, period or filter a tile can have goes into `tools/notices-check.js`, which works every line out by a way of its own.
  - **The same rule elsewhere**: the remarkable's steps ("fell the most", `no` beside a member's months in `figs`) and "Largest change from … to …" (`insights`) say nothing of a
    member with no row in one of the two months.

## A tile that lives anywhere (group FR-S: plan row F31; decisions 4130 to 4145; the weather of the business, plan row F32, out of the code by step CL7)
The owner (observation 163, the second round, Reach): "A tile that lives anywhere" (one live tile in a website or an internal page; needs the web address). Chosen, every one, "nothing
set aside"; section 22: "Every one by fixed rules, no model in the loop; on slides and dashboards where it fits".
- **One pure rule, `PORTAL.anywhere`** (`templates/anywhere.js`). A chart's description as another page reads it (`from`, `kpi` or `std`,
  `name`; a dashboard's tile by `landOf`, the rule Collect uses; a slide's chart as it keeps it), cleaned to plain values, written as
  base64url in the app's own address (`?tile=<code>`). The app at that address shows that one chart alone (`html[data-anywhere]`), drawn
  by the KPI engine's one drawer `PORTAL.farNode`, and loads itself afresh every thirty minutes while seen. The code to paste is an
  `iframe` (Small 360 x 240, Medium 560 x 360, Large 800 x 480, its title escaped). Only at the web address (https, not a downloaded
  file, not inside the Claude app); a chart from a file loaded in one browser has no figures there, and the window says so.

## A lens you drag (group FR-O: plan rows F22 and FX2; decisions 4160 to 4169)
- **The owner (observation 163, second round, Seeing)**: "A lens you drag" (a glass over any tile shows the same figures another
  way); (observation 174, X5) a lens (another layer inside it); the plan's row FX2: "the pointer over a chart shows a second layer
  inside a circle (last year, budget) ... one rule with F22 (a lens you drag)"; (274) one code for slides and dashboards.
- **One rule, `PORTAL.glass` (`templates/glass.js`, pure but its drawing; `tools/check-glass.mjs`, `tests/test_glass.py`)**: named for
  the glass, since "lens" is the engine's word for a chart's view. `way(d, A)` makes a chart's description again
  a year before (`stands`: the months the chart stands under, its own, else its view's, else the latest year the page has;
  `shift`: each a year back, only those the page has; **on an axis of months with no month chosen every month the page has**, since the chart
  shows them all); as a table and in
  another form left the code with step FX21 (observation 488), against the budget with step BU1. Where it cannot be shown it
  answers `why`, said on the rim, and nothing is drawn. What plays, steers or is pinned to the first drawing is left out of the second.
- **The second drawing is the page engine's own**: `pin` under a view of its own (`lens`, `put`), from the description `way` gives; a
  chart with filters of its own is narrowed there (it keeps to them alone), any other through its view. A slide draws it the way it
  draws a chart (`PORTAL.farNode`, fitted into its place). The rule never draws a chart of its own.
- **Over a chart by month every figure stands under its own month (point F135, decision 6021)**: over a line of 24 months the lens showed about
  October 2025 on August 2026, the twelve months it had spread over the width of twenty-four. Now `way` says the chart's own months (`_yb`, only
  where `byMonth` finds an axis of months: a line, columns, an area, bars, a table, a waterfall, a combined, stock or heat map, a figure with its
  trend), and the engine counts the lines a year earlier, each put under the month a year after it (`yearBack`, `yearPut`, `widgets/lines.js`):
  the same places in the same order, a month with nothing a year before empty (no mark, no line through it, no zero; "–" in a table), the names
  under them those of the months the figures are of. The part of a long chart that shows is the lens's too. A pivot table is drawn as before.
  A table's Total row under the lens is the year before's (an average of the months there are); the lens's drawing (its id begins `gl-`) is never
  kept as the table last drawn (`TBLK`, `widgets/forms.js`), which the card Colour by value reads.
- **One scale for both years (F135)**: the second drawing had a scale of its own, so a year at half the figure looked as tall as this one. Every
  drawing now keeps the scale it was drawn on (`_sc` on its element, never in the page's words), and the lens draws on the one of both (`join`,
  `widgets/reading.js` `pin`): half the figure is half as tall, below zero too. **Nothing is cut (decision 6021, taken by the
  coordinator for the owner, to review)**: where the year before goes past the chart's own scale (`join`: this year alone chosen by a filter, 1,600
  beside 800, -400 over a chart with nothing below zero), the chart is laid once more over itself on the scale of both while the glass is there
  (`.gl-under`), and goes with it; the chart itself, what is chosen and what is kept are not touched. Only where that drawing would say other
  figures than the chart shows (one gone a level deeper, a chart of another page under that page's filters) does the chart keep its scale, and what
  is past it is cut at the end of its room, its figure beside it. The first and the last month that hold a figure and the lowest below zero say
  theirs over more than twelve months too, never an empty place. Columns, lines, areas, bars, waterfalls, combined, stock and heat charts,
  radars and the trend under a figure; scatter, bubble, histogram and box charts keep a scale of their own.
- **The glass**: the second drawing laid exactly over the chart and cut to a circle (three tenths of the chart's smaller side, 44 to
  170) that follows the pointer or a finger's drag (`watch`); a keyboard's focus stands it in the middle; the rim says what it shows.
- **Lent by the page that shows**: `_cvGlass` (a dashboard's `seeLend`, `widgets/kpi.js`: its chart tiles and standard tiles on the tab
  that shows, under the page's filters; a slide's live charts under the views they are drawn under, `views/lib/slide.js`).
- **Where**: a dashboard read, A lens on the title's row (`#wg-glass`, `widgets/heads.js`); presented, a dashboard or a slide, A lens
  on the show's bar (`#pz-glass`, `present/see.js`). **One press takes the glass, lights its icon and says once what to do ("Move the pointer
  over a chart, or drag a finger on it: the lens shows the same figures a year before."); the next puts it away** (`press`, step BU1,
  decision 5858: with one way left a menu would hold one line). **On a page with no year before (no month and the same month a year earlier:
  `able`; of a page of several sources none that can: `reach`) the button stands greyed, its reason on hover and on a press, "A lens needs
  figures of a year before."** (`wear`, for both buttons), and the glass draws nothing there; in hand it is lit again on the next page that can.
  A chart alone with no year before still says so on the rim. Leaving the show ends it too. Nothing is kept; a file of the
  page reads as before. Core row `glass` (Slides and Dashboards); switched off, the tools are gone and nothing shows.
- **Not built**: a lens kept by the author on one chart of a slide (`clean` is ready for its value).

## A dashboard you dive into (group FR-O: plan row F24; decisions 4170 to 4179)
- **The owner (observation 163, second round, Seeing)**: "A dashboard you dive into" (zoom into a tile for more detail, again and
  again); (274) one code for slides and dashboards.
- **One rule, `PORTAL.dive` (`templates/dive.js`, pure but its drawing; `tools/check-dive.mjs`, `tests/test_dive.py`)**: `start` where
  a chart opens (its own first grouping, else the page's first, else its months, else every line); `order` what a level deeper is
  tried by (the page's groupings not used yet, the chart's own first, then its months, then every line); `level` the description of
  a level (one grouping, the chart's form where it shows one grouping, else bars; months a line; the largest twenty) narrowed by the
  steps taken (a chart with filters of its own there, any other through its view); `trail`, `said`.
- **A click on a mark goes a level deeper**: the member clicked is read from the level's own view (the engine's own click), so every
  form can be dived into; the next grouping is the first in order that shows more than one thing under the steps taken (asked of the
  page's `figs`); eight levels at most; where nothing is deeper it says so.
- **The stage**: over the page, in a root of its own that wears the view's look (the style `#css-portal`); each level the page
  engine's own drawing (`pin`); it zooms in from where the click was and out going up (nothing moves with reduced motion); the
  trail names each step and leads back, Up a level and Escape go one up, Close leaves. The page's own filters are never touched.
- **Where**: a dashboard read, Dive in on the title's row (`#wg-dive`, the menu of its charts) and a double click on a tile; a slide
  read, a double click on a live chart; presented, Dive in on the show's bar (`#pz-dive`, `present/see.js`). Lent by `_cvDive`.
  Nothing is kept. Core row `dive` (Slides and Dashboards); switched off, the tools are gone and a double click does nothing.

## A dashboard on a phone (step PHN3a, 19 December 2026; the owner's observation 356)
- **The title row** (the owner's screenshot: the title cut to "Charg" with the tabs "Main 8" and "+ Tab" lying over it, the row scrolling
  sideways): at 640 and narrower `.xp-titlerow` wraps: the title `.xp-title` whole on its own line, the tabs `.wg-tabs` under it; it never
  scrolls sideways (this replaces the phone rule of step AF-D, a row that scrolled). The page's own tools (`.xp-top`: Play this dashboard,
  A lens, Dive in, the way to its source) stand hidden and are
  keys of the bar's three-line sheet, in "This page" after the bar's own tools (`bm-own`, `templates/shell/bar.js` `bmFill`), each pressing
  the page's own button.
- **A tile's head** (chosen "Title and one ⋯": "the whole title and one ⋯ that opens the same sheet from below with the tile's own choices
  as equal tiles"): the head's own controls (`.wg-hh`: the chart's form, Measure, By, its own Filters; Ideas, Bring it to life, Back), the
  drag grip `.wg-gripi` (a tile is still dragged by its title) and the stickers' button `.wg-skb` stand hidden; the ⋯ (`dots` of
  `PORTAL.headDraw`) opens the one sheet (`PORTAL.phoneSheet`, `.wg-tsheet`) named after the tile: "This chart", a key a control (its icon,
  its name; Measure and By with their word: "Measure: Amount"), each pressing the head's own button so its pop-up opens in the tile as it
  does, Stickers wearing the note's drawing; then "More", the three dots' rows made by the menu's own code (`rows()`). A wider window and a
  downloaded file (no `PORTAL.phoneSheet` there) are unchanged; `tools/check-headdraw.mjs` still finds one head.
- The walkthrough blocks brought to it name step PHN3a: U5 ("One tile and its controls"), DS1 ("Keep my work in my drive", the pair beside
  Upload as keys of the sheet), the looks' row ("Play this dashboard" from the sheet), U7 (the bar's own keys apart
  from the page's).
- **A chart's figures on a phone (step PHN3b; the owner's screenshot marked the figures over the columns running into each other;
  chosen with "Card in the tile": "the figures over the columns only on the first, last and
  highest, never colliding")**: a column chart marks the figures of its first, last and highest columns `v-key` (`widgets/forms.js`; a
  chart of several layers its first and last); at 640 and narrower a chart that marks them shows those alone
  (`.cols:has(.v-key) .col .v:not(.v-key)`); a wider window shows every figure as before.
- **A figure tapped on a touch screen (step PHN3b; the owner's screenshot: a tapped month's card stood over the bar at the top right;
  chosen "Card in the tile": "the figures in a small card inside the tile, above what was tapped, never over the bar, closed by a tap
  anywhere else, 'Show only this' a button in it")**: one rule for the pages' hover cards (`tipOn` of `lib/kpihost.js`), `PORTAL.kpiHost.tapCard(el, { tip, show, hide, lines })` (`lib/kpihost.js`): a finger's first tap on a mark opens
  its card (the page's own `.tip`, made pressable, `.tip-tap`) above the mark inside its tile, at the tile's top where there is no room
  above, never over the bar (`--bar-h`) nor past the tile's foot, and does not filter; "Show only this" (`.tip-go`, the house's main
  button, where the card said "Click to show only this") does what the click did (`TAP.pass`); a tap anywhere else, a second tap on the
  same mark, a scroll or a new address shuts it (`PORTAL.kpiHost.tapOn()` says which mark's card is open). A mouse and the keys keep
  the hover exactly as before; a pen and a mouse are not a finger.
- **"Your documents" over a page on a phone (step PHN5; the owner's screenshot marked the row "Your documents" above a page's
  title)**: at 640 and narrower the back link that leads home (`.back[href="#home"]`, a presentation's page of slides and the pages a
  document opens) stands hidden, since the bar's mark is the way home there; a back link up to a section stays, since nothing else on a phone leads there.

## The pages on a phone, measured (step PHN8, 19 December 2026; the owner's observation 356: "Check and go through in detail, every pixel")
- Every route at 375, 393 and 430 on a touch phone, light and dark: no page scrolls sideways and nothing runs past the screen. On a touch screen the back link over a page and a card's Open link are as high as a control
  (a finger's reach), the back link's margins taking the height back. A wide table or chart scrolls inside its own tile or card
  (with its line "Swipe sideways to see the whole chart" where a page has one); the page itself never does.

## A wide table's chosen row as one card (observation 370, 20 December 2026, BX6)
- The owner: "When you have a tile which is too wide and there is wide scrolling, if the user clicks on a row, when that row gets
  filtered (especially if it's a table format), instead of just showing the row, can you show the details of that row as one full tile
  instead of scrolling wide? In the initial screen, keep wide scrolling always". Chosen: "B: card with months drawn", "Phone and tablet".
- Where `PORTAL.kpiHost.phone()` matches (a phone, or a touch screen to 1366), a table of the engine with a split or more than four
  columns, filtered by a click to its one row, is drawn as one card the width of the tile (`rowCard` in the engine's `table`,
  `widgets/forms.js`): the row's name, its total large, its split's members (the months) as small columns, the row's other columns as
  lines (name left, value right, "–" when empty, the change in its colour), then each member as a line; "All rows" is the same click
  again (`click0`), which takes the filter off and gives the table back. At rest the table keeps its sideways scroll (observation 356);
  a computer and a slide keep the table. Styles `.wg-rowcard`, `.wg-rc*` in `styles/portal.css`.

## A dashboard drawn once (observation 360, 19 December 2026, BX4)
- Found by the Norvelo session and sent through the coordinator with the owner's "Yes"; the owner chose "360 first, then phone feel".
  A dashboard drawn by the engine (`PORTAL.kpiHost.page`) draws once at a time: a draw asked while the same page is drawing is left to
  the draw under way (`ST.drawing`, on the page's kept state, so a second call of `page` for the same key shares it), which ends with
  the page whole. Before, a live tile from another file's dashboard woke that dashboard (`PORTAL.sheetWake`), which showed this page
  again inside its own drawing, and the page stood once more per dashboard woken: the Norvelo Executive overview (seven live tiles)
  had its head, filter line and first tab eight times, 24,908 pixels tall; now once, 3,233. Checked by the walk block NF5's
  "observation 360" check (a dashboard showing live tiles of another file's dashboard, opened first after a reload).


## Where a dashboard's other figures come from (observation 366, CS1; since step FX21 in About this data)
- **The owner (19 December 2026, chosen "Fold into a count")**: on a dashboard whose tiles come from three or more sources the title row's line "Also figures from: …" / "Figures from: …" becomes one chip "Also figures from N dashboards" / "Figures from N dashboards" (`srcFromChip`, `templates/shell/documents.js`); a click lists them in the one menu (`.mn`, `.mn-r`), each a way to that source in Your data sources as the names were; Escape or a click away shuts it; one or two sources still read as the line of names. **Since step FX21 (observation 488: "Move it to About this data") neither the chip nor the line stands in the title row: `docs/reference/kpi.md`, "A dashboard's title row holds the page's tools".**

## A dashboard draws only what shows (step SP1, observation 476, the first of its five steps; decisions 5587 to 5599)
- **The owner (22 December 2026, observation 476)**: "This dashboard how-to has more than 10 tabs, and each tab has multiple sections. When I open this dashboard, it is buggy. It gets stuck ... that fix should be applicable across the application." The series' first rule: **only what shows is drawn; a tile of another tab is never drawn; the alerts, the weather of the business and the story read figures (the book's answers), never drawn tiles, after the page shows, in pieces of at most 0.2 s, and only when the data, the filters or a tile changed; the late rule holds where a dashboard has steps or motion too.** For the three as a dashboard opens the owner chose **"Last reading, then refresh"**: "the three show at once as they stood at the last visit and correct themselves a moment later if the data changed (on the very first visit they come a moment after the tiles)". It holds for every dashboard, slide and data page, never for one dashboard; no figure, alert, weather or story line differs once worked out; nothing built before is removed. (Since step CL7, observation 477, the alerts and the weather of the business are out of the code: of the three, the story's steps alone are read so.)
- **What is not drawn** (`board`, `templates/views/lib/widgets/reading.js`): a tile of a tab that does not show (before: every KPI tile of the other tabs was worked out and drawn at every draw "for its alerts", and the drawing thrown away), and a tile left for later below the fold (plan step PF5's rule, grown below). A tab clicked is a board read afresh (`GTAB`): its tiles near the screen are drawn in the click's own task, the others stand as empty tiles (`data-wl`) and are drawn as they come near, else one a task after the first frame; a board drawn again on the same tab keeps PF12's rule (only a tile that stood wholly below the fold waits, at its height).
- **What is kept between visits** (`PORTAL.keptAnswers.reading(view)` and `read(view, rec)`, `templates/shell/views.js`): the key the story's steps stand under, one record for every page in the browser's database `portal.answers`, values only, cleaned by ONE rule as they are read and as they are kept (`rdOne`), written when the story's key changes (`lastKeep`), never shared, never sent, in no backup. The alerts read from figures, their last reading and the bands drawn again (`alertRead`, `readTake`, `readNow`, `bandsPaint`) left the code with step CL7 (observation 477); a record's part of them (`al`) is not read and goes at the next save. The engine says what waits (`readings()`: whether tiles are left for later, the story being found, the ideas asked for later).
- **Tiles wait on a dashboard with steps, looks, connectors or motion too** (`lateFrom`; cause 5: it gave up whenever the dashboard had a strip or kept anything beside its tiles). Standing at once, as before: a tile that is not a plain chart, one held, chosen or led to, one that follows a driver or has a recipe, callouts, then and now, time play, matter, a height or a material; new: a tile that holds a connector's end, a tile with a click of its own and every tile that click acts on. Every tile stands (nothing waits) on the editing screen, a slide, a show, a file, a free canvas, while a step is in hand, where the strip plays by itself or is told by scrolling, while the page plays, and while it flies to a look. A step taken later draws every tile first, in the same task (`stepOpts`: what every laying is asked with), a look left for (`lookFly`), Play this dashboard and Read it to me (`playGo`, `readOpen`, `_cvRead`) likewise. Heights reckoned (never taller than such a tile stands): a row of figures, a figure, a small line, a gauge, a bullet, a scorecard, a slicer, a timeline 140, every line 800, a table 600, any other 420.
- **The remarkable's steps as a dashboard opens** (`remOpen`, `widgets/kpi.js`; cause 2: every tile's figures were read in one task at each first opening and changed nothing). The steps as kept show at once. After the page shows, the tiles left for later and the readings, they are found again only when what they are found from is other than when they were last found to stand (`remKey`): this page's and every borrowed chart's page's `stamp` (the engine's: a print of its list of every line, of its groupings' members' names, of its groupings and measures, and of its filters), every tile and the strip as kept, the tab order, the language. The key is kept with the page's last reading, so a later visit asks nothing. Found again, the tiles' figures are read a piece a task and the steps made by the one rule (`remStage(figs)`, `PORTAL.remark.stage`); a strip that then differs is drawn as before, and, as before, not kept by a reading alone (so it is found again at the next first opening). A borrowed chart's page that is asleep is made ready as before. The editing screen's "Make them again" reads every tile at once, as before.
- **A print** (`PORTAL.ledger.print`, `widgets/ledger.js`, pure, no clock): a short text that is the same for the same text, or for the same lines whatever list holds them and in whatever visit: two mixes of every value of every line and how many there are; a named list's (plan step PF4) is its name's; made once a list. It says whether what was read before still stands, never what a figure is.
- **The notices' figures** (`ntRead`): the figures the dashboard notices read of the tiles that show are read a piece a task and handed to the laying as read (before: all in the one task that laid the notices).
- **Counted for the checks** (`PORTAL.ledger.did`): `kpiDraw` (a tile drawn whole by the one drawer), `remStage` (the story found again), `remSame` (the story found to stand, nothing read).
- **Left to the series' next steps**: a dashboard made ready draws again in full, and opening draws twice (step 2); a borrowed chart's page is made ready with its board (step 2); a pass over the lines is as long as before, so the first time a tab's own tiles show their sums cost what they cost before, now when the tab is first shown (step 3: the columns' way, answers kept between visits; a file's lines get a name there, which `print` then reads); animations (step 4); a large dashboard as a measured case of the budgets (step 5; `node tools/perf/large.js` measures one by hand).

## One draw a change (step SP2, observation 476, the second of its five steps; decisions 5600 to 5607)
- **The owner (22 December 2026, observation 476)**: "that fix should be applicable across the application"; chosen: "Capture the whole series". The series' second rule: **one draw a change. A tile that shows another dashboard's figure asks that dashboard's data for the figure, never for its board; when the rows arrive only the tiles that show them are drawn again; the opening draws once.** It holds for every dashboard, never for How to alone. The analysis: `docs/briefs/OB476-analysis.md` (causes 3 and 9); the measurements: `docs/briefs/SP2-build.md`.
- **What it replaces**: `PORTAL.sheetWake` drew the borrowed dashboard's whole board out of sight, whose own borrowed tiles then did the same with theirs, and drew the page that shows once more in full for each page made ready (How to five times, 131 tiles, after a fresh load; the home's start drew nine boards because the first slide of a presentation holds live figures of Executive overview); each borrowed tile asked the whole page again once its rows were in; `views/sheet.js` and `views/data.js` drew at the router's `show` and again at their own `hashchange`.
- **A page made ready is its data** (`PORTAL.farWake(key)`, `templates/views/lib/widgets/model.js`; `PORTAL.farEng` and the engine's own `wake` are it): `LIVE.waking` names the page for as long as it is made ready. `views/sheet.js` `ready(id)` hands the page's description (`desc`, the same for a page that shows) to `PORTAL.kpiHost.page`, which there takes in its filters and its lines (`readyNow`: the lines that pass, as before a drawing; where none passes the lines of before stay, as a page that says "Nothing matches" kept them) and asks `board.ready(std)`: the standard tiles, the opening set, the arrangement kept (`stdIn`, shared with a drawing), what was sent there, the page's name. No head, no filters, no grid, no tile. The host draws a page's board afresh whenever it shows (`env.anew`), so woken none is drawn (`board`).
- **What a borrowed figure stands under**: a tile on a dashboard and words under the filters of the figure's own page as they are now and, since step FL1b, those of the dashboard they stand on, by a column's name (`docs/reference/filters.md`); a click on a borrowed mark filters the dashboard it is pressed on where that has the column (decision 9861), its own page only where not; a figure of a strip's condition under the figure's own page alone; a living block and a chart on a slide under a view of their own.
- **The remarkable's steps** are found again when a page draws its board (`REMW`), never for one made ready; a borrowed chart's page answers `stamp` without a board.
- **Rows in, figures changed: who draws** (`PORTAL.farCame(key)`): every engine but that page's is told (`came(key)`); where its board stands, each tile whose description names that page (`names`: `from` at any depth, so a chart of another page, a living block, a live figure in words) is drawn again in its place by `tileDraw`, keeping its place in the board's own order (a notice is said once, on the first chart that shows it) and on a free canvas its seat; then what a board lays over its tiles is laid again (`stepLay`: the step chosen, movers, connectors; the notices once no tile waits); a strip with a step told only while a figure of that page says so is drawn again. A tile being typed in is left. A click or a change inside a borrowed tile (`farAgain`) is the same: the tiles of that page, no other.
- **On the home** a chart of a dashboard on a card (`fbFar`, `views/home.js`) is drawn in its place once its rows are in (`farNode`'s `o.came`); the home is not drawn again. A slide draws that chart alone too, in its place (step FX18, decision 5789: `chartCame` in `views/lib/slide.js`, the renderer's `_cvAgain` on the chart's thing), and lays again what lies over its charts (the step chosen, what moves, the notices); the whole slide (`again`) only where something else on it reads the same page (a block, a figure in words, a shape's fill, a controller, a step's condition) or reads every chart (the remarkable's steps, page filters, a table that filters the page), where the chart follows a driver, or where it is seen through a window.
- **A page that does not stand is not drawn** (`kpihost.js` `draw`): filtered, or handed a tile, while another page shows, it takes that in and is drawn when it shows.
- **What the show asks of a dashboard** (`_cvSteps`, `_cvPlay`, `_cvLooks`, `_cvBoard`, `_cvHold`, `_cvReplay`, `_cvDash`; the handle of time `_cvTime`) is lent by the dashboard that draws its board, as it draws it: all dashboards from files stand in one host, and the one whose engine was made last held them before, so a dashboard with borrowed figures could be presented without its board.
- **Counted**: `boards()` beside `drawn()` on each engine; `tools/perf/large.js` prints the boards an act draws and how many of a dashboard that does not show.

## The columns' way for every data source; a file's answers kept between visits (step SP3, observation 476, the third of its five steps; decisions 5640 to 5649)
- **The owner (22 and 23 December 2026, observation 476)**: "that fix should be applicable across the application"; the ceiling chosen: "No freeze over 0.2 s"; "Yes, this performance is critical. I want this to be implemented." The series' third rule: **every data source takes the columns' way, and a dashboard made from a file has its answers kept between visits.** It holds for every data source and every dashboard, slide and data page, never for How to alone. Nothing a person sees changes but the speed: no figure, alert, weather or story line. The analysis: `docs/briefs/OB476-analysis.md` (causes 4 and 6); the measurements: `docs/briefs/SP3-build.md`.
- **What it replaces**: no pass over the rows of a dashboard made from a file took plan step PF4's fast way (0 of 556 as How to opened): `colsOf` (`templates/views/lib/widgets/lines.js`) asks a measure for its column (`colsum`) and the engine for its list of every line (`D.rows`), and a block's measures carried `of` alone while its engine was handed no such list. And nothing of such a dashboard was kept between visits, because its lines had no name: the browser opened again made every pass again.
- **A block's line holds its figures as plain columns** (`PORTAL.kpiHost.block`, `templates/views/lib/kpihost.js`: `B.row`, `FIG`): after each grouping's value, its month and its record, one column for each measure that is added up from the record alone (`of`; never an averaged one, one counted once or one joined from another page): the very number the measure adds for that line (`of(record) || 0`), and the measure says its column (`colsum`). So a dashboard made from a file adds down a column. The list of every line is made once per list of records (`B.all`).
- **One way, the one that exists** (`colsOf`): the list of every line is `D.rows` where a page hands one (a built-in page did, until step CL8), else the engine's own (`bookData()`: a file's page's); nothing else of `colsOf` or of `PORTAL.columns` changed, so every sum is the same number by `Object.is` as line by line (as whole ten-thousandths, `PORTAL.exact`). What is no plain column is counted line by line as before: people counted once, an average, a measure divided by another, a formula, a joined measure, a line that is no line of the list of every line. A pass that ran down the columns is counted `cubeCols` beside `cube0`.
- **A joined part is never a kept sum**: a measure divided by another and a formula of two measures say `join` where one of their parts is joined from another page's data (`measure`, `formula`, `widgets/model.js`), as `cube` held it for a measure alone; such a figure is asked every time, since what it is joined to can change while the lines stay.
- **A file's lines have a name** (`linesOf`, `templates/views/sheet.js`; `PORTAL.keptAnswers.lines(id, made, list)`, `templates/shell/views.js`): the mark the store gives each writing of a data source's rows (`rows.v` in its head; `PORTAL.ingest.mark(rows)` once the rows are read), then a print of everything of the head the lines are made from, since a save that changes no row writes the head alone and keeps the mark (its columns in order, which are added up and which averaged, its month, the kinds chosen for its columns, the reader's own columns as kept, its renames, its joins each with the mark of the joined source's rows, each grouping's names; a grouping long enough to be kept in parts with the rows stands under their mark), then the print of the app's code. A new thing the lines read beside the rows goes into this print in the same step. The same name for the same lines, in any visit; another name after a newer file, a row changed in the Data Factory, figures typed again, a column's kind changed, a column of one's own added, changed or taken away, a column renamed, a join made or taken away, a joined source's rows written anew, a new version of the app: asked again, never a stale figure. Rows the store gave no mark (kept before step DA3p2d and never saved since, or a save still being written) have no name, and nothing is kept of them, as before. A dashboard drawn from another data source is named, and kept, as its source.
- **Kept by the one rule of kept answers** (`PORTAL.keptAnswers`, plan step PF4, made first for the built-in pages): the browser's database `portal.answers`, one record a data source under `page-<id>` with its lines' name in it, the first 300 answers made, none of more than 6,000 cells, each a copy, written a moment after it is made, replaced when the name is another; values only, never shared, never sent, in no backup. The record of a page that is no longer among this browser's pages is let go once a visit (`sweep`). The list of lines a page's filters let through is made once per list of every line and filters by the ledger's `once` (`show(records, sig)`, `filtText` in `kpihost.js`), so it carries the lines' name and its sums are kept too; a block that says no filters keeps PF12's last four lists.
- **Read ahead** (`ahead`, `views/sheet.js`): the name stands in the head before a row is read, so a dashboard's kept answers are asked for as its rows start being read, for the page that opens and for one made ready for a figure shown elsewhere (`PORTAL.sheetWake`); the page's drawing waits for them at most a quarter of a second (`after`). A source read whole as the app starts (59 rows or fewer) and one whose rows were read for another page are named as they are first drawn, so that first drawing works its sums out as before.
- **An opening in two tasks** (`draw`, `views/sheet.js`): a dashboard whose rows have just been read takes its lines in first, in a task of its own (`ready`, the way of a page made ready for a figure shown elsewhere, step SP2), the line "Reading its rows…" still standing, and its board is drawn in the next task. One task did both.
- **A named list's print is its name's** (`PORTAL.ledger.print`, step SP1): the engine's `stamp` and the story's key read no line of a file's dashboard any more (about 0.2 s of every first opening of How to in a visit).
- **A tile's ranked list of ideas is worked out after the tiles show** (decision 5649, the coordinator's on this step's finding; `quickTools`, `ideaCome` in `widgets/heads.js`; `ideaLater`, `IDEAQ`, `readPiece` in `widgets/reading.js`): which ideas a tile has (every idea of the register tried on it by the page's own rule, about 10 ms a tile, a fifth of a second of a large dashboard's opening) was worked out in the task that drew the tile. Now the drawing asks what the tile's sentence needs alone (`ideaOf(id, node, lite)`, as the card "In words" does), and the list is asked by the readings' one queue, after the readings, a tile or two a task (12 ms), never a timer of its own. Until then the head's Ideas icon stands where the tile may have ideas, so nothing in the head moves when the list comes; a press on it works the list out then and there and offers the ideas. With its list a new tile's marker ("✦ 3 ideas") comes into the head, at the left end of the head's right side, where the head has room; an icon that stood for a tile that has no idea after all is taken away then. The same ideas, in the same order, as before. Whatever must be exact at once asks the list whole in the drawing: the checks' `PORTAL.lateTiles = false`. Counted `ideaList`; the engine's `readings()` says how many wait (`ideas`).
- **Counted**: `cubeCols` (`PORTAL.ledger.did`); `tools/perf/large.js` says of each act how many passes ran down the columns and how many answers were read from what was kept, and ends with the browser opened again; `tools/perf/joined-check.js` switches the columns' way off with the book and the lists; the budget `file.filter` holds `called` at 310,000 (700,000 before: 597,118 measured on main, 256,604 now).
- **Left**: a ratio, a formula and an average are counted line by line (79 of How to's 394 passes at a first opening); the rule's 300 answers a record are fewer than How to's twelve tabs ask (703), so a later visit asks 374 of them again, each a short pass; sparing the read of a borrowed dashboard's rows where its answers are kept (decision 5648); animations (step 4); a large dashboard as a measured case of the budgets (step 5).

## What has no end moves only while it is in view (step SP4, observation 476, the fourth of its five steps; decisions 5700 to 5704)
- **The owner (22 and 23 December 2026, observation 476)**: "that fix should be applicable across the application"; "Capture the whole series". The rule of the analysis (`docs/briefs/OB476-analysis.md`, part 4, row 4): "Animations without end run only for what is in view, and move without laying the page out."
- **One watcher, `PORTAL.endless`** (`templates/endless.js`; the first script of the page, so that it hears every shadow root from its making; carried by a dashboard's downloaded file, `engine/build/slice.py`): it hears `animationstart` on the page and on every root, reads once a root what began together, and keeps every animation whose iterations have no end. Out of view, or the page put away (`visibilitychange`): paused where it stands; back: played on from there. What has an end is never touched. What has left the page is let go of.
- **In view is the place a thing moves in** (the coordinator's review of step SP4; `placeOf`, `reachOf`): a browser counts a thing as out of view as soon as its frame cuts it off, so a thing watched by its own box was paused where its own movement took it and never came back (an uploaded slide's entry from outside the slide, a shape that goes to and fro over the slide's edge). What is watched is the nearest frame that hides what leaves it (`overflow` hidden or clip, a clip path, paint containment, also across a shadow root); a part of a drawing: its drawing. With no such frame (a dashboard's tile), or in a list that scrolls, it is the thing itself, with as much room round the window, across and down apart, as its own movement carries it: an animation's box read along one round, the mover's loops by their values (`carried`). So a tile scrolled away stands still, and nothing that comes back by itself is left standing outside.
- **For what a script moves**: `take(a)` for an animation begun by `el.animate` with no end (an uploaded slide's, `present/mode.js`); `loop(n, draw)` for a loop of frames (the living miniature, `figart.js`; a living block's card in the Blocks gallery, `editor/blocks.js`): `draw(ms)`, its `ms` standing still out of view; `sees(n, tell)` for whoever has a clock of its own: the canvas's mover, the Steps gallery's cards, a clock's figure (`figs.js`: a clock that comes into view says the time at once), the home's tiles whose figures take turns.
- **The canvas's mover** (`canvas/moving.js`): what has no end (`noEnd`: a loop by time, dashes that flow, a living block that loops) counts as moving only while it is in view (`goesOn`); how long it has stood still (`drive.stood[id]`) is taken off its clock, in `PORTAL.motion.state` for a loop. A frame drawn for the others leaves what is out of view where it stands. All of it out of view: no frame and no timer, the watcher tells `eyed` when one comes back. A slide, a dashboard's tile, a block's tile and a file alike.
- **What wins**: reduced motion, the presenter's hold (K), a slide's Play and R, a script's own pause: what they stop is not running, and the watcher plays on only what it paused itself.
- **What laid the page out every frame, and why** (measured on How to at rest: 300 layouts in five seconds): (1) the weather's clouds drifted by `translate` on a part of an SVG, which the browser lays out every frame; by `transform` it moves them alone. The cloud's place stands on an inner group, so its attribute and its drift do not meet. (2) A dashboard's connectors watched the grid's size with a `ResizeObserver` put on again at every laying, which tells the size once more: laid, watched, told, laid, a frame each, without an end. (3) A moving icon's rule (`> *`) moved the icon's own style element too, which is never drawn: that alone kept the browser from moving the icon by itself. (4) A slide's thing that goes to and fro was moved by `left` and `top`.
- **Connectors** (`joinPaint`, `joinAt`, `joinGo`, `widgets/kpi.js`): laid again when a tile stands elsewhere than they were laid for: its cell, or a `transform`, `translate`, `scale` or `rotate` written on it (a hand, a driver, a look); then every frame for 0.4 s, since a tile may glide to its place. `moveBoxes` says a tile that breathes or trembles where its cell is.
- **Pictures and web pages used as logos**: the browser itself stops an animated picture and a locked frame that are out of view (measured); nothing of ours is needed.
- **Left**: a living block, a town, a soft form that breathes and a figure that counts are drawn anew each frame, so their own drawing is laid out while they are in view, never the page (about 3 ms a second for forty marks); a thing that loops in its words' size lays its words out; waiting stripes (`cz-shine`, `pz-wait`, `rd-flow`) and marching edges repaint without a layout; while something on the page is painted every frame, the browser lays a moving drawing's part out with it (the notices' three pulses, 4.8 s, beside the weather).

## How to is a measured case (step SP5, observation 476, the last of its five steps; decisions 5705 to 5707)
- **The owner (22 and 23 December 2026, observation 476)**: "This dashboard how-to has more than 10 tabs, and each tab has multiple sections. When I open this dashboard, it is buggy. It gets stuck."; the ceiling chosen: "No freeze over 0.2 s"; "Capture the whole series". The rule of the analysis (`docs/briefs/OB476-analysis.md`, part 4, row 5): "How to is a measured case: its opening, a tab click, an opening again and its stillness have ceilings in `tools/perf/budgets.json`", so that "it cannot come back unseen" (cause 8: nothing held it; the ceilings opened a dashboard of eight tiles and one made from the sample's largest file).
- **What is counted**: `node tools/perf/large.js hold` serves the app people open (`site/`), gives a new browser the example, and opens How to as a person does (its card on the home, its tabs), at 1600 by 900: `big.start`, `big.first`, `big.tabNew`, `big.tabSeen`, `big.again`, `big.still`, then after a fresh load `big.freshStart`, `big.fresh`, `big.freshTab`, then in the browser opened again `big.reopened`, `big.reopenedTab`. Counts, never seconds: the passes over the rows (`cube0`) and those of them that did not run down the columns (`byLines`: step SP3), the tiles drawn and those in the click's own task (`tileDraw`, `tileNow`: SP1), the boards drawn and those of dashboards that do not show (`boards`, `unseen`: SP2), the story's tiles read from figures (`figs0`: SP1), and at rest the frames, the timers, the layouts and the style passes (SP4). Each of the four steps before is held by a count of its own: the builds before SP1, SP2, SP3 and SP4 each go over.
- **The ceilings**: what says a rule stands as measured (0, 1, the 21 tiles of a tab); what is work has a tenth of room or a little more, a few where it is small. A run waits until the counts stand still for 1.2 s, not only until no long task comes: work in short pieces (SP1) is no long task. The numbers were the same in every run, three at once on one machine included. They belong to the example's How to: a step that changes that dashboard measures it again and says so in its record.
- **In the unit suite**: `tests/test_budgets.py`, `test_how_to_is_a_measured_case`, about 45 seconds. The seconds a person waits are measured by hand: `node tools/perf/large.js 900` and `1500`.
- **A window open over the page draws no tile again** (`keepSig`, `templates/views/lib/widgets/reading.js`): on the editing screen a tile that did not change is kept, its very element (plan step PF5), under a signature of everything it is drawn from. That signature held every class of the page's root, and since observation 455 every pop-up lays `pop-still` (and `pop-gut` beside a scroll bar) there to hold the page still: so with a window open every tile counted as changed, and a block added through its window drew the whole board twice. Tiles whose lines are picked out afresh at each drawing (a row of figures with a share, a comparison of two periods) then passed over the rows again: `dash.addBlock` read 18 passes, over its ceiling of 16, from #635 on (21 December 2026). The two classes are left out of the signature: 12 passes, and the block's own tile alone is drawn. A class laid on the root later that no tile is drawn from is left out in the same step; `dash.addBlock` holds `tileDraw` 2.

## A return to the home passes over no row (step FX14, 23 December 2026; observation 476, "measured at the end"; decision 5772)
- **What a home tile says of its dashboard's source** (its total and its three largest: `PORTAL.sources.brief`) is asked through `pages.brief` (`pgBrief`, `templates/shell/documents.js`): the
  summary kept with a source is of the very rows read, so while that record stands unchanged it is shown as it is; worked out from the rows once where none is kept. Before, the first return
  from How to to the home passed over its 93,781 rows for it: 138 of the 182 ms the page stopped. Now no stretch over 50 ms.
- **The summary never outlives its rows**: `pgSave`, the one save of a source, gives it up (figures typed, a column renamed, its kind, a column of one's own, a newer file, an Undo, formulas
  followed). Comparing records alone would not do: a renamed column and a column of one's own change the record in place.
- **Counted**: `brief` in the ledger, `big.home` in `tools/perf/budgets.json` (`node tools/perf/large.js hold`), 0; the walk block "FX14" does each kind of save.

## Needs attention and everything about out of range are out of the code (step CL7; observation 477; decisions 5720 to 5727)
The owner (23 December 2026, with a picture of his dashboard "Sales copy", 93,781 records, on the published link): "What is the real value of
these 3-4 items? If not, let's remove it. They also contribute to performance impact." Asked for each how far it goes, he chose for Needs
attention **"Out of the code"**, and of how far, **"Everything about out of range"**, read to him as: "Also removed: the line 'N KPIs out of
range' on a dashboard, the red and amber marks on tiles, and the ranges set on a KPI. … Against: a KPI no longer says when it is off target
anywhere; ranges already set are no longer used; the data sources' health needs a new home (the data build)." Built with the cleanup at
the end, as he chose. The list of everything that hung on it, and where each thing went: `docs/briefs/CL7-build.md`.
- **What is gone**: the bar's triangle with its count and its list (`#portal-attn`, `PORTAL.shell.alerts`, `alertsOf`, `alertList`); a
  dashboard's and a slide's panel Needs attention and the window "What needs attention" on every page; the home's pill "N alerts"; the
  line "N KPIs out of range" with its card; the tone on a tile's edge and the bell in its head; a KPI's "Amber from" and "Green from" with
  every colour they gave (`rag`); the alert itself and every reading of it (`ALERT`, `alertRead`, `readTake`, the last reading kept, SP3's
  `qualSoft`, `QBOOK`, the book's `peek`); what a tile said of its alert in words (Read it to me, a file's words).
- **What lived on the ranges and went with them** (the coordinator, on the owner's word of 23 December, "I will go with your
  recommendations", since it cannot work without them): health as behaviour (plan row BL2: `hl-*`, the core row `health`), the weather
  of the business (plan row F32, observation 441: `templates/weather.js`, the core row `wx`, its cards), the recipes' When "Its figure
  crosses its mark" (plan step OL-3d, "Alerts that move"), a step's rule "Red, Amber or Green by its colour rules" (plan step FX4), and
  in the Needs attention panel "What moved" (the largest moves of the latest month), which had no other place.
- **What stays**: the notices that need no range (`PORTAL.notice`: a spike, a dip, a record, a broken trend); the sentences under a
  chart; a shape's own thresholds and a table's own colour rules; a data source's health on its tile of the home and on its page (the
  data build's); and a target, a limit and a goal DRAWN in a chart, with the options that set them.
- **A colour shows a part of the drawing, never a judgement on the KPI** (decision 5721, by the owner's words "a KPI no longer says when
  it is off target anywhere"). Stays: the target line, a gauge's mark, a bullet's mark, the two colours that part
  over from under in columns and bars set against a target (`good`, `--bad`), up and down in What changed, the
  words and signs of a table's "Over or under", a scorecard's "On track", "Close", "Behind". Goes: a figure in the bad colour by its
  target or limit alone (a big figure, a gauge's number and arc, a bullet's bar, a forecast's figure, a scorecard's status
  chip and bar in green, amber or red, the figures of "Over or under"): each keeps the tile's own colour, in the app and in a file.
- **About this data** (Quality and Dictionary) opened in the app from the Needs attention panel alone. It stands on the bar now
  (`#portal-data`, `CAN.about`), where it stood in a downloaded file, without a count: the count was read at every painting of the bar.
- **What a person still has** is read without a fault and let go at the next save by the one cleaner of its kind: a KPI's `green` and
  `amber`, a dashboard's `mv.wx`, `mv.wxn`, `mv.aln`, a slide's `wx`, a recipe with the When `mark` (the thing's other recipes stay), a
  step's rule by colour (the step stays in the story: nothing is hidden silently), a page's kept reading `al`; the browser's
  `portal.alerts` is removed as the app starts; a workspace document kept before with its part `alerts` opens as any other.
- **A watched folder**: a newer file left with Not now, a folder to allow again and a drive to sign in to again were listed in the bell
  alone. What waits is said first in the source's own watch line, on its tile under Data sources and in its card About ("A newer file
  waits", "The folder asks for permission again", "The drive asks you to sign in again": `PORTAL.watch.line`, `WAITS`), and the
  source's one menu has the act for it above Check now ("Load the newer file", "Allow the folder again", "Sign in again":
  `WAIT_ACTS`, `wtMenu`); the notice at the foot tells it on opening too and again at the next look, and Not now says "It waits in the
  data source's menu." No new place, no new list (`wtWaits`, `wtNow`, `wtWaitPaint` in `shell/watched.js`; `tools/check-watch.mjs`).
- **Measured** (`node tools/perf/large.js 900`, the example, counts): the app's start 14 passes over the rows -> 1 (13 were the alerts
  read of dashboards that were not open); How to opened 394 -> 383; a visit at rest 159 layouts in its first five seconds -> 0; a tab
  clicked for the first time 43 -> 48 (the readings had worked out its sums before the click), under its ceiling of 50, which stands;
  the ceilings of `big.start` (16 -> 3) and `big.first` (430 -> 418) went down, the eight `alertRead` lines left `tools/perf/budgets.json`.
- **The checks**: the walk's block "CL7: Needs attention with everything about out of range is out of the code" (what is gone is
  nowhere to be found, what stays works, what was kept opens); `tools/check-notice.mjs`, `check-recipes.mjs`, `check-forks.mjs`,
  `check-sviews.mjs`, `check-barplan.mjs`, `check-workspace.mjs`, `check-register.mjs`, each brought to the step and naming it.

## How much of a joined source a figure covers (step HF7, decisions 10026 and 10027; the searcher's find B20, point F349)

- **The words are worked out from the lines counted (10026).** A figure joined from another data source counts each value of the joined column once, among the lines that show.
  Its small words said "all of Regions" whatever was found: 350 and 3 where Regions holds 355 and 4 rows, the row with no match left out. One pure rule,
  `PORTAL.sources.covers(n, of, name)`, now says "all of Regions" only where every row of that source was found, else "3 of 4 rows of Regions found"; under a filter it follows
  the lines that show ("1 of 4"). The joined measure says how many rows stand behind an ID and how many the source holds (`seen`, `whole`, `of`, `templates/views/sheet.js`);
  the engine's measure counts them (`spanOf`, `templates/views/lib/kpihost.js`) for the figure tile and for the page's list of its figures.
- **The downloaded page says the same (10027).** It gets the rows behind each ID it lists (`s_<measure>`), how many the source holds and the words with the count left open
  (`seen`, `all`, `part` of the measure), and counts by itself (`covered` of `templates/viewer.js`); a file cut to what its tiles read drops the list with the measure
  (`templates/filecut.js`). The figure itself is as it was: of the rows found.
- **French and Spanish**: the words are two patterns of `templates/shell/languages.js` ("3 sur 4 lignes de Regions trouvées", "tout Regions"). Not mended here: the other small words of a figure tile are English in every language ("760 units", "on average").
- **Checks**: `tools/check-sources.mjs`, the press of F349.

## Wrong figures in charts, tiles and living blocks (step HF9; points F438, F435, F436, F507, F417, F440, F408, F439; decisions 10030 to 10039)

Written 25 December 2026 by the step's worker, from the brief `docs/briefs/HF9.md`. Each rule is told once, for the app and for a downloaded page alike.

- **A figure below one keeps its decimals (F438, decision 10030)**: `PORTAL.exact.plain(v)` (`templates/exact.js`) is how the page writes a figure nobody told it
  how to write: in whole units with the thousands apart; a figure whose size is below one with its decimals, as far as the engine holds them (four places: 0.6,
  0.75, -0.4), one smaller still to its first digit, never 0 and never 1. The app's `grouped` and money (`templates/views/lib/kpihost.js`), a downloaded page's
  `digits` and money (`templates/viewer.js`) and `PORTAL.exact.shape` without decimals of its own ask it; none rounds by itself. A figure of one or more
  was left in whole units then; since step R-Drawn-1 it keeps its decimals too (below, decision 10218).
  An average asks it too (`PORTAL.figures.said`): below one it is written as the engine holds it (0.3333; 0.999 stands as 0.999 and never as 1), from one on
  with its two decimals as step RF2 set it. A workbook's cell and a block's bare figure ask `PORTAL.exact.cell`, a per cent `PORTAL.exact.pct`: 0.004 is 0.004 in a
  tile, a sentence, a pivot of the downloaded page and the workbook alike.
- **A share keeps its sign (F507, decision 10039)**: `PORTAL.exact.pct` writes a share of the total over a part below zero with its minus, so the shares add to
  100% (North 61%, South 51%, West -12%); the app's `pct` and the file's `share` ask it.
- **A blank is no 0, and a gap in a line (F435, decisions 10031 and 10039)**: told where the figures are counted, once for the app and once for a file: a member, a
  part or a cell with lines and no figure in any of them (an empty cell, a word where a figure belongs) is `null` in the engine's `cube0` (`widgets/lines.js`) and
  in the file's `sums` (`templates/viewer.js`), and every reader takes `null` as no figure: a table and a list write "–", a tile "No figure", the workbook an
  empty cell; a scatter and a bubble chart place only who has a figure in every measure and name the others with the
  measure they lack (`PORTAL.plot.dots`: "Not drawn, no figure: South (Weight)."); small charts draw no line there ("Nothing here." where a member holds none at all); a chart whose every figure is blank says "No figure to show under
  these filters.". A change with a blank side is no change, never -100% nor +40: the calculations on the month before and a year before (`derive`), the change of a
  table and a list (`PORTAL.tablook.change`, `moved`), a tile's chip and a scorecard ("No figure in Mar", `PORTAL.goal.against`), the steps of a waterfall. Who
  holds a figure is `PORTAL.figures.had` (`widgets/figures.js`), for a table's colours and a filled map. A living block's months are those with a figure, and a
  member's blank month is written "–" or named under the block. The engine's `blanks` hands
  them on as the lens a year before hands its empty places (`q.gap`), a split line's own cells as `q.gapc`, the second line's as `line.gap`; the one drawing
  (`PORTAL.colDraw`) breaks a line and an area there, each split line at its own cells, and writes "No figure" on hover. Asked for a line, an area, a
  combination's line, a combined chart's line and area layers and a figure's course (`PORTAL.spark`, one drawing for the app and a file). A nought typed is a
  figure and stays a point; a part with no line at all stays as it was. The file keeps those cells empty (`kpihost.js`).
- **A figure below zero stands under a zero line, to its size (F436, decision 10032)**: `PORTAL.plot.scale`, `scales` (two scales, one zero line, room under the
  lowest column for its figure), `range` ("up to 70", "from -90 to 70"), `zeros`, `heat`, `under`, `smallest` (`widgets/plot.js`), asked by the app
  (`forms.js`, `kpi.js`) and by the downloaded page's own drawings. A combined chart and a forecast hang a column below zero under the zero line; a scatter and a
  bubble chart draw their zero lines and say where the scale starts; a box and whisker and a figure's course the same; a heat map colours a cell below zero to
  its size in the colour of a fall and says how far down. The line of Columns and line stands on the columns' own zero line with its own size above and below it, and its scale is told so ("from -250 to
  80"). A gauge, a bullet and a bubble's size cannot show one and say so in one sentence. Nothing below zero:
  every drawing is what it was (`tools/charts-before.js` holds it).
- **A living block counts every figure (F417, decisions 10033, 10034 and 10037)**: at the root, `scaled` (`templates/blocks.js`) writes a figure the way another is
  written with its own sign (the counting rule of `PORTAL.motion` reads and writes sizes alone: -50 came out as -0, a fall from below zero as -0; brackets a page
  writes below zero are kept). **One total for a block, its page's own (`F.all`, `allSay`; a queue's its month's), over every member, said once**; a share is of every
  member above zero, drawn or not (`parts`, `overOf`, `deal`), so what is not drawn leaves its room empty: a seat, a cell of a waffle. The members past the twelve a
  block is handed are counted (`F.left`), those left out by its own "how many" too (`F.out`). One rule for every block says whom it does not draw (`lowOf`, in `marks`
  and `read`), in a line under itself for which the drawing gives the room: a member below zero without its figure where it stands, and, where the block says a
  total or shares, each member it draws no mark for: "Below zero: West -60. Counted in the total."; "Not drawn: Crane -60 and 3 more (223). Counted in the
  total."; where the block says no total itself, it stands at the line's end ("Total with it: 2,390."); figures that do not add up (an average) have no word of a
  total. A block that sets one or two members apart by design (`PICKS`) names those below zero alone. A block of the change between two months (a bridge, a
  ticker) draws a fall as a fall. **A running total runs as it is** (`runOf`): a month below zero brings stairs, a snowball, a burn-down, a pace, a budget and a break-even
  down; every kind says a member's month it cannot draw, whose and which: "Below zero: Crane, Feb -70.", and at the row's other end a month without a figure: "No
  figure: East, Jan." (`MONTHS`, `HIDES`, `SPANS`; a swarm places no dot for either). Every kind answers for itself in `tools/check-blocks.mjs`: a figure that would show
  above zero and shows as 0 below it, or empty, must be said, so a kind to come is red there until it is; a block of one figure below zero that says what it needs says
  that figure too. Nothing but months below zero: a sand timer says -530, a countdown to 100 has 630 to go, and what cannot climb says so. A leaky bucket writes one sign. **Two groupings the same**: the engine hands a block its cells as they are (they were cut
  at 0 on the way, twice, so a pyramid of two sides wrote 0 for -60 and rings summed 1,070 for 1,010); `crossed` makes of them what is drawn (`v`) and keeps what is
  true (`raw`, `t`, `all`, `lo`), `crossSay` writes a cell or a sum; a flow, a tree, rings, a mosaic, arcs, a wheel of ties and a web say the cell they cannot draw by
  both its names ("Below zero: South, Ink -60. Counted in the total."; what a member holds beyond the cells handed: "South, … 30"), a pyramid writes it where it stands. The line names as many as there is
  room for (three, two, one, else how many: `lowSay`), never at the cost of the total, and is said in the reader's language (`tr`). Not on the smallest form of a small tile, which has no room for a line.
- **A figure changed in Edit the figures is one step of Undo (F440, decision 10035)**: the window hands the figures before and after to the place that asked
  (`widgets/window.js`); a slide's editing screen puts them on its one line (`{ fg: { from, was, now } }`, as a visit of the notes) and Undo and Redo read them in
  again by the rule that keeps them (`pages.retype`; `fgStep` of `templates/editor/head.js`), so every chart drawn from them follows.
- **A dashboard left as built keeps its tiles through a newer file (F408, decisions 10036 and 10038)**: built at once it has no tiles of its own, they are made from the
  columns at every opening. The tiles it is shown with are remembered under a name of its own (`portal.built.<page>`, `builtKeep` of `widgets/kpi.js`), read
  as that dashboard opens alone and gone once it is arranged or deleted: among the arrangements (`portal.widgets`) every step on a slide read them again, nine
  thousand characters a dashboard (`tests/test_budgets.py`). Where one of them reads a column this data no longer holds, they become its arrangement, a view "As it was built" (`ab`): each tile stays
  and says that its measure is not in this data, what the newer file brought is added once as on an arranged one, the note "Built at once" stays away, and
  Standard in Saved views builds it anew. **A column that comes back wakes its tiles**, on an arranged dashboard too: a column a newer file no longer holds
  leaves its key with its heading, kind and place (`lost` of the source's record, `pgAlign` of `templates/ingest.js`; given to no other column), and the same
  heading of the same kind takes it again, so tiles, filters, formulas and links read it as before and no second tile stands beside a dead one. With every tile
  of it back and no hand on it, the dashboard is the one left as built again, and says so; a filter, a place, tabs, steps or a theme saved in that view is a hand on it (step SV2: its tiles
  alone may be the same), and the view stays. "The data no longer holds" is said, never "a newer file": a tab taken out does the same to a formula that read it (step WB1b). A page filter that names what this data no longer holds is let go and said (`ST.lost`, `PORTAL.kpiHost.lostSaid`).
- **Figures measured before their font had come (F439)**: told apart, the app was wrong and the check right: a downloaded page thinned its figures while its
  fonts were loading and never again. step PT1b (#1149) mended it meanwhile in `PORTAL.plot.room` (read again once the fonts are in); the charts-file check
  (`tools/charts-file.js`) serves the file's fonts late since this step, so it is red without that mend on every machine.
- **Checked**: `tools/check-exact.mjs`, `check-figures.mjs`, `check-plot.mjs`, `check-blocks.mjs` (all 134 kinds), `check-history.mjs`, `tools/charts-file.js`,
  `tools/charts-before.js`; the presses of F438, F435, F436, F417, F440 and F408 (`tests/points.json`), each red on `main` and green on the step's head.

## A figure is written with the decimals it needs (step R-Drawn-1; points F469 and F709; decisions 10218, 10219 and 10221)

Written 27 December 2026 by the step's worker, from the brief `docs/briefs/R-Drawn-1.md`. F502, the third point of the step, stands in `docs/reference/ingest.md`.

- **As many decimals as four figures hold, and no noughts after them (F469, decision 10218)**: `PORTAL.exact.plain` writes a figure nobody told how to write with two decimals below a hundred, one below a thousand and none from there; below one as
  step HF9 set it. A half goes away from zero, by the exact ten-thousandths. So a figure is never wider than "1,235" was before, and never further off than four figures allow:

  | 0.04 | 1.6 | 12.35 | 99.95 | 100.4 | 452.37 | 999.96 | 1,234.56 | 1,970,651.37 | -1.6 | 2 |
  |---|---|---|---|---|---|---|---|---|---|---|
  | 0.04 | 1.6 | 12.35 | 99.95 | 100.4 | 452.4 | 1,000 | 1,235 | 1,970,651 | -1.6 | 2 |

  Everyone who asked it before asks it still (the app's `grouped`, a file's `digits`, both moneys, `shape` with no decimals chosen), so the tile, the hint, a table, a chart's labels and scale, the show, the downloaded page and a copy say the same;
  the home's small tile and the scale of a chart of typed figures (`short` of `templates/canvas/renderer.js`) ask it now too: they rounded by themselves. Money goes by it as well ($1.6, as $0.6 before it); its short forms ($1.2k, $1.97M) are as they were.
  **What stays by its own rule, and why**: decimals chosen by hand always win; a per cent (`pct`); an average and a rate (`mid`, `nice`: one decimal on the tile and two in the hint since steps CP1b and VF2; `said` below a hundred), which are no sums and have decimals without end;
  a workbook's cell (`cell`, two decimals). A figure is only written otherwise, never counted otherwise.
- **A living block writes what it works out by the same rule (decision 10221)**: a sum of the rest, a change, an aim stand beside figures that the page wrote. Where those are written by `plain`, so is the one worked out (`plainly`, `figure` in `templates/blocks.js`):
  2 and 1.6 are 3.6, an aim of 20 beside 12.35 is 20 and not 20.00. A figure on its way between two months keeps the decimals of its pattern, or its digits would flicker; a form chosen by hand is kept. What is written after a rounded figure is that figure itself, never
  worked out from the rounded words (`scaled`: 2.4 written "2" made 3 of 4.1).
- **An empty cell stands empty in the window with the records behind a figure (F709, decision 10219)**: `openLines` (`widgets/reading.js`) asks a line's own figure (`pvFig`, `PORTAL.figures.value`): none is null, so the cell, the search, a filter on the figures and the workbook hold nothing there; a nought typed is 0. The foot
  adds up what is there and says nothing over a column with no figure. In an order an empty cell is the lowest, as in every column of that window.
- **Checked**: `tools/check-exact.mjs` (4c), `tools/check-blocks.mjs`; the presses of F469 and F709, each red on `main`.

## A tile copied, a dashboard copied (step CD1; the points F196, B17, F197 and B13; decisions 6105 to 6109)
What was wrong: a chart keeps the keys of its columns ("m0", "d0"), and every data source gives the same keys to columns of its own. Copied as it stood to a dashboard of another
source, "Sales" (650) showed that dashboard's Budget (31) under the title Sales, with no word about it. The list named every dashboard twice, a live tile broke once its first
was deleted, and "Make my own from this" brought charts that went on belonging to the first dashboard, under the name "New dashboard".
- **One rule, `PORTAL.tilecopy`** (`templates/tilecopy.js`: values in, values out; `tools/check-tilecopy.mjs`, `tests/test_tilecopy.py`): `give` copies tiles from one dashboard to
  another or beside themselves, `live` and `follow` make a tile follow another, `free` lets it go, `twin` copies all a dashboard keeps, `odd` knows a copy of before. The engine asks it
  through `giveTo` (`widgets/heads.js`) for Duplicate (the three dots, the panel's head, Ctrl+D), a paste and Send to…; the New screen's picker and Add an existing chart through
  `PORTAL.farTile` (`widgets/model.js`); a whole dashboard through `pgTwin` (`shell/documents.js`).
- **What a copy does with every key a tile holds**: `tests/tile_keys.json` names them all, by kind (a chart, a tile of another source, a text, a picture, a shape, an icon, a table, a linked chart, a controller, a living block)
  and by place inside (a pivot's boxes, a block's own values, a look, a run of words, a step), as the one cleaner knows them. A copy keeps each as it is, but those under `copy` there, each with its reason: an id of its own, the place and the
  steps of the first dashboard, what names a tile, a tab or a look that is not there, and where figures come from. That is the table `WAYS` of `templates/tilecopy.js`, by kind and name: nothing is left out for its name alone, and a key nobody has written
  down is kept. (A block's second side was called as a mark of this step was, and was lost: North against East became North against South.) An id is turned at the places that hold one, and nowhere else: a shop called as a tile's id stays a shop.
  `tools/check-tilekeys.mjs` opens the app and hands its own cleaner a tile of every kind, form, block and controller, noting every key it is asked for: one that is missing in the list, or no longer known, fails, and each sample's copy, cleaned where it lands,
  is that tile again. `tools/check-tilecopy.mjs` copies one of each kind with every key set to another source, to a dashboard of the same source and beside itself, value for value. A step that gives a tile a new key writes it into the list.
- **Where its figures come from (6105)**: a chart that lands where the same data source is read is an ordinary chart of that dashboard. Elsewhere it keeps its data source by name: a tile
  `type: "far"` whose `from` is the source itself (`PORTAL.shell.pages.reads`), never the dashboard it was copied from, so that one can be changed, filtered or deleted. A dashboard
  made before step DA3d3 with a file of its own is its own source: `whl` says that its own filters stay out of the copy (`OVER.bare`, `widgets/lines.js`). The dashboard it lands on narrows it by its own filters, by a
  column's name, as any tile of another source. A copy and a live tile are never tied to the columns' keys of the dashboard they stand on. Own columns, filters, order, look,
  goal, note, callouts come along. What names a tile that stays behind (a click that shows it, a controller followed) is left out. A controller drives the column of the same name there, or says which one is
  missing. A tile whose data source is not in this browser is not laid on another one's columns: it is not copied, and that is said; one that stood there already says that its source is gone and shows no figure.
- **One list, one switch (6106)**: Send to… lists every dashboard once, by the name it was given; over it stands Copy | Live, on Copy; the choice stays for the visit. Live is greyed with
  its reason for what is no chart. The message says where it went, what stays behind (the first dashboard's filters), Open it, and Undo, which takes it away there too, also after that dashboard took it in; where another tab of the browser
  took it in, that tab holds it, and Undo says that it is there and leads to it.
- **Live (6106)**: the tile keeps `li` ({ `at`, `id` }) and is, at every drawing, what that tile is now: its form, title, measure and filters; its place, width, tab and steps are its own.
  When the first goes, what is shown depends on whose figures it reads. A dashboard with a file of its own leaves its figures behind: the live tile goes on reading them, for good, under the filters
  that dashboard kept, and says "The dashboard it followed was deleted: it stays as it was there, with its filters." (a tile shown there before this step, by Show on, says and does the same). A dashboard drawn from a data source goes
  whole: the live tile shows no figure and says that Recently deleted brings it back. A chart taken off a dashboard that stands: the live tile keeps what it last was, and says so. Never does its figure become another one by itself. Changed where it was sent it stands by itself from then on, in the same step of Undo, and it is said.
  The filters it stood under are named with it ("The filters of “Alpha” no longer reach it: Shop: South."), for they are what makes 200 into 500 and 150 (`leftFilters`, `widgets/heads.js`; `says` of `PORTAL.kpiHost.overs`).
- **Copy on a dashboard (6107)**: in its three dots on the home and among its tools (`#sheet-copy`): every tile, text, table, filter, step, tab, saved view, theme, look, connector, order, and what was kept beside it
  (a board's cards, poured plans), with ids of its own (what shows is copied: a tile the app added for a newer file's column too), under "<name> copy", in the same folder, on the same data source; an empty page of the browser's memory is asked for first (the limit of fifty is said). One Undo puts it into
  Recently deleted, one more brings it back. "Make my own from this" is out of the code; picking single tiles stands at New dashboard > From an existing dashboard.
- **Duplicate and paste (6108)**: Duplicate stands in a chart's three dots and in its panel's head, as in a text's; the copy stands right after the first. A paste stands beside the first, or beside
  the tile chosen; what was copied on one dashboard is pasted on another.
- **A dashboard with a file of its own, deleted while others read it (6109)**: its figures stay as a data source by itself (`doc.stays`, `pgStays`, `pgLeave` in `shell/archive.js`), said as it is deleted
  ("Its figures stay in Data sources, for others read them."); Restore joins the two again (`pgJoined`).
  How that dashboard was arranged stays in the browser beside the figures, also once it is deleted for good (`left` on their entry in the list; `pgBehind`): the live tiles and the figures in words that followed it are read under its
  filters. Dropped, 200 became 650 by itself (the review of this step). It counts as nothing that draws on the figures, and a chart, a block or a figure in words made from them afterwards is read whole (`whl`).
- **A copy sent before this step (6109)** reads this dashboard's columns, and nothing marks it but its title. Where a chart's title begins with the name another data source gives to the very key it holds, and
  names no column of its own source, the tile says "Its title says “Sales”, its figures are “Budget” of this dashboard." with a button for each such source, "Take its figures from “Orders”", one step of Undo, and "Its title is right",
  which puts the question away for good on that chart (`ttr`). It is never put right by itself:
  a person may have named it so. A copy given a title of one's own cannot be told from any other chart.
