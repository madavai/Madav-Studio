---
paths:
  - "templates/present/**"
  - "templates/dashfit.js"
  - "templates/shell.css"
  - "templates/shell/**"
---

# Presenting and the show

The binding rules, each by its owner's words in short. The full text, word for word as it stood in the instruction file, is `docs/reference/present.md`: read the part you change there before changing it. A step writes its rules into both (the reference in full, here the rule in one line).

## Rules
- **Piece 5, transitions and grounds (the blocks "the show" and "Transitions" in `present/`**: Transitions have a window of their own; A click sets the slide that shows and plays it; Both slides move, as in a presentation program; a slide stays live, and nothing of a transition stays on it; never `transform`, never a forwards fill; is put away when that motion ends; Clock and Blinds move one figure (`--pz-a`, `--pz-b`) and their mask stands on `pz-run`; The title moves with its slide; a keyframe never writes `vw` or `vh` outright: it writes `calc(n*var(--pz-vw,1vw))`; What does not move: the slide's ground, the logo, the page number (the legal line went with the slide template in plan step D2), and the corner tools; Fourteen grounds as swatches and a colour of the reader's own; One fixed rule: a ground darker than a fifth of white is dark; The presentation file carries both; On a dark ground everything a slide shows stays readable in the presentation file, by rules that name no company, colour or shape; a colour whose contrast with the ground is below 4.5 to 1 becomes white; LibreOffice keeps a grouped shape of the master visible on a slide that hides them.
- **The slide's control bar shows only the count** ("3 / 17"), in a place of fixed width, so the bar keeps one size from slide to slide (the owner removed the page's name from it; the name is in the list of slides).
- **The show's corner tools and its one list of pages**: the owner took Download out of the slide's bar; The slide list (the three lines) and a Home button stand in the slide's top left corner; Escape always leaves the presentation; The list of slides (the three lines) is where the flow is arranged; There is one list of pages, the same everywhere; a presentation of one's own stands there as one heading with its slides under it.
- **A link on a slide leads out of the presentation and back**: the bar's own Back button is filled green; This holds for every link on every slide.
- **The portal is also a presentation**.
- **How one slide follows another is a choice of the show**: A transition never sets `transform`.
- **Notes for the speaker and a presenter window**: the one place where the portal opens a window of its own.
- **Drawing on a slide**.
- **The show: build steps, auto-play, a story and the slide's ground**: the options of the show; What a tile is, is read from the page as it is drawn; A wall screen at the web address loads the page afresh once an hour.
- **A dashboard's steps presented (plan step U6)**: the engine lends its host `_cvSteps`; the show walks a dashboard's steps as a slide's, with no code of its own.
- **Present asks the one table (plan step U9)**: `PORTAL.barplan.offers(...).present`: "page" a dashboard or a page alone, "deck" the presentation a slide stands in, "choose" the window that chooses pages.
- **A hidden slide is skipped when presented (plan step U15d)**: Present asks `PORTAL.shell.decks.shows` (`PORTAL.cards.shown`); from a hidden slide, the next shown.
- **What plays where (plan step L1)**: read, presented, Preview and a downloaded HTML file play every thing that follows a driver and answer the controllers and the pointer (`PORTAL.canvas.mover`); with reduced motion time and the pointer stand finished, nothing glides, the controllers still work; a presentation file, information only and the PDF report hold the finished state (`PORTAL.motion.twin`), and the download says so; leaving the slide lets it go.
- **What plays where, recipes (plan step L2)**: read, presented, Preview and a downloaded HTML file play every recipe (`PORTAL.canvas.mover` with `PORTAL.recipes.state`); a thing a click or a recipe waits on takes the pointer; reduced motion: time finished at once, a press, a drag, the pointer and a value at once; leaving the slide lets it go.
- **What plays where, looks (plan step L3)**: read, presented, Preview and a downloaded HTML file move between looks (`PORTAL.canvas.mover` with `PORTAL.looks`): a step chosen goes to the look it shows (`stepLook`, told by the stepper's `change`), a recipe "Goes to look" and a controller of the looks by the one rule `goes`; reduced motion jumps; a presentation file holds a slide a look; information only and the PDF report show the first look and say so.
- **What plays where, living blocks (plan step L4)**: read, presented, Preview and a downloaded HTML file play every block (`PORTAL.canvas.mover` with `PORTAL.blocks.marks`), the flow and the map keep moving, before and after is wiped by a drag; a click on a mark of a chart of the same page filters the block beside it; reduced motion: finished at once, nothing loops, the wipe and the controllers still work; a presentation file, information only and the PDF report hold the finished state; leaving the slide lets it go.
- **What plays where, L5's blocks (plan step L5)**: the same as L4's: they play read, presented, in Preview and a downloaded HTML file, following the filters; a presentation file and a PDF the finished state; reduced motion the finished state, controllers still working.
- **What plays where, a block on a dashboard and a block's speed (plan step LD1)**: a tile's block plays as the dashboard opens, as a tab shows it and as the presentation starts, at its speed; a filter keeps its time; the editing screen, reduced motion, information only and the PDF report: the finished state; a downloaded dashboard file: its finished state as a chart, said; a block's speed is followed read, presented, in Preview and in a slide's HTML file (it is the motion's own time).
- **A block that waits for its click (plan step LO1)**: a block with an entrance (`en`) stands at its start until it is clicked or the presenter presses Next (`blockWaits` in `present/shapes.js`, asked first in `step`); then it comes in and plays from its start, and the next press moves on; reduced motion, the editing screen and every file: it stands in, finished; notes and the stamp show at their moments wherever it plays.
- **A page's title in a presentation file (plan step NF2, observation 150)**: `titleOf(id)` (`present/deck.js`) is the deck's page title or else `PORTAL.shell.title(id)`, the bar's one rule, so a dashboard made from a file downloads under its own title; never `PAGES[id].title` alone.
- **Sections when presented (plan step NF4)**: sections never interrupt the show; the list of slides names each section over its first slide (`PORTAL.shell.decks.sec`), in a downloaded HTML file too.
- **Spotlight while presenting (plan step Y3, observation 158: "Double click")**: a double click on a dashboard's tile or a slide's live chart or living block, read, presented or in a downloaded file, enlarges the thing itself to the middle, the rest dimmed; again, Escape (eaten, the show goes on) or a click on the dimmed rest puts it back; a single click still filters; never on an editing screen; pure rules `PORTAL.spotlight` (`templates/spotlight.js`), one screen part `PORTAL.spotbox` (`templates/spotbox.js`) for both places; L1's easing, reduced motion jumps; nothing kept.
- **A step's note while presenting (plan step ST4)**: the notes panel and the presenter window show the note of the step in hand under the slide's notes (`stepNote`, the stepper's `note()`, a dashboard's too); a dashboard whose strip says Play by itself walks its steps when read or presented (`plays`, `play`, `stop` of its stepper).
- **Filter live while presenting (plan step OL-3c; observation 288, use 7)**: on a slide that offers page filters the show's Filter button (`#pz-filt`, and L; F is Full screen) opens the slide's own bar over the top (`#pz-filtbar`, drawn by the slide: `_cvFilt`), a line on the slide says what is filtered (`.sf-on`), Escape shuts it and the show goes on; what is chosen is the visit's.
- **Play this slide, the looks' row (step AF-F, observation 326; Read it to me out of the code by step FX21)**: presented, a slide of one's own has `#pz-slplay` (its steps by the one stepper, else its things by `PORTAL.canvas.thingPlay`) on the bar and `#pz-looks` under it (the mover's `look({ click })`); the slide lends `_cvPlay`, `_cvPlayEnd`, `_cvLooks`; each asks the rows `steps`, `look` on slides; Escape stops first.
- **A presented dashboard lends the same (step LB-D, observation 326, F4 "the same on both")**: `widgets/kpi.js` lends `_cvPlay`, `_cvPlayEnd`, `_cvLooks` and `_cvDash` from its own `playGo`, `lookGo`; the show asks the core engine's table for dashboards there and says "Play this dashboard".
- **A dashboard presented fills the screen like a slide (step DP1, observation 348)**: a dashboard whose board shows lends `_cvBoard`; `frame` sends it to the slide's own `cvFrame(…, dash)` (host over the stage, title and subtitle in the frame's places, no tile lifted); `dashFit` lays its `#app` out once at `PORTAL.dashfit.W` (1200) and scales it as one to Main's width, tiles keeping their widths on any window (`data-pz-dash`); up to a third too tall it is scaled whole, longer it goes page after page (step HD1 of the ten); `dashOff` gives it back; never a second fitting rule for a dashboard.
- **One handle of time and the presenter's remote (group FR-B: F3, LO2's remote)**: the show's Time (`#pz-time`, T) opens `#pz-timebar` (`present/time.js`): one month handle for the whole deck or dashboard, kept by month across slides, put on the page's own month filter through `_cvTime` (a slide's views; a dashboard's state, `PORTAL.kpiHost.timeLend`), given back on leaving; the remote K (pause and go on, `_cvHold`), R (replay, `_cvReplay`), comma, full stop, J, T; core rows `mh`, `remote`; rules `PORTAL.timePlay`.
- **One presenting rule for a dashboard, app and file (step DP2)**: `PORTAL.dashfit` (`templates/dashfit.js`: `W`, `TALL`, `plan`, `lay`, `off`, `step`; no shell, route, page or slide) is asked by `dashFit`, `dashOff`, `dashStep` and by a downloaded file's Present (a slice part); never a second fitting rule; FR-B's month handle stays the show's.
- **A dashboard presented fills the screen like a slide (step DP1, observation 348)**: a dashboard whose board shows lends `_cvBoard`; `frame` sends it to the slide's own `cvFrame(…, dash)` (host over the stage, title and subtitle in the frame's places, no tile lifted); `dashFit` lays its `#app` out once at `DASHW` (1200) and scales it as one to Main's width, tiles keeping their widths on any window (`data-pz-dash`); up to a third too tall it is scaled whole, longer it goes page after page (step HD1 of the ten); `dashOff` gives it back; never a second fitting rule for a dashboard.

