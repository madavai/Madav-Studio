# 1700. Keep my work in my drive

## Date

15 December 2026

## Status

Accepted

## The owner's words

"Maybe the simplest first build would be to give the application capability to back up to Google Drive, OneDrive, or any of these data
storage systems, and auto-save every 5 minutes. Next time, when I open this application on the phone, I should be able to connect to that
Google Drive and continue from there." Then: "Perfect, let's proceed. Can you do this parallel to the 17th section?" (observation 154;
step DS1, `docs/briefs/DS1.md`, deleted in step CL1, in git history at d5fbc6c1).

## The decision

- **The saved copy is the workspace's own** (`PORTAL.workspace.read`, the copy Back up writes), put back by Restore's own path
  (`PORTAL.workspace.write`); no second form. It is split into a main file and one file per data set or theme file, each named by its key
  with its text's hash, so a small change uploads the main file alone (`PORTAL.drive.keep.split`, `join`, `plan`).
- **When**: three seconds after the last change, at the latest five minutes after the first unsaved one, only when something changed; a
  minute after a failed save, and when the browser is back online (`due`). A record kept or forgotten is a change of the workspace.
- **Never overwritten silently**: the drive's main file carries, in its own properties, a random id of the device that saved it and its
  kind; this browser keeps the drive's time it last saw. A newer copy saved by another device is asked about (`newer`).
- **One sign-in, in memory**: U13's sign-in for `drive.file`; each visit asks once (a click), since the drive's window cannot open by
  itself. This browser keeps ids and times under `portal.drive-keep`, outside the workspace's copy.
- **Choose from my drive beside Watch a folder** on a computer that can watch one (`PORTAL.drive.offer`'s `beside`).
- **Words**: Settings' row is named "Keep my work" with the drive's name in its control, so N5's one column (104 px names, 184 px
  controls) holds.

## What follows

- The sign-in asked once a visit is the drive's own rule for a page with no server; a longer sign-in would need a server holding a
  secret, which the app does not have.
- Two people at once, sharing managed by the app, the second drive and files over 200,000 rows are not in it.
- The Help's manual has no entry for it: the manual's guard covers steps of sections 17 and 19; left for the owner to ask.
