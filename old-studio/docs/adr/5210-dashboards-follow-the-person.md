# 5210. Dashboards follow the person by themselves, through the shared store

## Date

21 December 2026

## Status

Accepted

## The owner's words

"The dashboard itself is not visible on the phone. I created this dashboard in a browser on a laptop by taking a file from Google
Drive, and I'm expecting the dashboard to be available on the phone" (observation 434). Chosen, 21 December 2026: "The shared store",
"The data travels too", "Deleted on both"; and for a cleared browser (20 December): "Add to requirement".

## The decision

One kind more of a person's object, `dashboards` (`objects/rules.js` `KINDS`), one line more of `MINE` (`templates/shell/mine.js`), the
store's one seam, changes only (decision 4535), two devices' forms joined by the objects' one rule (`joinDoc`). The kind is an index:
one entry a dashboard of one's own, `{ at, t, s, w, by, d, r }` (when it last changed, its title, Archived or Recently deleted and since
when, the dashboard it was put away with, its description's file, its figures' file), `{ at, gone }` once deleted for good; of two
entries the later `at` stays. No second copy rule: what a dashboard is, is the workspace's one rule (`PORTAL.workspace.piece`, the half
of `cut` that keeps; put in place by `give`), its shelf the shelf's own moves (`shMove`, `shGone`, `pgRemove`).

**The store's limits, read first.** A person's document holds 1.5 MB (`DOC_MAX`, parts of 100,000 characters), the one request 1.6 MB; one dashboard's description alone can
be 400 KB, its figures 10.9 MB for 93,781 rows (the example), so a data set of 200,000 rows (about 25 MB, a few MB packed) cannot be a
document. The description and the figures are therefore the person's files in the host's file store (`STORE_FILES`, already bound for
pictures, decision 4538): `?file=<d|r>-<id>&part=<i>` (GET, POST at most `FILE_PART`, 8 MB, well under the host's 100 MB a request) and
`?file=<key>&keep=<n>` (the parts from n on removed). `FILE_PARTS`, 64, gives 512 MB a file: more than 200,000 rows of any width,
packed or not. `?mine=stamps` says both sizes (`files`), so the page holds no copy of them. A file larger still is not sent and the
dashboard stays in the browser, said in words; no row is ever dropped.

**How it travels.** Each file is packed (gzip, the browser's own `CompressionStream`, where there is one), cut in parts, sent part by part, then the parts
past its count removed; the entry names its parts and the text's sign (`sig`). It is sent only when it changed: the description when its
parts changed (when it was last opened, `seen`, left out of the comparison), the figures when the record's name or time changed. Read
back, the parts are joined, unpacked (`exText`) and compared with the sign before anything is kept; one that does not match, or a
dashboard that cannot be kept (no room, the browser refuses), waits (`ok: 0` in `portal.mine`'s `dash`) and is tried again the next
time, while the index keeps the store's form of it, so a later save never drops it. A change of a name a dashboard is kept under (the storage's one
seam, `PORTAL.shell.stored`: `portal.pages`, `portal.shelf`, `portal.widgets` and every name a dashboard was last read from, `MD.names`;
never a name of the shared lists) or of a dashboard's record sends three seconds later; the tab shown again takes what is newer.
(Step DRV2b: the first form followed every change of the workspace, so a device taking the shared actions asked the store for its own
work too, and on a host without the objects the page no longer shared on the one key alone; `tools/check-objects.mjs`.)

**Deleted on both; the example; a cleared browser.** Moved to Recently deleted (or Archived) on one device, the entry says so and since when; the other device puts it on its shelf with the
same day (seven days from the first). Deleted for good (Delete now, or past seven days), the entry is `gone`, the files leave the store,
the other device removes it. The example (Brenvo) is never sent: every piece `portal.example` names as given is left out, each device
keeping its own given copy. A browser that holds nothing (cleared) and is signed in at the app's own address has no record of what was
carried, so the store's newer index is taken and every dashboard put in place, with no button.

## What follows

No row of the core engine's table: this is no new capability, but the carrying of the person's own work (DM1) extended to one more kind,
which has none. Settings says nowhere where the other kinds are kept, so nothing is said there either. Checked by `tools/check-store.mjs`
(the files: parts, another person, sizes, removal, no file store), `tools/check-workspace.mjs` (a piece and its return) and the walk
block "DRV2: dashboards follow the person by themselves" (two stand-in browsers on the store itself, 200,000 rows in several parts).
The preview artifact cannot sign in; the owner's round trip is at the app's own address once `STORE_OBJECTS` and `STORE_FILES` are bound.
