# 440 build document · A dashboard's tabs on their own row; the tools that do not fit in a ⋯ menu

Worker for observation 440 of section 17 (part 9), on `claude/s17-440` (made from `origin/main` at `958417d`). Coordinator:
`session_01Axkzwa9QKeJzBVSHkBQuX4`. Decisions 5000 to 5019. A bug fix: merged as soon as its targeted checks pass.

## The owner's words (20 December 2026, `docs/observations.md`, observation 440)
- "I think tabs and right column icons are overlapping. Let's move tabs as a row below the title. Below tabs will be filters for
  that tab, and the icons stay in the same row as the title."
- Chosen: the filters **"Same filters, moved"** (the page's one row of filters under the tabs, filtering every tab alike); many tabs
  **"Wrap to a 2nd line"** (every tab always visible, no sideways scroll); a narrow window **"Move icons under three dots with more
  options."** (the icons that do not fit on the title's row go into a ⋯ menu at its right end, in place of the words giving way or a
  sideways scroll); where **"Every dashboard"** (title and icons on top, then the tabs when there are any, then the filters).

## Where things are
- The head: `PORTAL.kpiHost.head` (`templates/views/lib/kpihost.js`): `.xp-head > .xp-headmain > [.xp-titlerow > [.xp-title, .xp-top], filters]`.
- The tabs' strip is moved up by `tabsUp` and the looks' row by `looksUp` (`templates/views/lib/widgets/kpi.js`), into the title's row
  until now (PT1's one row, observation 304; DT1, observation 233; OL-3d's looks after the tabs).
- The page's tools: `.xp-top > .sm-acts` (the view's: a file's Save as, Sources, Remove; Upload, Folder, Drive) and `.wg-toolrow`
  (`lineRow` and `toolsUp`, `templates/views/lib/widgets/heads.js`: Play, Read it to me, Follow, A lens, Dive in, Tell it as a story,
  the page's Upload, Folder and Drive, "N lines").
- Their look: `templates/styles/portal.css` lines 2040 to 2066 (PT1, PHN3a); a phone and a touch tablet hide `.xp-top` and its buttons
  are keys of the bar's three-line sheet (`bmFill`, `templates/shell/bar.js`; `portal.css` around 3456).
- The one three dots: `PORTAL.headDraw.dots(node, c)` (`templates/views/lib/widgets/headdraw.js`): the ⋯ and its menu by the one menu
  rule (`.mn`, `.mn-r`), entries drawn by the caller (`el`).
- Running beside: S19 (`claude/s17-S19`) changes `explore.js` (an empty page's title row gets its own Upload, Folder, Drive), `bar.js`
  `say`, `portal.css` 1052 to 1089 and the PT1 block's phone check in `tools/check-served.js`: other lines than this build's.

## Order of work
1. The tabs (and a dashboard's looks after them) on a row of their own, `.xp-tabrow`, under the title's row and over the filters;
   the strip wraps to a second line; phone the same.
2. The title's row: the title and the tools on one line that never wraps; the tools that do not fit go, from the right end, into a
   ⋯ (the one three dots, `PORTAL.headDraw.dots`) at the row's right end; a row of its menu presses the tool itself; the title keeps
   its words up to half the row before a tool folds; "N lines" folds last. A phone and a touch tablet unchanged (the sheet).
3. The walk's checks of the title's row brought to the new rule (U1's tabs, DT1, OL-3d's looks); a new block "440".
4. Rules (kpi.md, pages.md, ui.md and their references), Help (the ⋯ in three languages), the word in `languages.js`.
5. Build, unit tests, tokens, the blocks, screenshots; merge `origin/main`; report.

## Progress
- [x] 1. The tabs' row
- [x] 2. The ⋯ of the title's row
- [x] 3. The walk's checks
- [x] 4. Rules, Help, words
- [x] 5. Checks, merge, report

## Decisions
- 5000: the tabs and the looks' row stand in `.xp-tabrow`, a row of the head of its own (the DOM in reading order: title, tools,
  tabs, filters), not the title's row reordered by the stylesheet, so the keys and a screen reader meet them in the order they are seen.
- 5001: on a phone the tabs wrap too (they scrolled inside their strip before): "every tab always visible" holds on every dashboard;
  the rest of a phone's head is PHN3a's (the title whole, the page's tools keys of the three-line sheet, no ⋯).
- 5002: the title keeps its words up to half the row (`max-width:50%`, it never shrinks below that); the tools fold from the right end,
  the count of lines last; what was just done (the note, Undo, its way there) never folds and gives way by its words first (a long
  French Undo folded every tool before).
- 5003: a folded tool stands hidden under the ⋯ (`[data-fold]`: absolute, at the ⋯'s place, `visibility:hidden`), so whatever opens
  under its button (a menu of the engine, a way of Bring in) opens under the ⋯, with no change to any tool.
- 5004: the ⋯ is `PORTAL.headDraw.dots` (the tile's own three dots and its menu by the one menu rule), given the house's tool button
  (`btn sh-tool ico`) and the name "More options" (`languages.js`: Plus d’options, Más opciones); no second menu.
- 5005: the tabs' rename and remove keys in the tabs' row are a tab's height, so the strip stays one control high (they stood clipped in
  the old fixed-height strip).
- 5006: the Help: `dash-tabs` says the tabs stand under the title and wrap, `dash-look-row` the looks on the tabs' row, `dash-play` the ⋯
  More options on a narrow window (three languages); no new entry (nothing new a user sets out to do).

## Seen, not mine (on main as well)
- PT1's phone check ("the title's row ... scrolls sideways inside itself") fails on main since PHN3a; S19 brings it to the sheet.
- U16's "home at 390" check fails and its block stops at `#portal-edit` (hidden on a phone) on main too.
- An empty tab's "No KPIs in this tab yet" box stands one column narrow at 641 and 390 (on main too).
