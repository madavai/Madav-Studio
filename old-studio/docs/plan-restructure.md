# Restructuring plan: Madav's conventions now, and a study of becoming a Madav product

> Step CL1 (19 December 2026, the owner's cleanup) deleted the briefs, build documents, mocks, screenshots and published copies of finished steps that this document may name under `docs/briefs/` and `docs/history/`, and October's snapshot; each stays in git history: `git show d5fbc6c1:<path>`.

Written 13 December 2026 from the owner's observation 103 and answers: "A now, study B first", "Plan now, do at a clean point",
"Move out, made-up sample in", "Names, and its pages as a sample pack", the editor builds "Keep building all rounds", section 20
"Pause it until the direction is clear", where the repository lives "Decide after the study".

**Nothing here is built until the owner says "start building".** Part 1 is the plan of job A. Part 2 is the study of job B, for
the owner to decide from. What was read: `madavai/madavai` at 834fe48 (its instruction file, `.claude/rules/`, decisions 0105 to
0113) and `madavai/madav-product-kit` (main at 8afdb51 and its working branch), read only.

## Part 1. Job A: this repository in Madav's conventions (no change of what the app does)

### Rules of the job

- **Nothing the app does changes.** After every step the built page is compared with the one before: byte for byte where the step
  moves text or files, and by the tests and the walk where names change.
- **Nothing is lost.** Every sentence of today's instruction file lands in one named place; a check counts them.
- **One step a session, at a clean point.** The editor rounds keep building (the owner's choice), and their workers write the
  instruction file after every step. So each step here is done between two steps of the round that is running, with the editor
  coordinator holding its next worker until the step is merged (minutes to an hour, not a pause of the round).
- **Nothing outside the repository is renamed by a session.** Each outside name is a short list of what the owner does in that
  service, in order, with what stops working in between.
- No secret is asked for or written. No product name of another company enters the code or the documents.

### The two yardsticks (the owner, observation 104: "Super Aligned to Anthropic Repo structure best practice recommendation and Madav.ai's application guidelines")

**Anthropic's documentation of Claude Code, read 13 December 2026** (memory, skills, sub-agents, settings, best practices, large codebases):
- The root instruction file: aimed at **under 200 lines**; a warning from 40,000 characters. It holds commands, conventions, the
  layout and the rules that always hold; **not** what a session can find by reading the code.
- `.claude/rules/*.md`: the only front matter read is `paths:` (a list of globs, relative to the repository's root). A rule with
  paths loads only when a matching file is read or changed; one without loads at every start, so only rules that hold everywhere
  go without paths. Folders inside `rules/` are read too.
- An `@file` import does not save context; so long detail is **named** by a rule file, never imported.
- A procedure is a skill (`.claude/skills/<name>/SKILL.md`, with a description; under 500 lines; its longer material in files
  beside it), loaded only when used.
- A large codebase may carry an instruction file in a folder, loaded when work happens there.
- What must always hold is enforced by a test, a hook or a deny rule, not by a sentence. `.claude/settings.json` is committed;
  `settings.local.json` and `CLAUDE.local.md` are not.
**Madav's own** (its repository and its product decisions): a short root file (commands, layout, rules); rules by area with
paths; procedures as skills; one decision a page in `docs/adr/`; `docs/product.md` says what the product is; a capability's own
rule file beside its code; tests that hold the shape; a product's instruction file under 120 lines.

**What follows for the steps**: the root file at most 150 lines. A rule file holds its area's binding rules and stays short
(aimed under 200 lines); **the long description of how each thing was built moves, word for word, to `docs/reference/<area>.md`**,
named by the rule file and opened when needed. A shape test holds the lengths, the paths and that nothing was lost. Areas are cut
fine enough that no rule file needs to be long.

**The name**: the owner will rename the repository **MadavStudio** at a time of the owner's choosing (RS8). Nothing new is named
after the old name; RS4 takes it out of the code.

### Steps

**Done by step NV1 (20 December 2026, decision 4910), in place of RS5's second half and RS6**: the first company's real data left main
(git history and `madavai/DTC-kit` keep it); the app's own settings list no page, so the app is Madav Studio with no Organization
section and no company's data; the fictional company Brenvo is every browser's example; the made-up company of `tools/make-sample.py`
(`data/`) is the checks' test company, built as `.test/` with every page. The first company's pages stay in the code, switched on by a
company's settings (`pages`), never packed apart (RS6's `packs/` was not needed).

| Step | What changes | What the owner will notice | When | Model |
|---|---|---|---|---|
| RS1 | **The instruction file in parts.** A root file of at most 150 lines: what the product is, the commands, the map of folders, the owner's working rules, the few rules that hold everywhere (values never code, one central component per thing, no brand names, the house theme). Every other rule moves, word for word, to `.claude/rules/<area>.md`, each naming the paths it applies to, as Madav's do: canvas and editing screen, presenting and the show, presentation files, design themes and colours, the KPI engine, dashboards' files and the viewer, uploads and readers, workspace and home, templates, the assistant, company settings and sample content, the build, languages, the checks. A test holds that every area file names paths that exist and that the root stays short. The coordinators' briefs and the build workflow are changed to write a step's rules into its area's file. | Sessions start faster and cost less (532 KB read every time today; about 10 KB after, an area's rules only when working there). Nothing on screen. | First. Between two steps of section 15. | Opus |
| RS2 | **Procedures and decisions.** The procedures that today are paragraphs become skills beside the three that exist: capture an observation, check one step, merge and report, publish. From here on a decision is one page in `docs/adr/` (number, date, the owner's words, what was decided, what follows); the 1,040 decisions already in the plan stay where they are, with an index page that says where each range is. | Nothing on screen. Decisions are found by number. | After RS1, any clean point. | Opus |
| RS3 | **History apart from the product.** `docs/` keeps what describes the product as it is (contracts, guides, the restructured rules' references). Observations, plans, handoffs, handovers, the round summary and the mocks move to `docs/history/`, unchanged, with every path that names them updated in the same change. | Nothing on screen. | With RS2. | Opus |
| RS4 | **The old names out of the code.** A list first (about 62 files hold the old short name, 29 the first company's): identifiers, file names, comments, test files, the made-for-the-owner files in `assets/template/`. Each is renamed to a neutral name or moved to the sample pack (RS7). The reader of what an older browser kept under the old names stays (it is the one place that must know them) and is the only entry of an allow-list; a test fails on any other occurrence, as the brand-names test does. | Nothing on screen. What a browser kept before is still read. | After RS1. Touches many files once: between two sections, not between two steps. | Opus |
| RS5 | **The first company's real data out.** `data/`, `inbox/`, `sources/`, the photographs, the stand-alone chargeback page and the monthly snapshots (about 50 MB) move to the new private repository `madavai/DTC-kit` (the owner's choice, 13 December 2026; its session attaches it with add_repo). In their place a **made-up company written by a script** (`tools/make-sample.py`: the same script always writes the same files; invented names, no real person), which the tests, the walk and a fresh clone use. The refresh job reads the private repository as it does today. | The app the owner opens is unchanged: it is still built with the real data, from the private repository. A fresh copy of the code shows the made-up company. | After RS4. | Opus |
| RS6 | **The first company's pages as a sample pack.** One folder (`packs/<name>/`): its settings file, its Organization pages' views and texts, its words of the trade, its Ops blocks, its template file and logo. The build takes a pack by name; with none, the portal is Madav Studio with no Organization section. The core holds no page that exists only for the first company. | Built with the pack: as today. Built without: no Organization section, everything else the same. | After RS5. The largest step; may be two sessions. | Fable |
| RS7 | **The very large script files in parts.** `shell.js` (1.1 MB), `editor.js`, `widgets.js`, `canvas.js`, `present.js` become folders of files by area, put together by the build in a fixed order, so **the built page is byte for byte the same** before and after: that is the step's check. | Nothing on screen. Later steps touch smaller files and meet each other less. | Last, after section 19, or between two sections when no worker is running. | Opus |
| RS8 | **The outside names** (only what the owner decides after the study): the repository's name and organization, the web address and its sign-in, the data repository's link, the names of secrets and of the store's binding, the published artifact. For each: the owner's clicks in order, what the session changes in the repository in the same hour, and the check that the app is served again. | A new address, once. | After the study's decision. | Opus |

**The look, held to the Madav House theme (observation 106)**: the yardstick is `docs/reference/house-principles.md`.

| Step | What changes | What the owner will notice | When | Model |
|---|---|---|---|---|
| HT1 | An audit, changing nothing: every screen measured against the yardstick in both faces and at phone width; `docs/history/house-audit.md` lists each finding (screen, rule, how many places, the one place a fix lives) and proposes the realigning steps | A list, with pictures | At once | Opus |
| HT2 on | The realigning, a step an area, each fix in its one place; before and after pictures; the owner's ruling first where the owner's own earlier words differ from Madav's book | The app looks more of one piece; nothing works differently | At the boundaries between sections | per the audit |

Not in job A: TypeScript, React or the House's pieces. Those belong to job B.

### What the owner should know before saying "start building"

- **Git's history still holds the real data after RS5.** Taking it out of the history means rewriting it, which breaks every open
  branch and session. Advised: leave the history as it is while the repository stays private; if it ever becomes public or moves
  to another organization, start it there from a clean copy without history.
- **RS1 is the one that pays at once** (every session and every worker reads the instruction file) and carries the least risk.
- **RS4 to RS6 meet the editor rounds' files.** They are safe between two sections; inside a section they cost merges.
- The app's name on screen is already Madav Studio and its look already Madav's house theme (synced 19 November 2026).

## The gap after section 15 (opened 13 December 2026, 14:30 UTC; the owner: "All in this gap")

Section 15 is complete (S17, DTCKit/DTCKit#211). Section 16's coordinator starts no worker until the old coordinator says the gap
is closed. Steps run in two lanes, one session a step; the old coordinator checks each pull request (a fresh build, the unit
tests, the step's own counts) and merges it before the next step of that lane starts. Every step merges main just before opening
its pull request.

| Lane | Order | Why this order |
|---|---|---|
| Documents and data | RS3, RS4, RS5, RS6 | RS3 touches documents only; RS4 renames across code, so it goes before the data and the pack move files it would rename |
| Look | HT2, HT3, HT4, HT5, HT6, HT7, HT8, HT9 | Values first, then what reads them; the steps that touch shared components last |
| Alone, at the end | RS7 | It splits the five large scripts every other step edits, so it runs when both lanes are merged |

**Decided by the old coordinator under observation 105** (recorded here so no session decides them again):
- **RS3 moves finished history only**; the documents sessions still write keep their paths (`docs/briefs/` (live briefs, plan section 18), `docs/observations.md`,
  `docs/plan-editor.md`, `docs/plan-data.md`, `docs/plan-restructure.md`, `docs/handoff.md`, `docs/handoff-data.md`), because
  sessions of another account read them on main. To `docs/history/`: `mocks/`, `mock/`, `build-editor/`, `artifacts/`,
  `observations-files/`, `studio-plan.md`, `round-summary.md`, `handover-section-15.md`, `gap-bring-your-figures.md`,
  `house-audit.md` with `house-audit/`, where nothing reads them as living rules (the step checks every path that names one). A
  `docs/README.md` maps what is where.
- **RS4 leaves the sample content alone** (the first company's data files and the owner's texts on its pages): RS5 and RS6 move
  those. It also leaves the repository's own address (`DTCKit/DTCKit` in workflows and links) for RS8, and keeps the one reader of
  what older browsers kept under the old names.
- **RS5 starts with a design, changes nothing live** until the owner has done the steps it lists: the built page embeds the data,
  so moving the data out also means where the real app is built and served from. The step proposes the smallest safe way (for
  example, the real app built from `madavai/DTC-kit` by the refresh job, this repository's `site/` built from the made-up company),
  writes the owner's steps (a secret entered in GitHub, any change in the hosting service), and builds only what works before them
  without breaking the live app.
- **HT steps** follow `docs/house-audit.md` section 5 and the exceptions table in `docs/reference/house-principles.md`; each
  updates the walkthrough's own expectations where its values change (a touch control 44, not 36) and shows before and after
  pictures of the same screens.

## Part 2. Job B: Madav Studio as a product inside Madav (a study; nothing decided)

### What a product is, in Madav's own decisions

A card, **one page in a closed frame** and one plugin, built in its own repository from the Product Kit. The page is composed only
of the pieces the House lends, has no origin, can fetch nothing, and speaks only through the door: `hello`, `run.start`,
`run.stop`, `ask`, `store.get/put/list/delete`, `open`. Madav runs on the person's computer; a product's data is kept there.
The kit is still being built and the Store is the team's alone for now.

### Where Madav Studio stands against each rule (measured)

| Madav's rule today | Madav Studio today | Gap |
|---|---|---|
| The page is at most 8,000,000 bytes | The built page is 8,586,195 bytes (data and photographs inside) | Over, before anything else. Without the first company's data it would fit, narrowly. |
| Only the House's lent pieces; no tag, style or drawing of its own | Everything is drawn by its own code: the slide canvas, 32 chart forms, the editing screen, its own stylesheets | The whole screen layer. The House lends no canvas, no chart, no icon glyphs. |
| Screens in TypeScript on the House's React | Plain scripts, about 3.2 MB in five files | A rewrite of the screens. |
| No storage of the browser's | Everything a user keeps is in the browser (settings, slides, themes, uploaded files) | All keeping moves to the door's store. |
| The store keeps texts: 200,000 characters a value, 1,000 keys | A picture inside a slide is up to 700,000 letters; an uploaded data file is tens of megabytes; a theme's presentation file up to 40 MB | Large things do not fit. Needs a request to Madav, or cutting into parts (1,000 keys × 200,000 is the ceiling). |
| Nothing from the internet; no server of its own in the page | The shared store, the assistant at the web address, snapshots, the sign-in and roles | These go: the assistant becomes the door's `ask` and `run.start` (a better fit than today's); sharing between people has no twin, since Madav is one person's computer. |
| The frame allows scripts only | Download of files, full screen for presenting, the presenter window, print to PDF, the clipboard, install as an app | To be tried in the kit's stand-in before relied on: several of these are refused in such a frame as browsers stand. Presenting and downloading are the heart of the product. |
| A product's menus and dialogs are cut at the frame's edge | Windows over the whole page (Colours, icons, templates) | Works inside the frame only. |
| One run at a time, started by the person | No runs; pages are generated by scripts, no model in the loop | Fits: Studio needs no run to work. |

**What carries over, and it is the valuable part**: everything kept is values and descriptions, never code. The canvas contract,
the cleaners, the rules on plain values (snap, join, merge, steps, triggers, a table's look, the readers of files, the writer of
presentation files) name no screen and are held by fixtures; they can be moved to TypeScript rule by rule with the same fixtures
as the proof. The assistant's contract (a description is proposed, shown, drawn on the person's word) is already the shape of a
product's plugin.

### Four ways to go

| Way | What it is | What it costs | What it risks |
|---|---|---|---|
| **1. A link from Madav** | Studio stays its own web app; Madav opens it with the door's `open` (an https link). A small product in the Store: its card, a page of House pieces (what Studio is, Open), and a plugin that writes Studio's descriptions. | Small: a few steps, mostly in the kit. Nothing in Studio is rebuilt. | It is beside Madav, not inside it: its own sign-in, its own keeping. |
| **2. A bridge product** (advised to study first) | As 1, and the plugin does real work: a run in Madav makes a presentation or a dashboard as a description (the assistant's contract), kept by the door; Studio at its address draws it. The House page lists what was made. | Medium: the plugin and the hand-over of a description to Studio. Studio's own rounds go on unchanged. | The hand-over between a closed frame and a web address must be designed with Madav (a link that carries a description, or a file). |
| **3. Ask Madav to widen the door** | Requests in the kit's `docs/requests/`: a drawing surface a product may own inside its frame, large data (files by key), download, full screen, a file chosen from the computer. Then Studio's page enters the frame much as it is, its keeping moved to the door. | Medium in Studio (keeping, the frame's limits), plus work in Madav itself that only Madav's sessions decide and build. | Each request loosens a rule Madav made on purpose (the closed box). Some may be refused. The page's size rule alone needs the data taken out. |
| **4. Rebuild on the House** | Studio's screens written again in TypeScript from the House's pieces, its rules ported with their fixtures. | Very large: of the order of the editor's whole build again (sections 14 to 19 are about 120 steps), and it cannot finish until Madav lends a canvas and charts, so way 3's first request is needed anyway. | The product stops moving forward for the length of the rebuild. |

### What is not known until it is tried

- Which of download, full screen, a file picker and print work inside the kit's frame as it is served today (an hour's trial in
  the kit's stand-in Madav, once its working branch is merged).
- Whether Madav would lend a drawing surface at all, and in what form. That is a decision in Madav's repository.
- How a product is used by several people. Madav keeps a product's data on one computer; Studio's roles, shared settings and
  the phone app assume a web address many people open.

### Advice

1. Do job A now. It is needed whichever way is chosen, and ways 2 to 4 all start from a repository in Madav's conventions.
2. Do not start way 4. Its cost is known and its outcome depends on a request that has not been made.
3. Make the two cheapest things that remove the unknowns: the trial of the frame (what it lets a page do), and one written
   request to Madav for a drawing surface and large data, so Madav's side answers before anything is rebuilt.
4. Way 2 is the likely first real step inside Madav: it uses what Studio already has (descriptions, never code) and what Madav
   is best at (runs), and it rebuilds nothing.
5. The phone app (section 20, paused): Madav already has a phone app. Decide it together with the way chosen: under ways 1 and 2
   Studio keeps its web address and the paused plan still makes sense; under 3 and 4 Studio on a phone comes through Madav's.
6. Where the repository lives follows the way: under 2 to 4 a product's repository sits beside the kit in Madav's organization.

## Part 3. For every other session: how the restructuring changes a build, and what has moved

Sessions that cannot be messaged (the data build runs from another account) read this part on main before each step. It is kept up
to date after every restructuring step.

**How the restructuring changes a build (for every coordinator and worker of sections 15, 16, 17, 19 and 20, and of the data plan;
the owner, 13 December 2026: "Have to be briefed if there is any impact on them and on how to change their build")**:
1. **Read**: the root `CLAUDE.md` (146 lines) and the rule files of the areas a step touches, `.claude/rules/<area>.md`; the full
   wording of a rule is `docs/reference/<area>.md`. The root's table says which area owns which files.
2. **Write**: a step writes its new rules into its area's two files (the short rule and the reference), **never into the root**.
   `tests/test_rules.py` fails when the root passes 150 lines or a rule file 200.
3. **Before a step's first commit**: merge main, so the step starts from the instruction files as they stand.
4. **At the boundary between two sections** the coordinator messages the old coordinator (`session_01R7sWUMBKPHWtSo2NBmR54s`) and
   waits for its answer before the next section's first worker starts: the steps that move files other sessions write to (RS3
   history documents to `docs/history/`, RS4 old names out, RS5 and RS6 the first company's data out and its pages as a sample
   pack, RS7 the large scripts in parts) run only there, and the answer says what moved and how briefs must name it afterwards.
5. **Until told otherwise** every path stays as it is: `docs/observations.md`, `docs/plan-editor.md`, `docs/plan-data.md`, the
   handoffs, the mocks, `templates/*.js`, `data/`.
6. **From RS2's merge**: a procedure is a skill in `.claude/skills/`, and a new decision may be written as a page in `docs/adr/`;
   the numbered decisions of the plans go on as they are.
7. Name nothing new after the repository's old name (it will be MadavStudio).

**What has moved so far**

| Step | Merged | What moved | What a brief must say now |
|---|---|---|---|
| RS1 | 13 December 2026, DTCKit/DTCKit#194 | The rules of `CLAUDE.md` to `.claude/rules/<area>.md` and `docs/reference/<area>.md` | Points 1 to 3 above |
| RS2 | 13 December 2026, DTCKit/DTCKit#196 | Nothing moved. New: seven skills in `.claude/skills/`, decision pages in `docs/adr/` (the restructuring's are 1200 to 1219) | A procedure is run by its skill (check-step, merge-and-report, full-walk, capture-observation); point 6 above |
| RS3 | 13 December 2026, pull request of step RS3 | Finished history to `docs/history/`, unchanged: `mocks/`, `mock/`, `build-editor/`, `artifacts/`, `observations-files/`, `studio-plan.md`, `round-summary.md`, `handover-section-15.md`, `gap-bring-your-figures.md`, `house-audit.md` and `house-audit/`; every reference updated. New: `docs/README.md`, the map of `docs/`. Kept in place: the observations, the plans, the handoffs, `briefs/` (live: coordinators write a brief a step there), `reference/`, `adr/`, `product.md`, the contracts and guides | Name a moved file by its new path, `docs/history/<name>` (a brief stays `docs/briefs/<step>.md`; a mock: `docs/history/mocks/...`; the editor's maps: `docs/history/build-editor/`); a branch that still changes one of them merges main first (git follows the rename) |
| RS4 | 13 December 2026, pull request of step RS4 | No file moved. Renamed to neutral names: the test fixtures' Work IDs (`WID_...`), the walk's test hosts (`store.test`), its test inputs and check names, `PORTAL_THEME` (was the theme's variable of the template check), `nFirst` in `views/capabilities.js`, the temporary folder of `check-parts.mjs`, the package's name (`madav-studio`), the data and access jobs' commit author; owner quotes in the product's documents and comments write the old names in brackets. On screen: the root page's title and link say Madav Studio; a page downloaded as HTML is named after the company's short name (`PORTAL.stem()`), as the other downloads are. New: `tests/test_oldnames.py` and its allow-list `tests/oldnames_allowed.json` (records; the first company's sample content and its pages' data keys, for RS5 and RS6; the outside names, for RS8; the old-name reader); the other guard tests read the words from it | Name nothing after the old short name or the first company: a fixture takes neutral values, a downloaded file `PORTAL.stem()`; a new occurrence fails `tests/test_oldnames.py`; an entry of the allow-list needs one of its four reasons |
| RS7 | 13 December 2026, pull request of step RS7 | The five largest scripts became folders of parts by area, cut at their own comment headings, code moved only: `templates/shell.js` is `templates/shell/` (head, bar, views, settings, documents, themes, slides, decks, archive, languages, templates, shared), `templates/editor.js` is `templates/editor/` (head, screen, insert, drawing, gestures, typing, tables, tabletools, steps, ends, panel, files), `templates/canvas.js` is `templates/canvas/` (model, tables, tabletools, objects, slides, files, renderer, guides, forms, apart), `templates/views/lib/widgets.js` is `templates/views/lib/widgets/` (model, lines, forms, kpi, studio, heads, reading, window, options), `templates/present.js` is `templates/present/` (deck, mode, pages, show, shapes, export). Each folder's `parts.txt` lists its parts in order; one rule, `engine/parts.py` `read`, joins them as they are, and every reader goes through it: the build, the tests, the Node checks (`python3 -m engine.parts <name>`). The built page is byte for byte the same (sha256). `tests/test_parts.py` holds the lists and the join | Name the code by its part, `templates/shell/settings.js`, or by its folder, `templates/shell/` (a script is still named in the page and in `shell.html` as `shell.js`); change a part in place; a new part is a file of the folder and a line of its `parts.txt` at its place in the order; to read a script whole, `python3 -m engine.parts shell.js`; a branch that changed one of the five files merges main and moves its change into the part that now holds those lines (git does not follow a file cut in parts) |

**RS5 and RS6 after the owner's word (13 December 2026)**: waiting for the owner's own fictional data. When it comes: it replaces
data/, inbox/ and sources/ here, the photographs and the first company's pages leave (a copy of everything real is in
`madavai/DTC-kit` at c573ff8), the refresh job stops reading real files, and the checks tied to the real data are brought to the
new data. Way 1 of docs/data-home.md (a build from the data repository) is not needed for this.

**The fictional data (13 December 2026)**: the owner works on it in the session "Fictional data with the owner (for RS5 and RS6)"
(`session_01R7sWUKTLV8C1yMD8KhmXwF`, branch `claude/fictional-data`, folder `sample/fictional/`). The owner's word: "that session
will coordinate with you once the data is ready, so that you can take it forward on uploading it to application". When the owner
approves the data, that session messages the coordinator of the restructuring (today `session_01R7sWUMBKPHWtSo2NBmR54s`; if it
has ended, the one `docs/handoff.md` names), who then runs RS5's second half and RS6: the fictional files take the place of
data/, inbox/ and sources/, the photographs and the first company's pages leave (a copy stays in `madavai/DTC-kit`), the nightly
refresh stops reading real files, the checks tied to the real data follow the new data, a full walk, the shared link republished.

**RS8 as the owner decided it (observation 107, 13 December 2026)**: the repository moves into the `madavai` organization and is
named `madavai/madav-studio`; the web address stays dtckit.pages.dev for now (its hosting project is reconnected to the moved
repository, nothing else of it changes). Done at a quiet point between two sections, with the owner's clicks in order: the move and
the rename in GitHub, the hosting project's link to the repository, the data repository's job that calls this one, and every name
in the code that says the old address (the allow-list of `tests/test_oldnames.py`, reason "address").

**The owner's choice on Part 2 (observation 108, 13 December 2026)**: the phased path to a true Madav product: "Not yet"; the
separate phone app stopped; new features built rules first. Part 2 stays the reference when the owner takes it up again.

**The gap closed (14 December 2026, about 00:10 UTC)**: every step merged (#212 to #225); the full walk passed on the page (1,657
checks) and the empty start (24); the shared link republished. Section 16 released. RS5's second half and RS6 wait for the owner's
fictional data (skill `swap-in-data`); RS8 waits for a quiet point (observation 107).

