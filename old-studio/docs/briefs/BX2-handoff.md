# Handoff: BX2, the phone's focus session, to the session that follows it

Written by BX2 on 19 December 2026 (its second handoff of that day; the first, about observation 355, is in this file's git history), on
the owner's word: "Let's start moving all your learnings, observations, changes, and remaining steps into a handoff document, clearly in
a new session. Don't do that based on your memory, but with clear details in a document."

Every fact below was checked on 19 December 2026 against `origin/main` at `69d3ff5e`, the pull requests (`gh api repos/dtckit/dtckit/pulls`),
`docs/records.md`, `docs/observations.md`, the git log, or a run in a browser that day. A fact that could not be checked says so.

## 1. Start here
1. Read this file, then **`docs/records.md` whole**: the step-by-step record of the phone work. The owner's standing rule for it (19 December
   2026): "I want you to document everything in records.md so that it's not stored in your memory, context gets lost, and hallucination
   begins. Every new step begins by reading these details." Then `CLAUDE.md`, BX2's brief
   (`git show origin/claude/charming-clarke-hi2dzl:docs/briefs/BX2.md`) and observations 355 and 356 in `docs/observations.md`.
2. **Branch**: start from a fresh `origin/main`.
   - `claude/s17-PH` (the phone work) equals `origin/main`: `git diff origin/main origin/claude/s17-PH` is empty.
   - `claude/s17-BX2` is far behind `main` (128 files differ): renew it from `origin/main` before using it, or take the branch the
     coordinator names.
3. **Coordinator**: section 17, part 8, `session_01R7sWUNPsiKFvPAykJM5BUT`. Its message of 19 December 2026 (07:50 UTC): "you report to me
   now". Part 7 (`session_01R7sWUKHxBW1P1xPdN2qBz7`) is closed and said so. Report with `send_message` to part 8; it merges.
4. **Next observation number: 359** (358 is BX2's, section 3a-2; before it: The coordinator, same message: "Observation 357 is taken (the owner's minimum worker model); your next
   number is 358." `docs/observations.md` on `main` ended at 356 then; 357 is the coordinator's).
5. Give the owner the status as a table (observation 351), then ask the open questions of section 6 as selectable prompts.

## 2. How the owner wants the work done (gathered in BX2)
- `CLAUDE.md` "How the owner works with Claude" holds for everything.
- Observation 351: "Always give me a status report in table format on what is completed, what that issue is all about, and what is pending".
- "Only do the task I asked" (18 December 2026, on observation 353).
- `docs/records.md`: every step begins by reading it and ends by bringing it up to date (above).
- "Make sure to align with the Madav house theme design during your build" (19 December 2026): the house's own objects and tokens only
  (`.claude/rules/ui.md`, observation 294); no new kind of object.
- Merging: "Coordinator merges each" (19 December 2026, chosen): push the step, report it, the coordinator merges it after its checks.
- BX2's brief: light checks (the unit tests, `python3 tools/tokens.py --check`, the walk blocks of the screen touched, a fresh build equal to
  `site/`); merge `origin/main` before pushing; no model names in commits or documents; never push to `main` or the shared branch; no
  pull request; **do not publish**; never ask the owner for a password, token or secret.
- No product name of another company in code, checks or documents (`.claude/rules/everywhere.md`): the owner's words are written with
  "[phone]" in place of a maker's name.

## 3. What is done (all merged into `main`)
### 3a. Observation 356, the app on a phone (plan PHN1 to PHN8)
The owner's words, the choices and the plan are in observation 356; how each step was built, measured and checked is in
`docs/records.md` section 7 (the subsection named in the last column).

