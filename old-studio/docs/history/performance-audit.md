# Performance and best practices: the audit (observation 257)

Measured on 16 December 2026 on `main` at `24b0a7c8` (SH-C, #297), for section 17. Nothing in the app was changed: this page and the
measuring kit in `tools/perf/` are the only output. The owner: "So far, we only focused on building features. We never focused on
performance of application and best practices." Chosen: **"Measure now, fix after OL"**.

## In plain words

- **On a laptop the app is quick.** The home is ready in about half a second, a dashboard opens in a third of a second, and typing,
  Settings and presenting answer at once.
- **On a phone the first open is slow: about 5 seconds before the home can be used.** The page is one file of 12 MB (3.8 MB as it
  travels), and the phone has to download it and read all of it before anything works, although two thirds of its program is not
  used on the home.
- **Opening a dashboard on a phone or an older laptop freezes the screen for 1 to 1.7 seconds**, and each change to a tile on the
  editing screen takes half a second to three quarters of a second on an older laptop. A good app answers a click within 0.2 seconds.
- **The downloaded portal file is broken since 15 December**: it shows an error on every dashboard (a small slip in the code that
  takes out the parts only the web address uses). Anyone who receives a file feels this first.
- **No memory leak.** Ten minutes of switching between the home, dashboards and a presentation stays at about 67 MB.
- **The first visit downloads the whole page twice** (the offline copy asks for it under a second name).
- **Accessibility basics are in place** (every control has a name, every picture its words, motion stops when the reader asks), with one
  gap: some light text on white, mostly the app's blue, is below the contrast a reader with weaker eyesight needs.
- **Two security points to tighten before the app is opened wider**: the cleaner of a shared emblem works by searching for bad
  words and can be got round, and the assistant and the shared store let anyone who reaches the address use them while the roles are
  empty, with no limit on how often.

## How it was measured (to run again)

- **Machine**: a cloud Linux container, 4 cores of a 2.3 GHz server processor, 15 GB of memory; Node 22, Python 3.13; the browser
  installed for the walkthrough (`npm run check:browser`), headless.
- **Served** by `tools/perf/serve.js`: gzip when asked, an ETag so a repeat visit can be answered "not changed", `no-cache`. The
  published artifact is wrapped as `tools/check-served.js` wraps it.
- **Profiles**: *laptop* 1440 by 900, the machine's own speed; *phone* 390 by 844, touch, the processor slowed 4 times, a mid network
  (10 Mbit/s down, 3 up, 150 ms each way); *slow laptop* 1440 by 900, the processor slowed 4 times (the editing screen is laid out for a
  wide screen, so the work while in use is measured there; on a phone it has no right pane).
- **Words**: *ready* = the page's content is drawn; *usable* = ready, and then 1.5 s pass with no task longer than 50 ms (the browser's
  "long task"; while one runs, the page does not answer); *blocking* = the time of the long tasks above 50 ms, added up; *slowest input*
  = the longest time from a click or key to the next frame. Times in ms; the median of 3 runs for the portal, 2 for the other files.
- **Again in four minutes**: `python3 -m engine build`, then `node tools/perf/run.js` (sizes, start, load on laptop and phone, the
  work on a slow laptop) prints each number against its ceiling in `tools/perf/baseline.json` and fails above one;
  `node tools/perf/run.js --soak 2` adds memory. Each script also runs alone: `load.js`, `start.js`, `interact.js [slow|laptop]`,
  `soak.js <minutes>`, `a11y.js`, `python3 tools/perf/sizes.py site/index.html`. One run is noisy (a second run of the slow laptop gave
  `editOpen` 461 against 1057): run again before calling a miss.

## 1. Size

