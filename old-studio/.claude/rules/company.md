---
paths:
  - "engine/company.py"
  - "portal.config.json"
  - "sample/**"
  - "engine/build/sample.py"
  - "engine/start/**"
  - "functions/api/store.js"
  - "roles.json"
  - "access.json"
  - "engine/access.py"
  - "tests/test_company.py"
  - "docs/company-settings.md"
  - "tools/make-sample.py"
  - "tools/sample_pages.py"
  - "docs/data-home.md"
  - "objects/**"
  - "templates/shell/mine.js"
  - "tools/check-objects.mjs"
---

# Company settings, sample content, the shared store, roles and access

The binding rules, each by its owner's words in short. The full text, word for word as it stood in the instruction file, is `docs/reference/company.md`: read the part you change there before changing it. A step writes its rules into both (the reference in full, here the rule in one line).

## A universal tool
- **The app is Madav Studio, and the test case is sample content**.
- **The portal's own settings are Madav's**: The bar starts with the mark alone, the product's name as the build gives it its label (observation 394); in the top bar only.
- **The test case is the sample content's settings file**: One rule says what of it reaches a portal built with the sample content; the words of the trade, the currency, the list of Ops blocks and the short name a sentence of the data uses; name, brand colours and logo are a design theme.
- **No company's logo stands in a logo box by itself**.
- **The app's colour and the slides' colours are two things**: A design theme's Brand colour and its shades act on slides only; One rule says what slides wear with no theme said, `PORTAL.canvas.worn()`, and one writes a set of colours as the stylesheets' tokens, `PORTAL.canvas.tokens(colours)`; A page shown as a slide wears the tokens of the theme its slide wears; Dashboards, the home, every window and the PDF report wear the app's colour.
- **Known and left for the owner**.
- **The company's settings are one section of one file**.
- **as tokens at the head of every stylesheet**: No stylesheet names a brand colour.
- **as `PORTAL.company` for the scripts**: A script never types the company's or the product's name or a brand colour; The same settings can be changed in the app; A file's slide is read in the page alone; One rule writes every amount; A reader names a currency only when the file says it; No script types a currency's sign or name.
- **Words of the trade**: No script types a word of the trade; The readers know the company's words as column names.
- **Ops KPIs from any sources**: blocks of the company's own; A block of the company's own is a description, never code; A join is on an ID column, never on names; One rule gives its figures in short.
- **No font comes from a slide template**.
- **What the browser keeps**.
- **What the settings do not reach yet** (the owner's texts on the front page, the words of the test case's trade) is listed in `docs/company-audit.md`.

## Rules
- **Roles: editor and viewer**: The page never holds an address, only its SHA-256; a new tool that changes something checks `PORTAL.shell.viewer()`; Be honest about it: this is a convenience of the page, not a lock.
- **Activity in this browser**: It is this browser's own record.
- **The shared store, behind the sign-in**: and so are the company's settings; The binding is made by the owner in Cloudflare's dashboard; no key or secret is involved, and none is ever asked for in the chat.
- **An empty start for a new company, and which pages exist**: A page kept by hand whose data file is missing is built from its empty form; A form holds no sentence, no figure and no name: nothing is invented; `"pages"` in the company's settings lists the pages that exist.
- **Who may sign in (section 20, step M1)**.
- **The drives of Choose from my drive (plan step U13)**: `drives` in the company's settings, public app ids alone (no secret ever kept, a secret's shape refused), one rule twice (`engine/company.py` `drives`, `PORTAL.drive.settings`); empty: "not set up"; the steps in `docs/company-settings.md`.

## The real data apart, a made-up company in its place (restructuring step RS5)
- **The first company's real data lives in the private repository `madavai/DTC-kit`; `tools/make-sample.py` writes a made-up company (invented names, the real files' shapes, the same bytes every time) into `sample/made-up/`**: where the live app is built from is `docs/data-home.md`.

## The fictional company in, the real data out (step NV1)
- **Only Brenvo in the app; the test company for the checks**: the app's settings list no page and no sample (`"pages": []`), built as an empty start; `data/` is the made-up test company's (`tools/make-sample.py`), walked only as `.test/` (`python3 -m engine build --test`, `portal.test_settings()`); the example `sample/brenvo/example.json.gz` (`tools/make-example.py`) beside the page, added once per browser (`example.js`, `PORTAL.workspace.add`, `portal.example`), deleted by its three dots; no switch.

## Admin Control's switches (plan step OL0)
- **The company's settings hold one key, `admin`**: the surfaces each capability is switched off on (`{ "<row>": ["slides" | "dashboards"] }`), nothing for what is on; one rule (`engine/company.py` `admin`, `PORTAL.core.clean`, the store's `company`), held equal by `tests/test_core.py`; in this browser under `portal.admin` (never inside `portal.company`, whose values move from theme to theme), a part of the backup, shared with the company's settings.

## The store's doors (plan step PF0, the deep review's S2, S3, S8)
- **The emblem is read and written again, never searched**: one allow-list rule, one text in `templates/brand.js` (`PORTAL.brand.clean`) and `functions/api/store.js` (`emblem`), on what is saved, served and already kept; `coUse` is the one place that writes a block's `mark`; a new element or attribute is a word of its lists, in both (`tools/check-store.mjs`, `tests/test_doors.py`).
- **Who is asking is one rule, `who(request, env)`**, one text in the store and the assistant: the sign-in's signed token verified once the host's settings `ACCESS_TEAM_DOMAIN` and `ACCESS_AUD` are set (never a value in the code or a chat), the header until then; no other place reads the header; once set, roles that cannot be read refuse every save (`maySave`, 503 in words), until then nobody is refused who was let through before.
- **When and who are the store's to say**: a stamp is never later than now (two minutes of a clock's lead), a kept one is brought back; who is the address that signed in; the main save is an editor's.

