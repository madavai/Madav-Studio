# DA3c4b: the file acts leave the built-in pages and the dashboard; the Budget is a data source everywhere (the worker's brief)

Written 21 December 2026 by the data build's coordinator (`session_01AxkzwZ1qd4m1QBsVYvgsRW`). DA3c4a (merged, #535) gave
each source of the portal's own a page in the Data Factory with its file's acts on it. **This step ends the time in which
those acts stand in two places**: they are deleted from the built-in pages and from a dashboard, and the Budget gets its tile
and page in every company, so that nothing built is lost.

Read first `CLAUDE.md`, the rule files `.claude/rules/data.md` (above all "A dashboard only reads", "The page of a source of
the portal's own", "The window Your data sources is gone"), `everywhere.md`, `pages.md`, `ingest.md`, `checks.md`,
`languages.md`, `docs/plan-data.md` Part A with A8, and `docs/handoff-data.md`, "Steps built" (DA3c4a, DA3b3, DA3g, DA3c2).
Decisions 9070 to 9074 (`docs/adr/index.md`: extend the data build's line, change no other line).

## The owner's words this step carries out

- 20 December 2026: "Dashboards cannot edit data or modify data. Data modification is always in Data Factory. Also, I'm planning
  to remove the upload option in the dashboard. If a user wants to bring in a new file, upload a new file, or modify a new file,
  playing with data stays in Data Factory... absolutely zero options to modify data."
- Upload a budget: chosen **"Move it to the Data Factory"**. Where it lives there (21 December, asked with pros and cons):
  **"Its own tile "Budget""**: Budget shows as a data source of its own in the list Data sources, in every company, with its
  own page; before a file is loaded the page says there are no rows yet; a tile's option "Set against: The budget" stays on
  the dashboard and, where no budget is loaded, says where to load one.
- The tool "Data sources" on a dashboard, which opens the same page as "Open in Data Factory" (21 December): **"Delete it from
  the code"**. Only "Open in Data Factory" stays.
- The home's search field under the kind Data sources (21 December): **""Search your data sources""**.
- "About this data" on a built-in page (21 December): **"No, leave it without"** the link "Open in Data Factory". Nothing is
  built for it; a check holds that it has none.
- "we are not duplicating the same thing in Data Factory and dashboards"; "Never remove a capability already built"; "When we
  say remove it, I think it's better to remove it in the codebase" (no code, style, word, stored value or check left behind).

## What the owner sees after DA3c4b

- **A built-in page** (Chargeback, Projects, People, a tab of the operational page; only in a company that lists its pages):
  at the right of its title row stand "Open in Data Factory" and, where tiles came from other dashboards, "Figures from: …".
  **No Upload, no Folder, no Drive, no "Watching …"** there. They stand on the source's own page, one tap away.
- **A dashboard made from a file**: no tile "Upload a budget" and no tool "Data sources". "Open in Data Factory" stays, and
  the budget's marks on its tiles stay exactly as they are.
- **Home > Data sources**: a tile **Budget** in every company, also in the app that lists no built-in page (today it shows
  only where the Chargeback page exists). Its page (`#data-k-budget`) is the page DA3c4a built: Upload, Folder, Drive,
  Restore once a file stands in, its rows in the grid, "There are no rows to show yet. Upload a file and its rows show here."
  before a file. In a company without the Chargeback page it has no "Used on" line.
- **A tile's option "Set against: The budget"** stays. Where no budget is loaded, the sentence that says why it cannot be
  chosen (`vsWhy` in `templates/views/lib/widgets/options.js`) says where to load one: in Data sources, on the Budget's page
  (one calm sentence; the owner's standard for refusals: say why, and the way to mend it).
- **Home, kind Data sources**: the search field and its small button read "Search your data sources" (French, Spanish); under
  every other kind "Search your documents" as today.
- Nothing else looks different. A phone's width, French and Spanish, light and dark as before.

## What to build and what to delete (from the codebase: code, styles, words, checks)

1. **The Budget in every company** (`templates/shell/documents.js`, `srcBuilt()` about line 937): today the entry
   `["budget", …, "bg-data", "chargeback"]` is kept only where `ROUTES["chargeback"]` exists. The Budget is listed wherever
   its block (`bg-data`) and its kind (`IN.kinds.budget`) exist; the other sources keep their rule. `srcRoutes`, `srcOwn`,
   `srcOwnRoute`, `srcOwnLine`, `srcTable` and the tile's three dots must then work for it without the Chargeback page (its
   `pages` are only those this company has; Folder and Drive as `PORTAL.shell.watch` allows for `k-budget`; say in your report
   what its tile and page show in the app with no built-in page). **Do this first and prove it in the walk before deleting
   anything**: on `.test` nothing changes for it, so the proof runs on the app's own page (`site/index.html`; see "Checks").
2. **A dashboard** (`templates/views/sheet.js`, about lines 59 to 66): delete the tool `sheet-sources`; delete
   `uploads.offer("sheet", …)` and the tile "Upload a budget" with their comments. If `PORTAL.shell.pages.sources` then has no
   caller outside the shell, take the key out of `PORTAL.shell.pages` (`templates/shell/themes.js`, the one line; `srcLead`
   itself stays: the names after "Figures from:" call it).
3. **The line of a page's file tools** (`srcHere`, about line 1000): it draws "Open in Data Factory" and "Figures from: …"
   (or its chip) and nothing else. Delete the Upload tile, the watch's button and the drive's side there, the option `acts`
   and what only they used (`upT`, `btn`, the parts of `PORTAL.sources.acts` nothing asks any more: keep that rule's shape
   where the Data Factory's tile or page still asks it, and say what you removed). Its callers lose `acts: false`
   (`views/sheet.js` line 94) and keep the call (`views/lib/explore.js` line 576, `views/home.js` line 2090).
4. **The Upload tile and what offered it** (`upTile`, `upGo`, `upTiles`, `uploads.tile`, `uploads.offer` and `offered`,
   `kindNow`, `upWords`, `paintUp` where nothing else reads them; `templates/shell/bar.js` lines 34 to 44 and every
   `uploads.offer(…)` call in `templates/views/`): delete what no place asks after 2 and 3. **Keep** `pickUpload`,
   `pickOther`, `uploads.pick`, `uploads.choose`, `uploads.current`, `uploads.restore`: the Data Factory's tile and page act
   through them. Read each name's callers before deleting; a name still asked stays, and your report lists what stayed and why.
5. **Styles and words**: the classes only the deleted controls wore (`src-up`, `src-drive` on a page's row, …) out of
   `templates/shell.css` and `templates/styles/`; the phrases only they said ("Upload a budget", the Upload tile's hover
   sentence, …) out of `templates/shell/languages.js`. `python3 tools/tokens.py --check` stays clean.
6. **The option's sentence** (point 4 of "What the owner sees") and **the search field's words** (`templates/views/home.js`
   about lines 1795 and 1849: the placeholder, the name and the small button's words follow the kind), three languages.
7. **The guard** (`tests/test_dashreads.py`, `tests/dashreads_allowed.json`): the entries `budget` and `own-pages` are
   deleted and their names taken out of the guard's `ALLOWED`; `chart-figures` and `start` stay. The guard must pass with
   nothing new excused. `tools/check-start.js` (lines 97 to 100 press `#portal-upload`): brought to where a file is now
   brought in, or the lines deleted with the reason written beside them.
8. **The Help** (`templates/help/manual.json`, then `node tools/make-guide.mjs`): every entry that tells a reader to press
   Upload, Folder or Drive on a page, or "Upload a budget" on a dashboard, says the way as it now is (Open in Data Factory, or
   Data sources > the source). `tests/help_steps.json`: a line for DA3c4b.
9. **Rules**: a section of its own in `.claude/rules/data.md` (keep the file under 200 lines; it has 179 on `main` before
   DA3h) and in full in `docs/reference/data.md`; the lines of other rule and reference files that say a page has an Upload,
   a Folder or a Drive beside its title (`ingest.md`, `everywhere.md`, `workspace.md`, `pages.md` and their references) are
   brought to this step, never left saying what is no longer so (`tests/rules/retired.txt` where `tests/test_rules.py` asks).
   `docs/plan-data.md`: the step's note.
10. **Not in this step**: Admin Control's Dashboard column of Upload a file, Connect a folder and Connect a drive stays as
    it is (it becomes a dash in DA3d, once New dashboard's start is the Data Factory's own); `templates/register.json` is not
    changed. A chart's own "Edit the figures" stays. No change to the readers (`templates/ingest.js`).

**Volume** (the owner, 20 December: "always keep in mind the performance and the capability to handle high-volume data"):
nothing in this step may read the rows of a source on a click or as a page is drawn; the Budget's tile and line are drawn
from what `srcOwnLine` already reads. Say in your report that you added no walk of rows, or where you did and why.

## Shared files, and how

- `templates/shell/documents.js`, `templates/shell/bar.js`, `templates/shell/themes.js`, `templates/views/home.js`,
  `templates/views/lib/explore.js`, `templates/shell/languages.js` and `tools/check-served.js` are also the slides round's and
  DA3h's (#540: Link by header, Rename a column; it merges about when you start). Merge `origin/main` before your first
  commit and before your last checks; after a merge of `tools/check-served.js` run `node --check tools/check-served.js`.
- Never `templates/canvas/`, `templates/editor/`, `templates/present/`, `templates/deckfile.js`, `templates/brand.js`.
- Other rounds' walk blocks press the controls you delete (52 lines of `tools/check-served.js` name `#portal-upload`,
  `src-watch`, `src-drive`, "Upload a budget" or `sheet-sources`; `grep -n` them). Each is **brought to where the act now
  stands** (the source's page: `#ds-newer`, `#ds-watch`, `#ds-drive`; the walk's helpers `biFeed`, `biChooser` and
  `BI_OPENERS` name the old input once: change it there where that serves), with a short note naming this step. A check is
  never loosened or deleted to pass; one whose subject no longer exists (for example "the control beside the Upload stands in
  the page") is deleted with its reason in a comment, and your report lists each such check by its words.

## Checks

- `tools/check-sources.mjs`: the Budget listed with and without the Chargeback page; what `acts` gives after the deletion.
- A walkthrough block of your own, "The file acts stand in the Data Factory alone (plan step DA3c4b", before the walk's end,
  on `.test`: a built-in page's title row holds "Open in Data Factory" and no Upload, Folder or Drive; a dashboard from a
  file holds no "Upload a budget" and no `sheet-sources`; a budget file brought in on the Budget's page shows its marks on
  a dashboard's tile set against the budget (the capability kept, end to end); where no budget is loaded the option's
  sentence names the Budget's page; the search field's words under Data sources and under another kind; About this data on a
  built-in page has no link "Open in Data Factory"; 390 wide; French; no error. And once on the app's own page (open
  `site/index.html` in the block, as the block "The example every browser gets" does): the tile Budget stands under Data
  sources and its page opens with its tools.
- Run: the unit tests (all of them, **again after your last change**), `python3 tools/tokens.py --check`,
  `node tools/check-sources.mjs`, `check-barplan.mjs`, `check-bringin.mjs`, `check-core.mjs`, `check-register.mjs`,
  `check-help.mjs`, `check-workspace.mjs`, `check-watch.mjs`, `check-budget.mjs`, `node tools/make-guide.mjs --check`,
  `python3 -m engine build` (commit `site/`), `python3 -m engine build --test`, and with
  `node tools/check-block.js "// ---- <first words>" "// ---- <the next block's>"` your own block and **every block you
  changed, each once** (name each with its result). Known to fail on `main` before you, not yours to fix: S18's "a tile shown
  from another dashboard … (390)", PT1's phone title row, N2's "a presentation's head is one line"; U17's phone check of the
  Folder control goes with the control. Never the full walk.
- Screenshots (a built-in page's title row, a file's dashboard's tool row, the Budget's tile and page in the app with no
  built-in page; light and dark, 390 wide) looked at before you report; none in the repository.

## Done when

The pull request from `claude/da-da3c4b` into `main` is open (not a draft), mergeable, with the rules and the decisions
written and the plan's step noted, and you have sent the coordinator a report in plain words: what the owner sees and where,
what you deleted (each name) and what stayed and why, each check and its result, every walk block you changed and every check
you deleted with its reason, what you found that is not yours (left, named), and any question for the owner. Do not merge.
