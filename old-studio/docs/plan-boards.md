# Boards and the ecosystem built on them: a draft plan

Drafted 20 December 2026 from observation 462 (`docs/observations.md`), a brainstorm with the owner. **A draft for the owner to
correct. Nothing is built, and nothing starts before the owner says "start building".** The mock of every screen is
`docs/briefs/mocks/boards-journey.html`, https://claude.ai/artifact/XMnBrERPfjKJGthEBdihMU (twenty-four moments, light and dark, a phone).

## 0. The objectives every step is measured against (the owner, 21 December 2026)

1. **Nothing standalone, no work done twice.** "Every functionality or capability that we build should be able to interconnect ...
   The data information should flow seamlessly, with no duplication of work in any capability." Held by a rule and a check (chosen
   "A rule and a check"), written by the first step that builds.
2. **An end-to-end ecosystem that a customer can move to, starting small.** In the long run a small team should be able to leave its
   service management suite, its team wiki and its work tracker for Madav Studio. "We may start small today, but that's the long-term
   goal, so always think from that perspective."

3. **A customer can move in from the tools it uses today, and Madav Studio fits beside them meanwhile.** "They should be able to
   download their data from these tools ... and reuse it seamlessly, or upload it into Madav Studio and use it."
4. **High value at a very small cost, built to industry standards in the long run.** "We may not build massively at that scale, but I
   want to make sure what we build is heading that way."

And: **customers must see value, and Madav.ai's agent powers are there when needed, wherever needed.** The app stays whole where no
agent is connected.

## 1. What the owner chose (observation 462)

| Asked | Chosen | What follows |
|---|---|---|
| How project management and finance are built | "Building blocks first" | five building blocks built once (section 3); each capability is a template on them, never an engine of its own |
| On the roadmap | "Projects and portfolio, People and capacity, Budget and forecast", "Requests and approvals" | section 4; goals and scorecard, the review loop, risk and compliance, customers and pipeline are not built and not shut out |
| Where shared records live | "Alone, and shared when connected" (21 December; replaces "One browser first, share later") | a board works in one browser with no setup; with the company's store connected the same records are shared; every change is kept as who, what and when, and two people's changes are merged by one rule |
| What joins the roadmap | "Knowledge pages, Service desk, Register of what you run, Moving in" (21 December) | section 4, rows 5 to 8 |
| How far an agent of Madav.ai may go | "Acts within limits from the start" (21 December) | an agent can own a task or answer a ticket first, through the same acts a person has, inside limits, every act in the history and undoable; so permissions, limits and history stand before the first board |
| How "nothing standalone" is held | "A rule and a check" (21 December) | section 0 |
| History and stages in the data layer | "Yes, before hand-kept tables" | placed before step DA7 of the data build; replaces the choice of 13 December 2026 |
| Where a record is worked on | "A fourth surface" | beside Dashboards, Presentations and the Data Factory; "a dashboard only reads" and "the Data Factory is for source files only" stay |
| Its name | "Boards" | one thing in it is a board; the id in code is open (section 6) |
| Its views in the first build | "List with a record's form, Board, Timeline, Calendar" | all four |
| The order | "Projects first" | projects and portfolio, people and capacity, budget and forecast, requests and approvals |
| The wish list for projects | "Status deck writes itself, Portfolio roll-up and health, Dependencies and critical path" | registers of risks, issues and decisions were not chosen |
| Who it serves first | "Bit of all" | the session keeps management offices in mind for the first templates' words and the sample company; not confirmed |

## 2. The picture: four surfaces, one chain

| Surface | Its one job | What changes |
|---|---|---|
| Data Factory | prepare: files, steps, checks, rules | gains history and stages for a record, before hand-kept tables |
| Boards (new) | work: the only place a record is changed | list with a form, board, timeline, calendar; forms, stages, "when, then" that acts |
| Dashboards | read | a dashboard made from a board; a tile's "Open in Data Factory" is "Open in Boards" for a board |
| Presentations | tell | a status deck made from a board, its figures and sentences living |

