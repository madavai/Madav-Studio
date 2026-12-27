# Handoff for the data build

> Step CL1 (19 December 2026, the owner's cleanup) deleted the briefs, build documents, mocks, screenshots and published copies of finished steps that this document may name under `docs/briefs/` and `docs/history/`, and October's snapshot; each stays in git history: `git show d5fbc6c1:<path>`.

Written 13 December 2026 by the session that planned the data capability with the owner
(`session_01R7sWUKLq5TMwg2FWK84E5x`, on the account that runs the slides round). **The owner chose to run the data build from a
separate Claude account, in parallel with the slides round.** This file is all a new account's first session needs; a session's
memory does not travel between accounts.

## The coordinating session (from 20 December 2026): read this first; it wins over everything below it

**The build has started.** The owner pasted the opening message (at the end of this file) into a session of the separate account on
20 December 2026. This section is the coordinator's running record: it is brought up to date at every step boundary and whenever
something is learned, so a new coordinator can take over from it alone (the owner: "This handoff needs to be updated very frequently,
rather than keeping everything you know in memory, so that when this handoff is handed over to a new coordinator, all details are
captured"; and: "When your context hits 700k and 800k, I want you to draft a very detailed handoff").

### Who and where

- **THE FUNDAMENTAL NEED, AND IT IS HANDED ON WITH EVERY HANDOVER (the owner, 23 December 2026, about 23:33 UTC; it stands first here until the round is finished)**: "Here is my challenge. In the past, I also requested agents to build something similar, and you have seen how many of them were partially built. How to ensure agents will complete all of these points without assumptions, without confusion, and done looks good? Let's ensure when you pass it on to the next coordinator later, this is not missed out, because this is the fundamental need of this Madav Studio to become competitive with [the best office programs]." **The rule is `docs/briefs/dive/done.md`, the list `tests/points.json` (271 points: 87 there, 129 open or in work, 55 taken out on his word), the guard step DN1 (`docs/briefs/DN1.md`).** In short: "done when" is written for every point before its step is built; an unclear point is asked, never assumed; every point has a press kept for good; someone who did not build it presses each before the merge; he sees the score; the round ends at no open point, the charts and the pivot too. **And (23:44 UTC)**: "it should work like what we want it to work, not just that the UI looks like the feature, but that in the backend it fails": every press follows the result to its end (saved, reloaded, drawn by a chart, downloaded and read again, undone, a large and an untidy file). **Beside it, his second rule (23:36 UTC)**: "you're not replicating exactly 100% [...] We are building Madav Studio, just adopting the capability or functionality": what a person can do is taken over; look, layout, icons, names, words and templates are Madav's own; the reviewer of every new screen asks it (point 8 of `done.md`). Told besides: "I don't want to overcomplicate our studio"; charts in the presentation file stay drawings ("leave editable [...] charts out for now").
- **HTML FIRST (the owner, 23 December 2026, about 23:52 UTC; it holds for every step and is handed on)**: "always keep in mind that Madav Studio is an HTML-driven ecosystem, so priority is given to HTML first. My objective is to keep the user locked into Madav Studio, not to go into [an office suite], so we don't have to build an overly complicated solution focusing on [its presentation and spreadsheet programs]. Just keep in mind." Written as point 9 of `docs/briefs/dive/done.md` and, step by step, in `docs/briefs/dive/steps.md`: the way into the app is built whole, the way out to an office file is simple and right, never complicated. **The two mocks he asked for are with him since 24 December, 00:00 UTC**: filters (step 5) and a figure with its goal (step 8), links in `steps.md`. **Both approved, as they are (24 December, about 02:06 UTC: "approved for mocks")**: steps 5 and 8 are built to match them when their turn comes, after the charts and the pivot.
- **HOW THIS BUILD IS HANDED OVER (the owner, 22 December 2026; decision 5575; it wins over every older sentence of this file)**: at 60%
  of its context window the coordinator brings this file up to date and carries on; at 70% it stops at a clean point, starts the
  next coordinator itself, passes the workers on and tells the owner in one message (the skill `handoff`). It never asks the owner
  when to hand over and never gives him a prompt, except where a session cannot start the next one.
- **THE FOURTH COORDINATOR TOOK OVER, 22 December 2026, 08:05 UTC**: `session_01AxkzwZz5yHTn9shkD6jDft` ("Madav Studio data
  build coordination (4)"), on Fable, started by the third coordinator on the owner's word ("I start it now"); its branch is
  **`claude/data-coordinator-4`** (documents only; restarted from `main` after each of its pull requests merges; it pushes to
  no other branch). At 08:05 UTC it wrote to the four workers (DA3p2d, DA3d3, DA4a3, DA4j: report to this session) and to
  section 17's coordinator. `main` stood at 1c7db99 (#702); open then: #673 (DA3p2d first part), #701 (DA3d3), #703 (DA4j),
  #704 (DA4a3 first part), and #657 (another session's, documents). The third coordinator holds nothing any more. No
  check-in of the data build's own is scheduled (one of DA4j's worker on #703, its own). **The permission rule for merges
  is not written by this session on a relayed word**: it asks the owner once, here, before its first merge.
- **THE OWNER IS AWAY AND HAS DECIDED HOW OPEN POINTS GO (23 December 2026, about 04:35 UTC; it holds until he says
  otherwise)**: "I will be away from the laptop. Any open point, go ahead with your recommendation. Do not stop for my
  decisions. I will review it later." So: every open point of the data build is taken as the coordinator recommended it,
  written here with what was recommended, and listed for his review; nothing waits for him. Taken at once: **the start
  size** ("Yes", just before: `beforeAppKB` 6,530 to 6,600 KB for the table engine; TE1b writes it, DC1 follows);
  **D-30** is built as proposed (step DK1, after section 17's EN6); **D-29** is built as brainstormed (Remove
  duplicates, a look-up by headings, formulas as sentences), no mock first, in the table engine's rounds; **TE5's two
  open points** go as recommended when its brief is written. `CLAUDE.md` and `AGENTS.md` still change only on his yes
  (a row of `CLAUDE.md`'s table brought up to date is no rule change), and nothing built is removed without him.
- **THE BRIEFS THAT WAIT ON THE TWO MERGES (written 04:45 UTC, 23 December)**: `docs/briefs/TE1c.md` (the acts and the
  rules at volume; decisions 9312 to 9323; starts at TE1b's merge), `docs/briefs/TE1d.md` (per cent; 9324 to 9329; starts
  after TE1c, since both change `templates/cells.js`), `docs/briefs/DH3.md` (a source whose chart stands on a slide is in
  use: `pgFar`; 9299; starts at DC1's merge).
- **WHICH MODEL A WORKER GETS (the owner, 23 December 2026, about 17:15 UTC; it sharpens the item below)**: "Use Fable where it is necessary only, because Opus 5.6 is better than Fable in some cases, so let's use the best of both." So: `claude-opus-5-6` is the usual worker; `claude-fable-5-2` only where a step is a large, deep build that needs it (said in one line when the worker is started, with why). Running workers keep their model.
- **FABLE IS BACK (the owner, 23 December 2026, about 14:35 UTC; it wins over "WHEN FABLE'S CREDIT RUNS OUT" below)**: "Fable credits are back. Feel free to
  use Fable wherever needed on high-complexity sessions." So: a new worker of a complex step starts on `claude-fable-5-2` (TE4a, then TE4b, TE4c), the others on
  `claude-opus-5-6`; a running worker keeps its model. When its credit nears its end again, the rule below holds as it stands.
- **THE OWNER IS WRITTEN TO ONLY WHEN SOMETHING IS MERGED (the owner, 23 December 2026, about 15:15 UTC; it wins over every older sentence on reporting)**: "Why are you giving a detailed summary of every worker session before it is merged?
  Only when the work session is merged, provide me a summary of what has been accomplished and what I can check. Do not burn unnecessary tokens repeating the same details here again until the session is merged." So: one message a merge (what was completed, what to check and where, a
  picture); nothing on reviews, points sent back, sizes or what runs. Between merges only a decision that is his, and while he is away those are taken as recommended.
- **Found on `main`, to build as soon as a place is free: IN1** (`docs/briefs/IN1.md`, `claude/da-in1`, 9534 and 9535; the standard model): a column headed "From" with days such as "1 Jan 2026" is added up as 12026.
- **THE TABLE'S PANEL, AS THE OWNER CHOSE IT (23 December 2026, about 15:45 to 16:10 UTC; it wins over the item right below, which he took back)**. After asking why the panel did not follow the house's rule, the owner wrote: "I like your right panel design. Let's brainstorm a bit", then
  "I like your right panel view. Maybe I may consider this for the rest of the application too." and, with a picture of the cards Rows and columns and Cells (in red the rows Freeze, Group, Column width, Row height, a name at the left and its options at the right; in green the card Cells, its tiles under its
  name): "if you see the screenshot, some section heading is on the top, and the options are on the bottom. In one section, headers or text is on the left, and options are on the right. Let's keep it consistent. Let's go with the header on the top and all options left to right on the bottom, so we can have
  bigger tiles with both icon and text, easy to read. If that is the approach, let's keep that consistent across. I like that with big tiles, colorful, with a clear icon and clear explanation. Let's do that. Just keep the icon and the short text of the icon, and the header stays on the top. All the options
  stay at the bottom of the title, left to right." On working with formulas: "The right panel section is too congested. Maybe we want to give the user zoom-out for that tile, and it comes in the center of the screen. The user can work in a bigger view and then close it." "Some tiles are too big in your right
  panel. Sometimes some tiles deserve to be, and some can be small, so we need to work on it." On the mock's bigger view (a picture of its Number window, a green box on an empty place at the right of a row): "I'm very particular about spacing and alignment. Whenever you have a window, center the window. Make
  sure the spacing is even on the right panel. It's so well aligned. It looks perfect and great."
  **The mock he tried**: https://claude.ai/artifact/TnxZxd8HRirLpgqgFKw63U (in the repository: `docs/briefs/mocks/panel-options.html`). **Chosen in prompts**: the tile is the icon over the word (four in a row); a colour a card, on the icons alone; the bigger view is BOTH, the reader's choice ("on the phone,
  the center window is good. On the laptop, the tray under the sheet, when working with formulas, is good. Somewhere on the tile, give the user both if it is not too complex": one button in the bigger view's head moves it, kept per device; a phone always the window); how far: "Tables now, the rest next".
  And all four ideas: "Try it by pointing", "It opens what you need", "Used lately", "Find a setting". Taken as recommended, for his review: cards (not one card at a time); the quick bar at the cells, which can be switched off.
  **This replaces, for a table's panel, PN1** (observation 217: a name at the left, its control at the right, icons with the name on hover). The other panels (text, shapes, charts: section 17's) keep PN1 until the owner has seen this one and says "the rest"; section 17's coordinator is told.
  **The cut**: **PV1** the form of every card (`docs/briefs/PV1.md`, 9536 to 9551; TE3b's worker, right after TE3b; TE4a merges after it); **PV2** the panel opens the card that fits and says why, Used lately, Find a setting (9552 to 9559); **PV3** trying by pointing: a number form, a colour, a style shown on the
  cells before the click, nothing kept, not by touch (9560 to 9565; after TE2d); **PV4** a card opened big, as a centred window that steps aside while cells are picked or as a tray under the sheet, on one grid where every row ends at the edge; the Formula card first (9566 to 9573; after TE2d and FS2b);
  **PV5** the quick bar at the cells (9574 to 9579). **The briefs of PV2 to PV5 are written** (`docs/briefs/PV2.md` to `PV5.md`); each starts when TE2d (#891) is in. **The coordinator runs on the stronger model since about 16:10 UTC** (the owner set it himself with the app's own command). **For every window from now on (his standing word)**: centred; gaps equal; rows that end at the edge; measured by a check, as observation 298 measures an icon. **And tile sizes (about 16:40 UTC)**: "Also, in those pop-up screens or on the right panel, try to keep tile sizes consistent wherever possible so that it looks more organized." In PV1 every tile of the panel is one size (80 by 72, measured); PV4's brief says the same of every window and tray. **PV1 draws (#910, seen here in light and dark)**; sent back: icons on one line where a word takes two lines, a sample's inner margin, shorter words.
- **ONE COLOUR, NOT A COLOUR A CARD (the owner, 23 December 2026, about 17:05 UTC; it wins over his choice of the same afternoon)**: "Color a card. I would like to go back to one color. Too many colors are becoming very flashy. One color is based on the [brand] color, which is blended well." PV1's worker and section 17's coordinator are told: every card's icons wear
  the app's one brand colour; no value is added to the house theme, no `hue` of a section. `docs/briefs/PV1.md` and the mock say it.
- **CAPTURED FOR THE BACKLOG: A BROUGHT FILE WITH FORMULAS AND WITH SEVERAL SHEETS (the owner, 23 December 2026, about 17:10 to 17:20 UTC)**: "When a data source is created with bring your own files, and if the file has formulas, our engine should be able to handle that very well. In bring your own files, it can be a single-sheet file, a multi-sheet file, or
  a file with formulas. Let's make sure we cater to that very well." And: "I'm still not clear on how we are going to have multi-sheet. Will each sheet be a data source, or can one data source have multiple sheets? How does the industry best practice handle it? What is your recommendation? I don't want to overcomplicate. I want to keep things simple,
  or within the data source, we have different tabs, which are nothing but multiple data sources inside a data source." **Chosen in prompts**: "One data source with tabs" (one tile in the list; inside, a tab a sheet, each a full table with its own columns, checks and look; a newer file refreshes all its tabs; a chart says which tab it draws from) and
  formulas "Keep them live" (a formula stays a formula and is worked out here, between tabs too; a function the app does not know keeps the file's last result, marked "from the file"). **The step: MS1, not briefed yet** (its brief first reads what stands: the file reader takes the table with the most cells of a workbook, `anyRead` of `templates/ingest.js`;
  a file's data source keeps values, a sheet made or edited by hand keeps formulas; a slide's table brought in whole keeps them, N15f; a formula reads another source by its headings, FS2; FN1 makes a file's later functions known). To settle in the brief, each as recommended unless he says otherwise: which sheets are offered at bring-in (those that hold a
  table, each with a tick; an empty one or one of charts alone left out and said); a formula that reads another sheet by cells becomes one that reads that tab; a very large file with a formula a row. It takes the place of "several sheets in one data source" of round 3 and of question 10 of his first page. **And, a minute later**: "In that case, remember to handle if there are formulas between two different sheets. We need to handle all of these situations, error handling, and use cases very, very well, with consistency and zero errors." So MS1's brief names every case and its check before any code, each with what the reader is told in kind
  words (D-4): a formula that reads another tab by a cell, a range, a whole column or a name; a tab it reads renamed, taken out at bring-in, gone in a newer file, or moved; a loop between tabs; a function the app does not know; a result the file kept that the app works out otherwise (said, never silently changed); an error kept in the file (#REF!, #N/A, #DIV/0!);
  dates and per cents as the file writes them; merged headings, hidden sheets and rows, a title over the table, a total row; a sheet of charts or of nothing; two sheets of one name but for capitals; a file of one sheet and of fifty; a newer file with a tab more or fewer; the same in a downloaded file brought in again. A table of cases a check reads, both ways (in and out),
  is part of the step. **The decisions' block 9400 to 9599 ends at 9591 with
  LK1: MS1 and what follows need the next block, held in `docs/adr/index.md` first.**
- **THE QUICK BAR, AND THE LOOK OF A SOURCE THAT CANNOT BE EDITED (the owner, 23 December 2026, about 16:45 UTC)**: "Quick bar is good. I would say a very small floating icon where you can minimize it into a small icon or bring that quick bar back. Try to give quick bar options that are most regularly used, like it is used in [a spreadsheet
  program]. Try to see what [it] uses. Try to give those capabilities in that quick bar so it's friendly for the user." So PV5 is his now (`docs/briefs/PV5.md`, rewritten: words smaller and larger, Bold, Italic, Fill colour, Colour of the words, Borders, Centre, Merge and centre, Money, Per cent, Thousands apart, decimals fewer and more, Copy the
  look, Sum; its last button makes it one small floating icon and back). Looked up: that program's small bar holds the font and its size, bold, italic, the two colours, borders, the accounting form, merge and centre and the format painter; per cent, thousands and the decimal buttons were not confirmed by the search and are added from use.
  And: "Also, for the data sources that cannot be edited, I want some of the changes, like changing the color, changing the font type, and changing the table format type. Those capabilities I need for those data sources also. I will let you think through how to make it happen." **Chosen in prompts**: reached by "The same Edit button" (typing,
  formulas, sorting and deleting greyed with the reason; the look works); a look goes on "Whole columns and the table" (a newer file keeps it; a single value is marked by a rule of Colour by value). **Then, about 17:00 UTC, on the quick bar**: "Can you make the quick bar customizable, where the user can decide what they want to have in the quick bar, unless it is not too complex to do and does not impact the efficiency? Not all users may want to have the same quick bar options. Also, when an option has more than one (for example, left, right, [centre]), in the quick bar, show the dropdown so that, on the icon on the right side, there is a small dropdown, and then it shows multiple options. What do you think?" Answered yes to both (neither is complex nor slows anything: the bar is a list of acts by name), written into `docs/briefs/PV5.md` and shown in the mock (version 1798044337-f8ff on): a choice of several is one button with a small arrow; a gear chooses what the bar holds, kept on this device, "Back to the usual". **Then, about 17:10 UTC**: the bar floats and is dragged anywhere, its small icon too; the button that makes it small is a cross; the small icon is "an interesting icon, not just a symbol"; its list offers "whatever the right panel offers" (all in `docs/briefs/PV5.md` in his words, and in the mock, version 1798044753-f705). **The step: LK1** (`docs/briefs/LK1.md`, `claude/da-lk1`, 9580 to 9591; starts when TE2d is in). Both are in the mock
  (`docs/briefs/mocks/panel-options.html`, version 1798044019-79ef of https://claude.ai/artifact/TnxZxd8HRirLpgqgFKw63U).
- **THE STATE AT 22:56 UTC on 23 December. It wins over the ones below on what runs.** **XH1's first part (#965, 4a66bb9c) and FV1 (#969, 835a6216; worker archived; decisions 9632 to 9647) are merged.** Reviewed: diffs read, fresh builds, blocks XH1 57, FV1 9, PV2 16, FC1 13, by hand; their workers' whole suites 725 and 727. **The one link: 1798066410-8213 from 835a6216.** **Running (seven)**: TE4a (#903: takes FV1, merges next), QB2 (#974), MS1a (#985: read whole and tried by hand; sent back: the main button of both windows cut at the right, a sheet's facts squeezed, one broken sentence), XH1's second part, PT1, OE1, **SV1 (`session_01Axkzwa2GCQgxXHEq8NEFZ6`, `claude/da-sv1`)**. **Due: the whole unit suite on `main`** (after TE4a). Section 17 asks for `main` held about 40 minutes when CL8 (#925) is ready.
- **THE OWNER'S WORKBOOK (24 December 2026, about 03:23 UTC)**: "Data source [...] was created using the attached [spreadsheet program] sheet, and the sheets created in the data source do not match. I think the VLOOKUP in the table [...] is not getting translated exactly the same in the data source. Looks like we need to do detailed testing on all scenarios." Compared cell by cell by the coordinator (the file stays in the container, `owner/` of the scratchpad; never in the repository): what differs, why, and who mends it stand in `docs/briefs/WB1.md`, the points D4, D86 and D88 to D93. There is no VLOOKUP in it; it holds four pivot tables, 83,316 formulas over the row's own cells and 5,841 SUMIF over whole columns. **Asked of him**: a summary sheet as it looks (recommended).
- **TASK, OPEN (the owner, 24 December 2026, about 03:33 UTC; asked four times, so it is not forgotten)**: "When you reach a good stopping point, shorten docs/handoff-data.md to under 150 lines, move the rest to docs/history/, and lose nothing. Write this down as a task now, and tell me when it's do[ne]". How, in his words: "keep only what is in force, under 150 lines, with "THE FUNDAMENTAL NEED" and "HTML FIRST" at the top. Move everything else word for word into docs/history/, lose nothing, and bring the after-compact steps in line with the shorter file. Don't stop the workers for this. Tell me the line count when it is merged." The coordinator does it right after the findings of the owner's workbook are with the workers.
- **THE WORKING RULES ARE `AGENTS.md` (the owner, 24 December 2026, about 03:28 UTC; it takes back his word of 03:22 on `WR.md`)**: "I mixed up two files. The rules are AGENTS.md, and you did read them. [...] WR.md is a finished work order and partly out of date." So the after-compact steps name `AGENTS.md` alone, as before. He asked first "Are you and worker sessions following WR1 principles?"; checked against `AGENTS.md`: no worker merged, published, spoke to him or touched a handoff file. **Changed from then on**: one message a merge and between them only his decisions and wrong figures on his link; every step has a brief file, however short; a fresh reviewer presses before the merge, not after; a step that does not need what a session knows gets a new worker.
- **03:20 UTC on 24 December.** **The owner tests a workbook of several tabs on the link now** ("I'm now testing a complex [spreadsheet program] sheet with multiple tabs. Let's see how it will work, and I will share my observations."): each observation is captured in his words here, told as new or known, and given to the worker of its part. Told him what is not there yet: formulas, days, per cents and money, the columns' order, looks, rules. **#1031 is ready (41afc18c; 756 tests, 20 blocks) and merges after CL8 and #1040**; the fresh reviewer's findings on it (a word with a digit in a column of figures counted as the digit after Save; the total row counted in the foot of a chosen column; one Undo after Go on takes back everything; the total row's look when sorted; the Values download without it; days in MAX and in files) are with its worker as a follow-up before IN2 part A; D19, D20, D46, D69 stay "work" until then. **To add as D87 once WC1 has brought D86**: one source open in two windows, the later Save writes over the earlier one without a word (step 2).
- **THE STATE AT 03:15 UTC on 24 December (it wins over the ones below where they differ).** **The second look at every chart is done**: what the list missed is written into C1 to C45 (`docs/briefs/charts-list.md`, its last section; the whole list is 339 points now, 197 of them to build, 3 done; C23 and C24 are open again). **One wrong figure is on the owner's link**: a sunburst of more than eight members adds up eight alone (C42). AC1's worker mends C42, C44, C45 and C22's colours first, as a small pull request, then CP1a; the boxes' kind of row is PT1b's, one for both. **A fault found through a shaky check**: a pause of a second while typing in a cell makes two steps of Undo (one entry must be one step); XH1's worker, at the start of WC1, with the row Enter adds. XH2 has section 17's yes for two places of `editor/tabletools.js`, after their FX27. From XH1's worker, for DA4d: a formula typed over a file's cells is lost when a newer file is used.
- **THE STATE AT 02:55 UTC on 24 December (it wins over the ones below).** `main` is 68aa9e72 and is held for section 17's CL8 with FX26 until its "merged" (about 03:20): nothing of ours goes in, documents neither. **The one link: 1798080509-a3c6 (68aa9e72, PT1a in it).** After CL8, in this order: **#1040** (check-names; read and run here; one line to put back in `tests/test_grid.py`), **#1031** (SV1's second part; its whole diff read; its worker still looks at one end of D4), **#1008** (OE1's look; its worker takes `main` in only on the coordinator's word), **#1034** (XH1's small one), then PT1b, MS1b, IN2. **Two fresh reviewers run in the coordinator's container**: every chart form by hand (its findings join C1 to C39), and D18, D19, D20, D23, D27, D46, D69 on the heads of #1031 and #1034, before they merge. "What good looks like" stands for D19 and D20 too. **FN3 has its brief** (in `docs/briefs/FN2.md`; "no brief" below was wrong): it starts at the first free place. Seven workers run: SV1b then IN2, MS1b, XH1 then WC1 and XH2, OE1, PT1b, AC1's worker on CP1a, FV2's worker on RC1.
- **THE STATE AT 02:50 UTC on 24 December (it wins over the ones below).** **PT1a is merged (#1009; decisions 9696 to 9712): the pivot's rules, its drawing, a pivot kept before opens as it was.** Reviewed: diff, build, blocks PT1a 29, AC1 34, the older pivot's 17. The whole suite on 55cd3d64: 749, none failed. **The owner wants another full round of review once every point is built** (his words and what the round holds: `docs/briefs/dive/done.md`, point 7). A second look at all 34 chart forms, by hand, by a fresh reviewer, runs now; its findings join C1 to C39 before CP1b. "What good looks like" stands for every C and V point. `main` is held for section 17's CL8 with FX26. Then: #1040 (check-names), SV1's second part (#1031 with D46's four faults mended), OE1 (#1008), XH1's small one (#1034). **CP1**: AC1's worker said it back (cut: CP1a C1; CP1b C2, C3, C4, C7, C32, C33, C35; CP1c in two; CP1d); C28 goes to C37 in CP2, the second pie out of C16 (it is C39).
- **THE STATE AT 02:35 UTC on 24 December (it wins over the ones below).** `main` is 7c6d2f27. **Merged since 02:10**: section 17's SF2 with FX28 (#1015), the follow-up of FV2 (#1037: a formula column's figures written as those beside it at once, D70, a phone's tools on one line; decision 9793) and **AC1 (#1011; decisions 9776 to 9783: one window to add a chart)**. **The one link: 1798079405-348a.** AC1 reviewed: diff, build, blocks AC1 34, EN7 86, its pictures beside the mock; its worker's suite 749. **`main` is held for section 17's CL8 with FX26 (about 02:55).** Then PT1a (its worker was interrupted at 02:32: it worked on PT1b in one long turn and read nothing; **a worker reads messages only between turns: send with priority "next", or "now" where it holds others up**), SV1's second part (#1031 with D46's three faults), OE1 (#1008), XH1's small one (#1034), check-names (AC1's worker). **RC1** goes to FV2's worker (section 17 said yes to its three lines: a second level in `templates/menu.js`, `nfCode` says which part, one place in `editor/tables.js`; it builds after CL8 and #1034). **CP1** goes to AC1's worker once PT1a is in: "what good looks like" for C1 to C39 is the coordinator's to write first. FN3 has no brief yet.
- **THE STATE AT 02:10 UTC on 24 December (it wins over the one below where they differ).** The fresh reviewer pressed D12, D29, D46: D12 and D29 right to their end (D29 `done`; D12 waits for its press, MS1b's worker); **D46 not: with Total on, a row typed after + Row goes into the total row and is lost at Save**, a new column's total goes blank at Save, a newer file takes the total row away; all to SV1's worker for #1031. **The start size is near its ceiling**: 6,363 of 6,430 KB with section 17's #1015; PT1a brings 23. So after PT1a comes section 17's CL8 with FX26 (about 02:50, frees about 500 KB), before OE1, SV1b and AC1.
- **THE STATE AT 01:52 UTC on 24 December (it wins over the ones below).** `main` is d49b64b0. **Merged since 01:20**: section 17's NW1 (#978) and **MS1a (#985; decisions 9616 to 9631: one data source with several tabs)**; the whole suite on 36c1f464: 745, none failed. **The one link: 1798076775-7046 from d49b64b0**, with the new example (mark `2f3c5cf7826d1646`; when the mark changes the example goes up unpacked with its `.v`, the skill `publish`, step 3). MS1a reviewed: whole diff, build, blocks MS1a 40, SV1 23, NE1 16, DA3a 20, by hand (a workbook of four sheets); its worker's suite 749. Its fresh reviewer runs now (D12, D29, D46).
  **Order now**: section 17's SF2 with FX28 (#1015, minutes), PT1a (#1009), OE1 (#1008, 149d15ae, waits for PT1a), SV1's second part (#1031), AC1 (#1011), XH1's small one (#1034: D18, D23, D27 mended), FV2's small one, section 17's CL8 with FX26.
  **Steps given out**: XH1's worker WC1 (a whole column in a formula, `=SUM(C:C)`, an error today; 9800 to 9803), then XH2; SV1's worker IN2 (`docs/briefs/IN2.md`: the day number in the row; per cents as a typed sheet's column has them; 15 Feb 2026 for everyone); MS1a's worker **MS1b** (`docs/briefs/MS1b.md`, 9804 to 9811); AC1's worker then `tools/check-names.mjs` (a name on PORTAL given twice). OE1 goes in three pull requests: the look; the rename and a slide's linked table; a formula column (`calc`). The next free decision is 9812.
- **THE STATE AT 01:20 UTC on 24 December (it wins over the ones below).** `main` is 36c1f464. **Merged since 00:42: SV1's first part (#1010; decisions 9760 to 9766: Save never changes what a person's data says) and DN1 (#1029; 9788 to 9791: `tests/points.json`, `tools/points.js`, the guard).** **The one link: 1798074734-1f52 from 36c1f464.** Whole suite on `main` runs here now.
  **A FAULT OF OURS REACHED THE LINK for about 45 minutes**: since XH1's second part a column's filter opened no list on a source from a file (a name of `PORTAL.grid` given twice). It passed because the block that catches it was red already for something else. Mended with #1029, a guard with it. **From now on: no block red on `main` is passed by; it is mended or its one check named, and the blocks of every page a step's files draw are run, not the step's own alone.**
  **THE FRESH REVIEWER WORKS (done.md, point 5)**: XH1's five points pressed by an agent from their "good" alone: D21 and D67 right to their end; D18, D23, D27 not (keys stay on a card's heading, Copy from the menu holds the arrows, Paste only opens in the window's corner, an empty clipboard wiped a cell, "Row above" for three, two dividers together). They went back to XH1's worker as a small pull request before XH2; then the reviewer presses D18, D23, D27, D29, D46. A point is `done` only after that.
  **Order now**: `main` is held for section 17's NW1 (#978) until about 01:40; then MS1a (#985, 3c024afa, SV1 in, 740 tests), PT1a (#1009, takes main), SV1's second part (#1031, 8ca9dd42, 738 tests; takes MS1a's tabs), AC1 (#1011, takes NW1), OE1 (#1008 on SV1), FV2's small one, XH1's small one. Then SV1's worker: **IN2 (`docs/briefs/IN2.md`, written)**.
- **THE STATE AT 00:42 UTC on 24 December (it wins over the ones below).** `main` is 527eb87a: section 17's one head (#982: HO1, FX23, FX24, FX25, FX28's first point) and **FV2 (#1024; decisions 9772 to 9775; the four formula wishes)**, both on **the one link: 1798072722-94dd**. FV2 reviewed: diff, build, blocks FV2 5, FV1 9, PV2 16, AF-E1 10, by hand (the row leads to the panel for formulas, the sign in the heading stays after Save). **Order of the merges now**: PT1a (#1009, 1def4a7: read, its blocks pass here; takes this main), SV1 (#1010, 0a02c88b with XH1 in: its whole suite runs; read whole), MS1a (#985, e3546fb6: read, 738 tests, pressed; merges SV1's branch in and presses its rules on a second tab), then section 17's NW1 (#978, about 01:15 UTC), then AC1 (#1011, built, waits for NW1), OE1 (#1008, only after its push on SV1), section 17's CL8 with FX26. **FV2's worker goes on with a small one**: a formula column's figures written as those beside it from the first moment, its sum at the foot, a phone's tools on one line. **Checks red on `main` have an owner now: AC1's worker, branch `claude/da-red`** (BX4 the phone's Redo, "One panel layout for the whole app", "The studio frame deleted", DA3a's height, PV1's undeclared `at`). **Decided**: the heads of fifty tabs are read at the opening as they are (about 40 ms), no second way of keeping them. **Due: the whole unit suite on `main`** after PT1a and SV1.
- **THE STATE AT 00:12 UTC on 24 December (it wins over the ones below).** **XH1's second part is merged (#996, ecf893a2; decisions 9651 to 9655)**: 124 habits, each pressed by real keys and mouse. Reviewed: whole diff, build, blocks XH1 124, TE2a 20, QB2 8, the unit suite 725 here and the budgets 9 of 9 by its worker, by hand (dragged in between with Shift, a word offered, Paste only). **The one link: 1798070988-70bc from ecf893a2.** It closes D18, D21, D23, D27, D67 for the reviewer's press (DN1 presses them; `done` only then). **DN1 has started** on XH1's worker, its four questions answered: each point once with every suite; the 124 habits join the suite; pictures made by the run and never committed; `good` is the one field for "done when", with `ends`. **`main` is held for section 17's one head (HO1, FX23, FX24, FX25) until about 00:45 UTC.** Then, in this order: SV1 (#1010: read whole, good; takes XH1's branch in and runs its whole suite), MS1a (#985), FV2 (#1024, draft, built), OE1 (#1008: changed to SV1's total row; never merged before that push), PT1a (#1009), AC1 (#1011). OE1's second part also mends a slide's own table linked to a source, which seems never to fill again (read in the code, to be pressed first). **The owner has the two mocks (filters, a figure with its goal) and has not answered yet.** "What good looks like" stands for step 1 and for the points of the running steps.
- **THE STATE AT 23:50 UTC on 23 December (it wins over the one below where they differ).** SF1 is merged (section 17's #1002, 212a6674; the privacy fault pressed again here: none of the strings in the file) and on **the one link: 1798069646-7fc6**. **What a step keeps anew goes into a downloaded file only when it is named in `templates/filecut.js`, with its cut.** **Order of the merges now**: SV1's first part (#1010), MS1a (#985), XH1's second part (#996), OE1's first part (#1008: read, its blocks pass here; it takes SV1's rule of the total row in place of its own), PT1a (#1009: rules read, pictures seen; three answers given: an empty cell is no 0, an old pivot with Top keeps its combinations, a rule file `chart-panel.md`). AC1 is open as a draft (#1011). Section 17 has its slot at about 00:25 UTC (HO1, FX24, FX25 as one head). **DN1** goes to XH1's worker right after its second part.
- **THE STATE AT 23:30 UTC on 23 December (60% of this coordinator's window; it wins over every state below).** `main` is at 9f633548 (QB2); its whole unit suite ran on 38714908: 732 tests, one red, a product name in a brief of the coordinator's own, mended. **The one link: 1798068248-8a8c from 9f633548**; the example's mark `bc8c41b6208d258c`. **Merged since 22:30**: FX22, XH1's first part, FV1, TE4a, QB2.
  **Seven workers run**: XH1's second part (`session_01AxkzwaVUKMdhfR53dQhGXc`, #996, 124 habits, its whole suite runs, then takes QB2 in: merge next), MS1a (`session_01AxkzwX8ZdPv8D8xNBEbXey`, #985: mends its two windows, a pivot sheet listed, the guard on Take out, fifty tabs at the start; the diff is read whole), FV2 (QB2's worker `session_01Axkzwac9etnEugUCa7KeZ9`, from `claude/da-pv5`, 9772 to 9775; the panel never opens by itself; slides and dashboards go to TE4b), SV1 (`session_01Axkzwa2GCQgxXHEq8NEFZ6`, `claude/da-sv1`: faults 1 to 5 and 7 mended, its first pull request comes; then IN2 the moment MS1a is in; then its second), AC1 (`session_01AxkzwZPg2x4f3kxfHRZk1U`, `claude/da-ac1`, 9776 to 9783; waits for NW1's row of ways), PT1 (`session_01AxkzwZj4MGESwpXZQZjDMx`, on Fable, `claude/da-pt1`), OE1 (`session_01AxkzwZvLFibKcZPBZ8VvaZ`, `claude/da-oe1`).
  **As places come free, in this order**: IN2 (SV1's worker), FN3, FN2 (Fable), RC1, CP1 (after PT1a), PV4, PV3, XH2 (XH1's worker), TE4b (Fable), OE2 and MS1b (to brief), TE4c, TE5, DA4d, the chart types CP2 (stock, filled map, second pie, surface) and CP3 (Gantt, Sankey, map of points, then dumbbell, slope, lollipop, calendar), then the ten steps of `docs/briefs/dive/steps.md` that are ours (1, 2, 5, 8, 10, the source's rows of 6 and 7; a mock of the filters and of a figure with a goal first), then DA6 to DA10. Section 17 has 3, 4, 9 and its halves of 6 and 7, and makes the mocks of the slide layouts and the presenter view; the brief of step 2 (one keeping of drafts and versions) goes to its coordinator before it is built.
  **Section 17** (`session_01AxkzwaSWToqY4FMRFR3wYD`): **SF1 (#1002, the privacy fault) goes first of all the moment it writes "ready": hold `main`**; CL8 (#925) then asks for about 40 minutes; both sides write "merging now" and "merged"; this side updates the link for both. Granted to FX26 (#1000): six edits in `widgets/optrows.js`, one line in `views/data.js`, `pgFirst` in `shell/documents.js`.
  **THE 55 POINTS LEFT FOR LATER ARE DROPPED (the owner, about 23:27 UTC)**: "I think those [55] can be left. I don't see anything critical that is required for the user. I don't want to overcomplicate our studio. What is your recommendation?" Answered: agreed, all 55 stay out; the one to think of again, only if people ask, is charts that stay charts in the presentation file. The ten steps go ahead. **His measure for every step from now on: nothing that overcomplicates the Studio.**
  **How a merge runs here** (scripts in the scratchpad, written down in `docs/briefs/data-coordinator-scripts.md`): fetch, read the diff, a fresh build with the quick checks, the blocks of the parts touched, by hand with pictures, merge with the exact commit, build the link's page in a worktree and try it six ways, update the link with `base_version`, one message to the owner with a picture and what to check, "merged" to section 17, the next worker told.
- (The times written this evening from 23:30 to 23:47 UTC run up to twelve minutes ahead of the clock. Section 17's coordinator agreed to every line of the table below at 23:35.)
- **ONE TEAM WITH SECTION 17, ONE ENGINE (the owner, about 23:47 UTC)**: "Make sure your work and Coordinator 17's worker sessions are not clashing. You guys are not duplicating. Working as one team, one engine. No duplication of the same work." The table of who builds which shared piece and how a clash is avoided: `docs/briefs/dive/steps.md`, "One team, one engine". Compared on that evening: every open branch of both, file by file; five points stood twice and are section 17's now.
- **THE OWNER RELEASED THE TEN STEPS OF THE DEEP DIVE, 23 December 2026, about 23:22 UTC: "Build the ten steps".** What they are, his words, what was told and the two choices taken as recommended: `docs/briefs/dive/steps.md`; the page he read: https://claude.ai/artifact/S1KES6nF2KfTkiyDjmLoSS (slug `ca7fb3be-4364-4a3e-bbfe-b2c0fe353433`). After the charts and the pivot; a mock first for four screens only (slide layouts, filters, a figure with a goal, the presenter view). **Proposed to section 17**: it takes 3, 4, 9 and its halves of 6 and 7; the data build takes 1, 2, 5, 8, 10 and the rest. **IN2 comes before them** (a workbook's real dates under any heading are added up as figures today: a fault; SV1's worker, right after MS1a; 9784 to 9787; what it holds is in the message of 23:16 to that worker: formats read once in all three readers, days and noughts alone, the form kept beside the column).
- **THE STATE AT 23:15 UTC on 23 December. It wins over the ones below on what runs.** **TE4a is merged (#903, e8988756; decisions as its brief)**: a table on a slide and on a dashboard has the data source's panel. Reviewed: diff, build, blocks TE4a, TE3, XH1, FV1, by hand; its worker's whole suite 727. **The one link: 1798067353-b84a from e8988756.** **Next**: section 17's SF1 (the privacy fault; `main` is held for it the moment it is ready), QB2 (#974, f61b1356: ready, takes TE4a), MS1a (#985, 0ec9a54: ready but for its two windows' cut buttons). **AC1 starts on TE4a's place (`docs/briefs/AC1.md`, section 17's observation 493, released by the owner "Start building"; ours by agreement).** Running besides: XH1's second part, PT1, OE1, SV1.
- **CAPTURED AND GIVEN OUT, 23 December 2026, about 23:01 to 23:05 UTC: FOUR WISHES ON FORMULAS** (two pictures; in his words in `docs/briefs/FV2.md`): the panel's card Formula leads to the panel for formulas, the same as the sign on top; the sign on top filled with the brand colour; a column made with a formula wears the sign as a small filled tile in its heading; a download holds the headings' text alone. QB2's worker builds it right after QB2 (`claude/da-fv2`, 9772 to 9775).
- **SECTION 17'S ANSWERS ON THE DEEP DIVE**: faults in work there: SF1 (privacy, then the empty live charts of a downloaded page), FX26 (the reader's words translated, Save what shows, stickers, leftovers), FX27 (code over the logo, long titles, Ctrl+A, Ctrl+Z, paste says so, and the rest), HO1 (the empty home), FX23, FX24. New and to be proposed to the owner: everything marked "none found", first a dashboard of several tabs shown and written tab by tab.
- **THE DEEP DIVE'S THIRD LIST IS IN (presentations, 100 rows: 36 there, 16 partly, 20 half built, 28 missing), 23:02 UTC**: `docs/briefs/dive/presentations.md`. **A privacy fault, pressed again here and true**: a downloaded HTML page of one presentation holds the words and notes of every other presentation of the browser (`portalHtml` in `templates/shell/views.js`); sent to section 17 at once, to be mended before anything else. Section 17 answered on the dashboards' list: a step FX26 of its own runs (faults: the reader's words never translated, Save what shows, stickers, leftovers), HO1 has the empty home, FX23 the tiles; new and to be proposed: a dashboard of several tabs presented and written tab by tab (77, 81), rows 3, 9, 11, 16, 18, 24, 34 to 36, 46.
- **THE DEEP DIVE'S SECOND LIST IS IN (dashboards, 86 rows: 36 there, 19 partly, 8 half built, 23 missing), 22:58 UTC.** Both lists stand in the repository: `docs/briefs/dive/data-sources.md`, `docs/briefs/dive/dashboards.md`; the third (presentations) follows. Pressed again here: a page filter leaves the tiles that have a filter of their own as they are and nothing says so (his own rule OF1: to be asked); presenting a dashboard of four tabs shows the open one alone, "Reading the figures" stays about eight seconds. Section 17 has the dashboards' list, since the home, the show and the tiles are its own.
- **THE DEEP DIVE'S FIRST LIST IS IN (data sources, 85 rows: 15 there, 18 partly, 18 half built, 34 missing), 22:50 UTC.** It waits for the other two; then he gets one list. **It met faults that change or lose a person's data; six pressed again here, each as told** (a new column with no heading: five rows became three at Save; the total row counted as data; 31.12.2025 read as a figure; leading noughts lost; a pasted picture empties the cell; a day plus seven shows 46107). A fault is mended without waiting for his word on the list (his: "zero errors"; told to him in the merge report): **step SV1 (`docs/briefs/SV1.md`, `claude/da-sv1`, decisions 9760 to 9771) takes the first free place, before every step that only adds.** Two faults of the keys go to XH1's second part (after every act the keys go back to the sheet, so Ctrl+Z works; as many rows are put in as are chosen).
- **THE STATE AT 22:40 UTC on 23 December (after a compaction, checked; it wins over the ones below on what runs).** FX22 of section 17 is merged (#962, 3f921cfe: a tile's Width back; "is it presented?" is asked of `PORTAL.presenting()` alone). **The one link: 1798065325-4d3f from 3f921cfe**, told to section 17. **Seven workers run**: XH1 (#965, 28513b79, FX22 in: quick checks, its block 60 and TE2d's pass here; its whole suite runs, then it merges), TE4a (#903, d60d8d5: quick checks pass here; takes FX22 when its whole run ends), FV1 (#969), QB2 (#974), **MS1a (#985, draft: built, its whole suite runs)**, PT1, OE1. The three reviewers of the deep dive run. **OE1's design is agreed**: pull request A the look on a source that cannot be edited, B Rename and a formula column; the heading's rules in `model.js` only after PT1a. **The next free decision is 9792** (to 9799 held; DN1 has 9788 to 9791, IN2 has 9784 to 9787, SV1 has 9760 to 9771, FV2 to 9775, AC1 to 9783).
- **CAPTURED BY SECTION 17, NOT RELEASED (its observation 493)**: adding a chart becomes one window with two ways on top, "Add an existing chart" and "Create a chart" (its mock: https://claude.ai/artifact/RBwZSwPNq11V2L6mSh6BJi). So CP1 and PT1 build nothing on the window A new chart itself beyond the panel's cards in its slot; who builds 493 is settled when he releases it (proposed: the data build, right after CP1a).
- **NOTHING RUNS ON GITHUB'S MACHINES BY ITSELF ANY MORE (the owner, 23 December 2026, about 22:28 to 22:33 UTC)**: "Make sure when you say 'running on their own machine,' they are not using github credits." Looked up: no worker's build or test runs there (`checks.yml` is started by hand and nobody did in December); two scheduled jobs did, the nightly refresh (6 to 10 minutes each) and the Monday email. "**Yes, switch off the two scheduled GitHub jobs**": their `schedule` is out, both can still be started by hand. A worker never starts a workflow on GitHub.
- **THE STATE AT 22:30 UTC on 23 December. It wins over the ones below on what runs.** **PV2 is merged (#960, 242cdc50; worker archived; decisions 9552 to 9559)**: the panel opens the card that fits what is chosen and says why, "Used lately", "Find a setting". For his information: a cell that holds a formula keeps Formula open if it stood open. Reviewed: diff read twice, blocks, the whole suite, by hand. **The one link: 1798064774-6716 from 242cdc50.** **OE1 started** (`session_01AxkzwZvLFibKcZPBZ8VvaZ`, `claude/da-oe1`, the standard model). **HOW THE QUEUE RUNS FROM NOW ON, to save time**: each worker runs the whole unit suite with the budgets on its own machine on the very head that merges and sends the counts; the coordinator reads the diff, builds fresh, runs the quick checks and the blocks, tries it by hand, merges, and runs the whole suite on `main` after every two or three merges; steps that meet in `site/` alone only build again. **Ready, in this order**: XH1's first part (#965), FV1 (#969: the panel for formulas; its diff is read; it builds on XH1's branch), TE4a (#903), QB2 (#974: with the bar in the middle and its filled tile), FX22 (section 17's) whenever it is ready. **Running**: MS1a, PT1, OE1, and the three reviewers of the deep dive. **Next**: FN3, FN2, RC1, CP1 (after PT1a), PV4 (after FV1), PV3, XH2, TE4b (after TE4a), OE2.
- **CAPTURED AND GIVEN OUT, 23 December 2026, about 22:22 UTC: THE QUICK BAR OPENS IN THE MIDDLE** (a picture of a sheet in Edit: red boxes on the open bar, which stands in the title's row in the middle of the page, and on its tile, pale while the bar is open): "When the user clicks on the edit, make sure you show the floating toolbar in the center of the screen, and the icon tile of the floating toolbar is filled with the house brand color." To QB2 (#974): every press on Edit shows the bar open, in the middle across, on the line of the title's row as in his picture (told him so), no longer in line with the chosen cells; small or dragged holds until Edit is left; its tile is filled with the brand colour always, open or small. It wins over PV5's place at the cells.
- **THE DEEP DIVE RUNS NOW (RV1; the owner, about 22:20 UTC: "Start deep dive now")**: `docs/briefs/RV1.md`. Three reviewers of the coordinator's own (data sources, dashboards, presentations), each trying today's app (main d870b5d2) by hand in a copy, nothing built; their lists come to the coordinator, who joins them, checks the ten most important of each by hand and gives the owner one list. After the charts' panel it is read again for what changed. If this session ends before: start the three again from the brief.
- **22:16 UTC on 23 December: IN REVIEW, IN THIS ORDER**: PV2 (#960, 47cb2f1d with ER1 in: diff read twice, quick checks pass, its blocks and the whole suite run here); XH1's first part (#965, ed24025a: a divider is every chosen column's; diff read, nothing to change; takes main after PV2, then the suite here); TE4a (#903: takes main after PV2 and FX22); QB2 (#974, draft; it mends the one red check of ER1, TE2a's dimmed Undo 0.4 against 0.35). XH1's second part is built (109 habits, all right; one call in `canvas/guides.js` granted: one rule for days). **XH2 is briefed** (`docs/briefs/XH2.md`: a new line inside a cell, 9680 to 9687, XH1's worker after its second part).
- **22:12 UTC on 23 December: SECTION 17 HAS THE OWNER'S "Start building" FOR 483 TO 487 AND 489 TO 491, WHAT MEETS US.** **BU1 (485)**: the portal's own Budget leaves everywhere, with a chart's "Set against: The budget" and ten charts of the example (his choice there: "Yes, all of it"; a typed Target and a Budget column in a file of one's own stay). **I had told him at 22:00 that "budget and targets" stay in his charts; corrected with him at 22:12.** Granted to BU1 as a whole: its lines in `ingest.js`, `sources.js`, `shell/documents.js`, `widgets/{forms,options,optrows,model}.js`; it starts when CL8 is on main; BU1 and PT1a in either order, the first ready first. **NW1** (486, 489): Save as leaves the code; the New screen gets three ways and Data sources as a third kind, through `PORTAL.bringin`, `pages.startEmpty()` and Copy a data source. **HO1** (483, 484, 487): the home's row and tile sizes, Data sources too. **FX23** (490): a dashboard's tiles close up (the engine's placing; not PT1's files). **FX24** (491): the show's bar. **FX22 merges next** (it mends a tile's Width, gone from its three dots on the link since #944), then PV2, then TE4a (its full run on 4721dd2 passed: 24 blocks, 301 checks, 727 tests), then QB2 (#974, draft until PV2 is in).
- **THE STATE AT 22:08 UTC on 23 December. It wins over the ones below on what runs.** **ER1 is merged (#966, eef27aeb; decisions 9547 to 9549)**: while a sheet is edited, the quick bar's tile, Undo, Redo, Cancel and Save stand as icon tiles left of the pencil; Edit is the pencil alone; the small texts are gone; the sheet reaches down to + Row and + Column, the same height in the view and in Edit. Reviewed: diff read, six blocks and two on the last head, the whole unit suite (725), by hand; it mended two faults of PV5. **The one link: 1798063608-3cec from eef27aeb.** **Running (seven)**: QB2 (PV5's worker, after PV2), PV2 (#960: takes this main, next to merge), TE4a (#903, 4721dd2: its full run goes), MS1a, FV1, XH1, PT1. **As places come free**: OE1, FN3, FN2, RC1, CP1 (after PT1a), PV4, PV3, TE4b, OE2 (to brief). Section 17: FX22 and CL8 after TE4a. The rule file `data-page.md` stands at 199 of 200 lines: the next step that writes there makes room.
- **ASKED BY THE OWNER, 23 December 2026, about 22:06 UTC, FOR AFTER THE CHARTS: THE HOMEWORK ON EVERYTHING ELSE (step RV1)**. (On the charts' mock: "This is awesome work. This is exactly what we want to achieve".) "Once you're finished with charts, I want you to review what else we have developed as part of the dashboard presentation, and the data source is half-built and has missing capabilities that [a spreadsheet program] offers. Can you do that homework too?" Answered: yes. **What it is**: three lists in the form of `docs/briefs/charts-list.md` (there, partly, missing, and what is half built), for dashboards, presentations and data sources; a data source beside a spreadsheet program, a presentation beside the best presentation program, a dashboard beside both and the known dashboard tools; **each line tried by hand in the app, not only read in the code**; what a planned step holds already is named, never listed as new (this file, `docs/plan-data.md`, `docs/plan-editor.md` sections 19 on, XH1's 77 habits, FN2, FN3, RC1, the held observations of section 17); each with a recommendation and its size. **When**: at CP1d's merge, so that the lists read what stands then; nothing is built from them before his word. Section 17's coordinator is asked for what it knows of presentations and dashboards. His rule holds: a data source stays data alone, no chart and no pivot in it.
- **22:05 UTC on 23 December: CP1 is briefed (`docs/briefs/CP1.md`, `claude/da-cp1`, 9720 to 9759)**, in four pull requests, starting with a list of everything a chart does today, held by a check; it starts after PT1a. PT1's design is agreed (one value `pv` in a pivot's description, the old slots written from it; one pass down the columns; `PORTAL.days`; "All others" in the rows; four small places in `panel.js`, agreed by section 17 with three conditions). **PV2 (#960, 05bc891)**: diff read, nothing to change; it takes main once ER1 is in, then my suite. **ER1 (#966, 1dcebec0)**: everything passes but the unit suite, which runs. Order: ER1, PV2, TE4a (its own full run goes), FX22, CL8, PT1a.
- **HIS RULE FOR THE PIVOT AND THE CHARTS: ADDED TO WHAT STANDS, NOTHING TAKEN AWAY (the owner, 23 December 2026, about 22:00 UTC)**: "Just to make sure the design remains the same, what you're going to add is missing capabilities to the existing design. Am I correct? What I don't want to remove is the functionalities that we have: 3D, look and feel, and all those capabilities. You will enhance the existing [charts] with all the missing capabilities." Answered: yes. So for PT1 and CP1: the charts keep their drawing, their 3D, their motion, colours and themes, and every option of `optsOf` keeps a place in the panel (What if, a drag on a mark, the budget, targets, in words, going deeper, small charts, steering the page, a board, left out, filters, number forms); **the two mocks show what is added and how the panel is laid out, never how a chart looks, and what they do not show is not taken away**; only the panel's layout is new. The check: a list of every option and every form before, each found after, on a dashboard and a slide. He takes the charts' panel for granted in these words: CP1 is briefed and starts after PT1a.
- **THE CHARTS' MOCK, 23 December 2026, 21:54 UTC, WITH THE OWNER NOW** (https://claude.ai/artifact/3yyDEin2nKf4B3BLQNsHhG, slug `182691d6-d303-4b5c-acbc-e97ef5741c9f`; `docs/briefs/mocks/charts-panel.html`): 24 charts drawn live on made-up orders, one panel in the data source's form: Chart (the gallery), Fields, Where they stand (the boxes each chart has), the part in hand, Shape, Axis, Figures, Lines to compare, Trend, Order, Title and legend; a press on a part of the chart opens its card (C1); filters as in the pivot's mock. Not drawn: filled map, map of points, surface, sunburst. **He wrote on the pivot, about 21:53 UTC: "Stronger pivot is awesome."** PT1 runs (`session_01AxkzwZj4MGESwpXZQZjDMx`). On his word on this mock CP1 is briefed; it starts after PT1a (one worker in `widgets/` at a time). **ER1 (#966)**: diff read, six blocks and the quick checks pass on ea3c2597; it takes main with CC1, then the whole suite here, then it merges. **TE4a (#903)**: head 4721dd2 with everything in; its worker runs all 24 blocks and the suite, mine runs beside it.
- **THE STATE AT 21:50 UTC on 23 December. It adds to the one of 21:40 below.** **CC1 is merged (#951, 99c8c582; worker archived; decisions 9592 to 9599)**: a column's card, compact; Make a chart and the button Checks out of the code. **The one link: 1798062303-9cf9 from 99c8c582.** **ER1 (#966, ea3c2597)** in review: diff read, its checks, six blocks and the whole unit suite running here; then the link, then OE1 starts. TE4a takes 99c8c582 and comes next. **THE CHARTS' FILES ARE OURS**: section 17's coordinator answered "A: the data build builds PT1 and the charts' panel, now": `templates/views/lib/widgets/{forms,options,optrows,model}.js`, the pivot's new files and the chart cards of `templates/editor/head.js`; **section 19's C1 to C10 are ours to brief** (written here so that nobody builds them twice: PT1 begins C2 and does the pivot's half of C8; CP1 takes C1, C2 and C5's order; then C3, C4, C7; then C9, C10; C6, C11, C12 stay in the plan). Its seven conditions: one maker of option rows (`PORTAL.optRows`) for the panel and the window A new chart; the boxes for fields a kind of row of `PORTAL.panel`; built once for slides and dashboards with a row of the core table; the panel's new form on the charts' cards is answered by him (text, shapes and dashboards keep theirs until he says so); a chart kept before opens as it was, with its file, show, words, languages, phone; nothing on the portal's own Budget (485); `beforeAppKB` 6,430 never raised; two of our workers never in `widgets/` at once without an order. **Order of merges: TE4a, FX22 (#962), CL8 (#925, checked alone), PT1.** **PT1 starts** (`docs/briefs/PT1.md`, `claude/da-pt1`, 9696 to 9719, the stronger model: a new working out under every pivot, and the boxes every chart takes next).
- **HIS WORDS ON THE PIVOT'S MOCK AND THE CHARTS, 23 December 2026, about 21:42 to 21:45 UTC.** (A picture of the mock, red boxes on the empty places at the right of the rows of fields and of the choices Totals and Colour: ragged ends.) "Make sure it is well organized. Look and feel should look premium. Same design theme as the right panel in the data source. Consistent behavior and look and feel." The mock's panel is now the data source's own form (cards that fold, one tile size, full rows). "**Filters are good, and fix all the chart types. Chart types: I need every capability [a spreadsheet program] offers. That's super important.**" It is his word to build: PT1 now, the charts' panel (CP1) after a mock. "Is there any other important chart type that we missed out on adding that is widely used?" Told: Gantt, Sankey, a calendar heat map, dumbbell and slope, a map of points; all in the round he chose on 13 December ("Everything, in three tiers"); proposed right after the spreadsheet's own: Gantt, Sankey, the map of points first.
- **THE STATE AT 21:40 UTC on 23 December (the clock read; the times of the items below run up to 35 minutes ahead). It wins over the one of 22:00 below.** **PV1b is merged (#957, f52a42b4; decision 9546)**: every tile 64 high, its icon and word in the middle. Reviewed: diff read, build and quick checks clean, blocks PV1 and PV5 on the merged head, the whole unit suite by its worker before. **The one link: 1798061819-d7a0 from f52a42b4.** **CC1 (#951)** is wholly checked on d9659168 (diff, build, quick checks, its block 13, the unit suite 359 + 345 + 12 + 9): it takes that main and merges next. **TE4a (#903)** at d8ada65: its full run goes; then it mends the hidden samples in `tcards.js`, sets the ceiling `slide.addTable` at 165,000, takes main after CC1, merges after it. **ER1** is built by PV5's worker and comes as its own pull request; it mends two faults of PV5 (the block "A handmade sheet" is red by one check on main until then). FX22 (#962, section 17) has my yes for two lines of `shell/documents.js`. Running besides: MS1a, PV2 (#960), FV1, XH1.
- **THE PIVOT'S MOCK, AND EVERY CHART BESIDE IT (the owner, 23 December 2026, about 21:30 to 21:38 UTC)**. "Make a pivot mock"; "Yes, the pivot table is not dynamic in our dashboards. It doesn't get the same [feel] as [a spreadsheet program's] sheet. Once you have done the pivot table, can you see if all other chart options in the dashboard match the flexibility and capability [it] offers?" The mock: https://claude.ai/artifact/CbccUUfRwfnivPsaHjsozn (slug `5de9c287-5fa7-4e94-ab74-1b704acbc33f`; `docs/briefs/mocks/pivot-table.html`). On it: "**This is great.** The only thing missing is the filters for the pivot. In a dashboard, when a user selects a pivot table, the right panel gives this capability for the user to play with the pivot table. I want you to review this for every other chart type. If we are missing what [it] gives, if it is missing, I need the exact same functionality on the right panel. The user should have the flexibility, and, like you did with the pivot table, make it so friendly to use: drag, drop, click options. The user should not use their brain. It's all drag, drop, pick, choose, click, the way you've done the pivot table. Give me the list of your observations for every [chart]." The mock had a box Filters he did not see: filters now stand in a row over the table (a field, what is kept, a cross, Add a filter) and as a funnel on the headings, with ticks, top 3 or 5 and "at least". **The list for every chart: `docs/briefs/charts-list.md`.** **HIS RULE, about 21:37 UTC**: "All of this will be in the dashboard. The data source will only be the data source: no table, charts, nothing in the data source. Let's keep the data source core for data. That's one thing we will deviate from [it]. Anything on charts or dashboards, we will use the dashboard, not the data source." So: a pivot or a chart is never built inside a data source, not even from a file's pivot sheet; a brought file's pivot is at most rebuilt on a dashboard. **Not started**: it waits for his "start building" (PT1 the pivot, CP1 the charts' panel).
- **CAPTURED, 23 December 2026, about 22:05 UTC, BEING TALKED THROUGH: THE PIVOT TABLE** "The only thing I'm thinking about is the pivot table. I don't know how strong our dashboard pivot table matches with [a spreadsheet program's] capabilities. Also, sometimes a user may try to upload a file with multiple sheets, which may have a pivot table as part of one of the sheets. How are we going to handle that? Ignore those pivot tables in the upload?" (1) **A file's pivot sheet**: told to him and to MS1a's worker: never ignored in silence and never read as rows; its source sheet comes in as a tab, the pivot sheet is listed, not ticked, with "A summary made from the sheet Orders"; a later step may rebuild it live. (2) **The app's pivot, read in the code (`pivot` of `templates/views/lib/widgets/forms.js`, `options.js`; not each tried by hand)**: has rows of several groupings with the first one's sub-totals opening and shutting, one grouping across, totals of both, several figures (the further ones beside the total alone), shares of the row, the column, the whole and running, order by a press on any heading, a search, data bars, colour scale, marks, filters of the page by a press, slicers and a timeline beside it, at most five groupings. **Not there**: fields dragged between Rows, Columns, Values and Filters; a second grouping across; every figure under every column; sub-totals at every level, all opened or shut at once; how a figure is summed up chosen in place (average, smallest, largest, count, different ones); days grouped by quarter and year and figures by ranges in place; differences from another member, rank, share of the parent; the rows behind a figure; a figure of one's own in it; filters by value and by words. **PT1, to be decided by him** (a mock first is proposed); the KPI engine's files are shared with section 17: its coordinator is asked before.
- **CAPTURED, 23 December 2026, about 21:55 UTC: THE RIGHT CLICK** (a picture of the window Format Cells of [a spreadsheet program], its tab Number boxed): "Do we have this right-click number? For most of the options on the right panel, at least the most important ones that are used every day by users, we should make sure we have it." Looked up: today's right click has copy, cut, paste, clear, Sum, rows and columns, sort, merge; no number form, no look, no filter. **The brief: `docs/briefs/RC1.md`** (`claude/da-rc1`, 9688 to 9695; after TE4a, ER1 and XH1's first part), with a number form typed as a code. **XH1's list came (77 habits tried by hand: 42 right, 35 not)**: its first pull request holds the fitting of all chosen columns and rows and the mend of a wrong day (2026-01-30 dragged on became 2026-01-34); **a new line in a cell is a step of its own, XH2** (9680 to 9687, to brief: the kept cell holds a break already; the one-line field, the reader of a quoted cell in CSV and in what is pasted, and copying lose it; a workbook, Find, the row's height and a slide's table to be looked at).
- **THE STATE AT 22:00 UTC on 23 December.** Section 17's #944 (FX20, FX21) is on main (b2bfde2e); the example's mark is now `bc8c41b6208d258c` and the link holds the new example. PV1b (#957) is wholly checked on da6ba55d and takes that main; it merges next, then CC1 (#951) and TE4a (#903), then ER1.
- **SEVEN WORKERS AT ONCE (the owner, 23 December 2026, about 21:35 UTC)**: asked "May I run up to seven workers at once instead of five?", he wrote "yes". `CLAUDE.md`, "Workers at once", says it; where their files do not meet, as before. **Started on it**: FV1 (`claude/da-fv1`) and XH1 (`claude/da-xh1`), the standard model at high effort. As TE4a, CC1 and PV5's worker finish: FN3, FN2, OE1, then the rest in the order of the state below.
- **CAPTURED AND GIVEN OUT, 23 December 2026, about 21:25 to 21:35 UTC: THE QUICK BAR'S LIST** (a picture of the gear's list open, a box round the empty strip at the left of its names; in the bar one entry stands as the words "Fraction as: Eighths"): "Can you add their icons into the list so it is easy for the user, and we can choose and always remember to save the user's last selection until the user changes it again? Do you think it makes sense to limit the maximum to 30 on the floating row?" (agreed: 30, with a small count), then: "Also, instead of giving every value as a list, maybe we should give the user the option to either select that section or individual values, but in the same row." **QB2** (PV5's worker, after PV1b and ER1; 9549 to 9551): a row a group, its tick for the whole group (one button with its arrow), its values as small icon buttons in the same row, each on the bar by itself when lit; at most 30 buttons; what was chosen kept until changed; no entry as long words. **And, about 21:40 UTC** (a box round the bar's round icon beside the title): "When minimized, the size should be the same as the icon tile size. It's a little bigger in size.": as large as the head's icon buttons, in PV1b or ER1. **And, about 21:45 UTC (it wins)**: "Toolbar, floating toolbar, tile icon. When minimized, keep it in the same row as Edit, Save, and [Cancel] instead of round. Keep the same tile format like other icon tiles. Let's keep it consistent, but I like the icon design with [brand] color.": made small, the bar is one button of the title's row, first, in its neighbours' form and size, the wand on the brand colour; it floats and is dragged no more; with ER1.
- **CAPTURED, 23 December 2026, about 21:15 UTC: THE HABITS PEOPLE BRING WITH THEM, AND EVERY FUNCTION BUT THE SPECIALIST ONES.** (1) A picture of a sheet in Edit, boxes round the divider between two letters, the corner, the divider between two row numbers: "Like in [a spreadsheet program], when I click on those dividers (individual column), or when I select the corner top left and click on that, it auto-adjusts the column. Make sure that is part of the solution. Things like this ensure all of these are included. These are genuine user experiences. These are points where people will move from [it] to [the] Studio." Tried on ede8c3b4: one divider fits its column; with all chosen it fits that one alone; the small square's double click and Alt and Enter are missing. **The brief: `docs/briefs/XH1.md`** (`claude/da-xh1`, 9648 to 9655). (2) "How big is the worker complexity to include every formula option [it] provides today in our Studio?", then: "Can you add all of those formulas so that, except for very, very specialized users, the rest of the users should not feel there are some formulas missing in this studio? I want all of those formulas. Except for really, really specialist ones, which may be rare usage, you can ignore them, but the rest, I want it to be added into our studio." **The brief: `docs/briefs/FN2.md`**: FN2 (an answer that fills several cells, 27 functions and LET, LAMBDA; `claude/da-fn2`, 9656 to 9667, the stronger model) and FN3 (about 130 single answers; `claude/da-fn3`, 9668 to 9679), beside each other; what is left out is named there and told to him.
- **THE STATE AT 21:20 UTC on 23 December. It wins over the one of 20:45 below on what runs.** **PV5 is merged (#938, ede8c3b4; decisions 9574 to 9579)**: the quick bar. Reviewed: diff read, build, quick checks, its block (12), PV1's, FC1's, by hand (bold, the drag, the cross, the icon, the gear; light), the whole unit suite on 92479437 with one red (test_cells, the view named the engine's cards), mended in ee752403 and run again there. It stands just over the formula bar's line, not over the letters. **The one link: 1798060063-75a9 from ede8c3b4.** **Running**: PV5's worker on PV1b, then ER1 (both from `claude/da-pv5`, its session may push there alone), TE4a (#903, 9d393e7, its one full run going), CC1, MS1a, PV2. **Next, in this order as places come free**: FV1, XH1, FN3, FN2, OE1, PV4, PV3, TE4b, OE2, MS1b.
- **CAPTURED AND GIVEN OUT, 23 December 2026, about 21:10 UTC: WHILE A SHEET IS EDITED ITS TOOLS STAND IN THE TITLE'S ROW, NOTHING UNDER IT** (a picture of a sheet in Edit: red boxes round + Row and + Column, round Undo and Redo, round Cancel and Save the data, each with an arrow to the place left of Edit; a blue box round the two lines of small text at the foot): "Also, move all sections marked in red as tile icons next to Edit in the same row, and for sections marked in blue, remove that text. Now you will get more space at the bottom. Extend the cell window a little lower, or increase the height." **ER1** (`claude/da-er1`, 9547 to 9549, PV5's worker, after PV1b): icon buttons at the left of Edit (Add a row, Add a column, Undo, Redo, Cancel, Save), the small text out of the page and the code (the Help says it), what an act says on the sheet's own foot line, the sheet down to the window's foot in the view and in Edit alike. **His correction, about 21:07 UTC (it wins)**: "Row and column: adding rows and adding a column. Keep it where it is now. Don't move it to the top right. Bottom left is nice.": + Row and + Column stay at the bottom left with their line; only Undo, Redo, Cancel and Save go up, and the sheet grows down to that row. **And, about 21:09 UTC**: "And remove the word 'edit.' The pencil icon is clear, meaning it's edit.": the pencil alone, the word on hover (it wins over D-28). OE1's brief says Save and Cancel stand where Edit stood: this wins (beside Edit). **The formula panel: the brief is written, `docs/briefs/FV1.md`** (`claude/da-fv1`, 9632 to 9647, the standard model at high effort): **his yes, about 21:05 UTC: "Formula made friendly is good. I like it. Let's use that."**, How it works under the formula; it starts at the next free place, before OE1 and PV4, whose bigger view follows on it. **For whoever looks into it**: his picture shows column X headed "SO-100001" (an order's number) over customer types in a source copied three times; copying three times here keeps every heading: he is asked.
- **CAPTURED, 23 December 2026, about 21:00 UTC, A MOCK WITH HIM: THE FORMULA SIGN OPENS A PANEL FOR FORMULAS ALONE** (a picture of a sheet in Edit, a red box on the sign f over the cells, the panel at its Formula card far down): "In the edit screen, one of the most used options will be formulas, so working with formulas should be made very friendly. I like that you're given the formula symbol above the cells. When the user clicks on it, can you make the right panel only for formulas? Every time the user clicks on a specific formula, split the right panel's top section into a formula and details on how to use that formula, even more friendly. Think of someone who's never worked in [a spreadsheet program]. Think from that level perspective to make it so easy. What are your recommendations?" And: "When I click on this formula icon, everything should be about working with formulas, made simple, easy, and [awesome] feeling that [it's] easy to [use] formulas." **The mock**: https://claude.ai/artifact/6xUsxLErMi7dAQtUTS6Hpy (`docs/briefs/mocks/formula-panel.html`): the sign lights and the whole panel is "Formulas" (the other cards come back by its cross or by the sign again); "What do you want to work out?" with a field in the reader's own words over tiles by what they do (Add and count, For every row, Find something); a formula chosen: at the top the sentence with its choices, the answer at once, the formula as written small, "Put it in E2" or "Fill the whole column"; under it "How it works": one sentence as to someone who never used a spreadsheet, three numbered steps with the reader's own column names, the working out "With your own numbers", "Good to know". The cells the formula reads are lit in the sheet, those it skips are pale, and the answer stands in the cells in blue before it is kept. A choice in the mock: How it works under the formula (recommended) or on a tab of its own. **It joins PV4** (the bigger view of the Formula card: he asked for it again at 20:50: "Where is the floating option and seeing formulas as a pop-up or window?"): one step for formulas, **FV1**, to be briefed on his word on the mock, next to start.
- **CAPTURED AND BEING BUILT, 23 December 2026, about 20:50 UTC: WHAT STANDS IN A TILE IS IN ITS MIDDLE, THE TILE A LITTLE LOWER** (a picture of the merged panel, the cards Cells and Tidy, a red box round the icon and word of the tile Fill at the top of its tile): "One observation: Can you position the tile and the text in the center of the tile box? It is centered above. Also, if possible, can you make the tile a little more compact? Either way, the content in the tile should be center-aligned and center-middle aligned." A small step, **PV1b** (`claude/da-pv1b`, decision 9546, by PV5's worker, merges right after #938): in the one form (`form: "top"`), so every card that asks for it follows (TE4a, CC1, PV2): centred across and down, measured, also with a word of two lines; about 80 by 64. **It is his standing word for every tile from now on**; it wins over PV1's "icons on one line where a word takes two".
- **THE STATE AT 20:45 UTC on 23 December. It wins over the two below it on what runs.** **PV1 is merged (#910, 3bcda39b; the worker of TE3b and PV1 archived; decisions 9536 to 9545)**: every card of a table's panel is groups, the heading on top and tiles of one size under it (an icon or a sample over a short word, four in a row, every icon in the brand colour), colours in a row of circles; any card of the app may ask for the form (`form: "top"` on a section; `templates/panel.js`), the other panels are drawn as before (26 views compared before and after). Reviewed: diff read, build, quick checks, its block (nine views: every tile, gap and edge measured), TE2d's, by hand, pictures in light and dark, the whole unit suite before NE1 came in and the budgets after it. For his information: Colour by value has a tile None; Thousands is two tiles (Apart, Together); what More opens in Look stands under its tile; a card's one carrying button stays a button. Limits: the longest sample is small in its tile; in a panel dragged very wide the tiles grow a little before the next column comes in. **He said of this form "Tables now, the rest next": the other panels follow on his word after he has seen it.** **The one link: 1798058540-7890 from 3bcda39b.** **Running (five)**: PV5 (#938, takes this `main`, next to merge), TE4a (#903, takes it as rehearsed; right after PV5), CC1 (`claude/da-cc1`; answered: today's thin line at a heading's foot stays, no new mark; rows' size, Undo and Redo stay in the card as tiles under "Rows", since nothing else in the view offers them; two additions to `panel.js` agreed by section 17: `still(ctx, key)`, and a tile's word as a function), MS1a (`claude/da-ms1a`), **PV2 started** (`session_01Axkzwb6gNwmUYmM8a9b2it`, `claude/da-pv2`). **Next**: OE1 when PV5 is in, PV3 and TE4b when TE4a is in, PV4, OE2 after CC1 (the panel has already two tabs, Cells and Column, in Edit), MS1b after MS1a. Section 17: FX20 (#942) next on its side, then FX21, CL8.
- **THE STATE AT 20:25 UTC on 23 December. It adds to the one of 20:10 below.** **NE1 is merged (#940, 68eb4a8f; worker archived; decisions 9600 to 9608)**: New data source offers Upload, Folder, Drive, Start empty; an empty sheet of 100 rows by 26 columns with Edit on; "The first row is the column names" asked once; total and title rows said after the first Save (Leave them out, Count them); Cancel leaves nothing; Paste and Type in out of the window and the code (nine tables pasted both ways gave the same record: `tests/pasted-before.json`); one call for any screen, `PORTAL.shell.pages.startEmpty()`; a data source of one's own renamed by a double click on its title (`PORTAL.shell.pages.title(id, name)`), added under the owner's standing word. Reviewed: diff read, build, quick checks, its block (16), by hand (paste, save, rename, reload), the whole unit suite on 46ee61c2, whose code is the merged one but for section 17's #935. Limits: what each column is can be changed after the first Save, no longer before it; at 390 px in French the rail takes two lines; leaving while typing loses what was typed, as with every sheet. Section 17's #935 (7226be63) is in. **The one link: 1798057232-7484 from 68eb4a8f.** **PV1 (#910)** at d57fe269: diff read, build and quick checks clean, its block (nine views, every tile one size) passes, by hand clean, pictures seen, the unit suite running; its worker takes 68eb4a8f; nothing merges before it. **PV5 (#938)** at d0698f9: the three points done, PV1 rehearsed; waits for PV1. **TE4a (#903)** waits for PV1. **MS1a**: the design and the table of 35 cases are agreed (a tab is a record as today under one owner entry; a source of one tab is exactly today's; its five questions taken as recommended: a source counts once with up to 100 tabs; a sheet that is new in a newer file is offered, not ticked; a tab that something drawn reads is not taken out; a hidden sheet is listed and ticked; all or nothing where the store refuses). **CC1 started** (`session_01AxkzwaaBa6kXTBHQztmxWM`, `claude/da-cc1`): deletions first, the card's form when PV1 is in. **Next to start, as places come free**: PV2, PV3 (at PV1's merge), PV4, OE1 (after PV5), TE4b (after TE4a).
- **THE STATE AT 20:10 UTC on 23 December. It wins over the two below it.** **TE3b is merged (#897, edbd781e; decisions 9470 to 9481)**: Accounting, Text, Scientific, Fraction, Duration, a form of one's own; thousands on or off; three more forms of a day; indent and words at an angle; six cell styles in one click; their keys; the same table drawn alike on a slide and in a workbook. Reviewed on 8677f20d: diff read, build clean, eleven quick checks (check-cells 327), the blocks TE3b and TE3, by hand, the whole unit suite (359 + 345 + 21). Limits: a presentation file cannot turn a cell's words by 45 degrees (upright there); an accounting code with no sign at its edge comes in as a number with brackets; a Short form goes to a workbook without its K or M; a formula typed in a cell under Text is still worked out. Section 17's #920 (377ca97e) is in. **The one link: 1798055785-47af from edbd781e.** **THE OWNER, about 20:00 UTC**: "Make sure to hand over to new coordinators as per WR1 guidelines, and I want things expedited wherever, without risk. You can do parallel things and run parallel sessions, parallel worker sessions. Please do so." So: the skill `handoff` as it stands (60% and 70% of the context; this session stood at 39% at 20:00 UTC, its depth 4 of 8), always five workers where files do not meet, several reviews side by side in separate checkouts, the unit suite in four groups at once. **Running**: PV1 (#910, takes edbd781e; next to merge), TE4a (#903, rehearses PV1), PV5 (#938 at 578dbe7b: reviewed so far: diff read, build and quick checks clean, its block passes; it takes `main`, the keys, and begins as its small icon where there is no free room), NE1 (#940 at 57e29583: reviewed so far: diff read, build and quick checks clean, its block passes, its picture seen; it takes `main`; told: a data source renamed by a double click on its title is built with it if small, taken as recommended), **MS1a started** (`docs/briefs/MS1a.md`, `claude/da-ms1a`, 9616 to 9631, the stronger model: a new way of keeping a source under everything that reads one). **At PV1's merge start at once**: CC1, PV2, PV3 (in place of the workers that are done), then PV4, OE1 (after PV5), TE4b (after TE4a). **From section 17 (its capture session with the owner; none released but FX21)**: 485 (the portal's own Budget and its group leave: build nothing on it), 483 (the button New data source beside Your figures leaves), 484 (the home's tiles one height), 486 (the New screen; it will call `PORTAL.shell.pages.startEmpty()`). **The owner to section 17 on its list of choices built as recommended (about 19:02 UTC)**: "If you have already developed, let's keep it. Whenever I find I want a change during testing, I will let you know." The lists "for his review" of this file are read the same way: kept, named in each merge's report, not asked one by one. The two old copies of the app are deleted at his word; only the one link is left.
- **THE STATE AT 19:15 UTC on 23 December. It adds to the one of 19:00 below.** **FN1 is merged (#899, 92784725; worker archived; decisions 9522 to 9533)**: 71 more functions (132 in all), each with a sentence and an example in three languages (`templates/fwords.js`); SUBTOTAL for the rows that show; Largest where, Smallest where, Working days between; a sum in one press (the card Formula's tile Sum and "Another total", the right click, Alt and =; `PORTAL.cells` `summed`). Reviewed on 1b4e7071: diff read, build clean, check-cells (312), check-grid, check-sheetface, check-sources, check-late, check-help, check-core, check-canvas, check-tables, tokens, the blocks FN1 and FS1, by hand (a slide's table downloaded, find and replace, an edit kept in the view), the whole unit suite (359 + 344 + 21). **Its limits**: at 250,000 rows still a walk a row for SUMPRODUCT with "more than this row's", NPV and IRR with the rate in a cell, a function other than SUM down to this row; a shut group's rows count in SUBTOTAL; TODAY and NOW do not tick by themselves; where the published definition leaves a choice the table in `docs/reference/data-formula.md` says which was taken (five taken without a source: MODE the first met, LARGE and SMALL cut decimals of the place, MROUND a half away from zero, FLOOR by nought an error, LOOKUP past them all gives the last). **The one link: 1798053194-7001 from 92784725.** Next: TE3b (#897) and PV1 (#910) take this `main`, then TE4a (#903). Running: TE3b/PV1's worker, TE4a, PV5, NE1 (four); **a place is free: PV3 or PV2 may start once PV1 is in (they change its cards); nothing else is briefed that does not wait on PV1.**
- **THE STATE AT 19:00 UTC on 23 December. It wins over the one of 18:15 below.** **FS2b is merged (#892, caa2966a; worker archived; decisions 9462 to 9468 of FS2's)**: a formula whose source or column is gone keeps its last figure and says their last names, in the view as in Edit; long columns are worked out in slices; the formula card and its pickers (`fpicks.js`, `fcard.js`) are the first parts of the script `shell-tcards` (`shell-fcard` is gone). Reviewed on 1e32ba96: diff read, build clean, check-cells (300), check-grid, check-sheetface, check-sources, check-late, check-help, check-core, tokens, the blocks FS2 and TE2d, by hand (a slide's table downloaded and opened, find and replace, sort, an edit kept in the view), the whole unit suite (359 + 344 + 21, all pass). **The one link: 1798052037-a2fb from caa2966a** (the example's mark unchanged). **Running (five)**: TE3b (#897, takes `main`; on db4e1c1d the diff is read, build and quick checks clean; its blocks, hand tries and units after it sends its head), PV1 (#910, the same worker; ready at 7e9b61c4, merges right after TE3b; four points for the owner's review: Colour by value has a tile None; Thousands is two tiles; what More opens in Look stands under its tile; a card's one carrying button stays a button), FN1 (#899, takes `main`, after TE3b), TE4a (#903, ready at 2aee7c0; told: the card is titled Formula, Total is a row of its own, its five pictures leave `docs/briefs/te4a/` before the merge, and it takes `main` after PV1), PV5 (`session_01Axkzwac9etnEugUCa7KeZ9`; told A: the row `quick`, Data on, slides and dashboards "later:TE4b", two entries in `tests/core_engine_allowed.json`), **NE1 started** (`session_01AxkzwavTUw1Gy5BjwGCguZ`, `claude/da-ne1`, the standard model at high effort). That is six sessions and five steps' workers (TE3b and PV1 are one worker). **Waiting for a place**: CC1 (after PV1), OE1 (after PV1 and PV5), PV2, PV3, PV4, TE4b. **THE OWNER'S WORD TO SECTION 17, RELAYED BY PART 12 (about 18:35 UTC; observation 482; to be said back to him here once)**: before the full walk everything outside section 19 is completed, and of the data build "The whole data plan": after the running and briefed steps also DA6 to DA10 and what this file holds open; their questions (DA6's three outcomes, DA8's first lists, DA9's who sees what, and where "what the app notices" stands now that Needs attention is gone) are asked of him here, early; no full walk by either coordinator until all is on `main` and he has approved; Boards (462) is its own round later. Part 12 has this session's list of what is left.
- **DECIDED BY THE OWNER, 23 December 2026, about 19:30 UTC: A NEW DATA SOURCE STARTS EMPTY, AS A SHEET; PASTE AND TYPE IN LEAVE**. "Last point: when creating a new data source, the options we have are 'Bring your own file,' and then we have an option called 'Paste.' I would want to remove that option. Instead, we give the user the option to create from empty, so then it goes into a data source with empty cells. It's like [a spreadsheet program], a new sheet, and the user can paste there, or the user can manually input. The user experience also remains the same." Chosen in prompts: Start empty replaces **"Both Paste and Type in"**; they go **"Off the screen and out of the code"** (their reading rules move to the sheet, nothing lost; sources made by them stay ordinary sources); the first row becomes **"Column names, asked once"** (one small line, Yes in force, No beside it). **The brief: `docs/briefs/NE1.md`** (`claude/da-ne1`, 9600 to 9615; the standard model at high effort; it meets section 17's CL8 in `shell/documents.js` and `ingest.js`: part 12 is told when it starts). **A fourth block of decisions is held: 9600 to 9799** (`docs/adr/index.md`; checked unused today).
- **DECIDED BY THE OWNER, 23 December 2026, about 19:10 UTC: ONE VIEW, ONE EDIT; A DATA SOURCE IN USE IS BEAUTIFIED AND GROWN, NEVER CHANGED (it replaces LK1's brief and sharpens D-18; the item below holds his thoughts in full)**. His words: "I didn't mean always editable. I meant the screen feel for the user should be the same. The user clicks on the edit button, then the screen just stays the same. It becomes an editable view with the capability to edit." And: "Coming to the data source that is already in use. I am thinking of giving the user the floating bar that is there in the edit mode, where the user can only modify look and feel beautification (font change, color, size, etc.) and not change the data in the cells. In the change mode, the user can only add new columns. I'm not sure if we should allow renaming. What do you think?" **Chosen in prompts**: a column of a source in use may be renamed: "Yes, charts follow it" (a column is held by its key; the step proves it by a check before it is switched on); a wrong value in a source in use: "A rule, or the file itself" (the greyed cell offers "Replace this value everywhere in the column", a rule a newer file follows too, and says a single cell is corrected in the file); a column added to a source in use holds: **"Formula only"**. **So the rule, in one sentence**: Edit is always there and the screen stays the same; while something reads the data source, Edit lets the reader change its look (the quick bar and the panel, on cells, columns and the table) and add formula columns and rename; typing in cells, deleting, sorting the data itself and what else changes data are greyed with the reason; once nothing reads it, Edit does everything (D-18's free half stands). No warning window at Save is needed, since no chart can break; his two provisional choices on the first card (a warning at Save, a breaking edit allowed) fall away with it. **Not asked again, taken as the frame he agreed to**: the look is changed after pressing Edit (one rule), Save and Cancel where Edit stood; a new empty data source opens with Edit on; the view shows a column's card and the table's cards in the same panel (CC1 makes the card; the one panel in both states is this step's). **Still open, for a later prompt when its step is briefed**: who may edit (recommended: whoever may today); a typed cell of a connected source that nothing reads, when a newer file comes (recommended: offered as a rule, else the newer file wins, said so). **The brief is written: `docs/briefs/OE1.md`** (LK1's brief moved and grown; `claude/da-oe1`, 9580 to 9591; starts when PV1 and PV5 are on `main`). He added: "A user can always copy a data source and create a new dashboard, so maintaining the sanity of an existing data source which is connected to a dashboard is key." (the greyed cell offers Copy this data source). **OE2, to brief after CC1**: the one panel in the view and in Edit alike (a heading pressed: the column's card; cells pressed: the table's cards). **At 19:25 UTC**: FS2b (#892, 1e32ba96) reviewed so far: diff read, build clean, quick checks, the blocks FS2 and TE2d, by hand (a slide's table downloaded, find and replace, sort, an edit kept in the view) all good; the unit suite runs; then it merges, then TE3b (#897, db4e1c1d: build and quick checks clean, the diff read; its blocks, hand tries and units after it takes `main`), FN1 (#899), PV1 (#910), TE4a (#903).
- **CAPTURED, 23 December 2026, about 18:55 UTC, THE BRAINSTORM ON ONE EDIT (his thoughts, in his words)**: "We have a static data source view, and then we have an edit view where it's more like [a spreadsheet program]. The user is going through two kinds of experience. Also, my other requirement for the future was: when we are creating a new data source, it should be plain cells where the user can type and paste. What I am thinking is the edit view should be the one standard view, meaning whether it is adding columns, working with cells, or in the display mode, the user experience has to be the same: simple, easy to remember, and easy to work with. Today, we have two different experiences: one display mode and one edit mode. In display mode, you click on the column head, and you have a right bar showing the details. When you click on the edit mode, it goes into a completely different screen, so the user experience is not great. I am thinking of one view, whether it is a new data source created from nothing or the data source when it is created: a one-click button just makes the screen editable rather than taking it to a new screen altogether." And before it: "I want you to review and challenge me if it brings stability to your system. Recommend your proposals to me." **The coordinator's frame, said to him (not yet his decision)**: one screen for every data source: the same sheet, the same right panel, the same heading row always; one Edit switch that only unlocks typing in place, nothing moving; a new empty data source opens with it on; the one challenge: a switch is kept (not always editable), so a stray key cannot change live figures. The coordinator's earlier map (kinds of edit: look, add, change values, change structure; a newer file; edits kept as steps over the file; a warning only at Save and only for structure; a typed correction as a rule; who may edit; formulas between sources; tabs) stands beside it. **Nothing is briefed or built on it until he decides; LK1 stays unstarted.**
- **THE OWNER ON THE MOCK OF A COLUMN'S CARD (23 December 2026, about 18:45 UTC): "Build the compact card".** The mock: https://claude.ai/artifact/Bc9QqWzr1dgyjANeYryjcz (`docs/briefs/mocks/column-card.html`). **The brief is written: `docs/briefs/CC1.md`** (`claude/da-cc1`, 9592 to 9599, the standard model at high effort): the card by PV1's rule and tiles, Make a chart out of the card and the code, the Checks button and its panel out of the page's head (CK1 is part of it). **It starts when PV1 (#910) is on `main`.** One point the brief keeps open so that no capability is lost: the rows' size and the look's Undo and Redo (D-26 put them in the column's card) leave the card only if the table's own panel offers them in the view and in Edit; else they stay as a row of tiles "Rows"; the owner is told which. **For the owner's review, taken under his standing word**: PV5's row `quick` of the core table is on for Data and "later:TE4b" for slides and dashboards, with two entries in `tests/core_engine_allowed.json` that TE4b takes out.
- **CAPTURED, 23 December 2026, about 18:35 UTC: A COLUMN'S CARD WITHOUT "MAKE A CHART", COMPACT, BY THE PANEL'S RULE** (a picture of the card of City, a green box on its group "Make a chart" with Place on and Collect): "Why do we need to make a chart at a column level? It doesn't add real value. Also, on the right column, there's a lot of space used between different lines. I think we can represent this in a little more compact manner. That way, scrolling can be reduced." Chosen in prompts: Make a chart **"Off the card and out of the code"** (Place on and Collect leave the card with it; charts are made by Make a dashboard and the chart tools); the compact card: **"Mock first. Use the same guidelines that we are building for edit cells. Let's use a consistent look and feel across the application."** and: "Follow the same design that we are building it for the right panel in edit cells, so it looks consistent. Tile size and everything. Let's use a consistent approach." **The mock** (`docs/briefs/mocks/column-card.html`; the link is in the state item above it once created): today's card beside the compact one: the facts as four tiles of the panel's one size (Kind, Filled, Different, Empty), Shortest and Longest on one line, Most common as five lines with their bars and "Show all", Look as one row of tiles (Hide, Fit width, Hold here, Sort), Checks as switches; Row height and Undo, Redo, which are the table's, go to the table's panel; measured: every tile 81 by 72, the card 673 px against 1,307 today, no scrolling at 720. **Waits for his word on the mock; then one step (CC1) with CK1 above: the card's form, Make a chart out, the Checks button out.**
- **CAPTURED, 23 December 2026, about 18:25 UTC: THE CHECKS BUTTON LEAVES A DATA SOURCE'S PAGE** (a picture of the page of Sales, a green box on the shield button of the head, its side panel "Checks" open with every column's switches): "I think we do not need a separate tile and a sidebar for checks. This can be covered every time a user selects a column: the right panel that opens up. In that, for each column, the checks can also be shown. Let's avoid unnecessary, too many things, which is kind of duplication." Asked how far, chosen in a prompt: **"Off the screen, no mark"**: the button and its panel of all columns leave the page (and their code with them); a column's card keeps its group Checks; the checks, a data source's health on its tile and the check of a newer file stay as they are; no mark in a heading. A small step to brief (**CK1**; `templates/sources.js`, its rules and Help; after the open steps that change the page's head).
- **CAPTURED, 23 December 2026, about 18:20 UTC, STILL BEING TALKED THROUGH: ONE EDIT FOR EVERY DATA SOURCE** (a picture of Sales, "Used on Sales · 12 charts", its Edit greyed, a column's card with "Look" open): "Where is the edit button? I don't want two different experiences. This is not friendly for the user. I don't want it by column. The experience to edit has to be the same: one edit button on the top. The user should be able to change color, font, and bold for the entire. It's like working in [a spreadsheet program]. Even [there], you can still modify an existing file, right? I want the same experience. Let's not overcomplicate. Or maybe we should allow an existing data source for a user to edit, with a warning that this has so-and-so dashboards. Changing would impact. What do you think?" The coordinator's answer: his second idea, the lock of D-18 dropped, one Edit always live, a warning that names what reads the source. **Chosen on the card before he closed it, provisional**: the warning "At Save, naming them"; a breaking edit "Allow, name what breaks". **Not answered**: a source replaced by a newer file (recommended: the newer file wins for typed cells, said so; looks, added columns and formulas stay). Then: "Let's brainstorm a bit. It's more complicated than a few Q&A answers. Give me a few minutes. Let me put thoughts in my mind in a structured way." **So: LK1 is not started and its brief is to be rewritten after his thoughts; D-18 is open again by his own word; nothing is built on it.**
- **THE STATE AT 18:15 UTC on 23 December. It wins over the one of 16:35 below.** **TE2d is merged (#891, e3860f1a; worker archived; decisions 9422 to 9435)**: a data source's view and its Edit are one sheet (`sheetEdit` of `templates/gridsheet.js`, mode "read" or "edit"; with `templates/sheetface.js` and `tcards.js` in the script `shell-tcards`, which no longer goes into a downloaded file; `grid.js` draws a dashboard's lines window only). What is typed and what a cell wears shows in the view after Save and after leaving and coming back: **the owner's observation of 16:00 UTC and D-24 are closed by it**. Reviewed on 0af0ed67: build clean, tokens, check-cells, check-grid, check-sheetface, check-sources, check-late, check-help, check-canvas, the blocks TE2d, TE2c, TE2b, TE3, DC1, the whole unit suite, by hand with a real mouse (Edit pressed once with a card open; a slide with a table downloaded and opened; 6,000 rows wheeled and jumped). **Its limits**: a sort of 250,000 rows about 11 ms slower than before, a jump 4 ms; a worked-out column follows a typed cell only after Save; a typed table with months across its columns is not yet read as months; DK1's French line "1 colonnes sur 23" is red on `main` too (a small step to brief). **The one link: 1798049229-abb7 from e3860f1a**, sent to part 12. **The example's mark is `7a0b80f282948852` since section 17's CL7** (`site/example/brenvo.v`): when it differs from what the link holds, the example's two files are sent with the page. **Told "#891 is merged", to take `main` and come for review in this order**: FS2b (#892), TE3b (#897), FN1 (#899), PV1 (#910, on TE3b), TE4a (#903). **Started: PV5** (the quick bar; `claude/da-pv5`, the standard model at high effort, 9574 to 9579; session id in the list of this session's children, title "PV5: a quick bar at the cells"). Five workers run; **PV2, PV3, PV4, LK1 start as places come free** (their briefs are on `main`; PV4 after FS2b; all after PV1 where they change the cards). **Section 17, part 12**: FX18 (#920) and FX17 (#922) merge next on its side, then CL8 (a long step: the old built-in pages leave the code; it takes out the agreed lines of `sources.js`, `shell/documents.js`, `ingest.js`; a worker of ours that rewrites those same lines says which). **To brief**: MS1 (a new block of decisions first: this one ends at 9591 of 9599), TE4c, TE5, the month kept on its column, DK1's French line. No check-in is scheduled beyond the workers' own reports.
- **THE STATE AT 16:35 UTC on 23 December. It wins over the one of 16:25 below.** **IN1 is merged (#900, 218fbb3d; worker archived; decisions 9534 and 9535)**: a cell with letters between its digits, or a figure beside a month's name, is no figure, in both readers; a column of days is the month (or a second date) under any heading;
  "Jan 5, 2026" is read. Reviewed here: diff, build, checks, 729 unit tests on 5610ac3, two walk blocks, seven headings by three ways by hand. **The one link: 1798043498-b8bf from 218fbb3d.** **PV1's lines of `templates/panel.js` have section 17's yes** (a section asks with `form: "top"`; five conditions, sent to its worker; four new values of the
  house theme for "a colour a card": taken for the owner, for his review). **Next to merge**: section 17's #889, TE2d (#891: its worker made a scroll keep the rows that stay, `rowsOf`; last checks running), then FS2b, TE3b, FN1, TE4a, PV1. **Small steps to brief, found by IN1's worker**: a newer file keeps the month on the column that held
  it (a file with From before Order date now takes From); a second date shows "2027-03" where the month shows "Mar 2027" (seen in the view).
- **THE STATE AT 16:25 UTC on 23 December. It wins over the one of 15:00 below.** Section 17's #886 is in (cdc3e174); **section 17's coordinator is part 12, `session_01AxkzwaSWToqY4FMRFR3wYD`** (part 11 has stopped). **The one link: 1798042395-ae88 from 62962240.** **Ready, in review here: IN1 (#900,
  `session_01AxkzwYeqKK9CVDKG5Hbszx`)**: diff read, build and checks clean, seven headings by three ways of writing a day all read as the month; the unit suite runs; its limit 1 (a newer file keeps the month on the column that held it) is a small step to brief. **Waiting for TE2d (#891, the worker's volume table, then ready)**: FS2b (#892),
  TE3b (#897; then PV1 by the same worker), FN1 (#899), TE4a. Check-in 16:55 UTC.
- **THE OWNER'S OBSERVATION, 23 December, about 16:00 UTC**: "whatever I edit in cells, when I save, those changes are not visible on the data source page view." It is D-24 again, on the link as it stands (TE3; TE2d is not in it). Tried on TE2d's head 7e4a30bd by hand: a figure and words typed and a cell made bold
  show in the view after Save, and after leaving the page and coming back. He is told when #891 is in the link.
- **(TAKEN BACK BY THE OWNER THE SAME HOUR: see the item above.) THE TABLE'S PANEL FOLLOWS THE HOUSE'S PANEL RULE (the owner, 23 December 2026, about 15:40 UTC, with a picture of the panel at "Cell U1")**: "Why is the right panel not following the house theme guidelines? Why are you reinventing the UI design of the right panel, the way the left
  text and the values on the right are represented?" The rule is PN1 (observation 217, `docs/reference/ui.md`, "The right panel tidied"): a row is its name at the left and its controls in the field column; tiles are icons, the name on hover; only text or a list is as wide as the card. TE3's brief took the layout of the
  mock and was never held to it: the coordinator's miss. **Given to TE3b's worker** (every card of `templates/tcards.js`, Tidy too; measured beside a slide's text and table panel); **TE4a merges after TE3b**, on its cards. **For every brief from now on: a mock gives what is offered and how it behaves; its layout never wins over a standing rule of
  `docs/reference/ui.md` (observation 294 says so already), and a review holds each new screen beside the app's own of its kind.**
- **THE STATE AT 15:00 UTC on 23 December. It wins over the one of 14:50 below.** **TE2d (#891) is reviewed once**: the diff read, build and quick checks clean, the blocks TE2d, TE2c, TE2b, TE3, DC1 pass; the view and Edit
  are one sheet by eye and by numbers; 46 KB less before the first screen (6,372). **Sent back, five points**: a downloaded slide throws as it opens (`gridsheet.js` in the file without `PORTAL.grid.kit`; this one blocks the merge);
  Edit pressed with a column's card open needs two presses (`main` has it too); the card hides the very column it is about; "Press Edit to change the cells." stays too long; a thin frame at rest; and why `called` of `data.open` goes to
  220,000. **Order of merges**: section 17's #886 (EN7, FX14, FX15, CL5f), then #891, then FS2b (**#892, from `claude/da-fs2`**, not `claude/da-fs2b`). **Its worker of TE4a** may cut a TE4a2 (the filter's one list, figures at the right). **The
  brief of TE4b is written** (`docs/briefs/TE4b.md`, 9506 to 9521; Fable; starts when TE2d and TE4a are both in; section 17 has none of its files open). **Started, the second round's first piece: FN1** (`docs/briefs/FN1.md`, `claude/da-fn1`, 9522 to 9533: about 60 functions more, three sentences, a sum in one press; merges after
  FS2b and TE2d). To write: TE4c, TE5.
- **THE STATE AT 14:50 UTC on 23 December. It wins over the one of 14:15 below.** **TE3 is merged (#867, b70faa62; worker archived; decisions 9440 to 9450)**: the
  right panel of a sheet is one set of cards (`PORTAL.tcards(host)`, `templates/tcards.js`, after the shell): Look, Number with live samples, Colour by value, Table
  style, Rows and columns, Cells, Tidy, Formula; the right click offers the same acts; the row Table has a switch on Data; the cards' words come with them
  (`PORTAL.shell.lang.more`). **The one link: 1798037073-35e5 from b70faa62.** The page before the first screen: 6,418 KB of 6,430. **Running**: TE4a
  (`session_01AxkzwaQqkc7NcqXKR8sTjc`, Fable, `claude/da-te4a`: slides' and dashboards' tables have the one panel), TE3b (`session_01AxkzwaSe9ZmgBPUSQts4p4`,
  `claude/da-te3b`: number forms, cell styles), TE2d (`session_01AxkzwaHgPbF7SJeYEKqA6b`, `claude/da-te2d`: view and edit one sheet; next to merge), FS2b
  (`session_01AxkzwbCFFC2gkKp869uQNe`, `claude/da-fs2b`). **Section 17**: #880 (FX14, FX15, CL5f) merges now; CL7 has started (#888; agreed: what waits after "Not
  now" is said on the watch line and in its menu); EN7 and CL6 beside. Then ours: TE4b, TE4c, TE5. Check-in 15:48 UTC.
- **THE STATE AT 14:15 UTC on 23 December. It wins over the one of 13:10 below.** **FS2 is merged (#869, 03c796cd; decisions 9456 to 9469)**: a formula reads
  another data source by its headings (`'#<id>'[<key>]`, said by names), live, with `reads` kept on the record; a loop is refused; removing a source that is read asks
  first. **The one link is made from 03c796cd (14:14 UTC).** The page before the first screen: about 6,418 KB of 6,430: **the next steps must give room first**. **Next to merge**:
  TE3 (#867, `session_01AxkzwZiUP4WWVPMaFvtaJx`: the right panel, read, seen in every card, the whole suite green on afcb3d97; it takes `main` once more, then the
  suite here). **Running**: FS2b (`session_01AxkzwbCFFC2gkKp869uQNe`, `claude/da-fs2b`: what the card alone asks goes after the first screen; a gone source's last name;
  the working out in slices; an empty cell for a figure not found), TE2d (`session_01AxkzwaHgPbF7SJeYEKqA6b`, `claude/da-te2d`: view and edit are one drawing in its
  copy; checks to come; it merges after TE3). **At TE3's merge start**: TE3b (`docs/briefs/TE3b.md`) and TE4a (`docs/briefs/TE4a.md`, decisions 9490 to 9505: a slide's and a
  dashboard's table have the one panel; asked of section 17 which of its steps has those files open). TE4 is cut in three (`docs/briefs/TE.md`). Then TE5. **Taken for the
  owner, for his review**: a figure in a table made from now on stands at the right on a slide too; "Not found" is proposed for words, an empty cell for figures.
- **THE STATE AT 13:10 UTC on 23 December. It wins over the one of 11:50 below.** **TE2c is merged (#866, 0250a32a; worker archived; decisions 9410 to
  9421)**: row 1 in Edit is the view's heading row (one `headCell`), sorting moves rows, filters by the one list to tick, what is done with a filter on
  touches the rows that show (`PORTAL.cells.runs`), the theme's Header option in the view and in Edit, figures at the right. **The one link: the version
  published from 0250a32a (13:06 UTC)**. The page before the first screen: 6,388 KB of 6,430. **No unit test is known red any more** (section 17 mended
  `dash.addBlock` with #860). **Running**: TE3 (`session_01AxkzwZiUP4WWVPMaFvtaJx`, `claude/da-te3`; its answers: the row Table gets a switch on Data;
  two lines of `templates/panel.js` with section 17's yes), FS2 (`session_01AxkzwbCFFC2gkKp869uQNe`, `claude/da-fs2`), **TE2d
  (`session_01AxkzwaHgPbF7SJeYEKqA6b`, `claude/da-te2d`: view and edit one sheet)**. **Next**: TE3b (`docs/briefs/TE3b.md`, number forms and cell styles, 9470 to
  9483) at TE3's merge; then TE4 and TE5 (briefs to write: TE4 after TE3's host is seen). Section 17's CL7, CL8, CL9 may start at any time in our files
  as agreed. Check-in 14:26 UTC.
- **THE STATE AT 11:50 UTC on 23 December. It wins over the one of 11:20 below.** **FS1 is merged (#854, 1de2ffff; worker archived; decisions 9396 to
  9407, `docs/reference/data-formula.md`)**: Look up, Add up where, Count where, Average where, Share of the total, Growth, Running total, Rank and If … then
  as sentences whose parts are lists of the headings, the first rows shown before it is put, This cell or The whole column. **The one link:
  1798026307-f1f5 from 1de2ffff.** The page before the first screen: 6,351 KB of 6,430. **Running**: TE2c (`session_01AxkzwWvsuf57z3bzUd6WXN`,
  `claude/da-te2c`), TE3 (`session_01AxkzwZiUP4WWVPMaFvtaJx`, `claude/da-te3`), FS2 (`docs/briefs/FS2.md`, `claude/da-fs2`, decisions 9456 to 9469: a formula
  reads another data source, by its headings). **Next**: TE2d at TE2c's merge; then TE3b (new number forms), TE4, TE5 (briefs to write). **Section
  17's cleanup in our files, agreed 11:27**: its workers take the lines out: CL7 (Needs attention: `attn`, `srcFound`, the bell on a data source's page; a
  source's health on its tile and Checks stay), CL8 (the old pages: their uploads and names; the Budget stays a data source, its blocks brought to
  it), CL9 (their readers in `ingest.js`; before TE2d if it can be); each writes "starting" first. Their #853 may merge at any time. Check-in 12:59 UTC.
- **THE STATE AT 11:20 UTC on 23 December. It wins over the one of 10:30 below.** Section 17's joined merge is in (#842, 5b5481c3: SP3, EN3, EN8,
  FX11, CL4), then **TE2b is merged (#848, 94177ae3; worker archived; decisions 9358 to 9369)**: a sheet draws everything a table wears, by one
  answer a cell (`PORTAL.cells.plan`, `draws`), the same as on a slide; find counts what is hidden and leaves it; the sheet's rules stand in
  `.claude/rules/data-sheet.md` (a row of `CLAUDE.md`'s table names it: tell the owner). **The one link: 1798024719-379d from 94177ae3.** The page before
  the first screen: 6,313.6 KB of 6,430. **Next to merge**: FS1 (#854, `session_01AxkzwYBGsXdZQpkT1E1UV1`; its diff is read, no change wanted; it takes
  `main`, then the whole unit suite here; its rules `data-formula.md`, decisions 9396 to 9407). **Running**: TE2c (`session_01AxkzwWvsuf57z3bzUd6WXN`,
  `claude/da-te2c`, 9410 to 9421). **Briefs ready**: TE3 (`docs/briefs/TE3.md`, the right panel, 9440 to 9455; starts at FS1's merge, beside TE2c), TE2d
  (`docs/briefs/TE2d.md`, view and edit one sheet, 9422 to 9439; at TE2c's merge). To write: TE3b (new number forms), FS2, TE4, TE5.
  **Taken for the owner, for his review**: a day kept as words is compared as a day in a formula's conditions and with < and > (9405), which may
  change what such a formula on a slide answered before (it compared letters).
- **THE STATE AT 10:30 UTC on 23 December. It wins over the one of 10:00 below.** **TE2f is merged (#844, f6739c1b; worker archived;
  decisions 9378 to 9383)**: find and replace on the sheet, one bar for every table of cells (`PORTAL.findbar`, `templates/findbar.js`), Ctrl+F and
  Ctrl+H, Replace all one step of Undo, a formula's result counted and left; tried by hand with keys and mouse. **The one link:
  1798021068-7f9f from f6739c1b** (TL1 and TE2f in it). **TE2b (#848) is built, read and seen on screen (the same table alike on a slide and
  in the sheet)**: it takes `main` once more, splits the sheet's rules out of `.claude/rules/data.md` into `.claude/rules/data-sheet.md` (both steps
  filled its 200 lines; the row of `CLAUDE.md`'s table follows: tell the owner), then merges before section 17's joined merge (about 11:00
  UTC). **Next**: TE2c (`docs/briefs/TE2c.md`, decisions 9410 to 9421) at TE2b's merge. **Running**: FS1 (`session_01AxkzwYBGsXdZQpkT1E1UV1`).
  **Taken for the owner, for his review**: in Edit a sort moves the rows and a filter is kept with the sheet, hiding rows that every chart still counts.
- **THE STATE AT 10:00 UTC on 23 December. It wins over the one of 09:10 below.** **TL1 is merged (#845, 42960b95; worker
  archived; decisions 9384 to 9395)**: the card Tidy (`templates/tidy.js`, after the shell): Remove duplicates, spaces, capitals,
  split, fill, look-alikes, each counted ahead (`PORTAL.cells.ahead`), one act, one Undo; whole columns, a sheet that can be
  edited (a source in use: DA4d). Taken for the owner: Fill leaves "n/a" and "unknown" unless its switch says so. **The one
  link: 1798019814-c368 from 42960b95.** **Running**: TE2f (`session_01AxkzwXz6uc5oB4ep7a3kf8`), TE2b
  (`session_01AxkzwWyVgGjxKc7JfALRpK`). **Section 17** stands still in part until 11:00 UTC (the stronger model's allowance);
  its joined merge (SP3, EN3, EN8, FX11, CL4; #842) follows about then: it writes "merging now"; until then `site/` is ours.
  **Started**: FS1 (`docs/briefs/FS1.md`, `claude/da-fs1`: formulas as sentences with headings, first part; decisions 9396 to
  9399, then 9400 on: the third block of the data build, 9400 to 9599). Then FS2: a look-up from another data source.
- **THE STATE AT 09:10 UTC on 23 December. It wins over the one of 08:15 below.** **Merged one after another: TP1 (#839,
  5ac6f397), TE1d (#829, 3dc30e51; decisions 9324 to 9329), TE2a (#832, 9efc3cfd; decisions 9342 to 9353)**; their workers
  archived. **The one link: 1798016540-5f5b from 9efc3cfd**, tried by hand with a mouse (typing over, a formula by a drag and by
  clicks in the cell, two ranges, the totals, Undo). **Running**: TE2b (`session_01AxkzwWyVgGjxKc7JfALRpK`, `claude/da-te2b`).
  **Started beside it**: TE2f (`docs/briefs/TE2f.md`, find and replace, 9378 to 9383) and TL1 (`docs/briefs/TL1.md`, Remove
  duplicates and the tidy tools, 9384 to 9395). **Section 17's turn**: SP3 (#798), then EN3, EN8, FX11 in one. After TE2b: TE2c,
  TE2d; after EN8: TE3; then TE4, TE5; the look-up by headings and the formulas as sentences (D-29) after TE3.
- **THE STATE AT 08:15 UTC on 23 December. It wins over the one of 07:45 below.** Section 17's stack (EN11, EN5, EN10; #808)
  is in, then **WL1 is merged (#836, 7cc09267; worker archived; decisions 9370 to 9375)**: 6,224.9 KB before the first screen,
  the ceiling 6,430; what stands after the shell is asked through `PORTAL.late.ask`, `comes`, `of` alone; it gives room, not
  speed (measured: the first screen comes as before). **The one link: 1798013408-086c from 7cc09267.** **Next**: section 17's
  SP3 (#798), then TE1d (#829, reviewed; I write to its worker, who merges `main` once), then **TE2a (#832, ba7d7cc reviewed and
  passing with its three additions: formulas by clicks in the cell, the house's icon button by one file `templates/styles/ib.css`,
  no reddish line: that was the pictures' scaling)**. TP1 runs. After TE2a: TE2b (brief ready).
- **THE STATE AT 07:45 UTC on 23 December. It wins over the one of 07:05 below.** **The order of merges, agreed with section 17
  at 07:41**: its joined stack (EN11, EN5, EN10; #808) first, **nothing of ours that changes `site/` until it writes "merged"**;
  then **WL1** (`claude/da-wl1`: 6,593.5 to 6,227.6 KB before the first screen, ceiling 6,430; its pull request to come, then
  my review), then its SP3 (#798), then **TE1d (#829, cc209a32: reviewed, eight walk blocks pass; I found the filter menu of a
  figure column broken by a comment in the middle of a line, mended with its check)**, then **TE2a (#832, a draft for the
  weight alone; read, tried by hand, passes; asked of it: a formula typed in a cell takes cells by clicks; the house look for ƒ,
  Undo and Redo (`.ib` is not written in the views' stylesheet); the reddish line at the cell in hand)**. **Started**: TP1
  (`docs/briefs/TP1.md`, `claude/da-tp1`, 9376 and 9377). **For the owner's review, added**: per cent: a total over per cents and
  plain figures mixed becomes fixed words, a condition filter on such a column a list of ticked values (TE1d).
- **THE STATE AT 07:05 UTC on 23 December. It wins over the one of 06:35 below.** **DK1 is merged (#828, 1244cb18; worker
  archived; decisions 9354 to 9357)**: Column kinds of a long list (more than 8 columns) is found, sorted and filtered in its
  head. **The one link: 1798009196-fe80 from 1244cb18.** **Order of merges**: section 17's stack (EN11, SP3, EN5, EN10) next; then
  WL1 (`session_01Axkzwb6Dbm4ut1jxHEHHq7`), which makes the room; then **TE2a** (built and passing but for the start's size:
  6,621 KB with it), which waits for WL1; TE1d runs. `.claude/rules/data-page.md` stands at 198 of 200 lines: the next step that
  writes there splits it first (the sheet's rules into `data-sheet.md`; a row of `CLAUDE.md`'s table brought up to date).
  The notice "1 source no longer used was set aside" in the checks' pictures is the checks' own empty page (`zzempty01`), looked
  into and no fault of the app.
- **THE STATE AT 06:35 UTC on 23 December. It wins over the one of 05:45 below.** Section 17's EN2 and EN6 are in (a menu
  `PORTAL.menu.open`, a window `PORTAL.win.open`). **TE1c is merged (#818, 6bf10cb1; worker archived; decisions 9312 to
  9323)**: every act of a table on a sheet at 250,000 by 50, a whole column's look held once (`wr`), several ranges a list of
  boxes, a save keeps every list (`SHEET_LISTS`); `tools/check-split.mjs` and `check-objects.mjs` mended (their mark of the
  example was out of date: that was the failure of `test_split` that came and went). **DC2 is merged (#819,
  fac5f16f; worker archived; decisions 9330 to 9340)**: the deeper profile, Show them, Changes, Change it; the filter icon's
  colour in the dark. **The one link: 1798007631-6a2f from fac5f16f.** Section 17's SP3, EN11, EN10, EN5 follow one after
  another. **The start stands at about 6,588 KB of 6,600**: before TE2a merges, room is made by loading after the app what the
  first screen never uses, never by a third raise first: **step WL1** (`docs/briefs/WL1.md`, `claude/da-wl1`, decisions 9370 to
  9375; ours by agreement with section 17, 06:35 UTC): `viewer-src` (293 KB, the downloaded file's viewer) first, then the
  presentation file's writer and others. **Running**: TE2a
  (`session_01AxkzwX8vx8eASTxTCXNVZ9`), DK1 (`session_01AxkzwZ1hgUkMXzMSuQSnSE`), TE1d
  (`session_01AxkzwXoNF2TZiL5vL7LC4f`). **EN5's one list to tick is `PORTAL.ticks`** (`templates/ticks.js`): a TE step takes it
  for a table's column (`docs/briefs/EN5-build.md` says how).
- **TAKEN FOR THE OWNER WHILE HE IS AWAY, FOR HIS REVIEW (23 December; each as recommended)**: (1) in the sheet a click chooses the
  cell and typing replaces it, a double click or F2 edits its words (TE2a; before: a click put the caret in the words); (2) figures
  typed as words in a file are counted from now on, sources kept before say nothing until their next file (DC2); (3) "Change the
  column" is the button's word (DC2); (4) a value is far off when it lies further outside the middle half of the values than three
  times that half's width (DC2); (5) D-30 and D-29 built as proposed (DK1 now; Remove duplicates, the look-up and the sentences
  later); (6) the filter icon keeps its shape and takes the heading's colour.
- **THE STATE AT 05:45 UTC on 23 December. It wins over the one of 05:00 below.** **DH3 is merged (#820, c7140a86; worker
  archived; decision 9299)**: one walk (`PORTAL.sources.elsewhere`, the shell's `srcPlaces`) says what draws on a source, so a
  chart or a linked table on a slide keeps it in use; an old source with a chart on a slide is no longer set aside
  (`pgUsed`). **The one link: 1798004512-03c5 from c7140a86.** **TE1c (#818, 123579b) is in review**: read, build clean, eleven quick checks and seven
  walk blocks pass; it merges after EN6. The start stands at 6,565.9 KB with it (ceiling 6,600): the next TE steps first save,
  then ask; the owner is told. `docs/briefs/TE2b.md` is written (9358 to 9369; after TE1c and TE2a). **Running**: DC2 (decided: a file's
  figures typed as words, and the columns new or missing with the newest file, are kept from now on as short lists, cut by
  the store's one rule of parts; what was kept before says nothing). **Waiting for section 17's EN6**: TE2a, DK1. `main`'s
  one known unit failure looked at in full on 741f0847: `dash.addBlock` 18 over 16, nothing else. **For whoever runs walk
  blocks**: two at once at most; four at once made DC1's and DH3's stop at a wait (alone they pass).
- **THE STATE AT 05:00 UTC on 23 December. It wins over the one of 04:50 below.** **DC1 is merged (#801, f9c15e93; worker
  archived; decisions 9288 to 9297)**: a column's card says Where it is used (dashboards by tab, slides, joins, own
  columns, each a link), its Formula in words with the columns it reads, Where it comes from; its rules stand in
  `.claude/rules/data-column.md`, named in the Data Factory row of `CLAUDE.md`'s table (a split, no rule changed: the owner
  is told). Seen in review, for DC2: the Formula section says "for example Sales minus Cost" of a column that IS Sales
  minus Cost (the words of Add a column); it should say what this one does. **TE1a2 is merged (#809,
  741f0847; worker archived; decision 9298)**: a downloaded slide with a table opens again (seen before and after on the
  link's page). **The one link: 1798002707-8663 from 20301e9** (TE1b,
  DC1, TE1a2 and section 17's EN2 in it). **Started**: DH3 (`session_01AxkzwaNx9HKV24SpqWoBzy`, `claude/da-dh3`).
  **Started**: DC2 (`docs/briefs/DC2.md`, `claude/da-dc2`, Opus 5.6 high, decisions 9330 to 9341).
  **Briefs ready, each starts at section 17's EN6**: TE2a (`docs/briefs/TE2a.md`, decisions 9342 to 9353), DK1
  (`docs/briefs/DK1.md`, 9354 to 9357). **Merging with section 17, agreed 05:10 UTC**: what changes `site/` merges one at
  a time, each side writes "merging now" and "merged"; documents alone go on. A menu is `PORTAL.menu.open` since EN2.
  **Running**: TE1c (answered: one collator in `orderOf`; `wrap` of a cell waits for TE2b).
- **THE STATE AT 04:50 UTC on 23 December. It wins over the one of 04:25 below.** **TE1b is merged (#800, fa4ffb05; worker
  archived; decisions 9300 to 9311; `beforeAppKB` 6,600 on `main`)**: a sheet's cell holds what a table's cell holds, the
  seam is lossless both ways, a record keeps short lists; nothing drawn yet. **Running**: DC1 (#801, takes `main` once
  more, merges next); **TE1a2 (#809, worker `session_01AxkzwYQGiDutMdyCiLZCmf`)**, the downloaded file's fix, told to take
  the same lines and test as section 17's EN11 (#803) had, so #803 merges after it without a conflict (`orderOf` was
  missing in a file too); **TE1c (`session_01AxkzwZ1XmLBFWRv86jrBzK`, `claude/da-te1c`, Opus 5.6 high)**. The one link is
  updated once DC1 and TE1a2 are in (TE1b shows nothing). **From TE1a2's worker, for TE1c**: `tvals`' fallback for a file
  without `orderOf` (`templates/cells.js`) is unused now. Section 17: EN2, EN6 and EN11 add nothing to the start size;
  EN2 merges within the hour, then TE2a may start once EN6 is in too.
- **THE STATE AT 04:25 UTC on 23 December (first written as 05:40 by mistake). It wins over the one of 04:10 below.** **In review,
  both passed, both wait for the owner's answer on the start size** (`beforeAppKB` of `tools/perf/budgets.json`: 6,530
  today; asked for 6,600; TE1b needs 6,540, DC1 6,550; section 17's coordinator is told his answer at once): **TE1b
  (#800, `claude/da-te1b`, worker `session_01AxkzwZoRXFwPhZKQQ5CUhp`)** and **DC1 (#801, `claude/da-dc1`, worker
  `session_01AxkzwZ391LLeb6Ec9wbD4W`)**, each with the unit tests' one known failure alone; merge TE1b first, then DC1
  with `main` merged again. **Found on `main`, ours (TE1a's)**: a downloaded HTML file of slides stops as soon as a
  table's rules are asked: `RUNS_ON` stands in an app-only part of `templates/canvas/guides.js` and TE1a's hand-in in
  `templates/canvas/tables.js` names it; the walk's check "a canvas slide in its files, the HTML file" fails with it.
  **Started for it**: TE1a2 (`docs/briefs/TE1a2.md`, `claude/da-te1a2`, decision 9298). **For TE1c's brief** (from
  TE1b's worker): `pgSheet` and `pgRetype` of `templates/shell/documents.js` name the kept lists one by one, so a save
  would drop the new ones (`nf`, `bd`, `runs`, `r`, `mg`, `hr`, `tb`); paste and fill over a merge; `pgWord` trims;
  `tbDelRow` and `tbDelCol` drop `nf` as a merge hands on. **From DC1's worker, each a small step to brief**: `pgFar`
  searches `portal.widgets` and `portal.slides` though slides are kept in `portal.canvas` (a source whose only chart is
  on a slide reads Draft); `PORTAL.sources.derive` makes a new list each call (a memo); a real "Change it" for an own
  column is DC2's. The one link: 1797998699-cbcf from 5b4dafe (EN9, TE1a, DH2 in it).
- **THE STATE AT 04:10 UTC on 23 December. Read this item first; it wins over the one of 03:55 below.** **DH2 is
  merged (#793, 08d1ece; worker `session_01AxkzwaUcDb7PknMk8FfM9P`, Opus, archived; decisions 9280 to 9287)**: no
  Make a dashboard on a data source's page (`#ds-make`, `#ds-none-make`, `pages.dash`, the record's `make` deleted;
  `pgDash(id, into, o)` stays for the dashboards' side), the rows' size (`#ds-rows`) and the look's Undo and Redo
  (`#ds-look`) are rows of the column's card's section Look, the button `#ds-figures` reads Edit with a pencil; the
  walk's blocks U17 and S18 passed again since DH1, DM3's check was out of date (DA4i's Copy…) and is mended;
  reviewed here (build clean, quick checks, the blocks DH2, DH1, DA4e1, DA3a, the unit tests with the one known
  failure). **Found on `main`, given to DC1**: DA3e's check "in dark the card is the dark panel" fails about every
  second run (a fixed wait). **Started**: DC1 (`docs/briefs/DC1.md` with its part "Added before the start",
  `claude/da-dc1`, Opus 5.6 high, decisions 9288 to 9297; it splits the column's card's rules into
  `.claude/rules/data-column.md` and names it in the Data Factory row of `CLAUDE.md`'s table: tell the owner at its
  merge). **Running**: TE1b `session_01AxkzwZoRXFwPhZKQQ5CUhp` (check-in 04:49 UTC). The one link:
  1797995044-413c from 08d1ece (TE1a and DH2 in it).
- **THE STATE AT 03:55 UTC on 23 December. Read this item first.** Merged: DH1 (#773), **TE1a (#779, 23bf191;
  worker `session_01AxkzwY3amUGq2LTPPseqys`, Fable; decisions 9270 to 9277)**: `PORTAL.cells.rules` in
  `templates/cells.js`, the canvas's part after `../formula.js`; the canvas reads each name (`var tnum =
  TRULES.tnum`), hands in once (`TRULES.reads`); stayed: `tlook`, `sparkCols` (its facts for colour by value are the
  clean cut: TE1c), `tfMenu`, the workbook reader, the writers; a downloaded file grew by 18,192 bytes; reviewed here
  (build clean, nine Node checks, the blocks S13a, N15b, N15d, DA4a2, the downloaded presentation, the unit tests
  with the one known failure). **In review**: DH2 (#793, worker `session_01AxkzwaUcDb7PknMk8FfM9P`, Opus; passed at
  3085695 so far; merging `main` once more after TE1a). **Started**: TE1b (`docs/briefs/TE1b.md`, `claude/da-te1b`,
  Opus 5.6 high, decisions 9300 to 9311). **Next**: DC1 after DH2 (brief on `main`; Opus 5.6 high now); TE1d (per
  cent) and TE1c after TE1b; TE2a after section 17's EN2 and EN6; **taken from section 17**: EN5's row 4 for a
  table's column (the list to tick acting at once: a TE step asks EN5's one list's maker, its name comes at EN5's
  merge); **sent to section 17 for EN8**: the two panel row kinds TE3 needs (`tiles`, `samples`). **With the
  owner**: D-29's mock (formulas as sentences, Remove duplicates) and D-30 (Column kinds sorted and filtered): not
  yet answered. **Known on `main`, not ours**: `tests.test_budgets` `dash.addBlock` 18 over 16; `test_split` comes
  and goes. `.claude/rules/data-page.md` stands at 197 of 200 lines: the next step that writes there splits it
  (DC1: into `data-page.md` and a new file for the column's card; a new row of `CLAUDE.md`'s table needs the
  owner's yes: ask him then). The one link: 1797993680-c8ff from e559c05 (before TE1a; update after DH2).
- **WHEN FABLE'S CREDIT RUNS OUT: OPUS 5.6 (the owner, 23 December 2026, about 03:45 UTC; it replaces "Opus 5.5,
  high" of 21 December for the workers)**: "Once Fable credit gets over, or when the Fable credits hit 99%, change
  worker sessions to Opus 5.6." How it is done: `create_session` with `model: "claude-opus-5-6"` (high effort for a
  step that would have run on Fable). **What a coordinator can see**: a session's `rate_limit_info` in `get_session`
  (`status`: `allowed`, `allowed_warning` near the limit, then refused); no percentage is shown. So: while a worker's
  status reads `allowed_warning` or worse, every NEW worker that would run on Fable starts on Opus 5.6; a Fable worker
  already running carries on until it is refused or its turn fails for credit, then a new worker on Opus 5.6 takes its
  branch from what is pushed (the same brief, told what is done and what is left). At 03:45 UTC TE1a's worker read
  `allowed_warning` (`seven_day_overage_included`, reset at 1798023600): told to the owner.
- **THE DATA BUILD OWNS THE WHOLE TABLE ENGINE (the owner, 23 December 2026, about 02:45 UTC). Read this item first.**
  The owner: "I want to make sure both of you are not duplicating, with one of you taking the responsibility and
  completing it." Asked which, with what speaks for and against each: **"Data build owns it"**. So everything that is
  a table or a sheet is this coordinator's, end to end: the rules (`templates/cells.js`), the sheet in data sources
  (`templates/grid.js`, `templates/views/data.js`), the panel for cells, formulas by picks and by sentences
  (`templates/fcard.js`), **and a table on a slide and on a dashboard** (`templates/canvas/tables.js`,
  `tabletools.js`, `slides.js`'s `tlook`, `templates/editor/tables.js`, `tabletools.js`, `head.js`'s table rows,
  `templates/views/lib/widgets/tables.js`): TE4 is a data worker's step. This lifts, for the table's files alone, the
  old fence "the data build never changes `templates/canvas/`, `templates/editor/`"; every other file there stays
  section 17's. Section 17 builds nothing for tables: its EN5, EN7 and EN8 leave table parts to this build (its
  coordinator names which parts, so a TE step takes them); it is told before a TE step enters those files, and it
  tells this coordinator before any of its steps would touch them. `docs/briefs/TE.md` holds the steps.
- **THE FIFTH COORDINATOR TOOK OVER, 22 December 2026, 21:28 UTC. Read this item first.**
  `session_01AxkzwaS5fEBkp1SgDSqFz3` ("Madav Studio data build coordination (5)"), started by the fourth coordinator at
  its 70%; its branch is **`claude/data-coordinator-5`** (documents only; restarted from `main` after each of its pull
  requests merges). `main` stood at 06aa313 (#754); nothing running, nothing open, **no worker until the owner says
  so**. Section 17's coordinator (`session_01AxkzwXMnNBXCFzsqpGqsbz`) is told. `.claude/settings.local.json` is written
  (the owner, here, 23 December: "Write the merge rule"; its one line as the item "THE COORDINATOR MERGES BY ITSELF"
  says). The one link is updated by this session from `main` 4afd1ea (version id 1797979831-c631; this session is its
  last writer; `publish_files` with `index.html` alone where the example's hash is unchanged). Told to section 17's
  coordinator: its SP2 may mend the data page's double draw in `templates/views/data.js`, that one place, with the
  data page's checks; record its lines when it reports. **The mock is made (about 21:50
  UTC)**: "Working cells mock", the owner's page of its own, https://claude.ai/artifact/3DineLojeY2n4SfJQEni91 (never
  the one link; its source is not in the repository: read the artifact to change it), drawn with the tokens of the
  owner's design system "Madav": a sheet to try (a drag over cells, across the letters, across the numbers; Ctrl or
  Cmd adds a range, Shift extends; a strong frame; Sum, Average, Count under the sheet; a right-click menu; Copy's
  moving frame) and the new panel (Look: icons for bold, italic, underline, alignment, wrap, borders, fill and words'
  colour; Number: each form a tile showing the chosen figure in that form, General, Number, Money, Accounting, Per
  cent, Date, Text, with Decimals, the money's sign, Below zero as minus, brackets or red, Thousands; Rows and
  columns and Cells as icons with one short word; Formula in plain words as today); the same table in a data source,
  on a slide being edited (letters and numbers) and at rest (clean). **Eight questions asked with it, in plain words,
  recommended first, none answered yet**: (1) letters and numbers on a slide's and a dashboard's table: only while
  edited (recommended) or always; (2) all three surfaces in the same steps (recommended) or data sources first; (3)
  icons with one short word and formulas in plain words (recommended) or icons alone; (4) where "one-cell selection"
  was met: across the letters or numbers, on the large sheet, or both; (5) merged cells: as today, on a slide's and a
  dashboard's table and not in a data source (recommended; the table engine has them, `templates/canvas/tables.js`),
  or in a handmade sheet too; (6) D-22's line of facts: off the head and behind one small "About" icon beside Checks
  (recommended) or deleted from the codebase; (7) D-22's state line and "Edited by hand": gone from the head, the
  reason on Edit the data when greyed (recommended), or one chip beside the title; (8) the Checks icon when something
  was found: an amber dot with the count (recommended) or the icon alone amber. **Since then (23 December, 00:15 UTC)**: #755 merged (e710b51); the owner approved the mock's direction, answered
  question 2 (one engine everywhere) and asked for more capabilities merged with what the table has: the proposal
  and questions 9 to 11 are on the same page (version 1797984681-3736; section D-23, fourth part, below).
**From section 17's coordinator (23 December, 00:10 UTC)**: its EN steps started on the owner's word there ("Put
  workers to work and complete everything so that we can go to 19"): EN2 (one menu), EN4 (names through
  `PORTAL.inplace`), EN6 (one window), EN9 (one message at the foot) change in the data build's files ONLY the lines
  that build a menu, a window, a rename or a message (`sources.js`, `views/data.js`, `grid.js`, `cells.js`,
  `shell/documents.js`, `bringin.js`, `datarules.js`, `formula.js`, `ingest.js`), run our checks and name the lines:
  **tell it before a data worker enters those files**. **Agreed with it for D-23**: one pure rules file grown from
  `PORTAL.cells` (the cell's one shape, number formats, borders, merges, colour by value, filters' values) built by
  a data worker; the hosts (`templates/canvas/tables.js`, `tabletools.js`, `templates/editor/tables.js`,
  `tabletools.js`, the panel's cards) by a worker of section 17, AFTER its EN5 and EN8 are merged, never beside
  them; the merged engine gets its line in `tests/test_core_engine.py` in the same step; the end of the 60 by 12
  limit comes with its budgets (the owner's ceilings). D-23 is a round of its own, not section 17's.
**D-24 captured (23 December)**: a data source's view and its edit view are one sheet, editing only unlocked by
  Edit the data (its section below); two questions asked.
**THE BUILD IS STARTED (the owner, 23 December, about 00:16 UTC: "Yes, start building the table engine.")**.
  The map and the steps: `docs/briefs/TE.md` (TE1a to TE4; agreed with section 17's coordinator, who holds its EN5
  until TE1a is merged: **write to it at TE1a's merge**, and it writes at EN2's and EN6's merge, after which TE2a may
  enter `grid.js` and `views/data.js`). **Merged**: DH1 (#773, 36dbe64, 23 December 01:15 UTC; worker `session_01AxkzwZr9VJX8FBbacXpCna`, Opus, archived;
  decisions 9262 to 9267): the name is the page's title in a dashboard's title row (`.xp-titlerow`, `#ds-title`;
  the bar hides the name for the kind `data`, `bar-data`), the facts behind the tile About (`#ds-about`, the card
  "About this data source" in the one side panel; `#ds-meta`, `#ds-state`, `#ds-edited` are its rows), Checks a tile
  (`#ds-health`) with an amber dot and its count; while the data is edited About and Checks stand away; the walk reads
  the facts by `DSF`; reviewed here (fresh build clean, the quick checks, its block 13 of 13, the unit tests with the
  one known failure `dash.addBlock`, screens light, dark, 390). The one link: version 1797988521-8bae from 36dbe64.
  **Running**: TE1a `session_01AxkzwY3amUGq2LTPPseqys` (`claude/da-te1a`, Fable; brief `docs/briefs/TE1a.md`;
  decisions 9270 to 9279; a check-in at 02:24 UTC; at its review hold too, for section 17: a downloaded file and the
  viewer still draw a table (`engine/build/lean.py`), `tests.test_budgets` counts unchanged). **Next to brief**: TE1b (the one cell shape and the seam), TE1d (per cent), TE1c (acts and volume), then
  TE2a after EN2 and EN6. **To ask the owner at TE4**: the budgets' ceilings where the 60 by 12 limit ends.
  **Before the start, next was**: the owner's answers and his
  word on the proposal; then the cut with section 17's coordinator; then briefs; no worker before the owner's word.
- **THE HANDOVER TO THE FIFTH COORDINATOR, 22 December 2026, about 21:30 UTC. Read this item first, then "THE CLEAN
  POINT" below.** The fourth coordinator (`session_01AxkzwZz5yHTn9shkD6jDft`) passed 75% of its context and hands over at
  the clean point: nothing is running, nothing is open, `main` at adf5313 holds every data step to DA5b, the one link is
  at version id 1797972132-9942 (this session was its last writer: read the link's version before your first update).
  **Your first work, the owner's word of about 21:25 UTC (D-23, third part, below): a MOCK of the new right panel and
  of working cells, for the owner to approve before any build.** No worker is started until the owner says so. The
  mock is a page for the owner (an artifact of its own, never the one link), drawn with the owner's design system
  "Madav" (read its README first) and the house theme; the owner's four open questions of D-23 and three of D-22 are
  asked with it. Agree the cut of the build with section 17's coordinator (part 11,
  `session_01AxkzwXMnNBXCFzsqpGqsbz`) before any brief: it reaches `PORTAL.panel`, the table engine
  (`templates/canvas/`), the editor and `templates/fcard.js`. Write `.claude/settings.local.json` again before your
  first merge (the item "THE COORDINATOR MERGES BY ITSELF"; the owner said "Yes, write the rule" to the fourth
  coordinator: ask once if a merge is refused). An open question prompt holds a session and is closed by any arriving
  message: ask in plain words, recommended first, and never wait on the answer.
- **THE CLEAN POINT, 22 December 2026, 20:05 UTC: everything is merged, no worker is running, no check-in is scheduled.
  Read this item first.** `main` holds every data step to DA5b (bce4c7e); the one link is updated from it (version id
  1797969586-945c). Merged on 22 December by the fourth coordinator: DA3p2d (#673, #715), DA4j (#703), DA4a3 (#704), DA3d3
  (#701), DA5a (#726), DA4g2 (#738), DA4e1 (#739), DA5b (#742). **The owner stopped the build here** ("Stop once you
  finish all current worker sessions … Give me a status report. We will decide the next action."): **start no worker
  until the owner says so.** **Captured and waiting for the owner's answers and word** (sections D-22 and D-23 below):
  D-22, a data source's page head made plain (the facts' line removed, the title under the bar, Checks an icon beside
  Edit the data; three questions asked: how far the removal goes, whether the facts stay reachable, the icon's mark);
  D-23, working cells as in the best spreadsheet program and a premium right panel with number formats as one engine
  for slides, dashboards and the Data Factory (four questions asked: where one-cell selection was met; the panel on all
  three surfaces at once; icons everywhere or words kept for formulas; a mock first, recommended). **D-23 reaches
  `PORTAL.panel`, the table engine (`templates/canvas/`) and the editor: agree the cut with section 17's coordinator
  (part 11, `session_01AxkzwXMnNBXCFzsqpGqsbz`, told) before any brief.** **Decided by the owner and not yet briefed**:
  DA4d (rows on a source in use as marked changes), DA5c (the mark on a chart, hidden while presenting). **Known, not
  ours**: `tests/test_budgets` `dash.addBlock` 18 over 16; `tools/check-split.mjs` fails about one run in three on
  `main` with "Execution context was destroyed" after the Help checks and passes on a rerun (told to section 17); the
  walk's Y3 Spotlight check, RN1c and two checks section 17's FX9 mends. **Section 17 works in the KPI engine's files**
  (observation 476's five steps: `reading.js`, `kpi.js`, `lines.js`, `heads.js`, `model.js`, `kpihost.js`,
  `views/sheet.js`): tell its coordinator before a data worker enters them. **The context of this session is at about
  66%**: the next round is a fresh coordinator's (the prompt at the end of this section).
- **THE OWNER'S WORDS OF 22 December 2026, about 17:55 to 18:30 UTC (to the fourth coordinator). Read this item first.**
  (1) **"Stop once you finish all current worker sessions. Before, do not start any new worker sessions. I want you to
  finish all the current worker sessions. Give me a status report. We will decide the next action."** So: DA4e1 (#739) and
  DA5b (#742) are reviewed and merged, **no new worker is started**, the owner gets a status report, and the build waits
  for the owner's next word (the mode "build on until I want a review" is paused by this). (2) **"I will go with your
  recommendations."**, to the three open questions: **DA4d, rows on a source in use: yes, as marked changes** (a deleted
  row a visible "left out" step, an added row a marked row of one's own; both undone, both played again on a newer
  file); **DA5c, the mark on a chart while presenting: hidden while presenting**; **the handover: a fresh coordinator
  takes over when the owner starts the next round** (this session is at about 62% of its context).
- **AT 600,000 TOKENS, 22 December 2026, 17:50 UTC: this record is fully up to date; at 70% this coordinator starts the next one
  itself and does not ask the owner (decision 5575)** (the fourth coordinator, `session_01AxkzwZz5yHTn9shkD6jDft`, branch `claude/data-coordinator-4`). **Read this
  item first if you are the fifth coordinator.** `main` holds every data step to DA4g2 (a65e23d): merged by this
  coordinator on 22 December: DA3p2d (#673, #715), DA4j (#703), DA4a3 (#704), DA3d3 (#701), DA5a (#726), DA4g2 (#738).
  **Workers running**: DA4e1 `session_01Axkzwb6etYoHiiPhuSYunK` (#739, Fable; the review's long walk ran on 2c665c6
  with `main` merged; its worker is merging `main` at a65e23d: verify that head (build clean, check-sources,
  check-grid, its block, DA4g1's, DA4g2's, DA5a's) and merge; its choice, built as recommended: Download "With its
  values" follows the page, a hidden column left out: tell the owner in the merge's summary); DA5b
  `session_01AxkzwX1bfsaam6XW2fF9xJ` (Opus 5.5 high, building). **Places free: three.** Next to brief, in this order:
  DA4d (needs the owner's answer), DA5c (needs the owner's answer), DA4c3 (own columns from picks by column name, a
  typed column kept by the row's ID; the card is section 17's `templates/fcard.js` with a host on each surface: agree
  the host with section 17's coordinator first), DA4f1 (Summarise: a live table of a source grouped and added up),
  DA4e2 (rows moved by hand, Saved views on a data source's page, filter by colour; after DA4e1), then DA4f2 (a value
  looked up from another source by its key), DA6 (ask: the three outcomes), DA7, DA8 (ask: which lists first), DA9
  (ask: who sees how sources relate), DA10. **Two questions wait for the owner, asked in plain words since the prompt
  kept closing**: DA4d rows on a source in use (recommended: as marked changes), DA5c the mark while presenting
  (recommended: hidden while presenting); the owner may answer "1 yes, 2 hidden". **To propose to the owner after the
  DA4 line**: a faster file reader (a save of a sheet of 250,000 by 50 waits about 85 s on it; it speeds every file
  brought in). **Decision numbers used**: to 9261 (DA5b); 9262 on are free in the block 9200 to 9399; `docs/adr/index.md`'s
  line of that block still says "none yet" for some: bring it up to date with the next documents merge. **How this
  coordinator worked, to keep**: a review is `review.sh <worktree> <log> <blocks…>` in the scratch folder (gone with the
  container: its text is in this record's item "The review's script" and in the third coordinator's; "A=>B" runs a
  range); started with the Bash tool's background mode; two at a time at most; a block that fails beside another
  review is run again alone before a step goes back; after a worker merges `main` again only the build, the quick
  checks and the blocks that met are run; the merge is `gh api -X PUT repos/dtckit/dtckit/pulls/<n>/merge -f
  merge_method=squash -f sha=<head> …` as a command of its own (the rule in `.claude/settings.local.json`, written on
  the owner's "Yes, write the rule" in this session: write it again and ask the owner once if a merge is refused); the
  one link is updated from `main` after each merge of ours and of section 17's (`python3 -m engine artifact`, publish
  `.artifacts/dtc-portal.html` to the link: this session is its last writer, version id 1797961518-7ee9).
- **THE STATE AT 16:20 UTC on 22 December.** Merged today by this coordinator: DA3p2d (both parts), DA4j, DA4a3, DA3d3.
  In review: #726 (DA5a, its worker `session_01AxkzwZ62971ADtdLhK3x5p`; its question for the owner: the chip's words
  before any check is on, recommended "Checks" as built). Started: DA4e1 and DA4g2. **Two questions wait for the owner**
  (the prompt was closed four times by an arriving message; **an open prompt holds this session: about three and a half
  hours were lost to one at 12:35 UTC**): DA4d, rows added and deleted on a source in use (recommended: as marked
  changes); DA5c, the mark while presenting (recommended: hidden while presenting). **Ask only when no review runs, and
  never wait on it: carry on with whatever does not depend on the answer.** Next to brief: DA5b (after DA5a), DA4d (after
  the answer), DA4c3 (own columns from picks; now that FC1 is merged the card is `templates/fcard.js`, section 17's:
  agree its host with section 17's coordinator), DA4f, DA4e2. **Section 17's coordinator is now part 11,
  `session_01AxkzwXMnNBXCFzsqpGqsbz`** (it writes "update the link" after its merges).
- **REPORT VERY CLEAN (the owner, 22 December 2026, about 10:30 UTC, to the fourth coordinator)**: "I am unable to follow
  your summary. Keep your response summary very clean. Don't post unnecessary text. When a worker session is merged, share
  what has been completed and what I can see in the application. Keep it very, very clean." So: the owner hears only (1) a
  merged step: what was completed and what is seen in the app, a few lines, a picture; (2) a decision that is the owner's,
  one selectable prompt. No notice of a review, a link updated for section 17, a worker's report or a notification.
  **Section 17's coordinator asks this session to update the one link after each of its merges** ("update the link" with
  the commit; this session is its last writer, so a publish needs no read): do it and answer with the version id, silently.
- **THE FOURTH COORDINATOR'S RECORD, 22 December 2026, 08:55 UTC.** **The owner's answers here**: the merge rule ("Yes,
  write the rule": `.claude/settings.local.json` written again, asked of the owner in this session before writing);
  DA4j's Calculate with one figure: "Keep it usable" (decision 9204 stands). **Asked and not yet answered** (the prompt was
  closed twice by a restart): DA4d, rows added and deleted on a source in use (recommended: yes, as marked changes; the
  others: only cell values; delete yes, add no). **Learnt, each cost time**: (1) a selectable prompt left open while a
  worker's message arrives restarts this session's worker process and **kills every background run** (two long walks
  lost): ask the owner only as a turn's last act, never while a review runs detached; start long runs with the Bash
  tool's own background mode. (2) A review's copy: merge `main` there only to test; a conflict in `docs/adr/index.md`
  (the data build's line) is the worker's to merge. (3) The third coordinator's full review of #673 on its older head
  passed, so its last review ran only the blocks DA3a, DA3c1, DA3c2, DA4g1, DA4c1, its own, and the unit tests.
  **The order of merges**: #673 (DA3p2d first part, head 9ab5d7c), #703 (DA4j, head c767c56; it mends PT1's block, which
  fails on `main` since DA4c1's button with words), #701 (DA3d3, head f23e238; it split the rules: the new area
  `.claude/rules/data-make.md` holds DA3d1, DA3d2, DA3d3; the phone's head of the window mended), #704 (DA4a3, told "one
  pull request": its second part goes onto #704; its Save in slices must stand on #673's cut of `typed` and `sheet`).
  DA3p2d's second part is safe on `claude/da-da3p2d-2` (no pull request; onto `claude/da-da3p2d` restarted from `main`
  after #673). **Section 17's FC1** (worker `session_01AxkzwXasg2BosGUa7rE55i`) moves the Formula card's code out of
  `templates/views/data.js` and adds the row `fcard` (slides, dashboards and data on: the owner's "Yes, a switch there
  too"): no data step touches `fcSec`, `FC`, `fcLoad`, `fcWait`, `fcNext`, `fcPut`, `fcPrev`, `fcWords`, `fcGet`,
  `fcCtxSet` until its coordinator writes it is merged. The owner's analysis session proposes a series in the KPI engine
  (a file's measures carry no `colsum`): nothing decided; `views/sheet.js` is near.
- **THE THIRD COORDINATOR TOOK OVER, 22 December 2026, 04:34 UTC**: `session_01AxkzwYqAvZUTbuVSdqqAjA` ("Madav Studio data
  build coordination (3)"), on Fable, started by the second coordinator on the owner's word; its branch is
  **`claude/data-coordinator-3`** (documents only; restarted from `main` after each of its pull requests merges; it pushes to
  no other branch). At 04:34 UTC it wrote to DA3p2d's worker (`session_01AxkzwYi1p4vnnb12KujGK8`: report to this session; the
  line of what the app handles as the owner settled it; name the functions of `templates/grid.js`, `templates/views/data.js`
  and `templates/shell/documents.js` its second pull request changes, so DA4c's first part does not meet it). `main` stood at
  b76bc55 (#676); open then: #673 (DA3p2d's first part, a draft) and #657 (another session's, documents). The second
  coordinator holds nothing any more.
- **THE HANDOVER TO THE FOURTH COORDINATOR, 22 December 2026, about 08:00 UTC. Read this item first.** The third coordinator
  (`session_01AxkzwYqAvZUTbuVSdqqAjA`, branch `claude/data-coordinator-3`) hands over at about 750,000 tokens (a settings
  skill's text took 200,000 at once). **What to do first, in order**: (1) write to every running worker "I am the data
  build's coordinator now, session …; report to me": DA3p2d `session_01AxkzwYi1p4vnnb12KujGK8` (#673, first part: its
  review was running in the third coordinator's container and is lost with it: run it again on its newest head, the walk
  from DA3a's block to its end, its own block, DA4c1's block, the budget, the unit tests; then merge, then its second
  part), DA3d3 `session_01AxkzwX5fkYRJJGi7cksAtE`, DA4a3 `session_01Axkzwaq7zxmDTf3rrmk8US`, DA4j
  `session_01AxkzwXfzzYyPi2Gzjr1epu`; and to section 17's coordinator `session_01AxkzwY17CM9cjqHhZkTAW8`. (2) Write
  `.claude/settings.local.json` again in your checkout (the item "THE COORDINATOR MERGES BY ITSELF" says its one line; the
  owner asked for it; if the permission check still refuses a merge, say so to the owner once). (3) Write the review's script
  again (the item "MERGES NEED THE OWNER'S WORD" describes it; keep the whole unit output in a file; run one long walk at a
  time). **How the owner wants reports** (the item "REPORT BRIEFLY"): one short summary a merged step with where it is seen
  and a picture of a new screen, a worker's decision as a selectable prompt with pros and cons, nothing in between; "keep
  it simple" for every screen (D-21). **Keep five workers running** (the item "Five workers"); the next to brief as places
  free: DA4d (ask first: rows added and deleted on a source in use), DA4c3 (own columns from picks, the full formula
  language; it replaces the window DA4j makes plain), DA4e in parts, DA5 (ask first: the mark while presenting), then DA4f,
  DA4g, DA6 to DA10. **Standing, learnt today**: a review of a step that changes the row of tools of a data source's page
  runs the blocks DA3a, DA3c1, DA3c2, DA3h and DA4h; `main` moves every half hour, so have the worker merge `main` and
  merge within minutes of its report; `.claude/rules/data-page.md` is at 199 of 200 lines (DA4j, DA3d3 and DA4a3 must
  split it: tell whichever reports first); decision numbers: the second block 9200 to 9399 (9200 to 9207 DA4j, 9208 to
  9229 DA4a3); a read of the main artifact costs about 40,000 tokens (a publish after your own last publish needs none);
  never load a settings or reference skill whole into the coordinator's context for a one-line change.
- **THE STATE AT 07:50 UTC on 22 December**: merged today DA4i, DA4b2, DA4h, DA4c1. In review: #673 (DA3p2d's first part;
  the long walk runs; its worker merges `main` once more for the meeting point in `pgCells`). Building: DA3p2d's second part
  (ready in its worker's copy; told to leave `pgLink` to DA4j), DA3d3 (`session_01AxkzwX5fkYRJJGi7cksAtE`), DA4a3
  (`session_01Axkzwaq7zxmDTf3rrmk8US`; measures and design accepted; section 17 has no objection to the formula reader's
  seven figures), DA4j (`session_01AxkzwXfzzYyPi2Gzjr1epu`). Section 17 (its coordinator `session_01AxkzwY17CM9cjqHhZkTAW8`):
  FX7 rewords the editing screen's button (the owner: "Reword it"); FC1 may start. Places free for new workers: one; next
  to brief: DA4d (ask first: rows added and deleted on a source in use), DA4e, DA5 (ask first: the mark while presenting).
  The owner asked at 07:45 UTC whether decisions are kept in a document, not in memory: they are, here, after every step.
- **REPORT BRIEFLY (the owner, 22 December 2026, about 07:05 UTC)**: "Do not create so much text and waste tokens. Your job
  as a coordinator is to follow what workers are doing and their job. Once a worker finishes their work, give me a brief
  summary of what is accomplished here. If any worker has any decision to be made, present it here. Don't copy and keep
  giving text". So: to the owner one short summary a merged step (where it is seen, a picture of a new screen), a worker's
  decision as a selectable prompt, and nothing in between; a notification that needs nothing of the owner gets one line.
  **Found in review, 07:15 UTC**: the walk's block "The file's acts on a data source's page (plan step DA3c2" fails on
  `main` since DA4i (Copy… joined the row of tools; the coordinator did not run that block in DA4i's review): DA4c1's worker
  mends it in #684. **A review of a step that changes the row of tools of a data source's page runs DA3a's, DA3c2's and
  DA3h's blocks.**
- **THE COORDINATOR MERGES BY ITSELF SINCE 06:25 UTC on 22 December** (the owner: "add the permission rule so you can merge
  without asking"): `.claude/settings.local.json` in the coordinator's checkout (not committed; gone with the container: write
  it again) allows `Bash(gh api -X PUT repos/dtckit/dtckit/pulls/*/merge *)`; the command must begin with `gh api` (no `cd`
  before it) and is pinned to the reviewed head with `-f sha=`. Workers have no such rule. The item below is history.
- **MERGES NEED THE OWNER'S WORD, EACH ONE (22 December 2026)**: this session's permission check refuses a merge into `main`
  (`gh api -X PUT …/pulls/<n>/merge`) until the owner approves that very command; the owner approved #677 and #687 one by one
  and asked "Why are you not merging pull requests that have been completed?": told why (the review of about 40 minutes each,
  `main` moving every half hour, and this approval), and that a permission rule for Bash in the owner's settings would lift it;
  the coordinator never changes permission settings itself. So: review, have the worker merge `main`, check a fresh build equals
  the head, call the merge pinned to that head (`-f sha=<head>`) as the turn's last call, and say in words what it does.
  **The state at 06:20 UTC**: DA4i merged; DA4b2 (#683) reviewed and passed, its worker merging `main`; DA4h (#686) blocks
  passed, unit tests running; #673 (DA3p2d first part) and #684 (DA4c1) queued for review; DA3d3 building
  (`session_01AxkzwX5fkYRJJGi7cksAtE`, Fable; the owner chose "Open on the charts" for Make a dashboard; the assistant's
  dashboard from a description with its own rows is left, to decide). **Known on `main` since FX6 (#689), section 17's, told
  to its coordinator**: `tests.test_grid` (check-grid part 7: `PORTAL.land` stands in the stretch the check reads for
  `gridWith`) and `tests.test_sections` (the keep's text). **For section 17's FC1** (the Formula card moved to a shared file):
  write to its coordinator when DA4b2 and DA4c1 are both merged. **The review's script** is written again:
  `review.sh <worktree> <log> <a block's first line>…` (build and status, tokens, thirteen Node checks, the guide, the test
  build, each block from its first line to the next block's first line, the unit tests); it lives in the scratch folder and
  goes with the container (a restart at 05:45 UTC kept it). A read of the main artifact brings about 40,000 tokens into the
  session: read it once before each publish, no more.
- **Five workers (the owner, 22 December 2026, about 04:40 UTC: "I want at least five parallel sessions running, and I expect
  you to carefully manage all worker sessions' activities"; it replaces D-14's "up to three")**: keep five running; when one
  merges, start the next step at once. Running: DA3p2d `session_01AxkzwYi1p4vnnb12KujGK8` (Fable), DA4c1
  `session_01AxkzwaUCfMgw2aLQw4h6r7` (Fable), DA4i `session_01AxkzwafADYuVp3vjkqao8F` (Opus 5.5 high), DA4b2
  `session_01AxkzwabTyGf142dEbVJWi4` (Opus 5.5 high), DA4h `session_01AxkzwYWRo9MTX7sTxXDNAa` (Opus 5.5 high). **How they are
  kept apart**: each brief names the others' functions ("Shared files, and who else is in them"); all five meet in
  `templates/views/data.js`, `templates/shell/documents.js`, `templates/sources.js` or `templates/grid.js`, each in functions
  of its own, and every one conflicts in `site/` with whichever merges first: **merge them one at a time, tell the other
  four at each merge to merge `main` and rebuild**, review the smallest first. A check-in is scheduled for 05:54 UTC
  (`trig_019sp3ivCAPq6tffUivteh56`). Next to brief as places free: DA4c2, DA4c3, DA4d (ask first: rows added and deleted on
  a source in use), DA4e (cut in parts), DA5 (ask first: the mark while presenting).
- **Three workers run since 04:38 UTC on 22 December** (the table "Where the steps stand"): DA3p2d (the second coordinator's),
  DA4c1 and DA4i (this coordinator's; their briefs were read from the branch `claude/data-coordinator-3`, because the
  coordinator's documents pull request #677 could not be merged from this session: **a merge into `main` was refused by the
  session's permission check and waits for the owner's word**; until then nothing of the coordinator's is in `main` after
  #676). Decided by the coordinator for DA4c1, no question asked (D-18 answers them): the count of edits is cells changed,
  rows and columns deleted or inserted since the newest file; a small file's source in use keeps Edit the data as today
  (never remove a capability) until DA4d's marked corrections; a draft past the sheet's limit shows the button greyed with
  its reason until DA4c2. The pictures for the owner are taken by the coordinator at review, from the worker's branch
  served locally; no picture is committed. **Decision numbers**: 9164 to 9171 DA4c1, 9172 to 9179 DA4i; 9180 to 9199 are
  all that is left of the data build's block: ask `docs/adr/index.md` for a further block before DA4d.
- **THE OWNER'S PRIORITY FOR THE THIRD COORDINATOR (22 December 2026, about 05:10 UTC; it wins over the order written in the
  item below)**: "Can you start a new coordinator and hand over the existing worker session to the new coordinator rather than
  wasting time? For the new coordinator, I would like to prioritize editing the existing source file, the data source from the
  source file, and copying, and then the remaining pending steps." So, in this order: **(1) editing a data source that came from a
  file** (D-18: the draft state, any cell edited, rows and columns deleted, cleaned freely while nothing draws on it; once in use,
  careful edits as marked corrections with what draws on it named; a newer file on an edited draft asks "Replace" or "Keep mine"
  with the count; a formula in any cell up to the sheet's limit, a column of one's own past it): brief it as DA4c cut in short
  parts, the draft's direct editing first, on Fable, **at once, beside the running DA3p2d** (its second pull request touches the
  grid's read mode and the store: name the files each may touch); **(2) Copy a data source** (DA4i, D-17: "A free sheet" or
  "Another file source" chosen at copy time; the copy stands on its own), beside it where the files do not meet; **(3) then the
  rest**: DA3p2d's two pull requests as they come (#673, the store's mends, is a draft, its report due), DA4b2, DA4h, DA4d's marked
  corrections for a source in use, DA4e, DA4f, DA4g, DA5 to DA10. **The running worker is handed over**: DA3p2d,
  `session_01AxkzwYi1p4vnnb12KujGK8`, was told at 05:10 UTC to report to the third coordinator. **Say with every report where a
  change is seen on screen, and send a picture of each new screen** (the owner, D-17: "I don't see any real physical change").
- **THE HANDOVER, 22 December 2026, 03:35 UTC (the owner chose "After DA3p2c and DA4b merge"; D-16). Read this item first.**
  The second coordinator (`session_01AxkzwXmNSnLKWiAv7BRyHJ`, branch `claude/data-coordinator-2`) hands over at about
  660,000 tokens of context. **Where things stand**: `main` holds DA0 to DA3h, DA3c4a to DA3c4d, DA3d1, DA3d2, DA3e, DA3p1,
  DA3p2a, DA3p2b, DA3p2c, DA4a1, DA4a2, DA4b and DA4g1 (32 steps); the last data merge is DA4b, c2557c0 (#666). **One worker
  is running: DA3p2d**, `session_01AxkzwYi1p4vnnb12KujGK8`, on Fable, branch `claude/da-da3p2d`, started 03:25 UTC; it
  builds two pull requests (the store's mends first: a save that changes no row writes the head alone, `typed` and `sheet`
  cut in parts, Download at any size; then the grid, the acts, a dashboard's opening and the line of what the app handles)
  and was told to report to whichever session last wrote to it: **the next coordinator writes to it at once** ("I am the
  data build's coordinator now, session …; report to me") and expects one question from it for the owner: the wording of
  the line that says what the app handles (D-9; propose it as a selectable prompt with the measured figures). No check-in is
  scheduled. **The work in order**: (1) review and merge DA3p2d's two pull requests; (2) brief and start **DA4i** (Copy a data source, the owner's new requirement of 22 December: D-17), **DA4b2** (a click
  in the sheet inserts the cell's name while a formula is typed in the bar; small; Opus 5.5) and **DA4h** (a dashboard
  chart's own typed figures become a small sheet in the Data Factory; needs the handmade sheet, now built; removes the
  guard's entry `chart-figures`); (3) **DA4c**, reshaped by the owner on 22 December (**D-18: a file's source is edited freely while nothing draws on it, carefully once in use; a newer file on an edited draft asks**): the draft state and direct editing first, then your own columns from picks and a typed column kept by the row's ID (Fable; cut it in parts), then **DA4d** (the marked corrections and the list of steps for a source in use; ask again only the question on rows added and deleted on a source in use), DA4e, DA4f, DA4g; then DA5 (ask: the mark while presenting),
  DA6 (ask: the three outcomes), DA7, DA8 (ask: which lists first), DA9 (ask: who sees how sources relate), DA10; until the
  owner says "I want a review". Up to three workers at once where their files do not meet (the owner, D-14); a step with
  new rules or deep reach on Fable, a simple one on Opus 5.5 at high effort (`model: "claude-opus-5-5"`, `effort: "high"`);
  if Fable stops for want of credit, Opus 5.5 at high effort carries on from what is pushed.
- **What the second coordinator learnt, for the third** (each cost time once):
  1. **One link for all** (the owner, 21 December): after each merge update only the main artifact
     https://claude.ai/artifact/6U1MCtC7kwLZYehUKNJ8RF ("Where the owner looks at a step" below says how); a publish is
     refused when section 17's coordinator published since the last view: Read two lines of the saved copy the refusal
     names, check it holds nothing `main` lacks (it is a build of an earlier `main`), then publish the same file again.
  2. **A walk is checked by its last lines**, never its counts: "Block passed" after the last block; a crash shows as
     "Node.js v…". An extra block's end marker must be the next block's own first line (the script below finds it).
  3. **Timing under load**: with two walks or a unit run beside it, one check may fail that passes alone twice (N15c's
     "from the file", DA3e's dark card, `test_load`, `test_split`): rerun that block alone before sending a step back.
  4. **After `git checkout -B <branch> origin/main` push with `git push -u origin <branch>`** (a bare push sends nothing).
  5. **A worker may miss a message**: when its report contradicts an answer sent, send it again; when its report says a
     check passed, run it; ask every worker to push after every commit (unpushed work is lost when credit ends).
  6. **Main moves every half hour** (section 17 merges often): a reviewed pull request is often in conflict in `site/`
     alone by the time the review ends; the worker merges `main` and rebuilds (two minutes), the coordinator checks a
     fresh build is equal and merges; the review is not run again for a `site/`-only merge.
  7. **Section 17's coordinator can be written to** (`session_01Axkzwa9QKeJzBVSHkBQuX4`, `send_message`), and writes back:
     tell it what a data step changes in files its workers touch (`templates/ingest.js`, `templates/formula.js`), and
     confirm with the owner by a selectable prompt before acting on a choice it relays.
  8. **Known to fail on `main`, not the data build's**: `tests/test_budgets` (dash.addBlock: cube0 and sums 18 over a
     ceiling of 16, since section 17's OB455); `tests/test_split` and `tests/test_load` by timing.
  9. **Small things owed, none blocking**: DA3e's check "in dark the card is the dark panel" reads a colour 300 ms after
     the theme is set (bring it to a wait); `templates/shell/archive.js` still says "The upload icon of a page takes its
     file"; "N rows pasted." has no French or Spanish; DA4a2's screens were not looked at by the coordinator in light, dark
     and at 390 px (its 13 walk checks passed): look once, with DA3p2d's review.
- **The review's scripts** (in the second coordinator's scratch folder, gone with it; write them again from this): a
  worktree of the worker's branch (`git worktree add --detach <dir> origin/<branch>`), `origin/main` merged in (where only
  `site/` conflicts: `git checkout --theirs site/`, rebuild, commit; else back to the worker), then in order: `python3 -m
  engine build` and `git status --porcelain` empty; `python3 tools/tokens.py --check`; `node tools/check-<name>.mjs` for
  core, register, bringin, sources, grid, profile, ledger, help, parts, workspace, store (and cells, history, canvas,
  tables, figures, deckfile where the step reaches them); `node tools/make-guide.mjs --check`; `python3 -m engine build
  --test`; a link `node_modules` to the main checkout's (after `npm ci` there); `node tools/check-block.js "// ---- A data
  source's own page (plan step DA3a" "// ---- the walk's end"` (about 35 minutes); the step's extra blocks, each from its
  first line to the next block's first line; `python3 -m unittest discover -s tests` (about 12 minutes). About an hour a
  review; two can run side by side in two worktrees.

- **The second coordinator (21 December 2026, 14:55 UTC, to 22 December, about 03:40 UTC; what follows in this section is its record and the first coordinator's, kept as history)**: `session_01AxkzwXmNSnLKWiAv7BRyHJ` ("Madav Studio data build coordination (2)"), on the
  separate account, running on Opus 5.5. Its branch: **`claude/data-coordinator-2`** (documents only: the briefs and this file;
  restarted from `main` after each of its pull requests merges). It pushes to no other branch. It took over from
  `session_01AxkzwZ1qd4m1QBsVYvgsRW` (the first coordinator, on Fable, branch `claude/nice-thompson-9a0le3`; 20 December 04:00 UTC
  to 21 December 14:50 UTC), on the owner's word of 21 December ("Yes and start new co-ordinator"). **The fix worker of the
  first item below** (the Present window's list offering data sources' pages) was started by the first coordinator on the branch
  `claude/da-da3c4d`, told to report to this session; its session is `session_01AxkzwYnn4BS1s2pFT3GMfq` (in the table of steps).
- **The owner speaks with the coordinator only.** The coordinator starts, watches, reviews and merges the workers.
- **Workers**: one session a step, branch `claude/da-<step>` (lower case), started from `main`; **the model is chosen a step**
  (the owner, 21 December 2026, 00:20 UTC: "Wherever there is no need for Fable, if the build is simple, do not hesitate to use Opus so that we can save some Fable credits"): Opus (`create_session` with `model: "opus"`) where the build is
  simple and mostly mechanical, Fable where a step brings new rules or reaches deep into the core engine; the table of steps
  names each worker's model from DA3c4b on. This replaces "Fable for every step" of DA0's answers.
  **If Fable runs out of credit (the owner, 21 December 2026, 05:35 UTC: "If Fable runs out of credit, shift to Opus 5.5,
  high, and continue")**: a step that would run on Fable is started on Opus 5.5 at high effort (`create_session` with `model:
  "claude-opus-5-5"`, `effort: "high"`); a Fable worker that stops for want of credit (its `get_session` shows a turn that
  failed, or `rate_limit_info` no longer `allowed`) is carried on by a new worker on Opus 5.5 at high effort, on the same
  branch, from what is pushed there (`source_revision` the branch, the same brief, told what is done and what is left); the
  build never waits for Fable. The coordinator's own session cannot change its model from inside: the owner switches it
  (`/model`), and the next coordinator is started on Opus 5.5 at high effort. The rules they work by:
  `docs/briefs/DA.md`, "How a worker works with the coordinator".
- **Other sessions work on the same repository** (the slides round on the other account, and whatever the owner starts): they cannot
  be messaged. What they must know is written here ("Steps built": what each data step changed in shared files).

- **MENDED by DA3c4d (#621, 21 December 2026, 15:51 UTC): the fault below is gone; kept for its record.** A fault of the data build on `main`, found by the session's full walk (21 December,
  12:00 UTC), not yet mended.** The Present window's list of slides offers data sources' pages as pages to present. On the
  test page (`#operations`, the button `#pz-menu`) the list holds 29 rows where the walk expects 24: after the 24 pages come
  `data-k-budget`, `data-k-inc`, `data-k-team`, `data-k-plan`, `data-k-chr` (not `data-k-chargeback`). The walk's check: "slide
  list: every page of the portal has a tick box and arrows to move it; the section's pages are ticked" (`tools/check-served.js`
  about line 745, in the first block, which cannot be run alone). The rule it breaks: a data source's own page is no page to
  present or download (`isPage` in `templates/shell/head.js` leaves the view `data` out; DA3a, decision 9023). Where to look:
  the routes of the portal's own sources are made twice (`srcRoutes` in `templates/shell/documents.js`: as the shell is
  read, and again in `begin0` of `templates/shell/shared.js`, for blocks that stand after the script: DA3c4a); the one made at
  the first call is left out, the ones made at the second reach the list, so whatever takes in a route added after the
  shell was read does not ask `isPage`. In the app as the owner opens it the Budget's route (`data-k-budget`, DA3c4b) is
  made the same way: check whether "Budget" shows in its list of slides. **Start a small worker for it at once** (a fix
  after a merge is a new worker; Opus is enough): the mend in the app's code, a line in DA3c4a's walk block that holds the
  list free of every `data-` route on the test page and on the app's own page, and the first block's check passing again.
- **The session's full walk did not finish, said plainly.** It ran 90 minutes on `main` at e75695b and reached line 13,965 of
  about 31,400 of `tools/check-served.js` (1,518 checks passed, 2 failed) when the time a background command may run here
  ended; a whole walk now takes about three hours in a session's container, more than the two hours a command may run. The
  two failures: the one above, and "Both slides move: quick presses leave one slide, fitted …" (the slides round's block,
  known to fail by timing). What was walked on the final code today: the first 45 per cent in that run; from "A data
  source's own page (plan step DA3a" to the walk's end with every merged step (the last on DA3p1's head, all of today's
  steps in it); every older block a data step changed, each alone. **Not walked whole today: the middle (from "Charts on a
  slide stay live (plan step S14" to DA1a's block).** To close it: start the repository's GitHub Actions workflow by hand
  (`.github/workflows/checks.yml` runs the whole walk with no such limit; the owner can press it), or run the walk in two
  halves with `tools/check-block.js` and the longest time a command may take.
- **FABLE IS BACK (the owner, 21 December 2026, about 21:40 UTC: "I have Fable credits back. Feel free to use Fable wherever the build complexity is high")**: a step with new rules or deep reach (DA3p2c, DA4a2, DA4b to DA4f, DA6) starts on Fable; a simple one on Opus 5.5; the running Opus workers finish on Opus. The record of before: **FABLE WAS OUT OF CREDIT until 23 December 2026, 11:00 UTC** (both Fable workers stopped at about 16:55 UTC on 21 December: "You've hit your Fable limit"). By the owner's rule every step goes to Opus 5.5 at high effort (`model: "claude-opus-5-5"`, `effort: "high"`) until then; a stopped worker's pushed work is carried on by a new one on the same branch (`source_revision` the branch). Workers' unpushed work is lost when they stop: tell every worker to push after each commit.
- **THE CLEAN POINT, 21 December 2026, 09:35 UTC: everything is merged, no worker is running, no check-in is scheduled.**
  `main` holds DA0 to DA3h, DA3c4a to DA3c4c, DA3d1, DA3p1 and DA4g1 (22 steps). The coordinator hands over here, as the
  owner chose. **The next coordinator's work, in order**: (1) DA3p2's brief and worker (a source kept in parts first, with
  the true-reason sentence; D-11), cut in short parts; (2) DA3d2's brief and worker (D-10, D-11; its list is under "Steps
  built", DA3d1); (3) DA3e (a column's card, Make a chart; `chart` and `collect` on for Data where built); then the sheet
  engine DA4a to DA4h with D-6's thirteen requirements (DA4a cut in parts; before DA4d's brief the question on rows added
  and deleted on a file's table), DA5, DA6, DA7, DA8, DA9, DA10, until the owner says "I want a review". Open for the owner
  and not the data build's: `tests/test_split` and two tests of `tests/test_objects` fail on `main` (the slides round's).
- **At 700,000 tokens (21 December 2026, 05:25 UTC): the handoff is fully up to date, and the owner chose "Finish these three,
  then hand over"**: the coordinator reviews and merges DA3c4c, DA3p1 and DA3d1 in this session, keeps this file current after
  each, and at that clean point (everything merged, nothing running) gives the owner the prompt for the next coordinator
  (a record of that handover; since decision 5575 the coordinator starts the next one itself). No further worker is started from this session unless the owner says so; DA3p2's and
  DA3d2's briefs are the next coordinator's first work (what each must hold is in the table of steps and in D-9, D-10).
  The other choices were to compact now and carry on, or to hand over at once. To spend less of the window, the
  coordinator's records are batched: one pull request a merged step, and a record between steps is committed and pushed to
  the coordinator's branch without a pull request (it merges with the next one), because each pull request of its own
  brings about 6,000 tokens of automatic notices back into the session. **The review's scripts** live in this session's
  scratch folder and end with it; a next coordinator writes its own from "How the coordinator runs a step": a script that
  builds, runs `tools/tokens.py --check`, the eleven Node checks, the guide and `check-block.js` from DA3a's block to the
  walk's end, and a second working copy (`git worktree add`) so that a second review can run beside a long one.
- **This session's window is 1,000,000 tokens since 23:00 UTC on 20 December** (the owner typed `/autocompact 1M`: "Auto-compact
  window for Fable 5.2 set to 1m tokens"; `get_session` then gave `context_usage.max_tokens` 1,000,000). So the owner's wish "a very
  detailed handoff at 700k and 800k" holds again as written: at 700,000 this file is brought fully up to date and the owner told, at
  800,000 the coordinator stops at a clean point (replaced by decision 5575: 60% and 70%, and it starts the next one itself). What follows is the record of before.
- **This session's size, and the next coordinator (20 December 2026, 22:10 UTC)**: the owner asked whether the coordinator can
  change its context to 1 million. It cannot from inside: this session's window is 400,000 tokens (about 308,000 used then; it
  is summarised by itself at about 367,000), while the workers it starts run with 1,000,000. The owner's earlier wish "a very
  detailed handoff at 700k and 800k" cannot be reached here, so its purpose is kept instead: **this file is brought up to date
  after every step and every answer of the owner** (37 times on 20 December). **Put to the owner and answered about 22:50 UTC: "Stay in this session"** (the
  other choice was a new coordinator session once DA3b3, DA3c4a and DA3h are merged); see D-7 for how the owner can set the
  window to 1 million alone. The owner also asked whether observations, discussions and
  agreements are kept in documents and not in memory: they are, in the sections "Captured from the owner" (D-1 to D-6, the
  owner's words, the questions asked and the answers), "Questions waiting for their step", "Where the steps stand", "Steps
  built", each step's brief (`docs/briefs/`) and `docs/plan-data.md` (A6 to A8). The data build's observations are kept
  **here**, not in `docs/observations.md`, which the slides round edits at the same time; a later session may copy them there
  when both rounds are at rest. The review's scripts live only in the coordinator's scratch folder; their recipe is "How the
  coordinator runs a step".

- **After a compaction, read again before anything else (the owner, 20 December 2026, about 22:15 UTC)**: "I want you to write
  instructions globally and for this project: every time a session compact is done, before doing anything, session agents will run
  through these documents and brief the entire history so that they start working with a good understanding of the session and the
  worker sessions. Ask me questions if it is not clear, or recommend to me if there is a better way to do it." Asked with pros and
  cons: "Rule plus automatic reminder"; "A few lines each time". Built at once (documents and the project's settings, no app
  code): the steps stand once in `.claude/after-compact.md` (read the round's handoff and the brief again; check the branch, the
  pull requests, the workers, the check-ins and the notifications; what is true wins, the handoff is corrected first; a few lines
  to the owner; carry on); the app hands that file to a session by itself after every compaction (`.claude/settings.json`, the
  `SessionStart` hook with the matcher `compact`); `CLAUDE.md`'s opening lines name it; the rule is in `.claude/rules/checks.md`
  and in full in `docs/reference/checks.md`; `docs/briefs/DA.md` says it for the workers. **It acts in every session of the
  repository once merged, the slides round's too** (that round cannot be messaged: the reminder itself tells its sessions, and
  names `docs/handoff.md`). A worker started before the merge has it once it merges `main`. **Globally** (the owner's other
  projects) no session can write it: the owner was given the sentence to paste into the personal preferences of the app. The owner, about 23:00 UTC: "Four rules of reading context document when compact should apply even
  when I, as a user, manually do compact also": it does (the reminder acts after the app's own compaction and after the owner's
  `/compact` alike) and the rule's words now say so. **Proved at 23:00 UTC**: the owner typed `/compact` in this session and the
  reminder arrived by itself with the file's text; the coordinator read this section again, checked the branch, the pull requests,
  the workers, the check-ins and the notifications, and told the owner where things stood before carrying on.

### The owner's words in this session (20 December 2026)

1. The opening message (the end of this file): build on, one step at a time, each checked and merged when its checks pass, the next at
   once, until "I want a review"; each step reported in plain words with what to try and where; stop at a clean point when the session
   grows long and give the prompt for the next session (replaced by decision 5575: it starts the next one itself).
2. "I want you to understand thoroughly and act as a coordinator, and break your plans into multiple steps. Each step will be developed
   by one worker session, which you will monitor, review, and merge into the worker session's pull request. I will interact with you,
   and you will manage the worker sessions."
3. "When your context hits 700k and 800k, I want you to draft a very detailed handoff. This handoff needs to be updated very frequently
   ... Ask me if you have any questions."
4. "Remember, there are other sessions working on the same repo, so work on your own branch and make sure to manage the conflict while
   merging to main."
5. "Every time a worker session finishes, give me a short summary on what has been accomplished and where I can check in the
   application. Also, I don't want worker sessions to be very, very long." So: a short report after **every** worker (what was done,
   where to look in the app: the screen, the clicks, the preview's link), and every M or L step is cut into parts of one short
   session each ("The cut of the steps" below).

### Captured from the owner, 20 December 2026: the name Data Factory, and no duplication with dashboards (D-1)

The owner, while DA0 was being built: "I want to make sure that we are not duplicating the same topic in related data, dashboard, and
data source. I would like to call this Data Factory. This capability, like we call slide presentation and dashboards, this one will be
called Data Factory. I want to make sure we are not duplicating the same thing in Data Factory and dashboards." Also: the order of the
steps stays as planned ("Keep this order").

What it touches (the coordinator's reading; the owner's answers are written under it as they come):
- **The name**: the capability is **Data Factory**, as Dashboards and Presentations are named. Where the name shows (the home's kind,
  the phone's tab bar, Admin Control's third column) and what one thing in it is called (a data source, the owner's word of 13
  December) are asked.
- **What stands twice today or would after the plan**: the list of sources (the window Your data sources, and the home's kind);
  a source's acts (Newer file, Watch a folder, the drive, Column kinds, Add a column, Link with another file, Edit the figures) on a
  dashboard's tools, in Your data sources and, by the plan, on the data source's page; the rows of a file (a dashboard's "N records"
  window and the data page's grid); what is off in the data (About this data's Quality on a dashboard, and the data page's checks and
  health); a column's facts (About this data's Dictionary, and a column's card).
- **Standing rules it meets**: "Never remove a capability already built" and "When the owner says remove, ask each time how far"
  (`CLAUDE.md`); the owner's rule of 14 December ("a folder or an upload belongs to a source (a data file), never to a collection of
  tiles"). Moving an act from a dashboard to the Data Factory keeps the capability, once; each move is the owner's choice.

**The owner's answers (20 December 2026, selectable prompts) and what follows from each: binding for every step from DA1 on.**

| Asked | Answered | What follows |
|---|---|---|
| Where the name shows, and what one thing is called | "Data Factory; a data source" | the place is **Data Factory** everywhere it is named: the home's kinds (Dashboards, Presentations, Data Factory), the phone's tab bar, Admin Control's third column, Help. One thing in it is **a data source** (New > New data source). In code the ids stay `data` (the surface, the kind, the route `#data-<id>`). Told to DA0's worker for the column's head |
| Where the acts on data live (Newer file, Folder, Drive, Column kinds, Add a column, Link with another file, Edit the figures) | "Data Factory only" | they live on the data source's page, once. **A dashboard only reads**: it keeps one button, "Open in Data Factory", and says which file its figures come from. Each act moves in the step that builds it there (DA3: all of them move with their windows as they are; DA4 turns Column kinds and Add a column into steps; DA9 grows Link); none is lost, none stands twice |
| The window Your data sources | "It becomes the Data Factory" | one list: the Data Factory on the home. The New menu's line opens it. What the window does (Upload, Folder, Drive, Used on, Older sources, Remove) is on each tile and its page. In DA3; whether the window's code is deleted from the codebase is asked then (`CLAUDE.md`: "remove" is asked each time) |
| About this data on a dashboard against the Data Factory's facts and checks | "Facts and checks in Data Factory" | column facts, checks and health are shown in the Data Factory only. **About this data stays exactly as it is today** (no new facts), reads the same rules (`PORTAL.profile`), and gains a link "Open in Data Factory" (DA3, when the page exists). The mark on a chart points there too (DA5) |

**The two-way engine (the owner, the same day)**: "A user can create a dashboard by uploading a file, so that file becomes a data
source, or a user can load raw data into a data source. A dashboard can be created out of that raw data source, so it's a two-way
engine. A data source can feed to a new dashboard, or when the dashboard is created using a data file, that file becomes a data
source. Are we on the same page?" Yes, and it is the plan's "a source and its dashboard" (DA3): (1) New dashboard with a file: the
file becomes a data source in the Data Factory and the dashboard is drawn from it (as today, a page from a file is the source's
record; nothing is carried twice); (2) New data source: the source alone, and "Make a dashboard" on its page makes one, or several,
from it. One Bring in window serves both ways; one source can feed many dashboards and slides.

**A caution the coordinator gave the owner**: another company sells a product whose name ends in the same two words. The name is the
owner's own for this capability and the names check (`tests/test_names.py`) does not list it; nothing in code or words may name that
company or its product.

### Captured from the owner, 20 December 2026, about 19:30 and 19:55 UTC: the best of a spreadsheet program inside the Data Factory (D-2)

The owner, as a question first: "like [a spreadsheet program] in Data Factory, are we allowing users to play around with cells,
formulas, and give more flexibility, since we already have that engine developed as part of Tables? What are your recommendations?"
The coordinator answered with three ways and their pros and cons (columns first for sources fed by files and full freedom for
tables kept by hand, recommended; a full spreadsheet on every source; leave as it is). The owner then, in place of choosing a
button: **"I always had this view of making a data factory, data management, and giving the best of [a spreadsheet program's]
capabilities in this data management."**

How the coordinator reads it (to be confirmed by the owner's answers; nothing is built until they are given and the owner says so):
the Data Factory is data management **with** the best of a spreadsheet program inside it, not a list of columns beside one. So the
target is the spreadsheet's feel on a data source's page (type into a cell, formulas, fill down, paste, undo, find and replace,
remove duplicates, split a column, sort and filter, a selection's sum and count, a summary by groups, freeze and hide columns,
number formats, a download with its formulas), built so that it survives a newer file: what is typed is kept as values and rules
(a value typed in a cell as a correction for that row; a formula typed in a cell filling its whole column, as a table of a
spreadsheet program does), never a second engine: the Tables engine's formulas (`templates/canvas/tables.js`: `formula`, `tcalc`,
`tres`), the one grid (`PORTAL.grid`), the one undo (`PORTAL.history`). What already exists: the grid's read and edit modes, sort,
search and a filter a column, Add a column (a formula of two figures only), Link with another file (a lookup), Column kinds, Edit
the figures (plain cells, small or typed sources), the Tables engine on slides and dashboards (formulas in any cell, the fill
handle, filters, groups and subtotals, a spreadsheet file in and out). The questions put to the owner at 19:57 UTC as selectable
prompts: how a cell behaves on a source fed by a file; which capabilities first; when (after the steps now building, or at once).

**The owner, about 20:00 UTC, after the coordinator's answer** (the third message): "I agree with your proposal on allowing this
flexibility on handmade sheets, handmade tables, or handmade columns. Can you propose a proposal which is stable, consistent, and
very powerful, so that even users should feel using [the studio] is better than [a spreadsheet program's] sheet or any data tool,
with all capabilities? Let's use a single engine. If there is more to be added, let's upgrade the existing table engine. Propose
to me your best."

**The proposal** was written as a page in the owner's design system (Madav; its tokens and fonts, read from the owner's design
system artifact "Madav") and created as an artifact of its own, private to the owner: **"One sheet engine",
https://claude.ai/artifact/2SLobcFgjtE1YqwSBDyLrn** (slug `0ba2efeb-4066-40fd-9747-e7415391d3f3`; its source is not in the
repository: read it with the artifact tools). What it says, in short:

- **One engine**: the table engine of slides and dashboards (`templates/canvas/tables.js`, `tabletools.js`: 27 functions today,
  from SUM to XLOOKUP, SUMIF, IFERROR, TEXT, DATE; filters, groups, lists and ticks in cells, colour by value, a spreadsheet
  file in and out) becomes the one sheet engine; its formula rules move into one file read by all three surfaces; the one grid
  (`PORTAL.grid`) is its screen for large tables; never a second engine. A slide's table and the Data Factory's grid share the
  engine first; one screen for both is a later step taken with the slides round (the screen is theirs).
- **Three levels of freedom**: a handmade sheet or table (everything: any cell, any formula, the fill handle, paste, rows and
  columns added and moved, formats, lists and ticks); a handmade column on a file's table (a formula for the whole column by
  column names, or values typed row by row kept by the row's ID; one cell may differ, marked); the file's own columns (read and
  corrected as a kept step, the file never touched; a correction whose cell the file has since changed is said under Needs
  attention).
- **Stable**: three layers (what the file gave; the kept steps in order; what shows); a row known by its ID, proposed from the
  profile; a newer file plays the steps again and says what could not be played; one undo; a formula is data, never a script;
  the rules checked without a browser, with a speed check on a large table, and the slides' table checks on every step.
- **Powerful**: the whole formula language in the Data Factory, a formula bar, more functions (IFS, SWITCH, SUMIFS, COUNTIFS,
  AVERAGEIFS, MEDIAN, RANK, TRIM, UPPER, LOWER, SUBSTITUTE, FIND, TEXTJOIN, YEAR, MONTH, WEEKDAY, EOMONTH, DATEDIF, a running
  total, a share of the total); a handmade sheet up to 5,000 rows by 200 columns (the engine's `BOOK` limit today; Edit the
  figures is 60 by 12); the cleaning steps (DA4); Summarise (a pivot) as a live table; a lookup from another source by its key;
  a download as a spreadsheet file with formulas; a chart from chosen cells.
- **Left out on purpose**: macros and scripts; several tables on one sheet (tabs in one source later, if wanted); merged cells
  in data; cell by cell formulas on a file's table (a column's formula there, single cells set apart); typing together.
- **The order, seven steps in the place of DA4 and DA7**: (1) a handmade sheet is a real sheet, with the right panel's first
  cards; (2) formulas by clicking, the formula bar and the larger list, on all three surfaces; (3) handmade columns on a file's
  table; (4) corrections and the list of steps (the plan's DA4); (5) working the sheet (totals of chosen cells, freeze, resize,
  formats, colour by value, lists and ticks on the large grid); (6) Summarise and look up; (7) out again. Then DA5, DA6, DA8,
  DA9, DA10 as written; the form and the history of a hand-kept table stay as the rest of DA7.
- **Its three decisions, the recommended first**: what comes first (the handmade sheet; or corrections and steps); may a file's
  own cell be corrected in place (yes, as a kept and marked step; or the file's columns stay locked); when (after the Data
  Factory's cleanup: DA3b2, DA3b3, DA3c4, DA3d; or now, beside it).

**The owner, about 20:22 UTC, on reading it** (the fourth message): "I am aligned with your proposal, just that on the editable
cells, when a user clicks on it (like slides and dashboard), show the right bar in the same format, where the user can see more
details on what more the user can do, like a format option in [an office program]. Keep the user experience great, with
simplicity, and avoid the user typing. Do your best for the user to select, click, and use the functionality."

How the coordinator reads it, and what was added to the proposal's page at once (its second version): **the right panel**, the
one panel of slides and dashboards (`PORTAL.panel`, the one card table), opens on a click of a cell, a column or some cells, in
the same place and format, with cards of things to click (Format, Formula, Sort and filter, Clean, Steps, Rows and columns);
**select and click, hardly any typing**: a formula is built from picks (what it does chosen from cards in plain words, its
columns chosen from a list or by a click in the sheet, the first rows shown before it is accepted), a format is a tile, a value
is chosen from a list in the cell, a tick or a calendar, cleaning is proposed by fixed rules over the profile with a preview and
one click; typing a formula stays possible in the formula bar and is never the only way; a correction is the one place where
typing is the natural way. "Aligned with your proposal" is read as the three recommended decisions, confirmed with the owner by
a selectable prompt; **nothing of it is built until the owner says so**.

**The owner's answers, about 20:30 UTC (selectable prompts, each with pros and cons)**: the sheet engine: **"Build it, after the
cleanup"** (the go-ahead; its first step starts once the Data Factory's cleanup is merged: DA3b2, DA3c4, DA3b3, DA3d); Upload a
budget: **"Move it to the Data Factory"** (step DA3c4: it stands on the data source's page, the dashboard keeps showing the
budget's marks and has no file tool left). The proposal's other two choices stand as recommended, by "I am aligned with your
proposal": the handmade sheet first; a file's own cell may be corrected in place, as a kept and marked step.

**The steps' names** (written into `docs/plan-data.md`, A7): the seven take the place of DA4 and are **DA4a to DA4g**: DA4a a
handmade sheet is a real sheet, with the right panel's first cards (Format, Rows and columns) and the formula rules in one file;
DA4b formulas by clicking (the panel's Formula card, the formula bar, the larger list of functions, on all three surfaces);
DA4c handmade columns on a file's table; DA4d corrections and the list of steps (`PORTAL.prep`, the plan's DA4 as written);
DA4e working the sheet; DA4f Summarise and look up; DA4g out again. DA7 keeps only the form and the history of a hand-kept
table. **Before DA4a's brief**: read how the panel is built for a slide's table (`PORTAL.panel`, the one card table of
`templates/editor/`, `tools/check-cards.mjs`), because a data source's page has no right panel yet and the panel must be the
same one, never a second; say to the owner what will be visible; the slides round owns `templates/canvas/tables.js` and
`templates/editor/`, so every step that touches them merges main first and runs `tools/check-canvas.mjs` and the tables' walk
blocks.

**The owner, about 20:33 UTC, on the right panel**: "Right sidebar should follow the same format and theme as the house theme,
like it is used in dashboards and slides. Do not create a custom sidebar. Same sidebar, just [Data Factory] data is shown
there." Binding for every step DA4a to DA4g: the one panel (`PORTAL.panel`, the one card table), the house theme, same place,
same cards and controls; only what it shows is the Data Factory's; a step that builds a pane of its own is not finished.

### Captured from the owner, 20 December 2026, about 20:32 UTC: a dashboard only reads (D-3)

The owner: "I am thinking of making a dashboard-only view. Dashboards cannot edit data or modify data. Data modification is
always in Data Factory. Also, I'm planning to remove the upload option in the dashboard. If a user wants to bring in a new file,
upload a new file, or modify a new file, playing with data stays in Data Factory. The dashboard is just a KPI view of playing
data and presenting it. What do you recommend? Make the [planning] for making a dashboard absolutely zero options to modify
data. Provide your thoughts, recommendation, and guidance."

The coordinator recommended it as a rule ("A dashboard only reads. Every change to data, and every file, belongs to the Data
Factory"), with its pros (one place for each thing; safe to present; simpler dashboards; ready for roles) and cons (the quick
start could get slower; fixing a figure takes one click more; nothing built may be lost), two lines drawn (choosing is not
changing: filters, groupings, sorting, a tile's measure and form, saved views and notes stay; slides stay as they are) and a
guard in the checks. **The owner's answers (selectable prompts)**:

| Question | The owner's answer | What it means |
|---|---|---|
| Which form of the rule | **"Yes, keep the one-move start"** | New dashboard asks from which data: a data source picked, or a file brought in on the spot through the Data Factory's own bring-in (the file becomes a data source, the dashboard is made from it at once). Step DA3d |
| A chart's own typed figures on a dashboard | **"Its figures become a small sheet"** | they live in the Data Factory as a small sheet of their own; the chart's menu opens it there. This replaces the answer of 19:25 UTC ("a chart's own Edit the figures stays") **for dashboards**; slides keep typing on the slide. Needs the handmade sheet: a step after DA4a (named DA4h in the plan); until then the entry stays as it is |
| Add a column and Link on a dashboard drawn from another source | **"To the source's page, shared"** | they become that data source's, seen by every dashboard drawn from it; what such a dashboard kept is carried over, nothing lost. Step DA3g |

Also by the rule: Upload a budget and the tools of the portal's own pages (DA3c4, as decided); a file dropped on a dashboard is
not taken by the dashboard (DA3g finds what happens today); a guard (`tests/test_dashreads.py`, DA3g) that fails when a
dashboard's code offers a data act, with an allow-list that names the step removing each entry. **DA3d's questions, answered 20 December 2026, about 21:25 UTC (selectable prompts)**: where one lands after a file is
brought in through New data source: **"On its data page"** (the new data source's page, with a button Make a dashboard; a
source can stay a source; New dashboard still makes one in one move); the Dashboard column of Upload a file, Connect a folder
and Connect a drive in Admin Control: **"A dash"** (their Data Factory switch alone decides, also for the file brought in
while making a new dashboard; the rows' `dashboards` state becomes `none` once no dashboard offers them, which is after
DA3c4b and DA3d; the guard's rule (a) of `tests/test_core_engine.py` and the three cleaners follow).

### Captured from the owner, 20 December 2026, about 21:35 to 21:45 UTC: linking by header, and kind error handling (D-4)

The owner first asked whether observations may keep coming while the tool is looked at ("so that you can review, accommodate
if it makes sense, or recommend an alternative and include that in the appropriate step as part of your build"): yes; each is
written here in the owner's words, answered with a recommendation and its pros and cons, and placed in a step.

**A screenshot of the window Link with another file** (a data source's page: "Link to" Sales, "This page's column" Workshop,
"Is the other page's" Dealer, "219 of this page's 220 values are found on the other page"). The owner: "currently, the pop-up
option gives you all possible pages in the dropdown. I am thinking only the page that is relevant for linking should be shown
so that we don't confuse the user. Assuming everything can be linked, it may take a second more time in validating in the
backend. Keep the performance in your mind. Only allow tables to link if they have common fields, and only those attributes to
be available for the user to pick that can be linked. That way, the user knows what he can link, which page he can link, and
which field he can link, so the user does not make any mistakes. That way, we also control the system by not allowing the user
to link and have messy data. ... Everything we change into the existing engine becomes the core engine, even if it's used in
the dashboard and tiles. If it deviates and creates an issue, highlight it to me. I will make a decision."

Asked how strong a match of values must be, the owner set the rule itself: **"Matching should not be based on the values. The
matching should be based on the data source key field, that is, the header row. Stop me if that is not the logic today. Linking
based on values is always risky. I want a very strong, tight rule like [a spreadsheet program]. Key fields or the header row are
the ones we will link to data sources. A header row may not necessarily be a key field, but linking should not be based on the
values of the columns or rows."** The coordinator said plainly that today's logic is by values (the pair with the most values in
common is proposed; the header only breaks a tie), that rows still meet where the chosen column's value is equal (as a lookup
does), and that Workshop and Dealer, with different headers, are then no longer offered. **The owner's answers (selectable
prompts)**:

| Question | The owner's answer | What it means |
|---|---|---|
| A source that cannot be linked | **"One quiet line"** | it is left out of "Link to"; one small line under the list names those left out |
| The same thing under different headers | **"Rename in Data Factory"** | the data source's page gains Rename a column, kept across a newer file; then the link is offered |
| Must the column be a key on the other side | **"Any shared header"** | any column both have can link; the window says whether it is a key there or repeats |

Then, about 21:43 UTC: "Make sure error handling is managed well. For example, when a user renames, the user may enter a space
in front of it or a space between two words, and then it's not the same. Also, educate the user in an easier way, without
annoying them, about why the files are different: there is a space in front of the name, things like that. Give the best user
experience from an error handling perspective." Taken into the same step: what cannot be seen (spaces, capitals, underscores,
punctuation) never breaks a match; a typed name is tidied, never refused for a space; headers that are nearly the same are
named in the quiet line with what differs and one button that renames; every refusal is one sentence beside the field.

**The step: DA3h** (`docs/briefs/DA3h.md`; decisions 9075 to 9079). **Binding beyond it**: one rule of what can be linked,
`PORTAL.sources.linkable`, by headers and kinds alone; the sheet engine's look up (DA4f) and the rules across data sources (DA6)
ask it, never a second rule, never a look at values. A link made before on different headers stays. **This kind of error
handling is the standard for every later step of the data build** (tidy what is typed, never refuse for what cannot be seen,
say why in one calm sentence with the one click that mends it): written into each brief from DA3h on.

### Captured from the owner, 20 December 2026, about 21:50 UTC: the list is called Data sources (D-5)

The owner: "On the main page, let's rename [it] as "Data Sources," not "Data Factory." "Data Factory" is the name of the
capability. Every source is called a data source. Consider a small change in any one of your upcoming requests." Nothing on the
home is called "Add" (the word in the message as it arrived); read as the home's kind Data Factory. Asked how far (a selectable
prompt), the owner chose **"Everywhere the list is named"**: the home's kind, the phone's tab bar place and the New menu's line
say **Data sources** (French Sources de données, Spanish Fuentes de datos); a sentence that sends the reader to that list says
so too. **Data Factory stays the capability's name**: Admin Control's third column, the button "Open in Data Factory", the Help
where it names the capability, the rules and the code. Ids, the kind `data` and kept values do not change. This refines the
standing choice "The place is called Data Factory". **Given to DA3b3's worker at 21:52 UTC** (it changes the New menu's line
already); its report names it.

### Captured from the owner, 20 December 2026, about 22:00 to 22:10 UTC: thirteen requirements for working a sheet (D-6)

The owner: "I have a few interesting observations. These are not bugs; these are new requirements. List them. They are not a
priority ASAP, but I will leave it to you when to include them as part of your build. These are great user experience ideas,
something that [a spreadsheet program] uses today." The list, in the owner's words, and where each is built (the sheet engine's
steps, `docs/plan-data.md` A7; one list of acts read by the right-click menu and by the one right panel; built once in the one
grid and the one table engine, so slides' and dashboards' tables gain them where Admin Control allows; a layout is a look,
never data, and never changes what a dashboard shows):

| # | The owner's words | How | Step |
|---|---|---|---|
| 1 | "User should be able to hide and unhide a column." | the column's menu or the panel; a chip "3 columns hidden" brings them back | DA4e |
| 2 | "color column or rows for better visibility while the user is playing with data." | a colour tile in the panel's Format card, through `PORTAL.colour`; a look, not data | DA4a (handmade), DA4e (a file's table) |
| 3 | "Select columns (multiple columns with the mouse) or rows, then right-click and play with it. For example, a user wants to color a couple of columns. Select those columns ..., right-click, and give the option to color. Or you can open the right panel to choose the color, but with flexibility to play with data, rows, and columns." | click, drag or shift-click the heads; right-click opens the house's one menu; the panel shows the same acts | DA4a |
| 4 | "Ability to delete a handwritten or manually added column with a right-click or mouse hover whichever is efficient and user-friendly." | both: right-click, and a small arrow in the column's head on hover (a long press on a phone); with the one Undo; a file's own column is hidden, never deleted | DA4a, DA4c |
| 5 | "Ability to filter by color" | the column's one filter gains "By colour" where colours are used | DA4e |
| 6 | "Increase or decrease the width of the column or row, and also auto-adjust like [a spreadsheet program] does" | drag a column's edge, double-click to fit; row height as answered below | DA4e |
| 7 | "Drag and move columns or rows for the user to adjust." | drag a head; rows as answered below | DA4a, DA4e |
| 8 | "Ability to save layout as a variant (more than one variant)." | the Saved views dashboards have, grown to a data source's page: hidden columns, order, widths, colours, the rows' own order, sort, filters | DA4e |
| 9 | "I think, on the rows, give one column like [a spreadsheet program] > Ability to select the rows." | row numbers at the left edge; a click selects the row, the corner all | DA4a |
| 10 | "Ability to select all and mass edit" | the corner or select all; one change for every chosen cell, with a preview and the one Undo; on a file's own columns a kept, marked step | DA4a, DA4d |
| 11 | "Ability to insert a column or row" | the same menu: insert a column to the left, a row above; on a file's table a handmade column at any place | DA4a, DA4c |
| 12 | "Ability add more cells and columns / Ability to copy and paste data or add more cells and columns" | a paste past the edge grows the sheet; chosen cells copied out paste into any spreadsheet program | DA4a |
| 13 | "Ability download data source into [a spreadsheet file] with values, or as a template with example 3 rows' values. Second option is important because it helps the user to use that template to create a fresh set of data and upload in later stages." | Download on a data source's page: With its values, or As a template (the header row and three example rows); a file filled from the template comes back in by the header rule (D-4) | **DA4g1, pulled forward** (see below) |

**The owner's answers (selectable prompts, three places where a spreadsheet's way does not fit a file of data)**:

- **Rows of a file's table** (asked: move, insert and delete a row by hand only on handmade sheets?): "I don't want to
  restrict the user to fixed columns or rows. As long as the title remains the same, moving the column order should be
  flexible, even for files. I think you should handle that capability. Deletion, I agree. We can discuss, but reordering rows
  and columns is something we should be able to handle well. Otherwise, this becomes a very static application where the user
  experience may not be great." **So**: columns are moved freely on every table, a file's too (found again by their header in
  a newer file); **rows are moved by hand on a file's table too**, built well: the hand order is a look kept with the saved
  view as moves by the row's key (the column that names a row, from the profile's facts, asked once where none is unique;
  else by the row's content), offered as a way of ordering of its own ("Your order") beside a sort, so a sort never loses
  it; a newer file keeps the placed rows where their key is found and says how many were not; no row is copied. **Deleting a
  row of a file's table is not offered** (the owner agreed; "we can discuss"): a row is left out by a filter or a kept
  cleaning step.
- **Row height**: **"Per row on handmade sheets"**: any height with auto-fit on a handmade sheet (up to 5,000 rows); on a
  file's table one height for all rows from Compact, Normal and Tall; column widths free everywhere. (The one grid's rule "one
  fixed row height" of DA2a stands for a file's table.)
- **The name of a saved layout**: **"Saved views, as on dashboards"**: one name and one engine in both places.

**What the coordinator decided on when** (the owner: "I will leave it to you"): each joins its sheet step as the table says;
**13 is pulled forward as a step of its own, DA4g1** (it needs no sheet engine; the owner called the template important),
built once DA3's cleanup is merged, beside DA4a; DA4g keeps the formulas written out and a chart from chosen cells. DA4a will
be cut into parts when its brief is written (selection, row numbers, the menu and the panel first).

### Captured from the owner, 20 December 2026, about 22:35 to 22:50 UTC: volume and speed (D-7)

The owner: "Just a side note: always, always keep in mind the performance and the capability to handle high-volume data. This is
super significant. A data source should be able to handle a really good volume of data. Do not set any minimal number of rows,
columns, or data. Super speed, maximum performance. We should tell the user to handle the maximum volume of data. Give me a
benchmark: what is the maximum you want to limit to, where the user should not feel the lag".

Asked with pros and cons (three sizes: 1 million rows by 50 columns recommended, 5 million, 250,000), the owner chose:

| Question | The owner's answer |
|---|---|
| Which volume a data source handles with no lag felt on an ordinary laptop (every click answers at once; sort, filter and search within about a second) | **"250,000 rows"** |
| When it is measured and made fast (a generated file timed on a data source's page: read, open, scroll, sort, filter, search, link, a dashboard drawn from it) | **"After the DA3 cleanup"** |

**What it means, binding for every step from now on:**
- **250,000 rows is the guarded speed, never a ceiling.** No step sets a hard stop or a small limit on rows, columns or data ("Do
  not set any minimal number"). A larger file is still read; the only word a reader gets is today's memory warning, and only
  where the device is short (`heavy` in `templates/shell/documents.js`: before a byte is read, from the file's size and the
  device's memory; "Read it anyway" stays).
- **Every brief from now on names the volume**: what the step adds must answer at once on 250,000 rows (nothing walks every row
  on a click that does not need it; a value is asked when first needed, as the one grid and the one profile already do), and
  its pure rules carry a speed bound in their check (as DA3h's `linkable`: 200 sources by 200 columns).
- **The step: DA3p, "Volume and speed"**, after DA3c4b, DA3d and DA3e, before DA4a (to be written into `docs/plan-data.md` A8 once
  DA3b3 and DA3c4a, which both touch that file, are merged). It generates files of 100,000, 250,000, 500,000 and 1,000,000 rows,
  times them on a data source's page and a dashboard drawn from it (laptop and the slow profile of `tools/perf/`), mends what is
  slow, adds the budgets to `tools/perf/budgets.json` so a later step cannot make it slower unseen, and says to the reader what
  the app handles (the owner: "We should tell the user to handle the maximum volume of data": where and in which words is asked
  before that step's brief). Its report gives the owner the measured figures at each size.
- **Found while reading, for DA3p and the sheet engine to deal with** (limits that stand in the code today, none added by the data
  build): Edit the figures takes at most 60 rows by 12 columns (`pgCells`: typed or pasted figures, or a small file's; the sheet
  engine DA4a to DA4g replaces it for handmade sheets, where the limit must go); a browser keeps at most 50 sources in use
  (`PG_MAX`; older ones are set aside whole); the remembered column choices are the last 40 files' (`colKeep`); a file's rows are
  kept in the browser's own store (`IN.keep`, never the small key store). The one grid draws only the rows in view, so its
  drawing does not grow with the file; sort, filter and search ask a column once.
- **Not measured yet**: nobody has timed 250,000 rows on a data source's page. The figure is the owner's target, not a result.
- **A hard stop does stand in the code, found by DA4g1's worker on 21 December (the coordinator told the owner otherwise on
  20 December and corrected it at 03:58 UTC)**: `templates/ingest.js` line 1147 refuses a file of more than 200,000 rows
  ("This file has more than 200,000 rows. Choose a smaller one."). So a source of 250,000 rows cannot be brought in today.
  It is against the owner's word ("Do not set any minimal number of rows") and is DA3p's first thing to lift, with the
  measurement beside it (what replaces it is today's memory warning, `heavy`).
- **Measured by DA4g1 (the walk's browser, 12 columns)**: a spreadsheet file written in 0.33 s at 50,000 rows (23 MB), 1.54 s
  at 250,000 (117 MB), 3.0 s at 500,000 (235 MB); the writer (`PORTAL.sheet`) is one task, so the screen waits about 1.5 s
  at 250,000 rows while the window says "Creating the file…"; left as it is.

Also asked and answered in the same prompt: **the coordination stays in this session** ("Stay in this session"), so no new
coordinator is started after DA3b3, DA3c4a and DA3h. And the owner asked how to change the window from 400,000 to 1 million
alone: from the documentation (not tested here), `/autocompact 1M` typed as a message in a session on claude.ai/code saves the
size to the account for the model in use, and later cloud sessions use it; `auto` is the default (about 400,000, summarised at
about 367,000, which is what this session reports); whether it changes a session already running is not said. If it does not
take here, the same size can be written into the project's settings (`autoCompactWindow`), which would act in every session of
the repository, so the owner is asked first.

### Captured from the owner, 20 to 21 December 2026, about 23:58 to 00:20 UTC: four answers and the model (D-8)

Put with DA3b3's and DA3c4a's reports, each with pros and cons (selectable prompts; the first prompt at 23:20 UTC and one at
00:05 UTC were closed by restarts of the session before they were answered, and were asked again):

| Question | The owner's answer | What it means, and where it is built |
|---|---|---|
| On a dashboard made from a file, the tool "Data sources" and the tile "Open in Data Factory" open the same page | **"Delete it from the code"** | the tool `sheet-sources` is deleted from `templates/views/sheet.js`; only "Open in Data Factory" stays; the names after "Figures from:" keep leading to their sources' pages. DA3c4b |
| The home's search field under the kind Data sources reads "Search your documents" | **""Search your data sources""** | only while that kind is chosen; three languages. DA3c4b |
| "About this data" on a built-in page: the same link "Open in Data Factory" as a file's dashboard has | **"No, leave it without"** (against the recommendation) | nothing is built; a walk check holds that it has none. The page's own tile "Open in Data Factory" is the way |
| Where the budget lives in the Data Factory, now that "Upload a budget" leaves the dashboard | **"Its own tile "Budget""** | Budget is a data source of its own in the list Data sources **in every company** (found while writing the brief: `srcBuilt()` lists it only where the Chargeback page exists, so the app as the owner opens it had no way to a budget but the dashboard's tile), with the page DA3c4a built; a tile's option "Set against: The budget" stays and, where none is loaded, says where to load one. DA3c4b |

| Download a data source "with its values": which rows (asked 21 December, about 01:50 UTC; the prompt was closed by restarts three times before) | **"The rows the page shows"** | every row unless the search or a column's filter narrows them; the window says the count. DA4g1 |
| The template's three example rows | **"The source's first three rows"** | real values of the source; the headers are the file's own column names so the filled file comes back in as a newer file. DA4g1 |

**The model** (the owner, 00:20 UTC): "Wherever there is no need for Fable, if the build is simple, do not hesitate to use Opus so that we can save some Fable credits". So the coordinator chooses a step's model: Opus for simple, mostly
mechanical steps (DA3c4b: deleting tools and bringing the walk along; DA4g1: the two downloads), Fable for steps with new rules
or deep reach into the core engine (DA3d, DA3p, the sheet engine). A step on Opus that comes back with faults twice goes to a
Fable worker, and the owner is told. Written into `.claude/rules/data.md`, `docs/reference/data.md` and `docs/briefs/DA.md`.

### Captured from the owner, 21 December 2026, about 04:50 UTC: four answers after DA3c4b and DA4g1 (D-9)

Put with DA4g1's report, each with pros and cons (a prompt at 03:58 UTC was closed by a restart before it was answered):

| Question | The owner's answer | What it means, and where it is built |
|---|---|---|
| Built-in pages still hold three data controls that also stand on the source's page: Restore (`#xp-restore`, `#ops-restore`), "Remove the budget" (`#xp-budget-off`), "Upload a file" in an empty block of the company's own (`#ob-upload`) | **"Delete them there"** | deleted from the built-in pages' code; they stay on each source's page. Step DA3c4c |
| The reader refuses a file of more than 200,000 rows (`templates/ingest.js` line 1147), against "Do not set any minimal number of rows": when is it lifted and the speed measured | **"Now, as the next step"** | DA3p starts at once, beside DA3d (this replaces "After the DA3 cleanup" of D-7) |
| Where the app says what volume it handles ("We should tell the user to handle the maximum volume of data") | **"Where a file is brought in"** | one calm line in the Bring in window and on New data source, with the figures DA3p measures, and in the Help. DA3p writes the line into the Bring in window and the Help; DA3d's New data source shows the same line (one wording, asked from one place) |
| A template for the portal's own sources, above all the Budget, whose page is empty until a file is loaded | **"Yes, a small step"** | "As a template" on a portal source's page, with the column names the reader of that source knows (`IN.kinds[k].template`), also before any file is loaded. Step DA3c4c |

**The rule files, split the same hour while nothing ran**: `.claude/rules/data.md` had reached 199 of its 200 lines, so it was
split by subject, nothing reworded: `data.md` keeps the owner's standing choices, the one profile, the one grid, the third
surface and the build's ways (93 lines); **`.claude/rules/data-page.md`** (125 lines) holds the list Data sources and a data
source's own page (the sections of DA3a to DA4g1); the full text likewise, `docs/reference/data.md` and
**`docs/reference/data-page.md`**. One row of `CLAUDE.md`'s table names both rule files (the file stays at 150 lines). A step
writes its line into the file its subject belongs to; older briefs and the plan's notes that say "In full:
`docs/reference/data.md`" for a step from DA3a on mean `docs/reference/data-page.md`.

### Captured from the owner, 21 December 2026, about 05:10 UTC: two answers for New data source and New dashboard (D-10)

| Question | The owner's answer | What it means, and where it is built |
|---|---|---|
| The New menu's line "Data sources", which only opens the list, once "New data source" is added | **"Replace it"** | the menu reads New dashboard, New presentation, Create with Madav, New data source; the line "Data sources" is deleted from the menu's code; the list stays the home's kind and the phone's tab. Step DA3d1 |
| Where New dashboard offers the data sources | **"In the start window, first row"** | the start window (Start blank, or from a template) gains a first row "From your data": the data sources as tiles and "Bring a file in"; pick one and the dashboard is made at once; templates and blank stay below. Step DA3d2 |

### Captured from the owner, 21 December 2026, about 09:30 UTC: four answers after DA3p1's measures (D-11)

| Question | The owner's answer | What it means |
|---|---|---|
| What DA3p2 mends first | **"Keep a source in parts"** | a data source is stored in pieces and read only when its page or a dashboard of it is opened: the ceiling of one stored value (about 127 MB: about 370,000 rows at 50 columns, about 1,300,000 at 12), the memory of every source at the app's start and the reload after each save all go with it. The small mends of DA3p1's list come after it. The other choices were the small mends first, or both side by side |
| Until then, where a source is too large to keep, the app says "a private window, or storage switched off or full", which is not the reason | **"Yes, one sentence"** | it says the source is too large to keep in this browser yet and what helps now (fewer columns, or the file split); the sentence goes away with the mend |
| A grouping's value cut at 120 characters, twelve columns of one's own, six links a source | **"Keep for now, decide after DA3p2"** | they stay; asked again once an own column is cheap |
| New dashboard's one-move start: what is kept for a file brought in there | **"As today: the file is the dashboard's own source"** | one entry a file; nothing changes for what is kept; DA3d2 keeps `brOpen`'s default as it is |

### Captured from the owner, 21 December 2026, about 15:40 UTC: pictures on a dashboard after DA3d2 (D-12)

| Question | The owner's answer | What it means |
|---|---|---|
| With a dash in Admin Control's Dashboard column of Upload, Folder and Drive (DA3d2, decision 9109), a picture or a table file added on a dashboard's editing screen and the home's band picture follow the Data Factory column's switches | **"Keep as built"** | one switch for every file brought in; turning Upload off under Data Factory also stops a picture being added to a dashboard. Nothing more is built |

### Captured from the owner, 21 December 2026, about 18:15 UTC: a dashboard's tile on the home in DA3p2b (D-13)

| Question | The owner's answer | What it means |
|---|---|---|
| A dashboard's tile on the home shows a total of its first figure and its top three groupings, which reads every row of its source; with only heads read at start (DA3p2b), what does it show? | **"Keep a small summary"** (recommended; the others: the head's facts until the source is read in a visit; as today, reading every row) | the total and the top three are kept as values beside the source when it is saved (one pure rule), read with the head; a source saved before shows "<rows> rows from <file>" until saved or read once. The worker's own choices, accepted: a chart drawn from a source not yet read shows "Reading the figures…" and draws when the rows are in; the editing screen reads the sources in the background as it opens |

### Captured from the owner, 21 December 2026, about 18:25 UTC: more workers at once, and the formula rules' move (D-14)

| Question | The owner's answer | What it means |
|---|---|---|
| The owner: "Why is there only one worker session working?" Which steps start beside DA3p2b? | **"DA3e and DA4a rules"** (the others: DA3e alone, recommended; one at a time) | three workers at once on Opus 5.5 high: DA3p2b, DA3e, DA4a1; DA3p2c waits for DA3p2b (the same functions) |
| DA4a1 must move the formula rules (about 400 lines, pure) out of the slides' table engine `templates/canvas/tables.js`, which the data build never changed | **"Allow this one move"** (recommended; the others: new rules beside, no move; wait) | word for word into `templates/formula.js`; `tables.js` reads them; nothing else of `templates/canvas/`; the coordinator checks the slides round's open pull requests on `tables.js` before merging |

### Captured from the owner, 21 to 22 December 2026: Fable back, and how far DA4b reaches (D-15)

| Question | The owner's answer | What it means |
|---|---|---|
| (the owner, 21 December, about 21:40 UTC) | "I have Fable credits back. Feel free to use Fable wherever the build complexity is high." | complex steps on Fable again; the owner also switched this coordinator's session to Fable (`/model`) |
| DA4b's Formula card is planned for slides, dashboards and the Data Factory at once; on a slide's table it lives in `templates/editor/` | **"Data Factory now, slides later"** (recommended; the others: allow the editor for this card; wait for the slides round) | DA4b builds the card and the bar on the handmade sheet, the new functions in `templates/formula.js` (slides' tables work them out at once); the card on a slide's or a dashboard's table is the slides round's to switch on: the worker's report says exactly what it must add, and the coordinator tells section 17's coordinator |
| (the coordinator's own, no question) DA3p2c's worker: should a save that changes no row write the head alone? and DA4a2's: `typed` and `sheet` cut in parts | both into DA3p2d | technical, by the owner's volume rule |

### Captured from the owner, 22 December 2026, about 02:30 UTC: the handover, and the formula bar (D-16)

| Question | The owner's answer | What it means |
|---|---|---|
| The coordinator's context at about 640,000 of 1,000,000 (the owner asked: "How is your context performing? Are you making mistakes? Are you getting hallucinated?"; the coordinator listed its six slips, all caught): when to hand over | **"After DA3p2c and DA4b merge"** (recommended; the others: keep to 700k and 800k; compact and carry on) | the second coordinator merges both, starts DA3p2d, brings this file fully up to date and gives the prompt for the third |
| DA4b's formula bar takes typing only; should a click on a cell insert its name while a formula is typed there | **"Yes, a small follow-up step"** | step DA4b2 (in the table of steps) |

### Captured from the owner, 22 December 2026, about 04:00 to 04:30 UTC: what shows, a file's table, and Copy a data source (D-17)

The owner: "I see so many changes you've completed, but I don't see any real physical change on Data Factory screens. Can you give
me an overall status on what has been accomplished so far and what is pending?" The coordinator answered with the screens and
where each is reached, and (the owner chose "Screenshots of each screen") sent five pictures taken from `main` served locally: the
list Data sources, Start a dashboard's row From your data, a column's card, the sheet with its formula bar, the right-click menu
with the Formula card. **Learnt: half of a session's steps (speed, storage) show nothing; say with every report where a change is
seen and whether it is seen at all, and send a picture of each new screen.** The example holds two typed sources ("Executive
overview", "Targets for 2027"): the sheet is reached there; Edit the figures is one small icon at the right of a typed source's
page and is absent on a large file's (a weak spot of finding it: for DA4c's brief).

The owner then: "A real sheet, Formula bar and Formula card - why is this functionality not available for a data source created
from a file? Is it a risk giving this capability? Also, there should be a capability where users should be able to copy an existing
data source and then modify it." The coordinator's answer: it is planned, not refused (A7's three levels of freedom): a file has a
second owner, the file (a newer one arrives by Upload, a folder, a drive), so free cells would be lost or go stale, nobody could
tell what was changed, and a million rows cannot be a sheet worked out whole; DA4c (your own columns by the Formula card, typed
columns kept by the row's ID), DA4d (a cell corrected in place as a kept, marked step played again on a newer file) and DA4e (hide,
resize, move, colour, Saved views) give the same power safely. **The new requirement, captured: Copy a data source, then modify it.**

| Question | The owner's answer | What it means |
|---|---|---|
| What a copy of a source from a file is | **"Your choice at copy time"** (recommended; the others: always a free sheet; always another file source) | Copy asks: "A free sheet" (every cell the reader's, formulas anywhere; offered only up to the sheet's limit, 5,000 rows by 200 columns) or "Another file source" (any size; changed through own columns and correction steps) |
| Does a copy take the original's newer files | **"Stands on its own"** (recommended; the other: follows the original's file) | a snapshot: the original's newer files, folder and drive never touch it; it can be given a file of its own later; it is a source by itself (`alone`), named "<name> copy" by the one naming rule |
| The line that says what the app handles (DA3p2d, D-9) | **"A: one calm sentence"** | "Up to about 250,000 rows every click answers at once; larger files are read too and take longer." (told to DA3p2d's worker) |

**Step DA4i, Copy a data source** (to brief; after DA3p2d's first pull request, beside DA4b2 and DA4h): on a data source's page and
in its tile's three dots, Copy… (the tile's menu is `PORTAL.sources.menu`, which today holds Open, Bring back, Remove alone: the
rule "nothing else" of DA3b1 is changed by the owner's word here); a copy of a typed source is a typed source; of a file's source
the choice above; its own columns, renames, kinds and links come along, its dashboards do not; counted in the limit of 50; kept in
parts as any source. Also for DA3p2d's second part or DA4b2: the sheet's default column width should fit its heading (seen cut on
screen: "Revenue (m", "Bicycles bui").

### Captured from the owner, 22 December 2026, about 04:45 UTC: a file's data source is edited freely until something draws on it (D-18)

The owner: "Here is my take on a data source created from a file. There is a genuine use case where a user may upload data from a
file, and the user may want to modify it, so we should allow modification. Once a dashboard is created out of an existing data
source, you should not allow the user to modify it because there is a subsequent document, dashboard, or slides linked to it. When a
data source is created using a file, we should allow editing and modifying for the user to make necessary changes and clean it. This
is, I think, a reasonable ask from a user perspective. Your thoughts, please."

The coordinator's thoughts, given with pros and cons: right, and better than the plan for the commonest case (a file just brought
in, messy, nothing built on it: nothing to protect, so direct editing is simpler than tracked steps); the trigger "something draws
on it" is a fact the app holds (the page's "Used on"). One change proposed: a hard lock once a dashboard exists is too strict,
since most errors are found by looking at the dashboard. **So two states, chosen by the owner**:

| Question | The owner's answer | What it means |
|---|---|---|
| Once a dashboard or a slide draws on a file's source | **"Careful edits allowed"** (recommended; the others: "Locked, as you described", with Copy to change; "Locked, with Unlock") | **Draft** (nothing draws on it): any cell edited, rows and columns deleted, cleaned freely; the changes simply are the data. **In use** (a dashboard, a slide or a chart elsewhere draws on it): the page says what draws on it ("3 dashboards and 2 slides draw on this"); a change is still possible but deliberate: a marked correction that can be seen and undone, with the dashboards it touches named; or Copy (DA4i) to work freely |
| A newer file arrives (Upload, a folder, a drive) for a source whose cells were edited by hand | **"Ask me each time"** (recommended; the others: replay my edits; the new file always wins) | "Replace: your 12 edits are lost" or "Keep mine: the new file is set aside", with the count; nothing lost silently. (In use, the marked corrections are played again on the newer file as A7 says, and the app says which could not be placed) |

**Also said to the owner and standing**: a formula in any cell is the sheet engine's, up to 5,000 rows by 200 columns; past that a
formula on a file's table is a column of one's own (DA4c), in draft too; editing a value in any cell is offered at every size.
**What it changes in the plan (A7's three levels of freedom, DA4c and DA4d)**: DA4c gains the draft state: direct editing of a
file's cells in the one grid (the sheet's acts where the table fits the sheet's limit; values, delete, clean at any size), the
state decided by one pure rule over what draws on the source (`PORTAL.sources.readers`, DA3p2c, and the charts elsewhere, `pgUsed`),
the question on a newer file; DA4d keeps the marked corrections and the list of steps for a source in use. The question that was
waiting for DA4d ("a row added by hand and a row deleted on a file's table") is answered by this for a draft (allowed, they are the
data); **ask it again only for a source in use** (recommended: a deleted row is a marked "left out" step, an added row a marked row
of one's own). Edit the figures' small icon becomes the page's plain way in for every draft source (its weak finding, D-17).

### Captured from the owner, 22 December 2026, about 05:25 to 05:55 UTC: widths that fit, and data first, strict (D-19)

- On the picture of DA4b2's sheet (a column as wide as its heading, a long cell under a short heading cut): **"make the
  column width fit its content automatically too"**. Built in DA4b2 (#683): a column with no width of its own is as wide as
  the longest of its heading and its cells, up to 4 inches, refitted when a cell is put, nothing kept.
- DA4c1's worker found that a file brought in by New dashboard > Bring a file in is "In use" from its first second (its
  dashboard is made with it), so only New data source gives a Draft. Put to the owner with three options (own dashboard does
  not count, recommended; leave as built; ask in the Bring in window). The owner: "This makes me think: should we even
  allow dashboards to be created from a bring-your-own source? What is your recommendation? Asking the user to always
  create a data source first, and then dashboards can only be created using existing dashboards or an existing data
  source. Isn't that the right way to do it?" The coordinator recommended data first with a pointer card on New dashboard.

| Question | The owner's answer | What it means |
|---|---|---|
| How far data first goes on New dashboard | **"Data first, strict"** (the others: data first with a card "New data source" there, recommended; keep Bring a file in and count a source as Draft while only its own dashboard draws on it) | New dashboard lists only existing data sources and templates; with none it says "Make a data source first" with a link; a file as a dashboard-maker is deleted from the code; a file dropped on the home makes a data source. It replaces D-10's and D-11's "Bring a file in" on New dashboard. DA4c1's state rule stays as built (any dashboard means In use). **Step DA3d3** (`docs/briefs/DA3d3.md`; the Charts step of Bring your figures must stand where a dashboard is made from a source: never remove a capability) |

**Decided by the coordinator for DA4c1 (told to the owner)**: a small file's table the reader has typed over stays editable
however far it grows, in use too (the mark `source.free`); the greyed button of a source in use says one fixed sentence,
the count stands in the head's line. **Open, from DA4h**: on a dashboard's editing screen the pane's button still reads
"Its figures / Edit the figures" (`templates/editor/dashpanel.js`, the slides round's) while it leads to the Data Factory:
ask the owner (leave, or have section 17 reword it) and tell section 17's coordinator.

### Captured from the owner, 22 December 2026, about 06:30 UTC: a free sheet at 250,000 rows (D-20)

The owner sent a picture of the Copy window on Sales (93,781 rows): "A free sheet" greyed, the sentence "A sheet holds up to
5,000 rows and 200 columns; this has 93,781 rows." standing twice (a fault: the line `#cp-why` and the window's message after
a tap), and wrote: "Why is this limited to 5,000 rows? We agreed the application should be able to hold up to 50,000 rows and
50 columns." The coordinator found no 50,000 by 50 in the records (D-7 says 250,000 rows guarded, never a ceiling; the 5,000
by 200 is the table engine's limit a handmade sheet took over in DA4a, said to the owner in D-2, D-17 and D-18), said so, and
asked how large a free sheet should be (50,000 by 50 measured first, recommended; raise now and mend after; keep 5,000 by
200). **The owner: "250,000 rows"**, then "Ask me a question again.", and chose of four (no ceiling with 250,000 fast, recommended; a limit of 250,000 rows; 50,000 by 50 first; lift the limit now): **"No ceiling, 250,000 fast"**. So a handmade sheet follows D-7 like every data source: no ceiling of its own, 250,000
rows (by 50 columns, the measured width) answering at once, guarded by counts. **Step DA4a3** (`docs/briefs/DA4a3.md`,
Fable, two pull requests: the rules and the measures, then the screen and the limit's words): the sheet's shape grown so a
plain cell is a value and an act shares what it does not touch, formulas worked out again only where an act reaches, Save
that never holds the page, the limit's sentences deleted wherever they stand (the sheet's cap line, the Copy window's
greyed choice, DA4c1's greyed button past the limit), the doubled sentence mended. **It changes DA4c2's cut**: a draft of
any size opens in the sheet once DA4a3 is in, so "a cell changed on a table past the sheet's limit" needs no way of its
own; DA4c2 is then only what DA4a3 leaves.

### Captured from the owner, 22 December 2026, about 06:35 to 07:00 UTC: the pencil, and Add a column made plain (D-21)

- On a picture of "Sales copy" (a copy made as Another file source, 93,781 rows) with the window Rename a column open:
  "Clicking on the pencil on a copy data source only allows me to rename the headers, nothing else." The coordinator had
  wrongly called the sheet's small table icon "the pencil" (said so to the owner); the pencil is Rename a column. **Told to
  DA4c1's worker**: `#ds-rename` gets a drawing that says a name, never the pencil, and differs from the drawing of the
  button Edit the data; a check in its block. The owner also asked whether cell editing of a copied source is done: a copy
  as "A free sheet" yes (merged); a copy as "Another file source" up to the sheet's limit with DA4c1; larger with DA4a3.
- On a picture of the window "A column of your own" (it stood on Order ID, 51,683 values): "Explain to me this concept of
  different options in adding a column. It's a bit confusing". Explained (a grouping of values, bands of a figure, a
  formula of two figures row by row). Then: "improve the starting column and the three names in Add a column".

| Question | The owner's answer | What it means |
|---|---|---|
| The three names (the window opens on the grouping with the fewest different values, never an ID; one line under the choices says what the chosen one makes, with an example from the source's own columns) | **"Combine values / Ranges / Calculate"** (recommended; the others: longer, as sentences; keep the names and add the line), and: "Keep it simple and easy for the user to use it." | **Step DA4j** (`docs/briefs/DA4j.md`, Opus 5.5 high, decisions 9200 to 9203): "Combine values", "Ranges of a figure", "Calculate"; `PORTAL.sources.columnStart`; nothing kept changes. DA4c3 (the panel from picks, the full formula language) still replaces the window later |

| The window "Link with another file" (the owner sent its picture: "This also, keep it simple. The objective is to join two tables"; the coordinator proposed two picks, one sentence of what was found, one button, the hints folded) | **"Remove all that unnecessary text in the middle of the tile. The user will know which tile and which tables he or she wants to join. Keep it very, very simple. So, don't offer. Make a dashboard out of it here. Data source should be data source. We should not mix dashboard and data source, and data source in dashboard."**; how far: **"Delete from the codebase"** | DA4j's second part: the window is "Join with another data source": Join with, By the column, Join, Cancel, nothing else; the quiet line of DA3h (sources left out, nearly the same with "Rename to …", a figure on one side), the sentence of what was found and "Make a new dashboard of the two" are deleted from the codebase; "Linked" reads "Joined"; `linkable` by header stays; Rename a column stays its own tool. **It replaces DA3h's decisions on the quiet line (D-4: "One quiet line", "Rename in Data Factory")**. Standing rule heard again: nothing of a dashboard is offered on a data source's window (Make a dashboard on the page itself stays: D-19) |

**Decision numbers**: the first block is used up to 9199 (9190 to 9197 DA3d3, 9198 and 9199 DA4a3's first two). **A second
block, 9200 to 9399, is held in `docs/adr/index.md`** (22 December): 9200 to 9207 DA4j, 9208 to 9229 DA4a3. **Section 17's
coordinator is now `session_01AxkzwY17CM9cjqHhZkTAW8`** (part 10; `send_message`): send it the word for FC1 when DA4c1 is
in `main` (DA4b2 is), and the owner's answer on the editing screen's "Its figures / Edit the figures".

### Captured from the owner, 22 December 2026, about 18:55 UTC: a data source's page head made plain (D-22)

Captured, not built (the owner: "I have a few observations. Can I share them here? Can you consider this as part of your
bugfix?"; no new worker until the owner's word). A picture of the page of "Sales copy copy" (a file's source, a draft),
marked in three colours, and: **"Remove that text in the red box. Move the title as shown below, like the dashboard and
slides page, and move checks as an icon next to Edit the Data."**

- **Red box**: the whole line under the top bar: "sales-orders.xlsx · 93,781 rows · 24 columns · loaded 15 Dec 2026 · 7
  figures (2 averaged) · 16 groupings · by month" (`#ds-meta`) and, beside it, the state's line "Draft: nothing draws on
  this yet, so you can change anything." (`#ds-state`). To remove. Not in the box: "No dashboard draws on this yet. Make a
  dashboard" (`#ds-none`), which stays.
- **Green box and arrow**: the title "Sales copy copy" stands in the top bar beside the back and forward arrows; the
  arrow leads down and left to the start of the row under the bar. The title moves there, "like the dashboard and slides
  page" (their title stands in the page's own row under the bar, at the left).
- **Blue box and arrow**: the chip "Checks" (`#ds-health`) stands in the head's line; the arrow leads to the row of tools,
  just left of "Edit the data". Checks becomes an icon tile in the row of tools next to Edit the data.

**Open, asked of the owner**: how far the removal goes (off the screen, or out of the codebase with its words and
checks); where the removed facts are still said, if anywhere (what depends on them: the reason Edit the data is greyed
on a source in use, "Edited by hand: …", the newest file's name and when it was loaded); what the Checks icon shows when
checks found something (today the chip's words turn amber).

### Captured from the owner, 22 December 2026, about 19:05 UTC: working cells as in the best spreadsheet program; a premium right panel (D-23)

Captured, not built. A picture of "Sales copy copy" in Edit the data (the sheet, cell J1 in hand, the right panel "Cell
J1" with the cards Formula, Format, Rows and columns as rows of worded tiles), and the owner's words (a spreadsheet
program's name written here as [a spreadsheet program]):

"In the edit cell, I need the user experience of [a spreadsheet program], where, with the mouse, I should be able to drag
and select multiple columns and multiple rows: that smooth flow, everything [it] offers as best practice. Also, the right
panel is not looking premium. In terms of the way the information is structured, can you think of making it really
premium, very easy, and very super friendly to use? Maybe should we use icons rather than tile text? Think of that. Come
up with some innovative ideas, but definitely on playing with cells. I need it to be more user-friendly. Today, it's
one-cell selection, so try to bring the best of all [its] capabilities while playing with cells. Ask me questions if you
have any. We have a lot of opportunities to improve this experience. This is a significant topic for users to get
addicted to this tool."

**What the coordinator checked on `main` (a65e23d's build, a typed sheet, a mouse)**: a drag from B3 to D6 does choose
the twelve cells (the heads B to D and the rows 3 to 6 lit, the panel reads "Cells B3:D6"); a click on a letter or a
number chooses its column or row; the corner all. **What is not there, against the best practice the owner names**: a
drag ACROSS the letters or the numbers does not choose several columns or rows (a chosen head dragged MOVES it:
DA4a2); no Ctrl or Cmd click for cells or ranges apart; no Shift click on a head for a run of columns; the selection's
look is faint (a pale fill, no strong frame round the range); no sum, average and count of the chosen cells in a line
under the sheet (planned in DA4e: "totals of chosen cells"); no copy and cut of a range with its marching frame, no
drag of a range by its edge to move it, no double click on the fill square to fill down, no Ctrl with arrows to jump to
the end of the data, no Ctrl+Shift with arrows to choose to it, no Ctrl+A, no Find and replace on the sheet. **Not
known**: whether the owner's "one-cell selection" was met on the large sheet (93,781 rows) or by dragging across the
letters: asked. **The panel**: its cards are rows of worded tiles from `PORTAL.panel.build` (the one panel of slides and
dashboards; `templates/fcard.js` is section 17's shared Formula card): a redesign there reaches slides and dashboards
too and is agreed with section 17's coordinator.

**Added by the owner a few minutes later (D-23, second part)**: "On the right panel, there's a lot more to be included,
for example, decimals, the number format, and accounting. A lot of things are missing. Make sure you're considering that,
and this is like an alternative to [a spreadsheet program]. And this has to be a central engine where, if I'm using this
concept in dashboards or in slides, all of these capabilities should be seamlessly one engine." So: the panel's Format
gains number formats (decimals more and fewer, thousands, per cent, money and the accounting form, dates, text) and what
else a spreadsheet's format offers (borders, fill, wrap, merge is left out on purpose by A7: say so); **built once in the
one engine** (the table engine of slides and dashboards and `PORTAL.cells`; the one panel and its cards), so a slide's
and a dashboard's table and the Data Factory's sheet offer the same, each surface by its Admin Control switch; a step
of this reaches `templates/canvas/` and `templates/editor/`, which the data build never changes: **it is agreed and cut
with section 17's coordinator** (who builds which part) before any brief.

**Added by the owner, 22 December 2026, about 21:25 UTC (D-23, third part)**: "Yes, I need a mock of a new right panel,
and as I clearly said, [a spreadsheet program's] capability. I would like to see just one engine. Whenever tables or
sheets are used, either in the dashboard, in slides, or in data sources, it should be one engine with all capabilities.
The user may or may not use everything, but it should be one engine that fulfills every table capability. Also, when a
table is added in sheets or the dashboard, the table appearance should be the same as how it appears in the data source:
the header row; the left; one extra row on the top; one extra row on the left for the user to select, drag, right-click,
and delete. Every functionality, the way it operates, and the look and feel in the data source should be the same when
the sheet is added in slides or the dashboard. Ask me questions if there is any confusion there." So: (1) a mock first,
of the panel and of working cells; (2) **one table engine with every capability on all three surfaces**; (3) **a table
on a slide and on a dashboard looks and works as the sheet does in a data source while it is worked on**: the row of
column letters on top, the column of row numbers at the left, the corner, to select, drag, right-click and delete.
**To ask with the mock** (not yet asked): are the letters and numbers shown only while the table is being edited
(recommended: yes; presented, downloaded and at rest the slide and the dashboard show the table clean) or always; and
the questions of D-23 and D-22 still open.

**Added by the owner, 22 to 23 December 2026, about 23:30 UTC, to the fifth coordinator (D-23, fourth part)**: "Mock
looks good. I need more [of a spreadsheet program's] capabilities: more formulas, more formatting. I want to make data
sources and tables such that people may not need [a spreadsheet program] anymore, so get me the best, most used,
must-use functionalities. Now, the current table already has table formatting and table coloring, so don't delete the
existing. Merge that and your proposal into one, and I need more functionalities ... Propose more to me." And a few
minutes later: "I do not want to see two engines: one table engine. In other words, one [spreadsheet] capability used
everywhere. Whenever a user draws a table, be it in a dashboard, be it in a presentation, be it in a data source, or be
it in future capabilities, it has to be one engine." So: (1) **the mock is approved as a direction** ("looks good");
(2) **question 2 is answered: one engine, every surface, future ones too**; (3) nothing a table has today is deleted;
(4) a proposal of more was asked: made, on the same page (version 1797984681-3736), not yet answered. **Still
captured, not built: no worker before the owner's word.**

**What stands today, read from the code on `main` (23 December; the gap in one line: a slide's and a dashboard's table
is rich and capped at 60 rows by 12 columns; a data source's handmade sheet has no ceiling and only fill, bold and
alignment)**: the table (`templates/canvas/tables.js`, `tabletools.js`, `templates/editor/tables.js`, `tabletools.js`;
its panel order `templates/views/lib/widgets/cards.js`, `table:`) has 8 looks (`TSTYLES`) and 6 switches (header,
total, banded rows and columns, first and last column); a cell's font, size, weight, italic, underline, strikethrough,
colour, highlight, case, alignment both ways, direction, bullets, fill with a gradient, borders (`bd`: side, colour,
width, dash), merge and split; number formats `nf` (Number, Currency, Per cent which only adds the sign, Short, Date in
six forms; decimals 0 to 6; below zero four ways); colour by value `cv`, one rule a column (scale, data bars, a rule,
arrows or dots, top or bottom N, duplicates, a small chart); a sort by one column; a filter row (`FLS`: tick values,
greater, less, between, top N; `fd` filters the page); freeze of the heading row and first column, hide, group by one
column with subtotals (sum), a list or a tick in cells, find and replace, download, a linked chart, a workbook brought
in; fill with series; keys Ctrl+A, C, X, V, B, I, U, Z, Y, F, H, Ctrl+Shift+L. The sheet (`templates/cells.js`,
`templates/grid.js` `sheetEdit`, `templates/views/data.js`) has 10 acts (`put`, `insert`, `delete`, `move`, `fill`,
`paste`, `edit`, `colour`, `look`, `size`), a look of fill, bold and alignment alone, and **its cell `{ t, fm, f }`
drops a table's `nf`, `bd`, merges and `cv`** (`cellOf`), so the seam `sheet(o)`/`table(s)` loses them today: the
first thing one engine must mend. One formula engine already (`templates/formula.js`: 57 functions, 13 cards). Not
anywhere: SUMIFS and its kin, lists that fill, names, formulas across sheets, paste special, several rules a column,
whole-row colouring, sort by several columns, word and date filters, Accounting, Text, Scientific, Fraction, typing
limits, locked cells, notes, several sheets, a pivot (planned DA4f), a chart from chosen cells (planned DA4g).

**The proposal on the page (three rounds)**: (1) **One engine**: everything a table has today works in a data
source's sheet, with the mock's selection and panel, the letters and numbers on every table while edited, the table's
60 by 12 limit gone; (2) **the most used additions**: the new number forms, several colour rules and whole-row
colouring, sort by several columns, word and date filters, paste special, the keys, about 55 functions (SUMIFS,
COUNTIFS, AVERAGEIFS, MAXIFS, MINIFS, SUMPRODUCT, SUBTOTAL, RANK, LARGE, SMALL, IFNA, SWITCH, CHOOSE, SEARCH, REPLACE,
NOW, WEEKNUM, WORKDAY, NETWORKDAYS, PMT, NPV, IRR, CEILING, FLOOR, STDEV, PERCENTILE first), one-press Sum; (3) **the
larger pieces**: Summarise (a pivot), several sheets, names and formulas across sheets, lists that fill (UNIQUE, SORT,
FILTER, SEQUENCE), typing limits, locked cells, notes, a quick look. Left out as A7 decided: macros and scripts,
typing together. **Questions now open** (the page's numbers): 1, 3, 4, 6, 7, 8 as before; **5 with a changed
recommendation** (merged cells wherever a table is made by hand, a data source's sheet too, since the owner asks for
one engine; rows with a merged cell cannot be sorted or filtered, said in words as today); **9** per cent the
spreadsheet way, 0.25 shows 25% (recommended; tables made before converted once) or as today; **10** several sheets
in one data source as tabs, in round 3 (recommended) or one sheet a source; **11** the order: one engine, then the
most used, then the larger pieces (recommended) or additions first on data sources. **Round 1 is mostly in section
17's files** (`templates/canvas/`, `templates/editor/`): the cut is agreed with its coordinator before any brief.

### Captured from the owner, 23 December 2026: a data source's view and its edit view are one (D-24)

Captured, not built. The owner: "For me, data source view and edit cells view should be the same. Currently, whatever
changes I make in edit view are not visible in data source view. At any given time, it has to be the same view. Just in
edit cells, the user can edit the cells. In edit mode, you have the top row (A, B, C, D), the left row count, and
everything should be the same. Make data source view the same as edit cell view. Do not create two engines; it should
be one. Just in edit mode, the user can edit the cells. Simple. Any questions?" So: **a data source's page shows the
sheet itself, always**: the letters on top, the numbers at the left, the corner, every cell with its look (colour,
bold, alignment, widths, heights, later number formats and the rest of D-23), a formula's result; **Edit the data only
unlocks typing and the acts that change**; the read table of today (`PORTAL.grid`'s read mode on the page, with its own
head) is no second look. It belongs to D-23's round 1 (one engine): the page's view is the engine's sheet with editing
off. **What the read view has today must stay, on the one sheet** (never remove a capability): the search, a sort and
a filter a column, the column's card (Kind, Profile, Checks, Make a chart), the checks' bands, Show them, the look of
DA4e1 (hide, hold, widths, rows Compact and Tall), the total's line, speed at 250,000 rows. **Asked of the owner**:
(a) in the view, may cells be chosen (to see Sum, Average, Count and to copy) though nothing can be changed
(recommended: yes); (b) where the column's card opens once a letter chooses a column (recommended: the right panel
shows Kind, Profile, Checks and Make a chart for the chosen column, in view and in edit alike).

**Added by the owner, 23 December 2026 (D-24, second part)**: "I like the data source view. Just add a header and row
count. I like the way the header row is displayed with the filter button with an icon. Keep that. The same should be
available in edit mode." So **the view's look is the one look**: the heading row as the view draws it today (each
column's name with its kind's icon and its sort and filter button) stays, in the view and in edit mode alike; **added
to both**: the row of letters above it and the column of row numbers at the left, with the corner. Edit mode today
draws the headings as plain cells of row 1: it takes the view's heading row instead. **Taken as recommended (the
owner: "go with your recommendation"), said to him**: the heading row counts as row 1, as in the sheet today, so a
formula's `B2` keeps meaning the first row of data; in edit mode a heading's name is still changed by typing in it
(a handmade sheet) and its button still sorts and filters.

### Captured from the owner, 23 December 2026, about 01:20 UTC: the table's heading row is too flat (D-25)

Captured, not built. The owner (his words as they came, by voice): "Table header is \"Bed, Very Ordinary Flat.\" Can you
propose a few options with a mock to make it more interesting? Let it remain square, but not overly out of the box, but
a little interesting." Taken as: the heading row of a table (the data source's view he had just seen in DH1's picture)
looks very ordinary and flat; square corners stay; a little more interest, nothing loud. **A mock of four options is
made**, his page of its own: "Table heading options", https://claude.ai/artifact/35JNeh8Exd6NLsiSCjqurx (version
1797989523-6ec7; its source is not in the repository), each on the same sample sheet with the letters and the row
numbers: **A, Tinted band (recommended)**: the row on a soft tint of the brand colour, a little taller, the kind's
icon in a small white square, sort and filter as square keys; **B, Accent rule**: a white row with a firm
brand-coloured line under it, each kind's icon in its own colour; **C, Ink band**: a dark row with light names;
**D, A heading that says something**: one small line of the column's own facts under each name (different values, a
total, the span of dates), taller. **Asked: which one.** Whichever is chosen is the one engine's heading (TE2c), on
every surface, written as the theme's steps (no value of its own in a stylesheet).

**D-25 decided (the owner, 23 December 2026, about 01:45 UTC)**: he recalled that a theme already has a tinted
header ("Themes has an option to add tinted band color. I think the tinted option is already there. Can you check?");
checked and true: Settings > Design themes > the section Data has Header (Tinted or Plain, `t.head`) and Header tint
(`t.headc`, the brand colour unless set; `PORTAL.dlook`'s `data.head`, the holder's `--dt-head`, read by the
dashboard's stylesheet), and the data source's grid (`templates/styles/gridedit.css`, `templates/grid.js`) does not
read it: its heading is its own grey. Offered: the theme's tint on every table with option A's icon square and square
keys. **His answer: "No, let's keep it as of today with the tinted option."** Taken as, and said back to him: **no new
heading design** (none of A to D is built; no icon square, no square keys); the heading stays as it is drawn today,
and it wears the theme's existing Header option (Tinted with the theme's tint, or Plain) on every table, a data
source's included. It is part of TE2c (the one head); nothing is built for it before.

### Captured from the owner, 23 December 2026, about 01:55 UTC: the rows' size off the page; Make a dashboard off a data source's page (D-26)

Captured, not built. A picture of the data source "Finance" after DH1 (5,043 rows), marked twice, and: "Section
highlighted in blue. No need to have the size icons on the page. This can be in the right pane. Also, I'm thinking of
removing the dashboard icon. Let's keep data source as data source. It's a little confusing to create a dashboard from
a data source. What do you think?"

- **Blue box**: the bar at the right over the table: the rail of three icons for the rows' size (`#ds-rows`: Compact,
  Normal, Tall; DA4e1) with Undo and Redo of the table's look beside it (`#ds-look-undo`, `#ds-look-redo`). The size
  icons leave the page for the right pane.
- **Red box**: the tile Make a dashboard (`#ds-make`, DA3d1) in the row of tools.

**What depends on Make a dashboard, said to the owner**: the same act stands in the line under the title where nothing
draws on the source ("No dashboard draws on this yet. Make a dashboard", `#ds-none-make`) and in a column's card (Make
a chart, Place on… a new dashboard, `pgDash`); the other way stays whatever is decided: a new dashboard starts "From
your data" on the dashboards' side (DA3d2, DA3d3: a dashboard only from a data source that exists). His standing
words of 20 December ("a two-way engine": a data source feeds new dashboards) are met by that way. **The coordinator's
view, given**: agree; a data source's page is for the data, a dashboard is started where dashboards are.
**Asked**: (1) how far Make a dashboard goes: off the page's tools and the line under the title, the column's card
keeping "Place on… a new dashboard" (recommended), or out of the column's card too; and off the screen with its code
deleted where nothing else asks it (recommended, as his earlier removals) or only hidden; (2) whether Undo and Redo
of the look go with the size icons into the right pane (recommended: yes, the bar goes whole) or stay on the page;
(3) where in the right pane the rows' size stands: in the panel of the sheet under "Rows and columns" once TE3
builds the mock's panel (recommended), until then in the column's card's section Look.

**D-26, the owner's answer (23 December 2026)**: "How far does Make a dashboard go - a & B". So **Make a dashboard
leaves a data source's page everywhere**: the tile `#ds-make`, the link in the line under the title
(`#ds-none-make`; the sentence "No dashboard draws on this yet." stays) and the column's card's "a new dashboard"
among Place on… (an existing dashboard and a slide stay as targets); its code deleted where nothing else asks it (the
dashboards' side, "From your data", keeps what it asks: `pgDash`). **Questions 2 and 3 not answered; taken as
recommended and said to him, his to change**: Undo and Redo of the look go with the rows' size into the right pane;
the rows' size stands with Look in the column's card until TE3's panel holds it under Rows and columns. **Started on his "yes" (23 December, about 02:15 UTC; he also answered "Undo and Redo of the table's look - a")**:
DH2 (`docs/briefs/DH2.md`, `claude/da-dh2`, Opus, decisions 9280 to 9287; it also places three walk blocks that
fail on `main`, found by section 17's coordinator: U17, DM3, S18), then D-27's DC1 (`docs/briefs/DC1.md`,
`claude/da-dc1`, Fable, decisions 9288 to 9297; **starts after DH2 is merged**: both change the column's card),
then DC2 (the deeper profile and the changes; not yet briefed). The one link: version 1797990143-79b3 from 6bc2333.

### Captured from the owner, 23 December 2026, about 02:20 UTC: find and replace while editing; the button reads Edit (D-28)

A picture of "Sales copy copy" in edit mode (cell D4 "Munich", the panel "Cell D4", the button "Edit the data"
pressed at the top right), and (by voice; where he names a spreadsheet program's product it is written here as [a
spreadsheet program]): "In edit mode, I need an option to Ctrl+F, search, and edit, like [a spreadsheet program]
provides you Ctrl+Find, search, and edit based on a word, or that flexibility to play with data is a key. Remove the
word \"edit\" with [a spreadsheet program]. Just rename text as \"edit,\" or maybe change that with a pencil icon."
Taken as two things, said back to him: (1) **Find and replace on the sheet while editing**: Ctrl+F finds a word
(next, previous, how many), Ctrl+H replaces one or all, one step of Undo; the table on a slide has it already
(`tfind`, `trepl`, moved into the one rules file by TE1a): the sheet gets the same through the one engine, at any
size (a search of 250,000 rows in slices, guarded by counts): **a step of its own, TE2f, after TE1a is merged and
section 17's EN2 and EN6 are in** (it enters `templates/grid.js` and `templates/views/data.js`); (2) **the button
"Edit the data" reads "Edit" with a pencil**: added to DH2's brief (a pencil and the one word; the full name stays
for a screen reader and on hover).

### Captured from the owner, 23 December 2026, about 02:30 UTC: remove duplicates; formulas made intuitive, a look-up by headings (D-29)

Captured, not built (where he names a spreadsheet program's product or its function, it is written here as [a
spreadsheet program] and "a look-up"): "Don't forget to add a capability to remove duplicates, things like that, and
formulas like [a look-up] and stuff. Make that easy. Meaning, if a user wants to do [a look-up], the user selects the
[look-up] formula and then has a dropdown to select the header, rather than [a spreadsheet program], where you have
to go and click, click, click, click. Make those formulas intuitive rather than like [a spreadsheet program], where
the user has to understand the formula. Let's brainstorm if you want to discuss the topic. It's complex and
interesting." What stands today: the card that builds a formula by clicks (`templates/fcard.js`, 13 cards; none for
a look-up, a sum with conditions, a share or growth); Add a column on a file's source (Combine values, Ranges,
Calculate); a join by heading (`PORTAL.sources.linkable`); DA4f2 planned (a value looked up from another source by
its key); DA4d decided (changes to a source in use as marked steps). **Ideas given to the owner (the brainstorm's
first round)**: (1) a formula is a sentence with dropdowns of headings, never cell addresses: "Bring [Price] from
[Products] where [Product ID] matches [Product ID]", the matching heading proposed by the same-heading rule, the
first rows shown before it is put, "found for 9,120 rows, not found for 14" said in words; (2) cards named by what
the reader wants, the function's name findable by search: Look up from another table, Add up where…, Count where…,
Share of the total, Growth against the row before, Running total, Rank, Days between, Split words, Join words,
Tidy words (spaces, capitals), If … then with dropdown conditions; (3) on a file's table a formula fills the whole
column (a column of one's own), in a handmade sheet a cell or a range; (4) tools that are not formulas, one click
with a preview and Undo: Remove duplicates (choose the columns that make two rows the same; "312 rows would go";
on a file's source a marked step that plays again on a newer file), Trim spaces, Fix capitals, Split a column, Fill
empty cells from above, Make look-alike values one; (5) offered where the profile shows the need (an ID twice:
Remove duplicates; look-alikes: Make them one). **Asked**: a mock of the sentence builder and of Remove duplicates
before any build (recommended).

### Captured from the owner, 23 December 2026, about 02:40 UTC: Column kinds can be sorted and filtered (D-30)

Captured, not built. A picture of the window Column kinds of "Sales copy copy copy" (a row a column: its name, three
of its values, the rail of five kinds with its word), the head's row "Column / What it is" marked in red, and: "Add
capability to sort based on column or functionality, or filter. This is helpful when there is a long list of
columns." **Red box**: the list's head row, which today only names the two columns. **Proposed to the owner**: in
that row, (1) a field "Find a column" that narrows the list as it is typed (the name and its sample values);
(2) "Column" sorts by a click: the file's order (as today), A to Z, Z to A; (3) "What it is" sorts by kind (the
month, groupings, figures added up, averaged, left out) and beside it a short rail of the kinds with their counts
("Grouping 16", "Figure 7", "Left out 1") that shows only that kind; a count line "5 of 24 columns"; what was
changed in rows that do not show is kept until Use these kinds. The sort and the filter end with the window; nothing
is kept. Where: `pgKinds` in `templates/shell/documents.js` (section 17's EN6, one window, is changing the windows'
makers: **after EN6 is merged**); the same head for Rename a column's and Add a column's lists if they are long is
not asked. **Asked**: build it so (recommended), a small step DK1 after EN6.

### Captured from the owner, 23 December 2026, about 03:00 UTC: are tables needed on dashboards at all (D-31)

A thought, not a decision: "I am thinking: do we really need to allow users to use tables in dashboards?" **What
exists and would depend on it**: a table as a dashboard's tile with every capability of a slide's table (U3b, U3c:
"never a capability of a slide's table held back on a dashboard"), typed by hand or linked to a data set (`tlink`),
its filters able to filter the page (`fd`, `tofilt`), a linked chart that follows it (N15e), the cards table, the
ranked lists and data views a theme's section Data dresses; the rule "a dashboard only reads" (DA3g) already says
no data is changed on a dashboard, yet a hand-typed table there is data typed on a dashboard. **The coordinator's
view, given**: keep tables on dashboards, but only as a view of a data source (rows, a ranked list, later a
summary), where one chooses columns, look, sort and filter and types nothing; typing a table by hand moves to the
Data Factory (a handmade sheet), and the tables typed on dashboards before become small data sources so nothing is
lost; slides keep their typed tables. **Decided (the owner, 23 December 2026)**: "a) Tables on dashboards only as a view of a data source (my
recommendation) - i agree with you. do this in your build list". It is step TE5 of `docs/briefs/TE.md`, after TE4;
it replaces U3b's and U3c's "never a capability of a slide's table held back on a dashboard" for typing: a
dashboard's table types nothing. Section 17's coordinator is told.

### Captured from the owner, 23 December 2026, about 02:05 UTC: a column's card says much more (D-27)

Captured, not built. A picture of "Sales copy copy" with the column Region chosen and its card in the right pane
(Kind: Grouping; Profile: Values 93,781, Empty 0, Distinct 4, three values with their bars; Look: Hide this column,
Fit its width, Hold the columns up to here; Checks: two switches), and: "This is an interesting capability, showing
details on the right bar for a column, but I think we can show more details, which helps the user, than just a few.
What more can we show for a given column? If there is a formula involved, we can show that. If this is used in a
dashboard, which dashboard can we give a link to? What other properties of this column can be shown there? It's a
very interesting concept."

**Proposed to the owner (in plain words; awaiting his word)**, the card's sections in this order: (1) **Where it is
used**: each dashboard, tile or chart and each slide that draws on this column, by name, a link each; the filters
that use it; the joins made by it; the columns of one's own whose formula reads it; "nothing uses it yet" where none.
(2) **Formula** (a column of one's own, or a sheet's column of formulas): what it does in words, the columns it
reads as links, a way to change it. (3) **Where it comes from**: its place (column C), the file's own heading when
renamed ("was …"), the file, whether it came by a join and from which data source, the same heading in other data
sources ("can be joined with …"). (4) **Profile, deeper, by kind**: a grouping every value with its count and a
search, a click shows only those rows; look-alike values (capitals, spaces) that are probably one; longest and
shortest words; a figure its total, average, middle value, smallest, largest, how many zeros and below zero, a small
picture of how the values spread, the far-off values with "show them"; a date its first and last day, a small chart
by month, the months with nothing; an ID how many are there twice with "show them"; empty cells with "show them";
figures typed as words. (5) **Format** (with the table engine): its number form, decimals, alignment. (6) **Changes**:
cells edited by hand in this column, a rename, what the newest file changed in it. (7) Kind, Look and Checks as
today. **Where it reads from**: the one profile (`PORTAL.profile.one`), `PORTAL.sources.column`, `readers`, the
record's `calc`, `links`, `names`, `edits`: no second reader; at 250,000 rows a section is worked out when opened.
**Asked**: all of it (recommended, in two steps: where it is used, the formula and where it comes from first; the
deeper profile and the changes second) or a part.

### The owner's answers to D-22, D-23 and D-24 (23 December 2026): "For open questions, go with your recommendation."

Decided, each as recommended (the mock page's numbers; https://claude.ai/artifact/3DineLojeY2n4SfJQEni91). **Not yet
said: "start building"; no worker until then.**

| Asked | Decided |
|---|---|
| 1. Letters and numbers on a slide's and a dashboard's table | Only while the table is being edited; at rest, presented and downloaded the table is clean |
| 2. Where it lands | One engine on every surface, future ones too (the owner's own words) |
| 3. The panel | Icons with one short word; formulas stay in plain words |
| 4. Where "one-cell selection" was met | No answer needed: every way of choosing in the mock is built |
| 5. Merged cells | Everywhere a table is made by hand, a data source's sheet too; rows with a merged cell cannot be sorted or filtered, said in words; never on a file's own columns |
| 6. D-22, the head's line of facts | Off the head; the facts behind one small "About" icon beside Checks |
| 7. D-22, the state's line and "Edited by hand" | Gone from the head; the reason shows on Edit the data when it is greyed |
| 8. D-22, the Checks icon when something was found | An amber dot with the count on the icon |
| 9. Per cent | The spreadsheet way, 0.25 shows 25%; tables made before are converted once so they show what they showed |
| 10. Several sheets in one data source | Yes, as tabs under the sheet, in round 3 |
| 11. The order | One engine, then the most used additions, then the larger pieces |
| D-24 (a) | In the view cells can be chosen (Sum, Average, Count, copy); nothing can be changed |
| D-24 (b) | The column's card (Kind, Profile, Checks, Make a chart) opens in the right panel for the chosen column, in view and in edit alike |

**The cut proposed to section 17's coordinator (23 December; steps named TE, "table engine"; not yet agreed)**:
TE1 (data worker): the one cell shape and its pure rules in `PORTAL.cells` (number formats, borders, merges, colour
by value, filters' and tools' values), the table's rules moved there as DA4a1 moved the formulas, the seam with a
table lossless, its checks and its line in `tests/test_core_engine.py`. TE2 (data worker): the sheet's screen
(`templates/grid.js` `sheetEdit`) draws all of it; choosing as in the mock (ranges, several ranges, whole columns and
rows by a drag across the heads, the strong frame, the totals' line, the keys); D-24: the page's view is that sheet
with editing off, the read view's capabilities on it. TE3 (data worker, after section 17's EN8): the new panel of the
mock through `PORTAL.panel`, one set of cards for sheet and table. TE4 (a worker of section 17, after its EN5 and
EN8): a slide's and a dashboard's table ask the one engine; the letters and numbers while edited; the 60 by 12 limit
ends with its budgets. DH1 (data worker, small, at once): D-22's head made plain. Then round 2 and round 3 as the
page says.

### The owner's answers to DA0's choices (20 December 2026, selectable prompts)

| Asked | Answered | What it means |
|---|---|---|
| Which of today's Admin Control rows have a place in the Data column | "The five proposed" | `chart`, `up`, `fold`, `drive`, `collect`; every other row a dash. In DA0 they read "Later" (`later:DA3`); DA3 turns on those it builds |
| The data's mark on a slide's chart (DA5) | "Off on slides" | the row `checks`: Dashboard on, Slides a working switch that starts off (`offAt: ["slides"]`), Data on |
| The model | "Fable for every step" | every worker ran on Fable until 21 December 2026 (replaced then: see D-8, the model is chosen a step) |
| Which data capabilities are rows of Admin Control | "These are data core capabilities. We don't need to have them as part of the admin control. The thumb rule to have an admin control is: if something we develop can be reused in other capabilities, then it should be developed as one single engine rather than a dedicated engine for each capability. If it's a single engine, then we will have it in admin control, but some of the topics are very, very core to data capabilities, which may not be of any usage to slides or dashboards. No need to add them in admin control." Then, to the coordinator's reading: "Yes, as you read it" | only **the mark on a chart** (DA5, id `datamark`: Dashboard on, Slides starts off, a dash on Data) and **"Where this comes from"** (DA9, id `lineage`: Dashboard on, Slides on, a dash on Data) get a row. Profile, the cleaning steps, checks, business rules, hand-kept tables, master lists and links: no row, no switch. About this data stays always there. No group "Work on data". The Data column stays for the five shared rows |

### The owner's answers of 20 December 2026, about 15:40 UTC (selectable prompts), and the pause

| Asked | Answered | What it means |
|---|---|---|
| Where a data source is listed on the home | "Only under Data Factory" | DA3b: a data source's tile shows only when the kind Data Factory is chosen; All keeps dashboards and presentations |
| How far the old window Your data sources is removed | "Delete from the codebase" | DA3b: once every act of a line stands on a tile's menu, the window's code, styles, words, Help entry and checks are deleted; the New menu's line opens the Data Factory |
| An empty cell of a figure column | "Empty in Data Factory" | the Data Factory says empty (the kept record's own value, the profile's word); dashboards stay as they are (counted among zero) |
| The typeface of typed cells | "House typeface in all three" | Edit the figures, Type in and the editing screen's Bring figures: the app's own typeface (`templates/styles/gridedit.css`; the editor's look only, never `templates/editor/`); a small part of DA3c3 or its own |
| "Open in Data Factory" on a dashboard | "Icon tile, words on hover" | stays as DA3a built it |
| The owner then wrote: "Also remember, the build is TypeScript, not Python. Are you using Python?" and "Is building on TypeScript a risk?"; asked how the data build goes on | **"Stop and discuss"** | **the data build pauses at the next clean point: DA3c1's worker finishes and is reviewed and merged; no further worker (DA3b's brief is not written, no worker started) until the owner has decided about TypeScript.** What stands: the repository has no TypeScript; the build scripts (`engine/`, 64 files, about 6,700 lines) and the unit tests (`tests/`, 128 files) are Python, the app (`templates/`, 227 scripts, about 83,000 lines) and the checks (`tools/`, 129 scripts) are JavaScript; `docs/handoff.md` says "Parked by the owner, do not raise unless asked: moving the engine from Python to TypeScript"; observation 108 ("Not yet"; rules first, "so it moves to TypeScript later") |

**The pause is lifted (the owner, 20 December 2026, about 16:15 UTC): "Carry on as today".** The data build goes on in JavaScript as the
rest of the app, rules first (pure functions with their own checks, so they move to TypeScript later, observation 108); the move to
TypeScript stays parked and is not raised again unless the owner asks. The coordinator told the owner what stands (no TypeScript in
the repository; Python is the build scripts and the unit tests only) and that the risk is the switch in the middle of two running
builds, not the language.

**Decided by the coordinator while DA3c1 was building (its worker's question)**: a dashboard "of the two" (kept with `of`, made by
Link with another file > a new dashboard of the two) has no data source page of its own and keeps its own columns and links, so it
alone keeps Add a column, Link with another file and the lines "Your columns" and "Linked"; every dashboard with a file of its own
loses them. **To ask the owner later**: whether such a dashboard gets a page of its own in the Data Factory.

**The owner, 20 December 2026, about 16:40 UTC: "Always give your recommendation with pros and cons."** Every choice put to the owner
names the recommended option and says for each option what speaks for it and against it (in the prompt's descriptions). Written into
`CLAUDE.md`, "How the owner works with Claude", so every session has it.

**The owner, 20 December 2026, about 16:45 UTC, on a dashboard made from two linked sources**: "My view is that Data Factory should be
only available for source files, not for connected dashboards. What do you think?" The coordinator agreed (it is what DA3c1 built,
decision 9028); the question "whether such a dashboard gets a page of its own" is closed: it gets none. Written into the rule files
(`.claude/rules/data.md`, `docs/reference/data.md`, the owner's standing choices).

### The owner's answers of 20 December 2026, about 19:25 UTC ("All as recommended", to three questions put with pros and cons)

| Question | The owner's choice | What it means |
|---|---|---|
| On a phone, Back from a data source's page | return to the home under Data Factory, for every kind alike | changes observation 371's "By default, always show All": All when the app opens and on Home's tap; Back keeps the kind. Step DA3f (`docs/briefs/DA3f.md`) |
| The bell (Needs attention) on a data source's page | show it there | the bar's plan for the kind `data` gains `attn` (decision 9023 said Theme and Settings alone). Step DA3f |
| A chart's own "Edit the figures" on a dashboard (a tile's three dots) | keep it | one chart head for slides and dashboards; nothing built; a dashboard's own tile "Edit the figures" is gone since DA3c3 |

### How the coordinator runs a step (do it the same way each time)

1. **Before the step**: `git fetch origin main`; read `docs/handoff.md`'s head and `docs/plan-restructure.md` part 3 on `main` (what the
   slides round moved or fences); list the open pull requests (`gh api "repos/DTCKit/DTCKit/pulls?state=open&per_page=50"`).
2. **The brief**: on the coordinator's branch (the one its session is given; restarted from `main`: `git checkout -B <branch> origin/main`, then `git push -u origin <branch>`), write
   `docs/briefs/DA<n>.md` from the step's part of `docs/briefs/DA.md`, the code as it stands that day (read the functions the step
   grows; name files, functions and the walkthrough blocks exactly) and everything learned since; bring this file up to date; run
   `python3 -m unittest tests.test_rules tests.test_names tests.test_oldnames`; push; open a pull request (documents only) and
   squash-merge it at once (`gh api -X PUT repos/DTCKit/DTCKit/pulls/<n>/merge -f merge_method=squash`). Ask the owner the step's open
   choices as selectable prompts **before** the brief is final (the mock's "To decide" points belong to their steps; the list is below).
3. **The worker**: the tool `create_session` (`source_url` `https://github.com/DTCKit/DTCKit`, `outcome_branch` `claude/da-da<n>`, a
   title "DA<n>: <name>", the opening message below). It reports with `send_message`; a check-in is scheduled as well (`send_later`,
   about 90 minutes) because a session that ends cleanly may not report. Look in with `get_session` and `list_events`
   (`kinds: ["assistant", "result"]`), not more often than needed.
4. **The review** (in the coordinator's container): `git fetch origin claude/da-da<n> main`; a scratch checkout of the worker's branch
   with `main` merged in; the diff read whole (`git diff origin/main...`), first for what it changes in shared files and for anything
   in the folders never changed (`templates/canvas/`, `editor/`, `present/`, `deckfile.js`, `brand.js`); `python3 -m engine build`
   leaves `git status` clean; `python3 -m unittest discover -s tests` (about ten minutes; the baseline below); `python3
   tools/tokens.py --check`; the step's Node checks; `python3 -m engine build --test` and the step's walkthrough blocks with
   `node tools/check-block.js` (after `npm ci`); the screens looked at in light, dark and at 390 px. A fault goes back to the same
   worker with `send_message`.
5. **The merge** (and the coordinator's own documents: **bring the branch back to `main` only after the merge answered `true`**; on 21 December a merge call failed, the branch was reset all the same and its pull request #557 closed by itself with the work only in the reflog; it was put back as #558): no open pull request of another session touches the same files (else it merges first, or the step waits and the
   owner is told); `git merge-tree` clean against `main` as it stands that minute; squash-merge with the coordinator's own message (no
   model name; ending with the `Claude-Session:` line); then `git fetch origin main` and check `main`'s `site/index.html` equals a
   fresh build.
5b. **Pushing the coordinator's branch**: after `git checkout -B claude/data-coordinator-2 origin/main` the branch tracks `main`, so a bare
   `git push` sends nothing (found 21 December 2026, 15:01 UTC); always `git push -u origin claude/data-coordinator-2`.
6. **After the merge**: update the data build's artifact ("Where the owner looks at a step", below) and give its link in the report; write the step under "Steps built" (what the owner sees, the pull
   request, what changed in shared files, the decisions, the limits) and bring the table below up to date; archive the worker
   (`archive_session`); report to the owner in plain words (what to try and where, what was checked, the limits, the decisions); start
   the next step at once. Stop only when the owner says "I want a review".

**The worker's opening message** (fill in the step):

> You are the worker of step DA<n> of the data build of Madav Studio (repository `DTCKit/DTCKit`). Your brief is
> `docs/briefs/DA<n>.md`: read it first, then what it lists (`CLAUDE.md`, the rule files, `docs/briefs/DA.md` with "How a worker works
> with the coordinator", `docs/plan-data.md` Part A, the mock). Build exactly that step, rules first, on your branch
> `claude/da-da<n>` only; merge `main` before your first commit and before you report; run the step's checks (the skill `check-step`,
> never the full walk); commit with `site/` built; open a draft pull request into `main` and mark it ready when the checks pass. Do not
> merge, do not publish an artifact, do not edit `docs/handoff-data.md`, `docs/handoff.md`, `docs/observations.md` or
> `docs/plan-editor.md`, and do not change `templates/canvas/`, `templates/editor/`, `templates/present/`, `templates/deckfile.js` or
> `templates/brand.js`. The owner speaks with the coordinator only: a choice that is the owner's goes to the coordinator as a question
> (recommended answer first) while you carry on with what does not depend on it. When the pull request is ready, report to the
> coordinator, session `<the coordinator's own session id: get_session with no id>`, with `send_message`: what was built and what the owner can try and where,
> the checks run with their counts, what you changed in shared files, the decisions taken (numbers from the block 9000 to 9199), the
> limits, and what already failed on `main` and was left. Keep credit use down: ranged reads, each walkthrough block run once.

### Where the steps stand

| Step | Brief | Worker | Branch | Pull request | Status |
|---|---|---|---|---|---|
| DA0 | `docs/briefs/DA0.md` (in `main` by #469) | `session_01AxkzwYHhpZrBUPagEPN4EL` (04:09 to 04:44 UTC; archived) | `claude/da-da0` | #474, squash-merged 20 December 2026 as c8a8d05 | **done** |
| DA1a | `docs/briefs/DA1a.md` (in `main` by #478) | `session_01AxkzwZLkAzXFpNbWffBnPP` (04:57 to 05:46 UTC; archived) | `claude/da-da1a` | #481, squash-merged 20 December 2026 as a54f2e2 | **done** |
| DA1b | `docs/briefs/DA1b.md` (in `main` by #482) | `session_01AxkzwX4BwpwVjVhD6RGWFP` (06:01 to 06:38 UTC; archived) | `claude/da-da1b` | #484, squash-merged 20 December 2026 as dd100cc | **done** |
| DA2a | `docs/briefs/DA2a.md` | `session_01AxkzwY8ipxoXwkvipSv6Ry` (06:51 to 07:36 UTC; archived) | `claude/da-da2a` | #487, squash-merged 20 December 2026 as 2fa86a2 | **done** |
| DA2b | `docs/briefs/DA2b.md` | `session_01AxkzwXy88j7ccxK3w1k88h` (07:51 to 08:35 UTC; archived) | `claude/da-da2b` | #489, squash-merged 20 December 2026 as 5ca329b | **done** |
| DA3a | `docs/briefs/DA3a.md` | `session_01AxkzwZdsJsQCJykbLve8xu` (08:51 to 09:20 UTC; archived) | `claude/da-da3a` | #492, squash-merged 20 December 2026 as d5f4b34 | **done** |
| DA3b1 | `docs/briefs/DA3b1.md` | `session_01AxkzwaT2Tof5TS3WLQ3CMe` (16:36 to 17:29 UTC; archived) | `claude/da-da3b1` | #505, squash-merged 20 December 2026 as bb8aada | **done** |
| DA3c1 | `docs/briefs/DA3c1.md` | `session_01AxkzwYJViB6wNPKP5BZniM` (15:34 to 16:22 UTC; archived) | `claude/da-da3c1` | #497, squash-merged 20 December 2026 as 74f6e4a | **done** |
| DA3c2 | `docs/briefs/DA3c2.md` | `session_01AxkzwX14BdQaSyNym3UVDh` (17:42 to 18:19 UTC; archived) | `claude/da-da3c2` | #509, squash-merged 20 December 2026 as dc01652 | **done** |
| DA3c3 | `docs/briefs/DA3c3.md` | `session_01AxkzwZZ5pgrbof13YYs9U5` (18:33 to 19:37 UTC, one round of three polish fixes; archived) | `claude/da-da3c3` | #511, squash-merged 20 December 2026 as c7d49bc | **done** |
| DA3f | `docs/briefs/DA3f.md` (the owner's two answers of 19:25 UTC: on a phone Back keeps the home's kind; the bell on a data source's page) | `session_01AxkzwYTCqQa5GEXevpPr9r` (archived) | `claude/da-da3f` | #517, e640e4c (decisions 9044 and 9045; 9046 not used) | **done** |
| DA3b2 | `docs/briefs/DA3b2.md` (the portal's own sources as tiles; Replace or Add in the watch's menu; Bring your figures always in the Data Factory): what lets DA3b3 delete the old window | `session_01Axkzwa122vCviBWpa8BdCf` (archived) | `claude/da-da3b2` | #519, a2bf03a (decisions 9047 to 9051) | **done** |
| DA3b3 | `docs/briefs/DA3b3.md` (the window Your data sources deleted from the codebase; the list named Data sources, D-5) | `session_01AxkzwXNXWVbrJUCxvnJMVg` (21:01 to 23:15 UTC; archived) | `claude/da-da3b3` | #529, squash-merged 20 December 2026 as 1ab042e (decisions 9052 to 9057; 9058 and 9059 not used) | **done** |
| DA3g | `docs/briefs/DA3g.md` (a dashboard only reads: a drawn dashboard's columns and links become its source's; the guard) | `session_01AxkzwagyrdJYVQ9FqPWnvh` (archived) | `claude/da-da3g` | #525, 659a015 (decisions 9060 to 9064) | **done** |
| DA3h | `docs/briefs/DA3h.md` (Link with another file offers only what can be linked, by header, never by values; the quiet line; Rename a column; D-4) | `session_01AxkzwXtb2g7o2bMnTQuaVE` (21:45 on 20 December to 00:52 UTC on 21 December; archived) | `claude/da-da3h` | #540, squash-merged 21 December 2026 as 3ce27b5 (decisions 9075 to 9079) | **done** |
| DA3c4a | `docs/briefs/DA3c4a.md` (the page of a source of the portal's own) | `session_01AxkzwXZTLRYsgyx2CZLRkx` (21:45 to 23:55 UTC; archived) | `claude/da-da3c4a` | #535, squash-merged 20 December 2026 as ac65531 (decisions 9065 to 9069) | **done** |
| DA3c4b | `docs/briefs/DA3c4b.md` (the file acts leave the built-in pages and the dashboard; the tool Data sources deleted from a dashboard; Budget a data source in every company; the search field's words; D-8) | `session_01AxkzwZcfcz3KYcekXPKEui`, on Opus (00:20 to 03:52 UTC on 21 December; archived) | `claude/da-da3c4b` | #562, squash-merged 21 December 2026 as 5310371 (decisions 9070 to 9074) | **done** |
| DA4g1 | `docs/briefs/DA4g1.md` (Download on a data source's page through the one Download window: "With its values" and "As a template"; the round trip by Upload; the times measured) | `session_01AxkzwZZhXHiVo6Qx6JG5hu`, on Opus (01:49 to 04:41 UTC on 21 December; archived) | `claude/da-da4g1` | #573, squash-merged 21 December 2026 as 81b3583 (decisions 9080 to 9084) | **done** |
| DA3c4c | `docs/briefs/DA3c4c.md` (the last three data controls leave the built-in pages; a template for the portal's own sources, the Budget's also before a file is loaded; D-9) | `session_01AxkzwYnWgxFS6g1n8P9jbq`, on Opus (04:49 to 06:35 UTC on 21 December; archived) | `claude/da-da3c4c` | #602, squash-merged 21 December 2026 as ee57215 (decisions 9085 to 9089) | **done** |
| DA3p1 | `docs/briefs/DA3p1.md` (volume and speed, first part: the 200,000-row stop lifted; the app measured; budgets on counts; the list of what is slow; D-7, D-9) | `session_01AxkzwY7zBiMgsMEGCG61hu`, on Fable (04:51 to 09:22 UTC on 21 December; archived) | `claude/da-da3p1` | #613, squash-merged 21 December 2026 as e75695b (decisions 9090 to 9094) | **done** |
| DA3c4d | none (its brief was its opening message: the full walk's finding, data sources' pages out of the Present window's list of slides) | `session_01AxkzwYnn4BS1s2pFT3GMfq`, on Opus (14:55 to 15:33 UTC on 21 December; archived) | `claude/da-da3c4d` | #621, squash-merged 21 December 2026 as d703f2f (decisions 9110 to 9112) | **done** |
| DA3p2a | `docs/briefs/DA3p2a.md` (a source's rows kept in parts; the true reason in one sentence; D-11) | `session_01AxkzwasLhiA3gtG3LTpnKa`, on Fable (15:00 to 16:53 UTC; out of credit; archived), carried on by `session_01AxkzwWoNyBG3zKwbnXQwYJ` on Opus 5.5 high (merge `main`, ready; archived) | `claude/da-da3p2a` | #622, squash-merged 21 December 2026 as 6fa675a (decisions 9095 to 9099) | **done** |
| DA3d1 | `docs/briefs/DA3d1.md` (the data side: New data source; a data source by itself; Make a dashboard on its page; D-1, D-3, D-10) | `session_01AxkzwbVP8q6eGd34oN8Loa`, on Fable (05:14 to 07:31 UTC on 21 December; archived) | `claude/da-da3d1` | #609, squash-merged 21 December 2026 as e55dd69 (decisions 9100 to 9104) | **done** |
| DA3d2 | `docs/briefs/DA3d2.md` (the dashboard side: the start window's first row From your data; the card Upload its Bring a file in; the Dashboard column of Upload, Folder, Drive a dash; D-3, D-10, D-11, D-12) | `session_01AxkzwbJUoPKtSzEBbMHF7i`, on Fable (15:02 to 16:58 UTC; out of credit; archived), carried on by `session_01AxkzwXD3WpKQArh5guyz2j` on Opus 5.5 high (merge `main`; archived) | `claude/da-da3d2` | #623, squash-merged 21 December 2026 as 37ab2a5 (decisions 9105 to 9109) | **done** |
| DA3p2b | `docs/briefs/DA3p2b.md` (only a source's head read as the app opens; rows when opened; the home tile's kept summary, D-13) | `session_01AxkzwZWNN6FYsSE1zJHzjC`, on Opus 5.5 high (18:01 to 23:09 UTC; archived) | `claude/da-da3p2b` | #637, squash-merged 21 December 2026 as 0798e6b (decisions 9113 to 9118) | **done** |
| DA3p2c | `docs/briefs/DA3p2c.md` (no reload after a save: `pgFresh`) | `session_01AxkzwXvJU79kyG1LR5skXi`, on Fable (23:09 on 21 December to 03:24 UTC on 22 December; archived) | `claude/da-da3p2c` | #661, squash-merged 22 December 2026 as 6d707e3 (decisions 9133 to 9137) | **done** |
| DA3e | `docs/briefs/DA3e.md` (a column's card; Make a chart, Place on…; `chart` and `collect` on for Data) | `session_01AxkzwX3XmPm6iEdoCrmf51`, on Opus 5.5 high (19:34 to 21:09 UTC; archived) | `claude/da-da3e` | #645, squash-merged 21 December 2026 as bea607d (decisions 9123 to 9127) | **done** |
| DA4a1 | `docs/briefs/DA4a1.md` (the formula rules moved word for word into `templates/formula.js`; `PORTAL.cells`) | `session_01AxkzwbUNN5AYeEeP2WkzE3`, on Opus 5.5 high (19:34 to 21:41 UTC; archived) | `claude/da-da4a1` | #644, squash-merged 21 December 2026 as 765ef9c (decisions 9128 to 9132) | **done** |
| DA4a2 | `docs/briefs/DA4a2.md` (a handmade sheet on screen) | `session_01AxkzwZvCKv33BjgDXiK3uc`, on Fable (21:43 on 21 December to 00:04 UTC on 22 December; built whole; archived) | `claude/da-da4a2` | #660, squash-merged 22 December 2026 as a5bab64 (decisions 9138 to 9145) | **done** |
| DA3p2d | `docs/briefs/DA3p2d.md` (the small mends of volume; the line of what the app handles) | `session_01AxkzwYi1p4vnnb12KujGK8`, on Fable (03:25 to 11:45 UTC on 22 December; archived) | `claude/da-da3p2d` | first part #673 as 183bc7b (decisions 9146 to 9148); second part #715, squash-merged 22 December 2026 as 510d5be (decisions 9149 to 9153; 9154 and 9155 not used) | **done** |
| DA4b | `docs/briefs/DA4b.md` (formulas by clicking: the formula bar, the Formula card from picks, 30 more functions; "Data Factory now, slides later") | `session_01AxkzwZ1Q5Jbs61dYUp428Q`, on Fable (01:00 to 03:30 UTC on 22 December; built whole; archived) | `claude/da-da4b` | #666, squash-merged 22 December 2026 as c2557c0 (decisions 9156 to 9163) | **done** |
| DA4b2 | `docs/briefs/DA4b2.md` (a click names a cell in the formula bar; columns fit their contents, D-19) | `session_01AxkzwabTyGf142dEbVJWi4`, on Opus 5.5 high (04:40 to 06:31 UTC on 22 December; archived) | `claude/da-da4b2` | #683, squash-merged 22 December 2026 as b021c17 (decisions 9180 to 9183) | **done** |
| DA4h | `docs/briefs/DA4h.md` (a dashboard chart's own typed figures are edited in the Data Factory's sheet) | `session_01AxkzwYWRo9MTX7sTxXDNAa`, on Opus 5.5 high (04:40 to 07:19 UTC on 22 December; archived) | `claude/da-da4h` | #686, squash-merged 22 December 2026 as 6438a6e (decisions 9184 to 9189) | **done** |
| DA4i | `docs/briefs/DA4i.md` (Copy a data source, D-17) | `session_01AxkzwafADYuVp3vjkqao8F`, on Opus 5.5 high (04:38 to 06:15 UTC on 22 December; archived) | `claude/da-da4i` | #687, squash-merged 22 December 2026 as 14e5742 (decisions 9172 to 9179) | **done** |
| DA4c1 | `docs/briefs/DA4c1.md` (D-18, first part: a file's data source edited freely while nothing draws on it) | `session_01AxkzwaUCfMgw2aLQw4h6r7`, on Fable (04:38 to 07:46 UTC on 22 December; archived) | `claude/da-da4c1` | #684, squash-merged 22 December 2026 as 827275b (decisions 9164 to 9171) | **done** |
| DA3d3 | `docs/briefs/DA3d3.md` (D-19, data first, strict) | `session_01AxkzwX5fkYRJJGi7cksAtE`, on Fable (06:04 to 11:34 UTC on 22 December; archived) | `claude/da-da3d3` | #701, squash-merged 22 December 2026 as 65d88de (decisions 9190 to 9197) | **done** |
| DA4a3 | `docs/briefs/DA4a3.md` (D-20: a free sheet with no ceiling, 250,000 rows by 50 columns guarded) | `session_01Axkzwaq7zxmDTf3rrmk8US`, on Fable (06:23 to 10:55 UTC on 22 December; archived) | `claude/da-da4a3` | #704 (one pull request, both parts), squash-merged 22 December 2026 as cc523dd (decisions 9198, 9199, 9208 to 9213) | **done** |
| DA4j | `docs/briefs/DA4j.md` (D-21: Add a column made plain; the Join window cut to two picks and one button) | `session_01AxkzwXfzzYyPi2Gzjr1epu`, on Opus 5.5 high (06:52 to 09:50 UTC on 22 December; archived) | `claude/da-da4j` | #703, squash-merged 22 December 2026 as 4d206d6 (decisions 9200 to 9207) | **done** |
| DA5a | `docs/briefs/DA5a.md` (checks on a data source) | `session_01AxkzwZ62971ADtdLhK3x5p`, on Fable (10:00 to 12:32 UTC on 22 December; archived) | `claude/da-da5a` | #726, squash-merged 22 December 2026 as ee61784 (decisions 9230 to 9239) | **done** |
| DA5b | `docs/briefs/DA5b.md` (a source's health on its tile and in Needs attention) | `session_01AxkzwX1bfsaam6XW2fF9xJ`, on Opus 5.5 high (17:11 to 19:59 UTC on 22 December; archived) | `claude/da-da5b` | #742, squash-merged 22 December 2026 as bce4c7e (decisions 9256 to 9261) | **done** |
| DA4e1 | `docs/briefs/DA4e1.md` (a file's table worked as a look) | `session_01Axkzwb6etYoHiiPhuSYunK`, on Fable (16:06 to 18:41 UTC on 22 December; archived) | `claude/da-da4e1` | #739, squash-merged 22 December 2026 as 88d0862 (decisions 9240 to 9249) | **done** |
| DA4g2 | `docs/briefs/DA4g2.md` (a handmade sheet downloaded with its formulas) | `session_01AxkzwZAUXkwSkJfYNCdwQJ`, on Opus 5.5 high (16:06 to 17:45 UTC on 22 December; archived) | `claude/da-da4g2` | #738, squash-merged 22 December 2026 as a65e23d (decisions 9250 to 9255) | **done** |
| DA4c2, DA4c3 | **to brief** after DA4c1: DA4c2 a cell changed and rows and columns deleted on a draft of any size (past the sheet's limit, in the one grid); DA4c3 own columns from picks by column name and a typed column kept by the row's ID (A7) | | | | not started |
| DA4d on, DA5 to DA10 | the step's part of `docs/briefs/DA.md` and `docs/plan-data.md` A7; its own brief is written before its worker starts | | | | not started |

### The cut of the steps (no worker session runs long; each part has something to look at; brought up to date as briefs are written)

| Part | What it is | What the owner can look at |
|---|---|---|
| DA0 | the third surface and Admin Control's third column; the area `data`; decision 9000 | Settings > Admin Control: the column Data |
| DA1a | `PORTAL.profile` (the rules and their check); About this data's Quality and Dictionary ask it | nothing new: a dashboard's About this data says exactly what it said (the owner's answer: no new facts on a dashboard) |
| DA1b | Bring your figures' fact per column; the suggestion's shape from the profile; Help and words | New > a file: each column's line says a fact |
| DA2a | `PORTAL.grid`: the rules (what shows for a scroll, a sort, a filter, a paste) and the one grid in read mode; the lines window draws through it | a dashboard's "N records": the whole file scrolls, search, sort, a filter per column |
| DA2b | the grid's edit mode; Edit the figures and Bring your figures' "Type in" draw through it; the three copies deleted | Edit the figures and Type in look and work as today, on the one grid |
| DA3a | **the data source's page first** (so that a tile has something to open): the route `#data-<id>` and the view `templates/views/data.js` for a source of the reader's own (a page from a file, typed or pasted); the head (its name, its file, rows and columns, when read), the one grid over the kept record with each column's kind icon in its head (`.gd-k`), Used on (its dashboards and slides, `pgUsers`, `pgDerived`); `PORTAL.sources.record(id)`; a dashboard from a file gains the one button "Open in Data Factory" and About this data and the lines window its link. **The lines window stays** (it shows what the page's filters let through and a tile's own lines, which the data page does not; the group brief's "N records opens the page" is not followed: never remove a capability) | a dashboard from a file > Open in Data Factory |
| DA3b1 | **the Data Factory on the home** (`docs/briefs/DA3b1.md`): the kind `data` in `#docs-kind`, `DV.kind`, `PORTAL.docsKind` and the phone's tab bar (five places; lit on a data source's page too); under it a tile for each source of the reader's own in the groups Your figures and Older sources (`PORTAL.sources.tiles`, `menu`, `find`; `PORTAL.shell.pages.factory()`), drawn by the home's own `docTile`; a tile's three dots: Open, Remove, Bring back. **The sources are not put into `documents()`** (the owner: only under Data Factory), so folders, pins, the workspace document and the store learn no new kind. The old window stays | the home: the kind Data Factory |
| DA3b2 | the portal's own sources as tiles (the group The portal's own: `srcBuilt()`, their line by `PORTAL.sources.line`, their acts in the tile's menu: Upload, Folder or Watching, Drive, Restore or Remove your file; the rail Replace or Add, `srcRule`). In the app as the owner opens it there are none (no built-in page since NV1): it shows in a company that lists its pages | the test company's home under Data Factory |
| DA3b3 | **the old window deleted from the codebase** (the owner: "Delete from the codebase"): `srcOpen` and its styles, words, Help entries; the New menu's line `docs-new-src` opens the home under Data Factory; a dashboard's tile `sheet-sources` and the links `src-from` ("Kept up to date in Your data sources") lead to the source's page or the Data Factory; about 38 places of the walk (the blocks of N2, U12, U13 and DS1, U17, DM3, S18, CS1 and the windows' full screen) are brought along; only after DA3c2 and DA3c3, so that no act of a line is lost | New > Data Factory; no window |
| DA3c1 | **the columns' acts moved to the data source's page** (`docs/briefs/DA3c1.md`): Add a column, Link with another file, Column kinds and the lines "Your columns" and "Linked" leave a dashboard (`views/sheet.js`, deleted there) and stand on the page; `derive` moves to `PORTAL.sources.derive`, so the page shows a column of the reader's own; the reader stays on the page after a change (`pgAgain`) | a dashboard from a file > Open in Data Factory: the three tools |
| DA3c2 | **the file's acts moved**: Upload (a newer file), Folder, Drive (`#sheet-newer`, `#sheet-watch`, `#sheet-drive`; about 44 places of the walk press them: the blocks of U12, U13, CS1 and observation 340 are brought along). Upload a budget stays a dashboard's (it is set against, not the source) unless the owner says otherwise | the data source's page: Upload, Folder, Drive |
| DA3c3 | **Edit the figures in the page's own grid** (the grid's edit mode, DA2b; today the act opens the dashboard's engine window, `e.figures(key)` of `hand.js`, which needs the dashboard drawn); then the dashboard's tile goes | the data source's page: Edit the figures |
| DA3c4a | **the page of one of the portal's own sources** (brief `docs/briefs/DA3c4a.md`, written 20 December 21:15 UTC; decisions 9065 to 9069; starts when DA3g is merged, so that two workers run at a time): a tile under The portal's own opens its own page (an address by one rule in `route`/`idOf`), with its line, "Used on", Upload, Folder, Drive, Restore, the table in the one grid; nothing deleted | Home > Data Factory > a portal tile |
| DA3c4b | **the file acts leave the built-in pages and the dashboard** (brief to write once DA3c4a, DA3g and DA3b3 are merged; decisions 9070 to 9074): `srcHere`'s Upload, Folder and Drive, `upTile`, `uploads.offer`, Upload a budget on a dashboard deleted from the codebase; the walk's lines brought to the source's page; `tests/dashreads_allowed.json` shrunk | a built-in page: Open in Data Factory only |
| DA3d | New data source (one screen, every way in a row; the make `source` in `PORTAL.bringin`); `up`, `fold`, `drive` on for the Data Factory; a source alone (no dashboard) and Make a dashboard from a source (the two-way engine) | New > New data source |
| DA3e | a column chosen: its card (kind, the profile's facts), Make a chart; `chart` and `collect` on for the Data Factory where built | click a column's heading on the data page |
| DA4a to DA10 | cut when their briefs are written (DA4: the rules and the first kinds; the gallery and the preview; old `calc` and `kinds` read as steps and a newer file replays) | |

### What the coordinator found while reading (20 December 2026, `main` at e969a09, after #466)

- **No pull request was open** when the build started; the coordinator's branch was level with `main`.
- **The core table has 83 rows in 5 groups** (`rail`, `move`, `look`, `data` "Bring data in", `keep` "Keep and tidy"). The group
  `data` holds `up`, `fold`, `drive`. The data build's own rows go into a new group, "Work on data" (the mock, moment 16).
- **The word "Steps" is taken on slides** (the rail's "Steps": a strip of steps, its timeline; the core row `steps`). The data's
  cleaning list has no Admin Control row (the owner's rule), so nothing clashes in one table; in code it is `prep`. Whether the data
  page's left side reads "Steps" (the mock) or another word is asked before DA4.
- **Only the five named rows carry a `data` key in `register.json`** (a row without one has none there by the cleaner): the smallest
  change to a file the slides round edits daily. The group brief's "every row given its `data` state" is replaced by this.
- **"Not on all"**: Dashboard and Slides are compared as today; Data counts only where the row has a place in the Data column. A dash
  never makes a row "not on all".
- **A cleaner's default**: `PORTAL.core.surface(where)` answers the slides for anything it does not know; the data page must be named
  `"data"` outright.
- **`tests/test_core_engine.py` has its own `SURFACES`** for the guard "a row that is on on a surface is asked there": the first row
  that is `on` on Data (DA1's `profile`) must be asked on the data surface by a place the guard can read. DA1's brief says how.
- **The guard's rule (f)** (`tests/test_core_engine.py`, `rule_ef`; observations 274 and 275): every row of Admin Control must be a
  working switch (`on`) on Dashboard **and** Slides; a `none` there passes only by an entry of `tests/core_engine_allowed.json` given
  on the owner's word (today: `logo` and `sections` on dashboards). The owner's rule of 20 December settles it: data core
  capabilities are no rows at all, and the two rows the data build adds (`datamark`, `lineage`) are `on` on both, so **no entry is
  needed**. For the Data column the owner's word of 20 December
  is the rule itself: the guard gets a rule of its own for the third surface (`none`, `later:DA<n>` or `on`), no entries. Sent to
  DA0's worker at 04:25 UTC.
- **About this data is no registered capability** (always there, opened from Needs attention and the engine's `about`) and stays so.
- **Looking in on a worker**: `get_session` (its `task_summary` and `status_bucket`) is enough; `list_events` with 100 events returns
  far too much (144,000 characters): ask for `limit: 5` and `kinds: ["result"]` only when a turn's end must be read.
- **The slides round built the one drop engine while DA0 ran (step CS1, observations 393, 395, 396, 398; in `main` by 20 December,
  `.claude/rules/everywhere.md`, "One way to bring data in")**: a place's Upload, Folder and Drive act at once through
  `PORTAL.bringin.go(way, { from, where, makes, keep, done, said })`, shown in its own screen as the one rail (`rail`) or floating
  under a one-button control (`offer`); the window (`open`) only where no screen stands under it; every dropped file through
  `PORTAL.bringin.zone(el, { where, take, ... })`; a way that cannot act stays in its place, greyed, with its reason; Replace or Add
  is the source's card's one rail once connected. **The data build follows it as it stands**: DA3c's New data source is that rail
  (the mock's moment 2 is this very design), and the data page's Upload, Folder and Drive (DA3b) call `go`, never a window of their own.
- **The KPI engine's rule file is at 199 of 200 lines and `CLAUDE.md` at 148 of 150**: the area `data` is two new files and one row.
- **The unit tests take about ten minutes** in a session's container. The baseline on `main` at e969a09 (20 December 2026): **620 tests, OK, 1 skipped, 660 seconds**; nothing fails on `main` (the two faults `docs/handoff.md` names from before NV1, `tests.test_names` and `npm run check:start`'s upload check: the first passes now, the second was not run).

**Found while writing DA2a's brief (20 December 2026)**: `templates/editor/drawing.js` (line 511, a slide chart's own figures,
`ed-ch-grid`) calls `PORTAL.gridWith(h, icon, cells, tell, id)`. The data build never changes `templates/editor/`, so **DA2b keeps
`PORTAL.gridWith` as a name with the same five values and the same ids and classes inside (`[data-r][data-c]`, `<id>-row`,
`<id>-col`)**, drawing through `PORTAL.grid`; it cannot be deleted. The lines window (`openLines`) and its button are `app-only`: a
downloaded file has neither. The walk reads the lines window in eight blocks (named in `docs/briefs/DA2a.md`); one asks for exactly
50 rows a page, which DA2a's worker brings up to date. DA2a keeps the grid's filters the window's own (they do not touch the page's
filters) and asks the worker to use the page filter's own menu, not a second picker.

**Read for DA3 (20 December 2026, while DA2b builds)**: the home's kinds are a select `#docs-kind` (All, Dashboards, Presentations;
`DV.kind`, `KIND_IC`, `KIND_NAME`, `kindChip` in `templates/views/home.js` about lines 811 to 829, 1735, 2257) and the phone's tab
bar (`shell/bar.js` 455 to 485); the mock draws a rail. `documents()` (`shell/documents.js` line 16) makes a document `{ key, kind,
name, href, made, own, page, file }`; a page from a file is `page-<id>`. Your data sources (`srcOpen`) lists **three groups**: Your
figures (`pgList()` with a record and not `of` another, not `pgNone`), Older sources (`KP.split(own).older`: Open, Bring back,
Remove) and The portal's own (`srcBuilt()`; the acts from `PORTAL.sources.line`). `PORTAL.shell.pages` gives `figures`, `retype`,
`refresh`, `column`, `link`, `drop`, `kinds`, `sources`, `here`, `bring`, `list`, `none`, `blank`, `edit`, `data(id)`, `pick`, `make`,
`remove`, `can`. **Before DA3a starts the owner is told what will be visible and asked** (selectable prompts): whether a data source
shows under All on the home or only under Data Factory (recommended: only under Data Factory, so a file's dashboard and its source
are not two tiles side by side; the search finds both); how far the window Your data sources is removed (recommended: deleted from
the codebase in DA3b, once every act of a line stands on a tile's menu); an empty cell of a figure (recommended: "empty" in the Data
Factory, dashboards as they are); and that the lines window stays. The owner was offered these on 20 December at 06:51 and 07:51
UTC by the next-step box and had not answered by then; if there is no answer when DA2b is merged, they are asked with the question
tool, and nothing of DA3 starts before.

**A fault of the coordinator's, 20 December 2026, and its rule**: #483 put a spreadsheet program's name into `docs/briefs/DA2a.md`
(the button's own words) and `tests.test_names` failed on `main` for half an hour: the guard reads the files git knows, and the
three document tests were run **before `git add`**, so the new file was not read. **Rule: `git add -A docs` first, then
`python3 -m unittest tests.test_rules tests.test_names tests.test_oldnames`, then commit, and commit only where the run answers
OK** (on 21 December #568 was committed by a chain that went on after a failed run, with a spreadsheet program's name in this
file; `main` failed the names check for three minutes until #569: the chain now tests the answer before it commits). A button whose words name a program is
written by its id in a document (`#wg-ln-xl`).

### Where the owner looks at a step

- **After a merge**: the app itself, https://dtckit.pages.dev (served from `main`'s `site/` by Cloudflare a few minutes after each
  merge; behind the owner's sign-in).
- **Before a merge**: the branch's own preview address, `https://claude-da-<step>.dtckit.pages.dev` (Cloudflare builds one for every
  pushed branch: DA0's was https://claude-da-da0.dtckit.pages.dev).
- **The one link** (the owner, 21 December 2026, about 21:30 UTC: "One link for all"; asked by section 17's coordinator, confirmed with
  the owner by a selectable prompt): every session updates ONE artifact after each of its merges, the main page
  https://claude.ai/artifact/6U1MCtC7kwLZYehUKNJ8RF (slug `2c42fd61-d9e9-4dd9-86c4-4ea19dc56572`, `pages.index.artifact` of
  `portal.config.json`): `python3 -m engine artifact` on `main`, then publish `index.html` alone from `.artifacts/dtc-portal.html`
  (the example files `example/brenvo.json.gz`, served unpacked, and `example/brenvo.v` already stand on it and stay; send them
  again only when `.artifacts/example/brenvo.v` changes); read the live version first, retry on a conflict, label with the
  commit. (The data build's own older copy was deleted at the owner's word on 23 December 2026.) The app itself stays at
  https://dtckit.pages.dev after every merge.

**The mock on this account**: the coordinator created a private page of the journey mock for the owner to look at while the plan is
walked through: https://claude.ai/artifact/65eBNvMByfnhQRVNdCqbiw (slug `292394a9-60f8-48d5-b08b-77b973c80938`; the file
`docs/briefs/mocks/data-journey.html` as it is). Its moment 16 is out of date: the group "Work on data" and its rows are replaced by
the owner's rule (only the mark and Where this comes from are rows).

### Questions waiting for their step (ask each as a selectable prompt before that step's brief is final)

- **Answered 21 December (D-9)**: a template for the portal's own sources (yes, step DA3c4c); the room in `.claude/rules/data.md`
  (the file was split in two by subject).
- **DA3 or DA5 (from DA1a's worker)**: an empty cell of an added-up figure: on a dashboard it is counted among "zero" (the engine's
  own value of a line, as always); the profile of the kept record calls it empty. Should the Data Factory say empty (recommended: an
  empty cell is no value) and dashboards stay as they are, or both the same?
- **DA3**: the window Your data sources is replaced by the Data Factory: is its code deleted from the codebase (its styles, words,
  Help, checks), as `CLAUDE.md` asks each time; type a table from the first step (New data source's "Type in": DA3 or DA7); whether a source's April file is used at once
  when nothing needs a decision; "Put on a slide" from the data page; which step turns on `chart` and `collect` on Data.
- **DA3b (from DA3a's worker)**: the dashboard's "Open in Data Factory": an icon tile with its words on hover (as built, recommended) or a button with the words written out.
- **Answered 20 December, about 19:25 UTC ("All as recommended": see the table above; step DA3f)**, from DA3b1's worker: on a phone, should Back from a data source's page return to the home under Data Factory (recommended: yes, for every kind alike, as a small step of its own, since it changes observation 371's rule "By default, always show All" for dashboards and slides too), or stay as it is.
- **Answered the same (yes; step DA3f)**, from DA3c2's worker: should the bell (Needs attention) also stand on a data source's page (recommended: yes, since Folder and Drive are there now; it changes the bar's plan for the kind `data`, decision 9023's "Theme and Settings alone")?
- **Answered the same (keep it; nothing built)**, the coordinator's: a chart's own "Edit the figures" (the three dots of a tile on a dashboard; the same entry a slide's chart has) stays in DA3c3: keep it on dashboards (recommended: one chart head for slides and dashboards, the slides round's engine) or take it off dashboards.
- **DA3c4, answered 20 December about 20:40 UTC: "Move it to the Data Factory"**: Upload a budget (a second file set against a dashboard's figures; a source of the portal's own) moves to the data source's page; the dashboard keeps the budget's marks and has no file tool left.
- **DA4**: the name on screen of the cleaning list (see above); a Clean menu beside what was found.
- **DA4d (from D-6, the owner: "We can discuss")**: on a file's table, a row added by hand (inserted, or pasted past the last row) and a row deleted: offered as kept, marked steps played again on a newer file (the coordinator's proposal: a row of your own is marked, and where a newer file brings a row of the same key the app says so and offers to drop yours; a deleted row is "left out", shown in the list of steps), or not offered. Ask before DA4d's brief, with a picture of both.
- **DA5**: the mark on a tile while presenting.
- **DA6**: the three outcomes of a rule (mark, set a value, put in a group) confirmed.
- **DA8**: which lists first.
- **DA9**: who sees how data sources relate.

### The prompt for the next coordinator

> You take over as the coordinator of the data build of Madav Studio (repository `DTCKit/DTCKit`) from
> `session_01AxkzwaS5fEBkp1SgDSqFz3` (the fifth coordinator). Read `AGENTS.md` (your role: coordinator), `CLAUDE.md`, then
> `docs/handoff-data.md`, its section "The coordinating session": the first item, **THE FUNDAMENTAL NEED**, before anything
> else, with `docs/briefs/dive/done.md`, `tests/points.json` (or `tests/points.json` once step DN1 is in) and
> `docs/briefs/dive/steps.md`; then the newest state and what stands under it. The owner's need is that no point is left
> half built: you never call a step finished while one of its points is open, you write "done when" for every point
> before you give a step out, you have each point pressed by someone who did not build it, and you show the owner the
> score at every merge. The capability is taken over, never another program's look, words or icons (point 8 of
> `done.md`). HTML first: what happens inside the app and in its own HTML page counts most; a file
> for an office program stays simple (point 9). Then `docs/briefs/data-coordinator-scripts.md` (the scripts of a merge). Check what is true now
> (the workers named in the newest state, their pull requests, the check-ins), write to each worker and to section 17's
> coordinator that you coordinate now, and go on with the merges. You do not build product code. You write to the owner
> once a merge, plainly: what was completed, which points it closes, what to check and where, a picture. Work only on the
> branch this session is given. Begin by telling the owner in a few lines where things stand, the score among them.

## Start here (20 December 2026): the plan's own start, as written before the build began

**The owner: "I want you to prepare, write a detailed handoff plan, mock everything into a repo, and give me the prompt to start the
build in a new account, in a new session." And: "Do not start building here. Building will start in a new account in a new
session."** Nothing of the data capability is built. Everything the new account needs is in `main`:

| Read | What it holds |
|---|---|
| `CLAUDE.md` and the rule files of the areas a step touches | how the owner works; the binding rules (`.claude/rules/<area>.md`, full text `docs/reference/<area>.md`) |
| this section | where things stand, the owner's answers, the order to read |
| `docs/plan-data.md`, **Part A** | what already exists and is grown, the review's findings, how every data capability connects, the steps DA0 to DA10, working beside the slides round |
| **`docs/briefs/DA.md`** | the group brief: every step in detail (what the owner sees, the rules first file, what it grows and deletes, core rows, the blocks to rerun, done when) |
| **`docs/briefs/mocks/data-journey.html`** | the mock of every screen (17 moments, Brenvo's real columns, light and dark, a phone), drawn with today's components; open it in a browser (the owner's copy, on the first account: https://claude.ai/artifact/Y7ziXr3ShbvWm8JbRTMrnc) |
| `docs/plan-restructure.md` part 3, `docs/handoff.md`'s head | what moved and what the slides round is building now (read before every step) |

**The owner's answers of 20 December 2026** (selectable prompts): the Data screen is **the data source's own page**; Admin Control gets
**a third column, Data, "but not all capabilities may be relevant for data"** (a dash where a row does not belong); the build starts
**now, in parallel, on its own branch, on the separate account**; **build on, stop on review** (each step merged when its checks pass,
the next at once, until the owner says "I want a review"). The older choices (observations 59 and 99) all stand; Part A says where they
were renamed (steps DA, not DT: "DT1" is a slides step; cleaning is **Steps** / `PORTAL.prep`, never "recipes").

**What NV1 changed (#458, merged 20 December)**: the app lists no built-in page; every browser gets the fictional company **Brenvo**,
whose twelve dashboards are pages from files, so every dashboard a person has is a data source. **Brenvo's files
(`sample/brenvo/files/`) are the build's test data**; the checks walk the test company's page `.test/index.html` (`tools/check-block.js`
opens it by default).

**Still open, asked in DA0** (as selectable prompts): which of today's Admin Control rows get a Data switch; whether the data's mark
on a chart starts on on slides; the model of the architecture steps (DA2, DA3, DA4, DA6: Fable where the account has it, else Opus at
high effort).

**The prompt that starts the build** is at the end of this file ("The opening message for the new account's first session").

## Where things stand

- **20 December 2026: the plan is aligned to the codebase as it now stands** (the owner: "review, detail, understand, and plan your
  build ... align to the latest codebase ... I don't want you to build completely parallel, different logic"). **Read
  `docs/plan-data.md`, Part A, before anything else of the data build**: what already exists and is grown (A1), what the review found
  (A2), how every data capability connects (A3), the steps renamed **DA0 to DA10** (A4: "DT1" is a step of the slides round, built),
  working beside the slides round (A5) and the owner's open choices (A6). Where this file or the plan's older sections say DT, a
  `data.js` or "tabs Dashboard, Data, Rules", Part A wins.
- **The three data mocks were deleted by the cleanup (CL1)** and predate today's components; read them from history only for the
  owner's ideas (`git show d5fbc6c1:docs/history/mocks/data-journey-mock.html`, also `data-sheet-mock.html`, `data-screen-mock.html`).
  Step DA0 draws a new journey mock with today's components before any screen is built.

- **Nothing of the data capability is built.** Captured, mocked and planned only.
- **The owner has not said "start building".** The first session waits for those words (`CLAUDE.md`: capture first).
- **Read in this order**: `CLAUDE.md` (short since 13 December: the rules are in `.claude/rules/`, see the restructuring below);
  this file; `docs/plan-data.md`; observations 59 and 99 of `docs/observations.md`; then
  the three mocks, the journey mock first. **Where they differ, the later word wins**: this file over the plan, the journey mock
  over the data sheet mock, the data sheet mock over the first mock. What none of them says is asked of the owner, never guessed.
- **On screen the thing is a "data source"** (the owner, 13 December); the plan and observation 59 say "data set" for the same thing.
- Everything is in `main`: observation 59 and observation 99 in `docs/observations.md`; the plan `docs/plan-data.md` (steps DT1
  to DT8 with DT3a, DT3b, DT4b; section 3b the pieces, model and effort per step; section 3c what observation 99 added); the mocks
  `docs/history/mocks/data-screen-mock.html` (https://claude.ai/artifact/5Pk3oJ46kMmUh479WfeGTf, eight screens) and
  `docs/history/mocks/data-sheet-mock.html` (https://claude.ai/artifact/GG5KhHyYyopS1C5amUzwN5) and `docs/history/mocks/data-journey-mock.html`
  (the proposal for the whole journey: its own section below). **Where the first two mocks differ, the later
  one (the data sheet, observation 99) and section 3c win.** The links are pages of the first account: a new account opens the
  files of `docs/history/mocks/` instead. The first mock uses round-ended pills in places: that is a fault of
  the mock, not a design to follow (the house theme has 9 px corners and no round ends).

## What the owner has decided (observation 59, a to k; observation 99)

- A data set is **from files** (steps that replay on a newer file) or **hand-kept** (typed, with a form); asked once.
- First build: Profile and validate, Clean and shape, Map and master lists, Relationships and lineage, and **business rules as a
  rule builder "when, then"** (approvals and actions wait for project management).
- **Pages from files become data sets**; the portal's own pages (Chargeback, People, Projects, CHRs, Run Support) are untouched.
- Kept **in this browser, shaped for an account**; nothing through the shared store.
- **Rules first, the assistant later**; no model in the loop.
- **Bad data is marked, never blocks** a chart.
- **Friendly, not "just a screen of cells"**; no macros, no cell-by-cell dressing, no pivot in the sheet, one table a sheet.
- **Order: in parallel with the slides round.**
- **Mode, once started: build on** (12 December 2026, chosen "Start, and build on", then "Hold it do not start yet"): each data
  step is merged when its checks pass and the next starts at once, until the owner says stop. **Confirm this mode with the
  owner when they say "start building"**; it was chosen while the build was on hold.
- **Still open: the model for DT1** (the plan says Fable at the highest effort; the owner was asked Fable or Opus and has not
  answered). Ask it as a selectable prompt.

## The journey mock (13 December 2026)

The owner: "Whatever you build, it has to be Madhouse theme design guidelines, and it has to be super friendly. User experience
has to be great and align to existing application design. I want you to understand this, review what is there, and propose to me a
final mockup of how the user journey on the screen works." (Kept here, not as a numbered observation, because the slides round's
coordinator numbers `docs/observations.md`.)

The mock: `docs/history/mocks/data-journey-mock.html`, https://claude.ai/artifact/4orhD4yqxMpWhw4mkfyDJs (slug
`1ed64102-cbd2-4838-822e-6bd3b3c4313c`). Eleven moments in the app's own frame (its top bar, home, start window, tabs, tiles),
house theme values only (9 px boxes, 6 px small, 32 px controls, no round ends): Start (New > New data source, a Data kind on the home),
Bring it (the start window: upload, paste, type), What we read, Your data (the data sheet of observation 99 as the Data tab),
Clean (before and after, steps), Rules (a rule as a sentence, tried on the data), Match names (to a list of one's own), Make a
chart (Place on the dashboard), Dashboard (a mark on a tile, Where this comes from), Next month (the steps run again, two questions
at most), All your data (Your data sources). **This mock is the proposal for the journey; it wins over the two earlier mocks
where they differ** (the owner: "Merge it as the proposal"). Its "To decide" points stand under each moment; those the owner
has answered are below, the others are asked as selectable prompts before the step they belong to is built.

**The owner's answers (13 December 2026, selectable prompts)**: where data lives: "On the home, as a kind" (New > New data source, a
Data kind beside Dashboards and Presentations, a tile that says how ready it is; Your data sources stays the list of all);
what opens after Create: "The Data tab"; rules: "A third tab, Rules" (Dashboard, Data, Rules); the mock: "Merge it as the
proposal"; **its name: "Call it as a new Data Source"** (with a red mark round the New menu's "New data": the menu line
and the button read "New data source", and the thing is called a data source everywhere on screen, as "Your data sources"
already says; the plan's "data set" is the same thing). Still open: the other "To decide" points of the mock (type a table from the first step; a Clean menu beside what was
found; three outcomes of a rule; which lists first; "Put on a slide" from the sheet; the mark on a tile while presenting; April
used at once when nothing needs a decision; who sees how data sets relate).

## The long view: the data layer must cater to later capabilities (13 December 2026)

The owner: "You are a data architect... Today, we have slides and dashboards. Tomorrow, I want to add a project management
capability, a Salesforce capability, and an HR capability. Keeping a long-term thought process, what more can you offer to bring
capabilities into this data management topic capability". And, corrected the same day, when a mock of project management was
offered: **"No, I don't want you to build the capability. I was just thinking from a data perspective. A source file can be project
management data, can be HR data, or can be some sales data. I just wanted to let you know I'm building these capabilities in the
future. The data-related thing that you are building should be able to cater to these capabilities. I don't want you to build
these capabilities."**

So: **no capability (project management, sales, people) is built, planned or mocked as part of the data build.** What it asks of
the data build is only that a data source of any such kind works well in it. The owner chose three things to shape for from the
first step ("Things, with one record each", "Relationships and hierarchy", "Metrics, and plan beside actual"; "History and stages"
was not chosen: do not build for it, do not shut it out):
- **Nothing in the data layer names a trade** (no project, deal or employee in code): what a column means is a line of a list
  that can grow (DT6's meanings), so a later capability adds its own things as descriptions.
- **A column can be the ID of a thing**, so the same person, project or customer is recognised across data sources (DT5, DT6).
- **A data source can say which column is its parent** (a task's project, a person's manager), so figures can be added up a
  tree later.
- **A metric is a description kept apart from any one dashboard**, and a plan is a data source of the same shape as its actual.
These are requirements on `PORTAL.data`'s model, to be placed in the plan's steps with the owner; they add no screen.

A mock of project management on the data layer was drawn before the owner's correction and removed at the owner's word
(the file and its published page): there is nothing of it to build from.

## How to build beside the slides round without disturbing it

- **A branch of the data build's own** (the session's assigned `claude/...` branch); never the slides coordinator's branch.
- **New files for almost everything**: `templates/data.js`, `templates/grid.js`, `templates/datascreen.js`, their styles as new
  blocks at the end of the stylesheets, their checks as new walkthrough blocks and unit tests. **Do not change** the canvas, the editing
  screen and presenting (the folders `templates/canvas/`, `templates/editor/`, `templates/present/`), `panel.js` (use it as it is),
  `deckfile.js`, `brand.js`.
- **Shared files take small, additive changes only** (the parts of `templates/shell/`, `shell.html`, `shell.css`,
  `views/home.js`, `workspace.js`, `views/sheet.js`, later the parts of `views/lib/widgets/`): a hook, a line of a list, a new block; never a rewrite or a reformat.
- **Before every merge**: `git fetch origin main && git merge origin/main`, `python3 -m engine build` leaves `git status` clean,
  the unit tests, `python3 tools/tokens.py --check`, the step's own block and **the slides' blocks that the shared files feed**
  ("Your documents", "The workspace", "One experience for every presentation", "The Templates screen") with
  `tools/check-block.js`; `site/` is built after the merge of `main`, never merged by hand.
- **Two coordinators merge into one `main`**: merge only when no slides merge is in flight (look at the open pull requests), and
  after a merge wait for Cloudflare's production deploy as `docs/handoff.md` describes. The slides coordinator is
  `session_01R7sWUMBKPHWtSo2NBmR54s` on the other account; sessions of another account cannot be messaged, so what the two must
  tell each other goes into this file and `docs/handoff.md`.
- **Do not edit `docs/handoff.md`, `docs/history/round-summary.md` or `docs/plan-editor.md`**: they are the slides round's. This file and
  `docs/plan-data.md` are the data build's; record each step here (what was built, its pull request, its limits, the decisions).
- **A preview artifact of the data build's own** on the new account (how one is published: `docs/handoff.md`, "How the preview is
  published in the new account"); never republish the slides round's preview.

## The repository is being restructured (13 December 2026; observations 103 to 105, `docs/plan-restructure.md`)

Told by the slides round's coordinator (`session_01R7sWUMBKPHWtSo2NBmR54s`), who runs it on the owner's word; checked on `main`,
where step RS1 is merged. What it changes for the data build:
- **Where the rules are**: the root `CLAUDE.md` is short (146 lines); the rules of each part of the app are in
  `.claude/rules/<area>.md`, their full wording in `docs/reference/<area>.md`. The root's table says which area owns which files.
  Read the root and the rule files of the areas a step touches (for the data build first `ingest`, `kpi`, `workspace`, `pages`, `ui`).
- **Where a step writes its rules**: into its area's two files, never into the root (`tests/test_rules.py` fails when the root
  passes 150 lines or a rule file 200).
- **Merge `main` before a step's first commit**, so the step starts from the instruction files as they stand.
- **What has moved by 14 December 2026** (the list kept up to date is `docs/plan-restructure.md`, part 3, "What has moved so far"):
  finished history is in `docs/history/` (the three data mocks are `docs/history/mocks/data-*.html`); **the five largest scripts
  are folders of parts**: `templates/shell/`, `templates/editor/`, `templates/canvas/`, `templates/present/` and
  `templates/views/lib/widgets/`, each with a `parts.txt` that lists its parts in order (a part is changed in place; a new part is
  a file and a line of that list; `python3 -m engine.parts shell.js` reads a script whole). Where this file or the plan still says
  `shell.js`, `editor.js`, `canvas.js`, `present.js` or `widgets.js`, read the folder.
- **Still to come, and it touches the data build**: RS5 moves the first company's real data (`data/`, `inbox/`, `sources/`) out to
  a private repository, with a made-up sample written by a script in its place; RS6 makes the first company's pages a pack. They
  run only at a boundary between two rounds.
- **"New features are built rules first" (observation 108)**: said by the slides coordinator on 14 December; it was not yet
  written in `docs/observations.md` on `main` that day. Look for it there and in `docs/plan-restructure.md` before step DT1, and
  ask the owner what it means for the data build if it is still not written.
- **The restructuring's coordinator since 14 December is `session_01R7sWULVPJ11Cta4toawnNt`. A session of another account cannot
  message it**: before each data step look at `docs/plan-restructure.md` and
  `docs/handoff.md` on `main` for what has moved, and ask the owner where it is unclear.
- Name nothing new after the repository's old name (it is to be MadavStudio).
The briefing of seven points is at the head of `docs/plan-restructure.md`, part 3.

## The owner's standing wishes that a session's memory held (they are not all in `CLAUDE.md`)

- **Keep credit use down** (12 December 2026: "Make sure we are not creating text, objects, and stuff unnecessarily unless it is
  absolutely required... I will leave it to your judgment"): short reports, ranged reads, each walkthrough block run once, one
  narrow independent checker, rare check-ins. Required checks are not dropped to save credits.
- **The Madav house theme exactly, in every mock and build** (observation 72: "Anything we design on UI has to be Madhouse theme
  design. I don't want deviations"): values from `themes/house.json`; corners 6 px small and 9 px for boxes, tiles, controls and
  buttons; no fully round ends.
- **No new screen where an existing one serves** (observation 97).
- Plain words to the owner (observation 37); every choice a selectable prompt; none of the names of other makers' office programs
  in new code, comments or checks (observation 51, `tests/test_names.py`).

## The opening message for the new account's first session

What the owner pasted into the first session of the separate account, on 20 December 2026 (a record; its last sentence is replaced by decision 5575):

> You are the coordinator of the data build of Madav Studio (repository `DTCKit/DTCKit`), on a separate Claude account, in parallel
> with the slides round, whose sessions you cannot message. Start with `docs/handoff-data.md`, its section "Start here (20 December
> 2026)", and read what it lists: `CLAUDE.md` and the rule files it points to, `docs/plan-data.md` Part A, `docs/briefs/DA.md`, and
> open the mock `docs/briefs/mocks/data-journey.html`. Work only on the branch this session is given, follow the brief's rules for
> working beside the slides round, and build nothing that duplicates what the app already has: grow it.
> First tell me in plain words what step DA0 changes in the app, then ask me DA0's open choices as selectable prompts.
> Then start building: build on, one step at a time, each step checked and merged when its checks pass, the next at once, until I say
> "I want a review". Report each step in plain words with what I can try and where. When this session grows long, stop at a clean
> point (everything merged, nothing running) and give me the prompt for the next session.

## Steps built

### DA5b: a data source's health on its tile and in Needs attention (22 December 2026; #742, bce4c7e; decisions 9256 to 9261; built on Opus 5.5 high)

- **What the owner sees**: Home > Data sources: a source with kept checks says "All checks pass" or "2 checks found
  something" (amber) in its tile; the bell (Needs attention) lists under "In the data" each source whose checks found
  something, its click opens the source's page with the card Checks open; a newer file is followed with no reload.
- **A fault of DA5a mended here** (asked by the coordinator): a source with a column of the reader's own had no health;
  the checks now run on the table the page shows (`PORTAL.sources.issuesOf(d, null, checks)` builds `derive(d)` in its
  one pass; one line of `record`).
- **Shared files**: `templates/sources.js` (`issuesOf`, `health`, `healthOf`, `attn`; `tiles` hands on `health`,
  `found`), `templates/ingest.js` (`cutFor` keeps `health` beside the head), `templates/shell/documents.js` (`pgHealth`,
  `srcFound`; `pgFresh` repaints the bell; `srcLead` carries `checks`), `templates/shell/bar.js` (one more kind of entry
  in `paintBell` and the bell's menu), one line each of `views/home.js`, `views/data.js`, `styles/portal.css`;
  `reading.js` not touched (About this data stays word for word).
- **Reviewed** on cc36e75, alone: build, tokens, the Node checks, U9, U12, the walk from DA3a to the end with no failed
  check, unit 668 (`main`'s `dash.addBlock`; `test_split`, the intermittent one); on 804348d (TH-C merged in): build
  clean, tokens, check-sources, check-datarules, the guards. The one link: version id 1797969586-945c.

### DA4e1: a file's table worked as a look (22 December 2026; #739, 88d0862; decisions 9240 to 9249; built on Fable)

- **What the owner sees** (a data source's page, a file's table): a column's edge dragged sizes it, a double click fits
  it; a heading dragged moves the column; a column's card has the section **Look** (Hide this column, Fit its width, Hold
  the columns up to here) and a right click or long press on a heading the same three; "1 column hidden" with Show all
  above the table; a rail of three at the right of the search (Compact, Normal, Tall rows) with Undo and Redo. It is
  kept with the source and never touches the data; a newer file keeps it by the columns' keys.
- **Built as recommended, the owner told in the merge's summary**: Download "With its values" follows the page (a hidden
  column left out, the page's order); "As a template" and "With its formulas" are not touched by a look.
- **Limits**: the search and a filter still read a hidden column; an edge is dragged by a mouse only (a finger fits from
  the card or menu); a source of the portal's own has none of this.
- **Shared files**: `templates/sources.js` (`look`; `sheet`'s `o.cols`), `templates/grid.js` (read mode: `desc.look`,
  `api.look`, `said.look`, `vis`, `lay`, `pin`, the head's gestures; `edgeDrag` and `dropMark` now serve the handmade
  sheet's heads too: `sizing` deleted, `sizeHead` added), `templates/ingest.js` (`PG_CARRY` gains "look"),
  `templates/shell/documents.js` (`pgLook`), `templates/shell/themes.js` (`pages.look`), `templates/views/data.js`,
  `templates/styles/portal.css`, `themes/house.json` (one shadow step by `tools/tokens.py`), `tests/test_core_engine.py`
  (`LINES` gains the page's line of Undo), budgets `data.look*`.
- **Reviewed**: on 2c665c6 the build, tokens, the Node checks, DA2a and unit 668 (`main`'s `dash.addBlock`, `test_split`
  by timing); the walk from DA3a to the end stopped twice at two different places beside other work (a helper's
  navigation in DA3c4a's block; a download's wait in DA4g2's), so it was run again on b6192c1 and b85e794 in three
  parts with nothing beside it: no failed check (188, 14 and 517 checks). The one link: version id 1797964938-6bab.
  **Learnt: a long walk is run alone; a build of the link beside it is enough to time a download's wait out.**

### DA4g2: a handmade sheet downloaded with its formulas (22 December 2026; #738, a65e23d; decisions 9250 to 9255; built on Opus 5.5 high)

- **What the owner sees**: on the page of a sheet that holds a formula, Download offers a third tile, "With its
  formulas" (none where no formula is kept): each formula a working formula in its cell with its result kept, every other
  cell its value, the widths the reader set; a formula the file cannot carry is written as its result and the page says
  once how many.
- **Decided by the coordinator** (the worker's question, recommended): a formula that answers a date writes the day's
  number for now (the writer has no number formats); a date style is a later step.
- **Limits**: looks (bold, colours) are not carried; figures typed as "1,200" or "12%" are written as their words; the
  whole sheet is written whatever the page's search shows; at 390 px the Download window's three tiles wrap to two lines
  (the window is `templates/present/`'s).
- **Shared files**: `templates/formula.js` (a fifth value on five lines of `FNS`/`MORE`; `fmOut`, `PORTAL.formula.out`),
  `templates/views/lib/kpihost.js` (`PORTAL.sheet` takes a cell `{ f, v }` and `o.widths`; without them byte for byte),
  `templates/sources.js` (`sheetOut`, the way `o.sheet`), `templates/shell/documents.js` (`pgSheet(id, any)`,
  `srcSheet`), the download lines of `templates/views/data.js`.
- **Reviewed** on 42c6c8f with `main` merged: build, tokens, the Node checks with check-fileplay and check-deckfile, N15c,
  the walk from DA3a to the end (section 17's "Observation 458"; DA3e's dark card and one check of DA3p2b by timing
  beside another review: DA3p2b's block passes alone), unit 667 with `main`'s one failure; on c4437a6 (DA5a merged in):
  build clean, check-cells 121, check-sources, the guards, its block and DA3p2b's. The one link: version id
  1797961518-7ee9.

### DA5a: checks on a data source, the issues and its health (22 December 2026; #726, ee61784; decisions 9230 to 9239; built on Fable)

- **What the owner sees** (a data source's page): a chip in the head, "Checks" before any is kept, then "All checks
  pass" or "2 checks found something"; a click opens the card Checks in the side panel: a card a column, each line a
  check in plain words with a switch ("Order ID is never empty", "Order ID looks like SO-000000", "Region is one of 4
  values", "Revenue is between …"); one that finds rows says how many with **Show them** (the table shows those rows
  alone, a chip with its cross); a column's card has the same lines; a column's head wears a thin band; a newer file
  runs the kept checks again. Nothing is changed, nothing blocks.
- **Decided by the coordinator** (the worker's question, recommended): before any check is on the chip says "Checks".
- **Limits**: a check's own values (a list, a range) are those proposed when it was switched on; a source of the
  portal's own has no chip; the French and Spanish sentences are made by patterns round the column's name.
- **Shared files**: new `templates/datarules.js` (`PORTAL.datarules`), `templates/grid.js` (the state `only`,
  `PORTAL.grid.only`, `band(c)`, the api's `only` and `heads`), `templates/profile.js` (`form`), `templates/sources.js`
  (`record`: `checks`, `issues`, `health`; `column`: `checks`), `templates/ingest.js` (`PG_CARRY` gains "checks"),
  `templates/shell/documents.js` (`pgIssues`, `pgChecks`), `templates/shell/themes.js` (`pages.checks`),
  `templates/views/data.js` (`chk*`), budgets (`data.checks`, `checkCol`).
- **Reviewed** on 2bc0db4 with `main` merged: build, tokens, the Node checks with check-datarules, DA2a, the walk from
  DA3a to the end (only section 17's "Observation 458" check, mended by its FX8), unit 668 with `main`'s one failure.
  The one link: version id 1797959424-fb7e.

### DA3p2d, second part: the grid at volume; the line of what the app handles (22 December 2026; #715, 510d5be; decisions 9149 to 9153; built on Fable)

- **What the owner sees**: under the drop area of New data source (and under Upload in the Bring in window for a data
  source) one line, the owner's A word for word: "Up to about 250,000 rows every click answers at once; larger files are
  read too and take longer." On a large source's page a sort, a column's filter, a scroll and the page opened again
  answer sooner; past about a million rows the last rows are reached by scrolling and by End.
- **Measured at 250,000 by 50** (the worker's; before / now): a sort 698 / 153 ms; a column's filter opened 1.7 s / 39 ms;
  the page opened again 1.7 s / 147 ms; the last key of a search 3.2 s / 332 ms. **Still slow, named**: the first keys of
  a search at 50 columns (about 1 to 2 s, once a visit); bringing a file in (the reader's passes, the brief's point 8,
  left); a dashboard's opening (point 6, left: the KPI engine's passes; the owner's analysis session proposes a series).
- **The three limits of D-11, unchanged, for the owner's decision when asked**: a grouping's value cut at 120 characters
  and a column's name at 60; twelve columns of one's own a data source; six links a data source.
- **Shared files**: `templates/grid.js` (read mode only: `order`, `lowOf`, `inkOf`, `rowsOf`'s `draw` with the scale past
  the tallest element where there are no tops, `row`, `work`, `go`, `across`, `cellsIn`, `footDraw`), `templates/profile.js`
  (`one`), `templates/sources.js` (`record`), `templates/bringin.js` (`volume`, `paneUp`), one line each of
  `templates/shell/documents.js` and `shell.css`, two of `templates/views/data.js`; `tools/perf/budgets.json` (`gridFoot`,
  `profileCol`).
- **Reviewed** on 4bdc494 with `main` merged: build, tokens, the Node checks, DA2a, the walk from DA3a to the end (only
  DA3e's known dark-card timing), unit 658 (`main`'s `dash.addBlock`; `test_split` by timing); then on 3c411ec (DA4a3
  and DA3d3 merged in): build clean, check-grid, check-bringin, check-cells, the guards, its block, DA2a and DA4a2.
  The one link: version id 1797939958-619f. The branch `claude/da-da3p2d-2` (the worker's spare copy) is no longer needed; this session may not delete it (a push to another branch is refused).

### DA3d3: data first, strict: a dashboard only from a data source that exists (22 December 2026; #701, 65d88de; decisions 9190 to 9197; built on Fable)

- **What the owner sees**: New > New dashboard lists the reader's data sources and the templates; with no data source it
  says "Make a data source first: a dashboard is drawn from one." with the button New data source. A source's card, Make
  a dashboard on a source's page and a source picked in a template's window open one window straight on its **charts**
  (proposed, all ticked, the dashboard's name asked there; "Columns and filters" the quiet way back; the owner's "Open on
  the charts"). A file dropped on the home, a section's Add entry and Bring your figures make a data source.
- **Deleted from the codebase**: the card Bring a file in, a template's Bring new figures (`#tp-bring`), `pgPick`,
  `pages.pick`, `pages.bring`, the bring-in make `dash`, `tpUseDash`, with words, Help and checks.
- **Left, named in the guard** (`MAKER_LEFT`, `described`): the assistant's dashboard from described rows ("to decide").
- **The rules split**: the new area `.claude/rules/data-make.md` with `docs/reference/data-make.md` holds DA3d1, DA3d2
  and DA3d3 (a row of `CLAUDE.md`'s table); `data-page.md` is at about 180 lines again.
- **Shared files**: `templates/shell/documents.js` (`brOpen` two forms, `pgAsk`, `pgDash`), `templates/shell/templates.js`,
  `templates/bringin.js` (`MAKES`), `templates/sources.js` (`asked`, `filters`), `templates/shell/themes.js` (three entries
  of `PORTAL.shell.pages`), `templates/shell/shared.js`, `templates/views/home.js`, `templates/shell.css` (the window's
  head wraps on a phone), `tests/test_dashreads.py` (the rule `makers`), `tools/check-served.js` (about 55 blocks brought
  along through the head helpers `srcPick`, `dashOf`, `toCharts`, `makeDash`; six blocks start from `keptBefore`).
- **Reviewed** on 7c0041a: build, tokens, the Node checks, the 31 older blocks it changed and the walk from DA1b to the
  end, unit 658 (`main`'s `dash.addBlock`; `test_split` by timing, passes alone); then on 3fd73c4 (main merged three
  times more): build clean, the guards, its block and DA3e's alone. The one link: version id 1797939261-32be.
- **Known on `main`, section 17's, told to its coordinator**: Y3's Spotlight check and RN1c's phone pill check.

### DA4a3: a handmade sheet with no ceiling, 250,000 rows fast (22 December 2026; #704, cc523dd; decisions 9198, 9199, 9208 to 9213; built on Fable)

- **What the owner sees**: Edit the data no longer says "holds up to 5,000 rows"; a paste past 5,000 rows lands whole;
  a file's draft of any size has Edit the data; Copy… offers "A free sheet" at any size, nothing greyed (the doubled
  sentence gone); Save reads "Saving…" with a per cent and never holds the page.
- **Measured at 250,000 by 50** (the worker's, `tools/perf/sheet.js`; before / now): a row put in 43.7 s / 0.26 s; a column
  57 s / 0.18 s; Undo 0.9 s / 0.06 s; Save not kept / kept in 23 parts in about 84 to 96 s, the page never held longer
  than 2.1 s (about 75 to 85 s of it the app's own file reader in its worker); opened again 0.6 to 0.8 s.
- **Named, not built**: rows past about 980,000 (the browser's tallest element; DA3p2d's second part scales the read
  mode's scroll); a faster file reader would be a step of its own (it speeds every file brought in): to propose to the
  owner after the DA4 line; the grid's notes ("3 rows pasted.") are not in the three languages since DA4a2.
- **Shared files**: `templates/cells.js` (bands of 256 rows; `LIMIT` and every use deleted; `rich`, `raw`, `result`),
  `templates/formula.js` (`live`, `moved`; a row of seven figures), `templates/grid.js` (`sheetEdit`), `templates/ingest.js`
  (the job `retyped`; `cutsOf` knows `fm`, `f`, `at`), `templates/sources.js` (`copyWays` without `ok`/`why`, `COPY_LIMIT`
  deleted, `alike`; `lists`, `pieces`, `whole` cut a sheet's long `fm`, `f`, `at`), `templates/shell/documents.js`
  (`pgRetype`, `pgSheetSoon`), `templates/views/data.js` (`edit`; three reads in the Formula card's host `FCD`: `fxCur`,
  `FCD.shows`, `FCD.would`; `templates/fcard.js` not touched). **A record's `sheet` is now short lists**
  (`{ v: 2, n, at?, cw, rh, fm: [[r, c, text]], f: [[r, c, look]] }`); one kept before (`sheet.rows`) still reads.
- **Checks it mended**: DA3p2d's block (a saved sheet is a head and two parts); the second copy of DA4h's check in the
  block "a downloaded HTML presentation" (it read "The figures were changed" at the start; the count stands first).
- **Reviewed** on 02224cb: build, tokens, the Node checks, N15c, the walk from DA3a to the end, unit 659 with `main`'s one
  failure; on bec79e8 (FC1 merged in): build clean, check-cells 115, check-core, check-register, the guards, the blocks
  "Formulas by clicking" and DA4a3. The one link: version id 1797936843-bfd9.

### DA4j: Add a column and Join made plain (22 December 2026; #703, 4d206d6; decisions 9200 to 9207; built on Opus 5.5 high)

- **What the owner sees** (a data source's page): Add a column offers "Combine values", "Ranges of a figure", "Calculate",
  opens on the grouping with the fewest different values (never an ID), with one line under the choices that says what
  the chosen one makes, from the source's own columns. The window "Join with another data source": Join with, By the
  column, Join, Cancel, nothing else; "Linked" reads "Joined".
- **The owner's answer** (22 December, to the fourth coordinator): Calculate with one figure: "Keep it usable" (greyed
  only when the source has no figure; decision 9204).
- **Deleted from the codebase** (the owner's "Delete from the codebase"): the quiet line `#link-quiet`, "Read as the
  same", the window's lead, "Make a new dashboard of the two" (`#link-new`), `out`/`near`/`kind` of `linkable`.
- **Shared files**: `templates/sources.js` (`columnStart`, `linkable`), `templates/shell/documents.js` (`pgColumn`,
  `pgLink`), `templates/views/data.js` (the words Joined), `templates/shell/languages.js`, `templates/help/manual.json`,
  `templates/shell.css`; `.claude/rules/data-page.md` at 198 lines (its lines folded into DA3h's section).
- **Checks it mended, main's**: PT1's two checks of the row of tools (Edit the data is the one button with words);
  DA3b3's check of the head reads "Used on" by its own element (`.ds-used:not(#ds-state):not(#ds-none)`).
- **Reviewed** on c767c56: build, tokens, the Node checks, PT1, the walk from DA3a to the end, unit 654 with `main`'s one
  failure; then on 8036fad (main merged): build clean, check-sources, the guards. The one link: version id 1797932951-2214.

### DA3p2d, first part: the store's mends of volume (22 December 2026; #673, 183bc7b; decisions 9146 to 9148; built on Fable)

- **What the owner sees**: nothing new on screen. A change that touches no row (a column renamed, a kind changed) is kept at
  once on a large source; Download of a data source no longer fails on a very large table (1,000,000 rows by 14 columns).
- **Shared files**: `templates/ingest.js` (`putParted` writes the head alone when the rows are the very lists it holds:
  `HELD`, the mark `rows.v`; `headPut` counted), `templates/sources.js` (`bulk`; `parts`, `whole`, `pieces` cut a handmade
  sheet's `typed` and `sheet.rows` too), `templates/views/lib/kpihost.js` (`PORTAL.sheet` writes the sheet in pieces, the
  same bytes; a promise past 250,000 cells), one line of `templates/shell/documents.js` (`pgCells` asks `pgLoad` for a
  sheet's cells not read yet), `tools/perf/budgets.json` (`data.save`: `partPut` 0, `headPut` 1).
- **Reviewed** on 9ab5d7c with `main` merged: build clean, tokens, thirteen Node checks, the blocks DA3a, DA3c1, DA3c2,
  DA4g1 (its check of the row of tools mended there), DA4c1 and its own passed; unit 654 run, the one known failure
  (`test_budgets`, `dash.addBlock` 18 over 16, `main`'s); the third coordinator's whole walk on its older head had passed.
- **The one link** updated from 183bc7b: version id 1797930329-7992.

### DA4c1: a file's data source is edited freely while nothing draws on it (22 December 2026; #684, 827275b; decisions 9164 to 9171; built on Fable)

**What the owner sees** (Home > Data sources > a source): in the head a line of its state, "Draft: nothing draws on this yet,
so you can change anything." or "In use: 1 dashboard and 2 charts on slides or other pages draw on this."; first in the row
of tools the worded button **Edit the data** (`#ds-figures`, the id kept; the small icon at the row's end is gone), which on
a draft up to 5,000 rows by 200 columns, a file's too, opens the sheet (any cell, rows and columns deleted, formulas, Undo,
"Save the data"); after Save "2 cells changed, 1 row deleted …" and in the head "Edited by hand: N changes since the file
was loaded."; a newer file (by hand, a folder, a drive, autopilot too) on an edited source asks "Replace: your N changes are
lost" or "Keep mine: the new file is set aside"; in use or past the limit the button is greyed with its reason; Rename a
column wears a small text field with a caret, no pencil (the owner's D-21). **Rules**: `PORTAL.sources.state` (draft or use,
with `linked`), `edits`, kept as `source.edits`; one answer `pgEditable(id)`; a table the reader typed over stays editable
however it grows (`source.free`); `pgCells` asks `PORTAL.sources.cells`, `pgSheetSoon` in slices of 500 rows; every path of a
newer file asks `pgEdited` (`pgNewer`; `wtFrom` in `templates/shell/watched.js` with `PORTAL.watch.tell(…, edits)`; three
side doors closed by `wtAsks`). **Measured** at 4,999 by 200: the sheet stands in 0.6 s; Save 3.6 s in one task (`pgRetype`
as it is: handed to DA4a3). **Limits**: a draft past the sheet's limit and a large source in use wait for DA4a3 and DA4d;
the watch's question was walked through a stood-in folder. **`.claude/rules/data-page.md` stands at 199 of 200 lines: the
next step that writes there splits it.** The walk's blocks DA3a, DA3c1, DA3c2, DA3h and DA4h read the row of tools at its
ends now, no typed list. **The review**: build clean, tokens, thirteen Node checks, the guide, fourteen blocks, unit tests
with only main's two; the main artifact updated (version 32, main 827275b). Section 17's coordinator was told FC1 may start.

### DA4h: a dashboard chart's figures are edited in the Data Factory (22 December 2026; #686, 6438a6e; decisions 9184 to 9189; built on Opus 5.5 high)

**What the owner sees**: on a dashboard, a chart made from typed or pasted figures has in its three dots "Edit the figures in
Data Factory" (in place of "Edit the figures"); it opens the source's page `#data-<id>` with the sheet open and a line "Back
to <the dashboard>" (`#ds-back`, for that visit only); the editing screen's "Its figures" leads the same way; slides keep
their window. **Shared files**: `templates/views/lib/widgets/chead.js` (the entry `factory` after `figures` in `ORDER`),
`heads.js`, `hand.js`, `window.js` (`figsLead`; `openFigures` is the slides' alone), `reading.js`,
`templates/shell/documents.js` (`srcLead(id, { edit, back })`, `srcAsked`), `themes.js` (`pages.asked`), `views/data.js` (a
few lines: `backTo`), `tests/test_dashreads.py` (`ALLOWED = ()`, the class `Lead`), `tests/dashreads_allowed.json` (no entry
left). **Open for the owner**: the editing screen's button still reads "Its figures / Edit the figures"
(`templates/editor/dashpanel.js`, section 17's). **The review**: build clean, tokens, the Node checks, the blocks DA3c3, DA3g,
DA4a2 and DA4h passed; unit tests with only main's known two; the main artifact updated (version 31, main 6438a6e).

### DA4b2: a click names a cell in the formula bar; columns fit their contents (22 December 2026; #683, b021c17; decisions 9180 to 9183; built on Opus 5.5 high)

**What the owner sees** (Home > Data sources > a typed source > Edit the figures): while the formula bar holds a formula being
typed (it begins with "=" and has the caret), a click on a cell writes its name at the caret and a drag its range; a click
right after a name written by a click replaces it, after "=", an operator, a bracket, a comma or a colon it adds; the cell in
hand stays, the named cells are lit; Enter puts it (one step of Undo), Escape gives the cell's words back; where no name can
go (plain words, after a figure, after a name typed by hand: the owner's choice A stands) a click puts and moves as before.
**A column with no width of its own is as wide as the longest of its heading and its cells** (the owner, D-19), from 1 inch
to 4 inches, refitted when a cell is put (never at a key), nothing kept (`cw` stays 0). **Shared files**:
`templates/formula.js` (`PORTAL.formula.insert`, pure, between the app's marks), `templates/views/data.js` (`fxBar`: `fxAsk`,
`fxName`, `fxPut`; the bar puts on blur, its `change` listener is gone), the sheet's part of `templates/grid.js` (`cwPx`,
`fitted`, `measure`, `fitOps`, `widths`; a WeakMap a sheet value), `templates/cells.js` (`wide(n)` exported). **Guarded**: the
count `sheetFit` (one a column measured) in the budget's `sheet.paste` 200, `sheet.fill` 2, `sheet.insert` 0. **Limits**: a
head names B2:Bn, never B:B; the bar updates when a drag ends; a width is counted in letters, not measured in the font.
**For section 17's FC1**: DA4b2 is in; DA4c1 (#684) is the other one it waits for. **The review**: build clean, tokens,
thirteen Node checks, the guide, the blocks DA4a2, DA4b, DA4b2 passed; the main artifact updated (version 30, main b021c17;
section 17 had published in between: the saved copy held Copy but not `insert`, so it was a build of an earlier `main`).

### DA4i: Copy a data source (22 December 2026; #687, 14e5742; decisions 9172 to 9179; built on Opus 5.5 high)

**What the owner sees**: Home > Data sources > a source's page: the icon Copy… (`#ds-copy`, after Make a dashboard) and Copy… in
a tile's three dots. A typed or pasted source is copied at once; a file's source asks once in the house's window with the one
rail: "A free sheet" (greyed with its reason past 5,000 rows by 200 columns) or "Another file source"; Make the copy. The copy
("<name> copy", then "<name> copy 2") is a source by itself under Your figures, opens on its own page and says once "A copy of
<name>. It stands on its own: nothing that changes <name> changes it."; own columns, renames, kinds and links come along,
dashboards do not; it watches no folder or drive; with 50 sources in use the window says so and makes nothing.
**Shared files**: `templates/sources.js` (new `cells`, `copy`, `copyWays`, `copyName`; `menu` gains `copy`),
`templates/shell/documents.js` (new `pgCopyWays`, `pgCopy`, `pgCopyRead`, `pgCopyAsk`), `templates/shell/themes.js` (two lines
after the `pages` object: `copy`, `copyWays`, `copied`), `templates/views/data.js` (the tool, one line before `#ds-said`),
`templates/views/home.js` (the menu's entry), languages, the Help's entry `copy-source`, `tools/perf/copy.js` and the budget's
step `data.copy`, the walk's block "DA4i: Copy a data source" (20 checks). `PORTAL.sources.cells(d, { from, to, head })` is the
one writing of a file's table as cells: DA4c1's `pgWords` should ask it. **Measured**: Another file source at 250,000 by 12
copied in about 35 ms and kept in about 160 ms; a free sheet at 4,999 by 12 about 330 ms. **Limits**: no copy of a source of
the portal's own or of a dashboard; a free sheet writes the file's own headers (renames carried as names), own columns stay
`calc` on top; a blank grouping value is written "Not given"; a data page opened from another data page is drawn twice (the
view's own `hashchange` beside the router's `show`: found, older than this step, left: a small mend for DA3p2d's second part or
its own). **The review**: build clean, tokens, thirteen Node checks, the guide, the blocks DA3b1, DA3d1 and DA4i passed; unit
tests with only main's known failures; the main artifact updated (version 28, main 14e5742).

### DA4b: formulas by clicking (22 December 2026; #666, c2557c0; decisions 9156 to 9163; built on Fable)

- **What the owner sees** (a data source of typed or pasted figures > Edit the figures): a formula bar over the sheet (the
  cell in hand's address, what is typed in it, the button "Build a formula"; while typing, the cells a formula names are lit
  in the colours of the bar's words; Enter or leaving puts it, one step of Undo); the side panel's first card, Formula:
  "What should this cell show?" as 13 cards in plain words in five groups (Add up, Average, Count, Smallest, Largest, Round a
  figure; If … then; Join words, A part of words; Today, Days between, Month of; Look at another cell); a card asks its
  parts one at a time, each picked by a click or a drag in the sheet (the cell in hand stays) or from a short list, typed
  only while it waits; the card reads "Adds up B2 to B4", shows the range's first values and the result; Put it in the
  cell. A cell holding such a formula opens the card filled in, each part a chip; a chip picked again changes the formula
  at once. "Every function" lists all 57 with what each does. A formula that fails says why in words. Today shows a day.
- **Functions added** (30; 57 in all; in `templates/formula.js`, so live on a slide's and a dashboard's table at once):
  ROUNDUP, ROUNDDOWN, INT, MOD, POWER, SQRT, MEDIAN, PRODUCT, COUNTBLANK, NOT, IFS, ISBLANK, ISNUMBER, ISTEXT, TRIM, UPPER,
  LOWER, PROPER, SUBSTITUTE, FIND, VALUE, TEXTJOIN, YEAR, MONTH, DAY, WEEKDAY, DAYS, DATEDIF, EDATE, EOMONTH; `names` stays
  N15c's 27 (the canvas's check holds that list word for word), `all` lists every one.
- **How it is built**: `PORTAL.formula` gains the cards and a formula as picks and back (`parts`, `write`, `told` (the
  brief's `say`: that name was taken), `refs`, `why`, `about`; between the app's marks, not in a downloaded file); the
  grid's `ask(fn)`, `lit(list)`, `shows(r, c)` (`sheetEdit` only); `fxBar`, `fcSec` in `templates/views/data.js`; the Help
  entry `formula-by-clicking` (the Help may not hold the word "function": it says calculations); `tests/test_canvas.py`
  reads the first app mark after the formula part; the walk's block "Formulas by clicking (plan step DA4b" (9 checks).
- **For the slides round, told to its coordinator on 22 December**: to show the card on a slide's or a dashboard's table,
  move `fcSec` and its state out of `templates/views/data.js` into a shared file with a host of five things, and let a click
  on a table cell in `templates/editor/` answer `ask`; in full in `docs/reference/data-page.md`, "Formulas by clicking".
- **Checked by the coordinator** (072e8e7 with `main` 783202e): a fresh build equal; the Node checks with cells, history,
  canvas, tables, figures, deckfile; the walk from DA3a's block to the walk's end; S13a's block; N15c's block alone twice
  (it failed once under load beside another walk); unit tests 648 of 649 (`test_budgets`, `main`'s). Then e954af4 (`main`
  with DA3p2c): a fresh build equal; the worker's four blocks and four test modules. The main artifact updated (version
  `1797910266-12d1`).
- **Limits, named**: a click on a cell while typing in the bar does not insert its name (step DA4b2, the owner: "Yes, a
  small follow-up step"); the card reads only formulas it writes (one range, one test), others are "typed by hand"; `=A2+7`
  on a typed date shows a day's number; on a phone a part is picked by a tap or typed; the list of functions has no search.

### DA3p2c: no reload of the app after a save on a data source (22 December 2026; #661, 6d707e3; decisions 9133 to 9137; built on Fable)

- **What the owner sees**: on a data source's page Add a column, Rename a column, Link with another file, Column kinds, a
  newer file and a chip's cross no longer blank the page: it is drawn again in place with the change, the grid where it was
  scrolled, the search, the sort and the filters kept; "Your change is kept" with Undo, in place too; Make a dashboard and "a
  new dashboard of the two" open the dashboard with no reload; the sheet's Save (`pgRetype`) goes through the same rule.
- **Measured** (a save, before and after): at 250,000 by 12, Add a column 1.8 to 0.7 s, Rename 1.5 to 0.7 s, a link 1.8 to
  0.8 s, a newer file 2.0 to 0.6 s; at 500,000 by 50, 8.7 to 5.4 s, 7.6 to 4.2 s, 9.6 to 4.2 s, 11.6 to 4.6 s; parts read
  back 0 (before 6 to 12, and 25 to 50). What is left at the large sizes is the keeping itself (every part written again,
  also for a name) and the total's line: DA3p2d's.
- **How it is built**: `pgFresh(id[, quiet])` in `templates/shell/documents.js`, the one rule after a save (`pgAgain` calls
  it); `PORTAL.sources.readers(id, recs)` (pure: `needs` read the other way; `check-sources` 4m); forgotten for the source
  and its readers: kpihost `SLOTS[key]`, `BLOCKS[key]`, `PAGES[key]` marked (`PORTAL.kpiHost.renew`), `PORTAL.kpiLive.eng[key]`,
  sheet.js `made[key]` (`PORTAL.sheetAgain(key, true)`); made again: `ROUTES`, `kpiLive.pages` (`pgRoute`); `draw(keep)` in
  `templates/views/data.js` (asked by `PORTAL.dataAgain`); `wtAgain` in `watched.js` asks `pgFresh(id, true)`; the budget
  `data.save` (partGet 0, headGet 0, partPut 6). **The reloads left, each with its reason**: a file of a source of the
  portal's own (Upload's `choice` without `after`, `wtAfresh`, `restoreData`: its block is read once as the app opens), a
  backup restored; not data acts: the default theme, company settings, the example, a presentation's originals. The walk's
  block "No reload after a save (plan step DA3p2c" (10 checks; its step 8 holds the page drawn in place equal to the same
  after a true reload).
- **The review's fault, and its lesson**: older checks still waited for the reload (`waitForEvent("load")` in DA3h's,
  DA3p2a's and DA3p2b's blocks; DA3f's asserted it): the walk crashed there, and the worker's first report had read its
  counts without checking the walk reached its end. **Every walk run from DA3a's block to the walk's end is checked by its
  last lines ("Block passed" after the last block's "no error on the page"), never by its counts alone**; the coordinator's
  `review.sh` shows a crash as "Node.js v…" in place of "Block passed".
- **Checked by the coordinator** (5fbf077 with `main` 783202e): a fresh build equal; the walk from DA3a's block to the walk's
  end whole, 540 ok to its end; U12 and U13's blocks; `test_site`, `test_sources`, `test_rules`; the full unit run on 0cdeead
  (`test_budgets` dash.addBlock, `main`'s; `test_load` once under load, 9 of 9 alone). Then 0d9d67d (`main` with FX5: only
  `site/sw.js` in conflict, rebuilt). The main artifact updated (version `1797909972-658a`).
- **Limits, named**: Add a column and Link have no Undo note (as before); a rename inside the Link window (`pgShown`) keeps
  its own loop (DA3p2d); a filter on a column whose kind changes, and a sort on a column that is gone, are let go on the
  redraw; DA3e's check "in dark the card is the dark panel" reads the colour 300 ms after the theme is set and failed once in
  a long run (16 of 16 alone): bring it to a wait on the colour in a later step.

### DA4a2: a handmade sheet on screen (22 December 2026; #660, a5bab64; decisions 9138 to 9145; built on Fable)

- **What the owner sees** (a data source of typed or pasted figures > Edit the figures): a real sheet with column letters, row
  numbers and the corner; any cell takes words, a figure or a formula worked out live (the cell in hand shows the formula);
  choose by click, drag, shift-click, a letter, a number, the corner; arrows, Shift with arrows, Tab, Enter (Enter on the last
  row adds one; a cell reached by keys is replaced by typing, F2 edits); right-click (or the small arrow a head shows on
  hover; a long press on a phone) opens the house's one menu: Insert a column to the left, Insert a row above, Delete,
  Colour…, Clear, Copy, Paste, Mass edit…; the one side panel (dock `ds-card`) shows the same acts in Format, Rows and
  columns, Cells; the square at a selection's corner fills; a letter or a number dragged moves its column or row, an edge
  dragged widens, a double click fits; a paste from a spreadsheet program grows the sheet, Ctrl+C copies; Undo and Redo;
  nothing kept until Save; the limit 5,000 rows by 200 columns said under the sheet.
- **How it is built**: `templates/grid.js` (`sheetEdit`: edit mode with `sheet` in place of `cells`; `rowsOf` grown by
  `tops`; one maker of a cell's field; counts `sheetAct`, `sheetRows`); `templates/cells.js` (acts `look`, `size`; `said`,
  `text`, `fit`); `documents.js` (`pgTidy` to the sheet's limit, `pgSheet`, `pgRich`, `pgRetype(id, cells, sheet)` keeps
  `sheet` beside `typed` only where it holds a formula, a look or a size); `themes.js` (`cellsOf`); `ingest.js` one line
  (`sheet` carried by the page cleaner); `views/data.js` (`edit` rewritten; `sheetMenu`, `sheetPane`, `sheetDo`);
  `gridedit.css`; the Help entry `handmade-sheet`; budgets `sheet.paste`, `sheet.fill`, `sheet.insert` (one act each);
  `tests/test_core_engine.py` names `templates/grid.js` in `LINES` (the sheet's line of Undo); the walk's block "A handmade
  sheet (plan step DA4a2" (13 checks).
- **Checked by the coordinator** (054c010 with `main` 0798e6b): a fresh build equal; tokens; the Node checks with cells,
  history, canvas, tables; the walk from DA3a's block to the walk's end; N15c and DA2b's blocks; unit tests 647 of 649
  (`main`'s two). The main artifact updated (version `1797897905-f763`).
- **Limits, named**: a fill is drawn over the cells in view (no scrolling while dragging); a touch chooses by taps; a sheet
  with a formula is worked out whole after each change; a theme's colour name on a cell is kept but only a colour picked by
  its code is drawn, and white in the Colours window means no colour; a small table read from a file (up to 59 rows by 12
  columns) opens in the same sheet, a larger file stays read only; a line called Total is still left out of the page's
  table by the reader; "N rows pasted." has no French or Spanish.
- **For DA3p2d (volume)**: `typed` and `sheet` ride in the record's head, read as the app starts; a handmade sheet of up to
  5,000 by 200 makes a large head: cut both into parts as rows are (the cutting rule of `PORTAL.sources`, `pgCells` and
  `pgSheet` then wait for the rows).

### DA3p2b: a source's rows read only when it is opened (21 December 2026; #637, 0798e6b; decisions 9113 to 9118; built on Opus 5.5 high)

- **What the owner sees**: the app opens as fast with ten large sources as with none (ten of 250,000 by 12: 5.5 s and 367 MB
  before, 0.6 s and 20 MB after; by 50 columns 11.5 s and 1,053 MB before, 0.6 s and 20 MB after). A source's page says
  "Reading its rows…" for a moment the first time in a visit; a chart on a slide or another dashboard drawn from a source
  not yet read says "Reading the figures…" and draws itself. The home's tile of a dashboard shows its kept summary (D-13:
  the total of its first figure and the top three of its first grouping, "4.5M Amount, 3,000 rows from Orders.csv"); a
  source saved before the step shows "N rows from <file>" until saved or read once. A page opened cold, a dashboard opened:
  as before (0.9 s and 1.2 s at 250,000 by 12).
- **How it is built**: `PORTAL.sources.needs`, `rowsOf`, `loaded` (9113), `brief`, `briefOf` (9118; pure, `check-sources` 4l);
  `IN.head(kind)` (counted `headGet`), `IN.tile`, and `keep` refuses a head handed to it as a record (9114); `pagesIn` reads
  heads, `pgLoad` by `needs` is the one place that reads rows, once a visit; a source of 59 rows by 12 columns or fewer is
  read whole at start because a linked table on a slide reads its cells in the renderer without waiting (9115); every reader
  waits (9116): the router draws `sheet`/`data` after `pgWait`, the acts go through `pgThen`/`pgAfter` (`themes.js` wraps
  `PORTAL.shell.pages`), a newer file is chosen at the click and aligned after the rows are in, `farNode` shows "Reading
  the figures…" and calls its holder again; one capturing click listener in `shell/documents.js` holds a press on Present,
  Download, Preview (`pgNamed`: the sources a deck's or a dashboard's charts name) and on Chart, Blocks, Insert a figure,
  + Add a block (`pgEvery`) until the rows are in, then presses again; the editing screen reads every source in the
  background as it opens. `templates/canvas/`, `editor/`, `present/` untouched. Budgets (9117): `data.start` (partGet 0,
  headGet 10), `data.page` (partGet 6), `data.pageAgain` (0). The walk's block "A source's rows read when opened (plan step
  DA3p2b" (10 checks); DRV2's check brought up to date (it read rows from a head).
- **Merged with** DA3e (the column card is reached only once the rows are in), DA4a1, and the slides round's FX3 (#658: the
  keys of `templates/ingest.js` use `TAIL`, `|artifact` inside the artifact; `IN.head` and `IN.tile` go through `keyOf`).
- **Checked by the coordinator** (9229c30 with `main` 9fdce97): a fresh build equal; tokens; eleven Node checks and the guide;
  the walk from DA3a's block to the walk's end; DRV2, S14, BX7 and FX3's blocks; unit tests 647 of 649 (`test_budgets`
  dash.addBlock and `test_portal` `test_views_use_their_own_root`: both fail on `main` alone, the slides round's). The main
  artifact updated (version `1797894646-f6ab`).
- **Limits, named**: a press held and pressed again needs the reading done within about five seconds where the browser asks
  for the person's own click (full screen on Present); while editing every source of the reader's is in memory; `pgAgain`
  still reloads after a save (DA3p2c).
- **For the main artifact**: a publish is refused when another session published since the last view; the saved copy must be
  read (a ranged Read is enough) before the same file is sent again.

### DA4a1: the sheet engine's rules; the formula rules one file (21 December 2026; #644, 765ef9c; decisions 9128 to 9132; built on Opus 5.5 high)

- **What the owner sees**: nothing different (a table on a slide or a dashboard works out its formulas exactly as before).
- **The move (the owner: "Allow this one move")**: lines 393 to 797 of `templates/canvas/tables.js` (from "a table's formulas"
  to the end of `formula`) stand in `templates/formula.js` (`PORTAL.formula`); proved word for word (`diff` of the old range
  against lines 27 to 431 of the new file gives nothing); read first wherever the canvas is: `templates/canvas/parts.txt`
  has one line `../formula.js` (`tests/test_parts.py` allows exactly that one part outside its folder); `tables.js` keeps its
  names (`tcalc`, `tres`, `tput`, `formula`, `colNo`, `colAZ`, `refSay`, `fmLex`, `numSay`, `fmSay`, `fmShift`, `fmKnown`) as
  thin calls and hands in its readers once (`PORTAL.formula.reads`: `LIMITS`, `MON`, `DAY0`, `RUNS_ON`, `tnum`, `tdate`,
  `tdOf`, `dayNo`, `roundUp`, `apartBy3`, fetched at first use since `RUNS_ON` is set later in `guides.js`). Nothing else of
  `canvas/`, `editor/`, `present/`, `deckfile.js`, `brand.js` changed. **For the slides round**: a formula rule is changed in
  `templates/formula.js` now, never in `tables.js` (`tests/test_cells.py` fails if one comes back there or a second formula
  engine appears).
- **A sheet's rules, `templates/cells.js` (`PORTAL.cells`, pure)**: a sheet `{ rows, cw, rh }`, a cell the table's own (`t`,
  `fm`, `f`); the limit 5,000 rows by 200 columns (`LIMIT`); a selection as values (`select`, `box`); the acts, each a new
  sheet: `put`, `insert`, `delete`, `move`, `fill`, `paste`, `edit` (mass edit), `colour`; references follow by
  `PORTAL.formula.follow`, a fill shifts a formula by `PORTAL.formula.shift`, the series by `PORTAL.canvas.series` (a thousand
  at a time), the paste split by `PORTAL.grid.paste`, a colour cleaned by `PORTAL.canvas.fmt`; past the limit an act does what
  fits, `why(s, a)` gives the words (English only until DA4a2); `visits()` counts cell visits (a row inserted with a formula
  at 5,000 by 200: 5.97M under a ceiling of 7M). Loaded as `shell-cells` after `shell-sources` in `shell.html`;
  `tools/check-cells.mjs` (55 checks) run by `tests/test_cells.py`.
- **Checked by the coordinator** (5d2431f with `main` 6a407ed): a fresh build equal; tokens; the Node checks with canvas,
  tables, figures and cells; the walk from DA3a's block to the walk's end; the blocks S13a, S13b, N15c; unit tests 646 of 648
  (`main`'s two). Then 77d51f8 (`main` with DA3e): the worker's test modules and N15c's block. The main artifact updated
  (version `1797889449-6433`).
- **Limits, named**: TODAY in a formula still reads the clock; a fill whose source run is taller than 1,000 cells can drift (the
  series rule answers a thousand at a time); `follow` walks every cell (about four passes) when the sheet holds a formula.

### DA3e: a column's card on a data source's page, and Make a chart (21 December 2026; #645, bea607d; decisions 9123 to 9127; built on Opus 5.5 high)

- **What the owner sees**: on a data source's page a click on a column's **name** in its heading lights the column and opens
  its card in the one side panel (`PORTAL.shell.dock` "ds-card", built by `PORTAL.panel`; on a phone the sheet from below,
  above the tab bar): Kind (the five Column kinds as icon tiles; a change is Column kinds' own rekind and save, the reader
  stays); Profile (the one profile's facts, asked once); Make a chart (`PORTAL.inserts.column`, drawn small and live) with
  Place on… (the one menu: the source's dashboards, "A new dashboard of <source>", each slide, "A new slide"; it lands live;
  the card says where with Open) and Collect (into the basket). The **arrow** beside the name sorts; a sort or a filter
  keeps the card; a second click, Escape, a click on a row or leaving shuts it. Admin Control: Chart and Collect while
  reading are working switches in the Data Factory column (Chart off: no Make a chart, the card stays).
- **How it is built**: `PORTAL.sources.column` (pure; 9123); the grid's `onHead`, `light(c)`, the sort arrow an icon (9124;
  `.gd-h` kept on the arrow so the sort walks and the perf scripts still work); the card in the one panel (9125); a kind
  change is `pgKinds(id, now)` then `pgAgain` (9126); Place on… is `PORTAL.sendto.targets` and land (`pages.place` =
  `bkInbox`, `pgDash(id, into, tiles)`, `slides.put`; 9127). Shared files: `templates/grid.js`, `templates/styles/portal.css`
  (`.gd-n`, `.gd-so`, `.gd-lit`), `templates/shell.css`, `templates/shell/basket.js` (`bkInbox`), `documents.js` (`pgDash`'s
  `tiles`, `pgKinds`' `now`), `themes.js` (`pages.place`), `register.json` (`chart` and `collect` `"data": "on"`, `chart`'s
  `at` gains `data`), `sources.js`, the Help entry `column-card`, the languages; `tests/test_core_engine.py`'s planted (g)
  case now a planted `later:DA9`; `tools/check-core.mjs`; the walk's block "A column's card (plan step DA3e" (16 checks), OL0's
  and DA3c2's lines (the review's one fault: DA3c2's check still expected Chart "later" on Data).
- **Checked by the coordinator** (6159bc9 with `main` 6a407ed, then cd3e071): a fresh build equal; tokens; eleven Node checks
  and the guide; the walk from DA3a's block to the walk's end (DA3c2's expectation the one failure, mended); NF5's Copy to and
  Show on; unit tests 641 of 643 (`test_split`'s timing and `test_budgets`' dash.addBlock, both `main`'s: OB455). The
  artifact updated (version `1797887646-c263`).
- **Limits, named**: a source of the portal's own (`#data-k-…`) gets Kind as words and Profile, no Make a chart; a kind change
  reloads the page (DA3p2c), so the card shuts; the small chart takes its light or dark face as drawn, not at a later theme
  switch.

### DA3p2a: a data source kept in parts (21 December 2026; #622, 6fa675a; decisions 9095 to 9099)

- **What the owner sees**: a file of 500,000 rows by 50 columns or 1,500,000 by 12 becomes a data source (DA3p1 measured both
  refused), survives a reload, and every save on its page keeps it. Where the browser's room is full one sentence says so:
  "This browser keeps up to 2.0 GB for the app and it is full: remove a data source you no longer need, or use fewer columns
  or split the file. Nothing was changed." (without a figure: "This browser's room for the app is full: …"); where storage
  cannot be used at all, the old sentence stays.
- **Measured**: 500,000 by 50: read 118.5 s, made 12.5 s, cold open 4.2 s, sort 1.2 to 1.8 s, search's last key 6.5 s,
  saves 7 to 9.5 s; kept as 132 MB in 26 keys. 1,500,000 by 12: read 68.8 s, made 27.3 s, cold open 2.2 s, sort 1.6 s, saves
  5.6 to 6.6 s; 60 MB in 31 keys. 250,000 by 12: no change the runs can tell. In full in `docs/reference/data.md`.
- **How it is built**: `templates/sources.js` (the pure rule: `parts`/`cut`, `whole`, `pieces`; a part at most 1,250,000
  cells and 100,000 rows, about 9 to 10 MB, a thirteenth of the ceiling; a grouping longer than 100,000 values cut too);
  `templates/ingest.js` (`keep`, `kept`, `everything`, `restore`, `forget`, `follow` know the parts under
  `page:<id>#<n>|<path>`; nobody above the store knows; a record kept before reads as it is and is written in parts at its
  next save; counts `partPut`, `partGet`); `keptWhy` (one function, every path that says a source could not be kept, three
  languages) in `templates/shell/documents.js`, `shared.js`, `templates.js`, `watched.js`; **the app's start waits for the
  kept pages** (`shared.js`: after 1.5 s it begins only once `pagesIn` answers, at most 30 s: a large source's address
  opened cold had landed on the home); the budget `data.keep` (a save: 6 part writes, 0 reads); the walk's block "A data
  source kept in parts (plan step DA3p2a" (16 checks).
- **Checked by the coordinator** (3ceee7f with `main` 66d7615): a fresh build equal; tokens; eleven Node checks and the
  guide; the walk from DA3a's block to the walk's end; DRV2's, DM3's and "Bring your figures at full width" blocks; unit
  tests 641 of 642 (`test_split`, the slides round's timing). Then 9d336e1 (`main` with DA3d2 merged in by the carry-on
  worker): a fresh build equal, DA3d2's block, `check-sources`. The artifact updated (version `1797876109-6040`).
- **Limits, named**: Download "With its values" still fails at both large sizes ("Invalid string length"); the grid cannot
  scroll past about row 1,048,588; every source is still read whole as the app opens (DA3p2b); every save reloads the app
  (DA3p2c), which is where a large save's seconds go.

### DA3d2: New dashboard starts from your data; Upload, Folder and Drive a dash in the Dashboard column (21 December 2026; #623, 37ab2a5; decisions 9105 to 9109)

- **What the owner sees**: Home > New > New dashboard: the first row **From your data**: the card Bring a file in first
  (its place never moves), then one card a data source of the reader's own (name and line, cut, whole on hover; no Older
  sources, none of the portal's own); a card and Create (or a double click) makes a dashboard drawn from that source, named
  after it, opened; the search narrows the row. Below, "Blank, or from a template": Blank dashboard (still the card chosen),
  the templates, From what you have. The card Upload is gone from Start a dashboard (a presentation keeps its own).
  Settings > Admin Control: the Dashboard column of Upload a file, Connect a folder, Connect a drive is a dash, and the three
  rows show under "Not on all".
- **One rule (decision 9105)**: `PORTAL.bringin.ways(where)`: "dashboards" and "data" ask the column Data Factory, "slides"
  the slides, a place of neither slides or data. **Decision 9109 reaches further**: the home's band picture and the file rows
  of a dashboard's editing screen (a picture, a table) follow the Data Factory column too; the owner chose "Keep as built"
  (D-12).
- **The register (9106)**: rows `up`, `fold`, `drive` `"dashboards": "none"`; the three cleaners unchanged (they clean by key
  and surface, never a row's state); three entries of `tests/core_engine_allowed.json` quoting D-3. **9107** the first row;
  **9108** `pgDash(id, into)` takes the section chosen; the guard's entry `start` deleted (`tests/test_dashreads.py` reads
  `brOpen` no longer and holds the start window has no Upload card).
- **Shared files**: `templates/bringin.js` (`ways`), `templates/register.json`, `templates/shell/templates.js` (`mine()`,
  the first row in `paint()`, `make()`, `startCard`, `TP_SRC`), `templates/shell/documents.js` (`pgDash`'s `into`, one
  sentence), `templates/shell/languages.js`, `templates/shell/archive.js`, `templates/help/manual.json`,
  `docs/guide/how-to.md`, `templates/shell.css` (four lines after `.tp-starts+.tp-gh`); tests and tools named in its pull
  request; the walk's block "New dashboard from your data (plan step DA3d2" (13 checks) and lines of CS1, OL-4, R4, OL-SD,
  DA3c2 (the review's one fault: DA3c2's check still held that the Data column left Bring your figures as it was; mended,
  and its `!!fcB` that tested an array now reads whether a chooser opened).
- **Checked by the coordinator** (e58fdc4 with `main` 2433ca5): a fresh build equal; tokens; eleven Node checks and the
  guide; the walk from DA3a's block to the walk's end; unit tests 635 of 638 (`main`'s three). Then 17acde1 (`main` 66d7615
  merged in, only `site/` in conflict, rebuilt): the worker's six test modules, two Node checks, DA3d2's and DA3c2's blocks;
  a fresh build equal. The artifact updated (version `1797873541-5149`).
- **Limits, named**: a source's card shows its line cut to the card's width; `templates/shell/archive.js` still says "The
  upload icon of a page takes its file" in the old help's "Bring your own data" (a page has no upload icon since DA3c4b):
  for a later step.

### DA3c4d: data sources' pages out of the list of slides (21 December 2026; #621, d703f2f; decisions 9110 to 9112; built on Opus)

- **What the owner sees**: the Present window, the list of slides and Download no longer offer a data source's own page
  (on the app's own page that was "Budget"; on the test page five `data-k-…` rows).
- **Cause**: `templates/present/deck.js` lists every route there is as it starts and leaves out only `home`; `srcRoutes`
  makes the `data-k-…` routes when the shell is read, earlier; `isPage` was never asked.
- **How it is built**: `pagesOnly()` in `templates/shell/head.js` takes every route `isPage` refuses out of the
  presentation's list through its own `page(id, false)`; `begin0` (`templates/shell/shared.js`) calls it right after
  `srcRoutes`. `templates/present/` is not touched. The walk's block DA3c4a gains part 9 (three checks, on the test page
  and the app's own page). The rule in `.claude/rules/data-page.md` and `docs/reference/data-page.md` ("No page to present").
- **U17 "Your data sources"** (named a failure of the data build in the slides round's handoff) passes on `main` as it
  stands (15 checks): nothing to mend.
- **Checked by the coordinator** (head a3091d4 with `main` 8fc60b4): a fresh build equal to `site/`; tokens; eleven Node
  checks and the guide; the walk from DA3a's block to the walk's end and U17's block passed; unit tests 634 of 637 (the
  three of `main`: `test_split` and two of `test_objects`). `main`'s `site/` equal to a fresh build after the merge. The
  artifact updated (version `1797868388-2fe3`).
- **The artifact, how it is now updated with this account's Artifact tool**: the served page is wrapped in a document
  skeleton by the service, so the hand-made wrapper of "Where the owner looks" is optional; the example is sent unpacked
  as `example/brenvo.json` (the page's one mention of `example/brenvo.json.gz` replaced in the copy), and `example/brenvo.v`
  beside it (observation 436). Keep the line `<meta name="claude:search" …>` the live copy carries (a publish that lacks
  it is refused until it is merged). The served `index.html` differs from the file sent only by the skeleton.

### DA3p1: no stop on a file's rows; the app measured at 100,000 to 1,000,000 rows (21 December 2026; #613, e75695b; decisions 9090 to 9094)

- **What the owner sees**: a file of more than 200,000 rows is read (the refusal is deleted from `templates/ingest.js`).
  Nothing else looks different: the product is the measured table, in full in `docs/reference/data.md`, "Volume and speed,
  measured (step DA3p1)".
- **The answer at 250,000 rows on the laptop profile** (12 columns, then 50): a scroll's slowest frame 33 ms and 133 ms; a
  sort 0.16 to 0.25 s and 0.57 to 0.65 s; the search 0.27 to 0.42 s a key and 0.9 to 2.2 s; a column's filter first opened
  0.28 s and 1.2 s; every window opened 16 to 48 ms; a dashboard opened 1.4 s and 4.2 s; a save on the page (Add a column,
  Rename, a link, a newer file) 1.3 to 1.5 s and 3.3 to 4.4 s; bringing the file in 9 s to read and 2 s to make, 45 s and
  4 s; Download with its values 2.5 s and 6.0 s; the list of ten such sources 1.0 s and 2.6 s; the app opened with ten such
  sources 4.3 s and 9.3 s, holding 367 MB and 1,049 MB. The slow profile is three to four times slower.
- **Stops found by measuring, set by no line of code, left for DA3p2**: (1) a source is kept as one value in the browser's
  store, which takes at most about 127 MB: 500,000 rows by 50 columns refused where 350,000 are kept, 1,500,000 by 12
  refused where 1,000,000 are kept; past it the file is read in full and Make then gives the wrong reason; (2) Download
  "With its values" fails at 1,000,000 rows by 14 columns ("Invalid string length": the sheet is one text); (3) past about
  1,048,500 rows the grid cannot scroll to the last rows (the browser's tallest element); search, sort and filter reach them.
- **What is slow, with its mend and size, for DA3p2** (in full in the reference): every kept source read whole at start and
  the app loaded again after each save (`pagesIn`, `pgAgain`; large, with stop 1); a dashboard's opening (44 passes over the
  rows for ten tiles, the twice-count as the page opens; medium to large, the KPI engine); the search working the whole
  table at every key (small to medium, the grid); the total's line added up before the first rows and at every sort, the
  page drawn twice from the home (small); the profile of every column for one column's filter (small to medium); the link
  window counting every shared header and asking the other's whole profile (small); a tile's record copying every row to
  name an own column (small, `templates/sources.js`); a scroll at 50 columns building all 50 cells a row (medium, the grid);
  the spreadsheet writer one task (medium, the one writer slides and dashboards share); the reader reading each value
  several times (medium, with its Python twin).
- **How it is built**: `templates/ingest.js` (one line deleted); `templates/grid.js` (two counts told to the ledger:
  `gridCol`, a pass over the rows for one column, and `gridOrder`); `tools/perf/volume-files.js` (seeded made-up files,
  never kept) and `tools/perf/volume.js` (`node tools/perf/volume.js 250000 12 csv laptop`, about four minutes; `matrix`,
  about three hours; `--profile=<case>`; it sets `portal.example` so the example's reload never meets a run);
  `tools/perf/budgets.json` and `budget.js` (nine steps `data.*` on counts at 250,000 rows by 12 columns, run by
  `tests/test_budgets.py`, about a minute and a half more where a browser is present); the walk's block "No stop on a
  file's rows (plan step DA3p1" (also on `tools/walk-app.json`); the rules in `.claude/rules/data.md` (100 lines) and
  `ingest.md`.
- **Checked by the coordinator** (head 2be9c9e with `main` 6e84755 in it, then 8422214, one line of the script more): the
  code's diff read (three lines); a fresh build equal to `site/`; unit tests 634 of 637 (the three failures are `main`'s,
  below); eleven Node checks and the guide; the walk from DA3a's block to the walk's end; `check-parts`, `check-ledger`;
  `node tools/perf/budget.js`: nothing over its ceiling, 1,644 figures compared exactly, none differ, no error. The
  artifact updated (version `1797844976-014d`).
- **Failing on `main`, not the data build's** (checked on a clean copy of `main` at 6e84755): `tests/test_split` (the
  example's reload meets the split check; by timing it can pass) and **`tests/test_objects`, two tests** (the slides
  round's objects page). Every worker's unit run shows them until that round mends them.
- **Also found, named**: the reader takes a word before a number for a figure's unit, so a column of names that end in a
  number is read as a figure once nine cells in ten do; kept as it stands.

### DA3d1: New data source; a data source by itself; Make a dashboard (21 December 2026; #609, e55dd69; decisions 9100 to 9104)

- **What the owner sees**: Home > New: the last line reads **New data source** (the line Data sources is gone); under the
  kind Data sources the button beside Your figures reads the same and does the same. It opens the one window (heading New
  data source): Upload, Folder, Drive, Paste, Type in in one row, no step "Charts", no filter switch, "Name of the data
  source", "Data source N of 50", the button Make the data source. After the column step the reader lands on **the new
  source's own page**. The source stands under Data sources and under no other kind; its page says "No dashboard draws on
  this yet." and has the tile **Make a dashboard** (`#ds-make`, after Download): a dashboard named after the source opens at
  once and is listed under "Used on"; again makes "<source> 2". Every source of the reader's own has the tool. Remove on a
  source by itself says "Removes the source from this browser" and takes nothing else. A workbook of several sheets: each
  ticked sheet a source by itself.
- **How it is kept (decision 9100)**: one mark, `alone: true`, on the entry in `portal.pages`; read by
  `PORTAL.sources.alone` (shell `pgAlone`). `documents()` skips it, `pgRoute` makes no `#page-<id>` for it, no section
  claims it; `srcFactory`, the limit (`PG_MAX`, `pgRoom`), `pgSweep` and the keeps, `pgRemove`, a chart's "Figures from…"
  and Back up find it as any entry. No migration: an entry without the mark is a source with its own dashboard, as before.
- **How it is built**: `templates/bringin.js` (`MAKES.source`, `where: "data"`); `templates/shell/documents.js` (`brOpen`'s
  seventh argument `as`: "source" makes no dashboard and lands on `#data-<id>`; every other caller as before; `pgSheets`'
  third argument; `pgDash(id)`: a drawn dashboard in DA3g's form, no row copied; `pgRemove`, `pgAgain`; the sentences "…
  in Data sources first."); `PORTAL.shell.pages.bringSource` and `dash`; `templates/sources.js` (`alone`, `titled`, the
  record's `alone`, `make`, `none`); `templates/views/home.js`, `templates/views/data.js`; two Help entries;
  `tools/check-bringin.mjs`, `check-sources.mjs` part 4g, `check-workspace.mjs`; the walk's block "New data source; a
  source by itself (plan step DA3d1" (24 checks) and lines of N2, OL-SD, DA3b1, DA3b2, DA3b3, DA3a, DA3c1, DA3c2, DA3h,
  DA4g1 (the tool row gains `ds-make`). `.claude/rules/data-page.md` is at 142 lines.
- **Checked by the coordinator** (head c831c63, DA3c4c merged in): the diff of the shell, the engine and the rules read;
  unit tests 635 of 636 (the one failure is the slides round's split-page race); a fresh build equal to `site/`; eleven
  Node checks and the guide; the walk from DA3a's block to the walk's end whole (its own block in it); N2's block. The
  artifact updated (version `1797838289-1381`).
- **Limits, named**: a chart on a slide or another dashboard that draws on a source by itself has no dashboard to lead to
  (`#page-<id>` goes home); the limit of 50 still counts every entry, sources and drawn dashboards alike; the source window
  takes one make (a presentation file chosen there is refused in words); on a phone the window's heading is cut; the
  sheets' window is only partly translated.
- **For DA3d2 (from the worker)**: New dashboard's start window is `templates/shell/templates.js` (its cards about line
  608, `up:dashboard` to `brOpen`): the first row "From your data" picks a source and calls `pgDash(id)`
  (`PORTAL.shell.pages.dash`). Places a dashboard still brings a file in: `templates.js` 608 (the Upload card), 677 (a
  template's figures), 39 (`dkPick`); `documents.js` `pgPick` (the home's drop zone, `views/home.js` about line 1902) and
  `brOpen`'s default (`BR_WAY` `where: "dashboards"`); `shared.js` 360 to 430 (a dashboard from a description, `pgQuiet`).
  The three rows `up`, `fold`, `drive` of `templates/register.json` (lines 535 to 537): the Dashboard column to `none` with
  the three cleaners; then `brOpen`'s default `where`, `pgPick`'s zone and `PORTAL.bringin.ways("")`; `tests/test_core_engine.py`
  rules (a) and (g), `tools/check-core.mjs`, `tools/check-bringin.mjs` part 3. The guard's entry `start`. Words that still
  say a file "becomes a dashboard". **Its question for the owner, to ask before DA3d2's brief**: when New dashboard brings
  a file in on the spot, does the file (1) stay the dashboard's own source as today (recommended: nothing changes for what
  is kept; against: two shapes of source remain), or (2) become a source by itself with a drawn dashboard (one shape
  everywhere, the source outlives its dashboard; against: two entries a file against the limit of 50, and Remove on the
  dashboard leaves the source behind)?

### DA3c4c: the last data controls off the built-in pages; a template for the portal's own sources (21 December 2026; #602, ee57215; decisions 9085 to 9089; built on Opus)

- **What the owner sees**: Chargeback, Projects and People have no Restore and no Remove the budget in their title row
  ("Budget: <file>." stays as words); a tab of the operational page has no Restore or Remove the file (the join's words
  stay); an empty block of the company's own has no Upload a file: its box says "Load its file on its page in Data sources."
  and holds Open in Data Factory (in the box, not the title row, so it stands once: decision 9086). Each act stands on the
  source's page (`#ds-restore`, `#ds-newer`) and in its tile's three dots. **On the page of a source of the portal's own,
  Download offers "As a template"** beside "With its values": the reader's own column names, file and sheet name
  (`budget-template.xlsx`, sheet Budget), with the source's first three rows. **On the Budget's page before any file**
  Download stands and offers the template alone (Month, CoE, Budget, Budget hours), and the page says "… or download a
  template to see which columns it needs." The Budget's template with rows typed in reads back with every column found and
  its marks show on a tile.
- **How it is built**: deleted `backBtn` (`#xp-restore`) and `boff` (`#xp-budget-off`) from `templates/views/lib/explore.js`,
  `#ops-restore` and `#ob-upload` from `templates/views/home.js`, `.ob-up`, four phrases and their entries of
  `tests/names_allowed.json`. Kept: `PORTAL.shell.uploads` (`restore`, `choose`, `pick`, `current`: the Data Factory's tile
  and page ask them). Built: `PORTAL.ingest.heads(kind)` (`templates/ingest.js`: which field the reader reads each template
  column as, by its own `findHeader`, `SEEN` and `MAPPED` left as they were); `PORTAL.sources.template(t, d)` and `sheet`'s
  `o.heads` (`templates/sources.js`, by `NAMED`: no second list of names); `srcTemplate` and `srcSheet`'s sheet name
  (`templates/shell/documents.js`; `PORTAL.shell.pages.template`); `templates/views/data.js` (`download(id, rec, bare)`);
  the guard's act `restore` (`uploads.restore(` or `U.restore(`, two planted cases); `tools/check-sources.mjs` part 4i; the
  walk's block "The last data controls off the built-in pages; a template for the portal's own sources (plan step DA3c4c"
  and the helper `srcRestore`; checks of the budget block, the upload block, "Ops KPIs from any sources", DA4g1, DA3c4a and
  DA3c4b brought along (none deleted). `.claude/rules/data-page.md` is at 131 lines.
- **Checked by the coordinator** (head 8fcd243 with `main` merged, then 90a1a74): the diff of the code read; unit tests 635
  of 636 (the one failure is the slides round's, below); a fresh build equal to `site/`; eleven Node checks and the guide;
  the walk from DA3a's block to the walk's end (one failure, the check below, mended in 90a1a74); on 90a1a74 69 targeted
  tests, DA3c4b's block and its own block passed. The artifact updated (version `1797834948-febc`).
- **Two things on `main` that were not the data build's, found here**: (1) **`tests/test_split` fails on `main`** since the
  slides round's observation 436 (#595): a fresh browser is given the example and the app reloads about 1.75 s after its
  first load; `tools/check-split.mjs` calls `PORTAL.shell.saveHtml` at its line 63 into that reload ("the walk ran to its
  end": `PORTAL.shell` undefined). It fails three of three run alone on `main` (a run beside a walk can pass by timing: the
  coordinator was misled by one such run and took it back). The slides round's to mend (the check's first browser could set
  `portal.example` as its second does); every worker's unit run shows this one failure until then. (2) DA3c4b's check that
  the Budget's page on the app's own page "says there are no rows yet" failed for the same reason (the example brings a
  budget of 12 rows): mended in this step to read what the page holds.
- **Limits, named**: the chargeback lines' template has two columns the block does not hold ("Resource ID", "Employee
  type": they stay empty); the Help's entry `find-source` still says "A click opens the page that uses it" (out of date
  since DA3c4a); `home.js` is not one of the guard's files (the operational page's code could be guarded for its own part:
  not widened, the next coordinator's call).

### DA4g1: Download a data source, with its values or as a template (21 December 2026; #573, 81b3583; decisions 9080 to 9084; built on Opus)

- **What the owner sees**: on a data source's page a new icon tile **Download** (after Upload, Folder and Drive, before Add
  a column; also where the reader may not change pages). It opens the one Download window with two tiles: **"With its
  values"** (`#dl-as-values`): the rows the page shows (narrowed by the search and the filters, the count in its hover
  words: "1,204 of 9,908 rows, 16 columns: what the search and the filters let through"), every column the page shows under
  the names it shows; **"As a template"** (`#dl-as-template`): the file's own column names (never a rename, no column of the
  reader's own) and the source's first three rows. Files "<source>.xlsx" and "<source> template.xlsx". Once written the
  window says "Done." and the app's notice "<name> downloaded: 1,204 of 9,908 rows" or "<name> template downloaded: the
  column names and 3 example rows". **The round trip works**: the template with fresh rows, brought in by Upload on the same
  page, reads as a newer file ("Columns kept 5 of 5", nothing "No longer there", a rename kept). A source of the portal's
  own offers "With its values" alone.
- **How it is built**: `templates/sources.js` (`PORTAL.sources.sheet(d, { table, rows, at, from, to, template })`, pure:
  `{ head, rows, said }`); `templates/views/data.js` (the tool `#ds-download`, `download(id, rec)`: the grid's `shown()` rows,
  a column's values once through `PORTAL.grid.column`, cells made in slices of 25,000 rows with the screen given its turn);
  `templates/shell/documents.js` (`srcDownload`, `srcSheet`: the app's one writer `PORTAL.sheet` with the shell's `offer`,
  **unchanged byte for byte**); `PORTAL.shell.pages` gains `download`, `sheet`; **`templates/present/deck.js`, `openPage` and
  `kindTile` alone** (the coordinator's decision of 01:52 UTC, told to the owner): a kind not in `KINDS` is kept after the
  known ones under its own `name` and `icon`; the rule in `.claude/rules/everywhere.md`, "Download is one window"; the Help's
  entry `download-source` (Data > Data sources); `tools/check-sources.mjs` part 4h; `tools/perf/download.js`; the walk's block
  "Download a data source (plan step DA4g1" and `ds-download` in the lists of the page's tools (DA3a, DA3c1, DA3c2, DA3c3,
  DA3h, DA3c4a, PT1). `.claude/rules/data.md` is at 199 lines: four lines that only named later steps were deleted to make
  room (DA3c2's, DA3b1's, DA3b2's and DA3c4a's last lines); **the next step that adds a rule there must first make room**
  (see "Questions waiting for their step").
- **Checked by the coordinator** (head a4e1dbe, then d9c22d0 with DA3c4b and the slides round's tablet fixes merged in):
  the diff of the code read whole; unit tests 635 OK, 1 skipped (665 s) on a4e1dbe and 77 targeted on d9c22d0; a fresh build
  equal to `site/`; eleven Node checks and the guide; the walk from DA3a's block to the walk's end whole on d9c22d0; AF-E1's
  block (a dashboard's Download window) passed. The artifact updated (version `1797828116-03eb`).
- **Measured** (the walk's browser, 12 columns, cells made and the file written): 50,000 rows 0.33 s (23 MB); 250,000 rows
  1.54 s (117 MB); 500,000 rows 3.0 s (235 MB). The writer is one task (about 1.5 s of waiting at 250,000 rows while the
  window says "Creating the file…"); left as it is, on the worker's recommendation.
- **Limits, named**: a source of the portal's own has no template (put to the owner); a template's columns come in the kept
  record's order (groupings, the month, the figures), not the file's first order (a newer file is matched by header, so the
  round trip is not touched); the slides round's S19b now keeps a list of blocks for the app's own page
  (`tools/walk-app.json`): this step's block is not in it because it opens a built-in page.

### DA3c4b: the file acts stand in the Data Factory alone; the Budget a data source in every company (21 December 2026; #562, 5310371; decisions 9070 to 9074; built on Opus)

- **What the owner sees**: a built-in page (Chargeback, Projects, People, each tab of the operational page; a company that
  lists its pages) shows at the right of its title row "Open in Data Factory" and "Figures from: …" alone: no Upload,
  Folder, Drive or "Watching …". A dashboard made from a file has no "Upload a budget" and no tool "Data sources"; "Open in
  Data Factory" and the budget's marks stay. **Home > Data sources: a tile Budget in every company**, in the app with no
  built-in page too; its page (`#data-k-budget`) has Upload, Folder and Drive and says "There are no rows to show yet. Upload
  a file and its rows show here." A tile's "Set against: The budget" stays; with none loaded it says "No budget is loaded
  yet. Load one in Data sources, on the Budget's page." Under the kind Data sources the search field and its small button
  read "Search your data sources". An empty Chargeback page says "No figures yet. Load a file on its page in Data sources,
  and this page fills with its figures." The group's line reads "Each kept up to date here, on its own page".
- **Deleted from the codebase**: `templates/shell/bar.js` (`UPLOADS`, `offered`, `kindNow`, `upWords`, `heldList`, `upTiles`;
  `paintUp` stays as `paintSec` and `paintBar`); `templates/shell/documents.js` (`upTile`, `upGo`, `uploads.tile`,
  `uploads.offer`; in `srcHere` the Upload tile, the watch's button, the drive's side and the option `acts`);
  `templates/shell/watched.js` (`wtButton`, `wtPaintBtn`, `wtSide`, `wtButtons`, `wtBtns`, `PORTAL.shell.watch.button` and
  `.side`); `templates/sources.js` (the list `acts` of `PORTAL.sources.acts`, which gives `{ on, from, line }`);
  `templates/views/sheet.js` (`sheet-sources`, `uploads.offer("sheet")`, "Upload a budget"); `templates/views/home.js` (three
  `uploads.offer` calls); `templates/styles/portal.css` (`.src-up`, `.src-watch`, `.src-drive`); two phrases and their four
  entries of `tests/names_allowed.json`; the guard's entries `budget` and `own-pages` (`tests/test_dashreads.py`: the act
  `tools` now means `pages.here` asked with any `acts`). **Kept, and why**: `pickUpload`, `pickOther`, `uploads.pick`,
  `choose`, `current`, `restore` (the Data Factory's tile and page act through them); `PORTAL.shell.pages.sources`
  (`srcLead`: New's line and the names after "Figures from:" ask it); `.src-here`, `.src-tile`.
- **Built**: `srcBuilt()` lists the Budget wherever its block `bg-data` and its reader stand; `vsWhy`
  (`templates/views/lib/widgets/model.js`); the search's words by kind (`qOf`, `qPaint` in `templates/views/home.js`); the
  walk's helpers `srcUp(page, kind)` and `srcBack(page, hash)` (open a source's page and press its Upload) and the block
  "The file acts stand in the Data Factory alone (plan step DA3c4b"; about 25 older blocks and `tools/check-start.js` brought
  to the source's page; five checks deleted with their reason beside them (the pair beside a page's Upload, twice in DS1;
  the dashboard's tool Data sources, twice in DA3b3's block; U17's phone check of the control beside the Upload).
- **Checked by the coordinator** (head 54b17d3, then d17be80, f409d9b and 1dc717e, each a merge of `main` while the slides
  round merged eleven changes): the diff of the code read whole; unit tests 635 OK, 1 skipped (666 s) on 54b17d3 and 72 to
  83 of the document, source, help, site and guard tests on each later head; a fresh build equal to `site/` each time; eleven
  Node checks and the guide; the walk from DA3a's block to the walk's end whole; nine older blocks it changed (the chargeback
  upload, the support team, U12 and U13, DS1, U17 and DM3, FD1, FD2 and FD3, CS1, 440) twice; its own block on the final
  code; each merge brought in `main`'s files and nothing else; the Budget's page opened in the app with no built-in page (no
  page error). The artifact updated (version `1797825222-83f6`).
- **Limits and what was found, named**: the Help's demonstration for the budget still plays its beat "bar.upload" (a drawing
  in the scene; the steps' words are right); `templates/shell/languages.js` keeps one old unused entry ("Each is replaced or
  added to with the Upload icon on its page"); opened from a file with no example, the home says "No sections yet. Add
  data/sections.json and run: python3 -m engine build" (on `main` before this step; the slides round's).
- **The worker's question for the owner (put at 03:58 UTC)**: built-in pages still hold three data controls the brief did not
  name, each also on the source's page: Restore on Chargeback and on a tab of the operational page (`#xp-restore`,
  `#ops-restore`), "Remove the budget" (`#xp-budget-off`), and "Upload a file" in an empty block of the company's own
  (`#ob-upload`). Recommended: delete them there in a small follow-up ("absolutely zero options to modify data").

### DA3h: Link with another file by header, never by values; Rename a column (21 December 2026; #540, 3ce27b5; decisions 9075 to 9079)

- **What the owner sees** (a data source's page, with two or more sources of one's own): **Link with another file** lists
  under "Link to" only the sources that have a column under the same header, and under "On the column" only those headers
  (one list, `#link-on`, in the place of the two lists of before). A header written differently but read as the same says so
  ("Read as the same: “Dealer ID” here, “DEALER id” in Sales."). Under it, as information: how many of this source's values
  are found in the other, which figures become measures, and whether the other has one row for each or several (added up).
  Nothing found: the buttons wait and one sentence says why. **The quiet line** at the foot: the sources that share no
  column, headers "Nearly the same" (a plural, one letter, one inside the other) each with one button "Rename to …" that
  renames and offers the link at once, and a header that is a figure on one side ("Make it a grouping in Column kinds").
  **Rename a column**: a new tool beside Column kinds (`#ds-rename`; a source of the reader's own only): the column, its new
  name, the other sources' headers as chips to take; spaces tidied ("Kept as: Time spent"), an empty or taken name said
  beside the field; under the head the line Renamed with a chip a column ("Workshops → Workshop") whose cross puts the
  file's name back; a newer file keeps the rename, a file without that header shows "not in the newest file".
- **How it is built**: `templates/sources.js` (pure: `header`, `tidy`, `heads`, `linkable`, `names`, `renamed`; `derive` and
  `record` ask `renamed`; `record` gains `was` on a column and the list `renamed`); `templates/shell/documents.js` (`pgLink`
  rewritten, `best()` deleted, `overlap` only for the found line: it walks the two columns' distinct names, never the rows;
  `pgRename`, `pgName`, `pgUnname`, `pgShown`; Column kinds and Add a column list a renamed column by its name);
  `templates/ingest.js` (`names` in `PG_CARRY`; `pgAlign` keeps a waiting rename's key free and gives it back when the header
  returns; `pgRekind` takes a rename to the column's new key); `templates/views/data.js` (the tool, the line Renamed);
  `templates/views/sheet.js` (one word in `linked`: the other source's shown names); `PORTAL.shell.pages` gains `rename`,
  `unname`; `tests/test_dashreads.py` knows them; three Help entries, and **the Help's chapter Data now has three parts**
  (Bring data in, Data sources, Columns, links and figures: a later Data entry must name its part); `tools/check-sources.mjs`
  part 4f with a speed bound (200 sources of 200 columns in about 0.45 s, bound 1.5 s); the walk's block "Link by header;
  Rename a column (plan step DA3h" (19 checks) and lines of "A page from a file, kept up", "Bring your figures", DA3a,
  DA3c1, DA3c2, DA3g and PT1 brought along (the second file's header is SHOP; the page's tools are eight).
- **Checked by the coordinator** (head 31da536 with DA3b3 and DA3c4a merged in, then 386d942, 52eac57 and a3e4a2d, each a
  merge of `main` or one sentence): the diff of the code read whole; a fresh build equal to `site/`; the unit tests 635 OK,
  1 skipped (643 s) on 31da536 and 77 of the document, source, help and site tests on the final code; eleven Node checks and
  the guide; the walk from DA3a's block to the walk's end whole on 31da536; on the final code its own block, DA3c1's and the
  slides round's "440: a dashboard's tabs on their own row" passed. The artifact updated (version `1797814351-47ae`).
- **The worker's deviations, for the owner to know (none blocks; told at 00:55 UTC)**: (1) the found line says "values of
  Dealer ID", never a plural made from a header; (2) **no Undo on a rename**: the chip's cross is the way back (the page's
  other acts have no Undo either); (3) "nearly the same" is one letter (from four characters), a plural, or one inside the
  other; a digit that differs never counts (Sales 2025, Sales 2026); (4) Edit the figures shows the file's own header in its
  cells; (5) in French and Spanish a column's name inside these sentences is translated when it happens to be one of the
  app's words (how the app's sentence patterns behave elsewhere too); (6) a column of the reader's own (a group, bands) is
  not offered for linking, as before; (7) the quiet line names at most six left-out sources, two "nearly the same" and two
  "read as a figure".
- **Volume (D-7), for DA3p**: `linkable` reads headers only. Opening the link window asks the other source's profile once
  (`PORTAL.profile.of`, kept by the ledger), which walks its rows once: time it at 250,000 rows.

### DA3c4a: the page of a source of the portal's own (20 December 2026; #535, ac65531; decisions 9065 to 9069)

- **What the owner sees** (only in a company that lists its own pages; the app as the owner opens it has none since NV1): a
  tile under The portal's own opens the source's own page (`#data-k-<source>`, for example Chargeback lines): its line (file,
  rows, columns, "2 figures · 13 groupings · by month"), "Used on" with each page as a link that opens it with its tab chosen,
  Upload, Folder and Drive, Restore the built-in data (or Remove your file) where a file of the reader's own stands in, and
  the whole table in the one grid with search, sort and a filter a column. No Add a column, Link, Column kinds or Edit the
  figures there (the portal's own readers fix what a column is). A budget before its file says "There are no rows to show
  yet. Upload a file and its rows show here." A dashboard's "Open in Data Factory" and a name after "Figures from:" open it.
- **How it is built**: `templates/sources.js` (`route` and `idOf` take `k-<source>`; `table(kind, block, what)`: a block as a
  table in the shape of a kept record, its rows the block's own, `at` where a column stands, `vals` a column's values beside
  the rows; `record({ built, data })` through `builtRecord`; `holdsOf`, `colsOf`; a tile's `route`); `templates/profile.js`
  (`kindOf`: a column in `vals` and in `dims` is a grouping; a grouping's count reads `vals`); `templates/views/data.js` (a
  built record: its acts, `#ds-restore`, `#ds-none`, a column by `at` or `vals`); `templates/shell/documents.js` (`srcRecord`
  for a built id, `srcOwnLine` hands `s`, new `srcOwn`, `srcTable` kept for a block's text, `srcOwnRoute`, `srcRoutes` asked
  again in `begin0` of `shared.js`; `srcLead` and `#src-df` lead a portal source to its page); `templates/shell/themes.js`
  (`PORTAL.shell.pages.where(key)`); `templates/views/home.js` (a built tile links to its route); `tools/check-sources.mjs`;
  the walk's block "The page of a source of the portal's own (plan step DA3c4a", two lines of DA3b2's and two of DA3b3's.
- **Checked by the coordinator** (head b70409f, `main` ed62d48 merged in by the worker after DA3b3): the diff of the code
  read whole; a fresh build equal to `site/`; the unit tests 635 OK, 1 skipped (647 s); eleven Node checks and the guide
  pass; the walk from "A data source's own page (plan step DA3a" to the walk's end passed whole; the page opened in a browser
  (Chargeback lines: 9,908 rows, 16 columns, no page error). The artifact updated (version `1797810937-0220`).
- **Volume (D-7), as the worker says and the code shows**: the grid draws only the rows in view and reads a cell as it is
  drawn; the profile is asked once, when a column's filter first opens. Two places walk rows once for a block's text, kept
  (`srcTable`), never on a click: `table` for each column of text written as it stands (an ID, a name, a date) and the
  tickets' twelve months; and `srcOwnLine` parses the block for its row count each time a tile or the page's line is drawn
  (as before this step). **For DA3p**: time them on a large portal block; make `table`'s text columns lazy if they show.
- **For DA3c4b (from the worker)**: what to delete: `srcHere`'s Upload, Folder and Drive and `upTile` in
  `templates/shell/documents.js`; Upload a budget in `templates/views/sheet.js`; their callers in `views/lib/explore.js` and
  `views/home.js`; the entries `budget` and `own-pages` of `tests/dashreads_allowed.json`; the words. Its question for the
  owner (put at 23:58 UTC): should About this data on a built-in page also get "Open in Data Factory" (recommended: yes).
  **Answered: "No, leave it without"** (D-8).

### DA3b3: the window Your data sources deleted; the list is called Data sources (20 December 2026; #529, 1ab042e; decisions 9052 to 9057)

- **What the owner sees**: no window Your data sources anywhere. The home's kind, the phone's tab bar and the New menu's line
  read **Data sources** (D-5; French Sources de données, Spanish Fuentes de datos); the capability stays Data Factory (Admin
  Control's third column, "Open in Data Factory"). New > Data sources shows the home under that kind. On a dashboard the tool
  Data sources and each name after "Figures from:" open the source's own page, or the list for a source of the portal's own
  (until DA3c4a). What only the window said stands in the list and on the page: a source's figures, groupings and "by month" in
  its page's head; "N sources, kept in this browser only" beside Your figures; "last used …" on an older source's tile.
- **How it is built**: deleted from `templates/shell/documents.js`: `srcOpen`, `srcUses`, `srcRule`, `srcWay`, `pgUsers`,
  `#src-win` (and its two reads in `templates/shell/watched.js`), the window's styles (`.src-b` stays: the Templates screen wears
  it), its words, the kept `sources` of `portal.winfull`. Built: `srcShow()` (the home under the kind `data`) and `srcLead(id)`
  (a source of the reader's own to `#data-<id>`, anything else to the list), handed as `PORTAL.shell.pages.sources`
  (`templates/shell/themes.js`); `PORTAL.sources.record` gains `holds`; the line of Your figures; `templates/shell/views.js` key
  `"data sources"`; four Help entries; the guard `tests/test_sources.py` `test_the_window_is_gone`; the walk's new block "The
  window Your data sources is gone (plan step DA3b3" and 19 older blocks brought to the tile, the page or the watch's menu (N2,
  U12, U13, DS1, U17, DM3, S18, CS1, WIN1, PT1, TH1, OL-SD, BG1, BX4, HT8, the downloaded presentation, DA3a, DA3b1, DA3c3,
  DA3b2, DA3f).
- **Checked by the coordinator** (head 3b29661, then ef691db with `main` 7afcefe merged in by the worker): the diff of the
  shared files read; a fresh build equal to `site/`; the unit tests 635 OK, 1 skipped (665 s) on 3b29661, and 36 of the
  document, source and site tests on ef691db; eleven Node checks and the guide pass; the walk from "A data source's own page
  (plan step DA3a" to the walk's end passed whole; U12 and U13, DS1 and CS1's blocks passed; the worker's merge of `main`
  brought in `main`'s 14 files and nothing else. The artifact updated (version `1797808607-f59e`).
- **Fail on `main` too, left as they are (not the data build's)**: S18 "a tile shown from another dashboard … (390)" (run on
  `main` by the coordinator: the same failure); U17's phone check of the Folder control on the chargeback page; PT1's phone
  title row; N2 "a presentation's head is one line" (45 against 44), by the worker's run of `main`.
- **Limits, named**: a source of the portal's own had no page yet, so its name led to the list (mended by DA3c4a the same
  evening: `srcLead` through `srcOwnRoute`). On a file's dashboard the tool Data sources and the tile "Open in Data Factory" both open the source's
  page: two buttons, one place (put to the owner at 23:58 UTC; the first prompt, at 23:20, was closed by a restart of the session before it was answered). The home's search field still reads "Search your documents"
  under Data sources. At 390 px the tab reads "Data / sources" on two lines.

### DA3g: a dashboard only reads (20 December 2026; #525, 659a015; decisions 9060 to 9064)

- **What the owner sees**: a dashboard drawn from another source (a data source's page > Link with another file > Make a new
  dashboard of the two) has no Add a column, no Link with another file and no lines Your columns and Linked; it keeps Open in
  Data Factory, which opens the page of the source it draws on. What it kept of them is its source's, listed on that page
  with its cross and usable by every dashboard of the source; its tiles draw the same figures.
- **How it is built**: `templates/sources.js` (`adopt(base, own)` and `rekey(value, keys)`, pure); `templates/shell/documents.js`
  (`pgData` and `pgOwn`: a drawn dashboard keeps `of`, `title`, `filters`, `tpl`, `charts`; `pgAdopt` after `pagesIn`, the move
  once, the source kept first; in `pgLink` "Make a new dashboard of the two" writes its link as the source's);
  `templates/views/sheet.js` (`sheet-column`, `sheet-link` and the two lines deleted); the guard `tests/test_dashreads.py` with
  `tests/dashreads_allowed.json` (four entries: `budget` and `own-pages` DA3c4, `chart-figures` after DA4a, `start` DA3d);
  `tools/check-sources.mjs` part 4d (9 checks); the walk's block "A dashboard only reads (plan step DA3g" (9 checks), DA3c1's
  check 5b and DA3c2's checks 1b and 2 brought to the rule.
- **Checked by the coordinator** (head fd3e5a6, main merged in): the diff read; a fresh build equal to `site/`; tokens 0;
  eleven Node checks and the guide pass; the block 9 ok; the guard proved (a tool put back on a dashboard fails it, three
  failures; taken out again); the unit tests 634 OK, 1 skipped (703 s). The artifact updated (version `1797802926-b6b0`).
  No own pictures this time: the worker's were of the drawn dashboard's head and the source's page.
- **Limits, named**: because a link is the source's, Make a new dashboard of the two also gives the source's own dashboard the
  other file's figures as measures (where it has no kept arrangement its standard layout shows them); a drawn dashboard sees
  its source's own columns. Where a column's id had to change (the dashboard and its source used one id for different
  columns), filters, template, charts and kept tiles follow; a saved view naming that column does not. No dashboard page takes
  a dropped file today; nothing was built for it.
- **Next free decision: 9065** (DA3b3: 9052 to 9059; DA3c4a: 9065 to 9069; DA3c4b: 9070 to 9074; DA3h: 9075 to 9079).

### DA3b2: the portal's own sources in the Data Factory (20 December 2026; #519, a2bf03a; decisions 9047 to 9051)

- **What the owner sees**: Home > Data Factory has a third group, **The portal's own**, after Your figures and Older sources
  (in the test build: Chargeback lines, Budget, Tickets file, People roster, Project plan, List of CHRs; the app as opened has
  no such source, so no third group there). A tile opens the page that uses it; its three dots: "Open <page>" for each page
  that uses it, Upload, Folder (or "Watching …", which opens the watch's menu), Drive, Restore the built-in data or Remove your
  file. The watch's menu (a data source's page, a built-in page, a tile) gains "When a newer file arrives" with **Replace the
  data** and **Add to the data**, the chosen one ticked. **Bring your figures** stands at the right of the heading Your figures
  always. The search finds a portal source by name or file. The window Your data sources is untouched (DA3b3).
- **How it is built**: `templates/sources.js` (`tiles` takes `keep.built` as the group `built`; `menu` of such a tile; `find`;
  `keep.bring`); `templates/shell/documents.js` (`srcOwnLine(b)`, one function for the window's loop and the factory; the
  factory hands `built`, `open`, `upload`, `watch`, `drive`, `restore`); `templates/shell/watched.js` (`wtMenu`'s two rows
  `#wt-replace`, `#wt-add` through `wtRule`; `wtRepaint` draws the home under Data Factory again); `templates/views/home.js`
  and `styles/portal.css` (the third group through `docTile` and `moreMenu`; `#docs-bring` in the heading; under Data Factory
  the grid flows in order, class `docs-groups`, so a tile stays under its group's heading: a fault since DA3b1, mended); the
  Help; one new phrase in French and Spanish; `tools/check-sources.mjs` part 4d; the walk's block "The portal's own sources in
  the Data Factory (plan step DA3b2" (14 checks), DA3b1's block brought to the third group.
- **Checked by the coordinator** (head d59ef80, main merged in): the diff read; a fresh build equal to `site/`; tokens 0; ten
  Node checks and the guide pass; the block 14 ok; the blocks from DA3b1's to it 44 ok; own pictures (the home under Data
  Factory with the three groups in light and at 390, a portal tile's three dots); the unit tests 626 OK (664 s). The artifact
  updated (version `1797800355-c4ff`).
- **Left, named**: a notice at the foot right can lie over the last rows of the watch's menu when it opens low at the right;
  "Watching <folder>" is not said in French or Spanish anywhere ("Following …" is); on a phone a tile's three dots menu can
  reach over the tab bar; U17's phone check of the Folder control on the chargeback page fails as on main.
- **A question put to the owner** (asked with DA3b2's report): a portal source's tile shows the pages that use it only in its
  three dots ("Open <page>"), not as a "Used on" line on the tile as the window had; the coordinator's recommendation: the
  three dots only, and "Used on" on the source's own page in DA3c4.
  **Answered 20 December 2026, 21:10 UTC: "Three dots only"**: the tile stays as built; DA3c4's brief puts "Used on" on the
  page of a portal's own source.
- **Next free decision: 9052** (DA3b3: 9052 to 9059; DA3g: 9060 to 9064; DA3c4a: 9065 to 9069; DA3c4b: 9070 to 9074).


### DA3f: on a phone Back keeps the home's kind; the bell on a data source's page (20 December 2026; #517, e640e4c; decisions 9044 and 9045)

- **What the owner sees**: on a phone and a tablet, a dashboard, a presentation or a data source opened from the home under
  its kind, then Back (the bar's or the browser's own): the home shows that same kind, its place lit at the foot. The home
  shows All when the app is opened and on a tap of Home. After a newer file is used on a data source's page, Back still shows
  Data Factory. On a data source's page the bell (Needs attention) stands on the top bar before Theme and Settings, only while
  something waits (a newer file found in its folder: "1 newer file waits"); at a phone's width it is in the three-line sheet.
- **How it is built**: `templates/shell/bar.js` (the tab bar no longer sets the home to All: `homeAll` and its timer deleted;
  Home's tap asks All as before; nothing of `views/home.js` changed); `templates/barplan.js` (the kind `data` lets `attn`
  through, nothing else; the bell's own code, `wtHere` and "Open it" untouched); `tools/check-barplan.mjs` (2 checks); the
  walk's block "On a phone Back keeps the home's kind; the bell on a data source's page (plan step DA3f" (17 checks), BX5's
  check brought to the new rule; rules in `.claude/rules/data.md`, `docs/reference/data.md`, the phone's sentence in
  `.claude/rules/ui.md` and `docs/reference/ui.md`.
- **Checked by the coordinator** (head 78009c0, main merged in): the diff read; a fresh build equal to `site/`; tokens 0; ten
  Node checks and the guide pass; the block 17 ok; an own try at 390 wide (Dashboards, a dashboard, Back: the home under
  Dashboards, its place lit; Home's tap: All); the unit tests 626 OK (666 s). The host's build of the merge: success. The
  artifact updated (version `1797798485-5df8`).
- **Left, named**: a refresh of the page by the reader within the same visit keeps the kind, as on a computer (the worker's
  recommendation: leave it; Home's tap shows All); on a phone the page "Know your organization" (listed under Slides in the
  test company) lights Dashboards in the tab bar while it is open (not this step's; the lighting rule was not touched).
- **For whoever merges next**: the merge of main joined two new blocks of `tools/check-served.js` so that one lost its closing
  brace; after resolving a merge there, run `node --check tools/check-served.js`.
- **Next free decision: 9047** (DA3b2's).


### DA3c3: Edit the figures in the data source's own grid (20 December 2026; #511, c7d49bc; decisions 9039 to 9043)

- **What the owner sees**: on the page of a source of typed or pasted figures, or of a small file's table (up to 59 rows and 12
  columns), a seventh icon tile, **Edit the figures**. A click turns the page's own table into cells to type in (the first row
  the names of the columns, + Row, + Column, a paste lands as cells), with Cancel and Save the figures under it; meanwhile the
  search, the filters and the row's other tools stand away and the tool looks pressed. After Save the reader stays on the page,
  sees the new figures and one line saying they were changed (and "No longer there: …" where a column went). A dashboard made from
  a file no longer has the tile "Edit the figures"; a chart's own entry of its three dots is untouched (the owner, 19:25 UTC: keep
  it). The head's line and the home's tile say when the newest file was loaded. The typed cells wear the app's typeface and one
  focus ring in the three places (Edit the figures, Type in, the editing screen's Bring figures).
- **What was built**: `templates/views/data.js` (`#ds-figures`, the edit mode `#ds-fig-grid`, `#ds-fig-save`, `#ds-fig-cancel`
  over `pages.figures` and `pages.retype` as they are); `templates/views/sheet.js` (`sheet-figures` deleted);
  `templates/shell/documents.js` (`pgSave(id, data, what, newer)` writes `source.loaded` when a newer file is used; `pgRetype`
  carries it; the old window's line "Edit the figures" opens the data source's page with its cells); `templates/shell/watched.js`
  (`wtUse` hands `newer`); `templates/sources.js` (`record` reads `source.loaded`, else the entry's date; the list entry's own date
  is not moved: it orders the home and decides what an older source is); `templates/styles/gridedit.css` (the typed cells'
  `font-family:var(--font)`, `outline:0` on the cell in hand; the `.br-card` overrides in `shell.css` removed); a new Help entry
  `edit-figures`; the walk's block "Edit the figures on a data source's page (plan step DA3c3" (13 checks) and the readers of the
  old tile brought over.
- **The coordinator's review (19:20 to 19:50 UTC, two rounds)**: the first head (ccec9ac) worked but showed two focus rings on a
  cell, no pressed look and the other tools clickable while typing: sent back, fixed (75be936, 04a9259). On the last head: the
  diff read; a fresh build equal to `site/`; tokens; `check-sources`, `check-core`, `check-barplan`, `check-grid`, `check-help`,
  `check-figures`, the guide: pass; the block 13 ok; own run (a typed source made with `pages.make`, its page, the cells, a figure
  changed and saved) in light, dark and 390 wide: right; unit tests 626 OK (686 s). Merged c7d49bc. The artifact updated: version
  `1797796204-4a04`, `index.html` sha256 `2f774d5d…0373`.
- **Left, named**: (1) Your data sources' window still says the first file's date on its own line (it goes in DA3b3). (2) The
  worker's block does not open a chart's three dots itself (a source's own dashboard has no such entry); DA2b's block and "Charts
  on a slide stay live" hold that window. (3) In the long slice from "a downloaded HTML presentation" one phone check failed
  ("phone: no page scrolls sideways as a whole (benchmark)"), on a built-in page this step does not touch; not checked against
  main. (4) PT1's phone check fails on main already.
- **Next free decision: 9044** (DA3f: 9044 to 9046; DA3b2 from 9047).
- **Captured, not yet answered (the owner's question of about 19:30 UTC)**: "like [a spreadsheet] in Data Factory, are we allowing
  users to play around with cells, formulas, and give more flexibility, since we already have that engine developed as part of
  Tables?" The coordinator recommended, with pros and cons: columns first for sources fed by files (a formula column takes the
  Tables engine's full formula language, replayed on every newer file; a single wrong value corrected as a kept step tied to the
  row's ID, DA4), full spreadsheet freedom for tables kept by hand (DA7), one formula engine for both (`templates/canvas/tables.js`,
  `formula`, `tcalc`; today "Add a column" takes only a formula of two figures, `PORTAL.sources.derive`); asked as two buttons
  ("Columns first" / "Full spreadsheet"). When answered: write it into `docs/observations.md` in the owner's words and into the
  briefs of DA4 and DA7, and cut one small step for the formula column.

### DA3c2: the file's acts on a data source's page (20 December 2026; #509, dc01652; decisions 9034 to 9038)

- **What the owner sees**: on a data source's page (a dashboard > Open in Data Factory, or its tile on the home under Data Factory)
  three more icon tiles, first in the row at the right of the head: **Upload** (the file chooser, then the card "Use this newer file
  for …?" with Replace or Add), **Folder** (the folder chooser at once; then "Watching <folder>" with its menu Check now, Autopilot,
  Stop watching), **Drive** (the drive's sign-in and picker; then "Following <drive: file>"); a way that cannot act stays greyed
  with its reason. After a newer file the reader stays on the page and sees the rows and the head's line (the newest file's name).
  A dashboard made from a file, and one drawn from another source, no longer has Upload, Folder, Drive; Upload a budget stays, right
  after "Open in Data Factory". Admin Control's column Data Factory: Upload a file, Connect a folder, Connect a drive are working
  switches (Chart and Collect still say Later); off hides that tool on a data source's page only.
- **What was built**: `templates/register.json` (`up`, `fold`, `drive`: `"data": "on"`); `templates/bringin.js` (`ways` knows the
  surface `data`); `templates/views/data.js` (`#ds-newer`, `#ds-watch`, `#ds-drive`, each asking its row for `data`;
  `PORTAL.dataAgain`); `templates/views/sheet.js` (the three tools, `grey`, `wy`, `WF` deleted); `templates/shell/documents.js`
  (`srcAt`: an act from the page asks `where: "data"`; `srcRecord` hands the kept record's own file name, since the list's entry
  keeps the first file's); `templates/shell/watched.js` (`wtWays(where)`; `wtRepaint` draws the data page afresh); the Help's two
  entries; `tests/test_core_engine.py` (the planted cases of rule (g) use Collect; each of the three ways planted unasked is
  found), `test_drive.py`, `test_pagetools.py`; `tools/check-bringin.mjs`, `check-core.mjs` grown; the walk's own block "The
  file's acts on a data source's page (plan step DA3c2" and the blocks of U12, U13, DS1, CS1, "A page from a file, kept up", DA3a,
  DA3c1 brought over (U12 and U13 open the data source's page; a notice told there has four buttons: "Open it" leads to the
  dashboard).
- **The coordinator's review (20 December, 18:20 to 18:32 UTC)**: the diff of the code and the unit tests read; a fresh build equal
  to `site/`; `tools/tokens.py --check`; `check-sources`, `check-bringin`, `check-core`, `check-register`, `check-barplan`,
  `check-grid`, `check-profile`, `check-help`, `check-workspace`, `check-figures`, the guide: all pass; the step's own block 11 ok,
  "Block passed"; own screens of the dashboard and of the page in light, dark and 390 wide (six tools in one row, nothing cut; the
  dashboard without the three); unit tests 626 OK (686 s). Merged dc01652; the host's check on the merge: success. The artifact
  updated: version `1797791512-8d12`, the served `index.html` (sha256 `5d788187…4c67`) equal to the local copy.
- **Left, named**: (1) the date in the head's line ("loaded …") stays the first file's after a newer one: put into DA3c3's brief.
  (2) The bell (Needs attention) is not on a data source's page (its bar: Theme and Settings), so a newer file found there is told
  by the floating notice alone: a question for the owner (below). (3) The hover words of the three tools are their names (the
  dashboard's longer hover lines went with its tiles). (4) The films of the two Help entries still play on the sketch of a
  dashboard. (5) The block "a downloaded HTML presentation" was not run whole (over ten minutes alone), only its changed slice. (6)
  On `main` already and left (the slides round's): PT1's phone check ("the title's row … scrolls sideways inside itself") and
  U17's phone check (`#src-watch` on the chargeback page).
- Next free decision after DA3c2: 9039 (taken by DA3c3).

### DA3b1: the Data Factory on the home (20 December 2026; #505, bb8aada; decisions 9029 to 9033)

- **What the owner sees**: the home's kinds read All, Dashboards, Presentations, **Data Factory** (French Fabrique de données, Spanish
  Fábrica de datos). Under Data Factory one tile for each data source of the reader's own, under "Your figures" and, where there are
  any, "Older sources" (with the old window's line of what older means). A tile says the name, its line (the file or that it was
  typed or pasted, rows, columns, when loaded) and its folder's or drive's line; a click opens `#data-<id>`; Back returns under the
  same kind (on a computer). Its three dots: Open, Remove (a second click, with the old window's words of what goes with it), Bring
  back on an older source. No source: "Nothing brought in yet. …" with the button Bring your figures. The search finds a source by
  its name or file; the count says "N data sources"; no folders' row and no pinned row under this kind. On a phone five places at
  the foot, Data Factory between Slides and Settings, lit on the home under the kind and on a data source's own page. All,
  Dashboards and Presentations look and count as before. The window Your data sources and the New menu's line are untouched. No row
  of Admin Control.
- **What was built**: rules first, `PORTAL.sources.tiles(list, keep)`, `menu(tile, can)`, `find(tiles, q)` (`templates/sources.js`,
  `tools/check-sources.mjs` grown). `PORTAL.shell.pages.factory()` (`srcFactory` in `templates/shell/documents.js`, exported in
  `shell/themes.js`): the records with `older` (`KP.split`, `pgKeepOn`) and `drawn` (`pgDerived`), `back(id)` and `remove(id)`, the
  old window's acts as they are. `templates/views/home.js`: the kind `data` in `#docs-kind`, `DV.kind`, `PORTAL.docsKind`; drawn by
  `drawData()` through `docTile` and `moreMenu` (the menu's placing in one helper, `menuShow`); the sources are never put into
  `documents()`. `templates/shell/bar.js` (`TABS`, `kindOf`, `lit`), `templates/shell/views.js` (the segment's drawing `data`, key
  "data factory": a row of kinds shows its drawings only when every button has one), `templates/shell.css` (the tab bar's five
  columns; below 390 wide no side padding and a place as wide as its longest word), four small rules of `portal.css`, the words, the
  Help's entry "Find a data source on the home", the walk's block "The Data Factory on the home (plan step DA3b1" and three older
  checks brought along with notes (the documents' block's kinds, BX5's tab names and its tablet check).
- **The coordinator's review (20 December, 17:30 to 17:42 UTC)**: the diff of the shared files read (only what the brief names, and
  `shell/views.js` as said); a fresh build equal to `site/`; `tools/tokens.py --check`; `check-sources`, `check-barplan`,
  `check-grid`, `check-profile`, `check-core`, `check-help`, `check-workspace`, `check-figures`, the guide: all pass; the step's own
  block 21 ok, "Block passed"; own screens of the home under Data Factory in light, dark and 390 wide and of a tile's three dots:
  right; unit tests 626 OK (713 s). Merged bb8aada; the host's check on the merge: success. The artifact updated: version
  `1797788565-dc9a`, the served `index.html` (sha256 `6b7fc4f1…1495`) equal to the local copy.
- **Left, named**: (1) the search's place holder still reads "Search your documents" under Data Factory. (2) On a phone, Back from
  a data source's page shows the home under All, not Data Factory: the tab bar's rule of observation 371 ("By default, always show
  All"), the same as for a dashboard; a question for the owner (below). (3) An older source's tile shows the record's line
  ("loaded …"), not the old window's "last used …" (never a second wording). (4) On `main` already and left (the slides round's):
  U17's phone check in "Your data sources" (`#src-watch` on the chargeback page), the same on main at 4b8f80c.
- Next free decision after DA3b1: 9034 (taken by DA3c2).

### DA3c1: the columns' acts on a data source's page (20 December 2026; #497, 74f6e4a; decisions 9025 to 9028)

- **What the owner sees**: on a data source's page (a dashboard made from a file > Open in Data Factory) three icon tiles at the
  right of the head: Add a column, Link with another file, Column kinds, each opening its window as before. A column of the
  reader's own stands in the grid after the file's columns; under the head's line "Your columns" and "Linked" list them, each a
  chip with its cross. After a change the reader stays on the page and sees it. A dashboard made from a file no longer has the
  three tiles nor the two lines (deleted from its code); it draws the reader's own columns and the linked figures as before.
- **Built**: `PORTAL.sources.derive(d)` (moved as it was from `views/sheet.js`; no second copy) and `links(d, at)`; `record` reads
  the derived table (`cols[].own`, `links`); `views/data.js` the tools (`#ds-column`, `#ds-link`, `#ds-kinds`, where
  `pages.can()`), the chips (`#ds-own`), the grid over the derived table; `pgAgain` keeps the address `#data-<id>` across its
  reload (one line of `shell/documents.js`); `srcRecord` hands `at: pgData`. The Help's entry "Add a column of your own" says
  where it is now.
- **Decided (9028; the coordinator answered the worker's question, option 1)**: a dashboard "of the two" (kept with `of`) keeps
  Add a column, Link with another file and its two lines, because they act on its own parts and it has no data source page of
  its own. **The owner has answered**: it gets none ("only available for source files").
- **Checks**: `check-sources` grown (derive, links, the record's own columns and links); `check-figures` reads `sources.js` now;
  the block "The columns' acts on a data source's page (plan step DA3c1" (11 checks); the older blocks "A page from a file, kept
  up", PT1's and DA3a's brought to where the acts are, each with a note. The coordinator's review: fresh build equal, tokens,
  seven rule checks, the guide, the block passed, 626 unit tests OK, own screenshots (the page light, dark, 390; the window).
- **Left, named**: (1) the window "A column of your own" still says "of any KPI on this page" (the old words; it is opened from
  the data source's page now). (2) `record` and the page each work out the derived table (a copy of the rows twice where a source
  has a column of the reader's own): one ledger entry would do, for a later step. (3) Link with another file and Column kinds
  have no Help entry of their own (they had none before). (4) On `main` already and left (the slides round's): PT1's phone check
  ("the title's row stays one row") and U17's phone check in "Your data sources".
- Next free decision after DA3c1: 9029 (taken by DA3b1).

### DA3a: a data source's own page, read only (20 December 2026; #492, d5f4b34; decisions 9020 to 9024)

- **What the owner sees**: a dashboard made from a file (or from pasted or typed figures) has one more icon tile on its title's
  row, **Open in Data Factory** (a cylinder with an arrow; the words on hover). It opens the data source's own page, `#data-<id>`:
  one line (the file, its rows, its columns, when it was loaded, the folder or drive it follows), "Used on" with each dashboard a
  link, a search box, and the whole file in the one grid (sort by a heading, a filter per column, each heading with the icon of
  what the column is, the total's line). The bar shows Theme and Settings alone. The same link stands in "N records" (the lines
  window, which stays) and in About this data. Nothing on the page changes data yet (DA3c).
- **Built**: `templates/views/data.js` (61 lines; one view draws every such page, which one is in the address);
  `templates/sources.js` gains `route(id)`, `idOf(route)`, `KINDS` (what a column can be: kind, words, icon; `BR_KINDS` of
  `shell/documents.js` is now this list) and `record(o)` (the source as values from the page's entry and its kept record, no row
  copied; `meta` is `line`'s words through the shared helper `parts`, with the columns after the rows). The shell hands it over:
  `PORTAL.shell.pages.source(id)` (the record) and `dataAt(page)` (the address of the source a dashboard draws on, "" where none).
  `pgRoute` makes and unmakes the route `data-<id>` beside the page's own, `pgRemove` deletes it; `pgUsers` is split into
  `pgDraws` and `pgFar` (same result). `templates/barplan.js` knows the kind `data` (Theme and Settings); `head.js` `isPage` is
  false for it, and what walks every route (`asPages`, the downloads' walk in `shared.js`) leaves it out. `grid.js`: a column's
  `icon`, `what`, `is` are drawn in the head's slot `.gd-k`. `reading.js`: `dataLink(shut)` in About this data and the lines window.
- **Checks**: `tools/check-sources.mjs` and `check-barplan.mjs` grown; the walkthrough block "A data source's own page (plan step
  DA3a" (19 checks: the button, the page, 93,781 rows with few drawn, search, sort, filter, the address afresh, Used on and Back,
  the two links, none on the portal's own pages, an address of no source goes home, typed figures, removal, a phone, French).
  The coordinator's review: fresh build equal, tokens, `check-sources`, `check-barplan`, `check-grid`, `check-profile`,
  `check-core`, `check-help`, `check-workspace`, the guide, the block passed, 626 unit tests OK, own screenshots light, dark, 390.
- **Left for later steps**: (1) **at a phone's width the tab bar marks "Slides" on a data page** (no kind `data` there yet): DA3b
  puts the Data Factory on the phone's tab bar and marks it. (2) DA3c must loosen `barplan`'s kind `data` if the page edits in
  place, show a `calc` column (move `derive` out of `views/sheet.js`), and build the page of the portal's own sources. (3) the
  dashboard's button is an icon tile with its words on hover (as the page's other tools, observation 304): the owner is asked
  whether it should be a button with the words written out.
- **Next free decision: 9025.**

### DA2b: the one grid's edit mode (20 December 2026; #489, 5ca329b; decisions 9016 to 9019)

- **What the owner sees**: Edit the figures (a dashboard of typed figures), Bring your figures > Type in, and on an editing screen
  Chart > Bring figures > Type in work as before, through the one grid. **Two faults that stood on `main` before the data build are
  gone** (the coordinator saw the first on `main` as it stood before DA0): the headings' row of the typed grid drew blank in all
  three places (its class `hd` was laid out by the house theme's head rule `.hd`) and shows what is typed now; in the editing
  screen's window the crosses and the plus did not draw and do now.
- **Built**: `templates/grid.js` gains the pure rules `table`, `paste`, `more`, `less` (limits handed in as `{ rows, cols }`; the
  paste is the old rule word for word) and `mode: "edit"`: `{ mode: "edit", id, cells, max: { rows, cols }, note, icon, said: {
  change } }` → `{ el, cells() }`. Both modes go through one drawing of rows (`rowsOf(sc, body, o)`); row 0 (the headings) stands in
  the table's head; the row being typed in stays its element while others are drawn again. `PORTAL.gridWith(h, icon, cells, tell,
  id)` is the old name and five lines (60 by 12 and the words are there; `h` is no longer read); the three places keep calling it;
  `templates/editor/` untouched. The look written once: `templates/styles/gridedit.css`, put into both stylesheets by two include
  lines of `templates/shell.html`; `shell.css` keeps five rules under `.br-card` and `portal.css` one, where the places differ. No
  `wg-ged` rule is left (`hand.js`: `.wg-ged` → `.gd-et` in one selector).
- **The guard**: `tests/test_grid.py`: no script of `templates/` but `grid.js` makes an input with `data-r` and `data-c` or splits
  a paste by tabs, with planted cases (`tests/test_core_engine.py`'s `ONCE` catches a function twice, not a second table of cells).
  `tests/test_theme.py` exempts `gridedit.css` by name from "every stylesheet carries the theme's mark" (it is put into two that do).
- **Decisions**: 9016 one drawing of rows for both modes, the typed row stays its element; 9017 `gridWith` only the old name, the
  limits and words the place's; 9018 the look written once, a place says only where it differs; 9019 the grid's classes are its
  own. **Next free: 9020.**
- **Checked by the coordinator**: a fresh build equal to `site/`; 626 unit tests OK (1 skipped, 769 s); tokens; `check-grid`,
  `check-profile`, `check-core`; the step's block 6 of 6; Type in looked at on `main` and on the branch in light, dark and at 390
  px. The worker reran "Bring your figures" (14), "A chart of the reader's own figures on an empty dashboard" (13), "A new chart
  from any source (step N14" (11), "Charts on a slide stay live (plan step S14" (10) and DA2a's block (11).
- **Limits**: Edit the figures and Figures of your own were not looked at at 390 px; a table of only a headings row keeps a 1 px
  line under it; edit mode has no sort, filter, column kinds or `at(i, c)` row source yet (it holds its cells as lines): DA7.
- **A question for the owner, not urgent (the worker's; recommended first)**: the cells of the engine's two windows (Edit the
  figures, Figures of your own) use the browser's own type and colour, as on `main`, while Bring your figures uses the house type:
  keep as today, or give all three the house type (two lines of `gridedit.css`)? The coordinator's view: the house theme rules say
  the app always wears it, so the house type in all three is the right answer; asked with DA3's choices.
- **Seen, for DA3e**: in Bring your figures a figure column of two typed rows says "unique on every row" as its fact; a figure's
  range would say more.
- **How long**: the worker 44 minutes; the review 25.

### DA2a: one grid, its rules and read mode (20 December 2026; #487, 2fa86a2; decisions 9010 to 9015)

- **What the owner sees**: a dashboard's "N lines" button (`#wg-lines`) and a tile's "The lines behind it": the whole file scrolls
  in one list (no pages of 50); the search, the sort by a heading, the total's line, the count and the download as before; **new: a
  funnel beside every heading** opens that column's filter (a grouping: its values with how many lines each; a figure: at least, at
  most; a month: from, to), each filter in use a chip with its ×, and Clear all; the count ("1,377 lines of 9,908"), the total and
  the download follow. Arrows, Page up and down, Home and End move a chosen row.
- **Built**: `templates/grid.js` (251 lines): `PORTAL.grid(host, desc)` → `{ el, state, shown(), search(text), redraw() }` and the
  pure part `column`, `clean`, `order`, `slice`, `offers`, `chip` (the description is said at the head of the file: `n`, `cols`
  with `key`, `label`, `kind`, `write`, `find`; `at(i, c)`; `facts(c)`; `foot(rows)`; `none(state)`; `icon`, `count`, `label`,
  `said`, `mode`). `tools/check-grid.mjs` (29 checks), `tests/test_grid.py`. `openLines` (`reading.js`) is a description and a
  call; its table, `shown()`, `paint()` and pager are gone.
- **Grown in shared files, beyond the brief's list (both right)**: `PORTAL.kpiHost.pop` (`views/lib/kpihost.js`) takes `fields`
  (two fields in the list's place: a figure's two ends, a month's two ends), so the grid's filter is the page filter's own list and
  not a second picker; `PORTAL.profile.of` gives a grouping `all` (every value, the commonest first; `top` is its first five), which
  is what a filter offers. `profOf(of)` in `reading.js` takes a list of lines.
- **Decisions**: 9010 a real table drawn only where it shows (the rows in view and 12 around, two rows of space, one row height
  `--ctl-h`, the columns laid out once from the name and the first 30 rows); 9011 a value is asked when first needed; 9012 the
  filter's menu is `PORTAL.kpiHost.pop` and `chips`, grown by `fields`; 9013 what a filter offers is the profile's, not narrowed by
  the window's other filters; 9014 a grid's filters are the window's own; 9015 `grid.js` is read after `profile.js` in
  `view-lib-explore` (about 20 KB of source there). **Next free: 9016.**
- **Checked by the coordinator**: a fresh build equal to `site/`; 625 unit tests OK (1 skipped, 717 s; the worker had not run the
  whole of them again after its last fix); tokens; `check-grid`, `check-profile`, `check-core`, `check-help`, `make-guide --check`;
  the step's block 10 of 10; the window looked at in light (a filter open), dark and at 390 px.
- **Times on Sales (93,781 lines, 22 columns shown)**: the window opens in about 0.1 s, a scroll to the end 0.05 s, a sort by a
  figure 0.03 s, a search 0.1 s, a filter's list with the profile 0.17 s.
- **Limits**: about 500,000 rows is where a browser's cap on an element's height would be met (32 px a row); a filter's list shows
  200 values and "type to narrow" (the engine's own cap); the filter list's search placeholder stays English in French and Spanish,
  as on the page filters; the head's two slots (`.gd-k`, `.gd-b`) are empty and hidden; a very large typed "at least" writes an odd
  figure on its chip ("€1000000000.0M"); "Sort by coE" lowers a name's first letter, as before.
- **For later steps**: no labelled statement in a template script (`tests/test_shrink.py` refuses it); the grid calls
  `PORTAL.kpiHost.pop` and `chips` when a filter opens, so a place of the shell needs the engine's script loaded for filters, or
  leaves `facts` out; only one older check read the window's rows (line 2815), the other seven read the button alone.
- **Failed on `main` too and left, as the worker found by running the same blocks on `main`'s own code (the slides round's)**:
  "phone: no page scrolls sideways as a whole (benchmark)" (the block from line 2081); "U11: on a phone the file reads with its
  band" (16861); "people as a file: its tiles, tables, lists and charts are the page's own" (922); "PT1: on a phone the title's row
  stays one row" (24873); "FR-N (BL2): on a slide, of three charts in red" (28414); "One control height (step HT6)" flakes.
- **How long**: the worker 45 minutes; the review 30.

### DA1b: the profile in Bring your figures (20 December 2026; #484, dd100cc; decisions 9008 and 9009)

- **What the owner sees**: New > New dashboard > a file (or a file dropped): in Bring your figures each column's line says one fact
  under its sample. On Sales: "Jan 2025 to Dec 2026", "51,683 values", "14 values", "51,050 empty · 3 values", "60.9 to 141,177.66".
  A column set to Left out has none. At 390 px the fact stands under the column's line at the whole width. French and Spanish by
  DA1a's words. Everything else in the window is as it was.
- **Built**: `templates/shell/documents.js`, `paintCols` only: the profile asked through `PORTAL.ledger.once` by the rows of the
  read (`PORTAL.profile.of(st.got.data)`), `PORTAL.profile.line(pr.by[k], how)` in a `small.br-cp` inside a new `div.br-cs` that
  holds the sample too; a list of month names `BR_MON` (a nit left: the file already holds `PG_MON`). `templates/shell.css`: `.br-cs`,
  `.br-cp` and two rules in the 900 px block. Help: the entry "Bring a file in", its first step's "see", three languages.
- **The suggestion's shape was left, with a decision (9008)**: `templates/ideas.js` reads a page's description handed in by a screen
  and `templates/phrase.js` what a sentence named; neither holds a table, and a profile behind them would walk every row on a draw.
  The walk proves they agree: on Sales the register gives the same 166 suggestions in the same order from `PORTAL.profile.shape` as
  from the page's description. **A place that holds a table (the Data Factory, DA3) asks `PORTAL.profile.shape`.**
- **Decisions**: 9008 (above); 9009 the fact is a second line under the sample, at a phone's width under the line; the window
  writes a month as "Jan 2025". **Next free: 9010.**
- **Checked by the coordinator**: a fresh build equal to `site/`; 624 unit tests OK (1 skipped, 668 s, with #485 merged in); tokens;
  `check-profile`, `check-bringin`, `check-help`, `make-guide --check`; the step's block 6 of 6 (run with the two markers `"// ----
  The profile in Bring your figures (plan step DA1b"` and `"// ---- the walk's end"`: the short marker "the walk's end" alone cuts
  the file wrongly); the window looked at in light, dark and at 390 px.
- **Times**: Bring your figures opens on Sales (93,781 rows, 24 columns) in about 6.4 s in the walk's browser; the profile is 0.1 s
  of it. The time before the change was not measured.
- **Limits**: the agreement of the shapes is proven on Sales only; the fact has the profile's fixed order (a column with nothing
  empty shows its count of values or its range); the mock's extras ("the ID of an order", "money in EUR", coloured pills) are not
  built; not in the Column kinds window (DA4).
- **Found, not the data build's**: the walkthrough block "Your data sources" (U17) fails one check on `main` too (a phone, dark,
  French: "the control beside the Upload stands in the page"); at 390 px the head of Bring your figures is tight (the steps "1 ·
  Columns", "2 · Charts" run into each other), as before this step.
- **How long**: the worker 37 minutes; the review 35.

### DA1a: one profile of a table, and About this data reads it (20 December 2026; #481, a54f2e2; decisions 9003 to 9007)

- **What the owner sees**: nothing new. A dashboard's Needs attention > "What each measure and grouping means" (About this data:
  Quality, Dictionary) says exactly what it said. The worker compared 477 lines on 15 pages before and after; the coordinator
  compared the window on the test company's Chargeback, Projects and People on `main` and on the branch: identical.
- **Built**: `templates/profile.js`, `PORTAL.profile` (pure): `of(table, o)` (a column's facts: `n`, `empty`, `given`, `distinct`,
  `unique`, `min`, `max`, `mean`, `sum`, `below`, `belowSum`, `zero`, `first`, `last`, `months`, `top` (5 at most, with `share`),
  `blank`, `pattern`), `quality(table, o)`, `say(finding, o)`, `line(column, o)`, `shape(profile, o)`, `empty(name)`. **The table's
  shape is the page's kept record as it is** (`rows`, `cols`, `dims`, `sums`, `avg`, `labels`, `month`), with three optional values
  for the engine's own pages (`at`, `months`, `vals`); it is said at the head of the file. `tools/check-profile.mjs` (27 checks, 28
  files read as a table) and `tests/test_profile.py`. The full profile of Sales (93,781 rows by 24 columns): about 0.13 s in Node.
- **`reading.js`**: `quality()` and `dictOf()` ask the profile through the one adapter `tableOf`; `profOf()` keeps the full profile
  per list of lines (the ledger's `once`); `EMPTYNAME` is now `PORTAL.profile.empty`. The bar's Needs attention count runs a lean
  pass as the page draws (`of(table, { lean: true })`: only what `quality` reads); the full profile only when the window opens.
- **Where it is read**: `templates/shell.html`, `/*@include profile.js*/` first in the script `view-lib-explore`, before the
  widgets: it loads with the engine (about 5.5 KB of 652) and a downloaded file's engine gets it by itself. It stands before the
  shell, so `PORTAL.profile` is there when the shell's Bring your figures asks (DA1b).
- **Decisions**: 9003 a table is the kept record as it is, the engine's lines through one adapter; 9004 where `profile.js` is read;
  9005 the full profile only when the window opens, a lean pass for the bar's count; 9006 a measure's whole in the Dictionary is the
  engine's one sum (`cube`); 9007 the profile says English, `line`'s sentences are translated by the app's word list and patterns.
  **Next free: 9008.**
- **Shared files changed**: `templates/views/lib/widgets/reading.js`, `templates/shell.html` (one line), `templates/shell/languages.js`
  (four entries, four patterns), `tools/check-served.js` (the new block "One profile of a table (plan step DA1a ...)", before the
  walk's end), `.claude/rules/data.md` and `docs/reference/data.md` (the profile; the owner's five points of Data Factory; the stale
  line corrected), `docs/plan-data.md`, `docs/adr/index.md`.
- **Checked by the coordinator**: a fresh build equal to `site/`; 624 unit tests OK (1 skipped, 676 s); tokens; `check-profile`,
  `check-core`; the step's block 6 of 6. The worker also ran the block that holds the About this data checks ("A KPI shown on another
  page too" to "Any file as a page of its own": **the About block uses that block's `pg` and cannot be cut alone**) and "The reading
  tools over a page's KPIs".
- **Limits**: an empty cell of an added-up figure is "zero" on a dashboard and "empty" in the kept record's profile (asked of the
  owner before DA3 shows it); an averaged figure is not judged by `quality`, as before; `shape` says countries only when the caller
  says so; `line` and `shape` are checked and shown nowhere yet (DA1b).
- **How long and how much**: the worker 49 minutes; the review 25.

### DA0: Admin Control's third column, Data Factory (20 December 2026; #474, c8a8d05; decisions 9000 to 9002)

- **What the owner sees**: Settings > Admin Control has the columns Capability, Dashboard, Slides, **Data Factory**. In the third: a
  dash on every row but Chart, Upload a file, Connect a folder, Connect a drive and Collect while reading, which say "Later" (their
  switches work from DA3). The filter reads "Not on all" and lists Logo, Sections, A chart's head and those five. On a phone (under
  480 px) the columns are 60 px wide, the head wraps to "Data / Factory" and a row's icon is hidden so its name stays readable.
- **Built**: `templates/core.js` (`SURFACES` slides, dashboards, data; `PAGES` gains data; `surface("data")`; `differs` counts data
  only where the row's state there is not `none`); the three cleaners (`core.js`, `engine/company.py` `ADMIN_SURFACES`,
  `functions/api/store.js`); `register.json`: `"data": "later:DA3"` on `chart`, `up`, `fold`, `drive`, `collect` only;
  `shell/admin.js` (the third cell, the head, the sentences "{1} is on for the Data Factory: ready to use now." and its off form);
  French "Fabrique de données", Spanish "Fábrica de datos", "Pas sur tous", "No en todos"; Help's entry and picture.
- **The guard**: `tests/test_core_engine.py` gained **rule (g)** for the third surface: a row is `none`, `later:DA<n>` or `on`
  there; `offAt` names `data` only where `on`; **a row `on` there must be asked there** (`WHERE` knows `"data"`: a place asks
  `PORTAL.core.allowed("<row>", "data")`). Rules (a) to (f) untouched; no entry in `tests/core_engine_allowed.json`. So DA3, which
  turns `up`, `fold`, `drive` on for data, must ask the table with `"data"` where those ways are offered.
- **The area**: `.claude/rules/data.md` (49 lines), `docs/reference/data.md`, `CLAUDE.md`'s row (**149 of 150 lines: no line may be
  added to `CLAUDE.md` by any later step**), `docs/adr/9000-a-third-surface-data.md`, the block 9000 to 9199 in `docs/adr/index.md`
  (used: 9000 a third surface; 9001 the guards' "both surfaces" stay Dashboard and Slides, the third has rule (g); 9002 Upload a file
  is listed by Not on all, so `check-core` and `check-chead` use another row as "the one that does not differ"). **Next free: 9003.**
  The rule file was written before the owner's later answers of the day (acts in the Data Factory only, one list, About this data
  as it is, the two-way engine): DA1a's worker brings it up to date from `docs/briefs/DA.md`.
- **Shared files changed** (for the other sessions): `templates/core.js`, `templates/register.json` (5 rows, one key each),
  `templates/shell/admin.js`, `templates/shell/languages.js` (one line of `WORDS`: it conflicted with `main` once), `templates/shell.css`
  (3 `adm` lines, 2 `hs-adm` lines), `templates/helpview.js`, `templates/help/manual.json` and `docs/guide/how-to.md`,
  `engine/company.py`, `functions/api/store.js`, `tools/check-served.js` (the Admin Control block), `tools/check-core.mjs`,
  `check-chead.mjs`, `check-store.mjs`, `tests/test_core.py`, `tests/test_core_engine.py`, `CLAUDE.md`, `docs/adr/index.md`,
  `docs/company-settings.md`.
- **Checked by the coordinator** on the branch with `main` (5774086) merged in: a fresh build equal to `site/`; 623 unit tests OK (1
  skipped, 641 s); tokens; `check-core`, `check-store`, `check-register`, `check-chead`, `check-bringin`, `check-help`, `make-guide
  --check`; the walkthrough block "The core engine's one table and Settings > Admin Control" passed; the window looked at in light,
  dark and at 390 px. The worker also ran the blocks "One right-pane builder" (13) and "The bottom rail" (35).
- **Limits**: nothing is `on` on data yet, so no Data Factory switch can be turned until DA3. `.claude/rules/everywhere.md` and `ui.md`
  still say "a Dashboard and a Slides switch" and "Not on both" (left on purpose: a reworded line must go into
  `tests/rules/retired.txt`; the area `data` says it wins).
- **Failed on `main` before the step, left**: the walkthrough block "The foot of a page downloaded as HTML" (BR1) times out clicking
  `#portal-save`, which is hidden (the same on a clean build of `main` at 6f3eff5). It is the slides round's.
- **Decided with the recommended option**: on a phone the capability's icon is hidden in Admin Control (told to the owner).
- **How long and how much**: the worker took 35 minutes and used about 385,000 tokens of context (its session's record said 11.9 US dollars); the review 25 minutes (the unit tests are 11 of them).

## The state as it stood when the old account stopped (24 December 2026, 17:14 UTC)

`main` is 03ad1b0c: wrong figures mended: a group's line averages an average; the Total row counts every row; a renamed column is found again; a short running total sorts right (#1123); a workbook opens as it stands in the file (#1096); a file's list comes in as it is: days, order, money, every digit (#1085); one Edit for every source, second part; sorting with formulas, typed days (#1101); the pivot table, built by dragging (#1046); filters by a time that moves on, by words and by a figure (#1081); slide layouts, your own presentation, print, PDF and pictures (#1074); earlier versions: the sheet fills the window (#1113); a figure with its goal, and a small figure tile (#1080); wrong figures of formulas on the link mended (#1082); earlier versions of a data source, looked at and brought back (#1078); presenting and slides as people know them (#1055); a stock chart and a pie of pie (#1076); rows and columns in groups that fold with + and − (#1063); the slides' leftovers (#1087), BU1 (#1045), the charts' next faults (#1083), whole columns (#1060), the check of every cell (#1065), the presenter view (#1062).

**One merge at a time** (`site/` meets every time): the next one joins main, builds fresh, runs its targeted checks, writes the head; the coordinator merges, brings the link and the
tracker up to date. One of section 17's, one of ours, **every step is in, RF1 too; no worker runs in the old account, and its coordinator has stopped: it only answers questions the owner brings it** (17:20 UTC).
**The credit**: about 10% at 08:08 UTC, said by the owner to section 17's coordinator: "Let's try to close all the sessions. Credit limits are about to expire." So: only closing and merging, no new work; second parts pushed to `-next` and paused (08:12 UTC); at 5%, on the owner's
word, everything stops: `docs/briefs/account-move.md`. **Before a merge only what the step itself broke or does not do is mended**; the rest goes on the list. A step joins `main` once, when it is called.
Section 17's last three steps are in (#1074, 09:18 UTC); it writes its last status page, then asks the owner's approval to hand over here.
**The move comes at the earliest (the owner, 08:54 UTC)**: "finish all the worker sessions, and we need to move to a new account at the earliest. Don't delay or add more worker sessions." **At 16:00 UTC, asked what to do with the last 8%, he chose "Mend wrong figures"**: RF1 (`docs/briefs/RF1.md`), merged as #1123 at 17:12 UTC: F237, F238, F239, F273, F310 and F312 pressed by hand and right. **Section 17 is handed over** (its coordinator, 16:51 UTC, on the owner's yes). The owner's answers of the afternoon (the full walk, the order, slides, home and templates too) stand with the new coordinator, who writes them here first.

**Nobody has yet**: **first, the owner's wish (08:50 UTC, with a picture)**: "Instead of showing half the screen, it is better to show the full cell screen. How does the user know what was changed?" And (08:52 UTC): "What is the purpose of having the earlier versions if it cannot be reverted back, or what is the value of this?" It can (Bring back), but it was not seen (Earlier versions: F289, F291 mended, #1113; **F290 left**); F185 to F208 (what was there and works in part; F185, F186, F196 first), F237 to F239 (wrong figures on the link), F144, F222 (data sources under All), F135, F136, F164, F242, F248 to F251, F254, F255, F261 to F273 and up as the tracker says.

**A workbook opens here as it is there (the owner, 03:47 UTC)**: "the data source should replicate the same as [the spreadsheet program] [...] the user is expecting the same view and to work on it." Built so: `WB1.md`, its first part; point D94. It also answers how a summary sheet comes in: as the file shows it.

**Groups that fold with + and −** (the owner, 04:05 UTC: "Build the groups"; D55, dropped on 23 December, taken up again by him):
`docs/briefs/GR1.md`, decisions 9824 to 9831; its first part by hand now, a file's own groups after WB1.

**What complex workbooks hold that is left out** (the owner, 04:08 UTC): "can you now consider these kinds of complex scenarios to visualize
what we have left out, like groups? I will try to get more complex [workbooks] for testing." Done: twelve made-up workbooks, 43 gaps, each with a
recommendation, on his page https://claude.ai/artifact/P2Pprb7RzXErEsqEsdwMhD; the points D96 to D109 (D110: typed days); the brief `WB1.md`. What he names moves up
to "build". Told him: test workbooks again when D94 is merged.