| What | Measured | A good app of this kind | Gap |
|---|---|---|---|
| `site/index.html` | 12.0 MB; 3.91 MB gzipped (3.82 MB on the wire) | under 1 MB of code and data at start for a phone | about 4 times |
| Program (scripts run at start) | 6.45 MB in 50 scripts; 6.27 MB compiled at start, 32% of it used to show the home | only what the first screen needs | 4.3 MB not used at start |
| Data blocks (JSON) | 4.33 MB | what the first screen reads | the chargeback block alone is 2.43 MB |
| Styles | 0.68 MB (`shell-style`), of which 0.30 MB six fonts | | fonts fine |
| Stylesheets kept as text for views | 0.56 MB (`css-portal` 328 KB, `viewer-src` 199 KB, `css-leadership` 30 KB) | | see finding 6 |
| Pictures written in | 1.30 MB: photos 0.86 MB (leadership), PNG 0.35 MB, WebP 0.09 MB | photos in a modern format, sized to how they show | about half could go |
| Help (`shell-help`, from `templates/help/manual.json`) | 1.00 MB, run at start | opened on demand | all of it |
| Words of the other languages (`templates/shell/languages.js`) | 0.60 MB inside `shell-app` | the reader's language only | most of it |
| Register (`shell-register`) | 169 KB | | |
| Icons (`ic-data`) | 369 KB packed, 1.7 MB once unpacked at start | | |
| Gallery (`tp-data`) | 31 KB | | fine |
| Sample content's theme (`sm-data`) | 21 KB | | fine |
| App manifest (`site/manifest.webmanifest`) | 328 KB (icons written in) | a few KB, icons as files | fetched at install |
| Published artifact (`.artifacts/`) | 12.0 MB (one file) | | as the portal |
| Downloaded portal file (Settings) | 9.70 MB; 4.67 MB gzipped | | packed scripts are a third larger and squeeze less |

**The ten largest pieces**: `cb-data` 2.43 MB (the chargeback lines), `shell-app` 1.19 MB, `shell-help` 1.00 MB, `shell-editor`
0.92 MB, `shell-canvas` 0.71 MB, `lt-data` 0.71 MB (the leadership page and its photos), `shell-style` 0.68 MB, `view-lib-explore`
0.68 MB, `fp-data` 0.57 MB (the front page, with its pictures), `ic-data` 0.37 MB.

## 2. Load

Median of 3 runs (portal) or 2 (artifact, downloaded file).

| What | Laptop | Phone | A good app | Gap |
|---|---|---|---|---|
| Page downloaded | 0.16 s | 3.3 s | | the page's size |
| First paint | 0.34 s | 3.3 s | 1.8 s on a phone | 1.5 s |
| Home usable, first visit | 0.57 s | **5.0 s** (blocking 1.6 s, longest task 0.77 s) | 2.5 to 3.8 s on a phone | 1.2 to 2.5 s |
| Home usable, repeat visit | 0.43 s | 2.6 s | | |
| A dashboard (Chargeback) usable, from the home | 0.31 s (one task of 0.30 s) | **2.0 s (one task of 1.7 s)** | answers within 0.2 s | 1.5 s frozen |
| Back to the home | 0.08 s | 0.44 s | | |
| Published artifact: home usable | 0.74 s | 5.2 s | | as the portal |
| Downloaded portal file: home usable | 0.61 s | 5.8 s (it unpacks its scripts first) | | **and an error on the dashboards** (finding 1) |

- Of the laptop's first 0.57 s, the browser spends 0.39 s reading the 12 MB of HTML, 0.17 s compiling scripts and 0.28 s running them
  (a trace of the start).
- **Repeat visit**: the service worker asks the network first (`site/sw.js`), so a repeat visit is as fast as the host's "not changed"
  answer: with an ETag it is answered from the browser's own copy (seen). A host that sends no ETag or date makes every visit a full
  download. The offline copy is only used without a network.
- **First visit**: the service worker's install asks for `./` and `index.html` as two files (`site/sw.js`, `FILES`; written by
  `engine/build/app.py`), so the 3.8 MB page is downloaded a second time, plus the 328 KB manifest.

## 3. Work while in use