A board is a data source whose records have a life, so dashboards and slides read it as they read any file.

## 3. The building blocks, and what each grows (never a second of anything)

| Block | What it is | Grows what exists |
|---|---|---|
| Records with a life | a stage, an owner, dates, a parent, and every change kept as who, what and when | the hand-kept table (DA7), things, IDs and parents (DA9), `PORTAL.history.make()`, what the app notices (DA10) |
| Views of one data source | list with a record's form, board, timeline, calendar | the one grid (`PORTAL.grid`), the side pane and the panel's cards, the core row `board` ("A board to decide at"), the phone's sheet |
| "When, then" that acts | a rule moves a stage, asks for approval, reminds | business rules (`PORTAL.datarules.judge`, DA6), the register's sentence and `PORTAL.phrase`; the half of observation 59 kept back ("approvals and actions wait for project management") |
| Plans and versions | budget, forecast, what if; plan beside actual; a version locked | named measures, `budgetMeet`, the budget reader, the Forecast form of a chart, controllers wired by a formula |
| People and agents | owners, approvers, who changed what; alone in a browser, shared once the store is connected; an agent of Madav.ai is one more "who", acting through a person's own acts inside limits | the sign-in, roles and the shared store (`functions/api/store.js`), the people roster reader, the assistant's one seam (`templates/assistant.json`, `docs/assistant-interface.md`) |
| Pages of words | a written page whose figures, charts and records are live, never pasted | living figures, the living sentence, a tile that lives anywhere, the canvas's text |

Rules that hold from the start: every block is registered in the core engine's one table and gets its Admin Control row (a fourth
column, Boards, added as the Data Factory's was in DA0); rules first, pure, with their check, before any screen; the data layer names
no trade, so "project", "budget" and "request" are words of a template, never of the code; no model in the loop.

## 4. The capabilities, in the owner's order

| Order | Capability | What the owner sees (the mock's moment) | Needs |
|---|---|---|---|
| 1 | Projects and portfolio | tasks as a list, a board, a timeline with what depends on what and the chain that decides the end date, a calendar (3 to 6); a portfolio dashboard that adds tasks up to projects and programmes with health (7); a status deck that writes itself (8) | records with a life, the four views, scheduling rules, rules for health |
| 2 | People and capacity | each person's planned hours against the hours they have, by person, skill and project; what is short (9) | tasks with owners, effort and dates; the roster |
| 3 | Budget and forecast | versions of a plan beside the actual figures, the difference per line with its reason, what if (10) | plans and versions |
| 4 | Requests and approvals | a form to ask, the steps to approve, the rule that decides who is asked (11) | "when, then" that acts, and sharing |
| 5 | Service desk | tickets in queues, a clock on the promised time, a catalogue of what can be asked for, incidents and changes; an agent answers first from answers that closed tickets like it (13); a public form, a private link and email in and out (19) | requests grown; notices; a way in for people who are not users |
| 6 | Knowledge pages | a team's how-tos, decisions, notes and specs, with live figures, tasks and charts in them (14); set aside by the owner on 21 December | pages of words; one search over everything |
| 7 | Register of what you run | services, systems, assets and contracts with their owners, linked to tickets, projects and costs (15) | records with a life, relations |
| 8 | Moving in | an export from the tools a customer leaves becomes boards, pages and history (16) | the Data Factory's readers and steps |
| 9 | Customers and pipeline (21 December) | accounts, contacts, deals by stage, a forecast, an account review deck that writes itself; the core only (22) | records with a life, the board view, plans and versions |

The order of rows 5 to 8 among themselves and against rows 1 to 4 is not chosen yet. The mock also draws an agent of Madav.ai at work within its limits (17) and one record on every surface with one search over everything (18).

## 4a. Moving in, cost and standards (the owner's choices of 21 December 2026)

**The four stages a customer goes through**, each of value by itself: read the old tool's data in Madav (today's dashboards from
exports already do this), start new work in Madav, move the history in, leave the old tool.

