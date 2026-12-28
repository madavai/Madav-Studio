# Data contract

One JSON file per section in `data/`. Adapters write these; builders read them. A source may change
(a file today, a connector tomorrow) as long as it produces the same file.

Every file carries a `source` block:

| Field | Meaning |
|---|---|
| `kind` | `file`, `connector` or `manual` |
| `name` | What the source calls itself, e.g. "Chargeback, North America" |
| `range` | Period covered, e.g. "2026-01 to 2026-10" |
| `generated` | When the source was produced |
| `file` | The file in `sources/` it was read from, when it came from a file |

## Exists today

### `chargeback.json` (written by `engine/ingest/chargeback.py`)

Line level: every chargeback line is kept, down to the resource.

| Field | Meaning |
|---|---|
| `months` | Months covered, `YYYY-MM`, in order |
| `dims` | Lookup lists: `coe`, `type` (Internal, External, Other), `place`, `project`, `fn` (function), `cc` (cost centre charged), `vendor`, `person` (resource name), `manager` |
| `personIds` | The ID of each entry in `dims.person`, same order (empty for lump charges with no person) |
| `cols`, `rows` | One row per month x resource x project x cost centre (with CoE, type, place, function, vendor, manager): indexes into `dims`, then `amount`, `hours`. Read columns by name through `cols`; the list may grow |
| `headcount` | Per month: `[internal, external]` people who charged time |
| `peopleTotal` | Different people over the whole range |
| `peopleByPlace` | Latest month: `[place, people]`, largest first |
| `vendors` | External spend: `[vendor, amount]`, largest twelve |
| `costCenters` | `[cost centre, amount]`, all |

