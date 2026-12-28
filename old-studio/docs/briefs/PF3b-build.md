# PF3b build document · a slide saved on its own in the browser's database, pictures by key

Worker for step PF3b of section 17.2, on `claude/s17-PF3b` (made from `origin/main`). The brief: `docs/briefs/PF3b.md` on
`claude/charming-clarke-hi2dzl`. Coordinator: `session_01R7sWUNPsiKFvPAykJM5BUT`. Decisions 4570 to 4589. Written 19 December 2026.

## The owner's words (copied whole)
- Observation 276: "an innovative way to make this application work super fast ... keeping data 100% accurate on numbers and quality.
  No compromise on data quality."
- Observations 344 and 352: "Editing is not smooth. There is a lag of a second or two".
- Observation 340 (the scale review): the owner targets more than 100,000 users; the work a person keeps stays in their browser until
  SC-store moves it to the host (decision 4538: pictures by key, as PF3b keys them in the browser).

## Where things are
- `templates/shell/slides.js`: `cvRead`, `cvKeep`, `cvFull`, the seam on `Storage.prototype` (`cvSeen`, `cvSeam`, `stTell`). Every
  reader of the presentation (the shell, the editor through `PORTAL.shell.slides`, presenting, the shared store's `shared.js`, templates,
  decks, archive) asks `cvRead()` and writes with `cvKeep()`; nothing else reads `portal.canvas`.
- `templates/shell/shared.js` `begin`: the first route waits for `PORTAL.late()`; it now waits for the canvas too (`cvReady`).
- `templates/workspace.js`: the backup (`read` -> `local()`), Restore (`write`), the drive's keep (DS1) and the touch that dates a change.
- `tools/check-served.js`: 297 mentions of `portal.canvas` (160 reads `localStorage.getItem("portal.canvas")`, the rest seeds).
- A downloaded file (`FILE`) reads its slides from `fp-data`: unchanged.