Slow laptop (processor slowed 4 times); the laptop's own speed in brackets. *Usable* as above; *slowest input* is the longest click or
key to frame.

| Action | Usable | Longest task | Slowest input | A good app | Gap |
|---|---|---|---|---|---|
| Read the sample's largest file (`2026.xlsx`, 1 MB, 9,908 rows) | 0.95 s (0.60) | 0.1 s | | | reads in the background: fine |
| Its Charts step | 1.27 s (0.21) | 0.57 s | 0.21 s | 0.2 s | 0.4 s |
| **The dashboard made from it, opened** | **1.39 s (0.29)** | **1.0 s** | | | 0.8 s frozen |
| Its editing screen opened | 0.46 to 1.06 s (0.12) | 0.82 s | | | |
| A tile picked | 0.28 s (0.09) | 0.21 s | **0.29 s** | 0.2 s | 0.1 s |
| A tile's chart type changed in the right pane | 0.56 s (0.08) | 0.32 s | | 0.2 s | 0.35 s |
| A tile's width changed in the right pane | 0.57 s (0.08) | 0.36 s | | 0.2 s | 0.35 s |
| A tile moved (dragged across the board) | 0.79 s (0.14) | 0.31 s | | | |
| Done (the editing screen shut) | 0.57 s (0.24) | 0.33 s | **0.39 s** | 0.2 s | 0.2 s |
| Settings opened | 0.12 s (0.04) | none | 0.06 s | | fine |
| A ten-slide presentation brought in, made | 0.72 s (0.12) | 0.16 s | | | fine |
| A slide's editing screen opened | 0.60 s (0.05) | 0.27 s | | | |
| Typing on a slide (48 keys) | | none | 0.05 s | 0.1 s | fine |
| Present started | 0.19 s (0.04) | 0.16 s | | | fine |
| Next slide while presenting | 0.16 s average, 0.23 s at most (0.01) | 0.21 s | **0.25 s** | 0.1 s for a slide | 0.15 s |