## The foot of a downloaded page and the app's mark (step BR1)
- **`foot` in the company's settings (step TH-F)**: the foot every design theme starts with: `rights` (the copyright's holder), `about`, `web`, `links` (name, url, shape), one rule (`engine/company.py` `foot`, `PORTAL.filelook.footKeep`), handed as `PORTAL.foot`; a theme sets its own over them, never Settings. The app's mark is the owner's logo of 19 December 2026 (observation 394, from `logo-original.png`), the same picture everywhere it shows (`mark.png`, the icons), in no downloaded file; the home's band keeps its own (`band-mark.png`).

## The security leftovers (step SEC)
- **A cover's kept drawing is read by the emblem's rule** (`PORTAL.brand.drawing`, `coDrawn`, the show's `drawn`; `tools/check-drawing.mjs`); a refused save is said in three languages (`shRefused`); a store's file part is bytes (`nosniff`, attachment); a kept `href` is `#name` or https (`safe` in `views/lib/edit.js`, which left with the pages edited in place in step CL8).

## The last security items (step SEC2)
- **A document from someone else is cleaned before it is kept; the functions answer no other address**: `PORTAL.workspace.clean` in `write` (values only, a reader's own rule published as `keptRules`), `foreign(request)` first in the store and the assistant (a read too), the print frame sandboxed, the picker's message from https; the script switch the one line `ENFORCE_SCRIPTS`.

## The app's own web address (step DM2; the foot left it, step TH-F)
- **`address` and Settings > Web address**: the app's web address (https, no question, no fragment; one rule in `engine/company.py`, `PORTAL.brand.site`, the store's `siteClean`), set in one window after Admin Control, kept under `portal.site` (only when it differs), backed up and shared with the company's settings; the foot's words typed there before are carried once into the default theme (`siteCarry`, `coTake`), never lost.
## The store's objects (step SC-store with DM1, observation 340)
- **One object for the company, one for each person, bound at the host (`STORE_OBJECTS`)**: the company's holds the actions (a row each, saves one after the other, the latest 300 shown, older paged by `before`, the oldest action's stamp with its id, `place`: step FX16), what was removed and the trail's shared lines; a person's their own trail and their own work (`KINDS` of `objects/rules.js`: boards, plans, stickers, comments, sources, dashboards since DRV2 with their files `?file=`; decks later); the rules are `objects/rules.js` alone; no binding: the one key as before; the key carried once (`seedOnce`).
- **Changes only (decision 4535)**: the page sends what changed since the store's last stamp with `since` and takes back what changed since; a return with nothing changed is a read (`shSend`, `shJoin`); a person's own work is carried by `templates/shell/mine.js` (`MINE`, one line a kind, `portal.mine` this browser's own), the browser's copy the offline copy; `tools/check-store.mjs`, `tools/check-objects.mjs`.

## Roles by the company's directory groups (step SC-sign, observation 340)
- **`signin` in the company's settings names one to three groups and their roles, never addresses**: the policy one rule a group (`engine/access.py` `plan_groups`, `CF_ACCESS_IDP_ID`), the store's role from the verified token's groups alone (`roleOf`; no known group a viewer; no verified token, saves refused), the page its own role only (`/api/store?who=1`, block `{ by: "groups" }`); a wrong `signin` stops the build and the job; none: `roles.json` and `access.json` as before.
## A new company (step SC-co, observation 340)
- **One host project per company, made by a script (`engine/host.py`, `python3 -m engine host <settings.json> [--out] [--dry-run]`)**: the company's site from its own `data` and `roles` (none named: empty, never this repository's `data/`), the functions, the objects' Worker, `wrangler.toml` with `DTC_STORE`/`STORE_OBJECTS`/`STORE_FILES`, `signin/application.json` (the policy `signin/policy.json` is SC-sign's), `host.json`, `HOST-STEPS.md`; it never calls the host and stops on a secret; `tests/test_host.py` proves two companies share nothing.
- **A company with directory groups gets the store's roles (step T172)**: its host folder's `site/roles.json` is `roles.served()` (the groups' SHA-256 and roles, the claim; no name, no list), `HOST-STEPS.md` says the groups step (7b), a wrong `signin` is refused in words; without groups as before.

## The logo's rule in the store (step TH-E)
- **One text with the page's** ("the logo's rule", `templates/filelook.js`, `functions/api/store.js`; `tests/test_doors.py`), on what is saved and served; change the two together.

## The example's rows (step FX29, decision 5913)
- **Each row of a tab fills the twelve columns**: values in `sample/brenvo/build/rows.json`, laid by `tools/make-example.py`, held by `tests/test_example_rows.py`; a width is one the app has (`WS` of `widgets/model.js`: any other is drawn half wide); never the example edited by hand.
- **A step a note of the example names is the app's of today (step BU1)**: `WORDS` and `NAMES` of `tools/make-example.py`; a way's pieces are held by `tests/test_example_rows.py`, each chart's cards and rows on that chart by the walk's block "BU1: a step the example's notes name is the app's"; an option renamed is renamed there too, and a row that moves to another card is an exact piece of `WORDS`, added by the step that moves it, the example made again (step WK-A, decision 10043).
