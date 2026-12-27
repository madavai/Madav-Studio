# PF6b built: what the first screen does not need stands after the shell (17.1; the deep review's D5, second half)

Built 19 December 2026 on `claude/s17-PF6b` from `origin/main` (d7f418ca). Decisions 4500 to 4504 (`docs/adr/4500-…`,
`docs/reference/build.md`); 4505 to 4519 free.

## Risks first
- **The home on a slowed laptop comes a little later on a first visit** (2.12 s to 2.26 s, three passes, median), though its first paint
  is sooner (1.12 s to 0.92 s): the home now waits for the blocks after the shell, and by then the waiting scripts (the Help's book, the
  editing screen) are run first on a busy processor. On the phone profile and the laptop the home is sooner (below). Running the first
  route ahead of the waiting scripts is a later step.
- **The home still needs the chargeback lines and the leadership block to draw its tiles**: they travel after the shell, so the shell's
  bar is drawn sooner but the home's tiles wait for them (`PORTAL.late()`). The blocks the shell reads before its first route (`fp-data`
  605 KB, `ic-data` 359 KB, `sx-data`, `ro-data` and the small ones) stay before it; moving those needs their readers made to wait.
- **A new reader of a moved block before the first route would read nothing**: whatever reads `cb-data` or `lt-data` must run after
  `PORTAL.late()` is kept (the first route and `dataIn` already do). `tests/test_split.py` holds the list equal to the blocks after the shell.
- **The Help's button stands from the start**: while the page arrives it is offered, and settled once the Help's tag stands (a page with
  no Help would show it a moment). F1, "?" and the button asked before the Help's file has run open the manual at DOMContentLoaded.
- **Key order**: the Help's window-level key listener is now registered after the shell's colour window's; neither stops the other
  (`stopPropagation` only), so both still hear a key as before.

## Measured (`tools/perf/load.js`, three passes each, median; over HTTP/2 as the host serves, `H2=1 node tools/perf/serve.js`)
Before = main's page (d7f418ca); after = this branch.

| | Laptop before | Laptop after | Slowed before | Slowed after | Phone before | Phone after |
|---|---|---|---|---|---|---|
| First paint | 0.36 s | 0.25 s | 1.12 s | 0.92 s | 4.35 s | 3.06 s |
| The home usable, first visit | 0.62 s | 0.52 s | 2.12 s | 2.26 s | 5.42 s | 4.77 s |
| Blocking, first visit | 0.14 s | 0.10 s | 1.00 s | 1.04 s | 1.09 s | 1.17 s |
| A dashboard usable | 0.30 s | 0.29 s | 1.65 s | 1.55 s | 1.78 s | 1.73 s |
| First paint, second visit | 0.27 s | 0.20 s | 0.92 s | 0.48 s | 1.02 s | 0.51 s |
| The home usable, second visit | 0.43 s | 0.46 s | 1.85 s | 1.72 s | 1.99 s | 1.68 s |

No error on any pass. Before the shell: 12,929 KB to 7,819 KB of text (the page's part and the scripts before `shell-app`).

## Budgets (`tools/perf/budgets.json` "page", held by `tests/test_split.py`)
Before the shell at most 8,300 KB (was 13,600); the waiting scripts at least 3,400 KB (was 1,400); the page's text after the shell at
least 2,900 KB (new, `afterAppPageKBMin`). The page 5,694 KB, 105 files, unchanged.

## Checks
Unit tests (553), `tools/tokens.py --check`, `node --check` (the joined shell, `tools/check-split.mjs`), `tools/check-ledger.mjs`,
`tools/check-split.mjs` (gains: the Help's button and `CAN.help`, F1 and Escape, "?", the Help asked before its file arrives), a fresh
build equals `site/`. `tests/test_help.py` brought to the new order (the Help after the shell).
