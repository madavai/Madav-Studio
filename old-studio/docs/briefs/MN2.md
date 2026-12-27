# MN2: a month's name in another language, and two checks that are behind (F96, F95)

Written by the coordinator, 25 December 2026. Branch `claude/step-mn2`, from `main` 113d51fb (MN1b in it). Decisions 10074 to 10076.

- **F96, a wrong figure**: `TEXT(day,"mmmm")` in the app in French or Spanish. Seen by the checker on `main` f5425c70 and on MN1b's head: the French months are shown as January. By the code (not tried): since #1096 `templates/shell/documents.js`, near line 582, calls `PORTAL.sources.formulas` without `word`, so another language is never noticed. First make it happen by hand, with days of twelve months worked out beforehand; then mend it where every caller passes, so that a caller cannot leave it out.
  Good: the usual forms are written right in the language chosen (months, weekdays, "000", brackets, "h:mm"), after a change of the language too, after Save, a reload, in a dashboard, a slide, both downloads and a newer file; one the app does not know keeps the file's words.
  **Put right by its worker (04:51 UTC)**: the app's language plays no part. A file whose TEXT formulas answered in another language (`janvier, février`) shows them as January, February the moment it is in, with nothing said. Good is: a file's names stay the file's; names typed here stay as they are (decision 9888, not reopened); a change of the app's language changes neither.
- **F95, the check is behind** (red on `main` alike, the walk's MN1 with it): ROW() in a file whose rows over the table are left out. Press it by hand first: the file's answers, also after a change. If the app is right, the press and the walk's block are brought up to it, never loosened; if the app is wrong, it is mended.
- Both pressed to all six ends of `docs/briefs/dive/done.md`; `check-cells`, `check-sources`, `check-days`, `check-workbook`, the walk's MN1, MS1a, MS1b, XH1. The whole unit suite once on the last head, in parts side by side.
- Not in it: F437 (it waits for WB1b).
