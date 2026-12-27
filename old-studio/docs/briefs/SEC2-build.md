# SEC2 build document · The last security items, all but the script switch (17.2)

Worker for step SEC2 of section 17.2, on `claude/s17-SEC2` (made from `origin/main`). The brief: `docs/briefs/SEC2.md` on
`claude/charming-clarke-hi2dzl`. Coordinator: `session_01R7sWUNPsiKFvPAykJM5BUT`. Decisions 4680 to 4699. The findings:
`docs/history/performance-deep-review.md`, part 3 (S5, S12); what SEC closed and left: `docs/briefs/SEC-build.md`.

## The owner's words (through the coordinator, 19 December 2026, away from the laptop)
"SEC2 minus the switch", "Load-test scripts", "Fix known walk failures". Observation 357: security, the stronger model, high effort.

## Where things are
- Restore and Continue from my drive write a whole document through one door, `PORTAL.workspace.write` (`templates/workspace.js`);
  Restore's window is `bkPick` in `templates/shell/documents.js`, the drive's `kdUse` in `templates/shell/drive.js`.
- Every kind is cleaned where its own reader reads it (the canvas `PORTAL.canvas.clean`, the emblem `PORTAL.brand.clean`, a cover's
  drawing `PORTAL.brand.drawing`, one's own icons `ownClean`, the web and foot `siteClean`, Admin Control `PORTAL.core.clean`).
- The store and the assistant: `functions/api/store.js`, `functions/api/assist.js` (`who` one text in both); their checks
  `tools/check-store.mjs`, `tools/check-assist.mjs`.
- The print frame: `PORTAL.shell.savePdf` in `templates/shell/views.js`; the drive picker's listener: `drWays` in
  `templates/shell/drive.js`; a tile on a website: `templates/anywhere.js`; the page's headers: `headers()` in `engine/build/app.py`.

## What is built (the order of work)
1. **S5, first half: a document from someone else is cleaned before anything in it reaches the page.** `PORTAL.workspace.write`
   (Restore, also a backup made before the workspace had a document, and Continue from my drive) asks `PORTAL.workspace.clean(parts)`
   first: every name and record
   values only (no key that reaches an object's make, no number that is not finite, nothing nested past 64), a text that is no JSON
   kept only when no markup can begin in it, and each kind by its own reader's rule, registered beside that rule
   (`keptRules` on its own component, gathered when a document is written): the canvas, Admin Control, the web and foot, one's own
   icons, and a design theme's files (the emblem by the emblem's rule, a cover's and a closing's drawings by the drawing rule, a
   picture's address a picture's data). What was left out is counted (`clean(...).out`).
2. **The store and the assistant answer no page of another address**, a read too: one rule, `foreign(request)`, one text in both
   functions (an `Origin` that is not the function's own, or a fetch the browser marks `cross-site` or `same-site`): 403 in words.
3. **S12.3 closed**: the print frame is sandboxed (`allow-same-origin allow-modals`, no `allow-scripts`): the report's copy holds no
   script, so nothing in its markup runs, and the print itself is the page's call.
4. **S12.12 narrowed**: the drive picker's message is taken only from an https address, besides its window and channel.
5. **Embedding behind the sign-in**: checks that the tile's address is the app's own (the same sign-in), that the page drawn at
   `?tile=` asks the store at its own address only, and that the store refuses any other.
6. **The script switch stays off**: `ENFORCE_SCRIPTS = False` in `engine/build/app.py` is the single line; a check proves that
   flipping it alone gives the enforced policy and no report line.

## Not closed, and why (one line each)
- **S12.4** a live object's advisory rule: its frame is already locked (`allow-scripts` alone, a policy of its own); a stricter
  rule refuses designs people bring.
- **S12.7** pictures from outside addresses named by data: a request, no script; refusing them removes a capability.
- **S12.9** unsalted hashes: a salt kept in the same page does not stop a guessed address being confirmed; what closes it is the page
  holding no list, as it already does with the company's directory groups (SC-sign); empty today.
- **S12.10** the address of whoever saved last: the actions' author is a capability the owner sees.
- **S12.12, the rest**: an exact origin check would follow the provider's own redirects, which change; the window, the channel and
  https hold it.

## Risks first
1. **A tile on another website cannot show today, and that is SEC's header, not this step**: `site/_headers` enforces
   `frame-ancestors 'self'` (plus the assistant's hosts), so a browser refuses the app inside another site's frame, "Put it on a
   website" included. Opening it is the owner's choice of which sites may frame the app (a list in the company's settings beside the
   assistant's hosts would do it); and the sign-in's cookie must be sent inside another site's frame (the host's setting), or the
   frame shows the sign-in. Nothing was opened here.
2. **`foreign` refuses a read from another address too**: the page's own requests, an address typed and a tile's page are answered;
   any tool that read the store from another address (none is known) stops, in words.
3. **A restored document loses what its readers would never show**: a name whose text starts markup, a key that reaches an object's
   make, a canvas thing the canvas does not know. One's own sound work comes through unchanged (`tools/check-workspace.mjs` 12).
4. **Nothing was run at the host**: the print frame's sandbox and the picker's check were run in Chromium here only.

## Decisions (4680 to 4699)
- **4680** S5: one door cleans (`write` asks `clean`), so Restore, an older backup and the drive's copy are one path.
- **4681** A reader's rule is published on its own component (`keptRules`) and gathered at write time: no script must load before
  another, the workspace names no kind.
- **4682** Values only first (`plain`), then the reader's rules in turn; a rule that answers nothing leaves the name out.
- **4683** A text that is no JSON (or a JSON text alone) is kept only when no `<` stands in it: a word, a choice, a stamp.
- **4684** A design theme's files: every `emblem.svg` by the emblem's rule and every `screen.items[].svg` by the drawing rule, wherever
  they stand in the record (the default's, a theme's, a presentation's own cover and closing).
- **4685** `foreign` is inside "who is asking", one text in both functions, asked first in `onRequest`; `same-site` refused too
  (another branch's preview); "none" (an address typed) answered.
- **4686** S12.3: `allow-same-origin allow-modals`, never `allow-scripts`; the report holds no script (the walk's PDF check).
- **4687** S12.12: an https origin, besides the window and the channel; the exact host is not named (the provider's redirects).
- **4688** Not closed: S12.4, S12.7, S12.9, S12.10, the rest of S12.12, each with its reason above; nothing removed.
- **4689** The script switch stays off; `tests/test_sec.py` `Switch` proves flipping the one line enforces the rule and drops the report.

## Progress
- [x] build document
- [x] 1 restore gate and its rules, `tools/check-workspace.mjs` 12, the walk block "SEC2"
- [x] 2 `foreign` in both functions, `tools/check-store.mjs`, `tools/check-assist.mjs`
- [x] 3 print frame sandboxed (the walk block "SEC2")
- [x] 4 picker https
- [x] 5 embedding checks (`tools/check-anywhere.mjs`, `tests/test_sec.py` `Embedded`)
- [x] 6 the switch's check (`tests/test_sec.py` `Switch`)
- [x] rules and reference (`.claude/rules/company.md`, `workspace.md`; `docs/reference/company.md`, `workspace.md`), build, merge `origin/main`
- [x] unit tests (the touched modules, 167 tests), report
