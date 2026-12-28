# The KPI engine: reference

Word for word from the instruction file as it stood before step RS1 of `docs/plan-restructure.md`, then kept up to date by each step. The rules in short, with the paths they apply to: `.claude/rules/kpi.md`.

## Rules (continued)

  Piece 2, a tile's head and tools (all in `lib/widgets/`: `dress`, `hrOf`, `quickTools`; the block "a tile's head" at the end
  of `styles/portal.css`):
  - **Every icon of a tile stands on the title's row, top right** (`.wg-hr`): **the tile's measure with the word
    "Measure" beside it**, the chart icon, and last one "more" icon. A view still makes `label.by` with the text "Measure"; the
    engine moves it. A new icon of a tile goes into `.wg-hr`, never over the tile.
  - **A tile's other choices (From, To, By, Split by, Show, Rows) stand on one line under the title**, each with its name beside it.
  - **One "more" icon (three dots) replaces the strip that popped up over a tile** (`.wg-more`, its menu `.wg-mmenu`): Change,
    Edit the figures, Move to a tab, Send to another page, Note, Width, Move earlier and later, Download, Remove; each line has
    `data-do`, a line of a short list `data-key`. **A tile is dragged by its title** (`.wg-qgrip`; a tile with no title has a small
    grip beside its "more"), its right edge sets its width. A new action of a tile is a line of that menu.
  - **No pencil on a page of KPIs** (an editor says `direct()`; the shell then shows no pencil): a change is kept at once, with
    Undo for a moment on the line over the KPIs. The pencil stays on a section's tiles.
    The rows-or-canvas switch therefore always stands on that line.
  - **Share and Load are removed**: a view is not handed over as a file.
  Piece 3, a page's tools in the top bar, saved views and filters (`barState`, `barTool`, `viewsPop`, `attnPop`, `cmpPop`, `lineRow`
  in `lib/widgets/`; `filters` and `shownOf` in `lib/kpihost.js`; the block "piece 3" at the end of `styles/portal.css`):
  - **The tools of a page of KPIs stand in the top bar, as one group**: Compare (`#portal-cmp`),
    Saved views (`#portal-views`, with their count) and the rows-or-canvas switch (`#portal-lay`). A page says what they show with
    `pt()` on its editor and acts with `tool(k, button, arg)`; each opens a small panel under its icon (`barPop`, `.wg-bpop`).
    (Since step EN3 it is the one small card, `PORTAL.menu.card`.)
    **Nothing of them is on the page** but Undo for a moment (since step FX21 they stand first in the title's row; no count of lines there). A new tool of a page is an icon of that group, never a row over the KPIs.
  - **About this data** (the shield, `#portal-data`) stands on the bar of a dashboard with data, in the app and in a downloaded file
    (since step CL7; it opened from the Needs attention panel, which is out of the code: observation 477).
  - **Views and bookmarks are one thing, a saved view** (`portal.widgets`, `{ v: 3, star, views: [{ id, name, items, shown, f, tab, cmp }] }`,
    up to twelve a page): the tiles, the filters and which filters show, and the tab under one name. "Standard" is the
    first line. **A star marks the view the page opens with**, and the front page's figures follow that view's filters (`syncStar`
    writes them to `PORTAL.saved`). The panel saves what shows under a name (the same name updates; the view kept by itself, "My view",
    takes the name), renames, updates, removes, and puts removed KPIs back. Saved filters and bookmarks kept before are carried over
    (`migrate`, `BM.legacy`). **There is no disk icon and no bookmark icon; do not bring them back.** `PORTAL.shell.bookmarks` now
    lists the saved views of every page (a slide's Link leads to one).
    (Since decision 5778 the figures of the home's tile stay those of the whole file, beside the mark Saved filters. What a view keeps of each tile as it showed: step SV2, `docs/reference/filters.md`.)
  - **No green bar under the pencil** (the pencil's mode is gone from the engine: `start`, `save`, `cancel` do nothing): Add a KPI is
    the plus; Reset is "Standard" in Saved views.
  - **A filter is one pill with its name inside** (`button.ddb` holding `em.ddl` and the value), sized to its text. **A cross on each
    removes it** (under the pointer; a long press on a touch screen) and releases its values; **a plus at the end** (`.ddplus`) offers
    every grouping of the page's data that is not shown. Which filters show is kept with
    the view (`shown`); Standard shows the standard set. A page passes `key` and `all` to `PORTAL.kpiHost.filters` and gets all of it.
  - **A page from a file asks which groupings are filters**: a switch each, the first six on (`#page-filters`, `d.filters`).
  - **A viewer keeps saved views too** (filters, which show, tab, comparison: `canV`), and still arranges nothing.
  Piece 4, the window that adds a KPI is a format pane (`openWin` and `openPart` in `lib/widgets/`; the block "piece 4" at the
  end of `styles/portal.css`; it replaces "one window read from the top down" below):
  - **The title stands first and must be typed** (`#wg-f-title` starts empty; "Add to the page" stays off, with "Type a title first.",
    until it holds more than spaces: `ready`). A KPI kept before titles were typed opens with the name it showed.
  - **On the left**: the title, **the charts as a gallery of real charts** (round step R17, the owner's observation 53, "Dashboards'
    Add window too": `.wg-gal.wg-live`, a frame that scrolls; each form this KPI can take drawn live from the page's own figures as
    it comes into view, by `PORTAL.chooser.live`, the description in that form the engine's own `asForm`, kept for the window's visit
    by what it shows, `THS`; its icon at its corner; a form it cannot take its icon alone, greyed; the chosen one ringed), and under them the chart itself (`.wg-prevcard`), which stays in view.
  - **On the right, a pane** (`.wg-fp-pane`): "Define filters" on top (`.wg-deff`; no explaining sentence), then the sections that
    open and shut, **one option per line**, its name beside its control, every control sized to what it holds and packed from the
    left. A new choice is one more line of a section.
  - **Below 900px** the pane stands under the chart and the chart is pinned while the options scroll.
  - **A divider between the chart side and the pane** (step N6, observation 87: the app's one divider, `#wg-dv`, `fpDivider` in
    `lib/widgets/`): dragged left the pane widens (330 pixels up to the lesser of the window less 300 and 62 parts in a hundred) and the
    gallery's cards and the chart shrink with it, live; today's widths until it is dragged; remembered on this device; the component
    window has it too; none below 900 px (one column there).
  - **The component window of a slide and of My dashboard is the same pane**: the kinds flat in one tile and the component itself
    on the left, its fields on the right. A table keeps the window's whole width (its grid is its own preview).
  - **Since step N3 the pane is laid out as the editing screen's panel** (the owner's observation 87; the block "the options of the
    Add window" at the end of `styles/portal.css`): one line per option, its name at the left (150 px) and its control filling the
    line to the pane's edge, every control one width, in the house corner (never a pill), a row of choices never on two lines; less
    and more on every figure (`stepped` in `lib/widgets/`, `.wg-stp`); a line between sections in the place of a box round each; a
    sentence of explanation on hover (Dimensions). A new option is a `field(...)` of a section and gets all of it.
- **Every view goes from the highest level to the lowest.** The owner's rule for KPIs: keep the summary
  and also the detail behind it. A view shows totals first, lets the viewer cut every panel by any
  dimension, compare months where that makes sense, filter on every dimension (several values at once),
  and reach the individual lines. Adapters therefore keep line-level rows (chargeback: one row per month,
  resource, project and cost centre, with names and IDs); they do not aggregate detail away.
- **A filter applies to the whole page, and so does everything downloaded from the page** (the page as HTML, its slide and its
  presentation program). An HTML file holds only the lines the filters let through and opens with the same filters on.
  This goes for any page that has filters. (Said first of the summary of Chargeback, Projects and People, pages that left with step CL8.)
- **KPIs a reader arranges** (the owner: "the user can add any number of more KPIs or remove KPIs from a page... super flexible, super
  dynamic... whatever I push as a code change becomes available for everyone by default, but the respective user should be able to remove
  that widget and add their own"). On every dashboard (`views/lib/widgets/`). **A block describes itself to the engine in a few words**
  (`PORTAL.kpiHost.block` in `views/lib/kpihost.js`: its records, its dimensions, its measures, its own filters), wraps its panels as the
  standard KPIs and keeps its arrangement under its own key. **A measure joined from another page on an ID** is a
  measure with `ids` and `worth` (each ID counted once). A joined measure says the period it covers (`span`). Where no ID matches,
  do not invent a join on names.
  A new block or a new joined measure is added the same way. **A block's arrangement is carried by a downloaded file** (the owner's choice): the shell writes every arrangement kept in the browser into the front page's data block (`kpis` in `fp-data`, by key; `PORTAL.kpiHost.layouts` and `.carried`), so a new page or block made with the engine is carried without any work. A view hands its standard KPIs to
  `X.board([{ id, name, size, draw }])`. **The pencil in the top bar arranges them** (Undo, Save and Cancel are the bar's icons): each KPI
  can be moved, resized or removed, "Add a KPI" opens a window, "Reset to standard" brings the standard back. **A reader's own KPI is a
  description, never code** (`{ form, m, dims, split, f, n, sort, size, title }`): a form (big figure, columns, bars, line, area, pie, ring,
  tree map, table and the further ones below: **every form is allowed**), a measure (amount, hours, resources, cost per hour, projects, cost centres, lines), **up to five
  dimensions** (the owner: "do not limit dimensions or filters to just one or two. The user can add up to five"; Month is one of them; each
  combination of them is one bar, slice or row, and one of the five may split it into colours or a table's columns; a click on a
  combination sets every one of its dimensions as a filter) and filters of its own, on any number of
  dimensions, on top of the page's. A new form, measure or dimension is added there
  once. **The standard list is the code's**, so a change pushed to it reaches everyone; a reader's arrangement is kept in their browser
  per page (`portal.widgets`): what they removed stays removed, their own stay, and **a standard KPI that is new since their last visit is
  added to their page** (the owner's choice; `seen` in what is kept). So give a standard KPI an `id` that never changes. **A reader's
  KPI follows every rule of the page**: a click on any of its marks filters the whole page, it follows the page's filters, a list longer
  than it shows has arrows, a person is counted once, a ratio is worked out from totals. **Mistakes are handled, never shown as a broken
  page**: what cannot be drawn is not offered and is said in words (cost per hour as a pie, a dimension by itself); a kept description
  that no longer fits the data (a column gone, a filter value gone) says so in its own tile and can be changed or removed; anything
  unreadable in what was kept is dropped; a pie of figures below zero is shown as bars. **A page the reader arranged presents and downloads
  as arranged** (the owner's choice): its slide shows the reader's KPIs (not the list of every line), and
  a page downloaded as HTML carries the arrangement (`widgets` in the data block).
  **A plus in the top bar adds a KPI** (the owner: "on the top row of a page, I want a plus button... a pop-up screen where the user can
  select what type of chart, the title and all possible options, and then click on Add. That widget gets added to the page"): `#portal-add`,
  shown where the page's KPIs can be arranged (an editor with `add`); Add puts the KPI on the page and keeps it at once, without the pencil.
  **Every tile has its own controls, without the pencil** (the owner: "inside the page, on that particular KPI tile, give an option to
  remove it... resize that tile and position it on the screen... once he arranges the tile, the user should be able to save that as a
  variant"): on hover a grip to drag it, Change (a reader's own KPI) and Remove (`quickTools`, `.wg-quick`), and its right edge resizes
  it. Such a change is kept at once (`apply`: as the view that shows, or from Standard as "My view"), with one Undo; the line above
  the KPIs then offers the views, "Save as a new view" under a name, "Show the standard" and what was removed, to put back. A page
  left standard shows no such line. In the Add window a KPI takes **several filters of its own, one after another** ("Done, add another filter").
  **Arranging is only for the web address and the installed app, behind the sign-in** (the owner: "all the capabilities to play around
  with the dashboard should be only possible for users logged in via web login or with the app, not for the already downloaded HTML"). A
  downloaded file (one page, chosen pages or the whole portal: every one carries `data-file` on `<html>`) shows the KPIs it was saved with
  and has no plus, no pencil for KPIs, no views, no Share or Load and no download on a KPI (`can` in `widgets/`). A new arranging
  feature checks `can` too. **What a downloaded file keeps** (the owner: "downloaded KPIs can change filter values and save a separate copy
  of filter data. That should be available"): its filters and clicks work, and its own Download saves a further copy that holds only the
  lines the filters let through, with those filters on.
  **The extras the owner chose**: further forms (heat map, scatter, combination of columns and a line, waterfall,
  gauge, figure with its trend, **map by country**: the map's land, `PLACE` holds where each country is, and a country without a
  place is named under the map); calculations in the description (`per`: the reader's own ratio, worked out from totals; `calc`: running
  total, share, change on the month before or the year before, average; `m2`: the second measure of a combination or scatter; `target` and
  `limit`); **drag and drop** (a KPI by its grip, its right edge for its width; the arrows stay for touch); **several named views of a page**
  (`portal.widgets` holds `{ v: 2, cur, views: [{ name, items, seen }] }`, up to twelve; "Standard" is always there; a view equal to the standard
  is not kept); **Share and Load** (the arrangement as a file `{ kind: "portal.kpis", page, name, items }`, read back with every check a kept
  one gets; another page's file or a file that is none is refused in words); and **a download on each KPI** (its figures as a spreadsheet file, the tile
  as a picture; a standard KPI as a picture).
- **More of what a KPI's description can say** (the owner ticked every one; all in `lib/widgets/`, so every page has them): the forms
  **pivot table** (rows, columns, the totals of both), **funnel**, **Pareto** (largest first with the running share as a line), **bullet**
  (a figure against its target) and **text** (a title and a text of the reader's own, `note`); `mode` (a split chart stacked, **stacked to
  100%** or **side by side**); `top` (**the largest 3, 5, 10 or 20, the rest together**) and `rank`; **a formula of two measures** (`op`:
  minus, times, as a percent of; `mb`: the other measure; always from the totals of each group) under **a name and a unit of its own**
  (`uname`, `unit`); the calculations **moving average of 3 or 6 months**, **year to date** and **year to date on the year before**
  (`calc`: `ma3`, `ma6`, `ytd`, `ytdy`);
  **going deeper by a click** (`drill`: one dimension at a time inside the tile, in the order of
  its dimensions, with a line of names that leads back up; the last level filters the page); **a filter on the tile itself** (`slice`: a
  list in the tile's head, for that KPI only); **a tile's height** (`tall`: low, standard, tall); and **copying a reader's own KPI to
  another page** ("Copy to…" among the tile's controls: it waits in the browser and is added to that page's arrangement when it next
  opens; what that page's data cannot show is said in its tile). What a tile's filter or drill shows is not kept: a page opens on the whole.
- **As much of a spreadsheet program as the page can hold, all in the engine** (the owner: "we are trying to rebuild maximum spreadsheet capabilities in this
  tool"; every item below was ticked or asked for by the owner, and all of it is in `lib/widgets/`, so every page has it):
  **combined charts** (form `mix`: up to four measures in one chart, each as columns, a line or an area, on the left or the right scale:
  `as0`, `more: [{ m, as, axis }]`); **a trend line and its projection** (`trend`: a straight line through the months, carried 3 or 6
  months ahead as dashed columns named under the chart); **small charts** (`multi`: the same chart once per member of a dimension, the
  six largest, on one scale); **how figures, months and text are written** (the owner: "currency or accounting... left-aligned or
  right-aligned... for text, numbers, date": `nf` number, thousands, millions, currency, accounting; `dec` decimals; `df` how a month is
  written; `align` and `nalign` for text and figures); **colours chosen in the tile** (the owner: "inside the tile, the user should be
  able to change the color, and until he changes again, that color gets saved": a click on a member's square in a legend opens a few
  colours and the device's picker; kept in the description by the member's name, `colors`).
  **A KPI with filters of its own counts under those alone** (the owner: "if no filter is selected, by default, that page's filters
  apply to that tile. If a filter is selected, then only that particular filter applies"): `own` in `lib/widgets/` takes every line
  of the page (`every` from `cur()`), not what the page's filters let through, and the tile says so.
  **The window that adds a KPI** (the owner: "unorganized... well aligned... expandable width and size... reduce the scrolling"): its
  choices stand in groups that open and shut (What it counts, Grouped by, Numbers dates and text, Targets colours and trend, Size and
  look), every field on shared lines (a control that cannot be used says why on hover, not in a line under it, **and so does a hint**);
  the window's corner can be dragged and the full-window icon opens it to the whole screen. A new choice goes into one of these groups.
  **It is one window read from the top down** (the owner: "remove the split window... one single window where all chart icons show
  on the top, followed by different options and the chart at the bottom. Make it beautiful"; `.wg-one`, `.wg-lead`, `.wg-prevcard`):
  the charts as soft tiles with their icon in a chip (two full rows of 16 on a wide window), the title beside the KPI's own filters,
  the groups (the four used less often start shut), and the chart itself at the bottom. The window of a slide's or My dashboard's
  components follows the same order. **Every field, list, row of choices and button in it is one control** (the owner: "different
  shapes: some are square and some are round. The width and thickness are not consistent. Some of the buttons look big"): `--ctl-h`
  (30px) high, a pill, one hairline; only a text of several lines and a grid's cell keep their own shape. **The same holds across the
  app** (the blocks "one control everywhere" at the end of `styles/portal.css` and `shell.css`): `.btn`, `.tb`, a list and a field of
  one line on a page or in any window are that height with round ends. The walkthrough measures the window.
  **A chart's icon is a small drawing of that chart in Set 2, the app's blue and the theme's clay** (round step R17; the owner's
  choice from the mock of observation 51: the app's blue `--acc`, the theme's warm second colour `--s2`, a pale blue and a pale clay
  mixed from them, the axis in the face's quiet text; `shape` and `chartArt` in `lib/widgets/`, the block "chart icons in colour"
  at the end of `styles/portal.css` and its copy in `shell.css`: change the two together). The drawing stands in a chip (`.wg-cic`); every colour is a token (`--ci1` to `--ci4`, the
  axis, the paper), with a dark form of the neutral ones. The chosen chart keeps its drawing, its chip gets a green ring and a
  tick (never white lines on a green fill); a chart that cannot be used turns grey; a long name ends with "…" on one line, the
  whole name on hover. The same drawings serve the Add window and a tile's chart icon and its forms. Earlier the owner rejected
  a tint per chart ("I didn't mean to say add artificial colors"): colour is in the drawing, never a tint of the line icon. A row
  of buttons with words (Columns, A line, An area) keeps the line icons (`shape(form, true)`). A new form gets a drawing in
  `chartArt` (it falls back to the columns').
  **The chart icon on a tile** (the owner: "every tile added will have a chart icon. Clicking on it gives the user the ability to
  change the chart type... not with a dropdown"): on a reader's own KPI, always there (`.wg-chartb`); a click shows as tiles the forms
  that can show that KPI as it is (`asForm`: measure, dimensions and split kept), one click changes and keeps it.
  **The pivot as in a spreadsheet** (`pivot`): with two dimensions or more the first one's members are sub-totals that open and shut;
  figures as they are or as a share of the row, the column or the whole, or running along the row (`pas`); data bars, a colour scale
  or marks (`cf`); a click on any heading sorts; a search over the rows; headings and first column stay in place.
  **Chart options** (group "Labels, legend and scale" in the window): figures on the chart shown or hidden (`lab`), the legend below (the standard),
  above or hidden (`leg`: `"a"`, `"off"`), gridlines (`grid`), the scale from zero, fitted to the figures (a line only: a column that does not start at
  zero misleads) or logarithmic (`sc`); a fitted or logarithmic scale is said in the tile's caption.
  **Five more forms**: radar, histogram (`hist`: a few far figures do not flatten the rest, the last range takes everything above),
  box and whisker (`whisker`: two dimensions, the lines reach one and a half boxes beyond the box, as is usual), sunburst (`sun`: the
  first dimension inside, what it is made of outside) and bubble (scatter with a third measure as the size, `mz`).
  **A form's key is never the name of a class the stylesheet already has**: a tile carries `wg-<form>` (a form named "box" once took
  the Add window's `.wg-box` size).
  **Page tools**: **slicer and timeline tiles** (forms `slicer`, `timeline`: every member, or every month, as a button with its
  figure; a click filters the whole page, the same click releases it; they keep every member when their own dimension is filtered:
  `without(dim)` from `cur()`, given by every block); **named measures** (a formula or a division with a name
  of its own, kept for the page in the browser, `portal.measures`, and offered among the measures of every KPI); **a chart's height
  dragged** by the tile's lower edge (`hpx`); **a note or a comment on a tile** (`memo`: written from the tile's own controls, shown
  under the KPI, kept with the arrangement, on a standard KPI too); **several values in a pivot** (`more`: each further measure a
  column of its own beside the total).
  **A new function in `lib/widgets/` is searched for by name first**: a second `named` once replaced the one that reads a view's name
  and no KPI drew.
  **The short dropdowns already on the pages are button rows too** (the owner: "for the existing ones, if there is an option to change
  it to icons or a more modern, more premium, polished look, change it"): the shell draws every dropdown of two to four short options
  as a row of buttons with the chosen one lit (`segOf` and `segs` in `shell/`, for every view's root; the `<select>` stays in the
  page, put away, with its value and its change event, so a view and the checks need nothing). **A view still makes a `<select>`**;
  never build such a row in a view. A dropdown that must stay one says `data-list` (a list that grows: a page's views, a tile's own filter).
  **A button of such a row carries a small icon before its words where an icon says it** (the owner chose "icons on the button rows":
  Columns, Line, Area; Amount, Hours, Resources; Country, CoE, Type...): `SEGICON` and `SEGPATH` in `shell/`, by the option's text. A row
  gets icons only when every one of its buttons has one; a new option's text is added there. **Tables, pagers and search fields have the
  same polish** (the owner chose "polish tables and pagers"; the last block of `styles/portal.css`): rows parted by one hairline with no
  grid of vertical lines, a row that answers the pointer with a green edge, a pager whose arrows fill with green and lift, a search field
  as a pill with its glass. A new table uses `.tbl`, a new pager `pagerOf`, a new search field `input[type=search]`, and gets all of it.
  *Replaced on 13 December 2026 by the owner's ruling of observation 106 (step HT8): a pager's arrows and a row under the pointer take the accent's tint and do not lift; the green edge is the chosen row's alone.*
- **A KPI can say its figures in plain words** (the owner chose "plain-words insights"; `say` in a KPI's description, "Say it in words"
  in the Add window; `insights` and `byMonth` in `lib/widgets/`): sentences of fixed patterns under the chart, filled from the KPI's
  own figures, **no model, the same figures always give the same sentences**. By month: the latest month on the one before, the highest
  and the lowest month, and a month that stands more than two standard deviations from the others (six months or more). By any other
  grouping: the largest and its share (a share only where the measure adds up), the three largest together, and the largest change
  between the last two months. Not with a calculation or small charts. A new sentence is a new fixed rule there, never free text.
- **What if: sliders on a tile** (the owner chose "what-if scenarios"; `what` in a KPI's description, "What if" in the Add window;
  `leversOf`, `whatBar` in `lib/widgets/`). The tile carries sliders from -50% to +50%: an amount has two (cost per hour, hours),
  any other measure one. **The scenario is each real figure times the sliders' factors, shown beside the real figures, never instead
  of them without saying so**: a figure shows the scenario with "really" and the difference; columns, a line, an area and bars keep
  their real figures and carry a violet dashed mark at the scenario; a table gains "What if" and "Change". Violet (`--wim`) is the
  scenario's colour everywhere; green stays the real figures'. Nothing of it is kept (`LIVE.what`): the page opens on the real figures.
  Not with a calculation, a split or small charts.
- **Tabs inside a page** (the owner chose "tabs inside a page"; `tab` on an item of the arrangement, `tabsOf`, `tabStrip`, `here` in
  `lib/widgets/`, so every page and block has it). A tile's own controls have "Tab…": to a tab that exists or to a new one, named
  in a small window. With one tab or more of the reader's own, a strip stands over the KPIs (the first tab is "Main": every KPI
  without a tab, and every standard KPI that is new); only the tab that shows is drawn, a new KPI is added to it, a tab can be
  renamed or removed (its KPIs go back to Main; nothing is lost). Tabs belong to the view, so they are kept, shared and carried
  with it. A page left alone has no strip. The tab that shows is not kept.
- **The tabs of a page stand beside its title, on the title's row** (the owner: "When tabs are created, position tabs in front of
  the page title at the top, in the same row"; `tabsUp` in `lib/widgets/`, `.xp-titlerow`): the engine moves the strip into the
  page's head once the page stands, so every page and block has it; a page without a head keeps the strip over its KPIs; on a
  phone the strip stands under the title.
- **The tools over a page's KPIs are one compact row of icons** (the owner, on the lines of views, layout and reading tools: "that
  looks very unorganized... like professional applications. Make it compact... change it to icons. Avoid more text"; `ib`, `popOf`,
  `toolRow`, `toolsUp`, `IC` in `lib/widgets/`). The lines behind the page (with their count), Compare,
  bookmarks, the view picker, the layout, Save as a new view, Show the standard, Undo and the KPIs removed stand as
  icons on the line that says what is filtered, at its right; each names itself on hover; a choice or a name opens in a small pop-up
  under its icon (Compare's four choices, the name of a new view, the KPIs to put back). The dropdown of Compare stays in the page,
  put away, with its value and its change event. What was just done is said for a moment and then fades. A page without that line
  has the row over its KPIs. "Showing everything" is said in two words, not a sentence on how to filter. A new tool of that line is
  one more icon there, never a button of words.
- **The page's tools on the top bar (plan step U7; the owner's observation 91)**: of a page's tools on the bar, Saved views (with its
  count) stands on the bar; Compare stands in the bar's More, its four choices opening under More;
  the engine still says what the page has (`barState`, `pt()`) and opens a tool's pop-up under the button it is given (`barTool`); which
  stands where is `PORTAL.barplan.plan` (see `docs/reference/ui.md`, "The top bar the same on every page").
- **A measure is chosen by its icon** (the owner: "for measure, change that to an icon. There's no need to put text"): a row of
  measures (and the layout's two choices) shows its icons alone, the words on hover and for a screen reader, and in a report
  (`SEGONLY` in `shell/`). A new measure word gets an icon in `SEGICON` and a place in `SEGONLY`.
- **A legend stands under its chart** (the owner: "legend should always be below the chart by default"): on the pages, in the engine
  and in the viewer; a reader's KPI may put it above (`leg: "a"`) or hide it. A new chart puts its legend after the chart.
- **One control** (the owner, on the page's lines: "different width, different height, different format, different shapes. They
  are inconsistent. Make all of them compact, all of them. Same height, all of them with curved ends"): every filter, dropdown, row
  of buttons, field, chip, tab strip and button on a page's lines is 30px high (`--ctl-h`), 12.5px, a pill (the block "one
  control" at the end of `styles/portal.css`). A new control takes that height and sets none of its own; a label stands beside
  its control on such a line, not over it. The walkthrough measures them. An icon button stays a square with round corners.
- **A free canvas** (the owner chose "free-form canvas"; `at` on an item of the arrangement: column, row, columns wide, rows high;
  `atOf`, `place`, `toFree`, `toRows`, `freeArrange`, `fill` in `lib/widgets/`, so every page and block has it). "Layout" (In rows,
  Free canvas) stands in the pencil's line and in the line of views. On a free canvas a tile's grip moves it to any place on the
  page's twelve columns and rows of one height, and its corner gives it any size; a dashed green ghost shows where it will land.
  **Tiles never lie on each other** (what a moved tile lands on moves down), **a tile is never lower than what it holds** (its rows
  grow) and a chart fills the height its tile has. Switching to the canvas keeps every tile where it stands on the screen; back in
  rows, the tiles keep their reading order. The places belong to the view (kept, shared, carried). Below 1000px wide the tiles
  stand in rows. A tile without a place (a new KPI) stands after the others.
- **A KPI of one page shown on another** (the owner chose "cross-page KPIs"; an item `{ type: "far", from, kpi }` of the arrangement;
  `far`, `foreign`, `showOn`, `wake`, `LIVE.eng` in `lib/widgets/`). A reader builds a KPI where its data is; "Send to…" on its
  tile then offers, for every other page, **Copy** (the same description counted from that page's data) and **Show** (this KPI as it
  is, on that page too). A shown KPI is drawn by its own page's engine, from its own page's data under that page's filters, has
  an arrow in its top right corner that opens its page (round step R18; a line under it before), and is live (see "Everything on a slide is live"); it has no controls of its own there beyond move, size, tab, note and
  remove. Its page is made ready without being shown (`PORTAL.shell.mount`). In a downloaded file that lacks its page, the tile says so. **No join is made**: the figures are the other page's own.
- **My dashboard** (the owner chose "your own dashboard page"; `views/mine.js`, view `mine`, address `#my-dashboard`, the grid icon in
  the top bar, `#portal-mine`; not in a downloaded file). A page of the reader's own with no data and no KPIs of its own: it holds
  KPIs of any other page, each sent there from its tile ("Send to…", "Show on My dashboard") and drawn by its own page. Everything
  else is the engine's (`bare: true` on `PORTAL.kpiHost.block`: no plus, no "Reset to standard", no Copy to it): tabs, a free
  canvas, views, notes. Empty, it says how to fill it. It presents as one slide (its head put away) and downloads as information only or as a presentation program: a file
  of this page alone would not hold the pages that draw its KPIs (`NO_HTML` in `shell/`). It is not on the front page and not in the flow of slides.
- **Chart stands first among a component's kinds, also when a component is changed** (the owner, on a phone, in the window that
  changes a Figure: "Where is the capability to add different charts or invoke from an existing page?"; it was offered only when
  adding, and last). In the window of My dashboard's components (`openPart`; a slide's is its editing screen's Chart chip since plan
  step S14), Chart is the first tile, lit softly; chosen while a
  component is being changed, the chart takes that component's place, size, tab and note (`put`). On a phone the kinds stand five
  to a row and the list of a page's KPIs scrolls with the window, not inside it.
- **A tile behaves the same whoever made it** (the owner: "Why is the behavior of KPI different in different tiles? Whether a
  page, a section, or a tile came from the source, the creator, or a user adds it, all behavior should be alike... For charts, show
  it as an icon. Clicking on it, it should show all possible options to change a chart, not as text"). A standard KPI that can be
  drawn in more than one way carries the same chart icon as a reader's own (`.wg-chartb`, top right), opening the same tiles of
  forms; the engine finds the tile's own choice (`select[aria-label="Kind of chart"]`), puts it away and sets it (`quickTools` in
  `lib/widgets/`). **A view never shows a chart's form as a row of words: it makes that `<select>` with that label and the
  engine does the rest.** **Every other standard chart tile has the icon too** (the owner chose "chart
  icon on every tile"; `showsOf`, `stdForms` in `lib/widgets/`): a standard tile says once what it shows in a KPI's own words
  (`{ form, m, dims, split }`, or a list whose first is its own form), on its drawing (`_shows`) or on its entry (`shows` in a block's standard list, a description or a
  function that reads the tile's own choices). The icon offers "As designed" first and every form the engine can draw it in (not
  Slicer or Timeline, which are filters); a form chosen is kept on the tile's item (`as`), drawn by the engine from the same lines
  under the same filters, and every click filters the page. A standard KPI given as a description has it without any work. A figure,
  a list of every line or person and a drawing with no such words keep no icon. **A downloaded viewer file draws such a tile in the form chosen** (the owner chose "chosen form in HTML
  files"; `board.chosen(id)` in `lib/widgets/` gives the description the engine draws it from,
  the block viewer in `lib/kpihost.js` turns it into the viewer's nearest panel): a pie, a ring, columns by member (`form` on a rank
  panel, `chosen` in `viewer.js`), a line or an area by month (`chart` on a trend panel; a trend's own Line or Area goes along too),
  month by month (heat) and a table (breakdown), **and also a tree map, a funnel, a Pareto and a waterfall** (the owner chose "more
  forms in HTML files"; `CHOSEN` and `chosen` in `viewer.js`, the same folding into "All others" and the same order of members as
  the engine). **Every other form is drawn as itself too** (the owner chose "the rest of the chart types in downloaded files"): a heat
  map of two groupings, a pivot (its shares, colour rules and further values), a scatter and a bubble chart, a gauge, a bullet, a figure
  with its trend, a radar, a histogram, a box and whisker, a sunburst, a map (the land goes along in the panel), columns with a line, a
  combined chart, a line or an area over members, a slicer, a timeline, a scorecard, a forecast, what changed and a text (panel `kpi`,
  `FORM` and `kpi` in `viewer.js`), counted as the engine counts them (largest first, the rest together where the page puts them
  together, a person once by country, type, CoE...: `once` in the file). **Which panel a KPI becomes is one rule for every page,
  `PORTAL.filePanel` in `lib/widgets/`**, used by the block viewer in `lib/kpihost.js`; a new
  form gets its panel there and its drawing in `FORM`, and the walkthrough ("forms in a file") compares it with the page. A KPI with a
  calculation, a ratio or a formula, or a measure the file does not carry, stays out of the file (the viewer adds up and counts; it
  does not divide). A reader's own KPI in one of these forms goes the same way, under the title the page shows (`board.title`). A form
  the viewer lacks is drawn there as its nearest panel, never left out. A new standard chart says what it shows.
- **A chart on a slide needs no page: the reader's own figures** (the owner: "create a new chart by uploading a file or by giving
  some data which is not connected to any of the existing pages... standalone or by connecting an existing page. Both capabilities
  should exist, like a presentation program"). In the window of My dashboard (and, since plan step S14, in a slide's chart window: "A chart on a
  slide" under "Design themes"), Chart offers first "From a file of your own" and
  "Type or paste the figures" (a grid, `gridOf`), then the portal's pages. The figures are read by the same fixed rules as a page
  from a file (`PORTAL.shell.pages.make` -> `pgQuiet` in `shell/`: no window, no leaving the slide), kept in that browser as one
  of the fifty, listed on My dashboard (where a newer file can replace them), and the chart is then described in the engine's own
  Add window like any other. Nothing new draws a chart: it is the engine's.
  **Its figures are changed where the chart stands** (the owner chose "edit typed chart figures in place"; `openFigures`, `figsOf`
  in `lib/widgets/`; `pgCells`, `pgRetype` in `shell/`; `PORTAL.sheetAgain` in `views/sheet.js`; `PORTAL.kpiHost.renew`): a chart
  drawn from figures of the reader's own has "Edit the figures" among its tile's own controls (and "Figures" under the pencil), on My
  dashboard and on the data set's own page (on a slide, its Chart panel's "Edit the figures", plan step S14). The same grid opens, filled with the figures as they were typed (`typed`,
  kept with the data set); a small table read from a file (up to 59 rows and 12 columns) is written out from what was kept. Saved,
  the figures are read by the same fixed rules and put under the keys the charts already use (`IN.page.align`, as for a newer
  file), so every chart drawn from them keeps its id, form, size and place and shows the new figures at once, without reloading;
  the data set's own columns and links stay, and a filter that is on keeps its names. A column that is gone is named, and a chart
  that used it says so in its tile.
- **A table is written as a grid, as in a spreadsheet** (the owner: "The table option is not friendly. Like a spreadsheet program, I
  should be able to add tables with rows and columns. Also, I should be able to copy-paste from a spreadsheet program"; on My dashboard `gridOf` in
  `lib/widgets/`, a slide's table being its editing screen's own since plan step S13a: "A table on a slide" under "Design themes"): a heading row, cells, a row and a column added by a button and removed by the cross at their edge, Enter and
  the arrows between cells, and cells copied from a spreadsheet pasted into any cell, the grid growing as far as the paste needs
  (up to 60 rows and 12 columns; what is beyond is said). The component's description stays lines with `|` (`note`), so a table
  kept earlier opens in the grid. Never ask a reader to type separators.
- **The window that writes a table has no second pane and no divider** (the owner, on a scrollbar between the form and an empty
  preview: "This divider is unfriendly, and the user experience in general is not great"): for a table the window is one column of
  its full width (`wg-wide` in `openPart`), the kinds in one row, the grid across the window with every column one width, and the
  grid is its own preview. Scrollbars inside the engine's windows are thin and without arrows. On a phone the kinds stand five to a
  row and the grid scrolls sideways inside its own frame. A window never shows an empty half.
- **Goals, a forecast and what changed are forms of the engine** (the owner chose "goals and scorecard", "forecast to year end" and
  "variance explained"; `score`, `fcast`, `bridge` in `lib/widgets/`, so every page has them). All three are fixed rules, no model.
  **Scorecard** (`form: "score"`): a line per measure (`m` and `more: [{ m, goal, low }]`; the first measure's goal is `target`, a
  limit with `limit`), with its figure, its goal, a bar and where it stands: on track from the goal, close from nine tenths of it,
  behind below that; for a limit the other way round. **Forecast to year end** (`form: "fcast"`): the
  year to date plus every month still to come at the average of the last three months that have figures; the months are drawn, those
  to come dashed. **What changed** (`form: "bridge"`, one
  dimension, `cmp`: the latest month on the month before, on the same month a year before, or the year to date on the same months a
  year before): from the first period's total a step per member (the six largest changes, the rest together) to the second's, with
  sentences that name the largest falls and rises. Its scale is cut so that the steps show, and the tile says so. A forecast and
  what changed need months and a measure that adds up (an amount, hours): otherwise the tile says why.
- **Search and ask in words** (the owner chose "search and ask in words"; the glass in the top bar, `#portal-search`, also "/" and
  Ctrl+K; `findOpen` in `shell/`, `find` in `lib/widgets/`). One field: pages are found by their names, and a question is read on
  every page of figures by **fixed rules, no model**: a measure by its name or a common word for it (`ALSO`), a grouping after "by" or
  "per", the name of any member as a filter (of two names, one inside the other, the longer), a month or a year, "top 5", and a word
  for a chart (`FORMW`). What is understood is a KPI's description like any other; the pages that understood most come first, and of
  pages that give the same answer one is kept. An answer shows its figure in the list and opens on its page in the Add window, where
  Add puts it on the page (not in a downloaded file, which finds pages only). Words that name nothing say so. A new measure or
  dimension of a page is understood without any work; a new common word goes into `ALSO` or `FORMW`.
- **About this data** (the owner chose "data quality panel" and "data dictionary"; the shield icon in the top bar, `#portal-data`,
  with the count of what is flagged; `quality`, `dictOf`, `openAbout` in `lib/widgets/`, so every page and block of the engine has it;
  not on My dashboard, which has no data of its own). One window, two parts. **Quality: fixed rules over
  every line of the page, whatever is filtered, nobody decides anything**: a grouping not given, a figure below zero or of zero, a month
  with nothing between the first and the last, a latest month much thinner than the ones before, a line that stands twice; "Show them"
  filters the page to those lines where a filter can say it. With nothing to flag it says so. **Dictionary**: every measure, how it is
  counted, the period a joined one covers and its figure on the page; every grouping, how many values it has and its commonest three.
  A new rule is a new fixed rule in `quality`; a new measure or dimension of a page appears in the dictionary without any work.
- **Everything on a slide is live; nothing is turned into a picture** (the owner: "every page that we create as a slide has to be
  interactive. No converting graphs or anything into images. Only if a user uploads an image then it is going to stay as an image").
  A KPI shown on another page, on My dashboard or on a reader's slide (`far` in `lib/widgets/`) is the chart itself, drawn by its own
  page's engine: its marks answer the pointer, its own controls work, **a click on a mark filters its own page and everything from that
  page that stands there is drawn again at once**; the arrow in its top right corner (`.wg-fromgo`, "From <its page>: open it"; a pill under it before round step R18) opens its page, and when that
  page is filtered a filter icon beside it says so and takes the filters off (`.wg-fromall`; `on`, `clear`, `picks` on `LIVE.eng`). The old rule
  "a click on it opens its page" is replaced by this. **On a slide of one's own (a canvas) a chart keeps a view of its own since plan
  step S14** (the owner's observation 11b): it is drawn from every line of its page under its own filters, whatever that page is
  filtered to, and a click on one of its marks filters the charts of that page on the slide while it shows, never the page (see "A
  chart on a slide" under "Design themes"). Never give such a tile `pointer-events:none`, never draw a chart to a canvas or
  an image for a slide. The only pictures on a slide are the ones a reader uploaded (a Picture component). (presentation program and the "as a
  picture" download of one KPI are files, not slides: their own rules stand.)
- **What already exists is used on a slide as it is** (the owner: "link pages to other pages, pages to dashboard titles, or data sources
  of the KPIs so that if it is already done, the user should be able to invoke that in the slide and use it"). In a slide's chart
  window (plan step S14: "A chart of it" lists every KPI the page has by its name, and a text's "Leads to" or a Link lead to a page)
  and in the Add window of My dashboard, "Chart" asks for the page and then offers **every KPI that already stands on it by name**: its standard
  KPIs (`{ type: "far", from, std: "<id>" }`, drawn by `LIVE.eng[from].std(id)` with all their own controls) and the reader's own
  there (`{ type: "far", from, kpi }`), beside "A new chart" (`list` on `LIVE.eng`; `from` in `openPart`). So give a standard KPI an
  `id` that never changes. **A component can lead to any page of the portal** (`to` in its description: a pill "Open <page>" under
  it), and **Link** is a component of its own (`kind: "link"`: the pill alone, large, named after its page unless the reader names
  it); the list of pages is the shell's routes (sections, pages, the reader's own slides and pages from files). A page the file does
  not hold is said, not linked. On a slide the presentation's own rule for links holds (out of the presentation and back).
- **Reading tools over every page's KPIs** (the owner ticked "lines behind a figure", "compare mode", "what needs attention" and
  "bookmarks"; one line over the KPIs, `pageLine` in `lib/widgets/`, so every page and block of the engine has it; not on My
  dashboard or a slide, not while presenting, not in a downloaded file). **Lines** (`openLines`; since step FX21, observation 488, opened by a chart's three dots alone, "The records behind it"): the lines the page
  shows as a table with every grouping and every figure a line carries, a search, a sort by a click on a heading, their total and an
  spreadsheet download; every tile's download menu has "The lines behind it" (a reader's KPI: the lines it counts, its own filters
  included). **Compare** (`LIVE.cmp`, `cmpSides`, `cmpPanel`, `#wg-cmp`): a tile over the KPIs with each measure on both sides and
  its change, and a ranked list by any grouping, what moved most first, a click on a name filters the page. Fixed rules: "A year
  before" is the same months a year earlier, "The months before" as many months just before; **with no month filtered** the latest
  month stands against the one before, and the latest year's months against the same months a year before; "Two values" sets two
  members of any grouping side by side. A measure joined from another page is left out (it covers that page's own months).
  **Bookmarks** (`bmOpen`, `bmGo`, `PORTAL.shell.bookmarks` in
  `shell/`; `portal.bookmarks`, up to sixty): the page's filters, its tab and what it is compared with under a name; going to one
  opens its page afresh with that state (`PORTAL.saved.first`: a bookmark's filters come before the saved ones, so **a page reads
  its opening filters with `first`, not `get`**), and a slide's Link component can lead to one (`to: "bm-<id>"`). A new reading
  tool goes on that line; the comparison and the tab that show are not kept unless bookmarked.
- **The KPI capabilities are one central engine; a new KPI page is a description, never a rebuild** (the owner: "capabilities as a
  central engine. Tomorrow no matter how many pages we add on the main dashboard, the entire capabilities should come as a default solution
  to a new page. I don't want to rebuild this every page by page. This is super important for stability and consistency"). The engine is
  `views/lib/widgets/` (every chart form, the plus, the pencil, views, drag and drop, Share and Load, a download on each KPI, what a
  downloaded file may do) and `views/lib/kpihost.js` (the head, filters that narrow each other, the chips, saved filters, clicks that filter
  the page). **A new KPI page or block is one call, `PORTAL.kpiHost.page({ root, ctx, view, key, title, data, DIMS, month, measures,
  standard })`**: its data file, what it can be filtered and grouped by, what is counted, and optionally its standard KPIs, each a
  description (`{ id, name, kpi: { form, m, dims } }`) or, only where a drawing of its own is truly needed, `{ id, name, draw(records) }`.
  With no `standard` the page opens with a set made from its description. **Never write a filter row, a popover, a chart or an arranging
  feature in a view**: if a page needs something the engine lacks, add it to the engine, so every page gets it. The walkthrough makes a
  page from a description and checks it. A page's head, its filter row, the list of a filter (the months too) and the line of chips
  are the engine's (`PORTAL.kpiHost.head`, `.emblem`, `.filters`, `.pop`, `.chips`). (The pages that came before the engine, Chargeback, Projects, People and the four blocks of Ops KPIs, left with step CL8.)
- **One head on every KPI page** (the owner: "move filters above summary and add the animation logo on the top right... the format is the
  same"): every KPI page opens with the title and the filters on the left (each 30% narrower than a sixth of the line, as many to a line as fit: the owner, "reduce filter width by 30%")
  and the animated emblem on the right (`.xp-head`), then the line with what is filtered. A new KPI page or block uses this head.
- **Filters can be saved** (the owner: "select filters and save. When I come back to the main page, the number should be based on the
  selected filter"). **Saving is an icon in the top bar** (the owner: "move that as a save icon on the top-right corner"; `#portal-keep` in `shell/`, shown
  only on a page or block with filters, lit when filters are saved; a click on the lit icon with the same filters forgets them). It keeps
  the page's filters in the browser, by name (`PORTAL.saved` in `shell/`): the page opens with them, and **the front page's figures for that tile follow them**,
  with the mark "Saved filters" on the tile. Forgetting them brings the whole figures back. Not in a downloaded file.
- **A page should not put the same figures in two rows of tiles or more than a few small lists side by side** (the owner, of the
  summary of Projects and People, pages that left with step CL8: "too cramped and congested... trying to stuff too many tiles. It's not user-friendly").
- **Every click filters the whole page** (the owner: "every KPI I should be able to click... a click should filter all the information
  on that page. Everything has to be dependent on each other dynamically"). A click on a tile, a column, a bar, a row of a list or a
  figure in a table sets a filter that everything on the page follows, and shows as a chip that removes it; the same click again
  releases it. A list whose own dimension is filtered keeps all its rows with the
  chosen ones marked. A new chart or tile is clickable from its first version.
- **Filters narrow each other, everywhere** (the owner: "when I select a value in a filter, the rest of the dropdown values of other
  filters should get filtered accordingly... everything should be super dynamically filtering across the page"). A filter's list offers
  only the values that still have data under the other filters (and under a value picked by a click on the page); a value that is ticked
  always stays in its own list so it can be unticked. This holds on every page and block of the engine. A new page or block
  with filters does the same, and the browser check tests it.
- **A person is counted once** (the owner: "each unique name is one person"). Wherever people are counted by country, location, type,
  CoE, work type or vendor, a person with lines under two of them counts under one only: that of their latest month, and there the one
  with the most hours, so the groups add up to the number of people. People per project stay as they are:
  a person on two projects works on both.
- **"Figures from" in the engine's Add window, and a description carried to another page (step N14; the owner's observation 86)**:
  `ask(mount, done, def, o)` takes `o.from` ({ list, now, go }) and puts "Figures from" first in the window (titled "A new chart"),
  `o.seed` (a description to start from, never "Change a KPI") and `o.said` (what a switch kept and dropped, said under it).
  `carry(def, names)` makes another page's description one of this page: its form, title and look kept; each measure, dimension and
  filter this page does not have dropped and named ([what, name]); a measure missing becomes the page's first, no dimension left the
  page's first; the members it lit go when its groupings change. One rule for every page of the engine; `PORTAL.farNew` calls it.

## The tabs of a dashboard as values (plan step U1)
- **The owner (13 December 2026, observation 108: "Yes, rules first")**: what a dashboard's tabs are and what an operation on them
  gives is decided in one part of values, `templates/views/lib/widgets/tabs.js` (`PORTAL.tabs`), the engine's first part, which names
  no page and no screen: `list(items, tabs)`, `show(tabs, want)`, `add`, `rename`, `remove`, `order` (arrangement in, arrangement out;
  a refusal gives back what came in), `step(before, after)`, `strip(o)`, `clean`, `name`. The row of tabs beside a page's title, a
  tile's "stands in the tab", the editing screen's strip and Undo all ask it (`tabsOf`, `tabNow`, `tabDo`); never decide a tab's
  order, name or existence anywhere else.
- **A view keeps the order of its named tabs, an empty one included** (`tabs`, twelve names at most, made safe by `clean`): a view
  kept before has none and reads as it always did (the names its KPIs carry, as they first come, Main first). It travels wherever the
  view's arrangement travels. "+ Tab" keeps the new tab at once, as one step of Undo; no tab is held aside until its first KPI.
- **A dashboard gives the editing screen `dash()`** on its editor (`DASH` in `lib/widgets/hand.js`: `ctx`, `show`, `add`, `rename`,
  `remove`, `order`, `undo`, `redo`, `canUndo`, `canRedo`, `said`, `listen`) and is `direct` only where nothing can change.
- `tools/check-tabs.mjs` (run by `tests/test_tabs.py`) checks the rules with nothing of a browser beside them.
## The chart a column makes, and what an insert bar holds, as values (plan step U2)
- **The owner (13 December 2026, observation 108: "Yes, rules first"; observation 92, "Inside Add a chart")**: the chart one column of
  a data set makes is one rule of values, `PORTAL.inserts.column(col, o)` (`templates/views/lib/widgets/inserts.js`, the engine's
  second part; no page, no screen): a figure with its trend where there are months (the figure alone for one month or a ratio), the
  main figure by month (as an area past two years), a ring for a grouping of six values or fewer, bars of the largest ten otherwise,
  with its title. The engine's `byCol` (Add a chart's "One of its columns") and a dashboard built from a
  file (`kpiHost.auto`) ask it; never a second rule of a column's chart. `columns`, `low` and `bar` (the insert bar's chips) live there.
- **A dashboard gives the editing screen `put(part, said)` and `place(spec, said)`** on `dash()`: a tile of the kind a chip or a seed
  names, a chart chosen in Add a chart; each lands on the tab shown (`here`) as one step of Undo.
- `tools/check-inserts.mjs` (run by `tests/test_inserts.py`) checks the rules with nothing of a browser beside them.

## Which cards a thing shows, a tile's look, Copy the look and the list of everything, as values (plan step U3)
- **The owner (observation 108, "rules first")**: `PORTAL.cards` (`templates/views/lib/widgets/cards.js`, the engine's third part)
  names no page and no screen: `kind(tile)`; `of(kind, o)` the cards in order; `clean`, `read`, `write` a tile's look (the format
  ribbon's names and limits: the engine's `fxClean` and `fxChange` ask it, so the ribbon and the panel write through one writer);
  `brush` and `give` what Copy the look takes and gives; `list(arr, o)` the rows of everything on a dashboard.
- **A dashboard gives the editing screen** on `dash()`: `sel`, `choose(id)`, `about()` (the tile chosen as values: its kind, its look,
  its options by `optsOf`, its fields), `look(k, v, o)`, `opt(k, v)`, `field(k, v)`, `rows()`, `hide(ids, on)`, `brush(keep)`,
  `brushing()`, `del()`, `slides()`, `table()`, `part()`, `figures()`. While the screen listens, a click chooses a tile and no pane is
  docked (`editOn`); a tile hidden keeps `hide: 1` and is left out where the dashboard is drawn.
- `tools/check-cards.mjs` (run by `tests/test_cards.py`) checks the rules with nothing of a browser beside them.

## A tile's place as values (plan step U4)
- **The owner (14 December 2026, observation 91: "one way of placing (free with smart guides and same-size snapping on dashboards
  too, "Snap to columns" kept as a choice)"; observation 108: "Yes, rules first")**: where a tile stands and lands is one rule of
  values, `PORTAL.places` (`lib/widgets/places.js`: `clean`, `fine`, `span`, `box`, `at`, `settle`, `nudge`, `way`, `toRows`,
  `toCanvas`), naming no page or screen; the engine's `atOf`, `place`, `toRows` and `toFree` ask it. A place `at` keeps its four
  numbers, to a quarter of a column and of a row: whole with "Snap to columns" on, quarters with it off; a dashboard holding a quarter
  is drawn on a grid four times finer (`.wg-fine`, 48 columns, the same gaps). Tiles never lie on each other (`settle`); a tile is
  never lower than what it holds. Where a tile lines up is the canvas's one rule, `PORTAL.canvas.snap`, on the tiles' boxes in pixels:
  never a second rule of lining up. Rows or canvas is the dashboard panel's Layout on the editing screen (no longer the top bar's
  switch). `tools/check-places.mjs`, `tests/test_places.py`.

## The tiles close up by themselves (step FX23, observation 490; decisions 5840 to 5847)
- **The owner: "The space should be adjusted by the system", chosen "Always, by itself"**: after a tile is made larger or smaller, moved, deleted,
  added, brought by a copy, sent here, hidden or shown, the others of its tab close up at once: no band empty across the page, no hole a following tile
  fits; the tile in hand keeps the place it is given, no tile changes its size, one Undo takes back the whole.
- **One rule of values**: `PORTAL.places.close(list, id, a)` (tiles with places) and `fill(list, id)` (rows: the order alone). The others are taken in the
  order they are read, each to the first free place it fits; nothing passes a tile as wide as the page that is no chart and no plain sentence (`wide`, `full`: words count as a head where a paragraph is a heading); a tile laid over
  others goes with the one it lies on; let go past the middle of a tile, the tile in hand stands under it.
- **One place asks it** (`widgets/kpi.js`): `pushUndo` keeps how the tiles stood (`closeMark`), `saveNow` compares and closes (`closeUp`), `place` says which
  tile is in hand (`HELD`) and takes a step up or down past the next tile, `glide` moves what moved in view (`--du-360`, none with less motion);
  `takeIn` asks it for tiles sent here. A new way to change a tile's place needs nothing of its own as long as it takes a step of Undo and is kept by `saveNow`.
- **A tile's height is its own** (`fits1`, asked once the tile in hand is drawn): lower than what it holds it takes the rows it needs ("A tile is never lower than
  what it holds."), so no row grows and the tiles beside it keep their height; a drag that ends where it began takes no step. A tile let go over a row before its
  middle stands in that row (`close`). **A new tile comes into view** by the one `seen(id)`, clear of the bars; never a `scrollIntoView` of an add's own.
- **Not**: as a dashboard opens, a view or a look is put on, a tab gets another name, the page's own arrangement comes back; where Free canvas was chosen
  under Layout (`mv.free`, `laidFree`) or a tab has a zone (`closes`); the order on a phone. A dashboard whose tiles got places by a drag is no free canvas:
  `dash().lay()` says "rows".
- `tools/check-places.mjs` (with 400 made-up dashboards), the walk's block "FX23".
- **The tiles go back as they stood (step WK-A, the full walk's fault A3, point F353; decision 10045; added to decisions 5840 to 5847 on the
  owner's word of 24 December 2026, about 20:42 UTC, asked by the coordinator: "FX23 stays, with one line added: a hide keeps how the tab's tiles
  stood, and the eye pressed again puts the tiles back as they stood")**. Until then each press of an eye closed the tab up by itself, taking the
  tiles in the order they are read, so hide then show was no way back: a narrow tile pulled up into the freed place stayed there and holes stood
  where none had been, also after a reload. Now a hide still closes the others up at once, as FX23 has it, and the first hide keeps how the tab's
  tiles stood before it: `stood` of what the arrangement keeps beside its tiles (`mv`, with the view, so it holds over a reload and goes back with
  Undo), under every tile hidden since: the order as numbers, the places on a canvas, and one short word for how the tiles stand after the last
  press of an eye (`PORTAL.places.stood`, `stand`). While nothing but eyes is pressed that stays the one way back (`PORTAL.places.back`: the tab's
  tiles stand exactly as the last press left them, the same tiles, hidden or shown, in the same order, of the same widths, at the same places):
  a further hide closes up as ever and keeps the same way back; a show lays the tiles as they stood and closes up over those still hidden; and
  when the last of them shows, every tile stands where it stood and nothing closes up over it, **in whatever order they were hidden and shown**
  (the first tile and a narrow one of a lower row, shown from the top as they were hidden; two that stand alone in a row). Where a tile was moved,
  sized, added or deleted in between, or a tile hidden before all this is shown, the others close up as ever. Made safe by `PORTAL.places.kept`,
  asked by the arrangement's one cleaner (`PORTAL.dmove.more`): kept only for a tile that is there and hidden; nothing is kept once all show. One
  place asks it, `hideSet` (`widgets/hand.js`: `stoodOf`, `stoodRec`, `stoodPut`), for the eye of the list as the dashboard reads and of the
  editing screen alike; each press is one step of Undo as before. `tools/check-places.mjs` (rows, a canvas, every change in between, the cleaner),
  the walk's block "The eye list everywhere" (U15d, part 2b: a reload in between, two tiles in either order, each at its place and size, a move in
  between, Undo).

## One tile and its controls, one chart window (plan step U5)
- **The owner (14 December 2026, observations 90 and 91: "I don't want the user to feel two different objects inside the same
  application"; "one tile and its controls, one chart window")**: a chart carries the same head wherever it stands, on a dashboard's tile
  and on a slide: its form as its drawing (a click shows the forms that can show it), **Measure** and **By**, then its three dots, then the
  source arrow last on the title's row (the filter icon with a dot beside it while a filter is on). What the head shows, what the three
  dots offer and in which order (Change this chart, Figures from…, Edit the figures, Open its page, Move to a tab, Send to another page,
  Put on a slide, Add a note, Width, Move earlier, Move later, Download, Back, Remove), where the arrow leads (none on a tile of the
  dashboard's own data) and what a change in the head gives (through the page's own `put`; a new form keeps the title) are one rule of
  values, `PORTAL.chead` (`lib/widgets/chead.js`: `head`, `by`, `dots`, `change`; `win`, asked only by the hidden shortcut, was deleted
  with it by plan step D6), naming no
  screen; `tools/check-chead.mjs`, `tests/test_chead.py`. One renderer draws the head (`PORTAL.farNode.head`) and one the three dots and
  their menu (`PORTAL.farNode.dots`, the one menu rule `.mn`, `.mn-r`). On the editing screen a change in the head is kept, one step of
  Undo; where the dashboard is read it is for the moment (held, never kept; "Back to the dashboard as kept"; let go when the editing
  screen opens), as on a slide. A standard tile keeps its page's own controls (Measure by its icon, the chart icon with "As designed")
  and the same three dots. Add a chart is one window: on the editing screen the screen's Add a chart (step N14, "Figures from" first,
  "One of its columns"; the insert bar's Chart and a tile's "Figures from…" open it, in a tile's place keeping its place, size and tab;
  the hidden shortcut that opened the builder of step N14 where the dashboard is read was deleted by plan step D6); the engine's own add window never opens on the editing
  screen; a chart's options are the panel's cards ("Change this chart" read opens the editing screen with that tile chosen).
## Steps on a dashboard (plan step U6)
- **The owner (14 December 2026, observation 94: "I like bringing the steps concept into the dashboard. That way, a user can build a dashboard like a storyline", chosen "Each step lights its tiles"; observations 88 and 90)**: a dashboard has one strip of steps, kept with the view as `steps` (as its `tabs`), and each tile says the steps it shows in
  (`shows`), carried through every change of the tile as its tab and place are. What a strip and a tile's steps keep, what adding,
  renaming, removing, reordering a step, putting a tile into one or out of it and the strip's look give, what each tile does while a step
  is chosen and which tab then shows are one rule of values, `PORTAL.dsteps` (`lib/widgets/dsteps.js`: `strip`, `shows`, `tidy`, `start`,
  `add`, `rename`, `remove`, `drop`, `order`, `put`, `set`, `colour`, `chips`, `show`, `walk`), naming no screen; what a step does to a
  tile is the canvas's one rule, `PORTAL.canvas.step`, asked with the tiles as its things, never a second rule; `tools/check-dsteps.mjs`,
  `tests/test_dsteps.py`. A step removed takes only each tile's place in it; the last removed takes the strip. The step chosen is the
  visit's (never kept). With tabs, one strip for the dashboard: a step whose tiles stand on none of the tab shown shows the tab of its
  first tile. The engine gives the editing screen `dash()`'s `steps`, `stepsOf`, `stepsStart`, `stepAdd`, `stepRename`, `stepRemove`,
  `stepsDrop`, `stepOrder`, `stepPut`, `stepSet`, `stepColour`, `stepGo`, `stepsSel`, `stepsChoose`, each change one step of Undo.
## A table on a dashboard as on a slide (plan step U3b)
- **The owner (14 December 2026, observation 110: "Why is insert table different in dashbaord ? We agreed to have the same as the slide with table insert with mouse drag and drop and all of its capabilities on the right panel"; observation 108)**: the engine's `dash()` gives the editing screen `draw(k)` (the bar's Table armed: the next drag or click on the dashboard
  draws a table tile whose `tb` is the canvas's table made at once, as many rows and columns as `PORTAL.tables.drawn` says for the place
  in pixels; pressed again, one by itself), `drawing()`, `tableOf(id)` (a table tile's table: its `tb`, or a grid of words typed before
  made into one), `tableNode(id)`, `tableEd(id)` (the tile typed in place: its own drawing keeps its room, hidden) and `tableKeep(id, tb)`
  (what is typed kept with the tile, the visit one step of Undo, a step again after an Undo or a Redo). The frame's drawn table asks the
  same rule (a click there is three by three now, as on a slide). `table()` ("Open the table") is deleted.
## Every table capability of a slide on a dashboard, one engine (plan step U3c)
- **The owner (14 December 2026, observation 112: "I clearly said I need every capability of the table and its related topics that are available in the slide, in the dashboard. Table formulas, anything related to the table that we built in slides, should be available in the dashboard. It should be the same engine, not a separate engine. Confirm that you have not developed a different engine. If it's the same engine, then it should be available here also."; observation 108, "Yes, rules first")**: the engine's `dash()` gives the editing screen
  `linkMake(id)` (a linked chart tile beside a table tile, by `PORTAL.tables.linkTile`; one step of Undo, chosen), `link(k, v)` (one value
  of a linked chart's panel by `PORTAL.tables.linkPut`; "hide" hides its table tile), `dup()` (the tile chosen duplicated beside it, a
  table's copy a table of its own) and `tablePut(tb, said)` (a spreadsheet's table as a table tile); `about()` says a linked chart's `lk`,
  its table tile (`lkt`), hidden or not (`lkh`). A tile of kind `lchart` is cleaned by `PORTAL.tables.link`, drawn by the canvas
  (`chartTile`, `linkObjs`) from its table tile's table with that tile's filters for the moment (a filter set redraws it, `lkFollow`);
  its cards are `PORTAL.cards.of("lchart")`: the linked chart's card, then the tile's box.
## A dashboard's look from its theme (plan step U8)
- **The owner (14 December 2026, the owner's observation 91 ("… one table (as N15e), themes for dashboards (a design theme a dashboard may wear, the house theme by default), the same top-bar tools on both"; observation 90, "I don't want the user to feel two different objects inside the same application"; observation 82, one default colour and Pick a colour; observations 72 and 106, the app always wears the Madav house theme; observation 108, "Yes, rules first"))**: a view keeps the design theme the dashboard wears as `th` (cleaned by `PORTAL.dlook.clean`;
  none: the house theme), carried by Undo, Redo, a view shown, a file's `kpis`; the engine asks `PORTAL.dlook.of` with the theme as slides
  wear it (`PORTAL.shell.slides.wear`, `has`) and lays `PORTAL.dlook.vars` on the tiles' holder (`wearPaint`: class `wg-worn`,
  `data-worn`), so a chart's colours, the figures, a tile's titles and words and its corner follow the theme; `dash()` gives `wear()`
  (its key and the default colour, `PORTAL.dlook.def`) and `wearSet(k)` (one step of Undo); `tools/check-dlook.mjs`.
- **The owner (14 December 2026, observation 91: told the differences, the owner ticked every one to become one: "… the same top-bar tools on both"; the top bar: "kept: the pencil, Present, Download, Saved views (with their count), Needs attention, Upload … the same on a dashboard and a slide")** (plan step U9): **the same tools on a slide's charts as on a dashboard.** A slide of one's own that holds live charts shows
  Saved views (with its count) on the bar, in the place a dashboard has them. A saved view of a slide keeps what the
  reader set for the moment: each source page's filters a click set on its charts (the chart's own view, `lens`, read and set by name:
  `get`, `put`, the shape `{ months, F }` of a dashboard's saved filters) and each chart's head changed (U5's `held`), by the chart's id;
  applied, it gives back what still stands on the slide. Kept under `portal.slide-views` by slide (a line of the workspace's `PARTS`).
  The
  rules are values in `PORTAL.sviews` (`templates/views/lib/widgets/sviews.js`, a part before `model.js`): `N`, `named` and `fOf` are the
  dashboard's own (its views ask them), `take`, `clean`, `save`, `apply`, `remove`, `says`; `tools/check-sviews.mjs`,
  `tests/test_sviews.py`. The panel Saved views is one maker for both since step EN3 (`PORTAL.sviews.open`).

## The charts picked in Bring your figures (plan step U10)
- **The owner (12 December 2026, observation 93; chosen "Yes, pick from the proposals")**: before a dashboard is made from a file, the
  proposed charts are drawn live, each ticked; untick, add from the gallery, reorder by a drag; then "Make the dashboard". The proposals
  are `auto` (or `fill` for a template), the gallery `PORTAL.inserts.column`: never a second rule. The list is values in
  `PORTAL.inserts.picks` (`lib/widgets/inserts.js`: `start`, `gallery`, `tick`, `add`, `move`, `order`, `all`, `same`, `chosen`, `fit`,
  `sig`), checked in Node by `tools/check-bring.mjs`. A dashboard made of them keeps `charts` ([{ name, kpi }]) on its data set;
  `PORTAL.kpiHost.picked(desc, charts)` builds it before a template or the rules (`o.charts` from `views/sheet.js`): each chart checked
  against the figures (one whose measure or grouping is gone is left out and said), in the order given, laid by `lay` with the widths of
  `picks.fit` (a figure 3 to 6, a ring 4, bars 6, by month or split 8, a table 12).
## Drawing a tile's place; the studio frame deleted from the engine (plan step D5)
- **The owner (observations 91, 111 and 113)**: the engine's part `lib/widgets/hand.js` (named `studio.js` until D5) holds the tile chosen
  on the editing screen, making things by hand, a tile's look as values and what the editing screen asks (`DASH`). `dash()` gives
  `draw(kind, part)` (a Table, a Text of the part named, a Chart: `DEFAT`; no picture, observation 113), `drawing()` and `drawPart()`;
  `arm` holds the kind armed (`EDRAW`, `data-draw` on the tiles' holder, Escape lets it go); a place drawn for a chart waits (`ECHART`)
  for the chart Add a chart places next (`placeChart`), and anything else done first lets it go. A tile is chosen on the editing screen
  alone (`editOn`; `canHand`: not for a viewer, in a file or while presenting). Deleted with the frame: `STUDIO` and `studio()` on an
  engine, the docked pane (`DOCKING`, `live`, `otherPane`, `dockTop`, `dockFoot`, `.wg-dock`), the strip's tool and its Lay over
  (`LIVE.hand.tool`, `LIVE.hand.over`; `LIVE.hand` keeps "Snap to columns" alone), a column dropped on the page or on a chart (`dropCol`,
  `hoverCol`, `addCol`; `cols()` and `byCol` stay for Add a chart's "One of its columns"), the frame's grid of words for a new table
  (`newTable`), the ribbon's way in (`fxAct`, `STUDIO.fx`), the pill that floated the page's line (`wg-tfloat`). The window that adds a
  KPI and a component's window open as windows alone.
## The head in a file (plan step U11)
- **The owner (13 December 2026, observation 98, chosen "All four")**: a downloaded file draws the app's head by the one rule:
  `PORTAL.chead.head` with mode "file" gives the same form, Measure and By as on a dashboard and a slide (its source named without a way
  there, no filter icon, nothing kept, nothing to go back to); `PORTAL.chead.dots({ where: "file", rows, many })` gives what a file can do
  with one tile: its figures as a spreadsheet, the tile as a picture and, where the file holds lines, the lines behind it; nothing that
  arranges. The engine's board gives a file the theme it wears (`board.wear()`) and its strip (`board.steps(ids)`); a panel of a file says
  its tile (`wg`) and whether it is the reader's own (`own`). `tools/check-chead.mjs` holds the file's head and dots.
- **A dashboard from a file watches a folder (plan step U12)**: "Watch a folder" stands beside "Newer file" in the page's own tools (`views/sheet.js` asks
  `PORTAL.shell.watch`); a file picked up is put under the keys the KPIs know (`IN.page.align`), so every KPI, tab and layout stays, and
  the page and every chart drawn from the source are made again (`PORTAL.sheetAgain`). The rules: `docs/reference/ingest.md`, "A source
  watches a folder".
## A chart block on a home tile is the chart alone (plan step U15)
- **The owner (14 December 2026, observation 128: "What I wanted is just to add the graph and the numbers, not the filters, not the
  selection of chart types, and not the title of the chart. Maybe the title of the chart on the bottom"; chosen "Yes, but no legend
  either")**: a chart block of a home tile (`far`, added with "+ Add a block") is drawn live by its page's engine and then shown bare: the
  chart and its figures, its name a small caption under it (12.5); no title on top, no Measure, Split by or chart-type buttons, no open
  arrow, no legend; a click on it, on a mark too, opens its dashboard by the chart's own way there. Blocks added before take the look by
  themselves. What a block draws on a home tile is the pure `PORTAL.homeplan.look(t)`, asked by the home and so by a file of the whole
  portal; number blocks unchanged.

- **One press lands in the first free place; stacked charts without seams (plan step U15f, observation 136)**: `PORTAL.places.free(items, [w, h])` (`lib/widgets/places.js`) is where a tile added by one press of the editing screen's bar lands on a free canvas: the first place, row by row and column by column, that meets no tile of the tab shown; `dash()` gives `insert(kind, part, point, said)` (its `add` adds a tab); `tools/check-places.mjs`. A stacked column, bar or area is one stack drawn by `PORTAL.stack` (`.sgs`, its parts from its base, the lower in front; the stack rises as one); `tools/check-stack.mjs`.
- **The eye list as a dashboard reads (plan step U15d; the owner, 14 December 2026, observation 133: "Show this icon with an eye icon even on the previous screen. That way, the user can hide and unhide tiles without going to change mode. Also, bring this icon even on the home page, where, by clicking on that, the user should be able to hide and unhide the presentation or dashboard tiles on the home page... Also, once you go inside the slides or presentation window, the same button where the user can quickly hide and unhide tiles on the screen"; chosen: "One icon, one list", "Its own step after U15c")**: one list rule for the three places in U3's part `PORTAL.cards` (`lib/widgets/cards.js`): `rows(kind, src, o)` ("dash": U3's `list`; "home": the home's tiles; "deck": a presentation's slides; each row `{ id, name, hidden, n }`, `n` its place, kept when hidden), `eye(items, ids, on)` (the `hide` of each, a new array), `place(items, id, to, o)` (one put among its own tab's tiles, never across tabs), `drawn(items)`, `shown(src)` (the slides presented, each keeping its number) and `ICON` (layers with an eye); none touches the value it is given; `tools/check-eyes.mjs` (run by `tests/test_eyes.py`). The engine (`lib/widgets/hand.js`) gives the dashboard's rows (`dashRows`, also `dash().rows`), a tile hidden or shown by `hideSet` (the same `hide` as the editing screen's eye, now also where the dashboard reads, behind `canHand`) and a tile moved by `placeSet` (`dash().move`), each one step of the page's Undo and kept as the view that shows. The icon stands on the page's own line of tools (`lineRow`, `#wg-eyes`, before what was just said and Undo), never on the top bar; not in a file, not for a viewer.

- **A tile's head on one line (plan step U16; observations 124 and 131)**: a tile's title, its Measure, chart icon and three dots stand on one line (the choices under it keep their own line); the title gives way first (cut with an ellipsis), then a label's words (Measure, Split by, From), then the head's icons stand on a line of their own under the title, at the right (`rf-two`; step CL6, observation 479, the owner: "show it on the second line ... not as scrolling"; from a tablet's width up: on a phone they scroll sideways inside it); never a taller control. The title keeps its whole line then, and nothing of the head covers the chart; in a tile of two columns the icons go on to a third line.
- **What a tile draws fits the tile at every width it can have (step CL6, decision 5719; observation 479: "Scrolling is annoying")**: a form drops its columns by
  its own tile's width (a container of its own: `.wg-scs`, `.wg-rbox`, a sunburst's `.wg-sbox`), never by the window's: a narrow tile in a wide window kept all six columns of a
  scorecard, and the page scrolled sideways. A scorecard: the goal in words gives way first, then the bar, then the per cent; the name, the figure and
  where it stands stay, on two lines in the narrowest; words are cut by "…". A pie or a ring beside its list: both share the width, the per cent gives
  way, in the narrowest the list stands under it. The same on a slide and in a downloaded file, whose chart bodies are `minmax(0,1fr)`. Checked on every tab of
  the example's How to and of the walk's dashboard at 1440, 1024 and 390 (the walk block "CL6").
- **A list of bars fits its tile too (step FX18, decision 5788)**: by the list's own width (`.panel .list`, a container), never the window's: up to 280 pixels the per cent
  gives way (the hover says it); up to 160 (a tile of two columns at 1024) the name stands on a line of its own over its bar and its figure, and the pager's
  words over its arrows. Before, the names were gone and the per cent and the pager stood out of the tile. The small bars of the home and a pie's list keep rules of their own.
- **No special My dashboard; Send to any dashboard; Compare deleted (plan step U18; the owner, 14 December 2026, observations 126 and
  134)**: observation 126: "I feel it's a duplication having my dashboard in these two places when I already have an option called "New"
  to add a dashboard or a presentation... Remove that dashboard option from the top row, and also remove this special at all. I should be
  able to send any KPI from any dashboard to the tile I created on the homepage as new... (like we have the send-to option in slides).
  Let's keep it simple. The separate special My Dashboard is confusing for users"; asked how far: "Delete from the code". Observation 134
  on Compare: "If it's not a high value, I would like to remove this"; chosen "Remove from the code". So: My dashboard (its page
  `views/mine.js`, its view and address, its tile, its bar shortcut, its words, its stored setting and its checks) and Compare (`LIVE.cmp`,
  `cmpSides`, `cmpPanel`, `#wg-cmp`, `#portal-cmp`, its choices Nothing, A year before, The months before, Two values, its words in three
  languages, the comparison a saved view kept, its checks) are deleted from the code; where a rule above names either, it no longer holds.
  A tile's three dots offer **Send to…** on any tile with figures (a reader's own, a standard one, one sent from elsewhere; never a part):
  every dashboard of the home (made with New or brought in), never the one it stands
  on, once, under one switch, Copy or Live (step CD1; `docs/reference/pages.md`, "A tile copied, a dashboard copied"; before it each stood
  twice, "Show on" and "Copy to"). Which dashboards are pure rules, `PORTAL.sendto`
  (`templates/sendto.js`: `targets`, `dashboards`, `land`), the one Send to list a slide's "Put it in a presentation" asks too;
  `tools/check-sendto.mjs`, `tests/test_sendto.py`. A dashboard of tiles sent from others is an ordinary dashboard of one's own
  (`page-<id>` with `sent` in `portal.pages`, drawn by `views/sheet.js` with `bare: true`): New dashboard > From the KPIs you already
  have makes an empty one; it says "Figures from: …" (U17's `PORTAL.sources.acts`), has no upload, is renamed, filed, archived and
  removed as any dashboard. Kept: a figure's change on the month before ("▲ 1.1% on Sep"), the chart "Compare two months" (a KPI's own
  form, and the waterfall's own "Compare" option), every way a tile goes onto a slide or a presentation.
- **A tile shown from another dashboard keeps U5's head order (step S18, the mock compared)**: Measure and the chart's form first, then
  the three dots, the source arrow last, as on every tile and on a slide; its icons were drawn dots first, before Measure, and are put
  in order by the one stylesheet (`.wg-far .wg-hr`, `order`), the engine's code untouched.

- **A page's engine made ready, one rule (plan step L1; decision 1527)**. `PORTAL.farWake(key)` (`templates/views/lib/widgets/model.js`) gives the engine of the page a chart reads, mounted without being shown: the line `PORTAL.farNode` had for itself, now one rule that it asks and that the canvas's `moLists` asks for a chart's months and members (the lists a controller on a slide steps through and a chart's month and lit member pick from: the engine's own `about`). Nothing a dashboard shows changes. `PORTAL.inserts.bar` (`lib/widgets/inserts.js`) gives a slide's bar its Controller chip with its four kinds (`kinds`); a theme's page's, a cover's, a closing's and a dashboard's bar do not hold it.

- **No two forms draw with the same class (plan step SB; observation 148; decisions 1569 and 1570)**. On a dashboard the scatter and the bubble drew every point on one upright line at the left and their axis words ran together, because the scatter's wrapper and the scorecard's row were both `.wg-sc` and the scorecard's grid of six columns in `templates/styles/portal.css` laid the scatter out. The scatter (and the bubble, its same form) wears `.wg-xy`, in the engine (`templates/views/lib/widgets/forms.js`) and in a downloaded file's viewer (`templates/viewer.js`); the scorecard keeps `.wg-sc`. A class used inside one form's drawing (a function of `forms.js` or `kpi.js`) is used by no other form, unless it is one of the pieces the forms share on purpose (the column family's columns and axis, the ring family's labels, the body, a hint), listed in `tests/test_formclasses.py`; a new class two forms would share is given its own name, never added to that list.

## The map and the what-if on a dashboard made from a file (step FD1)
- **The owner (14 December 2026, observation 114; chosen "Only an uploaded budget file", "Any two, you pick", "Now, beside section 16")**:
  three things only the built-in pages had work on a dashboard made from a file (New dashboard, Bring your figures). **The map**: "a
  country column should be enough". The column of countries is found by a rule that holds for any company (`PORTAL.atlas.column`): the
  first grouping whose name says country (country, countries, nation, pays, país, paese), else the first whose names are countries or
  their two- or three-letter codes (at least two, nine in ten of them on the map); a column of anything else is never one. The board is
  given it (`country`) and the map, its forms (`asForm`), its reason (`fits`) and a downloaded file's panel (`PORTAL.filePanel`) read it
  as they read `country` (`CTRY`). Where a country stands is one fixed table, `PORTAL.atlas.at` (by name or code),
  read by the map and by the rule. **The what-if with two sliders**: on
  a file's dashboard (`levers: "pick"`) the two sliders are two of its measures that the reader picks ("First slider", "Second slider"
  in Targets and colours; `wa`, `wb` on the description; the tile's own measure and the next one until then); the figure follows their
  product, as an amount follows its cost per hour and its hours. With one measure there is one slider.
- **FD1 finished in section 17 (observation 149, "Hand FD1 to 17"; observations 144, 146, 147 and 151: the Help is the user's bible)**:
  FD1's two capabilities (three until step BU1) are in the manual (`templates/help/manual.json`) as one part of the Dashboards chapter, "Get more from a
  dashboard made from your file", its entries named by what the user does: "Show your figures on a map", "Ask what if, with two sliders", each with where, numbered steps, an example, what plays where, a demonstration and a Try it,
  in three languages (`tests/help_steps.json`: FD1 true). The demonstrations play in the scene `dashboard` of `templates/helpview.js`, a
  file's dashboard drawn in the house theme: the bar with its Upload icon, the tile by country (bars, or the map's own land with the
  countries where `PORTAL.atlas` puts them), the tile by month, the big figure with its two sliders, the chart's
  forms, the editing screen's top line and insert bar, Add a chart and the chart's window at Targets,
  colours and trend. Try it's place `dashboard` (`PORTAL.help`): on a file's dashboard it closes the manual and rings the next thing to
  click; with none showing it opens Bring your figures and rings Choose a file.

## Wrong figures on a dashboard (plan step NF1)
- **The owner (15 December 2026, observation 150, relayed by the restructuring coordinator: "wrong figures first")**: (19) "a split
  line's and side-by-side columns' group labels show that group's own figure, not the total of all series"; (2) "an average leaves
  empty cells out (never counted as zero)"; (3) "a column of one's own keeps an averaged measure averaged and never brings back a filter
  switched off". Found on the Norvelo dashboards: Revenue by channel, Oct 26 read 13.57M (the total) where Dealer is 7.40M; the Dealer
  discount line read 15.74 where Dealer is 25.59%; 7 rows with 3 blank scores read 41.4 where the true average is 72.5; adding a column
  of one's own turned the averaged Score into a sum (290) and brought back the Person filter that was switched off.
- **The rules are values, in one part of the engine**: `PORTAL.figures` (`templates/views/lib/widgets/figures.js`, read alone by
  `tools/check-figures.mjs`, run by `tests/test_figures.py`). `labels(parts, how, o)`: a chart not split, or stacked, labels a group with
  its total at the top of its stack; side-by-side columns and split lines label each series with its own figure where its mark stands,
  the highest first (side by side: every column where six groups or fewer show, else the highest; lines: every line where twelve groups
  or fewer show, two labels nearer than 7% of the scale keep the higher, else the highest). `value`, `mean`, `meanOf`, `average`: an
  empty cell (null, "", a text that is no number) is no value; a sum adds nothing for it, an average leaves it out and its count of
  values does not count it; no value at all gives no average, never 0. The engine's columns, lines and areas (`forms.js`), an averaged
  measure (`kpihost.js`, `block`) ask them.
- **A column of one's own** (`derive`, `views/sheet.js`) keeps the data set's averaged figures (`avg`) and its filters (`filters`) as
  they are; a grouping of one's own starts as a filter, as every grouping does; a calculated column gives no value where one of its
  figures is blank, and adds up, but where its name says a rate it is averaged (step RF2, below).
- **A column of one's own named as a rate is averaged (step RF2, decision 9906; the owner, 24 December 2026: "Average rate columns")**:
  `derive` asks the reader's one rule of a rate, `PORTAL.ingest.page.rated(name, of)` (`A_AVG` of `templates/ingest.js`: %, rate, margin,
  average, score, price and the like; never a name that holds " × "), the rule that averages a file's own column. So its Total row, a
  group's line, every tile and chart, a slide's chart and the downloads say 20 for ten rows of 20. What the column is made of comes
  first, its name second (decision 9907): a product of two columns under the name the app proposes ("Price times Units", in three
  languages) is read as a file writes it, "Price × Units", and adds up; one added-up figure plus or minus another (Margin: Sales less
  Cost) is an amount and adds up, unless its name says per cent; a rate plus or minus a rate is averaged. Every other name adds up.
- **Every per cent is averaged, and a person says which one adds up (step RF2, decision 9907; the coordinator, 24 December 2026)**: a column
  whose name or cells say per cent is a rate. Neither what its figures come to nor a word in its name tells the parts of one whole from a
  rate: five regions that grow by 20 % come to 100, "% of target" (80, 90, 110) came to 280 % and "Market share %" to 195 % while a list of
  share words added them up (found by the step's reviewer; both rules were taken out). The column's Kind, chosen by hand, says "add this
  one up": it wins in the Total row, the group lines, the tiles and the downloads, and a chart writes the sum with its per cent sign
  (100%). A calculated column and a typed table have the
  same choice since step R-Total-1 (`docs/reference/data-column.md`, decisions 10205 and 10206); a
  typed column called a share ("Share %") keeps its total, as such tables always had it, and no other word does. One rule, `rated`, for a file's column, a calculated one and a
  typed table.
- **A division by nothing has no value (decision 9909, point F319)**: a calculated column that divides by 0 is empty there, as beside an
  empty cell (step NF1), never 0, so an average and a count of values leave it out and a sum is as before; 0 divided by 5 stays 0.
  Its total is its two totals divided since step R-Total-3 (`docs/reference/data-column.md`, decisions 10262 to 10264), where nobody chose its
  Kind and both sides add up; a joined rate is averaged as in its own source.

## Charts on slides (plan step NF3)
- **The owner (15 December 2026, observation 150, relayed by the restructuring coordinator)**: (13) "a live chart's tile head (form
  button, Measure and By pickers, arrow, "...") shows on a slide and in the show"; (14) "the "What changed" bridge ignores the millions
  setting everywhere (+29,299,013 instead of +29.3M), on the dashboard and the slide; other forms keep it". The step's row: "a live chart
  on a slide and in the show without its tile head (form button, pickers, arrow, three dots), as a picture of a chart reads; the "What
  changed" bridge keeps the millions setting (+29.3M) on a dashboard and a slide".
- **Which parts of a live chart a place shows is one rule of values**: `PORTAL.chead.parts({ where, title, on })`
  (`templates/views/lib/widgets/chead.js`, read alone by `tools/check-chead.mjs`, run by `tests/test_chead.py`). On a slide (its
  editing screen, read and presented; `PORTAL.farNode` with a slide's `lenses`) a live chart reads as a picture of a chart: no head (form
  button, Measure, By), no three dots, no source arrow; its own title only where the slide's chart has one (its name, its description's
  title, a standard KPI's); the filter icon only while a click on a mark filters it, the way back to the view the slide keeps. A
  dashboard's tile keeps every part. Nothing the head and the dots offered is lost: the chart's options stay in the editing screen's
  panel (its form, what it counts, Figures from…); "Open its page" and "Back to the view this slide keeps" are two lines of its card
  ("Its page": Open its page; "Its view": Back to the kept view; `PORTAL.farGo` opens the page by the arrow's own rule); a chart chosen there is removed as any thing is.
  While the slide is read or presented the head stays hidden; plan step Y12 brings the reading-time way to the detail and back.
- **The bridge writes its figures by the engine's one number rule** (`eff(def)`: the tile's thousands, millions, currency, decimals, as
  every other form), its steps, totals, hover words and sentences alike; so does the forecast to year end; the default of millions is two decimals as on every form.

## A file's dashboard downloaded keeps its sliders (step FD3)
- The board's `play(d)` (`lib/widgets/options.js`) says what a downloaded file keeps of a tile: `what` (`leversOf`'s keys and names, and
  where each slider stands, `LIVE.what`), null where `whatWhy` gives a reason. `kpiHost`'s file asks it. (Its other half, the budget's
  marks, left with step BU1.)

## The register (plan step RG1)
- **Chart forms and a dashboard's capabilities describe themselves (observation 157)**: every form of the engine's `FORMS`
  (`lib/widgets/model.js`) and every capability of a dashboard (the what-if,
  the row "What if"; FD3's file that keeps them, `PORTAL.fileplay` carried in the page) has one description in
  `templates/register.json`, with the data it needs (`needs.data`, all of them; `needs.any`, one of them: a measure, a second measure,
  months, a grouping, countries, a target), from which the suggestion rules are made (idea 5: dates, a timeline; countries, a
  map; a target, a gauge). A new form or capability carries its description in the same step; `tools/check-register.mjs` reads
  `FORMS` and the chart's options and fails on one without it.
- **A living block's figures are the engine's (plan step L4; decision 1647)**. The owner (13 December 2026): "a block's figures are
  chosen in the chart's own chooser". A page's engine gives a block its figures by one reader, `figs(it, lens)`
  (`lib/widgets/reading.js`): what the description counts, as plain values (the measure by its first grouping month by month, each
  figure also as the page writes it; the whole; with a second grouping, every pair), the last 36 months and the 12 largest members.
  It reads as a chart on a slide does: every line of the page under the description's own filters and the clicks of the view it
  stands in (the slide's lens of that page), never under the page's filters. A block asks it through `PORTAL.canvas.blkFigs`; a new
  thing a block needs of a page is a field of `figs`, never a reader of its own in a screen. `PORTAL.inserts.bar` gives a slide's bar
  its Blocks chip with its six kinds, never a dashboard's.
- **A member's whole for a living block (plan step L5; decision 1661)**. `figs(it, L)` of a page's engine gives each member of the grouping, where the page has months, its whole over the months as this page counts it (`w`) and writes it (`ws`): a funnel's stage, a wheel's stage, a ring and a tree read one figure a member, never the months added up by the block (a head count is not a sum of months). Nothing else of the engine changes.
- **A living block on a dashboard's tile (plan step LD1; decisions 1780, 1783 to 1785 and 1793)**. The owner (15 December 2026, observation 161): "I need these blocks also in dashboards on the bottom options. Wherever any developments that you do can be used in both slides and the dashboard, feel free to add it." A block on a dashboard is a tile of words with the kind `block` (as a table tile is the kind `table`): what is kept is a value of the dashboard's arrangement, the tile's `bk`, a block cleaned by the blocks' own rule (`PORTAL.blocks.tile`: its kind and its own options, where its figures come from `from` and their description `kpi`, its name, its motion, which is the time of its "Plays" follower and nothing else), kept with the view, cleaned again whenever it is read (`clean` in `lines.js`), moved, sized, hidden, duplicated, put in a step, sent and copied as any tile. There is no second block engine: the figures are this page's own (`figs(it, L)` of the engine with `L` false: read under the page's filters as a tile of one's own is, so a filter set or a mark clicked changes the block; a block whose figures come from another source is read under a view of its own, as a chart drawn by another page is, and keeps the figures as last read, `fg`), the drawing is the canvas's (`PORTAL.canvas.blockTile`, the one renderer), the play is L1's mover on the motion engine, one mover a tile, kept across the page's drawings. It plays as the dashboard opens (the address changes), when a tab shows it, when the presentation starts and when the editing screen is left; a filter that draws it again keeps its time; on the editing screen it stands finished and its card's Play plays it there (`blockPlay`); with reduced motion and in a file of information only it stands finished. Its box is the blocks' rule (`box`: the tile's width at the screen's measure, between 200 and 420 pixels high by its kind's shape), its words no larger than a tile's own (`z` 15). A tile is placed at six columns (four for a counting figure, icons and a thermometer). The editing screen asks `blockSeed(kind)` (this page's own measures and groupings by the blocks' `wish`), `blockPut`, `blockOf`, `blockSet` (one step of Undo; a burst of one value is one step) and `blockPlay`. In a downloaded dashboard file, whose small viewer carries nothing of the app, `board.still(tile)` gives the block's finished state as a description of a chart of its own figures (`PORTAL.blocks.still`), following the file's filters, with the line it says under it (`said`); `kpihost.js` asks it in one line. RG2's ideas (decision 1791) offer a living block on a tile of one's own where its data fits (the register already pairs each block with the data it needs): the place hands `kinds` with `living` to `PORTAL.ideas.forTile`, the wish is the tile's own measure by its own grouping as the blocks' `wish` asks it (with the tile's own filters), and the page's own rule (`blockOk`: of this dashboard's figures, cleaned by the blocks' rule and the engine's) decides; the preview shows it playing on the real tile, Apply keeps it as one step of Undo; a standard tile and a tile drawn by another page are not offered one.
- **A block's design options on a dashboard's tile, and a member's picture from a column (plan step LO1; decisions 1867 to 1869)**. The owner (15 December 2026, observations 161 and 163): "Wherever any developments that you do can be used in both slides and the dashboard, feel free to add it"; "Both: a column, else upload". A tile's block (`bk`) keeps every design option exactly as a slide's block does: `PORTAL.blocks.tile` cleans it with the blocks' one cleaner, the tile's panel shows the same seven cards, and the drawing is the canvas's own (`blockTile`), so an option changed is seen at once on the tile. A tile whose block says `vw` (Plays as it comes into view) stands finished until four tenths of it are on the screen, then plays from its start, once a visit (`blockPaint` in `views/lib/widgets/window.js`). The engine's `figs` (`views/lib/widgets/reading.js`) gives a member its own picture, `p`, where one of that member's lines holds a picture's address in any of its columns (a web address ending as a picture does, or a picture kept in the file): the block's own rule draws it beside the member's name unless the user chose one for that member. Copy the look on a dashboard carries a block's look from a tile to a tile (`FXBRUSH.bl`, laid by `PORTAL.blocks.wear`) beside the tile's box. A downloaded dashboard file still shows a block's finished state as the chart of its figures (LD1's `still`): its small viewer carries no block, so the options are not seen there. **A chart tile's head on a block's tile (observation 200; decision 1880)**. The owner, shown a mock of the tile with and without it, chose "Add the head". A tile holding a living block whose figures come from a page carries the one head of a chart (`PORTAL.farNode.head`, by `PORTAL.chead`), exactly as a chart's tile: **Measure** and **By** as small lists at its top corner, each choice checked by the page's own rule (`put`). Its form button is left out, because a block's kind is its form (the kind is changed in its card). On the editing screen a choice is kept with the tile as one step of Undo (`blockSet`); where the dashboard is read it is for the moment (`BKHOLD`), as a chart's. A block of one figure shows Measure alone. A chart's tile has no filter button of its own, so a block's has none either: its filters are the dashboard's own and the card Filters of its own. **A click on a block's drawing chooses its tile (fault LF1, observation 232; decision 2140)**. The owner: "I am unable to select this living block and unable to change anything. Once added, it is there. It should be like a living block. I should be able to change its speed and all the functionalities, like it operates on slides." The cause: a click on a tile chooses it unless it lands on something of the tile that acts, and a drawing (`svg`) counts as a chart's marks; a living block is one drawing nearly as large as its tile, so only the tile's thin edge chose it. The rule (`picks0` in `hand.js`): on a tile of the kind `block`, the block's own drawing (an `svg` inside `.wp-bk`) does not act, so a click on it chooses the tile as any tile, on every kind of dashboard; buttons, the head's lists and everything else that acts keep their click. Nothing else of a tile changes. **A filter button in a tile's head (plan step FT1, observation 202; decisions 2150 to 2153)**. The owner, shown three options in a mock, chose "Option 3: on every tile". The one head of a chart (Measure and By) carries a small filter button after them, on a chart's tile and on a living block's tile alike, because both ask the same head: `PORTAL.chead.head` says it as values (`filt`: how many columns are filtered, its words; none in a downloaded file) and `PORTAL.farNode.head` draws it. A click opens a short list under the head: first the columns the chart's figures have, each with how many values it keeps, then one column's values, several ticked in one go (the list opens again after each tick), a way back to the columns, and "Take every filter off". The rows are the engine's own (the card Filters of its own: `opts`, the rows `f.<column>`), and a change goes through `PORTAL.chead.change` and the page's own rule (`put`), as Measure and By do: never a second filter rule. On the editing screen it is kept with the tile as one step of Undo; where the dashboard is read it is for the moment. The button is lit while a filter is on. The corner's filter icon (the dashboard's filters on, Show all) is another thing and is unchanged. None on a slide (a live chart there has no head, plan step NF3). A tile the page designed itself (a standard tile: a chart icon and three dots, no Measure and By) has no description to keep a filter in, so it has no such button. A block's tile without a title keeps its head showing (a part's head with an empty title was put away, and Measure, By and the button went with it). Since plan step L7 (observation 230: "Measure, By, filter, the chart icon") the head's form button on a block's tile is its kind, drawn by its kind's own small drawing (`PORTAL.blocks.ART`): a click lists the living blocks, one picked is `PORTAL.blocks.retype` (kept on the editing screen, held where read in `BKKIND`); its filter is FT1's button.

## Ideas on a tile (plan step RG2)
- **Ideas on a tile (plan step RG2 of `docs/plan-editor.md`, section 17; decisions 1685, 1686, 1689, 1690, 1692, 1694, 1695)**. The owner (observation 157): "At the moment the data is loaded, or the moment the dashboard is created, a tile is added. The user should get this in some kind of way where he can pick and choose, see the preview, and then cancel it out and continue the regular way"; chosen: "Marker on tile", "Top 3, 'more' for the rest", the preview "On the real tile". In the engine's tile head (`templates/views/lib/widgets/heads.js`, inside the app's marks: a downloaded file and the viewer carry none of it): `ideaCan` (a chart tile of the reader's own, a chart drawn by another page, a standard tile; never a tile of words, never where the page cannot be changed), `ideaOf` (the tile's description, what its page's data holds as values: its measures, its groupings, how many months, its column of countries found by asking the page whether a map can show a grouping; the ideas by `PORTAL.ideas.forTile` with the page's own rule as `ok`: `as` then `fits`; for a standard tile only the forms its `stdForms` give from what it shows; worked out once a description and a language), `ideaMark` (at every drawing the page's tiles are met, `PORTAL.ideabox.meet("dash:<page>", ids)`; a tile that is new and has ideas gets the marker as the first thing of its head row, before its own controls, never over its content and never changing its size), `ideaOpen` (the list of the one component beside the tile; its head says the tile in one sentence, `PORTAL.ideas.tileSentence`, its words chips), `ideaPut` (a description put on the tile: held for the moment, `HOLD`, for the preview, and what was held before given back on leave; kept by `apply`, one step of the page's Undo with its Undo on the line above the tiles, for Apply and for a word of the sentence; a standard tile keeps its other form as `as`, the value its chart icon sets, and `reading.js` draws a held `as`). "Ideas" stands in the tile's three dots after "Change this chart" (`PORTAL.chead.dots`, `ideas`) whenever the tile has ideas, also after "Not now". Where a dashboard is made or its data loaded (`templates/shell/documents.js`, `shared.js`, `templates.js`: where a page's data is kept) the shell says so (`PORTAL.ideabox.made`), and every tile of it is offered its ideas again but those dismissed. Files changed in `templates/views/lib/widgets/`: `heads.js`, `chead.js`, `reading.js` (one line); `templates/styles/portal.css` (the marker). Not `explore.js`, `kpihost.js`, `templates/ingest.js` or `templates/present/`.
- **A tile spotlit (plan step Y3; decision 1824)**. Read or presented, a double click on a dashboard's tile enlarges the tile itself to
  the middle, the rest dimmed (`PORTAL.spotbox`, one capability with a slide's live chart); its marks stay live, so a click filters
  the page as always and the tile, drawn again, stays at the middle. The engine is not changed and nothing of the tile is kept; the
  tile's hint (`.tip`) stands over the veil while one is spotlit (`:host([data-spotting]) .tip`, `styles/portal.css`).

## A dashboard's steps played by themselves, and Trail and Build up on its tiles (plan step ST4)
- **The owner (observation 174)**: "Play the flow on a dashboard" (the row); observation 161: what serves both, on both.
- **Kept**: a dashboard's strip keeps `play` and `s` (`PORTAL.dsteps.strip`; they were dropped before ST4), each step its own `s` and `nt`; changes through `stepSet("play" | "s" | "out", v)` and `stepPace(id, "s" | "nt", v)`, one step of Undo each.
- **Played**: `widgets/kpi.js` (`FLOW`, `flowPlay`, `flowTick`, `flowStop`): read, never on the editing screen, once per opening; each step stays `Math.max(DS.secs(arr, id), took + 0.4)` seconds; Play the flow on the strip (`.wg-splay`) stops and starts it; a chip or an arrow pressed stops it; the presenting hooks `plays`, `play`, `stop`, `playing`, `note`.
- **Trail and Build up**: the tiles take `faint` (`.wg-grid > [data-st="faint"]{opacity:.3}`) and `hide` by the canvas's one rule through `DS.show`.

## A tile's part pointed at by a step, and its timeline (plan steps ST2 and ST3)
- **One member's name**: the engine's `mbOf(def, k)` (`lines.js`) is the canvas's `partName` of a member as its grouping writes it (a month by its key); `litOn` (S14b's Lit, L1's follower `member`) asks it; columns, a ranked list's bars and slices say it on their mark (`mbOn`: `data-mb`, `data-v`) where the chart has one grouping and no split.
- **A tile keeps `pk`** beside `shows` (the engine's tile cleaning: `lines.js`, `heads.js`, the standard tiles in `kpi.js`); `stepPaint` lays it with the canvas's `partLay` and marks the strip's chip (`data-ph`) while the part is filtered away; `PORTAL.dsteps.part`, `read`, `track`; the api `stepPart`, `partsOf`, `stepTrack`, `stepRead`, `tileName`.

## The tabs beside the title do everything; one row for the title (plan step DT1)
The owner (15 December 2026, observation 233): "Some tidy-up activities: Remove the side tab option. Against, in front of the title, always provide tab options with a plus tab. User can click there and add more tabs. That's why. Second, remove that back arrow. Your documents: it's a duplicate, as we already have a back arrow on the top. Move those two icons as shown, next to the folder and cloud icons, and keep that in the same row as the title. Now that you are removing your documents arrow, move the title above the title tabs, and the icons on the right side remain aligned." Chosen: the side column of tabs and "← Your documents" over the title "Delete from the code".
- **The tabs beside the title** stand there on the editing screen too and do all the deleted column did: a click shows a tab; "+ Tab" adds one, always (a dashboard with no named tab shows "Main" alone, all its tiles counted, then "+ Tab", for who may change it); a double click or F2 names it ("Main keeps its name."); a drag onto another tab, or Alt and an arrow, puts it elsewhere ("Main stays first."); a right click (or the menu key) opens its menu: Show this tab, Rename, Move left, Move right, Remove the tab; Delete removes it (its KPIs go back to Main); the arrows go from tab to tab; each tab says how many tiles it holds. Every change is `tabDo` (`PORTAL.tabs`), one step of the page's Undo. Who may change the page alone (`tabEd`: `can`, not presenting); nothing of it in a downloaded file.
- **One row for the title**: `PORTAL.kpiHost.head(over, filters, mark, acts)` lays `.xp-titlerow`: the title, then its tabs, then `acts` (an `.xp-top` box) at the row's right end, wrapping under on a narrow window. A dashboard (`sheet.js` through `kpiHost.page`'s `o.acts`) puts its actions there (the file in use, Restore, the budget, the folder and the cloud, a dashboard from a file's own tools) and `toolsUp` puts the eye list and the count of lines in that box; a page whose head has no such box keeps them on the line of what is filtered.

## Send to… for every tile; 40 tiles per tab (step NF5)
The owner (15 December 2026, observation 215; its fault 11, a budget where more is better, `vsup` and `budBad`, left with step BU1). Fault 12: "Asked: every tile of a dashboard can be copied or shown on any other dashboard." Observation 239, fault 13: "count the limit per tab (or raise it); when full, the window says so before Add, never drops a chart silently"; chosen: "40 per tab".
- **The wrong side of a target is drawn in the theme's own red, `--bad`, never a series colour** (step FX2, decision 5281; the owner, 21 December 2026: "Check, fix if still there"): a column past its target, in the app and in a page downloaded as HTML (`good`, `forms.js`, `viewer.js`). A figure, a gauge and a bullet past a target keep the tile's own colour (decision 5721, `docs/reference/pages.md`); that they were red, and red over a budget, is retired (steps CL7 and BU1). `--s3` stays what it is, a colour of a series.
- **Every tile can be copied or shown on another dashboard**: since step CD1 Send to… lists every other dashboard once and any tile goes to any of them, one shown from elsewhere too, as a copy or, a chart, live (`giveTo`, `sendTo` in `heads.js`; `docs/reference/pages.md`, "A tile copied, a dashboard copied").
- **The tile limit counts per tab**: `MAX` (40) tiles on each tab, Main as any other, one rule `roomWhy(n, tab)` in `kpi.js`, asked by everything that adds a tile (`isFull`, the windows, `asPut`, the editing screen's `room()`). A full tab is said before Add: the chart window's and the Living blocks gallery's button is off with the engine's words; Send to… counts the target's Main first (`fullAt`) and send nothing; what was sent earlier waits on a full tab, said and kept (`WAIT`, the view's `inbox`), and comes in once there is room. Nothing that was asked for is ever dropped silently; nothing kept is cut (`tidy` keeps 40 a tab).
- **A chart's dots and its largest members (plan steps LO2 and CT2)**: `PORTAL.chead.dots` takes `alive`: the entry "Bring it to life" stands after Ideas where the caller says the chart can become a living block (`PORTAL.blocks.alive` on the description the tile's ideas read, a standard tile's too); the tile is then the block's tile in its place, one step of Undo. A chart's `top` is any whole number from 1 to 60 (a stepper counts one at a time); the menu "Largest only" keeps its choices. A tile's block keeps the side its Compare switch was turned to for the moment (`BKCMP`).

## The standard tiles of a dashboard made from a file get the chart head (plan step FT2; decisions 2260 to 2265)
The owner (15 December 2026, observation 236), on FT1's limit (A), the standard tiles a dashboard made from a file starts with (no Measure/By head, so no filter button): "Yes, as its own step": FT2 gives those tiles the same head (Measure, By, filter), so every tile filters alike. (Observation 202, "Option 3: on every tile": a small filter button in the head of every dashboard tile that has a head, beside Measure and By.)
- **Only the tiles made from a description**: the board marks a standard tile made from a description (`desc`, `board()` in `widgets/reading.js`): the tiles a dashboard made from a file is built with (`auto`, `fill`, `picked`).
- **The one head**: `quickTools` (`heads.js`) gives such a tile `PORTAL.farNode.head` from the description it shows now (a change kept `kd`, else the form chosen `as`, else as designed): its form, Measure, By where it is grouped, FT1's filter button; never a second head; the old "As designed" chart icon only on a standard tile without it.
- **A change is a description kept on the standard tile**: `kd` (`kdKeep`: never the tile's id, title, size or type), cleaned by `stdKd` (the engine's `clean`, a measure of the page, `fits`), drawn by the engine's `kpi()`, kept by `tidy`; on the editing screen kept, one Undo; read, held for the moment (`HOLD`). Until a change the tile is drawn as before (`sd.draw()`).
- **Back as designed**: `PORTAL.chead.dots` takes `mine` and gives `designed`, "Back to the chart as designed", before Remove, on a dashboard alone, never presented; the panel's form row and an idea applied also let `kd` go.
- **Elsewhere**: a downloaded file draws the tile as kept (`board.chosen` gives `kd`), with no head of the app's; a slide is unchanged; a standard tile brought to life (LO2) is a block's tile and keeps the block's head; its ideas and Bring it to life start from `kd`. The register's `dash:stdhead`; the Help's `file-tile-head`.

## One single logic for every tile (plan step OT1; decisions 2420 to 2426)
The owner (16 December 2026, observation 245): "Whether a tile is created via uploading a file or whether it is created by the user by adding a tile doesn't matter. The user experience and behavior should be the same. There should be one single logic. If a tile is added in the dashboard or if a tile is added in slides, it should refer to the same codebase, same behavior, same experience. That is not how it is designed. Fix it." Chosen: "Made as ordinary charts": reading a file creates ordinary chart tiles, exactly as if each had been added with Chart; existing dashboards are converted once when opened, looking the same; one code path from then on; the old standard-tile code is deleted. This replaces how FT2 (above) kept a change: there is no `desc`, `kd`, `stdKd` or `kdKeep`.
- **A file's tiles are the board's opening set**: an entry of `board(std)` with `kpi` (a description: what `kpiHost.auto`, `fill` and `picked` write) goes to `SEED` (`seedOf`, `widgets/kpi.js`), an ordinary chart tile (`type: "kpi"`); only an entry with `draw` is a standard tile (`STD`). `standardItems()` is the standard tiles' ids then the opening set's descriptions, so an untouched page keeps nothing.
- **Never a second kind of chart tile**: nothing in the engine asks whether a chart tile came from a file, but "Back to the chart as designed" (`seedMine`, `seedBack`), the put-back list of Saved views, and a built-in page's downloaded file (`board.designed`, until step CL8; a dashboard's own file holds every tile that stands, one as its file made it too, since step FX12). A new capability of a chart tile is written once, for `type: "kpi"`.
- **Converted once**: `tidy` turns a kept `{ id }` of the opening set into its description (`seedTake`: `kd` first, else `as` by `asForm`, else the seed; `size, memo, tab, at, over, fx, hide, shows, se, pk` carried) and the page writes it back when opened (`CONV`); `env.kept` (a file, a backup) goes through the same `tidy`. `seen` holds the opening set's ids: a newer file's new tile is added once, a removed one stays removed.
- **Back to the chart as designed**: `PORTAL.chead.dots` gives `designed` for kind `own` with `mine`; the designed state is the seed of the tile's id, standing where the tile stands (`SEEDOWN`: its place, width, note, title, look and steps are the tile's own).
- **An old reference by id**: `{ std: "<id>" }` of a file's tile (another dashboard, a slide's chart, a home's block) is answered by `seedDesc` in the engine's `pin`, `about`, `formOf` and `std`; a new one lands as a description.
- **The built-in pages left with step CL8**: Chargeback, Projects, People and the blocks of Ops KPIs gave standard tiles drawn by their own code; `STD`, `as`, `ASD`, `stdForms`, `showsOf`, "As designed" were theirs alone and are still to delete from the engine.
- **Checks**: the walkthrough block "One single logic for every tile"; `tools/check-chead.mjs`; `tools/check-register.mjs` (`dash:stdhead` read from `seedBack`).

## A chart tile's own values in the pane (plan step OL1; decisions 2455, 2457 to 2460)
- A chart tile's panel offers what a chart's on a slide offers (observation 244). **Months** and **Lit** are the description's own
  `f.month` and `lit`, kept as a slide's chart keeps them and set through `own(k, v)` of what the editing screen asks (`ownSet` in
  `widgets/hand.js`: cleaned by the description's one rule, one step of Undo, the tile's place, size, note, look and steps carried).
  The members a chart can light are one rule, `litCan(d)` (`widgets/reading.js`), asked by the engine's `about` for a slide and, only
  when the list opens, by a tile's panel. A chart's own colour and the colour of the members it does not light are three more values
  of a tile's look (`acc`, `oth`, `oa`: `PORTAL.cards` `INKS` and `NUM`), worn by `fxOn` (`widgets/window.js`) as `--acc` and
  `--wg-oth`, the two properties the canvas sets for a chart on a slide: a chart is coloured one way on both.
- **Bring it to life** is one rule (`aliveKind`, `aliveGo` in `widgets/heads.js`) behind the tile's three dots and the Chart card's
  row; **Figures from** opens the one Add a chart window in the tile's place (`from`, the head's own ask).
- **A switch of Admin Control on a dashboard** (`coreOk(row)`, `tileOff(it)`): a tile whose row is off shows no head shortcuts and no
  marker of ideas; `ideas` off: no marker on any tile; `filt` off: the page's filter bar is not drawn, the chips of what is filtered
  stay; `blk` off: no Bring it to life and no block head. What was made is kept and drawn.
- **A chart tile in its page's file (plan step OL1b)**: `kpihost.js` adds `tone` (`PORTAL.fxTone`) and `only` (the description's own `f`, by name, where the file holds the grouping) to the tile's panel; the full rule is in `docs/reference/viewer.md`, "A tile's own colours and filters in a page's file".

## A tile of the one text or picture (plan step OL2)
- `lib/widgets/window.js`: `THING`, `PARTOLD`, `thingClean`, `thingName`, `thingSays`, `partNew`, `thingBox`, `lookTile`; `part()`
  draws a tile's thing by `PORTAL.canvas.thingTile` (`.wp-cvt`); `fxOn` wears `d.fx`, or the thing's own box for a tile of the one
  text or picture. `lib/widgets/hand.js`: `tileAdd(kind, said, ob)`, `newText`, `brushOf`, `brushGive`, and what `dash()` gives the
  editing screen: `thingOf`, `thingPut`, `thingNode`, `thingEd`, `thingKeep`, `put(kind, said, ob)`, `insert(k, part, pt, said)`.
- `lib/widgets/model.js`: `KINDS` is Text, Table, Picture; `PORTAL.filePanel` gives a tile of the one text or picture to its page's
  file as plain values (`PORTAL.fxFile`).
- `lib/widgets/cards.js` keeps which cards, Copy the look's `brush` and `give`, and the lists; a look's fields, cleaner, reader and
  writer are the canvas's. The rows `words`, `picture` and `link` of the one table are deleted: a tile reads the rows `text` and `pic`.
## A dashboard's page tools as icons; the eye list on the top bar; the file line deleted (step PT1; observation 304; decisions 2810 to 2829)
The owner (16 December 2026, a screenshot of a dashboard made from a file): "Remove that text highlighted in blue: "Your file, blah blah
blah blah." It's not required. I requested previously that icon to be on the top row in slides, on the homepage, and on the dashboards
page. Move that. All other tiles highlighted in the red box consume a lot of space. Change all of them to small tiles with icons. When you
hover the mouse over it, show the text. That way, we can reduce the space consumption. 8 records, the number of records, also stays on the
same line. That stays on the rightmost position in that row." Chosen: the file line "From the code"; the icon "After the download icon".
- **The page tools as icons**: every tool of a dashboard's title row (a file's: Edit the figures, Upload, Folder, Drive, Add a column, Link
  with another file, Column kinds, Save as a template, Sources, Remove this page) is the house's icon button (`.btn.sh-tool.ico`, the bar's `.ib` drawn in a view): its icon
  centred, its name on hover and as its accessible name, in today's order; a removal in the bad colour on hover and while armed. On a file's
  dashboard Newer file, Watch a folder and Choose from my drive read Upload, Folder and Drive (bug 1, observation 285).
  (Step NW1: Save as is out of the code; "The New screen; Save as out of the code", `docs/reference/templates.md`.)
- **One row**: the title, then the tools, at the right end of that row (`.xp-titlerow`); since step FX21 a full row goes on a second
  line (below, "A dashboard's title row holds the page's tools"); the page never scrolls sideways.
- **No file line**: "Your file: … Kept in this browser only." and "Drawn from … Kept in this browser only." are deleted from the code
  (a file's dashboard), with their words; where the data comes from is said in
  Your data sources.
- **The eye list on the top bar after Download**: the one eye icon (layers with an eye) stands right after Download, the same place on a
  presentation's page (its slides), a dashboard (its tiles: the engine's `eyes()`) and the home (Arrange Home Page); no copy on the
  dashboard's line or in the home's row (`PORTAL.barplan`: `eyes` after `save`, on "deck", "dashboard" and "home"). Your data sources
  stays on New (observation 290).

## Add a chart takes one or many; a component changed into a chart (step AM1)
- **One or many** (observation 311, "Merge, many-pick next": "a small step, AM1, makes Add a chart on the editing screen take one or
  many"): the one Add a chart ticks charts and columns as the Start window's "From what you have" does, kept across sources, counted at
  the foot; Live or My own copy by the engine's one rule `PORTAL.farCopy`; on a dashboard the charts land as ordinary tiles on the tab
  shown in the order ticked, one `apply` (`placeAll`, through `chartItem`, the same tile `placeChart` makes), what the tab has no room
  for said; a chart whose figures are chosen anew takes one.
- **A component changed into a chart, again** (observation 313, fault A: "a component can no longer be changed into a chart since OL-2
  deleted its window ... it comes back on the editing screen"; the rule "Chart stands first among a component's kinds, also when a
  component is changed" kept): a text or a picture tile in hand shows "Change into a chart" first in the pane's head; the dashboard's
  `from` takes a text or a picture tile and `placeChart`'s `into` gives the chart its tab, place, size, note and steps; one Undo.

## The built-in pages' tiles became ordinary charts: the forms and options the engine gained (step OL-5, first half; the pages left with step CL8)
- **The owner (16 December 2026, observation 253)**: "Yes, in OL, nothing lost": each built-in tile becomes an ordinary chart where a
  chart can say what it shows; what no chart can say today (pagers, two years side by side, tables that open) becomes a capability of the
  one engine, so every tile is one logic.
- **A page hands descriptions, never a drawing** (decisions 2600, 2601): a page hands `X.board` a list of
  `{ id, name, size, kpi: { … } }`; each is one of the page's opening set (`SEED`, OT1) and an ordinary chart tile from its first
  drawing, in the page's own order (`ORD`). A capability no chart could say is a form or an option of the chart engine, drawn from the
  markup the page's own drawing used, so the tile looks the same.
- **The forms the engine gained** (`views/lib/widgets/more.js`; `FORMS`, the register's `form:figs`, `form:lines`, `form:keys`,
  `form:flow`): **Figures in a row** (`figs: [{ k, calc, m, dim, value, value2, n, sub, note }]`, fourteen calculations, up to eight);
  **Every line** (`cols`, `lsort`, `n`; what else a line holds is the page's `env.lineCols`); **List with columns** (`dims: [d]`,
  `cols: [kind, label, of]` as the page's file says them, `run`); **Started and stopped** (`dims: [d]`).
- **The options the engine gained**: What changed `list` (every change as a list with a pager) and `cmp: "pick"` (the two months the
  page compares, From and To in the tile; a count can be compared as a list); a table's `xm` (other measures as columns) and `chg`
  (the change between two months); `xf` (members left out by name, under the page's filters still); `lo` (members under a figure of
  another measure left out); `twice` (a person counts in each group they have lines in: the pages' own count); `count` (how many
  members, in the title). Each has its row in the one pane (`optsOf`) and its words in three languages.
- **A page's own choice is named, never copied** (decision 2603): the two compared months are the page's (`X.cmp`, `X.setCompare`); a
  description says `cmp: "pick"` and keeps following the page.
- **The head** (decision 2614, `PORTAL.chead`): a row of figures has no head (its options are the pane's); every line, a list with
  columns and started and stopped show no Measure.
- **Kept forms converted once** (OT1's `seedTake`): a kept `{ id }` with its width, note, tab, place, look, steps and the form chosen
  `as` becomes the description; written back at once. A tile named by its id (`std: id`) is answered by `seedDesc`.
- **The page's file** (decision 2604): `PORTAL.filePanel` answers null for the four forms.
- **Deleted**: the drawings `trend`, `compare`, `heat`, `rank`, `rates`, `breakdown`, `lines`, `shows`, `says`, the pickers and the
  colours of `views/lib/explore.js`, and the three views' own computations for their tiles.
- **The second half was never built**: the four blocks of Ops KPIs (26 tiles) left the code with step CL8; the deletion of the standard-tile code
  (`STD`, `as`, `stdForms`, `showsOf`, `stdDesc`, "As designed", `TILE.std`) is still to do.

## The slide-only capabilities on a dashboard; shapes, icons and connectors as tiles (step OL-3, first part)

The owner (observations 247, 253, 274, 288): "Yes, and shapes on dashboards too"; a shape or an icon "As tiles in the grid"; "connectors
join one tile to another and follow them when tiles move"; motion "On opening and on its step ... never replays while someone is
reading"; "When a capability is developed in the future, always make it available for all capabilities ... it should be one core." And
on 18 December 2026, to the step's session (observation 323): "Just a point: in dashboards, shapes can be only added inside a tile, not outside a tile.
Just take care of it."; asked how that should look (a selectable prompt), the owner chose **"Own tile, shown as a tile"**: a shape or an
icon is a tile of its own in the grid, drawn like every other tile (its card, border and shadow), the shape inside it; never a bare
tile, never anything outside the grid.

- **Tiles asked as things** (`lib/widgets/dmove.js`, `PORTAL.dmove`, the last part of the folder; pure): a tile is handed to the
  motion engine, the recipes and the canvas's rule for joined lines as the thing it is (`kind`, `thing`, `things`), as `PORTAL.dsteps`
  hands the tiles to the canvas's `step`. It owns no rule of motion, of a recipe or of a line. `clean(tile)` says what a tile may keep
  by the engines' own cleaners; `tools/check-dmove.mjs`, `tests/test_dmove.py`.
- **A tile keeps `mo` and `rc`** (what it follows, its recipes): the values a slide's thing keeps, cleaned in `clean` (`lines.js`) and
  `foreign` (`heads.js`) through `PORTAL.dmove.clean`. A tile a page draws by its own code
  follows nothing.
- **One mover** (`canvas/moving.js`, `mover({ tile: { sel, attr } })`): the page hands its tiles to the canvas's one mover after every
  drawing and every step (`movePaint` in `lib/widgets/kpi.js`, at the end of `stepPaint`). A tile moves inside its own cell; what
  time drives begins when the tile is first seen (the engines' `drive.from`), once: drawn again or scrolled away and back it does not
  play again; its step taken plays it from its start (`again`). On the editing screen every tile stands finished; Preview plays the
  chosen tile once, there (`movePreview`). Reduced motion: finished. A click on a tile stays the page's too (a mark still filters).
  A capability switched off in Admin Control is not played; its values stay kept.
- **The slide's own cards on a tile**: Motion (`motionSec`), When … then (`clickSec`) and In words (`wordsSec`) are made for the tile
  as the thing it is (`tileQ`, `moOne`, `moPeers`, `moEdit` in `editor/motion.js`) and written through the dashboard's doorway
  (`dash()`: `moveOf`, `moveAll`, `movePut`, `movePlay`; `wordsOf`, `wordChoices`, `wordChoose`, `ideaCount`, `ideaOpen`): one step of
  the dashboard's Undo, a value dragged one step. Never a second card. A rule there asks what the thing is (`q.tile`), never the
  surface. A tile's drivers and Whens are said in a dashboard's words ("Time, as it opens or comes into view").
- **A shape and an icon as tiles**: `THING` is text, pic, shape and icon; a tile of kind `shape` or `icon` keeps the canvas's own
  thing (`ob`), cleaned by `thingClean`, drawn by `PORTAL.canvas.thingTile`, in hand on the editing screen with the slide's own cards
  (the rows `shape` and `icon` of the one table; a grid has no Arrange). Shape and Icon stand on a dashboard's rail at the slide's
  places (2 and 9): the register's rows `shape` and `icon` are `on` for dashboards and hold `dash` in `at`. The Shape gallery, the
  Shapes window and the icon picker are the slide's; what they make is handed to the dashboard (`dashShape`, `dashThing`, one maker of
  an icon's values `iconBase`). The tile is a tile as every other, never bare. A line is no tile.
- **A connector joins two tiles**: kept with the view as `mv.joins` (`PORTAL.dmove.joins`, `joinAdd`, `joinPut`, `joinRemove`, `more`;
  twenty at most; one that names a tile that is gone goes with it), laid by the canvas's rule for joined lines on the tiles' boxes
  (`PORTAL.dmove.path`: the sides that face one another; on a phone both ends leave by the page's edge, so the rule runs it down the
  margin) and drawn by the canvas's own drawing of a line in one layer over the grid (`joinPaint`), laid again when the page is drawn,
  a step is taken or the grid changes its size. A line of the Shape gallery arms it (`dashJoinArm`, the engine's `joinArm`): the
  first tile clicked, then the second. Chosen, its line is in hand as a slide's line (the Line cards; its place is the rule's).
- **A spotlight step**: a dashboard's strip takes `out: "spot"` (`PORTAL.dsteps.set`); a step taken darkens the page but its tiles
  (`PORTAL.dsteps.spot`: a rounded box round them as they stand) with the spotlight's own dark layer and glide
  (`PORTAL.spotbox.dark`). No stop is kept by hand: a grid moves its tiles.
- **All eight entrances on a tile**: `PORTAL.canvas.enterCan(way, "tile")` is true for letters one by one and an outline drawn too.
- **The register**: rows `shape`, `icon`, `motion`, `when`, `words`, `spot` are `on` for dashboards; the descriptions
  `dash:tilemove`, `dash:tilerecipes`, `dash:shapetile`, `dash:connector`, `dash:icontile`, `dash:spotstep`, `dash:inwords`, each read
  from the code by the guard (`tools/check-register.mjs`). A recipe's id rule takes a tile's id (`recipes.js`).
- **Moved to the step's second part, OL-3b** (the coordinator's decisions of 18 December 2026; observation 274: built for both
  surfaces, never dropped): looks on a dashboard, with its use "Looks for audiences" (the row `look` stays `later`); the card's
  first line "On click" on a tile, with the targets a tile has (show or hide another tile, go to a tab); a shape that fills to a
  figure, a shape drawn by hand (freeform, scribble) and a shape turned inside its tile. **CT1's**: a chart tile's month and lit
  member following a controller (it acts through the page's filter rule). **Open**: a shape tile, an icon tile and a connector in
  a page's own downloaded file (the small viewer draws no canvas); the Help's entries. Logo and Sections stay on slides (observation 321); the uses of observation 288 and Page filters on
  slides are the step's second part.
- **Checks**: the walkthrough block "The slide-only capabilities on a dashboard; shapes, icons and connectors as tiles" (17 checks).

## Controllers on a dashboard, the what-if cockpit (plan step CT1)
- The owner chose "C6 on a dashboard" (observation 174), "It should do the work for me" (176), with the page's filters and saved
  views **"Adds on top, saved with views"** (238: "a controller narrows on top of the page's filters (both apply); its position is kept
  in a saved view like a filter; 'Show all' leaves controllers as they are"), "When a capability is developed in the future, always
  make it available for all capabilities ... it should be one core" (274) and the use **"A what-if cockpit"** (288: "controllers
  driving several tiles at once: a slider moves cost, margin and headcount together, a dial sets the month for the page").
- **One controller, the slide's.** A controller on a dashboard is a tile (`type: "kpi"`, `form: "text"`, `kind: "ctl"`) that holds the
  canvas's own controller as `ob` (cleaned by the canvas's rule, so by `PORTAL.motion.ctl`), as a tile of words holds the one text. It
  is placed from the rail's Controller chip (place 7, the same window "Controllers"), first in its tab where the page is laid in rows
  (the mock C6: one slider above the tiles), six a tab (`PORTAL.dctl.MAX`, as a slide holds six). Drawn by
  `PORTAL.canvas.thingTile`; where the page is read, the page's one mover (`movePaint` in `widgets/kpi.js`) finds it in its tile and
  drives it (drag, keys, chips, a play bar), and tells the page where it stands (`onCtl`, `ctlMoved`). Its card is the slide's own
  Controller card (`ctlCard` in `templates/editor/motion.js`, one card on both surfaces), read and kept through the engine's doorway
  (`ctlOf`, `ctlPut`).
- **What it drives is one more value on the tile, `dv`** (`PORTAL.dctl.dv`): `{ d: "month" }`, `{ d: "member", g }`,
  `{ d: "what", m }`, or none; `v` where it starts, kept by name. Placed, it takes what the page offers (`offer`: a slider, a dial and a
  play bar the months, chips a grouping of two to twenty-four members) and is named by it. The card's row **Drives** changes it. The
  list it steps through is the page's own, asked each time: the latest twenty-four months, a grouping's first twenty-four members.
  It always stands on one value (decided by the coordinator: no "All" stop; CT3's Dropdown brings "All").
- **Through the page's own filter rule (SC-C's note 2, binding).** What the controllers of the tab that shows hold is a value of the
  same shape as the page's filters (`PORTAL.dctl.pins`: `{ grouping: { member: 1 } }`). The engine's one reading of the page's lines,
  `env.cur()`, is wrapped once where the engine starts (`widgets/model.js`): `rows` are the lines that passed the page's filters and
  that value (`PORTAL.dctl.keep`); `without` likewise; `every` is left as it is, so a tile with filters of its own stands apart from a
  controller as it stands apart from the page's filters. `env.rangeText` says the month a controller holds in the place of the
  page's range, a member after it. Worked out once a change of the controllers (a short signature), the lines narrowed once a list
  of lines (a `WeakMap`), never asked a tile (the deep review's point 9). A controller drives the tiles of its own tab (decided by
  the coordinator).
- **The what-if cockpit.** A what-if controller (a slider or a dial, −50 to +50 per cent: FD1's own limits) narrows nothing. Its per
  cent is laid on every tile of the tab that can take a what-if (`whatWhy`: a figure, a spark, columns, a line, an area, bars, a
  table; not with a calculation, a split or small charts) and whose figure its measure touches (`PORTAL.dctl.levers`: the tile's own
  levers `w:<measure>`, `rate`, `hours`, or its own measure), into the tile's one factor beside the tile's own sliders; the tile says
  it in its own sentence ("what if amount +10%: the real figures stay beside it").
- **Saved with views; Clear all.** A reader moving a controller is no edit (not in Undo), as a filter is none; its position is kept
  for the visit by its key (`LIVE.ctl`). A saved view keeps each position by name (`ct`: a month's key, a member's name, a per cent)
  and puts it back when it opens (`ctlView`). Clearing the page's filters never touches a controller.
- **One controller on several tabs** (observation 239's row "It stands on", for a dashboard: "This tab / These tabs…"): `ctlStand`
  puts the controller itself on the other tab (a tile there, with its values and what it drives), the two one by a key (`ob.sh`), one
  step of Undo; a change of its values on one is on the others (`ctlPut`); one position for all (kept by that key).
- **What a tile follows.** Chart tiles, big figures, tables of figures, living blocks on the page's lines and a file dashboard's
  tiles follow the tab's controllers; a tile with filters of its own, a chart drawn from another page, a text, a picture, a shape,
  an icon and one's own table do not. **A tile following a controller by itself** came with plan step CT1c (the section below): on a
  dashboard a controller changes what the tiles show, never their place, size, turn or fade.
- **Admin Control.** The row Controllers is a working switch on dashboards (`templates/register.json`, `dashboards: on`, `at` with
  `dash`): off, the chip is gone, the tiles made are kept and drawn still, and they narrow nothing.
- **A file.** The portal as one file carries the app and the controllers live. A dashboard's own small file, information only and a
  presentation file carry no controller: they show the page without the controller's choice (a known limit, said in the Help).
- Checked by `tools/check-dctl.mjs`, `tests/test_dctl.py` and the walkthrough block "Controllers on a dashboard, with the what-if
  cockpit".
- **Chips of seven members or more on a tile (step FX12)**: they keep their words and go on to further lines, the tile as high as they need
  (`.cv-xtile` in both stylesheets), so a phone's page never scrolls sideways; on a slide, whose box is fixed, they are as they were.

## Looks, On click and a tile's shape on a dashboard (step OL-3, second part: OL-3b; decisions 2540 to 2549)

The owner (observation 274): "When a capability is developed in the future, always make it available for all capabilities ... it
should be one core"; (observation 288, use 5) "Looks for audiences (one click: Board, Team, Print)"; (observation 251) "even the
position of that functionality should be consistent"; (observation 323) "in dashboards, shapes can be only added inside a tile".

**Looks.** A dashboard's looks are the looks' own rules (`templates/looks.js`, PORTAL.looks: `clean`, `turn`, `norm`, `add`,
`remove`, `move`, `between`, `at`, `goes`, `stepLook`), asked with the tiles as things. `PORTAL.dmove.lookThing(tile)` hands a tile
as `{ id, k, tile: 1 | 2, x, y, w, h, hide?, f? }`: its place and size in the grid's units (column, row, columns wide, rows high)
where the dashboard is laid freely and the tile has a place, hidden, and for a tile that holds a thing of its own (a text, a shape,
an icon, a picture: `tile: 2`) that thing's look, so its opacity, colour and text size are a look's too. The looks' `can` answers
for a tile: place and size (when it has a place), opacity, hidden, and what its own thing takes; never a turn or a flip; the limits
are the grid's (`GRID`: twelve columns, a tile two columns wide at least). `lookItems(items, things)` writes the things back on
their tiles. Kept with the view beside the connectors as `mv.looks`, exactly as a slide keeps `looks`: the first look is the
arrangement as it is kept, every later look keeps what differs (`at`, by the tile's id); `PORTAL.dmove.looksClean` and `looksNorm`
ask the looks' own cleaner and `norm`. In the page, `layout` is always the arrangement of the look the page stands in
(`mvSt.looks.on`; none: the first); `lookKeep` writes what a view keeps (`saveNow` through `tabsKeep`, `kept()` for a downloaded
page), so the look in hand is never kept and a page always opens in its first look. A reader's look is not an edit.

**Moving between looks** where the dashboard is read is the canvas's one mover (`PORTAL.canvas.mover`, asked to find tiles):
`movePaint` hands it the tiles as the looks ask them (`MOVER.worn(lookThings, { looks })`); `lookGo` there takes the looks' own time
and easing (at once with reduced motion) and says each frame what every tile shows (`tile.look` = `lookFly`). The grid lays it:
the tiles are laid as the look they go to has them (`lookTurn`, once the frame that began the move is over), and each is carried
from where it stood by a shift and a scale from its own place (`lookLay`: the grid's rows and the tiles beside it never move with
it); a tile that leaves stays drawn where it stood until it has faded (`LKFLY.out`, read by the board's drawing). There
(`lookThere`) the page is drawn once more, crisp. What moves the page: a step whose `lk` names a look ("This step shows", the
looks' one rule `goes({ step })` with `stepLook`), a recipe's Then "Goes to look" on a tile (the mover's own), and `lookGo(id)` of
the doorway. Where the page is one column (a phone, a dashboard laid in rows) a look changes what shows, never a place.

**The doorway** (`dash()`): `looks`, `lookObjs`, `lookFree`, `lookShow(V)` (an in-between laid for the moment: Scrub, Play),
`lookGo(id)`, `lookSet(r, o)` (what the looks' rules answered put back on the tiles and kept: one step of Undo; a name typed or a
slider dragged in one go one step; `o.quiet`: a look taken in hand, nothing kept changes; what names a look that is gone goes with
it, `PORTAL.looks.held` on the tiles' recipes and the steps), `stepLookOf`, `stepLookPut`.

**On click on a tile.** A tile keeps `on` as a slide's thing does, cleaned by the canvas's own cleaner asked for a tile
(`PORTAL.canvas.onOf(v, { tile: 1, id: PORTAL.dmove.TID })`): show, hide, show or hide, or light other tiles, or go to a step of the
dashboard's strip, a tab of the dashboard (`go: "tab"`, new) or a page; never along a presentation. Where the dashboard is read a
click on a tile is asked of the canvas's one rule (`PORTAL.canvas.trigger` with the tiles as its things: `clkState`, `clkPress`):
what the clicks of the visit changed (`CLK`) is never kept and stands over the step taken (`stepPaint`: `data-st`), as on a slide;
what a show or a toggle names starts hidden; a click on a mark of a chart (`e.wgMark`) or on a control inside the tile stays
theirs (decision 601). On the editing screen nothing acts: the tiles a click acts on are taken in hand (`clickArm(src, verb)`:
a tile chosen while armed is put among them or taken out by `clickTake`, one step of Undo each; `clickMark` outlines them).

**A tile's shape as on a slide.** `thingClean` keeps `kf` (it fills to a figure: the blocks' own rule `shapeFill`, its figures
any dashboard's, chosen in the chart's own chooser) and, for a shape and an icon, `rot`: the shape turns inside its tile, the tile
itself never turns; `thingTile` gives a turned shape the room of the box round it. A form drawn by hand: the editing screen places
a tile with a dashed frame as the place to draw in and arms the slide's own tool on its stage; what is drawn takes the frame's
place as the tile's one shape (`editor/insert.js` `dashShape`, `freeMake`).

**Decisions.** 2540 a look keeps a tile's place and size in the grid's units, hidden, opacity (and colour, text size where the
tile holds a thing); never a turn; in rows and on a phone a look changes what shows only. 2541 eight looks at most, as a slide.
2542 a tile's click offers what a tile has: show, hide, show or hide, light other tiles; go to a tab, a step, a page (never
another slide or along a presentation). 2543 a mark's and a control's click stay theirs. 2544 a form is drawn by hand inside a
tile of its own that opens as the place to draw in. 2545 on the way to a look a tile is carried by a shift and a scale (its
content is drawn crisp again once there); a thing's own colour and text size change on arrival. 2546 where a dashboard is read,
the look changes by a step or by a click on a tile (a recipe "Goes to look"); a row of the looks' names on the page is asked of
the owner (use 5, "one click"). 2547 a shape's Breathes stays a slide's (not asked). 2548 with a look in hand, leaving the
editing screen leaves the page in that look until it is opened again (it opens in the first).

**Not built in this part**: Page filters on a slide and use 7 (OL-3c); the uses 1, 2, 4 and 6 of observation 288 (OL-3d); a shape
tile, an icon tile and a connector in a page's own downloaded file (asked of the owner); the Help's film for the three new
entries (their demonstrations wait for OL-3h's scene).

## A tile follows a controller by itself (plan step CT1c)
- The owner: "When a capability is developed in the future, always make it available for all capabilities. We may not use it, but it
  should be one core. That way, we do not duplicate multiple logics for the same purpose." (274); "Any capability works one way ...
  the codebase, the way the solution is rendered on the screen, and the controls should be unified." (249); a controller on a
  dashboard **"Adds on top, saved with views"** (238); a tile's own filter: "if no filter is selected, by default, that page's
  filters apply to that tile. If a filter is selected, then only that particular filter applies to that tile".
- **What was missing after CT1.** On a slide a thing follows a controller by itself through its Motion card (a chart's month or lit
  member, how many for a Stepper, a block's side shown and its playing); on a dashboard a controller drove only its whole tab through
  the page's filter rule, and a tile's Motion card listed no controller.
- **Kept, by the slide's own rule.** A tile keeps `mo` with `by: { d: "ctl", id: <the controller tile's id> }`. The motion engine's
  cleaner takes a tile's id as a controller's id only when it is asked for a tile (`PORTAL.motion.clean(m, kind, { tile: 1 })`; a
  slide's rule is unchanged). `PORTAL.dmove.clean` keeps such a motion for a chart of the one engine and a living block's tile
  (`PORTAL.dmove.fol`: `PORTAL.dctl.follows` of its kind), with only the followers `PORTAL.dctl.mo` lets through: a chart its
  **Month**, **Lit member** and **How many**, a block **Plays**, **Side shown** and **How many**; never its place, size, turn, fade
  or colour. It is kept only while that controller's tile stands (`o.ctls`; `PORTAL.dmove.ctls`): a tile whose controller is gone
  follows nothing, its card says Nothing. A chart drawn from another page, a linked chart, a big figure, a text, a picture, a shape,
  an icon and a table follow no controller by themselves. A chart tile's month, lit member and how
  many are a controller's alone (time and the pointer move and fade a chart tile, as before).
- **Drawn as the motion engine says, never a second path.** `ctlFollow` (`widgets/model.js`) is worked out once a change of the
  controllers or of what follows (a short signature, as `ctlPins`), never a tile: the tiles that follow (`PORTAL.dmove.followers`)
  and the controllers as they stand now (`ctlThing`: the page's own list, the reader's position) are handed to
  `PORTAL.dmove.follow`, which is `PORTAL.motion.state`. A chart tile is drawn by the engine's one drawing from its description
  worn (`PORTAL.dmove.worn`, which is `PORTAL.motion.wear`, at the head of `kpi0` in `widgets/kpi.js`): its month is its month
  filter, its lit member its "Lit", how many its "Largest only", for the moment; what is kept is not changed. The months it picks
  from are the page's latest twenty-four, a month controller's own list, so the two name the same month; where the controller
  steps through a grouping's members and the chart is drawn by that grouping, the member lit is the one the controller names. A
  block tile hands its own mover the tile's motion and the controller as it stands (`blockPaint` in `widgets/window.js`), and the
  mover's own `blkLay` lays its playing, its side and how many, as on a slide. The page's mover is not given these motions: nothing
  of a tile's place changes.
- **With the cockpit and the page's filters.** The cockpit is unchanged: a controller with "Drives" drives every tile of its tab
  through the page's filter rule, and a tile with a filter of its own stands apart from it. A tile that follows a controller by its
  month takes that month as its own for the moment. On a tile with **no filter of its own** it is laid **on top** (238): the page's
  filters and the cockpit's other pins still narrow it, and its own controller says its month (`_top` read by `own` in
  `widgets/lines.js`; `env.cur().free("month")`: the page's lines without the cockpit's month), so one dial sets the month for the
  page while a second slider holds another month for one chart. A tile **with a filter of its own keeps to its own filters alone**,
  the controller's month one of them, whatever the page's filters and the cockpit say. Lit member and How many narrow nothing.
- **The card.** A tile's Motion card lists the controllers of the tab that shows under Driven by (`moMenu`), for a tile that says
  what it may follow (`q.fol`, `tileFol`). Chosen, it follows at once (`tilePre`): a block that compares by its side for a Compare
  switch, how many for a Stepper, a chart by its lit member where the controller steps through a grouping, else by its month (a
  block by its playing). "Follows" and "Add what follows" ask one list (`moCanOf`, `moMore`). No "A new slider" in a tile's card: a
  controller is placed from the rail. One step of the dashboard's Undo each (`movePut`).
  **Since step AF-E2** (observation 326, "a controller's sources ... A new slider on both"; it replaces "No "A new slider" in a tile's
  card"): the card offers A new slider after the tab's controllers: a slider tile placed on its tab, the tile then follows it (`moNewTile`).
- **Switched off.** Motion or Controllers switched off for dashboards in Admin Control: a tile stands as it is kept; what it
  follows stays kept.
- **A file.** As a controller: the portal as one file keeps it alive; a page's own small file, a PDF and a presentation file show the
  tile as kept.
- **Checks**: `tools/check-dmove.mjs` (its part 9), the walkthrough block "A dashboard's tile follows a controller by itself".

## The uses of the extensions on a dashboard (step OL-3, last part: OL-3d; decisions 2549 to 2559)
The owner (observation 288, all seven uses chosen; this part builds 1, 2, 4, 5's one click and 6): "Play this dashboard (steps,
spotlight, entrances and In words: a dashboard that presents itself tile by tile, always current)"; "Alerts that move (When … then
with motion: a tile that crossed a mark pulses once and its sentence turns the bad colour; still otherwise)"; "A cause-and-effect
map (connectors join tiles to show what drives what, pulsing in the direction of the effect when a filter changes; shapes as zones
"Inputs / Work / Results")"; "Looks for audiences (one click: Board, Team, Print)"; "A dashboard that reads itself (In words on
every tile and "Read it to me": the page as a short paragraph)". Observation 274: each is built once, for both surfaces where it
applies.

**The looks' row.** Where a dashboard is read and has two looks or more, a small row of the looks' names stands on the title's
row, after the tabs (`lookRow`, moved up by `looksUp` as the tabs are by `tabsUp`; `.wg-looks`, `.wg-lookb`); the look the page
stands in is pressed. A click is `lookGo(id)`, the one mover's move between looks; it stops a flow that plays. Never on the
editing screen (the Looks card is there), never while presented, none where Looks is switched off for dashboards. The Looks
card (one card for a slide and a dashboard) offers three names to start from, Board, Team and Print: a press names the look in
hand; a name a look already has is not offered again; what each look shows is what the user arranges.

**Play this dashboard.** There is one player, the flow of plan step ST4 (`flowPlay`, `flowTick`). New: the tool `#wg-play`
among the page's tools (an icon named on hover; `lineRow`), on every dashboard that is read where Steps is on for dashboards; it
plays the strip's steps, also where the strip does not say "Plays by itself". A dashboard with no strip is walked tile by tile:
the tiles of the tab that shows, in reading order (by rows of 24 pixels, then from the left), each for four seconds (`TPLAY`,
`tileTick`, `tileLay`: values of the visit, never kept); the tile whose turn it is stands under the spotlight where the
spotlight step is on for dashboards, else lit among the dimmed; it is brought into view and its motion plays from its start
(`MOVER.again`). A zone and a controller have no turn. With each step a caption stands under the strip (`capRow`, `capPaint`,
`.wg-playcap`, `role="status"`, `aria-live="polite"`): the lit tiles in words (`tileSay`: the idea engine's sentence of a tile,
asked with the page's own names; a tile of words: its first paragraph; then the first plain-words line under the tile). The
tool says Stop while it plays; Stop, Escape, a step chosen by hand or the editing screen stops it. Reduced motion: the steps
change, nothing glides and nothing plays again.

(Read it to me, the page as a short paragraph, left the code with step FX21: the owner, observation 488, "Everywhere, out of the code".)

**A cause-and-effect map.** When what the page is filtered to changed since the page was last drawn (`filtSig`: its filters as
a view keeps them, with where its controllers stand; compared, never kept), every connector shown pulses once from its first
tile to the tile it leads to (`PORTAL.canvas.linePulse`, 0.9 seconds; drawn again meanwhile, the pulse goes on from where it
was). Never on opening, a step, a tab or the editing screen; nothing where Motion is switched off for dashboards or with
reduced motion. A zone: a shape's tile on a free canvas takes "Behind the tiles: a zone" in its card Size and position
(`zoneSet`, one step of Undo): it keeps `zn` and lies over what is there (`over`, the grid's own rule: it pushes nothing and
nothing pushes it) and is drawn under the tiles laid on it (`.wg-zone`); it is still a tile, drawn as every other
(observation 323). Switched off, it lies over the tiles again.

**Decisions.** 2549 the looks' row stands on the title's row after the tabs, only where read, only with two looks or more.
2550 the three names are offered on a slide too (one card). 2551 a shape tile in a file is its outline at the size and in the
colours the app drew it in when the file was made. 2552 a connector in a file is the viewer's own line between the sides the
panels face one another by; an arrowhead kept. 2553 the caption and the paragraph say a tile by its In words sentence, then the
first plain-words line. 2554 the paragraph names eight tiles, then "And n more"; the tab that shows. 2555 the When `mark` is a
chart's, a table's and a big figure's; red and amber both count; it plays when the tile is first seen. 2556 a dashboard with no
steps is played tile by tile, four seconds each. 2557 every connector shown pulses, not only those of the filtered grouping.
2558 a zone is a shape's tile with "Behind the tiles", still a tile. 2559 Play stands where Steps is on for dashboards, Read it
to me where In words is; the strip's own "Play the flow" button is unchanged.

**Open after this part**: a zone moved does not carry the tiles laid on it; the Help's film for the six new entries (their demonstrations rest a step).

## One rule for a chart's own filter (step OF1)
- **Since step FL1b (24 December 2026, the mock the owner approved)** this rule holds only for a chart that says it stands apart; every other is
  narrowed by the page's filters too: `docs/reference/filters.md`, "What a filter reaches". What follows is the rule as it stood.
- The owner (FT1, quoted in `own`, `widgets/lines.js`): "if no filter is selected, by default, that page's filters apply to that tile.
  If a filter is selected, then only that particular filter applies to that tile". Asked by section 17's coordinator for both surfaces
  (18 December 2026); unanswered, the recommended option was built by observation 311: the dashboard's rule, on slides too.
- **One switch**: `apart(def)` (`widgets/lines.js`): a chart keeps to its own filters alone when it has some, unless the only one is a
  month a controller lays on it for the moment (`_top`). `own` asks it on a dashboard (the page's filters and the cockpit's pins) and
  under a slide's view (the lens of S14: the slide's page filters of OL-3c and a click on another chart's mark); never a second rule.
- **`_top` said once**: `PORTAL.motion.wear` marks a month it lays on a chart with no filter of its own (CT1c's point 3, observation
  238 "Adds on top"), for a dashboard's tile (`kpi0`) and a slide's chart (`pin` carries the mark past `clean`) alike; such a chart is
  still narrowed by the page's or the slide's filters, its own controller saying its month (the lens's month let go for it).
- **The corner mark says what applies** (S14, decision 2909): a chart that keeps to its own filters shows no "1 filter on · Show all"
  (`pin` marks it `_lensOff`, `PORTAL.farNode` counts none); a chart narrowed by the slide's view shows it as before.
- **A click on a mark of a chart with filters of its own** still reaches the slide's view (it filters the other charts of its page
  there), never the page, as a dashboard's tile's click filters the page and not the tile.
- **Checks**: the block "OF1: one rule for a chart's own filter"; the blocks of S14 and OL-3c brought to the rule (naming OF1).

## A chart from another source is a chart (step AF-D; the audit AU2, finding F2, row 5; observations 249, 274)
The audit (AU2): "On a dashboard it is a kind of its own with fewer cards and its own drawer; on a slide the same chart has every card."
- **What it is**: a tile whose figures come from another dashboard keeps where they come from as values (`type: "far"`, `from`, and its
  description `kpi` or a standard id `std`), as a slide's chart keeps `from`; it is no kind of its own. `PORTAL.cards.kind` answers
  `chart` for it, so its row of the one card table is the chart's (Steps, the Chart card, the cards of its options, Typography, Fill,
  Border, Effects, Size, In words, When … then, Motion); the row `far` is deleted.
- **Its pane**: the engine asks the chart's own page (`farOf`: that page's engine's `about`, `opts`, `put`, `as`) for its description,
  forms, months and members; the Chart card is `chartCard` (Figures from names its page and opens the one Add a chart in its place;
  Its figures where they are the reader's own); a change is that page's own rule and is kept as the tile's description (`farPut`; a
  standard one becomes a description, as on a slide), one step of Undo each.
- **Its drawing**: `PORTAL.farNode`, the slide's drawer, with no view of its own on a dashboard (under its page's filters, as before);
  `o.skip` names the tile's own tools so a click on them does not draw the page again. The drawer `far` of `widgets/heads.js` is deleted.
- **Checks**: `tools/check-cards.mjs`, `tools/check-core.mjs` (a), the walkthrough block "AF-D".
## One filter state (step AF-C; the built-in pages' summary, which that step moved into the engine, left with step CL8)
- **One filter state** (`PORTAL.kpiHost.state(key, { of, name, find })` in `lib/kpihost.js`): a dashboard from a file
  (`PORTAL.kpiHost.page`) keeps what is filtered in one record (`PAGES`) and changes it by the same rules
  (`pass`, `toggle`, `only`, `choose`, `drop`, `none`, `now`, `use`); the months are the filter `month`, by their month.
  A saved view is read from both places of its months (`months` and `F.month`); a file's dashboard writes `F.month`.

## Steps on a dashboard are the slide's steps (plan step AF-B, its first part; decisions 2960 to 2969)
The owner (observations 249, 250 and 274): "Any capability works one way... the codebase, the way the solution is rendered on the
screen, and the controls should be unified"; "it should be one core. That way, we do not duplicate multiple logics for the same
purpose." The audit after unification (finding F1) found the steps on a dashboard written a second time. Since this step:
- **`PORTAL.dsteps` reads and keeps, nothing else** (`lib/widgets/dsteps.js`): `strip`, `shows`, `tidy`, `enter`, `secs`, `chips`,
  `show`, `walk`, `max`, and three of this step: `thing(arr)` (the strip handed as a thing: the slide's strip's own values, `id`
  "steps", `k` "steps", `tile` 1, a copy), `of(it)` (what a tile keeps of the steps: `shows`, `se`, `pk`, copies) and
  `keep(arr, strip, tiles)` (the one way a change is kept: the strip as it was changed, null for none, and each tile named as it
  was changed, made safe by the same rules; what came in where nothing changed). It adds, names, removes, orders, colours and times
  no step by itself: `start`, `add`, `rename`, `remove`, `drop`, `order`, `put`, `set`, `enterPut`, `pace`, `colour`, `part`,
  `read`, `track` are deleted. This replaces what the passages of plan steps U6, ST1, ST2, ST3 and ST4 above say of those names.
- **The engine's doorway is one** (`lib/widgets/hand.js`): `stepThings()` hands `{ strip, things }` (every tile that shows, as a
  thing: its kind by `PORTAL.dmove.kind`, a page's own tile "tile"; where it stands in inches; its `shows`, `se`, `pk`), and
  `stepsPut({ strip, tiles }, o)` keeps what the slide's code changed on them: one step of Undo (`o.burst`: a name typed or a
  value dragged in one go is one step; `o.said` the line said). `stepAdd`, `stepRename`, `stepRemove`, `stepsDrop`, `stepOrder`,
  `stepTrack`, `stepRead`, `stepPart`, `stepPut`, `stepSet`, `enterPut`, `stepPace`, `stepColour` are deleted; what reads and
  chooses stays (`steps`, `stepsOf`, `partsOf`, `enterOf`, `tileName`, `stepGo`, `stepsSel`, `stepsChoose`), and `stepsStart`
  (three steps, as a slide's new strip has them).
- **Still two, until the step's second part (AF-B2)**: the strip's drawing and a step laid on the page (`stepRow`, `stepPaint` in
  `lib/widgets/kpi.js` beside the canvas's `stripOf`, `stepShow`) and the player (`FLOW`, `flowTick` beside `stepper`); and the
  spotlight step's rule (`dsteps.spot`), which waits for a choice (AF-B3). **Built since (AF-B2 and AF-B3, below)**: one of each.
- `tools/check-dsteps.mjs`, `tools/check-steps4.mjs`, `tools/check-stepsb.mjs`, `tests/test_dsteps.py`
  (`test_a_dashboards_steps_are_the_slides_steps`: the deleted names stay deleted, each maker is defined once).

## One drawer and one player for a dashboard's steps; the spotlight step (plan steps AF-B2 and AF-B3; decisions 3050 to 3069)
The owner (observations 249 and 274): "the codebase, the way the solution is rendered on the screen, and the controls should be
unified"; "always make it available for all capabilities ... it should be one core". The audit's finding F1, rows 17 and 20.
- **The engine draws and plays nothing of the steps.** `stepRow`, `stepPaint`, `FLOW`, `flowHalt`, `flowTick` and `flowMark` of
  `lib/widgets/kpi.js` are deleted. The strip over the tiles is the canvas's own drawing (`stepStrip` asks
  `PORTAL.canvas.stripTile` with the strip handed as a thing, `PORTAL.dsteps.thing`); each tile says the steps it shows in, how it
  comes in and the parts it points at on its node by the canvas's writer (`PORTAL.canvas.stepMarks`, `lib/widgets/reading.js`);
  a step is laid, walked and played by the canvas's one player, `PORTAL.canvas.stepper`, asked to find tiles (`STILE`: the board
  as its root, the tiles of the grid) and kept across the page's drawings.
- **What the page still does** (`stepOpts`, `stepLaid`, `stepLay`): it says what every laying is asked with (the editing screen,
  what the page's clicks hid and lit, Admin Control's spotlight switch) and does its own work once a step is laid: the tab the
  step's tiles stand on shows (`PORTAL.dsteps.show`, decision 1313), the grid's own marks (`wg-hasst`, `wg-stepping`,
  `wg-stedit`, the ring's colour `--wg-sc`, `wg-spot`), the mover, the connectors, the caption of Play, the visit's step
  (`LIVE.step`). `stepGo`, `stepWalk`, `flowPlay`, `flowStop` are one line each that asks the player.
- **The show is handed the player itself** (`_cvSteps`), as a slide hands its own; the object rebuilt by hand is deleted.
- **`PORTAL.dsteps` reads and keeps only**: `walk`, `secs` and `spot` are deleted (walking and a step's seconds are the player's,
  read from the strip as drawn; the light is the spotlight's rule).
- **A spotlight step on a dashboard** (the owner's observation 327, "Same card, follows tiles"): the light always sits on the
  step's tiles as they stand now (`PORTAL.spotlight.round`, asked by `stepShow`), in the shape and the size the step keeps; a
  step that keeps none has a box round its tiles, as before. A board drawn before it is on the page lays its light once it is.
- What a user sees on a dashboard is the same; it gains the slide's spotlight card. Checks: `tools/check-dsteps.mjs`,
  `tools/check-steps4.mjs`, `tools/check-stepsb.mjs`, `tests/test_dsteps.py` (`test_one_drawer_and_one_player`), the walk's
  block "One drawer and one player for steps, and the spotlight step on both".

## One thing player (step AF-F)
- **The owner (observation 326, "Build all three for slides"; observation 274, one core)**: the tile-by-tile player of Play this dashboard (plan step OL-3d) is the canvas's one thing-by-thing player, `PORTAL.canvas.thingPlay({ ids, lay, secs, change, can })`, asked by the dashboard (`TP`, made by `tplay`) and by a slide presented (`views/lib/slide.js`); its order is `PORTAL.canvas.readOrder` (two tops nearer than 12 pixels on one line); `TPLAY` and `tileTick` are deleted; the page keeps its own laying (`tileLay(id, fresh)`: lit, dimmed, the spotlight where `spot` is on) and its caption.

## The engine's twins made one (step AF-G, audit AU2 F8; decisions 3146 to 3151, docs/plan-editor.md)
- **A line that passes the filters is one rule**, `PORTAL.dctl.pass(F, of, line, skip, has)` (the page's `ST.pass`, a chart's own view and a controller's pins by `keep`); **a chart's form and months** are written by the engine's `put` (`form`, `f.month`) on a slide and a tile; never a second writer.

## Steps that change the view, a recorded walkthrough (plan steps Y6 and Y7)
- **Steps that change the view (plan step Y6; the owner's observation 95, idea D: "a saved view or month per step, the charts animating"; observation 274: one code for both surfaces)**: a step keeps `vw` ({ f: { <page>: { months, F } }, v: a saved view's id }), cleaned by the canvas's `stepView` with the saved views' own rule (`PORTAL.sviews.take`), never a second one. A dashboard (`stepViewGo`, `widgets/kpi.js`) puts the filters of the saved view the step names (only its filters: its tiles and steps stay as the page has them), else the filters the step keeps for this page, through the page's own filter rule (`svb().set`); a slide (`stepView`, `views/lib/slide.js`) puts them into the views its live charts are drawn under, as a saved view is shown (`PORTAL.sviews.apply`). A step with no view leaves the filters as they stand (a walk builds its story); once the steps are let go the filters stand as before the first step that changed them; nothing is kept. The charts move between the two states: each mark that stood before is carried from its size to its new size (`PORTAL.canvas.markSizes`, `markMorph`: a column's part upright, a bar across; a new mark rises as a chart always does; nothing with reduced motion). The card "Step n's view" of the strip (`vwSec`): Take them as they stand (a dashboard's page filters; a slide's page filters, the bar above the slide), Saved view (a dashboard's views saved by name; a slide's views are this browser's, so a slide's step keeps filters only), As it stands (taken off); one Undo each; the core row `stepvw`.
- **Record a walkthrough (plan step Y7; observation 95, idea C: "clicks recorded as steps")**: on the editing screen of a slide and a dashboard, the strip's Steps card's "Record a walkthrough" (`recGo`, `editor/steps.js`); while recording each click that changes what is shown is a step: a filter chosen (the step keeps the filters, its charts or the tab's tiles lit), a thing or tile chosen (lit under the filters as they stand), a tab opened (its tiles lit); Stop (the top line's `ed-rec-stop`, or the same button) keeps them after the strip's steps (its steps that held nothing let go), nine at most, one step of Undo. **Where a recording is kept and how it is edited (the row's open question, decided by the simplest rule)**: it is the document's steps, edited as any step (named, coloured, timed, its view and things changed in their cards), played back by the one player (the strip's play, Play this dashboard, presenting); the core row `rec`, on both.

## Chapters (plan step Y12)
- **Chapters (plan step Y12; the owner's observation 95, idea N: a slide's "See the detail" opens its dashboard at exactly that view, and Back returns to the slide; observation 274: built once for slides and dashboards)**: a chart far from its page (a live chart on a slide, read or presented; a dashboard's tile of another page) shows its source arrow as "See the detail" where the row `chap` of the core engine's table allows it (`PORTAL.chead.parts` `detail`, asked by `PORTAL.chapters.on`). A click opens its page (`PORTAL.farGo`) at the view the chart shows (`PORTAL.chapters.view`: its own filters when it keeps to them, the engine's `apart`; else the view it stands in), laid through the page's own filter rule (`PORTAL.saved.board[from].set`; before its first drawing by `PORTAL.saved.first`). A Back pill returns and gives the page's filters back as they were. Nothing is kept.

## A range, a dropdown, a list, a pad and a knob on a dashboard (plan steps CT3 and CT6)
- **Through the page's own filter rule, never a second way of narrowing (observation 238, "Adds on top, saved with views")**: `PORTAL.dctl` fits a range to `month` (a window of months, every month between its handles pinned; the latest six at first) and to `span` (a window of a measure's amounts: `pins` gives `R` { measure: [lo, hi] }, `within` keeps the lines inside it; its limits the page's lowest and highest line, `ext`, handed by `ctlPage` as a measure's `ext`); a dropdown, a list and a knob a month or a member (a dropdown and a list "All" first, sixty members, "All" pins nothing); a pad the what-ifs of two measures (`what` with `m2`, each said). `offer` does the work (observation 176): a range the months, else the first measure's amounts; a dropdown and a list the longest grouping; a pad the first two measures; a knob as chips. A saved view keeps two values by name as "a|b" (`view`, `viewPut`); a reader's two values are `[a, b]` in `ctlLive`. `tools/check-dctl.mjs` 11.

## Hold to see the working (plan step TD7; observation 176, T7; decisions 3624 to 3627, docs/plan-editor.md)
- **The owner's words (the mock)**: "Hold to see the working. Press and hold: every figure on the slide shows where it comes from, its file, its rows, its sum. Let go and the slide is clean again." Dashboard: "Yes: every tile at once."
- **The working is values of the page's own engine**: `work(it, L)` beside `figs` (`widgets/reading.js`, `workOf`): the whole as the page writes it (`cube`), how the measure is counted (About this data's own rule: a sum, an average, each counted once, worked out from totals), how many lines it counts (the engine's `own`, with the description's own filters), the data file and its months (the data's `source`, as `engine status` says it), the filters in force: its own (whatever the page says), else the page's (a dashboard's tile, `L` false) or the clicks of the slide's view (`L`, the slide's lens of that page).
- **Said by fixed frames, never a model**: `PORTAL.working.say(w, { frames, lang })` (`templates/working.js`) with the register's frames `workSum`, `workAvg`, `workCount`, `workRatio`, `workRows`, `workRow`, `workFrom`, `workFrom0`, `workF`, `workF0`, `workOwn` in three languages; a count of lines written in the language's way (`rows`).
- **Held, never kept**: `PORTAL.working.hold(root, o)`: a press held 450 ms without moving (never on a control) or the key W held lays a card over each chart and living block (`.wk-layer`, `.wk-card` in `shell.css`); let go, Escape or a scroll takes them away; the click that ends a hold is eaten; a dashboard read or presented (`workHold` when its grid is drawn, never on the editing screen) and a slide read or presented (`views/lib/slide.js`); the core row `work` (`coreOk("work")`, `PORTAL.core.allowed("work", "slides")`); nothing in a file.

## A figure asked once: the ledger (plan step PF1)
- **A figure asked once (plan step PF1; the deep review's D1, `docs/history/performance-deep-review.md`; the owner's observation 276: "an innovative way to make this application work super fast ... keeping data 100% accurate on numbers and quality. No compromise on data quality"; observation 338: "Start PF1 now"; decisions 3640 to 3646)**: a page's engine keeps one book of answers (`PORTAL.ledger.book()`, `templates/views/lib/widgets/ledger.js`: a pure part, no page, no screen, no store, no clock; `BOOK` in `widgets/reading.js`). An answer is used again only for the same data and the same question. The data is the page's own list of every line (`env.cur().every`), by identity: a new data load or an upload makes a new list, so its old answers are never read again and go with it. The question is the description as the engine's own `clean` leaves it, whole (its id aside: a name, never a figure, and `clean` makes a new one for a description that has none), with everything else the answer reads (a block's further measures `mx`, the view's clicks as the lens's filters in sorted order, the date format in force), written with every key in one fixed order (`PORTAL.ledger.sig`). Nothing goes by the clock. An answer handed out is an exact copy (every number as it is, `-0` and `NaN` kept), so a caller that changes what it got (a block keeps its figures as `fg`) never changes what is kept; at most 400 answers a data, the oldest let go first.
- **What asks it**: `figs(it, lens)` (a living block's figures: its card, the stage, the small copy, the gallery and the ideas' trials ask the same few questions) and `about(it, lite)` (what a chart's and a block's card read), under a view of their own (a slide's lens or a fresh one) where the page has its list of every line at hand. **What does not**: a block on a dashboard's own tile (`L` false: it follows the page's filters and controllers; dashboards are step PF4), a page with no list of every line, and a chart's own drawing (`pin`), each asked as before. The engine says its data as `print()` and its book as `book()` (`counts`: asked, made).
- **A new thing a figure reads is written into the question in the same step**: a field that changes a figure and is missing from the question would serve a wrong answer. `PORTAL.ledger.on = false` turns every book off, for the check alone (nothing on the screen sets it): `tools/perf/budget.js` compares every living block kind's figures and marks with the ledger on and off, number by number with `Object.is`.
- **Not a capability**: no row of the core engine's table, no switch of Admin Control, no Help entry (nothing a user does or sees but speed).
## The engine on columns, with the ledger for dashboards (plan step PF4)
- **The owner (observation 276)**: "I want [it] to find every detail of any possible issues on performance leakage and security leakage, and an innovative way to make this application work super fast ... keeping data 100% accurate on numbers and quality. No compromise on data quality." Section 17.1 (19 December 2026): "PF2 to PF10, Security leftovers - Lets do this as 17.1 before 19". The deep review's D1 (the ledger, kept across visits for a page's opening state) and D2 (the lines as columns, added in the same order); decisions 4220 to 4235 in `docs/briefs/PF4-build.md`.
- **A sum asked once**: the engine's sums (`cube`, `templates/views/lib/widgets/lines.js`) are asked through a book of their own (`CUBES = PORTAL.ledger.book({ share: true, kept })`), per list of lines (by identity) and question (the description whole but its id, and the two keeps). The lists are made once per data and filters: the page's lines (`rowsNow`, `cur.without`), a filter's lines (`PORTAL.dctl.keep`, for the page's filters, a chart's own view and a controller's pins) and a chart's own filters (`own`), each through `PORTAL.ledger.once(list, key, work)`; so the same filters on the same lines are the same list and a figure asked of it again is the kept answer. A measure read through what it is joined to today (`join`, every measure of a block of `kpiHost`) is worked out every time. A living block on a dashboard's own tile (`figs` with `L` false) asks the engine's book by the list of lines it counts.
- **An answer is handed out as a new object of its fields; its lists and tables are frozen and shared** (`share`): callers set an answer's own fields again (`q.v1 = …`, `q.total = null`), never its lists in place.
- **The lines as columns, way A of the review's part 4.2** (`PORTAL.columns`, `widgets/columns.js`, pure: no page, no store, no clock): a page's list of every line is read once into columns (a figure's column as 64-bit numbers where every line holds a number there; a grouping's column as group numbers), a filter's lines as line numbers into it. A measure that is a column's plain sum (`colsum`: amount, hours; `one`: lines) grouped by plain columns is added down the column in the order the lines stand, with the engine's own step `(a || 0) + x` for every running sum (the whole, a member, a split member, a cell, the rest "~"), so every sum is the same number by `Object.is`; the members' order is their first appearance, as the line-by-line loop leaves it. Anything else (people counted once, a ratio, a formula, a measure joined, lines not of this page's list, a member's name holding "|") is counted line by line, as before: one loop each, never two for the same measure.
- **Lines found twice once per data**: the lines that stand twice (About this data) are found once per list. (The built-in pages' blocks, which the shell parsed once, left with step CL8.)
- **Kept between visits**: a list of lines is named (`PORTAL.ledger.name`: a file's lines by step SP3's `linesOf`; the built-in pages' parsed blocks, named by the fingerprint of their text and of the engine's code, left with step CL8); a list made of a named list is named by that name and its filter. The first 300 sums of named lists (no answer of more than 6,000 figures) are kept in this browser's database `portal.answers`, one record a data source; a new file or a new version of the app is a new name and the record is replaced. Values only, never shared or sent.
- **Not a capability**: no row of the core engine's table, no switch of Admin Control, no Help entry (nothing a user does or sees but speed). `PORTAL.columns.on`, `PORTAL.ledger.on` and `PORTAL.ledger.lists` false are the checks' alone; nothing on the screen sets them.

## Exact decimals (plan step PF9)
- **The owner**: observation 276, "keeping data 100% accurate on numbers and quality. No compromise on data quality"; section 17.1's question Q2, chosen "Exactly right" (way B of the deep review's part 4.2): every figure computed exactly, a handful of whole-unit figures change by one to the right figure, the list first. Decisions 4470 to 4499 in `docs/briefs/PF9-build.md`.
- **One rule, `PORTAL.exact` (`templates/exact.js`, script `shell-exact`, pure: no page, no store, no clock)**: a figure is added as whole ten-thousandths (amounts are whole cents, hours whole tenths, a file's figures whole ten-thousandths: the readers keep them so), whole numbers a 64-bit number holds exactly, so every sum is the exact decimal and the same in any order; `add(a, x)`, `sum(list)`, `units(x)`, `whole(v)` (whole units as the page writes them: Math.round of the size, the sign put back). A figure that is no decimal of at most four places (a share, a rate) is added as before and counted (`counts.plain`), never rounded to fit.
- **Every adding of figures asks it**: the engine's measures (`add` of amount, hours, a rate's two sums, a formula's minus, a block's measures in `kpiHost`, a joined measure's sums), the lines as columns (`PORTAL.columns.units`, added as whole numbers and given back as figures: the same number as line by line), what is worked out from sums (a running total, year to date, a moving average's sum, a change and the waterfall's steps, What changed, Pareto, a list's foot, a figure's top n, the sunburst's groups), the build's twin (`engine/exact.py`), and a downloaded file's viewer (`exact.js` is the first part of the playing slice). Never a second rule, and never `(a || 0) + x` for a figure.
- **The home's whole figures are written as the page writes them** (`whole`: an exact half away from zero), the build and the browser alike, never Python's rounding to even.
- **Kept answers follow the code**: the engine's fingerprint (`codePrint`, `shell/views.js`) is of `view-lib-kpi` (named `view-lib-explore` until step CL8) and `shell-exact`, by their address where a script is a file of its own (PF6), so a page's answers kept before this step are never served.
- **Checks**: `tools/check-exact.mjs` (the rule against BigInt sums in five orders, the columns against line by line; `tests/test_exact.py` the build's twin against exact fractions and the page's rule), `tools/perf/columns-check.js` (both ways exact, by `Object.is`, no addition plain), `tools/perf/exact-list.js` (the figures that changed against the binary sums of before, to the cent), the budgets' `plain` 0. `PORTAL.exact.on` false is the checks' alone. Not a capability: no row of the core engine's table, no switch, no Help entry.

## A dashboard draws what changed and what is in view (plan step PF5)
- **The owner (observation 276)**: "I want [it] to find every detail of any possible issues on performance leakage and security leakage, and an innovative way to make this application work super fast ... keeping data 100% accurate on numbers and quality. No compromise on data quality." Section 17.1 (19 December 2026): "PF2 to PF10, Security leftovers - Lets do this as 17.1 before 19". The deep review's D3: "Compute what is asked, draw what is in front of the user ... After a change only the tiles whose question or look changed are drawn again (each tile's node kept under its signature); the page is no longer emptied." The brief: "Nothing changes on screen."
- **One tile drawn by one function**: `tileDraw(it, B)` (`templates/views/lib/widgets/reading.js`, lifted out of `board`) draws a tile with everything it wears (its head, notices' entry, memo, look, tools, handles); `B` is the board being drawn (`grid`, `free`, `put`, `ntIt`, `lit`). A tile is drawn at once, late or again by it alone.
- **A tile kept on the editing screen**: while the dashboard is on its editing screen, a tile whose signature is the same as when it was last drawn is not drawn again: its node, its figures to download (`EXPORT`), its lines (`ROWSOF`) and the form a standard tile shows (`ASD`) are put back (`keepTake`, `keepPut`, `TILES`). The signature is the page's (`keepSig`: the view, the filters and controllers (`filtSig`), the lists of lines by identity, the descriptions held, drills, slicers and what-ifs, an idea previewed, the steps, motion and looks, the theme worn, the tabs and the tab shown, rows or canvas and its fineness, the window's width, the language, the face, the two months compared, Admin Control's switches, the ideas window, the slides and dashboards a tile can be sent to, the basket's count) and the tile's (`tileSig`: its description held and kept, its ideas' state). Never kept: a linked chart, a controller, a table tile, a chart from another source, a tile that follows a controller, a tile with a "what changed" or words waiting; nothing is kept while a drag, a steer, a click or connector in hand or a look's flight is under way, read, on a slide or in a file. A tile kept is chosen or not as `mark` lays it. `TILES` holds the nodes of the last drawing alone, and none once the dashboard is read.
- **Tiles in view first** (since step SP1, observation 476, a dashboard with steps, looks, connectors or motion has tiles that wait too: the rule in force is `docs/reference/pages.md`, "A dashboard draws only what shows"; as written by step PF5:): where a dashboard is read in rows (not a free canvas), with no steps, looks, motion or connectors, not presented, exported, in a file or a viewer, a plain chart tile (no `kind`, not words) that wears no motion, recipe, then and now, time play, matter, callouts, height or material, and is not held, chosen or led to, waits when its row starts below the fold (`lateFrom`: rows reckoned shorter than such tiles stand: a row of figures 140 pixels, every line 800, a table 600, any other 420, the board's top at 190; the fold the scroll plus the window's height plus 200). It stands as an empty tile of its width (`section.panel.wg.wg-late`, `data-wl`, at least 320 pixels high, `aria-busy`) until drawn by `tileDraw`: as it comes within 400 pixels of the screen (an `IntersectionObserver`), else one a task after the first frame; on a page drawn out of sight, once it shows. The notices are laid once every tile is drawn. A board drawn again drops what the one before left waiting and its observer (`drop`).
- **Whatever reads the tiles draws them first** (`lateAll`): the reader's read (`assist.read`, `asRead`), a downloaded file's `fileMore`, a tile in words (`tileSay`), Play this dashboard's laying (`tileLay`), the show's `things`, and the page marked to be presented or made into a file (`data-present`, `data-export`). Every other reader reads values of the arrangement or of the figures, never a drawing.
- **The table of every line sorted once**: `X.table` keeps its sorted lines and its foot beside the list of lines itself (`SORTED`, a `WeakMap`), by the table's shape, the column, the direction and the search; the same lines in the same order give the same table.
- **Not a capability**: no row of the core engine's table, no switch of Admin Control, no Help entry (`tests/help_steps.json` says why). `PORTAL.lateTiles = false` is the checks' alone: every tile drawn at once and none kept (`tools/perf/late-check.js`).

## A filter's click, a block's own measures, the lines twice (plan step PF12, 19 December 2026; decisions 4610 to 4616)
- **The owner (observation 276; section 17.2, "Is there any opportunity to further improvise the performance, security, and data management?")**: "an innovative way to make this application work super fast ... keeping data 100% accurate on numbers and quality. No compromise on data quality"; the Ops KPI blocks "speed only, nothing on screen changes" (observation 322).
- **A board drawn again waits below the fold too** (4611): drawn again where it is read (a filter, a preview, a change of the page read), a tile that stood wholly below the fold of the board drawn before (`lateWas`: its place and height read from the old board before it goes) waits as an empty tile at the height it stood (`min-height`), by PF5's rules otherwise (never on the editing screen, a slide, presented, exported, in a file or a viewer, with steps, looks, motion or connectors); tiles above the fold and in view are drawn at once, so the page is never shorter under a reader and nothing in view moves. A page that builds its new page before the old one is taken away lets the board know where its tiles stood (the built-in pages did, until step CL8); a page of `kpiHost.page` (a dashboard made from a file) empties itself first, so its board drawn again draws every tile at once (tried the other way, a tile's idea previewed there lost its drawing: the walkthrough block "Ideas offered without annoying").
- **The lines that stand twice by the ledger's number** (4612): About this data's count is `PORTAL.ledger.twice(rows)`: each line first given a number by a fixed mix of its values (a figure by its 64 bits, -0 as 0, a figure not finite and a value JSON writes as null alike), and only lines that share a number written as JSON's text and compared; the same count as before (`tools/check-ledger.mjs` part 5: awkward lines and every list of the data files).
- **A tile's ideas write the tile once** (4613): `PORTAL.ideas.tileTo` writes the tile's own description as text once, `wishes` copies it only where it is used.
- **A block's own measures through the book** (4614): a measure of a block of the engine (`kpiHost.block`: a dashboard made from a file) is `join` only when it is joined from another page (`ids`, each ID's worth read through what it is joined to today); one that reads the line's own record (`of`, `distinct`, an average) is asked through the engine's book of sums like any page's.
- **The same records the same list** (4615): a block's lines for a drawing are the lines of every line (`B.every`, made once per list of records), and the same records in the same order give the same list as one of the four drawings before (compared record by record), so a filter taken off and put back finds its sums in the book.
- **Not a capability**: no row of the core engine's table, no switch of Admin Control, no Help entry (`tests/help_steps.json` says why). Checks: `tools/perf/late-check.js` (a click at the top), `tools/perf/joined-check.js` (the book and the lists on and off, a file's dashboard), `tools/perf/budget.js` (`dash.filterTop`, `dash.unfilterTop`, `file.*`, `tileNow`).
## A handle on the chart, the chart that steers, a pour between marks (plan steps CT4, CT7 and TD3)
- **The owner (observation 174, C5)**: "Drag the top of a bar: a what-if on the chart itself. The total and the gap to budget follow"; hard: "Showing clearly that a figure is a what-if, not data"; a file "says the what-if is not kept". **(C10)** "The map is the controller: press a region and every figure follows." **(C11)** "No separate control: move along the chart and the month under the pointer drives everything else"; hard: "Living with a click on a mark, which filters today". **(observation 176, T2)** "Press on a bar and drag onto another: money pours across while you hold. The total never changes"; hard: "Keeping the plan: a table of its own beside the data".
- **One rule, `PORTAL.handle` (`templates/handle.js`)**, pure, outside the app's marks: `by` (the per cent a dragged mark stands for, within the dashboard's what-if limits −50 to 50), `marks`, `what` (the figures with the marks moved, on top of the tile's own factor, one factor), `moves`, `pour` (never more than a mark still holds; the same pair merged), `poured` (the total kept by rule), `table` (the plans' table cleaned), `under` (the period under the pointer), `says` (the legend's words). `tools/check-handle.mjs`, `tests/test_handle.py`.
- **What a drag on a mark does is a value of the chart, `hd`**: "what" or "pour" (the panel's row "A drag on a mark: Nothing / What if / Pour", card Targets and colours); offered for columns and bars of one grouping, no split, no calculation, no small multiples, no logarithmic scale; a pour for a measure that adds up. One code for a dashboard's tile and a slide's live chart (the engine's `columns` and `bars`, `hdBind`). A press that moves less than 4 pixels is a click and filters (decision 601); a drag swallows its click.
- **A what-if is the visit's** (`LIVE.mk`, by the chart's page and id, by the member's name) and never kept; **a plan is kept in a table of its own beside the data** (`portal.plans` in this browser: `{ "<page>|<chart>": [[from, to, amount]] }`), never in the chart's description, the data, a saved view or a presentation file; a downloaded file keeps the data's own figures and says so. Both are drawn as the what-if is: the real mark stays, a dashed mark at the figure; the legend "What if … · really …, change" or "Plan, not data: n moves · the total stays …", with "Back to the data".
- **The chart as the slider (`sl`, "Steers the page")**: on columns, a line or an area by month, the month under the pointer narrows every other chart of the same page standing with it (a dashboard's tiles; a slide's charts of that page, the same view, `LENS`) through `own` (`steered`), let go 150 ms after the pointer leaves; a chart with filters of its own keeps to them (OF1); the steering chart is never narrowed by it; a click on it still filters. **The map as a controller is the click on a mark** (decision 601), already built on both surfaces; nothing second.
- **The steered month holds only while the pointer is on the chart (step R-Filter-1, the point F479, decision 10213).** The page drawn again puts a new chart where the old one stood, so the chart the pointer entered may never hear it leave; until this step the month then stayed on every tile. While a chart steers, `steerWatch` hears a move, the pointer leaving the window, a finger or a pen lifted or taken over by a scroll, a scroll the person made (the wheel or a key within the last second) and a change of address, on the page and in the root the chart stands in; `steerAsk` asks once, 150 ms later, whether that chart is what stands where the pointer was last seen (`steerOn`), else every chart is drawn whole. The 150 ms run from the first word that the pointer left: moving on over the tiles or turning the wheel on puts nothing off, and a pointer back on the chart before they are over steers on without a blink. Whatever draws a steered chart asks too whether the steering one still stands (`steerBox`). What ends nothing: the page moving by itself under a pointer at rest, because the tiles it narrows grew shorter; the next move decides, as before. On a slide, and as another dashboard's chart, the drawing goes through the chart as it stands now, never through the one replaced.
- **The core table's rows `handle`, `steer`, `pour`** (group `move`, Slides and Dashboards on); off, the panel's row says so and the drag or the steering does nothing, while what was made (`hd`, `sl`, the plans' table) stays and a plan is still drawn (observation 333). No handle, pour or steering in a downloaded file or on an editing screen.
## Stickers; a board to decide at (plan steps TD4 and TD6)
- **The owner (observation 176, T3)**: "A sticker is an operation you can hold. Drop "per person" on any chart and it divides by headcount; "last year" lays last year behind; peel it off again"; dashboard: "on a tile, or on the whole page"; a file keeps "the chart as it stands with its stickers"; hard: "Which stickers the data allows; saying why one does not stick". **(T6)** "The meeting moves the cards: keep, grow or cut. Next year's budget follows each move, and the board is kept as the decision"; "Drag a card, or press it to move it on"; a file keeps "the board as decided, and a table of the decisions"; hard: "Whose board it is when shared: the shared store".
- **One rule, `PORTAL.stickers` (`templates/stickers.js`)**, pure: four stickers ("Per person", `per`, left with the built-in pages in step CL8: a chart that wore it keeps its "Divided by" and loses the mark; "Against the budget", `bud`, with step BU1), each an operation of the engine's own sums, never a sum of its own: `ly` (Against last year: `calc` "yoy"), `top` (Top 3: `top` 3 and `rank`), `share` (`calc` "share"), `run` (`calc` "run"); `ly`, `share` and `run` are one calculation (a second takes the first's place). A drop and a peel go through the page's own rule (`put`: `setKey`, `tidyD`, `clean`, `fits`); a sticker's own reason first (no months, by month or one figure, a grouping other than the month), else the engine's. `tools/check-stickers.mjs`, `tests/test_stickers.py`.
- **Each sticker is a line of the register** (`sticker:<id>`, kind `sticker`, with the data it needs); the guard reads `PORTAL.stickers.IDS`; the lines belong to the core row `stick`.
- **Against last year asks for a year before (point F136, decision 6022)**: with twelve months it was offered, and a chart by month turned into the sentence that there is no change to show. The sticker now asks which months the chart counts where it stands (`stickx(d, L)`: under the page's filters, the chart's own or a slide's view) and sticks where one of them has the same month a year before, for one figure a month of its latest year (`PORTAL.stickers.before`); else it stands greyed, its reason on hover and on a press: "Against last year needs a month and the same month a year before: there is none here." "The whole page" passes such a chart over.
- **What a chart wears is a value of it, `sk`** (the ids in the order dropped), kept by the engine's `clean` only while what each set still holds; its labels are drawn by the engine under the title wherever the chart is (a downloaded file too). The peel, "+ Sticker" and the drop are laid on by the place that holds a chart (`PORTAL.farNode.stick`: a dashboard's tile in `heads.js`, a slide's chart in `model.js`) and use that place's own `set`, as the chart's head does: on the editing screen kept, one Undo; read or presented, held for the moment. The tray (`skTray`) stands over the page: pressed, a sticker sticks on the chart it was opened from; dragged, on the chart it is let go over; on The whole page, on every chart of the page that takes it.
- **One rule, `PORTAL.board` (`templates/board.js`)**, pure: a board's columns `bd` `{ c: [[name, per cent]] }` (2 to 5, per cents -100 to 200; none, Keep 0, Grow 10, Cut -100), the panel's two rows ("Its columns", "Their rules, in per cent"), a card moved and moved on, each column's figure after its rule (times (100 + per cent) / 100) and the totals, the day decided, the decision's table, the foot's words in three languages. `tools/check-board.mjs`, `tests/test_board.py`.
- **A board is a chart's row "A board to decide at" (`bd`)** on columns, bars or a table of one grouping other than the month, a measure that adds up, no split, calculation or small charts; drawn by the engine (`boardForm`) on a dashboard and a slide alike, at most 60 cards. **Where it is kept: this browser** (`portal.boards`: `{ "<page>|<chart>": { p: { member: column }, at } }`, as SC-D's plans and Y16's comments, observation 332); never the shared store, the description, a saved view or the data; shared needs the store and waits on the owner. Its download is the table of the decisions; a downloaded page file draws it as it starts and says so. No moves on an editing screen.
- **The core table's rows `stick` and `board`** (group `move`, Slides and Dashboards on); off, the tray, "+ Sticker" and the peel go and the cards do not move, while the stickers worn and the board stay drawn as made (observation 333).

## The Filters on a phone (step PHN2, 19 December 2026; the owner's observation 356)
- **One Filters button and its sheet** (the owner, from a phone's screenshots: a filter's list opened past the left edge of the screen with
  the keyboard over it; chosen "One Filters sheet": "one 'Filters' button saying how many are on; a full-width sheet from below, each
  filter a row whose list opens inside it; the keyboard only when Search is tapped"; "Make sure to align with the Madav house theme
  design"): at 640 and narrower `PORTAL.kpiHost.filters` draws the row of filters as one button (`#<pre>dd-sum`, `.ddb.fsum`: the funnel,
  "Filters", how many filters are on) whose sheet is the one sheet from below (`PORTAL.phoneSheet`, `#<pre>dd-sheet`, `.fs-sheet`): a row a
  filter (its name, what is chosen, an arrow; its × where a filter may be taken off), "Add a filter" with the filters that may be added,
  and a filter's own list (`PORTAL.kpiHost.pop` or the page's `pop`) inside the sheet under its name, a ‹ back to the rows. Every choice is
  the page's own (`press`, `toggle`, `clear`, `done`, `set`): the page draws itself again as before and the sheet stands again where it
  was, at the same place in its list (`FSH`); a change of address lets it go. On a touch screen a filter's search takes the cursor only
  when it is tapped (`PORTAL.kpiHost.seek`, asked by every page that put the cursor there after a redraw:
  `lib/kpihost.js` twice), its text at 16 so the phone never zooms into it. A wider window's row is unchanged; every
  page with filters has it with no code of its own (a dashboard from a file,
  a slide's page filters). The walkthrough block OL-3c reads a slide's filters on a phone from the sheet.

## A dashboard's tabs on their own row; the tools that do not fit in a ⋯ (observation 440, 20 December 2026; decisions 5000 to 5019)
The owner (a screenshot of the dashboard "How to" at about 2000 px, the right end of its title row marked in red, the last tabs drawn
under the page's icons): "I think tabs and right column icons are overlapping. Let's move tabs as a row below the title. Below tabs will
be filters for that tab, and the icons stay in the same row as the title." Chosen: the filters "Same filters, moved" (the page's one row
of filters under the tabs, still filtering every tab alike); many tabs "Wrap to a 2nd line" (every tab always visible, no sideways
scroll); a narrow window "Move icons under three dots with more options." (the icons that do not fit on the title's row go into a ⋯ menu
of more options at its right end, in place of the words giving way or a sideways scroll); where "Every dashboard" (title and icons on
top, then the tabs when there are any, then the filters). It replaces PT1's "One row: the title, its tabs, then the tools... never
wraps" and DT1's and U1's "the tabs beside the title, on the title's row".
- **Three rows, in reading order**: the title's row (`.xp-titlerow`: the title, then the page's tools at its right
  end), the tabs' row (`.xp-tabrow`, made by `tabsUp` in `widgets/kpi.js` right after the title's row: the tabs' strip, then a dashboard's
  looks, `looksUp`), the filters. The tabs' row is a row of the head of its own, not the title's row reordered by the stylesheet, so the
  keys and a screen reader meet the parts in the order they are seen (decision 5000). On the editing screen the same.
- **The tabs wrap**: the strip in the tabs' row wraps to a second line and further (`flex-wrap`), every tab and "+ Tab" always seen; the
  one row rule of `PORTAL.rowfit` leaves that strip alone (`.wg-tabs:not(.xp-tabrow > .wg-tabs)`); a strip over a page without a head is as
  it was. On a phone the tabs wrap too (they scrolled inside their strip before; decision 5001).
- **Each tab in a light box of its own (step FX17, decision 5785; the owner, 23 December 2026, observation 480: "I want each tab to be shown inside a
  tile box ... it still remains a rail. Selected tabs show the band color, but non-selected tiles still will have a light tile border ... Remove
  numbers at the end of the tab. Just show the tab text.")**: the strip stays one rail in its frame; a tab not chosen has the light line and the
  rail's own corner, the chosen one is filled; the number of its tiles is on hover alone. The same in the show and in a downloaded file.
- **The tools that do not fit go on a second line** (step FX21, below; it replaces the one ⋯ of decisions 5002 and 5003, out of the code).
- **A phone unchanged**: where the row's tools stand hidden (PHN3a) every tool is a key of the bar's three-line sheet, as before. The
  walk's block "440: a dashboard's tabs on their own row".

## A tap on a chart's part filters at once (observation 450, 21 December 2026; decisions 5240 and 5241)
- **The owner (21 December 2026)**: "On iPad, when I click on the graph or on a tile, it should behave like a computer. Take away straight
  away into the next one. No need to ask. Show only this." (IMG_0603: the dashboard "Sales 2", a tap on Sep 2026 opened the card "Sep
  2026 · 22,598,544 revenue (eur) · Show only this" over the bars, ringed in red.)
- **One rule in the KPI engine** (decision 5240), `PORTAL.kpiHost.tapCard` (`templates/views/lib/kpihost.js`), asked by the pages'
  hover cards (`tipOn` of `lib/kpihost.js`): on a touch screen (an iPad, a phone) a finger's tap on a mark that
  filters (its card's lines say "Click to show only this") is the mark's own click: it filters the page at once, as a click does on a
  computer, and no card opens; the card's button "Show only this" (`.tip-go`) and its style are deleted from the codebase, its filter is
  the tap itself. A mouse and the keys keep the hover card as before.
- **The figure is not lost** (decision 5241): on a computer the hover card still says the mark's figures; on a touch screen the figures
  stay where the chart writes them (its labels) and the page drawn again under the filter says the member's figures (the line "Month: …",
  the summary, every tile); a mark that does not filter (it has no click) still opens its card of figures in the tile (step PHN3b,
  "Card in the tile"), shut by a tap elsewhere, another key, a scroll or a new address through the one rule `PORTAL.away` (observation 451).
- **Checks**: the walkthrough block "Observation 450: a tap on a chart's part filters at once on a touch screen" (an iPad 1024 by 1366 light
  and dark, a phone 390, a computer 1440 unchanged).

## The window that adds a KPI holds the right panel's cards (step EN7, observation 459, rows 7 and 23; decisions 5676 to 5685)

The owner: "Same cards as panel". It replaces what the lines above say of the window's own fields ("Every field, list, row of choices and
button in it is one control", its groups, "and so does a hint" as small print).

- **The window "A new chart" (and "Change a KPI") is read from the top down as before**: Figures from, the title (which must be typed), the
  charts as a gallery of real charts, the chart itself; on the right, behind the divider, its pane. **The pane holds the right panel's own
  cards**, made from `optsOf` by `PORTAL.optRows` and `PORTAL.panel.build` (`openWin`, `widgets/options.js`): a choice is written by the
  engine's one `setKey`, the chart and what is still missing follow at once. The full text: `docs/reference/everywhere.md`, "One set of
  cards for a chart's options".
- **A new choice of a KPI is a row of `optsOf` and a branch of `setKey`**, as before; it shows in the panel and in the window by itself. A
  hint is the row's `hint` (said on hover); a row that does not apply is `off` and is not shown; a text's words are the row `note`.
- **A chart's form is chosen from the head's one list** (`PORTAL.headDraw.forms`), on a standard tile too: a view never shows a chart's
  form as a row of words, and a tile never opens a list of words of its own.
- **A tile's ideas** (plan step RG2) are asked of `PORTAL.ideas.forThing` with the engine's `ideaAbout` and judged by its `ideaOk`; a
  standard tile keeps its own rule (one of its `stdForms`, kept as `as`), a living block the blocks' (`blockOk`).

## Each dashboard made from a file keeps its own filters; two months of your choice on every dashboard (step FX14, 23 December 2026; decisions 5765 to 5767)
- **Its filters are its own** (decision 5765): what a dashboard made from a file opens with are the filters of the view its star marks, kept with
  its arrangement under its own key (`portal.widgets`), and `PORTAL.saved.get("page-<id>")` reads them there; there is no second copy. Before,
  every such dashboard kept them under one name (`sheet`), so a filter kept on one narrowed the others and their figures on the home, and gave
  the others a view "Saved filters". Everything that asks a page's filters asks `PORTAL.saved` as before (the page, a figure borrowed by a
  slide, a tile or the home, Saved views, a chapter's way back).
- **What a browser kept under the old name** (decision 5766, `PORTAL.saved.carry`, asked as a dashboard first takes in its lines): let go where
  it is only the copy of a view some dashboard holds; else the first dashboard opened that has every column of it takes it, once, and no other; one
  that no dashboard fits is left as it is.
- **"Two months of your choice"** (decision 5767; "What changed", `cmp: "pick"`): on every dashboard, where only the built-in pages had it. The
  tile keeps its own pair, `two: ["2026-02", "2026-05"]`, two months as the data writes them (`clean` in `widgets/lines.js`); until one is chosen,
  the latest month on the one before (`pickOf`). The months come from every line under the page's filters but the month's own and a controller's
  month (`pickRows`; `loose` of `env.cur()`): the tile says its months itself, so the page's month does not narrow it.
- **Chosen in four places by one rule**: From and To on the tile (`pickCtl`: kept with the tile on the editing screen, one Undo; held for the visit
  where it is read, as its Measure is; `LIVE.two` where it stands on a slide or on another page), the panel's rows under Compare and the window
  that adds a chart (`twoRow`, the engine's `put` with `two.0`, `two.1`). A page with one pair for all its tiles (`CMPAGE`: the built-in pages, which left with step CL8) kept it.
- **A table's tile without a title keeps its head** where it holds its tools: its icon and its three dots (`styles/portal.css`).
- The walk block "FX14: each dashboard keeps its own filters"; the manual's entry `what-months`.
- **A measure's name keeps its own letters** (decision 5771; `PORTAL.exact.word`, `templates/exact.js`, the app's and a file's one rule): after its figure
  and inside a sentence a plain word is written small ("56,156 hours"), a name with capitals of its own as it is ("1,970,651 Sales (EUR)", "CoE values").
- **A tile that holds no figure of its own says no notice** (a typed table, words, a controller, a block: every tile with a `kind`): the notices are handed charts alone.
- **On a phone the figure over the first column starts at its column and the one over the last ends at its column (step FX20)** (`.v-key`): neither leaves its tile; a column wider than
  its figure keeps it in its middle. The walk's block "FX20".
- **The button of "A new chart" says where the chart goes (step FX20, decision 5802)**: the asker hands it (`ok` of `PORTAL.farNew`): "Add to the dashboard", "Put it in its place", "Use these figures"; none
  handed: "Add to the slide". A new place that opens the window hands its own.

## A dashboard's title row holds the page's tools (step FX21, observation 488; decisions 5805 to 5809)
- **The owner (23 December 2026)**: "remove everything marked in red. I don't need them on the screen. Remove them, and the section marked in green,
  move them in the same row as the rest of the tile icons." The green mark: Edit, Present, Download, the eye list, Saved views, About this data, Actions
  and decisions; the red ones: Read it to me ("Everywhere, out of the code"), the count of records ("Gone; the charts keep theirs"), "Also figures
  from 4 dashboards" ("Move it to About this data"), the lens's As a table and In another form.
- **By the one rule the home and a slide follow** (`PORTAL.barplan.plan` with `down`, `PORTAL.shell.barDown`, `dnPlace`; observations 401, 402, on a tablet
  444): `PORTAL.kpiHost.head` puts the place (`.xp-dn`) first in a head's `.xp-top`, once, and hands it over at each drawing; the bar's own buttons stand
  there, never a copy; Full screen, Theme and Settings (and Undo, Save, Cancel) stay on top. Full screen is no other case. On the editing screen none of the
  seven stands in the page (`html[data-ed] #portal-down`), a phone keeps every tool in the three-line sheet.
- **One row of icons, one gap, one size** (`styles/portal.css`, "a dashboard's title row"): the groups the tools are made in draw no box (`display:contents`), so a
  tool more or less leaves no hole; a full row goes on a second line (observation 479), never sideways, never behind another tool: `PORTAL.kpiHost.fold`,
  `[data-fold]`, `#xp-more`, `PORTAL.shell.barOwn` and the plan's `more` are out of the code (decision 5806).
- **A page drawn unseen never takes the tools** (decision 5807): `dnPlace` takes the place of the page that shows, whichever page handed one over last.
- **The records** (decision 5808): a chart's three dots, "The records behind it", and Download's spreadsheet of the lines; no button of a page or of a file says how many.
- **Where the other figures come from** (decision 5809): About this data's part `#wg-ab-from`, "Also figures from" or "Figures from", first in the window, a link a
  dashboard; the shell hands it as values, `PORTAL.shell.pages.from({ page, board })` -> `{ head, list, go }`; a dashboard with no figures of its own has
  About this data for that part alone (`aboutCan`). When the figures were brought in ("Figures of …", step GF1) stands right after it, never before it (step WK-A,
  the fault F466, decision 10047).
- The walk's block "FX21"; `tools/check-barplan.mjs`, `tools/check-glass.mjs`.

## Save what shows asks, the sticker, the sliders, an empty tab (step FX26, decisions 5871 and 5873)
- **Save what shows never writes over a view unasked**: where a saved view shows, or the name typed is a view's, a small card at the button (`#wg-vask`, `PORTAL.menu.card`) offers "Save as new" beside "Replace “<name>”"; where neither
  is so nothing is asked. One panel, a dashboard's and a slide's (`PORTAL.sviews.open`; a row's `auto`: a view the page keeps by itself, not asked about). The notice "Saved as the view …" has Undo on both.
- **"+ Sticker" on a small tile** stands over the middle of the title's line, clear of the icons under it, and the title gives way while it shows.
- **A slider of What if** takes the room its name, its track and its box need, on a line of its own where the first is full; a name longer than the tile ends in "…".
- **An empty tab and an empty dashboard name the controls that stand there**: "+ Add" where it is read, "Chart in the bar" on the editing screen (`editOn`), neither where nothing can be added.

## Stock and pie of pie (step CP2a, points C36 and C39 of the round; decisions 9876 to 9880)
The owner (23 December 2026): "Fix all the chart types. Chart types: I need every capability [the best spreadsheet program] offers"; and "what I don't want to remove is the functionalities that we have: 3D, look and feel".
- **Where a new form stands** (decision 9876): its rules and its drawing in one file of its own before the engine (`widgets/stock.js` `PORTAL.stock`, `widgets/pie2.js` `PORTAL.pieTwo`), which the app's engine and a downloaded page's viewer both ask, so neither
  draws otherwise; what the engine hands them, and what each keeps, is `widgets/cforms.js` (`cfClean`, `cfTidy`, `cfFits`, `cfAs`, `cfSet`, `cfRows`); the shared lists hold one line that calls there.
- **A stock chart's columns** (decision 9877): the measure is the closing figure, `hlo` { h, l, o } the highest, the lowest and the opening one; found by their names in English, French and Spanish when the chart becomes one, never again after, so what a person
  chose stays. Another chart becomes a stock chart only where the names say which is which; in Create a chart the four are chosen by hand.
- **No opening and no closing figure is guessed** (decision 9878): the highest of a mark is the largest of its lines, the lowest the smallest. Which line opened and which closed is known only where the mark has one line, or where every line says its own moment
  (`at`, which waits for a file's days, step IN2). Else neither is drawn and the chart says how many marks that is. The order of the rows is never taken for it: a list with the newest first would swap the two.
- **A rise is hollow, a fall filled**, beside their colours; the scale is fitted to the figures and says from where to where it runs. Figures that do not fit each other (a closing one above the highest) are drawn as they stand and said.
- **In a file** (decision 9879): a presentation keeps the rows a stock chart reads as they are (`PORTAL.filecut`, `raw`), since a sum of highest figures is none; a downloaded page keeps their empty cells empty (`nil` in `kpihost.js`). A price that is averaged goes
  as the app drew it, as every averaged figure does.
- **A pie of pie** (decision 9880): `p2` { as: "bar", by: "n", at }, only what differs from a second pie of the slices under 5%. The first turns so that Others looks at the second. It names seven at most, the second six and the rest held together as "n more"; nothing
  is dropped. Fewer than two small slices make no second pie, and that is said. A figure below zero makes it bars, as every pie.
- **After the hand presses (F216, F217)**: the months under a stock chart follow the one rule of an axis of months (`PORTAL.plot.months`), its
  figures the one rule of figures that touch (`PORTAL.plot.room`, which knows a stock's marks). A column's name with its figure in a hover
  ("Open 10") is a person's own word in every chart: `languages.js` leaves it as written, never reads it as a button's frame.

## Set against the budget is out of the charts (step BU1, observation 485; decisions 5853 to 5864)
The owner (23 December 2026): "Yes, all of it": the Budget, "Set against: The budget", "Against the budget: more or less is better", the sticker, and what went with
them in the sentences, the marks, a downloaded file and the lens. Out of the code: `vs`, `vsup`, `VSF`, `vsWhy`, `against`, `budBad`, `meet`, `bdim`, `bcol`, `env.budget`,
`kpiHost.budgetOf`, the needs `budget` of the ideas and the register, the capabilities `dash:budget`, `dash:budgetup`, `sticker:bud`. Never bring one back.
- **A chart kept with it opens as the same chart**: the one cleaner (`clean`, `widgets/lines.js`) does not write the two values, on a dashboard, a slide, the home, in a view, a
  document or a backup; nothing is asked, nothing said; what is kept loses them at its next save (decision 5854).
- **A gauge or a bullet that had the budget alone to measure against** opens as a Big figure of the same measure, months, filters, title and size: the form cannot stand without a
  target; with a Target of its own it keeps its form (decision 5855). The kept sticker `bud` is let go, the others stay.
- **The what-if's marks are the what-if's own**: `wg-wm` (a column), `wg-wmb` (a bar), `wg-wmk`, the legend `wg-wmleg`, once the budget's classes with `wim` (decision 5859).
- **What a plan is now**: a Target typed on a chart, or a second measure of the person's own file (a column named Budget is a figure like any other), side by side or as a line.
- **Checks**: the walk's block "BU1: the portal's own Budget has left the app and the code": seven forms, each against its twin made without the budget, drawing for drawing.

## The order "As in the data" (step OP1, second part, 24 December 2026; decision 5980)
- **A chart's row Order has a third answer beside the figure and the name, "As in the data"** (`sort: "data"`; `widgets/options.js`): a member stands where the rows first name it. A presentation's chart is always in the order its maker gave it, and a list typed in its own order (stages, sizes, bays along the quay) is shown so too, in every form that has the row and in its split.
- **The rule is pure and one**: `PORTAL.plot.inData(a, b)` compares two members by the place they first stand at; a member's key is that place, a month its own name, a member within another both, Other last. `cube` (`widgets/lines.js`) counts the places as it reads the rows, before any filter's narrowing changes who is there, so a filter never shuffles the rest. `templates/viewer.js` asks the same function (`rank`) where a downloaded page counts by itself.
- **A newer file with a new member** puts it at its own place among the rows, not at the end.
- **A chart in this order is whole**: 24 members are kept apart before the rest go together (`plot.apart`), 60 stand in it at once (`plot.atOnce`), where the other orders keep the largest and lead on by arrows. The names of a long axis are thinned out as months are (`plot.names`).
- **Nothing kept before changes**: a chart with no `sort` is ordered by its figure as before.
- **Checks**: `tools/check-plot.mjs`; `tools/check-chartforms.mjs`; pressed by hand on an untidy list, a list with a repeated and an empty member, a newer list and 250,000 rows (the pull request).

## The filled map and the bubbles' choices (step CP2b, points C37 and C28 of the round; decisions 9881 to 9883)

- **The borders (9881)**: Natural Earth, 1:50m, admin 0, version 5.1.2, public domain, made small by `engine/ingest/borders.py` in the
  land's own projection: 241 countries, each with its names in English, French and Spanish, its two codes, its continent, its outline in
  tenths of a map unit and the box of its main part. The app draws no border the set does not have and moves none; the Help says so in one
  line. The block `bo-data` stands after the first screen; nothing waits for it but a filled map, which says that it is on its way and is
  drawn once it has come. A downloaded page carries it only where a kept description asks for a filled map.
- **The form's key is `fmap`**: `fill` is a word of the sheets' cards, and the core engine's guard counts chart forms by their keys.
- **Which country a name is (9882)**: written the same way whatever its capitals, accents and apostrophes; in three languages, by its codes
  of two and three letters and by the everyday names of the table `ALSO` in `widgets/fillmap.js`. A name two countries share, a part of a country and a word
  that is none answer nothing: it is named under the map with its figure (six, then how many more). Two names of one country are added up
  exactly, an average or a count of people worked out over the lines of both, and that country's press is none, since it stands for two members. Five steps with as many countries in each, or even ones from the
  lowest figure to the highest; fewer figures, fewer steps; no figure is the ground's colour with its own word in the key. A country too
  small to see stands as a ring. A continent leaves out the width of a country that spans two (Russia). Countries' regions are not built.
- **No figure at all is no 0 (9936, the coordinator's word)**: a country whose lines hold no figure (an empty cell, "n/a") is not coloured, as the key's "No figure" says; a true 0 is.
  A downloaded page keeps such a cell empty (`nil` in `kpihost.js`). Every other chart counts as it does. A name with neither a place nor a figure is still named.
- **Which charts are offered the filled map (9937)**: a column half at least of whose names have a place (`holds`), whatever its heading says; where no column has them the
  form is greyed in Create a chart with its reason. Pressed there it goes to that column, and the map of bubbles opens as it does from the panel (`cfTurn`).
- **The bubbles' choices (9883, 9935, 9938)**: the part with figures, bubbles apart (a line leads one that moved back to its place from its rim; such bubbles are solid, so that no
  line shows through a figure) and names where there is room. Apart, no bubble covers another, at any number and any width: they are moved and held inside the map in one step; where they
  cannot stand, or stand far from their places, they shrink together (to three fifths for nearness, two fifths for room, never under 4 px), and past that the smallest in the
  way are left out and counted in a line under the map. They are set down for the width the map has on the screen (`stand`, one rule for the app and a downloaded page), so a name is
  11 px at least on a phone too, and a figure stands in its bubble or in the hover. A map kept before has none of the choices and is drawn at the same places as ever; a chart a
  person turns into a map opens with all three. The bubbles find a country by the fixed table of before (`PORTAL.atlas`: English names and codes), which knows
  fewer names than the filled map.
- **No country stands on either map that has no figure (step R-Drawn-2, point F407; decision 10222)**: the cube says it of a plain measure (step HF9: `null`, never 0), and, for the two maps alone, of a figure worked out of
  two (Formula: minus, times, as a percent of): a 0 that came out of an empty cell is none (`PORTAL.figures.hollow`: the first part has no figure, or, of a product, either part). Such a country has no bubble and no colour, no 0 under the
  pointer, an empty cell last in the tile's spreadsheet, and nothing in a downloaded page (`hasFig` of `templates/viewer.js`, the same `hollow`). A true 0 is drawn as ever. Where one part alone is empty and something is left ("worth minus
  hours" of a country with hours alone: -5), that is its figure, as before. Every other chart counts as it did. Checked: `tools/check-figures.mjs`, the press of F407.
- **In a presentation file a drawing is cut at its own frame (9939)**: `docs/reference/deckfile.md`, "A drawing is cut at its own frame".
- **The land is cut at the date line (F175)**: a piece of land that crosses it was drawn back across the whole map, a white strip through
  the north of every map; `engine/ingest/worldmap.py` (`cut`) cuts it there. A kept map changes by the strip alone.
- **Checked**: `tools/check-chartforms.mjs` 4 (`tests/test_chartforms.py`), `tools/charts-file.js`, the walk's block "CP2b", the presses of C28 and C37.

## A figure's new ideas on a phone (step HF11, 25 December 2026, point F581; decision 10114)
- **At 640 px and under a figure's marker ("✦ 3 ideas") stands beside its three dots**, as every chart's does, 44 high for a finger, and its title keeps the room left of it; before, the rule that leaves the dots alone in a narrow head hid it there, and
  its ideas were reached only through the dots' sheet. The small figures, two in a row on a phone, have no room for it: their sheet holds Ideas. Not while the page is edited, whose panel holds the tools. The press of F581.

## A title that stays behind its figures (step R-Behind, 27 December 2026, points F531 and F721; decisions 10244, 10245, 10247)
- **The brief**: "a title the app made by itself follows the names its columns have now; one a person typed stays, also one typed the same as the app's own once." On `main` a slide's chart
  kept "12 by alma" after another line of its file was pressed as the names, and racing bars changed to another data source kept "Sales (EUR) · Shop" over Alps, Coast, Delta, East.
- **10244, whose a title is.** The app names figures in a few ways: "Sales by shop" (`auto`), "Sales · Shop" (a living block, `said`), "What changed in sales, by shop" (`chg`), "Sales to the year's end" (`end`), the table `WAYS9` of
  `templates/views/lib/widgets/lines.js`. A title that reads word for word as one of them names these figures, by the names their columns have now or had before, is the app's; any other is a person's and is never touched.
  The names they had are kept with the source (`called`: [{ a column's key: the name it had }], the newest change first, twenty at most; `PORTAL.sources.calledNext`, `calledBy`), written where a source is kept, `pgSave`, so by every way a name
  changes: another line of names, a column renamed, one of the reader's own, a newer file, an earlier version brought back. An act that changes a record in its place takes the names first (`pgWere`).
- **A slide is never rewritten by a save of its source.** The title is worked out wherever it is said (`PORTAL.farTitle(q)`, `PORTAL.farTitled(q)`): the slide read, presented, its strip, its panel, the lists of its things, a presentation file; a
  downloaded page gets the words as they read (`files` of `shell/slides.js`), since it knows no earlier name of a column. So a slide kept before opens as it was and nothing of it moves until a name or a figure changes; the names brought back bring the
  title back. With no name ever changed nothing is worked out at all.
- **10245, a typed title is marked** (`tt` of the kept description: 1 the title, 2 a living block's name), whatever it reads, by the field of the panel, the window that chooses a block's figures and Create a chart. The engine does not know the mark
  (its cleaner drops it): `chSet` and `blkTitles` of the editing screen keep it over every change. Emptied, it is no longer typed: a chart has none, a block says the app's own. One typed in an older app the same as the app's own cannot be told from it and follows.
- **10247, a living block's title follows the figures chosen** (another source, another measure or grouping), the way it was made, in the same step of Undo as the figures; the window that chooses them shows it as it will read until one is typed (`made`, and the line
  "Its form and look are kept; its title follows."). A chart's title keeps standing when its measure is changed, on a slide as on a dashboard, as before.
- **Checked**: `tools/check-behind.mjs` (`tests/test_behind.py`), the presses of F531 and F721.
