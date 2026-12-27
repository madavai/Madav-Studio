<!-- docs/handoff.md as it stood on 22 December 2026, ~11:35 UTC, moved here word for word when the status was rewritten (step WR2, the skill `handoff`). Nothing below this line is changed. -->
# Handoff for the next session

**START HERE — PART 10: section 17's coordinator is `session_01AxkzwY17CM9cjqHhZkTAW8` ("Section 17 coordinator, part 10", branch `claude/s17-coordinator-10`), started 22 December 2026, ~06:46 UTC, by part 9's coordinator on the owner's word ("create a new coordinator with a clear, detailed handoff"). Workers, the capture session, the walkthrough session and the data build's coordinator report to it.** Part 9's coordinator
(`session_01Axkzwa9QKeJzBVSHkBQuX4`, branch `claude/brave-mayer-wj0alp`) hands over at a clean point, on the owner's choice ("After the 3
workers merge"), at about 740,000 tokens of context. **Everything of part 9 is merged; none of its workers is running.** Read this block,
then `docs/history/handover-section-17-part9.md` (its section FINAL STATE first), then the PART 9 block below for the detail of each step.

- **main** at 4e94f61 (#688) or later (after 78d3c29, #692: the handover #693; #694 moves `PORTAL.land()` before the grid's old name so `tests.test_grid` passes again, a second test FX6 had broken, reported by the data build's coordinator). **The one link** every session updates after each merge (the owner: "One link for all"):
  https://claude.ai/artifact/6U1MCtC7kwLZYehUKNJ8RF (slug `2c42fd61-d9e9-4dd9-86c4-4ea19dc56572`; version 1797920520-dd52 from main 78d3c29;
  `python3 -m engine artifact`, then `publish_files` with only `index.html` from `.artifacts/dtc-portal.html`; `get_artifact` first for the
  base version, since the data build's coordinator updates it too; say "updated", never "published"). The old preview is no longer updated.
- **Merged on 22 December after the PART 9 block's last state**: DT5 (#692; 5350-5359: a theme's sections read from the core table, the
  list `sects` of `core` in `templates/register.json`, readers in `templates/core.js`; the manual's two entries), so **design themes DT1 to
  DT5 are all built** (#649, #665, #674, #680, #692); FX6 (#689; 5460-5463: the map's land its own block `wm-data`, maps draw in the app
  again); CL3 (#691; 5470: the first company's real figures and names out of main, 39 pictures deleted, 29 files reworded; they remain in git
  history by the owner's choice, the commit before is 4be261f); #690 (test_sections brought to FX6: the coordinator had not run it before
  merging FX6; **run the unit tests that read the files a step changes, not only the ones its worker names**).
- **Design themes, as built (observation 430; brief `docs/briefs/DT.md`; a record a step)**. What a person sees: Settings > Design
  themes lists each theme as a card (its band on top, its slide cover under it); a theme's editing screen has a rail of sections read from
  the core table: **Basics** (Brand colour through the one Colours window, Title font, Reading font, Logo; an overview of everything the
  theme dresses, changing together), **Slides** (the whole slide theme editing), **Hero** (the band, on the slide engine), **Dashboards**
  (chart colour, titles and figures, fonts, tile corners, lines, shadows; a live sample), **Data** (header, tint, figures, row lines; a live
  table), **Downloaded file** (the band shown or not, the dashboard's name, the foot); every section but Basics starts with "Follow Basics /
  Set its own". The steps:
  | Step | Pull request | Decisions | Record | What it built |
  |---|---|---|---|---|
  | 458 | #662 | 5400-5416 | `docs/briefs/OB458-build.md` | the home band on the slide engine: `PORTAL.editor.open({ mode: "hero" })`, `templates/editor/hero.js`; the record `hero` v2; the band's own panel deleted |
  | DT1 | #649 | 5300-5305 | `docs/briefs/DT1-build.md` | the rail, Basics and Slides (`templates/editor/sections.js`, `PORTAL.brand.basics`) |
  | DT2 | #665 | 5310-5319 | `docs/briefs/DT2-build.md` | each theme holds its own band (the default's is the record `hero`, a waiting theme's inside its `theme:<id>`); Settings' cards |
  | DT3 | #674 | 5320-5332 | `docs/briefs/DT3-build.md` | Dashboards and Data through `PORTAL.dlook` (`wear`, `dash`, `data`); a dashboard's theme by the one dropdown `thDrop` |
  | DT4 | #680 | 5340-5347 | `docs/briefs/DT4-build.md` | a downloaded dashboard wears its theme's band (`PORTAL.shell.hero.worn(th)`, `bandHtml`); the section Downloaded file (`file`) |
  | DT5 | #692 | 5350-5359 | `docs/briefs/DT5-build.md` | sections from the core table (the list `sects` of `core`, `PORTAL.core.sects`, `sectKeys`, `sectsKeep`); the manual's two entries |
  | FX4 | #668 | 5420-5422 | in the pull request | the band keeps its own five gradient presets (`heroPresets` in `templates/editor/hero.js`) |
  **The owner's choices made while it was built**: "458 first, then DT2"; "Merge each, review anytime"; **"No band on dashboards"** (a
  dashboard's page shows no band; only its downloaded file does); choosing a theme is **"The dropdown everywhere"** (`thDrop`; the engines
  review, row 12); the band's gradient presets **"Keep the band's own"** (row 9); nothing changes by itself (once per browser a theme a kept
  dashboard wears is marked "Set its own": `portal.dlooks`, `portal.bands`). **Calls the workers made, told to the owner, not yet
  confirmed or changed**: DT1's 5302 (a Brand colour chosen in Basics releases shades set by hand), 5303, 5305; DT4's 5341 (the PDF report
  wears the same band), 5342 ("Every block in one file" keeps the default theme's band), 5343, 5347 (the rail 84 px); DT5's (the six
  built-in sections are a list of the table, not six rows of Admin Control). **The walkthrough then changed the design**: item 1 below (463
  to 475); 464 replaces the rule "the app's frame always keeps the house theme", and 467 the rail's order.
- **What was discussed and decided with the owner in part 9, beyond the steps** (each is binding; the owner's words are in
  `docs/observations.md` or the document named):
  - **The engines review** (459; `docs/briefs/EN1-audit.md` parts 8 and 9; a private mock a row, linked there): 26 kinds of thing were built
    more than once; the owner decided each row with the review session: make one for menus, small cards, panels, lists of values (acting at
    once), renaming ("Type in place everywhere", dashboards on the home too), windows, a chart's options ("Same cards as right panel"), rows
    of choices, the transitions gallery, starting cards, dragging, pages to present, the message of what was done (at the foot, 8 seconds,
    with Undo), click again, pictures (one rule, up to 20 MB), the card over a mark, a home tile's bars, the unseen helpers; kept apart: the
    band's presets; the viewer of a downloaded file stays apart ("Keep files apart", observation 271); rows 24 and 25 (the built-in pages)
    are deleted in the cleanup (461). When: "After themes, before cleanup".
  - **The cleanup** (461 and `docs/briefs/CL2-list.md`, part 7: seven answers; item 4 below).
  - **Why the owner's band colour went back to the default** (FX3, #658): the start opened the home without waiting for the band; a save made
    then replaced the owner's band. The owner works on a computer and saw it also after closing the browser. The owner was asked to close old
    tabs of the link once and set the colour again; whether it now stays was not yet confirmed by the owner: ask.
  - **One link** (the owner saw the Studio artifact differ between sessions): only the main link is updated, by every session.
  - **Parallel work and models**: the coordinator decides what runs side by side by the risk of two workers in the same code; effort by
    complexity; the stronger model for a complex build (458, DT2, DT3 and DT5 ran on it).
  - **The owner's two own tests, asked several times, not yet done**: Brenvo on the phone (435), and the round trip, for which the owner
    chose "Guide me now" for the host's two bindings (the six steps were given; the owner has not reported doing them).
  - **The owner asked the coordinator to verify its own state** ("Make sure you're not hallucinating"): check claims against the repository,
    the sessions and the link, never against memory, and say plainly when something told earlier was wrong.
- **What is next, in order** (each worker reports to the coordinator, who checks it himself, merges pinned by `sha`, updates the link,
  archives the worker, records it here and tells the owner in a table):
  1. **The design-theme walkthrough's observations 463 to 475, RELEASED: the owner said "complete" (22 December 2026, ~06:43 UTC).** The
     full text is in `docs/observations.md` on main (#688 merged, 4e94f61); the walkthrough session `session_01AxkzwYWm98mhWzVBgJs6zH`
     ("Design themes walkthrough with the owner") stays open for the owner. **Build these first.** The list with the owner's answers:
     463 slides and dashboards never change each other's colours, nor tile corners, lines, shadows ("Keep separate"; the leak is the ink
     through `PORTAL.dlook.wear`); 464 (large) Basics' Brand colour, Title font and Reading font reach slides, hero, dashboards and data, a
     section's own values winning, and **the theme chosen in Settings dresses the whole app** ("Yes, replace it": the app follows its later
     edits unless set by hand in Settings, one Font row starting as the theme's font, House dashboards follow the app; it replaces the
     house-theme rule for these three values: CLAUDE.md's line "The Madav house theme", `.claude/rules/ui.md`, `themes.md`, and observation
     430's choice 1); 465 WITHDRAWN (the logo stays in Basics); 466 the theme tiles at the Madav card size (logo from Basics, name,
     star/change/copy/delete; mock https://claude.ai/artifact/BaZCocbnKLrNyK8F6z5xfU, private to the owner); 467 the order Basics, Hero,
     Dashboards, Slides, Data, Downloaded file last, in Basics' samples and the rail (the table's list `sects`, DT5); 468 animated logos on
     slides and in Basics, still in a presentation file (replaces one sentence of 353); 469 one card "Background" at the top of cover, main
     and closing, and the word "Ground" becomes "Background" everywhere on screen; 470 the same card names and order on the three pages, the
     shared cards on all three; 471 the same Background card (solid, linear, radial, picture) on the Hero, the three pages and single slides;
     472 Data controlled by its own panel only (the Total colour a row of its own, bars, fonts); 473 every downloaded file: both logos,
     "Created by" and "File made" deleted from the code, its foot the date and "Copyright <year> Madav PLLC", the footer's fields moved from
     Settings > Web and foot into the theme's Downloaded file (website and links side by side), no sideways scroll in the sample; 474 a
     theme's Preview shows the theme alone (OPEN: the whole theme or the slide pages; the walkthrough session sends the owner's answer); 475
     Done on a theme leads back to where it was opened from, as the arrow does, also after a fresh load. **A proposed cut** (the next
     coordinator decides): TH-A 463 + 472 (one rule: no section's values reach another; `PORTAL.dlook`; high); TH-B 464 (the app dressed by
     the chosen theme; the stronger model, xhigh; say first to the owner what will be visible, and that it replaces a standing rule); TH-C
     466 + 467 + 475 (Settings' tiles, the order, Done; medium); TH-D 469 + 470 + 471 (one Background card and one order of cards; high);
     TH-E 468 (animated logos; medium); TH-F 473 (the downloaded file's foot and the moved fields; high; 473's deletion is the owner's own
     word "deleted from the code"); TH-G 474 once answered (medium). TH-A and TH-D touch different files and may run side by side; TH-B
     after TH-A (both change how a section follows Basics); TH-C beside TH-F.
  2. **EN2 to EN11**, the one-engine steps the owner decided row by row (`docs/briefs/EN1-audit.md` parts 8 and 9): EN2 menu + theme
     dropdown (high); EN3 small cards, panels, transitions (high); EN4 rename (medium); EN5 lists (high); EN6 windows (high); EN7 a chart's
     options + ideas (xhigh); EN8 rows in windows + start tiles (high); EN9 message, notices, click again (medium); EN10 drag + pages to
     present (high); EN11 pictures, card, bars, helpers (medium). Order: EN2 first; EN3 with EN4, EN5 with EN6; EN7 after EN5 and EN6; EN8
     after EN6; EN9 before EN10; EN4 and EN11 not at once. The owner chose "After themes, before cleanup"; they may start now. 464 and 466
     change Settings' theme screen, which EN2 (the theme dropdown) and EN8 also touch: do not run them at once.
  3. **FC1**, the click-to-build Formula card on a slide's and a dashboard's table (decisions 5430-5439 reserved; its prompt's substance is
     in `docs/history/handover-section-17-part9.md`): **held** until the data build's DA4c1 (#684, open at 22 December, ~06:55 UTC) is merged (DA4b2, #683, is merged: b021c17); the data
     build's third coordinator `session_01AxkzwYqAvZUTbuVSdqqAjA` writes when both are in and holds its next step in
     `templates/views/data.js` until FC1 is merged, if told when FC1 starts.
  4. **The cleanup**, by the owner's seven answers (`docs/briefs/CL2-list.md` part 7): first move the 193 walk blocks that check something
     that stays off the old pages onto a dashboard made from a file; then delete the 25 built-in pages, the organization features, the test
     company Orveno and every example but Brenvo ("Only example data that remains is related to the Brenvo use case"), the weekly email, the
     saved months and the nightly job, a company's own KPI blocks and words, the editor's first design and old pictures, the old-names
     reader, and groups B and C. It changes `tools/check-served.js` everywhere, so it runs when no other worker adds blocks, and never on
     `ingest.js`, `documents.js`, `sources.js` while the data build is in them. The list of what is deleted goes to the owner first where
     the document marks "unsure".
  5. **The full walk** (the skill `full-walk`) on the test page and the link, and its fixes; then **the complete list of section 17** and
     the handoff; then section 19 (`docs/plan-editor.md` section 19) on the owner's word.
- **Waiting for the owner**: Brenvo on the phone (435: a screenshot of https://dtckit.pages.dev on the phone, its make and browser, and
  whether a private window shows Brenvo); the laptop-to-phone round trip (the host needs the bindings `STORE_OBJECTS` and `STORE_FILES`:
  `docs/access.md`, "The store's objects"; the six steps were given in the conversation: `npx wrangler deploy` in `objects/`, the Durable
  Object binding, an R2 bucket `studio-files` and its binding, then a fresh deploy); whether https://dtckit.pages.dev asks for a sign-in;
  DT4's four small calls (5341, 5342, 5343, 5347) and DT5's (the six sections a list of the table, not rows) if the owner wants one changed.
- **Known on main, for the full walk**: `tests.test_budgets` (dash.addBlock cube0 and sums 18 > 16); `tests.test_split` flaky ("execution
  context was destroyed", about 1 run in 3); walk blocks "The editing screen's frame" (the Hand chip folds into More) and "Spotlight while
  presenting" (the double click on a presented dashboard's tile); the data build's two (Present lists the source pages; U17 "Your data
  sources"); S14b and S6 flaky under load. From FX6: in a downloaded file read in the dark, living blocks keep their light colours.
- **The owner's rules added in part 9 (binding, with CLAUDE.md's)**: merge bug fixes whenever a fix is done, update the link, tell the
  owner; archive each worker once its pull request is merged; "One link for all"; effort by complexity (medium a small fix, high a broad
  change, xhigh a large rebuild or an audit) and "Feel free to use Fable whenever build complexity is high"; what runs side by side is the
  coordinator's call by the risk of two workers in the same code; status reports as tables, in plain words; every choice a selectable
  prompt with pros and cons (a prompt cut off by a restart is asked again); "Don't start fixing it now until I say 'complete'" for the
  walkthrough's observations.
- **Checked by part 10's coordinator at its start (22 December 2026, ~06:55 UTC)**: main 99f114b (#699); since the link's last update
  (06:33 UTC, by the data build's coordinator, after #683) only documents changed on main, so the link carries main's code; open pull
  requests: the data build's #684 (DA4c1), #686 (DA4h), #673 (DA3p2d) and the draft #657 (observation 462, the Boards plan's nine points,
  capture only, another session's); the data build runs workers DA4h, DA3d3, DA4a3 and DA3p2d; no section 17 worker runs; the walkthrough
  session still waits for the owner's answer on 474. Part 10's running log: `docs/history/handover-section-17-part10.md`.
- **Part 10, the owner's choices and what runs (22 December 2026, ~06:55 UTC)**: how to start: **"Two now, 464 described"**: TH-A (463, 472;
  worker `session_01Axkzwbbk7Th2Nts9LQG327`, branch `claude/s17-TH-A`, decisions 5480-5489, the standard model, high) and TH-D (469, 470,
  471; worker `session_01AxkzwaxaDYHY2iePFuE3PN`, branch `claude/s17-TH-D`, decisions 5490-5509, the stronger model, high) build side by
  side; TH-A owns `dlook.js` and the Dashboards and Data parts of `sections.js` and `portal.css`, TH-D owns `panel.js`, `ends.js`,
  `hero.js`, `present/` and `deckfile.js`. Meanwhile the coordinator says to the owner what 464 will show and asks its open questions;
  TH-B (464) starts after TH-A is merged. **474 answered: "The whole theme"** (written under 474), so TH-G is free to be built. **The band
  colour: "Yes, it stays"** (FX3 holds; no longer open). The walkthrough session cannot be written to while it is idle ("inactive
  session"); the answer on 474 was recorded by the coordinator. The merge of #700 (documents only) was twice refused by the session's permission check before the owner wrote; then
  **the owner's standing word (22 December 2026, ~07:00 UTC): "Every time a work session completes, the build, review, and manage the
  merge."** So for every worker that reports: the coordinator checks its build himself, reviews it, and manages its merge (pinned by its
  head), without asking each time; then the link, the worker archived, the record, the table for the owner. **The link checked byte for
  byte (~07:00 UTC)**: its version 1797921192-afa6 (06:33:12 UTC) holds exactly the page `python3 -m engine artifact` builds from main
  99f114b, inside the publisher's 531-byte wrapper. **Next free decision number: 5510.**
- **464, asked and answered (22 December 2026, ~07:05 UTC; the full text under 464 in `docs/observations.md`, "The owner's further
  choices")**: the owner was told what will be visible, then chose: the way back **"An entry in each row"** ("The theme's fonts" first in
  the Font list, "As the theme" in the Brand colour row); the app's fonts **"Both: titles and text"**; whose choice **"Yes, keep that
  split"** (the default theme the company's, Settings' colour and font per browser); an app that already has a company theme as default
  **"Stay Madav until chosen again"** (nothing changes by itself). TH-B is ready to be briefed; it starts when TH-A is merged.
- **An analysis session for the owner (22 December 2026, ~07:21 UTC)**: the owner asked for "a session where I want to give a task for
  that session to analyze and come back with some feedback and observations": `session_01AxkzwafFRfUnuawzUo47VG` ("Analysis and feedback
  with the owner", branch `claude/s17-analysis`, the stronger model, high). Read-only: it builds nothing, captures what the owner wants as
  observations from 476 on, and reports to the coordinator, who merges its notes. The task is the owner's to give there.
- **FX7 (22 December 2026, ~07:22 UTC)**: the owner chose "Reword it" in the data build's coordinator's session (read there by the
  coordinator): on a dashboard's editing screen the chart panel's button "Its figures / Edit the figures" (`templates/editor/dashpanel.js`)
  reads "Edit the figures in Data Factory", as the chart's three dots do since DA4h (#686, merged); a slide's chart keeps its words.
  Worker `session_01AxkzwYsKeZ6PRmwExnebMk`, branch `claude/s17-FX7`, decision 5510, the standard model, medium. Tell the data build's
  coordinator when it is in. **Next free decision number: 5511.**
- **Merged in part 10 (22 December 2026)**, each checked by the coordinator on the worker's head with main merged in, on the owner's
  standing word ("Every time a work session completes, the build, review, and manage the merge"):
  | Step | Pull request | Decisions | Record | What a person sees |
  |---|---|---|---|---|
  | TH-A (463, 472) | #706 (main 9e3195e) | 5480-5486 (one page, 5480) | `docs/briefs/TH-A-build.md` | a colour, corner, line or shadow set on the slides stays on the slides; a dashboard or table that follows takes only Basics' Brand colour and two fonts; Data's own rows Total colour, Bar colour, Title font, Reading font (`PORTAL.dlook.basics`, `--dt-tot`, `--dt-bar`, `--dt-title`, `--dt-read`) |
  | FX7 | #707 (main f157fdd) | 5510 | in the pull request | a dashboard chart's panel button reads "Edit the figures in Data Factory" (three languages, the three dots' own entry); a panel button's icon keeps its size where the words wrap (`.pn-btn svg{flex:none}`) |
  **The link**: version 34 (id 1797926136-cb95) from main f157fdd, updated by the coordinator with the session's own tool (the built
  `.artifacts/dtc-portal.html` sent as the page, the link's address given; its other files and what it declares are kept). Reading the
  link's version first costs much context (the page's start is returned): read it only when another session updated it since.
  **TH-A's calls, told to the owner, not yet confirmed**: with Figures "As the text" the Total stays in Basics' colour (5484); a tile's
  corner, line and shadow stay Dashboards', also round a table or list (5485); the ranked list left the Dashboards sample for Data's
  (5486); a chart of horizontal bars is the ranked list, so it takes Data's Bar colour; a figure colour set by hand in Dashboards shows
  in light only, as before (5482). Not checked by TH-A: hand-drawn tables on a dashboard with a theme; a browser without `:has()`.
- **Running (22 December 2026, ~07:55 UTC)**: **TH-D** (469-471; `session_01AxkzwaxaDYHY2iePFuE3PN`, `claude/s17-TH-D`, 5490-5509);
  **FC1** (started ~07:47 on the data build's word that DA4c1, #684, is merged; `session_01AxkzwXasg2BosGUa7rE55i`, `claude/s17-FC1`,
  5430-5439, the stronger model, high; it changes only the Formula card's code in `templates/views/data.js`, asks before `formula.js`,
  `register.json` or `core.js`; the data build's coordinator holds its steps out of that code until told FC1 is merged); **TH-B** (464;
  started ~07:52 after TH-A's merge; `session_01AxkzwbGUjf1gF9NszmGHEY`, `claude/s17-TH-B`, 5511-5535, the stronger model, xhigh; it
  builds the app's dress and the rule's rewording first and writes to the coordinator before the Hero's font rows, which wait for TH-D's
  merge since TH-D owns `hero.js`). Archived: TH-A's and FX7's workers. **Next free decision number: 5536.** Still to start: TH-C (466,
  467, 475; after TH-B, both in Settings' theme screen), TH-E (468), TH-F (473; beside TH-C), TH-G (474, "The whole theme"), then EN2.
- **The owner's choices of ~08:08 UTC (22 December 2026)**: **TH-A's five calls: "Keep all five"** (5482, 5484, 5485, 5486 and the
  horizontal bars taking Data's Bar colour are confirmed; no longer open). **FC1**: the card on a slide's and a dashboard's table is
  **"Own card: Build a formula"** (a card of its own right under the typed "Formula" card); the Data Factory column: **"Yes, a switch
  there too"** (the core table's new row `fcard`: slides, dashboards and data all `on`; on the sheet the card, its button and its menu
  entry ask `PORTAL.core.allowed("fcard", "data")`; it replaces DA4b's "no row of Admin Control" for the sheet). The worker was told it
  may commit the row; the data build's coordinator was told. **TH-B's four calls, building as its worker recommends, to tell the owner
  with its report**: another person's hand-set colour or font stays in that browser when someone else chooses the company's theme; the
  downloaded file's code is unchanged (a file downloaded while a theme dresses the app has that colour on its bar's buttons; 473 changes
  the file later); Settings' Font list keeps "Standard" under "The theme's fonts" and its group heading reads "The house fonts"; choosing
  the theme that already is the default counts as choosing it.
- **The data build's coordinator changed (22 December 2026, ~08:05 UTC)**: the fourth is `session_01AxkzwZz5yHTn9shkD6jDft` (branch
  `claude/data-coordinator-4`); write to it, not to the third (`session_01AxkzwYqAvZUTbuVSdqqAjA`), before any step touches its files.
