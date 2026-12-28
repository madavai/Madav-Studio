# Handoff: BX4, the owner's bug-fix session, to the session that follows it

Written by BX4 on 19 December 2026, on the owner's choice "New session" (asked: where the phone's feel, observation 365, is built; this
session had grown long). Every fact below was checked that day against `origin/main` at `f1e554f1` (#436), the branch
`claude/s17-BX4` at `4d589350`, `gh api repos/dtckit/dtckit/pulls`, `docs/observations.md`, `docs/records.md` or a run in a browser.

## 1. Start here
1. Read `CLAUDE.md`, this file, then `docs/records.md` (the owner's rule: every step begins by reading it and ends by bringing it up to
   date; BX4's work is its sections 7l and 7m), then observations 356 and 359 to 366 in `docs/observations.md`, and
   `docs/briefs/BX2-handoff.md` sections 4 and 5 (where the phone's code is, the traps met).
2. **Branch**: start from a fresh `origin/main`. Ask the coordinator first whether `claude/s17-BX4` (observation 360) has merged; if it
   has, take your own branch `claude/s17-<name>` from `main` (never push to `main` or the shared branch).
3. **Coordinator**: section 17, part 8, `session_01R7sWUNPsiKFvPAykJM5BUT`. Report each finished batch with `send_message`; it merges.
4. **Next observation number: 367.**
5. Give the owner the status as a table (observation 351), then follow section 5 below.

## 2. How the owner wants the work done (as BX2's handoff section 2, unchanged), and what BX4 added
- Every choice a selectable prompt, the recommended option first; say what will be visible before building; capture first, build on
  the owner's go-ahead; end every finished piece with next steps as a selectable prompt; a status report as a table.
- The owner sends screenshots and works from a phone. Observation 365: "I need [a phone maker's app store] kind of quality not just web
  quality". No product name of another company in code, checks or documents: write "[phone]" or "[a phone maker's app store]".
- Light checks per step (BX2's brief): the unit tests, `python3 tools/tokens.py --check`, the walk blocks of the screens touched, a
  fresh build equal to `site/`; merge `origin/main` before each report; **do not publish**; no model names in commits or documents.
- When the owner asks for a mock, BX4 made it in the real page (Playwright, the view's shadow root given a stylesheet and a few
  elements, real data, made-up names for people), screenshots at 393 in light and dark, sent with `SendUserFile`. It was well received.

## 3. What BX4 did
| Obs. | About | State |
|---|---|---|
| 359 (a) | Redo back on a phone's editing-screen top line; the name hides at 340 and narrower | Merged, #436 (`f1e554f1`) |
| 359 (b) | Every window rising from the foot on a phone: the grabber, a swipe down shuts it by its own Close, else Escape | Merged, #436 |
| 359 (c) | Properties on a phone a low sheet (34dvh), tapped or pulled up over the slide; the slide 337 wide at 393 (was 205) | Merged, #436 |
| 359 (d) | Wide tables on a phone: the owner saw a mock and chose "Keep sideways scroll" | Nothing to build |
| 360 | A dashboard with live tiles of other file dashboards drew its first tab once per live tile (Norvelo's Executive overview 8 times, 24,908 px) | Built, pushed `claude/s17-BX4` at `4d589350`, sent to the coordinator; not merged when this was written |
| 361 to 364 | The Norvelo session's other findings (section 5c) | Captured; the owner's order puts them after the phone's feel |
| 365 | A phone app's feel: the owner chose all four parts | Captured; next (section 5a) |
| 366 | A title row with many sources runs over the tabs; the owner chose "Fold into a count" | Captured, chosen, not built (section 5b) |

How each was built and measured: `docs/records.md` 7l (359) and 7m (360).

## 4. What was learned (each with what proves it)
1. **One swipe and one grabber exist now**: `PORTAL.phoneSheet.swipe(card, grip, o)` and `PORTAL.phoneSheet.grab(card, o)` in
   `templates/shell/head.js`; the sheets, every window (one watcher of `document.body`) and the editing screen's Properties use them.
   The phone's feel (a flick, a spring) belongs in `swipe`, once, never per window.
2. **A press that drags must `preventDefault`** on pointerdown: without it a first drag selected words in the card and a second press
   on the selection started the browser's own drag, a pointer cancel (records 7l).
3. **With pointer capture on the card, a child gets no click**: a tap on the grabber is told by the release (`o.drop(d, t)`, `|d| < 6`).
4. **A window's card is a grid** (`.pz-card` rows `auto auto 1fr auto`): anything added in its flow takes a row; the grabber stands
   absolutely over its top (`.pz-back>.pz-card{position:relative}` on a phone).
5. **A draw inside a draw** (observation 360): `PORTAL.sheetWake` (`templates/views/sheet.js`) draws another dashboard and then the
   shown one again, synchronously, from inside a tile's drawing. `PORTAL.kpiHost.page`'s draw now refuses to start inside itself
   (`ST.drawing`). Anything else that draws a page from inside a tile can meet the same.
6. **The page's size budget is tight**: `tools/perf/budgets.json` `page.beforeAppKB` was raised 6500 -> 6510 by 359 (its reason in
   "about"); after 360 the page stands at 6,501.41 KB. The build shrinks comments away, so only code and styles count. The phone's
   feel will add code before the first screen: measure with `tests/test_split.py` and say any raise, with its reason, to the coordinator.
7. **Reproducing with the Norvelo data**: `git show origin/claude/fictional-data:sample/fictional/showcase/workspace-backup.json`
   (26 MB) into the scratchpad; in Playwright route `https://portal.test/**` to `site/` files and `/backup.json` to that file; on
   `#home` run `await PORTAL.workspace.write(await (await fetch("/backup.json")).json())`, reload, open `#page-9cwkbcn6` (the
   Executive overview). The proxy's note that `portal.test` is not allowed is harmless: the route answers it.
8. **`tools/check-block.js "<a>" "<b>" <file>` takes another site**: `git archive origin/main site | tar -x -C <dir>` and pass
   `<dir>/site/index.html` to see whether a failure is the branch's or `main`'s.
9. **Shell**: a variable set inside one `( … ) &` job is not seen by the next job; set it before (`export S=…`).

## 5. What remains, in the owner's order
### 5a. Observation 365, a phone app's feel (next; the owner chose all four)
Before building: show the owner pictures of each part (made in the real page at 393, light and dark) and ask its open questions as
selectable prompts; then build each as its own step, checked and reported. The parts and the questions BX4 saw:
1. **Touch feel**: keys press in under the finger; sheets and windows follow it with a spring and close on a quick flick (today:
   distance alone, past a third); no grey tap flash (`-webkit-tap-highlight-color`), no words selected by a long press on controls, no
   zoom on a double tap (`touch-action: manipulation`), the page never bounces behind a sheet (`overscroll-behavior`). **Ask**: the house
   rule HT8 (`.claude/rules/ui.md`: "a hover or a press ... nothing lifts, glows, grows, moves") forbids a key that presses in, and HT5
   allows only 120 and 200 ms with `var(--ease)`: is the phone the owner's exception (as the chart's parts are), and may a spring be a
   third motion token?
2. **Moving between pages**: a page slides in from the right, back slides it away; a swipe from the left edge goes back. **Ask**: a
   phone's browser already swipes back through the history (the app's pages are addresses), but an app installed on the home screen
   has no such swipe: everywhere, or only where the browser gives none?
3. **Bottom tab bar**: the main places within thumb reach; the top keeps the page's name and the three lines. **Ask**: which places
   (BX4's offer was Home, Dashboards, Presentations, Settings; Dashboards and Presentations are today the home's kinds, so each needs a
   page or a filtered home), where the pill Add stands with a bottom bar, and that it hides while editing, presenting and in a
   downloaded file.
4. **Large titles, glass bars**: a page's big title shrinks into the top bar as the page scrolls; the bar and the sheets frosted glass.
   **Ask**: the house rule HT4 ("no sheen") and RL1b (plain panels, the pill alone tinted glass): the owner's exception on a phone?
### 5b. Observation 366 (chosen "Fold into a count", not built)
On a dashboard with figures from many dashboards the title row's line "Also figures from: …" (`PORTAL.shell.pages.here`, placed by
`templates/views/sheet.js` before the page's actions) becomes one chip "Also figures from 7 dashboards"; a click lists them, each a link
as now. Its place in the order was not asked: ask the owner (it is small and in the same place as 360).
### 5c. Observations 361 to 364 (after the phone's feel, the owner's order)
- 361: a text's Note line ("Leads to > Note", "A line under it") is kept but never shown when the page reads: show it.
- 362: the basket's "Add to this dashboard" puts the pieces on a new "Main" tab: put them on the tab shown.
- 363: ask first (BX4 drafted, never shown to the owner): a new text from the insert bar, "Empty, cursor in it (Recommended)" (a grey
  hint "Your text" gone at the first letter) or "Words chosen"; a text beside a taller tile, "Click anywhere types (Recommended)" (the
  shared row height kept, a click anywhere in the tile types at the end), "Words in the middle" or "As tall as its words".
- 364: Add a chart opens on the source used last: open it on the dashboard being edited (plan step U2).

### 5d. Not this session's
- The full walk and publishing (BX2's brief). The coordinator was told: U17's check "on a phone, in the dark face and in French, the
  control beside the Upload stands in the page …" fails on `main` too (`{"in":false,"t":"Dossier"}`), probably since observation 358.
- BX2's handoff 6b: "every icon centred" and "nothing colliding" on a phone were never measured; offered to the owner, not chosen yet.