Accepted sources: the stand-alone chargeback HTML page, a JSON file of the same shape, or a CSV with
columns `period, chargeback, resource_ref_pid, competence_center, resource_type, employee_type,
location, country, management_scope_3, project_name, charged_cost_center, vendor, total_hours, amount_base`, and `work_type`
when the export carries it. Without it the adapter reads the work type from the project's name (`WORK_RULES` in the adapter:
travel, CHR, run/ticketing/monitoring/support/licence, otherwise project) and sets `workFromNames: true` so the page says so.
Rows also carry `country` (the resource's country) and `fc` (the finance controller, from `finance_controller_pid`; "No finance controller given" when the export has none).

Feeds: the Chargeback, Projects and People views (all three read the same block, `cb-data`) and the
front page (Chargeback, Projects and People doors).

When the source is the stand-alone chargeback HTML page, the adapter also keeps that page as
`site/chargeback-detail.html`. It is not part of the contract: it is the source itself, shown as the line-detail level.

### `leadership.json` (kept by hand, or written by `engine/ingest/leadership.py`)

| Field | Meaning |
|---|---|
| `people` | `id -> {name, photo (file in assets/people/), country}` |
| `head`, `staff` | The SVP and their staff: `{person, role}` |
| `hubLeaders` | `{hub, person}` |
| `cioRelationship` | `{region, person}` |
| `domainLeaders`, `digitalLeaders` | One entry per box, left to right: `{person, span}`. Spans in a row add up to 11 |
| `coes` | The Digital CoEs: `{name, span, leader}` |
| `erpCoes` | Teams inside ERP CoE: `{name, leader}` |
| `platformCoes` | `{names: [...], leader}`: one leader may cover several CoEs |
| `labels`, `title`, `footer`, `pairLabel`, `platformLabel` | Text shown on the chart |
| `updated` | ISO time of the last change |

Feeds: the leadership view, and the Organization door on the front page.

### `overview.json` (kept by hand)

| Field | Meaning |
|---|---|
| `title`, `short` | The name and its abbreviation |
| `tagline` | Pieces of the tagline in order (`text`, `accent`). Kept for the presentation header; the view does not show it |
| `overview` | `label`, `heading`, and `points` (`title`, `text`; `**text**` is shown bold) |
| `highlights` | `label` and `items`: `icon` (globe, people, pin, building), `value`, `unit`, optional `lead`, `note`, `chips`, and `href` + `go` to lead on to another view |

Feeds: the overview view.

### `vision.json` and `impact.json` (kept by hand)

`vision.json`: `title`, `visionLabel`, `vision` (`**text**` is shown in green), `valuesLabel`, `values` (`icon`: spark, loop or grow; `text`).
`impact.json`: `title`, `metrics` (`value`, `unit`, `text`), `footnote`.

Feed: the vision and impact views.

### `capabilities.json` (kept by hand)

`title`, `owners` (the two labels: `dtc`, `other`), and `groups`: `name` and `items` (`name`, optional `note`,
`by`: `dtc` or `other`, optional `href`: the `#view` that holds its details).

Feeds: the capabilities view.

### `footprint.json` (kept by hand) and `worldmap.json` (written by `engine/ingest/worldmap.py`)

`footprint.json`: `title`, `lead`, `mapTitle`, `mapNote`, `hubs` (`id`, `code`, `city`, `country`, `share` in percent,
`lat`, `lon`, `utc` as the hub's standard-time offset from UTC in hours, `primary: true` for the hub whose clock the coverage chart uses),
`workday` (`from`, `to`: the working day assumed in every hub, in local hours) and `blocks` (`title`, `points`).
`worldmap.json`: `width`, `height` and three SVG paths in the projection of `engine/geo.py`: `land`, `grid`, `outline`.
It is made from Natural Earth's public-domain land outlines in `assets/geo/`; rerun the adapter only if the source or grid changes.

Feed: the footprint view.

### `operations.json` (kept by hand)

`title`, `lead`, `centre` (the lines in the middle of the wheel) and `items` (`title`, `icon`: trend, people, clock, service,
bars or shield; `text`, where `**text**` is shown in green). Feed: the operations view.

### `delivery.json` (kept by hand)

`title`, `lead`, `sources` (`title`, `icon`, `tags`, `text`), `core` (`title`, `steps`: `title`, `icon`, optional `note` and `who`,
`points`), `regions` (`title`, `icon`, `note`, `points`) and `stages` (the five names on the rail: the sources, the three steps,
the regions). Icons: building, rocket, pin, gear, design, build, run.

The same file carries the rest of the services delivery story: `story` (the four chapters: `id` is the view's address, `title`,
`text`), `legend` (`title`, `roles`: `key` A, R, C or I, `name`, `text`), `raci` and `internal` (each: `title`, `parties` with
`name` and optional `note`, `rows` with `name` and one cell per party such as `A/R`, `C` or `-`, optional `note`) and `governance`
(`title`, `intro`, `forums`: `name`, `cadence`, `icon`, `reviews`, `outputs`; `note`). Feed: the delivery, raci, internal and governance views.

### `resources.json` (written by `engine/ingest/resources.py` from the people roster)

One row per person, so the support team's KPIs can go from the headcount to one name. `source` (`name`, `file`, `people`), `title`,
`asOf` (the latest date in the file: tenure and "this year" are counted from it), `dims` (`coe`, `expertise`, `type`, `country`,
`manager`, `leader`, `work`: the names, each row pointing at one by number), `cols` and `rows`: `sesa`, `name`, the seven dimensions,
`active` (1 or 0: the status decides), `joined` and `left` (`YYYY-MM-DD` or empty). Feeds the Support team block of the Operational
KPIs page and its front page tile.

### `benchmark.json` and `maturity.json` (kept by hand, editable in the page)

The two benchmarking pages (one script, `views/benchmark.js`). Both: `title`, `lead`, `statement` (`**text**` is shown in green) and
`chart`: `x` (`label`, `bands`: the levels of maturity, left to right), `y` (`label`, `max`, `step`), `note`, optional `legend`
(`kind`, `name`), `bubbles` and optional `path` (two bubble numbers joined by a line). A bubble has `name`, `kind` (best, peer, se or
coe), `x` (the level, 0 to the number of bands), `y` (tenure in years), `size` (its radius as a percentage of the chart's width),
and optionally `sub` (a year under it), `label` (left, right, above or below: the name stands beside the bubble), `share` (a
percentage shown inside it) and `out` (the share stands above a bubble too small to hold it, or to its right with `"right"`) and `top` (the share stands high in a bubble another one covers). The positions and sizes were read off
the owner's slide. `benchmark.json` adds `key` (`id`, `text`: who each peer is), `dtc` (two `blocks` with `title` and
`points`) and `peers` (`title`, `points`). `maturity.json` adds `groups` (`name`, `items`, `note`). Saved edits go to `pages/benchmark`
and `pages/maturity`.

### `peoplestory.json` and `finance.json` (kept by hand, editable in the page)

`peoplestory.json`: `title`, `lead`, `pillars` (`title`, `icon`: star, compass, cap or award; `metrics`). A metric has a `label` and
either a number (`value`, `unit`; with `market` it is drawn against the market average) or a figure as text (`text`, `sub`).
`finance.json`: `title`, `lead`, `statement` (`**text**` is shown in green), `steps` (`stage`, `icon`: calendar, layers, clock,
receipt, shield or people; `title`, `points`) and `takeaways`.
Both pages can be edited in place. A save in the published artifact goes to its database (`pages/peoplestory`, `pages/finance`)
and carries an `updated` time; the page shows the stored copy when it is newer than the built-in one. "Download data" in the page
gives the file to put back in `data/`.

### The slides (`sl-data`: written by the page, `{}` from the build)

Not a data file. **There is no slide template since plan step D2** (`docs/plan-editor.md`): the build reads none
(`engine/build/slides.py` and `draw.py` are deleted) and writes the `sl-data` block as `{}`. The slides wear the house's own Main,
Cover and Closing (`themes/house.json` "slides", which the boot script carries as `PORTAL.theme.slides`; `PORTAL.canvas.frameOf` gives
a page its frame), and the presentation file is the portal's own package (`templates/deckfile.js`, `pkg`). The page alone writes into the
block, before the first page is drawn, what the default design theme gives (`templates/shell.js`): `ends` (a cover or a closing slide
the theme designs: its objects, ground and picture, the transition it comes in with, the files it names and the theme's look, plan
step S7; with `up: 1` for a file of its own changed on the editing screen, step S8) and `up` (a cover or a closing slide that is a
presentation file of the theme's own, as `templates/brand.js` `one` reads it: its first slide as a pattern with `@@TITLE@@` and
`@@BYLINE@@` on a cover, the parts it needs renamed `cv-…` or `cl-…`, its drawing for the screen, its animations, its size and
`dark`/`plain` for a dark ground). A downloaded presentation file carries the block as the page had it.
Feed: presentation mode and the presentation export. The rules are in `docs/company-settings.md`, "The slides".

### `services.json` (kept by hand, editable in the page)

`catalogue`: `title`, `lead`, `offerLabel`, `offer`, `families` (`name`, `icon`: support, develop, monitor or transform; `items`
with `name` and `definition`; an empty definition shows as not given yet). `sla`: `title`, `lead`, `columns` (the three column
names), `scopes` (`name`, `groups`: `name`, `icon`: incident, request or case; `rows` with `priority`, `sla` and `goal` in percent).
`coverage`: `title`, `lead`, `rowLabel`, the legend words `yes` and `na`, and `coes` (`name`, `cells`: one per family of the
catalogue, each with `on` "yes" or "na" and an optional `note`). `pages`: the detail pages in the order of their tabs.
Feed: the catalogue, coverage and sla views. `delivery.json` names them under `more` (`label`, `links`: `id`, `title`), which the four
services delivery chapters show as links.

### `evolution.json` (kept by hand)

| Field | Meaning |
|---|---|
| `title` | The headline of the view |
| `rows` | The labels of the four rows |
| `periods` | In order, each joining the next: `from`, `to` (years), `headcount` (`approx: true` shows "~"), `note`, `priorities`, `certifications` (`body`, `level`, `scope`), `efficiencies` (`label`, `amount`), `tags`, `milestones` (`**text**` is shown bold), `recent: true` for the highlighted periods |

Feeds: the evolution view.

## `sections.json` (kept by hand; names and texts also editable in the page)

The front page's sections, in their order: what used to be typed in `views/home.js`. Another company's front page is a change of
this file, not of the code. Read by `engine/build/sections.py` (block `sx-data`), which leaves out what cannot be used and never
refuses the file.

| Field | Meaning |
|---|---|
| `sections` | In the order the front page shows them (the `hero` first, a section waiting for data last) |
| `sections[].id` | The section's address (`#organization`). The page counts figures for the ids it knows (`organization`, `chargeback`, `operational-kpis`, `projects`, `people`); any other id is a section of the file's own, drawn from its tiles |
| `sections[].name` | Its name: the section's page, the bar's trail, "Open ...", every Organization page's back link |
| `sections[].door` | The heading of its tile on the front page (the name when not given) |
| `sections[].ask` | The question under the heading (none when empty) |
| `sections[].icon` | `organization`, `chargeback`, `pulse`, `projects`, `people` or `grid` (the id's own, else `grid`) |
| `sections[].hero` | `true`: the tile takes the whole first row (the first section when none says so) |
| `sections[].page` | The tile opens this page instead of the section's own page (Chargeback, Projects, People) |
| `sections[].kpis` | Which of its figures the tile shows, in this order: a figure's key, or `{ key, text, label, at }` with words of its own (`{head}` and the like are filled from the figure) and, for a list of figures of one key, which one. Without the list, every figure the section has. The keys are listed below |
| `sections[].tiles` | The tiles inside the section: `name`, `text`, `page` (the page it opens; without one it waits, "Needs data") and `trail` (the page's name in the bar, where it differs from the built-in one) |

The keys of the figures: **organization** `leaders` (`{head}`), `digitalCoes`, `platformCoes`, `regions`, `overview` (every
numeric highlight of `overview.json`), `impact` (each metric of `impact.json`, `at` its place), `engagement`; **chargeback**
`total`, `latest`, `growth`, `internal`, `external`, `average`, `peak`, `costCentres`, `vendors`, `coes`, `coe` (the five
largest), `function` (the five largest); **operational-kpis** `headcount`, `types`, `joined`, `left`, `coes`, `countries`,
`projects`, `chrs`, `run`, `country`; **projects** `count`, `spend`, `largest`, `top3`, `top10`, `project`; **people** `now`,
`internal`, `external`, `externalShare`, `locations`, `year`, `first`, `growth`, `lastMonth`, `largestSite`, `place`. An unknown
key is left out.

A section's name, its tile's heading and its question are changed in the page with the pencil, on the section's own page, with
its tiles' names and texts (kept by the shell with the other names, `pages/labels`). The file stays the default.

## `americas.json` (kept by hand, editable in the page)

`title` and `lead` of the Organization page "Americas operations KPIs". Its figures are not in this file: the page counts them from
`resources.json`, `projectplan.json`, `chr.json`, `incidents.json` and `chargeback.json`, as the Summary of Ops KPIs does. Saved edits
go to `pages/americas`.

## `executive.json` (kept by hand, editable in the page)

`title` and `lead` of the Organization page "Executive summary". Nothing else is in this file: its sentences and its figures
are worked out in the page from the front page's figures and each block's summary of Ops KPIs. Saved edits go to `pages/executive`.

## `incidents.json` (the tickets, shown as Run Support)

Written by `engine/ingest/incidents.py` from the file in `inbox/run-support/`. One row per year, type of ticket, CoE and cluster.
`years`: the years in the file; `to`: the latest month with a ticket in the latest year (`YYYY-MM`). `dims`: `type`, `coe`, `cluster`.
`cols`: `year`, those three as indexes, `wid` (the Work ID, or empty) and `m` (twelve numbers: the tickets of January to December).
Feeds the Run Support block of the Operations KPIs page, which takes each row's cost from `chargeback.json` on the Work ID.

## `chr.json` (the change requests, CHRs)

Written by `engine/ingest/chr.py` from the file in `inbox/chrs/`. One row per CHR, in the order of deployment. `from`, `to`: the first
and last month deployed. `dims`: `region`, `domain`, `system`, `country`, `consultant`, `developer`, `integration`, `fbp`, `hfm`, `cc`.
`cols`: `no`, `details`, `gsc`, those ten as indexes, then `days`, `eur` (the effort) and `date` (the deployed date, `YYYY-MM-DD`, or
empty when not deployed yet). Feeds the CHRs block of the Operations KPIs page.

## `projectplan.json` (the project plan)

Written by `engine/ingest/projectplan.py` from the file in `inbox/projects/`. One row per project and person.
`dims`: `project`, `wid` (the project's ID, the plan's "Eole ID"; "No project ID yet" when empty or TBD), `coe`, `app`, `region`,
`country`, `expertise`. `cols`: those seven as indexes, then `sesa` (the person's ID or ""), `name` ("Open position" when not named),
`start`, `end` (`YYYY-MM-DD` or empty) and `planned` (a number, or null when no plan was given). Feeds the Projects block of the
Operations KPIs page, which joins it to `chargeback.json` in the page: `wid` to the chargeback's `wid` dimension (each line's Work
ID), `sesa` to `personIds`.

## Settings files beside the data (kept by hand, in the repository's root)

- `roles.json`: who is an editor and who a viewer in the app, by the address they sign in with:
  `{ "editors": ["a@example.com"], "viewers": ["b@example.com"], "others": "viewer" }`. The build writes only the SHA-256 of each
  address into the page (block `ro-data`: `editors`, `viewers`, `others`, `on`). With both lists empty everyone is an editor. This
  is a convenience of the page, not a lock: who may open the app at all is decided by Cloudflare Access.
- `report.json`: the weekly email of the figures in short: `enabled`, `to` (addresses), `from`, `subject`, `link` and
  `smtp` (`host`, `port`, and `user` and `password` as the NAMES of two secrets of the repository, never their values).
  `python3 -m engine report` prints the email; `--send` sends it. It is not part of the page.
- `connectors.json`: tools asked for their data by web address (see `engine/pull.py`).

## Templates (`gallery/*.json`, a company's folder, a template file)

A template is a description, never code: one JSON object, cleaned by one rule in the build (`clean` in
`engine/build/gallery.py`) and the same rule in the page (`clean` in `templates/gallery.js`; `tests/test_gallery.py`
compares them). The build's gallery is `gallery/*.json`, in the order and groups of `gallery/index.json`
(`{ "groups": [...], "templates": [ids] }`); a company's are the files of the folder its settings name (`"templates"`);
both go into the page as block `tp-data`. What a template may hold, and nothing else:

```json
{ "kind": "portal.template", "v": 1, "id": "weekly-status", "name": "Weekly status", "group": "Reviews", "for": "deck",
  "about": "What it is for, in a sentence.",
  "look": { "move": "push", "dir": "r", "secs": 0.8 },
  "slides": [ { "title": "This week", "lead": "", "say": "What to say on this slide (its notes).",
                "parts": [ { "kind": "fig", "w": 4, "title": "Done", "value": "—" },
                           { "kind": "para", "w": 8, "text": "The week in a sentence." } ] } ] }
```

```json
{ "kind": "portal.template", "v": 1, "id": "dash-cost", "name": "Cost review", "group": "Money and operations", "for": "dashboard",
  "about": "…", "tiles": [ { "form": "spark", "m": "m0", "w": 4, "chg": 1 }, { "form": "bars", "m": "m0", "w": 6, "dims": ["g0"], "top": 10 },
                          { "form": "table", "m": "m0", "w": 12, "dims": "rows" } ] }
```

- `for`: `deck` (a presentation) or `dashboard`. `id`: lower case, digits and hyphens, made from the name when missing.
- `look` (a presentation): `move` a transition of the show (`""` Glide, `none`, `fade`, `push`... as `TR` in
  `templates/present.js` names them), `dir` its direction, `secs` 0.2 to 3. They become the presentation's own. **A template
  holds no ground** (plan step S15; the owner's observation 16c: "Layout and words only"): its slides wear the theme chosen
  in its window, that theme's whole look; a `ground` a template kept before carries is read without it.
- A slide: `title`, `lead` (its subtitle), `say` (what to say there, the slide's notes) and up to 12 `parts`, each a `kind`
  (`head`, `para`, `list`, `steps`, `quote`, `fig`, `table`, `pic`, `link`, `chart`), its width `w` on twelve columns (2
  to 12), a `title`, a `text` (the hint words written on the slide; a list or steps one point a line; a table its rows
  with `|` between the cells) and for a figure a `value`. **A value with a digit in it becomes a dash**: a template
  carries no figure. Up to 30 slides.
- A tile (a dashboard): a `form` (`figure`, `spark`, `trend`, `by`, `columns`, `bars`, `line`, `area`, `pie`, `ring`,
  `treemap`, `table`, `heat`, `funnel`, `pareto`, `waterfall`, `bridge`, `fcast`, `pivot`), a figure by its role `m`
  (`m0` the figure that leads, `m1` the next, up to `m7`), the groupings by role in `dims` (`g0` to `g5` the groupings in
  order, `gs` the first of two to eight values, `id` a value of its own on most rows, `month`; or `"rows"`: a table of
  every row), a `split` role, `top` (3, 5, 10 or 20), `chg` (1: the change on the month before) and `w`. Up to 16 tiles.
  The roles are filled from whatever figures the template is used with, by the fixed rules of a dashboard built at once
  (`roles`, `fill` in `templates/views/lib/kpihost.js`); a tile whose role the figures do not have is left out and said.
- Anything else is dropped; text is cut to its length and has no control characters; a file that is no template is left out.
- **A slide file's template, exactly as designed** (round step R7): a presentation with `"design": 1` keeps on each slide its
  `canvas` (`{ objs, bg, pic, own }`: a slide of one's own's canvas, `docs/canvas-contract.md`) and no `parts`; a slide is kept
  when it has a title or a canvas. Both rules keep a canvas by its shape alone (its objects, 80 at most; a ground of 40 letters at
  most; a picture; its own parts); what each thing holds is cleaned by the canvas's rule where a slide is made of it. Such a
  template names its file's own colours, fonts and words: it is its file's design, which the owner chose to keep. The build's are
  made from `gallery/slides/` by `tools/make-slide-templates.mjs` (their file in `src`, which the rule leaves out); one of the
  reader's own keeps its canvases as a record of the browser (`tpl:<id>`), its list entry its names only.
## Planned

Proposed shapes, to be settled when a real source is in hand. Nothing below exists yet, and no page
shows figures for it.

| File | Section | Proposed content | Likely source |
|---|---|---|---|
| `availability.json` | Operations KPIs | Per month and application: uptime against target | Monitoring tool |
| `changes.json` | Operations KPIs | Per month: changes delivered, failed, rolled back | ITSM export or connector |
| `projects.json` | Projects | Per project: owner, CoE, phase, RAG with reason, next milestone, due date, percent complete | Portfolio tool |
| `people.json` | People | Per month: headcount by CoE, location, role family; joiners, leavers, open roles | HR system |
| `applications.json` | Organization | Per application: owning CoE, users, criticality, lifecycle, health | Application inventory |

## Changing the contract

Add fields freely. Renaming or removing a field means updating every builder and page that reads it
in the same change, and noting it here.

## Empty forms (`engine/start/`)

One file per data file a person keeps by hand, under the same name: the page's own structure with every text empty, and
`"start": true` (`sections.json`: `source.kind` "start", with plain names for the sections and tiles). The build reads a
form only when the data file of that name is missing. The page shows a placeholder where a text is empty; a figure's
page has no form. `fp-data` then carries `none` (the kinds of figures that are missing) and `org.start`. A new hand-kept
data file gets its form there; `tests/test_start.py` checks that a form holds no sentence, figure or name.
