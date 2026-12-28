# PF6 built: the page at the web address with its scripts as files of their own (17.1; the deep review's D5)

Built 19 December 2026 on `claude/s17-PF6` from `origin/main` (6ce20c29). Decisions 4390 to 4396 (`docs/adr/4390-…`,
`docs/reference/build.md`); 4397 to 4419 free. The owner's choice Q4: "Separate at web address".

## Risks first
- **The first paint on the phone profile comes later** (3.9 s to 4.4 s over HTTP/2), though the home is usable a little sooner
  (5.65 s to 5.44 s) and blocks half as long (2.06 s to 1.13 s): the page and the scripts before the shell now travel side by side, and
  the browser paints nothing before the shell draws. The first visit still carries everything before `shell-app` (the Help's book
  2.1 MB, the home's data blocks 4.1 MB): D5's other half (read them when first used) is what makes the first visit much sooner.
- **Over HTTP/1.1 the first visit is much slower** (phone: the home 5.7 s to 7.2 s, 105 files at six at a time with 150 ms each):
  the host serves HTTP/2, so this does not reach the owner; a host that served HTTP/1.1 would need the files joined into fewer.
- **A script's text through one function**: `PORTAL.code(id)` reads a file of its own with a synchronous request, once, when a
  download or the reader's worker asks; from the browser's store it is quick, but it is synchronous. Anything new that reads a
  script's `textContent` would get nothing at the address: the rule in `docs/reference/build.md` says so.
- **The walkthrough reads the one file** (`tools/whole.js`), the same app in the same order; the split page's own loading, the
  download and the offline copy are held by `tools/check-split.mjs` in a browser (in `tests/test_split.py`).
- **Nothing reordered**: moving the Help after the shell would change which key listener runs first (F1, `?`) and when the Help's
  button is shown (`CAN.help` in `templates/shell/bar.js`); left for D5's other half.

## Measured (`tools/perf/load.js`, three passes each, median; before = main's page, after = this branch)
Over HTTP/2 as the host serves (`H2=1 node tools/perf/serve.js`, the script files kept a year as `site/_headers` says):

| | Laptop before | Laptop after | Phone before | Phone after |
|---|---|---|---|---|
| Page travelled (KB, compressed) | 4,475 | 2,238 + the files | 4,475 | 2,238 + the files |
| First paint | 0.45 s | 0.39 s | 3.87 s | 4.42 s |
| The home usable, first visit | 0.81 s | 0.67 s | 5.65 s | 5.44 s |
| Blocking, first visit | 0.21 s | 0.16 s | 2.06 s | 1.13 s |
| A dashboard usable | 0.52 s | 0.52 s | 2.07 s | 2.17 s |
| First paint, second visit | 0.33 s | 0.30 s | 1.23 s | 1.08 s |
| **The home usable, second visit** | **0.63 s** | **0.46 s** | **2.66 s** | **1.91 s** |

Over HTTP/1.1 (`node tools/perf/serve.js`; after measured before the four trailing scripts waited): laptop second visit 0.59 s to
0.50 s; phone first visit 5.70 s to 7.23 s, second visit 2.83 s to 1.94 s.

## Budgets (counts, `tools/perf/budgets.json` "page", held by `tests/test_split.py`)
The page 5,692 KB (ceiling 6,000); script written in it 51 KB, `boot` alone (60); 105 files (120); before the shell 12,929 KB (13,600);
after it, waiting, 1,561 KB (at least 1,400).
