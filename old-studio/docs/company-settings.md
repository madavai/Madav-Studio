# Company settings: how to set the portal up for a company

The portal is a universal tool. Which company it shows is said in **one place: the `"company"` section of
`portal.config.json`**, at the root of the repository. The build reads it (`engine/company.py`); no code names a company.

## The portal's own settings, and the sample content (round step R1, 12 December 2026)

**As delivered the portal is Madav Studio, nobody's company**: its `"company"` section gives the product's name ("Madav Studio"),
its short form ("Madav"), the app's icons and the app's own mark, and no company name, logo, emblem or colour (so the house
theme's accent is its colour). **The company the test data is written for is kept apart**, in a settings file of its own,
`sample/sample.config.json` (the same form as `portal.config.json`), which `portal.config.json` names:

```json
"company": { "product": "Madav Studio", "productShort": "Madav", "icons": "assets/app", "mark": "assets/app/mark.png" },
"sample": "sample/sample.config.json"
```

What the sample content brings to a portal built with it (one rule, `sample` in `engine/company.py`; no company is named in code):

- **the words its data is written in**, where the company's own settings give none: `terms`, `currency`, `ops` and `short`
  (the name a sentence of the data uses, "Time at …"), so the sample dashboards read as they always did;
- **a design theme**: the sample company's name, brand colours and logo (block `sm-data`), added once per browser to Settings >
  Design themes under that name. A slide or a presentation that wears it shows its logo and colours; it is never the default by
  itself, and removed it stays removed.

Nothing else of it reaches the page: no logo, name or colour of the sample company shows unless that theme is worn or the sample
content is read. `python3 -m engine build --company sample/sample.config.json` builds the portal as that company; a build with no
data (`--empty`) takes nothing of the sample. **To set the portal up for a company**, fill in `"company"` as below and take the
`"sample"` line out when the sample data goes.

**The app colour and a theme's colours.** The colours of the settings (`colours`, else the house accent) are **the app's**: every
page that is no slide, every window, the browser's theme colour. A reader may choose another in **Settings > App colour** (kept
with their own settings). **A design theme's Brand colour acts on slides only**: slides, covers, closings, the presenter window
and the files made from slides wear the colours of the theme they wear.

## The process

1. **Put the company's files in the repository.**
   - the logo (SVG or PNG), for example in `assets/template/`
   - the emblem of the product, if there is one (SVG), for example in `assets/brand/`
2. **Fill in the section** (below). Only `product` and the brand colour are really needed; everything else has a rule
   that fills it in.
3. **Build and check**: `python3 -m engine build`, then `python3 -m unittest discover -s tests`, then open
   `site/index.html` in light and dark.
4. **Publish** as usual (push, merge; the app is served from `main`).

No password, key or other secret belongs in this file.

## The section

```json
"company": {
  "name": "Example Corp",
  "short": "Example",
  "product": "Operations Centres",
  "productShort": "OC",
  "logo": "assets/template/example-logo.svg",
  "emblem": "assets/brand/example-mark.svg",
  "icons": "assets/app",
  "colours": { "brand": "#3366FF" }
}
```

