# Madav Studio

A kit for building an organization portal as plain, self-contained HTML pages: organization,
chargeback, operational KPIs, projects and people.

Pages are produced by scripts from source files. There is no server, no database, no packages to
install and no AI in the loop: the same source file always gives the same page, byte for byte, on any system.

## What is in this repository

Everything: the scripts, the page code, the sample data and the built pages. Clone it and open
`site/index.html`.

```
CLAUDE.md             how the project works, for Claude Code (and a good read for people too)
.claude/              Claude Code settings and skills
portal.config.json    the pages, and where each is published
sources/              raw exports go here
engine/
  ingest/             source -> data        (one adapter per kind of source)
  build/              templates + data -> site/index.html (one data module per view)
data/                 one normalized JSON file per section
assets/people/        portrait photos
assets/brand/         the emblem
templates/            page code: shell (bar, router), views/ and styles/
site/                 the built portal: open index.html
tests/                checks to run after every change (standard library)
tools/                the browser walkthrough (check-served.js)
docs/                 architecture and the data contract
docs/points.md        every wish and fault by its number: waiting, being built, done, approved (made by a script)
.github/workflows/    the checks GitHub runs after every push
package.json          only for the browser walkthrough (Playwright); the portal needs no Node
```

## One page

The whole portal is one file, `site/index.html`. Clicking never opens a new tab: every view is part
of the same page, with Back and Forward buttons and a trail of where you are in the bar on top.

| View | Address | Code | State |
|---|---|---|---|
| Home | `#home` | `templates/views/home.js` | The documents: presentations, dashboards, data sources and the folders they stand in |
| A dashboard | `#page-<id>` | `templates/views/sheet.js` | Made from a data source: tiles of the KPI engine, filters, saved views |
| A data source | `#data-<id>` | `templates/views/data.js` | The Data Factory's page of one source: its table, its columns, its file |
| A presentation, a slide | `#deck-<id>`, `#slide-<id>` | `templates/canvas/`, `templates/editor/`, `templates/present/` | Slides drawn on the canvas, changed on the editing screen, presented |

The built-in pages of the first company (organization, chargeback, projects, people, operational KPIs) left the code in
December 2026: the app holds no page of its own beside these. The readers of their files (`engine/ingest/`) and the test
company's data are still in the repository and leave with the next cleanup step.

Download in the bar makes a file of the page that shows, of one presentation or of chosen pages (HTML, a presentation file, PDF, a spreadsheet file). The file holds
what its own pages need and nothing else of what the browser keeps (`templates/filecut.js`).

## Get started on any computer

**Just to look:** download or clone the repository and open `site/index.html` in a browser. Nothing to
install, no internet needed. The built portal is committed, so it is ready as soon as you have the files.

```bash
git clone https://github.com/madavai/DTCKit.git
```

**To rebuild from new source files** you need Python 3.8 or newer, and nothing else: no packages, no
virtual environment. On Windows, type `python` (or `py`) where these commands say `python3`.

1. Put the export in `sources/` and load it:

```bash
python3 -m engine ingest chargeback sources/<your-export>
```

2. Build the portal:

```bash
python3 -m engine build
```

3. Open `site/index.html`.

A section whose data is missing is still built and says what it is waiting for. To see what is loaded
and where it came from:

```bash
python3 -m engine status
```

**To check a change** (run before every commit; the same checks run on GitHub after every push):

```bash
python3 -m unittest discover -s tests
```

**Optional: the browser walkthrough.** It opens the portal in a real browser and clicks through every
view. It needs Node.js 18 or newer and, once per computer:

```bash
npm ci
```

```bash
npx playwright install chromium
```

Then:

```bash
npm run check:browser
```

## Automatic checks on GitHub

`.github/workflows/checks.yml` runs when it is started by hand (so do the refresh and the email report): the tests on Linux, macOS and Windows
(Python 3.8 and 3.13), a check that the committed `site/` matches a fresh build, then the browser
walkthrough. Results are on the repository's Actions tab.

## Change it

- **New figures:** run `ingest` then `build` again. Nothing else.
- **Leadership changes:** use the Edit button on the page, press Save, then Download HTML and run
  `python3 -m engine ingest leadership <downloaded.html>`. Or edit `data/leadership.json` by hand.
  Then build.
- **Page design or behaviour:** edit the view or stylesheet in `templates/`, then build. Never edit `site/`.
- **A new section or source:** see `docs/architecture.md` and `docs/data-contract.md`.

## Working with Claude Code

Open this folder in Claude Code. `CLAUDE.md` loads automatically. Claude Code changes the scripts and
templates; it is not needed to produce pages.

## What is committed

Everything is committed unless the owner has marked it "do not push". Those items are listed in the
DO NOT PUSH block at the top of `.gitignore`. The chargeback view and the leadership chart name people.
