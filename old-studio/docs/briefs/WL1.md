# WL1: what the first screen never uses comes after it (the worker's brief)

Written 23 December 2026 by the data build's fifth coordinator (`session_01AxkzwaS5fEBkp1SgDSqFz3`), agreed with section 17's
coordinator (its files are touched here; its running steps change none of this order). Decisions 9370 to 9375. Branch
`claude/da-wl1`. Read `CLAUDE.md`, `AGENTS.md` (your role: worker), `.claude/rules/build.md` (plan steps PF6, PF6b) with their text in
`docs/reference/build.md`, `.claude/rules/viewer.md`, `.claude/rules/checks.md`; `engine/build/split.py`, `slice.py`,
`tests/test_split.py`; `docs/briefs/PF6b-build.md`.

## Why

What must arrive before the app's first screen (`beforeAppKB` of `tools/perf/budgets.json`) measures about 6,588 KB of the 6,600 the
owner allowed on 23 December. The next steps of the table engine need room, and a third raise is not the way: what the first screen
never uses comes after it, as the Help does since PF6b.

## What to build

1. **The downloaded file's viewer first**: the text block `viewer-src` (about 293 KB, `templates/shell.html` near line 285) is read only
   when a file is written. It stands after `shell-app`. Everything that asks whether it is there (`viewable`, `viewParts`, `viewSpec`
   and the rest: `templates/shell/settings.js`, `views.js`) must answer the same while the page is still arriving: Download is offered as
   before, and pressed early it waits for the block, then writes the file.
2. **Then the scripts the first screen never asks**, one at a time, each only if the checks below hold: `shell-deckfile` (125 KB: only
   when a presentation file is written), `shell-deckin` (19), and of those section 17 measured as drawing the home with no fault when
   moved: figart, phrase, camera, spotlight, ideabox, drive, sketch, livecode, stickers, bringin, chooser, dive, anywhere, eyelist.
   `shell-review`, `shell-storytell` and `shell-follow` leave the app in section 17's cleanup: leave them. `shell-icons` stays (the first
   screen draws icons). A script that another reads as it runs keeps its place after that one. Stop when about 400 KB are won or when
   the next one needs more than a waiting ask.
3. **One rule for "not here yet"**: boot's `PORTAL.late` is grown (or a sister of it) so that a first press on something whose script
   has not arrived waits for it and then does what was pressed, once; never a press that does nothing, never a fault in the console.
   One rule asked by every place, not a guard in each.
4. **The one file, the downloaded file, the offline copy and another company's page hold the same**: in the one file everything stands in
   the page in the new order; a downloaded file carries what it carried, byte for byte where it did not name the order.
5. **The ceiling comes down to what is won**: `beforeAppKB` is set to the new measure plus 200 KB, so the room is known and guarded; the
   floor `afterAppKBMin` up likewise; the sentence of the budget says it.

## Checks

- `tests/test_split.py` grown: what stands after the shell, in the one file and at the web address alike.
- In the browser, over a slow line (each moved file held back, as `tools/check-split.mjs` holds the Help's): the first page a home, a
  dashboard, a slide, a presentation, a data source; on each, press what needs a held file (Download as a page and as a presentation
  file, New from a file, a drawn sketch, the chooser of cards, a drive) before it has come: it waits, then acts once; no page error.
- A downloaded page, a downloaded presentation, a presentation file (`node tools/check-deckfile.mjs`), the one-file artifact
  (`python3 -m engine artifact`) opened from disk with no network: the same as before.
- Measured with `tools/perf/load.js` before and after, on the slow setting: when the home is drawn; say both.
- The unit tests (all, again after your last change), `node tools/check-split.mjs`, `node tools/check-objects.mjs`, `npm run check:start`,
  the walk's blocks "a downloaded HTML presentation", "Under the pointer (step HT8", DA4g1 (two at once at most).

## Done when

The pull request from `claude/da-wl1` into `main` is open, ready, mergeable; the rules in one line each in `.claude/rules/build.md` with the
text in its reference; reported to the coordinator: what moved with its size, the new measure, the ceiling set, the times before and
after, what stayed and why, shared files, limits. No product name of another company in any file. Do not merge.