| Setting | What it is | Where it shows | When left out |
|---|---|---|---|
| `name` | The company's name | The logo's description for screen readers | Empty |
| `short` | How a sentence names the company | "Time at Example" | The name |
| `product` | What the portal is about | The front page's title, a deck's title, the browser tab, the email report | The file's `title` |
| `productShort` | Its short form | The first step of the trail, the names of downloaded files ("OC-portal.html") | The product's name |
| `logo` | The logo file, from the repository's root | The front page's band (never a slide by itself: a logo box shows its own file or nothing; a design theme brings a logo to slides) | No logo is shown |
| `emblem` | The emblem file | The front page's band | The name stands alone |
| `icons` | The folder of the app's icons: `icon-192.png`, `icon-512.png`, `icon-180.png` | The installed app, the browser's tab, a phone's home screen | A plain icon is drawn: the brand's dark ground, a ring in the brand colour, the product's short name |
| `mark` | The app's own mark: a small picture (PNG or SVG) | The start of the top bar, beside the product's name; nowhere else | The bar starts with the trail, as before |
| `foot` | The foot of a downloaded page as every design theme starts with it (step TH-F, observation 473): `{ "rights": "Example Corp", "about": "…", "web": "https://…", "links": [{ "name": "Network", "url": "https://…", "shape": "people" }] }`; `rights` the copyright's holder, shown as "Copyright", the file's own year and the holder; a link's `shape` one of globe, people, play, chat, camera, mail, link; at most six links; addresses https (a link also mailto) | Under the data of every page downloaded as HTML and at the foot of the PDF report's last sheet, on one line with the day the file was made; each theme sets its own words over these in its section Downloaded file (the right panel's card The foot); switched on and off in Settings > Admin Control ("The foot of a downloaded page") | Only the day the file was made |
| `address` | The app's own web address (step DM2): `"https://app.example.com/studio/"`; https only, a host, a port if given and a path, no question and no fragment (anything else is none) | Where the code to the live version leads (a printed page, the PDF report, every slide of a presentation file), also from a copy inside another page's frame or a downloaded file; the address a tile put on a website is built on. Changed in the app in Settings > Web address (kept in the browser under `portal.site`, shared with the company's settings) | The address the app is served from; none inside another page's frame or in a downloaded file |
| `colours` | The app's colours, six-figure hex | Every page, chart, window, the email report; the slides of the Standard theme (a design theme's own colours act on its slides) | The accent of the house theme |
| `currency` | The currency of the company's money: a three-letter code (`"EUR"`, `"USD"`, `"GBP"`, `"INR"`...) | Every amount on every page and block, in a downloaded file, on a slide and in the email report: its sign (€, $, £, ¥, ₹) or its code before the figure | A data file that names its own currency (`source.currency`) says it; with neither, the euro |
| `terms` | The words of the company's trade (see "Words of the trade" below): `{ "coe": "Practice", "chr": { "one": "Change", "many": "Changes", "fr": { "one": "Changement" } } }` | Every page, filter, measure, table, chart, downloaded file, slide, the language watcher's French and Spanish, the readers' column names, the email report | Neutral words: Department, Change request, Work ID, Person ID, Project ID, Cluster, each with its French and Spanish |
| `ops` | The blocks of Ops KPIs, in their order (see "Blocks of Ops KPIs" below): `["run", "team", { "name": "Service orders", "join": "workId" }]` | The tabs of Ops KPIs, its Summary, Americas operations KPIs, the Executive summary, Sources, the studio's rail | The portal's four: Support team, Projects, CHRs (the company's word), Run Support |
| `pages` | The pages this company has: a list of their addresses (`"overview"`, `"vision"`, `"chargeback"`...) | Which pages exist at all: their addresses, their tiles, the list of slides, every link | Every page exists |
| `templates` | A folder of the company's own templates (`"brand/templates"`): every `*.json` in it, each a template as a template's Download writes it | New presentation, Bring your own template, under what is brought in; adding a slide, From a template | Only the reader's own stand there |
| `assistant` | `{ "hosts": ["https://app.madav.ai"] }`: the origins of the pages that may hold the portal and talk to its assistant (Madav.ai, for one). An origin is `https://` with a host and a port, nothing else (`http://localhost` for a test); anything else is left out. See `docs/assistant-interface.md` | Only in what a page that holds the app may ask: read the page, list the sources, hand a description to draw, answer in the panel | No page may hold the app and talk to it; the panel, the call inside the page and New > From a description still work |
| `signin` | Who may do what by the company's directory groups (step SC-sign): `{ "groups": [{ "name": "studio-editors", "role": "editor" }, { "name": "studio-readers", "role": "viewer" }], "claim": "groups", "kind": "oidc" }`; one to three groups, each a name as the company's directory has it and `editor` or `viewer`, at least one editor; `claim` the token's claim that lists a person's groups (`groups` when left out); `kind` `oidc` or `saml`, how the sign-in's policy names a group (`oidc` when left out). See `docs/access.md`, "Roles by the company's directory groups" | Nowhere on a page: the sign-in's policy names these groups (`python3 -m engine access`), the shared store takes each person's role from their signed token's groups, and the page asks the store for its own role (`/api/store?who=1`); written wrongly, the build and the job stop in words | `roles.json` and `access.json`, one address each, as before |
| `drives` | The drives of "Choose from my drive" (plan step U13): a list, each `{ "name", "way", ... }` with **public app ids only, never a secret** (see "Choose from my drive: setting up a drive" below) | On a phone, or a browser that cannot open a folder, beside Newer file and in Your data sources; on a computer beside Watch a folder (step DS1); the first `picker` drive also in Settings, Keep my work (step DS1) | Nothing to choose from: the button says it is not set up, with Upload |

**A company's templates** are files of values, never code (`docs/data-contract.md`, "Templates"): the easiest way to
make one is to bring a slide file in (New presentation, Bring your own template), open the template's page (See its slides) and
Download it into the folder. They are a presentation's alone (step NW1): a dashboard's is left out, and named. A file that is no template is left out and named in the build's output; nothing else stops the build.
With the shared store on, "Make it the company's" on a template's page shares a template with everyone who signs in without a
build; both kinds stand together under "Your company's".

**An emblem is any SVG** (scripts and links taken out). It is shown as it is drawn: still, unless the drawing moves by
itself. The test case's emblem moves because of rules the portal's stylesheets hold for its own parts: a part with the
class `spin` and one of `ring-outer`, `ring-1`, `ring-2`, `ring-3`, `ring-green` turns, `cities` turns slowly (the
keyframes `mark-rot-90n`, `mark-rot-180`, `mark-rot-360`, `mark-rot-360n`), and its words are filled with
`var(--mark-title)` so that they turn white on a dark ground. Another company's emblem that uses the same names moves the
same way; one that does not stands still, which is right. The portal never looks for any other name in it.

The app's own name ("app" in the same file) and the page's `title` stay where they were. With no app name given, the
app is named after the product.

## A new company: its own host project (step SC-co)

Each company gets **a host project of its own**: its own web address, its own store, its own sign-in and its own bill. Nothing is
shared between two companies, so nothing of one can reach the other. One script prepares everything; it never calls the host and
never holds a secret. The owner (or the company's admin) runs the host steps it writes.

1. **Write the company's settings file** (anywhere, for example `companies/<name>/settings.json`), of the same form as
   `portal.config.json`, with three more entries beside `"company"`:
   ```json
   "data": "companies/example/data",
   "roles": "companies/example/roles.json",
   "host": { "project": "example-studio", "store": "example-store", "objects": "example-store-objects", "files": "example-files", "signin": "example" }
   ```
   - `data`: the company's own data folder (its `*.json` files, made by `python3 -m engine ingest ...` or copied from its own data
     repository). Leave it out and the company starts empty (every page in its empty form). This repository's `data/` is the main
     company's and is refused for another.
   - `roles`: the company's own roles file (the form of `roles.json`). Leave it out and there is no list yet.
   - `host`: the names at the host. Each left out is made from the company's short name (`example`, `example-store`,
     `example-store-objects`, `example-files`, `example`). Lower case letters, digits and hyphens.
   - Paths are from the repository's root, or absolute. No password, key or other secret: the script stops if it finds one.
2. **See what it would make**: `python3 -m engine host companies/example/settings.json --dry-run`.
3. **Make it**: `python3 -m engine host companies/example/settings.json [--out <folder>]` (by default `.hosts/<project>/`, not kept in
   the repository). The folder holds the built site, the shared store and the assistant (`functions/`), the store's objects
   (`objects/`), the host project's settings with its bindings (`wrangler.toml`), the sign-in application's settings
   (`signin/application.json`; who may sign in is its policy, `signin/policy.json`, the sign-in step's), every name (`host.json`)
   and **`HOST-STEPS.md`: the host steps in plain words, in order**.
4. **Follow `HOST-STEPS.md`** at the host: sign in, make the store, deploy the objects, make the project and publish, set up the
   sign-in, its two plain settings, the assistant's key typed at the host's prompt.
5. **To refresh the company's figures**: new files in its data folder, the script again, publish again.

**The host's limit (a note)**: one account at the host holds about 100 projects. Past that (or before, to be safe), ask the host to
raise it, or use a second account. To confirm with the host before the hundredth company.

## Choose from my drive: setting up a drive (plan step U13)

"Choose from my drive" lets a person on a phone, or in a browser that cannot open a folder, choose a source's file in the
drive's own sign-in window. On a computer whose browser can open a folder (Chrome, Edge) the folder the drive's own program
keeps on the computer is watched (U12), with no app and no approval, and since step DS1 Choose from my drive stands beside it.
The first drive of way `picker` also keeps the person's work (Settings, Keep my work, step DS1), with the same public ids. Each drive needs **one
registration of the app with the drive's maker, done once by the owner**. What is copied into the settings is a public app id;
**no secret is ever written, kept or asked for in a chat**, and a value with a secret's shape is refused by the settings' rule
(`engine/company.py` `drives`, the same rule as `PORTAL.drive.settings` in `templates/drive.js`).

The settings start with the two drives companies use most, their ids empty:

```json
"drives": [
  { "name": "Google Drive", "way": "picker", "client": "", "key": "", "project": "" },
  { "name": "OneDrive", "way": "graph", "client": "", "tenant": "common", "site": "" }
]
```

`name` is what the screen says; the owner may rename, reorder or remove a drive (four at most). `way` says how the drive's
window opens: `picker` (the maker's picker script) or `graph` (the maker's picker window). A drive is offered once every id its
way needs is filled; until then the button says it is not set up.

**The first drive (`way: "picker"`)**, at https://console.cloud.google.com:
1. Make a project (or use one); turn on the drive's API and its picker API.
2. The consent screen: the app's name, the address of the page that holds the app, the scope `drive.file` only (the files a
   person chooses; it needs no review by the maker).
3. Credentials, "OAuth client ID", type "Web application": add the app's web address as an authorised JavaScript origin.
   Copy the **client ID** into `client`.
4. Credentials, "API key": restrict it to the picker API and to the app's web address. Copy it into `key` (a browser key is
   public by design; it is not the client's secret, which is never needed and never copied).
5. The project's **number** (the dashboard's project info) into `project`.

