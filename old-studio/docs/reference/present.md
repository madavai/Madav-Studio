# Presenting and the show: reference

Word for word from the instruction file as it stood before step RS1 of `docs/plan-restructure.md`, then kept up to date by each step. The rules in short, with the paths they apply to: `.claude/rules/present.md`.

## Rules (continued)

  Piece 5, transitions and grounds (the blocks "the show" and "Transitions" in `present/`: `TR`, `TRG`, `DIRS`, `trOf`, `moveSet`,
  `transOpen`, `GROUNDS`, `groundOf`, `lookSet`, `fileGround`, `fileMove`; the keyframes and the block "piece 5" in `shell.css`;
  it replaces "How one slide follows another" and the four grounds below):
  - **Transitions have a window of their own**, opened by the Transitions button of the slide's bar (`#pz-trans`, `.pz-tw`): a
    gallery of small drawings with names in a presentation program's three groups (Subtle, Exciting, Dynamic content; 28 with None and Random),
    **direction** where a transition has one (icon buttons, `#pz-tr-dirs`), **speed** as a slider with the seconds beside it
    (`#pz-tr-speed`, 0.2 to 3 s). **A click sets the slide that shows and plays it**; "Apply to all slides" (`#pz-tr-all`) makes it
    the show's; "As the other slides" gives a slide back. Kept in `portal.show` (`move`, `dir`, `dur`, `each: { page: { m, d, s } }`).
    The options of the show no longer hold transitions.
    (Since step EN3 it is the one small card over its button, and its gallery is the editing screen's too: `docs/reference/ui.md`, "One small card".)
  - **Both slides move, as in a presentation program; a slide stays live, and nothing of a transition stays on it** (the owner chose "both
    slides move" on 5 December; before that only the arriving slide moved). `<html>` carries `data-pz-move`, `data-pz-dir`,
    `--pz-x`, `--pz-y`, `--pz-dur`. **The slide that arrives** takes `pz-in-next` or `pz-in-prev` and, only while its motion
    plays, `pz-run` (`arrive` in `present/`); its keyframes (`pz-*`) use `translate`, `rotate`, `scale`, `opacity`, `clip-path`
    and a mask only (**never `transform`, never a forwards fill**), and one that scales moves the slide back by `--pz-k` (a slide
    is scaled from its top left corner). **The slide that leaves** (`leave`, `leaveEnd`) is the page itself, not a copy: it stays
    shown and fitted by its own transform (`frame` does not touch it), takes `pz-out` and the motion that answers the arriving
    one's (`pz-o-*`), and **is put away when that motion ends** (hidden, the class gone; `data-pz-two` on `<html>` says two slides
    show). Where a transition lays the new slide over the old (Wipe, Split, Shape, Box, Clock, Blinds, Doors, Cover: `UNDER`) the
    old one stays still under it only if the new one covers it whole and the ground is one colour; otherwise it fades out quickly
    ("soft"), and so does a cover under a page. In Uncover the old slide is drawn away from over the new. The cover and the
    closing slide leave and arrive the same way. **Clock and Blinds move one figure (`--pz-a`, `--pz-b`) and their mask stands on
    `pz-run`**: a mask written into keyframes reads the figure once and never moves (that was the fault found on 5 December).
    Going back, a transition with a side comes from the other side. **Random** picks a transition and a direction afresh each
    time. No motion with reduced motion. A new transition is a line of `TR`, a drawing in `TRA`, its keyframes in and out
    (`pz-<name>`, `pz-o-<name>`) and its element in `fileMove`; the walkthrough plays every one in every direction, holds both
    slides half way and measures them at the end (block "Both slides move").
  - **The title moves with its slide** (the owner ticked it on 5 December; before, the title changed at once and only the page's
    content moved). The title and the subtitle stand in a holder as large as the slide (`.pz-head`, inside `.pz-stage`), which
    takes the same class and the same keyframes as the page that arrives (`arrive(parts.head)` in `mark`); a copy of the title
    as the leaving page last showed it (`host._head`, kept by `frame`; `headOf`) leaves with that page (`pz-out`) and is removed
    with it (`leaveEnd`). The holder lies inside the scaled frame, so **a keyframe never writes `vw` or `vh` outright: it writes
    `calc(n*var(--pz-vw,1vw))`**, which the holder sets to the frame's own measure (`headFit`); a page keeps the window's. Under
    a transition that lays the new slide over the old (`UNDER`) the old title fades at once (`pz-soft`): two titles would stand
    in one place. **What does not move: the slide's ground, the logo, the page number (the legal line went with the slide template in plan step D2), and the corner
    tools** (the list of slides and Home are controls; they stay where the hand expects them).
  - **Fourteen grounds as swatches and a colour of the reader's own** (`#pz-o-ground`, `#pz-o-own`): the theme's ("The theme's", the slides' own), seven plain
    tints, four soft gradients, two dark ones (Deep, made from the brand's deep shade, `brandGround`, and Night; a show kept with the old name Forest reads it as Deep). **One fixed rule: a ground darker than a fifth of white is dark**; on it the slide's
    words turn white and the tiles take the dark look (the theme is set for the presentation only and given back when it ends,
    never saved); on a light ground the look is the light one, whatever theme the reader has.
  - **The presentation file carries both**: a content slide has the ground as its own background (plain or gradient) and its
    transition, direction and duration as the presentation format's own (`p:transition`, the 2010 and 2013 ones inside `mc:AlternateContent`
    with a fade for older programs). Glide and Rise have no twin in a presentation program: they go as Fade and Pan upwards. The cover and
    the closing slide keep their own (one a theme designs comes in with its own transition). No sound, no time per slide. After
    changing it, open a deck (LibreOffice renders it).
  - **On a dark ground everything a slide shows stays readable in the presentation file, by rules that name no company, colour or
    shape** (the owner, 5 December: the portal is a universal tool; any company's logo must work). On a content slide the title
    and the page number are written white, and what the theme's Main draws there by the canvas's rule (`PORTAL.deckfile.objects`: a word
    below 4.5 to 1 white; a logo and a picture keep their own colours since step FX28). The closing slide, when it has no
    picture of its own, takes the ground: the house's or a designed one is drawn again on it; a file of the theme's own (`up`, its
    `dark` and `plain` read by `one` in `brand.js`) hides its layout's and master's shapes there (`showMasterSp="0"`) and carries
    their copies dressed by `dress` in `present/`: **a colour whose contrast with the ground is below 4.5 to 1 becomes white**; a
    picture stays the file's own (step FX28; before, a dark one was written again in white). A slide with its own picture
    behind it (a cover's photograph) keeps it, and the cover keeps its own ground. On a light ground everything stays as the theme
    has it. On screen, in a presentation file, the closing slide takes the dark ground the same way (`.pz-special.closing.plain` in
    `shell.css`). **LibreOffice keeps a grouped shape of the master visible on a slide that hides them**; a presentation program hides them. A
    new rule of this kind is written the same way: judged from what is plugged in, never from one company's. (The slide template's
    own marks, its legal line and logo, went with it in plan step D2.)
- **The slide's control bar shows only the count** ("3 / 17"), in a place of fixed width, so the bar keeps one size from slide to slide
  (the owner removed the page's name from it; the name is in the list of slides).
- **The show's corner tools and its one list of pages** (said first of the Organization pages, which always opened as slides and left with step CL8).
  The slide's control bar also holds Edit and the theme switch (the top bar's own
  buttons, moved while presenting; **the owner took Download out of the slide's bar**).
  **The slide list (the three lines) and a Home button stand in the slide's top left corner**, above the title and in line with it
  (`.pz-nav`; the owner moved the list there from the bar at the bottom); Home leaves the presentation for the front page (not in a
  downloaded file, which has none). **Escape always leaves the presentation**, also in full screen. A one-page HTML file stays
  a normal page. **The list of slides (the three lines) is where the flow is arranged:** a tick box per page (in or out of the flow), drag
  or arrows to change the order, Reset order; every change is kept at once, in the browser and in the artifact's database (`pages/flow`), so the next visit opens the same flow.
  **There is one list of pages, the same everywhere** (the owner: "the sidebar should always show all available pages... options should be
  the same everywhere, be it inside a page sidebar or before the presentation pop-up"): the list of slides and the Present window show every
  page of the portal with the same ticks and order (`secList` in `present/`; the old separate `pages/deck` is no longer used); **a
  presentation of one's own stands there as one heading with its slides under it** (round step R2: `units`; its
  own order, ticked and moved as one, never its slides loose; the Download window too). The arrows skip a page that
  is ticked out.
- **A link on a slide leads out of the presentation and back** (the owner, on a tile clicked while presenting:
  "it appears very, very small... there are double logos"; and "when the user clicks on any link and it takes them to the next page, I want
  a back option on the top... back to the previous screen where the presentation was"). A page that is no slide of the running presentation
  is never squeezed into the slide's frame: the presentation steps aside, the page opens as it is (full screen stays), and **the bar's own
  Back button is filled green** (`#nav-back.ret`; the owner chose it over a separate "Back to the presentation" button) and returns to the
  slide it came from in the same presentation (a deck or one page; `offerBack` and `resume` in `present/`). On a page
  reached this way the "All sections" line is put away, its space too (`data-came` on the views). Both end when a presentation starts or
  the front page opens. **This holds for every link on every slide** (the owner: "functionality and
  features have to be consistent across the portal. These are standard guidelines"): a link to a page that has a normal page (a dashboard)
  opens that page, also when the page is ticked into the flow (only the arrows and the list of slides lead
  into it as a slide: `byStep`). (The green Back button in a slide's top left corner, `#pz-back`, for a link to a page that was always a slide,
  left with the built-in pages in step CL8: a slide of one's own uses the bar's Back.) A new link on a page needs nothing: the presentation handles it.
- **The portal is also a presentation.** The owner presents from this page. Every view must work as a
  slide: readable at a glance on one screen, and built so it can be shown in presentation mode (moving
  from view to view with smooth transitions) and exported to a presentation file in the company's design theme, one
  view or several chosen views in one file. Views use the standard small header and no banner of their own:
  the slide frame adds the title. Presentation mode and the multi-view presentation export are built (`present/`). Design new views with this in mind.
- **How one slide follows another is a choice of the show** (the owner: "an optional capability for transition from one slide to
  another slide, like a presentation program"; `MOVES`, `show.move` in `present/`, `data-pz-move` on `<html>`, the keyframes in `shell.css`):
  now the Transitions window of piece 5 (see "Piece 5" above), which replaces the two rows of words that stood in the options.
  **A transition never sets `transform`** (the owner sent a slide left unfitted, its tiles over its title, after Flip: "fix it"):
  a slide is fitted to the screen by its own `transform`, so the keyframes use `translate`, `rotate`, `scale` and `opacity` only.
  The walkthrough checks that the slide stands where it stood after every one.
  **Both slides move** (the owner's choice of 5 December): see piece 5 above.
- **Notes for the speaker and a presenter window** (the owner chose "speaker notes and presenter view"; `toggleNotes`,
  `openPresenter`, `paintExtras` in `present/`; `PORTAL.shell.notes`). The slide's bar has a Notes button (also the N key): a
  panel over the slide's lower right corner with one text per page, the time since the start and the name of the next slide. Notes
  are kept in the browser (`portal.notes`) and carried by a downloaded file (`notes` in `fp-data`), where they can be read, not
  changed. "Presenter view" opens the presenter's own window (step PW1, the last section of this page): **the one place where the portal opens a
  window of its own**, asked for by the owner; where the browser refuses it (the Claude artifact), the message says so and the notes stay
  in the panel. It closes when the presentation ends.
- **Drawing on a slide** (the owner chose "annotate while presenting"; `toggleInk` in `present/`). The Draw button of the slide's
  bar (also the D key) lays a sheet over the slide with a small bar of its own: pen, highlighter, a laser point that follows the
  pointer and leaves no line, four colours (the first the brand's own, `brandPen`), take the last line back, clear the slide. A drawing belongs to its slide while the
  presentation runs (it is there again on coming back) and is gone when the presentation ends; nothing is written to a page. While
  drawing, the arrows of the keyboard and the bar still move the slides; a click on the slide draws instead of following a link.
- **The show: build steps, auto-play, a story and the slide's ground** (the owner ticked "build steps on a slide", "auto-play for
  a wall screen", "guided story" and "slide themes"; the block "the show" in `present/`; kept in the browser, `portal.show`). The
  slide's bar has **Play** (`#pz-play`, also P) and **the options of the show** (`#pz-opts`: one small window over the bar, so the
  bar keeps its size). **Build steps** (also B): a slide's tiles appear one at a time, Next shows the next tile and the next slide
  once all are there, Previous takes one back; the dots over the bar count them. **What a tile is, is read from the page as it is
  drawn** (`tilesOf`: a box with a border and rounded corners that is not the whole page; more than eight appear a row at a time),
  so a new page has steps without any work: do not mark tiles in a view. **Auto-play**: the slides move on every 10, 20, 30 or 60
  seconds (a ring round Play shows the time), start again after the last, and wait while a list, the options, drawing or editing is
  open; the screen is kept awake where the browser can. **A wall screen at the web address loads the page afresh once an hour**, at
  the end of a round, and goes on presenting and playing (`portal.wall` in the session), so it shows the newest data; full screen is
  the browser's own (a kiosk keeps it). **The story** (`PORTAL.shell.story`, `portal.story`, carried by a file as `story` in
  `fp-data`): a caption per slide that everyone sees under it (the notes stay the speaker's own; also C), written in the options;
  "Only the slides with a caption" plays those alone, as a guided story. **Ground**: the fourteen swatches and the reader's own
  colour of piece 5 (see "Piece 5" above); the cover and the closing slide keep their own.
## A dashboard's steps presented (plan step U6)
- **The owner (14 December 2026, observation 94: "I like bringing the steps concept into the dashboard. That way, a user can build a dashboard like a storyline", chosen "Each step lights its tiles"; observations 88 and 90)**: presented, a dashboard with a strip of steps walks them as a slide does: the KPI engine lends its host the slide's step
  protocol (`host._cvSteps`: `n`, `walk`, `reset`, `plays`…), so the dashboard comes in with no step chosen, the right arrow, Space and
  Next walk its steps before the next slide, the left arrow back, and build steps give way to them. It has no flow that plays by itself.
- **The owner (14 December 2026, observation 91: told the differences, the owner ticked every one to become one: "… the same top-bar tools on both"; the top bar: "kept: the pencil, Present, Download, Saved views (with their count), Needs attention, Upload … the same on a dashboard and a slide")** (plan step U9): **Present asks the one table of Present and Download**, `PORTAL.barplan.offers({ kind, has }).present`:
  "page" (a dashboard or a page alone, as a slide, its steps one by one), "deck" (the presentation a slide stands in, from that slide; a
  slide always stands in one, a lone slide in its own) or "choose" (the window that chooses pages, on the home and a section).
- **A hidden slide is skipped when presented (plan step U15d; the owner, 14 December 2026, observation 133: "Show this icon with an eye icon even on the previous screen. That way, the user can hide and unhide tiles without going to change mode. Also, bring this icon even on the home page, where, by clicking on that, the user should be able to hide and unhide the presentation or dashboard tiles on the home page... Also, once you go inside the slides or presentation window, the same button where the user can quickly hide and unhide tiles on the screen"; chosen: "One icon, one list", "Its own step after U15c")**: Present on a presentation (the bar's Present and `S.present.deck`) asks `PORTAL.shell.decks.shows(keys)`, the one rule `PORTAL.cards.shown`: a slide hidden by its eye is left out of the show, every other in its order; started from a hidden slide it starts at the next one shown (else the closing). The count reads the slides shown. The slide keeps its number on the sorter.

- **What plays where (plan step L1; decisions 1519 to 1522, 1525, 1526)**. The owner's brainstorm (observation 97), said honestly: "a presentation file takes the nearest twin or the finished state; a downloaded HTML file and presenting play everything." **Presenting, Preview and the slide as it reads** play every thing that follows a driver and answer the controllers and the pointer: the slide's holder keeps one `PORTAL.canvas.mover` beside its stepper (`views/lib/slide.js`), which lays the motion engine's answer on the drawing each time it is drawn. A press on a controller is the controller's: the presentation does not move on; the arrows still do. Time starts when the slide is seen; leaving the slide, presenting it anew or writing it to a file lets everything go, so the slide comes in anew (the controllers where they are kept). **A downloaded HTML file plays everything**: the rules (`shell-motion`) and the mover stand outside the app's marks, as steps do; a controller that reads a chart's months works where that chart is live (a file that does not hold the chart's page says so on the chart, as before, and that controller has nothing to step through). **Reduced motion**: what time and the pointer drive stands in its finished state at once, nothing glides and nothing moves by itself; the controllers still work. **The finished state** is every driver at its end (a controller at its last value). **A presentation file, a file of information only and the PDF report** hold the finished state by the engine's own twin (`PORTAL.motion.twin`: every follower as plain values, every controller as plain shapes and words with its name and value); the presentation file's download says so once a slide: "On <slide>, what moves stands in its finished state." A slide per step holds it on each. A dashboard is not offered motion yet; the rules name no screen.
- **What plays where, recipes (plan step L2; decisions 1533, 1537 to 1540, 1543)**. Read, presented, Preview and a downloaded HTML
  file play every recipe (`PORTAL.canvas.mover` lays `PORTAL.recipes.state` on the drawing): the pointer over a thing (on touch a
  finger held on it), a click (what its S14c click does still acts; the presentation does not move on), the slide coming in, the
  pointer across, a controller's value, a drag (the thing goes along and stays for the visit), after another recipe ends. A thing a
  click or a recipe waits on takes the pointer. With reduced motion what time drives stands finished at once, a press, a drag, the
  pointer and a value act at once, nothing glides. Leaving the slide lets everything go: it comes in anew.

## A page's title in a presentation file (plan step NF2)
- **The owner (15 December 2026, observation 150, relayed by the restructuring coordinator; fault 16)**: "This page as a presentation
  file" fails on every dashboard made from a file: present export `exportPage` reads `PAGES[id].title`, which only built-in pages had.
  The step's row: "works on a dashboard made from a file (its own title, not `PAGES[id]`)".
- **The rule**: the presentation part asks a page's title of one rule, `titleOf(id)` (`templates/present/deck.js`): the deck's own page
  (`PAGES`, whose title is the bar's) or else `PORTAL.shell.title(id)`, the bar's rule (the page's label over its trail), which every
  page shares. `exportPage`, the file's slides, its notes of what stands finished and the slide's
  title in presenting mode ask it; never `PAGES[id].title` alone. Checked by the walkthrough block "Downloads that break".

## A presentation's own sections when presented (plan step NF4)
- **The brief**: "Presenting: sections do not interrupt the show; the presenter's overview (if there is one) may group by section."
- **The rule (decision 1603)**: the show plays the slides in their order, sections or not; the list of slides (the three lines, the
  same in a downloaded HTML file of the whole portal) names each section over its first slide, inside its presentation's group
  (`.pz-dsec`, `PORTAL.shell.decks.sec`). The presenter window is unchanged.
- **What plays where, looks (plan step L3; decisions 1639 and 1640)**. Read, presented, Preview and a downloaded HTML file move between
  a slide's looks: the slide's view hands its looks to the mover (`MV.worn(list, { palette, looks })`), the stepper tells the view when
  the step chosen changes (`change`) and the view asks `PORTAL.looks.stepLook` and goes there (a slide whose steps name no look is left
  where it stands); a recipe "Goes to look" that has begun and a controller of the looks (a chip, a play bar's value, an arrow: a glide;
  dragged: a scrub by hand, landing on the nearest look) go by the one rule `PORTAL.looks.goes`. A move takes the looks' own time (0.8 s
  unless said) with their easing (Soft unless said); a recipe's own time and easing win for its move. With reduced motion the slide jumps
  to each look, with no glide. A presentation file holds a slide a look; a file of information only and the PDF report show the first
  look and say so (`PORTAL.looks.twin`).
- **What plays where, living blocks (plan step L4; decision 1652)**. Read, presented, in Preview and in a downloaded HTML file every
  block plays (`PORTAL.canvas.mover` lays `PORTAL.blocks.marks` by the frame): as its driver says (placed: time as the slide comes
  in), the flow's dots and the map's breath going on once it has played; before and after is wiped by a drag across it, which is the
  block's own press and never moves the presentation on. Its figures are read anew each time the slide is drawn, under the slide's
  view: a click on a mark of a chart of the same page filters the block beside it, and the slide goes back to its kept view once it
  is left. With reduced motion a block stands in its finished state at once and nothing loops; the wipe and the controllers still
  work. A presentation file, a file of information only and the PDF report hold the finished state; leaving the slide lets it go.
- **What plays where, L5's blocks (plan step L5; decision 1667)**. Presenting, Preview, read and a downloaded HTML file: the wheel lights its stages, the funnel fills, the tree unfolds, the icons, rings and thermometer fill, and they follow the filters. A presentation file: the nearest twin, the finished state (every stage lit, the funnel filled, the tree unfolded, the icons and rings filled), said in the download's words. PDF: the finished state. Reduced motion: the finished state; controllers still work.
- **Spotlight while presenting (plan step Y3; decisions 1820 to 1829)**. The owner (observation 95, idea H, and observation 158,
  chosen "Double click"): "a double click on a tile spotlights it (enlarged to the middle, the rest dimmed); again, or Escape, puts it
  back; a single click still filters." One capability for a dashboard's tile (the outermost `[data-wg]`, in the app and in a
  downloaded file) and a slide's live chart or living block (`.cv-o` of `chart` or `blk`), read, presented, in Preview and in a
  downloaded HTML file; never on an editing screen, a field or a head's button, or a table typed in place (its double click opens its
  panel, kept). The pure rules `PORTAL.spotlight` (`can`, `next`, `target`, `at`; `templates/spotlight.js`) decide where it plays,
  the gesture, the rectangle (the nearest box that clips it, a slide or the room under a file's band, else the screen; FILL 0.86 of
  it in both directions, never above three times, rounded down; its middle to the stage's middle) and the way there (360 ms, eased by
  `PORTAL.motion.ease("soft")`, the dim with it; reduced motion jumps). The one screen part `PORTAL.spotbox`
  (`templates/spotbox.js`) enlarges the thing itself with `translate` and `scale` (so its marks stay live: a click filters and the
  thing, drawn again, stays at the middle), a veil of the house's `--cl-000000-550` in the thing's own layer, a thing with no ground
  of its own on the slide's ground; Escape is eaten only while something is spotlit. Nothing is kept: no value, no step of Undo; a
  presentation file, information only and the PDF report are as without it; leaving the page or slide puts it back at once.
- **What plays where, a block on a dashboard's tile and a block's speed (plan step LD1; decisions 1784 and 1787)**. A block on a dashboard's tile plays from its start as the dashboard opens, as one of its tabs shows it, as the presentation of the dashboard starts and as its editing screen is left, at the speed kept with it; a filter set or a mark clicked draws it again with the new figures and does not start it again; "On a click" plays it from its start when it is clicked, "Again and again" plays it forth and back; a flow's dots and a map's breath keep moving. On the editing screen it stands finished (Play in its card plays it there); with reduced motion it stands finished; a file of information only and the PDF report draw it finished; a downloaded dashboard file shows its finished state as a chart and says so. A block's speed (Slow, Normal, Fast or a time of its own) is the time of its "Plays" follower, so wherever a block plays (a slide read, presented, in Preview, in a downloaded HTML file; a dashboard) it plays at that speed, with nothing more to carry; a presentation file and a PDF hold the finished state as before.
- **A living block that waits for its click, and what its options do where it plays (plan step LO1; decisions 1870, 1871)**. The owner (15 December 2026, observation 163) chose "When it plays" with "the presenter's clicks". A block whose card says Comes in: Waits for a click, A curtain drawn aside, A guess first or A card turned over stands at its start (under its curtain, its question or the back of its card) where the slide is read, presented or shown in Preview. A click on the block, or the presenter's next press (the right arrow, Space, Next: `step` in `present/mode.js` asks `blockWaits` in `present/shapes.js`, which asks the slide's own mover, `enter`), brings it in and it plays from its start at its speed; the press after that walks the slide's steps or moves on, as before. Several waiting blocks come in one a press, in their order on the slide. Notes show from their moments, the stamp once the play is done. With reduced motion, on the editing screen and in every file a block stands in, finished, with its notes and its stamp. A tile's block that plays as it comes into view is the dashboard's (see the KPI engine's rule).

## A step's note and a dashboard's flow while presenting (plan step ST4)
- **The owner (observation 174)**: "S6 a step's own pace and a note for the presenter".
- **The note of the step in hand** stands under the slide's own notes in the notes panel (`#pz-n-step`) and in the presenter window, "name: note", refreshed with the panel; nothing when the step has none. It is read from the drawing (`stepper.note()`, a dashboard's stepper's `note()`); the user's words, `translate="no"`.
- **A dashboard's flow**: read (never on the editing screen), a dashboard whose strip says Play by itself walks its steps from none after 0.7 seconds, each for its own seconds or the strip's or as long as its tiles take to come in, then shows everything; its strip carries Play the flow (stop and play again); a chip or an arrow pressed stops it. Presented, the show's own hooks (`plays`, `play`, `stop`, `playing`) start it as a slide's.
- **Filter live while presenting (plan step OL-3c; decisions 2905 and 2907)**. The owner (16 December 2026, observation 288, use 7): "Filter live while presenting (page filters on a slide answer on the spot)". Presented, a slide that offers page filters is shown clean, as it is kept, with a small line at its lower right that says what is filtered (`.sf-on`). The show's bar carries a Filter button (`#pz-filt`) only on such a slide; it, or the L key (F is Full screen), opens the slide's own filter bar over the top of the window (`#pz-filtbar`, drawn by the slide itself in a root that wears the pages' stylesheet: `host._cvFilt()` of `templates/views/lib/slide.js`); a value ticked narrows every chart on the slide on the spot; Done or Escape shuts it and the presentation goes on (the keys typed in its search never reach the show). What is chosen is the visit's: the slide left and shown again is as it is kept. A presentation file holds the charts as the slide keeps them and says so when it is written ("On …, the charts are as filtered: …"); a downloaded presentation carries the figures its charts read (step SF1's second part), so its filters stand and work there as in the app; a chart whose figures are not in the file has nothing to filter: no button, no bar, no line.

## Play this slide and the looks' row (step AF-F; Read it to me out of the code by step FX21)
- **The owner (18 December 2026, observation 326, the audit's F4)**: "Build all three for slides". Presented, a slide of one's own has, on the show's bar after the filter, **Play this slide** (`#pz-slplay`): a slide with steps plays them by the one stepper (`play`); one without walks its things in reading order by the canvas's one thing-by-thing player (`PORTAL.canvas.thingPlay`, the dashboard's too), the thing whose turn it is lit and the rest at the canvas's `STEP_DIM`, four seconds each. Under the slide the row of its looks' names (`#pz-looks`, `.pz-lookb`), the look it stands in lit; a click is the slide's mover's `look({ click })`. The slide lends `_cvPlay`, `_cvPlayEnd`, `_cvLooks`; each asks the core rows `steps`, `look` on slides and follows `portal:core`; Escape stops the play; another slide or the end of the show stops what played. On a phone the show's bar scrolls sideways inside the screen. The walk's block "AF-F".

## A presented dashboard's Play and the looks' row (step LB-D)
- **AF-F's open point (decision 3100) and the owner's F4 choice (observation 326, "the same on both")**: presented, a dashboard's show bar has Play this dashboard and the row of its looks' names. The dashboard lends its own (`widgets/kpi.js`: `_cvPlay` from `playCan`, `playGo`, `playStop`; `_cvPlayEnd`; `_cvLooks` from `lookNow` and `lookGo`), as a slide lends its (`views/lib/slide.js`); `_cvDash` tells the show to ask the core engine's table for dashboards (`slCore(row, host)`) and to say "Play this dashboard"; the dashboard's `playMark` tells the show (`_cvPlayTold`). Its own Play and row stay hidden while presented, as before. Within the app's marks (`/*app<*/`).

## A dashboard presented fills the screen like a slide (step DP1, observation 348)
- **The owner (18 December 2026, observation 348)**, from a screenshot of a dashboard presented (the dashboard a tiny picture in the middle, two tiles apart below it): "Presentation view is horrible. The content of the dashboard, when in presentation view, should dynamically adjust based on the screen size and screen type, like it is managed in slides. Again, I feel there are two different background engines: one for tiles and one for dashboard. The presentation mode should be a universal, unified engine. The behavior should work in presenting the information, not based on the capability." Chosen: "like a slide, scaled to fit": the dashboard laid out once at its designed width and scaled as one to fill the screen (wide screen, laptop, phone), as a slide is; no shrunken picture in the middle, no tiles left apart. One presenting engine for slides and dashboards.
- **One frame for a slide and a dashboard**: a dashboard whose board is what its page shows presented says so (`_cvBoard`, lent by `widgets/kpi.js` beside `_cvDash`); `frame` (`present/pages.js`) then sends it to the slide's own function, `cvFrame(host, s, left, top, dash)`: its host covers the whole stage and is scaled with it, its title and subtitle stand in the frame's places, the page's number as on a slide, the theme's tile look kept (`plTiles`), and no tile is lifted into a box of the theme (`unlift`). Every page of the portal that is not a dashboard goes the page's way as before (`place`, `fit`); the presentation file lays a page out by that rule too (`dashOff` first; the slide is framed again once the file is written).
- **One layout, scaled as one** (`dashFit`): the dashboard's own content (the view's `#app`) is laid out once at the designed width (1200 pixels, `PORTAL.dashfit.W` since step DP2: the width at which a page's text is the size the owner judged right) and scaled to the width of the box Main leaves (from the subtitle's line where there is no subtitle); it is never laid out again at another width. Its tiles keep their widths on a window of any size (`:host([data-pz-dash])` in `styles/portal.css`), a phone's too. The stage is scaled to the window, so the dashboard is the same picture on a wide screen, a laptop and a phone, larger or smaller.
- **(Since step HD1 of the ten a longer one goes page after page: below, "Handed on".) A long dashboard is never a small picture**: one taller than the box by no more than a third (`PORTAL.dashfit.TALL` since step DP2) is scaled whole to the box's height and stands in the middle; a longer one fills the width and moves inside the box: the wheel, a finger, the Down and Up arrows, and the presenter's Next and Back, which show the next screenful (85 hundredths of what shows) before the show moves on (`dashStep`, asked in `step` after the slide's steps and the build steps; reduced motion jumps). Where it stands is kept when the window changes size.
- **Everything a presented dashboard did still works**: its steps (`_cvSteps`), Play this dashboard and the looks' row (LB-D), the spotlight (Y3), the filters, living blocks and controllers playing (L1 to LD1), the build steps (its tiles found as on a page), the transitions, the theme's ground. Leaving the show gives the page back as the view drew it (`dashOff`).
- **Known limits**: held upright, a phone shows the stage as it shows any slide (a wide strip in the middle), so the dashboard is small there; a part inside a tile that follows the window's width by a rule of the stylesheet still follows the window; the presentation file and the small drawings of the list of slides lay a dashboard out by the page's rule.

## One presenting rule for a dashboard, app and file (step DP2; decisions 3790 to 3794)
- **The owner (observation 348)**: "The presentation mode should be a universal, unified engine." DP1 laid a presented dashboard on the slide's stage; DF1 could not carry `present/` into a downloaded file (observations 349 and 350: "playing slice only"), so the file presented by a stage of the viewer's own made to DP1's picture: two fitting rules for a dashboard.
- **The rule is a part of its own** (`templates/dashfit.js`, `PORTAL.dashfit`), naming no shell, route, page or slide, only an element and a box in pixels: `W` (1200), `TALL` (a third), `plan(h, box, o)` (pure: the scale, the place, long or whole), `lay(el, box, o)` (the element laid out once at `W` and scaled as one into the box; up to a third too tall scaled whole, longer it moves inside the box; `o.whole` always whole; `o.measure` called once it stands at `W`), `off(el)` (the element given back as it stood), `step(el, by, calm)` (a long one moves by 85 hundredths of what shows: whether it moved).
- **The app's present asks it**: `dashFit`, `dashOff` and `dashStep` (`present/pages.js`) keep their names and callers and hand the host's `#app` and Main's box to the part (the host marked `data-pz-dash`, `pz-measure` told in `o.measure`); nothing on screen changes. The app loads it as `shell-dashfit` (data-part).
- **The file carries it**: `dashfit.js` is a part of the playing slice (`engine/build/slice.py` `PARTS`, `viewer-src`), and the file's Present and story lay the stage's page by `PORTAL.dashfit.lay` into the stage's room (a story's slide `whole`); Next and Back walk the steps first, then a long one's next screenful by `PORTAL.dashfit.step`, as the app's show does. The viewer's own fitting (its width, scale, spacer and the room's own scrolling) is deleted.
- **Never a second fitting rule for a presented dashboard**: a new place that presents a dashboard asks `PORTAL.dashfit`.
- **FR-B's month handle does not come with it** (decision 3794): the handle (`present/time.js`) is the show's: it asks the page that shows (`_cvTime`), the core engine's table and the show's own bar, keys and state, none of which is in a file; carrying it would mean a second handle in the viewer. A file keeps its own month filter; the handle in a file is a step of its own if the owner wants it.

## One handle of time and the presenter's remote (group FR-B: plan rows F3 and LO2's remote; decisions 3662 to 3669)
- **The plan rows, word for word**: F3 "One handle of time: one month handle for a whole deck or dashboard (Y4 is its seed)"; LO2's "the Presenter's remote (pause, replay, step by month, jump)", its open question "the remote's keys". Observation 274: built once for slides and dashboards; observation 333: a switch off removes the controls, never what was made.
- **The handle** (`templates/present/time.js`, the core engine's row `mh`): while presenting, the bar's Time button (`#pz-time`, a clock; and T) opens the bar `#pz-timebar`: Play (about a second a month, observation 158), a month back and forward, the handle along the months (`#tm-range`), the month's name, a list to jump to a month (`#tm-jump`), "Up to" (the months from the first to the one chosen: the bars grow, a ranking races) or "Only" (that month alone), and "All months". The handle is **one for the whole deck or dashboard**: it is kept by its month (`TM.m`) across slides and placed on each page's months by `PORTAL.timePlay.place`. The page that shows lends `_cvTime()` -> { months(), put(list | null) }: a slide puts the months on its views (`lenses`, every chart, block and figure of a page drawn under them, `views/lib/slide.js`), a dashboard on its one filter state (`PORTAL.kpiHost.timeLend`). What was filtered before is kept once and given back when the handle lets go and when the show ends (`tmEnd`). The visit's: nothing kept.
- **The remote** (the core engine's row `remote`): K pauses everything that moves and K again goes on (the handle's play, every chart that plays through time, the page's motion held where it stands by the one mover's `hold`: `_cvHold`), R replays (the page's motion from its start, `_cvReplay`; the charts that played; the handle from its first month when it was moved), the comma and the full stop a month back and forward, J the list of months, T the bar; the same as the bar's Pause and Replay. Decided (decision 3664): these six keys, none the show used before (`PORTAL.timePlay.keyOf`); Escape in the bar shuts the bar, the next Escape leaves the show.
- **Each row asks its surface**: on a slide `slides`, on a presented dashboard `dashboards` (`slCore`); the Time button shows only where one of the two is on and the page has two months or more (the handle) or anything at all (the remote).
- **Known limits**: the presenter window and a downloaded file do not hold the handle (DF1 decides what a file plays).
- **Things that travel (plan step F1, group FR-D; the owner's observation 163)**: the show's transition "Travel" (`TR`, Dynamic content, 0.8 s): the slide that arrives fades in while what is the same thing on both slides travels from where it stood to where it stands (`PORTAL.travel`: `seen` on the slide that leaves before it is put away, `fly` on the next frame); in a presentation file the format's morph, the things named alike (`PORTAL.travel.named`); the gallery offers it where the core row `travel` allows and keeps one already chosen. The full text: `docs/reference/canvas.md`, "The camera, scenes, things that travel".

## One endless canvas (plan step AL7)
- **One endless canvas (plan step AL7; the owner's observation 176: "It should leave the slide", "A7 one endless canvas (the deck as a map of places the show flies between)")**: every slide of the show is a place on one plane. The pure rule is `PORTAL.camera.map(slides, secs, size)` (`templates/camera.js`: each slide's box in inches, a run of slides of one of NF4's sections a district under its name, the districts side by side and wrapped, the whole's box), with the camera over the plane (`over`: the plane's transform that fits a box into the stage; `fly`: the flight between two, the zoom lifted in the middle by how far apart they are; `flyMs`); `tools/check-frd.mjs` checks them.
- **The stage** (`templates/present/map.js`): one plane over the show (`#pz-map`, `.pz-map-plane`), every slide drawn small as the slide itself at its place (the app's one small drawing: `S.slides.mini`, `pageMini`), built once for the slides that play. The live slide stands under it, fitted as it always was by `frame`; nothing of the fit changed. With the map on, `go` tells the plane first (`mpLeave`: it stands where the slide that leaves stood), `mark` tells it the slide shows (`mpArrive`: the flight to its place, then the plane is taken away over the live slide), and `moveSet` gives that change the transition None (`mpBusy`): the flight is the motion.
- **Up to the whole**: the bar's button `#pz-mapb` and M (free of the remote's K, R, comma, full stop, J, T); there a click on a place flies into it, Left and Right move the lit place (said in `#pz-map-say`: its number, its name, its section), Enter, Space or the bar's Next flies in, Escape flies back into the slide that shows. A show that starts on its first slide with the map on starts on the whole. The cover and the closing slide are no places. Reduced motion: no flight, the plane shown and taken away at once.
- **Kept as one value**: `map: 1` on a presentation's own look (`dkLook`, `PORTAL.shell.decks.setLook`), else on the show (`portal.show`, `map`); the option is the show's "One endless canvas" (`#pz-o-map`).
- **The core engine's row `places`** (`deck:places`, `dash:places`): the option, the button and the key ask it for the surface that shows (a presented dashboard: `dashboards`); a presented dashboard is a place like any other. Off removes those three; a show whose map was switched on keeps flying (observation 333).
- **The file** (plan step AL7b): built; see `docs/reference/deckfile.md`, "One endless canvas in the file". **Not built**: handing the plane's transform to every live slide (forty live slides are too heavy): the small drawings fly, and a chart on one is its form's drawing until the live slide stands. A map arranged by hand.


## The show on a phone (step PHN5, 19 December 2026; the owner's observation 356: "The horizontal scroll, right scroll, everything is
## ineffective")
- **The show's bar**: at 640 and narrower the bar (`.pz-ctl`, `templates/present/show.js`) keeps Back, the count, Next, Play, Full screen,
  ⋯ and Leave as full keys, a finger's reach each (`.pz-keep`); every other tool of the bar (Options of the show, Transitions, Smaller and
  Larger text, Notes for the speaker, Draw on the slide, Filter, Play this slide, Time, the map, the looks and the
  page's own tools brought down from the top bar) is a key of the one sheet from below behind ⋯ (`#pz-moreb`, `PORTAL.phoneSheet`,
  `#pz-sheet`, its keys by `PORTAL.phoneSheet.key`, a short word such as A− wearing itself); a key presses the bar's own button. This
  replaces AF-F's bar that scrolled sideways on a phone; a wider window's bar is unchanged. The slides' list and Home (`.pz-nav`) stand in
  the screen's top left corner, off the slide, above the notch's room. The walkthrough block AF-F presses Present and looks for Play this slide
  in the sheets (it names steps PHN1 and PHN5).

## The show's corner keys on a tablet (observation 442, 21 December 2026; the owner's choice "Off the slide", decisions 5100 to 5102)
- **The owner's words**: "Off the slide, pager up": "while presenting on a tablet the slides' list and Home keys stand in the screen's
  corner beside the slide, never on it (as on a phone)". On an iPad the slides' list (≡) and Home stood on the slide's heading.
- **5100**: wherever `PORTAL.phoneNav` holds (a phone, or a touch screen up to 1366), the slides' list and Home (`.pz-nav`) stand in the
  screen's top left corner, above the notch's room, as PHN5 put them on a phone: one stylesheet rule under the same query as
  `PORTAL.phoneNav` (`templates/shell.css`), and `placeNav` (`templates/present/mode.js`) lays no place of its own there (`navCorner`).
- **5101**: the keys never stand on the slide: the slide's one fit (`fitOf`, `templates/present/pages.js`, asked by `placeStage`, `frame`
  and the endless canvas's `mpStage`) leaves it as it was where the band above or beside the slide holds the keys; where neither does
  (a wide tablet window, a phone turned sideways), the slide is made just small enough that the band which costs it less holds them.
- **5102**: a computer with a mouse is unchanged (the keys in the slide's top left corner, above the title, the owner's earlier choice);
  a phone held upright is unchanged. Walk block "Observation 442" in `tools/check-served.js`.

## One gesture, one owner: the double click (step WF5, decision 4870)
- **Spotlight (plan step Y3, the owner's observation 158: "Double click") and Dive in (plan row F24, step FR-O) asked for the same
  double click on a chart read**: one double click opened both, in a race (with reduced motion the dive's stage, shown at once, caught
  the double click and nothing was spotlit; WF4's decision 4864). The double click is the spotlight's wherever Admin Control's row
  `spot` is on for the surface the thing stands on (`PORTAL.spotbox.takes(where)`, asked by the spotlight's listener and by
  `PORTAL.dive.watch`); where that row is off, a chart's double click dives in, as FR-O built it. Dive in stays on a dashboard's title
  row and on the show's bar. The walkthrough blocks "Spotlight while presenting" and "FR-O" hold both.

## A page presented on a phone reads as it does there (observation 368 (b), 19 December 2026)
- The owner: "When a tile or presentation is in presentation mode, it's very, very small. Even in presentation mode on a phone, it should
  appear in the same view as when I click on individual slides. Fix it." At 640 and narrower a presented page or dashboard is not laid
  out as a wide slide and shrunk to the screen (a small picture, its words unreadable): it stands as it reads on the phone, at the
  screen's width, scrolled up and down under the show's corner keys and over its bar, on the show's ground, with its own title and
  lead at its top (`readOn`, `readFrame` in `templates/present/pages.js`; `data-pz-read` on its host, given back as the show ends; the
  page's rule `:host([data-present][data-pz-read])` in styles/portal.css). Steps, Next and Back, transitions and the bar are the
  show's as ever. A slide drawn from a canvas (one's own) already reads at the phone's width and keeps its
  frame; a wider screen is unchanged. No tab bar stands in a show (`html.presenting`, `html[data-presenting]`).

## The show's list of slides (step FX4, 22 December 2026; decisions 5421 and 5422)
- **A section's name stands at its own height** (`.pz-dsec`): the list's rows are as high as what they hold (`grid-auto-rows:max-content`),
  so a presentation longer than the screen scrolls and squeezes no heading to nothing. The list takes the room between its head and its
  foot, which stays at the panel's bottom under a short list too.
- **A presentation presented by itself lists the slides that play** (from its three dots, or Present on it). The list drew the flow of pages
  there (`secList`), in which a presentation's slides start switched off, so a running presentation said "0 of 19 pages". It now draws
  the show's own rows (`soloL`, beside `solo` in `present/`): the slides that play, each switched on; a hidden slide is not among them. A
  slide chosen there is gone to within the same presentation, its cover and closing kept. A switch turned off leaves the slide out of this
  show alone, Reset order brings all back, and the foot says so ("For this show only. The presentation stays as it is."): neither the
  flow of pages nor the presentation is changed. A page presented alone, the section's flow and the window Present keep the one flow.
- The walk block "FX4" holds the band's presets (`docs/reference/editor.md`) and this list.

## A ground's gradient where slides are presented (step TH-D, 22 December 2026; observation 471; decision 5496)
- The show's frame draws the main page's gradient behind every page that stands in it: `frameOf` says it as `plan.pic.g` (its colours said), laid as `.pz-plpic.pz-plgrad` by `PORTAL.canvas.groundCss` where the ground's picture is laid (`templates/present/mode.js`).
- A slide of one's own with a gradient of its own brings its own frame, as one with a picture of its own does; a theme's and a presentation's own cover and closing draw theirs by the canvas's one drawer (`cvSpecial`: `own.gpic` is `{ g }`, handed the palette). A ground chosen in the show still takes the place of a plain closing's alone.
- A web page of slides is the same code: nothing of its own.

## A theme's cover and closing drawn outside the show (step TH-G, observation 474; decisions 5566 and 5568)
- **`PORTAL.shell.present.sheet(pv, which, width)`** draws a design theme's cover or closing page exactly as the show does, for the
  theme's Preview (`docs/reference/editor.md`, "A design theme's Preview"): the one drawing is `specialBox(which)`, asked by the show
  (`drawSpecial`) and by `sheet`; the theme stands in the slides' place (`PV`) only while the page is drawn. No show starts and no
  address changes. The show's `preview` (step S9: a theme's cover, a page of one's own and the closing) is deleted from the code.
- **What the theme gives a page plays in its own frame**: its transition (`trEnd`: the page's own `move`, or its file's) by the show's
  own motion (`moveLay` and `arrive`, laid on the frame), then its file's animations, every step by itself (`anPlay`, `all`); a page
  with neither stands still and has no Play; with reduced motion it stands finished. The show's own transition ("As the presentation has
  it") is not the theme's, so it is not played there.
- The Preview of a presentation, a dashboard or a single slide is unchanged.

## One list of the pages to present (step EN10, observation 459, row 15 of the audit EN1; decisions 5660 and 5661)
- **The owner, after the mock: "Make it one".** `pageList(ol, o)` (`templates/present/deck.js`) makes the rows of the window Present, of the
  Download window and of the list while presenting: a grip, the switch, the number and the name, two arrows. A presentation stands under its
  heading, moved and switched as one, each of its sections named over its first slide.
- **The pencil** (`pencil()`, `#pz-names`) in the window Present and in the show: a press on a name types it by `PORTAL.inplace`, Tab goes on to
  the next. The Download window has none, as before: it chooses what goes in a file.
- Its order changes by `PORTAL.reorder` alone (a page, or a presentation whole by its heading), said "Moved: ..." with its Undo. A place hands
  its rows, how they are kept, its words, and what a press on a name does (the show goes there; the windows stand still).

## The window Present where the portal has no section, and a slide named in the show (step FX11, 23 December 2026; decision 5696)
- **Every page starts on** (a hidden slide off) in the window Present, until
  the reader switches something there (`allStart`, `templates/present/deck.js`); with nothing on it starts so again. (A portal with an
  Organization section started on that section; it left with step CL8.)
- **The pencil of the list of pages renames a slide of one's own itself** (`PORTAL.shell.slides.rename`), as the home and the strip do. A label an earlier version kept beside a slide's name goes when the slide is renamed, wherever (`slRename`).
- The walk block "FX11" holds both.

## The show of a dashboard: its title once, no "+ Tab" (step FX14, 23 December 2026; decision 5769)
- The slide's own title stands over a dashboard presented, so the page's title row does not (`data-pz-titled` on its host, set by the frame where the
  theme's title stands; on a phone the page reads its own title). No "+ Tab", and no strip where Main stands alone; the named tabs and the filters stay at hand.

## The presenter window and full screen, a guided story, a wall screen (step FX15, 23 December 2026; decisions 5775 to 5777)
- **The presenter window keeps the show**: a browser leaves full screen for the window the show opens. That one leaving (`presAt`, `templates/present/show.js`,
  within three seconds of the window) is not the reader's: the show goes on in its window and says "Full screen ended for the presenter window. F brings
  it back." Escape, the cross and full screen left at any other time end the show and shut the window, as before.
- **"Only the slides with a caption"** passes the others in a presentation shown by itself too (`slides()`, `templates/present/deck.js`); its cover and its closing stay.
- **A wall screen started from the home goes on after its own reload**: pages never chosen are never kept, so the reload asks the window Present's own rule
  again (`flowStart`), never a second list kept.
- The walk block "FX15" holds the three.

## Nothing that changes a dashboard's tabs in the show (step FX20, 23 December 2026)
- **A dashboard's tabs, presented, are pressed and walked to, never changed**: no "+ Tab", no pencil, no × (`.wg-tabts`), no menu on a right click, no field on a double click or F2, no Delete, no drag
  (`tabHeld` in `widgets/kpi.js`; since step FX22 it asks `PORTAL.presenting()`); its title is not typed there either. The tools come back as the show ends. The PDF report and the presentation file leave the pencil and
  the × out too. The walk's block "FX20".

## Is it presented? One question (step FX22, 23 December 2026; decisions 5810 and 5811)
- **One question, asked in one place**: `PORTAL.presenting()` (`templates/presenting.js`, the page's script `shell-presenting` before whoever asks it, and the first part of the playing slice). The app's show marks the page's
  root with the class `presenting` (`present/show.js`, `present/shapes.js`), a downloaded file's own show with the attribute `data-presenting` (`viewer.js`); before, sixteen places asked the attribute alone and never acted in
  the app. Every script asks the question now; the guard is `tests/test_presenting.py`. The stylesheets go on naming both marks.
- **What only has to go out of sight is hidden by the style, never left undrawn**: a dashboard is not drawn again as the show begins or ends, so what was drawn before stays in the show, and what was left out while a tab was pressed in the
  show was missing afterwards. `:host([data-present])` in `styles/portal.css` puts away the + and the × of the filters, the row of the looks' names (the show has them on its own bar), the row of the page's tools and
  the note "Built at once from your figures". What a hand does (a tile dragged by its title, a tab changed, the phone's sheet of the filters) asks the question as it is pressed or opened.
- **What stays in the show**: the filters themselves ("Filter live while presenting", step OL-3c), the named tabs, the icons of the tiles' heads (step NF3) with Ideas among them, and the pencil on the show's bar (step S11b, observation
  91). Pressed on a dashboard the pencil opened the editing screen under the show, whose stage stood empty; the show now steps aside, as for a slide (`dashEdit` in `shell/bar.js`, `PORTAL.shell.present.aside`).
- **A dashboard's living blocks play as the show begins**, as the rule of step LD1 says ("or the presentation starts"): `blockShow` in `widgets/window.js` paints them once more, counted, so a filter pressed in the show still
  keeps their time.
- The walk's block "FX22".

## The bar comes on a click or a move of the mouse, and fades to nothing (step FX24, 23 December 2026; observation 491; decisions 5848 to 5852)
- **The owner**: "Only with a mouse click on the screen or mouse activation on the screen, bring the bottom bar alive"; "This should slowly fade away after 5 seconds"; "Keep Escape as it is."; "Moving a mouse as it is today".
- **While presenting the slide stands alone.** A click or a tap on the screen, or a move of the mouse, brings the bar at the foot and the two keys at the top left; five seconds after the last of them they fade to nothing (not to 12 or
  25 % as before), and from that moment no press reaches them. Nothing else brings them: no arrow, Page, space, Home or End key, no clicker, no letter of the show, not Play by itself, not the presenter window, no change of slide,
  not Escape. The show begins with the slide alone too.
- **One rule, `wake()`, asked in one place**: `PORTAL.showBar({ bars, hosts, held, hand })` in `templates/presenting.js`, for a slide, a dashboard, a wall screen, a downloaded presentation (`present/show.js`) and a downloaded
  dashboard's own show (`viewer.js`). No other script shows or hides a show's bar; `present/mode.js` has no `wake` of its own any more.
- **It stays** while the mouse's pointer is on it, while the keys' focus is in it, and while a card one of its buttons opened stands (`aria-expanded`; the list of slides, the phone's sheet and a page changed in place through `held`).
- **By the keys**: Tab brings it with the focus on its first key where the focus stands nowhere, or as Tab walks into it. A focus that a press or a card left on it goes with it, so the space bar is the show's again.
- **A move nobody made**: a pointer that has not left its place on the screen by 8 pixels (measured on the screen, not on the page, from where it last rested for a second) brings nothing: a mouse that trembles, a slide drawn under it, a
  window going full screen. A finger that scrolls is no tap.
- **The mouse's pointer goes and comes with the bar** (`data-still` on the page and on its hosts, hidden by `shell.css` and `styles/portal.css`), except while the pen, the highlighter or the laser is in use (`hand`).
- **A downloaded dashboard's own bar stands over the page**, as the app's does, no longer in a row of its own: gone, it would have left an empty strip.
- **By touch no "+ Sticker" stands on the tiles of a presented dashboard** (the style, `styles/portal.css`); with a mouse it is there under the pointer, as before.
- The message at the foot keeps clear of the bar's place while the bar is gone (`templates/said.js`).
- The walk's block "FX24"; `barUp` in `tools/check-served.js` moves the mouse to a key of the bar before it presses it, as a hand does.

## A white slide is presented on white (step FX27, 24 December 2026; decision 5890)
- **The deep dive's fault 12**: "A white slide is cream when presented in the Standard theme." The cause: a theme whose main page is white gave the show no ground
  (`groundOf` answered null), and the stage then stood on the app's own ground, white until the house theme made it warm.
- **`groundOf` answers white** for a slide of one's own on a white main page while presenting in the light face (`paper`), so the stage and the screen round it are
  white; the theme's own swatch in the show's Options is that white. A dashboard presented keeps the page's ground under its tiles.
- **In the reader's dark face the show stands on that face**, as before (`cvFrame`, `face`). `paper` never sets the app's face (`lookSet`), so a face changed while presenting stays.
- **A title and a subtitle** in the show's frame are written as large as `PORTAL.canvas.headFit` says (`docs/reference/canvas.md`), as on the slide read.

## The presenter's window (step PW1, 24 December 2026; observation 495: "Build presenter view"; points P78, P79 and P80; decisions 5905 to 5909)
- **Opened from the notes** (N, then "Presenter view", `#pz-presenter`), written by `templates/present/pview.js`, in the house theme and in the app's own face, whatever ground the show gives the room. It does everything through the show's
  own `step`, `go` and `clock`; nothing in it brings the room's bar (step FX24). As it opens the notes leave the room's window (N brings them back).
- **This slide is a twin of the room's, never a second drawing** (`twins`, `pwTwin`): the show's frame, the page that shows, its caption and what is drawn on it, node by node with the same stylesheets, in a frame as large as the room's window
  and scaled as one. Its live charts, filters and steps therefore stand as they do in the room. It is brought up to date as something changes, and never takes more than about a fifth of the time.
- **The next slide and the small ones are the app's one small drawing** (`pwSmall`: the canvas's `mini` through `slides.mini`, the show's `specialBox` for a cover and a closing), their live charts drawn by their pages under the
  filters the slide keeps (`mini`'s `chart`, by the one maker `slides.charts`, which the New screen asks too). A dashboard's is its slide's frame with the figures it opens on (the engine's `tops`) in Main's place, laid by `PORTAL.dashfit`. Each is made once a show, as it comes into view.
- **The notes** go through five sizes (A-, A+; `notes` of `portal.show`, on this device) and scroll in their card; the note of the step in hand stands under them.
- **One clock** for the window and the notes in the show: Pause, Go on, Start again at 0:00, and the hour of the day. It reads "0:05", no longer "00:05".
- **The row** holds every slide that plays, no hidden one, each section named over its first slide; this one is marked and in view; as many stand in it as fit whole.
- **Blank the screen** (`pwBlank`, `.pz-dark`): the dark ground of the house over all the room sees. Pressed again, moved in any way (a step too) or with the window shut, the slide is back where it stood. The show's bar, asked for by a hand
  in the room's window, stands over it; auto-play waits. It has no key: B, the comma and the full stop have meanings.
- **A number, then Enter** (`numKey`) goes to that slide of the count ("3 / 17", so the cover is 1), in the show and in the window; one that is no slide says so and nothing moves.
- **Reloaded**, the window is written again as it stood; from a page opened from a disk the browser forbids that, so it is shut and it is said. The room's window reloaded ends the show and shuts it.
- The walk's block "PW1" measures the window against the room, thing by thing and bar by bar.

## A logo keeps its own colours (step FX28, 24 December 2026; observation 521; decisions 5900 to 5904)
- **The owner**: "Why is the logo getting changed to white? This is a bug."; on 9 December, "If the logo is in blue, why is it coming in white?"
- **A logo is never recoloured by the app, anywhere**: the home's band (in a row, arranged, on a phone, while its pencil is open), a dashboard's downloaded file, a theme's Basics, Hero, Preview and tile, a slide, the cover and the closing, the
  show, the presentation file and the PDF. No filter, no second picture, whoever gave the logo and whatever its ground. `logoAsIs`, `asIs`, `white`, `hero-white`, `.as-is`, `pz-white`, `whiteImgs` and `whiten` are out of the code. A picture is not recoloured
  either. Words, shapes and the page number a theme's page draws by itself are still white on a dark ground where they could not be read.
- **A logo hard to see on its ground is said, never changed**: one calm line, "This logo is hard to see on this background.", with two ways out: Another background, and A light version of the logo (on a light ground: A dark version). It stands
  where a person gives the logo or the ground: in a theme's Basics under the logo, in the band's card Background and in its logo's card (`hardRow`, `editor/panel.js`; `basicsHard`, `heroHard`).
- **One rule says it, `PORTAL.colour.hard(src, grounds)`** (`shell/head.js`): more than half of the logo's visible pixels are below 2 to 1 against every colour of the ground; a picture with a ground of its own never is; one that moves is
  read as its finished picture. A theme's tile asks the same rule against white. Over a picture nothing is said.
- The walk's block "FX28" measures every drawn logo by its pixels.

## One count; what waits waits here (step PS1, 24 December 2026; the points P17, P27, P69, P86; decisions 5931, 5935 to 5938)
- **One count, `PORTAL.shell.decks.count(keys, cover)`** (`shell/decks.js`; `counts(id)` for a presentation) answers `{ of: { <address>: number, 0 none }, cover, first,
  last, reads }`: a cover and a closing have no number and are not counted, a hidden slide has none and leaves no gap, "Start at" and "On the cover" are the theme's
  (of the presentation's first slide). Asked by the strips, the page of slides, the list of everything, a slide read or edited, the show's bar (`shownNo`), its list
  and the Download window's, the presenter view, a number typed in the show (`numKey`) and the files (`numBase`). Never a second way of counting.
- **The show's bar says "– / 4" on a cover or a closing**; the presenter view says "4 slides".
- **On the cover** (`onc` on the theme's page number, off until it is chosen): the cover is the first, prints its number, and the slides go on from it, in the show and in the file.
- **What waits, waits here alone**: the show asks its stepper with `wait`. Next brings the next press, then the next slide; Back takes the last one away, and leads to the
  slide before as it stood at its end (`landAt`).
- **The cover and the closing have notes** (`noteKey`): in the notes panel, in the presenter view, in a file by the switch of step SF2.
- **A hidden slide starts out of the file** in the Download window, on the home too; its row wears the crossed eye and one line says how many are left out ("1 hidden slide is left out."); switched on, it goes along, in the HTML page as any slide (`filecut.js` leaves its `hide` behind; decision 5948).
- **A number that is no slide is said for two seconds, small** (`brief` of `PORTAL.said.say`); Escape clears a typed number first, in full screen too, and only then ends the show (decision 5949).

## What the room sees is the slide as it is (step FX30, 24 December 2026; `docs/briefs/FX30.md`; decisions 5955, 5960, 5962, 5963)
- **One page is fitted, the one that shows**: `S.reframe` (`present/shapes.js`), asked when the window changes, when a page was redrawn and after a file was written. A page's host is out of
  sight from the moment it is made (`host`, `shell/views.js`) until its page is shown, so a page woken for its figures is never laid over the slide. A slide's drawing in the show is made again when its title or its subtitle changed (`sig`, `views/lib/slide.js`).
- **The pen's lines** stand in the presenter's window as they are drawn: a line changes no node, so `inkDraw` tells the window (`pwSoon`).
- **The presenter's window of 641 to 899 pixels**: its keys in one row under the clock, to the edge; this slide as large as leaves Back and Next in sight.
- **On the app's dark face** the renderer is told so (`night`): the chips of a slide's steps stand on the face's raised ground, a small slide's title wears the brand as the show's title does. A slide with a ground of its own is not on that face.
- **Blank the screen** sends the show's bar away at once (`rest()` of `PORTAL.showBar`); a move of the mouse there brings it. **"Full screen ended …"** goes with the show. **Ctrl+A** marks nothing in the show nor in the presenter's window.
- **Whatever the show says goes with the show** (second part, decision 5967): the show speaks through `pzSay` (`present/mode.js`) alone, never `S.say`, and `stop` takes its last message away.
- **Ctrl+A in a downloaded file** (second part, decision 5969) marks nothing either: a presentation's by the same line (`shell/archive.js`), a dashboard's in `templates/viewer.js`; in a field there it chooses the field's words.
- The walk's block "FX30"; the points P78 to P80, F118 and F119.

## Handed on: page after page, print, PDF, pictures, slides (step HD1 of the ten, 24 December 2026; `docs/briefs/HD1.md`; decisions 6000 to 6010)
- **The owner**: "always keep in mind that Madav Studio is an HTML-driven ecosystem, so priority is given to HTML first." The points B76, B77, B78, B80, B81, P90, P91 and P92 of `tests/points.json`. (An older step HD1, observation 355, is about the head of a page; its rules stand where they were written.)
- **One rule cuts a dashboard into pages**: `PORTAL.dashfit.tour` (`templates/dashfit.js`): each tab, and a tab taller than its box in as many pages as it needs, cut between rows of tiles (`pages`, pure), never through one, a heading with what it heads; an empty tab is no page; a row taller than a page
  has one of its own, scaled whole; `cut` shows a page's tiles where the dashboard laid them. The show, a file's Present, the slides, the presentation file and the print ask it; never a second cut. It replaces DP1's "a longer one moves inside the box" for a dashboard with tiles (`dashStep` stays for a dashboard among other pages of a show, which moves by a screenful as before). The Down and Up arrows go through its pages and never out of it (`pgStep`).
- **The show (`present/paging.js`)**: a dashboard's pages have names of their own (`page-x~2`) in the show's order, so the arrows, the count, the list ("Sales: Shops, 2 of 3") and the presenter's window go through them; `plainOf(id)` is the page's own address, asked by whatever reads kept things (notes, captions,
  hidden). The show opens on the tab that was open; a tab pressed goes to its first page. A filter holds from page to page and the pages are cut again when it changes what stands. A living block plays from its start as its page comes (the host's `data-pz-page`, heard by `blockShow` in `widgets/window.js`). On a phone a page is a tab as it reads there. A tile stands calm; its head icons (form, Σ, filter, Ideas, + Sticker) come over its corner with the pointer on that tile, by the keys and on a tap, and go with the show's bar (`data-still`), taking no room; never in a file's pages, a print or a picture; the tabs and the filters stay.
- **Paper (`present/paper.js`)**: `S.reportHtml(ids, cover, tell, o)` writes pages at the slide's shape, each in a root of its own with the styles it uses alone (`rulesFor`), as copies with no tool and no sentence about a click (`copied`, `GONE`: a new tool of a tile joins that list); `S.savePdf` hands them to the browser's own print
  window and gives the focus back. Always light, whatever face the app wears. Inside the Claude artifact, where no print window opens, they are handed over as a file. A dashboard: a first sheet with its name or its band, its tabs as links to their pages, what was filtered and the code; then its pages, its foot on the last. A
  presentation: its cover, the slides that play, its closing, nothing of the app.
- **Ctrl+P and Command+P**: that print, on a dashboard, a presentation, its cover or closing and a slide, read, edited or presented (`PG.held`: the show stays at its page). A data source and the home keep the print they had; the browser's own menu prints the page by its stylesheet, without the app's tools.
- **Handouts and notes pages** (`handouts`): under PDF in the Download window, Slides on a sheet (A page each, 1, 2, 4, 6) and Beside them (Nothing, Notes, Lines), upright sheets with the presentation's name and their number, for A4 and Letter; a long note goes on, whole, on a sheet of its own.
- **Pictures** (`S.savePictures`, `raster`): PNG at twice the size; one by itself, several in one zip, named by number and name. A tile as a picture is one function, `PORTAL.shell.tilePicture(node, css)`.
- **Slides from a dashboard**: `PORTAL.shell.slides.fromDash(title, plan, got)`: the plan is `S.dashPlan`, the tiles are the engine's `hand.slides(pages)` (`widgets/handon.js`: Put on a slide asks the same `slideItem`), placed by the one `carry.slide` with their places as parts of Main. Its pages are cut at the slide's own height (`tall` 1), and every tile of a slide stands at one size (`PORTAL.slideKit.fit`: the head's empty room first, then one scale for all; decision 6011).
- **One measure for every cut (step S17-Fc, F261, decision 6035)**: `pgCut` measures a dashboard bare, as it stands on paper (`data-present`, `data-sheet`, `data-pz-titled` while it cuts), so the show, the print and the presentation file have the same pages on every window; the show's filters and tabs make a page's tiles smaller, never fewer; tiles made smaller are laid as much wider (`cut`), so a page fills its width as well as its height. **On a screen no word is under 9 pixels** (`LEAST`, `least` of `tour`): `pgCut` measures the room the show has and hands on its scale, a small window has a page more; `pgAnew` cuts again when the window is another size and keeps the tiles in hand; `pgGrew` fits a page again when a tile grew. The notices of a tile belong to its height: the grid's `_nt` lays them at once where pages are cut or shown (`ntSay`, `widgets/reading.js`). Whatever draws a page for paper or a file takes `data-pz-dash` and `data-pz-titled` off its host at its end, or a phone keeps the wide layout. A downloaded file cuts by `PORTAL.dashfit.PAGE`. A rule of a stylesheet for a narrow window that changes a tile stands under `:host(:not([data-pz-dash]))`: a dashboard laid at 1200 is the same on a phone. The line at a dashboard's foot that says when its figures came (step GF1) is not shown while presenting, in the app and in the page downloaded: it takes no room of the tiles.
- **A long chart or table is whole on paper (F265, decision 6039)**: `parts9` turns each by its own arrows, copies every part but the one that shows and turns it back; `PORTAL.dashfit.pack` (pure) lays the copies on sheets after the page (`data-rest` on their grid), ten further parts of one at most (`MOST`), then how many are left out, "48 are not printed" (`unsaid`), which a slide's long chart says as well.
- **A slide printed from the show has the show's number (F263, decision 6037)**: Ctrl+P hands `shownNo()` on as `nos`. **What the Download window says belongs to the kind chosen (F262, decision 6036)**: `tell` in `present/deck.js`.
- **Checks**: `tools/check-handon.mjs` (`tests/test_handon.py`); the points, pressed; the walk's blocks "S17-Fc" and "HD1 of the ten" on both pages (38 tiles in four tabs, one tile, a phone, sixty slides, a long note, no room).

## What the app said goes as the show begins; a day on a cover (step S17-Fb, F249 and F251; decisions 6033, 6034)
- `start` hushes the one message (`PORTAL.said.hush`) before anything of the show is said, and a file's "slides opened" is not said into a show. The day of a cover, in the window Download and in every kind of file, is `PORTAL.shell.lang.day()`: one maker, the reader's language.

## The show does what one expects (step SW1, 25 December 2026; `docs/briefs/SW1.md`; decisions 6100 to 6104)
- **The points F190, F194, F430 and F433** of `tests/points.json`, each with its press. F117, F118 and F119 were right already (step FX30).
- **The slides' list and Home never stand on the slide's words (F190; 6100)**: `PORTAL.clearSpot` (`templates/presenting.js`, pure) says where: the corner above the title and in line with it where no word stands there, as before; else the nearest free place, in a row along the top, in line with the title where it can, or in a column down a side; clear of a picture or a chart too where there is such a place; at the size of any key first, then at 24 pixels. The screen's part is `present/corner.js`: `navSees` reads the words of the slide that shows, its keys and logos, those a step still holds back too (never the tiles of a dashboard's other pages, `[data-wg][data-out]`: a strip of steps carries `data-out` for what its others do), and what the show lays over it (its bar, the notes, the pen's bar, a caption, the filter bar, the map); a slide that is on its way in is read where it will stand. The place they have is kept from slide to slide while no word stands there: they never jump without need. They are looked at as the bar comes, as a slide comes while it shows, and twice a second while it shows; never while it is gone.
- **Where no place is free they are small and short (6100)**: at 24 pixels where they lie on the least, and gone after a second and a half (`brief` of `PORTAL.showBar`; three seconds under a finger), also while the mouse goes on; the bar at the foot stays its five seconds. They come again as the pointer nears their place, by a click, a tap and Tab, and stay under the pointer and with the focus. On a phone and a tablet they keep the screen's corner; a page read on a phone and scrolled under them has them gone sooner.
- **What was drawn stays for the show (F194; 6101)**: the sheet (`ink`) stands as long as a line does, the pen (`pen`) is in the hand or not: put down, the lines stay on their slides, no press stops at the sheet, in the presenter's window too; D takes the pen up again, with Undo and Clear as before. While the whole map shows, or a chart or a tile stands enlarged by a double click, the lines are out of sight: they mark nothing there. A line is kept as shares of the SLIDE (it was of the window), so it stays on what it was drawn on when the window changes its size, and moves with a page that scrolls. A link out of the show and Back brings it along. It ends with the show.
- **Back lands on the last step (F430; 6102)**: `land()` of the one stepper, asked by `stepsIn` where `step(-1)` led to the slide (`landAt`): its last step is on at once, nothing on its way, its look and its view with it; Back goes through its steps one by one, then to everything shown, then to the slide before. Of a story that forks, the path that was walked to its end, else its first choices. A block that waits for a press is in; a step that waits for a guess holds nobody again, and no guess is read off a controller that came in anew. A dashboard's pages the same (`pgGo`, `pgWalk`), and a downloaded dashboard's (`stageStep`). A slide reached by its number, the list, Home or End begins as ever.
- **A finger across (F433; 6103)**: `PORTAL.swipe` (`templates/presenting.js`), one rule for the app's show, the presenter's window and a downloaded file's Present: to the left as Next, to the right as Back, so a slide's steps first; 48 pixels at least and more across than up or down. What a finger does by itself stays the thing's: a field, a slider and any controller, whatever says a drag is its own (`touch-action`), whatever scrolls sideways; never with the pen in hand, on the show's bars and cards, with the list, a card or an enlarged chart open, nor two fingers. A new thing that is dragged says so by its `touch-action`, never by a list in the show.
- **Checks (6104)**: `tools/check-presenting.mjs` (`tests/test_presenting.py`); the walk's block "SW1".

## A title wears one look wherever the slide shows (step TX1, point F185; decision 6095)
- A title or a subtitle that was given a look, by hand or by its design theme beyond its size, side, colour and bold, is drawn by the canvas's own renderer in the show too,
  and stands in the frame's heading, which moves with the slide (`headLook`, `present/pages.js`). The frame had a shorter rule of its own (`textCss`), which knew no colour,
  weight or capitals: a red, bold title in capitals was presented blue, thin and in small letters. One that was given nothing is written by the frame as before.
- **The show's dark face is the reader's choice, else the device's** (`darkFace`), for the words of a slide too: on a device in the dark a slide's dark words stood on the dark window.

## The way back, an empty presentation, a name in the show (step SW2, 26 December 2026; `docs/briefs/SW2.md`; decisions 6137 to 6139)
- **Going back shows the charts as they stood at that step on the way there (F637; 6137)**: a step may keep a view of its own (plan step Y6), and one that keeps none leaves the charts as they stand. Gone back to over a step that laid a view, such a step showed the later step's filter: "All" showed one country's figure.
  Now the one walk of the views (`viewWalk`, `canvas/guides.js`) keeps the view each step was left under and gives it back, a press of the presenter's on that step with it; where the step was not walked in this visit (the slide come back to at its last step, a chip pressed straight), it is what the steps that lead to it lay, one over the other, along the path of a story that forks.
  Where no step on the way back laid a view, nothing is laid: a press stays, as before. Which steps led there the stepper says (`way()`), and a slide and a dashboard both hand it on. `tools/check-stepback.mjs` (`tests/test_stepback.py`), each answer worked out by hand.
- **A presentation without a slide (F431; 6138)**: on its page, its cover and its closing, Present and Download say "Nothing to present yet" and "Nothing to download yet: this presentation has no slide."; the Download window over every other presentation's slides, which opened under this one's name, does not open. The home's own Download offers every presentation as before.
- **A name in the show stays as it is written (F429; 6139)**: a slide called "After" was "Après" under the pointer in the presenter's window and while names are changed in the list. A row of the list says whose name stands in it (`S.lang.named`, `pageList`), and the notes, the map and the presenter's window ask one place, `namedAt(node, id)` (`present/show.js`). The show's words: `docs/reference/languages.md`.
- **Checks**: the presses of the three points; the walk's block "SW2".