## Things that travel (plan step F1)
- **Travel is a transition of the show's one list** (`TR`, group Dynamic content): what is the same thing on both slides (`PORTAL.travel.pairs` on the identities the nodes say, `data-tv`) flies from where it stood to where it stands, the rest fades; `present/shapes.js` reads where the leaving slide's things stood before it is put away; a file writes the format's morph with `PORTAL.travel.named`; offered where the core row `travel` allows, one already chosen keeps playing.
- **One endless canvas (plan step AL7, observation 176)**: every slide a place on one plane by the pure rule `PORTAL.camera.map` (sections are districts; `over`, `fly`); the show's part `present/map.js` draws them small over the show (`#pz-map`) and never changes how a live slide is fitted: `go` asks `mpLeave`, `mark` asks `mpArrive`, `moveSet` gives a flight the transition None; the whole by `#pz-mapb` and M; kept as `map` on a presentation's own look, else on the show; the core row `places` hides the option, the button and the key, never a flight already switched on; a file with the map on is a map (step AL7b, `.claude/rules/deckfile.md`).


## The show on a phone (step PHN5, observation 356)
- **One row of full keys and a ⋯** (it replaces AF-F's bar that scrolled sideways on a phone): at 640 and narrower the show's bar keeps Back, the count, Next, Play, Full screen, ⋯ and Leave (`pz-keep`), each a finger's reach; ⋯ (`#pz-moreb`) opens the one sheet (`PORTAL.phoneSheet`, `#pz-sheet`) with every other tool of the bar as a key (`PORTAL.phoneSheet.key`); the slides' list and Home stand in the screen's corner, off the slide.
- **On a tablet too (observation 442, "Off the slide")**: wherever `PORTAL.phoneNav` holds the slides' list and Home stand in the screen's top left corner (`navCorner`, the stylesheet's rule under `PORTAL.phoneNav`'s query), and the slide's one fit (`fitOf`) makes the slide just small enough where no band holds them; a computer unchanged.

## One gesture, one owner (step WF5, decision 4870)
- **The double click on a chart read is the spotlight's** where Admin Control's row `spot` is on for its surface (`PORTAL.spotbox.takes`); where it is off it dives in (`PORTAL.dive.watch` asks the same); Dive in stays on the title row and the show's bar.

## A page presented on a phone (observation 368 (b))
- **As it reads there, never a small picture**: at 640 and narrower a presented page or dashboard stands at the screen's width, scrolling, its own title at its top (`readFrame`, `data-pz-read`); a canvas slide keeps its frame; a wider screen unchanged.

## The show's list of slides (step FX4, decisions 5421 and 5422)
- **A section's name (`.pz-dsec`) at its own height**: the list's rows are `max-content`, a long list scrolls; its foot at the panel's bottom.
- **A presentation presented by itself lists the slides that play** (`soloL`, never the flow's switches): a choice stays inside that presentation, a switch is for this show only; the flow (`secList`) is the list of a page alone, of the section and of the window Present.

## A ground's gradient (step TH-D, observation 471)
- **Drawn wherever a ground's picture is**: the frame's `plan.pic.g` (`.pz-plgrad`, `PORTAL.canvas.groundCss`), a slide's own and a cover's or closing's by the canvas's `groundPic`; never a drawing of the show's own.

## A theme's cover and closing drawn outside the show (step TH-G, observation 474)
- **One drawing, `specialBox(which)`**, for the show (`drawSpecial`) and for a theme's Preview (`S.present.sheet`), which starts no show; the theme's own transition (`trEnd`) and its file's animations play in the page's frame (`moveLay`, `arrive(node, by)`); the show's `preview` is deleted.

## The show's small cards, one gallery of transitions (step EN3, observation 459; decisions 5665, 5667)
- **Every card of the show by `pzCard`** (`present/show.js`; "Make cards one"): Options, Transitions, Time, A lens, Dive in over their own button, one at a time; their keys go on to the show, Escape shuts the card and the show stays, a press elsewhere shuts it (Time's month stays set).
- **One gallery, `PORTAL.shell.present.look.gallery`** ("Make it one"), editing and presenting: the same pictures at one size, whole names, never cut, the first line "As the presentation has it"; never a second one.

## One list of the pages to present (step EN10, observation 459, row 15: "Make it one")
- **`pageList(ol, o)` (`templates/present/deck.js`) makes every row**: the window Present, the Download window, the list while presenting; the sections named over their first slides in each; the pencil (`pencil()`) in the window Present and the show, names by `PORTAL.inplace`; the order by `PORTAL.reorder`; never a second maker of a row (the guard, rule b).

## The window Present with no section, and a slide named in the show (step FX11, decision 5696)
- **Every page starts on in the window Present** (a hidden slide off), until the reader chooses (`allStart`); the list's pencil renames a slide of one's own itself (`PORTAL.shell.slides.rename`).

## The show of a dashboard (step FX14, decision 5769)
- **Its title once** (`data-pz-titled`: the slide's; on a phone the page's own), no "+ Tab", no strip for Main alone; named tabs and filters stay.

## The presenter window and full screen, a guided story, a wall screen (step FX15, decisions 5775 to 5777)
- **Full screen left for the presenter window keeps the show** (`presAt`), any other leaving ends it; "Only the slides with a caption" holds in a presentation by itself; a wall screen's reload asks the window Present's own `flowStart`, never a second list.
- **A dashboard's tabs in the show (step FX20)**: pressed and walked to, never changed: no + Tab, pencil, ×, menu, field, key or drag (`tabHeld`).

## Is it presented? (step FX22, decisions 5810, 5811)
- **One question, `PORTAL.presenting()`** (`templates/presenting.js`, in the app and in a downloaded file): the app's show and a file's own mark the page each their way; no other script reads a mark (`tests/test_presenting.py`).
- **What goes out of sight in the show is hidden by the style (`:host([data-present])`), never left undrawn**: a page is not drawn again as the show begins or ends; what a hand does asks as it is pressed.
- **A dashboard presented**: its filters stay, no + and no ×; its looks' names on the show's bar alone; its tiles' head icons come with the pointer (step HD1 of the ten), no tile is dragged; its blocks play as the show begins; the pencil opens its editing screen, the show stepping aside.

## The show's bar (step FX24, observation 491, decisions 5848 to 5852)
- **The slide alone; a click, a tap or a move of the mouse brings the bar and the two keys at the top left, five seconds later they fade to nothing** and take no press; no key, no change of slide, no Play, no presenter window and no Escape brings them; Tab does, with its focus.
- **One rule, `wake()` in `PORTAL.showBar`** (`templates/presenting.js`), for the app's show, a wall screen and a downloaded file's; a card opened from the bar is told by its button's `aria-expanded` or through `held`; never a second timer or listener for the bar.
- **The pointer goes with it** (`data-still`), not while the pen or the laser is in use (`hand`); a move under 8 pixels on the screen is nobody's.
## A white slide is presented on white (step FX27, decision 5890)
- **One ground while edited, read, presented and in the files**: `groundOf` answers white for a slide of one's own on a white main page (`paper`), never the app's own ground; the reader's dark face stays the show's in the dark.

## The presenter's window (step PW1, observation 495, decisions 5905 to 5909)
- **This slide there is a twin of what stands in the room** (`templates/present/pview.js`: `twins`), never a second drawing; the next and the small ones are the app's one small drawing (`pwSmall`), made as they come into view.
- **It acts through `step`, `go` and `clock` alone** and never brings the room's bar; one clock for it and the notes (N), which leave the room's window as it opens; the notes' five sizes are kept in `portal.show`.
- **Blank the screen (`pwBlank`)** goes with any move, a step too, and with the window; no key for it; **a number, then Enter (`numKey`)** goes to that slide of the count, in both windows.

## A logo keeps its own colours (step FX28, observation 521, decisions 5900 to 5904)
- **A logo, and a picture, is never recoloured by the app**: the band, a file's band, a theme's screens, a slide, the show, a presentation file, the PDF; no filter and no white copy, whatever the ground.
- **Hard to see on its ground: said in one calm line with two ways out**, in a theme's Basics and on the band (`hardRow`), by the one rule `PORTAL.colour.hard(src, grounds)`; a new place where a logo or its ground is given asks it.

## One count (step PS1)
- **`PORTAL.shell.decks.count` alone numbers a presentation's slides** (strips, reading, the show, the presenter view, the files): no number for a cover, a closing or a hidden slide, no gap; the theme's Start at and On the cover (`onc`). What waits (`ap`) waits only for the show's stepper (`wait`); the cover and the closing have notes (`noteKey`); a hidden slide starts out of a file. A hidden slide is in no file until it is switched on in the Download window, which says so; a number that is no slide is said briefly (`brief`), and Escape clears a typed number before it ends the show.
## The room sees the slide as it is (step FX30, decisions 5955, 5960, 5962, 5963)
- **The show fits the one page that shows (`S.reframe`)**; a page's host is out of sight until its page is shown.
- **On the app's dark face the renderer is told `night`**: steps on the face's raised ground, small titles in the brand; the pen's lines stand in the presenter's window; `rest()` sends the bar away as the screen is blanked.
- **Whatever the show says goes with it (decision 5967)**: `pzSay` alone, never `S.say`, in `present/`; Ctrl+A marks nothing in a downloaded file either (decision 5969).

## Handed on: page after page, print, PDF, pictures, slides (step HD1 of the ten, decisions 6000 to 6010)
- **One rule cuts a dashboard into pages, `PORTAL.dashfit.tour`** (between rows of tiles, never through one): the show, a file's Present, the slides made from it, its presentation file, its print; never a second cut.
- **In the show each page has its own name (`page-x~2`, `present/paging.js`)**: whatever reads what is kept asks `plainOf(id)`; a tile stands calm, its head icons come with the pointer on it, the keys or a tap and go with the bar; the tabs and the filters stay; on a phone a page is a tab.
- **Paper is `present/paper.js` alone**: `S.reportHtml`, `S.savePdf`, Ctrl+P (not a data source's), handouts and notes pages, `S.savePictures`; always light, no tool (`GONE`), by the browser's own print window, no library.
- **One measure for every cut (step S17-Fc, decisions 6035 to 6039)**: a dashboard is measured bare, at 1200, on every window (`pgCut`; a file: `PORTAL.dashfit.PAGE`), and tiles made smaller to fit are laid as much wider (`cut`), no word of a presented page under 9 pixels (`least`: a small window has a page more, cut again when its size changes); the marks of a drawing for paper leave the host at its end; a narrow window's rule that changes a tile stands under `:host(:not([data-pz-dash]))`; a long chart's other parts follow on sheets of their own (`parts9`, `pack`), ten at most, then it says how many are not printed; a slide printed from the show has the show's number; what the Download window says goes with the kind.
- **A tile as a picture is one function, `PORTAL.shell.tilePicture`**; a dashboard as slides is `PORTAL.shell.slides.fromDash` with the engine's `hand.slides`.
- **What the app said goes as the show begins; a cover's day is `PORTAL.shell.lang.day()`** (step S17-Fb), in the reader's language in every file; never a date written by a place of its own.
- **A title wears one look wherever the slide shows (step TX1, F185; decision 6095)**: a title or subtitle that was given a look is drawn in the show by the canvas's renderer (`headLook`, `present/pages.js`), never by a rule of the frame's own; one given nothing by the frame as before; the dark face is `darkFace()` alone.

## The show does what one expects (step SW1, decisions 6100 to 6104)
- **The slides' list and Home never stand on the slide's words**: `PORTAL.clearSpot` (`templates/presenting.js`) alone says where, `present/corner.js` reads the slide; no free place: small, gone after a moment (`brief` of `PORTAL.showBar`), back as the pointer nears, by a press and by Tab; their place is kept from slide to slide while it is free.
- **What was drawn stays until it is cleared or the show ends** (`ink` the sheet, `pen` whether the pen is in hand), kept as shares of the slide, never of the window.
- **Back lands on the last step** (`land()` of the one stepper, `landAt`), on a slide, a dashboard's pages and a file's; any other way to a slide begins it as ever.
- **A finger across is Next and Back**: `PORTAL.swipe` alone, in the show, the presenter's window and a file; a thing that is dragged says so by its `touch-action`.

## The way back, an empty presentation, a name in the show (step SW2, decisions 6137 to 6139)
- **Gone back to over a step that laid a view, a step shows the charts as it was left** (a presenter's press with it), else what the steps that lead to it lay: the one `viewWalk`, told the way by the stepper (`way()`, `landing()`), on a slide and a dashboard; never a second memory of views (`tools/check-stepback.mjs`).
- **A presentation without a slide says there is nothing to present or download yet**; Download never offers another presentation's slides under its name.
- **Where a slide's name stands in the show it is said to be a name** (`namedAt`, `S.lang.named`), its hover too.