| Step | What the owner sees on a phone (640 points wide and narrower) | Pull request, `main` commit | Records |
|---|---|---|---|
| PHN1 | The bar: the mark, Back, the page's whole name, one three-line button; its sheet from below with every tool as a key with its name ("This page", then "The app"); the pill Add under the bar | #419, `fb383726` | 7a |
| PHN2 | One Filters button with its count; one sheet with a row per filter, a filter's list inside it, the keyboard only on Search | #423, `f2458021` | 7b |
| PHN3 | A dashboard: the title whole, the tabs under it; a tile's whole title and one ⋯ opening the sheet; figures over the columns only on the first, last and highest; a tapped figure's card inside the tile with "Show only this" | #424, `52e744d1` | 7c to 7e |
| PHN4 | The home: the compact band (logo and name on one line, the picture smaller, its pencil in the corner); search, views and New in one row | #425, `51e800c9` | 7f, 7g |
| PHN5 | A presentation: no "Your documents" row; the show's bar of full keys (Back, the count, Next, Play, Full screen, ⋯, Leave), its other tools in a sheet | #425, `51e800c9` | 7h |
| PHN6 | Every window rises from the foot, 8 points from the edges, nothing cut (Download, Settings, Everything on this dashboard, Actions and decisions, Review, the Presentation window, Bring in); the Help's chapters four to a row | #426, `3607bdef` | 7i |
| PHN7 | The editing screen: the top line Back, name, Undo, Properties, ⋯, Done (the ⋯ holds the rest: the page's actions, Preview, Redo, Rulers, Grid, Sample content, Help); the insert bar folds into More (its sheet holds the rest and a slide's zoom); nothing scrolls sideways | #427, `9538e138` | 7j |
| PHN8 | The Help's entry "Use the app on a phone" with a phone demonstration; every page measured on three phones; the Operational KPIs head fixed; the back link and a card's Open link a finger's reach | #428, `69d3ff5e` | 7k |

### 3a-2. Observation 358 (after the handoff was first written, 19 December 2026)
Filters on a phone's top row (a funnel key with its count), Back alone on a phone's bar (Forward in the sheet), the home's search as a
key that opens the field across its row, the template window no longer taller than a phone shows. Built on `claude/s17-PH`; its state
(pushed, merged) is in `docs/records.md` section 7l and the plan table; the next observation number is then 359.

### 3b. Earlier BX2 observations (all merged; checked in `git log origin/main`)
| Obs. | About | Pull request |
|---|---|---|
| 339 (b) | Bring it to life both ways | #390 |
| 340, 341, 342, 343, 345, 346 | Upload out of the top bar; a chart's head as icon tiles; Ideas and Bring it to life as head tiles; a shape's plus; a block's form grid; a picture cut in half | #374 |
| 344, 347 | The Hand; building a step by ticking tiles | #378 |
| 348 | A dashboard presented fits the screen | #376 (step DP2) |
| 349, 350 | A downloaded dashboard file shows and plays what the app shows; its bar | #373 (step DF1) |
| 351 | A status report as a table | a working rule |
| 352 | The Hand typed and charts reacted (fixed); the Hand is slow (given to the speed work, PF2, first part merged) | #386; #395 |
| 353 | The band's picture takes an HTML logo | #388 |
| 354 | Bring in's Upload, Folder, Drive as rail chips | #386 |
| 355 | One head and one eye list for the app and the file (HD1); the file's own "Split by" list deleted (batch 6) | #397; #405 |

## 4. Where the phone's code is (one component per thing)
- **The width**: a phone is 640 points wide and narrower everywhere in the code (`NARROW` in `templates/shell/bar.js`, the CSS blocks). The
  text of observation 356 says "760 and narrower" for the bar; the code and the rule files say 640.
- **The one sheet from below**: `PORTAL.phoneSheet(o)` and its key maker `PORTAL.phoneSheet.key(src, { shut, icon, mine })`, both in
  `templates/shell/head.js`; its look `.bm-*` in `templates/shell.css` ("the phone's menu"). Every phone sheet uses it: the bar's menu, a
  page's Filters, a tile's ⋯, the show's ⋯, the editing screen's two sheets. Never a sheet of its own.
- **The bar**: `PORTAL.barplan.plan({ narrow: true })` (`templates/barplan.js`, checked by `tools/check-barplan.mjs` part 5); the button
  `#portal-menu` and `bmOpen`, `bmFill`, `bmShut`, `barAnchor` in `templates/shell/bar.js`; `placeMenu` in `templates/shell/settings.js`.
