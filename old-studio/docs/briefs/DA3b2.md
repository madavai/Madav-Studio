# DA3b2: the portal's own sources in the Data Factory, and Replace or Add in the watch's menu (the worker's brief)

Written 20 December 2026 by the data build's coordinator (`session_01AxkzwZ1qd4m1QBsVYvgsRW`). **A short session: what the window
"Your data sources" still holds alone gets its place in the Data Factory, so that the next step (DA3b3) can delete that window
without losing an act; nothing new is invented.** Read first `CLAUDE.md`, the rule files `.claude/rules/data.md` (above all "The
Data Factory on the home" and "The file's acts on a data source's page"), `everywhere.md` ("One way to bring data in"),
`ingest.md`, `workspace.md`, `ui.md`, `checks.md`, `languages.md`, then `docs/briefs/DA.md` (the three sections above the steps)
and `docs/handoff-data.md`, "Steps built" (DA3b1 and DA3c2 above all). This file wins over the group brief. Decisions from the
number the coordinator names in your opening message (`docs/adr/index.md`).

## The owner's words this step carries out (20 December 2026)

- "I want to make sure we are not duplicating the same thing in Data Factory and dashboards"; chosen **"It becomes the Data
  Factory"**: Your data sources becomes the Data Factory on the home; what a line did is on each tile and its page.
- Chosen **"Delete from the codebase"** for the old window (DA3b3, the next step): only after no act of a line is lost. This step
  is what makes that true.
- "Data Factory should be only available for source files": a source of the portal's own (the chargeback export, the budget, a
  block of the operational KPIs) is a source file; a dashboard drawn from other sources has no tile.

## What the window holds today that the Data Factory does not yet (read `srcOpen` in `templates/shell/documents.js`)

1. **The group "The portal's own"** (`srcBuilt()`): a line a source with its file, rows and when loaded (`PORTAL.sources.line`),
   "Used on" with a link a page, its folder's or drive's line, and its acts: Upload (`U.pick()` / `U.choose(kind)`), Folder or
   "Watching …" with its menu, Drive (`WF.button(wid)`, `WF.side(wid)`), Restore the built-in data or Remove your file
   (`U.restore(kind)`).
2. **Replace or Add** on a connected source's line (`srcRule`: "When a newer file arrives" for a folder, "When it is saved again"
   for a drive; the rail Replace the data / Add to the data; `WF.rule(id, v)`), for a source of the reader's own and of the
   portal's own.
3. **"Bring your figures"** in the head of the group Your figures, always (the Data Factory has it only while it is empty).

(Everything else of a line of the reader's own is on its tile or its page since DA3b1, DA3c1, DA3c2 and DA3c3; "Used by" is the
page's "Used on".)

## What the owner sees after DA3b2

- **Under Data Factory on the home, a third group, "The portal's own"**, after Your figures and Older sources, in a company that
  has such sources (the app as the owner opens it has none: the group is not shown; look at it in the test build): one tile a
  source through the home's one tile, with the source's name, its line and its folder's or drive's line, as the window says them.
  **A click opens the page that uses it** (the first of "Used on"; a source of the portal's own has no page of its own yet:
  DA3c4). **Its three dots**: Open with each page that uses it by name, Upload, Folder (or "Watching …", which opens the watch's
  menu), Drive, and Restore the built-in data or Remove your file where the window offers it; a way that cannot act stays greyed
  with its reason. The search finds it by its name or file; the count counts it.
- **Replace or Add stands in the watch's menu** (the one menu of a watched source: "Watching …" on a data source's page, on a
  built-in page and on a tile): under Check now, Autopilot and Stop watching, the line "When a newer file arrives" (a folder) or
  "When it is saved again" (a drive) with the two choices Replace the data and Add to the data, the chosen one marked. It acts at
  once, as the rail does today.
- **"Bring your figures" stands in the Data Factory always**, not only while it is empty: a button at the right of the group Your
  figures' heading (where the reader may change pages), opening the Bring in window as today.
- The window Your data sources is not touched in this step (it goes whole in DA3b3). No row of Admin Control. A built-in page's
  own Upload, Folder and Drive beside its title stay (DA3c4).

## What to build

