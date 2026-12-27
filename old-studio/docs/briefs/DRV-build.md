# DRV: a dashboard made on one device is there on the other (observations 434 and 435)

Written 20 December 2026 by the session DRV (branch `claude/s17-DRV`), for a session in the owner's new account. **Not built.** The owner:
"Draft it as a requirement to be fixed in a new account later." Read `docs/observations.md`, observations 434 and 435, first.

## What the owner did and expected
At https://dtckit.pages.dev, on a laptop: a dashboard made from a file picked in the drive (+ New > New dashboard > Upload > Create >
Drive), Settings > Keep my work in my drive switched on, then a change on the dashboard. The owner: "Nothing was updated in the drive
folder", and "The dashboard itself is not visible on the phone. I created this dashboard in a browser on a laptop by taking a file from
Google Drive, and I'm expecting the dashboard to be available on the phone, which I don't see." Chosen: "Both now" (fix the save, and plan
automatic sync right after), then "Draft it as a requirement to be fixed in a new account later."

## Part 1: Keep my work saves a large data set (small fix, first)
**Built (21 December 2026, step DRV1, branch `claude/s17-DRV1`, decision 5200)**: steps 1 to 3; the drive's guide read and confirmed (multipart "5 MB or less"; resumable: a session, `Location`, one `PUT`). Step 4 is the owner's.
**The fault (from the code, not yet confirmed by the owner's status line)**: `kdSave` (`templates/shell/drive.js`) sends every data set
as a file of its own first and `workspace.json` last. Each is one `uploadType=multipart` request (`drWays.picker.keep.make` / `update`).
The drive's guide gives that way for small files, 5 MB or less (its page could not be read from the DRV session's network: check it). The
example every browser holds (Brenvo) has two data sets of **10.9 MB** each as sent (`page:rowlwcwx`, `page:x4e1tl40`; then 3.8, 2.0,
1.7 MB). A refused part stops the save before `workspace.json` is written: status "failed", tried again a minute later, forever.
**The fix**:
1. A pure rule in `templates/drive.js`: `PORTAL.drive.keep.way(bytes)` -> `"multipart"` up to a limit kept with the rules (4 MB, room
   for the multipart's own lines), else `"resumable"`; held by `tools/check-drive.mjs` (at, under and over the limit).
2. `drWays.picker.keep.make` and `update` ask it with the body's bytes (`new Blob([body]).size`, never the string's length). Resumable:
   `POST` (make, with `name`, `parents`, `mimeType`, `appProperties`) or `PATCH /files/<id>` (update, `appProperties`) to
   `.../upload/drive/v3/files?uploadType=resumable&fields=<KD_F>` with the metadata as JSON and `X-Upload-Content-Type:
   application/json`; read the session's address from the answer's `Location`; `PUT` the body there; the answer is the file's record.
   Through `kdReq` (its 401, 403, 404 words). No `Location` (the drive did not hand it to the page): `drErr("net")`, said, never silent.
3. A check of the seam in the walk block "Keep my work in my drive" (`tools/check-served.js`, line ~17275): with `fetch` stood in
   (`PORTAL.shell.drive.ways.picker.keep` is reachable), a 1 KB body goes as one multipart request and a 6 MB one as a resumable
   session (the first request, then one `PUT`), both answering the file's record. The block stands in for the seam elsewhere, so this is
   the only place the real calls are checked.
4. Then the owner's round trip again at https://dtckit.pages.dev (the preview cannot sign in to the drive): the status line says saved,
   the drive's folder **"Madav Studio work"** holds `workspace.json` and the data sets; on the phone Settings > **Continue from my
   drive** puts the laptop's work in place (it replaces what the phone keeps, once) and the dashboard shows there.

## Part 2: dashboards follow the person by themselves (a step of its own, after part 1)
**Built (21 December 2026, step DRV2, branch `claude/s17-DRV2`, decision 5210)**, by the owner's answers of 21 December 2026: "The shared store", "The data travels too" (as the person's files in parts: a document of the store holds 1.5 MB, a file part 8 MB, 64 parts), "Deleted on both"; the example never sent; a cleared browser gets its dashboards back by itself. The owner's round trip at the app's own address waits for `STORE_OBJECTS` and `STORE_FILES` bound.
**Today**: a dashboard made from a file lives in the browser that made it. The shared store carries a person's own work across devices
only for `boards, plans, stickers, comments, sources` (`objects/rules.js` `KINDS`; `templates/shell/mine.js`: "decks and dashboards will
be lines here later"). Keep my work is a whole copy, put in place by hand and replacing the other device's work.
**The owner's requirement**: a dashboard made on the laptop is on the phone, signed in at the app's own address, with nothing to press.
**And after clearing the browser (the owner's choice, 20 December 2026, "Add to requirement")**: today, clearing the browser's cookies and other
site data makes the app forget everything on that device, the switch too (`portal.drive-keep` is in the browser's storage); the work
stays in the drive, but comes back only by signing in and pressing Settings > Continue from my drive. Wanted: when the app opens empty
and the person is signed in at the app's own address, the saved work is found and comes back by itself, with no button.
**The owner's answers (21 December 2026, part 9, selectable prompts)**: how it travels: **"The shared store"** (one line `dashboards`
of `KINDS` and `MINE`); its figures: **"The data travels too"** (a data set up to 200,000 rows goes with the dashboard; the store's size
limits to check first); a delete: **"Deleted on both"** (Recently deleted on both devices); the example (Brenvo) is never sent (the brief's
own rule, unchanged). Observation 435: **"I'll check the phone"** (the owner opens https://dtckit.pages.dev on the phone, since 436 is merged).
**Open questions for the owner, as selectable prompts, before building** (with what will be visible):
- How it travels: the shared store (one line `dashboards` of `KINDS` and `MINE`, the figures as files of the store; works for anyone
  signed in, no drive needed) or the drive (Keep my work turned into a merge, by dashboard, both ways); recommended: the store, since the
  store already carries the other kinds with changes only and two devices' forms joined.
- Its figures: a data set up to 200,000 rows travels with it (size limits of the store's files to check), or only the dashboard and the
  phone reads the file again from the drive (followed file, U13).
- A dashboard deleted on one device: deleted on the other (Recently deleted on both) or kept.
- The example (Brenvo): each device keeps its own given copy, never sent (it is the same everywhere).
**Rules to keep**: one seam for an account (`docs/reference/workspace.md`); changes only (decision 4535); the store's objects
(`objects/rules.js` the only rules); never a second copy rule; Admin Control row if it is a capability.

## Also open from this session (observation 435)
The owner does not see Brenvo's dashboards and presentation on the phone (https://dtckit.pages.dev in the phone's browser, opened before
20 December). Not the cause: roles (off), BX7's `follow` (artifact only), the older app's kept work (a stand-in browser at phone size gets
the example both fresh and after the old app). Facts: the example is 6.2 MB packed, 33.3 MB unpacked; `exGive`'s failures are silent and
it tries again on every opening. Still needed from the owner: the phone's make and browser, a screenshot of its home, and whether a
private window on the phone shows Brenvo (yes: something kept on the phone; no: the phone cannot take the example in).

## Checks for any fix
The check-step skill: the unit tests (`tests/test_drive.py` and the rules tests), `python3 tools/tokens.py --check`, a fresh build
committed, the walk blocks of the part touched ("Keep my work in my drive"); never the full walk. Rules into `docs/reference/workspace.md`
(DS1's part) in full and one line in `.claude/rules/workspace.md`. Report to the coordinator with the branch head.