- **A dashboard**: `PORTAL.kpiHost.phone()`, `phoneFilters`, `tapCard`, `tapOn`, `seek` in `templates/views/lib/kpihost.js` (`tipOn` also in
  `lib/explore.js`); the tile's ⋯ sheet in `templates/views/lib/widgets/headdraw.js` (`dots`, `rows`, `sheetOpen`); the figures' `v-key` in
  `widgets/forms.js`; the phone block of `templates/styles/portal.css`.
- **The home**: `phoneBand` in `band()`, `templates/views/home.js`.
- **The show**: `#pz-moreb`, `.pz-keep` in `templates/present/show.js`.
- **Windows**: `templates/shell.css` block "windows on a phone" (before the one head and one card, HT9, which stays last).
- **The editing screen**: `sheetOf`, `phoneMore`, `phoneInsert`, `E.phmB` (`#ed-phm`) in `templates/editor/screen.js`; `fitBar` given the
  screen's width on a phone; `templates/shell.css` block "the editing screen on a phone".
- **The Help**: the entry `phone-menu` in `templates/help/manual.json`; the scene `phone` in `templates/helpview.js` (its spots listed in
  `tools/check-help.mjs`); its look in `templates/shell.css` ("the Help's phone scene"); `tests/help_steps.json` PHN1, PHN2, PHN6 true.
- **Rule files** (each step wrote its rule in both): `.claude/rules/` and `docs/reference/` for `ui.md`, `kpi.md` (the rule file is at its
  199-line limit), `pages.md`, `workspace.md`, `present.md`, `editor.md`.

## 5. What was learned (traps met, each with what proves it)
1. **A merge can leave conflict marks.** A push (`c3917b45`) carried marks in `templates/shell/bar.js` and `templates/views/lib/kpihost.js`
   because the list of conflicted files had been cut short; the page did not start (records 7e). After every merge: list every conflicted
   file whole (`git diff --name-only --diff-filter=U`), `git grep -n -E '^(<<<<<<<|>>>>>>>|=======$)' -- templates tools docs engine tests
   site/index.html .claude`, check the joined scripts (`python3 -m engine.parts shell.js > x.js; node --check x.js`, the same for
   `present.js` and `editor.js`), and try the page on a phone before pushing. A conflict in `site/` (often `site/sw.js`) is settled by
   building again; a conflict in `docs/records.md` with `main` has so far been the same file one step older.
2. **One name per component.** `PORTAL.sheet` is already the spreadsheet download, so the phone's sheet is `PORTAL.phoneSheet`;
   `tests/test_core_engine.py` (rule b) fails when a `PORTAL.x` is assigned in two files (records 7b).
3. **The theme's own name never stands in a script or a stylesheet**, comments included (`tests/test_theme.py`).
4. **The row fitter writes inline styles.** `PORTAL.rowfit` puts `flex-wrap: nowrap; overflow-x: auto` on a row it fits (`rf-scroll`), so
   a phone's rule that wraps a row needs `!important` (a window's foot in PHN6, the Ops KPIs head in PHN8).
5. **A grid track grows to its widest word.** A list or a field in a grid needs `grid-template-columns: minmax(0,1fr)` on a phone, or it
   runs past its box (the Presentation window's rows, PHN6; Upload a picture in a slide's panel, PHN7).
6. **The editing screen stands at z-index 90**, its menus at 130, the phone sheets at 60 and 61: a sheet opened from the editing screen
   stood behind it until `html:has(#ed.in) .bm-veil{z-index:131}` and `.bm-sheet{z-index:132}` (PHN7).
7. **A touch screen must not focus the first key** of a sheet, or it looks chosen; Escape still shuts a sheet through a document listener.
8. **Walk checks press bar buttons a phone no longer shows.** Since PHN1 a phone's bar shows only the mark, Back, the name and the three
   lines; checks that pressed `#portal-edit`, `#portal-settings` or the eye icon on a phone did nothing or timed out. Mended so far: U7,
   U9, U14, H1, "Slides on the canvas", OL-3c, U5, DS1, the looks' row (OL-3d), N10, U15c, Arrange Home Page, AF-F, "a downloaded HTML
   presentation", HW1, N5, DT1, U2, RL1's message, and the walk's helper `SL_EDIT` (it opened nothing on a phone); the eight pencil blocks
   U1, U2, U3, U4, U3b, U15b, LD1, OL2 press the pencil from the sheet and pass. A block not yet run on a phone may still press a hidden
   button: the full walk finds them.
