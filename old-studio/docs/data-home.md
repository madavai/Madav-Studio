# Where the real data lives, and where the live app is built from (step RS5)

**Superseded by step NV1 (20 December 2026, decision 4910)**: the owner chose "Only Brenvo stays. No other company data stays.", so
the live app is no longer kept on real data by any of the ways below. The app people open lists no built-in page and carries no
company's data; the example is the fictional company Brenvo (`sample/brenvo/`); `data/` holds the made-up test company for the checks;
the refresh job reads no other repository. The real data stands in git history and in `madavai/DTC-kit`. What follows is kept as the
record of the ways that were weighed.

Step RS5 of `docs/plan-restructure.md` takes the first company's real data out of this repository and puts a made-up company,
written by `tools/make-sample.py`, in its place. The app the owner opens must keep showing the real data. This page says how.

## Why it is not only a move of files

- The built page carries its data inside it: `python3 -m engine build` writes the figures, names and photographs into
  `site/index.html`.
- `site/` is committed, and the live app (Cloudflare Pages, project at `dtckit.pages.dev`, behind Cloudflare Access) serves the
  `site` folder of this repository's `main` as it is, on every push to `main`. The same Pages project runs the shared store and
  the assistant (`functions/api/`, the store's binding `DTC_STORE`).
- The refresh job (`.github/workflows/refresh-data.yml`) reads the uploaded files from `DTCKit/OpsData`, rebuilds and commits
  `data/` and `site/` to `main`.

So the day `data/` and `site/` here hold the made-up company, the live app shows the made-up company, unless the live app is
built from somewhere else. Taking the data out therefore also decides where the real app is built and served from.

## What is done already (nothing live changed)

- **The real data is in the private repository `madavai/DTC-kit`**, main at c573ff8, copied unchanged from this repository's
  main at 62894eb: the uploaded files in the folders the refresh job reads (`Chargeback/`, `People/`, `Projects/`, `CHRs/`,
  `RunSupport/`, `Budget/`), `data/`, `sources/`, `assets/people/`, `site/chargeback-detail.html` and `site/snapshots/` (about
  46 MB). Nothing reads it yet.
- **The made-up company**: `tools/make-sample.py` (with its hand-kept pages in `tools/sample_pages.py`) writes
  `sample/made-up/`: the same folders as here (`inbox/<kind>/`, `sources/`, `data/`), with invented names, the same columns and
  shapes as the real files, and its data files made by the engine's own readers. The same script always writes the same bytes.
  It replaces nothing yet.
- **Still here, unchanged**: `data/`, `inbox/`, `sources/`, `assets/people/`, `site/` and the refresh job. The live app is as it was.

## Three ways that keep the live app on real data

### Way 1 (recommended): Cloudflare builds the real app, fetching the data repository at build time

The Pages project stays connected to this repository and keeps its address, its sign-in, its store binding and its functions.
It gets a build command: a short script of this repository (`tools/build-live.sh`, to be written once the owner chooses this
way) that fetches `madavai/DTC-kit` with a read-only token, lays its `data/`, photographs and pages over the checkout, runs
`python3 -m unittest discover -s tests` and `python3 -m engine build`, and copies `site/chargeback-detail.html` and
`site/snapshots/` into `site/`. This repository's committed `site/` is the made-up company; what Cloudflare serves is the real one.

- **The refresh job** changes to: fetch `madavai/DTC-kit`, read the newest uploaded files, rebuild, keep the month's snapshot, and
  commit `data/` and `site/snapshots/` back to `madavai/DTC-kit` (never here); then ask Cloudflare to rebuild through a deploy hook.
- **What the owner does, outside the repository** (each a secret typed into a service's own settings page, never into a chat):
  1. In GitHub, create two fine-grained tokens limited to `madavai/DTC-kit`: one with "Contents: read" (for Cloudflare), one with
     "Contents: read and write" (for the refresh job).
  2. In GitHub, `DTCKit/DTCKit` > Settings > Secrets and variables > Actions: add the read-and-write token as `DATA_REPO_TOKEN`.
  3. In Cloudflare, Workers & Pages > the project > Settings > Variables and Secrets, environment **Production only**: add the
     read token as the secret `DATA_REPO_TOKEN`.
  4. In Cloudflare, the project > Settings > Build: build command `bash tools/build-live.sh`, output directory `site`
     (as now). Then Settings > Builds > Deploy hooks: create a hook for `main`; add its address in GitHub as the secret
     `CF_DEPLOY_HOOK` of `DTCKit/DTCKit`.
  5. Tell the coordinator it is done. The session then starts a deploy, checks it (below), and only then replaces the real data
     here with the made-up company.
- **What can break, and how it is checked**:
  - A build that fails (a token expired or missing, the data repository unreachable, a test that fails on the real data) is
    not published: Cloudflare keeps serving the last good deployment. The script fails a production build that has no token
    rather than publish the made-up company. Checked: the deployment's log names the data repository's commit it was built
    from, and the served page's chargeback range and leadership names are the real ones (read through `gh api` check runs and
    the deployment log, as the handoff already does for Cloudflare's deploys).
  - Branch previews get no token (it is set for Production only), so they show the made-up company. Worth checking in
    Cloudflare Access whether the preview addresses (`<branch>.dtckit.pages.dev`) are behind the sign-in too: today they carry
    the real data.
  - Cloudflare's build image must have Python 3.8 or later and git (it does today); the build uses the standard library only
    and takes about three seconds.
  - A fine-grained token expires on the date chosen when it is made; the build then fails safely and the owner renews it.
- **The published Claude artifact** is built the same way: a session that has `madavai/DTC-kit` attached lays the data over its
  checkout before `python3 -m engine artifact` (the `publish` skill gets that step).

### Way 2: the refresh job builds the real app and uploads it to Cloudflare itself

The job here fetches `madavai/DTC-kit`, builds with the real data and uploads `site/` and `functions/` straight to Cloudflare
(a "direct upload" deploy with Cloudflare's command-line tool). Nothing real is committed anywhere but the data repository.

- **The owner**: a Cloudflare API token with "Pages: Edit" and the account's ID, entered in GitHub as secrets; a token on
  `madavai/DTC-kit` as in Way 1. As far as Cloudflare's rules are known, a project connected to a repository cannot be turned
  into a direct-upload project, so this needs a **new Pages project**: a new address, its own Access application (the list of
  who may sign in again), the store's binding `DTC_STORE` made again on the new project (the store's contents stay, they live in
  the namespace), and the old project stopped or deleted so that it no longer shows the made-up company at the old address.
- **What can break**: everything a new address brings (bookmarks, the installed app, the email report's link); the job becomes
  the only way the app is ever deployed, so a change of code needs a deploy too (on every push to `main`).

### Way 3: the data repository builds and holds the real site, and the hosting is pointed at it

A job in `madavai/DTC-kit` fetches this repository's code, builds with its data and commits the built `site/` (and `functions/`)
into `madavai/DTC-kit`; Cloudflare serves that repository.

- **The owner**: a token on this repository for the data repository's job; Cloudflare's GitHub app given access to the
  organization `madavai`; and, since a Pages project cannot be moved to another repository as far as is known, a new project
  with the same consequences as in Way 2.
- **What can break**: two repositories to change for every code change (the code here, a rebuild there); the built site
  (about 20 MB a build) grows the data repository's history with every refresh.

### Recommendation

**Way 1.** It is the only one that keeps the address, the sign-in, the store, the functions and installed apps as they are; a
failing build keeps the last good app online; the owner's steps are four entries in two settings pages; and it is undone by
clearing the build command. Ways 2 and 3 each need a new Pages project, so a new address and a new sign-in list.

**Before the switch, one choice for the coordinator**: whether `madavai/DTC-kit` also becomes the repository people upload to
(its folders are already those of `DTCKit/OpsData`; OpsData's small job that starts the refresh would move there), or whether
OpsData stays for uploads and the data repository keeps only what is built. Either works with Way 1; one data repository is
simpler.

## After the owner's steps: the rest of RS5

1. Merge `tools/build-live.sh` and the refresh job's new form (harmless until the build command is set).
2. The owner's steps above; a deploy checked as said.
3. Replace `data/`, `inbox/`, `sources/`, `assets/people/`, `site/chargeback-detail.html` and `site/snapshots/` here with the made-up
   company (`python3 tools/make-sample.py --out .` then a build), and change the checks that name the real sample's file
   (`tests/messy.py`, `tests/test_portal.py`, `tools/check-served.js`: the first company's export page becomes
   the test company's `chargeback_export.html`), and the refresh job's commit of `data site` (it would put the real data back here).

## The history still holds the real data

Removing files from `main` does not remove them from git's history: every earlier commit of this repository still holds the real
data, the photographs and the sources, and anyone who can read the repository can get them back. Taking them out of the history
means rewriting it, which breaks every open branch and session. Advised (as in `docs/plan-restructure.md`): leave the history as it
is while the repository stays private; if it ever becomes public or moves to another organization, start it there from a clean
copy without history.