**The second drive (`way: "graph"`)**, at https://entra.microsoft.com, App registrations:
1. A new registration, "Accounts in any organizational directory and personal accounts"; the platform "Single-page
   application" with the app's web address as its redirect address.
2. Copy the **Application (client) ID** into `client`. No client secret is made or copied.
3. `tenant` stays `common` (work and personal accounts), or the organization's own id for its accounts only.
4. For a work drive (a company's file host), put the organization's file host address in `site`
   (`https://<organization>-my.<host>`); left empty, the personal drive's picker opens.

**What a person is told**: a work or school account may have to be approved once by its organization's administrator before
the drive opens (the organization's consent settings decide it; the window says so before it starts). **What it can follow**:
only the files chosen. The file chosen is looked at again when the app opens and on Check now: saved again in the drive, it is
told, or used by autopilot. A new file saved beside it in the folder is not seen: watching a whole folder needs a wider read
permission that the maker reviews, and it is not asked. **Where it works**: at the app's own web address (where the makers'
scripts and windows may load); not inside the Claude artifact, whose page may not load another site's script.

## An empty start, and which pages exist

(Since step CL8 no page is built in: the pages kept by hand, a page edited in place with its placeholders and the pages of
figures left the code, and nothing reads a form of `engine/start/` any more. What follows is how an empty start and the setting
`pages` were built; what becomes of them is step CL9's.)

A new company has no texts of its own yet. **A page kept by hand whose data file is missing is built from its empty form**
(`engine/start/<file>.json`, `_started` and `FOR` in `engine/build/portal.py`): the page's own format, tiles and all, with
every text a placeholder that says what belongs there ("Heading", "Statement", "Figure"). The pencil turns a placeholder
into a text like any other (`E.field` in `templates/views/lib/edit.js`: the placeholder is the field's own label, so no view
writes one); "Download data" hands over the data file to put in `data/`. A form holds no sentence, no figure and no name:
**nothing is invented**. A placeholder shows in the app only; a downloaded file leaves it out. A page of figures (Chargeback,
Projects, People, the blocks of Operations KPIs) has no empty form: it says it has no figures yet, and the Upload icon or
the inbox fills it. The front page shows every section waiting, without one figure.

- `python3 -m engine build --company <settings.json> --empty --out <folder>` builds a company's page with no data at all
  (only the map's land, which is nobody's): how the portal looks on a new company's first day.
- To start for real: empty `data/` of the test case's files (keep `worldmap.json`), set the `"company"` section, build.
  Each page is then filled in with the pencil, or by writing its data file after the form in `engine/start/`.
- `"pages"` in the section lists the pages the company has. A page that is not listed does not exist: no address (it leads
  to the front page), no tile in its section, no line in the list of slides, no data in the page, and a link to it on
  another page is put away. A section stays while its own page or one of its tiles is listed. With no list every page
  exists. The addresses are the ones in the bar: `overview`, `vision`, `impact`, `capabilities`, `footprint`, `operations`,
  `delivery`, `raci`, `internal`, `governance`, `catalogue`, `coverage`, `sla`, `peoplestory`, `finance`, `leadership`,
  `evolution`, `benchmark`, `maturity`, `americas`, `executive`, `chargeback`, `projects`, `people`, `operational-kpis`.
- What a form fixes: how many items a list starts with (three values, four periods...). More or fewer are written in the
  data file. Places on the map, the points of a benchmarking chart and the people of the leadership chart come from their
  data files (the leadership chart's own editor adds people).

`tests/test_start.py` and `npm run check:start` (`tools/check-start.js`) check all of it on a made-up company.

## Words of the trade

Six words that a trade uses and another trade names otherwise are the company's (audit 4.3; the owner chose these six, "file
and the app", "optional per language" and "both readers"):

| Key | What it names | The test case's | When left out |
|---|---|---|---|
| `coe` | What people, work and cost are grouped by: the organization unit | CoE | Department |
| `chr` | A change deployed to a system | CHR | Change request |
| `workId` | The code work is charged to | Work ID | Work ID |
| `personId` | How a person is known in the files | SESA ID | Person ID |
| `projectId` | How a project is known in the plan | Eole ID | Project ID |
| `cluster` | How tickets are grouped | Cluster | Cluster |

- **A word is given as one word** (`"coe": "Practice"`: its plural follows by English's common rule, "Practices"; an
  abbreviation that ends in a capital takes an "s", "CoEs") **or as `{ "one", "many" }`**, and under `fr` and `es` the same
  for French and Spanish (optional: a word given in English only stays as written in the other languages, as a name does).
  A word holds no markup and no braces; up to 60 characters.
- **The code writes `{coe}` for one, `{coe+}` for many, `{_coe}` for the word inside a sentence** (`PORTAL.words` in the
  boot script, `company.words` in the build: one rule, compared by `tests/test_brand.py`). At the start of a text or a
  sentence the word takes a capital; inside one, a word written as a name ("Practice") takes a small letter and an
  abbreviation ("CoE", "Work ID") stays as it is. So "By {coe}" is "By practice" for one company and "By CoE" for another.
- **The language list** (`WORDS`, `PATS` in `shell.js`) writes the same placeholders, so in French the page writes the
  company's French word ("Par atelier"). **Known limit**: the French and Spanish sentences round a word keep the grammar of
  the neutral word (a feminine adjective after "demande de changement" stays feminine after another word).
- **The readers know the company's words as column names**: a field whose list says `{coe}` takes every form the company
  gives (one and many, in English, French and Spanish), in the page (`termed` in `ingest.js`) and in the build's readers
  (`termed` in `engine/ingest/table.py`): change the two together. The neutral names (`coe`, `competence centre`...) stay.
- **In the app**: no screen sets them (the owner took "Words of your trade" off the theme's screen, and its code went with the
  old theme screen at plan step D1): this file gives them. A theme that held them keeps them in force and shared as the other
  settings (`terms` in `portal.company`; with the shared store on, `terms` in `functions/api/store.js`: words only).
- **What stays as written**: the data, which a company writes in its own words. (The owner's own texts on the Organization pages,
  a section's name in `data/sections.json` and a leadership chart's rows left the code with step CL8.)

## Blocks of Ops KPIs

The blocks of the Ops KPIs page are the company's to list (audit 4.1; the owner chose "app upload only for now", "file and
the app", "keep, listable" and "on an ID column"):

- **The portal's own blocks by their keys**: `team` (the people roster), `projects` (the project plan), `chrs` (the changes),
  `run` (the tickets). A key left out of the list has no tab, no tile on the Summary, on Americas operations KPIs or on the
  Executive summary, and no line in Sources; its data and its page code stay. A key the portal does not know is left out.
- **Blocks of the company's own**, up to eight: `{ "name": "Service orders", "join": "workId", "column": "Order code" }`.
  `name` (up to 40 characters) is the tab's name and gives the block its key (`service-orders`; two of one name are told
  apart); `join` is optional, `workId` (the charge code) or `personId` (a person's ID); `column` is the column of the
  block's file that holds that ID, as written in the file; with none, the column named with the company's word for it
  (`terms`, in any of its forms and languages). Markup and braces are taken out.
- **A block of its own is filled in the app**: its tab says "No figures yet" with Upload a file (and the bar's Upload icon);
  any spreadsheet, CSV or JSON of any columns is read by the rules of a page from a file (`docs/data-contract.md`), shown, then
  used (Replace or Add) and kept in this browser like every upload; "Remove the file" on its first line takes it out. The
  engine draws it as a page from a file (every tool: views, filters, the plus, the studio, a downloaded file of what shows).
  **Uploading such a file from the server (OpsData, the inbox) is not built yet**: the owner will add it later.
- **The join counts each ID once**: the block's ID column is matched to the chargeback lines' charge code or person's ID
  (whatever the capitals; a bare number such as 002847 matches a charge code that holds it), in the same month when both
  have months. The block then has the measures Chargeback cost and Hours charged; its first line says how many of its IDs
  were found. A join on a name is never made.
- **In the app**: no screen sets the list (the owner took "Blocks of Ops KPIs" off the theme's screen, and its code went with the
  old theme screen at plan step D1): this file gives it. A theme that held one keeps it as the other settings (`ops` in
  `portal.company`); with the shared store on, shared (names and keys only, never a file or a figure).

## Admin Control: where each capability can be used (plan step OL0)

Every capability is on for slides and for dashboards unless the company turns it off. The settings may name what is off:

```json
"company": { "admin": { "shape": ["slides"], "chart": ["dashboards"], "motion": ["slides"] } }
```

Each key is a row of the core engine's one table (`templates/register.json`, `core`: `text`, `shape`, `table`, `chart`, `blk`, `steps`,
`ctl`, `pic`, `icon`, `logo`, `motion`, `when`, `spot`, `look`, `words`, `ideas` ...), each value the surfaces it is switched off on
(`"slides"`, `"dashboards"`, and since step DA0 of the data build `"data"`, a data source's own page). Nothing is written for what is on; a key or a surface that is not known is dropped (`engine/company.py`,
`admin`). A capability that is not built on a surface yet, or whose switch comes with a later step, is not changed by a value here.

A row may start switched off on a surface (step AF-E1): `chead`, a chart's head (Measure, By and the three dots), is on for dashboards
and off for slides until it is switched on. For such a row the same list names the surfaces whose switch was moved from where it
starts: `"chead": ["slides"]` switches it ON for slides, `"chead": ["dashboards"]` off for dashboards, both names both.

In the app an editor turns the same switches in **Settings > Admin Control**: a row per capability, a Dashboard and a Slides switch and the Data Factory column (a dash where a capability does not belong to data). What
is set there is kept in this browser (`portal.admin`) and stands over the settings file's; it is part of a backup and of a file
downloaded from the page, and where the shared store is on it is shared with the company's settings. Switched off, a capability's tool
leaves its place empty on that surface's bottom rail and its cards are not offered; what was made with it is kept and stays drawn.

## What is kept of a person's own sources (step DM3)

A person's own sources (typed or pasted figures, files brought in) are kept in their browser, at most 50 in use. One rule, the
workspace's (`PORTAL.workspace.keeps` in `templates/workspace.js`), says what is kept, for the browser and the person's own object alike:
a source anything still uses (a dashboard drawn from it or linked to it, a chart of it on a slide, a tile or another page) is never set
aside; an unused one not opened or changed for a while is set aside in **Your data sources > Older sources**, whole and working, no
longer counted among the 50; nothing is ever removed except by the person's own Remove (two clicks). The settings may change its values:

```json
"company": { "keep": { "days": 90, "which": "typed" } }
```

`days`: how long unused before a source is set aside (7 to 3650; 0: never). `which`: `"typed"` (typed or pasted figures alone) or
`"all"` (every source of one's own, files too). Left out: 90 days, typed or pasted figures (`engine/company.py`, `keep`, the same rule
as the page's). Switched on and off in Admin Control, the row Older sources set aside (`older`); off, nothing is set aside and every
source stands among Your figures.

## In the app: Settings > Design themes

An editor can set the same things without a build, in the app itself: **Settings, "Design themes"**: the list of themes (each
with its main page drawn small), and a click on one opens its **editing screen** (`templates/editor.js`; `CLAUDE.md`, "Design
themes"). The default theme is the company's settings in force. On its editing screen:

- **The Look**: the theme's name and **the Title** (the company's and the product's name wherever one shows; the short forms
  follow it; a field left empty keeps the build's, shown greyed), the slide's shape, its two typefaces and text sizes, the slides'
  tiles, and **the colours**: the brand colour's circle opens the app's one Colours window (`PORTAL.colour`: Standard and Custom,
  the hash code taken with or without its #); the three shades on the screen (Titles and figures, Small coloured text, Dark
  ground) follow by the same contrast rules as the build until one is set by hand; the emblem's two follow the brand.
- **Logos** (SVG, PNG, JPEG or WebP, up to 3 MB each, eight at most, one the main): the files of the logo boxes of the theme's
  pages, dropped on a box or chosen in its panel; the main logo is the file of the main page's first logo box. **A cover and a
  closing slide**: designed on the cover and closing pages, or a presentation file each (.pptx or .potx) taken by their switch
  ("Upload a cover", "Upload a closing") and made editable. A drawing is cleaned of anything that could run (scripts, event
  handlers, links to scripts). **A cover's or a closing slide's file is read in the page** (`templates/brand.js`, `one`: its
  first slide with its layout, master, theme and pictures; see "The slides" below). A file that is no presentation file is refused
  in words and changes nothing; one whose slide has another size than the theme's slides is taken and said. An emblem kept
  before stays kept. **There is no slide template since plan step D2** (`docs/plan-editor.md`): the slides wear the house's own
  (below) until the theme designs or uploads its own.
- **Words of your trade, Blocks of Ops KPIs, the currency, the short forms and the product's own name** are not on the screen
  (the owner took them off): this file gives them, and a theme that held them keeps them (the editing screen keeps a theme's
  values untouched).
- **Preview** presents the theme as it stands: its cover, a page in its main page and its closing slide.
- **Done** keeps it and lays it over the slides at once; the page is opened afresh only for what it reads as it opens (the
  Title, the colours, a change of the main logo): the names, the colours (every stylesheet's tokens, the browser's theme
  colour), the logos and the cover and closing slide are then the page's everywhere: the trail, the titles, the slides, the
  presentation program, the files downloaded. **"Back to the build's settings"** forgets all of it.

The old window, Settings > Your company (`coOpen`), was deleted by plan step D1; what it set is on the editing screen, and a
theme it kept (with its slide plan) is carried into its canvases (`docs/plan-editor.md`, section 4).

**Where it is kept.** Without the shared store: in this browser only (the names and colours in `localStorage`,
`portal.company`; the files in the browser's own store with the uploaded data); a backup (Settings) carries it to another
browser. **With the shared store behind the sign-in** (a KV namespace bound to the Pages project as `DTC_STORE`, see
`CLAUDE.md`, "The shared store"): Done sends the names, the colours, the logos, the emblem, the theme's canvases and
pictures and the files of a cover and a closing slide to the store first, then keeps them here. Every other browser that signs in sees at its next look at the store that there are newer settings, takes them,
reads a cover's or a closing slide's file by the same rules as one chosen on the editing screen, and opens the page afresh once (not under an
open editing screen or a running presentation: then at the next look). **What was saved last is everyone's**; "Back to the build's settings" is a save
too and gives everyone the build's again. **Only these go to the store, never a figure**: the function keeps the four
names, the six shades, the logos (pictures inside the settings, never an address elsewhere), an emblem (SVG, scripts taken
out), the theme's canvases and pictures and the files of a cover and a closing slide in parts of 20 MB, and drops anything else
that is sent (a slide template a browser kept before plan step D2 is no longer kept: its parts are removed at the next save; a
slide plan has no place since plan step D1: one kept before is carried into canvases by each browser as it takes it). With roles set (`roles.json`), only an
editor's Save is taken: the function reads the same hashes the page holds (`site/roles.json`, written by the build) and
compares them with the address Cloudflare Access gives it. A viewer takes the settings and sends nothing.

The published artifact, a downloaded file and the monthly snapshots show the build's settings (a file downloaded from a
page set up this way carries the company as it showed). The build's settings stay the default under all of it: change
`portal.config.json` (above) to change what a browser shows before anything is shared.

A viewer (roles) and a downloaded file have no such row. Not reached by the screen: the app's installed name and icons
(the manifest is written by the build) and the email report, which read the build's settings.

## The theme

The app is always the Madav house theme, `themes/house.json` (the owner, 9 December 2026: "as an application it always
stays as per Madav house theme because this will go as a product inside Madav.ai"; `themes/README.md`). A company's settings
give no theme and no font: they change the brand colour (the app's accent), the names, the logo and the slides. A design
theme set in the app changes the same, never the app's look. Each reader still chooses light or dark, the text size, the
text weight and the font in Settings, for themselves alone.

A step of the stylesheets is named after the value it has in the house theme (`--rd-9`, `--fz-12_5`, `--fw-600`,
`--du-120`), so its value is its name; a shadow is kept in `house.json` under its step's name (`tools/tokens.py`).

## The slides

**There is no slide template** (plan step D2 of `docs/plan-editor.md`, the owner's choice of 9 December 2026: "remove the template
concept"). Neither this file nor a design theme names one, and nothing reads one. Every company's slides wear **the house's own
Main, Cover and Closing** (`themes/house.json` "slides", drawn by the canvas, `templates/canvas.js`), in its brand colours and with
its logo in the logo boxes, and its presentation file is the portal's own package (one master, the layouts "Main" and "Blank", a
theme of its colours and the house theme's two typefaces: `pkg` in `templates/deckfile.js`, checked by `tools/check-deckfile.mjs`). The
Main's areas are where the owner's slide template had them (the title at 0.45 in, the subtitle at 0.92 in, the main area from
1.28 in to 5.05 in, all 9 in wide from 0.5 in), with the page number at the bottom left and a logo box at the bottom right. From
step S9 a design theme's own Cover, Main and Closing (made from scratch on the house's) are what the slides wear.

**A cover and a closing slide may be a presentation file of the theme's own**: its first slide opens or ends every deck, on screen,
in a presentation file and, grafted onto the portal's own package, in the presentation file. It is read in the page by general rules
that name no shape (`one` and `special` in `templates/brand.js`; the build's reader was deleted with the template, after its drawings
of the test files were frozen as `tests/templates/golden/*.json`, which `tests/test_brand.py` holds the page's reader to).

**Such a slide is drawn exactly as its file has it.** On a cover the title placeholder takes
the deck's title and one other text placeholder takes the presenter and the date: the first the file leaves empty, in
the font, size and colour the file gave that empty line; when none is empty, the first that holds words (a subtitle
before any other), whose sample words give way and whose first words' look the line keeps. What a file means to keep
on its cover it writes in a box of its own, not in a placeholder.

**A cover or a closing slide of a design theme's own keeps its animations and its transition.** The page reads the slide's timeline by fixed
rules and plays it as a presentation program does: what follows by itself plays once the slide is in, each click (or the right arrow, Space,
Next) plays the next step, and the slide comes in with its own transition. About thirty common effects play as themselves
(entrances, emphasis, exits and motion paths); a rarer one plays as the nearest of them and the theme's screen names it; an effect
started by a click on a shape, a sound and a video are not played. The presentation file keeps the slide's own animations.

**The forms a cover or a closing slide may hold** (audit 2.3). Besides boxes, rounded boxes, ovals, lines, free forms,
pictures and groups, a presentation program's common forms are drawn as themselves, each by the presentation format's own definition and with its
adjustments: the triangle and the right-angled triangle, the diamond, the parallelogram, the trapezoid, polygons of five
to twelve sides, the chevron and the pentagon arrow, block arrows in every direction and both ways, stars of 4 to 32
points, the callouts (a box, a rounded box, an oval and a cloud, with the wedge or the bubbles towards their tip), the
cloud, the plus, the heart, the donut, the arc, the pie, the chord, the frame, boxes with a cut or a rounded corner, the
teardrop, and brackets and braces (left, right and double). **A form filled with a picture shows the picture cut to the form; a pattern is drawn in its two colours;
a table is drawn by its own style** (the table style the presentation holds: the whole table, banded rows and columns,
the first and last row and column, with their fills, borders and words; a cell's own fill and borders win; a cell
joined over columns or rows is one cell). A chart, a diagram and any other form are drawn as their box and named: the
editing screen says "Drawn as a box: …" under the file. `tests/templates/Forms.pptx` has them all.

**The fonts of a slide** never come from a file (the owner, 9 December 2026: "Remove template font"): a slide's
title and subtitle are written in the house theme's title font (Madav Display) and everything else on it in its reading font
(Source Serif 4), both carried inside the page, so every device has them. The presentation file names the same two families for
the title and the subtitle. The show offers no choice of font.

**Known limits.** The presentation file names the house theme's fonts, which a computer without them shows in another font.
A form outside the list above (a moon, a sun, a lightning bolt, most
flowchart forms) and a chart are drawn as their box. A cloud is drawn as ten even bumps, not a presentation program's exact outline,
and a table's words are not wrapped: each paragraph is one line, which may run past its cell. The rules were proved with LibreOffice's
rendering, not in a presentation program itself.

## Colours

Only `brand` has to be given. The others follow from it by fixed rules, judged by contrast, never by a named colour:

| Colour | Used for | The rule when left out |
|---|---|---|
| `brand` | Fills, borders, what is lit or chosen | (given) |
| `strong` | Titles and figures on a light ground | The brand, darkened until it stands 4 to 1 on white |
| `ink` | Small coloured text on a light ground | The brand, darkened until it stands 4.5 to 1 on white |
| `deep` | A dark ground of the brand's hue (the front page's band), text on light pages | The brand, four fifths black |
| `title` | The emblem's words on a light ground | As `strong` |
| `titleOnDark` | The emblem's words in the dark theme | The brand, three fifths white |

A company with exact brand colours of its own writes them in; the test case does, so that its look is exactly as approved.

## How the code uses it (for whoever changes the code)

- Every stylesheet starts with the colours as tokens (`--brand`, `--brand-rgb`, `--brand-strong`, `--brand-strong-rgb`,
  `--brand-ink`, `--brand-deep`, `--brand-deep-rgb`, `--brand-title`, `--brand-title-dark`). A rule writes
  `var(--brand)`, never a hex of the brand. A test fails on one.
- Every script reads `PORTAL.company` (`name`, `short`, `product`, `productShort`, `title`, `colours`, `currency`, `terms`). A
  script never types the company's or the product's name, **nor a word of its trade**: it writes `PORTAL.words("By {coe}")`
  (Python: `company.words`), and a check of the walkthrough writes `W("{coe}")` or `RX("{coe}:")`.
- `tests/test_company.py` builds the page for another company and checks its names and colours.

## What the settings do not reach yet

See `docs/company-audit.md`: a few internal names. (The texts the owner wrote on the Organization pages, and the front page's sections as a data file of their own, `data/sections.json`, left the code with step CL8.)