9. **Comparing with `main`**: a failure is this session's only if it passes on `main`; run the same block in a worktree of `origin/main`
   (`git worktree add <dir> origin/main`, build there, run `node tools/check-block.js` there).
10. **Long block runs**: a background command stops at the timeout it is given; six blocks in one run given 600 seconds were stopped
    after the first passed. Give several blocks a longer timeout, or run them in two or three runs side by side.
11. **The Help's guard**: a step marked true in `tests/help_steps.json` needs an entry whose `step` or `also` names it; every spot a beat
    names must be drawn by its scene and listed in `tools/check-help.mjs`; Getting started's first two entries must stay "the-manual" and
    "panel-head"; run `node tools/make-guide.mjs` after changing the manual.
12. **The view stylesheet and the document stylesheet are apart**: views live in shadow roots styled by `templates/styles/portal.css`; the
    bar, windows and sheets stand in the document, styled by `templates/shell.css`. A measuring script must look into shadow roots.

## 6. What remains
### 6a. Questions for the owner (ask as selectable prompts, the recommended option first; build nothing before the answer)
1. **A dashboard's wide table on a phone** (asked at the end of BX2, no answer yet): it scrolls sideways inside its tile, as a
   spreadsheet's does (Chargeback, Projects, People: 12 to 19 columns, 1078 to 1905 points wide; the heat maps about 650). The other
   way: one card a row on a phone.
2. **Redo on a phone's editing screen** (my choice in PHN7, not asked): it moved into the ⋯ sheet; Undo stayed on the line. The owner may
   want it back on the line.