- **Where the time goes** (a CPU profile at the laptop's speed): opening Chargeback, 0.25 s in `view-lib-explore`, led by `agg`
  (`templates/views/lib/explore.js:140`), reading every row for "ideas" (`templates/views/lib/widgets/reading.js:42`: every row turned
  into text to find rows written twice, on each draw) and `cube` (`templates/views/lib/widgets/lines.js:179`); then layout forced by
  reading sizes while writing (`getBoundingClientRect` 37 to 53 ms per action; `templates/rowfit.js:73` `fit`, `templates/shell/bar.js:154`
  `barMeasure`). A tile change spends most of its time in the browser's own style and layout (`(program)` 132 to 174 ms), the sign of a
  large part of the board drawn again.
- **At start, scripts run whether used or not**: 6.27 MB compiled, 32% used for the home. The least used: `shell-editor` 896 KB (3%
  used), `view-lib-explore` 662 KB (2%), `shell-present` 250 KB (6%), `shell-deckfile` 151 KB (2%), `shell-brand` 102 KB (8%),
  `shell-blocks` 166 KB (12%), `lib-support` 128 KB (11%), `shell-canvas` 695 KB (25%). `shell-help` (972 KB) and `shell-register`
  (163 KB) are "used" only because their contents are written as code run at start.
- The chargeback block (2.4 MB) is read again from its text by each view that asks for it (`templates/shell/views.js:4`,
  `ctx.data`): 8 to 12 ms a time on a laptop, four times that on a phone. Small; the home already keeps its own copy
  (`templates/views/home.js:194`).

## 4. Memory

| When | JS memory | Elements | Listeners | A good app | Gap |
|---|---|---|---|---|---|
| The home, just opened | 12.5 MB | 1,228 | 173 | | |
| After a dashboard made from a file and its editing screen | 24.7 MB | 7,555 | 2,757 | | |
| After a ten-slide presentation was made, edited and presented | 29.1 MB | 13,822 | 4,004 | | |
| Every page, the file's dashboard and the presentation opened once | 64.5 MB | 31,677 | 7,665 | | |
| **After 10 minutes of switching** (70 rounds of nine pages, presenting every third round, the editing screen every fourth) | **67.5 MB** | 92,315 | 8,241 | flat | **no leak** |

- The memory stays flat (64.5 to 67.5 MB over ten minutes). The count of elements rises (30,000 to 120,000) and then falls back
  (51,000 at minute 6): elements thrown away and gathered later, not kept. It shows how much is built afresh on each switch.
- **Styles copied into every view**: after six pages, 85 `<style>` elements in 22 shadow roots hold **6.8 MB of stylesheet text**
  (the 328 KB portal stylesheet, its heavier and larger copies, `templates/shell/settings.js:52-90`, written into each). Only the show
  shares one parsed sheet (`templates/present/show.js:10-30`, `adoptedStyleSheets`); the editing screen
  (`templates/editor/screen.js:72`), the chooser (`templates/chooser.js:111`), the Charts step (`templates/shell/documents.js:657`)
  and each emblem on a slide (`templates/present/mode.js:137`) write the whole text again.
- **Storage per browser**: 406 KB of local storage after the soak, 200 KB of it `portal.canvas` (one ten-slide presentation); a
  file's rows go to IndexedDB (`templates/ingest.js`, `templates/shell/watched.js`), and the app warns when the browser's room runs
  short (`templates/shell/documents.js:108,472`). Local storage holds about 5 MB in most browsers: at this rate, 20 to 25
  presentations of ten slides fill it.

## 5. The downloaded portal file and the published artifact

| What | Measured | Gap |
|---|---|---|
| Downloaded file (Settings, "Download HTML") | 9.70 MB, 4.67 MB gzipped; home usable 0.61 s laptop, 5.8 s phone; **"std is not defined" on the dashboards** | broken (finding 1); its packing (`templates/shell/views.js:272-279`: each script XOR-ed and written in base64, then unpacked and run at open) makes it a third larger, squeeze worse, and costs 0.8 s more on a phone |
| Published artifact (`python3 -m engine artifact`) | 12.0 MB; home usable 0.74 s laptop, 5.2 s phone | as the portal; served without the service worker |

## 6. Best practices

- **Code run at start that could wait**: Help (1 MB), the editing screen, the canvas, presenting, the presentation package, the
  explorer and the other languages' words all run at start (section 3). The portal already keeps one script as text until it is
  needed (`viewer-src`, `type="text/plain"`): the same way fits the one-file rule.
- **The same work done twice**: a tile change draws a large part of the board again (section 3); "ideas" turn every row into text on
  every draw (`reading.js:42`); sizes are read while the page is being written (`rowfit.js:73`, `bar.js:154`, 204 calls of
  `getBoundingClientRect` in `templates/`).
- **Listeners and timers**: 1,415 `addEventListener` against 85 `removeEventListener` in `templates/`. Most sit on elements thrown
  away with them, and the soak found no leak. One timer can run for ever: `templates/editor/stepgal.js:70` (`alive`) clears its
  interval only after its drawing has been shown once, so a drawing made and never shown keeps its timer. The home's one-second beat
  (`templates/views/home.js:198`) runs for the life of the page but does nothing while hidden.
- **Pictures and fonts**: six fonts as WOFF2 written in (296 KB; fine, `font-display:block` costs nothing for a font already in the
  file). Leadership photos are JPEG (0.86 MB), the front page PNG (0.35 MB): a modern format sized to how they show would about halve
  them. The manifest writes its icons in (328 KB) on purpose (`engine/build/app.py`, the build's rules).
- **Accessibility** (`tools/perf/a11y.js`, home, Chargeback, Operational KPIs, People, in light and dark, motion reduced): no control
  without a name, no picture without words, no animation running when the reader asks for less motion (108 reduced-motion rules,
  186 `:focus-visible` rules, 668 `aria-label`). **Contrast**: light theme, text below 4.5:1 on 9 to 17% of the texts checked (39 of
  127 on the home, 166 of 1,155 on People), mostly the accent blue on white at 3.9 to 4.0:1 ("New folder", figures, "+ Tab",
  totals), the bell's count at 2.2:1 and the "Main" tab at 2.5:1; dark theme 0 to 3% (the same bell and tab; a bar's figures at
  1.3:1 on People may be a wrong reading of a bar behind the text). The checker reads the colour behind a text from its parents, so
  a figure over a picture or a gradient is not checked.
- **Security**
  - *Values, never code*: markup reaches `innerHTML` in about 50 places; nearly all are the build's own emblem or fixed icons. Two take
    markup that can come from a reader: a design theme's emblem (cleaned by `templates/brand.js:1484`, kept in the shared store by
    `functions/api/store.js:136`, drawn by `templates/shell/themes.js:17,313` and `templates/present/mode.js:138`) and a theme file's
    drawing (`templates/present/mode.js:267,285`). The cleaner works by searching for bad words: it takes out `<script>`,
    `<foreignObject>`, `on…=` and a quoted `javascript:`, but lets through an unquoted `href=javascript:…` and an `<animate>` or
    `<set>` that writes `href`. An emblem saved to the shared store is drawn for everyone of the company. An allow-list of SVG
    elements and attributes, applied to a parsed document, closes it.
  - *The assistant* (`functions/api/assist.js`, `onRequest`): with both role lists empty (`site/roles.json` as built today)
    everyone is an editor, so anyone who reaches the address can spend the owner's key, with no limit on how often; a request with no
    Origin header (not from a browser) passes the "another site" check. The sign-in in front of the site is the only guard.
  - *The shared store* (`functions/api/store.js:597-617`): the main save checks no role, and it reads, merges and writes the whole
    record with no check that it changed in between, so two saves at the same moment keep one of them. Each part has a size limit
    (`BODY` 400 KB).