- **464, readability (22 December 2026, ~08:12 UTC)**: TH-B's worker found the app unreadable with a pale brand (light face) and a very
  dark brand (dark face); the owner chose **"Mend the rule"** (written under the owner's choices of 22 December in `docs/observations.md`):
  built inside TH-B at the one rule (`PORTAL.brand`, its twin in `engine/company.py`, the canvas's tokens; about 60 small edits in the two
  stylesheets; Madav's blue unchanged). The data build's fourth coordinator agreed to FC1's row `fcard` in `register.json`; its #703 and
  #673 touch `data.js` elsewhere and `.claude/rules/data-page.md` (198 lines: FC1 must not add a line).
- **WR, the working rules by role: READ, NOT STARTED (22 December 2026, ~08:35 UTC; the owner: "Tell me what it would change and what you
  would ask before starting. Do not build yet.")**. The brief is `docs/briefs/WR.md` on the branch `claude/wr-brief` (a69a6f6; not on
  main), with the approved texts `docs/briefs/WR/AGENTS.md` and `docs/briefs/WR/handoff/SKILL.md`. WR1 (one worker, documents and one
  test): `AGENTS.md` at the root word for word; `CLAUDE.md`'s section "How the owner works with Claude" replaced by `@AGENTS.md` and a
  block "This project's settings"; the old section word for word into `docs/reference/working.md`; `.claude/rules/checks.md`,
  `.claude/after-compact.md`, the skill `merge-and-report` and `tests/test_rules.py` brought in line. **The owner's word on the skill
  `handoff`** (which `AGENTS.md` names and the repository did not have): "The text of the handoff skill is at
  docs/briefs/WR/handoff/SKILL.md on the branch claude/wr-brief. Copy it word for word in WR1." (`.claude/skills/handoff/SKILL.md`).
  WR2: each coordinator turns its handoff file into a status under 150 lines at its own next handover, the older blocks word for word
  into `docs/history/`. **Found by the coordinator and told to the owner**: the names check does not object to the text; the rule "Slides
  as close to the best presentation program" stands only in the section that moves, in no rule file, so it would no longer be loaded;
  the settings block has no approved wording (to be shown to the owner before the merge); "walkthrough session" means the full walk in
  the new text. **Still open, asked once, not answered (the prompt was closed by the owner's message; do not ask the same prompt
  again, raise each when WR1 is started)**: where the slides rule stays loaded (the coordinator's proposal: one line in
  `.claude/rules/editor.md`); when WR1 runs (proposal: after TH-D, FC1 and TH-B are merged, since they touch `tests/rules/retired.txt`
  and TH-B rewords another line of `CLAUDE.md`); which file "the slides round in the other account" reads. **The owner then (22 December 2026, ~08:40 UTC): "Start building WR1 after the three merge"**: WR1 is released
  and starts as soon as TH-D, FC1 and TH-B are all merged, not before; the settings block's wording is shown to the owner before the merge. **The owner's two further
  words (~08:42 UTC)**: "Put the slides rule as one line in CLAUDE.md, not in the rule file." (so the rule "Slides as close to the best
  presentation program as can be" stays loaded by every session, one line of `CLAUDE.md`, never in `.claude/rules/editor.md`); "No DTCKit
  session runs in another account now, so drop the line about the slides round." (WR1 writes no line for another account's round; that
  sentence of the brief is not built). All of WR1's open points are answered. **The owner then (~08:44 UTC): "Start the WR1 worker now, beside TH-D, FC1 and TH-B. Merge WR1 as soon as
  its overlaps with FC1 and TH-B are sorted, and tell the data build's coordinator before you merge."** WR1 runs: worker
  `session_01AxkzwYCXXRbst15Dg2v1qd`, branch `claude/s17-WR1` (it merges `claude/wr-brief` in, so the brief and its two texts come to
  main with it), decisions 5536-5538, the standard model, medium. The settings block's wording was written by the coordinator into the
  worker's brief and shown to the owner. Its overlaps: FC1 and TH-B add lines to `tests/rules/retired.txt`, TH-B rewords another line of
  `CLAUDE.md`; whichever merges later merges main in. **Before WR1's merge: write to the data build's coordinator
  (`session_01AxkzwZz5yHTn9shkD6jDft`).** **Next free decision number: 5539.** When it starts: tell the data build's coordinator before the merge; the worker's decision numbers from
  the next free one.
- **Observation 476, captured and merged (#709, main ba4733c; 22 December 2026, ~08:45 UTC)**: the owner's analysis session measured why
  the example's dashboard "How to" (12 tabs, 172 tiles, 93,781 records) freezes 9.5 s on opening and 0.6 to 1.2 s at each tab click; the
  whole in `docs/briefs/OB476-analysis.md` (its part 6 is for the coordinator). The owner: **"Capture the whole series"** (five steps:
  only what shows is drawn, the hidden work after the page shows; one draw a change; the columns' fast way and kept answers for every
  data source; endless animations only in view; "How to" a measured case with ceilings); the alerts, weather and story on opening
  **"Last reading, then refresh"**; the ceiling **"No freeze over 0.2 s"**; when: **"After themes, before EN"**. **So the order of what
  is next changed: the theme pieces (TH-B to TH-G), then 476's series (name it PF476-1 to -5), then EN2 to EN11.** Its steps are in the
  KPI engine's files (`templates/views/lib/widgets/reading.js`, `kpi.js`, `lines.js`, `templates/views/lib/kpihost.js`,
  `templates/views/sheet.js`, `templates/shell/views.js`, `tools/perf/`): none runs beside another worker in those, and the data
  build's coordinator is told before one starts (its workers are in `views/sheet.js` and `ingest.js` at times; told once already that
  the series is coming). The budgets hold counts, never times: the ceiling is held as counts and the time measured as
  `tools/perf/volume.js` measures. Open: why a new browser profile draws "How to" once and an older one five times; the link and a
  phone not measured. The analysis session (`session_01AxkzwafFRfUnuawzUo47VG`) stays open for the owner. **Next observation: 477.**
- **WR1 MERGED (#711, main 3f5b5dd; 22 December 2026, ~09:05 UTC)**: `AGENTS.md` is in force (the owner's text, compared byte for byte
  by the coordinator, as the skill `handoff`); `CLAUDE.md` is 110 lines (`@AGENTS.md`, "This project's settings" with the slides rule as
  one line, the top line now "Keep it up to date at the end of a session (a worker never)"); the old section word for word in
  `docs/reference/working.md` (49 of 49 lines); `checks.md` "Push and merge" by role; `after-compact.md` and the skills
  `merge-and-report`, `check-step`, `capture-observation`, `full-walk` point to `AGENTS.md`; `tests/test_rules.py` `test_agents`;
  decisions 5536-5538 (one page). The data build's coordinator was told before the merge and answered "merge it" (its #701 changes
  CLAUDE.md's table and merges main after). FC1 and TH-B were told what changed and merge main. **From here on a new worker's brief
  follows `AGENTS.md`, "Worker"**: it merges main before its first commit and before it reports, opens its own draft pull request and
  marks it ready, never edits the status, handoff or observations files; the workers started before (TH-D, FC1, TH-B) finish as
  briefed (they push, the coordinator opens the pull request). **Left as they are, told to the owner**: `merge-and-report` steps 5 and 7
  read for a direct session; `capture-observation` step 6 says one observation at a time also when built; `full-walk`'s opening says
  "before a session closes" for every session. **WR2 for this file is owed at this coordinator's handover**: this handoff becomes a
  status under 150 lines, every older block word for word into `docs/history/` (the skill `handoff`). **TH-D** reported at df5897a on an
  old main (99f114b) and was sent back to merge main, bring the walk blocks that came in since to its new ids and card names, and change
  the one name in `register.json` (allowed; the data build told). **Next free decision number: 5539.**
- **WR1b (22 December 2026, ~09:08 UTC)**: the owner wrote "follow WR1 recommnedations"; asked what was meant, the owner chose
  **"Both"**: the coordinator works by `AGENTS.md`, and the three skill wordings WR1 left alone are brought in line with it
  (`merge-and-report` steps 5 and 7 by role; `capture-observation` step 6: one at a time while capturing, a coordinator builds in
  parallel; `full-walk`'s description and opening by role). Worker `session_01AxkzwaxYjt4No9yiBTQ3nR`, branch `claude/s17-WR1b`,
  decision 5539, the standard model, medium; the first worker briefed by `AGENTS.md`, "Worker" (it opens its own draft pull request).
  The changed sentences, before and after, are shown to the owner with the merge's report. **Next free decision number: 5540.**
- **WR1b MERGED (#713, main f2be383; 22 December 2026, ~09:12 UTC)**: the worker's own pull request, checked by the coordinator (only
  the three skills and decision 5539; the rule tests; the site unchanged): `merge-and-report` (description, steps 5 and 7),
  `capture-observation` step 6 and `full-walk` (description, title, opening) say it by role. The worker archived. **Open, the
  owner's**: `AGENTS.md` says of a walkthrough session both "deal with what it finds" and "reports what it finds" (who fixes: asked);
  still saying "at a session's end" for everyone: `check-step` (description, line 10), `.claude/rules/checks.md` lines 31 and 32,
  `full-walk` step 6. **The link**: the data build's coordinator updated it after #673 (version id 1797930329-7992, main 183bc7b) and
  is its last writer; read its version before the next update. **TH-D** is at 7385961 with main merged in; the coordinator's check runs
  (the whole unit suite, fifteen walk blocks, screenshots looked at).
- **WR1c (22 December 2026, ~09:16 UTC), the owner's two choices**: who fixes what the full walk finds: **"It reports; fixes go to
  workers"** (with a coordinator the walkthrough session reports and the coordinator hands each fix to a worker; with none it fixes them
  itself): `AGENTS.md` changes in those two places only ("...and report what it finds"; the Walkthrough section's line becomes two); the
  four last places that say it for every session: **"Yes, in one small piece"** (`check-step` description and line 10,
  `.claude/rules/checks.md` lines 31 and 32 with the reference, `full-walk` steps 5 and 6). Worker `session_01AxkzwZ1m9odWuKR7wUMwFU`,
  branch `claude/s17-WR1c`, decision 5540, the standard model, medium; it opens its own pull request. **Next free decision number: 5541.**
- **Merged ~09:20 UTC (22 December 2026)**: **WR1c (#717, main 96e0b66; decision 5540)**: `AGENTS.md` says a walkthrough session
  "report[s] what it finds" (to the coordinator, who hands each fix to a worker; with none it fixes them itself and reports to the
  owner), 98 lines; `full-walk` steps 5 and 6, `check-step` (description, line 10) and `.claude/rules/checks.md` lines 31 and 32 say it
  by role; the worker archived. Found by it and NOT changed (for the later rule-files brief or the owner's word): `full-walk`'s
  description "and fix what it finds" and its step 2 "Publish the artifact"; `check-step` lines 9, 10, step 8 and its last line
  (publish, say it is ready); `merge-and-report` step 1 "published as the artifact" before the merge; `swap-in-data` ("one worker
  session" that walks, republishes and tells the owner). **The analysis session's second notes (#716, main 586581c)**: 476's open point
  found: "How to" is drawn once or five times by whether the home's cards that borrow another dashboard's figure are in view at the
  app's start (each wakes that whole dashboard: nine boards at the start, or four made one by one at the opening); a ninth cause, for
  step 2 of the series (a borrowed figure asks the other dashboard's data, never its board: `widgets/heads.js` `wake`,
  `widgets/model.js`, `views/sheet.js` `PORTAL.sheetWake`); `docs/briefs/OB476-analysis.md` part 3a. **TH-D** pushed 64fe070 (main
  f2be383 merged in; against the state under check only two lines of `tests/test_dlook.py` differ outside documents); the coordinator's
  check: build, tokens, nine component checks, nineteen walk blocks (TH-D, TH-A and DT3 on both pages) all pass, screens looked at;
  the whole unit suite still runs. **Next free decision number: 5541.**
- **TH-D MERGED (#718, main 95b4542; 22 December 2026, ~09:27 UTC)**: observations 469, 470, 471; decisions 5490-5503 (one page, 5490);
  record `docs/briefs/TH-D-build.md`. One card "Background" (`templates/editor/ground.js`, the card id `bg`; rows `ed-bg-kind`,
  `ed-bg-c`, `ed-bg-pic`, `ed-bg-fit`, `ed-bg-a`, `ed-bg-back`) on the Hero, the three pages, a presentation's own cover and closing and
  a single slide; the gradient kept in the picture's place (`ground.pic.g`); one order of cards (the card table's row `tpage`: follow,
  bg, pwords, colours, faces, sizes, areas, tiles, anim, move, end, theme; the band's row `hero`: hfollow, bg, hsize); "Ground" reads
  "Background" on the editing screen. Checked by the coordinator on its head with main merged in: a fresh build, tokens, nine component
  checks, the whole unit suite (655, the one known failure), nineteen walk blocks, screens looked at. The worker archived; TH-B and FC1
  told. **Its calls, told to the owner, not yet confirmed** (section 3 of its record): a background is one of the four kinds (a gradient
  takes a picture off and the reverse); five presets on all four places, the band's own five untouched; the row "Stops" keeps its name;
  on a single slide the card stands after Theme; "Back to the house look" only at the main page's foot; a first gradient runs from the
  colour to a tint of the brand; the main page's second line "<theme> · designed here"; Spanish "Eliminarla"; a cover or closing from
  the theme's own file shows the shared cards but no Background. **For the owner to decide**: "Ground" outside the editing screen (the
  show's option "Ground of the slide", `templates/present/shapes.js`; the Templates screen's sentences). Not walked: "Apply to all
  slides" with a gradient. Known on main, not from it: RN1 check RN1c on a phone. **The link**: the data build's coordinator, its last
  writer (1797930329-7992), was asked at ~09:28 UTC to update it from main 95b4542; if it cannot, the coordinator does (the built page
  stands ready in the session's scratch folder).
- **Started ~09:29 UTC, each briefed by `AGENTS.md`, "Worker" (its own draft pull request)**: **TH-F** (473; `session_01AxkzwX7KiaDdqqdnoQLwaN`,
  `claude/s17-TH-F`, 5550-5564, the standard model, high; owns the section `file` of `sections.js`, `footHtml` and `fileBar` of
  `shell/views.js`, Settings' row Web and foot); **TH-E** (468; `session_01AxkzwZypMid8M2494r2gSF`, `claude/s17-TH-E`, 5541-5549, the
  standard model, medium; owns the logo's gates and rows); **TH-G** (474, "The whole theme"; `session_01AxkzwX89aWenJKzj7A6PK9`,
  `claude/s17-TH-G`, 5565-5574, the standard model, high; owns `preview` of `editor/head.js` and `present/export.js`; its order Hero,
  Dashboards, Slides, Data). **Running, five at once**: FC1, TH-B (its Hero part now, on TH-D), TH-F, TH-E, TH-G. **Still to start**:
  TH-C (466, 467, 475) after TH-B and TH-G (Settings' theme screen, the rail's and the overview's order); then 476's series; then EN2.
  **Next free decision number: 5575.**
- **TH-F MERGED (#720, main 54249f4; 22 December 2026, ~10:22 UTC)**: observation 473; decisions 5550-5557; record
  `docs/briefs/TH-F-build.md`. Every downloaded file: no logo in its bar, no "Created by", no "File made", deleted from the codebase
  (with `assets/app/mark-full.png` and step PF10's "Made with ...; all rights reserved"); the foot one line (the date; "Copyright <year>
  Madav PLLC" from `foot.rights`); a card "The foot" (About, Website, Rights, up to six links) in a theme's section Downloaded file (the
  card table's row `tfile`); Settings' row is "Web address"; words typed before are carried once into the default theme (`siteCarry`,
  `footInto` in `templates/shell/themes.js`); links side by side; no sideways scroll. Checked by the coordinator on its head (main in
  it): a fresh build, tokens, seven component checks, the whole unit suite (657, the one known failure), thirteen walk blocks (its own
  and DT4 on both pages), the screens looked at. The worker archived; the data build's coordinator asked to update the link. **Its
  calls, told to the owner, not yet confirmed**: slides as a web page get no foot, as before; a PDF report of pages in several themes
  takes the foot of its last sheet's theme; Follow Basics lets the typed words go (Undo brings them back); with Standard as the default,
  words typed in Settings become a theme "My theme", set as the default, the front page looking the same. Limits: a file keeps the date
  in the language it was made in; the band in a file still shows whatever logo the theme's Hero holds.
- **Under the coordinator's check (~10:25 UTC)**: **FC1** (branch `claude/s17-FC1`, head c2596fc, no pull request by its old brief:
  the coordinator opens it): build, tokens and seven component checks pass; its walk blocks and the whole unit suite run; after them
  main (TH-F) is merged in and the quick checks run again. The row `fcard` as committed: after `lvs`, caps `deck:fcard`, `dash:fcard`,
  Spanish "Crear una fórmula"; `templates/fcard.js` is the shared card, `FCD` the sheet's host; found beside it, not fixed: the walk's
  N15c block has a timing race of its own; on a phone a tap on a cell of a chosen table takes no cell in use (on main too). **TH-E**
  (#723, head 65ec49f; decisions 5541-5548): the logo's one rule rewritten to read tag by tag (`templates/filelook.js`, the same text
  in `functions/api/store.js`, held equal by `tests/test_doors.py`; 51 hostile logos in `tools/logo-corpus.mjs`), `templates/logostill.js`
  for the still; told to merge main after TH-F, then the coordinator checks it. Its calls for the owner: an SVG given to the band is now
  cleaned too (5542); the PDF report prints the finished still too (5547); try the owner's own animated logo file once. **Still
  building**: TH-B (the Hero's part on TH-D) and TH-G (its form confirmed: one full-screen read-only view, the four keys on top; the
  section Hero has no Preview button of its own, a limit). **Next free decision number: 5575.**
- **FC1 MERGED (#725, main 5ad9e74; 22 December 2026, ~10:45 UTC)**: decisions 5430-5439; record `docs/briefs/FC1-build.md`. The card
  "Build a formula" on a slide's and a dashboard's table, right under "Formula" (`templates/fcard.js`, one code with the data sheet's;
  the sheet's host `FCD` in `templates/views/data.js`; the card id `tfc`, the core row `fcard` with switches on Dashboard, Slides and Data
  Factory). Checked by the coordinator with main merged in: a fresh build, tokens, seven component checks, the whole unit suite (656,
  the known failure), eight walk blocks (FC1 on both pages; the data build's two formula blocks unchanged), and the quick checks again
  after TH-F's merge. The worker archived; **the data build's coordinator told that its steps may go back into the Formula card's
  code**, and asked to update the link. **Its calls, to tell the owner**: the cells a formula names are outlined on a slide's table
  while the card holds it; "Every function" begins in the card Formula's field on a table; one sentence in the existing Help entry in
  place of a second entry; switched off on Data Factory with the sheet's panel open, the card's section hides in place. **Found beside
  it, not fixed**: the walk's N15c block has a timing race of its own (it reads what was kept 420 ms after a change); on a touch screen
  at phone width a tap on a cell of a chosen table takes no cell in use, on main too. **In the coordinator's check**: TH-E (#723, head
  18239eb with TH-F in it; five hostile logos of the coordinator's own came out clean; its walk blocks and unit suite run; then main
  with FC1 is merged in). **Building**: TH-B, TH-G (its draft pull request is #721).
- **TH-E MERGED (#723, main 8ba4103; 22 December 2026, ~11:05 UTC)**: observation 468; decisions 5541-5548; record
  `docs/briefs/TH-E-build.md`. A slide's logo box and the logo in Basics take a logo made as a web page and an animated SVG, GIF, PNG
  or WebP (up to 3 MB; about 500 KB on a single slide); one rule reads it tag by tag and writes one standalone SVG shown by an image
  (`PORTAL.filelook.htmlLogo`, `logoSrc`; the same text in `functions/api/store.js`, held equal by `tests/test_doors.py`; 51 hostile
  logos in `tools/logo-corpus.mjs`); a still of the finished logo in a downloaded presentation file and in the PDF report
  (`templates/logostill.js`). Checked by the coordinator: a fresh build, tokens, nine component checks, the whole unit suite (658, the
  known failure), eleven walk blocks (its own on both pages), five hostile logos of his own (all clean), and after FC1's and #704's
  merge the quick checks and its block again. **Caught at the merge**: with FC1 in, `.claude/rules/canvas.md` stood at 200 lines (the
  limit is under 200); the worker moved its rule line into `.claude/rules/themes.md`. **Rule files near their limit: `canvas.md` 199,
  `data-page.md` 198: a step that adds a line to one must fold it into a line of its own or put it in another rule file.** The worker
  archived; the data build's coordinator asked to update the link. **Its calls, to tell the owner**: an SVG given to the band is now
  cleaned too (5542); the PDF report prints the finished still too (5547); a logo drawn by its page's script does not play; the
  owner's own animated logo file was not in the repository to try. **In the coordinator's check**: TH-G (#721, head 9ed4d5b; the
  Preview opened by the coordinator in light, dark and at 390: right; its walk blocks and unit suite run). **Building**: TH-B.
- **TH-G MERGED (#721, main d5ac239; 22 December 2026, ~11:20 UTC)**: observation 474; decisions 5565-5570; record
  `docs/briefs/TH-G-build.md`. Preview in a design theme opens one full-screen read-only view (`templates/editor/preview.js`): the
  band, a sample dashboard, the slide pages and Data's sample, in the order Hero, Dashboards, Slides, Data (**written once:
  `themeOrder()` in `templates/editor/sections.js`, for 467 to share**), four keys on top, Esc or the cross to shut it, the editing
  screen as it stood; a page's transition or animations play once in view, Play again; the show's old theme Preview deleted
  (`specialBox` shared). Checked by the coordinator: a fresh build, tokens, six component checks, the whole unit suite (658, the known
  failure), eleven walk blocks (its own, 77 checks, on both pages), the Preview opened in light, dark and at 390; after merging main
  (TH-E, #704) by hand the walk's TH-E and TH-G blocks were rebuilt whole from each side (the merge had split them:
  `node --check tools/check-served.js` caught it), then its block and TH-E's on both pages and the show's Preview and cover blocks
  again. The worker archived; the link asked of the data build's coordinator. **Its calls, to tell the owner**: one page to scroll,
  not a slide show; Data's part shows the ranked list beside the table; Downloaded file is not in Preview; only a transition the theme
  itself sets plays; the cover says "Your name" and today's date. **Limit**: the section Hero has no Preview button of its own (a
  small follow-up after TH-B if the owner wants it); with reduced motion nothing plays. **All of the walkthrough's pieces but two are
  merged**: left are TH-B (464; building, its record written at ~11:00 UTC) and TH-C (466, 467, 475; to start when TH-B is merged).
- **Sessions still open**: the owner's capture session `session_01AxkzwaswRWvGQbmvQSZYRF` (`claude/s17-observations`: merge its notes when
  it reports); the walkthrough session above; the data build's coordinator `session_01AxkzwYqAvZUTbuVSdqqAjA` (write to it before any step
  touches `templates/core.js`, `register.json`, `ingest.js`, `sources.js`, `views/data.js`, `shell/documents.js`, `formula.js`, `grid.js`).
- **Next free decision number: 5510** (5430-5439 are FC1's; 5480-5489 TH-A's, 5490-5509 TH-D's). Next observation number: 477 (476 is the analysis session's; check `docs/observations.md`
  on main before writing one).

**PART 9: section 17's coordinator in the new account (started 20 December 2026, ~17:10 UTC; `session_01Axkzwa9QKeJzBVSHkBQuX4`,
branch `claude/brave-mayer-wj0alp`).** Workers report to this session. Its running log: `docs/history/handover-section-17-part9.md`.
- Start state: main d39773e (#504). `claude/s17-DRV` checked: everything it holds is on main already (its own copy of
  `docs/briefs/DRV-build.md` carries a committed conflict marker; main's copy is right, with the brand name taken out); nothing merged.
- **The main link** (21 December 2026, the owner chose "New main artifact"): https://claude.ai/artifact/6U1MCtC7kwLZYehUKNJ8RF (slug
  `2c42fd61-d9e9-4dd9-86c4-4ea19dc56572`, `portal.config.json` `pages.index.artifact`; the old account's link is in `retiredArtifacts`), first
  version from main 03778f1 with the example served unpacked and the capabilities declared. The preview below stays the test page.
- **The new preview** (this account): https://claude.ai/artifact/XE4iMSt6GgiibBF4BTg7qK (slug `f4c51df4-7768-4d25-998e-268b9b4ea182`),
  from main d39773e, version 1797786825-8776; the example served unpacked (the publish skill, step 3, now says how); the capabilities of
  `portal.config.json` declared. The served copy passed the walk block "NV1: the example every browser gets". The old account's preview and
  main link are not reachable; the main link (`portal.config.json` `pages.index.artifact`) is to be replaced once S19 is merged.
- **S19 merged** (#570, main a28ac54, 21 December 2026 ~02:22 UTC; worker `session_01AxkzwXgiQNei4YCmChKmi6` archived): the whole walk on the test page runs end to end (3666 ok, 0 FAIL); record `docs/briefs/S19-build.md` (decisions 4950 to 4953), its three choices for the owner there. Left for the data build (DA3c4a): the walk block "U17: Your data sources" stops at a source's link (`#data-k-<source>`, no `PORTAL.docsKind`), and the Present window lists the five source pages among the slides.
  The owner's capture session `session_01AxkzwaswRWvGQbmvQSZYRF` (branch `claude/s17-observations`): 437 to 448 captured, 438 merged (#541); 441 merged (#564).
  439 merged (#544); 440 merged (#555). 448 (an empty tab's box narrow) merged (#559); 442 to 447 (iPad) captured, questions with the owner. The preview (no longer updated) is at version 1797888133-10b1 and the main page at 1797888136-8070 (main 60f57ef, DT1 in it; both serve `example/brenvo.v` beside the example).
  **The owner (20 December 2026): "Make sure to merge bug fixes whenever a fix is done."** A bug fix merges as soon as its targeted
  checks pass, then the preview is updated and the owner told.
  436's delete answer captured ("Allow complete delete if user doesn't want it").
- **Running since 21 December 2026 ~02:31 UTC** (the owner chose "Six workers at once" for 442 to 447, and S19's three recommended options): workers on Opus at medium,
  each reporting here, not merging: 442 merged (#578, worker archived); 443 merged (#580, worker archived); 444 merged (#582, worker archived); 445 merged (#584, worker archived)
  (`claude/s17-OB445`, 5130-5139); 446 merged (#574, worker archived); 447 merged (#576, worker archived); S19b merged (#587, worker archived: the walk's own short list of 82 blocks for the app page and the preview,
  `tools/walk-app.json`; a long top-bar note wraps on a phone; 4952 kept by the owner). **All seven are merged; none running.** Each merges as its report passes the targeted checks.
- **Running since 21 December 2026 ~04:41 UTC**: 436 merged (#595, worker archived: Brenvo for every user in every browser, a newer example reaches
  every browser through `example/brenvo.v`, a delete for good in that browser; decision 5180); 449 merged (#599, worker archived: a phone's pager on the bar; a dashboard's
  title-row tools on a tablet's head; decisions 5170 to 5177).
- **Started 21 December 2026 ~05:30 UTC** (the owner chose "Both in parallel"), **both merged, nothing running**: FX1 merged (#605, main 41de978,
  worker archived; branch `claude/s17-FX1b`, decision 5190: U7, PT1 and H2 each held an outdated expectation in `tools/check-served.js`, the app unchanged); DRV1 merged (#603, main 25062a6, worker archived: `docs/briefs/DRV-build.md`
  part 1, Keep my work saves a large data set by the drive's resumable way, decision 5200; the owner's round trip at the app's own address,
  step 4, still to do). FX1 pushes to `claude/s17-FX1b` (`claude/s17-FX1` holds an older unmerged commit 0e5c060e of 18 December, left as it is). DRV part 2 waits for the owner's answers.
- DRV2 merged (#611, main dcb6c7e, worker archived; decision 5210): dashboards follow the person through the shared store (kind `dashboards`), their data
  as the person's files (8 MB parts), Recently deleted and a delete for good reach the other device, a cleared browser signed in gets them back, the example
  never sent. For the owner's round trip the host needs `STORE_OBJECTS` and `STORE_FILES` bound. 435: the owner checks the phone.
- HT8s merged (#616, main 6654b43, worker archived; decision 5230; the owner chose "Steady HT8 check"): HT8's check "Both slides move: quick presses…"
  reads at a moment when the show has ended and no page is laid out off screen, in the same call as the wait; only tools/ and docs changed.
- **Running since 21 December 2026 ~16:05 UTC** (the owner: "Start building all five", observations 450 to 454, captured in #624): OB450
  `session_01AxkzwZNiV51uPRVTHzaAKe` merged (#627, main 8a845da, worker archived; 5240-5246: a tap filters at once; one close rule `PORTAL.away`, work panels stay);
  OB452 `session_01AxkzwZNT78vaL2CXN4eLC9` merged (#631, main 6c694db, worker archived; 5250-5252: a solid top bar on phone and tablet; the band's glow
  hidden on a tablet, a computer keeps it, the owner's call; 454 as "Centred, page still": `PORTAL.popMid(card)`, the band's panel with a live preview).
  OB455 `session_01AxkzwX98N7mzoSZ9JbAA7Y` merged (#635, main 2fdf554, worker archived; the owner via the capture session: "Build 450 to 456 now"):
  455 every body-level pop-up holds the page still and scrolls itself (`PORTAL.popMid.sync`, 5260; a phone's windows still rise from the foot,
  work panels stay docked); 456 "Lighter panel, dim page" (`pop`, `popLine`, `veil` in the house theme, 5261). Left: menus inside a view do not hold
  the page on a computer; the bar not dimmed behind Settings; an empty Needs attention ~10 px tall (main too). **Nothing running.** 455 and 456 (pop-ups) asked in the capture session; the owner: reviewed across the application.
  DRV2b merged (#629, main f3994d7, worker archived again): `tests/test_objects` passes again (mine.js syncs only from the storage's seam for the
  dashboards' own names, never on a shared list; the test expects KINDS with dashboards).
  Numbering: the capture session's 450 to 456 kept; #552 (another session, open) also says "Observation 450": renumber it when it merges.
- **Before section 19, the owner's plan (21 December 2026, ~19:00 UTC)**: the owner asked for a plan to finish section 17; chosen:
  cleanup "Files and unused code"; design themes (430, `docs/briefs/DT.md`) "Before section 19"; Norvelo faults 14 and 15 "Check, fix if
  still there"; the band's glow "Remove on computer too". The plan: (1) small fixes (the glow on a computer; faults 14 and 15 checked) and the
  cleanup's files list in parallel with DT1, the owner's tests 435 and the round trip alongside; (2) DT2 to DT5, each merged as it lands;
  (3) the cleanup's unused code after DT (so the two do not touch the same code at once); every deletion listed for the owner first;
  (4) the full walk and its fixes; (5) the complete list of section 17, the handoff, then section 19. Waits for the owner's "start building".
- **State at ~21:25 UTC, 21 December 2026.** Merged since 19:50: the chart colour card's `by: anchor` (#646, found by EN1); EN1's audit
  `docs/briefs/EN1-audit.md` (#647); 460 (#648, OB460, 5370-5374); DT1 (#649, 5300-5305: a theme's editing screen with Basics and Slides).
  **The owner (~19:50 UTC): "Based on the complexity of work, assign the effort if it requires higher extra availability."** Medium for a
  small fix, high for a broad change, xhigh for a large rebuild or an audit.
  **The owner on EN1 (~21:00 UTC)**: when "After themes, before cleanup"; how far: "I want a list, and I would like to review and brainstorm.
  Some of them may need to remain independent, so let's decide one by one. I would prefer having a dedicated worker session to review this
  with me" (the review session below); Rename "Type in place everywhere"; A new chart "Same cards as right panel".
  **The owner (~21:25 UTC), on the Studio links differing and changes resetting after merges**: "One link for all": every session updates
  only the main page https://claude.ai/artifact/6U1MCtC7kwLZYehUKNJ8RF after each merge (the data build's coordinator told); the preview
  https://claude.ai/artifact/XE4iMSt6GgiibBF4BTg7qK is no longer updated (last version 1797888133-10b1, main 60f57ef). And "Fix it now" (FX3).
  **Merged since ~21:25 UTC**: FX2 (#653, 5280-5282: the band's glow gone everywhere; a missed budget drawn red; a cross on each activity
  line); 457 (#655, 5270-5277: every window and the band's panel shut on a press outside, "Keep and close"; Escape by PORTAL.away); capture
  notes 461 (#651: the built-in pages, the organization features and the first company's example deleted in the cleanup after the design
  themes; the owner answered EN1's five questions there too). #552 merged as observation 462 (the numbering clash solved). Main page
  1797889573-c23a (main 383723b); the data build's coordinator now updates the main page too.
  **The owner (~21:45 UTC): "Feel free to use Fable whenever build complexity is high."** So a large or delicate build runs on the stronger
  model; the rest on the standard one at an effort by complexity.
  **FX3 merged (#658, main c2770a3, worker archived; 5380-5382)**: the band's colour showed the default because the start opened the home
  without waiting for the band (a save then replaced it; the owner: on a computer, also after closing the browser); records inside the
  artifact kept once for the origin (`<kind>|artifact`, never deleted unread); a newer example keeps a dashboard the person changed. Main page
  1797891389-60e6. The data build told: new keys use `TAIL`. The owner to close old tabs of the artifact once.
  **458 merged (#662, main 1b83326, worker archived; 5400-5416)**: the band's pencil opens the slide's editing screen with the band alone
  (`PORTAL.editor.open({ mode: "hero" })`, `templates/editor/hero.js`); its objects are the canvas's with the one card table; heroCard, heroPane,
  the band's own tools, menu, keys and `PORTAL.filelook.place` deleted; the record `hero` v2, old bands carried once (`PORTAL.filelook.carry`);
  a file keeps drawing its band. Left for the owner to know: arranging is on the full editing screen (the home's documents not seen under it);
  the band's "picture or icon" box menu is gone (Picture and Icon on the insert bar). Main page 1797899736-1ffe. DT2 started on the stronger model.
  **DT2 merged (#665, main 0133a2c, worker archived; 5310-5319)**: each design theme holds its own band (the default's stays the record
  `hero`, a waiting theme's inside its `theme:<id>`); the Hero section in a theme's editing screen; Settings' cards show band and cover;
  New, Duplicate, Delete and Make default carry the bands; a backup carries them. Main page 1797903090-0f40. DT3 started on the stronger model.
  **FX4 merged (#668, main ff05123; 5420-5422)**: the band's ground keeps its own five presets (the review's row 9, "Keep the band's own");
  the show's list shows its section names; a presentation shown from its three dots lists the slides that play. Main page 1797905317-1cc1.
  **The owner on DT3 (~02:00 UTC): "No band on dashboards"**: a dashboard's page gets no band; DT3 hands over which theme's band it carries,
  the downloaded file shows it in DT4. DT3's other two defaults taken by the coordinator (the Theme row becomes `thDrop`; nothing changes by itself).
  **FX5 merged (#670, main c3c43b8; 5423)**: since 451 an arrow in the show shut its Transitions and Options; `PORTAL.away.open` takes
  `stay` for those two. HT8's and "a downloaded HTML presentation"'s blocks run to their end again. Main page 1797908284-dba7.
  **The engines review finished and merged (#652, main 1e5b776; reviewer archived)**: all 26 rows decided (`docs/briefs/EN1-audit.md` parts 8
  and 9). Plan, after DT5 and before the cleanup, each merged as it lands: EN2 menu + theme dropdown (high); EN3 small cards, panels,
  transitions (high); EN4 rename (medium); EN5 lists (high); EN6 windows (high); EN7 a chart's options + ideas (xhigh); EN8 rows in windows +
  start tiles (high); EN9 message, notices, click again (medium); EN10 drag + pages to present (high); EN11 pictures, card, bars, helpers
  (medium). Order: EN2 first; EN3 with EN4, EN5 with EN6; EN7 after EN5 and EN6; EN8 after EN6; EN9 before EN10; EN4 and EN11 not at once.
  **DT3 merged (#674, main e24d9a0; 5320-5332)**: a theme's rail Basics, Slides, Hero, Dashboards, Data; a dashboard's theme by `thDrop`
  ("Manage themes…" last); dashboards and data dressed through `PORTAL.dlook`; no band on a dashboard's page (the owner's choice); the rule
  "a design theme changes the slides only" rewritten in the owner's words (CLAUDE.md's line too). Main page 1797911711-8889. DT4 started.
  **For later in this round (the data build, 22 December)**: the click-to-build Formula card stands on the Data Factory's sheet; the owner
  chose "Data Factory now, slides later", so bringing it to a slide's or a dashboard's table is a step of this round
  (`docs/reference/data-page.md`, "Formulas by clicking"); `templates/formula.js` holds 57 functions.
  **The owner (22 December 2026, ~04:40 UTC), on what runs side by side**: "if you find it's a risk, I will leave it to you, but if you feel
  any sessions can run in parallel, I will let you manage that." So the coordinator decides what runs beside what, by the risk of two workers
  changing the same code. Started beside DT4: CL2 (the cleanup's list, read-only). **Held on purpose**: FC1 (the Formula card on a slide's and
  a dashboard's table, decisions 5430-5439 reserved, prompt in the part 9 log's words below): started and stopped within a minute, nothing
  pushed, because it moves code out of `templates/views/data.js` while the data build's workers are in that file. **The data build's third
  coordinator is `session_01AxkzwYqAvZUTbuVSdqqAjA`** (branch `claude/data-coordinator-3`; the second has stopped); asked, it answered
  (04:42 UTC): none of its steps changes `fcSec` or its state; hold the move until its DA4b2 and DA4c1 are merged; it writes the minute the
  second is in main, and holds its next step in that file until FC1 is merged if told when FC1 starts; the move stays this round's. So:
  start FC1 on that message, and tell that coordinator at once. The EN steps stay after DT5 (they and DT4/DT5 change the same editor and
  home code).
  **DT4 merged (#680, main 03d06e5; 5340-5347; worker archived)**: a dashboard downloaded as HTML wears the band of the theme it wears
  (none or House: the default's); a sixth section Downloaded file (The band, Dashboard's name, Foot). The worker's own calls, told to the
  owner: 5341 the PDF report wears the same band; 5342 "Every block in one file" keeps the default's band; 5343 the name in the followed
  theme's Title font; 5347 the rail 84 px wide. Main page 1797915443-8d15. DT5 started on the stronger model. Failing on main too, for the
  full walk: "The editing screen's frame" (the Hand chip folds into More), "Spotlight while presenting" (the double click on a presented
  dashboard's tile).
  **CL2 merged (#682, main aca4d04; worker archived): the cleanup's list `docs/briefs/CL2-list.md`, nothing deleted.** Group A (461: 126
  files, ~13,000 lines; 223 of the walk's 361 blocks open an old page, 193 of them check something that stays), B (papers and pictures), C
  (unused code). **The owner's seven answers (22 December, ~05:15 UTC; in the document's part 7)**: real figures "Delete them now" (CL3);
  the old pages "Move checks first, then delete"; **"Except Brenvo, delete all other example pages... Only example data that remains is
  related to the Brenvo use case"** (Orveno and every other example go; replaces decision 4896 for what is not Brenvo's); the weekly email,
  saved months and nightly job "Delete them"; a company's own KPI blocks and words "Delete both"; the editor's first design, old logos and
  records "Delete them all"; the old-names reader "Delete it now". The cleanup itself runs after DT5 and the EN steps, the checks moved first;
  it must not run on `ingest.js`, `documents.js`, `sources.js` while the data build is in them.
  **Engines review, row 12 (the owner: "The dropdown everywhere")**: DT3's theme menu is the existing `thDrop`; `themeTiles` and `slThemeRow`
  go in the EN step; no new use of them in DT2 or DT3 (`docs/briefs/EN1-audit.md` part 8, draft #652).
  **The owner (~21:35 UTC)**: "Band color issue was fixed, and I see that issue again"; asked, "My band colour reset": FX3's reset problem, told to FX3.
  | Running | Session | Branch, decisions | Model, effort | What |
  |---|---|---|---|---|
  | (none: DT5 merged #692, FX6 #689, CL3 #691; see the START HERE block above) | | | | |
  Next: DT2 (after 458; the stronger model), DT3 (high), DT4 (medium), DT5 (high), decisions from 5310; then the EN steps the review
  decides; then the cleanup's unused code; then the full walk. For 458/DT2/DT3 (EN1): the band's ground uses the editing screen's gradient
  rows, its own menu and keys go; a theme is renamed through `PORTAL.inplace`; a dashboard's theme menu is the existing `thDrop`.
- Known failures on main: the Present window lists the five source pages among the slides, and U17 "Your data sources" stops at a source's link (both the data build's, DA3c4a); load flakes in S14b and S6 (HT8's steadied by HT8s, #616). U7, PT1 and H2 mended by FX1 (#605).
- Pending, in the owner's order: (1) S19, done (#570); the main link, done; (2) observation 436, done (#595)
  (ask its delete question first); (3) `docs/briefs/DRV-build.md` and observation 435; (4) `docs/briefs/DT.md` on the owner's "start".

**Design themes as one place (observation 430): approved, to start in a new session.** The owner: "Design theme proposal is good. Can you
include this as part of the handoff? I will start that in a new session in a new account." The whole proposal, the owner's four choices,
the approved mock's three screens in words, where the code stands, the rules and a first cut of steps DT1 to DT5: `docs/briefs/DT.md`.

**START HERE: section 17's coordinator, part 8, handed over to a new Claude account (20 December 2026, final at ~05:20 UTC; read the section END OF PART 8 first, then FINAL STATE).** The owner moved to
a new account (the old one's credit ran out), so the old account's sessions and artifacts may be gone. Read
`docs/history/handover-section-17-part8.md`, its section **FINAL STATE** first: main at handover (575712bc, #462), the open branches
(`claude/s17-BX7` observation 432 urgent: the example's dashboards vanished from the owner's preview; `claude/s17-BX6` 363;
`claude/s17-CS1` 393/395/396/398, then 431 and 366), what to do first (merge each branch's finished work by the targeted checks, restart the
unfinished as workers in the new account, publish a new preview), what waits for the owner (430: design themes as one place, mock approved,
"start building" after S19; the load test; host settings), then S19 (`docs/briefs/S19.md`). The owner's newest observations (357, 430 to
432) are in `docs/observations.md`. Every older brief and handover (parts 1 to 7) is on the coordinator's documents-only branch
`claude/charming-clarke-hi2dzl` (its own history; never merge it with main).


**Step NV1 built (20 December 2026, worker `session_01R7sWUKZHAzm1ZH6smpnXcK`, branch `claude/s17-NV1`, brief `docs/briefs/NV1-build.md`,
decision 4910; not merged, waiting for section 17's coordinator)**: the fictional company, renamed Brenvo, is everyone's example and
the testing baseline, before S19. The app lists no built-in page and carries no company's data; every browser gets Brenvo's twelve
dashboards (the How to among them) and the annual review once (`sample/brenvo/example.json.gz`, `site/example/brenvo.json.gz`,
`templates/shell/example.js`, `PORTAL.workspace.add`), each deleted with its three dots. `data/` is the made-up test company Orveno,
walked as `.test/index.html` (`python3 -m engine build --test`, `tools/testpage.js`): **S19's whole walk runs `node tools/check-served.js`
(the test company's page) and the app's own page or published copy for the example's block**. The first company's real data is in git
history and `madavai/DTC-kit`. The publish skill sends `example/brenvo.json.gz` with the page. Found before the step, left as they were:
`tests.test_names` fails on main (`docs/observations.md:4672`, a product name), and `npm run check:start`'s upload check fails on main too.

**The owner's standing wish (15 December 2026): "When the worker is finished, close worker sessions."** Archive each worker as soon as its pull request is merged; a later fix gets a new worker. DS1's worker archived after #267; FD1's was already archived.

**Resumed by the owner (15 December 2026) on a fault of DS1** (the "Choose from my drive" button drawn with a huge black cloud; the fix on `claude/ds1-fix-drive-button` by DS1's worker). Before: **Paused by the owner (15 December 2026, about 08:25 UTC: "Pause your session")**: the restructuring coordinator `session_01R7sWULVPJ11Cta4toawnNt` does nothing until the owner speaks to it again. Open at the pause: the owner trying DS1 live at dtckit.pages.dev (DS1's worker `session_01R7sWUMHesyER4nYDBsXyn5` kept for fixes); section 17 runs on (FD3, then RG1, RG2 later) and reports only at its boundary; the after-section-19 checklist below.

## A side session: the capabilities after the Data Factory (20 December 2026, capture only)

A brainstorm with the owner on what comes after the Data Factory (session `session_01AxkzwbZCKhpMLdj8mUPDFi`, branch
`claude/dreamy-hamilton-pri2j8`). **Nothing is built.** Captured as observation 462 (`docs/observations.md`), with a draft plan
(`docs/plan-boards.md`) and a mock of twenty-four screens (`docs/briefs/mocks/boards-journey.html`): building blocks first, a fourth
surface called Boards (list with a form, board, timeline, calendar), then projects and portfolio, people and capacity, budget and
forecast, requests and approvals, and (21 December) a service desk, knowledge pages, a register of what a company runs and moving in; a board works alone and is shared once the store is connected; an agent of Madav.ai acts within limits. **For the data build's coordinator**: the owner chose history and
stages for the data layer before DA7, which replaces the choice of 13 December; `docs/handoff-data.md` has not been changed by this
session. Also chosen on 21 December: customers and pipeline joins (nine capabilities); moving in by exports first, read only, the tools named from one list of reader descriptions (one exception to observation 51); each company on its own account; four kinds of standard from the first step; the full working practice as the destination, reached core first. Later the same day: the Studio stands inside Madav.ai, which gives it sign-in, a shared store, agents and metering (their seam is not read yet); it runs inside Madav.ai with an own account as an option; Boards first, then requests and the service desk together; knowledge pages set aside. Open: the twenty points of `docs/plan-boards.md`, section 6, each to be asked before anything is built.

## The coordinator of the restructuring and the owner's open items (written 13 December 2026, for the session that takes over from `session_01R7sWUMBKPHWtSo2NBmR54s`)

**Your role**: you stay with the owner, capture observations (skill `capture-observation`, next number 109), manage the
restructuring end to end on the owner's delegation (observation 105; memory note "restructure-delegated"), start one worker
session a step, check each pull request yourself (a fresh build equals the committed `site/index.html`, `python3 tools/tokens.py
--check`, the unit tests, the step's own counts) and squash-merge it with your own message (no model name; end with the
`Claude-Session:` line), and tell every session what moved. You push only to `claude/charming-clarke-hi2dzl`. Ask the owner only
for what is the owner's alone (outside services, where data goes, anything that cannot be taken back), always as a selectable
prompt, in plain words.

**Done in the gap after section 15** (13 December 2026; `docs/plan-restructure.md` part 3): RS1 to RS4, RS5's first half, RS7
(the five largest scripts in parts, `engine/parts.py`), the house theme's HT1 to HT9 and the frame fix (#194 to #224). The gap
closes with the full walk's pull request (session `session_01R7sWUMZ7KNCj15f9q5umwM`), the shared link republished, and
section 16 released.

**The gap is closed (14 December 2026, 01:40 UTC)**: the shared link https://claude.ai/artifact/99BSmM7c8T333prLU29rtF republished from main at 7343863 (after #225): version 5, id 1797206673-3343; the served copy's walk 1657 of 1657, the page's walk 1657 of 1657, the empty start 24 of 24, unit tests 196 OK, tokens clean.

**FD1 (observation 114, 14 December 2026)**: built, #242 open, preview version 73; waits on the owner trying it. Then FD2 (a budget file's own columns as groupings) and FD3 (the budget marks and sliders in a downloaded file's dashboard), each its own worker after FD1 merges. Decision 1400 is FD1's.

**ALL THIS SESSION'S STEPS ON HOLD UNTIL SECTION 19 IS DONE (the owner, 14 December 2026, ~23:10 UTC: "Hold all your steps until 19 is done. It's confusing for me now.")**: FD1 (#242 stays open, not merged; brought up to main again when it resumes), FD2, FD3, the Norvelo swap and the examples on first open, RS8 and the top-level tidy. Nothing is built or merged by this session; it only takes notes and answers the owner. Resume only on the owner's word after section 19.

**15 December 2026**: the owner asked that the scatter and bubble fix (fault 4/18) be sent to section 17's coordinator as part of its plan; sent. It is section 17's step now, not this session's.

**After section 19: the coordinator's checklist (the owner, 15 December 2026: "keep track of all of these steps being done after 19")**. When section 19's coordinator reports S20 done, recheck each on the newest main and bring only what is still wrong to the owner:
- Faults left with this session: 6 (radar legend spills, narrow tile; vs C1), 7 (two-level tree map one tint; vs C8), 9 (narrow ring legend cuts names; vs C1), 17 (waterfall and "What changed" colours reversed; vs C8), 20 (split chart tooltip stays; vs C5), 21 ("Copy to / Show on" not finding the send row; vs U18's sendto), 22 (funnel percentages on stages that are not a sequence; vs L5).
- Check they were covered: 5 and 8 (quarters and years, twelve month chips; C2), 11 (a click on a drawn shape; L2).
- Check section 17 merged what it took: SB, FD1, NF1 (19, 2, 3), NF2 (15, 16), NF3 (13, 14), NF4 (12), FD2, FD3 (observations 148 to 150).
- **Observation 154 built and merged (DTCKit/DTCKit#264, d805a47, 15 December 2026; the owner chose "Merge, then try live")**: step DS1, worker `session_01R7sWUMHesyER4nYDBsXyn5`, branch `claude/ds1-drive-save`, brief `docs/briefs/DS1.md`; merged by this session on the owner's word.
  **The owner: "Make sure your work doesn't clash with 17. I want you to manage the merge clean."** The merge routine: (1) when section 17 merges a change to DS1's files, DS1's branch takes `main` in at once; (2) before DS1 merges: ask section 17's coordinator for a quiet moment (nothing of its own merging), fetch `main`, test the merge (`git merge-tree`), have the worker merge `main` in, then check here myself: a fresh build equal to `site/`, tokens clean, all unit tests, every `check-*.mjs`, the blocks of Settings, the workspace, the drive and the steps section 17 merged meanwhile; (3) squash-merge on the owner's word; (4) tell section 17 at once, so its step in progress takes `main` in.
- **Google drive registration done by the owner (15 December 2026)**: in the owner's existing Google Cloud project (project number 873084953921): the drive API and the picker API on; the permission `drive.file` only; a web client "Madav Studio web" (origin https://dtckit.pages.dev); a browser key "Madav Studio picker" (websites https://dtckit.pages.dev/*, the picker API only); published (External, in production). The client id and the key are in the owner's note, not yet in the settings (`company.drives`, Google Drive: `client`, `key`, `project`); that one-line change goes through section 17 on the owner's word. The other drive maker's registration not done: the owner, "Ignore OneDrive. Google Drive is good enough"; OneDrive's entry in the settings left as it is, "Ignore it for now. We'll come back to that later."
- Then ask the owner about the steps on hold: the Norvelo swap with the examples on first open (open answers: what the built-in pages show; the 150 m revenue budget), RS8 (the repository move), the top-level tidy (not chosen).

**15 December 2026, also handed to section 17 by the owner's choice**: faults 19, 2, 3 (wrong figures), 15, 16 (broken downloads), 13, 14, 12 (slides), and FD2 and FD3. The rest of the Norvelo list stays until after section 19. This session now builds nothing; the Norvelo swap and RS8 stay on hold.
**15 December 2026, the owner: "Hand FD1 to 17"**: FD1 (#242) is section 17's to finish and merge (coordinator `session_01R7sWUNGLHdakHF49a5GkEt`); FD2 and FD3 stay on hold here.

**Who owns what (the owner, 14 December 2026, ~23:00 UTC, "Wait until 19 is done")**: the faults found on Norvelo (the list of 22 below; pictures of nine: https://claude.ai/artifact/Q8hYTmcT5r3pnpT15iQbJ3) are **not fixed by anyone now**; they are looked at again after section 19, against what 17 and 19 built. Sections 17 and 19 build only their own plans. This session builds only the restructuring (the swap, on hold; RS8) and FD1 to FD3. Nothing is built twice.

**The owner (14 December 2026, 22:40 UTC): "Do not merge Norvelo case yet"**: the swap does not start until the owner says so.
**Norvelo handed over (14 December 2026, 19:46 UTC)**: the owner approved the showcase for the swap ("Approve and hand over"); `claude/fictional-data` at 2dbcbc1, `sample/fictional/README.md`. Before the swap worker starts, three owner answers are asked: what the built-in pages show (a Norvelo-shaped set, the generic made-up company, or empty); how a new user meets the dashboards and the deck: **answered in the fictional data session (14 December 2026): on the screen when the app opens, with no restore step, each or all deletable by the user; the source `sample/fictional/showcase/workspace-backup.json` (17 MB) fetched by the app as a file of its own** (fault 10), built with or after the swap; the finance file's 2026 revenue budget 156.3 m against the plan of 150 m.

**Waiting, and on whom**:
- **The owner's fictional data** (observations 103 to 108, "Observation F1" on `claude/fictional-data`): session
  `session_01R7sWUKTLV8C1yMD8KhmXwF` works with the owner; when the owner approves it messages you. Then use the skill
  `swap-in-data` (read its "shape changed" part first: a made-up electric-bicycle maker, eight files read as pages from files,
  presentations and dashboards). RS5's second half and RS6 are that swap. The real data's copy is in `madavai/DTC-kit` (c573ff8).
  **14 December 2026, 00:05 UTC**, from that session (not approved yet): the company is Norvelo, a made-up premium electric-bicycle
  maker; eight line-level files built; the annual review presentation in progress. **Ten faults of the app it found, to plan**
  (each seen on a page made from a file; nothing built until the owner says so): (1) the map form cannot be used (needs a
  grouping keyed `country`); (2) an average counts an empty cell as zero (`kpihost.js`); (3) a user's own column breaks averaged
  figures and forgets the filters (`derive`, `views/sheet.js`); (4) scatter and bubble draw every point on one line; (5) no
  quarter or year grouping from the month; (6) the radar's legend spills below its tile at a third of the width; (7) a two-level
  tree map is one tint; (8) a saved view of one year empties the tiles that compare with a year before, and twelve chosen months
  show as twelve chips; (9) names cut away in a narrow ring's legend; (10) nothing carries a ready-made page from a file or a
  finished presentation into a user's first open (only Settings > Back up and Restore keeps them whole). **Replaced: the owner (14 December 2026, later) chose "Wait until 19 is done"** (see "Who owns what" above).
  **14 December 2026, 13:38 UTC**: the owner approved the Norvelo annual review deck (`claude/fictional-data` 2f0a566; not the hand-over, more dashboards and decks follow). **Four more faults, for the same step**: (11) a click set on a drawn shape never acts in the show or the slide's read view (`present.js`, drawn shapes get `pointer-events:none`; texts work); (12) a presentation has no sections of its own (the slide panel's "Section" only files the deck into a home folder); (13) a live chart's tile head (pickers, the arrow) shows on the slide and in the show, nothing hides it; (14) a tile on a slide keeps unformatted figures (+29,299,013 instead of 29.3 m).
  **14 December 2026, 18:00 UTC**: the seven Norvelo dashboards built (`claude/fictional-data` f2a9c87). **Eight more faults, same step**: (15) "This page as PDF" on a page with tabs opens no print window and the last tab loses its name (works with one tab); (16) "This page as a presentation file" fails on every dashboard from a file (`exportPage` reads `PAGES[id].title`); (17) waterfall and "What changed" colours read backwards (rises orange, falls green), no setting; (18) scatter and bubble on one upright line: the scorecard's `.wg-sc` overrides the scatter's (`portal.css`); (19) split lines and side-by-side columns label each group with the total of all series (`q.v1`); (20) a split chart's tooltip stays while its tile has focus (`tipOn`); (21) "Copy to / Show on" did not find the send row on some pages in a scripted run (not confirmed by hand); (22) a funnel draws step percentages when the stages are not a sequence.
- **RS8** (observation 107): the repository moves into `madavai` as `madavai/madav-studio`; the web address stays
  dtckit.pages.dev for now. At a quiet point between two sections, with the owner's clicks in order.
- **Becoming a true Madav product** (observation 108): "Not yet"; `docs/plan-restructure.md` part 2 is the reference. New features
  in sections 16, 17 and 19 are built **rules first** (the end of `docs/plan-editor.md`).
- **The phone app**: stopped (observation 108); its branch `claude/madav-studio-app` kept.
- **The data plan session** `session_01R7sWUKLq5TMwg2FWK84E5x`: waits for the owner's "start building" and DT1's model.
- **Owed by the owner, kept on record**: the assistant panel's logo and its "switched off" words (observation 67); the duplicates
  list (mock section 6); opening one downloaded presentation file in a presentation program; where R7b goes.
- **A possible step for a later gap**: the top level tidied (loose settings files into one folder, a README of the folders); the
  owner was asked and has not chosen.

**Section 17 (started 14 December 2026, ~22:15 UTC)**: coordinator `session_01R7sWUNGLHdakHF49a5GkEt` ("Coordinator: section 17"), started by section 16's coordinator; reads `docs/history/handover-section-16.md`. The boundary was answered (22:14 UTC, "section 17 may start"). Observation 140 (D5's two leftovers, "Delete both from the code") became step **D6**, run first (brief `docs/briefs/D6.md`); observation 141 (L1's open questions) answered: "The mock's set" follows, the controllers "As in the mock" (brief `docs/briefs/L1.md`, its decision line brought up to date after D6). Steps of section 17: **D6 merged** (DTCKit/DTCKit#255, live; decisions 1500 to 1507; preview version 88; nothing on screen changed). Observation 142: the owner, "Merge this and later steps". For S20's full walk also: "a KPI copied to another page" (a tile sent to a page whose engine Add a chart woke shows only after a reload; D6's entry in the round summary). **L1 merged** (DTCKit/DTCKit#256, live; decisions 1508 to 1528; preview version 90). Next free decision: 1529. Observation 143: L2's lists "Longer lists"; the bar's French and Spanish words "Shorter words" (in L2). **L2 merged** (DTCKit/DTCKit#257, live; decisions 1529 to 1545; preview version 91). Next free decision: 1546. Observation 144 (how-to steps for every feature of sections 17 and 19; a Help ? on the top bar, the owner's exception to observation 91) became step **H1**, before L3; **every brief of sections 17 and 19 from now asks its worker for its How to entry**. Observation 145: L3, "A step can show a look". **H1** widened by observation 146 (the ? opens the application's user manual, built to hold every capability, filled now for sections 17 and 19, with animated demonstrations and Try it; Fable): the first H1 worker (`session_01R7sWUK6gXcwnUSUfugR8gr`) stopped before pushing and archived; **H1 merged** (DTCKit/DTCKit#258, live; decisions 1546 to 1568; preview version 93; the owner: "awesome"). Observation 151: the Help is the user's bible; the coordinator judges what goes in (every non-obvious capability, every small click spelled out); the features before section 17 get their entries in one step after section 19 (put it in section 19's handover). **Open for the owner**: on a phone the ? is off screen until the bar is scrolled (H1's report). **SB merged** (DTCKit/DTCKit#259, live; decisions 1569 to 1571; preview version 94; the restructuring coordinator and the fictional data session told). **FD1 merged** (DTCKit/DTCKit#242, live; decisions 1400, 1572 to 1578; preview version 95; the restructuring coordinator and the fictional data session told). **NF1 merged** (DTCKit/DTCKit#260, live; decisions 1579 to 1584; preview version 96; told). **NF2 merged** (DTCKit/DTCKit#261, live; decisions 1585 to 1589; preview version 97; told). Next free decision: 1590. **DR merged** (the first drive's ids, the owner's "Yes, put them in"; decision 1590; next free decision 1591); **NF3 merged** (DTCKit/DTCKit#263, live; decisions 1591 to 1595; preview version 99; told). **NF4 merged** (DTCKit/DTCKit#265, live; decisions 1596 to 1605; preview version 101; told). Next free decision: 1750 (1700 to 1749 are DS1's). Observations 156 and 157 (the owner's choice, relayed by the restructuring coordinator): **RG1** (the self-updating register) after FD3 and before L3; its brief must hold the owner's firm requirement (in plan sections 17 and 19's standing rules): every capability from RG1 on carries its description in the same step, a check refuses one without it, the capabilities before RG1 described once inside it; **RG2** (ideas on the tile, ideas 3 to 5) after L6. **DS1 merged** (DTCKit/DTCKit#264, decision 1700; the restructuring coordinator's). **The owner paused the restructuring coordinator's session** (15 December 2026, 08:22 UTC): nothing of its is building or waiting; message it only at the section boundary, no per-merge messages. **FD2 merged** (DTCKit/DTCKit#266, live; decisions 1606 to 1611; preview version 102; told). **FD3 merged** (DTCKit/DTCKit#268, live; decisions 1612 to 1620; preview version 104). All Norvelo faults handed to section 17 built. **RG1 merged** (DTCKit/DTCKit#269, live; decisions 1621 to 1630; preview version 105). **L3 merged** (DTCKit/DTCKit#270, live; decisions 1631 to 1643; preview version 106). **L4 merged** (DTCKit/DTCKit#271, live; decisions 1644 to 1659; preview version 108; Ask Madav icon-only at 1440 with the panel open, told to the owner). **L5 merged** (DTCKit/DTCKit#272, live; decisions 1660 to 1670; preview version 109). **L6 merged** (DTCKit/DTCKit#273, live; decisions 1671 to 1683; preview version 110). Living slides L1 to L6 built. **RG2 merged** (DTCKit/DTCKit#274, live; decisions 1684 to 1699; preview version 111). Observation 158: Y1 to Y4's answers (the recommended ones). **Resumed by the owner ("try again and continue", 15 December 2026, ~15:55 UTC), after the pause of observation 159**: Y1's worker (`session_01R7sWUMqxq4D7o9j55bSWDr`) interrupted before pushing; nothing running; a discussion session with the owner on more living blocks runs beside (`session_01R7sWUKaAGAzZ4Rv3VWW3pN`, "Living blocks: more ideas with the owner", brief `docs/briefs/LB-ideas.md`; builds nothing; sends the chosen blocks to this coordinator to plan); observation 161: **LD1** (living blocks on dashboards, and their speed, observation 162) after PH1, before Y1; and the standing rule "whatever can serve both, on both" (plan sections 17 and 19); observation 164: **H2** (the Help covers every capability of section 17) after LD1, before Y1; observation 163: the owner chose all 56 more living blocks, planned as LO1 (the design options of every block) then L7 to L21 and LO2 (five batches, about 135 blocks and looks, and abilities across all blocks; Fable); and **plan section 22, Frontier** (F1 to F32, the owner's thirty-two frontier ideas in two rounds, the second round F17 to F32 after the first; built inside section 17's sequence, nothing parked: the order under plan section 17's "Order") after Y16, before S19; **Parallel workers (observation 167, the owner: "It is your responsibility to make sure parallel sessions do not mess up each other")**: each worker on its own branch `claude/s17-<step>` (never the shared branch), only steps whose files do not overlap, its own decision block, merges into main one at a time with main merged into the branch first and the unit tests, checks, its block and the blocks of steps merged since it started rerun; no worker publishes the shared preview (the coordinator does, from main, after each merge); each archived once merged. **Every parallel session on its own branch** (observation 169, a standing rule for every section: `.claude/rules/checks.md`, `docs/reference/checks.md`): workers push only to `claude/s<section>-<step>`, never to `main` or the shared branch; only the coordinator merges into `main`, one at a time. **The living-blocks discussion session builds the block steps** (observation 168): LO1 on `claude/s17-LO1` once LD1 is merged (brief `docs/briefs/LO1.md`, decisions 1850 to 1899), then L7 and the later block steps one at a time, each from a coordinator's brief. **A discussion session on more shapes on slides** (observation 170): `session_01R7sWUNqP8VsiSPaMR7rWUs` ("Shapes on slides: more shapes with the owner", Fable, brief `docs/briefs/SH-ideas.md`), builds nothing, documents on `claude/s17-shapes-ideas` (bring them into the shared branch when it reports), sends plan rows to the coordinator; never archived while the owner may come back. **A discussion session on more step and controller options** (observation 171): `session_01R7sWUK987w48E5w2oSB4RX` ("Steps and controllers: more options with the owner", Fable, brief `docs/briefs/SC-ideas.md`), builds nothing, documents on `claude/s17-steps-controllers-ideas` (bring them in when it reports), sends plan rows to the coordinator; never archived while the owner may come back. **Three workers at once** (observation 166, the owner): decision blocks PH1 1750-1779, LD1 1780-1819, Y3 1820-1849 (1700-1749 DS1's). **Running**: LD1 `session_01R7sWULcnJQ3vJct9sfdnNF` (Fable), Y3 `session_01R7sWUMv4te6kwHjU6JGg9t` (Opus), from ~15:55 UTC. The living-blocks discussion session stays open (observation 166: never archive it). **PH1 merged** (DTCKit/DTCKit#275, live; decisions 1750 to 1754; preview version 113; observation 160 built; worker archived); Y1's interrupted worker archived, then Y1 (its worker can be told to carry on, or a fresh one); briefs Y2 to Y4 written. FD1's finishing brief written (`docs/briefs/FD1-finish.md`). Observation 147: the Help organised by where and what the user does (in H1's brief, sent to its worker). Observation 148 (the owner's request relayed by the restructuring coordinator): step **SB**, scatter and bubble on a dashboard, after H1 (brief `docs/briefs/SB.md`); when merged tell the restructuring coordinator and the fictional data session. Observation 149: the owner, "Hand FD1 to 17": FD1 (#242) is section 17's to finish and merge, after SB (FD2 and FD3 stay on hold with the restructuring coordinator); its old worker `session_01R7sWUN2sfFoMVLsf3Nj27s` knows the code. Observation 150 (the owner's choice relayed by the restructuring coordinator): Norvelo faults 19, 2, 3 (NF1, wrong figures), 15, 16 (NF2, downloads), 13, 14 (NF3, charts on slides), 12 (NF4, a presentation's own sections) and FD2, FD3 are section 17's steps, after FD1; order: H1, SB, FD1, NF1, NF2, NF3, NF4, FD2, FD3, then L3. Tell the restructuring coordinator and the fictional data session as each merges. **For section 17's handover (to pass to section 19's coordinator)**: the Norvelo faults are fixed by no one now and looked at again after section 19 ("Who owns what" above); sections 17 and 19 build only their own plans. **DS1 in parallel (the owner, 15 December 2026, observation 154)**: the restructuring coordinator builds DS1 (keep my work in the first drive) on `claude/ds1-drive-save`, touching `templates/drive.js`, `shell/drive.js`, `shell/watched.js`, `workspace.js`, `shell/documents.js`, `shell/settings.js` and their checks; tell it before merging anything in those files; whoever merges second merges main first. **Decisions 1700 to 1749 are DS1's**; Agreed with the restructuring coordinator: section 17 tells it after any merge touching those files; it asks for a quiet moment (no section 17 merge in flight) before merging DS1; when DS1 merges, section 17's running worker takes main in; section 17 numbers on from its own next free decision and skips that block. **Close each worker once its work is merged** (the owner's standing wish, relayed 15 December 2026: "When the worker is finished, close worker sessions"; section 17 does; pass it on), except the living-blocks discussion session (observation 166, kept open). **For section 19's coordinator (carry it in section 17's handover)**: "When S20 is done, message the restructuring coordinator (session_01R7sWULVPJ11Cta4toawnNt): it rechecks the remaining Norvelo faults and asks the owner about the held steps (handoff: 'After section 19: the coordinator's checklist')." The restructuring coordinator's steps are all on hold until section 19 is done (the owner, 14 December 2026, ~23:05 UTC): FD1 (#242) stays open and unmerged, no swap, no repository move; nothing of its merges into main before then, so sections 17 and 19 need not wait on it (pass this on). While its steps are on hold it asks to be messaged only at a section boundary or when something touches the restructuring, not before or after each merge (15 December 2026, 01:03 UTC).

**Sessions**: section 16's coordinator `session_01R7sWULYrQoEvUPt67qT8QZ` runs 16, then hands to 17 and 19 (plan section 18),
until the owner says "I want a review"; at each boundary it messages you before the next section's first worker. Tell it, the
fictional data session and the data plan session your id when you start.

**Fictional data (13 December 2026)**: the owner works on it in `session_01R7sWUKTLV8C1yMD8KhmXwF` (branch `claude/fictional-data`).
When it is ready that session messages the coordinator, who swaps it into the app with the skill `swap-in-data`
(`.claude/skills/swap-in-data/SKILL.md`: the steps, the checks and what the owner is told). A new coordinator taking over from `session_01R7sWUMBKPHWtSo2NBmR54s` tells that session its own id.

**Status at the end of section 15 (13 December 2026, about 14:45 UTC)**: section 15 (N1 to N16, N15a to N15f, S17) is built, merged
(DTCKit/DTCKit#180 to #211) and live; the full walk ran to its end on the page, the served copy and the empty start. **The main link is
published from main**: https://claude.ai/artifact/99BSmM7c8T333prLU29rtF, version 3 (id 1797172025-fab6), 9,388,040 bytes served. The
preview (https://claude.ai/artifact/47MzE94sxURLDDhhkJiwaS) is version 55. **Read `docs/history/handover-section-15.md` next** (what the round
built, what is left for the owner, the rules every next coordinator follows). **Now: the gap** (observation 106, "All in this gap"):
RS3 to RS7 and HT2 to HT9 run before section 16's first worker, by the old coordinator `session_01R7sWUMBKPHWtSo2NBmR54s`; section 16's
coordinator, `session_01R7sWULYrQoEvUPt67qT8QZ` ("Coordinator: section 16"), writes U1's brief and starts no worker until the old coordinator says the gap is closed. Next free
decision: 1263. **Section 16's coordinator** (`session_01R7sWULYrQoEvUPt67qT8QZ`): U1's brief written and pushed
(`docs/briefs/U1.md`); the old coordinator told; waiting for its word that the gap is closed, then the brief is brought up to date
(its section "What moved in the gap") and U1's worker (Fable) starts. **13 December 2026, 22:59 UTC** (the owner: "Start now, read and plan only"): U1's worker
`session_01R7sWUM5QS8cZ5F1Pzn4ja7` started, reading and planning only until the gap's full walk is done; it builds once told the gap is closed. **14 December 2026, 00:04 UTC: the gap is closed** (DTCKit/DTCKit#225, the full walk passed); U1 builds. **The restructuring's coordinator is now `session_01R7sWULVPJ11Cta4toawnNt`** (boundary messages and anything for the
restructuring go there, not to `session_01R7sWUMBKPHWtSo2NBmR54s`).
**Observation 109 (the owner, 14 December 2026)**: after every merged step the coordinator tells the owner in its conversation what
the step covered and where it is written (round summary, plan entry, pull request, preview). **Section 16's steps**: U1 merged (DTCKit/DTCKit#227, live; decisions 1263 to 1270; preview version 56). U2 merged (DTCKit/DTCKit#228, live; decisions 1271 to 1279; preview version 57). U3 merged (DTCKit/DTCKit#229, live; decisions 1280 to 1292; preview version 58). U4 merged (DTCKit/DTCKit#230, live; decisions 1293 to 1301; preview version 59). U5 merged (DTCKit/DTCKit#231, live; decisions 1302 to 1310; preview version 60). U6 merged (DTCKit/DTCKit#232, live; decisions 1311 to 1318; preview version 62). U3b merged (observation 110; DTCKit/DTCKit#233, live; decisions 1319 to 1327; preview version 63). U7 merged (DTCKit/DTCKit#234, live; decisions 1328 to 1333; preview version 65). U3c merged (observation 112; DTCKit/DTCKit#235, live; decisions 1334 to 1341; preview version 66). U8 merged (DTCKit/DTCKit#236, live; decisions 1342 to 1348; preview version 67). U9 merged (DTCKit/DTCKit#237, live; decisions 1349 to 1354; preview version 68). U10 merged (DTCKit/DTCKit#238, live; decisions 1355 to 1362; preview version 69). D5 merged (the studio frame deleted; DTCKit/DTCKit#239, live; decisions 1363 to 1374; preview version 70). U11 merged (DTCKit/DTCKit#240, live; decisions 1375 to 1387; preview version 71). U12 merged (DTCKit/DTCKit#241, live; decisions 1388 to 1399; preview version 72). U13 merged (DTCKit/DTCKit#243, live; decisions 1401 to 1412; preview version 74; app ids empty until the owner registers, steps in `docs/company-settings.md`). U14 merged (DTCKit/DTCKit#244, live; decisions 1413 to 1421; preview version 75). U15 merged (DTCKit/DTCKit#245, live; decisions 1422 to 1429; preview version 77). U15e merged (DTCKit/DTCKit#246, live; decisions 1430 to 1434; preview version 78). U15f merged (DTCKit/DTCKit#247, live; decisions 1435 to 1444; preview version 79). U15b merged (DTCKit/DTCKit#248, live; decisions 1445 to 1450; preview version 80). U15c merged (DTCKit/DTCKit#249, live; decisions 1451 to 1458; preview version 81). U15d merged (DTCKit/DTCKit#250, live; decisions 1459 to 1466; preview version 82). U16 merged (DTCKit/DTCKit#251, live; decisions 1467 to 1475; preview version 84; U7's phone check and the S11b/N15f French checks pass again). U17 merged (DTCKit/DTCKit#252, live; decisions 1476 to 1483; preview version 85). U18 merged (DTCKit/DTCKit#253, live; decisions 1484 to 1492; preview version 86; My dashboard and Compare deleted from the code). S18 merged (DTCKit/DTCKit#254, live; decisions 1493 to 1499; no full walk, observation 116; the complete list `docs/history/section-16-complete.md`). **The main link** (https://claude.ai/artifact/99BSmM7c8T333prLU29rtF) **was published from main after #254** (version 1797286315-06b8, 9,726,957 bytes served; S18's and U18's blocks passed on it). **Section 16 is closed.** Handover: `docs/history/handover-section-16.md`. Boundary message sent to the restructuring coordinator (14 December, 22:13 UTC); **section 17's coordinator** is `session_01R7sWUNGLHdakHF49a5GkEt` (Opus), the restructuring coordinator answered at 22:14 UTC ("section 17 may start"; nothing moves at this boundary; FD1 #242 open, the fictional data swap to come; tell it before merges touching widgets/ or present/), forwarded to section 17's coordinator. U14 (observation 118: the band pinned in files, the band's text box moved and widened; observation 119: a document's icon from the icon picker; observation 120: the home's row above the documents, one row; observation 123: no More on the top bar), U15 (observation 121: "Arrange Home Page" as an icon, nothing fixed), then U15e (observation 135: full screen readable on any screen), then U15f (observation 136: one click adds, seamless stacks, room round a table), then U15b (observation 130: turning blocks of one's own), then U15c (observation 132: the band as a small canvas), then U15d (observation 133: the eye list everywhere), then U16 (observation 124: icons without words on a phone and a tablet, every row one row), then U17 (observation 125: Your data sources, a place to act on data), then U18 (observation 126: no special My dashboard; Send to any dashboard; observation 134: Compare deleted), then S18 without a full walk (observation 116); then sections 17 and 19 to their ends, the one full walk at S20 (observation 117). **Kept for the owner's review at S18** (asked 14 December 2026; the owner did not follow the question, so nothing is removed): D5's two leftovers, the hidden shortcut that opens "A new chart" straight from a dashboard being read (`PORTAL.shell.bar.add()`; it says "Add to the slide" there, wrong on a dashboard; no button reaches it) and `templates/ribbon.js`'s Size and Arrange sections no screen shows. **FD1** (observation 114) runs beside section 16 under the restructuring coordinator on `claude/fd1-file-dashboard`, touching `templates/views/lib/widgets/`, `explore.js`, `kpihost.js`, `ingest.js`: tell it when a step of ours that touches those merges. Next free decision: 1500 (1400 is FD1's, DTCKit/DTCKit#242). For the full walk after sections 17 and 19 (observation 116) also: "Projects and People" and "Observations of 4 December, piece 2" fail since U1 (U5's entry). For the full walk also (U18 ran the whole walk once; these failed before U18 too): tile menu, a page from a file, a downloaded page's filters, Projects/People/Ops KPIs arranged, Sources' "open", a chart of one's own figures, touch height, Add a KPI's pane; the walk stops on "Observations of 4 December, piece 2" (a null .trim()). For the full walk also: U3's check "U3: a slide's panel is as it was" fails since before U15d (ids "slname sltheme slide where", no brush; U15d's report); U15d brought the main walk's workspace lines that read the Arrange switch to the eye, unrun alone. For S18: the old check "Page tools: no green bar, no Share or Load…" fails since U1 (see U4's entry in the round summary).

**The instruction file in parts (step RS1, 13 December 2026)**: `CLAUDE.md` is a root of at most 150 lines; each area's rules stand in short in `.claude/rules/<area>.md`, with the paths they apply to, and word for word in full in `docs/reference/<area>.md` (the root's last table; what the product is: `docs/product.md`). **A step writes its rules into its area's two files, never into `CLAUDE.md`**; a new area is two new files and a row of that table; a line reworded or removed on purpose goes into `tests/rules/retired.txt` (`tests/test_rules.py` checks it). Where this handoff says a rule is "in `CLAUDE.md`", read its area's reference file.

**Observation 103 (13 December 2026), restructuring**: the owner chose "A now, study B first", the phone app "Pause it until the
direction is clear", the editor builds "Keep building all rounds", the repository's home "Decide after the study". The plan (RS1
to RS8) and the study are `docs/plan-restructure.md`; nothing is built until "start building". Section 20 is paused (its
coordinator `session_01R7sWUJVp3hWFTWbhonkWBr`, branch `claude/madav-studio-app`).

Written on 5 December 2026, at the end of a long session; last brought up to date on 11 December 2026 at 20:30 UTC by the coordinating
session `session_01AxkzwaRibW5VuKrsQTXee5`, when the build paused after D4 for the owner's observations. **Read "Status at the end of
11 December 2026" just below first**, then "The coordinating session", then `CLAUDE.md` (every rule of the owner, with the owner's own
words), `docs/presentation-guidelines.md` before touching a page, `docs/observations.md` (observations 1 to 78; 64 to 78, captured after the round, are the latest and not built)
and `docs/plan-editor.md` (the editor's plan: every step's section with its "Status: built" line and every decision, 1 to 672).

**If you coordinate: read section 18 of `docs/plan-editor.md` first** (the owner's rules of 13 December 2026, observation 96): one
section a coordinator, one step at a time, a brief file per step in `docs/briefs/` written before its worker starts, documents not
memory, a handover file at the section's end and a fresh coordinator for the next section started automatically.

**Section 20, Madav Studio on iPhone and iPad (started 13 December 2026)**: coordinator `session_01R7sWUJVp3hWFTWbhonkWBr`, branch
`claude/madav-studio-app` (beside section 15; touches no file of the editor). Sign-in service confirmed: Cloudflare Access. M1 merged
(the allowed list `access.json` and the job "Who may sign in", by hand only; `docs/access.md`). The owner then chose a real native iOS app,
every screen native, with Expo, in the Madav look with Apple's manners (observation 102; mock https://claude.ai/artifact/QLktfG8amQkkaKCQABJSdA,
approved); M2 to M4 are being rewritten in plan section 20. Waits on the owner: the first allowed list, the secret `CF_ACCESS_TOKEN` and
the variables `CF_ACCOUNT_ID`, `CF_ACCESS_APP_ID`, `CF_ACCESS_POLICY_ID`; the job runs for real only after the owner confirms the list.

**Observation 97 (13 December 2026)**: living slides, animation without a model; the mock `docs/history/mocks/living-slides-mock.html` (https://claude.ai/artifact/3Ws9Lpzbkad7a4wVJLKrCS); plan section 17, steps L1 to L6, built first in that round; models confirmed (Fable L1, L3, L4; Opus L2, L5, L6).

**Observations 98 to 100 (13 December 2026)**: 98 the downloaded dashboard file (plan 16, step U11); 99 the data sheet, folded into `docs/plan-data.md` section 3c (mock `docs/history/mocks/data-sheet-mock.html`); 100 charts at the frontier (plan section 19, steps C1 to C12, after section 17; mock `docs/history/mocks/charts-missing-mock.html`).

**Observations 101 and 102 (13 December 2026)**: 101 a watched folder (plan 16, steps U12 and U13; mock `docs/history/mocks/watched-folder-mock.html`); 102 Madav Studio on iPhone and iPad (plan section 20, steps M1 to M4), **being built** by its own coordinator, session `session_01R7sWUJVp3hWFTWbhonkWBr`, on branch `claude/madav-studio-app`.

## Observations after the round (12 December 2026, capture only): read this with the close of the round

While S16 ran, the owner gave **observations 64 to 78**, all written in the owner's words in `docs/observations.md` ("Observations 64
to 78"); **nothing of them is built**. The owner's mode: "I will keep sharing observations. Do not build anything. Just capture
everything." A new session keeps capturing in that file, the next number after the last, until the owner says "start building".
- **The mock** the owner reviewed and chose from: `docs/history/mocks/front-page-mock.html` (published privately:
  https://claude.ai/artifact/Y6qocEEWopg7tvCXK9hZQx, slug fbdc17f4-f8de-4a22-8b1b-2457a71bbfed). Section 1 the front page while
  arranging (chosen B, with the side panel), 2 what can be arranged, 3 the two ways, 4 folders (chosen A, a row of folder cards; no
  left pane), 5 the band (its own pencil, one Picture or icon place, logos sized and placed freely), 6 duplicates (to discuss), 7
  Settings (approved: one line per setting, every control 184 px, right-aligned), 8 the editing screen's dividers (observation 80), 9 the Properties panel compact and aligned with the slide's actions on the top line (observation 81) and one default colour plus Pick a colour (82), 10 logos on any slide, a slide file brought in, an HTML object (observation 83), 11 a table's filters, formats, tools and a linked chart with the table hidden (observation 84), 12 a spreadsheet's table brought in whole (observation 85), 13 Add a chart with no source chosen and a new chart from any source (observation 86), 14 the Add a KPI window's options one line each with a divider (observation 87), 15 a step's own colour, numbering and font (observation 88), 16 a front page tile's contents chosen as blocks, no fixed counts (observation 89), 17 a dashboard in the same editing screen as a slide (observations 90 to 92 and 94, section 16 to come), 18 Bring your figures at full width with a charts step (observation 93).
- **Story ideas (observation 95)**: sixteen proposals A to P for dashboards and slides told as stories, drawn in
  `docs/history/mocks/story-ideas-mock.html` (https://claude.ai/artifact/AKBan1GRgwNx3eAenZdFnM); the owner kept all sixteen (13 December 2026): **section 17 of the plan** (Y1 to Y16, S19). **Observations 90 to 94 are
  section 16** (U1 to U10, D5, S18: a dashboard in the slide's editing screen, then the studio frame deleted). Order of rounds: section 15
  (running), then 16, then 17; each needs the owner's "start building". **Confirmed by the owner on 13 December 2026: strictly one after
  another, never in parallel** ("We will finish 15, then we will go to 16, then we will go to 17"); the model of every step is the one
  named in its row of the plan (Opus unless the row says Fable).
- **A standing rule (72)**: every mock and build is the Madav house theme exactly (themes/house.json: 9 px corners, no pill ends; its
  colours, fonts, lines, shadows). The owner had to say it three times: check every mock against it before showing it.
- **Waiting on the owner**: (the band's logos were sent: left `assets/app/band-logo.webp`, its drawing `madav-tagline.svg`; right `assets/app/band-mark.png`), the assistant panel's logo and its "switched off" text (67); the
  duplicates (mock section 6) to discuss; observation 63 and R7b as before.

**The plan for observations 64 to 89 is section 15 of `docs/plan-editor.md`** (written 12 December 2026): steps N1 to N16 (N15 in six
parts) and S17, each one session, in that order. **Started 12 December 2026 at 23:29 UTC**: the owner said to start; the
new coordinator is `session_01R7sWULpdgWBaZPZHGLqpqF`. The old coordinator (`session_01R7sWUMBKPHWtSo2NBmR54s`) stays with the owner for
dashboard observations only (appending to `docs/observations.md`).
**Steps of section 15** (one worker session each; merged by the coordinator; record in `docs/history/round-summary.md`): N1 merged (DTCKit/DTCKit#180, live; decisions 992 to 997; preview version 32). N2 merged (DTCKit/DTCKit#181, live; decisions 998 to 1005; preview version 33). N3 merged (DTCKit/DTCKit#182, live; decisions 1006 to 1017; preview version 34). N4 merged (DTCKit/DTCKit#183, live; decisions 1018 to 1029; preview version 35). N5 merged (DTCKit/DTCKit#186, live; decisions 1030 to 1039; preview version 36; three checks of the long block "a downloaded HTML presentation…" for S17's full walk, see the round summary). N6 merged (DTCKit/DTCKit#190, live; decisions 1040 to 1047; preview version 37). N7 merged (DTCKit/DTCKit#191, live; decisions 1048 to 1058; preview version 38). N8 merged (DTCKit/DTCKit#192, live; decisions 1059 to 1074; preview version 39). N9 merged (DTCKit/DTCKit#197, live; decisions 1075 to 1091; preview version 40). N10 merged (DTCKit/DTCKit#198, live; decisions 1092 to 1105; preview version 41). N11 merged (DTCKit/DTCKit#200, live; decisions 1106 to 1119; preview version 42). N12 merged (DTCKit/DTCKit#201, live; decisions 1120 to 1129; preview version 43). N13 merged (DTCKit/DTCKit#202, live; decisions 1130 to 1141; preview version 44). N14 merged (DTCKit/DTCKit#203, live; decisions 1142 to 1149; preview version 45). N15a merged (DTCKit/DTCKit#204, live; decisions 1150 to 1158; preview version 46). N15b merged (DTCKit/DTCKit#205, live; decisions 1159 to 1169; preview version 47). N15c merged (DTCKit/DTCKit#206, live; decisions 1170 to 1182; preview version 48). N15d merged (DTCKit/DTCKit#207, live; decisions 1183 to 1199; preview version 49). N15e merged (DTCKit/DTCKit#208, live; decisions 1220 to 1229; preview version 50). N15f merged (DTCKit/DTCKit#209, live; decisions 1230 to 1243; preview version 51). N16 merged (DTCKit/DTCKit#210, live; decisions 1244 to 1253; preview version 52). S17 merged (DTCKit/DTCKit#211, live; decisions 1254 to 1262; preview version 55; the full walk to its end: the page and the served copy 1,654 checks, the empty start 24 of 24). **Section 15 is complete**; the main link published from main (version 3, id 1797172025-fab6). Next free decision: 1263. **Decisions 1200 to 1219 are the restructuring's (RS2, `docs/adr/`): the editor rounds skip them.** **For `docs/history/handover-section-15.md` (to carry to the coordinators of 16 and 17)**: observation 97 (living slides, animation without a model), its mock `docs/history/mocks/living-slides-mock.html`, and plan section 17 now starting with steps L1 to L6 (models proposed, waiting for the owner's word). Also observation 98 (a dashboard downloaded as HTML must look and act as the dashboard) and plan section 16's step U11, after D5.

## The close of the round (S16, 12 December 2026): read this first

**Every step of the round is built: R1 to R20, T1 and S16.** S16 (session `session_01R7sWUNqdGnKLQV5cht1mE6`) ran the full walk, the
empty start and the walk's blocks on the published preview, mended five faults of the app the walk found (R16's list button on a phone's top line; R18's `tidy` replacing the
board's own, so a page with a saved view failed on reload; R15's `.ed-pt` on the editing screen's Properties button, which then stood
over Back; R16's list panel and the layout timer both `E.lay`; the leadership chart's pencil under the normal layout since R8b),
three words (decisions 987 to 989; 991 the phone's list button) and brought every older check to what the round built (decision 990 and `docs/history/round-summary.md`,
"S16"). **The preview is version 31 (id 1797109429-91bd; 8,530,293 bytes, served 8,530,839), every block of the walk passed on it,** at https://claude.ai/artifact/47MzE94sxURLDDhhkJiwaS. **The main link
(`pages.index.artifact` in `portal.config.json`) is not published: the coordinator asks the owner.** S16 merged (DTCKit/DTCKit#179, live). **The main link is now in the new account**: https://claude.ai/artifact/99BSmM7c8T333prLU29rtF (slug 41ed7ef4-72a5-4b7f-aa8d-13a4abe209f0; the owner chose "New main link here" since the old one, EtX4dqmp5AKiEgUG6BPTsk, is the earlier account's and cannot be reached), published from main after #179 (version 1797113559-247c, 8,530,547 bytes served, the capabilities of `pages.index.capabilities` declared; the block "Madav by default" passed on the copy). Edits saved on the old link stay there. Published the way the preview is (below).

**What stands open, for the owner**
- **Observation 63** (`docs/observations.md`): animations like the Footprint map's on one's own slides: to brainstorm with the owner
  before any plan.
- **R7b** (decision 788) has no place yet: a file's table as the page's own table on a slide made from a slide file, a text's own
  wrap and insets there (partly done by R6c and R13), words that run past their box, a drawing sharp when zoomed far in.
- **Open one presentation file in a presentation program once** (LibreOffice renders every file the checks write; a presentation
  program is stricter and cannot be run here).
- The known limits each step lists in `CLAUDE.md` and `docs/history/round-summary.md`; R8b's (a page that still draws itself is not
  duplicated or moved; a moved page no longer follows its texts).
- A small thing seen by S16, left as built: the switch over a cover's slide and the panel's file row share the id `ed-end-upload`
  (the switch is hidden on a presentation's own cover; nothing acts wrongly).

## The round after D4 (started 12 December 2026): read this first

**The owner gave observations 39 to 58** (`docs/observations.md`, the last section: each in the owner's words with the choices
taken), chose the mocks (`docs/history/mocks/after-d4-mocks.html`, observation 57) and said **"start building"**. **The plan is section
14 of `docs/plan-editor.md`**: 20 steps R1 to R20, then S16, one session per step, a model per step; how the round is run is its
14.1. **The record of what each step built is `docs/history/round-summary.md`** (one entry per merged step). The coordinator of this round
is `session_01R7sWUMBKPHWtSo2NBmR54s` (the new Claude account).

**Mode** (observation 58): build on without stopping until the owner says "stop": each step is reviewed, merged (the procedure
below, under "Tools and settings in force"), its session archived, the owner told in the coordinating conversation what it
accomplished, the next started. Stop only on "stop", a step that does not pass, a merge that is not clean, or a question only
the owner can answer. **Before R8 starts the owner corrects the list of Organization pages** (simple, special, live figures;
proposed in the plan's R8). **The Draw fault of "From a description" (observation 39.5) was reproduced and mended by R4** (decision 722); the second tile of a
presentation's slide on the home (observation 49) was R2's.

**Standing rules of the round**: Madav Studio's own (observation 51: none of the names the vendor, a presentation program, spreadsheet, Word or
Office in new code, comments or checks; allowed only in a sentence on screen that says what kind of file is read or written);
one central ecosystem (observations 26 and 58); the right-hand panel as cards with visual pickers once R3 has landed; light
testing (observation 32); plain words to the owner (observation 37).

**The order** (R-round): R1 (merged, DTCKit/DTCKit#153, live), R2 (merged, DTCKit/DTCKit#154, live), R3 (merged, DTCKit/DTCKit#155, live), R4 (merged, DTCKit/DTCKit#156, live), R5 (merged, DTCKit/DTCKit#157, live), R6 (merged, DTCKit/DTCKit#158, live), R6b (merged, DTCKit/DTCKit#159, live; decisions 757 to 772), R7 (merged, DTCKit/DTCKit#160, live; decisions 773 to 788; R7b left: decision 788, its place to be set), R6c (merged, DTCKit/DTCKit#162, live; decisions 789 to 799; R6d left: decision 799; placed before S16 by the owner on 12 December 2026, "Before"), T1 (merged, DTCKit/DTCKit#163, live; decisions 800 to 803; for S16: the check "a slide's small drawing on the home shows its icon from the first visit" of the block "One icon picker" fails, as it did before T1), R9 (merged, DTCKit/DTCKit#164, live; decisions 804 to 817), R10 (merged, DTCKit/DTCKit#165, live; decisions 818 to 829; no R10b), R11 (merged, DTCKit/DTCKit#166, live; decisions 830 to 841; no R11b), R12 (merged, DTCKit/DTCKit#167, live; decisions 842 to 852; no R12b), R13 (merged, DTCKit/DTCKit#168, live; decisions 853 to 866; no R13b), R14 (merged, DTCKit/DTCKit#169, live; decisions 867 to 879; no R14b), R15 (merged, DTCKit/DTCKit#170, live; decisions 880 to 890; no R15b; preview version 20 (id 1797076309-bb75), 8,359,462 bytes, its block passed on the published file; see `docs/history/round-summary.md`), R16 (merged, DTCKit/DTCKit#171, live; decisions 891 to 901: the list of everything on a page from the top line, icons and shapes of one's own, `assets/icons/yours/` and `assets/shapes/` built in; preview version 21 (id 1797078935-9e39), 8,410,466 bytes, its block passed on the published file; see `docs/history/round-summary.md`), R17 (merged, DTCKit/DTCKit#172, live; decisions 902 to 908: the chart window as a gallery of real charts with source chips, the Add window the same, chart icons Set 2; preview version 22 (id 1797080272-94df), 8,423,378 bytes, its block passed on the published file; see `docs/history/round-summary.md`), R18 (merged, DTCKit/DTCKit#173, live; decisions 909 to 925: a chart's source arrow and filter icon in its corner wherever it stands, every option of the Add window in the panel as cards through the engine's own rules, a tile's small head on a chart of a slide; preview version 23 (id 1797082490-b91a), 8,462,180 bytes, its block passed on the published file), R19 (merged, DTCKit/DTCKit#174, live; decisions 926 to 935: the Colours window in one view as Madav's own, the mock's section 5; preview version 24 (id 1797083882-e87c), 8,462,668 bytes; its block passed on the published file), R8 (merged, DTCKit/DTCKit#175, live; decisions 936 to 953: Organization's pages delivered as slides of things by one rule, special drawings one live block that can be deleted, live figure tiles as live pieces, steps and links kept; **R8b left**, its place the owner's to set; preview version 25 (id 1797091468-a27c), 8,508,862 bytes, its block passed on the published copy; see `docs/history/round-summary.md`), R6d (merged, DTCKit/DTCKit#176, live; decisions 954 to 965: words on a curve or in a form that is no rectangle as the page's own, a double outline as a value, a connector written anew kept joined, inner shadows checked on screen; before R20, which must stay last before S16), R8b (merged, DTCKit/DTCKit#177, live; decisions 966 to 978; placed by the owner on 12 December 2026, "Before" R20: a delivered Organization page as a true slide of the presentation, then the hidden-pages list and the simple views go; the leadership chart in the editing screen; Services by CoE; a delivered page on a phone and on a dark ground), R20 (merged, DTCKit/DTCKit#178, live; preview version 29 (id 1797098063-2c1d), 8,530,203 bytes, its block passed on the published copy; decisions 979 to 986: the names sweep, `tests/names_allowed.json` and `tests/test_names.py`, `PORTAL.deckfile`), S16.

**The preview artifact** of the new account: https://claude.ai/artifact/47MzE94sxURLDDhhkJiwaS (slug
`192ecfe5-399b-4a0b-aa0a-4ea142773b83`); how it is published is said just below, in the status of 11 December. **Since R8b (12 December 2026) it holds R8b's build (built, waiting for review): version 28 (id 1797096178-80b3), 8,530,343 bytes** (published by the R8b worker with the Artifact tool, the copy made as said below; the block "What R8 left of Organization (round step R8b" was run on that copy). **Before it, since R6d, R6d's build (built, waiting for review): version 27 (id 1797093443-180a), 8,518,173 bytes** (published by the R6d worker; the block "What R6c left of a file's things (round step R6d" passed on that copy). **Before it, since R8, R8's build: version 25 (id 1797091468-a27c), 8,508,862 bytes** (published by the R8 worker; the block "Organization is a presentation (round step R8" passed on that copy; before it, R19's version 24). **Before that, since R18 it held R18's build (built, waiting for review): version 23 (id 1797082490-b91a), 8,462,180 bytes** (published by the R18 worker; the block "A chart on a slide: full options and its head (round step R18" passed on that copy; before it, R17's version 22). **Before that, since R14 it held R14's build: version 19 (id 1797074147-69c1), 8,326,283 bytes** (published by the R14 worker; the block "Merge shapes (round step R14" was run on that copy; before it, R13's version 18 (id 1797072422-fb6c), 8,306,268 bytes, published by the R13 worker; the block "Text options and word styles (round step R13" passed on that copy; before it, R12's version 17 (id 1797070513-f65b), 8,286,935 bytes; before it, R10's version 15 (id 1797066330-6d02), 8,211,130 bytes, published by the R10 worker; the block "Shapes handled as expected (round step R10" passed on that copy; before it, R9's version 14 (id 1797064587-fca2), 8,203,067 bytes; published by the R9 worker; the block "Connectors redesigned (round step R9" passed on that copy; before it, T1's version 13 (id 1797062513-6642), 8,181,356 bytes; published by the T1 worker: the owner's two built-in slide templates out, the page about 0.9 MB lighter; before it, R6c's version 12 (id 1797061091-6864), 9,067,109 bytes, published by the R6c worker; the block "What R6b left of a file's things (round step R6c" passed on that copy; before it, R7's version 11 (id 1797058658-2692), 9,052,908 bytes, published by the R7 worker; the block "Slide files as templates (round step R7" passed on that copy; before it, R6b's version 10 (id 1797056251-00c2), 8,073,750 bytes; before it, R6's version 9 (id 1797051860-d05f), 8,045,673 bytes, published by the R6 worker; before it, R5's version 8 (id 1797048491-27cc), 8,020,733 bytes, published by the R5 worker; before it, R4's version 7 (id 1797046200-34a2), 8,004,404 bytes, published by the R4 worker; before it, R3's version 6 (id 1797043240-6877), 7,974,849 bytes, published by the R3 worker; before it, R2's version 4 (id 1797040473-538b), 7,951,073 bytes) (published by the R2 worker with its Artifact tool; the block "A slide lives in one place" passed on that copy; before it, R1's version 3). A step session has no `publish_files` or
`get_artifact` tool: R1 published with the session's own Artifact tool (read the artifact by its link first, then publish the whole
document made as described below, with the link as `url`; the capabilities carry forward), and ran its block on that copy.

## Status at the end of 11 December 2026 (read this first)

**Where things stand, in one paragraph.** Every step of the editor plan up to and including **D4 is built, checked, merged into `main`
and live** at https://dtckit.pages.dev (pull request DTCKit/DTCKit#149, merge commit e8e0e71; Cloudflare's production deploy of it
finished). The work branch `claude/charming-clarke-hi2dzl` is level with `main` plus handoff commits only. **Nothing is building, no
step session is open, nothing is unmerged.** **The preview artifact is now the new account's: https://claude.ai/artifact/47MzE94sxURLDDhhkJiwaS (slug
`192ecfe5-399b-4a0b-aa0a-4ea142773b83`), published on 11 December 2026 from `main` at 5dc3d90 (D4, the same build as the old preview's version 28).**
The old account's preview (https://claude.ai/artifact/CyRMeJbnrtUore2MQAnE9b, slug `60f52fad-de92-4ab0-bcff-2c59c138933e`) cannot
be reached from the new account and is a record only. **One step of the plan is left: S16** (the full walk and the mock's 27
screens, then the backlog reviewed with the owner; observation 20). **The owner asked to stop after D4** (observation 38: "Stop after D4,
and I will share all my observations and feedback"), so **S16 has not started and must not start** until the owner's observations are
captured in `docs/observations.md`, settled with the owner and built as a fix round, and the owner says to go on.

**The new account's coordinator (11 December 2026, session `session_01R7sWUMBKPHWtSo2NBmR54s`)** read everything, published the new
preview above and waits for the owner's observations (capture only, observation 39 onwards; nothing is built until "start building").
**How the preview is published in the new account** (the tools differ from the old account's): `python3 -m engine artifact`; the file
`.artifacts/dtc-portal.html` starts at `<title>` and the publishing tool wants a whole document, so write a copy in the scratch folder
that puts `<!DOCTYPE html><html><head>` with `<meta charset>`, the viewport meta, `<title>DTCOps preview: theme editor build</title>`,
the `<meta name="claude:search" …>` line and the old service's small `<style>` (the first line of `docs/history/artifacts/preview-v28.html`
shows it) and `</head><body>` before the file's content from its second line on, and `</body></html>` after it; publish that copy as
`index.html` with `publish_files` (slug `192ecfe5-399b-4a0b-aa0a-4ea142773b83`, `base_version` from `get_artifact`). The capabilities of
`pages.index.capabilities` in `portal.config.json` are declared on it (`declare_capabilities`) and carry forward. Reading 8 MB back
is too much for a session: compare the served `size` (`read_file` with `limit: 3`) with the copy's bytes, then run the step's block
on the copy with `tools/check-block.js`. Checked so on 11 December: 8,018,496 bytes both, the block "The sweep" passed. **Since 13 December 2026 (steps N8 on)** a
worker's session has the Artifact tool instead of `publish_files` and `get_artifact`: read the artifact by its link first, then publish
the same wrapped copy with the link as `url` (the capabilities carry forward); the result gives the bytes sent. **Since 15 December 2026 (step L4)**: the Artifact tool wraps the page in its own skeleton (546 bytes), so publish `.artifacts/dtc-portal.html` as it is, with no wrapper of one's own (a wrapped copy is served with two document heads); the served file is then the file sent, whole, after that skeleton.

**What the next coordinating session does first.**
1. Read this section, "The coordinating session", and observations 33 to 38 of `docs/observations.md`.
2. **Capture first** (CLAUDE.md: "Capture first, build only on 'start building'"): the owner sends observations and feedback (often from a
   phone, with screenshots marked in red). Write each into `docs/observations.md` as observation 39 onwards, in the owner's words, with what
   a red mark shows; answer questions; ask open questions with the question tool, recommended option first, each question standing on its
   own; write the owner's choices in. **Build nothing, start no step session, change no code until the owner says "start building".**
3. Then: the settled observations are built as a fix round (one session per piece, or per group the owner agrees to, each merged as the
   steps were), then S16 (briefed from the plan's S16 and observation 20; no workflow entry), on **Opus**.
4. Say in plain words what the owner will see and do, never a step's title alone (observation 37: the owner did not understand "every
   way a slide is made writes a canvas slide").

**Tools and settings in force.**
- **Models**: Fable's weekly limit was reached on 11 December at 09:36 UTC and resets **16 December 2026, 11:00 UTC**. Every step since
  S14 ran on **Opus** (`model: "opus"` in `create_session`) by the owner's choice ("Continue on opus", observation 35). Use Opus until
  the owner says otherwise.
- **The hourly check-in** `trig_0133h1KejtzFETo53AsfT4jh` ("Editor build: coordinator hourly check-in", bound to the old coordinator
  `session_01AxkzwaRibW5VuKrsQTXee5`) is **switched off**. A new coordinator makes its own (bound to itself) only when building starts;
  leave the old one off (or delete it), so two coordinators never merge.
- **Merging** (as done for #142 to #149): on the branch `python3 -m engine build` must leave `git status` clean, `python3 -m unittest
  discover -s tests` must pass (145 tests, 2 skipped, at D4), `python3 tools/tokens.py --check` must pass, `git merge-tree --write-tree
  origin/main HEAD` must be clean; open the pull request (head `claude/charming-clarke-hi2dzl`, base `main`, not a draft, ending with the
  attribution lines), merge with `gh api -X PUT repos/DTCKit/DTCKit/pulls/<n>/merge -f merge_method=merge` (**GitHub once answered
  "Base branch was modified" (405) with nothing changed: wait a few seconds and merge again**), **then wait for Cloudflare's production
  deploy of the merge commit** (`gh api repos/DTCKit/DTCKit/commits/<sha>/check-runs`: "Cloudflare Pages" completed, success, and its
  summary with **no** "Branch Preview URL"), and only then level the branch (`git push origin
  origin/main:refs/heads/claude/charming-clarke-hi2dzl`, `git pull --ff-only`; `git reset --hard` is refused here). Levelling at once made
  the app stay old (found 11 December, observation 34).
- **A step session rewrites the "The order" line below as it finishes**: edit that line by finding its current words, never by assuming
  them.
- **A step's checker sends a first message from a sub-agent before the step's final report**: merge only on the final report (it names
  the preview version and the next step's open choices), after the handoff commit.
- Commits by the coordinator end with the line `Claude-Session: https://claude.ai/code/session_…` alone; **no model name** in commits,
  pull requests or documents. Never ask anyone to paste a secret.

**The owner continues in a new Claude account (said on 11 December 2026)**: "I will be continuing in a new cloud account, not this
account, so make sure you update everything and store it in Git." Everything needed to go on is in this repository (code, data, docs,
`CLAUDE.md`, this handoff, `docs/observations.md`, `docs/plan-editor.md`, `.claude/workflows/editor-build.js`). What belongs to the old
account and does **not** move (see also "Under another Claude account" further down):
- **The two artifacts**: the published portal (`pages.index.artifact` in `portal.config.json`, https://claude.ai/artifact/EtX4dqmp5AKiEgUG6BPTsk)
  and the editor build's **preview** (https://claude.ai/artifact/CyRMeJbnrtUore2MQAnE9b, slug `60f52fad-de92-4ab0-bcff-2c59c138933e`,
  version 28) are private to the old account: the new account can neither open nor update them. **In the new account, publish a new
  preview** from the branch (`python3 -m engine artifact`, then the `publish` skill), use its link in every step brief and report in
  place of the old one, and write it here; when the owner wants the shareable portal moved too, publish it, put its address in
  `pages.index.artifact` and list the old one under `retiredArtifacts`. The app the owner uses, https://dtckit.pages.dev, is served by
  Cloudflare from `main` and does not depend on any Claude account: everything merged is live there.
  **A copy of both artifacts is kept in Git** (`docs/history/artifacts/`, the owner's request of 11 December 2026: "keep a copy of
  Artifact"): `preview-v28.html` (the preview at version 28) and `portal-published.html` (the published portal as it stood), exactly
  as each artifact served them, with `docs/history/artifacts/README.md`. The new account may republish one of these files as it is (the
  `publish` skill), or build afresh from the branch, which is newer.
- **Sessions and the scheduled check-in**: the session ids written in this file and the plan (`session_01Axkzw…`) and the hourly check-in
  `trig_0133h1KejtzFETo53AsfT4jh` are the old account's: kept here as a record only; none can be reached, messaged or resumed from the
  new account. The new coordinator starts its own step sessions and makes its own check-in when building starts. (The old check-in is
  switched off; the owner may delete it from the old account.)
- **GitHub**: the new account connects a GitHub user who can write to `DTCKit/DTCKit` (and `DTCKit/OpsData` for data), and the Claude
  GitHub App on the organization `DTCKit` must cover the new account's sessions; pushes go to the branch `claude/charming-clarke-hi2dzl`
  (merged into `main` through pull requests, as merge commits).
- **Model limits are per account**: Fable's limit noted above is the old account's; the owner chose Opus for the remaining steps
  (observation 35); ask the owner before switching back to Fable in the new account.

**Every step merged on 10 and 11 December 2026, in order** (pull request, model; the plan's section has each step's full "Status: built"
line and its decisions; "What the owner may notice, by merged step" below has what changed for the owner and the known limits):

| Step | PR | What it did, in plain words |
|---|---|---|
| D1 | #126 | Deleted the old design-theme window; everything it did now lives on the editing screen. |
| S10a | #128 | Your own slides are drawn from the new canvas everywhere they are read (presenting, a viewer, a file). |
| S10b | #129 | Your own slides in a presentation program per object (editable shapes, a real title), in a whole-portal file and in information-only and PDF files. |
| S11 | #130 | A slide's editing screen: a slide is changed on the slide itself (title, subtitle, Text, Shape, Picture, Icon; the theme's parts changeable per slide; the Slide panel). |
| S11b | #131 | An Organization page opens in the editing screen with its own content as one live block; things can be added beside it. |
| S11c | #132 | The app's one icon picker (the owner's 2,176 Lucide icons, static or animated, weight, colour). |
| S12 | #133 | The New slide window: themes as cards, a slide from a theme or from scratch; a slide with no title is named "New slide". |
| S13a | #134 | Tables on a slide, as in a spreadsheet program and a presentation program: typing in cells, choosing cells, copy and paste, grips, widths, the presentation format's own table. |
| S12b | #135 | One experience for every presentation: a click reads, the pencil alone edits; the page of slides (choose several, delete with Undo); Archive and Recently deleted. |
| S12c | #136 | The New slide window's seven layouts per theme (Title, Title and content, Two content, Comparison, Section header, Picture with caption, Blank), "Click to add text" places, a slide's own ground picture. |
| S12d | #137 | A presentation's own Cover page and Closing page, editable for that presentation alone. |
| S6b | #138 | Smart guides: lines when edges or middles line up, equal-spacing arrows, same width or height while sizing. |
| (handoff only) | #139 | A redeploy so the app showed the new version (the Cloudflare branch-preview finding). |
| S6c | #140 | Connectors that stay joined: a line's ends join shapes' dots and follow them; straight, elbow, curved; the presentation format's own connectors. |
| S13b | #141 | A table's look: eight styles, header/total/banded switches, cell fills and borders, words in cells dressed, the delete cross set apart from the grips. Preview 20. |
| S13c | #142 | A table's figures, as in a spreadsheet program: number formats, totals, sort, colour scale and data bars, fill handle, margins, shrink to fit, direction, bullets. Preview 21. |
| S14 | #143 | Charts on a slide that stay live: a Chart window (a portal page, your own figures, a file, typed figures), each chart with its own filters and colours, "Make it a chart" on a table. First attempt on Fable stopped on its limit with nothing pushed; rebuilt on Opus. Preview 22. |
| S14b | #144 | Steps on a slide: a strip of numbered chips; things put in steps; dim, hide or stay; Play the flow; walked with the arrow when presenting; a presentation program one slide or a slide per step. Preview 23. |
| S14c | #145 | Click triggers on any object: Shows, Hides, Shows or hides, Highlights, Goes somewhere; a bolt marks a thing that acts; a presentation program fades and slide links. Preview 24. |
| S15 | #146 | Every way of making a slide (Put on a slide, a template, a presentation brought in, the assistant, Duplicate, Save as a layout) now makes an editing-screen slide at once, in the theme chosen in its window; a template brings only its layout and words. Preview 25. |
| S15b | #147 | Slim rulers; their corner turns them on or off and picks Inches, Centimetres or Points; every measure follows the unit (kept in inches). Preview 26. |
| D3 | #148 | Deleted the old way slides were built (the engine board on a slide, "This slide", the walk's board key); slides made before are carried whole at start-up; My dashboard untouched. Preview 27. |
| D4 | #149 | The sweep: what nothing uses any more removed (102 words, 7 patterns, dead functions and styles; the ribbon now only what dashboards use); three messages in French and Spanish; the empty subtitle placeholder grey again. Preview 28. |

**Decisions the step sessions took on their own, for the owner's review** (each is a numbered line of the plan's decision table; none was
asked of the owner yet; all are built as described): S6b 461 (several things chosen that are no group are not dragged together); S13b 501
and 502 (where the delete cross stands, what Delete does on a row or column); S13c 520 to 546, notably **540** (tables carried from older
slides now shrink long cells onto one line; Layout's switch turns it off); S14 551 to 564; S14b 573 to 599 (587: Dim, Hide, As they are
shown as icons); S14c 608 to 621; S15 624 to 637; S15b **642** (the rulers' on or off is one setting for a theme's pages and a slide's
screen) and **646** (the arrow keys step by the unit's snap); D3 654 to 658; D4 664 to 672. The open choices each step handed the next
were all taken as recommended (decisions 512 to 519, 547 to 550, 565 to 572, 600 to 607, 622 and 623, 638 to 641, 650 to 653, 659 to 663).

**Known small faults and limits left open** (from the step reports; none blocks use):
- S13c: a total under figures typed with k, M or bn is written out in full ("2k" + "3k" gives "5000"); a total loses the space after a
  currency sign; a per-cent figure in a money column is added as a plain number; the fill handle has no keyboard way; the heading's sort
  button does not show on touch.
- S14: a standard tile with no description of what it shows still follows its page's filters on a slide (Chargeback's "The three
  figures", also the Chart window's first choice; "Month by month"); the Chart window's chart drawings sit on light boxes in the device's
  dark face; a chart placed on an Organization page whose block fills the main area covers its lower third with nothing said; "This KPI
  could not be read." has no French or Spanish; a live chart on a white slide shows dark tiles in the dark face.
- S14b: on a slide of one's own presented in the dark face, a text with no colour of its own is dark on a dark ground (older); steps were
  not walked on touch; no step strip on an Organization page laid out as a slide or on a presentation's cover and closing.
- S14c: while choosing things, the Things button says "Done" with no count; "A step of this slide" is offered on a slide with no strip
  and explains itself instead of being greyed; not tried on touch.
- S15: in a template's detail at 1440 x 900, "Use this template" sits below the fold until the right column is scrolled; a template's
  hint words stand as ordinary words; with the browser's storage full, "A new slide" from Put on a slide stays empty but says where the
  tile went.
- S15b: "cm" sits tight in the rulers' corner button (not cut); a length reached by a drag shows as its simplest figure in cm or pt.
- D4: in the studio pane of a standard tile, "Full width" wraps over the Note label (Chargeback, 1440 px; older; dashboards are the
  owner's to review, observation 19a); `CLAUDE.md` still has the paragraph "Search and ask in words" though search is gone from the code
  (D4's open choice 2 for S16: remove it as a docs fix).
- **Nobody has opened an exported presentation file in a presentation program itself** (LibreOffice only): the owner opens one once, ideally one with
  connectors, a table, a chart, steps (a slide per step) and click triggers.
- The full walkthrough (every block) has not been run since the steps were built with light testing (observation 32): it is S16's.

**D4's open choices for S16** (recommended, not yet recorded as decisions): (1) fix what the full walk finds in S16 itself, a round per
fault; (2) remove the stale "Search and ask in words" text as a docs fix; (3) leave the "Full width" wrap for the owner's dashboard review
(observation 19a); (4) keep the canvas's `of` stamp until no `slide-*` record can exist (decision 659); (5) run `npm run check:browser`,
`npm run check:start` and `node tools/check-served.js` on the artifact once, then the mock's 27 screens light and dark.

**Backlog for after S16, reviewed with the owner first** (observation 20c): observation 8's format controls, 9b's suite-style gradient,
19a's dashboards on the right-hand panel and 26's engine beyond slides, 28e's Recently deleted for dashboards, 29's "Add icon" for one's
own SVG files, 30d's formulas in table cells, 63's animations of that kind for anything on any slide (to brainstorm with the owner at the end).

## The coordinating session (10 December 2026): read this first if you coordinate the build

One session **coordinates**; it builds nothing. Each step of `docs/plan-editor.md` is built in **a new session of its own** (the owner:
"every step is done by a new session"). The coordinator starts each step's session, merges it when it lands, and records the owner's
observations. **The owner chose to build on without waiting** (observation 22, resumed by observations 24 to 32): merge each step as it
lands and start the next, **until the owner says "I want a review"**; stop by yourself and tell the owner if a step does not pass its
check, a merge is not clean, a question only the owner can answer comes up, or S16 has finished (the backlog is reviewed with the owner
first, observation 20). When the owner gives observations, capture them first (`docs/observations.md`, the owner's words, what a red
mark shows), ask open questions with the question tool (recommended first), write the decisions in, and start nothing new until they are
settled (observation 24's pattern). **a presentation program is the measure for every slide build** (CLAUDE.md, observation 24g); **every capability
is a central component** reusable by dashboards later (observation 26); **dashboards are not touched in this build** (observation 19a).

**The order** (observation 31): S12b (#135), S12c (#136), S12d (#137), S6b (#138), S6c (#140), S13b (#141), S13c (#142), S14 (#143; first started on Fable, which stopped on its usage limit; rebuilt on Opus, session `session_01AxkzwZLZkeLPDfP7GKLXVU`), reviewed by the owner, who said "Continue" (11 December), S14b (#144), S14c (#145), S15 (#146), S15b (#147), D3 (#148), D4 (#149), **paused for the owner's observations** (the owner, 11 December: "Stop after D4, and I will share all my observations and feedback"; S16 starts only once they are captured in docs/observations.md and settled; D4's open choices for S16 are in its report and the plan),
S13c, S14, S14b, S14c, S15, S15b, D3, D4, S16. **Models** (observations 23 and 31): Fable 5.2 (`fable`) for S12b, S12c, S12d, S6b,
S6c, S13b, S13c, S14, S14b, S14c; Opus 5.5 (`opus`) for S15, S15b, D3, D4, S16. **What each covers**: S12b = observations 24a, 24f, 27, 28
(incl. 28e); S12c = 24c, 24e; S12d = 24d; S6b = 24b's smart guides and same-size snapping; S6c = 24b's connectors; S13b = a table's look
(observation 12's gallery and switches, borders per edge, shadow, corners, gradient; 30a dividers; 30e the delete cross set apart) and
the words in cells dressed as any text (30b); S13c = observation 12's number formats, margins, direction, lists in cells, totals, sort,
colour by value and 30c's fill handle (the plan already holds an S13b section written by S13a: S13b's session first splits it into S13b and
S13c); S14 = observation 11; S14b and S14c = observation 25; S15 = 16; S16 = 20 (no workflow entry: brief it from the plan's S16).

**Starting a step**: `create_session` on `https://github.com/DTCKit/DTCKit`, `source_revision` and `outcome_branch`
`claude/charming-clarke-hi2dzl`, the step's model, title "Editor build: <step>". The brief: read `docs/handoff.md` "Start here", the plan
and observations 8 to 33; if the plan has no section for the step, write it first from its observation; take the open choices the
previous step's report left as recommended and record them as decisions; run the named workflow `editor-build` with `{ "from": "<step>" }`
(its testing is light since observation 32: the builder's own tests and block, a twenty-minute checker for real faults only); update
the preview artifact (slug `192ecfe5-399b-4a0b-aa0a-4ea142773b83`, https://claude.ai/artifact/47MzE94sxURLDDhhkJiwaS; published as "Status at the end of
11 December 2026" above says) and check what was served; update this handoff and the step's "Status: built" line; push; end with a short report (passed or not, what changed, checks,
preview version, what the owner may notice, what is central and what is not, the next step's open choices with a recommendation); ask
no questions; do not merge or start the next step; never ask anyone to paste a secret; no model names in commits.

**When a step lands** ("Status: built" in its section of `docs/plan-editor.md` on the branch, and its session idle): read its report
(`list_events` with kinds `result`); if it did not pass, tell the owner and stop. Else, on the branch: `python3 -m engine build` must leave
`git status` clean, `python3 -m unittest discover -s tests` must pass, `python3 tools/tokens.py --check` must pass, and
`git merge-tree --write-tree origin/main HEAD` must be clean. Then open a pull request (head `claude/charming-clarke-hi2dzl`, base `main`,
not a draft; body: what the step did, its checks, the preview version, ending with the PR attribution lines), merge it as a merge commit
(`gh api -X PUT repos/DTCKit/DTCKit/pulls/<n>/merge -f merge_method=merge`), bring the branch level with `main`
(`git push origin origin/main:refs/heads/claude/charming-clarke-hi2dzl`, then `git pull --ff-only`; `git reset --hard` is refused here),
archive the step's session, send the owner ONE phone notification naming the step merged, and start the next step's session. Tell the
owner in a few lines what the step added and what they may notice.

**Observation 34 (11 December)**: finish every pending step of the plan without new scope; the owner's observations sent meanwhile are written down in `docs/observations.md` and built only as a fix round after S16. **After a merge, wait for Cloudflare's own deploy of the merge commit** (its check run's summary with no "Branch Preview URL") before levelling the branch; levelling at once made the app stay old (found 11 December).

**Keeping watch**: one scheduled check-in an hour (bound to the coordinating session) that does the above when a step lands, and a
background loop that checks the branch every five minutes for the step's "Status: built" line (its time limit is two hours: start it
again when it stops). A step now takes about one to two and a half hours.

**The owner talks to the coordinating session**, never to a step's session, and is told on the phone once per merged step
(observation 33). **The coordinator of 10 December** (`session_01AxkzwXiqejs9UJq5BjevKe`) merged S12b (#135), started S12c, then starts the next
coordinator and switches its own hourly check-in off (`trig_01LC8gkbwtM6HCT4nui5xWLi`, bound to that session); the new coordinator makes
its own hourly check-in and five-minute watch as its first act, and watches S12c first. **S12d's open choices for S6b** (smart guides and same-size snapping, observation 24b, "Full smart guides"; take them as
recommended, record them as decisions): what a moved or sized thing lines up with (recommended: the edges and centres of every other
thing on the page and of the slide and its main area, within about six pixels on screen; the nearest wins); the guides and the tenth
of an inch (recommended: a guide in reach wins over the grid, Alt moves freely, the arrow keys never snap); equal spacing (recommended:
arrows between three things evenly spaced in a row or a column, against the nearest neighbours on each side); the same size while
sizing (recommended: the width or height of any other thing on the page, the nearest match, with an equal-size mark on both, as
a presentation program does; not only things in its row); a thing that is turned or a group (recommended: by its outer box, a group as one thing);
where the rule lives (recommended: one central rule in `canvas.js` that takes boxes and gives the place and the guides to draw, owing
nothing to slides or themes, used by the editing screen on a theme's pages, a slide and a presentation's cover and closing alike;
the table's own grips and a page's live block keep their gestures). **S12c's open choices for S12d, taken as recommended (decisions
431 to 435 of the plan), were**: where the deck's copies are kept (recommended: on the presentation's own record, each a canvas cleaned by the theme's rule
for a cover and a closing, so the theme stays as it is); when they are made (recommended: when a presentation is made, copied from the
theme its first slide wears; a presentation kept before gets them the first time its page of slides opens); what a new theme chosen
for the deck does to them (recommended: nothing, with "As the theme has it" on each to take the theme's again); whether a cover or a
closing can be deleted like a slide (recommended: hidden with Undo, put back from the strip's foot); the layouts of S12c for them
(recommended: none, they keep the theme's cover and closing pages). **S6b's open choices for S6c** (connectors, observation 24b, "Stay joined, follow"; take them as recommended unless the owner says otherwise): (1) which lines join: every line of the Shape gallery (straight, elbow, curved, with their arrowheads), a line stays a shape whose ends may each name a thing and a dot (recommended), not a new kind of thing; (2) the dots: four, the middle of each side of a thing's box (a turned thing's turned with it), shown on the things near the pointer while a line is drawn or one of its ends is dragged, an end within the guides' reach of a dot joins it (recommended; a presentation program's per-shape sites are a later refinement); (3) what joins: shapes, text boxes, pictures, icons, tables and places for content; not the title, the subtitle, the page number, a logo box, the main area or a page's live block (recommended); (4) following: moving, sizing or turning either thing moves the line's joined end, an elbow routes again through the middle; a joined end dragged off its dot lets go; a joined thing removed leaves the line where it stood, free; copies and groups keep the joins among what is copied (recommended); (5) the rule is central, in `canvas.js` beside `snap` (plain boxes and ends in, the dots and the line's place out), the screen only draws the dots (recommended); (6) in a presentation file a joined line is the presentation format's own connector (`p:cxnSp` with `stCxn` and `endCxn`), a free line as today (recommended); (7) on a theme's pages too, and on a presentation's own cover and closing (recommended: yes, one gesture). **All seven were taken as recommended (decisions 463 to 469 of the plan); what was chosen while building is decisions 470 to 481.** **S13b's open choices for S13c** (cells and the extras from a spreadsheet program; take them as recommended unless the owner says otherwise, and record them as decisions): (1) where a number format is kept: on the cells chosen (a whole column when it is chosen by its grip), as a value beside `f` (the format and its decimals), the figure kept as typed and only shown formatted; the currency by the app's one rule (recommended); (2) totals: with Total row on, a figure column's total is worked out by one rule in `canvas.js` beside `tlook` and shown where the total row's cell is empty; typed over, it is kept as typed (recommended); (3) sort: a one-time reorder of the rows under the header row (and over the total row) by a column, one Undo, refused in words through a merged cell (recommended); (4) colour by value: a value on the table per figure column (a colour scale or data bars), read by `tlook` as the cells' ground, so the slide and the file agree; data bars have no twin in a presentation program (recommended); (5) the fill handle: a small square on the screen's layer at the lower right corner of the cells chosen; what it fills is one rule on plain values in `canvas.js` (a copy, a series by its step, months and weekdays by name, a text ending in a number), naming nothing of slides (recommended); (6) cell margins: the table's own `cpad` in the panel, for every cell (recommended; per cell later, if asked); (7) text direction and lists in a cell: values on the cell (`dir`; a list kind for its lines), written as the presentation format's own (`vert`, bullets) (recommended); (8) "Shrink text to fit": the table's `fit` that S13a keeps (recommended). **S6c's open choice for S14** (take it as recommended unless the owner says otherwise): whether a live chart may hold a line's end (recommended: yes, by the four dots of its box, as a picture does; decision 476 leaves it out until the chart has its tools). **Open choices already given for later steps** (take them as
recommended, record them as decisions): S13a's for the tables' look and extras (now S13b and S13c): a small gallery of about eight
styles built from the theme's colours; borders per edge of the chosen cells (all, outer, inner, each side, none) with colour and width,
no diagonals; number formats from the engine's set (number, thousands, millions, currency, percent, decimals) per column or per chosen
cells; sort a one-time reorder of rows; a totals row recalculated when cells change, no formulas; colour by value as data bars and a
colour scale only, as the pivot's rules; the look and formats built as central pieces in `canvas.js` and `deckfile.js`.

**What the owner may notice, by merged step** (kept here so nothing is lost before the review; each is said in that step's status line
in `docs/plan-editor.md` too):
- S10b: on screen and in the PDF a dark logo on another theme's dark ground is not turned white; a slide of another theme counts its page
  number across the whole deck.
- S11: on a phone the insert bar's last chip (Icon) is cut at the edge (so since S4); on a slide reached by a link while presenting an
  editor sees the old first line of tools and no way into the editing screen. (The emptied title and the double click were fixed in S12.)
- S11b: on a phone the page inside its block is drawn small; a page's layout is not shared through the shared store; below about 1300 px
  the longest top-line sentences can end in an ellipsis. Not checked: the PDF of a laid-out page, the presenter window, Back up and
  Restore of a layout, the pencil on a laid-out slide in a downloaded file.
- S11c: Insert > Icon of the format ribbon cannot be reached (no page shows the ribbon's Insert); icons' names and search words stay
  English; on a phone the picker draws its grid down to an icon far in the list; "clock" and "warning" became their nearest Lucide twins;
  a few unused words and styles are left for D4.
- S12: a presentation made from the home stands in no folder yet its slides show among the first section's tiles (an older rule); the
  theme cards' drawings show no band behind the title.
- S13a: a table at the very top of the place for content has its column grips touching the subtitle; a table in a group is changed only
  after ungrouping; on a phone the table's tools are as large as on a wide window; a typed row height is a minimum.
- S12b: the Organization page no longer has text tiles or "Edit tiles" (each page a small live drawing); a new slide no longer opens
  straight into the editor, the pencil does; on a presentation's own page the bar's Download still opens the portal's Download window
  with every page ticked, not the presentation alone (known limit, for review). Central: `PORTAL.sorter` (the page of slides and its
  selection rule), `PORTAL.workspace.shelf` / `PORTAL.shell.shelf`, `PORTAL.shell.present.mini`; still tied to slides (backlog,
  observation 26): the slide operations and their Undo (`PORTAL.shell.slides.ops`, `.hist`), the home's description of a page of
  slides, the Rename window, the editor's strip.
- S12c: New slide opens a gallery (the themes in a row, then the chosen theme's seven layouts and From scratch; saved layouts in a row
  below) and a new slide from "Title and content" carries a place that says "Click to add text" in the editor (never shown when read
  or presented); the Slide panel has Picture, Fit and Transparency for the slide's own ground. Known: a card's body sample words are
  small (true size); a slide with a ground picture comes in with its own frame while presenting. Central: `PORTAL.chooser` (any window
  of cards to start from), the layouts' rule, the places and a slide's ground picture in `canvas.js`; tied to slides: the New slide
  window's description (`slNew`) and the editing screen's handling of a place.
- S12d: a new presentation has its own "Cover page" and "Closing page", first and last on its page of slides, in the strip beside a
  slide that is read and in the editing screen's strip (a presentation kept before gets them when its page of slides opens); a click
  reads one (`#cover-<id>`, `#closing-<id>`), the pencil opens it in the editing screen, where its title and presenter's line are
  typed for that presentation alone; Delete hides one with Undo and a dashed tile (or the strip's foot) puts it back; "As the theme
  has it" takes the theme's page again; Present plays cover, slides, closing; the presentation file and the presentation file of that
  presentation alone hold them (the Download window on its page opens with its slides alone ticked). Known: it keeps no picture or
  logo of its own (its theme's, by their place); one on the theme's own presentation file is not switched to a designed page there; a
  slide by itself still has none. A file of chosen pages now holds slides of one's own at all (before, a presentation file of slides
  alone opened on no page). Central: the canvas's rule for a theme's cover and closing page and its renderer, the sorter
  (`desc.add` may be a function), the editing screen's cover and closing page; tied to slides (backlog, observation 26): the shell's
  rules for a presentation's record (`decks.ends`), the page of slides' description, the read strip (`PORTAL.deckStrip`).
- S6b (built, checked and pushed, to be merged; its checker fixed one fault, decision 462: a thing that keeps its shape, pulled
  past the corner across, stays the least it may be with its shape kept): in the editing screen a thing moved near another's edge or middle, the slide's or the main area's,
  clicks into line and a thin line in the brand colour runs through what shares it; at the end of a row or a column, or between two
  things, it stands evenly spaced with an arrow in each gap; sized, it takes another thing's width or height and both wear a small
  "=" mark; a thing drawn with a tool starts and ends on the lines and sizes it is near. So a thing no longer always lands on the
  tenth of an inch: within six pixels of a line or a size it takes that instead (Alt moves freely; the arrows of the keyboard never
  snap). Known: several things chosen that are no group are still not dragged together (a press on one chooses it alone; decision
  461, as before the step: a presentation program drags them together); a middle that meets a line may stand half a hundredth of an inch beside
  it (places are kept to a hundredth); equal spacing looks at the nearest neighbours only. Central: the rule (`PORTAL.canvas.snap`,
  plain boxes); tied to the editing screen (backlog, observation 26): what stands round a thing and the drawing of the marks.
- S6c (built, checked and pushed on 11 December 2026; to be merged; its checker fixed one fault, decision 482: a press on a dot
  that slipped placed a line of no length nobody could see): in the editing screen a line's tool in hand shows four
  dots on the thing the pointer is near (a shape, a text, a picture, an icon, a table, a place for content); a line let go on a dot
  stays joined to it and follows when either thing is moved, sized or turned (by hand, by the keys, in its panel, by Align, Lay out,
  Undo), an elbow or a curve bending again; the gallery has a curved connector; the line chosen shows two round ends (filled while
  joined) in the place of a box and eight handles; an end pulled away is free, pulled onto another dot it joins that one; a thing
  removed leaves its line where it stood; copies made together stay joined. The presentation file holds the presentation format's own connectors,
  joined to their shapes. **Changed for lines the owner knows**: every chosen line, joined or not, now shows its two ends instead of
  a box (a free line is still moved by its body and turned by its handle); a line with a joined end is not dragged or nudged as a
  whole ("This line is joined: drag one of its ends to free it."). Known: a line leaves a dot straight towards its other end and is
  not routed round things (two dots that face the same way: the elbow runs straight across; a presentation program swings it out and round); it
  stays on the dot it was joined at; the dots are the middles of the box's sides, not each form's own sites; a live chart and a
  drawing from an uploaded file hold no end yet. Central: the rule (`PORTAL.canvas.join`, plain boxes and points), what a line
  keeps with its cleaner (page and store), `geom`, the presentation writer; tied to the editing screen (backlog, observation 26): the
  drawing of the dots and the ends, which things of a page may hold an end, and asking the rule when a place changes.
- S13b (built and checked on 11 December 2026, pushed; the coordinator merges it. Its checker fixed one fault, decision 511: a
  table drawn on a canvas says its own words' colour again, which made the block "The canvas renderer" fail about one run in
  ten; its block is `node tools/check-block.js "// ---- A table's look (plan step S13b" "// ---- One experience for every
  presentation (plan step S12b;" site/index.html`): **a table on a slide has a look.** In the
  editing screen, a table chosen: every cell is seen (a thin line between the columns as between the rows, and round the table;
  tables made before show it too); the Table panel has **Style** (eight styles drawn small in the theme's colours: Grid, Light,
  Accent, Banded, Dark, Ruled, Framed, Filled; six switches: Header row, Total row, Banded rows, First column, Last column,
  Banded columns; Corner), **Typography** and **Paragraph** for the cells chosen (else every cell) and for words chosen while a
  cell is typed (Ctrl+B, I, U), **Cells** (Fill through the Colours window with a gradient, Borders: all, outside, inside, none,
  one side, with the pen's colour, width and dash) and **Effects** (a shadow); a value set by hand is marked and its arrow gives
  back what the style gives; Copy the look goes from a cell to the cells a drag passes over; a row or a column put in wears the
  look of the one beside it. **The cross that deletes left the grips** (observation 30e): a click on a grip chooses the row or
  the column whole, and only then one cross stands a clear gap beyond the grips at the far end of what is chosen (red under the
  pointer); the top line says "Row deleted" with Undo. **Changed for tables the owner knows**: no cross shows under the pointer
  any more; Delete on a row or a column chosen by its grip now deletes it (cells chosen any other way are still only emptied);
  the first row's line and the lines between rows are as before, the lines between columns and round the table are new. The
  presentation file holds the look as each cell's own fill, borders, anchor and runs, with the switches on the table (no named
  style); rounded corners and the shadow are not in the file. Known: on a ground of the theme's own dark colour the Dark style's
  header row is the ground's colour; no control sets a cell to "no fill"; copying cells carries their words, not their look; a
  border set by hand is kept on both cells it lies between (a row moved away leaves its neighbour's side of the line). To
  confirm with the owner: where the cross stands and what Delete does (decisions 501 and 502). Central: the styles and the one
  rule that reads them (`PORTAL.canvas.TSTYLES`, `tlook`), the cleaner of a cell's look, the renderer and the presentation program
  writer; tied to the editing screen (backlog, observation 26): the panel's getters and setters, the gallery's cards, the pen,
  Copy the look between cells and the table's tools. **The preview is published at version 20**, from commit 650aa2d (S13b with its
  checker's fix), checked as served: the step's walkthrough block passes on the served page and `TSTYLES`, `tlook`, `tbGallery`
  and `ed-tx` are in it.
- S13c (built on 11 December 2026 by its builder; **its checker found one fault, fixed it and pushed the branch**: "Remove the
  column" from the cells' menu on a cell of the last column failed in the heading's sort button, which read the cell under the
  pointer as the table had it before, decision 546; not merged: the coordinator merges it; **the preview is published at version 21**, from commit 3fa5435, checked as served: `tbSortLay`, `tbHotOf`, `tsay` and "Add a total row" are in the served page as often as in the local build; its block is `node
  tools/check-block.js "// ---- A table's cells and the extras from a spreadsheet (plan step S13c" "// ---- One experience for
  every presentation (plan step S12b;" site/index.html`): **a table on a slide has a spreadsheet's handful of tools.** In the editing screen, a table chosen: the Table panel
  has **Figures** (Format for the cells chosen, or a whole column chosen by its grip: as typed, a number with its thousands
  apart, the company's currency, a per cent, with Decimals; Colour by value: a colour scale or data bars, in a colour of one's
  own; Sort; Totals: "Add a total row"), **Layout** (the cells' Margins; Shrink text to fit) and, in Paragraph, **Direction**
  (words turned a quarter) and **Bullets** (a list in a cell; Alt+Enter types a new line). **A total row's empty cells add
  their column up** and follow every figure typed (typed over, a total is kept as typed). **A sort button shows on the heading
  of the column under the pointer** (the smallest first, a second click the largest first; also in the panel and the cells'
  menu; the total row stays; one Undo). **The cells chosen have a spreadsheet's fill handle** at their lower right corner (a copy, a
  series by its step, months and weekdays by name, a text ending in a number, Ctrl copies, a double click fills down). The
  slide reads and presents so, and the presentation file holds the figures as they show, the totals, the scale as the cells'
  fills (no data bars: a presentation program has none), the margins, the direction and the lists as the presentation format's own. **Changed for tables
  the owner knows**: a table whose Total row switch is on now shows a total in every empty cell of its last row under a column
  of figures; **a table carried from a slide made before the canvas holds "shrink to fit" and now shows its long cells smaller
  on one line** (Layout's switch turns it off); with cells chosen, the table's own handle at a place where the fill handle
  stands (the corner of the last cell, the middle of a side) steps aside for it; what the top line said with an Undo is put
  away when another step of the table is taken. Known: a total is hidden only by typing over it; a per cent shows the figure
  as typed with its sign (not times a hundred); one colour a scale; the fill handle is the pointer's alone and the heading's
  sort button does not show on a touch screen (the panel and the menu sort there); Copy the look and Ctrl+C do not carry a
  number format; words turned up the cell were seen in Chromium only. To confirm with the owner: decisions 520 to 545 (the
  formats offered, how a figure is read, where the sort button stands, the scale's strengths, what one cell alone fills).
  Central: the rules that read and write a figure and say what a cell shows (`PORTAL.canvas.tnum`, `tfmt`, `tsay`), colour by
  value in `tlook`, the cleaner, the renderer and the presentation writer, and the two rules on plain words a fill and a sort
  ask (`PORTAL.canvas.series`, `order`: they name nothing of slides, themes or tables); tied to the editing screen (backlog,
  observation 26): the fill handle and the sort button on the screen's layer, which cells a fill covers, the typing of a list
  in a cell and the panel's getters and setters. **The preview was not published by the builder** (the step's session does
  that after the checker).
- S14 (built on 11 December 2026 by its builder; checked (one round: decision 564) and pushed, d86e636; not merged: the coordinator merges it; **the preview is published at version 22**, from commit d86e636, checked as served: the step's block passes on the served page and `ed-chart-win`, `lensMake` and `chartWin` are in it as often as in the local build; its block is `node tools/check-block.js "// ----
  Charts on a slide stay live" "// ---- the names of what the browser keeps are neutral" site/index.html`): **a chart on a slide is
  placed and changed in the editing screen, live, with a view of its own** (observation 11). The Chart chip opens one window (the app's
  chooser) of where its figures come from (the portal's pages, the reader's data sets, a file of one's own, figures typed) and what of
  it (a new chart in that page's own window, a KPI it already has by its name, one of its columns by itself); the chart stands across
  the place for content. Its panel: Figures from, Form, Measure, By, Months, Lit, Change it · In its page, Edit the figures; Tile;
  Appearance (Colour, Others, Look); Size and position; Arrange. A click on a mark of the chart chosen, of a slide read or presented,
  filters the slide's charts of that page and never the page ("1 filter on · Show all"); the slide reads as kept once it is left. The
  Table panel has Make it a chart. **Changed for charts the owner knows**: a chart carried onto a slide before now shows every line of
  its page under its own view, and a click on it no longer filters the dashboard; a standard tile drawn by its page alone with no words
  of what it shows (the three figures, a list of every line, a block's own drawing) still follows its page. Known: Lit only for a
  chart of one grouping with no split (the monthly chart split by type has none); Months is a quick choice; on the screen a chosen
  chart's marks answer a click, not the pointer resting on them. To confirm with the owner: decisions 551 to 563 (where the view is
  kept, when a click is let go, a standard tile with no words). Central: the engine's view of its own for any KPI (`lens`, `pin`,
  `about`, `as`, `fits`, `formOf`, `art`; `PORTAL.farNode` with `o.lenses`), the chooser; tied to the editing screen (backlog,
  observation 26): the Chart window's description, the Chart panel's getters and setters, the click on a chosen chart's mark, Make it
  a chart. **The preview was not published by the builder** (the step's session does that after the checker). **Its checker's round**
  (one round) fixed one fault: a chart put beside an Organization page's own content was live in the editing screen but stood as a
  chart's icon wherever the page is read as a slide (presented, its presentation slide); it is now drawn there live, under its own view,
  fitted into its place (decision 564; `laidChart` in `present.js`; `PORTAL.slideKit.fit` now at the head of `views/lib/slide.js`; a
  check added to the block). Left for the owner (minor): the chooser's "A chart of it" starts on the page's first KPI, which for
  Chargeback is "The three figures", a tile with no view of its own; in a dark face that follows the device (no theme chosen in the
  bar) the chooser's form drawings stand on light boxes; a chart placed on a page whose block fills the main area lands over the
  page's lower third (said nowhere).
- S14b (built on 11 December 2026 by its builder; checked (one round: decision 599, a file of information only of a slide with steps shows every step and no Play button) and pushed, 87ed101; not merged: the coordinator merges it; **the preview is published at version 23**, checked as served: the step's block passes on the served page and `stepShow`, `stepper` and "a slide per step" are in it as often as in the local build; its block is `node tools/check-block.js "// ----
  Steps on a slide" "// ---- the names of what the browser keeps are neutral" site/index.html`): **steps on a slide** (observation 25a,
  b and c). The insert bar's Steps chip places a step strip (one to a slide of one's own) of numbered chips named by typing over them
  (Tab to the next, a new one past the last); with the strip chosen a chip takes its step in hand and a click puts a thing in it or
  takes it out (a group as one), or "Shows in" in a thing's panel; Outside the step Dimmed, Hidden or As they are; Play the flow with
  its seconds. Read, a chip lights its part; presented, the right arrow walks the steps before the next slide, in the place of the
  show's build steps there; Play the flow plays by itself once the slide is in. a presentation program asks one slide or a slide per step (the
  Download window and the slide's own Download menu). Central: `PORTAL.canvas.step`, `stepShow`, `stepper`, the strip's model, cleaner
  and drawing; tied to slides (backlog, observation 26): the screen's step in hand, naming and panels, present.js's walk, the read
  view's wiring, the download's question and `ownSlide`'s slide per step. Known: a live chart in a step is not checked in a presentation file
  file of a slide per step; not walked on a touch screen. To confirm with the owner: decisions 587 to 598 (taken while building).
- S14c (built on 11 December 2026 by its builder, session `session_01AxkzwXiMNUPpM1WiDAYyzH`; checked (no fix round) and pushed, 2e28bea; not merged: the coordinator merges it; **the preview is published at version 24**, checked as served: the step's block passes on the served page and `onOf`, `wgMark` and "On click" are in it as often as in the local build; its checker
  passed; its block is `node tools/check-block.js "// ---- Triggers on any object (plan
  step S14c" "// ---- the names of what the browser keeps are neutral" site/index.html`): **triggers on any object** (observation 25a).
  A shape's, a picture's, an icon's, a text's, a table's or a live chart's panel has On click just before Arrange: Does as six icons
  (Nothing, Shows things, Hides things, Shows or hides things, Highlights things, Goes somewhere); the first four take the things in hand
  at once (picked on the slide as a step is, a group as one, one Undo each; nothing kept until a thing is clicked), Things says how many;
  Goes somewhere goes to the next slide by itself, then Goes to (a step, another slide, a page) and Which. A thing that acts wears a bolt
  on the screen. Read (the card, a file of the whole portal) and presented (Preview, a page laid out as a slide too), what a click shows
  starts hidden, a click acts (Tab and Enter too), a go to a slide moves the presentation, a click on a chart's mark still filters;
  leaving the slide gives it back, choosing a step undoes what clicks did. presentation program: show, hide and show-or-hide as the presentation format's own
  triggers, a go to a slide of the file as its hyperlink, the rest counted and said. Central: `PORTAL.canvas.trigger`, `on` and its
  cleaner, `stepShow` and `stepper` holding the state, the renderer's `.cv-act`, the writer's triggers and hyperlinks, the engine's
  `wgMark` on a mark's click event (one line in `press` of `lib/widgets.js`), `PORTAL.shell.slides.follow`; tied to slides (backlog,
  observation 26): the screen's On click and its marks, the read view's and present.js's wiring, `ownSlide`'s link. To confirm with the
  owner: decisions 608 to 621 (taken while building). Known: a presentation program itself not opened (LibreOffice renders the deck); a highlight has
  no twin there; not walked on a touch screen.
- S15 (built on 11 December 2026 by its builder, session `session_01AxkzwbPSh3vq161bTjrotm`; checked (one fix round: Put on a slide
  now says when the tile lies over what stood there, 8f7031f) and pushed; not merged: the coordinator merges it; **the preview is
  published at version 25**, checked as served: the step's block passes on the served page and `slThemeRow`, `slAssist`, `slOn` and
  `fresh` are in it as often as in the local build; its block is `node tools/check-block.js "// ---- Every way a slide is made writes a
  canvas slide" "// ---- the names of what the browser keeps are neutral" site/index.html`): **every way a slide is made writes a canvas
  slide** (observation 16). Put on a slide lays the tile on that slide's canvas (a layout's empty text place first, else under what
  stands, else over the lower third, said); the dashboard stays and says "On “<slide>”" with Open the slide (the editing screen, the
  tile chosen). The theme is chosen in each window that makes slides (a template's detail, Bring in a presentation, the assistant's
  card and From a description: the chooser's row, default first). A template brings its layout, words and transition only (its ground
  deleted from the gallery, both cleaners and the store's copy). Duplicate copies the canvas whole; a layout of one's own keeps its
  clicks with new ids (decision 622); Save as a template says a template keeps no clicks, and a deck's own clicks and links are left
  out and listed by Make it beautiful (decision 623). Central: `PORTAL.chooser.row`, `PORTAL.canvas.fresh`, `carry.slide`'s picture
  place, `slOn`; tied to slides: `slThemeRow`, `slPut`, `slAssist`, the deck and template makers with a theme. To confirm with the
  owner: decisions 624 to 637. Known: a template's hint words stand as ordinary words; a template's chart to choose stands as its hint
  words; in a template's detail at 1440 x 900 "Use this template" sits below the fold (the right column scrolls); Put on a slide onto
  "A new slide" when storage is full leaves the new slide empty yet says where it went; a deck's own clicks and links being listed is
  smoke-tested, not in a block.
- Every step: nobody has opened an exported presentation file in a presentation program itself (LibreOffice renders them); **the owner does that once** (since S6c also to see a joined line follow its shape there, and a connector that runs down first, which is written turned a quarter; since S13b also a styled table: its fills, its borders per edge and its switches; since S13c also a table's totals, its bullets and numbers in a cell, its turned words and its margins).

**S13c's open choices for S14** (charts on a slide, observation 11; take them as recommended unless the owner says otherwise):
(1) "Make it a chart" on a table that S13c dressed (decision 354 puts it in S14): which cells become the figures of one's own
(recommended: the rows under the header row and over the total row, `PORTAL.canvas.tbody`, each figure read as it was typed by
`PORTAL.canvas.tnum` whatever its format, the header row's words as the columns' names; a total worked out, a colour scale and
data bars are not carried; a merged cell counts once); (2) what a number format means for the chart (recommended: a column whose
cells are written as currency is a measure of money in the company's currency, a per cent column a measure that is averaged,
by the reader's own rules for a column's name; nothing else of the table's look goes along); (3) whether the table stays
(recommended: as observation 12 says, the chart takes the table's place, one Undo gives the table back). (4) whether a live chart may hold a
line's end (S6c's `PORTAL.canvas.joins` left it out): yes, by the four dots of its box, as a picture does. **All four are settled as
recommended (the coordinator's brief for S14, 11 December 2026): S14's builder records them as decisions in section 12 of the plan
and builds them.** (Recorded and built: decisions 547 to 550.)

**S14's open choices for S14b** (steps on a slide, observation 25a and 25b; take them as recommended unless the owner says
otherwise, and record them as decisions): (1) where a slide's steps are kept (recommended: on the slide's canvas, a list of named
steps, `steps: [{ id, name }]`, and on each thing the steps it shows in, a group as one thing); (2) the step strip (recommended: a
thing of the canvas of its own kind, placed and sized, drawn as numbered chips named by typing, inserted from the insert bar, one to
a slide); (3) what the things outside the chosen step do (recommended: the strip's own choice of Dim, Hide or Stay, Dim first, 25b);
(4) "Play the flow" (recommended: a switch on the strip with its speed, walking the steps once the slide is in); (5) presenting
(recommended: a chip's click lights its part; the right arrow walks the steps before the next slide, in the place of the slide's
build steps); (6) presentation program (recommended: asked when downloading, 25c: one slide with everything lit, or a slide per step); (7) where
the rule lives (recommended: one central rule in `canvas.js` that says from plain values which things show and how in a step,
owing nothing to slides, so a dashboard can ask it later); (8) a chart on a slide in a step (recommended: dimmed or hidden as a whole,
its own view unchanged).

**S14b's open choices for S14c** (triggers on any object, observation 25a; take them as recommended unless the owner says otherwise,
and record them as decisions): (1) where a trigger is kept (recommended: on the thing clicked, as values: `on: { do, things }` with
`do` one of show, hide, toggle, highlight, or `on: { go, to }` with `go` a step, a slide or a page; one action a thing); (2) which
things carry one (recommended: any thing of the slide's own: shape, picture, icon, text, table, chart; not the step strip, a theme's
part or a page's live block; on a chart a click on a mark still filters, the trigger acts on a click elsewhere on it); (3) how a thing a
trigger shows starts (recommended: hidden when the slide comes in, as a presentation program's triggered entrance; all back as the slide was once
it is left); (4) setting it up (recommended: an "On click" section in the thing's panel, its action as a row of icons and "Choose
things" picked on the slide as a step in hand is, one Undo each); (5) where it acts (recommended: presenting, the read card and a
file of the whole portal, with a hand pointer; on the editing screen only through Preview); (6) presentation program (recommended: go to a slide
as the presentation format's own hyperlink to that slide; show, hide and toggle as the presentation format's own triggered entrance and exit effects on the
shape clicked; highlight and go to a step or a page left out and said); (7) where the rule lives (recommended: one central rule in
`canvas.js` beside `step`, from plain values a new state of what shows, owing nothing to slides; highlight drawn by `stepShow`'s lit
look); (8) triggers and steps together (recommended: one state: choosing a step clears what triggers changed, and a trigger's "go to
step" walks the strip's steps).

**S14c's open choices for S15** (every way a slide is made writes a canvas slide; take them as recommended unless the owner says
otherwise, and record them as decisions): (1) a slide saved as a layout or as a template, and a slide made from one: whether its clicks
go along (recommended: a layout kept as objects keeps each thing's `on` with the ids mapped to the new slide's things, as a paste maps
them; a template made of tiles has none, and saving one says so); (2) a deck brought in from a presentation program whose slides carry triggers or
hyperlinks of their own (recommended: left out for now, said among Make it beautiful's changes; reading them is a step of its own).

**S15's open choices for S15b** (rulers; the plan's S15b already fixes the band, the corner's menu and the units; take these as
recommended and record them as decisions): (1) whether the smart guides' reach and the dots' reach stay six pixels on screen whatever
the unit (recommended: yes, a reach is on screen, not in a unit); (2) whether the table's Column width and Row height and a picture's
crop fields follow the unit (recommended: yes, every field written in inches follows it); (3) whether the unit is shared by a theme's
pages and a slide's screen (recommended: one unit for this device, both modes; the rulers' on or off stays each mode's own, as the grid
is); (4) whether Lay out's gaps and the Look's tile gap shown in pixels change (recommended: no, pixels stay pixels, decision 114).

**Merged so far today**: D1 (DTCKit/DTCKit#126), S10a (#128), S10b (#129), S11 (#130), S11b (#131), S11c (#132), S12 (#133), S13a (#134), S12b (#135), S12c (#136), S12d (#137), S6b (#138), S6c (#140), S13b (#141), S13c (#142), S14 (#143), S14b (#144), S14c (#145), S15 (#146), S15b (#147), D3 (#148), D4 (#149).
**D4 is built, checked (no fix round) and pushed** (11 December 2026; preview version 28, its block passed on the served copy; the coordinating session merges it): the sweep of what nothing
reaches any more (the format ribbon's Insert, Rotate and order, logo pick and arrowheads, which no dashboard shows; 102 entries of
`WORDS` and 7 frames of `PATS`; dead functions, variables, styles and walkthrough helpers), decision 660's French and Spanish, a
statement of `present.js` swallowed into a comment put back (decision 668), CLAUDE.md and the docs brought up to date; decisions 664
to 672; its block is `node tools/check-block.js "  // ---- The sweep (plan step D4" "  // ---- the names of what the browser keeps are
neutral" site/index.html`. **The owner said "Stop after D4"**: nothing further starts (no S16) until the owner's observations are
captured and settled.
**Backlog for after S16, reviewed with the owner first** (observation 20c): observation 8's format controls, 9b's suite-style gradient,
19a's dashboards on the right-hand panel and 26's engine beyond slides, 28e's Recently deleted for dashboards, 29's "Add icon" for one's
own SVG files, 30d's formulas in table cells, 63's animations of that kind for anything on any slide (to brainstorm with the owner at the end).

## Start here (10 December 2026): the new editor, one step per session

**Since step RS1 (13 December 2026) a step's rules go into its area's files, in full into `docs/reference/<area>.md` and in one line into `.claude/rules/<area>.md`, never into `CLAUDE.md`** (the root's table names each area and its paths).

**The owner's choice (10 December 2026):** "I think the session is going too long... we should not continue one session for a very,
very long time"; chosen: **one session per step**. Each session builds and checks ONE step of `docs/plan-editor.md` section 10,
reports it, and then says it is time for a new session.
**The next step starts only after the owner has reviewed the last one** (10 December 2026, "pause D1 until I review"): D1 was
started early by mistake, stopped within minutes and its session archived with nothing pushed; it was then built on the owner's word
(below). S10a starts only after the owner has reviewed D1.
**The owner's choice (10 December 2026): merge right after D1** ("Merge right after D1", over a full walk first): once D1 passes its
own checks and is pushed, pull request DTCKit/DTCKit#126 is merged into `main` so the owner tests the live app while the later steps are
built; the full walk still runs once at the end. Later steps continue on the same branch, restarted from `main`, with a new pull request.
The order the owner then gave (observation 10 in `docs/observations.md`): D1 lands (checked and pushed on 10 December), the second test
company is deleted from the codebase in a session of its own, and then pull request DTCKit/DTCKit#126 is merged.

**Where things stand.** Branch `claude/charming-clarke-hi2dzl`, draft pull request DTCKit/DTCKit#126, **not merged** (the merge waits
for the owner's word that the build is good). The build of observation 6, items bb and cc (the plan is `docs/plan-editor.md`; its
order since decisions 201 and 202: S8 → D2 → S9 → D1 → S10a → S10b → S11 → S12 → S13 → S14 → S15 → S15b → D3 → D4):
- **S1 to S8: built, checked and pushed** (each step's status line in section 10 says what it did).
- **D2 (the slide template deleted): built, checked and pushed** (its checker's second round finished on 10 December 2026: the
  walk's head and 38 blocks on `site/index.html`, `npm run check:start`, a deck rendered with `soffice`; the two checks of the walk's
  head that read the step `--fz-18` now measure the large tile's heading on the page; its status line in section 10 says the rest).
- **S9 (the switch): built, checked and pushed** (10 December 2026; the checker's one round fixed a default theme swapped in with a
  main logo of its own, which now opens the page afresh so the front page's band shows it, decision 217, commit b919522): Settings > Design
  themes lists the themes with their main page drawn small and **opens the new editing screen**; New theme starts in the house look;
  Preview presents a theme's cover, a page and its closing; every slide (and its presentation file) wears the default theme, a change
  shown at once on Done; every theme kept before the canvas is carried at boot and its plan removed; the shared store keeps `canvas`.
  Its status line in section 10 says the rest, its choices are decisions 214 to 228. The old screen (`coOpen`) is reached from no
  menu and its five walkthrough blocks are gone (decision 223); D1 deletes its code.
- **The preview is published at D1** (version 6, from commit 54c68b1, checked as served: the old screen's code is gone from it; S9 was
  version 5, from b919522): Settings > Design themes opens the new editing screen there (before S9 the owner saw the OLD screen: "I
  still see this").
- **D1 (the old theme screen, the band preview and the slide plan's rules deleted): built** (10 December 2026, by its builder; its
  checker found one gap and fixed it: a plan the shared store kept is now a line of the activity trail when it is carried as it is
  taken, checked in the block "Shared company settings", decision 236; then pushed): `coOpen` and its helpers, words and stylesheet, `PORTAL.brand.plan` and the store's `plan` twin
  are gone; a kept plan is carried by `PORTAL.canvas.carry.theme` (at boot, on open, and as the store's is taken), a kept template by
  `carry.base`, `portal.theme-screen` into `portal.editor`. Nothing changes on screen. Its status line in section 10 says the rest, its
  choices are decisions 229 to 236.
- **Ready to merge (10 December 2026):** `main` (with DTCKit/DTCKit#127: a page exported to a presentation file right after it was shown
  writes its settled figures) is merged into the branch (one conflict in `templates/styles/portal.css`: the branch's house-theme step
  kept and #127's rule added), and **the second test company is deleted from the codebase** (observation 10: done; what went and
  what stays is written there). Checked: unit tests (132), `tools/tokens.py --check`, `npm run check:start` (24 checks, now from the
  main company's own settings), #127's walkthrough block on `site/index.html`. **The preview is published at version 7**, from commit
  b223bcf, checked as served (#127's fix is in it).

- **Pull request DTCKit/DTCKit#126 is merged**; the branch `claude/charming-clarke-hi2dzl` restarted from `main` for S10a.
- **S10a (slides drawn from their canvas, and presented): built** (10 December 2026, by its builder; the owner's three choices are
  decisions 237 to 239, the builder's 240 to 255): every slide of one's own is carried at boot into `portal.canvas` (a tab becomes a
  slide of its own right after its slide) and is drawn from its canvas while presenting, for a viewer, in a file, while a file of
  information only is written; an editor (on a phone too: decision 256, the checker's) still changes it on its board until S11, and a presentation file
  file still writes the board until S10b. A slide of another theme comes in with its own ground and title; build steps go one thing at
  a time. Its status line in section 10 says the rest. Checked by its builder: unit tests, `tools/tokens.py --check`,
  `tools/check-canvas.mjs` and `tools/check-workspace.mjs` (new fixtures), the new block "Slides on the canvas", the rebased block "A
  slide of the reader's own", and the blocks that present or preview slides (Presenting, The show, A chart of the reader's own figures,
  Both slides move, Your documents, Writing a slide, Templates, The canvas renderer, Making things by hand).

  Known limits it leaves for S10b and later (none blocks a step): a presentation file, a file of information only and the PDF report still
  take the board's page or the card at the width it was written (S10b writes a canvas slide per object and checks both); a downloaded
  file carries only the default theme, so a slide of another theme shows in it in the default's (S10b: `fp-data` carries `themes`), and
  a slide's tabs are not split in a file (decision 250); in the reader's dark face, outside presenting, a live chart on a slide's white
  card keeps the dark look of its own page.

  **S10a's checker** (10 December 2026) found five faults and fixed them (decisions 246, 256 to 259; the plan's status line says how):
  an editor on a phone keeps the board until S11 (the phone was read-only, which took away changing a component into a chart on a phone);
  a slide's tabs become slides of their own in one write, so a browser with no room left no longer makes a hundred slides of one; the
  pill "Open <page>" speaks the language in use and is legible in the reader's dark face; a live chart left little room is drawn
  smaller into its place instead of being cut at its foot.

- **The preview is published at version 8**, from commit 2dd91d7 (S10a with its checker's fixes), checked as served (`PORTAL.farNode`,
  `PORTAL.kpiWhere` and `fitCharts` are in the served page as in the local build).

- **S10a merged into `main`** (pull request DTCKit/DTCKit#128), the plan's three open choices of S10a taken as recommended (decisions
  260 to 262).
- **S10b (a canvas slide in its files): built** (10 December 2026, by its builder; the owner's choices of observation 18 and decisions 263
  to 273): a slide of one's own goes into a presentation file per object (its theme's main page on the slide itself, its title a presentation program's
  own title placeholder, its page number the presentation format's own field, a table and a live chart drawn as the page draws them, as shapes, until
  S13a and S14); a colour under a sheen (a chart's columns) is no longer lost in any presentation file; a file of the whole portal carries each
  slide's canvas and the themes its slides wear, so a slide of another theme reads and presents in its own look there; a file of
  information only and the PDF report fit the slide to the width they are read at; the workspace names `canvas` and `themes` as parts.
  Its status line in section 10 says the rest. Checked by its builder: unit tests, `tools/tokens.py --check`, `tools/check-workspace.mjs`,
  `tools/check-deckfile.mjs` (the new options in Node), the block "Slides on the canvas" (extended at its end with the files:
  `tools/check-deckfile.mjs` and LibreOffice on the deck it downloads), and the blocks "A slide of the reader's own" and "the whole portal
  downloaded".
  Known limits it leaves: a table is the presentation format's own table only from S13a, a chart drawn as shapes (not the presentation format's own chart, as for a
  page of the portal); on screen a dark logo on another theme's dark ground stays as it is (only the presentation file writes it again in
  white, as before); the page number of a slide of another theme counts as a presentation program counts the deck.
- **S10b's checker passed and pushed** (one round, observation 21): a slide that goes into the presentation file whole as a picture is drawn
  with the shell's rows of buttons and each list's own value (decision 274); a file of the whole portal no longer carries the company's
  logo once more per theme (decision 275); a slide of a theme of another shape in the deck is S11's to place (decision 276).
- **The preview is published at version 9**, from commit d673da8 (S10b with its checker's fixes), checked as served (`ownSlide`,
  `_cvExport`, `slFileThemes` and `.slv-fit` are in the served page as in the local build). **S10b is merged into `main`** (pull request
  #129, commit 1d47fc7).
- **S11 is built and checked** (10 December 2026; pushed to the branch by its checker): **an editor's slide
  opens in the editing screen, at every width, and is changed on the slide** (`PORTAL.editor.open({ mode: "slide", slide })`, laid over
  the slide's card by `views/lib/slide.js`). On it: the title and subtitle typed on the slide (the slide's name everywhere), Text with
  its seeds and a Link on a slide, Shape, Icon, a Picture kept inside the slide, no Logo chip, rulers on and the grid off; **the theme's
  parts changed or taken off on this slide alone** (observation 13c; `own` by the part's id, "As the theme has it" gives one back); the
  **Slide panel** (Theme with the themes as cards and the content kept when another is picked, how it comes in, Background, Lay out,
  Notes, Caption, Section, Presentation, "In the list of slides"; Present, Download, Duplicate, Save as a layout, Save as a template,
  Remove) and **From scratch**; a presentation's slides in the strip, never a cover or a closing (13a); Preview and Present play the
  slides only (13b); no studio frame, hand tools or ribbon on a slide (13d). What is changed is kept whole in `portal.canvas`
  (`PORTAL.shell.slides.keep`) and the engine's old record of that slide goes with its first change; a tile put on such a slide joins
  it. In a presentation program a slide of a theme of another shape stands in the middle of the deck's shape (decisions 276, 279). Decisions 280 to
  293 are the choices taken. Checked: the unit tests, the tokens, the new block "The slide create screen", and once each the blocks
  "Slides on the canvas", "The editing screen's frame", "A design theme's Look and Main", "Objects on a canvas", "Cover and closing
  designed", "A cover uploaded becomes editable", "A slide of the reader's own in the Organization section" and "Presenting: notes …".
  **Known, left for its own step**: the Table and Chart chips say "Comes in a later step" (S13a, S14: a table or a chart carried from a
  slide made before stands live and is only placed and sized); the New slide window is still the old one (S12); **the engine's board on
  a slide stays in the codebase for the walk alone** (`sessionStorage["portal.board"]`, set by `tileKit`; decision 282): the blocks
  written before S11 walk it until each is rebased (S12, S13a, S14, S15) and D3 deletes it with the studio frame's slide parts; a slide's
  bar tools (Actions and decisions, Settings) are under the screen while it is open, as on a theme's screen.
  **Its checker's round** (one round): `tools/check-served.js` did not parse (a quote in a sentence of "Slides on the canvas": no later
  block could run; the unit tests now parse the walkthrough's scripts); the two small menus of a slide's panels (pages, sections) had
  no look; the page field's words stood 6 pixels off; in French the presentation's strip cut "Nouvelle diapositive"; a slide whose
  theme was removed said "…"; a link on a presented slide to another slide of one's own opened its editing screen over the lit Back
  (it is read there now, decision 294). All mended, with checks in the block "The slide create screen". Left for S12: a title emptied
  on the slide is kept as "New slide" and reads as words when the slide is opened again.

- **S11b is built** (10 December 2026; not pushed by its builder: its checker pushes): **the pencil on an Organization page opens the
  page in the slide's editing screen, its own content one live block** (observation 14; `PORTAL.shell.slides.page`,
  `PORTAL.editor.open({ mode: "slide", page })`; the canvas's kind `page`). The block is the page itself (the view's own host stands in
  it, fitted as a page is fitted to a slide's main area), moved and sized as one thing, never removed or copied; a double click on it
  changes the page's texts in place with the page's own editor (kept where the pencil keeps them); the title and subtitle are typed on
  the slide and written where the pencil wrote them; text, shapes, pictures and icons stand beside it; the theme's parts are this
  page's to change; the page may wear another theme. The Slide panel has Theme, how it comes in, Background, Notes, Caption, Present,
  Download and "As the page was" (pressed twice). **Kept: the layout alone**, in `portal.canvas` under `page-<route>` (no line in the
  list of slides; a layout that is only the block where it stands by itself is not kept). **Read from the layout wherever the page is
  a slide** (`laid…` in `present.js`): presenting, Preview, a presentation program, information only and the PDF report, a file of the whole
  portal. A page with no layout goes through the code it always did; the leadership chart's pencil is its own; in a downloaded file
  and under `portal-normal` the pencil edits in place as before. Decisions 301 to 313 are the choices taken. Checked: the unit tests,
  the tokens, `tools/check-canvas.mjs`, the new block "An Organization page in the editing screen", the rebased pencil checks of "the
  Organization pages always open as slides", and once each "The slide create screen" and "Slides on the canvas". **Known**: on a
  phone the screen stands but the page in its block is drawn in its narrow layout, small; Table and Chart beside the block wait for
  S13a and S14; a page's layout is not shared through the shared store. **Its checker's round** (one round) fixed three faults
  (decisions 314 to 316): a move of the block no longer rewrites the page's own title and subtitle (written only when typed on the
  slide; up to 200 and 400 letters there), the three sentences the top line says about the block stand whole in the three languages,
  and the block's dashed frame lies under the box a text is changed in; the block's checks hold all three.

- **The preview is published at version 11**, from commit 095a852 (S11b with its checker's fixes), checked as served (`ed-pgty`,
  `laidSync`, `pageEditStart`, `PL_CAP` and the top line's new sentence are in the served page as often as in the local build).

- **S11c is built, checked and pushed** (10 December 2026; not merged: the coordinating session merges it): **one icon picker for the whole app**
  (observation 17; `templates/icons.js`, `PORTAL.icons`; the package's 2,176 icons in the page compressed, block `ic-data`, from the
  pack `assets/icons/madav-icon-picker/icons.pack.json`). The window (search, the icons drawn live, Static or Animated, Always or On
  hover, Weight, Colour through the Colours window, Add or Save) opens from the editing screen's Icon chip and an icon's "change it",
  the format ribbon's Insert > Icon, and, new, the front page's band (in the picture's place) and a document's tile (three dots > Icon…).
  An icon keeps `ic`, `iw`, `motion`, `play` and its colour; one placed before is its Lucide twin at 1.8. Animated in presentations and
  presentation files, still on the editing screen, in information-only files and with reduced motion; one freeform in a presentation program; a
  downloaded file carries only the icons it uses. Decisions 325 to 335 (the plan's section 12). Checked: the unit tests (137),
  `tools/tokens.py --check`, `tools/check-canvas.mjs`, `tools/check-store.mjs`, `tools/check-deckfile.mjs`, the new block "One icon picker",
  and once each the rebased "Objects on a canvas", "The editing screen's frame", "The slide create screen", and "the front page's band",
  "Your documents", "the whole portal downloaded". **Known**: the ribbon's Insert is shown by no page (decision 326), so the picker is
  reached there only by a place that shows Insert; the icons' names and meanings are English in the three languages (decision 322);
  on a phone, opening the picker on an icon far down the list draws the grid down to it (up to the whole list). **Its checker** (one
  round) found and fixed: a slide's small drawing on the home lacked its icons at the first visit (`mini` in `canvas.js` shows a copy
  made again once the icons are read; decision 336, checked in the block), and `tools/check-store.mjs` failing now and then on a save's
  own time stamp holding "99"; and rebased the block "The canvas renderer" (it drew an icon by its old name, uncleaned, before the
  icons were read); then pushed the branch (not merged). **Next: S12**, in a new session.

- **The preview is published at version 12**, from commit 966fdb8 (S11c with its checker's fixes), checked as served (`#shell-icons`,
  `ic-data`, `PORTAL.icons` and `mdi-wait` are in the served page as often as in the local build).

- **S12 is built, checked and pushed** (10 December 2026; not merged: the coordinating session merges it): **New slide
  works the new way** (observation 15): the section's New slide opens the New slide window (`slNew`, `#ns-win`): the themes as live cards
  with the default chosen, "Manage themes", "Your layouts" when some are kept, From scratch, Create the slide (Enter, a double click on a
  card); no title field: a slide from a theme opens in its editing screen with its empty title being typed; From scratch is a completely
  blank white slide; New presentation asks its title in the same window and a presentation's strip asks too. A slide with no title is
  named "New slide" wherever it is named, its title kept empty and drawn nowhere (decision 340, `slName`); a double click on a slide's
  title chooses the word under it (decision 341). Layouts kept before the canvas are carried once (`slLayAll`). Decisions 342 to 349.
  Checked: the unit tests (137), `tools/tokens.py --check`, the rewritten block "A slide of the reader's own in the Organization
  section", the rebased layout part of "Presenting: notes …", and once each "A component being changed can become a chart", "A chart of
  the reader's own figures on a slide", "Making things by hand" (their slide made as the old window did, `OLD_SLIDE`, until S14 and D3),
  "Your company, in Settings", "Your documents", "The slide create screen", "An Organization page in the editing screen" and "Slides on
  the canvas"; the window looked at in light, dark, French and on a Spanish phone. **Known**: a presentation made from the home stands
  in no folder, but its slides are listed among the first section's tiles as before (the workspace's rule for a slide without a section);
  the theme cards' small drawings do not draw a band behind the title (as the editing screen's cards). **Its checker** (one round)
  found and fixed: Enter on a card the keyboard stood on made the slide in the card chosen before (decision 350: it takes that card
  first), and the theme cards' sample title stood in English in French and Spanish; then pushed the branch (not merged). **Next:
  S13a**, in a new session.

- **The preview is published at version 13**, from commit 4a1246d (S12 with its checker's fixes), checked as served (`ns-win`,
  `slLayAll`, `slide-make` and "Your layouts" are in the served page as often as in the local build).

- **S13a is built, checked and pushed** (10 December 2026; its checker fixed six things in one round and pushed the branch; not
  merged: the coordinating session merges it): **on a slide the Table chip makes a table, worked on as in a spreadsheet program and a presentation program**
  (observation 12). **The checker's round** (decisions 373 to 378; S13a's status line in the plan says each): the cells' right-click
  menu is worked by the keys (Enter and Space press its line; before, Enter moved the cell and Space typed over its words: a key
  pressed in a menu or a gallery of the editing screen is now the menu's); the Table chip pressed again places its table in the place
  for content; a block pasted over a merged cell says what was left out; a cell of two lines stays one line when a slide is read as
  tiles (Save as a template, the assistant); two French and one Spanish sentence of the top line no longer cut at 1440 pixels; the
  empty slide's hint names a table and the panel's Size follows a row that grows while typed. The block "Tables on a slide" gained
  checks for the menu by the keys, the chip pressed again, the paste over a merged cell and the top line's sentences (each seen to
  fail before the fix), `tools/check-canvas.mjs` one for the two-line cell. **For observation 26's backlog** (central components,
  in force from S12b): of S13a, the table's model, its renderer and its presentation program table are central (`canvas.js`, `deckfile.js`); its
  tools (typing in cells, the box of cells, the grips and lines, merge and split, the panel's rows) are written in the editing screen
  (`editor.js`, the functions `tb…`). The branch as it stood on origin (observations 24 to 29, the workflow's new steps) was merged
  in before the push. As its builder left it: The chip acts on a
  slide of one's own and on a page of the portal in the editing screen (a drag draws rows by columns, a click places three by three
  with a header row) and is off on a theme's pages ("Tables stand on slides"); a click on a cell types there, typing over a chosen
  cell replaces its words, F2, Tab (a row past the last cell), Enter, the arrows, Escape stepping out; a box of cells by a drag,
  Shift and a click or Ctrl+A, emptied by Delete, copied out and pasted in as text with tabs (60 rows by 12 columns at the most, the
  rest said); grips, lines, a corner grip and two round + round the table (rows and columns moved, sized, fitted, added, removed);
  merge and split; the Table panel (Rows, Columns, Header row; Insert, Remove, Merge, Distribute, Column width, Row height; Size and
  position; Arrange); a table of a slide made before is this kind once its slide is opened; **in a presentation file it is a presentation program's
  own table**. In the model a table is a slide's own kind with merged cells (`cs`, `rs`) and row heights (`rh`); the store's copy of
  the theme's rule holds no table any more. Decisions 356 to 372; the rule is `CLAUDE.md`, "A table on a slide"; the status line of
  S13a in section 10 of the plan says the rest. Checked by its builder: `tools/check-canvas.mjs`, `tools/check-store.mjs`,
  `tools/check-deckfile.mjs` (a deck with a table rendered by LibreOffice), the unit tests (137), `tools/tokens.py --check`, the new
  walkthrough block "Tables on a slide", and once each "The slide create screen", "The editing screen's frame", "The panel's words
  fit" and "Slides on the canvas"; the table chosen, a box of cells lit and its panel looked at beside the mock's `P-table`, light and
  dark, and once on a phone and while presenting. **Known**: a table inside a group is reached once the group is undone; a presentation program
  itself was not opened here (LibreOffice renders the file). **The preview is published at version 14**, from commit e180595 (S13a with its checker's fixes), checked as served (the walkthrough block "Tables on a slide" passes on the served page; `tbHome`, `ed-tb` and "Tables stand on slides" are in it). **Next: S12b**, in a new session (the order
  the owner set while S13a was built, observations 24 and 27 in `docs/observations.md` and `STEPS` in the build workflow: S12b, S12c,
  S6b, then S13b, the table's look and the extras).

- **S12b is built, checked and pushed** (10 December 2026; not merged: the coordinating session merges it): **one experience for every
  presentation** (observations 24a, 24f, 27 and 28; decisions 379 to 404; the rule is `CLAUDE.md`, "One experience for every
  presentation" under "Design themes"; S12b's status line in section 10 of the plan says the rest). **A click reads, the pencil
  alone edits**: a slide of one's own shows as its card after Create, when a presentation or a Preview ends and on a click; the
  bar's pencil opens the editing screen (`PORTAL.shell.slides.edit`), Done and Back return to the slide as it reads. **The page of
  slides** is one central component, the sorter (`templates/sorter.js`, `PORTAL.sorter`): a presentation's tile on the home opens
  it (`#deck-<id>`), and the Organization page is the same page, each page drawn small as its slide (a live copy, not a picture;
  no text tiles, no "Edit tiles"). **The pencil opens the editing screen with every slide of the presentation or the section in its
  strip**, the screen moving from one to the next without closing; a tile's name is typed under its drawing, the presentation's or
  the section's on the top line, and Rename… stands in the three dots (where each capability of "Edit tiles" went is in the plan's
  status line). **Slides are deleted with no pop-up and given back**: Ctrl and Shift choose on the page of slides and in the strip,
  Delete, Ctrl+D, Ctrl+C and Ctrl+V, Ctrl+Z and Redo (`PORTAL.shell.slides.ops` and `.hist`: in memory only, gone when the page of
  slides is left); in a mixed selection one's own slides are deleted and the portal's pages hidden (`portal.hidden`; the Folders
  window puts them back). **Archive and Recently deleted** (`PORTAL.shell.shelf` over `PORTAL.workspace.shelf`, `portal.shelf`):
  from a presentation's three dots on the home; the tool row opens what is put away; "Delete now" alone asks; what is past seven
  days goes at the next start. **For observation 26's backlog**: central are the sorter and its rule of selection, the shelf, and
  the small drawing of a page; tied to slides are the operations on slides with their Undo, the home's description of a page of
  slides, the Rename window and the editing screen's strip (drawn by the screen itself, chosen by the sorter's rule).
  **The walkthrough reaches a slide's or a page's screen with `SL_EDIT(page, key?)`** (the address, then the pencil); the blocks
  written before were rebased on it. **Checked by its builder**: the unit tests (137), `tools/tokens.py --check`,
  `tools/check-workspace.mjs` (the shelf), the new blocks "One experience for every presentation" (12 checks) and "Deleting slides
  and presentations" (14), the rebased blocks ("A slide of the reader's own in the Organization section", "The slide create
  screen", "An Organization page in the editing screen", the layout part of "Presenting", "Tables on a slide", "The front page from
  a data file", the walk's first lines on a section's tiles from a copy of them), fourteen further blocks that make, remove or list
  slides once each (the plan's status line names them), `npm run check:start`, and the changed screens in light, dark and once on a
  phone. The two new blocks are cut with `node tools/check-block.js "// ---- One experience for every presentation (plan step
  S12b;" "// ---- Deleting slides and presentations (plan step S12b;" site/index.html` and `node tools/check-block.js "// ----
  Deleting slides and presentations (plan step S12b;" "// ---- the names of what the browser keeps are neutral" site/index.html`
  (each argument on one line). **Known**: on a phone a page's small drawing shows the page in its narrow layout; dashboards
  are not on the shelf yet; a page of the portal is hidden, never duplicated. **Its checker's round** (decisions 405 to 409;
  the plan's status line of S12b says each): **Undo of an older step erased for good a slide made since** (a step gave the whole
  state back): a step now puts back only what it changed itself (`stBack(to, from)` in `shell.js`, `flow.back(to, from)` in
  `present.js`), and **a new operation on slides never gives a whole state back**; Ctrl+D in the strip then Ctrl+Z shut the
  editing screen (Undo and Redo now land by the slides as they stood just before them); the bar's Present on an empty
  presentation opened the portal's Present window (it says there is no slide yet); a viewer saw Unarchive on the address of a
  document put away; one sentence had no French or Spanish; **the walk's first lines stopped on the Organization pages** (a
  page's small copy had an open root, so a check's locator found a page's parts in its tile too: the root is closed now; and two
  of those checks read a part two pages share, where the views of a section's pages are made once its page has drawn them
  small: they read the page's own view, `[data-view=…]`, as every new check of a page should); in a file of information only a section's page showed each slide empty (its place now says
  the tile's text). Checked again on the fixed build: the unit tests, the tokens,
  `tools/check-workspace.mjs`, `tools/check-store.mjs`, `tools/check-canvas.mjs`, the two new blocks ("One experience for every
  presentation" now 13 checks, "Deleting slides and presentations" 16), every block the step rebased or touched (27 in all),
  the walk's first lines whole (92 checks, from a copy of them: `head -n <the line before "// ---- the Organization pages always
  open as slides">` of `tools/check-served.js` and its last 5 lines), `npm run check:start`, and the changed screens.
  **Known, for the owner's review**: on a presentation's own page the bar's Download opens the portal's Download window (the
  presentation's slides are among its pages, ticked with every other page). **Next: S12c**, in a new session (the New slide
  window as a presentation program's layout gallery and a picture on a slide's ground; then S12d, a presentation's own cover and closing:
  observation 31's smaller steps). **The preview is published at version 15**, from commit e09a111 (S12b with its checker's fixes),
  checked as served (the walkthrough block "One experience for every presentation" passes on the served page; `shell-sorter` and
  "Recently deleted" are in it as in the local build).

**Next:** see "The coordinating session" at the top of this file: S11, S11b, S11c, S12 and S13a are merged into `main` (pull
requests 130 to 134); S12b is merged (#135); **S12c is built, checked and pushed** (10 December 2026: the New slide window as a gallery of layouts drawn by the app's one chooser, a layout's places, a slide's own ground picture; CLAUDE.md, "The New slide window's layouts, a layout's places and a slide's ground picture"; its block is `node tools/check-block.js "// ---- The New slide window's layouts and a slide's ground picture" "// ---- the names of what the browser keeps are neutral" site/index.html`; not merged: the coordinating session merges it; **the preview is published at version 16**, from commit 4016615 (S12c with its checker's fix), checked as served: the step's walkthrough block passes on the served page and `#shell-chooser`, `ns-layouts` and `bgPicRows` are in it); **S12d is built, checked and pushed** (11 December 2026: a presentation's own cover and closing; CLAUDE.md, "A presentation's own cover and closing"; its block is `node tools/check-block.js "// ---- A presentation's own cover and closing (plan step S12d" "// ---- the names of what the browser keeps are neutral" site/index.html`; its checker found no fault and pushed it; not merged: the coordinating session merges it; **the preview is published at version 17**, from commit ffed744, checked as served: the step's walkthrough block passes on the served page and `dkEndClean`, `cover-back` and `ed-end-astheme` are in it); S12d is merged (#137); **S6b is built** (11 December 2026: smart guides and same-size snapping in the editing screen, by one rule on plain boxes, `PORTAL.canvas.snap`; CLAUDE.md, "Smart guides and same-size snapping"; decisions 448 to 461; its block is `node tools/check-block.js "// ---- Smart guides and same-size snapping" "// ---- the names of what the browser keeps are neutral" site/index.html`; its checker fixed one fault, a thing that keeps its shape pulled past the corner across became 0 by 0, decision 462, and pushed it; not merged: the coordinating session merges it; **the preview is published at version 18**, from commit f41e928, checked as served: the step's walkthrough block passes on the served page and `ed-marks`, `ed-gap`, `ed-eq` and `marksFor` are in it); then S6c, S13b, S13c, S14, S14b, S14c, S15, S15b, D3, D4 and last S16, one
step per session (the order observation 31 set on 10 December 2026).

**How a step is run.** The workflow is in the repository, `.claude/workflows/editor-build.js` (a builder per step, then an independent
checker that fixes what it finds, at most one round since S10b by observation 21, and pushes):
- a step's check alone (a step already built): `Workflow({ name: "editor-build", args: { check: "S9" } })`
- one step: `Workflow({ name: "editor-build", args: { from: "D1" } })` (`count` for more; the default is one)
The owner asked for workflows in this build ("complete build till end"); while away, the owner said to take each open choice with the
recommendation and record it as a row of section 12. Per step only the main company is checked (decision 202): the unit tests,
`tools/tokens.py --check`, the step's blocks with `tools/check-block.js` on `site/index.html` (give the block's full comment line,
`"// ---- <Name>"`, else the cut fails with a SyntaxError; a block of the walk's middle without "----", such as "The show", is
cut the same way between its first comment line and the next block's). The walk's head (lines up to "the Organization pages always
open as slides") runs only in the full walk, or cut the same way into a file under `tools/` that is deleted afterwards.

**After each step passes, send the owner** (the owner chose "Same, plus a preview link"): what was built in plain words; screenshots
in light, dark and phone (`SendUserFile`); the decisions taken for the owner; the next step's open choices with the recommendation; a
phone notification; and **the preview updated**: the private artifact "DTCOps preview: theme editor build" (slug
`60f52fad-de92-4ab0-bcff-2c59c138933e`, https://claude.ai/artifact/CyRMeJbnrtUore2MQAnE9b; the main artifact is not touched until the
end). To update it (the Artifact tool with its `url` works too: build `.artifacts/` at the pushed commit, publish that file; the
first publish is refused until the live copy is read, then goes through): `git worktree add --detach <scratch>/pv <pushed commit>`, `python3 -m engine artifact` there, `publish_files` its
`.artifacts/dtc-portal.html` as `index.html` with `base_version` from `get_artifact`, then remove the worktree. **The service wraps a
published page in a small head of its own, so its checksum never equals the local build's**: compare a line of the content, not the
checksum. Then say it is time for a new session.

**Open, for the final review session:** the insert bar's last chip ("Icon") is cut at 390 px and below; controls the old screen's
ribbon gave that have no row on the editing screen since S9 (a shadow on the main area and on places for content, `sh`, kept and drawn;
a Box on the page number and logo boxes; Fit text and Direction on the title and subtitle; the plan's panels of section 5.4 lack them);
the Design themes list's 96 × 54 drawings show the main page without sample content, so they read as nearly blank (the mock's are
richer); LibreOffice ignores `firstSlideNum`, so a page number that starts elsewhere is only right in a presentation program (unconfirmed); S7's minor points (the
presentation file not yet opened in a presentation program; the focus faults of the old template's screens went with D1); D4's sweep of unused code
(keep what dashboards use); one full walk on `site/` and the published main artifact, its findings fixed; publish the main
artifact; this file and the pull request's description brought up to date; the complete list for the owner (every decision taken on
their behalf, plan section 12; what is left: open one presentation file in a presentation program; known limits; Windows, macOS and Python 3.8 not
tested). **Questions still open for the owner:** should Light weight come back; should Settings' reader font choice go; is the Spanish
"Etiquetas en color" right (decision 107).

## Earlier: the owner's observations from testing (7 December 2026)

**Where things stand.** Everything is merged into `main` and published; nothing is in progress, nothing is half built, no
pull request is open. The last four merges were the four audit items the owner chose after pull request 115 (each has its
section below): words of the trade (118), Ops KPIs from any sources (119), the template's own fonts (120), more forms on a
cover (121). The whole studio plan (pieces 1 to 9) was built before them. The audit (`docs/company-audit.md`) has nothing
open (2.7, 3.4 and 4.4 need no work).

**The round of 8 December 2026 is under way** (`docs/observations.md`, "The owner's observations of 8 December 2026"). The
owner chose to take the observations **one by one**: each is asked about with selectable prompts, built and merged on its own.
- **1** (too many things, duplication: simplify before anything new) stands over all the others; open.
- **2, the front page's band: done.** Fixed height, three parts (logo, text, a picture on the right), nothing turns; the pencil
  edits it in place; any colour; Settings switches it off. Rule in `CLAUDE.md`, "The front page's band is fixed".
- **6, first step: done.** Settings > Design themes: a list of themes, as many as wanted, one the default (the look in
  force); a new one is a copy of the default; "Standard" (the build's look) is fixed; "Make it yours" left the front page.
  Rule in `CLAUDE.md`, "Design themes". **The owner's next step: what a theme holds** ("then we will change what should be
  inside a theme"): wait for it. With it come **3** (text size, weight and font in Settings duplicate the theme's own),
  **4** (a theme per dashboard or slide, chosen first when one is made) and **5** (the test company's words as hints).
- **7** (Your documents, Sources and My dashboard on the home are confusing and duplicated): **the owner will give the
  requirement; build nothing before**.
- **This session ran under another Claude account**, so the portal's artifact was published anew:
  `https://claude.ai/artifact/EtX4dqmp5AKiEgUG6BPTsk` (slug `707842fa-5072-4590-b329-77c9edc08597`), with the capabilities of
  `portal.config.json`; the old link is listed under `retiredArtifacts` and stays frozen at 7 December. Its database starts
  empty (the order and ticks of the list of slides are the build's until the owner sets them again).
- Known and left: the artifact's page has no `claude:search` meta tag (the artifact step could add one); Cloudflare makes a
  preview deployment of every branch pushed, and whether those preview addresses are behind the sign-in is the owner's to check.

**What comes next: the owner tests the app and sends observations** (the owner: "I want to test and fix some
improvements"). They come as messages, often from a phone, often with screenshots marked in red: look at what the mark
shows, not only at the words. For each round:

1. **Write them down first**, in `docs/observations.md`, under a new heading with the date: numbered, in the owner's own
   words, each with what the screenshot shows and the part of the app it touches (file and function once found). This is
   what was done with the 45 observations of 4 December; it keeps nothing from being dropped.
2. **Group them by the part of the app they touch** (as the 45 were built in five pieces: the bar, a tile, the Add window,
   the show...), say the grouping to the owner, and build one group per pull request, in the order the owner chooses.
3. **Before building a group, tell the owner what will be visible in the app and ask its open questions as selectable
   prompts** (never as a list in text; a short choice has a recommended option first). Do not ask what the rules of
   `CLAUDE.md` already decide.
4. **Build it as always**: a fix in the engine or the shell, never in one page; no capability removed; nothing that names
   the test company; every new text in French and Spanish (`WORDS`, `PATS`); a twin rule changed on both sides (the
   readers, `draw.py` and `brand.js`, `slides.py` and `brand.js`, `tfonts.py` and `brand.js`, the gallery's `clean`).
5. **Check it as always**: build, unit tests, the walkthrough (the whole one when the shell, the show,
   the deck or a template reader changed; else the blocks touched, `tools/check-block.js`), screenshots light and dark
   (and a phone where it matters), publish the artifact and walk what was served, commit with `site/`, push, open the pull
   request into `main` and merge it without asking.
6. **After each merge**: the complete list (every fix and check, what is left for the owner, the known limits), this file
   brought up to date (the observation's status in `docs/observations.md` too: "Done, pull request N"), and next steps as
   a selectable prompt. Say when it is time for a new session.

**What the owner is most likely testing first** (built last, so least seen): Settings > Your company, "The template's
fonts" (give it `tests/templates/Fontface.pptx`: titles and text in Caladea; "Add font files…"); more forms on a cover
(give it `tests/templates/Forms.pptx`: every form drawn, the picture-filled heart, the striped oval, the table; the line
under the template names only "a chart, moon" as drawn as a box); "Blocks of Ops KPIs" and "A block of your own";
"Words of your trade". Their rules are in `CLAUDE.md` and their known limits in their sections below.

**Under another Claude account** (the owner asked on 7 December whether work can go on from a new account: it can).
Everything needed is in this repository: the code, the data, the photos, the templates, `CLAUDE.md` (with "How the owner
works with Claude", which was only in the old account's memory before) and the docs. Three things belong to the account,
not to the repository:
- **The published artifact** (the address in `portal.config.json`, `pages.index.artifact`) is private to the account that
  made it: another account can neither open nor update it. Then publish a new artifact (the `publish` skill, with the
  capabilities of `pages.index.capabilities`), put its address in `pages.index.artifact`, list the old one under
  `retiredArtifacts`, and give the owner the new link. The old link stays frozen at the version of 7 December.
- **Its database** starts empty in a new artifact. Checked on 7 December: the leadership chart in `data/leadership.json` is
  newer than the copy kept there, and the Overview's text is the same; only the order and ticks of the list of slides
  (`pages/flow`) were kept there alone, so the new link opens with the build's order and the owner sets it again.
- **The cloud environment and GitHub**: the new account connects a GitHub user who can write to `DTCKit/DTCKit` (and to
  `DTCKit/OpsData` for the data); the Claude GitHub App on the organization `DTCKit` stays as it is. The Default environment
  is enough: no setup script (Python's standard library; Node, Playwright, LibreOffice and `pdftoppm` are in the machine).
The app at `https://dtckit.pages.dev`, Cloudflare Access, the repository's secrets and OpsData do not depend on the Claude
account and do not change.

**Practical notes from the last session** (they cost time when forgotten):
- Three walks at once is the quickest full check (the page, the served file, `npm run check:start`),
  about 25 to 30 minutes each, each started detached with **its own `TMPDIR` exported in that same command**
  (`export TMPDIR=$D/t1 && setsid nohup node tools/check-served.js site/index.html > $D/walk-main.log 2>&1 < /dev/null &`):
  in a chain `A=x && cmd1 & cmd2 &` only the first job sees `A`, and a log path built from an unset variable lands at `/`.
- One block alone without `check-block.js`: lines 1 to 82 of `check-served.js`, the block's lines and its last 5 lines,
  put together in a file under `tools/` and deleted afterwards.
- The served file is the head line the artifact service adds, then `.artifacts/<artifactFile>`, then
  `\n</body></html>`; its sha256 must equal the one `list_files` gives, then walk it.
- the presentation format's own definitions of its forms are in `/usr/lib/libreoffice/share/filter/oox-drawingml-cs-presets`; a form is
  checked by rendering a deck with `soffice --headless --convert-to pdf` and `pdftoppm -png -r 110` beside the page's
  drawing.
- Two stray log files the last session wrote by mistake at `/` (`/walk4-other.log`, `/walk4-served.log`) could not be
  removed (a safety check refused); they go with the container and need nothing.

## Before that: the studio plan is built (pieces 1 to 9), then the audit's last four items

**The owner's choice of 6 December 2026: build the rest of the studio in this repository, as a working prototype**,
following the decisions of the brainstorm of 6 December, with today's pages as the owner's own documents. **The plan is
`docs/history/studio-plan.md`**: what the owner wants, the decisions the pieces follow and what is built. **All nine pieces are
built and merged** (the last, piece 9, "A place for Madav.ai, and proof", on 7 December, pull request 114; rules in
`CLAUDE.md`, "A place for Madav.ai (the assistant)"; the interface in `docs/assistant-interface.md`). Since then the
company audit's clean-up is merged too (below). Nothing further is planned: offer the owner next steps as a selectable
prompt and build what is chosen, each merged on its own. The mock the
owner chose from on 5 December is copied in `docs/history/mock/`. `CLAUDE.md` holds here as always: no capability built so far is
removed.

**Two things only the owner can do for piece 9** (said to the owner at the merge): switch Claude on at the web address
(Cloudflare's dashboard, Workers & Pages > the project > Settings > Variables and Secrets > Add, type Secret, name
`ANTHROPIC_API_KEY`, then deploy again; never in the repository or a chat), and list Madav.ai's own origin under
`"assistant": { "hosts": [...] }` in `portal.config.json` once it is known.

**Next, chosen by the owner on 7 December 2026 after pull request 115: "All of above in new session"**, the four items
of `docs/company-audit.md` still open, each built, checked, published and merged on its own, in this order:
1. **Done, pull request 118: words of the trade in the settings** (audit 4.3; below).
2. **Done, pull request 119: Ops KPIs from any sources** (audit 4.1; below).
3. **Done, pull request 120: the template's own fonts** (audit 2.4; below).
4. **Done, pull request 121: more forms on a cover** (audit 2.3; below).
All four are built. Nothing further is planned: offer the owner next steps as a selectable prompt (the owner said "I want to
test and fix some improvements"), and before building each, tell the owner what will be visible and ask its open questions
as selectable prompts.

**More forms on a cover, 7 December 2026, pull request 121** (audit 2.3; the owner chose "the common ones", "tables drawn,
charts as box", "both" fills). Rules in `CLAUDE.md` (the cover and closing slide rule), the contract in
`docs/company-settings.md` ("The forms a cover or a closing slide may hold").
- a presentation program's common forms on a template's cover and closing slide are drawn as themselves, each by the presentation format's own
  definition and its adjustments: triangles, the diamond, the parallelogram, the trapezoid, polygons of five to twelve sides,
  the chevron and the pentagon arrow, block arrows in every direction and both ways, stars of 4 to 32 points, callouts (box,
  rounded box, oval, cloud), the cloud, the plus, the heart, the donut, the arc, the pie, the chord, the frame, cut and rounded
  corners, the teardrop. One rule in `preset` of `engine/build/draw.py` and of `templates/canvas.js` (`STARS`; since step S1 of
  `docs/plan-editor.md`; the page's template reader in `templates/brand.js` reads a form's `adjusts` and draws by it);
  the callouts' wedge and the arc follow the presentation format's own equations (as LibreOffice carries them).
- A picture fill is cut to its form (`blip`, a `clipPath`); a pattern fill is drawn in its two colours (`pattern_marks`); a
  table is drawn by its own table style (`table`, `tstyle`, `edge`: the whole table, banded rows and columns, first and last
  row and column; a cell's own fill and borders win; a cell joined over columns or rows is one cell). A chart, a diagram and
  any other form stay a box and are named (Settings > Your company: "drawn as a box: …").
- `tests/templates/Forms.pptx` (`tools/make-formdeck.py`, the same deck as `forms()` in `tests/test_draw.py`): Focus with all
  of it on its cover. `tests/test_brand.py` compares the build and the page on it and on Midnightblue's closing slide (its
  callout is now drawn); the walkthrough block "More forms on a cover" gives it in Settings and reads the preview.
- Each drawing of a slide now takes ids of its own when it is put on the page (`own` in `present.js`): the same slide can
  stand twice (Settings and the show) without one pointing at the other's gradient, pattern or cut.
- Neither test company changes: their templates draw none of these forms.
- **Known limits**: a form outside the list (a moon, a sun, a lightning bolt, most flowchart forms) and a chart are drawn as
  their box; a cloud is ten even bumps, not a presentation program's exact outline; a table's words are not wrapped (each paragraph is
  one line, which may run past its cell); compared with LibreOffice's rendering, not a presentation program's.

**The template's own fonts, 7 December 2026, pull request 120** (audit 2.4; the owner chose "also from the .pptx", "slides
and pages", "name it, as now"). Rules in `CLAUDE.md` ("The template's own fonts"), the contract in `docs/company-settings.md`
("The template's own fonts").
- A slide template names a heading and a body font. The page carries a face of one of them when the company gives its file
  (`"fonts"` in the company's settings) or the template embeds it (a presentation program's Embedded OpenType, read out of it; a face
  presentation program compressed is said in words). One rule in `engine/build/tfonts.py` and `templates/brand.js` (`tests/test_tfonts.py`
  compares them on the test template, given files and refused ones).
- With one carried, the pages and the slides are written in it: the body font is the reading font, the heading font the title
  font (`templated` in `engine/theme.py`, `tTpl` in `brand.js`), unless the company names its own; the show then offers no other
  font for a slide's title; the presentation file keeps naming the template's font.
- Settings > Your company, "The template's fonts" (under the slide template): what the template names and carries, each font
  shown in itself with its weights, "Add font files…" (up to six), what was left out and why. Saved with the template, read
  before anything is drawn; shared through the store (`tfiles`).
- The test company is unchanged (its template names Poppins and embeds nothing). The second test company now uses
  `tests/templates/Fontface.pptx` (`tools/make-fontdeck.py`): Caladea for titles, embedded; Carlito for text, given as a file
  (`tests/fonts/`, both under the SIL Open Font License).
- **Known limits**: a face a presentation program compressed (MicroType Express) cannot be read in the page or the build: its file must be
  given; a WOFF or WOFF2 file is known by its name (its tables are compressed); a template that names only theme fonts
  of East Asian or complex scripts is read by its Latin font only; the two fonts are those of the theme behind the template's
  first master (a template with several masters, each with a theme of other fonts, is read by the first; the presentation format's own
  templates have one theme).
- Fixed on the way: the shell's `el()` now takes a text among its children (it dropped strings silently before, so the font
  chips threw); `Fontface.pptx` points its titles at the heading font and its text at the body font, as a presentation program writes
  a template (LibreOffice had named DejaVu Sans on every run).

**Ops KPIs from any sources, 7 December 2026, pull request 119** (audit 4.1; the owner chose "app upload only for now"
("uploading it from the server, we will add it later"), "file and the app", "keep, listable", "on an ID column"). Rules in
`CLAUDE.md` ("Ops KPIs from any sources"), the contract in `docs/company-settings.md` ("Blocks of Ops KPIs").
- `"ops"` in the company's settings and Settings > Your company, "Blocks of Ops KPIs": the portal's four blocks by their keys
  (a switch each, Earlier and Later) and up to eight blocks of the company's own (a name, a join on the charge code or a
  person's ID as a row of buttons, the ID's column). One rule in `engine/company.py` and `templates/brand.js`; shared by the
  store (names and keys only).
- A block of its own: its tab says "No figures yet" with Upload; the file (any spreadsheet, CSV, JSON) is read by the rules of a
  page from a file (`anyRead`), described by `PORTAL.kpiHost.described` (now shared with `views/sheet.js`) and drawn by
  `PORTAL.kpiHost.page` (key `ops-ob-<id>`, every tool of the engine); Replace, Add, Remove the file. The join on an ID
  (`PORTAL.kpiHost.joinOn`) gives Chargeback cost and Hours charged, each ID once a month; the first line says how many IDs
  were found. Its figures in short (`PORTAL.kpiHost.ownSummary`, `opsSums`) stand on the Summary, Americas operations KPIs and
  the Executive summary, which all follow the company's order.
- The test company's look is unchanged (no list: the portal's four). The second test company lists "Service orders" joined
  on its charge code.
- **Known limits**: no upload from the server yet (OpsData, the inbox: the owner will add it); a block of its own has no
  Python reader, so it is not in the email report; a join is on an ID only, never on names.

**Words of the trade, 7 December 2026, pull request 118** (audit 4.3; the owner chose "trade words", "file and the app",
"optional per language", "both readers"). Rules in `CLAUDE.md` ("Words of the trade"), the contract in
`docs/company-settings.md` ("Words of the trade").
- Six words are the company's: the organization unit (`coe`), a change (`chr`), the charge code (`workId`), a person's ID
  (`personId`), a project's ID (`projectId`), the ticket grouping (`cluster`); `"terms"` in `portal.config.json` and
  Settings > Your company, "Words of your trade" (one and many; English, French, Spanish as a row of buttons). Neutral words
  when none is given (Department, Change request, Work ID, Person ID, Project ID, Cluster, with French and Spanish).
- The code writes `PORTAL.words("By {coe}")` (`{coe}`, `{coe+}`, `{_coe}`), one rule in the boot script and in
  `engine/company.py` (`tests/test_brand.py` compares them); every view, the language list (`WORDS`, `PATS`, `TW`), the
  upload readers, the email report. The readers take a column named with the company's word in any of its forms
  (`termed` in `table.py` and `ingest.js`). The shared store carries the words (words only).
- The test company's look is unchanged except two column names that now say its words: the plan's "Eole ID" (was
  "Project ID") and the roster's "SESA ID" (was "SESA"). The second test company says Practice, Change, Charge code,
  Employee number, Project code, Service line.
- **Known limits**: French and Spanish sentences round a company's word keep the neutral word's grammar (gender); the
  owner's own texts (Organization pages, `data/sections.json`, an edited leadership chart) stay as written.

**The company audit's clean-up, 7 December 2026, pull request 115** (chosen by the owner after piece 9: "what another company sees", "internal
names", "the instructions' wording" and "rename the browser's keys"; the currency in "company settings", the show's colours
"from the brand"). Rules in `CLAUDE.md` ("A universal tool", "Money", "What the browser keeps"); `docs/company-audit.md`
marks what is done and what is left.
- **Money in the company's currency**: `"currency"` in the company's settings (the euro when left out; the second test company
  counts in dollars). One rule writes every amount (`PORTAL.currency`, `PORTAL.sign`, `PORTAL.moneyWord` in the boot script;
  `company.money_of`, `company.sign` for the email report): a data file that names its currency wins (`source.currency`, or
  its money column's header, "CB in EUR", "Effort(€)": `currency_of` in `table.py`, `currencyOf` in `ingest.js`), else the
  company's. A block of the engine says where its money comes from (`money` on `PORTAL.kpiHost.block`). The signs are one
  table in both (`SIGNS`). Settings > Your company has the currency (EUR, USD, GBP, INR, JPY as buttons, any other by its
  three letters). The walkthrough reads the sign from the page it walks (`CUR`, `SIGN`).
- **The show from the brand**: the first pen is the brand's strong colour, the dark ground Deep is made from the brand's deep
  shade (a show kept with Forest reads it as Deep).
- **Neutral names**: what the browser keeps is `portal.<name>` (carried over once from `dtc-<name>`, `PORTAL.renamed`; the
  IndexedDB store `portal.data`, copied by `carry`; an old backup still restores), `data-look="brand"`, `.brand-mark`,
  `.brand-logo`, `--mark-title`; downloaded files are named after the product's short name (`PORTAL.stem()`).
- **Neutral email defaults** (`report.json` names no subject or sender; "<product's short name> in short"), **the emblem's
  rules written down** (`docs/company-settings.md`), and the instructions say "the brand colour", "the emblem", "the company"
  around the owner's quotes, which stay as said.
- **Left**, as the audit says: words of the test case's trade (CoE, CHR, SESA ID, Eole ID), the owner's texts on the
  Organization pages, the Ops KPIs page's "Americas", and the names Cloudflare knows (`DTC_STORE`, the artifact's file
  `artifactFile`), which stay because the owner's set-up uses them.

**A separate project, not this one:** the studio of Madav.ai is planned in its own document (`madav-studio-plan.md`, kept
with the Madav.ai repository) and built in another Claude account. Nothing of that plan applies in this repository.
**This repository continues in the account it was built in**, which also owns the portal's Claude artifact and the
`publish` skill.

## The studio: pieces 1 to 9 (built here)

The owner wants a new user to start from nothing and make their own dashboards and slides. The decisions taken, the
pieces of the build and what is still open are in **`docs/history/studio-plan.md`**; the mock is the private design canvas
"Blank start studio" (slug `8351ce7f-1a6f-4a78-987d-27f08be53a80`), the default theme's values come from the design system
"Madav House Theme" (slug `15fb9dc9-6696-4614-adc0-b1fb3f8114b0`). The owner's rule for all of it: **no capability
built so far is removed.** Read that file before anything else in this topic.

**Piece 1, the theme, is done** (5 December 2026; the rules are in `CLAUDE.md`, "The theme"; the contract in
`docs/company-settings.md`, "The theme"). In short:

- A theme is one file of values (`themes/house.json`, the default; `themes/classic.json`, the look before, and the
  reference). `engine/theme.py` hands it to every stylesheet as tokens (`/*@theme*/`) and to the scripts as `PORTAL.theme`.
- **No stylesheet writes a value**: every corner, size, weight, duration, lift, shadow and colour is a step named after its
  value in Classic (`--rd-14`, `--fz-12_5`...). Write a rule with plain values and run `python3 tools/tokens.py`.
  Under Classic the build is pixel for pixel what it was before (26 screenshots compared).
- The owner chose **"House theme, green kept"** for the test company: the house theme with the company's brand colour,
  logo and slide template over it. Slides follow their slide template.
- Settings > Your company has a **Theme** section (theme, fonts chosen or uploaded, sizes, weights, corners, control
  height, shadows, motion, both faces' colours, "Back to the default theme"); `templates/brand.js` works a theme out by
  the build's rules (compared in `tests/test_theme.py`); the shared store carries the theme and its fonts as values.
- The second test company wears a made-up theme (`tests/theme.json`); the walkthrough reads control heights, corners,
  fonts and sizes from the page.

**Known limits of piece 1** (say them to the owner when they matter): a slide's frame (title, subtitle) keeps the slide
template's font by design; the presentation's grounds and the drawing pen's colours are the show's own palette, not the
theme's; the leadership chart keeps its own colours (it takes the fonts); a few sizes inside drawings (the Operations wheel,
the map) are not steps; the Theme section sets the parts of a theme, not each of the 140 shadows or every size one by one;
the presentation export writes the page's font name, so a deck made under the house theme names its serif fonts (a computer
without them shows another font, as before with Poppins).

**Piece 2, one workspace document, is done** (6 December 2026; the rules are in `CLAUDE.md`, "The workspace"; the
contract is `docs/workspace-contract.md`). In short:

- `templates/workspace.js` (`PORTAL.workspace`): `read()` gives everything kept as one document with a version, `write`
  puts one back, `watch` is the seam where an account will listen. What is kept stays under today's names; the document
  is how they are one. Settings > Back up writes the document; Restore reads it and the older backup.
- **Sections in the app**: the Sections icon on the front page's bar opens one window to add a section of the user's
  own, name, order (drag or arrows), switch a section of the build off and remove one of the user's own; under it, where
  each slide and page of the user's own stands. A section of the user's own offers "New slide" and "A page from a file".
- `tools/check-workspace.mjs` and `tests/test_workspace.py`; the walkthrough block "The workspace" (6 checks).

**Known limits of piece 2**: the presentation's story order (the arrows on a slide) is still that of the build's first
section; a slide in another section presents from the list of slides and the Present window like every page. The tile
that takes the whole first row of the front page stays first whatever the order. A section of the build is hidden, not
deleted (its pages keep their addresses). Nothing listens on `watch` yet: no account exists. The artifact's database
still keeps only what it kept before (labels, the flow, the leadership chart).

**Piece 3, your documents, is done** (6 December 2026, pull request 105; the rules are in `CLAUDE.md`, "Your documents (the home)"). In
short:

- **The front page is the user's documents** (`home()` in `views/home.js`): the band on top with the lit figure; one row of
  tools (title and count, a search, All / Dashboards / Presentations as a row of buttons, Make it yours, New); the folders
  as chips with their counts and a "Folders" chip; the chosen folder's head (its question, up to six figures, "New
  presentation here", "New dashboard here"); then every document as a tile, newest first, packed densely.
- **Every document by one rule** (`documents` in `shell.js`, `PORTAL.shell.documents`): a section of the build with two
  pages or more is a presentation (Organization), else a dashboard (Chargeback, Ops KPIs, Projects, People); My dashboard,
  each slide of the user's own (a presentation) and each page from a file (a dashboard). The owner's choices: Organization
  is one presentation whose page tiles stay its contents; the band stays and the figures turn in the previews; a document
  of the user's own has a live figures card; the old sections are folders.
- **Folders**: a tile's three dots put a document in any folder or in none (`"none"`); `doc-<id>` places in
  `workspace.js`; the Folders window is piece 2's Sections window renamed. "Newest first" uses when a document was made or
  changed and when it was last opened on this device (`sections.opened`, `portal.recent`, this device only).
- **New**: "New dashboard" (from a file, or from the KPIs you have: My dashboard), "New presentation", "From a template"
  (the slide window, `slNew({ as, into })`). A file dropped anywhere on the home opens the window that makes a page of it,
  in the folder that shows. The way back of a page says "Your documents".
- Checks: the walkthrough block "Your documents" (7 checks), the workspace block adapted, `tools/check-workspace.mjs`
  section 6. French and Spanish words for every new text.

**Known limits of piece 3**: "From a template" offers the slide layouts until piece 8; "New dashboard" offers a file or
My dashboard (typing or pasting figures comes with piece 4); a slide's preview counts its components and draws a small
frame, not the slide itself; the opening times are kept on this device only; the Folders icon stays in the bar beside the
chip; each section of the build is a folder holding its one document until the user moves others in.

**Piece 4, bring your figures, is done** (6 December 2026, pull request 107; the rules are in `CLAUDE.md`, "Bring your
figures (sources)"; the gap measured in `docs/history/gap-bring-your-figures.md`). In short:

- **One window** (Bring your figures: New > New dashboard, "A page from a file", a file dropped on the home): Upload a
  file, Paste cells or Type in a grid; what was read with each column's kind as icons (month, grouping, figure added up,
  figure averaged, left out), changeable, and the file read again under the choice; a map of the dashboard to be built.
- **A full dashboard at once** by fixed rules (`PORTAL.kpiHost.auto`): lead figures with their trend and the change on the
  month before, the lead by month, rings and bars per grouping, stacked by month, a table; the page says in words what was
  built and why ("Got it" puts it away).
- **Sources** (an icon on the home's tool row and on every dashboard from a file): your figures with what draws on them and
  every action (Open, Edit the figures, Newer file, Column kinds, Link with another file, Remove), then the portal's own.
- **Column kinds** afterwards; **Link with another file** gives "Add its figures here" or "Make a new dashboard of the two",
  a dashboard drawn from the source that follows a newer file of either.
- **The gap**: three raw files (`tools/make-raw.py`: a cost report with months across, a service desk's export, a sales
  list) were put through side by side with Chargeback; seven fixed rules were added (sub-totals, a second date, times and
  prices averaged, rows that are things counted by name, the count only where it says something, the change on the month
  before).

**Known limits of piece 4**: the reader of a file of any shape has no Python twin (nothing is built from such a file); a
file's column names stay as written, also in French and Spanish; a dashboard of two draws its rows from the first source
and counts the second's figures on the shared column, each value once (no row is multiplied); a workbook of several
sheets still goes through the sheets window, then each sheet is built at once; the built-in sources are managed on their
own pages (Upload, Restore), the Sources window leads there.

**Piece 5, the studio frame, is done** (6 December 2026, pull request 108; the rules are in `CLAUDE.md`, "The studio
frame"). In short:

- **On every document that can be changed** (Chargeback, Projects, People, each block of Ops KPIs, a page from a file, My
  dashboard, a slide of the user's own): the documents and sources on the left (`#studio-rail`; this one lit; New and
  Bring), an Add row on top (`#studio-add`: Figure, Chart, Table, Text, Picture, Link, More), the page in the middle and
  **the pane of the tile chosen docked on the right** (`.wg-dock`). The shell draws the frame from the editor's
  `studio()`; the engine (`STUDIO` in `lib/widgets.js`) chooses, adds and puts on a slide. The bar's icon
  (`#portal-studio`) folds it away, kept on this device (`portal.studio`, in `LOCAL`). No frame on the front page, the
  Organization pages, while presenting, for a viewer or in a file.
- **A click on a tile chooses it**; its pane is today's Add window or component window docked, **live on the page**:
  every change shows at once and is kept (one Undo for the whole of a pane's changes), no Add button, Escape or the
  cross closes it. A standard tile's pane offers its chart forms (or its own kind of chart), its width and a note; a tile
  from another page says which page draws it.
- **The Add row places at once and chooses**: on a page of figures, Figure, Chart and Table are KPIs of its own data,
  the rest components (Text, Picture, Link; More: Heading, List, Steps, Statement, a figure or a table typed); on a slide
  and My dashboard, Chart opens the pane with the figures of your own and the portal's pages.
- **Put on a slide** (in the pane and in every tile's "more" menu): one of your slides or a new one; there the tile is
  the live tile drawn by its own page. A component goes as a copy.
- Narrow screens: the documents fold into a drawer (the Documents button); on a phone the pane is a sheet from below.
- Checks: the walkthrough block "The studio frame" (11 checks); the older blocks run with the frame folded (the walk
  sets `portal.studio` off unless a block turns it on). French and Spanish words for every new text.

**Known limits of piece 5**: the bar's plus still opens the Add window as before (the Add row is the studio's way); a
new chart from another page ("A new chart" on a slide) is still described in that page's own window, over the page; a
standard tile's pane offers chart, width and note (its own choices stay on the tile); the documents on the left are those
of the home, without its folders; the Organization pages and the front page have no frame.

**Piece 6, making things by hand, is done** (7 December 2026, pull request 110; the rules are in `CLAUDE.md`, "Making things by hand"). In
short, on a dashboard and on a slide alike:

- **A strip floats at the page's left edge** in the studio frame (`#studio-tools`): Select, Text, Table, Chart, Picture,
  Undo, Redo, Lay over. Keys: Ctrl+Z, Ctrl+Shift+Z (or Ctrl+Y), Escape, Delete, the arrows.
- **Drag out a table** (the band says its rows and columns) and type or paste into its grid; **click with Text, or double
  click on the page, and type** on the tile itself; Chart and Picture drag out a place and open their pane there.
- A page in rows **becomes a free canvas at the first gesture** ("In rows" gives rows back).
- **A column of a source** (the chevron beside a source on the left lists its columns) dragged onto empty space makes a
  chart by the rules of a dashboard from a file; **dropped on a chart it joins it** (a figure as a further measure, a
  grouping as the split).
- **The chosen tile has eight handles**, moves by its body, sizes with guides; what it lands on moves aside; **Alt (or Lay
  over) lays it over**. Fifty steps of undo and redo.
- Checks: the walkthrough block "Making things by hand" (8 checks: a dashboard, a slide, a tap). French and Spanish words.

**Known limits of piece 6**: a tile laid over another keeps the page's reading order (it is drawn after the tile below it
only when it comes later in the list); a picture is still chosen in its pane (no file dropped on the canvas yet); guides
show the edges of tiles, not of the page's middle; below 1000px wide the page stays in rows and a tile moves by its grip as
before; the tool strip's drawing tools are not offered while presenting or in a file.

**Piece 7, writing a slide and decks in, is done** (7 December 2026, pull request 111; the rules are in `CLAUDE.md`, "Writing a slide, and
decks in"). The owner chose: format **both** over the text and in the pane; **a presentation holds your slides**; make it
beautiful **also turns tables of figures into charts**; colours **the theme's, plus a picker**. In short:

- **A text's format**: a bar floats over a text, heading, list, steps, statement, figure or table while it is typed (size,
  weight, alignment, list or steps, colour: the theme's nine or any colour); the same bar is the pane's "Format".
- **This slide** on a slide's line opens its pane: Layout of what stands on it (one, two, three columns, a large one with
  the rest beside it), the ground of the slides (the show's, for every slide), how this slide comes in (its transition, or
  all slides).
- **Presentations** (`portal.decks`, `PORTAL.shell.decks`, the workspace part `decks`): New > New presentation makes one; a
  slide of one has the strip of its slides on its left (add, drag or Alt+arrows to reorder, take out, rename, Changes);
  Present shows the whole presentation; "Put in a presentation" on a single slide; one document on the home with its count.
- **Bring in a presentation** (`templates/deckin.js`, `PORTAL.deckIn`; New > Bring in a presentation, or a file dropped on
  the home): a presentation file (.pptx, .potx), Markdown or HTML. What it holds, then "Make it beautiful" (the changes listed by
  rule, each a switch) or "Turn its figures into a dashboard". Hidden slides are left out, notes kept, pictures made
  smaller, a table of figures and a chart's own figures become a data set and a live chart. The file is kept in the
  browser so a change can be switched off or on later (Changes in the strip).
- Checks: the walkthrough block "Writing a slide, and decks in" (9 checks), `tools/make-deck.py` writes its three files.
  French and Spanish words.

**Known limits of piece 7**: the ground is the show's, for every slide (not one slide's own); a slide brought in keeps its
words and pictures, not its shapes, colours or exact places (it is laid out again in the template, as the owner chose); a
picture inside a group, SmartArt, a video and an embedded workbook are not brought in; an old .ppt is refused in words; a
change switched off makes its slides again from the file, so what was written on those slides since goes with them (the
window says so); a format is the whole text's (not a word's); up to 60 slides and 24 pictures a file, 24 presentations and
120 slides of one's own in a browser.

**Piece 8, templates, is done** (7 December 2026, pull request 113; the rules are in `CLAUDE.md`, "Templates"; the contract
in `docs/data-contract.md`, "Templates"). The owner chose: the built-in set **Reviews, Projects, People, Money and
operations and any other an industry must have**; a template makes **one or the other** (a presentation or a dashboard);
its look is **ground and transition**; the company's own **both** (a folder named in the settings and "Make it the
company's" through the shared store). In short:

- **A template is a description, never code** (`templates/gallery.js`, `PORTAL.gallery`; `engine/build/gallery.py`, block
  `tp-data`; `clean` is the same rule in both, compared by `tests/test_gallery.py`): a presentation (slides with a title,
  a subtitle, what to say there and up to twelve parts with widths and hint words; a ground and a transition) or a
  dashboard (tiles, each a chart's form over roles: the lead figure, the first grouping, the month, each item). No colour,
  font, company or figure: a value with a digit becomes a dash.
- **The gallery** (New > From a template on the home; `tpOpen` in `shell.js`): seventeen presentations and six dashboards
  of the build (`gallery/*.json`, `gallery/index.json`), the company's own first, the reader's own under "Yours"; a
  search, All / Presentations / Dashboards as buttons with icons, the groups as chips, each template drawn live from its
  description (a presentation's first slide on its own ground, turning through its slides under the pointer). A
  template's detail: its slides large with thumbnails and its storyline, or what each tile will show in words; its look;
  a name; Use this template; Download; for the reader's own Remove and Make it the company's.
- **A presentation from a template**: its slides with soft hint words to write over, what to say as each slide's notes,
  and its ground and transition as the presentation's own (`look` on a deck; This slide changes them for it alone).
- **A dashboard from a template**: on new figures (Bring your figures, its map laid out as the template) or on one of the
  reader's sources (a dashboard drawn from it). The roles are filled by the fixed rules of a dashboard built at once; a
  tile whose role the figures lack is left out and said. The same template on the same figures gives the same dashboard.
- **Save as a template**: every presentation and slide of one's own (words and layout, or layout only), every dashboard
  that is a view of its own (Saved views on every page of the engine, the home's three dots, a page from a file's line),
  and "Keep its layouts as a template" when a deck is brought in. Download writes a template file; Add a template file
  reads one or a list, cleaned.
- Checks: `tests/test_gallery.py` (9 tests: both cleaners alike on every template and on untidy and hostile ones, no
  figure, no colour, no company); the walkthrough block "Templates" (the gallery, both uses, every Save, the round trip of
  a file, the shared store with an editor and a viewer, French and a phone) on both companies. French and Spanish words,
  the built-in templates' names, purposes and storylines included.

**Known limits of piece 8**: a template carries no picture (a picture part is a place to put one); a dashboard's template
holds a KPI's own words only, so a text, a tile from another page or a drawing of a page's own stays out of it (the
Save window says what was left out); the hint words on a slide stay as the template gives them, in its language; a
presentation's look is its ground and transition, not a theme or fonts (those are the company's); the company's
templates through the store are the whole list, last Save wins, an editor's only; up to 24 templates of one's own in a
browser and 30 slides or 16 tiles a template; the built-in set is twenty-three templates in five groups (the owner's four and Sales and customers).

**Piece 9, a place for Madav.ai, and proof, is done** (7 December 2026, pull request 114; the rules are in `CLAUDE.md`, "A
place for Madav.ai (the assistant)"; the interface in `docs/assistant-interface.md`). **No model is built in.** The owner
chose: **all three ways in** and "the simplicity and the interface, how Claude does with the sheets and whiteboard, where
a user can also talk to Claude and build it"; it makes **a presentation, a dashboard or one tile**; **show it, then Draw**;
it reads the page **with its figures**; **also Claude at the web address**; the panel **docked on the right**; **all three
extras** (a microphone, the conversation kept per document, suggestions). In short:

- **A description is values, never code** (`templates/assist.js`, `PORTAL.assist`, its own script `#shell-assist`, not in a
  file; `clean`): a presentation (up to 30 slides of up to 12 parts, what to say, a look), a dashboard (a source of the
  user's, or columns and up to 20,000 rows, and up to 16 tiles) or one tile added to the document that shows. What is not
  understood is left out and said; nothing that exists is changed.
- **One entry point** (`offer`): cleaned, looked at by the page (`asPlan` in `shell.js`: figures read by the rules of Bring
  your figures, a tile checked by the engine, `assist` on `LIVE.eng`), shown as a card (a live preview as the gallery
  draws, its lines, what is left out, Draw, Not now), made on Draw (`asMake`), taken back by Undo.
- **Three ways in**: `PORTAL.assist.draw/read/sources/source/open` in the page; a message `{ type: "portal.assist", op }` from
  a page that holds the app, only from an origin the company lists (`"assistant": { "hosts" }`, `engine/company.py`); and
  New > From a description (and Ask the assistant) on the home.
- **The panel** (`#portal-assist`, the sparkle in the bar; `#assist`): docked on the right on every page and the home; a
  tile's pane takes its place in the studio frame; over the page below 1180px; a sheet from below on a phone. Who
  answers: the host page when it says so, Claude inside the Claude artifact (`sample`, the four tools running in the
  page), Claude at the web address once switched on, else nobody, said in words. The conversation is kept per document
  (`portal.assist`, the workspace part `conversations`) and follows a card to the document drawn; suggestions by fixed rules
  per kind of page; a microphone (the Claude app's dictation, else the browser's).
- **What an assistant is told and its tools are one file**, `templates/assistant.json` (block `as-data`,
  `engine/build/assist.py`; written beside the page as `site/assistant.json` for the function).
- **Claude at the web address**: `functions/api/assist.js` (`/api/assist`), off until the owner adds the secret
  `ANTHROPIC_API_KEY` in Cloudflare; an editor's only by the roles; a conversation checked before it is sent; errors in
  words; the model named once (`MODEL`).
- **Proof**: `tests/test_assist.py` (10 tests), `tools/check-assist.mjs` (the function against stand-ins and the page's
  rule in Node), the walkthrough block "piece 9" on both companies (the panel, Claude in the artifact with a stand-in
  sampler, a presentation, a tile and a dashboard drawn and undone, refusals, the studio frame, the web address, a listed
  and an unlisted host, a phone, French and Spanish), and `tools/check-start.js` (an empty start and a build with a list
  of pages). Every new text speaks French and Spanish.

**Known limits of piece 9**: Claude at the web address answers nothing until the owner adds the key and deploys again; no
host page is listed until Madav.ai's origin is known; the conversation is kept in this browser, not shared; at the web
address an answer comes whole (no streaming) and at most eight rounds of tools are run for one question; the figures the
assistant reads are sent to Claude while someone asks (the owner chose "with its figures"); the browser's own speech
recognition may use its maker's service (inside the Claude app the app's dictation is used); a viewer has no panel and a
downloaded file carries none of it; an assistant can only make something new or add one tile, never change or remove.

## The project in short (written for a session that begins a different topic)

**What it is.** A portal about an organization: who it is, what it costs, how it runs, what it delivers and who does the
work. It is **one self-contained HTML file** (`site/index.html`, about 6 MB: every page, the data, the photos and the fonts
inside), which is also a presentation (every page is a slide in a presentation file template) and an installable app. It is being
built as **a universal tool** to be plugged into Madav.ai: the company in this repository (its data, logo and template) is
only the test case.

**The three laws.** (1) Pages are made by scripts, never by a model: `python3 -m engine build` gives the same page every
time. (2) Nothing depends on one company: names, colours, logo and template are read from the settings. (3) Capabilities
are built once, in the central engine or the shell, never in one page.

**Where things are.**

| Folder or file | What it holds |
|---|---|
| `engine/` | Python, standard library only. `ingest/` turns a source file into `data/*.json`; `build/` puts `templates/` and `data/` together into `site/index.html`; `company.py` reads the company's settings; `start/` holds the empty forms of the pages kept by hand; `inbox.py`, `pull.py`, `snapshot.py`, `report.py` are the jobs |
| `data/` | One normalized JSON file per section: the contract (`docs/data-contract.md`) |
| `templates/` | The page's code. `shell.html`, `shell.css`, `shell.js` (bar, router, settings, uploads, languages, the shared store); `present.js` (slides, the show, the presentation deck); `deckfile.js` (a page as a presentation program shapes); `brand.js` (the company's settings and the slide template read in the page); `ingest.js` (the readers of uploaded files); `viewer.js` (the small viewer of a downloaded page); `views/*.js` one per page; `views/lib/widgets.js` and `kpihost.js` **the KPI engine**; `views/lib/explore.js` (Chargeback, Projects, People); `styles/*.css` |
| `site/` | What the build writes and what is served. Never edited by hand; committed after every build |
| `functions/api/store.js` | The shared store, a Cloudflare Pages Function on a KV namespace bound as `DTC_STORE` |
| `tests/` | Unit tests (`python3 -m unittest discover -s tests`); `tests/templates/` slide templates of others |
| `tools/` | `check-served.js` the browser walkthrough (481 checks, about 25 minutes alone, longer side by side), `check-block.js` one block of it, `check-start.js`, `check-store.mjs`, `check-parts.mjs` |
| `portal.config.json` | The company's settings (`"company"`), the app's name, the artifact's address |
| `docs/` | `architecture.md`, `data-contract.md`, `presentation-guidelines.md`, `company-settings.md` (what a company and a slide template must give), `company-audit.md` (what still names the test company), `observations.md` |
| `.claude/skills/` | `publish`, `refresh-data`, `add-section` |

**The pages.** A front page of the user's documents (each section of the build a document and a folder); the Organization pages (always shown as slides, edited in place
with the pencil); the pages of figures: Chargeback, Projects, People and Ops KPIs with its blocks (Support team, Projects,
CHRs, Run Support), all drawn by the one KPI engine (filters that narrow each other, a click on any mark filters the page,
KPIs a reader adds and arranges, saved views, alerts, compare, about 40 chart forms); My dashboard, a reader's own slides
and pages made from any file.

**Where it lives.** The repository is `DTCKit/DTCKit`. The app is served by Cloudflare Pages from `site/` on `main` at
`https://dtckit.pages.dev`, behind Cloudflare Access. The same page is published as one Claude artifact (slug below).
Data files arrive through the repository `DTCKit/OpsData` or `inbox/`, read by a job that rebuilds and commits.

**How a piece of work goes**, every time: change `templates/` or `engine/` -> build -> unit tests -> the walkthrough (the
whole one when the shell, the show, the deck or a template reader changed; else the blocks touched) ->
screenshots light and dark -> `python3 -m engine artifact` and publish -> compare what was served and walk it -> commit
with `site/` -> push -> pull request into `main` -> merge -> a complete list for the owner -> bring this file up to date
-> next steps as a selectable prompt.

**What the last session finished** (5 December, pull requests 86 to 89; details under "Next, chosen by the owner at the end
of the three steps"): the walkthrough on a second company and template; an empty start for a new company and a list of
which pages exist; the company's settings shared through the store; the slide template's three known limits closed. **Nothing
is in progress and nothing is half built.** (The "completely different topic" the owner announced then was the studio:
it is now the first section of this file. Do not pick up anything from the lists below unasked.)

**Asked and not yet answered** (ask again only if the topic comes up): whether Settings > Your company should get a second
button "Only this browser" beside Save (as built, one Save shares with everyone when the store is on). **Offered as next
steps, none chosen**: the installed app's name and icon, the email report and the snapshots following settings saved in the
app; the leftovers of `docs/company-audit.md`; the leadership chart from an empty form; proving the shared store at the web
address once `DTC_STORE` is bound.

**Practical traps of a cloud session.** A walkthrough started as a plain background job dies when the session's worker
restarts: start it detached (`setsid nohup node tools/check-served.js site/index.html > log 2>&1 < /dev/null &`) and read
the log. Two walks at once need a `TMPDIR` each. `gh` works as `gh api` only. `npx wrangler` is not allowed here, so the
store's function is checked against a stand-in, never on Cloudflare. `CLAUDE.md` is long because every rule carries the
owner's own words: search it for the page or tool being touched before changing it.

## Where things stand

- `main` holds everything built so far. See the last section below for the latest pull requests.
- The app is served from the `site` folder of `main` at `https://dtckit.pages.dev`, behind Cloudflare Access.
- The Claude artifact is at the address in `portal.config.json`. Its slug is `1bab7cb9-03a6-4575-ac6f-bcf25c10edc9`. Read its
  current version with `get_artifact` before publishing: that version is the `base_version` of the next publish.
- Work on the branch the session names, push it, open a pull request into `main` and merge it, without asking.

## Done: the owner's 45 observations of 4 December

`docs/observations.md` holds all 45 and the decisions the owner took from a mock. They are built in five pieces, each merged on
its own. Tick them off here.

**All five pieces are merged** (pull requests 61, 62, 64, 65 and 66) and published (read the artifact's current version with `get_artifact`). The mock the owner chose from is the private
artifact named in `docs/observations.md`; open it before building pieces 3 to 5, since the decisions refer to its drawings.

How the walkthrough was kept up: each piece turned the checks of what it removed into checks of the new state and added a block
"Observations of 4 December, piece N" before the snapshots block. The walkthrough stops at the first step that throws, and a run
takes about 20 minutes: after changing a tool, search `tools/check-served.js` for its class or id first and fix every step that
uses it before running. A tile's menu is pressed in the walkthrough with `TILE(tile, "remove")`, `TILE(tile, "tab", "::new")`,
`TILEKEYS(tile, "send")` (defined in `tileKit` at its top).

1. **Done**: top bar (no search, no template download, My dashboard icon on the front page only), the emblem off every page but
   the front page, switches for tick boxes, 26px controls, no captions under tile titles, centred legends, the list of slides
   (names only, a pencil that renames).
2. **Done**: tiles: Measure and the chart icon on the title's row, a tile's dropdowns on one line under the title, one "more"
   icon with a menu in place of the hover strip, no pencil on KPI pages, Share and Load removed (13 to 16, 22 to 24).
   Left for piece 3: the pencil's arranging mode still exists in `lib/widgets.js` (`state.editing`, `bar`, `tools`), reachable
   only from the walkthrough, which presses the hidden pencil for Reset, the view's name and "Keep as a new view". When the
   Saved views panel is built, take that mode out and move those checks to the panel. A downloaded viewer file
   (`templates/viewer.js`) still draws its tile heads the old way (measure among the other choices).
3. **Done** (pull request 64): the page's tools in the top bar (one Needs attention icon with a panel of three parts, Compare,
   Saved views, rows or canvas), saved views (tiles, filters and which show, tab, comparison; a star for the opening view; the
   front page follows it), filters as pills with the name inside, a cross on each and a plus at the end, the switches in the
   page-from-a-file window; the pencil's arranging mode is out of the engine. In the walkthrough the Saved views panel is driven
   with `VIEWS`, `VIEW`, `VIEWSAVE`, `VIEWDO`, `VIEWNAME`, the attention panel with `ATTN`, the switch with `LAY` (all in `tileKit`).
   One block of the walkthrough can be run alone, in a minute: `node tools/check-block.js "<the block's first comment line>"
   "<the first comment line after it>"` (it cuts the block out between the two lines).
4. **Done** (pull request 65): the Add a KPI window as a format pane (title first and typed, the charts flat in one tile, the
   chart under them, the options in a pane on the right, one per line, "Define filters" on top), the component window the same
   way. The walkthrough types a title with `ADDTITLE` and adds with `ADDOK` (in `tileKit`).
5. **Done** (pull request 66): transitions in a window of their own (28 in a presentation program's three groups, direction, speed, Random,
   one per slide or "Apply to all slides"), fourteen grounds and a colour of the reader's own, a dark ground turning the words
   white and the tiles dark, and the presentation file carrying the ground, the transition, its direction and its duration. Not
   proven in a presentation program itself: the files open in LibreOffice, which plays only the older transitions; open one deck in
   presentation program and try Flip, Fall over and Ferris wheel. Known limits: only the arriving slide moves (presentation program also moves the
   one that leaves); on a dark ground the template's small legal line at the foot of a presentation slide stays dark.

## Next, chosen by the owner on 5 December (in this order)

1. **Done** (5 December): dead code cleaned out, with no visible change. Gone: the search (`.fd-*` in `shell.css`, `findBox` and
   `findShut` in `shell.js`, `find`, `ALSO`, `FORMW`, `MONTHW`, `PRE` and the engine's `find` and `open` in `lib/widgets.js`),
   the old tool bar's rules in `styles/portal.css` (`.wg-bar`, `.wg-tools`, `.wg-vrow`, `.wg-views`, `.wg-pline`; `.wg-toolrow`
   stays, the engine still uses it), 44 entries of `WORDS` and two bookmark frames of `PATS` that nothing shows any more. The
   keyframe Help uses is now `hp-rise`. Kept on purpose: entries of `WORDS` that look unused but are put together from parts
   ("Tickets by CoE and type", "CHRs deployed per month", "The lines behind it"). The whole walkthrough passed afterwards (420).
2. **Done** (5 December): both slides move in a transition, as in a presentation program. The slide that leaves stays fitted, moves out
   as the new one moves in (`leave`, `arrive`, `leaveEnd`, `UNDER` in `present.js`; the keyframes `pz-o-*` and the rules of
   `data-pz-two` in `shell.css`) and is put away when the transition ends, on a quick second press, on a resize and on Escape.
   The cover and the closing slide of a presentation file take part too. Also fixed, found on the way: Clock and Blinds never
   advanced (a keyframe read its mask's figure once); the figure is now a registered property (`--pz-a`, `--pz-b`) and the mask
   stands on the slide while it plays (`pz-run`). Known limits: the slide's title and frame change at once, only the page's
   content moves; with a transition that uncovers the new slide (Wipe, Split, Shape, Box, Clock, Blinds, Doors, Cover) the old
   slide stays still under it only where the new one covers it wholly on a plain ground, otherwise it fades out quickly.
3. **Done** (5 December): a dark ground in the presentation file. On Forest, Night or a dark colour of the reader's own the
   template's logo, legal line ("Public"), footer and slide number are white: the slide hides the master's shapes and carries
   white copies of the logo and the legal line taken from the template's master by the build (`dark` in `engine/build/slides.py`),
   and its footer and number have white written on every run (`fileGround` in `present.js`). The logo's contrast was the reason:
   Signature Green on Forest is 3.7 to 1 at best and 2.4 at worst, and about 1 on a dark colour near the limit. Rendered with
   LibreOffice on Forest, Night, a dark own colour, Mist and the template's ground. Not proven in a presentation program itself: open one
   deck exported on Forest there and look at the foot of a content slide.

## Next, chosen by the owner at the end of 5 December (in this order, each merged on its own)

1. **Done** (5 December): the title moves with its slide. The title and the subtitle stand in a holder (`.pz-head`) that takes
   the page's own motion; a copy of the old title leaves with the old page. The keyframes write the window's units through
   `--pz-vw` and `--pz-vh`, so the holder, which lies inside the scaled frame, moves as far as the page does. Decided while
   building: the corner tools (the list of slides, Home) do not move, since they are controls; the ground, the logo and the
   legal line stay as a master's would. Known limit: under Wipe, Split, Shape, Box, Clock, Blinds, Doors and Cover the old
   title fades at once instead of staying under the new one.
2. **Done** (5 December): the walkthrough's "Earlier months" check fits a copy of the published artifact. Its stand-in snapshot
   is now marked on the copy's first `<html>` tag whatever that tag carries (the served artifact stands in the service's own
   frame, whose `<html>` is not the page's). A served copy, the artifact file and the built page all pass it.
3. **Done** (5 December): a dark ground on the closing slide, by rules that hold for any template. The owner said on this
   day that the portal is a universal tool (see "A universal tool" in `CLAUDE.md`) and left the choice open, so: a slide of the
   template with a picture of its own behind it (the cover) keeps it; a plain one (the closing slide) takes the dark ground,
   in the presentation file and on screen. What the template draws by itself is copied by the build (`marks`, `plain` in
   `engine/build/slides.py`) and dressed in the page by contrast (`dress`, `whiten`, `legible` in `present.js`): below 4.5 to 1
   a colour becomes white and a dark picture is written again in white. The content slide's marks go the same way; nothing
   names Schneider's colours any more. Known limits: LibreOffice keeps a grouped master shape visible on a slide that hides
   them (a small logo on the dark closing slide there; a presentation program should hide it, not proven); a light ground leaves the
   closing slide the template's; the cover on screen is still drawn from named shapes of this template (`screen`).

## Next, chosen by the owner after the three steps above (5 December; each merged on its own)

The owner's direction for all of it: the portal is a universal tool for Madav.ai ("A universal tool" in `CLAUDE.md`); Schneider
Electric's data, template and logo are only the test case.

1. **Done** (5 December): **company settings in one file**. The `"company"` section of `portal.config.json`, read by
   `engine/company.py`: name, short name, product, its short name, logo, emblem, slide template, brand colours (only the brand
   colour has to be given; the others follow by contrast). The build hands it to every stylesheet as tokens (`/*@brand*/`,
   `--brand...`) and to the scripts as `PORTAL.company` (`/*@company*/`), and fills `@@title@@`, `@@app@@`, `@@deep@@` in
   `shell.html`. No stylesheet names a brand colour and no script types the company's or product's name. The owner asked for
   "a process to define company settings": it is `docs/company-settings.md`. `tests/test_company.py` builds the page for
   another company. The built page with its tokens resolved is the page as it was. One fault found by the walkthrough on the
   way (a file's title used a helper that was not in reach; three download checks failed) and fixed. The owner is to be asked
   where the settings should be defined later: this file, a screen in the app, or handed over by Madav.ai.
2. **Done** (5 December): **the cover and the closing slide from any template**. `engine/build/draw.py` (`special`) reads a
   slide with its layout and master by the presentation format's own rules and by no shape's name; `screen` in `slides.py` is now two calls
   of it; `slideOf`, `textOf` and `dressSpecial` in `present.js` draw what it gives (pieces of SVG in points, and text boxes laid
   out as text). The rule is in `CLAUDE.md` under "One page, many views" (the cover). The presentation program cover's title and
   presenter line are found by what a placeholder is (`_roles`), not by `idx="15"`. Compared side by side with LibreOffice's
   rendering of the template: the same, except that the outer ring of the cover's emblem is the double dashed line the
   template says (LibreOffice draws it single) and the mask box bottom right of the closing slide is left out (LibreOffice
   shows its outline). `tests/test_draw.py`: the template with every shape renamed gives the same drawing; a small template
   made in the test is read by the same rules. Walkthrough block "Any template". Limits: forms beyond box, rounded box,
   ellipse, line and free form are drawn as their box (named in `plain`; this template has none); text on a curve is fitted
   by an estimate of its width (no font is at hand in the build); a chart or a table on a cover is not drawn; pattern and
   picture fills of a shape are not drawn; the content slide still needs the three marked areas (`frame`), which is the
   template's contract, not a company's.
3. **Done** (5 December): **the audit**, `docs/company-audit.md`: every place that still assumes Schneider Electric or the
   DTC, in four groups (seen at once by another company; seen in special cases; internal names never seen; the test case's
   data shapes), each sized, with the order to take them in. Its first piece (the app's icons, the pages' sentences that say
   "DTC", the Ops KPIs page's "Americas", the leadership export's colours, the show's green defaults) is short and all code.

After these three: pull requests 76, 77 and 78; 57 unit tests (2 skipped); the walkthrough has 431 checks; the artifact
matches pull request 77's build (version `1796452294-f037` then; read the current one with `get_artifact`). Open with the owner:
where the company's settings are defined later (the file as now, a screen in the app, or handed over by Madav.ai).

## Next, chosen by the owner at the end of the three steps (5 December; each merged on its own, in this order)

From `docs/company-audit.md`. The owner ticked all four pieces and chose **a screen in the app** for the company's settings.

1. **Done** (pull request 79): **visible leftovers in code**: the app's icons from the settings (`"icons"`; a plain icon drawn
   by the build when none is given), "DTC" out of the sentences of Capabilities, People story and the leadership chart, the
   leadership export's green from the settings. The show's pens and grounds were left: a neutral palette, not the brand.
2. **Done** (pull request 81): **the front page from a data file** (audit 1.2, 1.5, 4.2). `data/sections.json`
   (`engine/build/sections.py`, block `sx-data`) holds the sections in their order, each one's name, tile heading, question,
   icon, which figures its tile shows (by key, with words of the file's own: `{ key, text, label, at }`) and the tiles inside it
   (`name`, `text`, `page`, `trail`). `views/home.js` keeps how a known section counts its figures (`FIGS`, each figure `F(key,
   ...)`, chosen by `pick`) and its visual (`VIS`); it names no section, page or company (`tests/test_sections.py`). A section the
   code does not know is drawn from its tiles. The shell names the trail after the file; every Organization page's back link says
   the section's name; the Americas page, the Executive summary and the Ops KPIs page read their names. On a section's page the
   pencil changes its name, tile heading and question with its tiles. The test case's front page is unchanged (compared text for
   text with the build before). Walkthrough block "The front page from a data file" swaps in another company's file. Limits: on
   Ops KPIs with data the pencil arranges the block, so that section is renamed in the file or by the list of slides, not on
   its page; the leadership team's definition (which rows of the chart) and the impact figures' "Bn/EUR" rule stay code;
   a page's name in the bar, the list of slides and the Present and Download windows is the built-in one ("Overview") unless its
   tile in the file gives `trail` (so a tile's name, "DTC overview", and the page's name can differ, as before).
3. **Done: any template's contract** (audit 2.1, 2.2). The contract is written in `docs/company-settings.md` ("What a slide
   template must hold"): one slide for a page's content is all a template needs. The rules, in `engine/build/slides.py` and
   the same in `templates/brand.js` (`order`, `three`, `found`, `_held`, `frame`, `logo`, `back`, `package`): slides in the
   presentation's own order; the content slide is the first that marks three areas, else the first with a title placeholder
   and a place for content (not the first slide, nor the last of three or more, when another will do); the cover is the first
   slide and the closing slide the last, each only when it is not the content slide (so a deck may have neither); unmarked
   areas come from the layout's title and content placeholders; the logo's place is the largest wordless picture or group
   the template draws outside the main area. New in `sl-data`: `found`, `back` (what the template draws behind a page, shown
   behind a slide on screen: `.pz-under`), `frame.ground` (a template whose content slide is not white keeps its ground),
   `frame.title.ph`, `.al`, `.c`. Words typed into an empty placeholder take that line's own end properties (font, size,
   colour), on screen and in the file. Settings > Your company says which slides were found. Proved on LibreOffice's own
   templates (`tests/templates/`: Focus, Midnightblue, Beehive; Metropolis is refused), in both readers (`tests/test_brand.py`),
   by `tests/test_template.py` and the walkthrough block "Any template's contract"; each was exported as a presentation program and
   rendered. The test template's `sl-data` is the same as before but for the new keys. Also fixed: a page exported to
   presentation program while it showed as a slide was written at the screen's scale (too small in a small window). Limits: sample
   words in a cover's by-line are kept; a legal line the template draws shows in the file, not on screen; the pages keep
   the portal's font; proved with LibreOffice's rendering, not a presentation program's; `.pz-back` is the window's dark backdrop,
   never reuse that class.
4. **Done** (pull request 86): **the walkthrough for another company** (audit 3.6). `tests/company/` is a made-up company
   (Northwind Traders, "Shared Service Hubs", brand `#C2410C`, a logo of its own, no emblem, the slide template
   `tests/templates/Focus.pptx`); `python3 -m engine build --company <settings.json> [--out <folder>]` (`other` in
   `engine/build/portal.py`) builds the page for it into `.other/` (not committed) without touching `site/`, and
   `npm run check:other` builds and walks it. The checks read what to expect from the page they walk (`CO`, `SLUG`, `RGB`,
   `EMBLEM`, `SL`, `ENDPICS`, `TITLEC`, `BRAND` at the head of `tools/check-served.js`): the names of downloaded files, the
   emblem (there or not), the colour of a slide's title, the lit tick's brand colour, the closing slide's pictures, whether a
   slide fills the template's own main area, where a transition stands in a slide's file, a cover that keeps a transition of
   its template's own, and the dark-ground a presentation program check, which now works out what is legible by contrast against the
   slide's own ground and compares the marks with the template's. The whole walk passes on both builds. Unit test
   `test_the_walkthroughs_second_company_is_built_beside_the_first`. No page code changed: `site/` is byte for byte the same.
   Limits: the data is the same in both builds (titles from the data files are compared as they are); the second walk is run
   by hand like the first, not by a job; Focus's content slide marks a small main area, so its slides are small: that is the
   template's own, and it is a test template.
5. **Done** (pull request 82, built before 3 and 4 at the owner's choice): **a settings screen in the app**. Settings >
   Your company (`coOpen` in `shell.js`, `templates/brand.js`): names, brand colour (shades by contrast or by hand, with their
   ratios), logo, emblem and slide template; the colour shows at once; Save keeps it **in this browser only** (the owner's
   choice: `portal.company` and an upload of kind `company`) and the page opens afresh with it everywhere. The build's settings
   stay the default. **The slide template is read in the page** (the owner chose "also the slide template") by a port of
   `slides.py` and `draw.py` in `brand.js`: change the two together; `tests/test_brand.py` compares them. Walkthrough block
   "Your company". Limits: the installed app's name and icons, the email report, the snapshots and the artifact as others
   open it keep the build's settings; white words on a very light brand colour (yellow) read poorly on the band, as with the
   build (the ratios in the window show it); a page downloaded carries the company as it showed.

**What follows, chosen by the owner after pull request 82** (5 December; the owner answered "All of above" to the four
proposed, so all four are wanted, each merged on its own, in this order):

- **Piece 3**: any template's contract: **done** (above).
- **Piece 4**: the walkthrough for another company (above).
- **Piece 6: done** (pull request 87; the rule is in `CLAUDE.md`, "An empty start for a new company", the contract in
  `docs/company-settings.md`). Every page kept by hand has an empty form in `engine/start/` and is built from it when its
  data file is missing; placeholders come from the shared editor; `"pages"` in the settings says which pages exist;
  `build --company <file> --empty`, `tests/test_start.py`, `npm run check:start`. Views made safe for an empty form: vision,
  footprint, benchmark, evolution, impact, capabilities, people story, the front page; Chargeback, Projects and People say
  "No figures yet" with the way to load a file (Upload works from nothing). Limits: the leadership chart keeps the test
  case's rows and groups; a form fixes how many items a list starts with; hubs, chart points and people come from the data
  files; the placeholders are English; a text written with the pencil is kept in that browser until "Download data" is
  put in `data/`. What was asked:
- **Piece 6, an empty start for a new company** (audit 1.4): every Organization page built in its empty state with
  placeholders to edit, and which pages exist at all read from the settings (a company without a Benchmarking page has
  none). Follows the rules "Only real data in pages" and "The subtitle is optional".
- **Piece 7, the company settings shared with everyone**: what an editor sets in Settings > Your company (piece 5, now this
  browser only) is kept in the shared store behind the sign-in (`functions/api/store.js`, `DTC_STORE`), so every reader at
  the web address sees it; the build's settings stay the default, a viewer reads and sends nothing, the artifact and a file
  keep what they carry. To settle when building it: the store's rule says nothing but actions and the trail goes there, and
  the owner chose that data is not kept on a hosting service: names, colours, a logo and a template are not data, but say so
  in the piece and keep figures out; a KV value holds at most 25 MB, so a template up to 80 MB needs parts or a lower limit;
  who wins when the shared settings and a browser's own differ (proposed: the shared, with the browser's own as a preview
  until saved).

**After pull request 84** (piece 3 merged) the owner was asked which piece the next session should build and answered
**"Build everything above"**: all four that were offered, each merged on its own, in this order:

1. **Piece 4**, the walkthrough for another company (now also on a second template: `tests/templates/`): **done**, pull request 86.
2. **Piece 6**, an empty start for a new company: **done**, pull request 87.
3. **Piece 7**, the company settings shared with everyone: **done**, pull request 88. With the store on (`DTC_STORE`
   bound), Save in Settings > Your company sends the names, the colours, the logo, the emblem and the slide template's own
   file (in parts of 20 MB, up to eight) to `functions/api/store.js` (`company`, `editor`, `companyAsk`), and every browser
   that signs in takes them (`coTake`, `coSend` in `shell.js`; the stamp `portal.company-shared`), reads the template by
   `PORTAL.brand.read` and opens afresh once, never under a window or a presentation. What was saved last is everyone's;
   "Back to the build's settings" is shared too. The function keeps those fields and nothing else (a figure sent has no
   place), and lets only an editor write: it reads `site/roles.json`, which the build now writes (the same hashes as
   `ro-data`). `tools/check-store.mjs` and the walkthrough block "Shared company settings" run the function itself on a
   stand-in for its store. **Decided without the owner's answer** (the prompt was put twice and closed unanswered both
   times): one Save that shares with everyone, as proposed in this plan; "two buttons" (also "Only this browser") is the
   alternative and is still the owner's to choose. Known limits: the function was not run on Cloudflare from here (a local
   run of its bundler was not permitted): it is checked as a module only; a browser takes new settings at its next look at
   the store (opening the app, or coming back to its tab); the installed app's name and icon, the email report and the
   monthly snapshots still read the build's settings; settings kept in a browser before the store was on are shared when
   that editor presses Save (a template chosen before then must be chosen once more).
4. **Piece 8, close the template's known limits: done**, pull request 89. The words a template draws by itself on its
   content slide show on screen (`back` keeps them; `dressUnder` in `present.js` turns them white on a dark ground where
   they could not be read): on the test template that is the small word "Public" under the footer, which the presentation program
   file always had. Sample words in a cover's presenter line give way (`by_line` in `draw.py`, `_roles` in `slides.py`,
   the same in `brand.js`): an empty placeholder first, else a subtitle with words, else a body with words. A slide's
   title takes the template's own font where the device has it, else the portal's; the options of the show offer both
   when they differ (`#pz-o-font`, `show.tfont`) and the presentation file follows. **The pages' own font was left the
   portal's**, as this plan said: changing it is the owner's to decide. Proved on `tests/templates/Focus.pptx` with both
   limits put in (`limits` in `tests/test_template.py`, `tools/make-limits.py`), in both readers and in the walkthrough
   block "Template limits"; a deck was exported and rendered. Known limits: a template's font is not carried in the page;
   LibreOffice's rendering, not a presentation program's. What was asked:
   show on screen the words a template
   draws on its content slide (a legal line), as the presentation file already does; replace sample words a template leaves
   in a cover's by-line (now only an empty placeholder takes the presenter); and offer the template's own font for a
   slide's title and subtitle (the pages' font stays the portal's unless the owner says otherwise: ask before changing it).
   All three as general rules in `engine/build/slides.py` / `draw.py` and `templates/brand.js` together, proved on
   `tests/templates/`, with the test template's look unchanged.

**Which model for which piece** (the owner asked for it on 5 December; one fresh session per piece, on the model named;
the owner sets a session's model when starting it or with `/model`, a session cannot change its own):

| Piece | Model | Why |
|---|---|---|
| 2. The front page from a data file | Opus | texts and names moved into a data file by a known pattern |
| 3. Any template's contract | Fable | general rules that must hold for any company's template |
| 4. The walkthrough for another company | Opus | checks read names from the settings; long runs, plain fixes |
| 5. A settings screen in the app | Opus | a window of the shell on settings that already exist |
| 6. An empty start for a new company | Opus | pages drawn in their empty state, a list of pages from the settings |
| 7. Company settings shared with everyone | Opus | a key of the shared store and the same care as the actions |
| 8. Close the template's known limits | Fable | general rules that must hold for any company's template |

The rule behind it: Opus by default; Fable when a piece changes the central engine or must hold for any company's template
or data.

Two walkthroughs can run side by side: the large test file is named after the run (`portal-big-<pid>.csv`).
To walk a copy of the published artifact, build the served file (the service's frame, the artifact file, its closing tags)
and compare its fingerprint with the one the artifact service lists; then run `node tools/check-served.js <that file>`.

## How the owner wants the work done

These are standing instructions. They are also in `CLAUDE.md`.

- After every finished build: build, run the unit tests, publish the artifact, push, open the pull request, merge.
- After every merge: a complete list of what was completed in it, what is left for the owner to do, and the known limits.
- End every finished piece of work with proposed next steps.
- Put any choice to the owner as a selectable prompt, never as a list in text.
- Never ask the owner to paste a password, token or secret into the chat.
- Say when it is the right time to move to a new session (after a merge, with nothing running).
- Everything must look modern, polished and premium. No dropdown for a short choice, no upper case, no dark line round a chart's
  mark. Look at a screenshot, light and dark, before publishing.
- Do not change a design unless asked. Nothing the owner asked for is dropped.
- The owner often writes from a phone and sends screenshots with red marks. Look at what the mark shows, not only the words.

## How to build, check and publish

```bash
python3 -m engine build                                  # templates/ + data/ -> site/index.html
python3 -W ignore -m unittest discover -s tests          # the unit tests (about a minute: one reads every untidy file in parts)
node tools/check-store.mjs                               # the shared store's rule
node tools/check-parts.mjs                               # reading in parts against reading whole
python3 -m engine artifact                               # -> .artifacts/<artifactFile> (portal.config.json), then publish_files
node tools/check-served.js site/index.html               # the browser walkthrough: 481 checks, about 25 minutes
```

- The walkthrough is slow. Publish first, run it in the background, and go on working.
- A new check goes into `tools/check-served.js` before the comment `// Earlier months: Settings lists the snapshots`.
- To run one block alone: `node tools/check-block.js "<its first comment line>" "<the first comment line after it>"`.
- Every page the walkthrough opens is marked as a visit after the first, so the tour's offer does not cover anything.
- Never start or wait for checks on GitHub.
- GitHub here is `gh api` only. A pull request: `gh api repos/DTCKit/DTCKit/pulls -f title=... -f head=<branch> -f base=main
  -F body=@file --jq .number`. A merge: `gh api -X PUT repos/DTCKit/DTCKit/pulls/<n>/merge -f merge_method=merge --jq .merged`.

## What the last session built (pull request 45)

Each has its rule in `CLAUDE.md` under the name in bold.

- **Reading tools over every page's KPIs**: the lines behind a figure, compare mode, what needs attention, bookmarks.
- **The show**: build steps, auto-play for a wall screen, a guided story, slide grounds.
- **How one slide follows another**: glide, fade, push, zoom, flip, rise or none, one choice for the show.
- **Commands, Help and the tour**: commands in the search field, the ? key, a first-visit tour.
- **Languages**: English, French and Spanish (the owner removed Portuguese after pull request 52), from one fixed word list in `shell.js`.
- **The shared store, behind the sign-in**: `functions/api/store.js`, for actions, decisions and the activity trail.
- **Chart stands first among a component's kinds**, also when a component is changed.
- **A chart on a slide needs no page**: from a file of the reader's own or figures typed or pasted into a grid.
- **A table on a slide is written as a grid**, taking a paste from a spreadsheet.
- **A tile behaves the same whoever made it**: one chart icon on every tile that has more than one form.
- **How large an uploaded file may be**: measured, and written down with its limits.

## After pull request 45 (pull requests 46 and 47)

- The window that writes a table on a slide has one column and no divider (the owner found the split window unfriendly).
- The Flip transition left a slide unfitted, its tiles over its title: a transition never sets `transform` now. The buttons of
  "From one slide to the next" no longer lie on each other.
- **One control**: every filter, dropdown, row of buttons, field, chip and button on a page's lines is 30px high with round
  ends (`--ctl-h`, the last block of `styles/portal.css`). The owner found them inconsistent in height and shape.
- **The tabs of a page stand beside its title**, on the title's row (`tabsUp` in `lib/widgets.js`).
- Checks: the whole walkthrough last ran on the build of pull request 45: 383 passed, 1 failed. The one failure was the
  check itself (it listed the rows of the show's options without the new transition row); it is corrected and passes.
  Everything changed since was checked block by block and passes, with the unit tests. **Run the whole walkthrough
  first thing in the next session** (`node tools/check-served.js site/index.html`, about 22 minutes) and fix what it finds.

The owner said the remaining observations will come in the next session. Expect more remarks of the same kind as the last ones:
consistency of controls, of windows and of spacing. When one is fixed, look for the same fault on every other page and window
and fix it there too, in the engine or the shared stylesheet, not page by page.

## This session (4 December 2026, pull requests 48 to 51)

- The whole walkthrough was run first, on the build of pull request 47: 387 passed, nothing to fix.
- The owner's remarks on Chargeback, fixed in the engine so every KPI page has them:
  - **Filters 30% narrower** (each a sixth of the line less 30%, as many to a line as fit; three or two to a line on a narrow screen).
  - **The tools over the KPIs are one compact row of icons** on the line of what is filtered (lines, Compare, attention,
    bookmarks, views, layout, save as a new view, show the standard, undo, removed KPIs), each named on hover, choices in a pop-up.
  - **A measure is chosen by its icon** (`SEGONLY` in `shell.js`).
  - **A legend stands under its chart**, on the pages, in the engine (`leg: "a"` puts it above) and in the viewer.
  - The long "Showing everything. Use the filters above..." sentences are two words now, on every page and block.
- The walkthrough has a new block for these ("Compact tools").
- **Every standard chart tile has the chart icon** (the owner chose it after pull request 48): "As designed" and every form the engine
  can draw it in, kept as `as` on the tile's item (`showsOf`, `stdForms` in `lib/widgets.js`; `shows` in `lib/explore.js` and in each
  block's standard list). Walkthrough block: "Every standard chart tile has the chart icon".
- **The chosen form goes into a downloaded HTML file** (pull request 50; the owner chose it after 49): a standard tile shown as a pie,
  a ring, columns, a line, an area, month by month or a table is drawn so by the file's own viewer, with the page's members and
  figures; a reader's own KPI in those forms too (`board.chosen`, `asPanel`, `chosen` in `viewer.js`). Walkthrough block: "chosen
  form in a file". Limits: other forms (tree map, funnel, Pareto...) go in as bars; on People, "External staff by vendor" as a pie
  in the file leaves out "Not external", as its bars do.
- **Pull request 51, the owner chose all four offered items:**
  - **More forms in HTML files**: a tree map, a funnel, a Pareto and a waterfall are drawn as themselves by the file's viewer.
  - **Icon names in four languages**: 30 more entries and five patterns in `WORDS` and `PATS`. Walkthrough block: "icon names in languages".
  - **A transition per slide** ("This slide comes in with" in the show's options; `show.each`). Walkthrough: "The show: one slide...".
  - **A message for files too large** (`heavy`, `tooBig` in `shell.js`), in every upload window. Walkthrough: "A file too large...".

- **Pull request 53** (the owner's requests after 52):
  - Portuguese removed: English, French and Spanish only.
  - The Add window is one column: charts on top, then the options, then the chart at the bottom.
  - One control size across the app: 30px, round ends.
  - A colour per chart was tried and rejected. Multi-colour chart drawings, as office suites has, were shown as a preview and the owner
    chose them in the usual colours (pull request 60).

## What is open

Things the owner still has to do (all told to the owner already):

- Bind a KV namespace to the Cloudflare Pages project under the name `DTC_STORE` (Workers & Pages, the project, Settings,
  Bindings). Until then actions and the trail stay in each browser. It is not confirmed that the Pages project builds from the
  repository's root; if its root is `site`, the `functions` folder is not picked up and has to move.
- Fill `report.json` and add the secrets `MAIL_USER` and `MAIL_PASSWORD` for the weekly email.
- List the sign-in addresses in `roles.json` to have editors and viewers.
- Add the secret `ANTHROPIC_API_KEY` in Cloudflare (Workers & Pages, the project, Settings, Variables and Secrets) and deploy
  again, to have Claude answer at the web address (piece 9). Never in the repository, never in a chat.
- Name Madav.ai's own origin, to be listed under `"assistant": { "hosts": [...] }` in `portal.config.json`.

**Chosen by the owner after pull request 53, to build next (start here, in this order):** all four, each in the central engine,
viewer or shell, never as a capability of one page (the owner: "everything has to be built as a central engine. Never build a
standalone capability"):

1. **Read large files in parts**: a reader that takes a very large upload a block at a time (a worker), so it need not be refused
   or risk the tab; the same rules as the readers in `templates/ingest.js` (and their Python twins where they have one).
2. **The rest of the forms in files**: heat map, scatter, gauge, radar and the others drawn as themselves by `templates/viewer.js`,
   as the tree map, funnel, Pareto and waterfall now are (`CHOSEN`, `chosen`); the walkthrough compares file and page.
3. **Wider language coverage** (French and Spanish only): more of each page's sentences in `WORDS` and `PATS` in `shell.js` (fixed patterns, no model).
4. **suite-style chart icons, as a preview only**: multi-colour drawings of every chart icon, as office suites draws them (real colour in
   the drawing, not a tint per chart, which the owner rejected), shown to the owner as a preview page or screenshot **before anything
   in the app changes**. Done: the owner chose the usual colours from the preview (pull request 60).

All four and the edit of typed figures are done (see "Session of 4 December 2026, evening" below); item 4 waits for the owner's
choice of the preview (A, B or keep today's).

Other things worth offering the owner: none listed now; offer new ones as a selectable prompt.

Parked by the owner, do not raise unless asked: moving the engine from Python to TypeScript.

## Things that are easy to get wrong

- Pages are generated by scripts. No model is ever a step in producing a page or a sentence.
- The KPI capabilities are one engine (`views/lib/widgets.js`, `views/lib/kpihost.js`). A view never builds a filter row, a
  chart, a dropdown list or an arranging feature of its own.
- What only the web address and the app may do stands between `/*app<*/` and `/*>app*/` in `lib/widgets.js`.
- Before adding a function or a class to `lib/widgets.js`, search for its name. A second `named` once stopped every KPI from
  drawing; a class named `wg-own` for a window once clashed with the tile's own `wg-own`.
- The two readers of every data file (the page's in `templates/ingest.js`, the build's in `engine/ingest/`) change together.
- `site/` is written by the build. Edit `templates/`, build, commit `site/`.
- Roles are a convenience of the page, not a lock. The languages translate the interface, not the data. Say such limits plainly.

## Session of 4 December 2026, evening (pull requests 56 onwards)

The owner's four choices, built in order, each its own pull request:

1. **Read large files in parts** (pull request 56): `templates/ingest.js`, block "reading in parts"; `reading` in `shell.js`. Every
   upload hands the reader the `File`; it is read 4 MB at a time in a worker started from `#shell-ingest` (on the page where a
   worker cannot start), with a progress window and Cancel. The tables are word for word those of the file read whole: checked by
   `tools/check-parts.mjs` (unit test `tests/test_parts.py`) and by the walkthrough block "in parts". `heavy` now counts about 1 KB
   a line. A page from a file still keeps at most 200,000 rows.
2. **The rest of the forms in files** (pull request 57): every form the engine draws is drawn as itself by a page's downloaded file
   (`FORM`, `kpi` in `viewer.js`), from one rule that says which panel a KPI becomes (`PORTAL.filePanel` in `lib/widgets.js`, used by
   `lib/explore.js` and `lib/kpihost.js`). Walkthrough block "forms in a file": 22 forms on Chargeback and 6 on Run Support, compared
   with the page form for form. Limits: a KPI with a calculation, a ratio or a formula stays out of the file; no 3D look in a file;
   a pivot of several groupings shows its first grouping's rows (its sub-totals) in a file.
3. **More French and Spanish** (pull request 58): about 330 new entries in `WORDS` and 90 frames in `PATS`, and a translator that
   puts a sentence together from translated parts (`tOne`, `R` in `shell.js`; the rule is in `CLAUDE.md` under "Languages"). A sweep
   of every page and window in French went from about 640 visible English texts to about 60, most of them the Organization pages'
   own texts and names from the data, which stay as written. Walkthrough block "more languages". Limits: Organization page texts,
   screen-reader labels of chart marks and a downloaded file stay English; French and Spanish plurals are fixed by the entry, so a
   count of one reads "1 personnes" where the page writes "1 people" too.
4. **suite-style chart icons** (preview, then pull request 60). The preview (a private Claude artifact, "DTC chart icons:
   suite-style preview", slug `c05208d3-70a0-4765-a958-96762a5f7a14`; its source is not in the repository) showed all 32 chart
   icons in two sets of colours. The owner chose **B, the usual colours** (blue, orange, grey, gold), with a screenshot: "Use this
   design". Built: `shape` and `chartArt` in `lib/widgets.js` draw each form (colours through tokens `--ci1` to `--ci4`, axis,
   paper, ink, red-amber-green, bands; dark forms of the neutral ones), in a 42 by 36 chip with a 28 px drawing; the chosen one keeps
   its drawing with a green ring and a tick, a disabled one turns grey, long names end with "…". The same icons in the Add window
   (tiles 84 px high) and on a tile's chart icon and its forms; the combined chart's row of Columns, A line, An area keeps line icons.
   The kinds of a slide's components keep their line icons (they are not charts). Walkthrough: the "one window" block checks every
   tile has its drawing, the drawings use the usual blue and orange among several colours, and the chosen one has a green ring and tick.
5. **Edit typed chart figures in place** (pull request 59): "Edit the figures" on the tile of a chart drawn from figures of the
   reader's own (slide, My dashboard, the data set's page); the rule is in `CLAUDE.md` under "A chart on a slide needs no page".
   Walkthrough: the typed-figures block now changes a figure and adds a row, and checks the chart kept its id and form, shows the
   new figures at once and keeps them. Limits: a data set read from a large file (over 59 rows or 12 columns) is changed with a
   newer file, not in the grid; data sets typed before this change open rebuilt from what was kept (a column that said the same on
   every row, left out when they were read, does not come back).