3. **A grabber and a swipe down on every window** (PHN6, not built): the phone sheets have them; the windows rise from the foot like a
   sheet but close by their × (each window shuts by its own code, so a swipe needs each window's own way to shut).
4. **A slide in its editing screen on a phone is small** while the Properties sheet is open: measured 19 December 2026 on the slide
   "Overview", 126, 205 and 275 points wide at 320, 393 and 430 (the sheet takes the lower half). PHN7's plan said "the slide fitted": it
   fits, but small. A choice for the owner (for example the Properties sheet lower until it is pulled up); not built.
5. **The review**: the owner chose "the owner reviews on the preview when back". Ask the coordinator whether the preview carries #428
   (see 6c) before saying it is ready.

### 6b. Not measured by PHN8, though its plan names it
PHN8 measured, on every route at 375, 393 and 430 on a touch phone: what scrolls sideways, what runs past the screen, what is under 44 in
the first screen (the appendix). It did **not** measure "every icon centred" (within 0.5 points) or "nothing colliding"; those were looked
at in screenshots only. A measuring pass for them remains.

### 6c. Not this session's, by BX2's brief
- **The full walk** of the day and fixing what it finds: the coordinator's (or the session it names).
- **Publishing**: "do not publish". The preview, https://claude.ai/artifact/47MzE94sxURLDDhhkJiwaS, was last updated on 19 December 2026
  (the artifact list); by whom and from which commit is not known to this session.

### 6d. Kept as they are on purpose
- On the Organization pages, the leadership chart (`#fit`), the RACI matrix (`ra-scroll`) and the benchmark and maturity charts
  (`bm-scroll`) scroll sideways inside their card with their own line "Swipe sideways to see the whole chart" (an earlier choice).
- On the Organization pages a section's own controls (sub-navigation 26 to 32 high) and the leadership chart's people are a slide's own
  sizes, kept.
- Controls under 44 that stand inside a row of 44 (a dashboard's tabs, the home's choices) follow the house rule "a button inside a row of
  buttons is the row less its insets".

### 6e. Failures seen on `main` too (not from the phone work; whether they still fail today was not checked)
- OL0's block: "Open shows the Admin Control window", "the rail closes up at once"; RL1's block: "Shapes switched off in Admin Control:
  the rail shrinks at once" (on `main` `51e800c9`, the same widths 751 and 832). On `main` RL1's phone part could not open the editing
  screen at all; since `SL_EDIT` was mended it passes.
- HT8: "A canvas slide in its files" (two checks); Recipes: "the insert bar at 1440 ... ten chips at 64"; Spotlight: "Y3: with reduced
  motion it stands at the middle at once" (on `main` `7fe58135`).

## 7. Appendix: how the phones were measured (PHN8)
The scripts lived in the session's scratchpad, which goes with the container; this is the method, written again without device names.
Serve the built site with `python3 -m http.server 8765 --bind 127.0.0.1 -d site`, then run with Node and the installed browser library:

```js
// every route at three phone sizes on a touch screen: what scrolls sideways, what runs past the screen, what is under 44 in the first screen
const { chromium } = require("playwright");
const SIZES = [[375, 667], [393, 660], [430, 740]];
(async () => {
  const b = await chromium.launch(), out = {};
  for (const [w, h] of SIZES) {
    const ctx = await b.newContext({ viewport: { width: w, height: h }, isMobile: true, hasTouch: true, deviceScaleFactor: 1, colorScheme: "dark" });
    const p = await ctx.newPage();
    await p.goto("http://127.0.0.1:8765/index.html#home"); await p.waitForTimeout(2500);
    const routes = await p.evaluate(() => PORTAL.shell.routes);
    for (const r of routes) {
      await p.goto("http://127.0.0.1:8765/index.html#" + r); await p.waitForTimeout(2600);
      (out[r] = out[r] || {})[w] = await p.evaluate(() => {
        const W = innerWidth, H = innerHeight, all = [];
        const walk = (root) => root.querySelectorAll("*").forEach((n) => { all.push(n); if (n.shadowRoot) walk(n.shadowRoot); });
        walk(document);                                                    // the views stand in shadow roots
        const up = (n) => n.parentElement || (n.getRootNode().host) || null;
        const shown = all.filter((n) => n.getClientRects().length && getComputedStyle(n).visibility !== "hidden");
        const name = (n) => n.id ? "#" + n.id : n.tagName.toLowerCase() + "." + String(n.className).split(" ")[0];
        const clipped = (n) => { for (let a = up(n); a && a !== document.documentElement; a = up(a)) { if (/(auto|scroll|hidden|clip)/.test(getComputedStyle(a).overflowX)) { const q = a.getBoundingClientRect(); if (q.right <= W + 1 && q.left >= -1) return true; } } return false; };
        return {
          page: document.documentElement.scrollWidth > W + 1,
          rows: shown.filter((n) => /(auto|scroll)/.test(getComputedStyle(n).overflowX) && n.scrollWidth > n.clientWidth + 2 && n.clientWidth > 40).map((n) => name(n) + " " + n.scrollWidth + ">" + n.clientWidth),
          past: shown.filter((n) => { const q = n.getBoundingClientRect(); return q.width && q.height && (q.right > W + 1 || q.left < -1) && !clipped(n); }).map(name),
          small: shown.filter((n) => n.matches("button, a[href], input, select, [role=button], [role=tab], [role=switch]")).filter((n) => { const q = n.getBoundingClientRect(); return q.width && q.top < H && q.bottom > 0 && (q.width < 43.5 || q.height < 43.5); }).map((n) => name(n) + " " + Math.round(n.getBoundingClientRect().width) + "x" + Math.round(n.getBoundingClientRect().height)),
        };
      });
    }
    await ctx.close();
  }
  console.log(JSON.stringify(out, null, 1)); await b.close();
})();
```
- A page's tools on a phone are reached the way a person does: `#portal-menu`, then `#portal-menu-sheet .bm-t[data-for="<the bar button's id>"]`.
- The editing screen on a phone: open it from the sheet's pencil key (`data-for="portal-edit"`); its sheets are `#ed-phm-sheet` (the ⋯) and
  `#ed-insert-sheet` (the insert bar's More).
- Look at the screenshots too (light and dark, 393): a script does not see a title squeezed beside its tabs until it measures that row.