| Asked | Chosen | What follows |
|---|---|---|
| How data comes across | "Exports, then agent, then live" | the tool's own export through the Data Factory, kept fresh by the watched folder and drive (U12, U13); then Madav.ai's agent bringing it through its own connections and handing over values; a live connection of the app's own (`connectors.json`, `python3 -m engine pull`) only where customers ask |
| While both tools are used | "Read only" | a record is worked on in one place; nothing is written back to the old tool |
| Naming the tools | "By shape, names from one list" | an export is recognised by its columns; its tool's name comes from one list of reader descriptions kept as values; the one named exception to observation 51, nowhere else |
| What comes along | "History and comments, Links between things, People matched to yours" | the old identifier is kept so old links and searches find the record; a link to something not moved is shown as broken; attached files were not chosen |
| Where it runs | "Inside Madav.ai, own account optional" (replaces "On the customer's own account") | a customer signs in to Madav.ai and the Studio works, shared, with nothing to set up; a company that insists runs it on its own account (`python3 -m engine host` grown); no lock-in is kept by full download and that option |
| What Madav.ai gives the Studio | "Sign-in and people, A shared store for data, Agents with connections to other tools, Billing and usage metering" | the Studio builds none of the four; the seam to each is written before the first step, from Madav.ai's own code (not read yet) |
| The path to customers | "Boards first, as planned" (the session recommended "Read first, then replace") | records, views and projects are built first; to give value before a customer has typed anything, each capability comes with its mover and its ready-made dashboards and deck |
| What comes after projects | "Requests and the service desk together" | replaces the order of 20 December; people and capacity, budget, the register, customers and pipeline follow in an order not chosen yet |
| How people are told | "Email, in and out" | a notice by email; a reply or a mail to an address becomes a comment or a ticket |
| The way in for outsiders | "A public form and a private link" | a form anyone can fill in; a link by email to follow one's own request only |
| What a customer pays for | "The app is cheap or free, agent powers are paid" | everyone in a company can see and ask at no price per person; metering is Madav.ai's |
| Knowledge pages | "I will skip the knowledge page for now" | set aside; what a page is stays undecided |
| Ideas taken | "See anything as of any day", "A company in a box" | every view can draw from the history (the mock's moment 20); starter packs by kind of team, already linked and filled with sample content (21) |
| Standards from the first step | all four: security and access, working practices, open formats and connections, accessibility and privacy | each step's brief says what it does for each of the four, and what it leaves open without shutting it out |
| How much of the working practices | "The full practice", meant as "The destination, reached core first" | the data and the blocks are shaped so the full practice of service and project management fits; each capability is built as its core first and grows |

## 4b. What Madav.ai gives today, read from its own code (21 December 2026)

Read at the owner's word ("Read Madav.ai") from the repository `madavai/madavai`, main at c960d89, by reading only; nothing was run.
**It does not match the owner's answer of the same day** that the Studio can rely on Madav.ai for sign-in and people, a shared store,
agents with connections and metering "today or soon": none of the four is there in full, and no decision record of Madav.ai plans a
company, a shared store or billing.

| What the Studio was to rely on | What is there today | What is not |
|---|---|---|
| Sign-in and people | one person's sign-in by three outside sign-in services, by invitation; an allowed page on a Madav.ai address can use it and ask who is signed in (`packages/account`) | no company, organization, membership, group or role anywhere; no company directory sign-in; no permission on a thing; the same email by two sign-in services is two accounts |
| A shared store for data | the account service keeps one file of users; the relay keeps nothing; everything else is on the person's own computer; a product framed in Madav gets a small store there: 1,000 keys, 200,000 characters a value, text by key, no history (`packages/product/src/door.ts`) | no database or server-side store of any kind; nothing shared between two people; no history, no audit log, no two people changing one thing |
| Agents with connections | agents run on the person's own computer through the coding engine, with connectors to outside tools signed in per person, permission questions, a budget a run; a product framed inside Madav can start a capped run or ask one question | no agent runs on a server (nothing runs while the computer is off); an ordinary web page cannot call an agent; a product cannot name which agent; undo covers files only, not an act in an outside tool or a change of a record |
| Billing and metering | a count of runs, tokens and cost on the person's own computer, shown to that person; empty places for a plan in the account | no plan, payment or metering as a service; `/billing/` answers "billing is not set up yet"; people bring their own model sign-in, so Madav is not in the path of that spend |

**How Madav.ai means to hold a product like the Studio** (its decision records 0105, 0106, 0109, 0111, 0113, 0123; it names "a studio,
support, a CRM"): one self-contained page of at most 8,000,000 bytes, framed with scripts only: no network, no storage of the
browser's own, no download; all data through the small store above; one person, one computer. Switched on for nobody yet (a development
flag). Its first version is not frozen until the first product is released, so a change asked for now is cheaper than later. Large data
"waits for Studio's plan".

**What follows for this plan**: the shared store, companies and roles, agents that act on a server and metering are still to be built,
in Madav.ai or by the Studio; the Studio as it is built today (data in the browser's own storage, a shared store at its own web address,
downloads) does not fit Madav.ai's frame for a product as that frame stands. Which side builds what, and whether the frame changes, is
the owner's to decide before any step is cut.

## 5. What it asks of the builds that are running

- **The data build**: history and stages are shaped into the data layer before DA7 (the hand-kept table). The data build's
  coordinator is to be told; its handoff (`docs/handoff-data.md`, "The long view") still says the earlier choice.
- **Nothing else**: no step of the slides round or of the data build is changed by this draft.

## 6. To decide before anything is built (each asked as a selectable prompt, with pros and cons)

1. The surface's id in code: `board` and `work` are taken in `templates/register.json`.
2. Boards and "A board to decide at": the new view grows that capability; how.
3. Where a board's records are kept: proposed as a hand-kept data source, a board being a second face of the same record.
4. Settled: the phone's bar holds six places, icons without text ("Six places: all six places will be icons without text").
5. Settled: health by rules on dates and cost with numbers a company may change, and a project's owner may override with a reason, marked and kept ("Rules, and the owner may override").
6. Settled: "The full set" in the first build of the timeline: all four kinds of link, waits and overlaps, working days and holidays, a calendar per person, a saved first plan.
7. Settled: a budget is a board whose records are the cost lines; a version is a saved state that can be locked ("A board with versions").
8. Settled: hours for everyone on a board; a person's cost and the reason for leave by role, others the totals ("Hours for all, cost and leave by role"). Needs roles on fields.
9. How two people's changes to one record are merged, and what a person sees when they differ.
10. Who it is for first: the owner said "bit of all" and twice "all of above"; the session's working assumption is a technology team of 10 to 100.
11. Settled: an agent works inside by itself (read, stage, owner, comment, draft, a new task) and always asks before sending outside, spending or changing a budget, deleting, moving a date that decides an end date, or changing who may see something; a cap a day ("Works inside, asks before anything leaves or is lost").
12. Whether knowledge pages are a fifth surface or a kind of board or presentation (set aside by the owner on 21 December).
13. Settled: a public form and a private link; how junk is kept out and how long a link lasts are open.
14. Settled: projects; requests and the service desk together; people and capacity; the register of what you run; budget and forecast; customers and pipeline; moving in comes with each; knowledge pages set aside.
15. Where the one list of reader descriptions is kept, and how the names check allows its names and no others.
16. Settled for this repository (22 December): "Ignore changes on Madav.ai. It will be taken care of separately." Nothing here waits for Madav.ai; a board's records are kept in this browser behind one seam, to be shared when a store is connected.
17. What "security and access" asks of the first step: permissions per board and record, the audit log, the region data is kept in.
18. Settled: one download of everything in open files with history and links, and a documented, stable way in for other programs and agents ("Open files, and a documented way in").
19. The core of each working practice, and what its fuller form adds later.
20. The steps, once the points above are answered.

## 7. The steps of projects, cut to one worker session each (a draft)

Cut 22 December 2026. The owner: "I want steps to be broken down such that one worker session will finish that. I don't want one step
to be too big that it goes on forever." The measure is the data build's own: a part there took a worker 35 to 60 minutes and gave
something to look at, or a rule with its check. Nothing is built until the owner confirms the start. Steps are named BD (the ids `board`
and `work` are taken). Each part: rules first, its core rows, its Help entries, French and Spanish words, its walkthrough block.

| Part | What the owner can look at | Touches |
|---|---|---|
| BD0a | Settings > Admin Control: a fourth column, Boards | the core engine's fourth surface, the three cleaners of the switches, `register.json` |
| BD0b | the home: the kind Boards, empty, with New board | the home's kinds, the New menu |
| BD0c | a phone: six places as icons, each saying its name to a screen reader | the phone's bar |
| BD0d | nothing on screen: the rule and the check "nothing standalone, no work done twice" | the rules that hold everywhere, a check |
| BD1a | nothing on screen: `PORTAL.records` (a change, a record's state on a day, what changed between two days) with its check | a new rules file |
| BD1b | nothing on screen: where a board's records are kept, behind one seam, carried by Back up and the workspace | agreed with the data build's coordinator first |
| BD2a | New board: the cards to start from; a board's tile on the home | the chooser, a board's description as values |
| BD2b | a board's own page: its rows as a list, grouped, through the one grid | a new view |
| BD2c | a record opened as a form in the side pane; a change kept; its history | the side pane, the panel's cards |
| BD2d | New task, stages and owners, the page's filters; a phone | the page's tools, the phone's sheet |
| BD3a | the same records as cards in columns by stage, each column's count and sum | the core row `board` grown |
| BD3b | a card dragged changes its stage; a phone | the same |
| BD4 | the calendar; a record dragged to another day | the board's page |
| BD5a1 | nothing on screen: scheduling rules, one: a task after another, working days and holidays, a move carries what follows | `PORTAL.schedule` |
| BD5a2 | nothing on screen: the other three kinds of link, waits and overlaps | the same |
| BD5a3 | nothing on screen: the chain that decides the end date, a calendar per person, a saved first plan | the same |
| BD5b1 | the timeline, read only: bars, milestones, links, today | the board's page |
| BD5b2 | a bar moved or stretched moves what follows, with Undo; a link drawn | the same |
| BD5b3 | the deciding chain marked; the saved first plan beside today's; a phone's list by date | the same |
| BD6a | Make a dashboard from a board: a board read by the KPI engine as a data source is | the KPI engine's reading |
| BD6b | tasks added up to projects and programmes by the parent column | the same |
| BD6c | health by the rules, the numbers a company may change, the owner's override marked | a rule of values |
| BD7a | Make the status deck: a slide for the portfolio and one a project | the templates, living figures |
| BD7b | its sentences living, "what changed since" by rules | the living sentence, Then and now |
| BD8a | an export recognised by its columns, from the one list of reader descriptions | the Data Factory's readers |
| BD8b | the Move in screen: what becomes what; people matched to the company's own | the bring-in window |
| BD8c | history and comments and links carried over; the old identifier kept | `PORTAL.records` |
| BD8d | the first starter pack, linked and filled with sample content | the sample content |

Twenty-eight parts. A part that proves larger while its brief is written is cut again before its worker starts, as the data build does.
Requests and the service desk, people and capacity, the register, budget and customers follow, cut the same way when BD8 is near.
