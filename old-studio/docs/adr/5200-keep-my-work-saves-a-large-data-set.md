# 5200. Keep my work saves a large data set by the drive's resumable way

## Date

21 December 2026

## Status

Accepted

## The owner's words

"Nothing was updated in the drive folder" (observation 434, after switching on Keep my work in my drive at the app's own address).

## The decision

Every file Keep my work saves (`workspace.json`, a data set, a theme's file) was one `uploadType=multipart` request. The drive's own
guide gives that way for "a small file (5 MB or less)"; the example every browser holds has two data sets of 10.9 MB each, so the save
stopped before `workspace.json` was written, every time. Now `PORTAL.drive.keep.way(bytes)` (`templates/drive.js`) says `"multipart"`
up to `PORTAL.drive.keep.limit`, 4 MB (room for the multipart request's own lines), else `"resumable"`; a size that is not a number is
resumable. `drWays.picker.keep.make` and `update` (`templates/shell/drive.js`, `kdSend`) ask it with the body's bytes. Resumable: the
metadata as JSON opens a session (`POST` to make, `PATCH /files/<id>` to save again; `X-Upload-Content-Type: application/json`), the
answer's `Location` is the session's address, the whole body is put there in one `PUT` (the guide allows one request; chunks are not
needed), and its answer is the file's record. Every request goes through `kdReq`; no `Location` handed to the page is `drErr("net")`,
the status line's "could not be reached". The guide's page (developers' site of the drive, "manage uploads") was read on 21 December
2026 and confirms the limit and the steps.

## What follows

Checked by `tools/check-drive.mjs` (the limit at, under and over; a size unknown); the walk block "Keep my work in my drive": the real seam kept
aside before the stand-in, with `fetch` stood in (1 KB: one multipart `POST`; 6 MB: a resumable `POST` with the name, folder and
properties, then one `PUT` of 6 MB at the address handed back; saved again: `PATCH` then `PUT`; no `Location`: "net").

Part 2 of `docs/briefs/DRV-build.md` (dashboards follow the person by themselves) waits for the owner's answers. The owner's round trip
at the app's own address (step 4) is the owner's.