## The design (decisions)
- **4570 The presentation's home is the browser's database `portal-canvas`**: store `slides` (a slide's id -> its text, pictures
  replaced by their keys) and store `pics` (a picture's key -> the picture). A save writes only the slides whose text changed, the
  pictures not yet kept, and deletes the slides gone; pictures no slide names are swept at the start.
- **4571 The page keeps the whole presentation in memory, pictures inside**, as it was read: every reader of `cvRead` stays
  synchronous and unchanged. The canvas "answers later" only once, at the start: the first page is drawn when the database has answered
  (`cvReady`, beside `PORTAL.late()` in `begin`); nothing draws empty first.
- **4572 A picture's key is its content** (`p` + two 32-bit hashes + its length, base 36): the same picture on forty slides is kept once;
  a key is worked out once a visit (`cvPicKey`, a map from the picture to its key). A picture is a `data:` text of 256 characters or more.
- **4573 The marker `portal.canvas-db`** (a name of `LOCAL`, never in a backup) says the database holds the presentation; written
  after every save that committed (its time and this page's id): another tab is told by the browser's `storage` event and reads the
  slides that differ. Clearing the browser's storage clears the marker, so a database left behind is not believed and is wiped.
- **4574 `portal.canvas` stays the door for a whole presentation**: whatever writes a whole presentation under that name (Restore, the
  walk's seeds, a page made before, another tab not yet moved) is taken as the presentation, carried into the database and the name
  removed once the database has it. Removing the name (or clearing) empties the presentation. Reading the name gives the presentation as
  the page holds it, as one text (pictures inside, as before). So the walk keeps its 297 lines: the seam is its one seeding helper.
- **4575 The carry-over at the start**: no marker and a `portal.canvas` -> read from it at once (as before, nothing waits), then carried
  into the database in the background; the name is removed only after the database committed, so a page closed in between carries again.
- **4576 No database** (a private window that refuses it, an embedded frame without one, an error opening it): as today, the whole
  presentation under `portal.canvas`; the marker is never written.
- **4577 The workspace names a name held elsewhere** (`PORTAL.workspace.hold(name, fn)`): the backup and the drive's keep list
  `portal.canvas` from the page's memory though it is no longer in the browser's small store; a save in the database calls the
  workspace's `touch`, so the head's date and the drive's keep follow a change as before.
- **4578 Measured** (`tools/perf/save.js`): a 40-slide presentation with pictures, one change saved; budgets `save.one` in
  `tools/perf/budgets.json` (`writeKB`).

## RISKS (observation 258)
1. **The first page waits for the database once a visit** (the presentation moved: the marker written). Reading it is one transaction
   (every slide and picture); on forty slides with 30 KB pictures it is a few tens of ms in a headless browser, not measured on a phone.
   If it does not answer in six seconds the page draws without the slides of one's own and lays them in when it answers (drawn again).
2. **A database that holds the presentation and cannot be read** (it was deleted by the browser under storage pressure while the marker
   stayed, or the browser refuses it later): no slide of one's own shows, a change is shown and not kept, said once (`off`). Before PF3b
   the same pressure would have refused the small store's write instead.
3. **The journal is written whole at each save** (every change not yet committed, pictures new since): normally one slide; a new picture
   of several MB is written once into the small store too; no room for it: the database alone (a reload in that instant loses it).
4. **Two tabs**: each hears the other's save and reads the slides that differ; a slide changed in both before either hears the other keeps
   the last saved (as before, where the last whole write won for every slide). The journal is one per browser: two tabs closing in the
   same instant keep only the last journal.
5. **Not walked by the walk**: a database that answers late, or not at all (`off`), and a phone; `tools/check-cvstore.js` walks the
   rest (carried, the same values, one slide written, a reload at once, a backup and an older backup restored, another tab, clearing,
   no database). The walk's 297 lines stand unchanged: its seeds come in by the door and its reads read the door.
6. **The walk blocks run (light checks, observation 330)**: S10a, DS1, PF2, OL-2p and the workspace's: PF2's, OL-2p's and the
   workspace's pass; S10a's four failures (a viewer's card, files) and DS1's one (the pair of icons at phone width) fail the same on
   `origin/main`'s build, so they are not this step's. The full walk was not run.

## Measured (`tools/perf/save.js`, one build: before = the database taken away, the whole under `portal.canvas` as before PF3b)
Forty slides, each a text and a picture of 30 KB; one text changed, kept through the shell's keep, the median of five.
| | Before | After |
|---|---|---|
| Written a change (small store and database, two bytes a character) | 2,416 KB | 1 KB |
| The keep (the page's own work) | 11.7 ms | 0.3 ms |
| Until the database committed | | 1.5 ms |
Budget `save.one` `writeKB` 4 (`tools/perf/budgets.json`), held by `tests/test_budgets.py`.

## Progress
- [x] Build document
- [x] The database part in `slides.js` (open, load, save by slide, pictures by key, sweep, marker, journal, other tabs)
- [x] `begin` and `slidesIn` wait for the canvas; a load that comes late after six seconds is laid in and the page drawn again
- [x] The seam: `getItem`, `setItem`, `removeItem`, `clear` of `portal.canvas`; the four writers of the whole (`slEdKeep`, a page's
      layout, a delivered page, Bring back the original) through `cvPut`
- [x] The workspace's `hold` and `touch`; the marker and the journal names of `LOCAL`
- [x] Measured: `tools/perf/save.js`, budget `save.one`; `tools/check-cvstore.js` (12 checks)
- [x] Rules (`.claude/rules/workspace.md`, `docs/reference/workspace.md`), `tests/help_steps.json` (nothing new a user does)
- [x] Checks: tokens, `node --check`, check-workspace, walk blocks (above); unit tests: 116 modules, each alone under 500 s, four at a time, all OK (test_split brought to `begin`'s new line); a fresh build equals `site/`
