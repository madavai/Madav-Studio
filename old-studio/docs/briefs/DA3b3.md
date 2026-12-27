# DA3b3: the window Your data sources deleted; the Data Factory is the one list (the worker's brief)

Written 20 December 2026 by the data build's coordinator (`session_01AxkzwZ1qd4m1QBsVYvgsRW`). **One thing: the old window goes,
from the codebase, and everything that led to it leads to the Data Factory.** Read first `CLAUDE.md`, the rule files
`.claude/rules/data.md` (above all "Data Factory: one place for each thing", "The Data Factory on the home" and DA3b2's
section), `everywhere.md`, `workspace.md`, `checks.md`, `languages.md`, and `docs/handoff-data.md`, "Steps built" (DA3b1, DA3b2,
DA3c1 to DA3c3). Decisions from the number the coordinator names in your opening message (`docs/adr/index.md`).

## The owner's words this step carries out (20 December 2026)

- "we are not duplicating the same thing in Data Factory and dashboards"; chosen: **"It becomes the Data Factory"** (Your data
  sources becomes the Data Factory on the home; the New menu's line opens it; what a line did is on each tile and its page).
- Asked how far the removal of the window goes, the owner chose **"Delete from the codebase"**: its code, styles, words, stored
  values, settings and checks; nothing left behind half removed.
- "Never remove a capability already built": before a line of the window is deleted, what it showed and did stands in the Data
  Factory.

## What the owner sees after DA3b3

- **New > Your data sources** on the home is **New > Data Factory**: it shows the home under the kind Data Factory (on a phone
  the same as the tab). No window opens anywhere.
- **On a dashboard**, the tool **Sources** (`#sheet-sources`) and the names after "Figures from:" (`#src-from`, a chip with a
  menu where there are several) lead to the Data Factory: a source of the reader's own to its page (`#data-<id>`), one of the
  portal's own to the home under Data Factory (its tile; its own page comes with step DA3c4). Their hover words say so.
- **Wherever the app's words named the window** ("set aside: Your data sources, Older sources", "Remove one in Your data sources
  first", "Kept up to date in Your data sources", the Help), they name the Data Factory, in the three languages.
- Nothing a reader could see or do in the window is lost; the list below says where each stands.

## Before deleting: every line and act of the window, and where it stands now

Read `srcOpen` (`templates/shell/documents.js`, about line 1034) and confirm each on the built app; what is missing is added to
the tile or the page **in this step**, through what exists (`PORTAL.sources.record`, `tiles`, `menu`, `views/data.js`), never a
second wording:

| In the window | Where it stands |
|---|---|
| Your figures: a source's name, file, rows, when | its tile and its page's head (`record`) |
| its figures, groupings, "by month" counts | its page (the columns and their kinds); if the counts themselves are nowhere, the page's head line says them |
| "Used on" with links (`srcUses`) | its page (`.ds-used`) |
| "Used by: …" (`pgUsers`: what else draws on it and is not linked) | **check**: if the page does not say it, it gains the line |
| the watch's line; Replace or Add (`srcRule`) | its tile and page; the watch's menu (DA3b2) |
| Edit the figures, Upload, Folder, Drive, Column kinds, Link with another file | its page's tools |
| Remove, with its second click | its tile's three dots |
| Older sources: Open, Bring back, Remove | their tiles |
| The portal's own: line, pages, Upload, Folder, Drive, Restore | their tiles (DA3b2) |
| Bring your figures | the heading of Your figures on the home |
| a source brought into view (`focus`) | its page, or the home under Data Factory for one of the portal's own |

## What to build

- **`templates/shell/documents.js`**: `srcOpen` deleted with what only it uses (`srcUses`, `srcRule`, `srcWay`, the act
  builder, `winFull`'s key `sources`, `PORTAL.win.from` callers that pointed back to it); `srcOwnLine`, `srcBuilt`, `srcGo`,
  `srcWhere`, `srcPage` stay (the factory asks them). `srcHere`'s names and `srcFromChip`'s rows go to the page or the home in
  place of `srcOpen(f.id)`. One small function for "show the Data Factory" (the home under the kind, `PORTAL.docsKind("data")`
  and the address `#home`), asked by the New menu, the Sources tool and the portal's own names.
- **`templates/shell/themes.js`**: `pages.sources` handed as that function (or removed where nothing asks it; say which).
- **`templates/views/home.js`** (the New menu, about line 1820, `docs-new-src`): the line's words "Data Factory", its act the
  function above; its id stays if the walk and the Help read it, else renamed with them.
- **`templates/views/sheet.js`** line 61 (`sheet-sources`): the same act, its words brought to the Data Factory.
- **`templates/shell/watched.js`**: the two reads of `#src-win` (`wtRepaint`, the menu's two rows) deleted.
- **Styles** (`templates/shell.css`, `styles/portal.css`): the window's classes that nothing else wears (`src-card`, `src-list`,
  `src-row`, `src-acts`, `src-b`, `src-h`, `src-empty`, `src-older`, `src-built`, `src-full`, the rule's rail in the window)
  deleted; check each with a search before deleting (`src-from`, `src-pg`, `src-watch` on a page stay).
- **Words** (`templates/shell/languages.js`): the phrases only the window said are deleted; the ones that named it name the
  Data Factory. **Stored values**: if the window kept anything (a `win` key `sources` for its size), it is deleted and a kept
  value of before is cleaned where kept values are read.
- **The Help** (`templates/help/manual.json`: the entries that open or name Your data sources, about lines 82355 to 82604 and
  any other): brought to the Data Factory with their demonstration beats and spots; then `node tools/make-guide.mjs`.
- **Comments and documents** that say "Your data sources" as a place that exists are brought along where they describe today
  (`templates/sources.js`' head, `watch.js`, `win.js`, `archive.js`, `tools/check-sources.mjs`, `check-watch.mjs`,
  `tests/test_sources.py`); a record of what was decided then (the reference's older sections, the plan, the handoff) is left.
- **Rules**: a section of its own in `.claude/rules/data.md` and in full in `docs/reference/data.md`; the lines of DA3b1,
  DA3b2, DA3c2 and DA3c3 that say the window stays until DA3b3 are brought to "deleted in DA3b3" (`tests/rules/retired.txt`
  where `tests/test_rules.py` asks). `docs/plan-data.md`: the step's note.

## Shared files you touch, and how

- Another worker of the data build, **DA3g**, runs beside you and changes `templates/views/sheet.js` (lines 57, 58, 73, right
  beside yours), `templates/shell/documents.js` (`pgData`, `pgOwn`, `pgSave`), `templates/sources.js` (`adopt`), the data rules
  and adds a block before the walk's end. Change only what is named here; merge `origin/main` before your first commit and
  before your last checks; after a merge of `tools/check-served.js` run `node --check tools/check-served.js` and keep both.
- `templates/views/home.js`, `templates/shell/documents.js`, `watched.js`, `languages.js` are also the slides round's: delete
  only the window's own.
- Never `templates/canvas/`, `templates/editor/`, `templates/present/`, `templates/deckfile.js`, `templates/brand.js`.

## Checks

- **The walk's references**: about 42 lines of `tools/check-served.js` open or read the window (`#src-win`, `docs-new-src`,
  `sheet-sources`, `[data-do=…]` inside it; the blocks of U17, U12, U13, DM3, CS1, S18, OL-SD, DA3a to DA3c3, DA3b2). Each is
  brought to the place the act stands now (the tile's three dots, the page's tool, the watch's menu) with a note naming this
  step; a check of something the window alone had (its heading, its Close) is deleted with a note; none is loosened. List in
  your report every block you changed.
- A walkthrough block of your own, "The window Your data sources is gone (plan step DA3b3", before the walk's end: New > Data
  Factory shows the home under the kind; a dashboard's Sources tool and each name after "Figures from:" land where said above;
  no element `#src-win` can be made by any control; the three notices name the Data Factory; French; 390 wide; no error.
- A guard in `tests/test_sources.py` (or beside it): `templates/` holds no `srcOpen`, no `src-win`, and no phrase "Your data
  sources" outside comments that tell history.
- Run: the unit tests (all of them, **again after your last change**), `python3 tools/tokens.py --check`,
  `node tools/check-sources.mjs`, `check-watch.mjs`, `check-bringin.mjs`, `check-core.mjs`, `check-help.mjs`,
  `check-workspace.mjs`, `node tools/make-guide.mjs --check`, `python3 -m engine build` (commit `site/`),
  `python3 -m engine build --test`, and with `node tools/check-block.js "// ---- <first words>" "// ---- <the next block's>"`
  your own block and **every block you changed**, each once (name each with its result; one that failed on main before you is
  named as such, not fixed: U17's phone check of the Folder control on the chargeback page is known). Never the full walk.
- Screenshots (the New menu; a dashboard's Sources tool and "Figures from:" names; where each lands) looked at before you
  report; none in the repository.

## Done when

The pull request from `claude/da-da3b3` into `main` is open (not a draft), mergeable, with the rules and the decisions written,
the plan's step noted in `docs/plan-data.md`, and you have sent the coordinator a report in plain words: what the owner sees and
where, what you built and deleted, each check and its result, the walk's blocks you changed, what you found that is not yours
(left, named), and any question for the owner. Do not merge.
