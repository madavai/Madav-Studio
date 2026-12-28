# Handoff for the data build (Data Factory)

What is in force, and nothing else; rewritten, never added to; under 150 lines (the owner, 24 December 2026).
Everything that stood here before is in `docs/history/handover-data-build-2026-12-24.md`, word for word: the owner's words
D-1 to D-31 and his answers, every state, every step built with its limits, the merges' lessons. Where another document
names a part of this file that is not here, it stands there under the same heading.

## THE FUNDAMENTAL NEED (the owner, 23 December 2026)

"In the past, I also requested agents to build something similar, and you have seen how many of them were partially built. How to
ensure agents will complete all of these points without assumptions, without confusion, and done looks good? Let's ensure when you
pass it on to the next coordinator later, this is not missed out, because this is the fundamental need of this Madav Studio".
"it should work like what we want it to work, not just that the UI looks like the feature, but that in the backend it fails."

- The rule is `docs/briefs/dive/done.md`; the one list `tests/points.json` (the score is the tracker's, never typed here; it says Done for what worked before too: one word, the owner, `done.md`, 12; F1 on: faults the hand checks found);
  its guard `tests/test_points.py`; the presses `node tools/points.js`; the score `python3 tools/points-page.py`.
- "What good looks like" is written by the coordinator before a step is built; an unclear point is asked, never assumed.
- Someone who did not build it presses each point to its end, **before** the merge; `done` only then. A point is dropped only on his word.
- **A fault a hand check finds goes on the list at once** (F1, F2 ...; `done.md`, point 10). **His tracker**, a page with the workbook to
  download: https://claude.ai/artifact/W24TYM8ZJDDQzybCZ6jntN (slug `eafee54e-6bb8-44f7-8c47-d2b0950fa297`, made anew in the new account), made by `docs/briefs/dive/track.py`
  from the list and `track.json`; brought up to date at every merge and hand check, with every choice taken for him,
  and one or two lines "how to check it" at each finished point (`done.md`, point 12).
- He sees the score at each merge. A block red on `main` is never passed by.
- **When all are built, another full round**: "I want another round of review once all of those points are finished being built":
  every point pressed again, and a new deep dive from nothing, every chart by hand (`done.md`, point 7).

## HTML FIRST (the owner, 23 December 2026)

"always keep in mind that Madav Studio is an HTML-driven ecosystem, so priority is given to HTML first. My objective is to keep the
user locked into Madav Studio [...] so we don't have to build an overly complicated solution". The way in is built whole; a file for an
office program is simple and right (`done.md`, point 9).

## How the owner wants the work done

- **The coordinator stays on (the owner's decision, 24 December 2026, 06:57 UTC)**: "Stay on as coordinator. Don't hand over at 70%; carry on through
  compacts until I say so, or until you notice you are making mistakes. After every compact, read AGENTS.md and your status page, and check what is
  really running before you continue. Write down everything I tell you straight away. Record this as my decision." For this build it stands above
  `AGENTS.md`'s 70%. So: no new coordinator unless the owner says so; mistakes noticed are told to the owner at once, with a handover proposed; every word
  of the owner goes into this file (a requirement into `tests/points.json` too) before the work goes on, and is pushed the same turn.
- **The move to another account is done (24 December 2026)**: asked at 07:10 UTC, the old coordinator stopped at 17:20 UTC by its own page, the owner's "Go" to the new one followed. What moved and what did not: `docs/briefs/account-move.md`.
  The old account is kept; its coordinator only answers questions the owner brings it; its week begins again on 30 December, 11:00 UTC. His words of the first day here: `docs/history/owner-messages-data-build-part6.md`.
- **Every page made for him wears his design system "Madav"** (24 December): "Make it again as a design system artifact in this account, with the same files, and give me its address. Use it for
  every page you make for me." It is https://claude.ai/artifact/4MQbcDxZQM8wsPBNPEFqpu (slug `1b24d556-5fc6-446a-8c03-e69e764ddb9a`): its `project/README.md` is read first. The app's own theme stays `themes/house.json`.
- **Fewer words, fewer tokens (the owner, 24 December 2026, 07:40 UTC)**: "I feel each worker session is creating a lot of text in their session, which I don't
  read. I only talk to coordinators. Don't you think it's burning a lot of tokens? Do we really need so much information?" So, from the next message to each
  worker on: nothing told in its own session; to the coordinator ten lines at most (the head, what is wrong, what it needs); the rest once, in the pull request.
  What costs most is a long session read again at every act: in the new account one session a step, ended at its merge; no message sent only to say thanks. Approved as a rule (07:47 UTC): `AGENTS.md`, Worker and Coordinator; the hand checks stay. And of the coordinator (08:26 UTC): "Whom are you giving so much information in your chat?" So: no working notes in the chat between steps; the owner hears after a merge, for a decision, or for a wrong figure on the link.
- **Which model (the owner, 24 December 2026, 07:52 UTC)**: "Don't put this as instructions in the new account. You can use Fable." So the line of `CLAUDE.md` stays as it was. (Prices, 10 December: Opus 5.5 as 5.6, Sonnet 5.6 half, Fable 5.2 double.)
- **Every piece of work is a session he can see (24 December 2026, about 17:20 UTC)**: "Always create worker sessions that I can see on my screen. Don't run it in the background, and you are
  a coordinator, not a worker session." So the coordinator runs no build, suite or walk in its own session: each is a session of its own (a worker, a reviewer, a walkthrough session); the
  coordinator writes briefs, reads what comes back, merges, and keeps the list, the tracker and these pages.
- **How every message to the owner starts (24 December 2026, 07:02 UTC)**: "Take in main and read AGENTS.md again. There is a new rule about how you start every
  message to me." It is `AGENTS.md`, "Speaking to the owner": the owner's first name and the role, in every message, the short ones too.
- The rules are `AGENTS.md`; after a compaction `.claude/after-compact.md`.
- "I don't want to overcomplicate our studio." The 54 dropped points and editable charts in a presentation file are not proposed again.
- Not a copy: the capability is taken over, never another program's look, words, icons or layout (`done.md`, point 8).
- "Any open point, go ahead with your recommendation. Do not stop for my decisions." And on 24 December: "If I don't
  respond [...] please go ahead with your recommendation. Don't wait for me, and I don't want to miss that in the long chat conversation": each
  is written into `track.json`, "decided". It holds until he says otherwise; what is taken so
  is told him at the merge. `CLAUDE.md` and `AGENTS.md` change only on his yes; nothing built is removed without him.
- "Only when the work session is merged, provide me a summary of what has been accomplished and what I can check." One message a merge,
  plain and short, with a picture; between merges only his decisions and a wrong figure on his link.
- Added to what stands, nothing taken away: every option a chart has today stays (3D, look and feel).
- No pivot and no chart in a data source; both on dashboards and slides. A data source starts empty, as a sheet, or from a file.
- A data source in use is beautified and grown, never changed; one Edit for all (OE1).
- Panels: the header on top, the options under it left to right, tiles of one size, one brand colour; windows centred, gaps even, rows
  that end at the edge, measured by a check. Mocks and pages in the Madav house theme (`themes/house.json`).
- **Models (the owner, 24 December 2026, about 17:25 UTC)**: "I will let you decide, based on the complexity, to use Opus 5.6 or Fable [...] As coordinator, you will decide what model the worker sessions should run in the later stage. The minimum is Opus 5.6 high, and Fable, I will let you choose." So no session under `claude-opus-5-6` at high effort (it stands above `CLAUDE.md`'s "medium a small fix"); `claude-fable-5-2` where a step is complex, said why. As many at once as their files allow ("I have no limits on how many sessions you can start", "as long as you can take care of merging conflict and risk management").
- Nothing runs on GitHub's machines: no worker and no coordinator starts a workflow.
- His workbook and his screenshots hold real names: they never enter the repository.

## Who and where

- **Coordinator, the one for both rounds**: the sixth, `session_01R7sWUM4pTMJRp7fw5Tcvho`, in the new account, branch `claude/charming-bardeen-y2c2aj` (documents and `tests/points.json`
  only; restarted from `main` after each merge). **Section 17** (slides, home, templates) has no coordinator of its own: the owner, 24 December: "You take over slides, home and
  templates too." What is left of it stands in the one order below; its words in force and how its steps are checked: `docs/handoff.md`. Who builds which shared piece: `docs/briefs/dive/steps.md`.
- **The one link**: https://dtckit.pages.dev, the app's own address behind its sign-in; it follows `main` by itself (the host builds each push), so no session publishes it and none can
  read it: what is walked is the page built from `main`. The old account's artifact is let go; `portal.config.json` still names it (to be brought up to date by a worker's step that builds).
- **How a merge runs**, its scripts and lessons: `docs/briefs/data-coordinator-scripts.md`. A worker reads messages only between turns:
  `send_message` with priority "next", "now" where it holds others up.
- **Decision numbers**: the block 9800 to 9999 (`docs/adr/index.md`); the next free one 9905; section 17's own next 6020 (`docs/handoff.md`). The next free fault number: F318.
- **Start size**: `beforeAppKB` ceiling 6,430; about 5,900 since section 17's CL8.
- **His test workbook** is in this coordinator's container alone (its scratchpad, unpacked from the packed file he sent on 24 December): "It holds real names: keep it in this session only,
  never in the repository, an artifact or a picture."

## The state (24 December 2026, 17:35 UTC)

`main` is 24752bae: wrong figures mended: a group's line averages an average; the Total row counts every row; a renamed column is found again; a short running total sorts right (#1123); a workbook opens as it stands in the file (#1096); a file's list comes in as it is: days, order, money, every digit (#1085); one Edit for every source, second part; sorting with formulas, typed days (#1101); the pivot table, built by dragging (#1046); filters by a time that moves on, by words and by a figure (#1081); slide layouts, your own presentation, print, PDF and pictures (#1074); earlier versions: the sheet fills the window (#1113); a figure with its goal, and a small figure tile (#1080); wrong figures of formulas on the link mended (#1082); earlier versions of a data source, looked at and brought back (#1078); presenting and slides as people know them (#1055); a stock chart and a pie of pie (#1076); rows and columns in groups that fold with + and − (#1063); the slides' leftovers (#1087), BU1 (#1045), the charts' next faults (#1083), whole columns (#1060), the check of every cell (#1065), the presenter view (#1062).

**One merge at a time** (`site/` meets every time): the next one joins main, builds fresh, runs its targeted checks, writes the head; the coordinator merges and brings the
tracker up to date. **Before a merge only what the step itself broke or does not do is mended**; the rest goes on the list. A step joins `main` once, when it is called.
**The owner's go (24 December, once the old coordinator had stopped)**: "Go. The old coordinator has stopped. [...] Start with the full walk, once, on main. Then F313, F290, the nine safe
copies, the pivot's second part, and the other charts." **The full walk** has his yes ("The full walk: yes, once, on `main`"): a walkthrough session of its own runs it
(`docs/briefs/WALK1.md`, branch `claude/walk-1`); the table below names it. What it finds goes on the list from F318 and to a worker. His workbook on efa04d58: 13 cells differ, spaces alone, as before.
**GitHub's machines**: none since 23 December (the owner: "Are we using GitHub credit?"); every push starts a build at Cloudflare Pages.
**Nothing copied** (the owner, 05:47 UTC): `AGENTS.md`, "Everyone"; P101, the shapes' outlines, to be redrawn by us.

| Worker (session) | Pull request; `-next` | Where it stands ("Where this stands" in each text) |
|---|---|---|
| **running: the full walk** (`session_01R7sWUL1CA2gMAf4Qo2c5JR`, "Full walk on main") | `claude/walk-1`, its report `docs/briefs/walk-1-found.md` | started 24 December, 17:30 UTC; reports each red block as the check's or the app's |
| closed: GR1's | #1063 merged; `da-pv5-next` | RC1 (right click) waits for the new account |
| closed: SV1's, IN2's | #1085, with #1056 | days, money, digits, drafts; left: F283 to F288, F303 to F305, a chart by day (C36, V8) |
| closed: MN1's | #1082 merged; `da-mn1-next` | the second part (F99 to F107, F144, F169, F171 to F173) nearly built: `Where this stands` of #1082 |
| closed: CP2's | #1076 merged; `da-cp2-next` | the filled map (b6fe9ad9), complete, waits for its own pull request and its press; no surface yet |
| closed: GF1's | #1080 merged; `da-gf1-next` (e5939aa5) | GF1b (B55, B56, B68) built, its three reds mended; the ten answers and its pull request left; GF1c (B53) not begun |
| closed: FL1's | #1081 merged; `da-fl1-next` (3ce93f3b) | B29, B31 built and pressed, B30 half; the decision on a press over sources (track.json) and SP2's two checks first |
| closed: VS1's | #1078, #1113 merged; `da-vs1-next` (4e9a180) | the bin for a source (D79) built and green; F290 (what was changed, marked: the owner's wish) first; F150 to F152, D87, F165, B72, P96 not begun |
| closed: OE1's | #1101 merged; `da-oe1-next` (e696fb0a) | a column with a formula on a source in use, its data untouched; takes main first |
| closed: XH1's | #1102, in #1101 | sorting, typed days, a new line in a cell; F273 to F279 left |
| closed: PT1's | #1046 merged | the pivot; left: V8 and F74 (week, day), V21, V22, F267 to F269; many V points hold ends pressed by hand alone (`left` in the list) |
| closed: MS1a's | #1096 merged; `da-ms1a-next` (0e0dc39) | the sheet as it stands; left: D97 to D99, WB1b-2, WB1c to WB1e (`WB1.md`), F295 to F302, F307 to F309 |
| closed: AC1's | #1083 merged; `da-ac1-next` (833731d5) | the charts' panel, first part (CP1a: C1, C42, C44, C45), built; takes main after #1046; "Where this stands" of #1083 |

**The owner's workbook** (24 December): "the sheets created in the data source do not match [...] Looks like we need to do detailed
testing on all scenarios." Compared cell by cell: `docs/briefs/WB1.md`, the points D4, D86, D88 to D93. `node tools/check-workbook.mjs` (#1065) on it, 24 December:
3,095,840 cells missing, moved or changed at the start; on `main` with #1096 (11:29 UTC) **13, spaces alone**. The file is in the
coordinator's container alone; every head of these steps is run against it.

**Workbooks**: a workbook opens here as it is there (`docs/briefs/WB1.md`, D94); groups that fold (`docs/briefs/GR1.md`, 9824 to 9831); what complex workbooks hold that is left out (D96 to D110). His words on the three: the history file, "The state as it stood when the old account stopped".

**Points still open that a merge does not close**: D19, D20, D46, D69, D9 were pressed on 24 December and are not at
their end; what is missing is with their workers. D70 and D12 wait for a press.

## The one order (the owner, 24 December 2026; both rounds, one plan: "so there is one order and not two")

1. **The full walk, once, on `main`** (running). What it finds is set against `docs/handoff.md`, "Known to fail on main"; each new fault goes on the list and to a worker.
2. **F313** (a group's line on a slide's or a dashboard's table adds up an average; in a data source it is right), with F314 (the one unit check red on `main`: `tests.test_workbook`, hours; the app is right).
   **F317, the owner's answer of 24 December ("Average rate columns")**: a column of his own formula named as a rate (Margin %) is averaged by the rule that averages a file's own rate column; it replaces that part of decision NF1. The three are one step, RF2 (`docs/briefs/RF2.md`), started when the walk has reported.
3. **Section 17's faults and F222** ("After the full walk and F313"): F135, F136, F164, F227, F228, F229's rest, F248 to F251, F254, F255, F261 to F266, F316 (the last row of a long list ends
   a little below its box in a presentation file); the walk blocks of `docs/handoff.md`, "Known to fail on main", a point each that is still red after the walk; F222, data sources under All on the home (observation 522: "Show them in All").
4. **F290, the owner's wish**: what was changed in an earlier version, marked cell by cell, with Next change.
5. **The nine safe copies, each its own pull request, a new worker, "Where this stands" read first, main taken in, its press**: `da-vs1-next` (the bin), `da-mn1-next`,
   `da-gf1-next`, `da-fl1-next`, `da-cp2-next` (the filled map), `da-pv5-next` (the right click), `da-ac1-next` (the charts' panel), `da-oe1-next`, `da-ms1a-next`.
6. **The pivot's second part, one worker**: F311 (found when a chart is made), V8 with F74 (week and day), V21 (its look on a slide), V22 (worked in the downloaded page), V19's own press, F267 to F269; `docs/briefs/PT1.md`, points 3, 7 and 8.
7. **Every other chart as strong as the pivot** ("This level of capabilities is what we are doing it for all charts. Is that correct?" Yes): CP1b, CP1c, CP1d after `da-ac1-next` (C1 to C35, C40 to C45; `docs/briefs/CP1.md`).
8. **Beside the data work, where the files do not meet** (section 17's): opening a presentation, part 2 (live charts, entrances, diagrams: `docs/briefs/OP1-part2.md`, P5, P8, P10, decisions 5980 to 5989), then part 3 (P6, Make it beautiful).
9. **PC1** (paste, choosing several, right click on slides and dashboards: `docs/briefs/PC1.md`, 5915 to 5929), after `da-pv5-next` is on `main`.
10. **CL9** (F315), the last leftovers of the old built-in pages (`docs/briefs/CL9.md`, 5745 to 5754), while no other step holds `templates/ingest.js`.
11. What the tracker calls Next in line, slides with F185, F186, F196 first (F117 to F121, F185 to F195 with P1, P25, P33, P34, P45, P56, P59, P66, P81; P96 and B72 with `da-vs1-next`); B33, P15, P76 and P89 say Being built with nobody on them: pressed first, what is missing gets its number; P101 after a lawyer's look. Then FN3 (`docs/briefs/FN2.md`), FN2, PV4, PV3, TE4b, TE4c, TE5, DA4d; FL2 (D35, D36, D38, D39, D41); CP3; the ten steps' rest (`docs/briefs/dive/steps.md`).
12. DA6 to DA10 (`docs/plan-data.md`, `docs/briefs/DA.md`): the questions waiting in the history file are asked before a brief is final. Then the last round (`done.md`, point 7), and section 17's complete list (`docs/history/section-17-merged.md`).

**Asked before anything of them is built** (the owner: "Ask me before building P3, P24, P26 and B3: I have not chosen them yet"): ready designs, several masters, colour sets, ready dashboards.

## The first message for the next coordinator

> Take over as the coordinator of Madav Studio (repository `DTCKit/DTCKit`): the data build and what is left of slides, home and templates, one plan. All that counts is in the
> repository. Read `AGENTS.md` (your role: coordinator), `CLAUDE.md`, `docs/handoff-data.md` whole (the one order is there), `docs/handoff.md`, `docs/briefs/dive/done.md`,
> `docs/briefs/dive/steps.md`, `tests/points.json` and `docs/briefs/data-coordinator-scripts.md`. I look at https://dtckit.pages.dev; it follows `main` by itself. Check what is
> really running, bring my tracker's page up to date (`docs/briefs/dive/track.py`), then tell me in a few lines where things stand, the score among them, and what you go on with.
