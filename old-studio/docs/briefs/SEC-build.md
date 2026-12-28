# SEC build document · The security leftovers (17.1)

> Step CL1 (19 December 2026, the owner's cleanup) deleted the briefs, build documents, mocks, screenshots and published copies of finished steps that this document may name under `docs/briefs/` and `docs/history/`, and October's snapshot; each stays in git history: `git show d5fbc6c1:<path>`.

Worker for step SEC of section 17.1, on `claude/s17-SEC` (made from `origin/main`). The brief: `docs/briefs/SEC.md` on
`claude/charming-clarke-hi2dzl`. Coordinator: `session_01R7sWUKHxBW1P1xPdN2qBz7`. Decisions 4270 to 4299. The findings:
`docs/history/performance-deep-review.md`, part 3 (S5, S6, S7, S9, S10, S12) and part 7 (Q5); PF0's build document
(`docs/briefs/PF0-build.md`, decisions 2935 and 2938: what PF0 left).

## Risks first
1. **Nothing here was run on the host.** The headers file, the meter's count in the store, the jobs' secrets and the sign-out's
   clearing are written from the host's documented ways and held by stand-in checks; none is proved until it has run there once.
2. **The script rule is reported, not enforced.** It would stop eval and scripts from anywhere but https; the drive provider's
   sign-in and picker and the presentation library load from outside and were never run here against it. The browser only says in
   its console what it would stop; the owner turns it on after trying both (`ENFORCE_SCRIPTS`, the owner's list, 2).
3. **The presentation library's integrity value was taken from the package registry's copy of that version**, not from the
   address it is loaded from (that host is not reachable from here). The address serves the package's files as published; if it
   ever served other bytes, the leadership chart's presentation download would stop with its error, never run another file.
4. **The meter counts requests, not tokens**: one question that calls several tools counts several times (300 a day by default, the
   plain setting `ASSIST_PER_DAY` changes it). Without a store bound at the address it counts in the address's memory, which a host
   may start afresh at any time.
5. **A theme's cover kept before this step** loses, on screen, only what the allow-list does not know; the reader's own drawings of
   all 22 test files come back unchanged (298 drawings), so nothing the reader makes today is lost.

## What was open, what closes it, and its check
| Door | What was open | What closes it | Its check |
|---|---|---|---|
| S5, second half | a cover's or closing slide's kept drawing (`screen.items[].svg`, kept with a theme, a backup, a drive's copy) set as markup by the show | read again by the emblem's own rule with the lists a file's drawing needs (`PORTAL.brand.drawing`); the slides' data carry it so read (`coDrawn`); the show draws only through it (`drawn`) | `tools/check-drawing.mjs` (298 drawings unchanged, 14 hostile kinds emptied), `tests/test_sec.py` |
| S6 | the assistant spends the owner's key with no limit | a count per person and day in the store (`meter`, 300 or `ASSIST_PER_DAY`), said in words in three languages (429, before the key is spent); the person sent on as a hash (`metadata.user_id`); a tool's answer words alone | `tools/check-assist.mjs` (six checks) |
| S7 | `email-report.yml` handed every secret to its step; `access.yml` set its token for the whole job; checkouts kept their token on disk; the engine read a bundle of all secrets | each step names its own secrets (mail: two; access: the dry run and the apply; the push: the job's own token as a header); `persist-credentials: false` on every checkout; `REPORT_SECRETS` and `CONNECTOR_SECRETS` no longer read | `tests/test_sec.py` (`Jobs`), `tests/test_pull.py` |
| S9, left by PF0 | the offline copy not cleared at sign-out | the worker clears the app's caches when the sign-out address passes; the page clears them when another person signs in (a hash kept) | `tools/check-offline.mjs` (two checks) |
| S10 | no headers, no policy; the outside library unchecked; eval | `site/_headers` (nosniff, referrer, a policy on plug-ins, base, forms, framing; the script rule reported); the functions' answers `nosniff`, a file part served as bytes under a policy that allows nothing; the library by its integrity value; `PORTAL.run` does nothing outside a file | `tests/test_sec.py` (`Headers`) |
| The store's refusal | the page said nothing when the store refused the main save (PF0's 2938) | said on the bar once a visit for each reason, three sentences in the word list | `tests/test_sec.py` (`Page`) |
| S12.1 | a `javascript:` link kept with a page's texts would run on a click | `safe` takes out any `href` that is not `#name` or a web address, wherever the texts are read | `tests/test_sec.py` |
| S12.2 | a theme picture's address tested by its start only, then written into markup | the whole address must be a picture's data (`SH_PIC`) | `tests/test_sec.py` |
| S12.5 | a cell beginning a formula went into a file of lines as it was | one rule, `PORTAL.canvas.csvText` (an apostrophe before it, a figure stays a figure), the viewer's own copy | `tests/test_sec.py` |
| S12.6 | `#constructor` passed the router | a page's own name alone | `tests/test_sec.py` |
| S12.8 | a photo's name from data could reach any file of the building computer | held to `assets/people/` | `tests/test_sec.py` |
| S12.11 | a connector's redirect to another port or plain http kept the sign-in; no size limit; a workbook unpacked whole | same host, scheme and port; 200 MB an answer; 1.5 GB a workbook, weighed before unpacking | `tests/test_sec.py`, `tests/test_pull.py` |

**Not closed here, and why**: S12.3 (the print frame: sandboxing it stops the print itself; with S2 and S5 closed there is nothing
in its markup that runs), S12.4 (a live object's advisory rule: its frame is already locked, `allow-scripts` alone and a policy of
its own), S12.7 (pictures from outside addresses named by data: a tracking request, no script; refusing them removes a capability),
S12.9 (unsalted hashes of addresses: salting changes `roles.json` and every check of it; listed for a later step), S12.10 (the
address of whoever saved last: the actions' author is a capability the owner sees), S12.12 (the drive picker's listener checks the
window it opened and a random channel; the provider's own redirects make an origin check fragile). The body's limit of the
assistant (S6: the tools' answers are a page's rows) and the scrambling of a downloaded file (PF10, Q3) are left as they are.
S11 (the first company's real data) is the owner's to judge.

## The owner's list for the host (part 7, Q5; nothing here is changed by this step)
Each is a setting only the owner can see or set. No password, token or secret is ever written here or in a chat.
1. **Every address of the project behind the sign-in** (Q1): the main address, each branch preview, each deployment's own address,
   any name of the owner's own. Cloudflare Zero Trust > Access > Applications: the application covers `dtckit.pages.dev` *and*
   `*.dtckit.pages.dev`; no path let through; list any service tokens.
2. **The script rule** (S10): after trying, at the web address, Choose from my drive (its sign-in and picker) and the leadership
   chart's presentation download with the browser's console open, and seeing no line about a policy, set `ENFORCE_SCRIPTS = True` in
   `engine/build/app.py` (one line, a later step), build and publish.
3. **The two sign-in settings of PF0** (Q2): `ACCESS_TEAM_DOMAIN` and `ACCESS_AUD` as plain settings of the Pages project, for
   Production and Preview (`docs/access.md`); then the functions verify the signed token and never read the header.
4. **The store and the key bound for Production only** (Q3): Workers & Pages > the project > Settings > Bindings and Variables: is
   `DTC_STORE` and the secret `ANTHROPIC_API_KEY` bound for Preview too? If previews need neither, bind them for Production alone.
   Optionally the plain setting `ASSIST_PER_DAY` (a whole number) for the assistant's limit per person and day.
5. **Who can push to the data repository** (Q4): DTCKit/OpsData > Settings > Collaborators: the uploaders' rights; whether they can
   change its own job (which holds `DTCKIT_REFRESH_TOKEN`). Prefer the web upload with a branch rule on its main.
6. **`main` protected and the secrets in protected environments** (Q5, S7): DTCKit/DTCKit > Settings > Branches: a rule on `main`
   (pull requests, no force push); Settings > Environments: one environment "production" with `CF_ACCESS_TOKEN`, `MAIL_USER`,
   `MAIL_PASSWORD`, `OPSDATA_TOKEN`, allowed for the `main` branch alone, and the jobs then name it (a later step: `environment:`
   on each job, once the environment exists, or the jobs cannot read their secrets).
7. **The drive provider's browser key** (Q6): in the provider's console, the key limited to the app's address (HTTP referrers) and to
   the picker's interface alone.
8. **The artifact addresses** (Q7): the four addresses of `portal.config.json` (one current, three retired) private.
9. **The actions pinned by commit** (S7): the jobs use actions by tag (`@v4`, `@v5`); pinning each to its commit is a small later step
   the owner may ask for.
10. **The store's objects** (step SC-store with DM1): deploy the Worker in `objects/` once (`npx wrangler deploy`), then Workers & Pages >
   the project > Settings > Bindings: a Durable Object namespace `STORE_OBJECTS` (Worker `studio-store-objects`, class `StoreObject`) and,
   optionally, an R2 bucket `STORE_FILES` for pictures by key; publish again. Until then the one key answers as before (`docs/access.md`,
   "The store's objects").
11. **Roles by the company's directory groups** (step SC-sign, observation 340): connect the company's directory to the sign-in
   (Zero Trust > Settings > Authentication > Login methods), add its groups' claim to the token, write `signin` in the company's
   settings with the directory's group names, add the variable `CF_ACCESS_IDP_ID` (the provider's id), run Who may sign in (dry,
   then apply); needs item 3 set. Until then the lists of `roles.json` and `access.json` as before (`docs/access.md`, "Roles by the
   company's directory groups").

## Decisions (4270 to 4299)
- **4270** S5: the cover's drawing is read by the emblem's own rule with a second pair of lists (`emClean(svg, rule)`), not by a
  second cleaner: one text still in the page and the store (`tests/test_doors.py`).
- **4271** The lists a file's drawing adds: `image` (no address: its part's name, `data-part`, `data-fr`; the page sets the address
  from the file's own bytes), `pattern`, `textPath`, the pattern's units and transform, `xml:space`. Found by the reader's own output on
  every test file, not by guessing.
- **4272** The rule runs where the record is laid into the slides' data (`coDrawn`) and again where the show draws (`drawn`); a
  downloaded file, which carries no settings' rules (`shell-brand` is not a part of a file), draws the data the app wrote. 48 drawings
  are remembered (`DR_MEMO`) so a show does not read the same drawing twice.
- **4273** S6: a count of requests, not of tokens: known before the key is spent, the same on every model.
- **4274** 300 a day by default; the plain setting `ASSIST_PER_DAY` (1 to 5000) changes it; never a secret.
- **4275** The count is kept under a hash of `portal.assist:` and the address, two days, in the store's own binding; the same hash
  goes to the API as `metadata.user_id`.
- **4276** A tool's answer is a string or text blocks; anything else is refused before the key is spent.
- **4277** Not changed: the body's limit (the page's tools hand rows), invented assistant turns (nothing kept between requests).
- **4278** S7: the engine reads no bundle (`REPORT_SECRETS`, `CONNECTOR_SECRETS` deleted from `engine/report.py`, `engine/pull.py`);
  a test that passed one now holds that it is refused.
- **4279** `access.yml` pushes as the refresh job does (the job's own token as a header on the one push, masked).
- **4280** `checks.yml`'s checkouts leave no token either, so one rule holds every workflow (`tests/test_sec.py`).
- **4281** S10: the headers are a file the build writes beside the page (`_headers`), from the company's settings (the assistant's
  hosts may frame the page); the functions keep their own.
- **4282** The script rule is reported, not enforced (risk 2); one constant turns it on.
- **4283** `frame-ancestors`, not an old framing header: the assistant's hosts must keep holding the page.
- **4284** No eval at the address: `PORTAL.run` returns outside a file; the scrambling is PF10's (Q3).
- **4285** The library's integrity value from the registry's copy of the pinned version (risk 3); the drive provider's scripts are
  served unversioned and are listed for the owner, not pinned.
- **4286** The store's file part: `nosniff`, an attachment, `default-src 'none'; sandbox`; the page reads it with `fetch`, so
  nothing changes for it.
- **4287** The refused save: three fixed sentences by the store's answer (401, 403, else), once a visit each; an address where no store
  ever answered says nothing (a host with no functions).
- **4288** The offline copy: cleared by the worker when `/cdn-cgi/access/logout` passes, and by the page when the sign-in names
  another person than last time (a hash in `portal.signed`); only the app's own caches (`portal-…`).
- **4289** S12.1: `safe` keeps `#name` and web addresses; everything else is taken out where the texts are read.
- **4290** S12.5: an apostrophe before a cell that begins with `=`, `+`, `-`, `@`, a tab or a return, unless it is a figure.
- **4291** S12.8, S12.11 as in the table; S12.3, 4, 7, 9, 10, 12 not closed, with their reasons above.
- **4292** The plan entry and the round summary entry are written below and in the report, not into the shared documents.

## The plan entry (for `docs/plan-editor.md`, section 17.1)
**SEC. The security leftovers.** Status: built on `claude/s17-SEC`, not merged. A cover's kept drawing goes through the emblem's
rule; the assistant has a meter per person and day; each job's step holds only its own secrets; the page's headers at the web
address; the smaller doors of S12; a refused save is said; the offline copy is cleared at sign-out.

## The round summary entry (for `docs/history/round-summary.md`, section 17.1)
## Step SEC (19 December 2026): the security leftovers closed (the deep review's S5 second half, S6, S7, S10, S12)
Branch `claude/s17-SEC`; brief `docs/briefs/SEC.md`; build document `docs/briefs/SEC-build.md`; decisions 4270 to 4292.
- **What the owner sees**: a refused save is said on the bar; past the day's limit the assistant says so. Nothing else on the screen.
- **For the owner at the host**: the list above.
- **Checks**: `tests/test_sec.py`, `tools/check-drawing.mjs`, `tools/check-assist.mjs`, `tools/check-offline.mjs`, `tools/check-store.mjs`.