- **The build and the checks**: `python3 -m engine build` 2.8 s, `python3 -m engine artifact` 2.7 s; the build is repeatable (a fresh
  build left `site/` unchanged). The unit tests: 336 in 1 min 52 s (`test_portal` 21 s, `test_deckfile` 13 s, `test_company` 12 s,
  `test_canvas` 11 s, `test_brand` 10 s). The walkthrough `tools/check-served.js` is 22,431 lines and about twenty minutes
  (`tools/check-block.js`'s own note); it waits by the clock (`waitForTimeout`) far more than by what it waits for, so a slower
  machine makes checks fail that are not wrong, and it was not run here.
- **Fragile, seen while measuring**: the downloaded file's marks (finding 1) are not checked by any test; a nested `/*app<*/` passes
  the build and the unit tests.

## The findings, by what the owner would feel most

1. **The downloaded portal file shows an error on every dashboard.** `templates/views/lib/widgets/heads.js:324` opens an app-only part
   (`/*app<*/`) that should close after line 351, but line 351 holds a second, smaller app-only part; the file's packer
   (`templates/shell/views.js:274`, the first `/*>app*/` ends the part) cuts at that one, so the line after it uses `std`, which was in
   the part taken out. Since FT2 (#296, 15 December). *Gain*: the shared file works. *Fix*: small (no nested marks, and a check that
   finds one, in `tests/`).
2. **The first open on a phone takes 5 s.** The 12 MB page is downloaded (3.3 s) and read whole (HTML 0.39 s and scripts 0.45 s at
   the laptop's speed, four times that on a phone) before the home works. *Where*: everything in `site/index.html` runs at start
   (section 1, 3). *Gain*: keeping Help, the editor, the canvas, presenting, the presentation package, the explorer and the other
   languages as text until first used (as `viewer-src` already is) takes about 4 MB out of the start; with the photos and the extra
   chargeback detail kept the same way, the home could be usable in 2.5 to 3 s on a phone. *Fix*: large (the build and the shell's
   loading of parts), one area at a time.
3. **Opening a dashboard freezes the screen for 1 to 1.7 s on a phone or an older laptop.** *Where*: all tiles are drawn in one task;
   `explore.js:140` `agg`, `lines.js:179` `cube`, `reading.js:42`, forced layout in `rowfit.js:73`. *Gain*: drawing the tiles in view
   first and giving the browser a breath between tiles, keeping a tile's figures until its filter changes, and finding rows written
   twice once per file, would bring the freeze under 0.3 s. *Fix*: medium.
4. **Each change on the editing screen takes 0.3 to 0.8 s on an older laptop** (picking a tile, its type, its width, moving it, Done).
   *Where*: the board drawn again for one tile's change (section 3). *Gain*: under 0.2 s by drawing the tile that changed. *Fix*: medium.
5. **The first visit downloads the page twice** (`site/sw.js` `FILES` lists `./` and `index.html`, from `engine/build/app.py`).
   *Gain*: 3.8 MB less on a phone's first visit. *Fix*: small.
6. **The stylesheet is copied into every view** (6.8 MB of style text after six pages). *Gain*: memory, and faster opening of the
   editing screen and of views; one shared, parsed sheet, as the show already does. *Fix*: small to medium.
7. **The emblem cleaner can be got round** (security, above). *Fix*: small (an allow-list on a parsed document).
8. **The assistant and the shared store are open to anyone who reaches the address while the roles are empty, with no limit.**
   *Fix*: small (an editor needed when the roles are empty, a limit per person per minute, a version check before a save).
9. **The next slide takes up to 0.25 s on an older laptop.** *Fix*: small to medium (draw the next slide ahead).
10. **Light text on white below 4.5:1**, mostly the accent blue. *Fix*: small (the contrast rules already give shades; text takes the
    darker one).
11. **A timer that can run for ever** (`stepgal.js:70`). *Fix*: small.

## The baseline OL steps must not exceed

The ceilings are in `tools/perf/baseline.json` (sizes: today + 5%; times: today + about 25%, since one run is noisy). `node
tools/perf/run.js` checks them all in about four minutes and fails above one. In short:

| Area | Number | Today | Ceiling |
|---|---|---|---|
| Size | `site/index.html` | 12.02 MB | 12.63 MB |
| | gzipped | 3.91 MB | 4.12 MB |
| Start | script compiled at start | 6,273 KB | 6,600 KB |
| | share of it used (at least) | 32% | 30% |
| Laptop | first paint | 344 ms | 450 ms |
| | home usable | 565 ms | 700 ms |
| | Chargeback usable | 308 ms | 400 ms |
| | JS memory on the home | 12.5 MB | 15 MB |
| Phone | first paint | 3.3 s | 4.0 s |
| | home usable | 5.0 s | 5.8 s |
| | longest task at start | 772 ms | 950 ms |
| | Chargeback usable | 2.0 s | 2.4 s |
| | home usable, repeat visit | 2.6 s | 3.2 s |
| Slow laptop | dashboard made from the file, usable | 1.39 s | 1.7 s |
| | editing screen opened | 0.46 to 1.06 s | 1.3 s |
| | tile picked / type / width / moved / Done | 0.28 / 0.56 / 0.57 / 0.79 / 0.57 s | 0.35 / 0.7 / 0.7 / 0.95 / 0.7 s |
| | slowest key while typing on a slide | 48 to 72 ms | 80 ms |
| | present started / next slide at most | 0.19 / 0.23 s | 0.25 / 0.30 s |
| | JS memory after presenting | 29.1 MB | 36 MB |
| Memory | after 10 minutes of switching | 67.5 MB | 80 MB |

PF1's checks can take these ceilings as they are; when a fix lands, the ceiling of what it improved is lowered to the new number + the
same margin, so nothing slides back.