- **Rules first (`templates/sources.js`, `tools/check-sources.mjs`)**: `tiles(list, keep)` takes the portal's own sources as a
  third group (`id: "built"`, the window's heading and line as they are), a tile being `PORTAL.sources.line`'s own values (name,
  meta, watch, pages, acts), never a second wording; `menu(tile, can)` gives that tile's three dots as values (Open a page, each
  act of `line().acts` in the window's order and words); `find` searches it by name and file. Values in, values out.
- **The shell (`templates/shell/documents.js`)**: `PORTAL.shell.pages.factory()` hands the portal's own sources over (what the
  window's loop over `srcBuilt()` builds for `SRCS.line` today, moved into one function both the window and the factory call, so
  nothing is written twice while the window lives) and their acts as they are (`open(key)`: `srcGo`; `upload(kind)`; `watch(wid,
  anchor)`: `WF.menu` or `WF.start`; `drive(wid)`; `restore(kind)`), each asking what it asks today.
- **The home (`templates/views/home.js`)**: `drawData()` draws the third group through `docTile` and `moreMenu`; the button
  `#docs-bring` in the heading of Your figures (and still in the empty place).
- **The watch's menu (`templates/shell/watched.js`, `wtMenu`)**: the Replace or Add line as two rows of the one menu (`.mn-r`,
  `role="menuitemradio"`, the chosen one checked), through `wtRule` as it is; `srcRule` in the window stays until DA3b3 and both
  show the same value.
- **The Help** (`templates/help/manual.json`, three languages): the entry of Replace or Add says where it is now (the watch's
  menu) beside the window; the entry "Find a data source on the home" names the third group; then `node tools/make-guide.mjs`.
- **Words** in French and Spanish for anything new on screen (most exist: the window's own).

## Shared files you touch, and how

- `templates/views/home.js`, `templates/shell/documents.js`, `templates/shell/watched.js` are also worked on by the slides round:
  change only what is named above; merge `origin/main` into your branch before your last checks.
- `tools/check-served.js`: a block that reads the watch's menu (U12, U13, DS1, U17, DA3c2: "Check now, Autopilot, Stop watching")
  is brought to the menu's new rows with a note naming this step, never loosened. Find every reader of `.wt-menu`, `#wt-check`,
  `#wt-autopilot`, `#wt-stop` and `src-rule` with a search before you start.
- Never `templates/editor/`.

## Checks

- `tools/check-sources.mjs` grown (the third group, its menu, the search).
- A walkthrough block of your own, "The portal's own sources in the Data Factory (plan step DA3b2", in `tools/check-served.js`
  before the walk's end, on the test build: the group and a tile a source with the window's line word for word; a click opens the
  page that uses it; the three dots' entries and what each does (Upload opens the kind's own chooser; Folder with the walk's
  stand-in folder then "Watching …" and the menu; Restore after an upload); Replace or Add in the watch's menu on a data source's
  page and on a tile, the value the window's rail shows too; Bring your figures in the heading; the search and the count; a
  phone's width; French; the app's build (no such source) shows no third group.
- Run: the unit tests (all of them, **again after your last change**), `python3 tools/tokens.py --check`,
  `node tools/check-sources.mjs`, `check-bringin.mjs`, `check-core.mjs`, `check-barplan.mjs`, `check-workspace.mjs`,
  `check-help.mjs`, `node tools/make-guide.mjs --check`, `python3 -m engine build` (commit `site/`),
  `python3 -m engine build --test`, and with
  `node tools/check-block.js "// ---- <first words of the block's comment>" "// ---- <the next block's>"` your own block, every
  block you changed, DA3b1's and DA3c2's (name each with its result; one that failed on main before you is named as such, not
  fixed). Never the full walk.
- Screenshots of the home under Data Factory in the test build and of the watch's menu (light, dark, 390 wide) looked at before
  you report; none in the repository.

## Done when

The pull request from `claude/da-da3b2` into `main` is open (not a draft), mergeable, with the rules written into
`.claude/rules/data.md` (one line each) and `docs/reference/data.md` (in full), the decisions in `docs/adr/index.md`, the plan's
step marked in `docs/plan-data.md`, and you have sent the coordinator a report in plain words: what the owner sees and where, what
you built, each check and its result, what you found that is not yours (left, named), and any question for the owner. Do not merge.
If the step grows past a short session, stop at a clean point, say what is left, and report: the coordinator cuts the rest into a
step of its own.
