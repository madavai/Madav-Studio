# Handoff: BX5, the owner's bug-fix session, to BX6

Written by BX5 on 20 December 2026, on the owner's word: "create a clear handoff document without assumptions, not from your memory:
everything that we discussed; decisions made; your observations; your analysis; every aspect a new session should know to finish on
the remaining steps". Every fact below was checked that day against `git log origin/main`, `docs/observations.md`, `docs/records.md`
(sections 7n to 7r are BX5's) and the code named. Where a fact was not checked, it says so.

## 1. Start here
1. Read `CLAUDE.md`, this file, `docs/records.md` sections 7n to 7r, observations 361 to 371 in `docs/observations.md` (they are not
   in number order: 367 to 369 stand after 402, 370 and 371 after 404; find them with `grep -n "^## Observation" docs/observations.md`),
   `docs/briefs/BX4-handoff.md` section 5c (361 to 364) and `docs/briefs/BX2-handoff.md` sections 4 and 5 (where the phone's code is).
2. **Branch**: take your own branch `claude/s17-BX6` from a fresh `origin/main`. BX5's last branch, `claude/s17-BX5c`, holds only
   documents (370's choices, this file, a fix to 367's record); it was sent to the coordinator to merge on 20 December 2026. Check it
   merged (`git log origin/main --oneline | grep -i "BX5\|370"`) before you start.
3. **Coordinator**: session `session_01R7sWUNPsiKFvPAykJM5BUT`. Report each finished batch to it with `send_message` (branch, commit,
   what changed, which checks ran); it squash-merges and runs the full walk and publishing. You do not publish.
4. **Next observation number**: BX's numbers reached 371; the cosmetics session CS1 uses 390 to 404 and may go on from there. The next
   free number below 390 is **372**. Confirm with `grep -n "^## Observation 37" docs/observations.md` before writing one.

## 2. How the owner wants the work done (unchanged since BX4)
- Every choice a selectable prompt (the question tool), the recommended option first; never a list of options in text.
- Before a visible change is asked: pictures made in the real page (Playwright, 393 wide, light and dark; people's names made up; never
  Norvelo's data in a picture or a file).
- Capture first in `docs/observations.md`, in the owner's words, with what a red mark shows; build on the owner's word. An imperative
  ("fix", "move", "Don't stop what you're doing ... fix these ... and then merge") has counted as the word.
- Light checks per change: `python3 -m unittest discover -s tests`, `python3 tools/tokens.py --check`, the walk blocks of the part touched
  (`node tools/check-block.js "<block's first comment>" "<next block's comment>"`), and a fresh `python3 -m engine build` equal to `site/`.
  Never the whole walk for one change.
- Merge `origin/main` into your branch before each report. No model names in commits or documents. No product name of another company
  anywhere (`tests/test_names.py` refuses them, also inside the owner's quotes): write "[phone]", "[tablet]", "[presentation program]"
  in a quote, and "phone", "tablet" elsewhere.
- Keep the repository clean (no scratch files, no pictures committed). Never ask for a secret. End each finished piece of work with
  next steps as a selectable prompt. Say when it is time for a new session, at a clean point.

## 3. Who owns what (the coordinator's split, 19 December 2026, from its messages to BX5)
- **BX (this line of sessions)**: the phone's and tablet's bar and everything under `PORTAL.phoneNav` (the tab bar, the home's narrow bar,
  the sheets and windows on a touch screen).
- **CS1, the cosmetics session** (`session_01R7sWUNfVKX4vTWLwR9gaAM`): the wide bar (a computer's), the Download window (its 391, 403), the
  home's and a presentation's page tools (401, 402), rails and fields (392, 400), logos (394). Do not change those; if a phone fix needs
  them, ask the coordinator first.

## 4. What BX5 built (all merged into `main`)
| Obs. | What the owner asked | What was built | Pull request |
|---|---|---|---|
| 365 | "a phone app's quality, not a web page's" | Four steps: the touch feel (keys press in, spring motion, sheets that follow the finger and flick away); pages that slide and a swipe from the left edge back "only where none exists"; the tab bar (Home, Dashboards, Slides, Settings); large titles and frosted glass bars. The owner allowed exceptions to the house rules HT4, HT5, HT8 and RL1b on a phone and tablet | #439, #440, #442, #443 |
| 367 | "Remember, what you're building should align with [tablet] also." Chosen: "Navigation has to be Same experience as on the phone, with the pixels and the width aligning to [tablet], but don't make tiles and icons too big"; "Touch screen to 1366" | `PORTAL.phoneNav` (a phone, or a touch screen up to 1366 wide) drives every phone rule; a tablet's sheet is at most 540 wide and centred | #444 (its title still says the old word; main's history is not rewritten) |
| 368 | Six faults on the owner's phone | Windows scroll; a show on a phone reads like the page read alone (full screen); New and Light/dark on the home's bar; bigger row icons; a tap away closes an empty search; the band's pencil shows for 4 s after a tap only | #445 |
| 369 | "move that add option to the top row ... move the title above" | A dashboard's Add on the top bar on a phone and a tablet (`#portal-railkey`), the title right under the bar | #446 |
| 371 | The home's top bar with logos (chosen "A: M and MADAV"), no kinds row (All by default), a long search, "a back arrow with the house theme tile format" on every window ("Back arrow always takes back to the previous screen from where it was navigated from") | `#portal-logo`, the row's kinds hidden, a long search field, a back key on every sheet and window | #452, #453 (follow-up: the bar fits with Back at 320; New's second tap closes its menu) |

Where the code is, step by step: `docs/records.md` 7n to 7r. The rules written: `docs/reference/ui.md` and `.claude/rules/ui.md` (365, 367,
368, 369, 371), `docs/reference/present.md` and `.claude/rules/present.md` ("A page presented on a phone"). The walk's checks: the
"BX4/BX5" block of `tools/check-served.js`.

## 5. What was learned (each with what proves it)
1. **The shell's parts share one scope**: a top-level `var` named like another part's function replaces it (`pgQuiet` replaced
   `PORTAL.shell.pages.make`; WIN1's Add a chart settled late). Guard: `tests/test_parts_names.py` `test_shell_names_are_declared_once`.
2. **`paintBar` runs before `PORTAL.shell` exists**: guard anything it calls (`PORTAL.shell &&`).
3. **`html` itself carries `.presenting`**: `html:has(.presenting)` never matches; write `html.presenting`, `html[data-presenting]`.
4. **A view never reads the document by id** (`tests/test_portal.py`): ask the shell for a seam (as `PORTAL.shell.barNewKey`).
5. **Deleted names are refused by substring** (`tests/test_frame.py` `GONE`): `portal-add` refused `portal-addkey`, hence `portal-railkey`.
6. **A phone widens its layout when a page moves sideways**: measure the width when the finger lands (the edge swipe's `W`), and clip
   overflow during the drag.
7. **A phone's browser cancels pointer events once it pans**: the edge swipe uses touch events; the walk sends them by CDP
   (`Input.dispatchTouchEvent`); `data-edge` on `<html>` stands for the installed app.
8. **In Playwright `hasTouch` alone matches `(pointer:coarse)` and `(hover:none)`**: the walk's touch contexts are phone-sized; tablet
   checks run at 820×1180 and 1180×820, a mouse check at 1024.
9. **With pages that slide, `route` runs inside the view transition**, after the bar's hashchange paint: the router sends `portal:route`
   at the end of `route` (`templates/shell/views.js`) and the bar repaints on it (`templates/shell/bar.js`). Anything on the bar that
   depends on the page shown must repaint on `portal:route`, not on `hashchange`.
10. **The theme's token names**: `engine/theme.py` parses the number after a prefix; `--du-spring` broke the build. The spring is
    `--spring-t` and `--spring-ease` (`themes/house.json` `motion.spring` 360, `springEase`).
11. **The page budget**: `tools/perf/budgets.json` `beforeAppKB` is 6530 (raised 6510 -> 6520 for 365, 6520 -> 6530 for 367 to 371, each
    reason in its "about"). Code before the first screen is measured by `tests/test_split.py`.
12. **An exception to the house rules** is written between `/* @sizes kept: <reason> */` and `/* @sizes kept end */` so
    `tools/tokens.py --check` accepts it; only where the owner allowed one (365's phone and tablet exceptions).
13. **Merging a squash-merged step**: `main`'s squash equals the branch's tree at that step; check with
    `git diff <step commit> origin/main --stat` (empty), take the branch's side, rebuild `site/`, and grep for conflict marks
    (`git grep -n "^<<<<<<<\|^>>>>>>>"`) before pushing: one merge left marks in `shell.css` and `check-served.js`.
14. **The walk's stand-in host** `portal.test` is routed by Playwright; the proxy's 403 notes about it are harmless. Do not ask for
    network access for it.
15. **A picture read twice under the same file name can show the old picture**: give each new screenshot a new name.
16. **Walk failures that are not BX5's** (they fail on `main` too, checked 19 December 2026): U16's phone block presses `#portal-edit`
    (hidden on a phone); "Under the pointer (HT8)" fails at "Both slides move".

## 6. What remains, in the owner's order
### 6a. Observation 370: a wide table's chosen row as one card (decided; not built)
- **The owner's words**: in `docs/observations.md`, observation 370 (Chargeback's "Break down by any dimension", a phone screenshot).
- **Decided (20 December 2026)**: "B: card with months drawn" and "Phone and tablet". The record ends "Not built yet: waiting for the
  owner's go-ahead": ask the owner once, as a selectable prompt, whether to build it now (recommended: yes).
- **What the card is**: while a table that scrolls sideways is filtered to one row (the owner tapped a row) and `PORTAL.phoneNav`
  matches, its tile shows that row as one card the width of the tile instead of the table: the row's name as the heading; the row's
  total large; the row's months drawn as small columns; then the row's other columns as lines (name left, value right); then each
  month as a line; a key "All rows" that takes the filter off and gives the table back. At rest the table keeps its sideways scroll
  (observation 356's "Keep sideways scroll"). A computer keeps its table.
- **Where to look (not yet read in full)**: tables are drawn by `templates/views/lib/explore.js` (line ~370, `tbl-wrap` > `table.tbl`)
  and by `templates/views/lib/kpihost.js` (line ~154), the page's filters by `templates/views/lib/widgets/tables.js` `tofilt`. The rule
  for KPI code is `.claude/rules/kpi.md` (one engine for every KPI; read `docs/reference/kpi.md` before changing it).
- **Picture**: BX5's picture was in its scratchpad and is gone; make a new one from the real page before showing the owner the result.
- **Checks**: the BX4/BX5 block, the KPI blocks touched, a new check of the card at 393 (light, dark) and at 820×1180.

### 6b. Observation 366: "Also figures from N dashboards" as one chip (decided; not built)
- Chosen (19 December 2026) "Fold into a count": the line reads "Also figures from 7 dashboards" as one chip; a click lists them, each a
  link as now. The line is drawn by `srcHere` in `templates/shell/documents.js` (the `small.src-from` with one link per source, `A.line`
  and `A.from` from `SRCS.acts`), placed by `templates/views/sheet.js` (line ~141) and `templates/views/home.js` (line ~2027).
- Since 367 the title row's tools are in the three-line sheet on a phone and tablet, so this is a computer's row. CS1 has since changed
  the page tools (401, 402: "page tools in the page"): ask the coordinator whether 366 is BX's or CS1's before building.

### 6c. Observations 361, 362, 364 (faults; the owner's order after 366)
- 361: a text's Note line ("Leads to > Note, 'A line under it'") is kept but shown nowhere when the page reads: show it under the text.
- 362: the basket's "Add to this dashboard" lands on a new "Main" tab: it should land on the tab shown.
- 364: Add a chart opens on the source used last: it should open on the dashboard being edited (plan step U2).

### 6d. Observation 363: ask first
Two questions drafted by BX4 (`docs/briefs/BX4-handoff.md` 5c): what a new text holds when typing starts; what a text beside a taller
tile does (the house rule "Tiles that stand side by side share their lines").

### 6e. Smaller things left
- The Help's phone scene (`templates/help/manual.json`, entry "phone-menu") draws no tab bar; its 4th step has a wait beat only.
- The full walk and publishing are the coordinator's.

## 7. Log
- 19 December 2026: 365's four steps, 367, 368 and 369 built and merged (#439 to #446).
- 19 December 2026: 371 built and merged (#452, #453); 370 captured and asked with pictures.
- 20 December 2026: 370's choices recorded; observation 367's record de-duplicated (a merge had left a two-line copy) and its heading
  and quote written with "tablet"; this file rewritten; `claude/s17-BX5c` sent to the coordinator; BX6 started.
