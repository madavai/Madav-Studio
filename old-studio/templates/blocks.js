// Living blocks (PORTAL.blocks; plan step L4 of docs/plan-editor.md, section 17; the owner's observation 97: "a gallery of living blocks
// filled from data (a map that scrubs through months, racing bars, counting figures, flows with moving dots, a timeline that plays,
// before and after, a gauge that fills)"; "a block's figures are chosen in the chart's own chooser"). The pure rules. Values in, values
// out; no page, no screen, no element, no clock and no browser call: the same values always give the same answer. The canvas's cleaner
// (`canvas/objects.js`), the drawing (`canvas/moving.js`: `blkDraw`, and the mover that plays it), the editing screen's Blocks chip and
// card (`editor/blocks.js`) and the presentation file (`deckfile.js`) ask them; tools/check-blocks.mjs checks them, run by
// tests/test_blocks.py. It stands outside the app's marks, so a downloaded file plays what the app plays.
//
// A block is values plus a pure rule. It is a thing of the slide (kind "blk") that keeps exactly what a live chart keeps, where its
// figures come from (`from`: a page of the engine) and their description (`kpi`: a measure, a grouping, the months, its filters), and
// its own options; the figures stay live and follow the filters (the engine reads them each time: `figs` of a page's engine). A block
// is no second animation engine: its time is L1's. It follows a driver as any thing does, by the follower "Plays" (`mo`: { by, f:
// [{ p: "play" }] }, PORTAL.motion): placed, it plays as the slide comes in; given a controller, a slider scrubs it; L2's recipes and
// L3's looks act on it as on any thing.
//   { k: "blk", bk: KINDS, from, kpi, name?, fg?: the figures as last read (drawn where its page is not at hand), and per kind:
//     top? (racing bars: how many bars, 3 to 10), tg? (the gauge's target), sh? ("fig" | "gauge": one of the two alone),
//     pa?, pb? (before and after: the two months, by their keys), c1? (its colour: one of the theme's or a #RRGGBB) }
// The figures a block is given (values, cleaned by `figs`):
//   { m: the measure's name, by: the grouping's name, months: [keys], names: [their short names], rows: [{ n: a member's name,
//     v: [its figure each month], s: [each as its page writes it], at?: [lon, lat] }], tot: { v, s } (all members, each month),
//     all: { v, s } (the whole), to?: { by, from: [names], names: [names], v: [[a figure a pair]], s: [each target's whole as written] }
//     (a second grouping: from and to) }
//
//   KINDS, NAMES, LINES, SIZE, LIM   the six, their words, the gallery's line of each, a block's first size in inches, the limits
//   own(o)                  a block's own values cleaned (null: no kind);  figs(F) -> the figures cleaned (null: nothing to draw)
//   sample(kind)            figures of the sample's kind, for the gallery's previews and a block whose page is not at hand
//   wish(kind, about)       the description a block asks of a page at first: { form, m, dims } from that page's measures and groupings
//   mo(kind)                the motion a block is placed with (null: before and after is wiped by hand)
//   loops(kind)             whether it keeps moving once it has played (the flow's dots, the map's breath)
//   place(F, k)             where a play place (0 to 1) stands among the months: { i, f, near }
//   ranks(F, j)             racing bars' ranks in month j;  target(q, F) the gauge's target;  pair(q, F) before and after's two months
//   marks(q, F, t)          what is drawn at a moment: [{ i, t: "rect" | "dot" | "text" | "path" | "land" | "clip", ... }] in hundredths
//                           of an inch inside the block. t: { k: its play place (0 to 1), ms: the clock for what loops (none: it
//                           stands), at: before and after's wipe (0 to 1), flat: only what a presentation file can hold }
//   read(q, F, t)           the same moment as plain figures (what a check and a reader of the screen are told)
//   L5's six: wheel (stages lit in turn: `st` stages typed), funnel, tree (`ly` "org": an organisation chart), icons (`ic` its icon,
//   `per` how much an icon is worth, `tg`), rings (`tg`), thermo (`tg`); marks of the kind "icon" ({ nm, x, y, s, c, cw?: filled so far
//   across, 0 to 1 }) are drawn by PORTAL.icons' own shapes
//   twin(objs, o)           the presentation file's twin: { objs, said, n }: each block as plain shapes and words in its finished state
//   Step LD1: a block's speed (`speed`, `paced`: the time of its "Plays" follower, one value on L1's engine) and a block on a
//   dashboard's tile (`tile`, `box`, `thing`: values the engine keeps with the view, drawn and played by the same renderer and mover)
//   Step LO1: the design options of every block (`OPT`, `takes`, `fits`, `design`, `shaped`, `dress`, `styled`, `look`, `wear`, `ruled`): values on
//   the block, read by the one rule `marks`; marks may say `mb` (their member), `ol` (drawn in outline), `rot`, `top` (over the rest),
//   and the kinds "pic" (a picture: { src, x, y, s }) and "flip" (a card turned: { k })
(function () {
  "use strict";
  var G = typeof window !== "undefined" ? window : globalThis, P = (G.PORTAL = G.PORTAL || {});
  // L5 adds three families (plan step L5): process and cycle (a wheel whose stages light in turn, a funnel that fills), a tree or
  // organisation chart that unfolds, pictograms and progress (icons that fill to a figure, rings, a thermometer)
  var KINDS = ["race", "flow", "count", "wipe", "line", "map", "wheel", "funnel", "tree", "icons", "rings", "thermo",
    "bridge", "duel", "slope", "bell", "tug", "cross", "scale", "pyr",                       // L7: change and comparison (plan step L7)
    "bubble", "orbit", "podium", "board", "runners", "ticker", "lrace", "reorder",          // L8: races and rankings (plan step L8)
    "waffle", "split", "cloud", "tiles", "burst", "coins", "mosaic", "seats", "stack",      // L9: parts of a whole (plan step L9)
    "stream", "road", "beat", "spiral", "cdown", "stairs", "sand", "cone",                   // L10: time and rhythm (plan step L10)
    "web", "spotlit", "lights", "corners", "moons",                                           // L11: places and connections (plan step L11)
    "sent", "hit", "record", "few", "smalls", "lamps", "stars",                              // L12: moments and words (plan step L12)
    "rate", "onein", "watch", "stock",                                                        // L21: rates and counts (plan step L21)
    "gap", "h2h", "band", "ice", "balloon", "photo", "medal", "slice", "puzzle", "brick", "crowd", "nest", "tring",      // L14: the second batch's ordinary data (plan step L14)
    "cal", "clock", "beads", "ridge", "arcs", "ties", "settle", "overlap", "unroll",                    // L13: the orange ones (plan step L13)
    "globe", "mfill", "swell", "film", "since", "cohort",                                              // L15: places and time (plan step L15)
    "lever", "zoom", "morph", "story", "ticks",                                                         // L16: stories and interaction (plan step L16)
    "queue", "burn", "cards", "relay", "bench", "spend", "drain", "even", "snow", "pace", "bucket", "basket", "reviews"];      // L17: work, money, customers (plan step L17)                                              // L15: places and time (plan step L15)
  var NAMES = { race: "Racing bars", flow: "Flow", count: "Counting figure and gauge", wipe: "Before and after", line: "A timeline that plays", map: "A map that breathes",
    wheel: "A wheel of stages", funnel: "A funnel that fills", tree: "A tree that unfolds", icons: "Icons that fill", rings: "Progress rings", thermo: "A thermometer",
    bridge: "A bridge of what changed", duel: "A speedometer duel", slope: "Slopes that tilt", bell: "Dumbbells that stretch", tug: "A tug of war", cross: "Ranks that cross", scale: "A balance that tips", pyr: "A pyramid of two sides",
    bubble: "A bubble race", orbit: "A race in rings", podium: "A podium for the top three", board: "A departures board", runners: "Runners on a track", ticker: "A ticker of movers", lrace: "Lines that race", reorder: "A table that reorders",
    waffle: "A waffle that fills", split: "A bar that splits", cloud: "A cloud of names", tiles: "Tiles that drop into place", burst: "Rings that fan open", coins: "Stacks of coins", mosaic: "A mosaic that builds", seats: "Seats that fill", stack: "A pyramid that stacks",
    stream: "A stream that flows", road: "A road with milestones", beat: "A heartbeat", spiral: "A spiral of years", cdown: "A countdown", stairs: "Stairs to a goal", sand: "A sand timer", cone: "A forecast that opens",
    web: "A radar that breathes", spotlit: "Dots under a spotlight", lights: "A grid that lights up", corners: "Four corners", moons: "Moons in orbit",
    sent: "A sentence that writes itself", hit: "A target hit", record: "A record broken", few: "The vital few", smalls: "Small charts drawn together", lamps: "Lights on a board", stars: "Stars that light",
    rate: "A live rate", onein: "One in so many", watch: "A stopwatch race", stock: "Days of stock",
    gap: "A gap that closes", h2h: "A head-to-head", band: "Ranges that breathe", ice: "An iceberg", balloon: "Balloons that rise", photo: "A photo finish", medal: "A medal table",
    slice: "A donut that pulls out a slice", puzzle: "A puzzle that assembles", brick: "A wall built brick by brick", crowd: "A crowd of a hundred", nest: "Circles within circles", tring: "Tree rings",
    cal: "A calendar that colours in", clock: "A clock of the day", beads: "Beads that fall", ridge: "Ridges that rise", arcs: "Arcs across the world", ties: "A wheel of ties", settle: "A web that settles", overlap: "Circles that overlap", unroll: "A plan that unrolls",
    globe: "A globe that turns", mfill: "A map that fills month by month", swell: "Countries that swell", film: "A film strip of months", since: "Days since", cohort: "A table of returning customers",
    lever: "A what-if lever", zoom: "A zoom from whole to part", morph: "A chart that changes shape", story: "A story in steps", ticks: "A checklist that ticks itself",
    queue: "A queue at the desk", burn: "A burn-down", cards: "A board where cards move", relay: "A relay of stages", bench: "Seats on the bench", spend: "Where every hundred goes",
    drain: "A budget that drains", even: "The break-even crossing", snow: "A snowball", pace: "Pace to target", bucket: "A leaky bucket", basket: "A basket that fills", reviews: "A wall of reviews" };
  var LINES = { race: "The ranking month by month, bars overtaking one another", flow: "Where things go from and to, dots moving at the volume's pace", count: "A figure counts to its value; a gauge fills to its target",
    wipe: "Drag across to wipe between two periods", line: "Milestones light up in turn; the line draws itself to today", map: "Places sized by a measure, pulsing; arcs travel between two of them",
    wheel: "Stages round a cycle light in turn", funnel: "Stages in order, each filled to its figure", tree: "Level by level from the whole to its parts, or an organisation chart",
    icons: "Icons fill up to a figure, so many per icon", rings: "Rings fill to their figures against a target", thermo: "It rises to a figure against its target",
    bridge: "The month before's whole, each member's change stepping up or down, the latest whole", duel: "Two dials sweep side by side against one target", slope: "A line a member from one month to another: the steep ones are the story",
    bell: "Two dots a member, pulled apart to show the gap", tug: "Two sides pull a rope; the knot slides to the stronger", cross: "A line a member through the months, crossing as places change",
    scale: "Two weights on a beam; it leans to the heavier side", pyr: "Bars grow left and right from a spine, band by band",
    bubble: "Bubbles drift and swell through the months: across, up and size", orbit: "Racing bars curled round a circle, each ring running to its figure", podium: "Third, second, then first rise onto their steps",
    board: "Figures flip into place letter by letter, as at a station", runners: "A runner a member runs to its figure; the finish line is the target", ticker: "The biggest risers and fallers slide past in a band",
    lrace: "A line a member drawn through the months, its name riding at the head", reorder: "Rows slide to their new places as the months play",
    waffle: "A hundred squares, one a percent, filling to each share", split: "One whole bar breaks apart into its parts, each naming its share", cloud: "A grouping's names, each as large as its figure, settling into a cloud",
    tiles: "A treemap whose tiles drop in, largest first, until the whole is covered", burst: "A sunburst: the parts fan open from the centre, then the parts of the parts", coins: "Coins drop onto a stack for each member until its figure is reached",
    mosaic: "Columns as wide as each member, each cut into its parts", seats: "Dots in a half circle, taken seat by seat by each member", stack: "Layers land one on another, widest at the base",
    stream: "The members' layers flow through the months, piled about a middle line", road: "A winding road, a milestone a month, each lighting up as it is passed", beat: "A beat a month, each spike as tall as its figure",
    spiral: "The months round a spiral, a turn a year, each dot as large as its figure", cdown: "What is left to the target counts down; with a date, the days left", stairs: "A stair a month, each as high as all so far, up to the goal",
    sand: "The target in the upper glass, the figure fallen to the lower", cone: "The months, then a range that opens ahead by a fixed rule",
    web: "A spoke a member, the shape grown to each figure, then breathing", spotlit: "Each member a dot; the lights go down on all but the one that stands apart", lights: "A row a member, a column a month, lit month by month",
    corners: "Two figures a member, split at their middles into four corners", moons: "The whole as a planet, each member a moon in orbit",
    sent: "The figures said in one line, typed out by a fixed pattern", hit: "The figure counts up; as it passes its target, a burst of light", record: "The latest month climbs past the best month before it, and says so",
    few: "Bars largest first, the shares added up, the few that make 80% lit", smalls: "A little chart a member, all drawing at once to compare their shapes", lamps: "A light a member, turning green, amber or red in turn",
    stars: "Stars fill one by one to the rating, the count beside them", rate: "The latest month's pace: a clock runs a day while a counter climbs", onein: "The largest share said as one in so many, one lit among them",
    watch: "The hand sweeps; each member stops the watch at its figure, the smallest first", stock: "What is on hand lasts so many days at the latest pace, a square a day",
    gap: "Two members' lines over the months, the gap between them shaded and said", h2h: "The two largest face off, a round a month, the score counting up", band: "Each member's range from its lowest month to its highest, its latest a dot",
    ice: "The largest above the water, the rest showing below it layer by layer", balloon: "A balloon a member, rising as high as its figure", photo: "The members race to the line; a frame says by how much the first won",
    medal: "Each month's top three take gold, silver and bronze; the table reorders", slice: "The donut fills round, then the largest slice pulls out with its share", puzzle: "Twenty pieces, dealt by the shares, fly in and lock together",
    brick: "Forty bricks, dealt by the shares, laid course by course", crowd: "A hundred people, dealt by the shares, coming in member by member", nest: "A circle a member, as large as its figure, one inside another",
    tring: "A ring a month round the core, each as wide as its figure",
    cal: "A cell a month, a row a year, each colouring in as deep as its figure", clock: "An hour a spoke round a dial, the hand sweeping the day to the busiest hour", beads: "A tube a member, its beads falling in one by one",
    ridge: "A ridge a member over the months, one behind another, rising in turn", arcs: "Arcs from place to place on the map, as wide as what goes between them", ties: "The names round a wheel, a band between two as wide as what ties them",
    settle: "The names start on a circle; the ties pull and the web settles", overlap: "A circle a member, the members that join them said where they overlap", unroll: "A bar a member from its first month to its last, unrolling month by month",
    globe: "The places on a turning globe, each a dot as large as its figure", mfill: "Places colouring in month by month, deeper as their total grows", swell: "A circle a place on the map, swelling to its figure",
    film: "A frame a month, the strip running on to the latest", since: "The days since the last event, counting up", cohort: "A row for those who began in a month, the share still there month by month",
    lever: "Drag the lever: every figure recalculated by the what-if, the real ones faint behind", zoom: "The whole as one bar; the largest part comes forward and opens into its months",
    morph: "The same figures as bars, then columns, then a ring, one shape turning into the next", story: "Its captions in turn, each lighting its member while the others go quiet",
    ticks: "A line a member, ticking itself as its figure reaches the goal", queue: "Cards slide into a lane a member and wait at the desk",
    burn: "What is left of the work, month by month, beside the line that ends on time", cards: "A column a status; month by month the cards move to where the work stands",
    relay: "A leg a stage, as long as its figure; the baton passes from one to the next", bench: "A row of seats filling one by one, as far as the capacity is used",
    spend: "A hundred split into streams, each member's share of every hundred", drain: "A tank as full as the budget, emptying month by month; when it runs out, said",
    even: "Two running totals drawn together; where one reaches the other, marked", snow: "A ball rolling down month by month, growing to the running total",
    pace: "The year so far against the target, and where this pace ends the year", bucket: "What pours in, what leaks out, and the water kept month by month",
    basket: "A ball a member, as large as its figure, dropped into a basket one by one", reviews: "A card a review, pinned up one by one with its stars" };
  var SIZE = { race: [6, 3.6], flow: [6, 3.4], count: [5.4, 2.6], wipe: [6, 3.4], line: [7.2, 2.6], map: [6.4, 3.6], wheel: [6.4, 3.6], funnel: [6, 3.4], tree: [6.8, 3.6], icons: [6, 2.8], rings: [6, 3], thermo: [4.4, 3.4],
    bridge: [6.4, 3.4], duel: [6, 3], slope: [5.6, 3.6], bell: [6, 3.4], tug: [6, 2.8], cross: [6.4, 3.4], scale: [5.6, 3.4], pyr: [6, 3.6],
    bubble: [6.4, 3.8], orbit: [6, 3.6], podium: [5.6, 3.4], board: [6, 2.8], runners: [6.4, 3.2], ticker: [7.2, 1.8], lrace: [6.4, 3.6], reorder: [5.6, 3.6],
    waffle: [5.6, 3.4], split: [6.4, 2.8], cloud: [6, 3.4], tiles: [6, 3.6], burst: [6, 3.6], coins: [6, 3.4], mosaic: [6.4, 3.6], seats: [6.4, 3.4], stack: [5.6, 3.6],
    stream: [6.8, 3.6], road: [7.2, 3], beat: [7.2, 2.8], spiral: [6, 3.8], cdown: [5.4, 3], stairs: [6, 3.6], sand: [5, 3.6], cone: [6.8, 3.4], web: [6, 3.8], spotlit: [6.2, 3.8], lights: [6.6, 3.6], corners: [6, 3.8], moons: [6.4, 3.8],
    sent: [6.4, 2.6], hit: [5.6, 3], record: [6.4, 3.4], few: [6.4, 3.6], smalls: [6.8, 3.8], lamps: [5.6, 3.6], stars: [5.4, 2.4], rate: [5.6, 2.8], onein: [6.4, 2.8], watch: [6.2, 3.6], stock: [6.4, 3],
    gap: [6.8, 3.6], h2h: [6, 3.8], band: [6.4, 3.6], ice: [6, 3.8], balloon: [6.4, 3.8], photo: [6.4, 3.4], medal: [5.6, 3.6], slice: [6, 3.6], puzzle: [6.4, 3.4], brick: [6.4, 3.4], crowd: [6.8, 3.2], nest: [6, 3.8], tring: [6, 3.8],
    cal: [6.4, 3], clock: [6, 3.8], beads: [6.4, 3.6], ridge: [6.8, 3.8], arcs: [7.2, 3.6], ties: [5.6, 3.8], settle: [6.4, 3.8], overlap: [6, 3.8], unroll: [6.8, 3.4],
    globe: [6, 3.8], mfill: [7.2, 3.6], swell: [7.2, 3.6], film: [7.2, 2.8], since: [5.4, 3.2], cohort: [6.8, 3.6],
    lever: [6.8, 3.6], zoom: [6.4, 3.6], morph: [6, 3.8], story: [6.4, 3.6], ticks: [5.6, 3.6], queue: [6.8, 3.2], burn: [6.8, 3.4], cards: [6.8, 3.6], relay: [7.2, 2.8], bench: [6.4, 3],
    spend: [6.8, 3.6], drain: [6, 3.6], even: [6.8, 3.6], snow: [6.8, 3.4], pace: [6.4, 2.8], bucket: [6.4, 3.8], basket: [6, 3.8], reviews: [7.2, 3.8] };
  var LIM = { months: 36, rows: 12, to: 6, name: 40, say: 24, top: [3, 10], tg: [0, 1e12], s: 8, st: 8, stw: 24, icons: 60, rings: 4, leaves: 12, nt: 3, note: 60, stamp: 16 };
  var TARGET = { count: 1, icons: 1, rings: 1, thermo: 1, duel: 1, runners: 1, waffle: 1, cdown: 1, stairs: 1, sand: 1, hit: 1, lamps: 1, stars: 1, onein: 1, stock: 1, since: 1, ticks: 1, burn: 1, bench: 1, drain: 1, even: 1, pace: 1 }, FIGK = { count: 1, line: 1, icons: 1, thermo: 1, cdown: 1, sand: 1, hit: 1, stars: 1, rate: 1, stock: 1, since: 1, burn: 1, drain: 1, snow: 1, pace: 1 }, ICON = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
  var MKEY = /^[\w.-]{1,40}$/, TOKENS = ["brand", "strong", "ink", "deep", "dark", "grey", "white", "panel"], HEX = /^#[0-9A-Fa-f]{6}$/, KEY = /^[\w-]{1,12}$/;
  var MAPW = 1000, MAPH = 437.7;                                       // the portal's own map (data/worldmap.json), in the projection of engine/geo.py
  function isObj(v) { return !!v && typeof v === "object" && !Array.isArray(v); }
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function c01(k) { k = +k; return k > 0 ? (k < 1 ? k : 1) : 0; }
  function r1(v) { return Math.round(v * 10) / 10; }
  function r3(v) { return Math.round(v * 1000) / 1000; }
  function lerp(a, b, f) { return a + (b - a) * f; }
  function words(t, n) { return typeof t === "string" || typeof t === "number" ? String(t).replace(/[\u0000-\u001f<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, n) : ""; }
  function colour(c) { return typeof c === "string" && (TOKENS.indexOf(c) >= 0 || HEX.test(c)) ? (HEX.test(c) ? c.toUpperCase() : c) : ""; }
  function soft(k) { var M = P.motion; return M ? M.ease("soft", k) : c01(k); }
  function cut(t, n) { t = String(t == null ? "" : t); n = Math.max(1, Math.floor(n)); return t.length > n ? t.slice(0, Math.max(1, n - 1)).replace(/\s+$/, "") + "…" : t; }

  // ---- a block's own values, and the figures it is given
  function own(o) {
    if (!isObj(o) || KINDS.indexOf(o.bk) < 0) return null;
    var b = { bk: o.bk }, top = +o.top, c1 = colour(o.c1);
    if (o.bk === "race" && fin(top) && Math.round(top) !== 6) b.top = Math.max(LIM.top[0], Math.min(LIM.top[1], Math.round(top)));
    if (TARGET[o.bk] && fin(o.tg) && o.tg > 0) b.tg = Math.min(LIM.tg[1], o.tg);
    if (o.bk === "count" && (o.sh === "fig" || o.sh === "gauge")) b.sh = o.sh;
    if (o.bk === "wheel" && Array.isArray(o.st)) { var st = o.st.map(function (x) { return words(x, LIM.stw); }).filter(Boolean).slice(0, LIM.st); if (st.length >= 2) b.st = st; }      // stages typed (none: the grouping's members)
    if (o.bk === "tree" && o.ly === "org") b.ly = "org";                // drawn as an organisation chart (none: a tree, left to right)
    if (o.bk === "shapef") b.ic = typeof o.ic === "string" && o.ic.length <= 48 && ICON.test(o.ic) ? o.ic : "user";      // a shape that fills: its one icon (plan step L20)
    if (o.bk === "icons") { b.ic = typeof o.ic === "string" && o.ic.length <= 48 && ICON.test(o.ic) ? o.ic : "user"; if (fin(o.per) && o.per > 0) b.per = Math.min(LIM.tg[1], r3(o.per)); }      // its icon is always kept, so a downloaded file carries it
    if ((o.bk === "cdown" || o.bk === "since") && typeof o.dd === "string" && DD.test(o.dd)) b.dd = o.dd;
    if (o.bk === "lever" && fin(o.wp) && Math.round(o.wp) !== 20) b.wp = Math.max(-50, Math.min(50, Math.round(o.wp)));      // the lever's per cent (plan step L16; none: +20)      // the countdown's date (plan step L10)
    if (o.bk === "coins" && fin(o.per) && o.per > 0) b.per = Math.min(LIM.tg[1], r3(o.per));      // how much a coin is worth (plan step L9)
    if (PAIRS[o.bk]) { if (typeof o.pa === "string" && KEY.test(o.pa)) b.pa = o.pa; if (typeof o.pb === "string" && KEY.test(o.pb)) b.pb = o.pb; }      // two months (before and after; L7's bridge, slopes, dumbbells, pyramid; L8's ticker)
    if (SIDES[o.bk] && o.sd === "ms") b.sd = "ms";                     // two measures instead of two members, two months or a split (plan step L7; the owner: "Either, chosen in the panel")
    if (SIDES[o.bk] === "mem" && b.sd !== "ms") { var sa = words(o.sa, LIM.name), sb = words(o.sb, LIM.name); if (sa) b.sa = sa; if (sb && sb !== sa) b.sb = sb; }      // the two members (none: the two largest)
    if (typeof o.cf === "string" && CFORM.test(o.cf)) b.cf = o.cf;      // the chart form it was brought to life from (plan step LO2): the way back gives the same chart
    if ((MX[o.bk] || (o.cmp === "ms" && CMPM_NO.indexOf(o.bk) < 0)) && Array.isArray(o.mx)) { var mx = o.mx.slice(0, MX[o.bk] || 1).map(function (x) { return typeof x === "string" && MKEY.test(x) ? x : ""; }); while (mx.length && !mx[mx.length - 1]) mx.pop(); if (mx.length) b.mx = mx; }      // the further measures' keys (a second; a bubble race's up and size)
    if (c1 && c1 !== "brand") b.c1 = c1;
    design(o, b);                                                     // its design options, each only where its kind takes it (plan step LO1)
    var F = figs(o.fg); if (F) b.fg = F;
    return b;
  }
  // a figure its page wrote no words for: the app's one rule of a bare figure (step HF9, point F438), from a thousand on in groups of three as every page writes it (step BK1, F530)
  function bare(x) { return threes(P.exact && P.exact.cell ? String(P.exact.cell(x)) : String(Math.round(x * 100) / 100)); }
  function threes(t) { var p = t.split("."); p[0] = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, ","); return p.join("."); }
  var NONE = "\u2013";                                                 // how a page writes that a month holds no figure
  function nums(a, n) { var out = []; for (var i = 0; i < n; i++) out.push(Array.isArray(a) && fin(a[i]) ? r3(a[i]) : 0); return out; }
  function says(a, v) { return v.map(function (x, i) { var s = Array.isArray(a) ? words(a[i], LIM.say) : ""; return s || bare(x); }); }
  function figs(F, deep) {
    if (!isObj(F)) return null;
    var months = (Array.isArray(F.months) ? F.months : []).map(function (m) { return words(m, 12); }).filter(Boolean).slice(-LIM.months), n = months.length, cutAt = Array.isArray(F.months) ? Math.max(0, F.months.length - n) : 0;
    function tail(a) { return Array.isArray(a) ? a.slice(cutAt) : []; }
    var out = { m: words(F.m, LIM.name), by: words(F.by, LIM.name), months: months, names: months.map(function (m, i) { return words(tail(F.names)[i], 16) || m; }), rows: [] };
    (Array.isArray(F.rows) ? F.rows : []).forEach(function (r) {
      if (out.rows.length >= LIM.rows || !isObj(r)) return; var nm = words(r.n, LIM.name); if (!nm) return;
      var v = nums(tail(r.v), Math.max(1, n)), row = { n: nm, v: v, s: says(tail(r.s), v) };
      if (fin(r.w)) { row.w = r3(r.w); row.ws = words(r.ws, LIM.say) || bare(r.w); }      // its whole over the months (step L5), as its page writes it
      if (typeof r.p === "string" && ((r.p.length <= PICMAX && PICSRC.test(r.p)) || PICURL.test(r.p))) row.p = r.p;      // its own picture, from a column of its data (plan step LO1)
      if (Array.isArray(r.at) && r.at.length === 2 && fin(r.at[0]) && fin(r.at[1])) row.at = [Math.max(-180, Math.min(180, r1(r.at[0]))), Math.max(-90, Math.min(90, r1(r.at[1])))];
      out.rows.push(row);
    });
    var tv = nums(tail((F.tot || {}).v), Math.max(1, n)); out.tot = { v: tv, s: says(tail((F.tot || {}).s), tv) };
    var av = fin((F.all || {}).v) ? r3(F.all.v) : tv.reduce(function (a, b) { return a + b; }, 0); out.all = { v: av, s: words((F.all || {}).s, LIM.say) || bare(av) };
    if (isObj(F.left) && fin(F.left.n) && F.left.n >= 1) out.left = { n: Math.round(F.left.n), v: fin(F.left.v) ? r3(F.left.v) : 0 };      // the members past the twelve a block is handed: how many, and what they hold together (step HF9)
    if (isObj(F.to)) {
      var from = (Array.isArray(F.to.from) ? F.to.from : []).map(function (x) { return words(x, LIM.name); }).filter(Boolean).slice(0, LIM.to), to = (Array.isArray(F.to.names) ? F.to.names : []).map(function (x) { return words(x, LIM.name); }).filter(Boolean).slice(0, LIM.to);
      if (from.length && to.length >= 2) {
        out.to = { by: words(F.to.by, LIM.name), from: from, names: to, v: from.map(function (_, i) { return nums((F.to.v || [])[i], to.length); }) };
        var no = (Array.isArray(F.to.no) ? F.to.no : []).filter(function (c) { return Array.isArray(c) && c[0] >= 0 && c[0] < from.length && c[1] >= 0 && c[1] < to.length && c[0] === Math.floor(c[0]) && c[1] === Math.floor(c[1]); }).slice(0, LIM.to * LIM.to).map(function (c) { return [c[0], c[1]]; }); if (no.length) out.to.no = no;      // its empty cells, no 0 of anybody's (step BK1, point F565)
        var tt = to.map(function (_, j) { return out.to.v.reduce(function (a, r) { return a + r[j]; }, 0); }); out.to.s = says(F.to.s, tt);      // each target's whole, as its page writes it
      }
    }
    if (Array.isArray(F.more) && !deep) { var mo2 = F.more.slice(0, 2).map(function (x) { var c = isObj(x) ? figs(x, 1) : null; if (c) delete c.to; return c; }); if (mo2.some(Boolean)) out.more = mo2; }      // further measures by the same grouping (plan step L7): a second, a third
    return out.rows.length || n || out.all.v ? out : null;
  }
  // the sample's figures: six months, six places whose ranking changes, drawn in the gallery and where a block's page is not at hand
  var S_MON = ["2026-01", "2026-02", "2026-03", "2026-04", "2026-05", "2026-06"], S_NAM = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];
  var S_ROWS = [["France", [42, 48, 51, 58, 64, 72], [2.5, 46.5]], ["India", [30, 44, 60, 66, 70, 69], [79, 22]], ["Brazil", [55, 52, 50, 49, 53, 58], [-52, -10]], ["Japan", [24, 27, 33, 45, 59, 77], [138, 36.5]],
    ["Canada", [36, 35, 37, 36, 40, 41], [-106, 56]], ["Kenya", [12, 18, 22, 29, 31, 38], [38, 0.5]]];
  function sample(kind) {
    var rows = S_ROWS.map(function (r) { return { n: r[0], v: r[1].slice(), s: r[1].map(bare), at: r[2].slice() }; }), tot = S_MON.map(function (_, i) { return rows.reduce(function (a, r) { return a + r.v[i]; }, 0); });
    var F = { m: "Clients", by: "Country", months: S_MON.slice(), names: S_NAM.slice(), rows: rows, tot: { v: tot, s: tot.map(bare) }, all: { v: tot[5], s: bare(tot[5]) } };
    if (kind === "flow") F.to = { by: "Channel", from: ["France", "India", "Brazil"], names: ["Direct", "Partners", "Online"], v: [[40, 22, 10], [18, 30, 21], [24, 12, 22]] };
    if (kind === "funnel" || kind === "wheel") {                     // stages in their order (step L5): a funnel's from leads to clients won, a wheel's a cycle of delivery
      var ST = kind === "funnel" ? [["Leads", 1200], ["Qualified", 640], ["Proposals", 310], ["Negotiation", 180], ["Won", 120]] : [["Plan", 14], ["Build", 22], ["Test", 17], ["Release", 9], ["Review", 6]];
      F = { m: kind === "funnel" ? "Clients" : "Projects", by: "Stage", months: [], rows: ST.map(function (x) { return { n: x[0], v: [x[1]], s: [bare(x[1])] }; }), tot: { v: [0] }, all: { v: ST.reduce(function (a, x) { return a + x[1]; }, 0) } };
    }
    if (kind === "tree") F = { m: "People", by: "Function", months: [], rows: [{ n: "Finance", v: [18], s: ["18"] }, { n: "Technology", v: [31], s: ["31"] }, { n: "Operations", v: [14], s: ["14"] }], tot: { v: [63] }, all: { v: 63, s: "63" },
      to: { by: "CoE", from: ["Finance", "Technology", "Operations"], names: ["Planning", "Reporting", "Data", "Cloud", "Service desk", "Logistics"], v: [[10, 8, 0, 0, 0, 0], [0, 0, 12, 13, 6, 0], [0, 0, 0, 0, 5, 9]] } };
    if (kind === "pyr") F.to = { by: "Customer", from: ["18–24", "25–34", "35–44", "45–54", "55–64", "65+"], names: ["New", "Returning"], v: [[30, 26], [52, 48], [70, 62], [58, 66], [36, 44], [18, 24]] };      // a split in two (plan step L7)
    if (kind === "mosaic" || kind === "burst") F.to = { by: "Channel", from: ["France", "India", "Brazil", "Japan"], names: ["Direct", "Partners", "Online"], v: [[40, 22, 10], [18, 30, 21], [24, 12, 22], [30, 25, 22]] };      // two groupings (plan step L9)
    if (kind === "stack") F = { m: "Clients", by: "Stage", months: [], rows: [["Visitors", 1500], ["Shoppers", 1120], ["Buyers", 760], ["Loyal", 400]].map(function (x) { return { n: x[0], v: [x[1]], s: [bare(x[1])] }; }), tot: { v: [0] }, all: { v: 3780 } };
    if (kind === "bubble") F.more = [{ m: "Price", by: "Country", months: S_MON.slice(), names: S_NAM.slice(), rows: S_ROWS.map(function (r, i) { var v = r[1].map(function (x, j) { return Math.round(90 - i * 9 + j * (i % 2 ? -3 : 4)); }); return { n: r[0], v: v, s: v.map(bare) }; }), tot: { v: [0] }, all: { v: 0 } },
      { m: "Orders", by: "Country", months: S_MON.slice(), names: S_NAM.slice(), rows: S_ROWS.map(function (r, i) { var v = r[1].map(function (x) { return x * (3 + i); }); return { n: r[0], v: v, s: v.map(bare) }; }), tot: { v: [0] }, all: { v: 0 } }];      // up and size (plan step L8)
    var row6 = function (L) { return L.map(function (x) { return { n: x[0], v: x[1].slice(), s: x[1].map(bare) }; }); }, tot6 = function (rs) { return S_MON.map(function (_, i) { return rs.reduce(function (a, r) { return a + r.v[i]; }, 0); }); }, one = function (m, by, rs) { var tv = tot6(rs); return { m: m, by: by, months: S_MON.slice(), names: S_NAM.slice(), rows: rs, tot: { v: tv, s: tv.map(bare) }, all: { v: tv[5], s: bare(tv[5]) } }; };
    if (kind === "clock") F = one("Calls", "Hour", row6([["8:00", [6, 7, 5, 8, 6, 7]], ["9:00", [14, 15, 13, 16, 15, 17]], ["10:00", [22, 20, 24, 23, 25, 26]], ["11:00", [18, 19, 17, 20, 18, 21]], ["12:00", [9, 8, 10, 9, 11, 10]], ["13:00", [11, 12, 10, 13, 12, 12]],
      ["14:00", [19, 21, 20, 22, 21, 23]], ["15:00", [16, 15, 17, 16, 18, 17]], ["16:00", [13, 12, 14, 13, 12, 14]], ["17:00", [8, 9, 7, 8, 9, 8]], ["18:00", [4, 5, 4, 5, 4, 5]], ["19:00", [2, 2, 3, 2, 3, 2]]]));      // L13: a grouping by hour
    if (kind === "overlap") F = one("Clients", "Channel", row6([["Online", [30, 32, 34, 35, 37, 40]], ["Store", [22, 21, 23, 24, 22, 25]], ["Phone", [12, 13, 12, 14, 13, 15]], ["Online & Store", [8, 9, 10, 10, 11, 12]], ["Store & Phone", [4, 4, 5, 5, 5, 6]], ["Online & Phone", [5, 6, 6, 7, 7, 8]], ["Online & Store & Phone", [2, 2, 3, 3, 3, 4]]]));      // members that name their overlaps
    if (kind === "arcs" || kind === "ties" || kind === "settle") F.to = { by: "To", from: ["France", "India", "Brazil"], names: ["Japan", "Canada", "Kenya", "France"], v: [[40, 22, 10, 0], [18, 30, 21, 26], [24, 12, 22, 14]] };      // ties between places
    if (kind === "unroll") F = one("Hours", "Project", row6([["Discovery", [5, 8, 0, 0, 0, 0]], ["Design", [0, 6, 9, 4, 0, 0]], ["Build", [0, 0, 7, 12, 10, 0]], ["Test", [0, 0, 0, 3, 8, 6]], ["Launch", [0, 0, 0, 0, 2, 9]]]));
    if (kind === "weather" || kind === "streak") F = one("Sales", "", row6([["Sales", [40, 46, 45, 38, 44, 52]]]));      // L18 and L20: a month that falls, one that holds
    if (kind === "since") F = one("Incidents", "", row6([["Incidents", [3, 1, 0, 2, 0, 0]]]));      // the last event in April: the days since, to June's end
    if (kind === "cohort") F = one("Orders", "Customer", row6([["Atlas", [3, 2, 0, 1, 2, 1]], ["Birch", [1, 0, 1, 1, 0, 2]], ["Cedar", [2, 1, 1, 0, 0, 1]], ["Delta", [0, 2, 1, 1, 1, 0]], ["Ember", [0, 1, 0, 2, 1, 1]], ["Fjord", [0, 0, 3, 1, 0, 1]],
      ["Grove", [0, 0, 1, 0, 1, 1]], ["Harbor", [0, 0, 0, 2, 2, 1]], ["Iris", [0, 0, 0, 1, 0, 1]], ["Juniper", [0, 0, 0, 0, 1, 1]], ["Kite", [0, 0, 0, 0, 2, 0]], ["Lumen", [0, 0, 0, 0, 0, 1]]]));      // each customer's first order
    if (kind === "cards") F = one("Tasks", "Status", row6([["To do", [12, 10, 9, 7, 5, 3]], ["Doing", [4, 6, 7, 8, 6, 4]], ["Done", [0, 3, 6, 10, 15, 21]]]));      // L17: a status by date
    if (kind === "relay") F = { m: "Days", by: "Stage", months: [], rows: [["Intake", 2], ["Design", 5], ["Build", 9], ["Test", 4], ["Release", 1]].map(function (x) { return { n: x[0], v: [x[1]], s: [bare(x[1])] }; }), tot: { v: [21], s: ["21"] }, all: { v: 21, s: "21" } };
    if (kind === "even") F = one("Amount", "Line", row6([["Revenue", [20, 35, 50, 60, 70, 80]], ["Costs", [80, 40, 35, 30, 30, 30]]]));      // the first member against the second
    if (kind === "bucket") F = one("Customers", "Change", row6([["New", [40, 42, 45, 50, 52, 55]], ["Lost", [10, 14, 18, 20, 24, 30]]]));      // in, then out
    if (kind === "reviews") F = { m: "Stars", by: "Review", months: [], rows: [["Fast and friendly service", 5], ["Delivery took too long", 2], ["Great value for the price", 4], ["Easy to order again", 5], ["The app keeps closing", 1], ["Helpful people on the phone", 4]].map(function (x) { return { n: x[0], v: [x[1]], s: [bare(x[1])] }; }), tot: { v: [21], s: ["21"] }, all: { v: 21, s: "21" } };      // a text column
    if (kind === "mosaic" || kind === "burst" || kind === "queue") { F.rows = F.rows.slice(0, 4); F.tot.v = F.tot.v.map(function (_, i) { return F.rows.reduce(function (a, r) { return a + r.v[i]; }, 0); }); F.tot.s = F.tot.v.map(bare); F.all = { v: F.tot.v[5], s: F.tot.s[5] }; }      // as many members as it draws, and their total
    if (kind === "moons" || kind === "seats" || kind === "lever" || kind === "basket") { var sm = F.tot.v.reduce(function (a, b) { return a + b; }, 0); F.all = { v: sm, s: bare(sm) }; }      // a total beside its members' wholes: theirs over the months
    return figs(F);
  }
  // what a block asks of a page at first, from that page's own measures and groupings (`about` of its engine): racing bars a measure
  // by its first grouping; the flow by its first two; the figure the measure alone; the timeline by month; the map by its countries
  var LINEY = ["road", "beat", "spiral", "stairs", "cone", "record", "rate", "stock"];
  var PLACEY = /(^|[^a-z])(countr(y|ies)|nation|pays|pa[ií]s|paese|location|site|region)([^a-z]|$)/i;
  function wish(kind, A) {
    A = A || {}; var ms = (A.measures || []).map(function (x) { return x[0]; }), ds = (A.dims || []).filter(function (x) { return x[0] !== "month"; }), hasM = (A.dims || []).some(function (x) { return x[0] === "month"; });
    if (!ms.length || KINDS.indexOf(kind) < 0) return null;
    var d = { form: "bars", m: ms[0], dims: [] }, g = ds.map(function (x) { return x[0]; });
    if (LBH[kind]) { var hw = LBH[kind].w; if (hw === "fig") { d.form = "figure"; return d; } if (hw === "mon") { if (!hasM) return null; d.form = "line"; d.dims = ["month"]; return d; } if (!g.length) return null; var c9 = hw === "place" ? ds.filter(function (x) { return PLACEY.test(String(x[0])) || PLACEY.test(String(x[1])); })[0] : null; d.dims = [c9 ? c9[0] : g[0]]; return d; }      // L18, L19 and L20 (`LBH`)
    if (kind === "count" || kind === "icons" || kind === "thermo" || ((kind === "board" || kind === "waffle") && !g.length)) { d.form = "figure"; return d; }
    if (kind === "rings" && !g.length) { d.form = "figure"; return d; }
    if (kind === "cdown" || kind === "sand" || kind === "hit" || kind === "stars") { d.form = "figure"; return d; }
    if ((kind === "lever" || kind === "queue" || kind === "bench") && !g.length) { d.form = "figure"; return d; }      // L16 and L17: a figure alone
    if (kind === "tring" || kind === "cal" || kind === "film" || kind === "since" || kind === "burn" || kind === "drain" || kind === "snow" || kind === "pace") { if (!hasM) return null; d.form = "line"; d.dims = ["month"]; return d; }      // L14: tree rings grow a ring a month
    if (LINEY.indexOf(kind) >= 0 && (hasM || !g.length || kind === "cone" || kind === "spiral" || kind === "record" || kind === "rate" || kind === "stock")) { if (!hasM) return null; d.form = "line"; d.dims = ["month"]; return d; }      // L10: what plays through the months alone (plan step L10)
    if (kind === "line") { if (hasM) { d.form = "line"; d.dims = ["month"]; } else if (g.length) d.dims = [g[0]]; else return null; return d; }
    if (!g.length) return null;
    if (kind === "map" || kind === "globe" || kind === "mfill" || kind === "swell") { var c = ds.filter(function (x) { return PLACEY.test(String(x[0])) || PLACEY.test(String(x[1])); })[0]; d.dims = [c ? c[0] : g[0]]; return d; }
    d.dims = (kind === "flow" || kind === "tree" || kind === "pyr" || kind === "mosaic" || kind === "burst" || kind === "arcs" || kind === "ties" || kind === "settle") && g.length > 1 ? [g[0], g[1]] : [g[0]];      // a pyramid's split: a second grouping (plan step L7)
    return d;
  }
  // the chart forms whose figures a kind of block can read (the owner's observation 201: "highlight charts only that are applicable for
  // this living block. The rest of the charts can be grayed out so that the user doesn't pick something that is not relevant"): the
  // chart's own window, opened for a block's figures, offers these and greys the others
  var FORMS = { race: ["bars", "columns", "pie", "ring", "treemap"], wipe: ["bars", "columns", "pie", "ring", "treemap"], wheel: ["bars", "columns", "pie", "ring", "treemap"], funnel: ["bars", "columns", "pie", "ring", "treemap"], rings: ["bars", "columns", "pie", "ring", "treemap", "figure"],
    flow: ["bars", "columns", "treemap"], tree: ["bars", "columns", "treemap"], line: ["line", "area", "columns", "bars"], map: ["map", "bars", "columns"], count: ["figure"], icons: ["figure"], thermo: ["figure"] };
  ["bridge", "duel", "slope", "bell", "tug", "cross", "scale", "bubble", "orbit", "podium", "runners", "ticker", "lrace", "reorder"].forEach(function (k) { FORMS[k] = ["bars", "columns", "pie", "ring", "treemap"]; });      // L7 and L8: a measure by a grouping
  FORMS.pyr = ["bars", "columns", "treemap"]; FORMS.board = ["bars", "columns", "pie", "ring", "treemap", "figure"];
  ["split", "cloud", "tiles", "coins", "seats", "stack"].forEach(function (k) { FORMS[k] = ["bars", "columns", "pie", "ring", "treemap"]; });      // L9: a measure by a grouping
  FORMS.waffle = ["bars", "columns", "pie", "ring", "treemap", "figure"]; FORMS.mosaic = ["bars", "columns", "treemap"]; FORMS.burst = ["bars", "columns", "treemap"];
  ["stream", "lights"].forEach(function (k) { FORMS[k] = ["bars", "columns", "line", "area"]; }); ["road", "beat", "spiral", "stairs", "cone"].forEach(function (k) { FORMS[k] = ["line", "area", "columns", "bars"]; });      // L10 and L11
  FORMS.cdown = ["figure"]; FORMS.sand = ["figure"]; ["web", "spotlit", "corners", "moons"].forEach(function (k) { FORMS[k] = ["bars", "columns", "pie", "ring", "treemap"]; });
  FORMS.hit = ["figure"]; FORMS.stars = ["figure"]; ["record", "rate", "stock"].forEach(function (k) { FORMS[k] = ["line", "area", "columns", "bars"]; }); FORMS.sent = ["line", "area", "columns", "bars", "pie", "ring", "treemap"];      // L12 and L21
  ["few", "lamps", "onein", "watch"].forEach(function (k) { FORMS[k] = ["bars", "columns", "pie", "ring", "treemap"]; }); FORMS.smalls = ["bars", "columns", "line", "area"]; FORMS.onein.push("figure");
  ["gap", "h2h", "band", "medal"].forEach(function (k) { FORMS[k] = ["bars", "columns", "line", "area"]; }); ["ice", "balloon", "photo", "slice", "puzzle", "brick", "crowd", "nest"].forEach(function (k) { FORMS[k] = ["bars", "columns", "pie", "ring", "treemap"]; }); FORMS.tring = ["line", "area", "columns", "bars"];      // L14
  ["cal", "film", "since"].forEach(function (k) { FORMS[k] = ["line", "area", "columns", "bars"]; }); ["ridge", "unroll", "cohort"].forEach(function (k) { FORMS[k] = ["bars", "columns", "line", "area"]; }); ["clock", "beads", "overlap"].forEach(function (k) { FORMS[k] = ["bars", "columns", "pie", "ring", "treemap"]; });      // L13 and L15
  ["arcs", "ties", "settle"].forEach(function (k) { FORMS[k] = ["bars", "columns", "treemap"]; }); ["globe", "mfill", "swell"].forEach(function (k) { FORMS[k] = ["map", "bars", "columns"]; });
  ["lever", "zoom", "morph", "story", "ticks", "relay", "bench", "spend", "basket", "reviews"].forEach(function (k) { FORMS[k] = ["bars", "columns", "pie", "ring", "treemap"]; }); FORMS.lever.push("figure"); FORMS.bench.push("figure");      // L16 and L17
  ["queue", "cards", "even", "bucket"].forEach(function (k) { FORMS[k] = ["bars", "columns", "line", "area"]; }); FORMS.queue.push("figure"); ["burn", "drain", "snow", "pace"].forEach(function (k) { FORMS[k] = ["line", "area", "columns", "bars"]; });
  function forms(kind) { return (FORMS[kind] || []).slice(); }
  var MO_S = { bridge: 5, duel: 3, slope: 4, bell: 4, tug: 3, cross: 6, scale: 3, pyr: 4, bubble: 8, orbit: 8, podium: 4, board: 3, runners: 4, ticker: 12, lrace: 8, reorder: 8, waffle: 3, split: 3, cloud: 4, tiles: 4, burst: 4, coins: 4, mosaic: 4, seats: 4, stack: 4,
    stream: 5, road: 5, beat: 6, spiral: 6, cdown: 3, stairs: 4, sand: 4, cone: 5, web: 3, spotlit: 4, lights: 5, corners: 4, moons: 4,
    sent: 4, hit: 3, record: 4, few: 5, smalls: 4, lamps: 4, stars: 3, rate: 3, onein: 3, watch: 4, stock: 4,
    gap: 5, h2h: 5, band: 4, ice: 4, balloon: 4, photo: 4, medal: 6, slice: 4, puzzle: 5, brick: 6, crowd: 5, nest: 4, tring: 6,
    lever: 3, zoom: 5, morph: 6, story: 8, ticks: 4, queue: 4, burn: 5, cards: 6, relay: 5, bench: 4, spend: 4, drain: 5, even: 5, snow: 5, pace: 3, bucket: 6, basket: 5, reviews: 5,
    cal: 5, clock: 5, beads: 5, ridge: 5, arcs: 5, ties: 5, settle: 4, overlap: 4, unroll: 5, globe: 3, mfill: 6, swell: 4, film: 6, since: 3, cohort: 5 };      // L10, L11, L12 and L21      // L7, L8 and L9: each kind's own time
  function mo(kind) { return kind === "wipe" || KINDS.indexOf(kind) < 0 ? null : { by: { d: "time", how: "in", s: MO_S[kind] || (kind === "count" ? 2 : kind === "flow" || TARGET[kind] ? 3 : kind === "wheel" ? 6 : kind === "funnel" || kind === "tree" ? 4 : LIM.s) }, ease: "steady", f: [{ p: "play" }] }; }
  function loops(kind, q) { return kind === "flow" || kind === "map" || kind === "ticker" || (kind === "thermo" && !!q && q.as === "glass") || kind === "beat" || kind === "web" || kind === "moons" || kind === "rate" || kind === "globe" || kind === "arcs"; }      // L13 and L15: a globe keeps turning, dots keep travelling the arcs      // L10 and L11: a heartbeat's light runs on, a radar breathes, moons keep turning      // a glass's wave moves on (plan step L9: `q`, the block, where a look loops)      // the ticker rolls on at its speed (plan step L8; the owner: "Rolls; file: still line")

  // ---- the design options of every living block (plan step LO1; the owner's observation 163: "make sure each of these has the
  // capability to change the color, control the speed, and has more options for the user to change the design"; "I want everything you
  // showed to be part of the design"; "Always show ... only the relevant ... so that the user does not pick and choose wrong options").
  // Every option is a value on the block, cleaned here (`design`, asked by `own`) and read by the one rule of a moment (`marks`): the
  // figures are shaped first (`shaped`: how many members, their order, the rest as one), the kind draws itself, then the marks are
  // dressed (`dress`: colours, what is said, shapes, pictures, notes, a stamp, a ground, an entrance). One table says which options a
  // kind takes (`OPT`, `takes`, `fits`): an option a kind does not take is never kept and never shown.
  //   pl ("theme" | "tints": the members in the theme's colours in turn, or in shades of its own; none: one colour), mc ({ member: colour }),
  //   hi (one member made to stand out), cr ("top" | "tg": colour by a rule; cv its figure), as (drawn as: AS[kind]),
  //   ln, lv, lp, lt (0: names, figures, shares, the title not said), lz ("s" | "l": its words' size), lw ("short" | "whole": a figure's writing),
  //   tn (so many members, the largest), ot (the rest as one, named `otn`), or ("big" | "small": their order),
  //   sq ("seq" | "tog": one after another or together), hd ("short" | "long": a pause at its end),
  //   rd ("sq" | "rnd": corners), tk ("thin" | "thick"), gp ("tight" | "wide"), bg ("card" | "tint": a ground of its own), ol (drawn in outline), hw (hand-drawn),
  //   pic ({ member: { ic } | { src } }: an icon of the one picker or a picture of one's own on its mark; a row's own `p` from its data else),
  //   nt ([{ t, at: 0 to 1, to?: member }], three at most: a note pinned to a moment), gh (the period before, faint behind),
  //   en ("wait" | "curtain" | "guess" | "flip": it waits for a click, its own or the presenter's, and how it then comes in), stp ({ t, r: "on" | "tg" | "rec" }: a stamp by a rule), vw (a tile plays as it comes into view)
  //   OPT, AS, STYLES, takes(kind), fits(kind, key), members(q, F), shaped(q, F), styled(q, name), styleOf(q), LOOK, look(q), wear(q, look),
  //   ruled(q, F) (what the rule of colour and the stamp find), held(k, q) (the play place with its pause)
  var PALS = ["one", "theme", "tints"], SEQ = ["brand", "strong", "deep", "ink", "grey", "dark"], RULES = ["top", "tg"], ORDERS = ["data", "big", "small"], SIZES = ["s", "m", "l"], WRITES = ["page", "short", "whole"],
    CORNERS = ["std", "sq", "rnd"], THICK = ["thin", "std", "thick"], GAPS = ["tight", "std", "wide"], GROUNDS = ["none", "card", "tint"], SEQS = ["seq", "tog"], HOLDS = ["none", "short", "long"], HOLD = { short: 0.15, long: 0.3 },
    STYLES = ["clean", "bold", "outline", "soft", "hand"], ENTERS = ["none", "wait", "curtain", "guess", "flip"], STAMPS = ["on", "tg", "rec"];
  var AS = { race: ["bars", "lolly"], flow: ["bands", "lines", "sankey"], count: ["dial", "bar"], wipe: ["cols", "lolly"], line: ["dots", "flags"], map: ["bubbles", "rings"], wheel: ["ring", "row"], funnel: ["bands", "bars"], icons: ["grid", "row"], rings: ["rings", "bars"], thermo: ["tube", "bar", "glass"],
    duel: ["dial", "bar"], runners: ["dots", "bars"], board: ["flaps", "plain"], reorder: ["rows", "bars"],      // L7 and L8 (plan steps L7, L8)
    waffle: ["squares", "dots"], coins: ["coins", "bars"] };      // L9 (plan step L9); Flow's Sankey and the thermometer's Glass are looks of theirs
  // the table of kinds against options, L7's and L8's sixteen in it (plan steps L7 and L8; the owner: "I will let you decide")
  var W16 = ["bridge", "duel", "slope", "bell", "tug", "cross", "scale", "pyr", "bubble", "orbit", "podium", "board", "runners", "ticker", "lrace", "reorder"];
  var W9 = ["waffle", "split", "cloud", "tiles", "burst", "coins", "mosaic", "seats", "stack"];      // L9's nine (plan step L9; the owner: "I will let you decide")
  var W13 = ["stream", "road", "beat", "spiral", "cdown", "stairs", "sand", "cone", "web", "spotlit", "lights", "corners", "moons"];
  var L16M = ["lever", "zoom", "morph", "story", "ticks", "queue", "cards", "relay", "bench", "spend", "even", "bucket", "basket"];      // L16's and L17's that draw members (plan steps L16 and L17)
  var L13M = ["clock", "beads", "ridge", "arcs", "ties", "settle", "overlap", "unroll", "globe", "mfill", "swell"];      // L13's and L15's that draw members (the calendar, the film, days since and the cohorts draw months)
  var L14M = ["gap", "h2h", "band", "ice", "balloon", "photo", "medal", "slice", "puzzle", "brick", "crowd", "nest"];      // L14's twelve that draw members (tree rings draw months)      // L10's eight and L11's five (plan steps L10 and L11)
  var MEMB = ["race", "flow", "wipe", "map", "wheel", "funnel", "rings", "duel", "slope", "bell", "tug", "cross", "scale", "bubble", "orbit", "podium", "runners", "lrace", "reorder"].concat(W9, ["stream", "spotlit", "lights", "corners", "moons", "few", "smalls", "watch"], L14M, L13M, L16M), PLAYS = KINDS.filter(function (k) { return k !== "wipe"; });
  var OPT = { c1: KINDS, pl: MEMB, mc: MEMB, hi: MEMB, cr: ["race", "wipe", "map", "funnel", "rings", "count", "thermo", "icons", "bubble", "orbit", "podium", "runners", "lrace", "reorder", "duel", "split", "cloud", "tiles", "coins", "seats", "stack", "corners", "moons", "spotlit", "hit", "stars", "few", "balloon", "photo", "nest"], as: Object.keys(AS),
    ln: ["race", "flow", "wipe", "line", "map", "wheel", "funnel", "rings"].concat(W16, W9.filter(function (k) { return k !== "cloud"; }), ["stream", "road", "stairs", "web", "spotlit", "lights", "corners", "moons", "few", "smalls", "lamps", "watch"], L14M, L13M), lv: ["race", "flow", "wipe", "line", "map", "wheel", "funnel", "tree", "rings", "icons", "thermo"].concat(W16.filter(function (k) { return k !== "board"; }), W9, W13, ["hit", "record", "few", "smalls", "lamps", "stars", "rate", "onein", "watch", "stock"], L14M, L13M, ["cal", "film", "since", "cohort"]), lp: ["count", "funnel", "rings", "icons", "thermo", "duel", "runners", "waffle", "split", "burst", "mosaic", "seats", "cdown", "sand", "moons", "hit", "few", "onein", "ice", "slice"], lt: KINDS, lz: KINDS,
    lw: ["race", "flow", "wipe", "line", "map", "wheel", "funnel", "tree", "rings", "icons", "thermo", "count"].concat(W16, W9, W13, ["hit", "record", "few", "smalls", "lamps", "rate", "onein", "watch", "stock"], L14M, L13M, ["cal", "film", "since"]), tn: ["flow", "wipe", "map", "wheel", "funnel", "rings", "line", "bridge", "slope", "bell", "cross", "pyr", "bubble", "orbit", "board", "runners", "ticker", "lrace", "reorder", "waffle", "split", "cloud", "tiles", "coins", "seats", "stack", "stream", "web", "spotlit", "lights", "corners", "moons", "few", "smalls", "lamps", "watch", "band", "ice", "balloon", "photo", "medal", "slice", "puzzle", "brick", "crowd", "nest"],
    sq: ["funnel", "tree", "icons", "rings", "bridge", "slope", "bell", "pyr", "podium", "board", "waffle", "split", "tiles", "coins", "mosaic", "stack", "stairs", "few", "lamps", "h2h", "band", "ice", "balloon", "puzzle", "brick", "nest", "beads", "ridge", "unroll", "cohort", "swell"], hd: PLAYS,
    rd: ["race", "wipe", "funnel", "tree", "bridge", "pyr", "podium", "board", "reorder", "waffle", "split", "tiles", "coins", "mosaic", "stack", "stairs", "lights", "record", "few", "stock", "puzzle", "brick", "cal", "unroll", "cohort"], tk: ["flow", "count", "line", "wheel", "rings", "thermo", "duel", "slope", "bell", "tug", "cross", "orbit", "runners", "lrace", "burst", "road", "beat", "spiral", "cone", "web", "hit", "few", "smalls", "rate", "watch", "gap", "band", "slice", "nest", "tring", "clock", "ridge", "arcs", "ties", "settle", "overlap"], gp: ["race", "flow", "wipe", "funnel", "rings", "bridge", "pyr", "orbit", "podium", "runners", "reorder", "waffle", "split", "tiles", "coins", "mosaic", "seats", "stack", "stairs", "lights", "record", "few", "stars", "stock", "h2h", "brick", "cal", "unroll", "cohort"], bg: KINDS, sty: KINDS,
    pic: ["race", "flow", "wipe", "wheel", "funnel", "rings", "slope", "bell", "orbit", "podium", "runners", "reorder", "split", "coins", "stack", "moons"], nt: KINDS, gh: ["race", "map"], en: PLAYS, stp: KINDS, how: PLAYS, vw: PLAYS };
  OPT.ln = OPT.ln.concat(L16M); OPT.lv = OPT.lv.concat(L16M, ["burn", "drain", "snow", "pace", "reviews"]); OPT.lw = OPT.lw.concat(L16M, ["burn", "drain", "snow", "pace"]);      // L16 and L17 (plan steps L16 and L17)
  OPT.sq = OPT.sq.concat(["ticks", "queue", "relay", "spend", "basket", "reviews"]); OPT.rd = OPT.rd.concat(["lever", "zoom", "story", "ticks", "queue", "cards", "relay", "pace", "reviews"]); OPT.tk = OPT.tk.concat(["burn", "even"]); OPT.gp = OPT.gp.concat(["lever", "story"]);
  OPT.ot = OPT.tn; OPT.or = OPT.tn; OPT.ol = OPT.sty; OPT.hw = OPT.sty;
  OPT.cmp = KINDS.filter(function (k) { return k !== "wipe"; }); OPT.sy = KINDS; OPT.alive = KINDS; OPT.hear = KINDS; OPT.suit = KINDS; OPT.small = KINDS;      // LO2's six abilities (plan step LO2)
  var DESIGN = ["pl", "mc", "hi", "cr", "cv", "as", "ln", "lv", "lp", "lt", "lz", "lw", "tn", "ot", "otn", "or", "sq", "hd", "rd", "tk", "gp", "bg", "ol", "hw", "pic", "nt", "gh", "en", "stp", "vw", "cmp", "cs", "sy"];
  var LOOK = ["c1", "pl", "cr", "cv", "ln", "lv", "lp", "lt", "lz", "lw", "sq", "hd", "rd", "tk", "gp", "bg", "ol", "hw"];      // what Copy the look carries: how it looks, never its figures, its members or its words
  var PICSRC = /^data:image\/(png|jpeg|webp|gif);base64,[A-Za-z0-9+\/=]+$/, PICURL = /^https:\/\/[^\s"'<>\\]{4,300}$/, PICMAX = 60000;
  function fits(kind, key) { return !!OPT[key] && OPT[key].indexOf(kind) >= 0; }
  function takes(kind) { return KINDS.indexOf(kind) < 0 ? [] : Object.keys(OPT).filter(function (k) { return OPT[k].indexOf(kind) >= 0; }); }
  function one(v, list) { return typeof v === "string" && list.indexOf(v) > 0 ? v : ""; }      // a choice kept only where it is not the first (the way it stands with nothing said)
  function design(o, b) {
    var k = b.bk, v;
    function f(key) { return fits(k, key); }
    if (f("pl") && (v = one(o.pl, PALS))) b.pl = v;
    if (f("mc") && isObj(o.mc)) { var mc = {}, nm = 0; Object.keys(o.mc).forEach(function (n) { var n2 = words(n, LIM.name), c = colour(o.mc[n]); if (n2 && c && nm < LIM.rows) { mc[n2] = c; nm++; } }); if (nm) b.mc = mc; }
    if (f("hi") && (v = words(o.hi, LIM.name))) b.hi = v;
    if (f("cr") && RULES.indexOf(o.cr) >= 0 && (o.cr === "tg" || MEMB.indexOf(k) >= 0)) { b.cr = o.cr; if (o.cr === "tg" && fin(o.cv) && o.cv > 0) b.cv = Math.min(LIM.tg[1], r3(o.cv)); }
    if (f("as") && (v = one(o.as, AS[k]))) b.as = v;
    ["ln", "lv", "lp", "lt"].forEach(function (x) { if (f(x) && o[x] === 0) b[x] = 0; });
    if (o.lz === "s" || o.lz === "l") b.lz = o.lz;
    if (f("lw") && (v = one(o.lw, WRITES))) b.lw = v;
    if (f("tn")) { var tn = +o.tn; if (fin(tn) && tn >= 2) b.tn = Math.max(2, Math.min(LIM.rows, Math.round(tn))); if (b.tn && o.ot) { b.ot = 1; var on = words(o.otn, LIM.say); if (on) b.otn = on; } if ((v = one(o.or, ORDERS))) b.or = v; }
    if (f("sq") && SEQS.indexOf(o.sq) >= 0 && o.sq !== (k === "rings" ? "tog" : "seq")) b.sq = o.sq;
    if (f("hd") && HOLD[o.hd]) b.hd = o.hd;
    if (f("rd") && (o.rd === "sq" || o.rd === "rnd")) b.rd = o.rd;
    if (f("tk") && (o.tk === "thin" || o.tk === "thick")) b.tk = o.tk;
    if (f("gp") && (o.gp === "tight" || o.gp === "wide")) b.gp = o.gp;
    if (o.bg === "card" || o.bg === "tint") b.bg = o.bg;
    if (o.ol) b.ol = 1; else if (o.hw) b.hw = 1;
    if (f("pic") && isObj(o.pic)) { var pc = {}, np = 0; Object.keys(o.pic).forEach(function (n) { var n2 = words(n, LIM.name), x = o.pic[n]; if (!n2 || !isObj(x) || np >= LIM.rows) return;
      if (typeof x.ic === "string" && x.ic.length <= 48 && ICON.test(x.ic)) { pc[n2] = { ic: x.ic }; np++; } else if (typeof x.src === "string" && x.src.length <= PICMAX && PICSRC.test(x.src)) { pc[n2] = { src: x.src }; np++; } }); if (np) b.pic = pc; }
    if (Array.isArray(o.nt)) { var nt = []; o.nt.forEach(function (x) { if (!isObj(x) || nt.length >= LIM.nt) return; var tx = words(x.t, LIM.note); if (!tx) return; var n1 = { t: tx, at: fin(x.at) ? r3(c01(x.at)) : 1 }, to = words(x.to, LIM.name); if (to) n1.to = to; nt.push(n1); }); if (nt.length) b.nt = nt; }
    if (f("gh") && o.gh) b.gh = 1;
    if (f("en") && (v = one(o.en, ENTERS))) b.en = v;
    if (isObj(o.stp)) { var st = words(o.stp.t, LIM.stamp); if (st) b.stp = { t: st, r: STAMPS.indexOf(o.stp.r) >= 0 ? o.stp.r : "on" }; }      // `stp`, never `sp`: the canvas keeps `sp` for a thing of an uploaded slide
    if (f("vw") && o.vw) b.vw = 1;
    if (CMPS.indexOf(o.cmp) >= 0 && f("cmp") && !(o.cmp === "ms" && CMPM_NO.indexOf(k) >= 0)) { b.cmp = o.cmp; if (o.cs) b.cs = 1; }      // its Compare switch and the side that stands (plan step LO2)
    if (o.sy) b.sy = 1;                                                // it says itself in a sentence
  }
  // the members a kind draws, by their names in the order it draws them
  function members(q, F) {
    if (!q || !F) return [];
    if (q.bk === "flow" && F.to) return F.to.names.slice();
    if (q.bk === "wheel") return stages(q, F).map(function (s) { return s.n; });
    if (q.bk === "tree") return (F.to ? F.to.from : F.rows.slice(0, LIM.st).map(function (r) { return r.n; })).slice();
    if (q.bk === "rings") return ringsOf(F).map(function (x) { return x.n; });
    if (SIDES[q.bk] === "mem") return q.sd === "ms" ? [] : sides(q, F).map(function (x) { return x.n; });      // L7: the two sides a duel, a tug of war, a balance sets against each other
    if (q.bk === "podium") return F.rows.map(function (r, i) { return { n: r.n, i: i, w: whole(r) }; }).sort(function (a, b) { return b.w - a.w || a.i - b.i; }).slice(0, 3).map(function (x) { return x.n; });
    if (q.bk === "orbit" || q.bk === "runners" || q.bk === "lrace") return F.rows.slice(0, 6).map(function (r) { return r.n; });
    if (q.bk === "mosaic") return F.to ? F.to.names.slice() : [];      // L9: a mosaic's cells are its second grouping's
    if (q.bk === "burst" && F.to) return F.to.from.slice();
    if (q.bk === "stream" || q.bk === "moons") return F.rows.slice(0, 6).map(function (r) { return r.n; });      // L10 and L11
    if (q.bk === "smalls" || q.bk === "watch") return F.rows.slice(0, 6).map(function (r) { return r.n; });      // L12 and L21
    if (q.bk === "lamps") return F.rows.slice(0, 10).map(function (r) { return r.n; });
    if (q.bk === "gap" || q.bk === "h2h") { var T2 = twoOf(F); return T2 ? [T2[0].n, T2[1].n] : []; }      // L14
    if (["band", "balloon", "medal", "slice", "puzzle", "brick", "crowd"].indexOf(q.bk) >= 0) return F.rows.slice(0, 8).map(function (r) { return r.n; });
    if (q.bk === "photo" || q.bk === "nest") return F.rows.slice(0, 6).map(function (r) { return r.n; });
    if (q.bk === "cal" || q.bk === "film" || q.bk === "since" || q.bk === "cohort") return [];      // L13 and L15: those that draw months
    if (q.bk === "clock") { var K = clockOf(F); return K ? K.list.map(function (x) { return x.n; }) : []; }
    if (q.bk === "beads" || q.bk === "ridge") return F.rows.slice(0, 6).map(function (r) { return r.n; });
    if (q.bk === "ties" || q.bk === "settle") return nodesOf(linksOf(F)).map(function (x) { return x.n; });
    if (q.bk === "arcs") { var A3 = arcsOf(F), seen3 = []; if (A3) A3.links.forEach(function (l) { [l.a, l.b].forEach(function (x) { if (seen3.indexOf(x) < 0) seen3.push(x); }); }); return seen3; }
    if (q.bk === "overlap") { var V3 = vennOf(F); return V3 ? V3.sets.concat(V3.ov).map(function (x) { return x.n; }) : []; }
    if (q.bk === "unroll") return F.rows.slice(0, 10).map(function (r) { return r.n; });
    if (q.bk === "globe" || q.bk === "mfill" || q.bk === "swell") return placed(F).map(function (x) { return x.n; });
    if (q.bk === "spotlit" || q.bk === "lights" || q.bk === "web") return F.rows.slice(0, 8).map(function (r) { return r.n; });
    if (LBH[q.bk]) return memH(q, F);      // L18, L19 and L20
    if (W16.indexOf(q.bk) >= 0) return F.rows.slice(0, 8).map(function (r) { return r.n; });
    return F.rows.map(function (r) { return r.n; });
  }
  // the figures as the block's own options shape them: so many members (the largest), their order, the rest as one. A flow of two
  // groupings, a timeline of months and a wheel whose stages are typed keep theirs
  function shaped(q, F) {
    if (!F || !q || !fits(q.bk, "tn") || (!q.tn && !q.or) || F.rows.length < 2) return F;
    if ((q.bk === "flow" && F.to) || (q.bk === "line" && F.months.length >= 2) || (q.bk === "wheel" && q.st)) return F;
    var rows = F.rows.map(function (r, i) { return { r: r, i: i, w: whole(r) }; }), big = rows.slice().sort(function (a, b) { return b.w - a.w || a.i - b.i; });
    var keep = q.tn ? big.slice(0, q.tn) : big, rest = q.tn ? big.slice(q.tn) : [];
    if (q.or === "small") keep = keep.slice().reverse(); else if (q.or !== "big") keep = keep.slice().sort(function (a, b) { return a.i - b.i; });
    var out = keep.map(function (x) { return x.r; });
    if (q.ot && rest.length) {
      var n = Math.max(1, F.months.length), b0 = rest[0].r, v = nums(null, n).map(function (_, j) { return r3(rest.reduce(function (a, x) { return a + (x.r.v[j] || 0); }, 0)); });
      var o = { n: q.otn || "Other", rest: 1, v: v, s: v.map(function (x, j) { return b0.v[j] ? figure(b0.s[j], b0.v[j], x) : bare(x); }) };
      if (rest.some(function (x) { return fin(x.r.w); })) { o.w = r3(rest.reduce(function (a, x) { return a + x.w; }, 0)); o.ws = fin(b0.w) && b0.w ? figure(b0.ws, b0.w, o.w) : bare(o.w); }
      out.push(o);
    }
    var G2 = {}; Object.keys(F).forEach(function (k) { G2[k] = F[k]; }); G2.rows = out; if (rest.length && !q.ot) G2.out = rest.map(function (x) { return x.r; }); return G2;
  }
  function held(k, q) { var h = q && HOLD[q.hd]; return k == null || !h ? k : Math.min(1, c01(k) / (1 - h)); }
  // the one-tap styles: each sets the options of the look together; the one a block wears is the one whose options it has
  var STYLED = { clean: {}, bold: { tk: "thick", gp: "tight", lz: "l" }, outline: { ol: 1 }, soft: { rd: "rnd", gp: "wide", bg: "tint" }, hand: { hw: 1, rd: "rnd" } }, STYLEK = ["rd", "tk", "gp", "bg", "ol", "hw", "lz"];
  function styled(q, name) {
    var S = STYLED[name], out = {}; if (!S || !q) return null;
    STYLEK.forEach(function (k) { out[k] = S[k] !== undefined && (k === "bg" || k === "lz" || fits(q.bk, k)) ? S[k] : null; });
    return out;
  }
  function styleOf(q) { if (!q) return ""; for (var i = 0; i < STYLES.length; i++) { var S = styled(q, STYLES[i]); if (STYLEK.every(function (k) { return (q[k] || null) === S[k]; })) return STYLES[i]; } return ""; }
  function look(q) { var o = {}; if (!q) return o; LOOK.forEach(function (k) { if (q[k] !== undefined) o[k] = typeof q[k] === "object" ? JSON.parse(JSON.stringify(q[k])) : q[k]; }); return o; }
  function wear(q, lk) {                                               // a look laid on a block: what its kind takes of it, cleaned by the one rule
    if (!q || !isObj(lk)) return q; var o = {}; Object.keys(q).forEach(function (k) { if (LOOK.indexOf(k) < 0) o[k] = q[k]; });
    LOOK.forEach(function (k) { if (lk[k] !== undefined) o[k] = lk[k]; });
    var b = own(o); LOOK.forEach(function (k) { delete q[k]; if (b && b[k] !== undefined) q[k] = b[k]; }); return q;
  }
  // what the rule of colour and the stamp find in the figures: the largest member, who reaches the figure asked, whether the whole
  // reaches its target, whether the last month is the best so far
  function ruled(q, F) {
    var out = { top: "", ok: {}, met: false, rec: false, at: 0 }; if (!q || !F) return out;
    var ms = q.bk === "rings" ? ringsOf(F).map(function (x) { return [x.n, x.v]; }) : F.rows.map(function (r) { return [r.n, whole(r)]; }), best = -Infinity;
    ms.forEach(function (m) { if (m[1] > best) { best = m[1]; out.top = m[0]; } });
    var tg = q.cv > 0 ? q.cv : q.tg > 0 ? q.tg : MEMB.indexOf(q.bk) >= 0 && ms.length ? r3(ms.reduce(function (a, m) { return a + m[1]; }, 0) / ms.length) : target(q, F); out.at = tg;
    ms.forEach(function (m) { out.ok[m[0]] = m[1] >= tg; });
    out.met = F.all.v >= (q.tg > 0 ? q.tg : q.cv > 0 ? q.cv : target(q, F));
    var tv = F.tot.v, n = F.months.length; out.rec = n >= 2 && tv[n - 1] >= Math.max.apply(null, tv.slice(0, n - 1));
    return out;
  }
  function shortly(s, how) {
    var M = P.motion, v = M ? M.reads(s) : null, m = /\d[\d.,   ]*\d|\d/.exec(String(s)); if (v == null || !m) return s;
    var a = Math.abs(v), w = how === "whole" ? String(Math.round(a)) : a >= 1e9 ? r1(a / 1e9) + "bn" : a >= 1e6 ? r1(a / 1e6) + "M" : a >= 1e4 ? Math.round(a / 1e3) + "k" : a >= 1e3 ? r1(a / 1e3) + "k" : String(Math.round(a * 10) / 10);
    return String(s).slice(0, m.index) + w + String(s).slice(m.index + m[0].length);
  }
  // what a mark says, by its kind's own ids: a member's name ("n"), a figure ("v"), a share ("p"), the title ("t")
  var ROLE = { t: /^(t|tm|cap|ti|mon)$/, n: /^(n\d+|s[ln]\d+|tl\d+|[AB]n\d+|mn\d+|pl\d+|cn|rn\d+|ln\d+)$/, v: /^(v\d+|tv\d+|[AB]v\d+|mv\d+|sv\d+|cv|rv\d*|fig|va\w+|[xy]v\d+)$/, p: /^(p\d+|rp\d*|pc|gq|lg|lgi|rg|gg)$/ };
  function roleOf(q, m) {
    if (m.t !== "text" && m.i !== "lgi") return "";
    if (q.bk === "tree") return /^v/.test(m.i) ? "v" : m.i === "t" ? "t" : "";
    if (q.bk === "wheel" && /^sn\d+$/.test(m.i)) return "";            // a stage's number in its dot
    if (q.bk === "count") return m.i === "cap" ? "t" : m.i === "gq" || (m.i === "gp" && !q.sh) || m.i === "gg" ? "p" : "";
    return ROLE.t.test(m.i) ? "t" : ROLE.n.test(m.i) ? "n" : ROLE.v.test(m.i) ? "v" : ROLE.p.test(m.i) ? "p" : "";
  }
  function dress(q, F, t, g, out) {
    var R = q.cr ? ruled(q, F) : null, names = members(q, F), hi = q.hi && names.indexOf(q.hi) >= 0 ? q.hi : q.cr === "top" && R ? R.top : "", k = t.k == null ? 1 : c01(t.k), res = [], seenPic = {};
    var solo = q.cr === "tg" && MEMB.indexOf(q.bk) < 0 ? (R.met ? "ok" : "bad") : "";
    function tone(m) {                                                // a member's mark in its colour: its own, the rule's, the one standing out, the palette's
      var n = m.mb, i = names.indexOf(n);
      if (q.mc && q.mc[n]) return { c: q.mc[n] };
      if (q.cr === "tg" && R) return { c: R.ok[n] ? "ok" : "bad" };
      if (hi) return n === hi ? null : { c: "mute", o: 0.55 };
      if (q.pl === "theme" && i >= 0) return { c: SEQ[i % SEQ.length] };
      if (q.pl === "tints" && i >= 0) return { o: 1 - 0.62 * i / Math.max(1, names.length - 1) };
      return null;
    }
    out.forEach(function (m) {
      var role = roleOf(q, m);
      if (g.sm && (role === "p" || (role === "n" && fits(q.bk, "ln") && fits(q.bk, "lv")) || (g.sm === 2 && role === "t"))) return;      // the small form (plan step LO2): labels go before figures; the value is kept, only not drawn
      if ((role === "t" && q.lt === 0) || (role === "n" && q.ln === 0) || (role === "v" && q.lv === 0) || (role === "p" && q.lp === 0)) return;
      if (role === "v" && q.lw && typeof m.v === "string") m.v = shortly(m.v, q.lw);
      if (m.c === "brand" || m.s === "brand") {
        if (solo) { if (m.c === "brand") m.c = solo; else m.s = solo; }
        else if (m.mb != null && m.t !== "text") { var tn = tone(m); if (tn) { if (tn.c) m.c = tn.c; if (tn.o != null) m.o = (m.o == null ? 1 : m.o) * tn.o; } }
      }
      if (m.t === "rect" && m.r != null && q.rd) m.r = q.rd === "sq" ? 0 : Math.min(m.w, m.h) / 2;
      if (q.ol && (m.t === "rect" || m.t === "dot") && m.c !== "track" && m.c !== "ground" && !m.s && !m.grab && m.i !== "dl") { m.ol = 1; m.sw = Math.max(1.2, g.u * 0.008); }
      if (q.as === "lolly" && m.t === "rect" && m.mb != null && /^([AB]?b)\d+$/.test(m.i)) {      // a bar as a stem and a head
        var hz = q.bk === "race", th = Math.max(1.5, (hz ? m.h : m.w) * 0.16), rr = (hz ? m.h : m.w) * (hz ? 0.42 : 0.3), d = { i: m.i + "h", t: "dot", x: hz ? m.x + m.w : m.x + m.w / 2, y: hz ? m.y + m.h / 2 : m.y, r: rr, c: m.c, o: m.o, mb: m.mb };
        if (m.g) d.g = m.g; if (m.ol) { d.ol = 1; d.sw = m.sw; }
        if (hz) { m.y = m.y + m.h / 2 - th / 2; m.h = th; } else { m.x = m.x + m.w / 2 - th / 2; m.w = th; } m.r = th / 2; res.push(m); res.push(d); return;
      }
      if (role === "n" && m.mb != null && !seenPic[(m.g || "") + m.mb] && fits(q.bk, "pic")) {      // its picture beside its name: an icon, a picture of one's own, else its row's own
        var row = F.rows.filter(function (r) { return r.n === m.mb; })[0], pc = (q.pic && q.pic[m.mb]) || (row && row.p ? { src: row.p } : null);
        if (pc) { seenPic[(m.g || "") + m.mb] = 1; var s = m.z * 1.5, px = m.a === "l" ? m.x : m.a === "r" ? m.x - s : m.x - s / 2, py = m.a === "m" ? m.y - m.z * 0.75 - s : m.y - s / 2;
          var pm = pc.ic ? { i: "pi" + m.i, t: "icon", nm: pc.ic, x: px, y: py, s: s, c: "text", o: m.o } : { i: "pi" + m.i, t: "pic", src: pc.src, x: px, y: py, s: s, o: m.o };
          if (m.g) pm.g = m.g; if (m.a === "l") m.x += s + 3; else if (m.a === "r") { m.x -= s + 3; var room = Math.floor((m.x - g.p) / (m.z * 0.56)); if (room < String(m.v).length) m.v = room >= 2 ? cut(m.v, room) : ""; } res.push(pm); }      // a name that ends at its picture is cut to the room left
      }
      res.push(m);
    });
    // its notes, each from its moment on: over its member's mark, else in the title's row, from the right
    var foot = 0; function an0(n) { return res.filter(function (m) { return m.mb === n.to && (m.t === "rect" || m.t === "dot") && m.c !== "track" && !/^g/.test(m.i); })[0] || null; }
    (q.nt || []).forEach(function (n, i) {
      if (k + 1e-6 < n.at || g.sm) return;
      var z = Math.max(7, g.z * 0.9), tx = cut(n.t, (g.W * 0.5) / (z * 0.56)), w = tx.length * z * 0.56 + z * 1.4, h = z * 1.9, pop = t.k == null || t.flat ? 1 : c01((k - n.at) / 0.05 + 0.25), x = g.W - g.p - w - foot, y = Math.max(1, g.p + g.z * 0.55 - h / 2), an = null;
      if (n.to) an = an0(n);
      if (!n.to || !an0(n)) foot += w + 4;
      if (an) { var ax = an.t === "dot" ? an.x : an.x + an.w, ay = an.t === "dot" ? an.y - an.r : an.y; x = Math.max(g.p, Math.min(g.W - g.p - w, ax - w / 2)); y = Math.max(g.p, ay - h - 4); res.push({ i: "nd" + i, t: "dot", x: Math.max(x + 4, Math.min(x + w - 4, ax)), y: y + h + 2, r: 1.6, c: "text", o: pop, note: 1 }); }
      res.push({ i: "nb" + i, t: "rect", x: x, y: y, w: w, h: h, r: h * 0.3, c: "ground", s: "text", sw: 0.8, o: pop, note: 1 });
      res.push({ i: "nt" + i, t: "text", x: x + w / 2, y: y + h / 2, v: tx, z: z, a: "m", c: "text", o: pop, note: 1 });
    });
    // its stamp, once its play is done and its rule is met
    if (q.stp && !g.sm && (k >= 0.97 || t.flat)) {
      var RS = R || ruled(q, F), met = q.stp.r === "on" || (q.stp.r === "tg" ? RS.met : RS.rec);
      if (met) { var sz = Math.max(9, g.z * 1.35), sw2 = q.stp.t.length * sz * 0.62 + sz * 1.2, sh = sz * 1.8, sx = g.W - g.p - sw2 / 2 - sz * 0.3, sy = g.y0 + sh * 0.62, so = t.k == null || t.flat ? 1 : c01((k - 0.97) / 0.03 + 0.4);
        res.push({ i: "sg", t: "rect", x: sx - sw2 / 2, y: sy - sh / 2, w: sw2, h: sh, r: sh * 0.18, c: "ground", o: so * 0.86, rot: -8, stamp: 1 });
        res.push({ i: "sb", t: "rect", x: sx - sw2 / 2, y: sy - sh / 2, w: sw2, h: sh, r: sh * 0.18, c: "brand", ol: 1, sw: Math.max(1.4, sz * 0.12), o: so, rot: -8, stamp: 1 });
        res.push({ i: "sw", t: "text", x: sx, y: sy, v: q.stp.t, z: sz, a: "m", c: "brand", b: 1, o: so, rot: -8, stamp: 1 }); }
    }
    if (q.bg) res.unshift(q.bg === "card" ? { i: "bg", t: "rect", x: 0.5, y: 0.5, w: g.W - 1, h: g.H - 1, r: g.u * 0.05, c: "ground", s: "track", sw: 1 } : { i: "bg", t: "rect", x: 0, y: 0, w: g.W, h: g.H, r: g.u * 0.05, c: "track", o: 0.6 });
    // how it comes in (`t.en`: 0 before its click, to 1 once in; none: it stands in): a curtain drawn aside, a guess asked first, a card turned over
    if (q.en && q.en !== "wait" && t.en != null && t.en < 1 && !t.flat) {
      var e = soft(c01(t.en)), ask = cut(g.title, (g.W - 2 * g.p) / (g.z * 1.3 * 0.56));
      if (q.en === "curtain") { res.push({ i: "ec", t: "rect", x: 0, y: 0, w: g.W * (1 - e), h: g.H, c: "brand", top: 1 }); if (e < 0.5) res.push({ i: "et", t: "text", x: g.W * (1 - e) / 2, y: g.H / 2, v: ask, z: g.z * 1.3, a: "m", c: "white", b: 1, o: 1 - e * 2, top: 1 }); }
      else { var on = q.en === "flip" ? (e < 0.5 ? 1 : 0) : 1 - e;
        if (on > 0.002) { res.push({ i: "ec", t: "rect", x: 0, y: 0, w: g.W, h: g.H, r: g.u * 0.05, c: "ground", s: "track", sw: 1, o: on, top: 1 }); res.push({ i: "et", t: "text", x: g.W / 2, y: g.H * 0.4, v: ask, z: g.z * 1.3, a: "m", c: "text", b: 1, o: on, top: 1 }); res.push({ i: "eq", t: "text", x: g.W / 2, y: g.H * 0.64, v: "?", z: g.u * 0.26, a: "m", c: "brand", b: 1, o: on, top: 1 }); }
        if (q.en === "flip") res.push({ i: "ef", t: "flip", k: r3(Math.abs(1 - 2 * e)) }); }
    }
    return res;
  }

  // ---- a block's speed, and a block on a dashboard tile (plan step LD1; the owner's observations 161 and 162: "I should be able to
  // control the speed of these living blocks animation"; "I need these blocks also in dashboards on the bottom options"). The speed is
  // one value on L1's engine, the time of the block's "Plays" follower (`mo.by.s`), never a second clock: Slow takes twice its kind's
  // own time, Fast half of it, or the seconds typed, within the motion engine's own limits. On a slide and on a tile alike.
  //   SPEEDS, PACE            the presets and what each makes of the kind's own time
  //   secs(kind, v)           the time a preset (or seconds typed) gives that kind, within the engine's limits (0: it is wiped by hand)
  //   beats(q, F)             what its play walks through: { n, unit: "month" | "stage" | "" }
  //   speed(q, F)             { can, why?: "hand" | "driven", s, preset: one of SPEEDS or "" (a time of its own), normal, n, unit, per }
  //   paced(q, v)             the block's motion with that speed: its own `mo` kept (its driver's way, its easing, what else follows)
  //   PLACES                  where a block stands: a slide, a dashboard's tile
  //   tile(o)                 a tile's block cleaned: its own values, where its figures come from, its name, its motion (time alone)
  //   box(kind, W)            the box a tile as wide as W pixels gives it, in inches at the screen's own measure
  //   thing(t, id, W)         the tile's block as the canvas's thing (kind "blk"), drawn and played by the one renderer and mover
  //   still(kind, kpi)        the chart its finished state stands as where nothing plays (a downloaded dashboard file): { form, dims }
  var SPEEDS = ["slow", "normal", "fast"], PACE = { slow: 2, normal: 1, fast: 0.5 }, PLACES = ["slide", "dash"], FROM = /^[\w-]{1,60}$/;
  function r2(v) { return Math.round(v * 100) / 100; }
  function sLim() { var M = P.motion; return M && M.LIM && M.LIM.s ? M.LIM.s : [0.3, 20]; }
  function secs(kind, v) {
    var base = mo(kind); if (!base) return 0;
    var s = typeof v === "string" ? (PACE[v] ? base.by.s * PACE[v] : NaN) : +v, L = sLim();
    return fin(s) && s > 0 ? r2(Math.max(L[0], Math.min(L[1], s))) : base.by.s;
  }
  function beats(q, F) {
    var k = q ? q.bk : "", n = F ? F.months.length : 0;
    if ((k === "race" || k === "map" || k === "line") && n > 1) return { n: n, unit: "month" };
    if (k === "line" && F && F.rows.length > 1) return { n: Math.min(LIM.rows, F.rows.length), unit: "stage" };
    if ((k === "wheel" || k === "funnel") && F) { var st = k === "wheel" ? stages(q, F).length : Math.min(LIM.st, F.rows.length); if (st > 1) return { n: st, unit: "stage" }; }
    if ((k === "bubble" || k === "orbit" || k === "cross" || k === "lrace" || k === "reorder") && n > 1) return { n: n, unit: "month" };      // L7 and L8: those that play through the months
    if (k === "bridge" && F && n > 1 && F.rows.length) return { n: bridgeOf(q, F).list.length, unit: "stage" };
    if ((k === "slope" || k === "bell" || k === "pyr") && F && F.rows.length > 1 && q.sq !== "tog") return { n: Math.min(8, k === "pyr" && F.to ? F.to.from.length : F.rows.length), unit: "stage" };
    if ((k === "tiles" || k === "coins" || k === "stack" || k === "split" || k === "mosaic") && F && q.sq !== "tog") { var np = k === "mosaic" ? (F.to ? F.to.from.length : 0) : Math.min(k === "tiles" ? 12 : 8, F.rows.length); if (np > 1) return { n: np, unit: "stage" }; }      // L9: those whose parts come one by one
    if ((k === "stream" || k === "spiral" || k === "lights") && n > 1) return { n: k === "lights" ? Math.min(12, n) : n, unit: "month" };      // L10 and L11: those that play through the months
    if ((k === "road" || k === "beat" || k === "stairs") && F) { var S9 = series(F, k === "road" ? 8 : k === "beat" ? 24 : 12); if (S9.v.length > 1 && !(k === "stairs" && q.sq === "tog")) return { n: S9.v.length, unit: S9.by === "month" ? "month" : "stage" }; }
    if ((k === "record" || k === "smalls") && n > 1) return { n: n, unit: "month" };      // L12 and L21
    if ((k === "few" || k === "lamps") && F && q.sq !== "tog") { var nf = Math.min(k === "few" ? LIM.rows : 10, F.rows.length); if (nf > 1) return { n: nf, unit: "stage" }; }
    if (k === "watch" && F && F.rows.length > 1) return { n: Math.min(6, F.rows.length), unit: "stage" };
    if ((k === "medal" || k === "tring" || k === "gap") && n > 1) return { n: k === "tring" ? Math.min(24, n) : k === "gap" ? Math.min(12, n) : n, unit: "month" };      // L14
    if ((k === "band" || k === "balloon" || k === "nest" || k === "ice") && F && F.rows.length > 1 && q.sq !== "tog") return { n: Math.min(k === "nest" ? 6 : 8, F.rows.length) - (k === "ice" ? 1 : 0), unit: "stage" };
    if ((k === "cal" || k === "mfill" || k === "unroll") && n > 1) return { n: n, unit: "month" };
    if ((k === "burn" || k === "drain" || k === "snow" || k === "even" || k === "bucket" || k === "cards") && n > 1) return { n: n, unit: "month" };      // L16 and L17
    if ((k === "ticks" || k === "relay" || k === "basket" || k === "reviews") && F && F.rows.length > 1 && q.sq !== "tog") return { n: Math.min(k === "reviews" ? 6 : 8, F.rows.length), unit: "stage" };      // L13 and L15
    if (k === "film" && n > 1) return { n: Math.min(12, n), unit: "month" };
    if ((k === "ridge" || k === "beads") && F && F.rows.length > 1 && q.sq !== "tog") return { n: Math.min(6, F.rows.length), unit: "stage" };
    if (k === "h2h" && F && F.rows.length > 1 && q.sq !== "tog") return { n: n > 1 ? Math.min(12, n) : 1, unit: n > 1 ? "month" : "stage" };
    if (LBH[k]) return beatsH(q, F);      // L18, L19 and L20
    return { n: 0, unit: "" };
  }
  function speed(q, F) {
    var base = q ? mo(q.bk) : null; if (!base) return { can: false, why: "hand", s: 0, preset: "", normal: 0, n: 0, unit: "", per: null };
    var m = isObj(q.mo) && isObj(q.mo.by) ? q.mo : null, n = base.by.s;
    if (m && m.by.d !== "time") return { can: false, why: "driven", s: 0, preset: "", normal: n, n: 0, unit: "", per: null };
    var s = m && fin(m.by.s) ? m.by.s : 0, pre = s ? SPEEDS.filter(function (x) { return Math.abs(secs(q.bk, x) - s) < 0.005; })[0] || "" : "", b = beats(q, F);
    return { can: true, s: s, preset: pre, normal: n, n: b.n, unit: b.unit, per: s && b.n ? r2(s / b.n) : null };
  }
  function paced(q, v) {
    var base = q ? mo(q.bk) : null; if (!base) return null;
    var m = isObj(q.mo) && isObj(q.mo.by) && Array.isArray(q.mo.f) ? JSON.parse(JSON.stringify(q.mo)) : base;
    if (m.by.d !== "time") return null;
    m.by.s = secs(q.bk, v); return m;
  }
  function plain(v, d) {
    if (typeof v === "string") return v.replace(/[\u0000-\u001f<>]/g, " ").slice(0, 200);
    if (typeof v === "number") return fin(v) ? v : 0;
    if (typeof v === "boolean" || v === null) return v;
    if (d > 4) return null;
    if (Array.isArray(v)) return v.slice(0, 40).map(function (x) { return plain(x, d + 1); });
    if (isObj(v)) { var o = {}; Object.keys(v).slice(0, 60).forEach(function (k) { if (/^[\w-]{1,40}$/.test(k) && typeof v[k] !== "function" && v[k] !== undefined) o[k] = plain(v[k], d + 1); }); return o; }
    return null;
  }
  function tile(o) {
    var b = own(o); if (!b) return null;
    if (typeof o.from === "string" && FROM.test(o.from) && isObj(o.kpi)) { var kp = plain(o.kpi, 0); if (JSON.stringify(kp).length <= 4000) { b.from = o.from; b.kpi = kp; } }
    var nm = words(o.name, 80); if (nm) b.name = nm;
    var base = mo(b.bk), M = P.motion;
    if (base) {                                                       // on a tile a block plays by time alone: as the dashboard opens, on a press, or again and again
      var m = isObj(o.mo) && M ? M.clean(o.mo, "blk") : null;
      b.mo = m && m.by.d === "time" ? { by: m.by, ease: "steady", f: [{ p: "play" }] } : base;
    }
    return b;
  }
  // where nothing plays and nothing of the app is carried (a downloaded dashboard file, whose small viewer draws charts alone): the chart
  // form a block's finished state stands as, from its own figures' description
  var STILL = { race: "bars", flow: "bars", count: "figure", wipe: "bars", line: "line", map: "map", wheel: "funnel", funnel: "funnel", tree: "treemap", icons: "figure", rings: "bars", thermo: "figure",
    bridge: "bars", duel: "bars", slope: "bars", bell: "bars", tug: "bars", cross: "line", scale: "bars", pyr: "bars", bubble: "bars", orbit: "bars", podium: "bars", board: "bars", runners: "bars", ticker: "bars", lrace: "line", reorder: "bars",
    waffle: "pie", split: "bars", cloud: "bars", tiles: "treemap", burst: "treemap", coins: "bars", mosaic: "bars", seats: "pie", stack: "funnel",
    stream: "line", road: "line", beat: "line", spiral: "line", cdown: "figure", stairs: "line", sand: "figure", cone: "line", web: "bars", spotlit: "bars", lights: "bars", corners: "bars", moons: "pie",
    sent: "bars", hit: "figure", record: "line", few: "bars", smalls: "line", lamps: "bars", stars: "figure", rate: "line", onein: "pie", watch: "bars", stock: "figure",
    gap: "line", h2h: "bars", band: "bars", ice: "bars", balloon: "columns", photo: "bars", medal: "bars", slice: "ring", puzzle: "treemap", brick: "bars", crowd: "pie", nest: "bars", tring: "line",
    lever: "bars", zoom: "bars", morph: "bars", story: "columns", ticks: "bars", queue: "bars", burn: "line", cards: "columns", relay: "bars", bench: "figure", spend: "bars", drain: "line", even: "line", snow: "line", pace: "figure", bucket: "line", basket: "bars", reviews: "bars",
    cal: "line", clock: "bars", beads: "bars", ridge: "line", arcs: "bars", ties: "bars", settle: "bars", overlap: "bars", unroll: "bars", globe: "map", mfill: "map", swell: "map", film: "line", since: "line", cohort: "bars" };
  // the blocks drawn on the map's land: a downloaded file that holds one carries it (step FX6)
  var ONLAND = ["map", "arcs", "mfill", "swell", "pins", "glow"];
  function still(kind, kpi) {
    var f = STILL[kind]; if (!f || !isObj(kpi)) return null;
    var dims = (Array.isArray(kpi.dims) ? kpi.dims : []).map(String), g = dims.filter(function (k) { return k !== "month"; });
    if (f === "figure") return { form: "figure", dims: [] };
    if (f === "line") return dims.indexOf("month") >= 0 ? { form: "line", dims: ["month"] } : g.length ? { form: "bars", dims: [g[0]] } : { form: "figure", dims: [] };
    return g.length ? { form: f, dims: [g[0]] } : { form: "figure", dims: [] };
  }
  var TILE_Z = 15;                                                    // a tile's block writes at most this large (hundredths of an inch at the screen's measure: about 14 pixels)
  function box(kind, W) {
    var z = SIZE[kind] || SIZE.race, w = Math.max(240, Math.min(1600, +W || 560)), h = Math.max(200, Math.min(420, w * z[1] / z[0]));
    return { w: r3(w / 96), h: r3(h / 96) };
  }
  function thing(t, id, W) {
    var b = tile(t); if (!b) return null;
    var z = box(b.bk, W), q = { k: "blk", id: typeof id === "string" && /^o[a-z0-9]{7}$/.test(id) ? id : "otile000", x: 0, y: 0, w: z.w, h: z.h, z: TILE_Z };
    Object.keys(b).forEach(function (k) { q[k] = b[k]; });
    return q;
  }

  // ---- the rules of a moment
  function place(F, k) { var n = F ? F.months.length : 0; if (n < 2) return { i: 0, f: 0, near: 0, n: n }; var x = c01(k) * (n - 1), i = Math.min(n - 2, Math.floor(x)); return { i: i, f: x - i, near: x - i < 0.5 ? i : i + 1, n: n }; }
  function val(v, p, e) { return p.n < 2 ? v[0] || 0 : lerp(v[p.i] || 0, v[p.i + 1] || 0, e == null ? p.f : e); }
  // a figure between two months, written as its page writes the nearer one (the home's counting rule, through the motion engine)
  function say(s, v, p, x) {
    var M = P.motion, j = p.near, base = s[j], raw = v[j]; if (!M || !raw || Math.abs(x - raw) < 1e-9) return Math.abs(x - (raw || 0)) < 1e-9 ? base : String(Math.round(x));
    return scaled(base, raw, x);
  }
  // `x` written the way `s` writes `v`, with its own sign (step HF9, point F417; decision 10033): the counting rule (PORTAL.motion) reads and writes a figure's size
  // alone, so a figure below zero came out as "-0" and a rise from one as a fall. The sign `s` wears (a minus before it, or brackets round it) is taken off,
  // the size written, and `x`'s own put back in the same way. A figure written in full is only rounded in its words (2.4 as "2"): what is written after it is `x` itself, never `x` by that rounding (step R-Drawn-1)
  function scaled(s, v, x) {
    var M = P.motion, rd = M ? M.reads(s) : null; if (!M || rd == null || !v) return s;
    var t = String(s), br = /^\s*\(.*\)\s*$/.test(t), bare = br ? t.replace(/^(\s*)\(/, "$1").replace(/\)(\s*)$/, "$1") : t.replace(/^(\s*)[-\u2212]\s*/, "$1"), n = Math.abs(rd - Math.abs(v)) <= 0.5 ? Math.abs(x) : rd * Math.abs(x) / Math.abs(v), w = grown(bare, rd, n) || M.figure(bare, n);
    return x < 0 && /[1-9]/.test(w) ? (br ? "(" + w + ")" : "-" + w) : w;
  }
  // a figure whose size `n` is another than the one `t` was written for (`rd`), as its page writes that size (step BK1, point F530; decision 6145): one from a
  // thousand on in groups of three, though the figure it is written after is too small to show them ("960", so 2,390 and never 2390); one in the page's short
  // money ("€2.4k") in thousands, in millions from a million on, and as it is below a thousand. "": the counting rule writes it as it stands
  function grown(t, rd, n) {
    if (rd >= 1000 && n >= 1000) return ""; var m = /^(\D*)[\d,]*\.?\d*(k(?![A-Za-z]))?([\s\S]*)$/.exec(t); if (!m) return "";
    if (m[2]) { var a = n * 1e3; return m[1] + (a >= 1e6 ? (a / 1e6).toFixed(a >= 1e7 ? 1 : 2) + "M" : a >= 1e4 ? Math.round(n) + "k" : a >= 1e3 ? n.toFixed(1) + "k" : String(Math.round(a))) + m[3]; }
    if (n < 999.5 || t.indexOf(",") >= 0) return ""; var d = (/\.(\d+)/.exec(t) || ["", ""])[1].length; return m[1] + threes(n.toFixed(d)) + m[3];
  }
  function ranks(F, j) {
    var ix = F.rows.map(function (_, i) { return i; }).sort(function (a, b) { return (F.rows[b].v[j] || 0) - (F.rows[a].v[j] || 0) || a - b; }), out = [];
    ix.forEach(function (r, pos) { out[r] = pos; }); return out;
  }
  function nice(v) { if (!(v > 0)) return 100; var p = Math.pow(10, Math.floor(Math.log(v) / Math.LN10)), x = v / p, st = [1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10]; for (var i = 0; i < st.length; i++) if (st[i] >= x - 1e-9) return r3(st[i] * p); return 10 * p; }
  function target(q, F) { return q && q.tg > 0 ? q.tg : nice((F ? F.all.v : 0) * 1.2); }
  function pair(q, F) { var n = F.months.length, a = q && q.pa ? F.months.indexOf(q.pa) : -1, b = q && q.pb ? F.months.indexOf(q.pb) : -1; return [a < 0 ? 0 : a, b < 0 ? Math.max(0, n - 1) : b]; }
  function spot(lon, lat) {                                            // the Natural Earth projection of engine/geo.py, as the engine's map form
    function raw(lo, la) { var l = lo * Math.PI / 180, p = la * Math.PI / 180, p2 = p * p, p4 = p2 * p2; return [l * (0.8707 - 0.131979 * p2 + p4 * (-0.013791 + p4 * (0.003971 * p2 - 0.001529 * p4))), p * (1.007226 + p2 * (0.015085 + p4 * (-0.044475 + 0.028874 * p2 - 0.005916 * p4)))]; }
    var K = MAPW / (2 * raw(180, 0)[0]), r = raw(lon, Math.max(-58, Math.min(84, lat)));
    return [MAPW / 2 + r[0] * K, K * (raw(0, 84)[1] - r[1])];
  }
  function frac(x) { return x - Math.floor(x); }
  function bez(a, b, c, d, t) { var u = 1 - t; return u * u * u * a + 3 * u * u * t * b + 3 * u * t * t * c + t * t * t * d; }

  // ---- step L5's rules of its figures: a member's whole, the stages, the tree, the rings, how much an icon is worth
  function whole(r) { return fin(r.w) ? r.w : r.v.reduce(function (a, b) { return a + b; }, 0); }
  function wsay(r) { return r.ws || (r.v.length === 1 ? r.s[0] : bare(whole(r))); }
  function stages(q, F) { return q && q.st && q.st.length >= 2 ? q.st.map(function (n) { return { n: n, s: "" }; }) : F.rows.slice(0, LIM.st).map(function (r) { return { n: r.n, s: wsay(r) }; }); }
  // The cells of two groupings as a block draws them (step HF9, point F417): one below zero has no width, so it is drawn as nothing (`v`), while every
  // total and every figure stays true: `raw` the cells as they are, `t` the true sum of each of the second grouping, `all` of them all, `lo` the cells
  // below zero, which `lowOf` says under the block. Nothing below zero: the figures as they came
  function under(rows) { for (var i = 0; i < rows.length; i++) if (rows[i].w < 0) return true; else for (var v = rows[i].v || rows[i], j = 0; j < v.length; j++) if (v[j] < 0) return true; return false; }      // is a figure below zero among them? Asked at every drawing: a loop, no call a figure
  function crossed(F) {
    var T = F && F.to; if (!T || T.raw || !under(T.v)) return F;
    var out = {}, to = {}, lo = [], t = T.names.map(function (_, j) { return r3(T.v.reduce(function (a, r) { return a + r[j]; }, 0)); }); Object.keys(F).forEach(function (k) { out[k] = F[k]; }); Object.keys(T).forEach(function (k) { to[k] = T[k]; });
    T.v.forEach(function (r, i) { r.forEach(function (x, j) { if (x < 0) lo.push({ i: i, j: j, v: x }); }); });
    to.raw = T.v; to.t = t; to.all = r3(t.reduce(function (a, b) { return a + b; }, 0)); to.v = T.v.map(function (r) { return r.map(function (x) { return Math.max(0, x); }); }); to.lo = lo; out.to = to; return out;
  }
  // What the cells of two groupings leave out (step HF9, point F417): the members of the first that no cell stands for, and, of one that is there, what it holds
  // under the members of the second that are not; only where the figures add up can the latter be told. `over`: those above zero together
  function adds(F) { var t = F.rows.concat(F.out || []).reduce(function (a, r) { return a + whole(r); }, 0) + (F.left ? F.left.v : 0); return Math.abs(t - F.all.v) <= 1e-6 * Math.max(1, Math.abs(F.all.v)) + 0.002 * (F.rows.length + 1); }
  function cellsLeft(F) {
    var T = F.to, V = T.raw || T.v, ok = adds(F), out = [];
    F.rows.concat(F.out || []).forEach(function (r) {
      var i = T.from.indexOf(r.n), w = whole(r); if (i < 0) { if (w) out.push({ n: r.n, v: w, s: wsay(r) }); return; } if (!ok) return;
      var d = r3(w - V[i].reduce(function (a, b) { return a + b; }, 0)); if (Math.abs(d) > 0.01 && Math.abs(d) > 1e-6 * Math.abs(w)) out.push({ n: r.n, v: d, s: like([wsay(r)], [w], d), part: 1 });
    });
    return { list: out, over: out.reduce(function (a, x) { return a + Math.max(0, x.v); }, 0) + (F.left ? Math.max(0, F.left.v) : 0) };
  }
  // a cell or a sum of two groupings, written as its page writes that part's whole (another's, where that one is nothing)
  function crossSay(F, j, x) {
    var T = F.to, t = T.t || T.names.map(function (_, c) { return T.v.reduce(function (a, r) { return a + r[c]; }, 0); }), c = t[j] ? j : t.map(function (v, i) { return v ? i : -1; }).filter(function (i) { return i >= 0; })[0];
    return c == null ? like([F.all.s], [F.all.v], x) : figure(T.s[c], t[c], x);
  }
  function treeOf(F) {
    F = crossed(F);
    var all = [], root = { id: "r", n: F.m, s: F.all.s, d: 0, kids: [], p: null }, depth = 1; all.push(root);
    var list = F.to ? F.to.from : F.rows.slice(0, LIM.st).map(function (r) { return r.n; });
    list.forEach(function (nm, i) {
      var r = F.rows.filter(function (x) { return x.n === nm; })[0], v = F.to ? F.to.v[i].reduce(function (a, b) { return a + b; }, 0) : 0;
      var n = { id: "a" + i, n: nm, s: r ? wsay(r) : bare(F.to && F.to.raw ? F.to.raw[i].reduce(function (a, b) { return a + b; }, 0) : v), d: 1, kids: [], p: root }; root.kids.push(n); all.push(n); depth = Math.max(depth, 2);
      if (F.to) F.to.names.map(function (cn, j) { return { cn: cn, j: j, v: F.to.v[i][j] }; }).filter(function (x) { return x.v > 0; }).sort(function (x, y) { return y.v - x.v || x.j - y.j; }).slice(0, Math.max(1, Math.floor(LIM.leaves / list.length))).sort(function (x, y) { return x.j - y.j; }).forEach(function (x) {
        var j = x.j, c = { id: "b" + i + "_" + j, n: x.cn, s: crossSay(F, j, x.v), d: 2, kids: [], p: n }; n.kids.push(c); all.push(c); depth = 3; });      // under each, its largest members: twelve leaves in all at most
    });
    return { root: root, all: all, depth: depth };
  }
  function ringsOf(F) {
    if (!F.rows.length) return [{ n: F.m, v: Math.max(0, F.all.v), s: F.all.s }];
    return F.rows.map(function (r, i) { return { n: r.n, v: Math.max(0, whole(r)), s: wsay(r), i: i }; }).sort(function (a, b) { return b.v - a.v || a.i - b.i; }).slice(0, LIM.rings);
  }
  function ringTarget(q, F) { return q && q.tg > 0 ? q.tg : nice(Math.max.apply(null, ringsOf(F).map(function (x) { return x.v; }).concat([0])) * 1.2); }
  function perOf(q, F) { if (q && q.per > 0) return q.per; var V = Math.max(0, F ? F.all.v : 0), base = q && q.tg > 0 ? q.tg : V; return base > 10 ? nice(base / 10) : 1; }
  function unfold(L, k, d) { return d === 0 || L < 2 || k >= 1 ? 1 : soft(c01(k * (L - 1) * 1.08 - (d - 1))); }      // how far a tree's level d is in at the play place k
  function circ(cx, cy, r, f) {                                          // a ring's arc from the top, clockwise, as far as f (a whole ring: two halves)
    function at(k) { var a = -Math.PI / 2 + 2 * Math.PI * k; return r1(cx + Math.cos(a) * r) + " " + r1(cy + Math.sin(a) * r); }
    f = Math.min(0.9999, Math.max(0.0001, f)); var A = "A" + r1(r) + " " + r1(r) + " 0 ";
    return f <= 0.5 ? "M" + at(0) + A + "0 1 " + at(f) : "M" + at(0) + A + "0 1 " + at(0.5) + A + "0 1 " + at(f);
  }

  function geom(q, F, low) {
    var W = Math.round((+q.w || 1) * 100), H = Math.round((+q.h || 1) * 100), u = Math.min(W, H), p = Math.round(Math.max(6, u * 0.06)), z = Math.max(8, Math.min(W * 0.034, H * 0.07));
    if (fin(q.z) && q.z > 0) { z = Math.max(8, Math.min(z, q.z)); p = Math.round(Math.max(6, Math.min(p, q.z * 1.2))); }
    if (q.lz) z = z * (q.lz === "l" ? 1.2 : 0.85);                    // its words larger or smaller (plan step LO1)      // on a dashboard's tile (plan step LD1): its words no larger than a tile's own, however wide the tile
    var title = words(q.name, 80) || words((q.kpi || {}).title, 80) || (F.by && !FIGK[q.bk] ? F.m + " · " + F.by : F.m);
    var sm = small(q), top = sm === 2 ? p : Math.round(p + z * 1.9), foot = (q.sy ? Math.round(z * 1.7) : 0) + (low ? Math.round(z * 1.6 * +low) : 0);      // LO2: the small form has no title's row; a block that says itself keeps a line under it
    return { low: low ? 1 : 0, W: W, H: H, u: u, p: p, z: z, title: title, x0: p, y0: top, bw: W - 2 * p, bh: Math.max(10, H - top - p - foot), sm: sm, cw: 0, foot: foot,
      tk: q.tk === "thin" ? 0.6 : q.tk === "thick" ? 1.5 : 1, gf: q.gp === "tight" ? 1.2 : q.gp === "wide" ? 0.72 : 1, gx: q.gp === "tight" ? 0.6 : q.gp === "wide" ? 1.6 : 1, m: null };      // LO1: thickness, how full a bar's row is, how wide a gap
  }
  function head(g, out, right) {
    if (g.sm === 2) return;                                             // the small form of a small tile (plan step LO2): no title's row
    out.push({ i: "t", t: "text", x: g.p, y: g.p + g.z * 0.55, v: cut(g.title, (g.W - 2 * g.p - g.cw) / (g.z * 0.56) - (right ? right.length + 2 : 0)), z: g.z, a: "l", c: "mute" });
    if (right) out.push({ i: "tm", t: "text", x: g.W - g.p - g.cw, y: g.p + g.z * 0.55, v: right, z: g.z, a: "r", c: "text", b: 1 });
  }

  var DRAW = {
    // racing bars: the ranking month by month. Between two months every bar is between its two lengths and its two ranks, so one
    // overtakes another; the bars beyond the count kept fade out under the last
    race: function (q, F, t, g, out) {
      var p = place(F, t.k), e = soft(p.f), N = Math.max(1, Math.min(q.top || 6, F.rows.length)), rh = g.bh / N, bar = rh * Math.min(0.92, 0.7 * g.gf), z = Math.max(7, Math.min(g.z, bar * 0.62));
      var ra = ranks(F, p.i), rb = ranks(F, Math.min(p.i + 1, Math.max(0, p.n - 1))), mx = function (j) { return Math.max.apply(null, F.rows.map(function (r) { return r.v[j] || 0; }).concat([1e-9])); };
      var max = p.n < 2 ? mx(0) : lerp(mx(p.i), mx(p.i + 1), e), wide = F.rows.reduce(function (a, r) { return Math.max(a, r.n.length); }, 1), nw = Math.min(g.bw * 0.3, wide * z * 0.58 + 6), vw = z * 4.2, room = Math.max(10, g.bw - nw - vw);
      var gb = p.n >= 13 ? 12 : p.n >= 2 ? 1 : 0;                      // the ghost's period: the same month a year before, else the month before
      head(g, out, "");
      out.push({ i: "mon", t: "text", x: g.W - g.p, y: g.y0 + g.bh - g.u * 0.1, v: F.names[p.near] || "", z: g.u * 0.2, a: "r", c: "text", o: 0.12, b: 1 });
      F.rows.forEach(function (r, i) {
        var rk = p.n < 2 ? ra[i] : lerp(ra[i], rb[i], e), op = rk <= N - 1 ? 1 : c01(1 - (rk - (N - 1))); if (op <= 0.01) return;
        var v = val(r.v, p, e), y = g.y0 + rk * rh + (rh - bar) / 2, w = Math.max(2, room * Math.max(0, v) / max), lead = c01(1 - rk);
        g.m = r.n;
        if (q.gh && gb && p.i - gb >= 0) { var gv = lerp(r.v[p.i - gb] || 0, r.v[Math.min(p.n - 1, p.i + 1) - gb] || 0, e), gw = Math.max(2, Math.min(room, room * Math.max(0, gv) / max));      // the period before, faint behind (plan step LO1)
          if (q.as !== "lolly") out.push({ i: "g" + i, t: "rect", x: g.x0 + nw, y: y, w: gw, h: bar, c: "mute", o: op * 0.16 }); out.push({ i: "gt" + i, t: "rect", x: g.x0 + nw + gw - 1, y: y - 2, w: 2, h: bar + 4, c: "text", o: op * 0.5 }); }
        out.push({ i: "n" + i, t: "text", x: g.x0 + nw - 6, y: y + bar / 2, v: cut(r.n, nw / (z * 0.58)), z: z, a: "r", c: "text", o: op });
        out.push({ i: "b" + i, t: "rect", x: g.x0 + nw, y: y, w: w, h: bar, r: Math.min(bar / 2, g.u * 0.02), c: "brand", o: op * (0.42 + 0.58 * lead) });
        out.push({ i: "v" + i, t: "text", x: g.x0 + nw + w + 6, y: y + bar / 2, v: say(r.s, r.v, p, v), z: z, a: "l", c: "text", o: op, b: lead > 0.5 ? 1 : 0 });
      });
    },
    // flow: where things go from and to. With a second grouping, a band a pair, as wide as its volume, grown in as the block plays;
    // with one, the measure's whole flows to each member, at the volumes of the month it stands in. Dots travel each band at its volume's pace
    flow: function (q, F, t, g, out) {
      var p = place(F, t.k), two = !!F.to, grow = two ? soft(t.k) : 1, S, T, V;
      if (two) { S = F.to.from; T = F.to.names; V = F.to.v; }
      else { var rows = F.rows.slice(0, LIM.to); S = [F.m]; T = rows.map(function (r) { return r.n; }); V = [rows.map(function (r) { return Math.max(0, val(r.v, p)); })]; }
      if (!T.length) { head(g, out, ""); return; }
      var sumS = V.map(function (r) { return r.reduce(function (a, b) { return a + b; }, 0); }), sumT = T.map(function (_, j) { return V.reduce(function (a, r) { return a + (r[j] || 0); }, 0); }), total = sumS.reduce(function (a, b) { return a + b; }, 0) || 1;
      var gap = g.bh * 0.05 * g.gx, nmax = Math.max(S.length, T.length), thin = q.as === "lines", sank = q.as === "sankey" && !t.flat, sc = (g.bh - gap * (nmax - 1)) / total, nw = Math.max(3, g.W * 0.012), lw = g.bw * 0.2, rw = g.bw * 0.26, xl = g.x0 + lw, xr = g.x0 + g.bw - rw - nw, z = Math.max(7, g.z * 0.92);
      head(g, out, !two && p.n > 1 ? F.names[p.near] : "");
      var ys = [], yt = [], y = g.y0 + (g.bh - (total * sc + gap * (S.length - 1))) / 2; S.forEach(function (_, i) { ys.push(y); y += sumS[i] * sc + gap; });
      y = g.y0 + (g.bh - (total * sc + gap * (T.length - 1))) / 2; T.forEach(function (_, j) { yt.push(y); y += sumT[j] * sc + gap; });
      var bmax = Math.max.apply(null, V.map(function (r) { return Math.max.apply(null, r.concat([0])); }).concat([1e-9])), os = S.map(function () { return 0; }), ot = T.map(function () { return 0; });
      S.forEach(function (sn, i) {
        T.forEach(function (tn, j) {
          var v = V[i][j] || 0, th = v * sc; if (th <= 0.05) return;
          var y1 = ys[i] + os[i] + th / 2, y2 = yt[j] + ot[j] + th / 2, x1 = xl + nw, x2 = xr, mx = (x1 + x2) / 2; os[i] += th; ot[j] += th;
          if (t.flat) return;
          g.m = two ? tn : F.rows[j] ? F.rows[j].n : tn;
          if (sank) { if (grow > 0.01) out.push({ i: "f" + i + "_" + j, t: "path", d: cubicTo(x1, y1, x2, y2, two ? grow : c01(t.k == null ? 1 : soft(t.k))), c: hue(q, j), sw: Math.max(0.6, th), o: 0.5 }); return; }      // drawn as a Sankey (plan step L9): solid bands growing from the left, each as thick as its part, no dots
          out.push({ i: "f" + i + "_" + j, t: "path", d: "M" + r1(x1) + " " + r1(y1) + "C" + r1(mx) + " " + r1(y1) + " " + r1(mx) + " " + r1(y2) + " " + r1(x2) + " " + r1(y2), c: "brand", sw: thin ? Math.max(0.8, 1.4 * g.tk) : Math.max(0.6, th * grow), o: (thin ? 0.55 : 0.2) * grow });
          var share = v / bmax, cnt = Math.max(1, Math.min(4, Math.round(share * 4))), pace = 0.1 + 0.34 * share, dr = Math.max(1.4, Math.min(g.u * 0.018, th * 0.3));
          for (var d = 0; d < cnt; d++) {
            var tt = t.ms == null ? frac((d + 0.5) / cnt + i * 0.37 + j * 0.21) * 0.8 + 0.1 : frac(t.ms / 1000 * pace + d / cnt + i * 0.37 + j * 0.21);
            out.push({ i: "d" + i + "_" + j + "_" + d, t: "dot", x: bez(x1, mx, mx, x2, tt), y: bez(y1, y1, y2, y2, tt), r: dr, c: "brand", o: grow * (t.ms == null ? 0.9 : Math.min(1, Math.sin(Math.PI * tt) * 1.6)) });
          }
        });
      });
      g.m = null;
      S.forEach(function (sn, i) {
        var h = Math.max(2, sumS[i] * sc);
        out.push({ i: "sn" + i, t: "rect", x: xl, y: ys[i], w: nw, h: h, r: nw / 2, c: "brand" });
        out.push({ i: "sl" + i, t: "text", x: xl - 6, y: ys[i] + h / 2, v: cut(sn, lw / (z * 0.58)), z: z, a: "r", c: "text", b: 1 });
      });
      T.forEach(function (tn, j) {
        var h = Math.max(2, sumT[j] * sc), vs = two ? (F.to.t ? scaled(F.to.s[j], F.to.t[j], F.to.t[j] * grow) : scaled(F.to.s[j], sumT[j], sumT[j] * grow)) : say(F.rows[j].s, F.rows[j].v, p, val(F.rows[j].v, p)), tw = h > z * 2.3 && q.lv !== 0;
        g.m = tn;
        out.push({ i: "tn" + j, t: "rect", x: xr, y: yt[j], w: nw, h: h, r: nw / 2, c: sank ? hue(q, j) : "brand", o: sank && !two ? 1 : sank ? c01((grow - 0.85) / 0.15) : 1 });
        out.push({ i: "tl" + j, t: "text", x: xr + nw + 6, y: yt[j] + h / 2 - (tw ? z * 0.55 : 0), v: cut(tn + (tw || q.lv === 0 ? "" : "  " + (q.lw ? shortly(vs, q.lw) : vs)), rw / (z * 0.56)), z: z, a: "l", c: "text" });
        if (tw) out.push({ i: "tv" + j, t: "text", x: xr + nw + 6, y: yt[j] + h / 2 + z * 0.6, v: vs, z: z * 0.92, a: "l", c: "mute" });
      });
    },
    // a figure counts to its value; a gauge fills to its target (three quarters of a ring, as the Dial)
    count: function (q, F, t, g, out) {
      var e = soft(t.k), V = F.all.v, tg = target(q, F), fr = c01(tg > 0 ? V / tg : 0), both = !q.sh, fig = both || q.sh === "fig", gau = both || q.sh === "gauge";
      var fw = both ? g.W * 0.5 : g.W, zf = Math.max(12, Math.min(g.H * 0.3, (fw - 2 * g.p) / Math.max(3, F.all.s.length) * 1.5));
      if (fig) {
        out.push({ i: "fig", t: "text", x: fw / 2, y: g.H * 0.46, v: scaled(F.all.s, V, V * e), z: zf, a: "m", c: "text", b: 1 });
        out.push({ i: "cap", t: "text", x: fw / 2, y: g.H * 0.46 + zf * 0.78, v: cut(g.title, (fw - 2 * g.p) / (g.z * 0.56)), z: g.z, a: "m", c: "mute" });
      }
      if (!gau) return;
      var cx = both ? g.W * 0.75 : g.W / 2, gw = (both ? g.W * 0.5 : g.W) - 2 * g.p, R = Math.max(8, Math.min(gw * 0.42, (g.H - 2 * g.p) * 0.48)), cy = g.H / 2 + R * 0.12, sw = R * 0.17 * g.tk, pct = Math.round(fr * 100 * e) + "%", ts = figure(F.all.s, V, tg);
      if (t.flat || q.as === "bar") {                                                    // in a file: a bar that stands filled to its share of the target
        var bw = gw * 0.86, bx = cx - bw / 2, bh2 = Math.max(6, g.H * 0.09);
        out.push({ i: "gt", t: "rect", x: bx, y: cy - bh2 / 2, w: bw, h: bh2, r: bh2 / 2, c: "track" }); out.push({ i: "gf", t: "rect", x: bx, y: cy - bh2 / 2, w: Math.max(bh2, bw * fr * e), h: bh2, r: bh2 / 2, c: "brand" });
        out.push({ i: "gp", t: "text", x: cx, y: cy - bh2 * 1.9, v: pct, z: Math.max(10, g.H * 0.13), a: "m", c: "text", b: 1 }); out.push({ i: "gg", t: "text", x: bx + bw, y: cy + bh2 * 1.6, v: ts, z: g.z, a: "r", c: "mute" });
        if (!fig) out.push({ i: "cap", t: "text", x: cx, y: g.H - g.p - g.z * 0.5, v: cut(g.title, gw / (g.z * 0.56)), z: g.z, a: "m", c: "mute" });
        return;
      }
      function pt(k) { var a = (-135 + 270 * k) * Math.PI / 180; return [cx + Math.sin(a) * R, cy - Math.cos(a) * R]; }
      function arc(k) { var a = pt(0), b = pt(Math.max(0.0001, k)); return "M" + r1(a[0]) + " " + r1(a[1]) + "A" + r1(R) + " " + r1(R) + " 0 " + (270 * k > 180 ? 1 : 0) + " 1 " + r1(b[0]) + " " + r1(b[1]); }
      out.push({ i: "gt", t: "path", d: arc(1), c: "track", sw: sw, cap: 1 });
      if (fr * e > 0.002) out.push({ i: "gf", t: "path", d: arc(fr * e), c: "brand", sw: sw, cap: 1 });
      out.push({ i: "gp", t: "text", x: cx, y: cy - (fig ? 0 : R * 0.1), v: fig ? pct : scaled(F.all.s, V, V * e), z: fig ? R * 0.42 : Math.min(R * 0.42, R * 2.6 / Math.max(3, F.all.s.length)), a: "m", c: "text", b: 1 });
      if (!fig) out.push({ i: "gq", t: "text", x: cx, y: cy + R * 0.32, v: pct, z: R * 0.2, a: "m", c: "mute" });
      var end = pt(1); out.push({ i: "gg", t: "text", x: cx, y: Math.min(g.H - g.p - g.z * 0.4, end[1] + sw * 0.2 + g.z * 0.9), v: ts, z: g.z, a: "m", c: "mute" });
      if (!fig) out.push({ i: "cap", t: "text", x: g.p, y: g.p + g.z * 0.55, v: cut(g.title, gw / (g.z * 0.56)), z: g.z, a: "l", c: "mute" });
    },
    // before and after: the same columns in two months, one over the other; a drag across wipes between them (left of the line: after)
    wipe: function (q, F, t, g, out) {
      var ab = pair(q, F), a = ab[0], b = ab[1], at = c01(t.at == null ? (t.k == null ? 0.5 : t.k) : t.at), rows = F.rows.slice().sort(function (x, y) { return (y.v[b] || 0) - (x.v[b] || 0); }).slice(0, 6);
      if (!rows.length) rows = [{ n: F.m, v: F.tot.v, s: F.tot.s }];
      var N = rows.length, cw = g.bw / N, bw = cw * Math.min(0.9, 0.56 * g.gf), max = Math.max.apply(null, rows.map(function (r) { return Math.max(r.v[a] || 0, r.v[b] || 0); }).concat([1e-9])), z = Math.max(7, Math.min(g.z * 0.92, cw * 0.2)), top = g.y0 + z * 1.6, hh = g.bh - z * 3.4, xd = g.W * at;
      if (!t.flat) { out.push({ i: "A", t: "clip", x: 0, y: 0, w: xd, h: g.H }); out.push({ i: "B", t: "clip", x: xd, y: 0, w: g.W - xd, h: g.H }); }
      [["B", a, "mute", "r"], ["A", b, "brand", "l"]].forEach(function (S) {
        if (t.flat && S[0] === "B") return;
        var j = S[1], G0 = S[0];
        out.push({ i: G0 + "p", g: G0, t: "text", x: S[3] === "l" ? g.p : g.W - g.p, y: g.p + g.z * 0.6, v: F.names[j] || g.title, z: g.z * 1.25, a: S[3], c: S[2] === "brand" ? "brand" : "mute", b: 1 });
        rows.forEach(function (r, i) {
          var v = Math.max(0, r.v[j] || 0), h = Math.max(1.5, hh * v / max), x = g.x0 + i * cw + (cw - bw) / 2;
          g.m = r.n;
          out.push({ i: G0 + "b" + i, g: G0, t: "rect", x: x, y: top + hh - h, w: bw, h: h, r: Math.min(bw * 0.16, g.u * 0.02), c: S[2], o: S[2] === "mute" ? 0.55 : 1 });
          out.push({ i: G0 + "v" + i, g: G0, t: "text", x: x + bw / 2, y: top + hh - h - z * 0.75, v: r.s[j] || "", z: z, a: "m", c: "text", b: S[2] === "brand" ? 1 : 0 });
          out.push({ i: G0 + "n" + i, g: G0, t: "text", x: x + bw / 2, y: top + hh + z * 0.95, v: cut(r.n, cw / (z * 0.56)), z: z, a: "m", c: "mute" });
        });
        g.m = null;
      });
      if (t.flat) { out.push({ i: "ti", t: "text", x: g.W - g.p, y: g.p + g.z * 0.6, v: cut(g.title, g.bw * 0.6 / (g.z * 0.56)), z: g.z, a: "r", c: "mute" }); return; }
      var hr = Math.max(6, g.u * 0.05);
      out.push({ i: "dl", t: "rect", x: xd - 0.75, y: 0, w: 1.5, h: g.H, c: "text", o: 0.7 });
      out.push({ i: "dh", t: "dot", x: xd, y: g.H / 2, r: hr, c: "ground", s: "text", sw: 1.5, grab: 1 });
      out.push({ i: "dc", t: "text", x: xd, y: g.H / 2, v: "‹ ›", z: hr * 1.15, a: "m", c: "text", b: 1 });
    },
    // a timeline that plays: the months as milestones (eight at most, the first and the last always), lit in turn as the line draws
    // itself to today; with no months, the grouping's members in their order
    line: function (q, F, t, g, out) {
      var n = F.months.length, k = c01(t.k), ms = [];
      if (n >= 2) { var m = Math.min(8, n); for (var a = 0; a < m; a++) { var j = Math.round(a * (n - 1) / (m - 1)); ms.push({ n: F.names[j], s: F.tot.s[j] }); } }
      else F.rows.slice(0, 8).forEach(function (r) { ms.push({ n: r.n, s: r.s[0] }); });
      head(g, out, "");
      if (!ms.length) return;
      var M = ms.length, mx = g.bw * 0.07, x0 = g.x0 + mx, x1 = g.x0 + g.bw - mx, y = g.y0 + g.bh * 0.5, sw = Math.max(1.6, g.u * 0.014) * g.tk, r0 = Math.max(3, g.u * 0.034), flags = q.as === "flags", z = Math.max(7, Math.min(g.z, (x1 - x0) / Math.max(1, M - 1) * 0.2 + 3)), xe = lerp(x0, x1, M > 1 ? k : 1);
      out.push({ i: "tr", t: "rect", x: x0, y: y - sw / 2, w: x1 - x0, h: sw, r: sw / 2, c: "track" });
      if (xe - x0 > 0.3) out.push({ i: "ln", t: "rect", x: x0, y: y - sw / 2, w: xe - x0, h: sw, r: sw / 2, c: "brand" });
      ms.forEach(function (s, i) {
        var kj = M > 1 ? i / (M - 1) : 0, x = lerp(x0, x1, kj), lit = k + 1e-6 >= kj, pop = lit ? Math.max(0, 1 - (k - kj) * (M - 1) * 2.5) : 0, up = flags || i % 2 === 0, yo = (up ? -1 : 1) * (r0 + z * 1.25 + (flags && i % 2 ? z * 2.5 : 0));
        if (flags) out.push({ i: "fs" + i, t: "rect", x: x - 0.5, y: y + yo + z * 0.7, w: 1, h: Math.max(1, -yo - z * 0.7 - r0), c: "mute", o: 0.6 });      // a flag's pole (plan step LO1)
        out.push(lit ? { i: "m" + i, t: "dot", x: x, y: y, r: r0 * (1 + 0.4 * pop), c: "brand" } : { i: "m" + i, t: "dot", x: x, y: y, r: r0 * 0.86, c: "ground", s: "mute", sw: 1.4 });
        out.push({ i: "mn" + i, t: "text", x: x, y: y + yo, v: cut(s.n, 12), z: z, a: "m", c: lit ? "text" : "mute", b: lit ? 1 : 0 });
        if (lit && s.s) out.push({ i: "mv" + i, t: "text", x: x, y: y + yo + (up ? -1 : 1) * z * 1.2, v: s.s, z: z * 0.92, a: "m", c: "brand", b: 1 });
      });
      if (!t.flat && M > 1 && k < 0.999) out.push({ i: "hd", t: "dot", x: xe, y: y, r: r0 * 1.7, c: "brand", o: 0.22 });
    },
    // a map that breathes: places sized by the measure in the month it stands in, each pulsing in its own time; an arc travels between
    // the two largest. Countries stand on the portal's own map; members that are no countries stand in a ring
    map: function (q, F, t, g, out) {
      var p = place(F, t.k), rows = F.rows.slice(0, LIM.rows), geo = rows.filter(function (r) { return r.at; }).length >= 2, pts = [];
      head(g, out, p.n > 1 ? F.names[p.near] : "");
      if (!rows.length) return;
      var bx = g.x0, by = g.y0, bw = g.bw, bh = g.bh;
      if (geo) { var sc = Math.min(bw / MAPW, bh / MAPH); bx = g.x0 + (bw - MAPW * sc) / 2; by = g.y0 + (bh - MAPH * sc) / 2; out.push({ i: "land", t: "land", x: bx, y: by, w: MAPW * sc, h: MAPH * sc, k: sc });
        rows.forEach(function (r, i) { if (!r.at) return; var xy = spot(r.at[0], r.at[1]); pts.push({ i: i, r: r, x: bx + xy[0] * sc, y: by + xy[1] * sc }); }); }
      else rows.forEach(function (r, i) { var a = (i / rows.length) * Math.PI * 2 - Math.PI / 2; pts.push({ i: i, r: r, x: g.x0 + bw / 2 + Math.cos(a) * bw * 0.34, y: g.y0 + bh / 2 + Math.sin(a) * bh * 0.32 }); });
      var max = Math.max.apply(null, rows.map(function (r) { return Math.max.apply(null, r.v.concat([0])); }).concat([1e-9])), rmax = g.u * 0.105, rmin = g.u * 0.018, z = Math.max(7, g.z * 0.86);
      pts.forEach(function (c) { c.v = Math.max(0, val(c.r.v, p)); c.rad = rmin + Math.sqrt(c.v / max) * (rmax - rmin); });
      var big = pts.slice().sort(function (a, b) { return b.v - a.v || a.i - b.i; });
      if (big.length > 1 && !t.flat) {
        var A = big[0], B = big[1], mx = (A.x + B.x) / 2, my = Math.min(A.y, B.y) - Math.abs(A.x - B.x) * 0.22 - g.u * 0.04;
        out.push({ i: "arc", t: "path", d: "M" + r1(A.x) + " " + r1(A.y) + "Q" + r1(mx) + " " + r1(my) + " " + r1(B.x) + " " + r1(B.y), c: "brand", sw: 1.2, o: 0.55, dash: 1 });
        if (t.ms != null) { var tt = frac(t.ms / 2600), u = 1 - tt; out.push({ i: "trv", t: "dot", x: u * u * A.x + 2 * u * tt * mx + tt * tt * B.x, y: u * u * A.y + 2 * u * tt * my + tt * tt * B.y, r: Math.max(1.6, g.u * 0.012), c: "brand" }); }
      }
      var labs = [];
      var gm = q.gh ? (p.n >= 13 ? 12 : p.n >= 2 ? 1 : 0) : 0;
      big.forEach(function (c, order) {
        g.m = c.r.n;
        if (gm && p.i - gm >= 0) { var gv = Math.max(0, lerp(c.r.v[p.i - gm] || 0, c.r.v[Math.min(p.n - 1, p.i + 1) - gm] || 0, p.f)); out.push({ i: "g" + c.i, t: "dot", x: c.x, y: c.y, r: rmin + Math.sqrt(gv / max) * (rmax - rmin), c: "text", ol: 1, sw: 1, o: 0.45 }); }      // the period before, as a ring (plan step LO1)
        var ph = t.ms == null ? null : frac(t.ms / 2400 + c.i * 0.17), pulse = ph == null ? 1 : 1 + 0.07 * Math.sin(ph * Math.PI * 2);
        if (ph != null) out.push({ i: "h" + c.i, t: "dot", x: c.x, y: c.y, r: c.rad * (1.15 + 0.75 * ph), c: "brand", o: 0.3 * (1 - ph) });
        out.push(q.as === "rings" ? { i: "p" + c.i, t: "dot", x: c.x, y: c.y, r: c.rad * pulse, c: "brand", ol: 1, sw: Math.max(1.5, g.u * 0.012) } : { i: "p" + c.i, t: "dot", x: c.x, y: c.y, r: c.rad * pulse, c: "brand", o: 0.82, s: "ground", sw: 1 });
        if (order >= 5) return;                                        // the five largest say their name and figure, where no other label stands
        var fv = say(c.r.s, c.r.v, p, val(c.r.v, p)), lv = cut(c.r.n, 14) + (q.lv === 0 ? "" : "  " + (q.lw ? shortly(fv, q.lw) : fv)), lw2 = lv.length * z * 0.56, left = c.x + c.rad + 4 + lw2 > g.W - g.p, lx = left ? c.x - c.rad - 4 - lw2 : c.x + c.rad + 4, box = [lx, c.y - z * 0.7, lx + lw2, c.y + z * 0.7];
        if (labs.some(function (b) { return box[0] < b[2] && box[2] > b[0] && box[1] < b[3] && box[3] > b[1]; })) return;
        labs.push(box); out.push({ i: "pl" + c.i, t: "text", x: left ? c.x - c.rad - 4 : c.x + c.rad + 4, y: c.y, v: lv, z: z, a: left ? "r" : "l", c: "text", b: order === 0 ? 1 : 0 });
      });
      g.m = null;
    },
    // ---- step L5: process and cycle, tree and organisation chart, pictograms and progress
    // a wheel of stages: the stages (typed, else the grouping's members in their order) round a cycle, lit in turn as the block plays
    // (by time, a step, a click or a controller: L1's follower Plays); the lit one says its name and figure in the middle; finished, every stage is lit
    wheel: function (q, F, t, g, out) {
      var ST = stages(q, F), N = ST.length, k = c01(t.k), x = k * Math.max(0, N - 1), cur = N ? Math.min(N - 1, Math.floor(x + 1e-6)) : 0;
      head(g, out, "");
      if (!N) return;
      var R = Math.max(10, Math.min(g.bh * 0.36, g.bw * 0.2)), cx = g.x0 + g.bw / 2, cy = g.y0 + g.bh / 2, rs = Math.max(5, Math.min(R * 0.3, R * Math.sin(Math.PI / Math.max(3, N)) * 0.78)), z = Math.max(7, Math.min(g.z, rs * 0.9)), sw = Math.max(1.5, rs * 0.32) * g.tk, row = q.as === "row", X0 = g.x0 + g.bw * 0.08, X1 = g.x0 + g.bw * 0.92, ry = g.y0 + g.bh * 0.62;
      if (row) { rs = Math.max(5, Math.min(g.bh * 0.12, (X1 - X0) / Math.max(1, N) * 0.3)); z = Math.max(7, Math.min(z, (X1 - X0) / Math.max(1, N) * 0.16)); }
      function pos(i) { return row ? [N > 1 ? lerp(X0, X1, i / (N - 1)) : cx, ry] : at(ang(i), R); }      // drawn as a row (plan step LO1): the stages along a line
      function ang(i) { return -Math.PI / 2 + 2 * Math.PI * i / N; }
      function at(a, r) { return [cx + Math.cos(a) * r, cy + Math.sin(a) * r]; }
      function arc(a1, a2) { var p1 = at(a1, R), p2 = at(a2, R); return "M" + r1(p1[0]) + " " + r1(p1[1]) + "A" + r1(R) + " " + r1(R) + " 0 " + (a2 - a1 > Math.PI ? 1 : 0) + " 1 " + r1(p2[0]) + " " + r1(p2[1]); }
      if (!t.flat && row) {
        out.push({ i: "tr", t: "rect", x: X0, y: ry - sw / 2, w: X1 - X0, h: sw, r: sw / 2, c: "track" });
        if (N > 1 && k > 0.002) out.push({ i: "pg0", t: "rect", x: X0, y: ry - sw / 2, w: (X1 - X0) * k, h: sw, r: sw / 2, c: "brand" });
      }
      else if (!t.flat) {
        out.push({ i: "tr", t: "path", d: arc(ang(0), ang(0) + Math.PI) + arc(ang(0) + Math.PI, ang(0) + 2 * Math.PI - 1e-4).replace(/^M[^A]*/, ""), c: "track", sw: sw });
        for (var s = 0; s < N; s++) { var f = s < N - 1 ? c01(x - s) : k >= 0.999 ? 1 : 0; if (f > 0.002) out.push({ i: "pg" + s, t: "path", d: arc(ang(s), ang(s) + 2 * Math.PI / N * f), c: "brand", sw: sw, cap: 1 }); }
      }
      ST.forEach(function (st, i) {
        var lit = k + 1e-6 >= (N > 1 ? i / (N - 1) : 0), pop = lit ? Math.max(0, 1 - (x - i) * 2.2) : 0, a = ang(i), p = pos(i), c = Math.cos(a), lp = row ? [p[0], p[1] + rs + z * 1.5] : at(a, R + rs * 1.45 + 6), al = row ? "m" : c > 0.25 ? "l" : c < -0.25 ? "r" : "m", dy = row ? (st.s ? z * 0.55 : 0) : al === "m" ? (Math.sin(a) < 0 ? -z * 0.7 : z * 0.7) : Math.sin(a) * z * 0.9;
        g.m = st.n;
        out.push(lit ? { i: "s" + i, t: "dot", x: p[0], y: p[1], r: rs * (1 + 0.22 * pop), c: "brand" } : { i: "s" + i, t: "dot", x: p[0], y: p[1], r: rs * 0.9, c: "ground", s: "mute", sw: 1.4 });
        out.push({ i: "sn" + i, t: "text", x: p[0], y: p[1], v: String(i + 1), z: rs * 0.85, a: "m", c: lit ? "white" : "mute", b: 1 });
        out.push({ i: "sl" + i, t: "text", x: lp[0], y: lp[1] + dy - (st.s ? z * 0.55 : 0), v: cut(st.n, (row ? (X1 - X0) / Math.max(1, N) * 1.1 : g.bw / 2 - R - rs * 2) / (z * 0.56)), z: z, a: al, c: lit ? "text" : "mute", b: i === cur ? 1 : 0 });
        if (st.s) out.push({ i: "sv" + i, t: "text", x: lp[0], y: lp[1] + dy + z * 0.6, v: st.s, z: z * 0.9, a: al, c: lit ? "brand" : "mute", b: lit ? 1 : 0 });
      });
      g.m = null;
      var C0 = ST[cur], zc = Math.max(8, Math.min(R * 0.3, (R * 1.3) / Math.max(4, C0.n.length) * 1.6));
      if (row) { cy = g.y0 + g.bh * 0.24; zc = Math.max(9, Math.min(g.bh * 0.13, g.bw * 0.9 / Math.max(6, C0.n.length) * 1.5)); }
      out.push({ i: "cn", t: "text", x: cx, y: cy - (C0.s ? zc * 0.45 : 0), v: cut(C0.n, (row ? g.bw * 0.9 : R * 1.3) / (zc * 0.56)), z: zc, a: "m", c: "brand", b: 1 });
      if (C0.s) out.push({ i: "cv", t: "text", x: cx, y: cy + zc * 0.7, v: C0.s, z: zc * 0.8, a: "m", c: "text" });
    },
    // a funnel that fills: the grouping's members as stages in their order, each a band as wide as its figure, filled in turn; beside it
    // its figure counting and its share of the stage before
    funnel: function (q, F, t, g, out) {
      var rows = F.rows.slice(0, LIM.st), N = rows.length, k = c01(t.k);
      head(g, out, "");
      if (!N) return;
      var vs = rows.map(whole), max = Math.max.apply(null, vs.concat([1e-9])), rh = g.bh / N, bh = rh * Math.min(0.95, 0.78 * g.gf), z = Math.max(7, Math.min(g.z, bh * 0.5)), left = q.as === "bars", tog = q.sq === "tog", lw = g.bw * 0.22, vw = g.bw * 0.22, aw = g.bw - lw - vw - 12, cx = g.x0 + lw + 6 + aw / 2;
      rows.forEach(function (r, i) {
        var f = tog ? soft(k) : soft(c01(k * N - i * (N > 1 ? (N - 0.001) / N : 1))), v = vs[i], w = Math.max(4, aw * Math.max(0, v) / max), y = g.y0 + i * rh + (rh - bh) / 2, bx = left ? cx - aw / 2 : cx - w / 2, fx = left ? bx : cx - w * f / 2;
        if (k >= 1) f = 1;
        g.m = r.n;
        out.push({ i: "n" + i, t: "text", x: g.x0 + lw, y: y + bh / 2, v: cut(r.n, lw / (z * 0.58)), z: z, a: "r", c: "text", b: f > 0.5 ? 1 : 0 });
        out.push({ i: "k" + i, t: "rect", x: bx, y: y, w: w, h: bh, r: Math.min(bh / 2, g.u * 0.02), c: "track" });
        if (f > 0.002) out.push({ i: "b" + i, t: "rect", x: left ? bx : cx - w * f / 2, y: y, w: w * f, h: bh, r: Math.min(bh / 2, g.u * 0.02, w * f / 2), c: "brand", o: 1 - 0.36 * i / Math.max(1, N - 1) });
        out.push({ i: "v" + i, t: "text", x: g.x0 + g.bw - vw, y: y + bh / 2 - (i ? z * 0.5 : 0), v: scaled(wsay(r), v, v * f), z: z, a: "l", c: f > 0 ? "text" : "mute", b: 1 });
        if (i && vs[i - 1] > 0 && !r.rest) out.push({ i: "p" + i, t: "text", x: g.x0 + g.bw - vw, y: y + bh / 2 + z * 0.6, v: Math.round(v / vs[i - 1] * 100) + "%", z: z * 0.86, a: "l", c: "mute", o: f });
      });
    },
    // a tree that unfolds level by level: the measure's whole, its first grouping's members, under each its members of the second (the
    // pairs a flow reads); `ly` "org" draws it top down as an organisation chart. Each level comes in after the one before
    tree: function (q, F, t, g, out) {
      var T = treeOf(F), L = T.depth, k = c01(t.k), org = q.ly === "org", z = Math.max(7, Math.min(g.z * 0.92, g.u * 0.06));
      head(g, out, "");
      function a(d) { return q.sq === "tog" ? (d === 0 || k >= 1 ? 1 : soft(k)) : unfold(L, k, d); }
      function fg(n) { return n.s && q.lv !== 0 ? "  " + (q.lw ? shortly(n.s, q.lw) : n.s) : ""; }
      var leaves = [], lin = Math.max(1, g.u * 0.006); (function walk(n) { if (n.kids.length) n.kids.forEach(walk); else leaves.push(n); })(T.root);
      var NL = Math.max(1, leaves.length);
      if (!org) {
        var colx = [g.x0 + g.bw * 0.02, g.x0 + g.bw * (L > 2 ? 0.27 : 0.38), g.x0 + g.bw * 0.62], r0 = Math.max(3, Math.min(g.u * 0.03, g.bh / NL * 0.28)), zz = Math.max(7, Math.min(z, g.bh / NL * 0.55));
        leaves.forEach(function (n, i) { n.y = g.y0 + (i + 0.5) * g.bh / NL; });
        (function up(n) { if (n.kids.length) { n.kids.forEach(up); n.y = (n.kids[0].y + n.kids[n.kids.length - 1].y) / 2; } })(T.root);
        T.all.forEach(function (n) { n.x = colx[n.d] + r0; });
        T.all.forEach(function (n) {
          var o = a(n.d), sl = (1 - o) * g.u * 0.05;
          if (n.p) { var xm = n.x - r0 - Math.min(g.u * 0.08, (n.x - n.p.x) * 0.2), y1 = Math.min(n.p.y, n.y), y2 = Math.max(n.p.y, n.y);
            if (o > 0.01) { out.push({ i: "lv" + n.id, t: "rect", x: xm - lin / 2, y: y1, w: lin, h: Math.max(lin, y2 - y1), c: "mute", o: 0.5 * o }); out.push({ i: "lh" + n.id, t: "rect", x: xm, y: n.y - lin / 2, w: Math.max(lin, (n.x - r0 - xm) * o), h: lin, c: "mute", o: 0.5 * o }); }
            if (o > 0.01 && n === n.p.kids[0]) out.push({ i: "ls" + n.p.id, t: "rect", x: n.p.x + r0, y: n.p.y - lin / 2, w: Math.max(lin, xm - n.p.x - r0), h: lin, c: "mute", o: 0.5 * o }); }
          if (o <= 0.01) return;
          out.push({ i: "d" + n.id, t: "dot", x: n.x - sl, y: n.y, r: r0 * (n.d ? 1 : 1.5), c: "brand", o: o * (n.d === 2 ? 0.7 : 1) });
          var room = (n.d < L - 1 ? colx[n.d + 1] - colx[n.d] : g.x0 + g.bw - n.x) - r0 * 2 - 8;
          var above = n.kids.length > 0;                              // a node with members under it says its name above its dot, clear of the lines
          out.push({ i: "t" + n.id, t: "text", x: above ? n.x - r0 * 1.2 - sl : n.x + r0 * 1.6 - sl, y: above ? n.y - r0 * (n.d ? 1 : 1.5) - zz * 0.75 : n.y, v: cut(n.n + fg(n), (above ? colx[n.d + 1] - Math.min(g.u * 0.08, (colx[n.d + 1] - colx[n.d]) * 0.2) - colx[n.d] - 6 : room) / (zz * 0.58)), z: zz, a: "l", c: "text", b: n.d < 2 ? 1 : 0, o: o });
        });
        return;
      }
      var rowy = L > 2 ? [0.02, 0.38, 0.72] : [0.06, 0.6], bh2 = Math.max(z * 2.6, Math.min(g.bh * (L > 2 ? 0.26 : 0.32), z * 3.2)), slot = g.bw / NL, bw2 = Math.max(z * 3, Math.min(slot * 0.9, z * 11)), zb = Math.max(6, Math.min(z, bw2 / 7));
      leaves.forEach(function (n, i) { n.x = g.x0 + (i + 0.5) * slot; });
      (function up(n) { if (n.kids.length) { n.kids.forEach(up); n.x = (n.kids[0].x + n.kids[n.kids.length - 1].x) / 2; } })(T.root);
      T.all.forEach(function (n) { n.y = g.y0 + g.bh * rowy[n.d]; });
      T.all.forEach(function (n) {
        var o = a(n.d), w = n.d ? bw2 : Math.min(g.bw * 0.4, bw2 * 1.5), sl = (1 - o) * g.u * 0.05;
        if (n.p && o > 0.01) { var ym = (n.p.y + bh2 + n.y) / 2, x1 = Math.min(n.p.x, n.x), x2 = Math.max(n.p.x, n.x);
          out.push({ i: "lv" + n.id, t: "rect", x: n.x - lin / 2, y: ym, w: lin, h: Math.max(lin, (n.y - ym) * o), c: "mute", o: 0.5 * o });
          out.push({ i: "lh" + n.id, t: "rect", x: x1, y: ym - lin / 2, w: Math.max(lin, x2 - x1), h: lin, c: "mute", o: 0.5 * o });
          if (n === n.p.kids[0]) out.push({ i: "ls" + n.p.id, t: "rect", x: n.p.x - lin / 2, y: n.p.y + bh2, w: lin, h: Math.max(lin, ym - n.p.y - bh2), c: "mute", o: 0.5 * o }); }
        if (o <= 0.01) return;
        out.push({ i: "b" + n.id, t: "rect", x: n.x - w / 2, y: n.y - sl, w: w, h: bh2, r: Math.min(bh2 * 0.2, g.u * 0.03), c: n.d ? "track" : "brand", o: n.d ? o * 1.6 : o });
        out.push({ i: "t" + n.id, t: "text", x: n.x, y: n.y - sl + bh2 * (n.s ? 0.36 : 0.5), v: cut(n.n, w / (zb * (n.d ? 0.58 : 0.7))), z: n.d ? zb : zb * 1.2, a: "m", c: n.d ? "text" : "white", b: 1, o: o });
        if (n.s) out.push({ i: "v" + n.id, t: "text", x: n.x, y: n.y - sl + bh2 * 0.7, v: n.s, z: zb * 0.92, a: "m", c: n.d ? "brand" : "white", o: o });
      });
    },
    // icons that fill to a figure: so many per icon (`per`; none: a round figure that gives ten icons at most), filled one after another
    // to the figure; with a target, the icons stand for the target and fill to the figure; the figure counts beside them
    icons: function (q, F, t, g, out) {
      var e = soft(t.k), V = Math.max(0, F.all.v), per = perOf(q, F), tg = q.tg > 0 ? q.tg : 0, n = Math.max(1, Math.min(LIM.icons, Math.ceil((tg || V) / per - 1e-9))), u = V * e / per, nm = q.ic || "user";
      head(g, out, "");
      var lw = g.bw * 0.3, aw = g.bw - lw - g.p, ah = g.bh, best = { s: 0, c: 1 };
      for (var c = q.as === "row" ? n : 1; c <= n; c++) { var rr = Math.ceil(n / c), s = Math.min(aw / c, ah / rr); if (s > best.s) best = { s: s, c: c }; }
      var cs = best.s, sz = cs * 0.8, cols = best.c, rows = Math.ceil(n / cols), gx = g.x0 + lw + g.p + (aw - cols * cs) / 2, gy = g.y0 + (ah - rows * cs) / 2;
      for (var i = 0; i < n; i++) {
        var x = gx + (i % cols) * cs + (cs - sz) / 2, y = gy + Math.floor(i / cols) * cs + (cs - sz) / 2, f = q.sq === "tog" ? c01(V / per - i) * e : c01(u - i);
        if (t.flat) { out.push({ i: "ic" + i, t: "icon", nm: nm, x: x, y: y, s: sz, c: f >= 0.5 ? "brand" : "track" }); continue; }
        out.push({ i: "ic" + i, t: "icon", nm: nm, x: x, y: y, s: sz, c: "track" });
        if (f > 0.002) out.push({ i: "if" + i, t: "icon", nm: nm, x: x, y: y, s: sz, c: "brand", cw: r3(f) });
      }
      var zf = Math.max(12, Math.min(g.bh * 0.34, lw / Math.max(3, F.all.s.length) * 1.5)), cy = g.y0 + g.bh * 0.42;
      out.push({ i: "fig", t: "text", x: g.x0 + lw / 2, y: cy, v: scaled(F.all.s, V, V * e), z: zf, a: "m", c: "text", b: 1 });
      var lz = Math.max(7, g.z * 0.9), ls = lz * 1.3, said = "= " + figure(F.all.s, V, per) + (tg ? "   " + Math.round(c01(V / tg) * 100 * e) + "%" : ""), lx = g.x0 + lw / 2 - (ls + 4 + said.length * lz * 0.56) / 2;
      out.push({ i: "lgi", t: "icon", nm: nm, x: lx, y: cy + zf * 0.75 - ls / 2, s: ls, c: "brand" });
      out.push({ i: "lg", t: "text", x: lx + ls + 4, y: cy + zf * 0.75, v: said, z: lz, a: "l", c: "mute" });
    },
    // progress rings: one ring a member (four at most, the largest), or the whole alone, each filled to its figure against the target
    // (`tg`; none: a round figure above the largest); beside them each one's name, figure and share
    rings: function (q, F, t, g, out) {
      var e = soft(t.k), list = ringsOf(F), tg = ringTarget(q, F), N = list.length, z = Math.max(7, Math.min(g.z, g.bh / Math.max(2, N) * 0.32));
      head(g, out, "");
      var one = N === 1, R = Math.max(10, Math.min(g.bh * 0.46, (one ? g.bw * 0.5 : g.bw * 0.4) * 0.46)), cx = one ? g.x0 + g.bw * 0.3 : g.x0 + R + g.p, cy = g.y0 + g.bh / 2, sw = Math.max(3, Math.min(R * (one ? 0.2 : 0.42 / N), R * 0.2)) * (g.tk > 1 ? 1.2 : g.tk < 1 ? 0.6 : 1), gap = sw * 1.35 * (g.gx > 1 ? 1.25 : 1), lx = cx + R + g.p * 2, flat = t.flat || q.as === "bars";
      if (flat && !t.flat) lx = g.x0;
      list.forEach(function (it, i) {
        var ei = q.sq === "seq" && t.k < 1 ? soft(c01(c01(t.k) * N - i * (N > 1 ? (N - 0.001) / N : 1))) : e, fr = c01(tg > 0 ? it.v / tg : 0) * ei, r = R - sw / 2 - i * gap, op = 1 - 0.18 * i, pct = Math.round(fr * 100) + "%";
        g.m = it.n;
        if (flat) { var bw = Math.max(20, g.x0 + g.bw - lx - g.p), by = g.y0 + (i + 0.5) * g.bh / N, bh = Math.max(5, Math.min(sw, g.bh / N * 0.25));
          out.push({ i: "rt" + i, t: "rect", x: lx, y: by + z * 0.5, w: bw, h: bh, r: bh / 2, c: "track" }); out.push({ i: "rf" + i, t: "rect", x: lx, y: by + z * 0.5, w: Math.max(bh, bw * fr), h: bh, r: bh / 2, c: "brand", o: op });
          out.push({ i: "rn" + i, t: "text", x: lx, y: by - z * 0.4, v: cut(it.n, bw * 0.6 / (z * 0.56)) + (q.lv === 0 ? "" : "  " + it.s), z: z, a: "l", c: "text", b: 1 }); out.push({ i: "rp" + i, t: "text", x: lx + bw, y: by - z * 0.4, v: pct, z: z, a: "r", c: "brand", b: 1 });
          return; }
        out.push({ i: "rt" + i, t: "path", d: circ(cx, cy, r, 1), c: "track", sw: sw });
        if (fr > 0.002) out.push({ i: "rf" + i, t: "path", d: circ(cx, cy, r, fr), c: "brand", sw: sw, cap: 1, o: op });
        if (one) return;
        var ly = g.y0 + (i + 0.5) * g.bh / N;
        out.push({ i: "rk" + i, t: "dot", x: lx + z * 0.4, y: ly - z * 0.4, r: z * 0.4, c: "brand", o: op });
        out.push({ i: "rn" + i, t: "text", x: lx + z * 1.2, y: ly - z * 0.4, v: cut(it.n, (g.x0 + g.bw - lx) / (z * 0.56) - 2), z: z, a: "l", c: "text", b: 1 });
        out.push({ i: "rv" + i, t: "text", x: lx + z * 1.2, y: ly + z * 0.75, v: (q.lv === 0 ? "" : (q.lw ? shortly(scaled(it.s, it.v, it.v * ei), q.lw) : scaled(it.s, it.v, it.v * ei))) + (q.lv === 0 || q.lp === 0 ? "" : "  ·  ") + (q.lp === 0 ? "" : pct), z: z * 0.92, a: "l", c: "mute" });
      });
      g.m = null;
      if (flat) { out.push({ i: "rg", t: "text", x: g.x0 + g.bw, y: g.p + g.z * 0.55, v: "/ " + figure(F.all.s, F.all.v, tg), z: g.z, a: "r", c: "mute" }); return; }
      if (one) { var it = list[0], fr0 = c01(tg > 0 ? it.v / tg : 0) * e, zc = Math.min(R * 0.45, R * 2.2 / Math.max(3, it.s.length));
        out.push({ i: "rp0", t: "text", x: cx, y: cy, v: Math.round(fr0 * 100) + "%", z: R * 0.4, a: "m", c: "text", b: 1 });
        out.push({ i: "rv0", t: "text", x: lx, y: cy - zc * 0.4, v: scaled(it.s, it.v, it.v * e), z: zc, a: "l", c: "text", b: 1 });
        out.push({ i: "rg", t: "text", x: lx, y: cy + zc * 0.55, v: "/ " + figure(it.s, it.v, tg), z: g.z, a: "l", c: "mute" }); }
      else out.push({ i: "rg", t: "text", x: g.x0 + g.bw, y: g.p + g.z * 0.55, v: "/ " + figure(list[0].s, list[0].v, tg), z: g.z, a: "r", c: "mute" });
    },
    // a thermometer: a tube that rises to the figure against its target (`tg`; none: a round figure above it), its scale beside it,
    // the figure counting and its share of the target
    thermo: function (q, F, t, g, out) {
      var e = soft(t.k), V = Math.max(0, F.all.v), tg = target(q, F), fr = c01(tg > 0 ? V / tg : 0) * e;
      head(g, out, "");
      if (q.as === "glass") {                                           // drawn as a glass (plan step L9): a wave rises in it to the share reached, moving on the engine's clock
        var gw = Math.max(16, Math.min(g.bw * 0.3, g.bh * 0.62)), gh = g.bh * 0.9, gx = g.x0 + g.bw * 0.08, gy = g.y0 + (g.bh - gh) / 2, lw = Math.max(1.2, g.u * 0.012) * g.tk, ly = gy + gh - gh * fr, amp = t.flat || fr <= 0.002 || fr >= 0.998 ? 0 : gh * 0.018, ph = t.ms == null ? 0 : t.ms / 520;
        out.push({ i: "gb", t: "rect", x: gx, y: gy, w: gw, h: gh, r: gw * 0.16, c: "track" });
        if (!t.flat) out.push({ i: "G", t: "clip", x: gx + lw, y: gy, w: gw - 2 * lw, h: gh - lw });
        if (fr > 0.002) { if (t.flat) out.push({ i: "gl", t: "rect", x: gx + lw, y: ly, w: gw - 2 * lw, h: gy + gh - lw - ly, c: "brand" });
          else { var d = "M" + r1(gx) + " " + r1(ly); for (var wx = 0; wx <= 12; wx++) d += "L" + r1(gx + gw * wx / 12) + " " + r1(ly + Math.sin(wx / 12 * Math.PI * 2 * 1.5 + ph) * amp); out.push({ i: "gl", g: "G", t: "path", d: d + "L" + r1(gx + gw) + " " + r1(gy + gh) + "L" + r1(gx) + " " + r1(gy + gh) + "Z", c: "brand", fl: 1, o: 0.9 }); } }
        out.push({ i: "go", t: "rect", x: gx, y: gy, w: gw, h: gh, r: gw * 0.16, c: "mute", ol: 1, sw: lw });
        var rx2 = gx + gw + g.p * 2, zf2 = Math.max(12, Math.min(g.bh * 0.26, (g.x0 + g.bw - rx2) / Math.max(3, F.all.s.length) * 1.5)), cy2 = g.y0 + g.bh * 0.42;
        out.push({ i: "fig", t: "text", x: rx2, y: cy2, v: scaled(F.all.s, V, V * e), z: zf2, a: "l", c: "text", b: 1 });
        out.push({ i: "pc", t: "text", x: rx2, y: cy2 + zf2 * 0.85, v: Math.round(fr * 100) + "%  ·  / " + figure(F.all.s, V, tg), z: Math.max(7, g.z * 0.85), a: "l", c: "mute" });
        return;
      }
      var tw = Math.max(6, Math.min(g.bw * 0.07, g.bh * 0.11)) * (g.tk > 1 ? 1.3 : g.tk < 1 ? 0.7 : 1), br = tw * 0.95, tx = g.x0 + g.bw * 0.28, top = g.y0 + g.z * 0.4, bot = g.y0 + g.bh - br * 1.7, len = Math.max(4, bot - top), z = Math.max(7, g.z * 0.85);
      out.push({ i: "tb", t: "rect", x: tx - tw / 2, y: top, w: tw, h: len + br, r: tw / 2, c: "track" });
      out.push({ i: "bb", t: "dot", x: tx, y: bot + br * 0.7, r: br, c: "brand" });
      if (fr > 0.002) out.push({ i: "tf", t: "rect", x: tx - tw * 0.32, y: bot - len * fr, w: tw * 0.64, h: len * fr + br * 0.7, r: tw * 0.32, c: "brand" });
      for (var i = 0; i <= 4; i++) { var y = bot - len * i / 4;
        out.push({ i: "tk" + i, t: "rect", x: tx - tw / 2 - tw * 0.7, y: y - 0.6, w: tw * 0.45, h: 1.2, c: "mute", o: 0.7 });
        out.push({ i: "tl" + i, t: "text", x: tx - tw / 2 - tw * 0.9, y: y, v: figure(F.all.s, V, tg * i / 4), z: z, a: "r", c: "mute" }); }
      var rx = tx + tw * 1.4 + g.p, zf = Math.max(12, Math.min(g.bh * 0.26, (g.x0 + g.bw - rx) / Math.max(3, F.all.s.length) * 1.5)), cy = g.y0 + g.bh * 0.42;
      out.push({ i: "fig", t: "text", x: rx, y: cy, v: scaled(F.all.s, V, V * e), z: zf, a: "l", c: "text", b: 1 });
      out.push({ i: "pc", t: "text", x: rx, y: cy + zf * 0.85, v: Math.round(fr * 100) + "%  ·  / " + figure(F.all.s, V, tg), z: z, a: "l", c: "mute" });
      if (!t.flat) out.push({ i: "lv", t: "rect", x: tx + tw / 2 + 2, y: bot - len * fr - 0.6, w: Math.max(0, rx - tx - tw / 2 - 6), h: 1.2, c: "brand", o: 0.5 * e });
    }
  };

  // ---- more living blocks, waves 1 and 2 (plan steps L7 and L8; the owner's observation 163: "All 56, in waves"; observation 219: the
  // bridge "Last two months, by grouping"; the duel, the balance and the tug of war "Either, chosen in the panel"; the bubble race with
  // fewer than three measures "Fall back, say why"; the ticker "Rolls; file: still line"). Each is a rule of `DRAW` and of `READ`; what
  // a block cannot draw with the figures it has is said in one line (a mark `why`, `tr`: the drawing puts it in the language in use),
  // never a broken drawing.
  //   pairOf(q, F)        the two months a bridge, slopes, dumbbells, a ticker or a pyramid compares: `pa`/`pb`, none: the last two
  //                       (a bridge, a ticker) or the first and the last
  //   sides(q, F)         the two sides of a duel, a tug of war or a balance: two members (`sa`/`sb`, none: the two largest by their
  //                       whole) or, with `sd` "ms", the measure against the second (`mx[0]`, figures `more[0]`): [{ n, v, s, mb? }]
  //   bubbles(q, F)       a bubble race's three readings: across (the measure), up (`mx[0]`, none: its change), size (`mx[1]`, none:
  //                       the measure again) and what it used
  //   movers(q, F)        a ticker's members by how much they moved between its two months, the largest first
  function why(g, out, words) { out.push({ i: "why", t: "text", x: g.W / 2, y: g.y0 + g.bh / 2, v: words, z: g.z, a: "m", c: "mute", tr: 1 }); }
  // a figure written as a row of its page writes its others: as one of its own size where the row has one (step BK1: a page may write thousands and millions in short), else as the last
  function like(s, v, x) { var pl = plainly(s, v, x); if (pl) return pl; var at = -1, c = step3(x); for (var j = v.length - 1; j >= 0; j--) if (v[j]) { if (at < 0) at = j; if (step3(v[j]) === c) { at = j; break; } } return at < 0 ? bare(x) : scaled(s[at], v[at], x); }
  // a figure of its own (a sum, a difference, an aim; never one on its way between two months, whose decimals would flicker) beside figures the page writes by the app's one rule (PORTAL.exact.plain):
  // by that rule too, so 3.6 is 3.6 after a "2" and 40 is 40 after a "12.35" (step R-Drawn-1, F469; decision 10218). "": another form (chosen by hand, in short), written after its pattern
  function plainly(s, v, x) {
    var E = P.exact, m = null; if (!E || !E.plain || !fin(x) || E.units(x) === null) return "";
    var all = v.every(function (n, i) {
      if (!n) return true; var t = String(s[i]).replace(/^(\s*)[-\u2212]\s*/, "$1"), f = /\d[\d,]*(\.\d+)?/.exec(t); if (!f || f[0] !== E.plain(Math.abs(n))) return false;
      f = [t.slice(0, f.index), t.slice(f.index + f[0].length)]; if (/[\d(]/.test(f[0]) || /^(k|K|M|bn)(?![A-Za-z])|\d/.test(f[1]) || (m && (m[0] !== f[0] || m[1] !== f[1]))) return false; m = f; return true;
    });
    return all && m ? (x < 0 && E.plain(x) !== "0" ? "-" : "") + m[0] + E.plain(Math.abs(x)) + m[1] : "";
  }
  function figure(s, v, x) { return plainly([s], [v], x) || scaled(s, v, x); }      // the same beside one figure: an aim, what one picture stands for
  function step3(x) { x = x < 0 ? -x : x; return x < 1e3 ? 0 : x < 1e4 ? 1 : x < 1e6 ? 2 : x < 1e7 ? 3 : 4; }
  function signed(t, d) { return (d > 0 ? "+" : d < 0 ? "−" : "") + String(t).replace(/^[-−]/, ""); }
  function rnd(i) { var x = Math.sin((i + 1) * 12.9898) * 43758.5453; return x - Math.floor(x); }      // a fixed unsteadiness: the same member always runs the same way
  function seqk(q, k, i, N, over) { if (k == null || k >= 1) return 1; if (q.sq === "tog" || N < 2) return soft(c01(k)); var st = i * (1 - over) / (N - 1); return soft(c01((c01(k) - st) / over)); }
  function hue(q, i) { return q.pl || q.hi || q.mc || q.cr ? "brand" : SEQ[i % SEQ.length]; }      // many lines in one block: the theme's colours in turn, unless its own colours are said
  function quiet(q) { return q.pl || q.hi || q.mc || q.cr ? 1 : 0.55; }      // the second side, quieter, unless its own colours are said
  function upc(q, up) { return q.pl || q.hi || q.mc ? "brand" : up ? "ok" : "bad"; }
  var PAIRS = { wipe: 1, bridge: 1, slope: 1, bell: 1, ticker: 1, pyr: 1 }, LAST2 = { bridge: 1, ticker: 1 }, SIDES = { duel: "mem", tug: "mem", scale: "mem", bell: "mo", pyr: "sp" }, MX = { duel: 1, tug: 1, scale: 1, bell: 1, pyr: 1, bubble: 2, spotlit: 1, corners: 1 };
  function pairOf(q, F) {
    var n = F.months.length, a = q && q.pa ? F.months.indexOf(q.pa) : -1, b = q && q.pb ? F.months.indexOf(q.pb) : -1, l2 = q && LAST2[q.bk];
    return [a < 0 ? (l2 ? Math.max(0, n - 2) : 0) : a, b < 0 ? Math.max(0, n - 1) : b];
  }
  function moreRow(F, i, n) { var M = F.more && F.more[i]; if (!M) return null; for (var j = 0; j < M.rows.length; j++) if (M.rows[j].n === n) return M.rows[j]; return null; }
  function sides(q, F) {
    if (q.sd === "ms") { var M = F.more && F.more[0]; return M ? [{ n: F.m, v: F.all.v, s: F.all.s }, { n: M.m, v: M.all.v, s: M.all.s }] : []; }
    var big = F.rows.map(function (r, i) { return { r: r, i: i, w: whole(r) }; }).sort(function (a, b) { return b.w - a.w || a.i - b.i; }).map(function (x) { return x.r; });
    var pick = function (nm, not) { return F.rows.filter(function (r) { return r.n === nm && r.n !== not; })[0] || null; };
    var A = (q.sa && pick(q.sa)) || big[0] || null; if (!A) return [];
    var B = (q.sb && pick(q.sb, A.n)) || big.filter(function (r) { return r !== A; })[0] || null; if (!B) return [];
    return [A, B].map(function (r) { return { n: r.n, v: whole(r), s: wsay(r), mb: r.n }; });
  }
  function bubbles(q, F) {
    var n = Math.max(1, F.months.length), up = F.more && F.more[0] ? 0 : -1, sz = F.more && F.more[1] ? 1 : -1;
    var rows = F.rows.slice(0, 8).map(function (r) {
      var U = up >= 0 ? moreRow(F, up, r.n) : null, S = sz >= 0 ? moreRow(F, sz, r.n) : null, v = r.v.slice(0, n);
      return { n: r.n, x: v, y: U ? U.v.slice(0, n) : v.map(function (x, j) { return j ? x - (v[j - 1] || 0) : 0; }), s: S ? S.v.slice(0, n) : v, xs: r.s };
    });
    return { rows: rows, across: F.m, up: up >= 0 ? F.more[up].m : "", size: sz >= 0 ? F.more[sz].m : "", use: "↔ " + F.m + "   ↕ " + (up >= 0 ? F.more[up].m : "Δ " + F.m) + "   ● " + (sz >= 0 ? F.more[sz].m : F.m),
      more: up >= 0 && sz >= 0 ? "" : up < 0 && sz < 0 ? "A second and a third measure would set up and size." : up < 0 ? "A measure for up would set it." : "A third measure would set the size." };
  }
  function movers(q, F) {
    var ab = pairOf(q, F), a = ab[0], b = ab[1];
    return F.rows.map(function (r, i) { var va = r.v[a] || 0, vb = r.v[b] || 0, d = vb - va, ch = va ? d / Math.abs(va) : null; return { n: r.n, d: d, ch: ch, i: i, s: ch == null ? signed(like(r.s, r.v, Math.abs(d)), d) : signed(Math.round(Math.abs(ch) * 1000) / 10 + "%", d) }; })
      .filter(function (x) { return x.d !== 0; }).sort(function (x, y) { return (Math.abs(y.ch == null ? 1e9 : y.ch) - Math.abs(x.ch == null ? 1e9 : x.ch)) || Math.abs(y.d) - Math.abs(x.d) || x.i - y.i; });
  }
  function bridgeOf(q, F) {
    var ab = pairOf(q, F), a = ab[0], b = ab[1], t0 = F.tot.v[a] || 0, t1 = F.tot.v[b] || 0, sum = 0, list = [{ n: F.names[a] || "", v: t0, s: F.tot.s[a] || "", tot: 1, lo: 0, hi: t0 }], run = t0;
    F.rows.slice(0, 8).forEach(function (r) { var d = (r.v[b] || 0) - (r.v[a] || 0); sum += d; list.push({ n: r.n, d: d, s: signed(like(r.s, r.v, Math.abs(d)), d), mb: r.rest ? undefined : r.n, lo: run, hi: run + d }); run += d; });
    var rest = t1 - t0 - sum; if (Math.abs(rest) > Math.max(1e-6, Math.abs(t1) * 0.002)) { list.push({ n: "The rest", d: rest, s: signed(like(F.tot.s, F.tot.v, Math.abs(rest)), rest), tr: 1, lo: run, hi: run + rest }); run += rest; }
    list.push({ n: F.names[b] || "", v: t1, s: F.tot.s[b] || "", tot: 1, lo: 0, hi: t1 });
    return { a: a, b: b, list: list };
  }
  function arcAt(cx, cy, R, a0, a1) {                                   // an arc of a dial, from angle a0 to a1 in turns (0: straight up), clockwise
    function at(a) { var r = a * 2 * Math.PI; return r1(cx + Math.sin(r) * R) + " " + r1(cy - Math.cos(r) * R); }
    if (a1 - a0 < 0.0005) a1 = a0 + 0.0005; return "M" + at(a0) + "A" + r1(R) + " " + r1(R) + " 0 " + (a1 - a0 > 0.5 ? 1 : 0) + " 1 " + at(a1);
  }
  function spread(ys, gap, lo, hi) {                                    // labels' heights moved apart, each as near its own as it can be (in order, at least `gap` apart, inside lo to hi)
    var ix = ys.map(function (y, i) { return i; }).sort(function (a, b) { return ys[a] - ys[b] || a - b; }), out = ys.slice(), prev = -Infinity;
    ix.forEach(function (i) { out[i] = Math.max(ys[i], prev + gap); prev = out[i]; });
    var over = prev - hi; if (over > 0) { var nx = Infinity; for (var j = ix.length - 1; j >= 0; j--) { var i2 = ix[j]; out[i2] = Math.min(out[i2] - over, nx - gap); nx = out[i2]; } }
    return out.map(function (y) { return Math.max(lo, y); });
  }
  function pts(list) { return "M" + list.map(function (p) { return r1(p[0]) + " " + r1(p[1]); }).join("L"); }
  var W12 = {
    // a bridge of what changed: the month before's whole, each member's change stepping up or down in turn, the latest whole
    bridge: function (q, F, t, g, out) {
      head(g, out, "");
      if (F.months.length < 2 || !F.rows.length) { why(g, out, "A bridge needs two months of a grouping's figures."); return; }
      var B = bridgeOf(q, F), L = B.list, N = L.length, cw = g.bw / N, bw = cw * Math.min(0.86, 0.6 * g.gf), z = Math.max(7, Math.min(g.z * 0.9, cw * 0.24));
      var lv = []; L.forEach(function (x) { if (!x.tot) lv.push(x.lo, x.hi); }); lv.push(L[0].hi, L[N - 1].hi);
      var mn = Math.min.apply(null, lv), hi = Math.max.apply(null, lv.concat([mn + 1e-9])), lo = mn < 0 ? mn : Math.max(0, mn - (hi - mn) * 0.6), top = g.y0 + z * 1.5, bot = g.y0 + g.bh - z * 1.7;      // the wholes stand on a cut base, so the steps are seen
      function Y(v) { return bot - (v - lo) / (hi - lo) * (bot - top); }
      if (lo < 0) out.push({ i: "ax", t: "rect", x: g.x0, y: Y(0) - 0.5, w: g.bw, h: 1, c: "track" });
      L.forEach(function (x, i) {
        var p = seqk(q, t.k, i, N, 0.3), cx = g.x0 + i * cw + (cw - bw) / 2, a = x.tot ? lo : x.lo, b2 = x.tot ? lo + (x.hi - lo) * p : x.lo + (x.hi - x.lo) * p, y = Math.min(Y(a), Y(b2)), h = Math.max(0.8, Math.abs(Y(a) - Y(b2)));
        g.m = x.mb != null ? x.mb : null;
        out.push({ i: "b" + i, t: "rect", x: cx, y: y, w: bw, h: h, r: Math.min(bw * 0.12, g.u * 0.02), c: x.tot ? "brand" : x.d >= 0 ? "ok" : "bad", o: x.tot ? 1 : 0.92 });
        if (i < N - 1 && p >= 0.99) out.push({ i: "k" + i, t: "rect", x: cx + bw, y: Y(x.hi) - 0.4, w: cw - bw, h: 0.8, c: "mute", o: 0.6 });
        var o = c01((p - 0.5) * 2), up = x.tot || x.d >= 0;
        out.push({ i: "v" + i, t: "text", x: cx + bw / 2, y: up ? y - z * 0.7 : y + h + z * 0.7, v: x.tot ? x.s : x.s, z: z, a: "m", c: x.tot ? "text" : x.d >= 0 ? "ok" : "bad", b: x.tot ? 1 : 0, o: o });
        out.push({ i: "n" + i, t: "text", x: cx + bw / 2, y: bot + z * 1.0, v: cut(x.n, cw / (z * 0.56)), z: z, a: "m", c: x.tot ? "text" : "mute", b: x.tot ? 1 : 0, tr: x.tr ? 1 : 0 });
      });
      g.m = null;
    },
    // a speedometer duel: two dials side by side, each swept to its share of one target, the second a little later
    duel: function (q, F, t, g, out) {
      head(g, out, "");
      var S = sides(q, F); if (S.length < 2) { why(g, out, q.sd === "ms" ? "A duel of two measures needs a second measure: choose it in Against." : "A duel needs two members to set side by side."); return; }
      var tg = q.tg > 0 ? q.tg : nice(Math.max(S[0].v, S[1].v) * 1.2), k = t.k == null ? 1 : c01(t.k), bars = q.as === "bar" || t.flat;
      S.forEach(function (s, i) {
        var p = k >= 1 ? 1 : soft(c01((k - i * 0.12) / 0.88)), fr = c01(tg > 0 ? Math.max(0, s.v) / tg : 0) * p, cx = g.x0 + g.bw * (i ? 0.75 : 0.25), z = Math.max(7, g.z * 0.95), o = i ? quiet(q) : 1;
        g.m = s.mb != null ? s.mb : null;
        if (bars) {
          var bw = g.bw * 0.4, bx = cx - bw / 2, bh = Math.max(6, g.bh * 0.12), by = g.y0 + g.bh * 0.5 - bh / 2;
          out.push({ i: "gt" + i, t: "rect", x: bx, y: by, w: bw, h: bh, r: bh / 2, c: "track" }); out.push({ i: "gf" + i, t: "rect", x: bx, y: by, w: Math.max(bh, bw * fr), h: bh, r: bh / 2, c: "brand", o: o });
          out.push({ i: "p" + i, t: "text", x: bx + bw, y: by - z * 0.9, v: Math.round(fr * 100) + "%", z: z, a: "r", c: "text", b: 1 });
          out.push({ i: "n" + i, t: "text", x: bx, y: by - z * 0.9, v: cut(s.n, bw * 0.6 / (z * 0.56)), z: z, a: "l", c: "text", b: 1 });
          out.push({ i: "v" + i, t: "text", x: bx, y: by + bh + z * 1.0, v: scaled(s.s, s.v, s.v * p), z: z, a: "l", c: "mute" });
          return;
        }
        var R = Math.max(10, Math.min(g.bw * 0.21, g.bh * 0.7)), cy = g.y0 + (g.bh - R - z * 2) / 2 + R, sw = R * 0.18 * g.tk, a = -0.25 + 0.5 * fr, nr = (a) * 2 * Math.PI;
        out.push({ i: "gt" + i, t: "path", d: arcAt(cx, cy, R, -0.25, 0.25), c: "track", sw: sw });
        if (fr > 0.002) out.push({ i: "gf" + i, t: "path", d: arcAt(cx, cy, R, -0.25, a), c: "brand", sw: sw, o: o });
        out.push({ i: "nd" + i, t: "path", d: "M" + r1(cx) + " " + r1(cy) + "L" + r1(cx + Math.sin(nr) * R * 0.82) + " " + r1(cy - Math.cos(nr) * R * 0.82), c: "text", sw: Math.max(1.2, R * 0.03), cap: 1 });
        out.push({ i: "nh" + i, t: "dot", x: cx, y: cy, r: Math.max(2, R * 0.06), c: "text" });
        var pz = Math.max(8, Math.min(R * 0.3, z * 1.6));
        out.push({ i: "p" + i, t: "text", x: cx, y: cy + pz * 0.95, v: Math.round(fr * 100) + "%", z: pz, a: "m", c: "text", b: 1 });
        out.push({ i: "n" + i, t: "text", x: cx - R - sw / 2, y: cy + pz * 0.95, v: cut(s.n, (R - pz * 1.4) / (z * 0.56)), z: z, a: "l", c: "text", b: 1 });
        out.push({ i: "v" + i, t: "text", x: cx + R + sw / 2, y: cy + pz * 0.95, v: scaled(s.s, s.v, s.v * p), z: z * 0.92, a: "r", c: "mute" });
      });
      g.m = null;
      out.push({ i: "rg", t: "text", x: g.x0 + g.bw, y: g.p + g.z * 0.55, v: "/ " + figure(S[0].s, S[0].v, tg), z: g.z, a: "r", c: "mute" });
    },
    // slopes that tilt: a line a member from one month to another, the ones going up and down told apart
    slope: function (q, F, t, g, out) {
      head(g, out, "");
      if (F.months.length < 2 || !F.rows.length) { why(g, out, "Slopes need two months of a grouping's figures."); return; }
      var ab = pairOf(q, F), a = ab[0], b = ab[1], rows = F.rows.slice(0, 8), N = rows.length, z = Math.max(7, Math.min(g.z * 0.9, g.bh / Math.max(3, N) * 0.42));
      var all = []; rows.forEach(function (r) { all.push(r.v[a] || 0, r.v[b] || 0); });
      var lo = Math.min.apply(null, all), hi = Math.max.apply(null, all.concat([lo + 1e-9])), top = g.y0 + z * 1.6, bot = g.y0 + g.bh - z * 0.6, wide = rows.reduce(function (m, r) { return Math.max(m, r.n.length); }, 3);
      var sw0 = rows.reduce(function (m, r) { return Math.max(m, String(r.s[a] || "").length, String(r.s[b] || "").length); }, 2) * z * 0.58 + 8, nw = Math.min(g.bw * 0.46, wide * z * 0.56 + sw0 + 6), x1 = g.x0 + nw, x2 = g.x0 + g.bw - sw0, rr = Math.max(2.5, g.u * 0.022);      // the names, then the figures' own width
      function Y(v) { return bot - (v - lo) / (hi - lo) * (bot - top); }
      var LY = spread(rows.map(function (r) { return Y(r.v[a] || 0); }), z * 1.15, top, bot), RY = spread(rows.map(function (r) { return Y(r.v[b] || 0); }), z * 1.15, top, bot);      // labels kept apart
      out.push({ i: "ha", t: "text", x: x1, y: g.y0 + z * 0.4, v: F.names[a] || "", z: z, a: "m", c: "mute", b: 1 }); out.push({ i: "hb", t: "text", x: x2, y: g.y0 + z * 0.4, v: F.names[b] || "", z: z, a: "m", c: "mute", b: 1 });
      rows.forEach(function (r, i) {
        var p = seqk(q, t.k, i, N, 0.6), va = r.v[a] || 0, vb = r.v[b] || 0, ya = Y(va), xe = lerp(x1, x2, p), ye = lerp(ya, Y(vb), p), c = upc(q, vb >= va);
        g.m = r.n;
        out.push({ i: "l" + i, t: "path", d: pts([[x1, ya], [xe, ye]]), c: c, sw: Math.max(1.2, g.u * 0.009) * g.tk, cap: 1 });
        out.push({ i: "a" + i, t: "dot", x: x1, y: ya, r: rr, c: "brand" }); out.push({ i: "e" + i, t: "dot", x: xe, y: ye, r: rr, c: c });
        out.push({ i: "n" + i, t: "text", x: g.x0, y: LY[i], v: cut(r.n, (nw - sw0 - 4) / (z * 0.56)), z: z, a: "l", c: "text" });
        out.push({ i: "xv" + i, t: "text", x: x1 - rr - 4, y: LY[i], v: r.s[a] || "", z: z, a: "r", c: "mute" });
        out.push({ i: "yv" + i, t: "text", x: x2 + rr + 4, y: RY[i], v: r.s[b] || "", z: z, a: "l", c: c === "brand" ? "text" : c, b: 1, o: c01((p - 0.8) * 5) });
      });
      g.m = null;
    },
    // dumbbells that stretch: two dots a member joined by a bar, pulled apart: two months, or two measures
    bell: function (q, F, t, g, out) {
      var ms = q.sd === "ms", M = ms && F.more ? F.more[0] : null, ab = pairOf(q, F), a = ab[0], b = ab[1];
      if (!F.rows.length || (ms ? !M : F.months.length < 2)) { head(g, out, ""); why(g, out, ms ? "Dumbbells of two measures need a second measure: choose it in Against." : "Dumbbells need two months of a grouping's figures."); return; }
      var la = ms ? F.m : F.names[a] || "", lb = ms ? M.m : F.names[b] || ""; head(g, out, la + "  →  " + lb);
      var rows = F.rows.slice(0, 8).map(function (r) { var R2 = ms ? moreRow(F, 0, r.n) : null; return ms ? { n: r.n, a: whole(r), sa: wsay(r), b: R2 ? whole(R2) : 0, sb: R2 ? wsay(R2) : "" } : { n: r.n, a: r.v[a] || 0, sa: r.s[a] || "", b: r.v[b] || 0, sb: r.s[b] || "" }; });
      var N = rows.length, rh = g.bh / N, z = Math.max(7, Math.min(g.z * 0.9, rh * 0.42)), wide = rows.reduce(function (m, r) { return Math.max(m, r.n.length); }, 3), nw = Math.min(g.bw * 0.28, wide * z * 0.56 + 8);
      var lo = Math.min(0, Math.min.apply(null, rows.map(function (r) { return Math.min(r.a, r.b); }))), hi = Math.max.apply(null, rows.map(function (r) { return Math.max(r.a, r.b); }).concat([lo + 1e-9])), xa0 = g.x0 + nw + z * 2.5, xa1 = g.x0 + g.bw - z * 3, rr = Math.max(3, Math.min(rh * 0.2, g.u * 0.03));
      function X(v) { return xa0 + (v - lo) / (hi - lo) * (xa1 - xa0); }
      rows.forEach(function (r, i) {
        var p = seqk(q, t.k, i, N, 0.5), y = g.y0 + (i + 0.5) * rh, xa = X(r.a), xb = lerp(xa, X(r.b), p), th = Math.max(1.5, rr * 0.7 * g.tk);
        g.m = r.n;
        out.push({ i: "n" + i, t: "text", x: g.x0 + nw - 6, y: y, v: cut(r.n, nw / (z * 0.56)), z: z, a: "r", c: "text" });
        out.push({ i: "br" + i, t: "rect", x: Math.min(xa, xb), y: y - th / 2, w: Math.abs(xb - xa), h: th, c: "track" });
        out.push({ i: "a" + i, t: "dot", x: xa, y: y, r: rr, c: "mute" }); out.push({ i: "b" + i, t: "dot", x: xb, y: y, r: rr * 1.1, c: "brand" });
        var left = r.b < r.a;
        out.push({ i: "xv" + i, t: "text", x: left ? xa + rr + 4 : xa - rr - 4, y: y, v: r.sa, z: z * 0.9, a: left ? "l" : "r", c: "mute" });
        out.push({ i: "yv" + i, t: "text", x: left ? xb - rr - 4 : xb + rr + 4, y: y, v: r.sb, z: z * 0.9, a: left ? "r" : "l", c: "text", b: 1, o: c01((p - 0.7) * 3.3) });
      });
      g.m = null;
    },
    // a tug of war: a rope between two sides, the knot sliding towards the stronger as their figures count
    tug: function (q, F, t, g, out) {
      head(g, out, "");
      var S = sides(q, F); if (S.length < 2) { why(g, out, q.sd === "ms" ? "A tug of war of two measures needs a second measure: choose it in Against." : "A tug of war needs two members."); return; }
      var k = t.k == null ? 1 : c01(t.k), p = soft(k), R = Math.max(6, Math.min(g.bh * 0.16, g.bw * 0.07)), y = g.y0 + g.bh * 0.42, xl = g.x0 + R, xr = g.x0 + g.bw - R, mid = (xl + xr) / 2, sum = Math.max(1e-9, Math.abs(S[0].v) + Math.abs(S[1].v));
      var pull = (S[0].v - S[1].v) / sum, x = mid - pull * (xr - xl) * 0.36 * p + Math.sin(k * 30) * g.u * 0.015 * (1 - p), z = Math.max(7, g.z);
      out.push({ i: "cl", t: "path", d: "M" + r1(mid) + " " + r1(y - R * 1.6) + "L" + r1(mid) + " " + r1(y + R * 1.6), c: "mute", sw: 1, dash: 1 });
      out.push({ i: "rp", t: "rect", x: xl, y: y - Math.max(1, R * 0.12 * g.tk), w: xr - xl, h: Math.max(2, R * 0.24 * g.tk), c: "text", o: 0.7 });
      out.push({ i: "kn", t: "rect", x: x - R * 0.35, y: y - R * 0.6, w: R * 0.7, h: R * 1.2, r: R * 0.15, c: "text" });
      S.forEach(function (s, i) {
        var cx = i ? xr : xl; g.m = s.mb != null ? s.mb : null;
        out.push({ i: "s" + i, t: "dot", x: cx, y: y, r: R, c: "brand", o: i ? quiet(q) : 1 });
        out.push({ i: "n" + i, t: "text", x: i ? g.x0 + g.bw : g.x0, y: y + R + z * 1.1, v: cut(s.n, g.bw * 0.4 / (z * 0.56)), z: z, a: i ? "r" : "l", c: "text" });
        out.push({ i: "v" + i, t: "text", x: i ? g.x0 + g.bw : g.x0, y: y + R + z * 2.4, v: scaled(s.s, s.v, s.v * p), z: z * 1.1, a: i ? "r" : "l", c: "text", b: 1 });
      });
      g.m = null;
    },
    // ranks that cross: a line a member through the months by its place, crossing as places change, its name at its end
    cross: function (q, F, t, g, out) {
      head(g, out, "");
      var n = F.months.length; if (n < 2 || !F.rows.length) { why(g, out, "Ranks that cross need a grouping's figures over two months or more."); return; }
      var rows = F.rows.slice(0, 8), N = rows.length, Fr = { rows: rows }, rk = F.months.map(function (_, j) { return ranks(Fr, j); }), k = t.k == null ? 1 : c01(t.k), pos = k * (n - 1);
      var wide = rows.reduce(function (m, r) { return Math.max(m, r.n.length); }, 3), z = Math.max(7, Math.min(g.z * 0.9, g.bh / N * 0.4)), nw = Math.min(g.bw * 0.3, wide * z * 0.56 + z * 4), xs = g.x0 + z * 1.4, xe = g.x0 + g.bw - nw, rh = g.bh / N;
      function X(j) { return xs + j / (n - 1) * (xe - xs); } function Y(r) { return g.y0 + (r + 0.5) * rh; }
      out.push({ i: "mon", t: "text", x: g.W - g.p, y: g.p + g.z * 0.55, v: F.names[Math.round(pos)] || "", z: g.z, a: "r", c: "text", b: 1 });
      for (var r0 = 0; r0 < N; r0++) out.push({ i: "rk" + r0, t: "text", x: g.x0, y: Y(r0), v: String(r0 + 1), z: z * 0.9, a: "l", c: "mute" });
      rows.forEach(function (r, i) {
        var P2 = [], j0 = Math.floor(pos), f = pos - j0; for (var j = 0; j <= j0 && j < n; j++) P2.push([X(j), Y(rk[j][i])]);
        if (j0 < n - 1 && f > 0) P2.push([lerp(X(j0), X(j0 + 1), f), lerp(Y(rk[j0][i]), Y(rk[j0 + 1][i]), soft(f))]);
        var e = P2[P2.length - 1], c = hue(q, i); g.m = r.n;
        if (P2.length > 1) out.push({ i: "l" + i, t: "path", d: pts(P2), c: c, sw: Math.max(1.4, g.u * 0.012) * g.tk, cap: 1 });
        out.push({ i: "d" + i, t: "dot", x: e[0], y: e[1], r: Math.max(2.5, g.u * 0.022), c: c });
        out.push({ i: "n" + i, t: "text", x: e[0] + z * 0.8, y: e[1], v: cut(r.n, nw / (z * 0.56) - 4), z: z, a: "l", c: "text", b: rk[Math.round(pos)][i] === 0 ? 1 : 0 });
      });
      g.m = null;
    },
    // a balance that tips: two weights on a beam, leaning to the heavier side, a small swing settling
    scale: function (q, F, t, g, out) {
      head(g, out, "");
      var S = sides(q, F); if (S.length < 2) { why(g, out, q.sd === "ms" ? "A balance of two measures needs a second measure: choose it in Against." : "A balance needs two members."); return; }
      var k = t.k == null ? 1 : c01(t.k), p = soft(k), sum = Math.max(1e-9, Math.abs(S[0].v) + Math.abs(S[1].v)), deg = Math.max(-14, Math.min(14, (S[1].v - S[0].v) / sum * 40)) * p + Math.sin(k * 25) * 2 * (1 - p), a = deg * Math.PI / 180;
      var cx = g.x0 + g.bw / 2, py = g.y0 + g.bh * 0.3, L = g.bw * 0.62, ex = Math.cos(a) * L / 2, ey = Math.sin(a) * L / 2, mx = Math.max(Math.abs(S[0].v), Math.abs(S[1].v), 1e-9), z = Math.max(7, g.z);
      out.push({ i: "st", t: "rect", x: cx - Math.max(1.5, g.u * 0.012), y: py, w: Math.max(3, g.u * 0.024), h: g.y0 + g.bh - z * 2.8 - py, c: "mute" });
      out.push({ i: "ft", t: "rect", x: cx - g.bw * 0.08, y: g.y0 + g.bh - z * 2.8, w: g.bw * 0.16, h: Math.max(2, g.u * 0.02), r: g.u * 0.01, c: "mute" });
      out.push({ i: "bm", t: "path", d: "M" + r1(cx - ex) + " " + r1(py - ey) + "L" + r1(cx + ex) + " " + r1(py + ey), c: "text", sw: Math.max(2, g.u * 0.02) * g.tk, cap: 1 });
      out.push({ i: "pv", t: "dot", x: cx, y: py, r: Math.max(2.5, g.u * 0.025), c: "text" });
      S.forEach(function (s, i) {
        var hx = i ? cx + ex : cx - ex, hy = i ? py + ey : py - ey, ws = Math.max(g.u * 0.08, Math.sqrt(Math.abs(s.v) / mx) * g.u * 0.3), hang = g.u * 0.08;
        g.m = s.mb != null ? s.mb : null;
        out.push({ i: "hg" + i, t: "path", d: "M" + r1(hx) + " " + r1(hy) + "L" + r1(hx) + " " + r1(hy + hang), c: "mute", sw: 1 });
        out.push({ i: "w" + i, t: "rect", x: hx - ws / 2, y: hy + hang, w: ws, h: ws * 0.8, r: ws * 0.08, c: "brand", o: i ? quiet(q) : 1 });
        out.push({ i: "n" + i, t: "text", x: i ? g.x0 + g.bw : g.x0, y: g.y0 + g.bh - z * 1.4, v: cut(s.n, g.bw * 0.4 / (z * 0.56)), z: z, a: i ? "r" : "l", c: "text" });
        out.push({ i: "v" + i, t: "text", x: i ? g.x0 + g.bw : g.x0, y: g.y0 + g.bh - z * 0.2, v: scaled(s.s, s.v, s.v * p), z: z, a: i ? "r" : "l", c: "text", b: 1 });
      });
      g.m = null;
    },
    // a pyramid of two sides: bars growing left and right from a spine, band by band
    pyr: function (q, F, t, g, out) {
      var P = pyrOf(q, F); head(g, out, P ? P.la + "  ·  " + P.lb : "");
      if (!P) { why(g, out, "A pyramid needs a grouping's figures in two sides: a second grouping, two months or two measures."); return; }
      var N = P.bands.length, rh = g.bh / N, bar = rh * Math.min(0.9, 0.7 * g.gf), z = Math.max(7, Math.min(g.z * 0.9, bar * 0.62)), wide = P.bands.reduce(function (m, b) { return Math.max(m, b.n.length); }, 3);
      var sp = Math.min(g.bw * 0.24, wide * z * 0.56 + 10), cx = g.x0 + g.bw / 2, room = g.bw / 2 - sp / 2 - z * 3.6, mx = Math.max.apply(null, P.bands.map(function (b) { return Math.max(b.a, b.b); }).concat([1e-9]));
      P.bands.forEach(function (b, i) {
        var p = seqk(q, t.k, i, N, 0.5), y = g.y0 + i * rh + (rh - bar) / 2, wa = Math.max(1, room * Math.max(0, b.a) / mx * p), wb = Math.max(1, room * Math.max(0, b.b) / mx * p);
        out.push({ i: "n" + i, t: "text", x: cx, y: y + bar / 2, v: cut(b.n, sp / (z * 0.56)), z: z, a: "m", c: "text" });
        out.push({ i: "L" + i, t: "rect", x: cx - sp / 2 - wa, y: y, w: wa, h: bar, r: Math.min(bar / 2, g.u * 0.02), c: "brand" });
        out.push({ i: "R" + i, t: "rect", x: cx + sp / 2, y: y, w: wb, h: bar, r: Math.min(bar / 2, g.u * 0.02), c: "brand", o: 0.55 });
        out.push({ i: "xv" + i, t: "text", x: cx - sp / 2 - wa - 4, y: y + bar / 2, v: b.sa, z: z * 0.9, a: "r", c: "mute", o: c01((p - 0.6) * 2.5) });
        out.push({ i: "yv" + i, t: "text", x: cx + sp / 2 + wb + 4, y: y + bar / 2, v: b.sb, z: z * 0.9, a: "l", c: "mute", o: c01((p - 0.6) * 2.5) });
      });
    },
    // a bubble race: bubbles a member drifting and swelling through the months: across, up and size; with fewer than three measures
    // it falls back (up: the measure's change; size: the measure again) and says so in a line
    bubble: function (q, F, t, g, out) {
      head(g, out, "");
      if (!F.rows.length) { why(g, out, "A bubble race needs a grouping's figures."); return; }
      var B = bubbles(q, F), p = place(F, t.k), e = soft(p.f), z = Math.max(7, g.z * 0.85), foot = z * 2.6, L = g.x0 + z * 0.6, Rt = g.x0 + g.bw, top = g.y0 + z * 0.2, bot = g.y0 + g.bh - foot;
      var xs = [], ys = [], ss = []; B.rows.forEach(function (r) { xs = xs.concat(r.x); ys = ys.concat(r.y); ss = ss.concat(r.s.map(Math.abs)); });
      var x0 = Math.min(0, Math.min.apply(null, xs)), x1 = Math.max.apply(null, xs.concat([x0 + 1e-9])), y0 = Math.min(0, Math.min.apply(null, ys)), y1 = Math.max.apply(null, ys.concat([y0 + 1e-9])), sm = Math.max.apply(null, ss.concat([1e-9]));
      var rmax = Math.max(4, Math.min(g.bw, g.bh) * 0.11), rmin = rmax * 0.25, pad = rmax;
      function X(v) { return L + pad + (v - x0) / (x1 - x0) * (Rt - L - 2 * pad); } function Y(v) { return bot - pad - (v - y0) / (y1 - y0) * (bot - top - 2 * pad); }
      out.push({ i: "mon", t: "text", x: Rt - g.u * 0.02, y: bot - g.u * 0.12, v: F.names[p.near] || "", z: g.u * 0.2, a: "r", c: "text", o: 0.12, b: 1 });
      out.push({ i: "xa", t: "rect", x: L, y: bot, w: Rt - L, h: 1, c: "track" }); out.push({ i: "ya", t: "rect", x: L, y: top, w: 1, h: bot - top, c: "track" });
      if (y0 < 0) out.push({ i: "y0", t: "rect", x: L, y: Y(0), w: Rt - L, h: 0.6, c: "track", o: 0.7 });
      var SV = B.rows.map(function (r) { return Math.abs(val(r.s, p, e)); }), big = SV.map(function (v, i) { return i; }).sort(function (a2, b2) { return SV[b2] - SV[a2] || a2 - b2; }).slice(0, 5);      // the five largest are named, so a crowd stays readable
      B.rows.forEach(function (r, i) {
        var xv = val(r.x, p, e), yv = val(r.y, p, e), sv = SV[i], rr = rmin + Math.sqrt(sv / sm) * (rmax - rmin); g.m = r.n;
        out.push({ i: "b" + i, t: "dot", x: X(xv), y: Y(yv), r: rr, c: hue(q, i), o: 0.78 });
        if (big.indexOf(i) >= 0) out.push({ i: "n" + i, t: "text", x: X(xv), y: Y(yv) - rr - z * 0.6, v: cut(r.n, 14), z: z * 0.9, a: "m", c: "text" });
      });
      g.m = null;
      out.push({ i: "use", t: "text", x: L, y: bot + z * 1.1, v: B.use, z: z * 0.9, a: "l", c: "mute" });
      if (B.more) out.push({ i: "more", t: "text", x: L, y: bot + z * 2.2, v: B.more, z: z * 0.85, a: "l", c: "mute", tr: 1, o: 0.85 });
    },
    // a race in rings: racing bars curled round a circle, each ring running to its figure, rings changing places as ranks change
    orbit: function (q, F, t, g, out) {
      if (!F.rows.length) { head(g, out, ""); why(g, out, "A race in rings needs a grouping's figures."); return; }
      var p = place(F, t.k), e = soft(p.f), rows = F.rows.slice(0, 6), N = rows.length, Fr = { rows: rows }, many = p.n >= 2;
      head(g, out, many ? F.names[p.near] || "" : "");
      var ra = ranks(Fr, p.i), rb = ranks(Fr, Math.min(p.i + 1, Math.max(0, p.n - 1))), vs = rows.map(function (r) { return many ? val(r.v, p, e) : whole(r) * soft(t.k == null ? 1 : t.k); });
      var mx = many ? Math.max.apply(null, rows.map(function (r) { return Math.max.apply(null, r.v.concat([0])); }).concat([1e-9])) : Math.max.apply(null, rows.map(whole).concat([1e-9]));
      var R = Math.max(10, Math.min(g.bh * 0.5, g.bw * 0.3)), cx = g.x0 + g.bw * 0.58, cy = g.y0 + g.bh / 2, gap = R / (N + 1.2) * g.gx, sw = Math.max(2, gap * 0.62 * g.tk), z = Math.max(7, Math.min(g.z * 0.9, gap * 0.75));
      rows.forEach(function (r, i) {
        var rk = many ? lerp(ra[i], rb[i], e) : i, rad = R - rk * gap, fr = 0.75 * c01(vs[i] / mx); g.m = r.n;
        out.push({ i: "rt" + i, t: "path", d: circ(cx, cy, rad, 0.75), c: "track", sw: sw });
        if (fr > 0.002) out.push({ i: "rf" + i, t: "path", d: circ(cx, cy, rad, fr), c: hue(q, i), sw: sw, cap: 1 });
        out.push({ i: "n" + i, t: "text", x: cx - z * 0.6, y: cy - rad, v: cut(r.n, (cx - g.x0) / (z * 0.56) - 8), z: z, a: "r", c: "text", b: rk < 0.5 ? 1 : 0 });
        out.push({ i: "v" + i, t: "text", x: cx - z * 0.6 - (Math.min(r.n.length, Math.max(1, Math.floor((cx - g.x0) / (z * 0.56) - 8))) + 1) * z * 0.58, y: cy - rad, v: many ? say(r.s, r.v, p, vs[i]) : scaled(wsay(r), whole(r), vs[i]), z: z * 0.9, a: "r", c: "mute" });
      });
      g.m = null;
    },
    // a podium for the top three: third, second, then first rise onto their steps, their names and figures over them
    podium: function (q, F, t, g, out) {
      head(g, out, "");
      if (!F.rows.length) { why(g, out, "A podium needs a grouping's figures."); return; }
      var top = F.rows.map(function (r, i) { return { r: r, i: i, w: whole(r) }; }).sort(function (a, b) { return b.w - a.w || a.i - b.i; }).slice(0, 3), N = top.length;
      var at = N === 3 ? [1, 0, 2] : N === 2 ? [0, 1] : [0], H = [1, 0.7, 0.5], DL = [0.5, 0.25, 0], cols = N === 3 ? 3 : N, cw = g.bw / cols, sw = cw * Math.min(0.92, 0.78 * g.gf), z = Math.max(7, g.z), base = g.y0 + g.bh, mh = g.bh - z * 3.6;
      out.push({ i: "ax", t: "rect", x: g.x0, y: base - 0.5, w: g.bw, h: 1, c: "track" });
      top.forEach(function (x, place) {
        var col = N === 3 ? at.indexOf(place) : place, p = q.sq === "tog" ? (t.k == null ? 1 : soft(c01(t.k))) : (t.k == null || t.k >= 1 ? 1 : soft(c01((c01(t.k) - (N === 3 ? DL[place] : 0.4 * place / Math.max(1, N - 1))) / 0.5))), h = Math.max(1, mh * H[place] * p), sx = g.x0 + col * cw + (cw - sw) / 2, o = c01((p - 0.6) * 2.5);
        g.m = x.r.n;
        out.push({ i: "b" + place, t: "rect", x: sx, y: base - h, w: sw, h: h, r: Math.min(sw * 0.06, g.u * 0.02), c: "brand", o: place === 0 ? 1 : place === 1 ? 0.78 : 0.6 });
        out.push({ i: "rk" + place, t: "text", x: sx + sw / 2, y: base - h + Math.min(h * 0.5, z * 1.3), v: String(place + 1), z: z * 1.2, a: "m", c: "white", b: 1, o: c01(p * 3) });
        out.push({ i: "n" + place, t: "text", x: sx + sw / 2, y: base - h - z * 0.9, v: cut(x.r.n, cw / (z * 0.56)), z: z, a: "m", c: "text", o: o });
        out.push({ i: "v" + place, t: "text", x: sx + sw / 2, y: base - h - z * 2.1, v: wsay(x.r), z: z, a: "m", c: "text", b: 1, o: o });
      });
      g.m = null;
    },
    // a departures board: figures flipping into place letter by letter, as the board at a station; a short list, or the whole alone
    board: function (q, F, t, g, out) {
      head(g, out, "");
      var items = F.rows.length ? F.rows.slice(0, 5).map(function (r) { return { n: r.n, s: wsay(r) }; }) : F.all.v || F.all.s ? [{ n: "", s: F.all.s }] : [];
      if (!items.length) { why(g, out, "A departures board needs a figure."); return; }
      var one = items.length === 1, N = items.length, k = t.k == null ? 1 : c01(t.k), plain = q.as === "plain";
      var len = Math.max.apply(null, items.map(function (x) { return x.s.length; }).concat([1])), rh = g.bh / N, cz = one ? Math.min(g.bh * 0.42, g.bw / (len + 1) / 0.78) : Math.min(rh * 0.62, g.bw * 0.6 / (len + 1) / 0.78), cw = cz * 0.78, chh = cz * 1.3;
      items.forEach(function (it, i) {
        var y = one ? g.y0 + g.bh * 0.42 : g.y0 + (i + 0.5) * rh, x1 = one ? g.x0 + (g.bw - it.s.length * cw) / 2 : g.x0 + g.bw - it.s.length * cw, z = Math.max(7, Math.min(g.z, cz * 0.6)), d0 = q.sq === "tog" ? 0 : i * 0.08;
        if (!one) { g.m = it.n; out.push({ i: "n" + i, t: "text", x: g.x0, y: y, v: cut(it.n, (x1 - g.x0) / (z * 0.56) - 1), z: z, a: "l", c: "text" }); }
        String(it.s).split("").forEach(function (ch, c) {
          var done = k >= 1 || t.flat || k >= 0.12 + d0 + 0.6 * (c + 1) / Math.max(1, it.s.length), sh = done || !/\d/.test(ch) ? ch : String(Math.floor(rnd(i * 31 + c * 7 + Math.floor(k * 40)) * 10)), cx = x1 + c * cw;
          if (!plain) { out.push({ i: "bc" + i + "_" + c, t: "rect", x: cx + cw * 0.05, y: y - chh / 2, w: cw * 0.9, h: chh, r: cw * 0.08, c: "text" }); out.push({ i: "bl" + i + "_" + c, t: "rect", x: cx + cw * 0.05, y: y - 0.3, w: cw * 0.9, h: 0.6, c: "ground", o: 0.5 }); }
          out.push({ i: "bt" + i + "_" + c, t: "text", x: cx + cw / 2, y: y, v: sh, z: cz, a: "m", c: plain ? "text" : "ground", b: 1 });
        });
        if (one) out.push({ i: "cap", t: "text", x: g.W / 2, y: y + chh / 2 + g.z * 1.2, v: cut(g.title, g.bw / (g.z * 0.56)), z: g.z, a: "m", c: "mute" });
      });
      g.m = null;
    },
    // runners on a track: a lane a member, each runner running to its figure at a pace of its own, the finish line the target
    runners: function (q, F, t, g, out) {
      head(g, out, "");
      if (!F.rows.length) { why(g, out, "Runners need a grouping's figures."); return; }
      var rows = F.rows.slice(0, 6).map(function (r) { return { n: r.n, v: whole(r), s: wsay(r) }; }), N = rows.length, mx = Math.max.apply(null, rows.map(function (r) { return r.v; }).concat([1e-9])), tg = q.tg > 0 ? q.tg : nice(mx * 1.1);
      var rh = g.bh / (N + 0.6), z = Math.max(7, Math.min(g.z * 0.9, rh * 0.42)), wide = rows.reduce(function (m, r) { return Math.max(m, r.n.length); }, 3), nw = Math.min(g.bw * 0.26, wide * z * 0.56 + 8), xs = g.x0 + nw, end = Math.max(tg, mx) * 1.04, xe = g.x0 + g.bw - z * 4.6, bars = q.as === "bars";
      function X(v) { return xs + Math.max(0, v) / end * (xe - xs); }
      var fx = X(tg); out.push({ i: "fl", t: "path", d: "M" + r1(fx) + " " + r1(g.y0) + "L" + r1(fx) + " " + r1(g.y0 + N * rh), c: "text", sw: 1, dash: 1 });
      out.push({ i: "rg", t: "text", x: fx, y: g.y0 + N * rh + z * 0.8, v: figure(rows[0].s, rows[0].v, tg), z: z * 0.9, a: "m", c: "mute" });
      rows.forEach(function (r, i) {
        var k = t.k == null ? 1 : c01(t.k), p = k >= 1 ? 1 : Math.pow(soft(k), 0.7 + rnd(i) * 0.8), y = g.y0 + (i + 0.5) * rh, x = X(r.v * p), th = Math.max(1.5, rh * (bars ? 0.42 : 0.07) * g.tk * (g.gx > 1 ? 0.8 : g.gx < 1 ? 1.2 : 1)), rr = Math.max(3, rh * 0.16);
        g.m = r.n;
        out.push({ i: "ln" + i, t: "rect", x: xs, y: y + rh * 0.45 - 0.3, w: xe - xs, h: 0.6, c: "track" });
        out.push({ i: "tr" + i, t: "rect", x: xs, y: y - th / 2, w: Math.max(0.5, x - xs), h: th, r: th / 2, c: "brand", o: bars ? 1 : 0.4 });
        if (!bars) out.push({ i: "r" + i, t: "dot", x: x, y: y, r: rr, c: "brand" });
        out.push({ i: "n" + i, t: "text", x: xs - 6, y: y, v: cut(r.n, nw / (z * 0.56)), z: z, a: "r", c: "text" });
        out.push({ i: "v" + i, t: "text", x: x + rr + 5, y: y, v: scaled(r.s, r.v, r.v * p), z: z * 0.9, a: "l", c: "text", b: p >= 1 && r.v >= tg ? 1 : 0 });
      });
      g.m = null;
    },
    // a ticker of movers: the biggest risers and fallers sliding past in a band, rolling while it plays; in a file one still line
    ticker: function (q, F, t, g, out) {
      if (F.months.length < 2 || !F.rows.length) { head(g, out, ""); why(g, out, "A ticker needs a grouping's figures over two months."); return; }
      var ab = pairOf(q, F), list = movers(q, F).slice(0, 8), z = Math.max(8, Math.min(g.z * 1.15, g.bh * 0.16)), bh = Math.max(z * 2.2, g.bh * 0.4), by = g.y0 + (g.bh - bh) / 2, y = by + bh / 2;
      head(g, out, (F.names[ab[0]] || "") + " → " + (F.names[ab[1]] || ""));
      if (!list.length) { why(g, out, "Nothing moved between these two months."); return; }
      if (t.flat) {
        out.push({ i: "band", t: "rect", x: g.x0, y: by, w: g.bw, h: bh, r: g.u * 0.02, c: "track" });
        out.push({ i: "line", t: "text", x: g.x0 + z * 0.6, y: y, v: list.map(function (m) { return m.n + " " + (m.d >= 0 ? "▲ " : "▼ ") + m.s.replace(/^[+−]/, ""); }).join("    "), z: z, a: "l", c: "text" });
        return;
      }
      out.push({ i: "K", t: "clip", x: g.x0, y: by, w: g.bw, h: bh });
      out.push({ i: "band", t: "rect", x: g.x0, y: by, w: g.bw, h: bh, r: g.u * 0.02, c: "text" });
      var ws = list.map(function (m) { return (m.n.length + m.s.length + 3) * z * 0.58 + z * 2.4; }), cyc = Math.max(g.bw, ws.reduce(function (a, b) { return a + b; }, 0)), s = q.mo && q.mo.by && q.mo.by.s > 0 ? q.mo.by.s : 12, off = t.ms == null ? 0 : frac(t.ms / (s * 1000)) * cyc;
      for (var rep = 0, x = g.x0 + z * 0.6 - off; rep < 3 && x < g.x0 + g.bw; rep++) list.forEach(function (m, i) {
        var w = ws[i], id = rep + "_" + i; if (x + w > g.x0 && x < g.x0 + g.bw) { g.m = m.n;
          out.push({ i: "n" + id.replace("_", ""), g: "K", t: "text", x: x, y: y, v: m.n, z: z, a: "l", c: "ground" });
          out.push({ i: "v" + id.replace("_", ""), g: "K", t: "text", x: x + (m.n.length + 1) * z * 0.58, y: y, v: (m.d >= 0 ? "▲ " : "▼ ") + m.s.replace(/^[+−]/, ""), z: z, a: "l", c: m.d >= 0 ? "ok" : "bad", b: 1 }); }
        x += w; });
      g.m = null;
    },
    // lines that race: a line a member drawn through the months, its name and figure riding at its head
    lrace: function (q, F, t, g, out) {
      var n = F.months.length; if (n < 2 || !F.rows.length) { head(g, out, ""); why(g, out, "Lines that race need a grouping's figures over two months or more."); return; }
      var p = place(F, t.k), rows = F.rows.slice(0, 6), z = Math.max(7, Math.min(g.z * 0.9, g.bh / 9)), all = []; rows.forEach(function (r) { all = all.concat(r.v); });
      head(g, out, F.names[p.near] || "");
      var lo = Math.min(0, Math.min.apply(null, all)), hi = Math.max.apply(null, all.concat([lo + 1e-9])), wide = rows.reduce(function (m, r) { return Math.max(m, r.n.length); }, 3), xs = g.x0 + z * 0.4, xe = g.x0 + g.bw - Math.min(g.bw * 0.32, (wide + 7) * z * 0.56), top = g.y0 + z * 0.6, bot = g.y0 + g.bh - z * 0.4;
      function X(j) { return xs + j / (n - 1) * (xe - xs); } function Y(v) { return bot - (v - lo) / (hi - lo) * (bot - top); }
      out.push({ i: "ax", t: "rect", x: xs, y: bot, w: xe - xs, h: 1, c: "track" });
      var HY = spread(rows.map(function (r) { return Y(val(r.v, p, soft(p.f))); }), z * 1.2, top - z * 0.4, bot);      // the heads' names kept apart
      rows.forEach(function (r, i) {
        var P2 = []; for (var j = 0; j <= p.i && j < n; j++) P2.push([X(j), Y(r.v[j] || 0)]);
        var vn = val(r.v, p, soft(p.f)), hx = lerp(X(p.i), X(Math.min(n - 1, p.i + 1)), p.f), e = [hx, Y(vn)], c = hue(q, i); if (p.f > 0) P2.push(e); else e = P2[P2.length - 1];
        g.m = r.n;
        if (P2.length > 1) out.push({ i: "l" + i, t: "path", d: pts(P2), c: c, sw: Math.max(1.4, g.u * 0.012) * g.tk, cap: 1 });
        out.push({ i: "d" + i, t: "dot", x: e[0], y: e[1], r: Math.max(2.5, g.u * 0.022), c: c });
        out.push({ i: "n" + i, t: "text", x: e[0] + z * 0.7, y: HY[i], v: cut(r.n, 14), z: z, a: "l", c: "text", b: 1 });
        out.push({ i: "v" + i, t: "text", x: e[0] + z * 0.7 + (Math.min(14, r.n.length) + 1) * z * 0.6, y: HY[i], v: say(r.s, r.v, p, vn), z: z * 0.9, a: "l", c: "mute" });
      });
      g.m = null;
    },
    // a table that reorders: rows sliding up and down to their new places as the months play, their figures counting
    reorder: function (q, F, t, g, out) {
      if (!F.rows.length) { head(g, out, ""); why(g, out, "A table that reorders needs a grouping's figures."); return; }
      var p = place(F, t.k), e = soft(p.f), rows = F.rows.slice(0, 8), N = rows.length, Fr = { rows: rows }, ra = ranks(Fr, p.i), rb = ranks(Fr, Math.min(p.i + 1, Math.max(0, p.n - 1))), bars = q.as === "bars";
      head(g, out, p.n >= 2 ? F.names[p.near] || "" : "");
      var rh = g.bh / N, gap = Math.max(1, rh * 0.14 * g.gx), h = rh - gap, z = Math.max(7, Math.min(g.z * 0.95, h * 0.5)), mx = Math.max.apply(null, rows.map(function (r) { return Math.max.apply(null, r.v.concat([0])); }).concat([1e-9]));
      rows.forEach(function (r, i) {
        var rk = p.n < 2 ? ra[i] : lerp(ra[i], rb[i], e), y = g.y0 + rk * rh + gap / 2, v = val(r.v, p, e), lead = c01(1 - rk); g.m = r.n;
        out.push({ i: "row" + i, t: "rect", x: g.x0, y: y, w: g.bw, h: h, r: Math.min(h * 0.25, g.u * 0.03), c: "ground", s: "track", sw: 1 });
        if (bars) out.push({ i: "bb" + i, t: "rect", x: g.x0 + 1, y: y + 1, w: Math.max(0.5, (g.bw - 2) * Math.max(0, v) / mx), h: h - 2, r: Math.min(h * 0.25, g.u * 0.03), c: "brand", o: 0.16 });
        out.push({ i: "rk" + i, t: "text", x: g.x0 + z * 0.9, y: y + h / 2, v: String(Math.round(rk) + 1), z: z * 0.85, a: "m", c: "mute" });
        out.push({ i: "d" + i, t: "dot", x: g.x0 + z * 2.1, y: y + h / 2, r: Math.max(2, z * 0.28), c: "brand" });
        out.push({ i: "n" + i, t: "text", x: g.x0 + z * 2.8, y: y + h / 2, v: cut(r.n, g.bw * 0.6 / (z * 0.56)), z: z, a: "l", c: "text", b: lead > 0.5 ? 1 : 0 });
        out.push({ i: "v" + i, t: "text", x: g.x0 + g.bw - z * 0.6, y: y + h / 2, v: say(r.s, r.v, p, v), z: z, a: "r", c: "text", b: lead > 0.5 ? 1 : 0 });
      });
      g.m = null;
    }
  };
  function pyrOf(q, F) {
    if (!F.rows.length && !(F.to && F.to.from.length)) return null;
    if (q.sd === "ms") { var M = F.more && F.more[0]; if (!M || !F.rows.length) return null; return { la: F.m, lb: M.m, bands: F.rows.slice(0, 8).map(function (r) { var R2 = moreRow(F, 0, r.n); return { n: r.n, a: whole(r), sa: wsay(r), b: R2 ? whole(R2) : 0, sb: R2 ? wsay(R2) : "" }; }) }; }
    if (F.to && F.to.names.length >= 2) { var V2 = F.to.raw || F.to.v; return { la: F.to.names[0], lb: F.to.names[1], bands: F.to.from.map(function (n, i) { var a = V2[i][0] || 0, b = V2[i][1] || 0; return { n: n, a: a, b: b, sa: crossSay(F, 0, a), sb: crossSay(F, 1, b) }; }) }; }      // a side below zero has no bar, its figure stands there
    if (F.months.length >= 2 && F.rows.length) { var ab = pairOf(q, F); return { la: F.names[ab[0]] || "", lb: F.names[ab[1]] || "", bands: F.rows.slice(0, 8).map(function (r) { return { n: r.n, a: r.v[ab[0]] || 0, b: r.v[ab[1]] || 0, sa: r.s[ab[0]] || "", sb: r.s[ab[1]] || "" }; }) }; }
    return null;
  }
  Object.keys(W12).forEach(function (k) { DRAW[k] = W12[k]; });
  // the same moment as plain figures, for the sixteen (what a check reads and a reader of the screen is told)
  var READ = {
    bridge: function (q, F, t, out) { if (F.months.length < 2) { out.too = 1; return; } var B = bridgeOf(q, F), N = B.list.length; out.from = F.names[B.a] || ""; out.to = F.names[B.b] || ""; out.start = r3(B.list[0].v); out.end = r3(B.list[N - 1].v); out.steps = B.list.slice(1, N - 1).map(function (x) { return [x.n, r3(x.d)]; }); out.shown = B.list.filter(function (_, i) { return seqk(q, t.k, i, N, 0.3) >= 0.999; }).length; out.month = ""; },
    duel: function (q, F, t, out) { var S = sides(q, F); if (S.length < 2) { out.too = 1; return; } var tg = q.tg > 0 ? q.tg : nice(Math.max(S[0].v, S[1].v) * 1.2), k = t.k == null ? 1 : c01(t.k); out.sides = S.map(function (s) { return s.n; }); out.target = tg; out.fill = S.map(function (s, i) { return r3(c01(Math.max(0, s.v) / tg) * (k >= 1 ? 1 : soft(c01((k - i * 0.12) / 0.88)))); }); out.month = ""; },
    slope: function (q, F, t, out) { if (F.months.length < 2) { out.too = 1; return; } var ab = pairOf(q, F), rs = F.rows.slice(0, 8); out.from = F.names[ab[0]] || ""; out.to = F.names[ab[1]] || ""; out.up = rs.filter(function (r) { return (r.v[ab[1]] || 0) >= (r.v[ab[0]] || 0); }).map(function (r) { return r.n; }); out.drawn = rs.map(function (_, i) { return r3(seqk(q, t.k, i, rs.length, 0.6)); }); out.month = ""; },
    bell: function (q, F, t, out) { var ms = q.sd === "ms"; if (ms ? !(F.more && F.more[0]) : F.months.length < 2) { out.too = 1; return; } var ab = pairOf(q, F); out.a = ms ? F.m : F.names[ab[0]] || ""; out.b = ms ? F.more[0].m : F.names[ab[1]] || ""; out.pairs = F.rows.slice(0, 8).map(function (r) { var R2 = ms ? moreRow(F, 0, r.n) : null; return [r.n, r3(ms ? whole(r) : r.v[ab[0]] || 0), r3(ms ? (R2 ? whole(R2) : 0) : r.v[ab[1]] || 0)]; }); out.month = ""; },
    tug: function (q, F, t, out) { var S = sides(q, F); if (S.length < 2) { out.too = 1; return; } var sum = Math.max(1e-9, Math.abs(S[0].v) + Math.abs(S[1].v)); out.sides = S.map(function (s) { return s.n; }); out.v = S.map(function (s) { return r3(s.v * soft(t.k == null ? 1 : t.k)); }); out.knot = r3(-(S[0].v - S[1].v) / sum * soft(t.k == null ? 1 : t.k)); out.month = ""; },
    cross: function (q, F, t, out) { var n = F.months.length; if (n < 2) { out.too = 1; return; } var rows = F.rows.slice(0, 8), j = Math.round(c01(t.k == null ? 1 : t.k) * (n - 1)), rk = ranks({ rows: rows }, j); out.month = F.names[j] || ""; out.order = rows.map(function (r, i) { return [r.n, rk[i]]; }).sort(function (a, b) { return a[1] - b[1]; }).map(function (x) { return x[0]; }); },
    scale: function (q, F, t, out) { var S = sides(q, F); if (S.length < 2) { out.too = 1; return; } var sum = Math.max(1e-9, Math.abs(S[0].v) + Math.abs(S[1].v)); out.sides = S.map(function (s) { return s.n; }); out.tilt = r1(Math.max(-14, Math.min(14, (S[1].v - S[0].v) / sum * 40)) * soft(t.k == null ? 1 : t.k)); out.heavier = S[1].v > S[0].v ? S[1].n : S[0].n; out.month = ""; },
    pyr: function (q, F, t, out) { var P2 = pyrOf(q, F); if (!P2) { out.too = 1; return; } out.left = P2.la; out.right = P2.lb; out.bands = P2.bands.map(function (b) { return [b.n, r3(b.a), r3(b.b)]; }); out.month = ""; },
    bubble: function (q, F, t, out) { if (!F.rows.length) { out.too = 1; return; } var B = bubbles(q, F), p = place(F, t.k), e = soft(p.f); out.up = B.up || "change"; out.size = B.size || "across"; out.more = B.more; out.at = B.rows.map(function (r) { return [r.n, r3(val(r.x, p, e)), r3(val(r.y, p, e)), r3(val(r.s, p, e))]; }); },
    orbit: function (q, F, t, out) { if (!F.rows.length) { out.too = 1; return; } var p = place(F, t.k), e = soft(p.f), rows = F.rows.slice(0, 6), ra = ranks({ rows: rows }, p.i), rb = ranks({ rows: rows }, Math.min(p.i + 1, Math.max(0, p.n - 1))); out.order = rows.map(function (r, i) { return [r.n, p.n < 2 ? ra[i] : lerp(ra[i], rb[i], e)]; }).sort(function (a, b) { return a[1] - b[1]; }).map(function (x) { return x[0]; }); },
    podium: function (q, F, t, out) { var top = F.rows.map(function (r, i) { return { n: r.n, i: i, w: whole(r) }; }).sort(function (a, b) { return b.w - a.w || a.i - b.i; }).slice(0, 3); if (!top.length) { out.too = 1; return; } var k = t.k == null ? 1 : c01(t.k), DL = [0.5, 0.25, 0]; out.top = top.map(function (x) { return x.n; }); out.up = top.map(function (_, i) { return k >= 1 ? 1 : r3(q.sq === "tog" ? soft(k) : soft(c01((k - (top.length === 3 ? DL[i] : 0.4 * i / Math.max(1, top.length - 1))) / 0.5))); }); out.month = ""; },
    board: function (q, F, t, out) { var items = F.rows.length ? F.rows.slice(0, 5).map(function (r) { return wsay(r); }) : [F.all.s], k = t.k == null ? 1 : c01(t.k), n = 0, of = 0; items.forEach(function (s, i) { var d0 = q.sq === "tog" ? 0 : i * 0.08; s.split("").forEach(function (_, c) { of++; if (k >= 1 || k >= 0.12 + d0 + 0.6 * (c + 1) / Math.max(1, s.length)) n++; }); }); out.lines = items; out.settled = n; out.of = of; out.month = ""; },
    runners: function (q, F, t, out) { if (!F.rows.length) { out.too = 1; return; } var rows = F.rows.slice(0, 6), mx = Math.max.apply(null, rows.map(whole).concat([1e-9])), k = t.k == null ? 1 : c01(t.k); out.target = q.tg > 0 ? q.tg : nice(mx * 1.1); out.at = rows.map(function (r, i) { return [r.n, r3(whole(r) * (k >= 1 ? 1 : Math.pow(soft(k), 0.7 + rnd(i) * 0.8)))]; }); out.month = ""; },
    ticker: function (q, F, t, out) { if (F.months.length < 2) { out.too = 1; return; } var ab = pairOf(q, F); out.from = F.names[ab[0]] || ""; out.to = F.names[ab[1]] || ""; out.movers = movers(q, F).slice(0, 8).map(function (m) { return [m.n, m.s]; }); out.month = ""; },
    lrace: function (q, F, t, out) { if (F.months.length < 2) { out.too = 1; return; } var p = place(F, t.k); out.v = F.rows.slice(0, 6).map(function (r) { return [r.n, r3(val(r.v, p, soft(p.f)))]; }); },
    reorder: function (q, F, t, out) { if (!F.rows.length) { out.too = 1; return; } var p = place(F, t.k), e = soft(p.f), rows = F.rows.slice(0, 8), ra = ranks({ rows: rows }, p.i), rb = ranks({ rows: rows }, Math.min(p.i + 1, Math.max(0, p.n - 1))); out.order = rows.map(function (r, i) { return [r.n, p.n < 2 ? ra[i] : lerp(ra[i], rb[i], e)]; }).sort(function (a, b) { return a[1] - b[1]; }).map(function (x) { return x[0]; }); }
  };
  // ---- more living blocks, wave 3: parts of a whole (plan step L9; the owner's observation 163: "All 56, in waves"). Nine more rules of
  // `DRAW` and `READ`; Sankey and Glass are ways to draw the flow and the thermometer (`as`), not kinds. What a block cannot draw is
  // said in one line (`why`), never a broken drawing.
  //   parts(F, n)         the first n members with their wholes (none below nothing), their sum and each one's share
  //   apportion(vs, n)    n things dealt to the members by their figures, the largest remainders first: the counts add up to n
  //   cloudOf(q, F, g)    the name cloud's fixed layout: the same words in the same places every time
  //   tilesOf(list, x, y, w, h)   a treemap's tiles: the list (largest first) halved by its figures, each half given its share of the longer side
  function parts(F, n) {
    var list = F.rows.slice(0, n).map(function (r, i) { return { n: r.n, v: Math.max(0, whole(r)), tv: whole(r), s: wsay(r), i: i, rest: r.rest }; }), sum = overOf(F, n); for (var j9 = 0; j9 < list.length; j9++) sum += list[j9].v;
    // a share is of every member above zero, drawn or not (`sum`; a part of a whole cannot stand below it), so what is not drawn leaves its room empty; the
    // total a block says is its page's own (`F.all`), over every member (step HF9, point F417; decision 10037); `tv`: a member's own figure
    list.forEach(function (x) { x.f = sum > 0 ? x.v / sum : 0; }); return { list: list, sum: list.some(function (x) { return x.v > 0; }) ? sum : 0 };
  }
  // what stands beside the first n members, above zero: the others the block is handed, those its own choice of how many leaves out (`F.out`) and those its page did not hand (`F.left`)
  function overOf(F, n) { var t = F.left ? Math.max(0, F.left.v) : 0, i; for (i = n; i < F.rows.length; i++) t += Math.max(0, whole(F.rows[i])); for (i = 0; F.out && i < F.out.length; i++) t += Math.max(0, whole(F.out[i])); return t; }
  // n things dealt to what is drawn by its share of the whole: what is not drawn keeps its own, which nobody is dealt
  function deal(list, sum, n) { var vs = list.map(function (x) { return x.v; }), rest = Math.max(0, sum - vs.reduce(function (a, b) { return a + b; }, 0)); return apportion(rest > sum * 1e-9 ? vs.concat([rest]) : vs, n).slice(0, vs.length); }
  // the whole of a block, written as its page writes it, or a part of it on the way there (0 to 1)
  function allSay(F, p) { return p == null || p >= 1 - 1e-9 ? F.all.s : scaled(F.all.s, F.all.v, F.all.v * p); }
  function apportion(vs, n) {
    var sum = vs.reduce(function (a, b) { return a + Math.max(0, b); }, 0); if (!(sum > 0)) return vs.map(function () { return 0; });
    var ex = vs.map(function (v) { return Math.max(0, v) / sum * n; }), out = ex.map(Math.floor), left = n - out.reduce(function (a, b) { return a + b; }, 0);
    ex.map(function (x, i) { return { i: i, r: x - Math.floor(x) }; }).sort(function (a, b) { return b.r - a.r || a.i - b.i; }).slice(0, left).forEach(function (x) { out[x.i]++; });
    return out;
  }
  function inkOf(q, names, n, i, top) {                                // a member's words in its colour (a mark of words is not toned by `dress`)
    if (q.mc && q.mc[n]) return { c: q.mc[n], o: 1 };
    var hi = q.hi && names.indexOf(q.hi) >= 0 ? q.hi : q.cr === "top" ? top : "";
    if (hi) return n === hi ? { c: "brand", o: 1 } : { c: "mute", o: 0.75 };
    if (q.pl === "tints") return { c: "brand", o: 1 - 0.55 * i / Math.max(1, names.length - 1) };
    return { c: q.pl === "theme" || !(q.pl || q.cr) ? SEQ[i % SEQ.length] : "brand", o: 1 };
  }
  function onInk(q) { return q.ol || q.pl === "tints" ? "text" : "white"; }      // words on a filled mark: white, unless the mark is an outline or a pale shade
  // Every member stands (step R-Drawn-2, point F718): where one finds no place, all are written smaller, a step at a time, down to the smallest a name can be read in
  // (8), and there each may stand wherever there is room; where one still finds none, the way that leaves out the fewest, and the block says under itself who is
  // missing (`ROOMS`). Kept by what it is asked (`CLOUDS`), since a block that plays asks at every frame
  var CLOUDS = {}, CLOUDN = 0;
  function cloudOf(q, F, g) {
    var P2 = parts(F, LIM.rows), list = P2.list.filter(function (x) { return x.v > 0; }).sort(function (a, b) { return b.v - a.v || a.i - b.i; }), mx = list.length ? list[0].v : 1;
    var key = JSON.stringify([g.x0, g.y0, g.bw, g.bh, g.u, g.z, q.lv === 0 ? 0 : 1, list.map(function (x) { return [x.n, x.v, x.s, x.i, x.f]; })]); if (Object.prototype.hasOwnProperty.call(CLOUDS, key)) return CLOUDS[key];
    var zmax = Math.max(12, Math.min(g.bh * 0.26, g.bw * 0.13)), zmin = Math.max(8, Math.min(g.z * 0.85, zmax * 0.5)), cx = g.x0 + g.bw / 2, cy = g.y0 + g.bh / 2, asp = Math.max(1, Math.min(2.2, g.bw / Math.max(1, g.bh)));
    function size(x, sc) { return (zmin + (zmax - zmin) * Math.sqrt(x.v / mx) * sc); }
    var sc = 1, room = g.bw * g.bh * 0.42; for (var tries = 0; tries < 8; tries++) { var area = list.reduce(function (a, x) { var z = size(x, sc); return a + (cut(x.n, 14).length * z * 0.6 + z * 0.5) * z * 1.5; }, 0); if (area <= room) break; sc *= 0.86; }      // the larger names brought down together until the boxes fit the block; a name is never written smaller than it can be read
    function lay(f, wide) {
      var placed = [], left = 0;
      list.forEach(function (x, i) {
        var z = Math.max(8, size(x, sc) * f), nm = cut(x.n, 14), w = nm.length * z * 0.6 + z * 0.5, h = z * 1.2 + (i < 3 && q.lv !== 0 ? z * 0.62 : 0), hit = null;
        function at(px, py) {
          var b = [px - w / 2, py - h / 2, px + w / 2, py + h / 2];
          if (b[0] < g.x0 || b[2] > g.x0 + g.bw || b[1] < g.y0 || b[3] > g.y0 + g.bh || placed.some(function (o) { return b[0] < o.b[2] && b[2] > o.b[0] && b[1] < o.b[3] && b[3] > o.b[1]; })) return null;
          return { n: x.n, t: nm, s: x.s, v: x.v, f: x.f, i: x.i, x: px, y: py, z: z, b: b, fig: i < 3 };
        }
        for (var s = 0; s < 420 && !hit; s++) { var a = s * 0.42, r = g.u * 0.006 * s; hit = at(cx + Math.cos(a) * r * asp, cy + Math.sin(a) * r); }      // one fixed spiral from the middle: the same turn and the same growth every time
        if (!hit && wide) for (var y = g.y0 + h / 2; y <= g.y0 + g.bh - h / 2 && !hit; y += 2) for (var x1 = g.x0 + w / 2; x1 <= g.x0 + g.bw - w / 2 && !hit; x1 += 3) hit = at(x1, y);      // the spiral passes a free place by: the first one row by row
        if (hit) placed.push(hit); else left++;
      });
      return { list: placed, left: left, cx: cx, cy: cy };
    }
    var out = lay(1), top = list.length ? size(list[0], sc) : 8, f = 1, next; while (out.left && top * f > 8) { f *= 0.9; next = lay(f); if (next.left < out.left) out = next; }
    if (out.left) { next = lay(0, true); if (next.left < out.left) out = next; }
    if (out.left && g.low === 0) { next = cloudOf(q, F, geom(q, F, 1)); if (!next.left) out = next; }      // the room a line under the block would take can turn the places so that all stand: then they stand there, and no line is needed
    if (++CLOUDN > 60) { CLOUDS = {}; CLOUDN = 1; } CLOUDS[key] = out; return out;
  }
  function tilesOf(list, x, y, w, h, out) {
    out = out || []; if (!list.length) return out;
    if (list.length === 1) { out.push({ it: list[0], x: x, y: y, w: w, h: h }); return out; }
    var sum = list.reduce(function (a, b) { return a + b.v; }, 0), acc = 0, cutAt = 1;
    for (var i = 0; i < list.length - 1; i++) { acc += list[i].v; cutAt = i + 1; if (acc >= sum / 2) break; }
    var A = list.slice(0, cutAt), B = list.slice(cutAt), fa = sum > 0 ? A.reduce(function (a, b) { return a + b.v; }, 0) / sum : 0.5;
    if (w >= h) { tilesOf(A, x, y, w * fa, h, out); tilesOf(B, x + w * fa, y, w * (1 - fa), h, out); } else { tilesOf(A, x, y, w, h * fa, out); tilesOf(B, x, y + h * fa, w, h * (1 - fa), out); }
    return out;
  }
  function legend(g, out, list, lx, z, o) {                             // names with their figures and shares, one under another: [{ n, s, p, c, k }]
    var N = list.length, lh = Math.min(g.bh / Math.max(1, N), z * 2.7), y0 = g.y0 + (g.bh - lh * N) / 2, room = g.x0 + g.bw - lx - z * 1.2, two = lh >= z * 2.2;
    list.forEach(function (it, i) {
      var y = y0 + (i + 0.5) * lh; g.m = it.mb === undefined ? it.n : it.mb;
      out.push({ i: "k" + i, t: "dot", x: lx + z * 0.4, y: y - (two ? z * 0.45 : 0), r: z * 0.36, c: it.c || "brand", o: it.o == null ? 1 : it.o });
      out.push({ i: (o && o.id || "n") + i, t: "text", x: lx + z * 1.2, y: y - (two ? z * 0.45 : 0), v: cut(it.n, (room - (it.p ? (String(it.p).length + 1) * z * 0.62 : 0)) / (z * 0.6)), z: z, a: "l", c: "text", b: 1, tr: it.tr ? 1 : 0 });
      if (two && it.s) out.push({ i: "v" + i, t: "text", x: lx + z * 1.2, y: y + z * 0.7, v: it.s, z: z * 0.9, a: "l", c: "mute" });
      if (it.p) out.push({ i: "p" + i, t: "text", x: g.x0 + g.bw, y: y - (two ? z * 0.45 : 0), v: it.p, z: z, a: "r", c: "text", b: 1 });
    });
    g.m = null;
  }
  function cubicTo(x1, y1, x2, y2, f) {                                 // a flow's band from its start as far as f of its way (a curve cut by halves of halves)
    var mx = (x1 + x2) / 2, a = [lerp(x1, mx, f), y1], b = [mx, lerp(y1, y2, f)], c = [lerp(mx, x2, f), y2], ab = [lerp(a[0], b[0], f), lerp(a[1], b[1], f)], bc = [lerp(b[0], c[0], f), lerp(b[1], c[1], f)], e = [lerp(ab[0], bc[0], f), lerp(ab[1], bc[1], f)];
    return "M" + r1(x1) + " " + r1(y1) + "C" + r1(a[0]) + " " + r1(a[1]) + " " + r1(ab[0]) + " " + r1(ab[1]) + " " + r1(e[0]) + " " + r1(e[1]);
  }
  var W9D = {
    // a waffle that fills: a hundred squares, one a percent, filling member by member to each share; with no grouping the whole against its target
    waffle: function (q, F, t, g, out) {
      head(g, out, "");
      var k = t.k == null ? 1 : c01(t.k), e = k >= 1 ? 1 : soft(k), solo = !F.rows.length, P2 = solo ? null : parts(F, 6), tg = solo ? target(q, F) : 0;
      if (solo ? !(F.all.v > 0) : !(P2.sum > 0)) { why(g, out, "A waffle needs a figure to count."); return; }
      var cnt = solo ? [Math.round(c01(tg > 0 ? F.all.v / tg : 0) * 100)] : deal(P2.list, P2.sum, 100), names = solo ? [] : P2.list.map(function (x) { return x.n; });
      var side = Math.min(g.bh, g.bw * 0.5), cs = side / 10, pad = cs * 0.1 * g.gx, gx0 = g.x0, gy0 = g.y0 + (g.bh - side) / 2, dots = q.as === "dots", i = 0, owner = [], local = [];
      cnt.forEach(function (c, m) { for (var j = 0; j < c; j++) { owner.push(m); local.push(j); } });
      var shown = cnt.map(function () { return 0; });
      for (i = 0; i < 100; i++) {
        var m = i < owner.length ? owner[i] : -1, on = m >= 0 && (q.sq === "tog" && !solo ? local[i] < cnt[m] * e - 1e-9 : i < Math.round(owner.length * e + 1e-9)), x = gx0 + (i % 10) * cs + pad, y = gy0 + side - (Math.floor(i / 10) + 1) * cs + pad, s = cs - 2 * pad;
        if (on) shown[m]++;
        g.m = on && !solo ? names[m] : null;
        var c = on ? (solo ? "brand" : hue(q, m)) : "track";
        out.push(dots ? { i: "c" + i, t: "dot", x: x + s / 2, y: y + s / 2, r: s / 2, c: c } : { i: "c" + i, t: "rect", x: x, y: y, w: s, h: s, r: Math.min(s * 0.18, g.u * 0.02), c: c });
      }
      g.m = null;
      var lx = gx0 + side + g.p * 1.6, z = Math.max(7, g.z * 0.95);
      if (solo) {
        var zf = Math.max(12, Math.min(g.bh * 0.3, (g.x0 + g.bw - lx) / 4 * 1.5)), cy = g.y0 + g.bh * 0.42;
        out.push({ i: "pc", t: "text", x: lx, y: cy, v: shown[0] + "%", z: zf, a: "l", c: "text", b: 1 });
        out.push({ i: "fig", t: "text", x: lx, y: cy + zf * 0.85, v: scaled(F.all.s, F.all.v, F.all.v * e), z: z, a: "l", c: "text" });
        out.push({ i: "rg", t: "text", x: lx, y: cy + zf * 0.85 + z * 1.4, v: "/ " + figure(F.all.s, F.all.v, tg), z: z, a: "l", c: "mute" });
        return;
      }
      legend(g, out, P2.list.map(function (x, m2) { return { n: x.n, s: x.s, p: shown[m2] + "%", c: hue(q, m2) }; }), lx, z);
    },
    // a bar that splits: one whole bar breaks apart into its parts, each naming its share
    split: function (q, F, t, g, out) {
      head(g, out, "");
      var P2 = parts(F, 8), L = P2.list.filter(function (x) { return x.v > 0; }), N = L.length; if (!N) { why(g, out, "A bar that splits needs a grouping's figures."); return; }
      var k = t.k == null ? 1 : c01(t.k), p = k >= 1 ? 1 : soft(c01((k - 0.12) / 0.6)), lab = k >= 1 ? 1 : c01((k - 0.72) / 0.2), gapw = Math.min(g.bw * 0.03, g.u * 0.05) * g.gx, bw0 = g.bw - gapw * (N - 1), bh = Math.max(8, Math.min(g.bh * 0.26, g.u * 0.2)), z = Math.max(7, Math.min(g.z * 0.95, g.bh * 0.11)), my = g.y0 + g.bh / 2, off = Math.min(bh * 0.3, g.bh * 0.06), x = g.x0 + gapw * (N - 1) * (1 - p) / 2;
      L.forEach(function (it, i) {
        var w = bw0 * it.f, up = i % 2 === 0, y = my - bh / 2 + (q.sq === "tog" ? 0 : (up ? -off : off) * p), room = (w + (i < N - 1 ? bw0 * L[i + 1].f * 0.5 : 0) + gapw) / (z * 0.56), ly = up ? y - z * 0.9 : y + bh + z * 0.9, dir = up ? -1 : 1;
        g.m = it.n;
        out.push({ i: "b" + i, t: "rect", x: x, y: y, w: Math.max(1, w), h: bh, r: Math.min(bh * 0.2, g.u * 0.03), c: hue(q, i) });
        if (lab > 0.01) {
          out.push({ i: "p" + i, t: "text", x: x, y: ly, v: Math.round(it.f * 100) + "%", z: z * 1.15, a: "l", c: "text", b: 1, o: lab });
          out.push({ i: "n" + i, t: "text", x: x, y: ly + dir * z * 1.3, v: cut(it.n, room), z: z, a: "l", c: "text", o: lab });
          out.push({ i: "v" + i, t: "text", x: x, y: ly + dir * z * 2.5, v: cut(it.s, room), z: z * 0.9, a: "l", c: "mute", o: lab });
        }
        x += w + gapw * p;
      });
      g.m = null;
    },
    // a cloud of names: the grouping's names, each as large as its figure, settling into a cloud (the layout is `cloudOf`: fixed)
    cloud: function (q, F, t, g, out) {
      head(g, out, "");
      var C2 = cloudOf(q, F, g), N = C2.list.length; if (!N && !C2.left) { why(g, out, "A cloud of names needs a grouping's figures."); return; }
      var names = C2.list.map(function (x) { return x.n; });
      C2.list.forEach(function (x, i) {
        var p = seqk(q, t.k, i, N, 0.4), ik = inkOf(q, names, x.n, i, names[0]), px = lerp(C2.cx, x.x, p), py = lerp(C2.cy, x.y, p), z = x.z * (0.55 + 0.45 * p);
        if (p <= 0.01) return; g.m = x.n;
        out.push({ i: "n" + i, t: "text", x: px, y: py - (x.fig && q.lv !== 0 ? z * 0.3 : 0), v: x.t, z: z, a: "m", c: ik.c, o: ik.o * p, b: 1 });
        if (x.fig) out.push({ i: "v" + i, t: "text", x: px, y: py + z * 0.6, v: x.s, z: Math.max(6, z * 0.5), a: "m", c: "mute", o: p });
      });
      g.m = null;
    },
    // tiles that drop into place: tiles drop into place, largest first, until the whole is covered
    tiles: function (q, F, t, g, out) {
      head(g, out, "");
      var P2 = parts(F, LIM.rows), L = P2.list.filter(function (x) { return x.v > 0; }).sort(function (a, b) { return b.v - a.v || a.i - b.i; }), N = L.length; if (!N) { why(g, out, "A treemap needs a grouping's figures."); return; }
      var T2 = tilesOf(L, g.x0, g.y0, g.bw, g.bh), pad = Math.max(0.6, g.u * 0.006) * g.gx, ink = onInk(q);
      T2.forEach(function (tl, i) {
        var p = seqk(q, t.k, i, N, 0.35); if (p <= 0.01) return;
        var w = Math.max(1, tl.w - 2 * pad), h = Math.max(1, tl.h - 2 * pad), x = tl.x + pad, y = tl.y + pad - (1 - p) * g.u * 0.18, z = Math.max(6, Math.min(g.z, w / 5, h * 0.36)), fit = w > z * 2.6 && h > z * 1.5 && Math.min(w / 5, h * 0.36) >= 6.5;
        g.m = tl.it.n;
        out.push({ i: "b" + i, t: "rect", x: x, y: y, w: w, h: h, r: Math.min(g.u * 0.03, w / 4, h / 4), c: hue(q, i), o: p });
        if (fit) out.push({ i: "n" + i, t: "text", x: x + z * 0.6, y: y + z * 1.0, v: cut(tl.it.n, (w - z) / (z * 0.56)), z: z, a: "l", c: ink, b: 1, o: p });
        if (fit && h > z * 2.9) out.push({ i: "v" + i, t: "text", x: x + z * 0.6, y: y + z * 2.25, v: cut(tl.it.s, (w - z) / (z * 0.52)), z: z * 0.9, a: "l", c: ink, o: p * 0.9 });
      });
      g.m = null;
    },
    // rings that fan open: rings fan open from the centre, the parts, then the parts of the parts (a second grouping)
    burst: function (q, F, t, g, out) {
      head(g, out, "");
      var two = !!F.to, P8 = two ? null : parts(F, 8), IN = two ? F.to.from.map(function (n, i) { return { n: n, v: F.to.v[i].reduce(function (a, b) { return a + b; }, 0), i: i }; }) : P8.list, sum = two ? IN.reduce(function (a, x) { return a + x.v; }, 0) + cellsLeft(F).over : P8.sum;
      IN = IN.filter(function (x) { return x.v > 0; }); if (!IN.length || !(sum > 0)) { why(g, out, "A sunburst needs a grouping's figures."); return; }
      var k = t.k == null ? 1 : c01(t.k), p = k >= 1 ? 1 : soft(c01(k / 0.6)), p2 = k >= 1 ? 1 : soft(c01((k - 0.3) / 0.65)), z = Math.max(7, g.z * 0.95), a0 = 0, gapA = 0.004;
      var tsay = allSay(F);
      var leg = IN.map(function (x, i) { return { n: x.n, s: "", p: Math.round(x.v / sum * 100) + "%", c: hue(q, i) }; });
      if (t.flat) {                                                    // in a file: two bars one under the other, the parts, then the parts of the parts
        var bx = g.x0, bw = g.bw * 0.56, bh = Math.max(8, g.bh * 0.2), y1 = g.y0 + g.bh * 0.2, y2 = y1 + bh * 1.5, xx = bx;
        IN.forEach(function (x, i) { var w = bw * x.v / sum; g.m = x.n; out.push({ i: "a" + i, t: "rect", x: xx, y: y1, w: Math.max(1, w - 1), h: bh, c: hue(q, i) });
          if (two) { var x2 = xx; F.to.v[x.i].forEach(function (v, j) { if (!(v > 0)) return; var w2 = w * v / x.v; out.push({ i: "o" + i + "_" + j, t: "rect", x: x2, y: y2, w: Math.max(1, w2 - 1), h: bh, c: hue(q, i), o: 0.55 }); x2 += w2; }); }
          xx += w; });
        g.m = null; legend(g, out, leg, bx + bw + g.p * 1.5, z); return;
      }
      var R = Math.max(12, Math.min(g.bh * 0.49, g.bw * 0.27)), cx = g.x0 + R + g.p * 0.4, cy = g.y0 + g.bh / 2, sw = Math.max(3, R * (two ? 0.3 : 0.4) * Math.min(1.25, Math.max(0.7, g.tk))), r1m = two ? R * 0.5 : R * 0.72, r2m = R * 0.5 + R * 0.34;
      IN.forEach(function (x, i) {
        var span = x.v / sum, s0 = a0 * p, s1 = (a0 + span) * p - gapA; g.m = x.n;
        if (p > 0.01 && s1 > s0 + 0.003) out.push({ i: "a" + i, t: "path", d: arcAt(cx, cy, r1m, s0, s1), c: hue(q, i), sw: sw });
        if (two && p2 > 0.01) { var b0 = a0; F.to.v[x.i].forEach(function (v, j) { if (!(v > 0)) return; var sp = span * v / x.v, e0 = b0, e1 = b0 + sp * p2 - gapA; if (e1 > e0 + 0.003) out.push({ i: "o" + i + "_" + j, t: "path", d: arcAt(cx, cy, r2m, e0, e1), c: hue(q, i), sw: sw * 0.9, o: 0.4 + 0.3 * ((j + 1) % 2) }); b0 += sp; }); }
        a0 += span;
      });
      g.m = null;
      out.push({ i: "fig", t: "text", x: cx, y: cy, v: tsay, z: Math.max(7, Math.min(z * 1.3, (r1m - sw / 2) * 2 / Math.max(3, String(tsay).length) * 1.5)), a: "m", c: "text", b: 1 });
      legend(g, out, leg, cx + R + g.p * 1.6, z);
    },
    // stacks of coins: coins drop onto a stack for each member until its figure is reached; a coin is worth `per`
    coins: function (q, F, t, g, out) {
      head(g, out, "");
      var P2 = parts(F, 6), L = P2.list, N = L.length, mx = Math.max.apply(null, L.map(function (x) { return x.v; }).concat([0])); if (!N || !(mx > 0)) { why(g, out, "Stacks of coins need a grouping's figures."); return; }
      var per = coinOf(q, F), k = t.k == null ? 1 : c01(t.k), z = Math.max(7, Math.min(g.z * 0.95, g.bw / N * 0.2)), cw = g.bw / N, base = g.y0 + g.bh - z * 1.7, top = g.y0 + z * 1.6, room = base - top;
      var cn = L.map(function (x) { return Math.max(x.v > 0 ? 1 : 0, Math.min(14, Math.round(x.v / per))); }), tall = Math.max.apply(null, cn.concat([1])), ch = Math.min(room / tall, cw * 0.22), w = Math.min(cw * 0.62, ch * 4.2) * (g.gx > 1 ? 0.86 : g.gx < 1 ? 1.12 : 1), total = cn.reduce(function (a, b) { return a + b; }, 0), idx = 0;
      out.push({ i: "ax", t: "rect", x: g.x0, y: base, w: g.bw, h: 1, c: "track" });
      L.forEach(function (x, i) {
        var cx = g.x0 + (i + 0.5) * cw, landed = 0, seen = 0; g.m = x.n;
        if (q.as === "bars") { var e = seqk(q, k, i, N, 0.5), h = Math.max(1, room * x.v / Math.max(mx, per) * e); out.push({ i: "b" + i, t: "rect", x: cx - w / 2, y: base - h, w: w, h: h, r: Math.min(w * 0.12, g.u * 0.02), c: "brand" }); landed = cn[i] * e; }
        else for (var j = 0; j < cn[i]; j++, idx++) {
          var at = q.sq === "tog" ? j : idx, span = q.sq === "tog" ? tall : total, pc = k >= 1 ? 1 : soft(c01(k * (span + 1.6) - at) / 1.6 > 1 ? 1 : c01((k * (span + 1.6) - at) / 1.6)); if (pc <= 0.01) continue; landed += pc >= 0.98 ? 1 : 0; seen++;
          out.push({ i: "c" + i + "_" + j, t: "rect", x: cx - w / 2, y: base - (j + 1) * ch - (1 - pc) * room * 0.5, w: w, h: ch * 0.86, r: ch * 0.43, c: "brand", s: "ground", sw: Math.max(0.6, ch * 0.08), o: c01(pc * 2.5) });
        }
        out.push({ i: "n" + i, t: "text", x: cx, y: base + z * 1.0, v: cut(x.n, cw / (z * 0.56)), z: z, a: "m", c: "text" });
        out.push({ i: "v" + i, t: "text", x: cx, y: base - (q.as === "bars" ? room * x.v / Math.max(mx, per) * seqk(q, k, i, N, 0.5) : Math.max(1, seen) * ch) - z * 0.8, v: scaled(x.s, x.v, x.v * (cn[i] ? Math.min(1, landed / cn[i]) : 1)), z: z * 0.95, a: "m", c: "text", b: 1, o: landed > 0 ? 1 : 0 });
      });
      g.m = null;
      if (q.as !== "bars") { var ws = "= " + figure(L[0].s, L[0].v || 1, per), lz = Math.max(7, g.z * 0.85); out.push({ i: "lgc", t: "rect", x: g.x0 + g.bw - ws.length * lz * 0.56 - lz * 2.6, y: g.p + g.z * 0.55 - lz * 0.3, w: lz * 1.9, h: lz * 0.6, r: lz * 0.3, c: "brand" }); out.push({ i: "lg", t: "text", x: g.x0 + g.bw, y: g.p + g.z * 0.55, v: ws, z: lz, a: "r", c: "mute" }); }
    },
    // a mosaic that builds: columns as wide as each member of the first grouping, each cut into its parts of the second
    mosaic: function (q, F, t, g, out) {
      head(g, out, "");
      if (!F.to) { why(g, out, "A mosaic needs two groupings: add one more in Grouped by."); return; }
      var S = F.to.from, T2 = F.to.names, V = F.to.v, sums = V.map(function (r) { return r.reduce(function (a, b) { return a + b; }, 0); }), tot = sums.reduce(function (a, b) { return a + b; }, 0); if (tot > 0) tot += cellsLeft(F).over; if (!(tot > 0)) { why(g, out, "A mosaic needs two groupings: add one more in Grouped by."); return; }
      var N = S.length, z = Math.max(7, g.z * 0.9), wide = T2.reduce(function (a, n) { return Math.max(a, n.length); }, 4), lw = Math.min(g.bw * 0.3, (wide + 6) * z * 0.56 + z * 2), aw = g.bw - lw - g.p, gap = Math.max(1, g.u * 0.012) * g.gx, top = g.y0 + z * 1.5, bot = g.y0 + g.bh - z * 1.6, hh = bot - top, x = g.x0, usable = aw - gap * (N - 1);
      S.forEach(function (sn, i) {
        var w = usable * sums[i] / tot, p = seqk(q, t.k, i, N, 0.45), y = bot; if (w < 0.5) { x += w + gap; return; }
        T2.forEach(function (tn, j) { var v = V[i][j] || 0; if (!(v > 0) || !sums[i]) return; var h = hh * v / sums[i] * p; g.m = tn;
          out.push({ i: "c" + i + "_" + j, t: "rect", x: x, y: y - h, w: w, h: Math.max(0.5, h - (p >= 1 ? Math.min(gap * 0.5, h * 0.2) : 0)), r: Math.min(g.u * 0.015, w / 4), c: hue(q, j) }); y -= h; });
        g.m = null;
        out.push({ i: "sl" + i, t: "text", x: x + w / 2, y: bot + z * 0.95, v: cut(sn, Math.max(2, w / (z * 0.56))), z: z, a: "m", c: "text", o: w > z * 1.6 ? 1 : 0 });
        out.push({ i: "p" + (100 + i), t: "text", x: x + w / 2, y: top - z * 0.75, v: Math.round(sums[i] / tot * 100) + "%", z: z * 0.92, a: "m", c: "mute", o: w > z * 1.8 ? c01((p - 0.6) * 2.5) : 0 });
        x += w + gap;
      });
      var tt = T2.map(function (_, j) { return V.reduce(function (a, r) { return a + (r[j] || 0); }, 0); });
      legend(g, out, T2.map(function (tn, j) { return { n: tn, s: F.to.s[j] || "", p: Math.round(tt[j] / tot * 100) + "%", c: hue(q, j) }; }), g.x0 + aw + g.p, z, { id: "ln" });
    },
    // seats that fill: dots in a half circle, as a chamber's, taken seat by seat by each member
    seats: function (q, F, t, g, out) {
      head(g, out, "");
      var P2 = parts(F, 6), L = P2.list; if (!L.length || !(P2.sum > 0)) { why(g, out, "Seats need a grouping's figures."); return; }
      var S2 = seatsOf(), NS = S2.length, cnt = deal(L, P2.sum, NS), owner = [], k = t.k == null ? 1 : c01(t.k), n = k >= 1 ? NS : Math.round(NS * soft(k)), z = Math.max(7, g.z * 0.95);
      cnt.forEach(function (c, m) { for (var j = 0; j < c; j++) owner.push(m); });
      var R = Math.max(14, Math.min(g.bh * 0.92, g.bw * 0.3)), cx = g.x0 + R + g.u * 0.02, cy = g.y0 + (g.bh + R) / 2, r0 = R * 0.4, dr = (R - r0) / 4, rad = dr * 0.4 * (g.gx > 1 ? 0.82 : g.gx < 1 ? 1.12 : 1), shown = cnt.map(function () { return 0; });
      S2.forEach(function (st, i) {
        var a = (-0.25 + st.u * 0.5) * 2 * Math.PI, rr = r0 + st.r * dr, m = owner[i], on = i < n && m != null; if (on) shown[m]++;
        g.m = on ? L[m].n : null;
        out.push({ i: "s" + i, t: "dot", x: cx + Math.sin(a) * rr, y: cy - Math.cos(a) * rr, r: rad, c: on ? hue(q, m) : "track" });
      });
      g.m = null;
      out.push({ i: "fig", t: "text", x: cx, y: cy - z * 0.5, v: allSay(F, n / NS), z: Math.max(7, Math.min(z * 1.5, r0 * 0.5, (r0 - rad) * 1.5 / Math.max(3, F.all.s.length) / 0.62)), a: "m", c: "text", b: 1 });
      legend(g, out, L.map(function (x, m2) { return { n: x.n, s: x.s, p: Math.round(x.f * 100) + "%", c: hue(q, m2) }; }), cx + R + g.p * 1.6, z);
    },
    // a pyramid that stacks: layers land one on another, the first member at the base, each as wide as its figure
    stack: function (q, F, t, g, out) {
      head(g, out, "");
      var P2 = parts(F, 8), L = P2.list, N = L.length, mx = Math.max.apply(null, L.map(function (x) { return x.v; }).concat([0])); if (!N || !(mx > 0)) { why(g, out, "A pyramid needs a grouping's figures."); return; }
      var z = Math.max(7, Math.min(g.z * 0.95, g.bh / N * 0.42)), wide = L.reduce(function (a, x) { return Math.max(a, x.n.length); }, 4), rw = Math.min(g.bw * 0.46, (wide + 9) * z * 0.62), aw = g.bw - rw - g.p, cx = g.x0 + aw / 2, lh = g.bh / N, bh = lh * Math.min(0.94, 0.84 * g.gf), base = g.y0 + g.bh;
      L.forEach(function (x, i) {
        var p = seqk(q, t.k, i, N, 0.45); if (p <= 0.01) return;
        var w = Math.max(4, aw * x.v / mx), y = base - (i + 1) * lh + (lh - bh) / 2 - (1 - p) * g.u * 0.22; g.m = x.n;
        out.push({ i: "b" + i, t: "rect", x: cx - w / 2, y: y, w: w, h: bh, r: Math.min(bh * 0.2, g.u * 0.025), c: "brand", o: p * (1 - 0.5 * i / Math.max(1, N)) });
        out.push({ i: "n" + i, t: "text", x: g.x0 + aw + g.p, y: y + bh / 2, v: cut(x.n, (rw - g.p - (String(x.s).length + 1) * z * 0.6) / (z * 0.6)), z: z, a: "l", c: "text", b: 1, o: p });
        out.push({ i: "v" + i, t: "text", x: g.x0 + g.bw, y: y + bh / 2, v: x.s, z: z * 0.95, a: "r", c: "mute", o: p });
      });
      g.m = null;
    }
  };
  function coinOf(q, F) { if (q && q.per > 0) return q.per; var mx = Math.max.apply(null, F.rows.slice(0, 6).map(function (r) { return Math.max(0, whole(r)); }).concat([0])); return mx > 10 ? nice(mx / 10) : 1; }      // how much a coin is worth: said, else a round figure that makes the tallest stack ten coins at most
  var SEATS = null;
  function seatsOf() {                                                 // a chamber's ninety seats in five rows, in the order they are taken: from the left to the right, the inner rows first
    if (SEATS) return SEATS; var a = [];
    for (var r = 0; r < 5; r++) { var m = 12 + r * 3; for (var j = 0; j < m; j++) a.push({ u: j / (m - 1), r: r }); }
    SEATS = a.sort(function (x, y) { return x.u - y.u || x.r - y.r; }); return SEATS;
  }
  Object.keys(W9D).forEach(function (k) { DRAW[k] = W9D[k]; });
  var READ9 = {
    waffle: function (q, F, t, out) { var solo = !F.rows.length, e = t.k == null || t.k >= 1 ? 1 : soft(c01(t.k)); if (solo ? !(F.all.v > 0) : !(parts(F, 6).sum > 0)) { out.too = 1; return; } if (solo) { var tg = target(q, F); out.target = tg; out.cells = [Math.round(c01(F.all.v / tg) * 100)]; out.names = []; } else { var P2 = parts(F, 6); out.names = P2.list.map(function (x) { return x.n; }); out.cells = deal(P2.list, P2.sum, 100); } out.filled = Math.round(out.cells.reduce(function (a, b) { return a + b; }, 0) * e + 1e-9); },
    split: function (q, F, t, out) { var L = parts(F, 8).list.filter(function (x) { return x.v > 0; }); if (!L.length) { out.too = 1; return; } var k = t.k == null ? 1 : c01(t.k); out.parts = L.map(function (x) { return [x.n, Math.round(x.f * 100)]; }); out.apart = r3(k >= 1 ? 1 : soft(c01((k - 0.12) / 0.6))); },
    cloud: function (q, F, t, out) { var C2 = cloudOf(q, F, geom(q, F, out.low ? 1 : 0)); if (!C2.list.length && !C2.left) { out.too = 1; return; } out.names = C2.list.map(function (x) { return x.n; }); out.at = C2.list.map(function (x) { return [r1(x.x), r1(x.y), r1(x.z)]; }); out.left = C2.left; out.shown = C2.list.filter(function (_, i) { return seqk(q, t.k, i, C2.list.length, 0.4) >= 0.999; }).length; },
    tiles: function (q, F, t, out) { var L = parts(F, LIM.rows).list.filter(function (x) { return x.v > 0; }).sort(function (a, b) { return b.v - a.v || a.i - b.i; }); if (!L.length) { out.too = 1; return; } var T2 = tilesOf(L, 0, 0, 100, 100); out.names = L.map(function (x) { return x.n; }); out.area = T2.map(function (x) { return r1(x.w * x.h / 100); }); out.shown = L.filter(function (_, i) { return seqk(q, t.k, i, L.length, 0.35) >= 0.999; }).length; },
    burst: function (q, F, t, out) { var two = !!F.to, IN = two ? F.to.from.map(function (n, i) { return [n, F.to.v[i].reduce(function (a, b) { return a + b; }, 0)]; }) : parts(F, 8).list.map(function (x) { return [x.n, x.v]; }); IN = IN.filter(function (x) { return x[1] > 0; }); if (!IN.length) { out.too = 1; return; } var k = t.k == null ? 1 : c01(t.k); out.rings = two ? 2 : 1; out.inner = IN.map(function (x) { return x[0]; }); out.open = [r3(k >= 1 ? 1 : soft(c01(k / 0.6))), r3(two ? (k >= 1 ? 1 : soft(c01((k - 0.3) / 0.65))) : 0)]; },
    coins: function (q, F, t, out) { var L = parts(F, 6).list; if (!L.length || !L.some(function (x) { return x.v > 0; })) { out.too = 1; return; } var per = coinOf(q, F); out.per = per; out.names = L.map(function (x) { return x.n; }); out.coins = L.map(function (x) { return Math.max(x.v > 0 ? 1 : 0, Math.min(14, Math.round(x.v / per))); }); },
    mosaic: function (q, F, t, out) { if (!F.to) { out.too = 1; return; } var sums = F.to.v.map(function (r) { return r.reduce(function (a, b) { return a + b; }, 0); }), tot = sums.reduce(function (a, b) { return a + b; }, 0); if (!(tot > 0)) { out.too = 1; return; } tot += cellsLeft(F).over; out.cols = F.to.from.map(function (n, i) { return [n, Math.round(sums[i] / tot * 100)]; }); out.parts = F.to.names.slice(); out.up = F.to.from.map(function (_, i) { return r3(seqk(q, t.k, i, F.to.from.length, 0.45)); }); },
    seats: function (q, F, t, out) { var P2 = parts(F, 6); if (!P2.list.length || !(P2.sum > 0)) { out.too = 1; return; } var NS = seatsOf().length, k = t.k == null ? 1 : c01(t.k); out.of = NS; out.names = P2.list.map(function (x) { return x.n; }); out.seats = deal(P2.list, P2.sum, NS); out.taken = Math.min(out.seats.reduce(function (a, b) { return a + b; }, 0), k >= 1 ? NS : Math.round(NS * soft(k))); },
    stack: function (q, F, t, out) { var L = parts(F, 8).list; if (!L.length || !L.some(function (x) { return x.v > 0; })) { out.too = 1; return; } out.layers = L.map(function (x) { return x.n; }); out.landed = L.filter(function (_, i) { return seqk(q, t.k, i, L.length, 0.45) >= 0.999; }).length; }
  };
  Object.keys(READ9).forEach(function (k) { READ[k] = READ9[k]; });
  // ---- more living blocks, waves 4 and 5: time and rhythm, places and connections (plan steps L10 and L11; the owner's observation 163:
  // "All 56, in waves"). Thirteen more rules of `DRAW` and `READ`; what a block cannot draw with the figures it has is said in one line
  // (`why`), never a broken drawing. Each fixed rule is written once here:
  //   series(F, n)        the figure a month (the whole of every member), the last n months: { v, s, names, keys }; none: the members in turn
  //   ahead(F)            the forecast's fixed rule: a straight line through the last twelve months at most (least squares), three months
  //                       ahead; its range widens by the months' own spread from that line, ± spread × √(1 + h) at h months ahead
  //   apart(P)            the spotlight's outlier rule: each reading put on its own scale (less its mean, over its spread), the member
  //                       farthest from the middle stands apart (the first, on a tie)
  //   quads(P)            where the four corners' lines fall: at the middle member of each reading (the median), so half stand each side
  //   daysTo(F, dd)       the countdown's days: from the last day of the figures' latest month to the date typed (no clock is read)
  var W10 = W13.slice(0, 8), W11 = W13.slice(8);
  function series(F, n) {
    n = n || 12; var m = F.months.length;
    if (m >= 2) { var a = Math.max(0, m - n); return { v: F.tot.v.slice(a), s: F.tot.s.slice(a), names: F.names.slice(a), keys: F.months.slice(a), by: "month" }; }
    var rs = F.rows.slice(0, Math.min(n, 8)); return { v: rs.map(whole), s: rs.map(wsay), names: rs.map(function (r) { return r.n; }), keys: [], by: "row" };
  }
  function poly(pts) { return pts.length ? "M" + pts.map(function (p) { return r1(p[0]) + " " + r1(p[1]); }).join("L") : ""; }
  function along(pts, f) {                                              // a polyline as far as f of its points' way (0 to 1): the points passed and the one reached
    if (pts.length < 2) return pts.slice(); var x = c01(f) * (pts.length - 1), i = Math.floor(x), out = pts.slice(0, i + 1);
    if (i < pts.length - 1 && x > i) out.push([lerp(pts[i][0], pts[i + 1][0], x - i), lerp(pts[i][1], pts[i + 1][1], x - i)]); return out;
  }
  function ahead(F) {
    var S = series(F, 12), y = S.v, m = y.length; if (S.by !== "month" || m < 3) return null;
    var mx = (m - 1) / 2, my = y.reduce(function (a, b) { return a + b; }, 0) / m, sxy = 0, sxx = 0;
    y.forEach(function (v, i) { sxy += (i - mx) * (v - my); sxx += (i - mx) * (i - mx); });
    var b = sxx ? sxy / sxx : 0, a = my - b * mx, rss = y.reduce(function (s, v, i) { var e = v - (a + b * i); return s + e * e; }, 0), sp = Math.sqrt(rss / Math.max(1, m - 2));
    var H = [1, 2, 3].map(function (h) { var c = a + b * (m - 1 + h), w = sp * Math.sqrt(1 + h); return { h: h, lo: r3(c - w), mid: r3(c), hi: r3(c + w) }; });
    return { S: S, slope: r3(b), spread: r3(sp), from: r3(a + b * (m - 1)), H: H };
  }
  function pairs(q, F) {                                                // a scatter's two readings a member: across (the measure), up (`mx[0]`, none: its change from the first month to the last)
    var rows = F.rows.slice(0, q && q.bk === "corners" ? LIM.rows : 8), M = F.more && F.more[0], n = F.months.length;
    if (!M && n < 2) return null;
    return { across: F.m, up: M ? M.m : "Δ " + F.m, own: !!M, list: rows.map(function (r, i) { var U = M ? moreRow(F, 0, r.n) : null; return { n: r.n, i: i, x: whole(r), xs: wsay(r), y: U ? whole(U) : (r.v[n - 1] || 0) - (r.v[0] || 0) }; }) };
  }
  function zs(a) { var m = a.reduce(function (s, x) { return s + x; }, 0) / Math.max(1, a.length), sd = Math.sqrt(a.reduce(function (s, x) { return s + (x - m) * (x - m); }, 0) / Math.max(1, a.length)); return a.map(function (x) { return sd ? (x - m) / sd : 0; }); }
  function apart(P) {
    if (!P || P.list.length < 3) return -1; var zx = zs(P.list.map(function (p) { return p.x; })), zy = zs(P.list.map(function (p) { return p.y; })), best = -1, d0 = -1;
    P.list.forEach(function (p, i) { var d = zx[i] * zx[i] + zy[i] * zy[i]; if (d > d0 + 1e-9) { d0 = d; best = i; } }); return d0 > 0 ? best : -1;
  }
  function median(a) { var b = a.slice().sort(function (x, y) { return x - y; }), n = b.length; return n ? (n % 2 ? b[(n - 1) / 2] : (b[n / 2 - 1] + b[n / 2]) / 2) : 0; }
  function quads(P) { return { x: median(P.list.map(function (p) { return p.x; })), y: median(P.list.map(function (p) { return p.y; })) }; }
  var DD = /^(\d{4})-(\d{2})-(\d{2})$/, MK = /^(\d{4})-(\d{2})$/;
  function daysTo(F, dd) {
    var d = DD.exec(dd || ""), last = MK.exec(F && F.months.length ? F.months[F.months.length - 1] : ""); if (!d || !last) return null;
    return civil(+d[1], +d[2], +d[3]) - civil(+last[1], +last[2] + 1, 1) + 1;      // the latest month's last day is the day before the next month's first
  }
  function civil(y, m, d) {                                            // the days from 1 March of year 0 to a date of the calendar, by arithmetic alone
    y += Math.floor((m - 1) / 12); m = ((m - 1) % 12 + 12) % 12 + 1; if (m <= 2) y--; var era = Math.floor(y / 400), yoe = y - era * 400, mp = (m + 9) % 12, doy = Math.floor((153 * mp + 2) / 5) + d - 1;
    return era * 146097 + yoe * 365 + Math.floor(yoe / 4) - Math.floor(yoe / 100) + doy;
  }
  function ticks(g, out, S, xs, y, z) {                                 // the months (or members) named under their places, as many as there is room for
    var N = S.names.length, room = N > 1 ? Math.abs(xs[1] - xs[0]) : g.bw, every = Math.max(1, Math.ceil((z * 0.6 * 4) / Math.max(1, room)));
    S.names.forEach(function (nm, j) { if (j % every && j !== N - 1) return; out.push({ i: "mo" + j, t: "text", x: xs[j], y: y, v: cut(nm, Math.max(3, room * every / (z * 0.56))), z: z, a: "m", c: "mute" }); });
  }
  var W13D = {
    // a stream that flows: the members' layers through the months, piled about a middle line, the stream running from the left as it plays
    stream: function (q, F, t, g, out) {
      head(g, out, "");
      var n = F.months.length, rows = F.rows.slice(0, 6); if (n < 2 || !rows.length) { why(g, out, "A stream needs months and a grouping."); return; }
      var k = t.k == null || t.flat ? 1 : c01(t.k), z = Math.max(7, g.z * 0.85), lw = Math.min(g.bw * 0.28, g.bw * 0.08 + rows.reduce(function (a, r) { return Math.max(a, r.n.length); }, 4) * z * 0.62), aw = g.bw - lw - g.p * 0.6, bh = g.bh - z * 1.8;
      var tot = F.months.map(function (_, j) { return rows.reduce(function (a, r) { return a + Math.max(0, r.v[j] || 0); }, 0); }), mx = Math.max.apply(null, tot.concat([1e-9])), sc = bh * 0.96 / mx, mid = g.y0 + bh / 2;
      var cw = Math.max(2, aw / n * 0.62 * g.gf), xs = F.months.map(function (_, j) { return g.x0 + cw / 2 + (aw - cw) * j / (n - 1); }), base = tot.map(function (v) { return mid - v * sc / 2; });
      rows.forEach(function (r, i) {
        var lo = base.slice(), hi = base.map(function (b, j) { return b + Math.max(0, r.v[j] || 0) * sc; }); base = hi; g.m = r.n;
        if (t.flat) { xs.forEach(function (x, j) { if (hi[j] - lo[j] > 0.05) out.push({ i: "b" + i + "_" + j, t: "rect", x: x - cw / 2, y: lo[j], w: cw, h: hi[j] - lo[j], c: hue(q, i) }); }); return; }
        var top = along(xs.map(function (x, j) { return [x, lo[j]]; }), k), bot = along(xs.map(function (x, j) { return [x, hi[j]]; }), k);
        out.push({ i: "s" + i, t: "path", d: poly(top.concat(bot.reverse())) + "Z", fl: 1, c: hue(q, i), o: 0.85 });
      });
      g.m = null;
      out.push({ i: "nw", t: "rect", x: g.x0 + aw * k - 0.6, y: g.y0, w: 1.2, h: bh, c: "text", o: k < 1 ? 0.35 : 0 });
      ticks(g, out, { names: F.names }, xs, g.y0 + bh + z * 0.9, z * 0.9);
      legend(g, out, rows.map(function (r, i) { var j = Math.round(k * (n - 1)); return { n: r.n, s: r.s[j] || "", c: hue(q, i) }; }), g.x0 + aw + g.p * 0.6, z);
    },
    // a road with milestones: a winding road, a milestone a month (or a member), the traveller passing each and its figure lighting up
    road: function (q, F, t, g, out) {
      var S = series(F, 8), N = S.v.length; head(g, out, ""); if (N < 2) { why(g, out, "A road needs two months or two members."); return; }
      var k = t.k == null || t.flat ? 1 : c01(t.k), z = Math.max(7, g.z * 0.85), amp = g.bh * 0.17, my = g.y0 + g.bh / 2, pad = z * 2.2;
      var pts = S.v.map(function (_, i) { return [g.x0 + pad + (g.bw - 2 * pad) * i / (N - 1), my + (i % 2 ? amp : -amp)]; }), way = [[g.x0, my + amp * 0.4]].concat(pts, [[g.x0 + g.bw, my + (N % 2 ? -amp : amp) * 0.4]]);
      var at = k * (N - 1), rw = Math.max(4, g.u * 0.07 * g.tk);
      out.push({ i: "rd", t: "path", d: poly(way), c: "track", sw: rw, cap: 1 });
      out.push({ i: "rl", t: "path", d: poly(way), c: "ground", sw: Math.max(0.8, rw * 0.12), dash: 1, o: t.flat ? 0 : 0.9 });
      var done = along(pts, k); if (done.length > 1) out.push({ i: "rp", t: "path", d: poly(done), c: "brand", sw: Math.max(1.5, rw * 0.35), cap: 1, o: 0.9 });
      pts.forEach(function (p, i) {
        var on = at + 1e-6 >= i, pop = on ? (k >= 1 ? 1 : c01((at - i) / 0.35 + 0.35)) : 0, up = i % 2 === 0; g.m = S.by === "row" ? S.names[i] : null;
        out.push({ i: "k" + i, t: "dot", x: p[0], y: p[1], r: rw * 0.62, c: on ? "brand" : "ground", s: "track", sw: 1 });
        var ly = up ? p[1] - rw - z * 1.9 : p[1] + rw + z * 0.9, lw2 = (g.bw - 2 * pad) / (N - 1) * 1.6 / (z * 0.56);
        out.push({ i: (S.by === "row" ? "n" : "mo") + i, t: "text", x: p[0], y: ly, v: cut(S.names[i], Math.max(3, lw2)), z: z * 0.9, a: "m", c: on ? "text" : "mute", b: on ? 1 : 0 });
        if (on) out.push({ i: "v" + i, t: "text", x: p[0], y: ly + z * 1.05, v: S.s[i], z: z * 0.9, a: "m", c: "text", o: c01(pop) });
      });
      g.m = null;
      var tp = done[done.length - 1] || pts[0]; if (!t.flat) out.push({ i: "tr", t: "dot", x: tp[0], y: tp[1], r: rw * 0.85, c: "brand", s: "ground", sw: Math.max(1, rw * 0.18), top: 1 });
    },
    // a heartbeat: a beat a month, each spike as tall as its figure, drawn as the play reaches it; once played a light runs the line again and again
    beat: function (q, F, t, g, out) {
      var S = series(F, 24), N = S.v.length; if (N < 2) { head(g, out, ""); why(g, out, "A heartbeat needs two months or two members."); return; }
      var k = t.k == null || t.flat ? 1 : c01(t.k), z = Math.max(7, g.z * 0.85), mx = Math.max.apply(null, S.v.concat([1e-9])), mn = Math.max(0, Math.min.apply(null, S.v)), j0 = Math.min(N - 1, Math.floor(k * N - 1e-9));
      head(g, out, S.s[Math.max(0, j0)] || "");
      var bh = g.bh - (N <= 12 ? z * 1.8 : 0), base = g.y0 + bh * 0.72, amp = bh * 0.66, sw = g.bw / N, pts = [], peak = 0, ht = function (v) { return amp * (0.2 + 0.8 * c01((v - mn) / (mx - mn || 1))) * (v > 0 ? 1 : 0); };      // each spike from the smallest month up, so close figures still differ
      S.v.forEach(function (v, j) { var x = g.x0 + sw * j, h = ht(v), d = Math.max(1, bh * 0.05); if (v > S.v[peak]) peak = j;
        [[0, 0], [0.32, 0], [0.4, -d], [0.5, h], [0.6, -d * 2], [0.68, 0], [1, 0]].forEach(function (s, x0) { if (j && !x0) return; pts.push([x + sw * s[0], base - s[1]]); }); });
      out.push({ i: "bl", t: "path", d: poly([[g.x0, base], [g.x0 + g.bw, base]]), c: "track", sw: 1 });
      var drawn = along(pts, k); if (drawn.length > 1) out.push({ i: "ln", t: "path", d: poly(drawn), c: "brand", sw: Math.max(1.4, g.u * 0.009 * g.tk), cap: 1 });
      S.v.forEach(function (v, j) { if (j > j0 && k < 1) return; g.m = S.by === "row" ? S.names[j] : null; var x = g.x0 + sw * (j + 0.5), y = base - ht(v);
        if (j === peak || j === N - 1 || N <= 8) out.push({ i: "v" + j, t: "text", x: x, y: y - z * 0.9, v: S.s[j], z: z * 0.85, a: "m", c: j === peak ? "text" : "mute", b: j === peak ? 1 : 0 }); });
      g.m = null;
      if (N <= 12) ticks(g, out, S, S.v.map(function (_, j) { return g.x0 + sw * (j + 0.5); }), g.y0 + bh + z * 0.9, z * 0.85);
      if (!t.flat) { var hd = drawn[drawn.length - 1], run = k >= 1 && t.ms != null, at = run ? frac(t.ms / 1000 / Math.max(1.6, N * 0.35)) : 1, p2 = run ? along(pts, at) : null, pp = run ? p2[p2.length - 1] : hd;
        if (pp && (k < 1 || run)) out.push({ i: "pu", t: "dot", x: pp[0], y: pp[1], r: Math.max(2.2, g.u * 0.016), c: "brand", s: "ground", sw: 1, top: 1, o: run ? Math.min(1, Math.sin(Math.PI * at) * 1.6) : 1 }); }
    },
    // a spiral of years: the months laid round a spiral, a turn a year, each a dot as large as its figure; the same month of each year in a line
    spiral: function (q, F, t, g, out) {
      var S = series(F, LIM.months), N = S.v.length; head(g, out, ""); if (S.by !== "month" || N < 2) { why(g, out, "A spiral needs two months or more."); return; }
      var k = t.k == null || t.flat ? 1 : c01(t.k), z = Math.max(7, g.z * 0.85), R = Math.max(14, Math.min(g.bh / 2, g.bw * 0.3)), cx = g.x0 + R + g.p * 0.4, cy = g.y0 + g.bh / 2, r0 = R * 0.28;
      var mx = Math.max.apply(null, S.v.map(Math.abs).concat([1e-9])), dmax = Math.max(2, Math.min(R * 0.14, (R - r0) / Math.max(1, Math.ceil(N / 12)) * 0.42)), at = k * (N - 1);
      var pos = S.v.map(function (_, i) { var mo = MK.exec(S.keys[i] || ""), turn = mo ? (+mo[2] - 1) / 12 : (i % 12) / 12, a = -Math.PI / 2 + 2 * Math.PI * turn, rr = r0 + (R - r0) * (N > 1 ? i / (N - 1) : 0); return [cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]; });
      if (!t.flat) out.push({ i: "sp", t: "path", d: poly(pos), c: "track", sw: Math.max(0.8, g.u * 0.005 * g.tk) });
      var j0 = Math.min(N - 1, Math.round(at)), best = 0;
      S.v.forEach(function (v, i) { if (v > S.v[best]) best = i; var on = at + 1e-6 >= i; if (!on && !t.flat) return; var pop = t.flat ? 1 : c01((at - i) / 0.6 + 0.3);
        out.push({ i: "d" + i, t: "dot", x: pos[i][0], y: pos[i][1], r: Math.max(1.4, dmax * Math.sqrt(Math.max(0, v) / mx) * pop), c: i === j0 && k < 1 ? "strong" : "brand", o: 0.35 + 0.65 * (i + 1) / N });
        var mo = MK.exec(S.keys[i] || ""); if (i === 0 || (mo && mo[2] === "01")) out.push({ i: "mo" + i, t: "text", x: pos[i][0], y: pos[i][1] - dmax - z * 0.6, v: mo ? mo[1] : S.names[i], z: z * 0.8, a: "m", c: "mute" }); });
      var lx = cx + R + g.p * 1.4, lw = g.x0 + g.bw - lx;
      out.push({ i: "mon", t: "text", x: lx, y: cy - z * 1.4, v: cut(S.names[j0] || "", lw / (z * 0.6)), z: z, a: "l", c: "mute" });
      out.push({ i: "fig", t: "text", x: lx, y: cy, v: S.s[j0] || "", z: Math.min(z * 1.8, lw / Math.max(3, String(S.s[j0] || "").length) / 0.62), a: "l", c: "text", b: 1 });
      if (k >= 1 || t.flat) out.push({ i: "rv" + best, t: "text", x: lx, y: cy + z * 1.6, v: cut("▲ " + S.names[best] + "  " + S.s[best], lw / (z * 0.56)), z: z * 0.9, a: "l", c: "text" });
    },
    // a countdown: what is left to the target counts down to what remains; a ring closes as the figure comes; with a date, the days left
    cdown: function (q, F, t, g, out) {
      head(g, out, ""); var V = F.all.v; if (!(V > 0) && !(target(q, F) > 0)) { why(g, out, "A countdown needs a figure to count."); return; }
      var k = t.k == null || t.flat ? 1 : soft(c01(t.k)), tg = target(q, F), left = Math.max(0, r3(tg - V)), cur = tg - (tg - left) * k, f = c01(tg > 0 ? (tg - cur) / tg : 0), z = g.z;
      var R = Math.max(12, Math.min(g.bh / 2 * 0.92, g.bw * 0.22)), cx = g.x0 + R + g.p * 0.3, cy = g.y0 + g.bh / 2, sw = Math.max(3, R * 0.16 * g.tk);
      if (t.flat) { out.push({ i: "gt", t: "rect", x: cx - R, y: cy + R * 0.7, w: 2 * R, h: sw, r: sw / 2, c: "track" }); out.push({ i: "gf", t: "rect", x: cx - R, y: cy + R * 0.7, w: Math.max(sw, 2 * R * f), h: sw, r: sw / 2, c: left ? "brand" : "ok" }); }
      else { out.push({ i: "gt", t: "dot", x: cx, y: cy, r: R - sw / 2, c: "track", ol: 1, sw: sw }); if (f > 0.002) out.push({ i: "gf", t: "path", d: circ(cx, cy, R - sw / 2, f), c: left ? "brand" : "ok", sw: sw, cap: 1 }); }
      var fs = like(F.all.v ? [F.all.s] : [String(tg)], [F.all.v || tg], cur), fz = Math.max(8, Math.min(R * 0.62, (2 * R - 2 * sw) / Math.max(3, String(fs).length) / 0.6));
      out.push({ i: "fig", t: "text", x: cx, y: cy - fz * 0.12, v: fs, z: fz, a: "m", c: "text", b: 1 });
      out.push({ i: "tg2", t: "text", x: cx, y: cy + fz * 0.72, v: left || k < 1 ? "to go" : "Reached", z: Math.max(7, z * 0.85), a: "m", c: left || k < 1 ? "mute" : "ok", tr: 1 });
      var lx = cx + R + g.p * 1.4, lw = g.x0 + g.bw - lx, dl = daysTo(F, q.dd);
      out.push({ i: "pc", t: "text", x: lx, y: cy - z * 1.3, v: Math.round(f * 100) + "%", z: z * 1.4, a: "l", c: "text", b: 1 });
      out.push({ i: "tw", t: "text", x: lx, y: cy + z * 0.2, v: "Target", z: z * 0.85, a: "l", c: "mute", tr: 1 });
      out.push({ i: "tv", t: "text", x: lx, y: cy + z * 1.3, v: cut(like(F.all.v ? [F.all.s] : [String(tg)], [F.all.v || tg], tg), lw / (z * 0.6)), z: z, a: "l", c: "text" });
      if (dl != null) { out.push({ i: "dy", t: "text", x: lx, y: cy + z * 2.9, v: String(Math.max(0, dl)), z: z * 1.1, a: "l", c: dl < 0 ? "bad" : "text", b: 1 }); out.push({ i: "dw", t: "text", x: lx + (String(Math.max(0, dl)).length + 1) * z * 0.66, y: cy + z * 2.9, v: dl < 0 ? "days past" : "days left", z: z * 0.85, a: "l", c: "mute", tr: 1 }); }
    },
    // stairs to a goal: a stair a month (or a member), each as high as all so far; the goal's line at the top, a climber on the last stair reached
    stairs: function (q, F, t, g, out) {
      var S = series(F, 12), N = S.v.length; head(g, out, ""); var cum = runOf(S.v), c = cum[N - 1] || 0, hi = Math.max.apply(null, cum.concat([0])); if (!(hi > 0)) { why(g, out, "Stairs need figures to climb."); return; }
      var tg = q.tg > 0 ? q.tg : nice(c * 1.1), z = Math.max(7, g.z * 0.85), bh = g.bh - z * 1.8, top = Math.max(tg, hi), sw = g.bw * 0.86 / N, gap = sw * 0.08 * g.gx, base = g.y0 + bh, shown = 0, sc = bh * 0.86 / top;
      var gy = base - tg * sc; out.push({ i: "gl", t: "path", d: poly([[g.x0, gy], [g.x0 + g.bw, gy]]), c: c >= tg ? "ok" : "text", sw: 1, dash: 1, o: 0.7 });
      out.push({ i: "gw", t: "text", x: g.x0 + g.bw, y: gy - z * 0.7, v: "Goal", z: z * 0.85, a: "r", c: "mute", tr: 1 });
      out.push({ i: "gv", t: "text", x: g.x0 + g.bw, y: gy + z * 0.75, v: like(S.s, S.v, tg), z: z * 0.9, a: "r", c: c >= tg ? "ok" : "text", b: 1 });
      S.v.forEach(function (v, i) {
        var p = seqk(q, t.k, i, N, 0.4); if (p <= 0.01) return; if (p >= 0.999) shown = i + 1; var h = Math.max(1, cum[i] * sc * p), x = g.x0 + i * sw; g.m = S.by === "row" ? S.names[i] : null;
        out.push({ i: "b" + i, t: "rect", x: x + gap / 2, y: base - h, w: sw - gap, h: h, r: Math.min(g.u * 0.015, sw / 4), c: cum[i] >= tg ? "ok" : "brand", o: 0.45 + 0.55 * (i + 1) / N });
      });
      g.m = null;
      ticks(g, out, S, S.v.map(function (_, i) { return g.x0 + (i + 0.5) * sw; }), base + z * 0.9, z * 0.85);
      var j = Math.max(0, (shown || 1) - 1), hy = base - Math.max(0, cum[j]) * sc;
      out.push({ i: "cv", t: "text", x: g.x0 + (j + 0.5) * sw, y: hy - z * 2.1, v: like(S.s, S.v, cum[j]), z: z, a: "m", c: "text", b: 1, o: shown ? 1 : 0 });
      if (shown) out.push({ i: "cl", t: "dot", x: g.x0 + (j + 0.5) * sw, y: hy - z * 0.7, r: z * 0.55, c: cum[j] >= tg ? "ok" : "brand", s: "ground", sw: 1, top: 1 });
    },
    // a sand timer: the target in the upper glass, the figure fallen to the lower, a thin stream falling while it plays
    sand: function (q, F, t, g, out) {
      head(g, out, ""); var V = Math.max(0, F.all.v), tg = target(q, F); if (!(tg > 0)) { why(g, out, "A sand timer needs a figure to count."); return; }
      var k = t.k == null || t.flat ? 1 : soft(c01(t.k)), f = c01(V / tg), e = f * k, z = g.z, H = g.bh * 0.96, W = Math.max(12, Math.min(H * 0.62, g.bw * 0.34)), cx = g.x0 + W / 2 + g.p * 0.3, y0 = g.y0 + (g.bh - H) / 2, my = y0 + H / 2, nk = W * 0.07, cap = Math.max(2, H * 0.035);
      out.push({ i: "c0", t: "rect", x: cx - W / 2 - cap, y: y0 - cap, w: W + 2 * cap, h: cap, r: cap / 2, c: "text", o: 0.75 });
      out.push({ i: "c1", t: "rect", x: cx - W / 2 - cap, y: y0 + H, w: W + 2 * cap, h: cap, r: cap / 2, c: "text", o: 0.75 });
      out.push({ i: "gl", t: "path", d: poly([[cx - W / 2, y0], [cx + W / 2, y0], [cx + nk, my], [cx + W / 2, y0 + H], [cx - W / 2, y0 + H], [cx - nk, my], [cx - W / 2, y0]]), c: "mute", sw: Math.max(1, g.u * 0.005 * g.tk) });
      var SL = 14, sh = (H / 2 - cap) / SL, half = function (d) { return nk + (W / 2 - nk) * d; };      // the glass's half width at d of the way from the neck (0) to a cap (1)
      for (var s = 0; s < SL; s++) {
        var d0 = (s + 0.5) / SL, w1 = half(1 - d0) * 2 - sh * 0.5, low = (s + 1) / SL <= e + 1e-9 || (e > 0 && s === 0 && e * SL >= 0.5), upp = (s + 1) / SL <= (1 - e) + 1e-9;
        if (low) out.push({ i: "lo" + s, t: "rect", x: cx - w1 / 2, y: y0 + H - (s + 1) * sh, w: w1, h: sh * 0.92, c: "brand", o: 0.9 });
        if (upp) out.push({ i: "up" + s, t: "rect", x: cx - (half(d0) * 2 - sh * 0.5) / 2, y: my - (s + 1) * sh, w: half(d0) * 2 - sh * 0.5, h: sh * 0.92, c: "brand", o: 0.35 });
      }
      if (!t.flat && k > 0.01 && k < 0.999 && e < 1) out.push({ i: "fl", t: "rect", x: cx - Math.max(0.6, nk * 0.25), y: my, w: Math.max(1.2, nk * 0.5), h: Math.max(0, H / 2 - e * (H / 2 - cap)), c: "brand", o: 0.8 });
      var lx = cx + W / 2 + g.p * 1.6, lw = g.x0 + g.bw - lx, fs = allSay(F, k);
      out.push({ i: "fig", t: "text", x: lx, y: my - z * 1.2, v: fs, z: Math.max(8, Math.min(z * 2, lw / Math.max(3, String(fs).length) / 0.62)), a: "l", c: "text", b: 1 });
      out.push({ i: "pc", t: "text", x: lx, y: my + z * 0.6, v: Math.round(e * 100) + "%", z: z * 1.1, a: "l", c: f >= 1 ? "ok" : "text", b: 1 });
      out.push({ i: "tw", t: "text", x: lx + (String(Math.round(e * 100)).length + 2) * z * 0.7, y: my + z * 0.6, v: "of the target", z: z * 0.85, a: "l", c: "mute", tr: 1 });
      out.push({ i: "tv", t: "text", x: lx, y: my + z * 1.9, v: cut(like([F.all.s], [F.all.v || 1], tg), lw / (z * 0.6)), z: z * 0.9, a: "l", c: "mute" });
    },
    // a forecast that opens: the months drawn first, then a cone opens past the last one by the fixed rule of `ahead`, its range said in words
    cone: function (q, F, t, g, out) {
      var A = ahead(F); head(g, out, ""); if (!A) { why(g, out, "A forecast needs three months or more."); return; }
      var S = A.S, N = S.v.length, k = t.k == null || t.flat ? 1 : c01(t.k), z = Math.max(7, g.z * 0.85), rw = Math.min(g.bw * 0.3, z * 11), aw = g.bw - rw, bh = g.bh - z * 1.8;
      var all = S.v.concat(A.H.map(function (h) { return h.lo; }), A.H.map(function (h) { return h.hi; })), lo = Math.min.apply(null, all.concat([0])), hi = Math.max.apply(null, all.concat([1e-9])), sy = function (v) { return g.y0 + bh - (v - lo) / (hi - lo || 1) * bh * 0.94; };
      var X = function (i) { return g.x0 + aw * i / (N + 2); }, past = S.v.map(function (v, i) { return [X(i), sy(v)]; }), e1 = t.flat ? 1 : c01(k / 0.55), e2 = t.flat ? 1 : soft(c01((k - 0.55) / 0.45));
      out.push({ i: "ax", t: "path", d: poly([[g.x0, g.y0 + bh], [g.x0 + aw, g.y0 + bh]]), c: "track", sw: 1 });
      var drawn = along(past, e1); if (drawn.length > 1) out.push({ i: "ln", t: "path", d: poly(drawn), c: "brand", sw: Math.max(1.4, g.u * 0.009 * g.tk), cap: 1 });
      past.forEach(function (p, i) { if (i / Math.max(1, N - 1) <= e1 + 1e-6) out.push({ i: "d" + i, t: "dot", x: p[0], y: p[1], r: Math.max(1.4, g.u * 0.01), c: "brand" }); });
      var L = past[N - 1], H = A.H.map(function (h) { var hx = lerp(L[0], X(N - 1 + h.h), e2); return { x: hx, lo: lerp(L[1], sy(h.lo), e2), mid: lerp(L[1], sy(h.mid), e2), hi: lerp(L[1], sy(h.hi), e2) }; });
      if (e2 > 0.01) {
        if (t.flat) H.forEach(function (h, i) { out.push({ i: "r" + i, t: "rect", x: h.x - z * 0.5, y: h.hi, w: z, h: Math.max(1, h.lo - h.hi), r: z * 0.2, c: "brand", o: 0.3 }); });
        else out.push({ i: "cn", t: "path", d: poly([L].concat(H.map(function (h) { return [h.x, h.hi]; }), H.slice().reverse().map(function (h) { return [h.x, h.lo]; }))) + "Z", fl: 1, c: "brand", o: 0.18 });
        out.push({ i: "fm", t: "path", d: poly([L].concat(H.map(function (h) { return [h.x, h.mid]; }))), c: "brand", sw: Math.max(1.2, g.u * 0.007 * g.tk), dash: 1 });
        H.forEach(function (h, i) { out.push({ i: "fh" + i, t: "text", x: X(N + i), y: g.y0 + bh + z * 0.9, v: "+" + (i + 1), z: z * 0.85, a: "m", c: "mute", o: e2 }); });
      }
      ticks(g, out, { names: [S.names[0], S.names[N - 1]] }, [X(0), X(N - 1)], g.y0 + bh + z * 0.9, z * 0.85);
      var lx = g.x0 + aw + g.p * 0.8, last = A.H[2], ls = function (v) { return like(S.s, S.v, v); };
      out.push({ i: "rw", t: "text", x: lx, y: g.y0 + bh * 0.35, v: "Likely between", z: z * 0.85, a: "l", c: "mute", tr: 1, o: e2 });
      out.push({ i: "rv", t: "text", x: lx, y: g.y0 + bh * 0.35 + z * 1.4, v: cut(ls(last.lo) + " –", (rw - g.p) / (z * 0.6)), z: z, a: "l", c: "text", b: 1, o: e2 });
      out.push({ i: "rv2", t: "text", x: lx, y: g.y0 + bh * 0.35 + z * 2.6, v: cut(ls(last.hi), (rw - g.p) / (z * 0.6)), z: z, a: "l", c: "text", b: 1, o: e2 });
      out.push({ i: "rm", t: "text", x: lx, y: g.y0 + bh * 0.35 + z * 4, v: cut("≈ " + ls(last.mid), (rw - g.p) / (z * 0.6)), z: z * 0.9, a: "l", c: "mute", o: e2 });
    },
    // a radar that breathes: a spoke a member, the shape grown out to each figure; once played it breathes, a little larger and smaller
    web: function (q, F, t, g, out) {
      var rows = F.rows.slice(0, 8), N = rows.length; head(g, out, ""); if (N < 3) { why(g, out, "A radar needs three members or more."); return; }
      var k = t.k == null || t.flat ? 1 : soft(c01(t.k)), z = Math.max(7, g.z * 0.85), R = Math.max(12, Math.min(g.bh / 2 - z * 1.6, g.bw / 2 - z * 6)), cx = g.x0 + g.bw / 2, cy = g.y0 + g.bh / 2;
      var mx = Math.max.apply(null, rows.map(function (r) { return Math.max(0, whole(r)); }).concat([1e-9])), br = !t.flat && k >= 1 && t.ms != null ? 1 + 0.035 * Math.sin(t.ms / 1000 * 2 * Math.PI / 3) : 1;
      var ang = function (i) { return -Math.PI / 2 + 2 * Math.PI * i / N; }, at = function (i, rr) { return [cx + Math.cos(ang(i)) * rr, cy + Math.sin(ang(i)) * rr]; };
      [0.5, 1].forEach(function (f, j) { var ring = rows.map(function (_, i) { return at(i, R * f); }); out.push({ i: "rg" + j, t: "path", d: poly(ring.concat([ring[0]])), c: "track", sw: 1 }); });
      rows.forEach(function (_, i) { out.push({ i: "sk" + i, t: "path", d: poly([[cx, cy], at(i, R)]), c: "track", sw: 1 }); });
      var pts = rows.map(function (r, i) { return at(i, R * Math.max(0, whole(r)) / mx * k * br); });
      if (!t.flat) out.push({ i: "ar", t: "path", d: poly(pts) + "Z", fl: 1, c: "brand", o: 0.22 });
      out.push({ i: "ol", t: "path", d: poly(pts.concat([pts[0]])), c: "brand", sw: Math.max(1.4, g.u * 0.009 * g.tk) });
      rows.forEach(function (r, i) {
        g.m = r.n; out.push({ i: "d" + i, t: "dot", x: pts[i][0], y: pts[i][1], r: Math.max(1.6, g.u * 0.012), c: "brand" });
        var lp = at(i, R + z * 1.2), cs = Math.cos(ang(i)), al = Math.abs(cs) < 0.3 ? "m" : cs > 0 ? "l" : "r", dy = Math.sin(ang(i)) < -0.5 ? -z * 0.5 : Math.sin(ang(i)) > 0.5 ? z * 0.5 : 0;
        out.push({ i: "n" + i, t: "text", x: lp[0], y: lp[1] + dy, v: cut(r.n, 12), z: z * 0.9, a: al, c: "text", b: 1 });
        out.push({ i: "v" + i, t: "text", x: lp[0], y: lp[1] + dy + z * 1.05, v: wsay(r), z: z * 0.85, a: al, c: "mute", o: k });
      });
      g.m = null;
    },
    // dots under a spotlight: each member a dot, across its figure and up a second; then the lights go down on all but the one that stands apart
    spotlit: function (q, F, t, g, out) {
      var P = pairs(q, F); head(g, out, ""); if (!P || P.list.length < 2) { why(g, out, "A scatter needs a second measure or two months."); return; }
      var L = P.list, N = L.length, k = t.k == null || t.flat ? 1 : c01(t.k), z = Math.max(7, g.z * 0.85), out1 = apart(P), lit = t.flat || k >= 0.62 ? (t.flat ? 1 : soft(c01((k - 0.62) / 0.3))) : 0;
      var xs = L.map(function (p) { return p.x; }), ys = L.map(function (p) { return p.y; }), x0 = Math.min.apply(null, xs.concat([0])), x1 = Math.max.apply(null, xs), y0 = Math.min.apply(null, ys.concat([0])), y1 = Math.max.apply(null, ys);
      var lx = g.x0 + z * 1.6, by = g.y0 + g.bh - z * 1.6, aw = g.bw - z * 2.6, ah = g.bh - z * 2.4, X = function (v) { return lx + (v - x0) / (x1 - x0 || 1) * aw * 0.92 + aw * 0.04; }, Y = function (v) { return by - (v - y0) / (y1 - y0 || 1) * ah * 0.9 - ah * 0.05; };
      out.push({ i: "ax", t: "path", d: poly([[lx, g.y0], [lx, by], [lx + aw, by]]), c: "track", sw: 1 });
      out.push({ i: "xa", t: "text", x: lx + aw, y: by + z * 0.95, v: cut("→ " + P.across, aw / (z * 0.6)), z: z * 0.85, a: "r", c: "mute" });
      out.push({ i: "ya", t: "text", x: lx - z * 0.4, y: g.y0 + z * 0.1, v: cut("↑ " + P.up, aw / 2 / (z * 0.6)), z: z * 0.85, a: "l", c: "mute" });
      L.forEach(function (p, i) {
        var e = seqk(q, t.k, i, N, 0.5) * c01(k / 0.62 + 0.001), px = lerp(lx + aw / 2, X(p.x), t.flat ? 1 : soft(c01(e))), py = lerp(by - ah / 2, Y(p.y), t.flat ? 1 : soft(c01(e))), me = i === out1, dim = me ? 1 : 1 - 0.65 * lit; if (e <= 0.01) return;
        g.m = p.n; out.push({ i: "d" + i, t: "dot", x: px, y: py, r: Math.max(2, g.u * 0.02), c: "brand", o: dim * c01(e * 1.4) });
        if (me && lit > 0.01) { out.push({ i: "sl", t: "dot", x: px, y: py, r: Math.max(5, g.u * 0.05) * (0.6 + 0.4 * lit), c: "brand", ol: 1, sw: Math.max(1.2, g.u * 0.006), o: lit, top: 1 }); out.push({ i: "sw", t: "text", x: Math.min(px + g.u * 0.07, g.x0 + g.bw - z * 4), y: py - z * 1.1, v: "Stands apart", z: z * 0.85, a: "l", c: "mute", tr: 1, o: lit }); }
        out.push({ i: "n" + i, t: "text", x: px + g.u * 0.03 + 2, y: py + (me ? z * 0.2 : 0), v: cut(p.n, 12), z: z * (me ? 1 : 0.85), a: "l", c: "text", b: me ? 1 : 0, o: me ? 1 : dim * c01(e * 1.4) });
      });
      g.m = null;
    },
    // a grid that lights up: a row a member, a column a month, the months lit one after another, each cell as strong as its figure
    lights: function (q, F, t, g, out) {
      var n0 = F.months.length, a0 = Math.max(0, n0 - 12), n = n0 - a0, rows = F.rows.slice(0, 8), R = rows.length; if (n < 2 || !R) { head(g, out, ""); why(g, out, "A grid needs months and a grouping."); return; }
      var k = t.k == null || t.flat ? 1 : c01(t.k), at = k * (n - 1), z = Math.max(7, Math.min(g.z * 0.85, g.bh / (R + 1.6) * 0.5)), j0 = Math.min(n - 1, Math.round(at));
      head(g, out, F.names[a0 + j0] || "");
      var mx = Math.max.apply(null, rows.map(function (r) { return Math.max.apply(null, r.v.slice(a0).map(function (v) { return Math.max(0, v); }).concat([0])); }).concat([1e-9])), nw = Math.min(g.bw * 0.24, rows.reduce(function (a, r) { return Math.max(a, r.n.length); }, 3) * z * 0.6 + 6);
      var cw = (g.bw - nw) / n, ch = (g.bh - z * 1.6) / R, gp = Math.max(1, Math.min(cw, ch) * 0.1 * g.gx), y1 = g.y0 + z * 1.6;
      F.names.slice(a0).forEach(function (nm, j) { if (n > 8 && j % 2 && j !== n - 1) return; out.push({ i: "mo" + j, t: "text", x: g.x0 + nw + (j + 0.5) * cw, y: g.y0 + z * 0.7, v: cut(nm, Math.max(3, cw * (n > 8 ? 2 : 1) / (z * 0.56))), z: z * 0.85, a: "m", c: j === j0 ? "text" : "mute", b: j === j0 ? 1 : 0 }); });
      rows.forEach(function (r, i) {
        g.m = r.n; var y = y1 + i * ch;
        out.push({ i: "n" + i, t: "text", x: g.x0 + nw - 6, y: y + ch / 2, v: cut(r.n, (nw - 6) / (z * 0.6)), z: z, a: "r", c: "text" });
        r.v.slice(a0).forEach(function (v, j) { var on = at + 1e-6 >= j, pop = t.flat ? 1 : c01((at - j) / 0.5 + 0.2);
          out.push({ i: "c" + i + "_" + j, t: "rect", x: g.x0 + nw + j * cw + gp / 2, y: y + gp / 2, w: cw - gp, h: ch - gp, r: Math.min(cw, ch) * 0.12, c: on ? "brand" : "track", o: on ? (0.12 + 0.88 * Math.max(0, v) / mx) * pop : 0.5 }); });
      });
      g.m = null;
    },
    // four corners: each member a dot, across its figure and up a second; the two lines at the middle member of each, the corners counted
    corners: function (q, F, t, g, out) {
      var P = pairs(q, F); head(g, out, ""); if (!P || P.list.length < 2) { why(g, out, "Four corners need a second measure or two months."); return; }
      var L = P.list, N = L.length, Q = quads(P), k = t.k == null || t.flat ? 1 : c01(t.k), z = Math.max(7, g.z * 0.85), own = q.pl || q.hi || q.mc || q.cr;
      var xs = L.map(function (p) { return p.x; }), ys = L.map(function (p) { return p.y; }), x0 = Math.min.apply(null, xs), x1 = Math.max.apply(null, xs), y0 = Math.min.apply(null, ys), y1 = Math.max.apply(null, ys);
      var lx = g.x0 + z * 1.2, by = g.y0 + g.bh - z * 1.5, aw = g.bw - z * 1.4, ah = g.bh - z * 1.7, X = function (v) { return lx + aw * (0.06 + 0.88 * (v - x0) / (x1 - x0 || 1)); }, Y = function (v) { return by - ah * (0.06 + 0.88 * (v - y0) / (y1 - y0 || 1)); };
      var e0 = t.flat ? 1 : soft(c01(k / 0.25)), qx = X(Q.x), qy = Y(Q.y), cnt = [0, 0, 0, 0];
      out.push({ i: "qx", t: "path", d: poly([[qx, by - (by - (by - ah)) * e0], [qx, by]]), c: "text", sw: 1, o: 0.45 });
      out.push({ i: "qy", t: "path", d: poly([[lx, qy], [lx + aw * e0, qy]]), c: "text", sw: 1, o: 0.45 });
      L.forEach(function (p) { cnt[(p.y >= Q.y ? 0 : 2) + (p.x >= Q.x ? 0 : 1)]++; });      // 0 high·high, 1 low·high, 2 high·low, 3 low·low (across·up)
      [["High · high", lx + aw, by - ah + z * 0.6, "r"], ["Low · high", lx + z * 0.2, by - ah + z * 0.6, "l"], ["High · low", lx + aw, by - z * 0.5, "r"], ["Low · low", lx + z * 0.2, by - z * 0.5, "l"]].forEach(function (c, i) {
        out.push({ i: "qw" + i, t: "text", x: c[1], y: c[2], v: c[0], z: z * 0.8, a: c[3], c: "mute", tr: 1, o: e0 });
        out.push({ i: "qn" + i, t: "text", x: c[1], y: c[2] + z * 1.1 * (i < 2 ? 1 : -1), v: String(cnt[i]), z: z * 1.1, a: c[3], c: "text", b: 1, o: e0 * 0.8 }); });
      out.push({ i: "xa", t: "text", x: (lx + qx) / 2, y: by + z * 0.95, v: cut("→ " + P.across, aw / 2 / (z * 0.6)), z: z * 0.85, a: "m", c: "mute" });
      out.push({ i: "ya", t: "text", x: lx - z * 0.4, y: (by + qy) / 2, v: "↑", z: z, a: "r", c: "mute" });
      L.forEach(function (p, i) {
        var e = t.flat ? 1 : soft(c01(seqk(q, c01((k - 0.2) / 0.8), i, N, 0.5))); if (k < 0.2 && !t.flat) return; var qi = (p.y >= Q.y ? 0 : 2) + (p.x >= Q.x ? 0 : 1), px = lerp(qx, X(p.x), e), py = lerp(qy, Y(p.y), e);
        g.m = p.n; out.push({ i: "d" + i, t: "dot", x: px, y: py, r: Math.max(2, g.u * 0.018), c: own ? "brand" : qi === 0 ? "ok" : qi === 3 ? "bad" : "brand", o: c01(e * 1.5) });
        if (N <= 8) out.push({ i: "n" + i, t: "text", x: px + g.u * 0.025 + 2, y: py, v: cut(p.n, 10), z: z * 0.8, a: "l", c: "text", o: c01(e * 1.5) });
      });
      g.m = null;
    },
    // moons in orbit: the whole as a planet in the middle, each member a moon as large as its figure, the largest nearest; once out they keep turning
    moons: function (q, F, t, g, out) {
      var P2 = parts(F, 6), L = P2.list; head(g, out, ""); if (!L.length || !(P2.sum > 0)) { why(g, out, "Moons need a grouping's figures."); return; }
      var k = t.k == null || t.flat ? 1 : soft(c01(t.k)), z = Math.max(7, g.z * 0.85), lw = Math.min(g.bw * 0.4, (L.reduce(function (a, x) { return Math.max(a, x.n.length); }, 4) + 9) * z * 0.62), aw = g.bw - lw - g.p;
      var R = Math.max(14, Math.min(g.bh / 2, aw / 2) * 0.96), cx = g.x0 + aw / 2, cy = g.y0 + g.bh / 2, pr = R * 0.24, mx = Math.max.apply(null, L.map(function (x) { return x.v; })), order = L.map(function (x, i) { return i; }).sort(function (a, b) { return L[b].v - L[a].v || a - b; });
      var spin = !t.flat && k >= 1 && t.ms != null ? t.ms / 1000 : 0;
      out.push({ i: "pl", t: "dot", x: cx, y: cy, r: pr, c: "brand" });
      var ps = allSay(F); out.push({ i: "fig", t: "text", x: cx, y: cy, v: ps, z: Math.max(7, Math.min(z * 1.2, pr * 2 * 0.86 / Math.max(3, String(ps).length) / 0.6)), a: "m", c: "white", b: 1 });
      order.forEach(function (m, rk) {
        var x = L[m], orb = pr + (R - pr) * (rk + 1) / L.length, mr = Math.max(2, Math.min((R - pr) / L.length * 0.85, R * 0.16) * Math.sqrt(x.v / mx)), a = -Math.PI / 2 + rk * 2.4 + (1 - k) * -1.6 + spin * 0.9 / (1 + rk * 0.5);
        out.push({ i: "o" + rk, t: "dot", x: cx, y: cy, r: orb, c: "track", ol: 1, sw: 1, o: k });
        g.m = x.n; out.push({ i: "m" + m, t: "dot", x: cx + Math.cos(a) * orb * k, y: cy + Math.sin(a) * orb * k, r: mr, c: hue(q, m), top: 1 });
      });
      g.m = null;
      legend(g, out, L.map(function (x, m) { return { n: x.n, s: x.s, p: Math.round(x.f * 100) + "%", c: hue(q, m) }; }), cx + R + g.p * 1.2, z);
    }
  };
  Object.keys(W13D).forEach(function (k) { DRAW[k] = W13D[k]; });
  var READ13 = {
    stream: function (q, F, t, out) { var n = F.months.length, rows = F.rows.slice(0, 6); if (n < 2 || !rows.length) { out.too = 1; return; } var k = t.k == null ? 1 : c01(t.k); out.layers = rows.map(function (r) { return r.n; }); out.month = F.names[Math.round(k * (n - 1))] || ""; out.across = r3(k); },
    road: function (q, F, t, out) { var S = series(F, 8); if (S.v.length < 2) { out.too = 1; return; } var k = t.k == null ? 1 : c01(t.k); out.stones = S.names.slice(); out.passed = Math.floor(k * (S.v.length - 1) + 1e-6) + 1; out.by = S.by; out.month = ""; },
    beat: function (q, F, t, out) { var S = series(F, 24), N = S.v.length; if (N < 2) { out.too = 1; return; } var k = t.k == null ? 1 : c01(t.k), pk = 0; S.v.forEach(function (v, j) { if (v > S.v[pk]) pk = j; }); out.beats = N; out.at = Math.min(N, Math.floor(k * N + 1e-6)); out.peak = S.names[pk]; out.month = ""; },
    spiral: function (q, F, t, out) { var S = series(F, LIM.months), N = S.v.length; if (S.by !== "month" || N < 2) { out.too = 1; return; } var k = t.k == null ? 1 : c01(t.k), b = 0; S.v.forEach(function (v, i) { if (v > S.v[b]) b = i; }); out.shown = Math.floor(k * (N - 1) + 1e-6) + 1; out.turns = r3(N / 12); out.best = S.names[b]; out.month = S.names[Math.min(N - 1, Math.round(k * (N - 1)))]; },
    cdown: function (q, F, t, out) { var tg = target(q, F); if (!(F.all.v > 0) && !(tg > 0)) { out.too = 1; return; } var k = t.k == null ? 1 : soft(c01(t.k)), left = Math.max(0, r3(tg - F.all.v)); out.target = tg; out.left = r3(left); out.now = r3(tg - (tg - left) * k); out.days = daysTo(F, q.dd); out.month = ""; },
    stairs: function (q, F, t, out) { var S = series(F, 12), N = S.v.length; var cum = runOf(S.v), c = cum[N - 1] || 0; if (!(Math.max.apply(null, cum.concat([0])) > 0)) { out.too = 1; return; } out.goal = q.tg > 0 ? q.tg : nice(c * 1.1); out.cum = cum.map(r3); out.climbed = S.v.filter(function (_, i) { return seqk(q, t.k, i, N, 0.4) >= 0.999; }).length; out.reached = c >= out.goal; out.month = ""; },
    sand: function (q, F, t, out) { var tg = target(q, F); if (!(tg > 0)) { out.too = 1; return; } var k = t.k == null ? 1 : soft(c01(t.k)); out.target = tg; out.fill = r3(c01(Math.max(0, F.all.v) / tg) * k); out.month = ""; },
    cone: function (q, F, t, out) { var A = ahead(F); if (!A) { out.too = 1; return; } var k = t.k == null ? 1 : c01(t.k); out.slope = A.slope; out.spread = A.spread; out.ahead = A.H.map(function (h) { return [h.lo, h.mid, h.hi]; }); out.open = r3(soft(c01((k - 0.55) / 0.45))); out.month = ""; },
    web: function (q, F, t, out) { var rows = F.rows.slice(0, 8); if (rows.length < 3) { out.too = 1; return; } var k = t.k == null ? 1 : soft(c01(t.k)); out.axes = rows.map(function (r) { return r.n; }); out.grown = r3(k); out.month = ""; },
    spotlit: function (q, F, t, out) { var P = pairs(q, F); if (!P || P.list.length < 2) { out.too = 1; return; } var i = apart(P), k = t.k == null ? 1 : c01(t.k); out.across = P.across; out.up = P.up; out.at = P.list.map(function (p) { return [p.n, r3(p.x), r3(p.y)]; }); out.apart = i >= 0 ? P.list[i].n : ""; out.lit = k >= 0.62; out.month = ""; },
    lights: function (q, F, t, out) { var n0 = F.months.length, a0 = Math.max(0, n0 - 12), n = n0 - a0, rows = F.rows.slice(0, 8); if (n < 2 || !rows.length) { out.too = 1; return; } var k = t.k == null ? 1 : c01(t.k), hot = null, hv = -Infinity; rows.forEach(function (r) { r.v.slice(a0).forEach(function (v, j) { if (v > hv) { hv = v; hot = [r.n, F.names[a0 + j]]; } }); }); out.rows = rows.map(function (r) { return r.n; }); out.lit = Math.floor(k * (n - 1) + 1e-6) + 1; out.of = n; out.hot = hot; out.month = F.names[a0 + Math.min(n - 1, Math.round(k * (n - 1)))] || ""; },
    corners: function (q, F, t, out) { var P = pairs(q, F); if (!P || P.list.length < 2) { out.too = 1; return; } var Q = quads(P), c = [0, 0, 0, 0]; P.list.forEach(function (p) { c[(p.y >= Q.y ? 0 : 2) + (p.x >= Q.x ? 0 : 1)]++; }); out.lines = [r3(Q.x), r3(Q.y)]; out.counts = c; out.across = P.across; out.up = P.up; out.month = ""; },
    moons: function (q, F, t, out) { var P2 = parts(F, 6); if (!P2.list.length || !(P2.sum > 0)) { out.too = 1; return; } var k = t.k == null ? 1 : soft(c01(t.k)); out.moons = P2.list.slice().sort(function (a, b) { return b.v - a.v || a.i - b.i; }).map(function (x) { return x.n; }); out.out = r3(k); out.month = ""; }
  };
  Object.keys(READ13).forEach(function (k) { READ[k] = READ13[k]; });
  // ---- abilities across every living block (plan step LO2, first part; the owner's observation 163, the fifth batch: "Bring a chart to
  // life" (one click turns a chart into its living block and back), "Blocks that listen", "Suit the figures first" (the gallery ranks the
  // blocks that fit the figures and says why another cannot be used), "Compare, small form, says itself" (a compare switch on any block,
  // a compact form for small tiles, a plain sentence under each block)). Pure rules; the screens ask them.
  //   alive(d, about)       the living block a chart's description becomes, for every form (step LB-I; "" for no description): by its form, its groupings and whether there are months
  //   chartOf(q)            the chart a block goes back to: its own description in the form it came from (`cf`), else the form it stands as
  //   suits(kind, about)    whether the figures at hand can feed a kind: { ok, score, why } (no figures at hand: every kind, the sample's)
  //   small(q)              the small form of a tile's block: 0 (whole), 1 (no names' labels, shares, notes or stamp), 2 (no title either)
  //   cmpOf(q, F)           a block's Compare switch: { can, why, a, b (its two sides' words), def (the side that stands with nothing said) }
  //   compared(q, F, side)  one side's figures: two periods (`cmp` "yr": the latest twelve months against the twelve before, else the
  //                         later half against the earlier) or two measures (`cmp` "ms": the measure against `mx[0]`)
  //   sentence(q, F, fr)    what a block says of itself, by fixed frames (`fr`: the register's, in a language; none: English)
  // a living block for every chart form (step LB-I, observation 339 (a): "Give every chart one"): each of the engine's forms names the
  // blocks that read its figures best, in order; the first the chart's own figures can feed (`suits`, asked of the chart's measures and
  // groupings with the page's months) is the one; where none can, the shape of the figures decides (a grouping: racing bars with months, a
  // podium without; months alone: a line that draws itself; one figure: a figure that counts up), so `alive` names a kind for every chart
  var ALIVE = { figure: ["count"], figs: ["count"], spark: ["line"], line: ["line"], area: ["line"], combo: ["line"], gauge: ["count"], bullet: ["thermo"],
    score: ["lamps", "signal"], bars: ["race"], columns: ["race"], mix: ["race"], pie: ["waffle"], ring: ["waffle"], treemap: ["tiles"], sun: ["burst"],
    funnel: ["funnel"], waterfall: ["bridge", "toscale"], bridge: ["bridge", "stairs"], pareto: ["few"], map: ["map"], heat: ["lights"], scatter: ["spotlit"],
    bubble: ["bubble"], radar: ["web"], table: ["bartab"], pivot: ["mosaic", "bartab"], keys: ["bartab"], lines: ["bartab", "tally"], hist: ["swarm"],
    whisker: ["band", "swarm"], slicer: ["cloud"], timeline: ["film", "road"], fcast: ["cone", "line"], flow: ["stream", "seats"], text: ["sent"] }, CFORM = /^[a-z]{2,12}$/;
  function alive(d, A) {
    if (!isObj(d)) return ""; var f = String(d.form || ""), list = ALIVE[f] || [], dims = (Array.isArray(d.dims) ? d.dims : []).map(String), g = dims.filter(function (x) { return x !== "month"; });
    var lab = function (k) { var x = isObj(A) && Array.isArray(A.dims) ? A.dims.filter(function (y) { return y && y[0] === k; })[0] : null; return [k, x ? String(x[1] || k) : k]; };
    var mo = isObj(A) && Array.isArray(A.months) ? A.months.length : -1;      // the page's months (-1: not said; the chart is taken to have them)
    var C = { measures: [[String(d.m || "m"), ""]].concat((Array.isArray(d.mx) ? d.mx : d.m2 ? [d.m2] : []).slice(0, 2).map(function (k) { return [String(k), ""]; })),
      dims: g.slice(0, 2).map(lab).concat(mo !== 0 ? [["month", "Month"]] : []) };
    if (mo >= 0) C.months = A.months;
    var many = mo > 1, i, k;
    if (f === "bars" || f === "columns" || f === "mix") { if (g.length) return many ? "race" : "podium"; }      // with months racing bars, without a podium (plan step LO2)
    else if (f === "fcast" && dims.indexOf("month") >= 0 && mo < 0) return "cone";
    else for (i = 0; i < list.length; i++) { k = list[i]; if (KINDS.indexOf(k) >= 0 && suits(k, C).ok) return k; }
    if (g.length) return many || (mo < 0 && dims.indexOf("month") >= 0) ? "race" : "podium";
    return mo > 1 || (mo < 0 && dims.indexOf("month") >= 0) ? "line" : "count";
  }
  function chartOf(q) {
    if (!isObj(q) || !isObj(q.kpi)) return null; var st = still(q.bk, q.kpi), d = plain(q.kpi, 0), cf = typeof q.cf === "string" && CFORM.test(q.cf) ? q.cf : "";
    if (cf) { d.form = cf; return d; } if (!st) return null; d.form = st.form; d.dims = st.dims; return d;
  }
  var SOLO = ["count", "icons", "thermo", "board", "rings", "waffle", "line", "cdown", "sand", "road", "beat", "spiral", "stairs", "cone", "sent", "hit", "record", "stars", "rate", "onein", "stock", "tring", "cal", "film", "since", "lever", "queue", "bench", "burn", "drain", "snow", "pace", "even"], M2 = ["wipe", "bridge", "slope", "ticker", "cross", "lrace", "stream", "spiral", "lights", "cone", "record", "smalls", "gap", "band", "tring", "cal", "ridge", "film", "unroll", "cohort", "burn", "snow", "even", "bucket"], THRU = ["race", "line", "map", "bubble", "orbit", "cross", "lrace", "reorder", "stream", "road", "beat", "spiral", "lights", "cone", "stairs", "record", "smalls", "sent", "rate", "gap", "h2h", "band", "medal", "tring", "cal", "film", "mfill", "unroll", "cards", "drain", "pace", "zoom"], TWOG = ["flow", "tree", "pyr", "burst", "mosaic", "arcs", "ties", "settle"];
  function suits(kind, A) {
    if (KINDS.indexOf(kind) < 0) return { ok: false, score: 0, why: "" };
    if (!isObj(A) || !Array.isArray(A.measures)) return { ok: true, score: 0, why: "" };
    var ms = A.measures.length, ds = (Array.isArray(A.dims) ? A.dims : []).filter(function (x) { return x && x[0] !== "month"; }), g = ds.length, hasM = (A.dims || []).some(function (x) { return x && x[0] === "month"; }), mo = Array.isArray(A.months) ? A.months.length : hasM ? 2 : 0;
    function no(w) { return { ok: false, score: 0, why: w }; }
    if (!ms) return no("These figures have no measure.");
    if ((kind === "line" || kind === "road" || kind === "beat" || kind === "stairs") && !g && mo < 2) return no("Needs months or a grouping.");
    if ((kind === "spotlit" || kind === "corners") && ms < 2 && mo < 2) return no("Needs two months or a second measure.");      // L11: across its figure, up a second
    if (SOLO.indexOf(kind) < 0 && !g) return no("Needs a grouping.");
    if (M2.indexOf(kind) >= 0 && mo < 2) return no("Needs two months or more.");
    if (kind === "bell" && mo < 2 && ms < 2) return no("Needs two months or a second measure.");
    if ((kind === "mosaic" || kind === "arcs" || kind === "ties" || kind === "settle") && g < 2) return no("Needs two groupings.");      // L13: ties need two groupings
    if (kind === "cone" && mo < 3 && Array.isArray(A.months)) return no("Needs three months or more.");
    if ((kind === "rate" || kind === "stock" || kind === "medal" || kind === "since" || kind === "mfill" || kind === "drain" || kind === "pace") && !mo) return no("Needs months.");      // L21: a pace a day from the months
    var place = ds.some(function (x) { return PLACEY.test(String(x[0])) || PLACEY.test(String(x[1])); });
    return { ok: true, score: 1 + (kind === "map" || kind === "globe" || kind === "mfill" || kind === "swell" || kind === "arcs" || (LBH[kind] && LBH[kind].w === "place") ? (place ? 1 : -1) : THRU.indexOf(kind) >= 0 && mo > 1 ? 1 : 0) + (TWOG.indexOf(kind) >= 0 && g > 1 ? 1 : 0) + (SOLO.indexOf(kind) >= 0 && kind !== "line" && !g ? 1 : 0), why: "" };      // what its kind makes of what these figures have: months to play through, a second grouping, countries, a figure alone
  }
  function small(q) { if (!q || !(fin(q.z) && q.z > 0)) return 0; var W = (+q.w || 0) * 100, H = (+q.h || 0) * 100; return W < 230 || H < 150 ? 2 : W < 330 || H < 205 ? 1 : 0; }      // a tile's block alone (it says `z`): a slide's block is as large as it is made
  var CMPS = ["yr", "ms"], CMP_NO = ["wipe"], CMPM_NO = ["wipe", "flow", "tree", "mosaic", "burst", "duel", "tug", "scale", "bell", "pyr", "bubble", "spotlit", "corners"];
  function span(F, a, b) { var A2 = F.names[a] || "", B2 = F.names[b] || ""; return a === b ? A2 : A2 + "–" + B2; }
  function halves(F) {
    var n = F.months.length; if (n < 2) return null;
    if (n >= 13) { var b0 = n - 12, a0 = Math.max(0, b0 - 12), ya = /^(\d{4})-/.exec(F.months[b0 - 1] || ""), yb = /^(\d{4})-/.exec(F.months[n - 1] || ""), whole = n >= 24 && /-01$/.test(F.months[b0]) && /-01$/.test(F.months[a0]);
      return { a: [a0, b0 - 1], b: [b0, n - 1], la: whole && ya ? ya[1] : span(F, a0, b0 - 1), lb: whole && yb ? yb[1] : span(F, b0, n - 1) }; }
    var h = Math.floor(n / 2); return { a: [0, h - 1], b: [h, n - 1], la: span(F, 0, h - 1), lb: span(F, h, n - 1) };
  }
  function cmpOf(q, F) {
    var no = { can: false, why: "", a: "", b: "", def: 0 }; if (!q || !F || CMPS.indexOf(q.cmp) < 0 || CMP_NO.indexOf(q.bk) >= 0) return no;
    if (q.cmp === "ms") { var M = F.more && F.more[0]; if (CMPM_NO.indexOf(q.bk) >= 0) return no; if (!M) { no.why = "Choose the measure to compare with in Against."; return no; } return { can: true, why: "", a: cut(F.m, 14), b: cut(M.m, 14), def: 0 }; }
    var H = halves(F); if (!H) { no.why = "Two periods need two months or more."; return no; }
    return { can: true, why: "", a: H.la, b: H.lb, def: 1 };
  }
  function sideOf(q, F, t) { var C2 = cmpOf(q, F); if (!C2.can) return -1; return t && t.cmp != null ? (t.cmp ? 1 : 0) : q.cs ? 1 - C2.def : C2.def; }
  function compared(q, F, side) {
    var C2 = cmpOf(q, F); if (!C2.can) return F;
    if (q.cmp === "ms") { if (!side) return F; var M = F.more[0], G2 = {}; Object.keys(M).forEach(function (k) { G2[k] = M[k]; }); G2.by = F.by; return G2; }
    var H = halves(F), r = side ? H.b : H.a, a = r[0], b = r[1] + 1, out = {};
    Object.keys(F).forEach(function (k) { if (k !== "more") out[k] = F[k]; });
    out.months = F.months.slice(a, b); out.names = F.names.slice(a, b);
    out.rows = F.rows.map(function (x) { var v = x.v.slice(a, b), w = r3(v.reduce(function (s, y) { return s + y; }, 0)), o = { n: x.n, v: v, s: x.s.slice(a, b), w: w, ws: like(x.s, x.v, w) }; if (x.at) o.at = x.at; if (x.p) o.p = x.p; return o; });
    var tv = F.tot.v.slice(a, b), sum = r3(tv.reduce(function (s, y) { return s + y; }, 0)); out.tot = { v: tv, s: F.tot.s.slice(a, b) }; out.all = { v: sum, s: like(F.tot.s, F.tot.v, sum) };
    return out;
  }
  var FRAMES = { blkLead: "{top} leads {m} with {v}, {p} of the whole.", blkLead1: "{top} leads {m} with {v}.", blkFig: "{m} stands at {v}.", blkFigT: "{m} stands at {v}, {p} of its target." };
  function sentence(q, F, fr) {
    if (!isObj(q) || !F) return ""; fr = isObj(fr) ? fr : FRAMES;
    function fill(key, o) { var f = typeof fr[key] === "string" && fr[key] ? fr[key] : FRAMES[key]; return f.replace(/\{(\w+)\}/g, function (_, k) { return o[k] == null ? "" : String(o[k]); }); }
    var solo = !F.rows.length || q.bk === "count" || q.bk === "icons" || q.bk === "thermo" || (q.bk === "line" && F.months.length >= 2);
    if (solo) { if (!F.all.s && !F.all.v) return ""; var tg = TARGET[q.bk] && q.bk !== "duel" && q.bk !== "runners" && (q.tg > 0 || q.bk === "thermo" || q.bk === "count") ? (q.bk === "rings" ? ringTarget(q, F) : target(q, F)) : 0; return tg > 0 ? fill("blkFigT", { m: F.m, v: F.all.s, p: Math.round(F.all.v / tg * 100) + "%" }) : fill("blkFig", { m: F.m, v: F.all.s }); }
    var best = null, sum = 0, pos = true; F.rows.forEach(function (r, i) { var w = whole(r); sum += w; if (w < 0) pos = false; if (!best || w > best.w) best = { w: w, r: r, i: i }; });
    if (!best) return ""; var many = F.rows.length > 1 && pos && sum > 0 && F.rows.length < LIM.rows;
    return fill(many ? "blkLead" : "blkLead1", { top: best.r.n, m: F.m, v: wsay(best.r), p: Math.round(best.w / sum * 100) + "%" });
  }
  // ---- more living blocks, wave 6 and the fifth batch: moments and words, rates and counts (plan steps L12 and L21; the owner's
  // observation 163: "All 56, in waves"; the fifth batch: "Add all four"). Eleven more rules of `DRAW` and `READ`; what a block cannot
  // draw with the figures it has is said in one line (`why`). Each fixed rule is written once here, and none reads a clock:
  //   phrase(q, F, fr)    the sentence that writes itself: the first month against the latest by the frames blkRise, blkFall or blkHeld,
  //                       then the member that leads the latest month (blkLead1); no months: blkFig and the leader
  //   aim(q, F)           a target hit's, stars' and days of stock's figure aimed at: the target typed; else a target hit beats the
  //                       month before (with months), stars rate a figure up to 5 as it stands, else every kind the gauge's round target
  //   recordOf(F)         the best month before the latest, and whether the latest passes it (by how much)
  //   fewOf(F)            the vital few: the members largest first, their shares added up; the few are those that reach 80% (the
  //                       member that crosses 80% among them)
  //   lampOf(q, F)        lights on a board: against the target typed (green at or over it, amber from 90%, red under); else by rank of
  //                       the latest figure, the top third green, the middle amber, the bottom red
  //   starsOf(q, F)       stars that light: 5 × the figure over its target (a figure of 5 or less with no target is a rating itself)
  //   rateOf(F)           a live rate: the latest month's figure over its days (counted by arithmetic), a day, else a week, else that month
  //   oneIn(q, F)         one in so many: the largest member's share of the whole (a figure alone: of its target), said 1 in N (2 to 20)
  //   lapsOf(F)           a stopwatch race: the members by their figure, the smallest finishing first; the dial a round figure
  //   stockOf(q, F)       days of stock: what is on hand (the target typed, else the whole) over the pace a day of the last three months
  var WL12 = ["sent", "hit", "record", "few", "smalls", "lamps", "stars"], WL21 = ["rate", "onein", "watch", "stock"], WL11 = WL12.concat(WL21);
  FRAMES.blkRise = "{m} rose {p} from {a} to {b}."; FRAMES.blkFall = "{m} fell {p} from {a} to {b}."; FRAMES.blkHeld = "{m} held at {v} from {a} to {b}.";
  function frame(fr, key, o) { var f = isObj(fr) && typeof fr[key] === "string" && fr[key] ? fr[key] : FRAMES[key]; return f.replace(/\{(\w+)\}/g, function (_, k) { return o[k] == null ? "" : String(o[k]); }); }
  function phrase(q, F, fr) {
    var S = series(F, LIM.months), N = S.v.length, n = F.months.length, out = [];
    if (S.by === "month" && N >= 2) {
      var a = S.v[0], b = S.v[N - 1], p = a ? Math.round(Math.abs(b - a) / Math.abs(a) * 100) + "%" : "", key = !a || Math.abs(b - a) <= Math.abs(a) * 0.005 ? "blkHeld" : b > a ? "blkRise" : "blkFall";
      out.push(frame(fr, key, { m: F.m, p: p, a: S.names[0], b: S.names[N - 1], v: S.s[N - 1] }));
    } else if (F.all.v) out.push(frame(fr, "blkFig", { m: F.m, v: F.all.s }));
    if (F.rows.length >= 2) { var best = null; F.rows.forEach(function (r) { var v = n >= 1 ? r.v[n - 1] || 0 : whole(r); if (!best || v > best.v) best = { r: r, v: v }; }); out.push(frame(fr, "blkLead1", { top: best.r.n, m: F.m, v: n >= 1 ? best.r.s[n - 1] : wsay(best.r) })); }
    return out.join(" ");
  }
  function aim(q, F) {
    if (q && q.tg > 0) return q.tg; if (q && q.bk === "even") return 0; if (q && q.bk === "ticks" && F) return ticksOf(q, F) ? ticksOf(q, F).goal : 0;      // L16 and L17: break-even with no target sets two members against each other; a checklist's goal the members' average
    if (q && (q.bk === "burn" || q.bk === "drain" || q.bk === "pace") && F) { var X = q.bk === "burn" ? burnOf(q, F) : q.bk === "drain" ? drainOf(q, F) : paceOf(q, F); if (X) return X.scope || X.budget || X.tg; } var k = q ? q.bk : "", V = F ? F.all.v : 0, S = F ? series(F, 2) : null;
    if (k === "hit" && S && S.by === "month" && S.v.length >= 2 && S.v[0] > 0) return S.v[0];      // beat the month before
    if (k === "stars" && V > 0 && V <= 5) return 5;
    return target(q, F);
  }
  function hitOf(q, F) {                                               // a target hit's figure and target: the latest month against the month before, unless a target is typed (then the whole)
    var S = series(F, 2), tg = aim(q, F);
    if (!(q && q.tg > 0) && S.by === "month" && S.v.length >= 2 && S.v[0] > 0) return { v: S.v[1], s: S.s[1], tg: tg, vs: S.s, vv: S.v };      // below zero too: short of the target by its true size
    return { v: F.all.v, s: F.all.s, tg: tg, vs: [F.all.s], vv: [F.all.v || 1] };
  }
  function recordOf(F) {
    var S = series(F, 12), N = S.v.length; if (S.by !== "month" || N < 2) return null; var b = 0;
    for (var i = 1; i < N - 1; i++) if (S.v[i] > S.v[b]) b = i;
    var L = S.v[N - 1]; return { S: S, best: b, last: N - 1, broke: L > S.v[b], by: r3(L - S.v[b]) };
  }
  function fewOf(F) {
    var P2 = parts(F, LIM.rows), L = P2.list.filter(function (x) { return x.v > 0; }).sort(function (a, b) { return b.v - a.v || a.i - b.i; }), sum = P2.sum, c = 0, few = 0;
    if (!(sum > 0)) return null;
    L.forEach(function (x) { var before = c; c += x.v; x.cum = c / sum; if (before / sum < 0.8 - 1e-9) few++; });
    return { list: L, sum: sum, few: few };
  }
  function lampOf(q, F) {
    var rows = F.rows.slice(0, 10), n = F.months.length, fig = function (r) { return n >= 1 ? r.v[n - 1] || 0 : whole(r); }, out = {};
    if (q && q.tg > 0) { rows.forEach(function (r) { var v = fig(r); out[r.n] = v >= q.tg ? "ok" : v >= q.tg * 0.9 ? "warn" : "bad"; }); return { by: "tg", st: out }; }
    var R = rows.map(function (r, i) { return { n: r.n, v: fig(r), i: i }; }).sort(function (a, b) { return b.v - a.v || a.i - b.i; }), N = R.length;
    R.forEach(function (x, j) { out[x.n] = j < Math.ceil(N / 3) ? "ok" : j < N - Math.floor(N / 3) ? "warn" : "bad"; }); return { by: "rank", st: out };
  }
  function starsOf(q, F) { var V = Math.max(0, F.all.v), tg = aim(q, F); return { of: 5, tg: tg, r: tg > 0 ? Math.round(Math.min(5, 5 * V / tg) * 10) / 10 : 0 }; }
  function monthDays(key) { var m = MK.exec(key || ""); return m ? civil(+m[1], +m[2] + 1, 1) - civil(+m[1], +m[2], 1) : 0; }
  function rateOf(F) {
    var n = F.months.length, key = n ? F.months[n - 1] : "", d = monthDays(key); if (!d) return null;
    var v = F.tot.v[n - 1] || 0, day = v / d, big = Math.abs(day), span = big >= 1 || !v ? "day" : big * 7 >= 1 ? "week" : "month", per = span === "day" ? day : span === "week" ? day * 7 : v;
    return { day: r3(day), per: r3(per), span: span, days: d, month: F.names[n - 1] || key, v: v, s: F.tot.s[n - 1] || "" };
  }
  function oneIn(q, F) {
    var P2 = parts(F, LIM.rows), L = P2.list, sh = 0, nm = "";
    if (L.length >= 2 && P2.sum > 0) { var b = L.slice().sort(function (a, c) { return c.v - a.v || a.i - c.i; })[0]; sh = b.v / P2.sum; nm = b.n; }
    else { var tg = aim(q, F); sh = tg > 0 ? Math.max(0, F.all.v) / tg : 0; nm = F.m; }
    if (!(sh > 0)) return null; return { n: Math.max(2, Math.min(20, Math.round(1 / sh))), share: r3(sh), name: nm };
  }
  function lapsOf(F) {
    var L = parts(F, 6).list.filter(function (x) { return x.v > 0; }); if (L.length < 2) return null;
    var order = L.slice().sort(function (a, b) { return a.v - b.v || a.i - b.i; }), mx = order[order.length - 1].v;
    return { list: L, order: order, full: nice(mx), max: mx };
  }
  function stockOf(q, F) {
    var n = F.months.length, a = Math.max(0, n - 3), sum = 0, m = 0; if (!n) return null;
    for (var j = a; j < n; j++) { var d = monthDays(F.months[j]); if (d) { sum += (F.tot.v[j] || 0) / d; m++; } }
    if (!m) return null; var pace = sum / m, on = q && q.tg > 0 ? q.tg : Math.max(0, F.all.v); if (!(pace > 0) || !(on > 0)) return null;
    return { on: on, pace: r3(pace), days: Math.round(on / pace * 10) / 10 };
  }
  function lit(k, flat) { return k == null || flat ? 1 : c01(k); }
  function clock(f) { var mn = Math.floor(c01(f) * 24 * 60 + 1e-6), h = Math.floor(mn / 60) % 25; return (h < 10 ? "0" : "") + h + ":" + ((mn % 60) < 10 ? "0" : "") + (mn % 60); }
  var WLD = {
    // a sentence that writes itself: the figures said by fixed frames, typed out letter by letter as it plays
    sent: function (q, F, t, g, out) {
      head(g, out, ""); var tx = phrase(q, F, t.fr); if (!tx) { why(g, out, "A sentence needs figures to say."); return; }
      var k = lit(t.k, t.flat), L = tx.length, show = k >= 1 ? L : Math.round(L * k), z = Math.max(9, Math.min(g.z * 1.9, Math.sqrt(g.bw * g.bh / Math.max(20, L) / 1.1))), per, lines;
      for (var s = 0; s < 12; s++) { per = Math.max(8, Math.floor((g.bw - g.p) / (z * 0.56))); lines = []; var cur = ""; tx.split(" ").forEach(function (w) { if (cur && (cur + " " + w).length > per) { lines.push(cur); cur = w; } else cur = cur ? cur + " " + w : w; }); if (cur) lines.push(cur); if (lines.length * z * 1.4 <= g.bh) break; z *= 0.9; }
      var y0 = g.y0 + (g.bh - lines.length * z * 1.4) / 2 + z * 0.7, left = show, x0 = g.x0 + g.p * 0.8;
      out.push({ i: "bar", t: "rect", x: g.x0, y: y0 - z * 0.7, w: Math.max(2, g.u * 0.012), h: lines.length * z * 1.4, r: 1, c: "brand" });
      if (!t.flat) lines.forEach(function (ln, i) { out.push({ i: "u" + i, t: "rect", x: x0, y: y0 + i * z * 1.4 + z * 0.62, w: Math.min(g.x0 + g.bw - x0, ln.length * z * 0.56), h: Math.max(0.6, z * 0.05), c: "track" }); });
      lines.forEach(function (ln, i) { var part = ln.slice(0, Math.max(0, left)); left -= ln.length + 1; if (!part) return; out.push({ i: "w" + i, t: "text", x: x0, y: y0 + i * z * 1.4, v: part, z: z, a: "l", c: "text", b: i === 0 ? 1 : 0 });
        if (!t.flat && k < 1 && left < 0 && part.length < ln.length + 1) out.push({ i: "cur", t: "rect", x: x0 + part.length * z * 0.56 + 1, y: y0 + i * z * 1.4 - z * 0.6, w: Math.max(1.2, z * 0.08), h: z * 1.2, c: "brand" }); });
    },
    // a target hit: the figure counts up against its target; as it passes, a burst of light, then the stamp says so
    hit: function (q, F, t, g, out) {
      head(g, out, ""); var Hh = hitOf(q, F), V = Hh.v, tg = Hh.tg; if (!V || !(tg > 0)) { why(g, out, "A target hit needs a figure and a target."); return; }
      var k = t.k == null || t.flat ? 1 : soft(c01(t.k)), cur = V * k, z = g.z, kc = V > 0 ? Math.min(0.85, tg / V) : 0.85, won = V >= tg, now = cur >= tg - 1e-9;
      var fs = like(Hh.vs, Hh.vv, cur), fz = Math.max(10, Math.min(g.bh * 0.42, g.bw * 0.55 / Math.max(3, String(fs).length) / 0.6)), cx = g.x0 + g.bw * 0.36, cy = g.y0 + g.bh * 0.42;
      if (won && !t.flat && k < 1 && k >= kc) { var b = c01((k - kc) / Math.max(0.15, 1 - kc)), R = fz * (0.9 + 1.4 * b); for (var j = 0; j < 12; j++) { var a = j / 12 * 2 * Math.PI; out.push({ i: "bu" + j, t: "dot", x: cx + Math.cos(a) * R * 1.3, y: cy + Math.sin(a) * R * 0.8, r: Math.max(1.5, fz * 0.09 * (1 - b * 0.5)), c: j % 2 ? "ok" : "brand", o: Math.sin(Math.PI * b) }); } }
      out.push({ i: "fig", t: "text", x: cx, y: cy, v: fs, z: fz, a: "m", c: now ? "ok" : "text", b: 1 });
      var bw = g.bw * 0.72, bx = cx - bw / 2, by = cy + fz * 0.85, bh = Math.max(3, g.u * 0.03 * g.tk), top = Math.max(V, tg) * 1.05;
      out.push({ i: "tr", t: "rect", x: bx, y: by, w: bw, h: bh, r: bh / 2, c: "track" });
      out.push({ i: "fl", t: "rect", x: bx, y: by, w: Math.max(bh, bw * Math.max(0, cur) / top), h: bh, r: bh / 2, c: now ? "ok" : "brand" });
      out.push({ i: "tk", t: "rect", x: bx + bw * tg / top - 0.75, y: by - bh, w: 1.5, h: bh * 3, c: "text" });
      out.push({ i: "tw", t: "text", x: bx + bw * tg / top, y: by + bh * 2 + z * 0.6, v: like(Hh.vs, Hh.vv, tg), z: z * 0.85, a: "m", c: "mute" });
      var lx = g.x0 + g.bw * 0.76; out.push({ i: "st", t: "text", x: lx, y: cy - z * 0.5, v: now ? "Target hit" : won ? "Getting there" : "Short of the target", z: z * 1.05, a: "m", c: now ? "ok" : won ? "mute" : "bad", b: 1, tr: 1 });
      out.push({ i: "pc", t: "text", x: lx, y: cy + z * 0.9, v: Math.round(cur / tg * 100) + "%", z: z * 1.3, a: "m", c: "text", b: 1 });
    },
    // a record broken: the months as columns, a line at the best month before the latest; the latest climbs past it, and says so
    record: function (q, F, t, g, out) {
      head(g, out, ""); var R = recordOf(F); if (!R) { why(g, out, "A record needs two months or more."); return; }
      var S = R.S, N = S.v.length, k = lit(t.k, t.flat), z = Math.max(7, g.z * 0.85), bh = g.bh - z * 3, base = g.y0 + z * 1.8 + bh, mx = Math.max.apply(null, S.v.concat([1e-9])), sc = bh * 0.9 / mx, cw = g.bw / N, gp = cw * 0.22 * g.gx;
      var e1 = t.flat ? 1 : soft(c01(k / 0.4)), e2 = t.flat ? 1 : soft(c01((k - 0.4) / 0.6)), ly = base - S.v[R.best] * sc;
      S.v.forEach(function (v, i) { var last = i === R.last, f = last ? e2 : e1, h = Math.max(0, v) * sc * f, x = g.x0 + i * cw; out.push({ i: "b" + i, t: "rect", x: x + gp / 2, y: base - h, w: cw - gp, h: Math.max(0.5, h), r: Math.min(g.u * 0.012, cw / 5), c: last ? (R.broke && base - h < ly ? "ok" : "brand") : i === R.best ? "strong" : "track", o: last ? 1 : i === R.best ? 0.9 : 1 }); });
      out.push({ i: "rl", t: "path", d: poly([[g.x0, ly], [g.x0 + g.bw, ly]]), c: "text", sw: 1, dash: 1, o: 0.6 * e1 });
      out.push({ i: "rw", t: "text", x: g.x0, y: ly - z * 1.75, v: "Best before", z: z * 0.8, a: "l", c: "mute", tr: 1, o: e1 });
      out.push({ i: "rv", t: "text", x: g.x0, y: ly - z * 0.7, v: cut(S.names[R.best] + "  " + S.s[R.best], g.bw * 0.6 / (z * 0.56)), z: z * 0.85, a: "l", c: "text", b: 1, o: e1 });
      ticks(g, out, S, S.v.map(function (_, i) { return g.x0 + (i + 0.5) * cw; }), base + z * 0.9, z * 0.85);
      var hl = base - Math.max(0, S.v[R.last]) * sc * e2, past = R.broke && hl < ly, done = e2 >= 0.999;
      out.push({ i: "lv", t: "text", x: g.x0 + (R.last + 0.5) * cw, y: hl - z * 0.8, v: like(S.s, S.v, S.v[R.last] * e2), z: z, a: "m", c: past ? "ok" : "text", b: 1, o: e2 > 0.02 ? 1 : 0 });
      out.push({ i: "say", t: "text", x: g.x0 + g.bw, y: g.y0 + z * 0.6, v: past ? "A record" : done ? "Short of the record" : "", z: z * 1.1, a: "r", c: past ? "ok" : "mute", b: 1, tr: 1 });
      if (done) out.push({ i: "by", t: "text", x: g.x0 + g.bw, y: g.y0 + z * 1.8, v: (R.by >= 0 ? "+" : "−") + like(S.s, S.v, Math.abs(R.by)), z: z * 0.9, a: "r", c: past ? "ok" : "bad" });
    },
    // the vital few: bars largest first fall into place, a line of the shares added up climbs over them, and the few that make 80% light
    few: function (q, F, t, g, out) {
      head(g, out, ""); var W = fewOf(F); if (!W || W.list.length < 2) { why(g, out, "The vital few need a grouping's figures."); return; }
      var L = W.list, N = L.length, k = lit(t.k, t.flat), z = Math.max(7, g.z * 0.85), bh = g.bh - z * 1.9, base = g.y0 + bh, cw = g.bw * 0.92 / N, gp = cw * 0.2 * g.gx, mx = L[0].v, lit2 = t.flat ? 1 : soft(c01((k - 0.8) / 0.2)), e2 = t.flat ? 1 : c01((k - 0.45) / 0.4);
      var y80 = base - bh * 0.8; out.push({ i: "l80", t: "path", d: poly([[g.x0, y80], [g.x0 + g.bw, y80]]), c: "text", sw: 1, dash: 1, o: 0.45 });
      out.push({ i: "w80", t: "text", x: g.x0 + g.bw, y: y80 - z * 0.6, v: "80%", z: z * 0.85, a: "r", c: "mute" });
      var pts = [];
      L.forEach(function (x, i) {
        var p = seqk(q, t.k == null ? null : c01(t.k / 0.5), i, N, 0.45), h = bh * 0.96 * x.v / mx, cx = g.x0 + i * cw, inFew = i < W.few; g.m = x.n; pts.push([cx + cw / 2, base - bh * x.cum]);
        if (p > 0.01) out.push({ i: "b" + i, t: "rect", x: cx + gp / 2, y: base - h - (1 - p) * bh * 0.4, w: cw - gp, h: h, r: Math.min(g.u * 0.012, cw / 5), c: "brand", o: p * (inFew ? 1 : 1 - 0.6 * lit2) });
        if (cw >= z * 3.2 && (N <= 8 || inFew)) out.push({ i: "n" + i, t: "text", x: cx + cw / 2, y: base + z * 0.9, v: cut(x.n, Math.max(3, cw * (N > 8 ? 2 : 1) / (z * 0.56))), z: z * 0.85, a: "m", c: inFew && lit2 > 0.5 ? "text" : "mute", b: inFew && lit2 > 0.5 ? 1 : 0, o: p });
      });
      g.m = null;
      var cv = along(pts, e2); if (cv.length > 1) out.push({ i: "cu", t: "path", d: poly(cv), c: "text", sw: Math.max(1.2, g.u * 0.007 * g.tk), o: 0.8 });
      if (lit2 > 0.01) { out.push({ i: "fw", t: "text", x: g.x0, y: g.y0 + z * 0.1, v: W.few + " / " + N, z: z * 1.1, a: "l", c: "text", b: 1, o: lit2 }); out.push({ i: "fw2", t: "text", x: g.x0 + (String(W.few + " / " + N).length + 1) * z * 0.62, y: g.y0 + z * 0.1, v: "make 80%", z: z * 0.9, a: "l", c: "mute", tr: 1, o: lit2 }); }
    },
    // small charts drawn together: a little line chart a member, all drawing at once, each on its own scale so the eye compares shapes
    smalls: function (q, F, t, g, out) {
      head(g, out, ""); var n = F.months.length, rows = F.rows.slice(0, 6), R = rows.length; if (n < 2 || !R) { why(g, out, "Small charts need months and a grouping."); return; }
      var k = lit(t.k, t.flat), z = Math.max(7, g.z * 0.8), cols = R <= 3 ? R : Math.ceil(R / 2), rws = Math.ceil(R / cols), cw = g.bw / cols, ch = g.bh / rws, pd = Math.max(3, Math.min(cw, ch) * 0.08);
      rows.forEach(function (r, i) {
        var cx = g.x0 + (i % cols) * cw, cy = g.y0 + Math.floor(i / cols) * ch, mn = Math.min.apply(null, r.v), mx = Math.max.apply(null, r.v), lh = ch - z * 2.6 - pd, ly = cy + z * 2.1, lw = cw - 2 * pd; g.m = r.n;
        var pts = r.v.map(function (v, j) { return [cx + pd + lw * j / (n - 1), ly + lh - (v - mn) / (mx - mn || 1) * lh]; });
        out.push({ i: "g" + i, t: "rect", x: cx + pd / 2, y: cy + pd / 2, w: cw - pd, h: ch - pd, r: Math.min(cw, ch) * 0.05, c: "track", o: 0.35 });
        out.push({ i: "n" + i, t: "text", x: cx + pd, y: cy + pd + z * 0.6, v: cut(r.n, (cw - 2 * pd) * 0.6 / (z * 0.56)), z: z, a: "l", c: "text", b: 1 });
        var d = along(pts, k), hd = d[d.length - 1], j0 = Math.min(n - 1, Math.round(k * (n - 1)));
        out.push({ i: "v" + i, t: "text", x: cx + cw - pd, y: cy + pd + z * 0.6, v: r.s[j0], z: z * 0.9, a: "r", c: "mute" });
        if (d.length > 1) out.push({ i: "l" + i, t: "path", d: poly(d), c: hue(q, i), sw: Math.max(1.2, g.u * 0.008 * g.tk), cap: 1 });
        if (hd && !t.flat) out.push({ i: "h" + i, t: "dot", x: hd[0], y: hd[1], r: Math.max(1.5, g.u * 0.01), c: hue(q, i) });
      });
      g.m = null;
    },
    // lights on a board: a light a member, each turning green, amber or red in turn by the fixed rule of `lampOf`
    lamps: function (q, F, t, g, out) {
      var rows = F.rows.slice(0, 10), N = rows.length; head(g, out, ""); if (N < 2) { why(g, out, "Lights need a grouping's members."); return; }
      var Lp = lampOf(q, F), n = F.months.length, z = Math.max(7, Math.min(g.z * 0.9, g.bh / (N + 1.6) * 0.55)), lh = (g.bh - z * 1.8) / N, r0 = Math.min(lh * 0.32, z * 0.75), cnt = { ok: 0, warn: 0, bad: 0 };
      rows.forEach(function (r, i) {
        var y = g.y0 + (i + 0.5) * lh, st = Lp.st[r.n], p = seqk(q, t.k, i, N, 0.35), on = t.flat || p >= 0.6; g.m = r.n; if (on) cnt[st]++;
        out.push({ i: "c" + i, t: "dot", x: g.x0 + r0 + 1, y: y, r: r0, c: on ? st : "track", o: on ? 0.35 + 0.65 * (t.flat ? 1 : c01((p - 0.6) / 0.4)) : 1 });
        out.push({ i: "n" + i, t: "text", x: g.x0 + r0 * 2 + z * 0.7, y: y, v: cut(r.n, g.bw * 0.55 / (z * 0.58)), z: z, a: "l", c: "text" });
        out.push({ i: "v" + i, t: "text", x: g.x0 + g.bw, y: y, v: n >= 1 ? r.s[n - 1] : wsay(r), z: z * 0.95, a: "r", c: on ? "text" : "mute", b: on ? 1 : 0 });
      });
      g.m = null;
      ["ok", "warn", "bad"].forEach(function (c, j) { var x = g.x0 + j * z * 3.4; out.push({ i: "sk" + j, t: "dot", x: x + z * 0.4, y: g.y0 + g.bh - z * 0.5, r: z * 0.38, c: c }); out.push({ i: "sv" + j, t: "text", x: x + z * 1.1, y: g.y0 + g.bh - z * 0.5, v: String(cnt[c]), z: z * 0.9, a: "l", c: "text", b: 1 }); });
      out.push({ i: "rule", t: "text", x: g.x0 + g.bw, y: g.y0 + g.bh - z * 0.5, v: Lp.by === "tg" ? "Against the target" : "By rank", z: z * 0.85, a: "r", c: "mute", tr: 1 });
    },
    // stars that light: five stars filling one by one to the rating, the count ticking beside them
    stars: function (q, F, t, g, out) {
      head(g, out, ""); var A = starsOf(q, F); if (!(A.tg > 0) || !(F.all.v > 0)) { why(g, out, "Stars need a figure to rate."); return; }
      var k = t.k == null || t.flat ? 1 : soft(c01(t.k)), fl = A.r * k, z = g.z, s = Math.max(10, Math.min(g.bh * 0.62, g.bw * 0.62 / 5.6)), gp = s * 0.12 * g.gx, x0 = g.x0, y = g.y0 + (g.bh - s) / 2;
      for (var j = 0; j < 5; j++) { var x = x0 + j * (s + gp), f = c01(fl - j);
        out.push({ i: "s" + j, t: "icon", nm: "star", x: x, y: y, s: s, c: "track" });
        if (t.flat ? f >= 0.5 : f > 0.01) out.push({ i: "f" + j, t: "icon", nm: "star", x: x, y: y, s: s, c: "brand", cw: t.flat ? 1 : r3(f) }); }
      var lx = x0 + 5 * (s + gp) + g.p * 0.6;
      out.push({ i: "fig", t: "text", x: lx, y: y + s * 0.4, v: (Math.round(fl * 10) / 10).toFixed(1), z: Math.max(9, Math.min(s * 0.7, (g.x0 + g.bw - lx) / 3 / 0.6)), a: "l", c: "text", b: 1 });
      out.push({ i: "of", t: "text", x: lx, y: y + s * 0.4 + Math.min(s * 0.7, z * 1.6) * 0.9, v: "/ 5", z: z * 0.9, a: "l", c: "mute" });
    },
    // a live rate: the latest month's pace; a clock runs a day in ten seconds and a counter climbs at that pace, again and again
    rate: function (q, F, t, g, out) {
      head(g, out, ""); var A = rateOf(F); if (!A) { why(g, out, "A live rate needs months."); return; }
      var k = lit(t.k, t.flat), run = !t.flat && k >= 1 && t.ms != null ? frac(t.ms / 10000) : k, z = g.z, R = Math.max(12, Math.min(g.bh / 2 * 0.9, g.bw * 0.2)), cx = g.x0 + R + g.p * 0.2, cy = g.y0 + g.bh / 2, sw = Math.max(2, R * 0.1 * g.tk);
      out.push({ i: "rg", t: "dot", x: cx, y: cy, r: R - sw / 2, c: "track", ol: 1, sw: sw });
      if (!t.flat && run > 0.002) out.push({ i: "ar", t: "path", d: circ(cx, cy, R - sw / 2, run), c: "brand", sw: sw, cap: 1 });
      var a = -Math.PI / 2 + 2 * Math.PI * (t.flat ? 0 : run); out.push({ i: "hd", t: "path", d: poly([[cx, cy], [cx + Math.cos(a) * R * 0.72, cy + Math.sin(a) * R * 0.72]]), c: "text", sw: Math.max(1.2, sw * 0.5), cap: 1 });
      out.push({ i: "ck", t: "text", x: cx, y: cy + R * 0.42, v: A.span === "day" ? clock(t.flat ? 1 : run) : "", z: Math.max(7, R * 0.22), a: "m", c: "mute" });
      var lx = cx + R + g.p * 1.4, lw = g.x0 + g.bw - lx, ps = like(F.tot.s, F.tot.v, A.per), cs = like(F.tot.s, F.tot.v, A.per * (t.flat ? 1 : run));
      out.push({ i: "fig", t: "text", x: lx, y: cy - z * 1.5, v: "≈ " + ps, z: Math.max(9, Math.min(z * 1.9, lw / Math.max(4, String(ps).length + 2) / 0.6)), a: "l", c: "text", b: 1 });
      out.push({ i: "un", t: "text", x: lx, y: cy - z * 0.1, v: A.span === "day" ? "a day" : A.span === "week" ? "a week" : "a month", z: z * 0.95, a: "l", c: "mute", tr: 1 });
      if (!t.flat) { out.push({ i: "cn", t: "text", x: lx, y: cy + z * 1.5, v: signed(cs, A.per), z: z * 1.15, a: "l", c: "brand", b: 1 }); out.push({ i: "cw", t: "text", x: lx, y: cy + z * 2.7, v: "as the clock runs", z: z * 0.8, a: "l", c: "mute", tr: 1 }); }
      else out.push({ i: "cw", t: "text", x: lx, y: cy + z * 1.5, v: cut(A.month + " · " + A.s, lw / (z * 0.56)), z: z * 0.85, a: "l", c: "mute" });
    },
    // one in so many: a row of people, one of them lit: the largest member's share said as 1 in N
    onein: function (q, F, t, g, out) {
      head(g, out, ""); var O = oneIn(q, F); if (!O) { why(g, out, "One in so many needs a share to say."); return; }
      var N = O.n, k = lit(t.k, t.flat), z = g.z, lw = Math.min(g.bw * 0.34, z * 9), aw = g.bw - lw - g.p, per = N <= 10 ? N : Math.ceil(N / 2), rows = Math.ceil(N / per), s = Math.max(8, Math.min(aw / per * 0.9, g.bh / rows * 0.86)), gx = (aw - per * s) / Math.max(1, per - 1), lt = t.flat ? 1 : soft(c01((k - 0.65) / 0.35));
      for (var i = 0; i < N; i++) { var p = t.flat ? 1 : c01((k / 0.65) * N - i), me = i === 0, x = g.x0 + (i % per) * (s + gx), y = g.y0 + (g.bh - rows * s) / 2 + Math.floor(i / per) * s; if (p <= 0.01) continue;
        out.push({ i: "u" + i, t: "icon", nm: "user", x: x, y: y + (1 - p) * s * 0.3, s: s, c: me && lt > 0.5 ? "brand" : "track" }); }
      var lx = g.x0 + aw + g.p;
      out.push({ i: "ow", t: "text", x: lx, y: g.y0 + g.bh / 2 - z * 2.6, v: "One in", z: z * 0.9, a: "l", c: "mute", tr: 1 });
      out.push({ i: "fig", t: "text", x: lx, y: g.y0 + g.bh / 2 - z * 1.1, v: String(N), z: Math.max(10, Math.min(z * 2.2, lw / 3 / 0.6)), a: "l", c: "text", b: 1 });
      out.push({ i: "n0", t: "text", x: lx, y: g.y0 + g.bh / 2 + z * 0.8, v: cut(O.name, lw / (z * 0.58)), z: z * 0.95, a: "l", c: "brand", b: 1, o: lt });
      out.push({ i: "p0", t: "text", x: lx, y: g.y0 + g.bh / 2 + z * 2, v: Math.round(O.share * 100) + "%", z: z * 0.9, a: "l", c: "mute", o: lt });
    },
    // a stopwatch race: the hand sweeps once to the largest figure; each member stops the watch as the hand reaches it, the smallest first
    watch: function (q, F, t, g, out) {
      head(g, out, ""); var Lp = lapsOf(F); if (!Lp) { why(g, out, "A race needs two members or more."); return; }
      var k = t.k == null || t.flat ? 1 : soft(c01(t.k)), z = Math.max(7, g.z * 0.85), R = Math.max(14, Math.min(g.bh / 2 * 0.92, g.bw * 0.26)), cx = g.x0 + R + g.p * 0.3, cy = g.y0 + g.bh / 2, sw = Math.max(2, R * 0.06 * g.tk), hv = Lp.max * k, ang = function (v) { return -Math.PI / 2 + 2 * Math.PI * v / Lp.full; };
      out.push({ i: "dl", t: "dot", x: cx, y: cy, r: R, c: "track", ol: 1, sw: sw });
      out.push({ i: "kn", t: "rect", x: cx - R * 0.08, y: cy - R - R * 0.2, w: R * 0.16, h: R * 0.14, r: 1, c: "text", o: 0.7 });
      for (var j = 0; j < 12; j++) { var a0 = -Math.PI / 2 + j / 12 * 2 * Math.PI; out.push({ i: "tk" + j, t: "path", d: poly([[cx + Math.cos(a0) * R * 0.86, cy + Math.sin(a0) * R * 0.86], [cx + Math.cos(a0) * R * 0.96, cy + Math.sin(a0) * R * 0.96]]), c: "mute", sw: 1 }); }
      var lx = cx + R + g.p * 1.4, lw = g.x0 + g.bw - lx, lh = Math.min(z * 1.9, g.bh / Lp.order.length), y0 = cy - lh * Lp.order.length / 2 + lh / 2, done = 0;
      Lp.order.forEach(function (x, r) {
        var fin2 = hv + 1e-9 >= x.v, a = ang(x.v), i = x.i; g.m = x.n; if (fin2) done++;
        out.push({ i: "m" + i, t: "dot", x: cx + Math.cos(a) * R, y: cy + Math.sin(a) * R, r: Math.max(2, R * 0.06), c: fin2 ? hue(q, i) : "track", s: "ground", sw: 1, top: 1 });
        out.push({ i: "n" + i, t: "text", x: lx, y: y0 + r * lh, v: cut((r + 1) + ". " + x.n, lw * 0.65 / (z * 0.58)), z: z, a: "l", c: fin2 ? "text" : "mute", b: fin2 && r === 0 ? 1 : 0, o: fin2 ? 1 : 0.45 });
        out.push({ i: "v" + i, t: "text", x: g.x0 + g.bw, y: y0 + r * lh, v: x.s, z: z * 0.95, a: "r", c: fin2 ? "text" : "mute", o: fin2 ? 1 : 0.45 });
      });
      g.m = null;
      var ah = ang(hv); out.push({ i: "hd", t: "path", d: poly([[cx, cy], [cx + Math.cos(ah) * R * 0.9, cy + Math.sin(ah) * R * 0.9]]), c: "brand", sw: Math.max(1.4, sw), cap: 1, top: 1 });
      out.push({ i: "hb", t: "dot", x: cx, y: cy, r: Math.max(2, R * 0.06), c: "brand", top: 1 });
      out.push({ i: "hv", t: "text", x: cx, y: cy + R * 0.45, v: like([Lp.order[Lp.order.length - 1].s], [Lp.max], hv), z: Math.max(7, R * 0.2), a: "m", c: "text", b: 1 });
    },
    // days of stock: what is on hand lasts so many days at the pace of the last three months; a day a square, lit as the days are counted
    stock: function (q, F, t, g, out) {
      head(g, out, ""); var A = stockOf(q, F); if (!A) { why(g, out, F.months.length && F.all.v > 0 ? "Its last three months come to nothing above zero." : "Days of stock need months and a figure on hand."); return; }
      var k = t.k == null || t.flat ? 1 : soft(c01(t.k)), z = g.z, D = A.days, per = D > 60 ? Math.ceil(D / 60) : 1, cells = Math.max(1, Math.ceil(D / per)), lw = Math.min(g.bw * 0.36, z * 10), aw = g.bw - lw - g.p;
      var cols = Math.min(cells, Math.max(7, Math.ceil(Math.sqrt(cells * aw / g.bh)))), rws = Math.ceil(cells / cols), s = Math.min(aw / cols, g.bh / rws), gp = Math.max(1, s * 0.16 * g.gx), y0 = g.y0 + (g.bh - rws * s) / 2, now = D * k;
      for (var i = 0; i < cells; i++) { var f = c01(now / per - i); if (!t.flat && f <= 0) break; out.push({ i: "d" + i, t: "rect", x: g.x0 + (i % cols) * s + gp / 2, y: y0 + Math.floor(i / cols) * s + gp / 2, w: s - gp, h: s - gp, r: q.rd === "sq" ? 0 : (s - gp) * (q.rd === "rnd" ? 0.4 : 0.18), c: "brand", o: t.flat ? 0.85 : 0.25 + 0.6 * f }); }
      var lx = g.x0 + aw + g.p, ds = String(Math.round(now));
      out.push({ i: "fig", t: "text", x: lx, y: g.y0 + g.bh / 2 - z * 1.2, v: ds, z: Math.max(10, Math.min(z * 2.4, lw / Math.max(3, ds.length) / 0.6)), a: "l", c: "text", b: 1 });
      out.push({ i: "dw", t: "text", x: lx, y: g.y0 + g.bh / 2 + z * 0.4, v: "days of stock", z: z * 0.9, a: "l", c: "mute", tr: 1 });
      out.push({ i: "on", t: "text", x: lx, y: g.y0 + g.bh / 2 + z * 1.7, v: cut(like([F.all.s], [F.all.v || 1], A.on), lw / (z * 0.58)), z: z * 0.85, a: "l", c: "text" });
      out.push({ i: "pa", t: "text", x: lx, y: g.y0 + g.bh / 2 + z * 2.9, v: cut(like(F.tot.s, F.tot.v, A.pace), lw * 0.5 / (z * 0.58)), z: z * 0.85, a: "l", c: "mute" });
      out.push({ i: "pw", t: "text", x: lx + (String(like(F.tot.s, F.tot.v, A.pace)).length + 1) * z * 0.5, y: g.y0 + g.bh / 2 + z * 2.9, v: "a day", z: z * 0.85, a: "l", c: "mute", tr: 1 });
    }
  };
  Object.keys(WLD).forEach(function (k) { DRAW[k] = WLD[k]; });
  var READL = {
    sent: function (q, F, t, out) { var tx = phrase(q, F, t.fr); if (!tx) { out.too = 1; return; } var k = t.k == null ? 1 : c01(t.k); out.text = tx; out.typed = k >= 1 ? tx.length : Math.round(tx.length * k); out.month = ""; },
    hit: function (q, F, t, out) { var Hh = hitOf(q, F), V = Hh.v, tg = Hh.tg; if (!V || !(tg > 0)) { out.too = 1; return; } var k = t.k == null ? 1 : soft(c01(t.k)); out.target = tg; out.v = r3(V * k); out.hit = V * k >= tg - 1e-9; out.month = ""; },
    record: function (q, F, t, out) { var R = recordOf(F); if (!R) { out.too = 1; return; } out.best = R.S.names[R.best]; out.broke = R.broke; out.by = R.by; out.latest = R.S.names[R.last]; out.month = ""; },
    few: function (q, F, t, out) { var W = fewOf(F); if (!W || W.list.length < 2) { out.too = 1; return; } out.few = W.list.slice(0, W.few).map(function (x) { return x.n; }); out.of = W.list.length; out.cum = W.list.map(function (x) { return r3(x.cum); }); out.month = ""; },
    smalls: function (q, F, t, out) { var n = F.months.length, rows = F.rows.slice(0, 6); if (n < 2 || !rows.length) { out.too = 1; return; } var k = t.k == null ? 1 : c01(t.k); out.charts = rows.map(function (r) { return r.n; }); out.month = F.names[Math.round(k * (n - 1))] || ""; },
    lamps: function (q, F, t, out) { var rows = F.rows.slice(0, 10); if (rows.length < 2) { out.too = 1; return; } var Lp = lampOf(q, F); out.by = Lp.by; out.lights = rows.map(function (r) { return [r.n, Lp.st[r.n]]; }); out.on = rows.filter(function (_, i) { return t.k == null || seqk(q, t.k, i, rows.length, 0.35) >= 0.6; }).length; out.month = ""; },
    stars: function (q, F, t, out) { var A = starsOf(q, F); if (!(A.tg > 0) || !(F.all.v > 0)) { out.too = 1; return; } var k = t.k == null ? 1 : soft(c01(t.k)); out.rating = A.r; out.target = A.tg; out.lit = r3(A.r * k); out.month = ""; },
    rate: function (q, F, t, out) { var A = rateOf(F); if (!A) { out.too = 1; return; } out.per = A.per; out.span = A.span; out.day = A.day; out.days = A.days; out.month = A.month; },
    onein: function (q, F, t, out) { var O = oneIn(q, F); if (!O) { out.too = 1; return; } out.n = O.n; out.share = O.share; out.name = O.name; out.month = ""; },
    watch: function (q, F, t, out) { var Lp = lapsOf(F); if (!Lp) { out.too = 1; return; } var k = t.k == null ? 1 : soft(c01(t.k)); out.order = Lp.order.map(function (x) { return x.n; }); out.full = Lp.full; out.done = Lp.order.filter(function (x) { return Lp.max * k + 1e-9 >= x.v; }).length; out.month = ""; },
    stock: function (q, F, t, out) { var A = stockOf(q, F); if (!A) { out.too = 1; return; } out.days = A.days; out.pace = A.pace; out.on = A.on; out.month = ""; }
  };
  Object.keys(READL).forEach(function (k) { READ[k] = READL[k]; });
  // ---- more living blocks, the second batch, wave 1: ordinary data (plan step L14; the owner's observation 163: "Add all 24"). Thirteen
  // more rules of `DRAW` and `READ`, in the gallery's families they belong to (change and comparison, races and rankings, parts of a
  // whole, time and rhythm); what a block cannot draw with the figures it has is said in one line (`why`). Each fixed rule is written once:
  //   twoOf(F)        the two largest members (a gap and a head-to-head), by their wholes, the first on a tie
  //   gapOf(F)        a gap that closes: the two members' difference in the first month and the latest; it closes when the latest is smaller
  //   h2hOf(F)        a head-to-head: a round a month (the last twelve), each won by the larger figure (a tie is no one's); no months: one round
  //   bandOf(F)       ranges that breathe: each member's lowest and highest month, and where its latest stands between them
  //   iceOf(F)        an iceberg: the largest member above the water, the others below it; what shows is its share of the whole
  //   photoOf(F)      a photo finish: the members by their figure, the margin between the first two (and its share of the second)
  //   medalOf(F)      a medal table: each month's top three take gold, silver and bronze; ordered by golds, then silvers, then bronzes
  //   sliceOf(q, F)   a donut that pulls out a slice: the member said (`hi`), else the largest, with its share
  //   pieces(F, N)    a puzzle, a wall, a crowd: N pieces dealt to the members by their shares (`apportion`), largest first
  //   nestOf(F)       circles within circles: each member a circle whose area is its figure, the largest outside, all resting on one point
  //   ringsTree(F)    tree rings: a ring a month (the last twenty-four), its width its figure, the oldest at the core
  var WL14 = ["gap", "h2h", "band", "ice", "balloon", "photo", "medal", "slice", "puzzle", "brick", "crowd", "nest", "tring"];
  var BRICKS = 40, PIECES = 20, CROWD = 100;
  function rowOf(F, nm) { for (var i = 0; i < F.rows.length; i++) if (F.rows[i].n === nm) return F.rows[i]; return null; }
  function twoOf(F) { var S = sides({}, F); return S.length === 2 ? [rowOf(F, S[0].n), rowOf(F, S[1].n)] : null; }
  function gapOf(F) {
    var n = F.months.length, T = twoOf(F); if (n < 2 || !T) return null; var a = Math.max(0, n - 12), A = T[0], B = T[1], d = [];
    for (var j = a; j < n; j++) d.push((A.v[j] || 0) - (B.v[j] || 0));
    var d0 = Math.abs(d[0]), d1 = Math.abs(d[d.length - 1]);
    return { A: A, B: B, from: a, d: d, first: r3(d0), last: r3(d1), closes: d1 < d0 - 1e-9, by: r3(Math.abs(d0 - d1)) };
  }
  function h2hOf(F) {
    var n = F.months.length, T = twoOf(F); if (!T) return null; var A = T[0], B = T[1], R = [], a = Math.max(0, n - 12);
    if (n >= 2) for (var j = a; j < n; j++) R.push({ n: F.names[j] || F.months[j], a: A.v[j] || 0, b: B.v[j] || 0, sa: A.s[j], sb: B.s[j] });
    else R.push({ n: F.m, a: whole(A), b: whole(B), sa: wsay(A), sb: wsay(B) });
    R.forEach(function (r) { r.w = r.a > r.b ? 0 : r.b > r.a ? 1 : -1; });
    return { A: A, B: B, rounds: R, wa: R.filter(function (r) { return r.w === 0; }).length, wb: R.filter(function (r) { return r.w === 1; }).length };
  }
  function bandOf(F) {
    var n = F.months.length; if (n < 2 || !F.rows.length) return null;
    return F.rows.slice(0, 8).map(function (r, i) { var lo = Math.min.apply(null, r.v), hi = Math.max.apply(null, r.v), L = r.v[n - 1] || 0; return { n: r.n, i: i, lo: lo, hi: hi, last: L, s: r.s[n - 1], at: hi > lo ? r3((L - lo) / (hi - lo)) : 1, ls: r.s[r.v.indexOf(lo)], hs: r.s[r.v.indexOf(hi)] }; });
  }
  function bigFirst(F, n) { var P = parts(F, n); return { list: P.list.filter(function (x) { return x.v > 0; }).sort(function (a, b) { return b.v - a.v || a.i - b.i; }), sum: P.sum }; }
  function iceOf(F) { var P = bigFirst(F, 8); if (P.list.length < 2 || !(P.sum > 0)) return null; return { top: P.list[0], below: P.list.slice(1), sum: P.sum, share: r3(P.list[0].v / P.sum) }; }
  function photoOf(F) { var P = bigFirst(F, 6); if (P.list.length < 2) return null; var a = P.list[0], b = P.list[1]; return { order: P.list, margin: r3(a.v - b.v), share: b.v > 0 ? r3((a.v - b.v) / b.v) : 0, max: a.v }; }
  function medalOf(F) {
    var n = F.months.length, rows = F.rows.slice(0, 8); if (n < 1 || rows.length < 2) return null;
    var T = rows.map(function (r, i) { return { n: r.n, i: i, m: [0, 0, 0], by: [] }; });
    for (var j = 0; j < n; j++) { var o = T.slice().sort(function (a, b) { return (rows[b.i].v[j] || 0) - (rows[a.i].v[j] || 0) || a.i - b.i; }); for (var p = 0; p < 3 && p < o.length; p++) if ((rows[o[p].i].v[j] || 0) > 0) o[p].by.push([j, p]); }
    return { n: n, rows: T, at: function (m) { var L = T.map(function (x) { var c = [0, 0, 0]; x.by.forEach(function (b) { if (b[0] < m) c[b[1]]++; }); return { n: x.n, i: x.i, m: c }; });
      return L.sort(function (a, b) { return b.m[0] - a.m[0] || b.m[1] - a.m[1] || b.m[2] - a.m[2] || a.i - b.i; }); } };
  }
  function sliceOf(q, F) {
    var P = parts(F, 8), L = P.list.filter(function (x) { return x.v > 0; }); if (L.length < 2 || !(P.sum > 0)) return null;
    var pick = (q && q.hi && L.filter(function (x) { return x.n === q.hi; })[0]) || L.slice().sort(function (a, b) { return b.v - a.v || a.i - b.i; })[0];
    return { list: L, sum: P.sum, out: pick, share: r3(pick.v / P.sum) };
  }
  function pieces(F, N) {
    var P = bigFirst(F, 8), L = P.list; if (!L.length || !(P.sum > 0)) return null; var k = deal(L, P.sum, N), out = [];
    L.forEach(function (x, i) { for (var c = 0; c < k[i]; c++) out.push(i); }); return { list: L, sum: P.sum, n: k, of: out, per: r3(P.sum / N) };
  }
  function nestOf(F) { var P = bigFirst(F, 6); if (P.list.length < 2) return null; var mx = P.list[0].v; return { list: P.list, r: P.list.map(function (x) { return r3(Math.sqrt(x.v / mx)); }) }; }
  function ringsTree(F) {
    var n = F.months.length; if (n < 2) return null; var a = Math.max(0, n - 24), v = F.tot.v.slice(a).map(function (x) { return Math.max(0, x || 0); }), sum = v.reduce(function (s, x) { return s + x; }, 0); if (!(sum > 0)) return null;
    var c = 0, out = v.map(function (x) { var r0 = c; c += x; return { r0: r3(r0 / sum), r1: r3(c / sum) }; });
    var mx = 0; v.forEach(function (x, i) { if (x > v[mx]) mx = i; });
    return { v: v, s: F.tot.s.slice(a), names: F.names.slice(a), rings: out, widest: mx };
  }
  function upTo(k, flat) { return k == null || flat ? 1 : soft(c01(k)); }
  var WLD14 = {
    // a gap that closes: two members' lines over the months, the band between them filling as they go; the gap said at the end
    gap: function (q, F, t, g, out) {
      head(g, out, ""); var G2 = gapOf(F); if (!G2) { why(g, out, "A gap needs months and two members."); return; }
      var A = G2.A, B = G2.B, a = G2.from, N = G2.d.length, k = lit(t.k, t.flat), z = Math.max(7, g.z * 0.85), lw = Math.min(g.bw * 0.26, z * 8), cw = g.bw - lw, bh = g.bh - z * 1.6;
      var av = A.v.slice(a), bv = B.v.slice(a), all = av.concat(bv), mn = Math.min.apply(null, all), mx = Math.max.apply(null, all), sp = mx - mn || 1;
      var X = function (j) { return g.x0 + cw * j / (N - 1); }, Y = function (v) { return g.y0 + bh - (v - mn) / sp * bh * 0.92 - bh * 0.04; };
      var pa = av.map(function (v, j) { return [X(j), Y(v)]; }), pb = bv.map(function (v, j) { return [X(j), Y(v)]; }), da = along(pa, k), db = along(pb, k);
      if (da.length > 1) out.push({ i: "band", t: "path", d: poly(da.concat(db.slice().reverse())) + "Z", fl: 1, c: "brand", o: 0.16 });
      g.m = A.n; if (da.length > 1) out.push({ i: "la", t: "path", d: poly(da), c: "brand", sw: Math.max(1.4, g.u * 0.009 * g.tk), cap: 1 });
      g.m = B.n; if (db.length > 1) out.push({ i: "lb", t: "path", d: poly(db), c: "strong", sw: Math.max(1.4, g.u * 0.009 * g.tk), cap: 1 }); g.m = null;
      var ha = da[da.length - 1], hb = db[db.length - 1], j1 = Math.min(N - 1, Math.round(k * (N - 1)));
      if (ha && hb) { out.push({ i: "gl", t: "path", d: poly([[ha[0], ha[1]], [hb[0], hb[1]]]), c: "text", sw: 1, dash: 1, o: 0.7 }); out.push({ i: "gv", t: "text", x: ha[0] - z * 0.4, y: (ha[1] + hb[1]) / 2, v: like(A.s, A.v, Math.abs(G2.d[j1])), z: z * 0.9, a: "r", c: "text", b: 1 }); }
      var lx = g.x0 + cw + z * 0.8;
      out.push({ i: "na", t: "text", x: lx, y: Y(av[N - 1]), v: cut(A.n, lw / (z * 0.58)), z: z, a: "l", c: "brand", b: 1, mb: A.n, o: k >= 1 ? 1 : 0.6 });
      out.push({ i: "nb", t: "text", x: lx, y: Y(bv[N - 1]) + (Math.abs(Y(bv[N - 1]) - Y(av[N - 1])) < z * 1.2 ? z * 1.2 * (Y(bv[N - 1]) >= Y(av[N - 1]) ? 1 : -1) : 0), v: cut(B.n, lw / (z * 0.58)), z: z, a: "l", c: "strong", b: 1, mb: B.n, o: k >= 1 ? 1 : 0.6 });
      ticks(g, out, { names: F.names.slice(a) }, pa.map(function (p) { return p[0]; }), g.y0 + bh + z * 0.9, z * 0.85);
      if (k >= 1) out.push({ i: "say", t: "text", x: g.x0 + g.bw, y: g.y0 - z * 0.1, v: G2.closes ? "The gap closes" : "The gap widens", z: z, a: "r", c: G2.closes ? "ok" : "bad", b: 1, tr: 1 });
    },
    // a head-to-head: the two largest members face each other, a round a month; the larger bar of each round lights, the score counts
    h2h: function (q, F, t, g, out) {
      head(g, out, ""); var H = h2hOf(F); if (!H) { why(g, out, "A head-to-head needs two members."); return; }
      var R = H.rounds, N = R.length, z = Math.max(7, g.z * 0.85), top = z * 3.2, rh = Math.min(z * 1.8, (g.bh - top) / N), cx = g.x0 + g.bw / 2, half = g.bw * 0.5 - z * 2.4, mx = Math.max.apply(null, R.map(function (r) { return Math.max(r.a, r.b); }).concat([1e-9])), wa = 0, wb = 0;
      R.forEach(function (r, i) {
        var p = seqk(q, t.k, i, N, 0.3), y = g.y0 + top + i * rh, bh2 = rh * 0.62 * g.gf / (g.gf || 1), on = t.flat || p >= 0.99; if (on && r.w === 0) wa++; if (on && r.w === 1) wb++;
        if (p <= 0.01) return;
        g.m = H.A.n; out.push({ i: "a" + i, t: "rect", x: cx - z * 1.6 - half * r.a / mx * p, y: y, w: Math.max(0.5, half * r.a / mx * p), h: bh2, r: Math.min(g.u * 0.01, bh2 / 3), c: on && r.w === 0 ? "brand" : "track" });
        g.m = H.B.n; out.push({ i: "b" + i, t: "rect", x: cx + z * 1.6, y: y, w: Math.max(0.5, half * r.b / mx * p), h: bh2, r: Math.min(g.u * 0.01, bh2 / 3), c: on && r.w === 1 ? "strong" : "track" }); g.m = null;
        if (rh >= z * 1.1) out.push({ i: "r" + i, t: "text", x: cx, y: y + bh2 / 2, v: cut(r.n, 4), z: z * 0.8, a: "m", c: "mute" });
      });
      var sz = Math.min(z * 2.2, top * 0.6);
      out.push({ i: "sc", t: "text", x: cx, y: g.y0 + sz * 0.6, v: wa + " – " + wb, z: sz, a: "m", c: "text", b: 1 });
      out.push({ i: "na", t: "text", x: cx - sz * 2, y: g.y0 + sz * 0.6, v: cut(H.A.n, (half - sz) / (z * 0.58)), z: z, a: "r", c: "brand", b: 1, mb: H.A.n });
      out.push({ i: "nb", t: "text", x: cx + sz * 2, y: g.y0 + sz * 0.6, v: cut(H.B.n, (half - sz) / (z * 0.58)), z: z, a: "l", c: "strong", b: 1, mb: H.B.n });
    },
    // ranges that breathe: each member's range from its lowest month to its highest opens out from the middle, its latest a dot
    band: function (q, F, t, g, out) {
      head(g, out, ""); var L = bandOf(F); if (!L) { why(g, out, "Ranges need months and a grouping."); return; }
      var N = L.length, z = Math.max(7, Math.min(g.z * 0.9, g.bh / (N + 0.5) * 0.5)), nw = Math.min(g.bw * 0.26, z * 7), vw = z * 4, x0 = g.x0 + nw, aw = g.bw - nw - vw, lh = g.bh / N;
      var mn = Math.min.apply(null, L.map(function (x) { return x.lo; })), mx = Math.max.apply(null, L.map(function (x) { return x.hi; })), sp = mx - mn || 1, X = function (v) { return x0 + (v - mn) / sp * aw; }, h = Math.max(3, Math.min(lh * 0.42, g.u * 0.05) * g.tk);
      L.forEach(function (x, i) {
        var p = seqk(q, t.k, i, N, 0.45), y = g.y0 + (i + 0.5) * lh, mid = (X(x.lo) + X(x.hi)) / 2, w = Math.max(h, (X(x.hi) - X(x.lo)) * p); g.m = x.n;
        out.push({ i: "n" + i, t: "text", x: g.x0, y: y, v: cut(x.n, nw / (z * 0.58)), z: z, a: "l", c: "text" });
        out.push({ i: "r" + i, t: "rect", x: mid - w / 2, y: y - h / 2, w: w, h: h, r: h / 2, c: hue(q, i), o: 0.35 });
        if (p > 0.6) out.push({ i: "d" + i, t: "dot", x: X(x.last), y: y, r: h * 0.75, c: hue(q, i), s: "ground", sw: 1, o: t.flat ? 1 : c01((p - 0.6) / 0.4) });
        out.push({ i: "v" + i, t: "text", x: g.x0 + g.bw, y: y, v: x.s, z: z * 0.95, a: "r", c: p >= 0.99 ? "text" : "mute", b: p >= 0.99 ? 1 : 0 });
      });
      g.m = null;
    },
    // an iceberg: the largest member stands above the water; as the water clears, the others show below it, layer by layer
    ice: function (q, F, t, g, out) {
      head(g, out, ""); var I = iceOf(F); if (!I) { why(g, out, "An iceberg needs a grouping's figures."); return; }
      var k = lit(t.k, t.flat), z = Math.max(7, g.z * 0.85), lw = Math.min(g.bw * 0.38, z * 11), cx = g.x0 + (g.bw - lw) / 2, W0 = (g.bw - lw) * 0.9, H = g.bh - z * 0.6, mn = 0.08;
      var hs = [I.top].concat(I.below).map(function (x) { return Math.max(mn, x.v / I.sum); }), tot = hs.reduce(function (a, b) { return a + b; }, 0), hh = hs.map(function (x) { return x / tot * H; });
      var wl = g.y0 + z * 0.3 + hh[0], wid = function (y) { var f = c01((y - wl) / Math.max(1, H - hh[0])); return W0 * (1 - 0.62 * f); };
      out.push({ i: "sea", t: "rect", x: g.x0, y: wl, w: g.bw - lw + z, h: g.y0 + g.bh - wl, c: "brand", o: 0.08 });
      var tip = soft(c01(k / 0.35)), tw = wid(wl) * 0.7; g.m = I.top.n;
      out.push({ i: "tip", t: "path", d: poly([[cx - tw / 2, wl], [cx - tw * 0.12, wl - hh[0] * tip], [cx + tw * 0.08, wl - hh[0] * tip * 0.86], [cx + tw / 2, wl]]) + "Z", fl: 1, c: "brand", o: 0.9 });
      out.push({ i: "tn", t: "text", x: cx, y: wl - z * 0.6, v: cut(I.top.n, tw / (z * 0.6)), z: z, a: "m", c: "white", b: 1, o: tip }); g.m = null;
      var y = wl; I.below.forEach(function (x, i) {
        var p = seqk(q, t.k == null ? null : c01((k - 0.35) / 0.65), i, I.below.length, 0.5), y1 = y + hh[i + 1], w0 = wid(y), w1 = wid(y1); g.m = x.n;
        if (p > 0.01) out.push({ i: "l" + i, t: "path", d: poly([[cx - w0 / 2, y + 1], [cx + w0 / 2, y + 1], [cx + w1 / 2, y1], [cx - w1 / 2, y1]]) + "Z", fl: 1, c: hue(q, i + 1), o: 0.25 + 0.45 * p });
        if (p > 0.5 && y1 - y >= z * 1.1) out.push({ i: "ln" + i, t: "text", x: cx, y: (y + y1) / 2, v: cut(x.n + "  " + x.s, w1 / (z * 0.56)), z: z * 0.85, a: "m", c: "text", o: p });
        y = y1;
      });
      g.m = null; out.push({ i: "wl", t: "path", d: poly([[g.x0, wl], [g.x0 + g.bw - lw + z, wl]]), c: "brand", sw: Math.max(1, g.u * 0.005), o: 0.7 });
      var lx = g.x0 + g.bw - lw + z * 1.6, pc = Math.round(I.share * 100) + "%";
      out.push({ i: "fig", t: "text", x: lx, y: g.y0 + g.bh * 0.3, v: pc, z: Math.max(10, Math.min(z * 2.4, lw / 4 / 0.6)), a: "l", c: "text", b: 1, o: tip });
      out.push({ i: "fw", t: "text", x: lx, y: g.y0 + g.bh * 0.3 + z * 1.8, v: "above the water", z: z * 0.9, a: "l", c: "mute", tr: 1, o: tip });
      out.push({ i: "fb", t: "text", x: lx, y: g.y0 + g.bh * 0.3 + z * 3.2, v: String(I.below.length), z: z * 0.9, a: "l", c: "text", b: 1, o: c01((k - 0.35) / 0.3) });
      out.push({ i: "fbw", t: "text", x: lx + (String(I.below.length).length + 1) * z * 0.55, y: g.y0 + g.bh * 0.3 + z * 3.2, v: "below it", z: z * 0.9, a: "l", c: "mute", tr: 1, o: c01((k - 0.35) / 0.3) });
    },
    // balloons that rise: a balloon a member, each rising on its string to a height as large as its figure
    balloon: function (q, F, t, g, out) {
      head(g, out, ""); var P = parts(F, 8), L = P.list; if (L.length < 2) { why(g, out, "Balloons need a grouping's figures."); return; }
      var N = L.length, z = Math.max(7, g.z * 0.85), cw = g.bw / N, R = Math.max(5, Math.min(cw * 0.36, g.bh * 0.14)), gy = g.y0 + g.bh - z * 1.2, top = g.y0 + R + z * 0.2, mx = Math.max.apply(null, L.map(function (x) { return x.v; }).concat([1e-9]));
      out.push({ i: "gr", t: "path", d: poly([[g.x0, gy], [g.x0 + g.bw, gy]]), c: "text", sw: 1, o: 0.4 });
      L.forEach(function (x, i) {
        var p = seqk(q, t.k, i, N, 0.55), cx = g.x0 + (i + 0.5) * cw, yh = gy - R * 1.4 - (gy - R * 1.4 - top) * x.v / mx, y = gy - R * 1.4 + (yh - gy + R * 1.4) * p, sw2 = Math.sin(i * 1.7) * cw * 0.06 * p; g.m = x.n;
        out.push({ i: "s" + i, t: "path", d: poly([[cx, gy], [cx + sw2, (gy + y + R) / 2], [cx, y + R * 1.15]]), c: "mute", sw: 1 });
        out.push({ i: "b" + i, t: "dot", x: cx, y: y, r: R, c: hue(q, i) });
        out.push({ i: "k" + i, t: "path", d: poly([[cx - R * 0.16, y + R * 1.18], [cx, y + R * 0.95], [cx + R * 0.16, y + R * 1.18]]) + "Z", fl: 1, c: hue(q, i) });
        out.push({ i: "v" + i, t: "text", x: cx, y: y - R - z * 0.55, v: x.s, z: z * 0.9, a: "m", c: "text", b: 1, o: p });
        out.push({ i: "n" + i, t: "text", x: cx, y: gy + z * 0.75, v: cut(x.n, cw / (z * 0.56)), z: z * 0.85, a: "m", c: "mute" });
      });
      g.m = null;
    },
    // a photo finish: lanes, the members racing to the line at their figure; the first two meet the line close, a frame says by how much
    photo: function (q, F, t, g, out) {
      head(g, out, ""); var Ph = photoOf(F); if (!Ph) { why(g, out, "A photo finish needs two members or more."); return; }
      var L = Ph.order, N = L.length, k = upTo(t.k, t.flat), z = Math.max(7, Math.min(g.z * 0.9, g.bh / (N + 1.4) * 0.5)), nw = Math.min(g.bw * 0.24, z * 7), x0 = g.x0 + nw, fw = (g.bw - nw) * 0.86, lh = (g.bh - z * 1.6) / N, R = Math.max(2.5, Math.min(lh * 0.3, z * 0.6));
      var fx = x0 + fw; out.push({ i: "fin", t: "rect", x: fx - 1, y: g.y0, w: 2, h: lh * N, c: "text", o: 0.6 });
      L.forEach(function (x, r) {
        var y = g.y0 + (r + 0.5) * lh, f = Math.min(1, k * Ph.max / x.v) * (x.v / Ph.max), cx = x0 + fw * f; g.m = x.n;
        out.push({ i: "ln" + r, t: "path", d: poly([[x0, y + lh / 2], [fx, y + lh / 2]]), c: "track", sw: 1 });
        out.push({ i: "n" + r, t: "text", x: g.x0, y: y, v: cut(x.n, nw / (z * 0.58)), z: z, a: "l", c: r < 2 ? "text" : "mute", b: r === 0 && k >= 1 ? 1 : 0 });
        out.push({ i: "tr" + r, t: "rect", x: x0, y: y - R * 0.25, w: Math.max(0.5, cx - x0), h: R * 0.5, c: hue(q, r), o: 0.3 });
        out.push({ i: "d" + r, t: "dot", x: cx, y: y, r: R, c: hue(q, r), top: 1 });
        if (k >= 1) out.push({ i: "v" + r, t: "text", x: g.x0 + g.bw, y: y, v: x.s, z: z * 0.9, a: "r", c: "text" });
      });
      g.m = null;
      if (k >= 1) {
        var y0 = g.y0 + lh * 0.1, hh = lh * 1.8, fr = z * 2.4;
        out.push({ i: "ph", t: "rect", x: fx - fr, y: y0, w: fr * 2, h: hh, r: 2, c: "text", ol: 1, sw: 1.2, o: 0.8, top: 1 });
        var bys = like([L[0].s], [L[0].v || 1], Ph.margin) + (Ph.share ? " (" + (Math.round(Ph.share * 1000) / 10) + "%)" : "");
        out.push({ i: "byw", t: "text", x: g.x0 + g.bw - bys.length * z * 0.58 - z * 0.5, y: g.y0 + g.bh - z * 0.5, v: "Won by", z: z * 0.9, a: "r", c: "mute", tr: 1 });
        out.push({ i: "by", t: "text", x: g.x0 + g.bw, y: g.y0 + g.bh - z * 0.5, v: bys, z: z * 0.95, a: "r", c: "text", b: 1 });
      }
    },
    // a medal table: month by month the top three of each month take gold, silver and bronze; the table reorders as the medals come
    medal: function (q, F, t, g, out) {
      head(g, out, ""); var M = medalOf(F); if (!M) { why(g, out, "A medal table needs a grouping's months."); return; }
      var k = lit(t.k, t.flat), m = t.flat || k >= 1 ? M.n : Math.floor(k * M.n + 1e-9), T = M.at(Math.max(m, 0)), N = T.length, z = Math.max(7, Math.min(g.z * 0.9, g.bh / (N + 1.6) * 0.55)), rh = (g.bh - z * 1.6) / N, nw = g.bw - z * 9.6, cols = ["warn", "grey", "strong"];
      [0, 1, 2].forEach(function (c) { var x = g.x0 + nw + z * (1.2 + c * 3); out.push({ i: "h" + c, t: "dot", x: x, y: g.y0 + z * 0.5, r: z * 0.42, c: cols[c] }); });
      out.push({ i: "mo", t: "text", x: g.x0, y: g.y0 + z * 0.5, v: m > 0 ? F.names[m - 1] || "" : "", z: z * 0.85, a: "l", c: "mute" });
      T.forEach(function (x, r) {
        var y = g.y0 + z * 1.6 + (r + 0.5) * rh; g.m = x.n;
        out.push({ i: "n" + x.i, t: "text", x: g.x0, y: y, v: cut((r + 1) + ". " + x.n, nw / (z * 0.58)), z: z, a: "l", c: r === 0 && m > 0 ? "text" : "mute", b: r === 0 && m > 0 ? 1 : 0 });
        [0, 1, 2].forEach(function (c) { out.push({ i: "c" + x.i + "_" + c, t: "text", x: g.x0 + nw + z * (1.2 + c * 3), y: y, v: String(x.m[c]), z: z, a: "m", c: x.m[c] ? "text" : "mute", b: c === 0 && x.m[c] ? 1 : 0 }); });
      });
      g.m = null;
    },
    // a donut that pulls out a slice: the donut fills round, then one slice (the member said, else the largest) moves out and says its share
    slice: function (q, F, t, g, out) {
      head(g, out, ""); var S = sliceOf(q, F); if (!S) { why(g, out, "A donut needs a grouping's figures."); return; }
      var k = lit(t.k, t.flat), z = Math.max(7, g.z * 0.85), lw = Math.min(g.bw * 0.38, z * 11), R = Math.max(12, Math.min(g.bh / 2 * 0.86, (g.bw - lw) / 2 * 0.86)), cx = g.x0 + (g.bw - lw) / 2, cy = g.y0 + g.bh / 2, ri = R * (q.tk === "thick" ? 0.45 : q.tk === "thin" ? 0.72 : 0.6);
      var fill = soft(c01(k / 0.6)), pull = t.flat ? 1 : soft(c01((k - 0.6) / 0.4)), a = 0;
      S.list.forEach(function (x, i) {
        var f = x.v / S.sum, a0 = a, a1 = Math.min(a + f, fill); a += f; if (a1 <= a0 + 1e-4) return; var me = x === S.out, md = (a0 + a1) / 2 * 2 * Math.PI - Math.PI / 2, off = me ? R * 0.14 * pull : 0, ox = Math.cos(md) * off, oy = Math.sin(md) * off;
        var arc = function (rr, b0, b1, n) { var p = []; for (var s = 0; s <= n; s++) { var an = (b0 + (b1 - b0) * s / n) * 2 * Math.PI - Math.PI / 2; p.push([cx + ox + Math.cos(an) * rr, cy + oy + Math.sin(an) * rr]); } return p; }, ns = Math.max(2, Math.ceil((a1 - a0) * 48));
        g.m = x.n; out.push({ i: "w" + i, t: "path", d: poly(arc(R, a0, a1, ns).concat(arc(ri, a0, a1, ns).reverse())) + "Z", fl: 1, c: me ? "brand" : hue(q, i + 1), o: me ? 1 : 0.35 + 0.35 * (1 - pull), s: "ground", sw: 1 });
      });
      g.m = null; var lx = g.x0 + g.bw - lw + z, pc = Math.round(S.share * 100) + "%";
      out.push({ i: "fig", t: "text", x: lx, y: cy - z * 1, v: pc, z: Math.max(10, Math.min(z * 2.4, lw / 4 / 0.6)), a: "l", c: "text", b: 1, o: pull });
      out.push({ i: "nm", t: "text", x: lx, y: cy + z * 0.9, v: cut(S.out.n, lw / (z * 0.58)), z: z, a: "l", c: "brand", b: 1, o: pull, mb: S.out.n });
      out.push({ i: "vs", t: "text", x: lx, y: cy + z * 2.1, v: S.out.s, z: z * 0.9, a: "l", c: "mute", o: pull });
    },
    // a puzzle that assembles: twenty pieces, dealt to the members by their shares, fly in one by one and lock into the picture
    puzzle: function (q, F, t, g, out) {
      head(g, out, ""); var Pz = pieces(F, PIECES); if (!Pz || Pz.list.length < 2) { why(g, out, "A puzzle needs a grouping's figures."); return; }
      var z = Math.max(7, g.z * 0.85), lw = Math.min(g.bw * 0.32, z * 9), cols = 5, rws = 4, s = Math.min((g.bw - lw) / cols, g.bh / rws), x0 = g.x0, y0 = g.y0 + (g.bh - rws * s) / 2, nb = s * 0.13;
      Pz.of.forEach(function (m, i) {
        var p = seqk(q, t.k, i, PIECES, 0.25), c = i % cols, r = Math.floor(i / cols), x = x0 + c * s, y = y0 + r * s, dx = (1 - p) * ((i * 37) % 7 - 3) * s * 0.5, dy = (1 - p) * (((i * 53) % 5) - 2) * s * 0.5; if (p <= 0.01) return; g.m = Pz.list[m].n;
        out.push({ i: "p" + i, t: "rect", x: x + dx + 1, y: y + dy + 1, w: s - 2, h: s - 2, r: q.rd === "sq" ? 0 : s * 0.08, c: hue(q, m), o: 0.4 + 0.6 * p, rot: r3((1 - p) * ((i % 3) - 1) * 25) });
        if (c < cols - 1) out.push({ i: "kx" + i, t: "dot", x: x + dx + s, y: y + dy + s / 2, r: nb, c: hue(q, m), o: 0.4 + 0.6 * p });
        if (r < rws - 1) out.push({ i: "ky" + i, t: "dot", x: x + dx + s / 2, y: y + dy + s, r: nb, c: hue(q, m), o: 0.4 + 0.6 * p });
      });
      g.m = null; pieceKey(q, g, out, Pz, x0 + cols * s + z, lw - z, z, "a piece");
    },
    // a wall built brick by brick: forty bricks, dealt to the members by their shares, laid course by course from the ground up
    brick: function (q, F, t, g, out) {
      head(g, out, ""); var Pz = pieces(F, BRICKS); if (!Pz || Pz.list.length < 2) { why(g, out, "A wall needs a grouping's figures."); return; }
      var z = Math.max(7, g.z * 0.85), lw = Math.min(g.bw * 0.32, z * 9), per = 6, rws = Math.ceil(BRICKS / per), bw2 = (g.bw - lw) / (per + 0.5), bh2 = Math.min(g.bh / rws, bw2 * 0.6), gp = Math.max(1, bh2 * 0.12 * g.gx), base = g.y0 + g.bh;
      Pz.of.forEach(function (m, i) {
        var p = seqk(q, t.k, i, BRICKS, 0.12), r = Math.floor(i / per), c = i % per, x = g.x0 + c * bw2 + (r % 2 ? bw2 / 2 : 0), y = base - (r + 1) * bh2; if (p <= 0.01) return; g.m = Pz.list[m].n;
        out.push({ i: "b" + i, t: "rect", x: x + gp / 2, y: y + gp / 2 - (1 - p) * bh2 * 2, w: bw2 - gp, h: bh2 - gp, r: q.rd === "rnd" ? bh2 * 0.3 : q.rd === "sq" ? 0 : bh2 * 0.1, c: hue(q, m), o: p });
      });
      g.m = null; pieceKey(q, g, out, Pz, g.x0 + (per + 0.5) * bw2 + z, lw - z, z, "a brick");
    },
    // a crowd of a hundred: a hundred people, dealt to the members by their shares, coming in member by member
    crowd: function (q, F, t, g, out) {
      head(g, out, ""); var Pz = pieces(F, CROWD); if (!Pz || Pz.list.length < 2) { why(g, out, "A crowd needs a grouping's figures."); return; }
      var z = Math.max(7, g.z * 0.85), lw = Math.min(g.bw * 0.32, z * 9), cols = 20, rws = 5, s = Math.min((g.bw - lw) / cols, g.bh / rws), y0 = g.y0 + (g.bh - rws * s) / 2, k = lit(t.k, t.flat);
      Pz.of.forEach(function (m, i) {
        var p = t.flat ? 1 : c01(k * (CROWD + 8) - i * 1.0) , x = g.x0 + (i % cols) * s, y = y0 + Math.floor(i / cols) * s; if (p <= 0.01) return; g.m = Pz.list[m].n;
        out.push({ i: "u" + i, t: "icon", nm: "user", x: x, y: y + (1 - p) * s * 0.3, s: s * 0.94, c: hue(q, m) });
      });
      g.m = null; pieceKey(q, g, out, Pz, g.x0 + cols * s + z, lw - z, z, "");
    },
    // circles within circles: each member a circle as large as its figure, the largest outside, all resting on one point, growing in turn
    nest: function (q, F, t, g, out) {
      head(g, out, ""); var Nn = nestOf(F); if (!Nn) { why(g, out, "Circles need a grouping's figures."); return; }
      var z = Math.max(7, g.z * 0.85), lw = Math.min(g.bw * 0.38, z * 11), R = Math.max(12, Math.min(g.bh / 2 * 0.96, (g.bw - lw) / 2 * 0.96)), cx = g.x0 + (g.bw - lw) / 2, by = g.y0 + g.bh / 2 + R, N = Nn.list.length;
      Nn.list.forEach(function (x, i) {
        var p = seqk(q, t.k, i, N, 0.45), r = R * Nn.r[i] * p; if (r <= 0.5) return; g.m = x.n;
        var room = i === N - 1 ? R * Nn.r[i] * 2 : (Nn.r[i] - Nn.r[i + 1]) * R * 2;      // a name only where its circle shows a band of its own
        out.push({ i: "c" + i, t: "dot", x: cx, y: by - r, r: r, c: hue(q, i), o: q.ol ? 1 : 0.22, s: hue(q, i), sw: Math.max(1, g.u * 0.004 * g.tk) });
        if (p > 0.6 && room > z * 1.4) out.push({ i: "n" + i, t: "text", x: cx, y: by - 2 * r + z * 0.75, v: cut(x.n, r * 1.4 / (z * 0.56)), z: z * 0.85, a: "m", c: "text", b: i === 0 ? 1 : 0, o: c01((p - 0.6) / 0.4) });
      });
      g.m = null; var lx = g.x0 + g.bw - lw + z, lh = Math.min(z * 1.8, g.bh / N);
      Nn.list.forEach(function (x, i) { var y = g.y0 + (i + 0.5) * lh; out.push({ i: "kd" + i, t: "dot", x: lx + z * 0.4, y: y, r: z * 0.35, c: hue(q, i), mb: x.n }); out.push({ i: "kv" + i, t: "text", x: lx + z * 1.1, y: y, v: cut(x.n + "  " + x.s, (lw - z * 1.2) / (z * 0.56)), z: z * 0.85, a: "l", c: "text", mb: x.n }); });
    },
    // tree rings: a ring a month around the core, each as wide as its month's figure, growing outwards month by month
    tring: function (q, F, t, g, out) {
      head(g, out, ""); var T = ringsTree(F); if (!T) { why(g, out, "Tree rings need two months or more."); return; }
      var z = Math.max(7, g.z * 0.85), lw = Math.min(g.bw * 0.38, z * 11), R = Math.max(12, Math.min(g.bh / 2 * 0.94, (g.bw - lw) / 2 * 0.94)), cx = g.x0 + (g.bw - lw) / 2, cy = g.y0 + g.bh / 2, N = T.v.length, k = lit(t.k, t.flat), at = t.flat || k >= 1 ? N : k * N, core = R * 0.08;
      out.push({ i: "core", t: "dot", x: cx, y: cy, r: core, c: "brand" });
      for (var i = 0; i < N; i++) {
        var f = c01(at - i); if (f <= 0) break; var r1x = core + (R - core) * (T.rings[i].r0 + (T.rings[i].r1 - T.rings[i].r0) * f), sw = Math.max(0.8, Math.min(2.4, (R - core) / N * 0.25) * g.tk);
        var wob = function (rr, ph) { var p = []; for (var s = 0; s <= 48; s++) { var an = s / 48 * 2 * Math.PI, w = rr * (1 + 0.025 * Math.sin(an * 3 + ph)); p.push([cx + Math.cos(an) * w, cy + Math.sin(an) * w]); } return p; };
        out.push({ i: "r" + i, t: "path", d: poly(wob(r1x, i * 1.3)) + "Z", c: i === T.widest && (t.flat || k >= 1) ? "brand" : i === N - 1 ? "strong" : "mute", sw: i === T.widest ? sw * 1.6 : sw, o: 0.5 + 0.5 * f });
      }
      var j = Math.max(0, Math.min(N - 1, Math.ceil(at) - 1)), lx = g.x0 + g.bw - lw + z;
      out.push({ i: "mo", t: "text", x: lx, y: cy - z * 1.6, v: T.names[j] || "", z: z, a: "l", c: "mute" });
      out.push({ i: "fig", t: "text", x: lx, y: cy - z * 0.1, v: T.s[j] || "", z: Math.max(10, Math.min(z * 2, lw / Math.max(4, String(T.s[j] || "").length) / 0.6)), a: "l", c: "text", b: 1 });
      if (t.flat || k >= 1) { out.push({ i: "wd", t: "text", x: lx, y: cy + z * 1.6, v: "Widest ring", z: z * 0.85, a: "l", c: "mute", tr: 1 }); out.push({ i: "wv", t: "text", x: lx, y: cy + z * 2.8, v: (T.names[T.widest] || "") + "  " + (T.s[T.widest] || ""), z: z * 0.9, a: "l", c: "brand", b: 1 }); }
    }
  };
  function pieceKey(q, g, out, Pz, lx, lw, z, unit) {                    // the members and their pieces, beside a puzzle, a wall or a crowd
    var N = Pz.list.length, lh = Math.min(z * 1.8, (g.bh - (unit ? z * 1.6 : 0)) / N);
    Pz.list.forEach(function (x, i) { var y = g.y0 + (i + 0.5) * lh; out.push({ i: "kd" + i, t: "rect", x: lx, y: y - z * 0.35, w: z * 0.7, h: z * 0.7, r: z * 0.12, c: hue(q, i), mb: x.n });
      out.push({ i: "kv" + i, t: "text", x: lx + z * 1.1, y: y, v: cut(x.n, (lw - z * 3.4) / (z * 0.56)), z: z * 0.85, a: "l", c: "text", mb: x.n }); out.push({ i: "kn" + i, t: "text", x: lx + lw, y: y, v: String(Pz.n[i]), z: z * 0.85, a: "r", c: "text", b: 1 }); });
    if (unit) { out.push({ i: "per", t: "text", x: lx, y: g.y0 + g.bh - z * 0.5, v: unit, z: z * 0.8, a: "l", c: "mute", tr: 1 }); out.push({ i: "pv", t: "text", x: lx + lw, y: g.y0 + g.bh - z * 0.5, v: "≈ " + like([Pz.list[0].s], [Pz.list[0].v || 1], Pz.per), z: z * 0.8, a: "r", c: "text" }); }
  }
  Object.keys(WLD14).forEach(function (k) { DRAW[k] = WLD14[k]; });
  var READ14 = {
    gap: function (q, F, t, out) { var G2 = gapOf(F); if (!G2) { out.too = 1; return; } out.sides = [G2.A.n, G2.B.n]; out.first = G2.first; out.last = G2.last; out.closes = G2.closes; out.by = G2.by; out.month = F.names[G2.from + Math.min(G2.d.length - 1, Math.round(c01(t.k == null ? 1 : t.k) * (G2.d.length - 1)))] || ""; },
    h2h: function (q, F, t, out) { var H = h2hOf(F); if (!H) { out.too = 1; return; } var N = H.rounds.length, on = H.rounds.filter(function (_, i) { return t.k == null || seqk(q, t.k, i, N, 0.3) >= 0.99; }); out.sides = [H.A.n, H.B.n]; out.rounds = N; out.score = [on.filter(function (r) { return r.w === 0; }).length, on.filter(function (r) { return r.w === 1; }).length]; out.month = ""; },
    band: function (q, F, t, out) { var L = bandOf(F); if (!L) { out.too = 1; return; } out.ranges = L.map(function (x) { return [x.n, r3(x.lo), r3(x.hi), x.at]; }); out.month = ""; },
    ice: function (q, F, t, out) { var I = iceOf(F); if (!I) { out.too = 1; return; } out.above = I.top.n; out.share = I.share; out.below = I.below.map(function (x) { return x.n; }); out.month = ""; },
    balloon: function (q, F, t, out) { var L = parts(F, 8).list; if (L.length < 2) { out.too = 1; return; } var mx = Math.max.apply(null, L.map(function (x) { return x.v; }).concat([1e-9])); out.heights = L.map(function (x, i) { return [x.n, r3(x.v / mx * seqk(q, t.k, i, L.length, 0.55))]; }); out.month = ""; },
    photo: function (q, F, t, out) { var Ph = photoOf(F); if (!Ph) { out.too = 1; return; } out.order = Ph.order.map(function (x) { return x.n; }); out.margin = Ph.margin; out.share = Ph.share; out.finished = t.k == null || t.k >= 1; out.month = ""; },
    medal: function (q, F, t, out) { var M = medalOf(F); if (!M) { out.too = 1; return; } var m = t.k == null || t.k >= 1 ? M.n : Math.floor(c01(t.k) * M.n + 1e-9); out.table = M.at(m).map(function (x) { return [x.n].concat(x.m); }); out.months = m; out.month = m ? F.names[m - 1] || "" : ""; },
    slice: function (q, F, t, out) { var S = sliceOf(q, F); if (!S) { out.too = 1; return; } out.out = S.out.n; out.share = S.share; out.pulled = t.k == null || c01(t.k) >= 1; out.month = ""; },
    puzzle: function (q, F, t, out) { var Pz = pieces(F, PIECES); if (!Pz || Pz.list.length < 2) { out.too = 1; return; } out.pieces = Pz.list.map(function (x, i) { return [x.n, Pz.n[i]]; }); out.placed = Pz.of.filter(function (_, i) { return seqk(q, t.k, i, PIECES, 0.25) >= 0.99; }).length; out.month = ""; },
    brick: function (q, F, t, out) { var Pz = pieces(F, BRICKS); if (!Pz || Pz.list.length < 2) { out.too = 1; return; } out.bricks = Pz.list.map(function (x, i) { return [x.n, Pz.n[i]]; }); out.laid = Pz.of.filter(function (_, i) { return seqk(q, t.k, i, BRICKS, 0.12) >= 0.99; }).length; out.per = Pz.per; out.month = ""; },
    crowd: function (q, F, t, out) { var Pz = pieces(F, CROWD); if (!Pz || Pz.list.length < 2) { out.too = 1; return; } out.people = Pz.list.map(function (x, i) { return [x.n, Pz.n[i]]; }); out.month = ""; },
    nest: function (q, F, t, out) { var Nn = nestOf(F); if (!Nn) { out.too = 1; return; } out.circles = Nn.list.map(function (x, i) { return [x.n, Nn.r[i]]; }); out.month = ""; },
    tring: function (q, F, t, out) { var T = ringsTree(F); if (!T) { out.too = 1; return; } var N = T.v.length, k = t.k == null ? 1 : c01(t.k); out.rings = k >= 1 ? N : Math.floor(k * N); out.of = N; out.widest = T.names[T.widest] || ""; out.month = T.names[Math.max(0, Math.min(N - 1, Math.ceil(k * N) - 1))] || ""; }
  };
  Object.keys(READ14).forEach(function (k) { READ[k] = READ14[k]; });
  // ---- more living blocks, wave 7: the orange ones (plan step L13), and the second batch, wave 2: places and time (plan step L15; the
  // owner's observation 163: "All 56, in waves", "Add all 24"). Fifteen more rules of `DRAW` and `READ`, in the gallery's families they
  // belong to (`LBF`). Most files lack what an orange block wants (hours, places, flows, overlaps, a first order): each reads it from the
  // figures by a fixed rule and, when the figures lack it, says in one line what it needs (`why`); the chooser greys only what a
  // description of figures can tell (months, two groupings). Each fixed rule is written once:
  //   calOf(F)         a calendar: a cell a month, a row a year (a month not dated: rows of twelve), shaded by its share of the largest month
  //   hourOf(n)        an hour of the day read from a member's name ("8", "08:00", "8 am", "14h"; -1 when it is no hour)
  //   clockOf(F)       a clock of the day: the members that are hours (three at least, half the members at least), the busiest hour
  //   beadsOf(F)       beads: a bead a unit when the whole is sixty whole units or less, else sixty beads dealt by the shares (`apportion`)
  //   ridgesOf(F)      ridges: each member's months as a ridge, its highest month its peak
  //   linksOf(F)       ties between two groupings (`to`): each pair with a figure, largest first; `nodesOf` the names of both sides
  //   arcsOf(F)        arcs across the world: the ties whose two ends are places with a position (`at`); none: arcs need places
  //   settleOf(F)      a web that settles: the names start on a circle and settle by a fixed number of rounds of pull and push (no chance)
  //   vennOf(F)        circles that overlap: two or three members alone, and the members whose names join them ("A & B", "A + B", "A and B")
  //   spansOf(F)       a plan that unrolls: each member from its first month with a figure to its last
  //   globeAt(...)     a globe: the orthographic projection of a place seen from above a longitude and a latitude (front or behind)
  //   fillsOf(F)       a map that fills: each place's running share of its whole month by month
  //   sinceOf(q, F)    days since: the date typed (`dd`), else the last month whose figure passes the threshold (`tg`, none: above zero);
  //                    counted to the latest month's last day by arithmetic (`civil`; the rules read no clock)
  //   cohortOf(F)      returning customers: each member's first month with a figure is its cohort; a cell the share of a cohort with a
  //                    figure so many months on
  var WL13 = ["cal", "clock", "beads", "ridge", "arcs", "ties", "settle", "overlap", "unroll"], WL15 = ["globe", "mfill", "swell", "film", "since", "cohort"];
  var LBF = { cal: "time", clock: "time", beads: "parts", ridge: "time", arcs: "places", ties: "places", settle: "places", overlap: "parts", unroll: "time", globe: "places", mfill: "places", swell: "places", film: "time", since: "time", cohort: "time" };
  var BEADS = 60, SETTLE = 120, HOUR = /^\s*(\d{1,2})(?:\s*[:.h]\s*00)?\s*(am|pm|h)?\s*$/i, JOIN = /\s*(?:&|\+|∩|\band\b|\bet\b|\by\b)\s*/i;
  function calOf(F) {
    var n = F.months.length; if (n < 2) return null; var v = F.tot.v.map(function (x) { return Math.max(0, x || 0); }), mx = Math.max.apply(null, v.concat([1e-9])), keys = [], dated = true;
    var cells = F.months.map(function (m, j) { var M = MK.exec(m); if (!M) dated = false; return { j: j, yr: M ? +M[1] : null, mo: M ? +M[2] - 1 : j % 12, v: v[j], s: F.tot.s[j], n: F.names[j], f: r3(v[j] / mx) }; });
    cells.forEach(function (c) { if (!dated) { c.yr = null; c.mo = c.j % 12; } c.row = dated ? c.yr : Math.floor(c.j / 12); if (keys.indexOf(c.row) < 0) keys.push(c.row); });
    cells.forEach(function (c) { c.r = keys.indexOf(c.row); }); var best = 0; cells.forEach(function (c, i) { if ((F.tot.v[i] || 0) > (F.tot.v[best] || 0)) best = i; });
    return { cells: cells, rows: keys.map(function (k) { return dated ? String(k) : ""; }), best: best };
  }
  function hourOf(n) { var m = HOUR.exec(String(n)); if (!m) return -1; var h = +m[1], ap = (m[2] || "").toLowerCase(); if (ap === "pm" && h < 12) h += 12; if (ap === "am" && h === 12) h = 0; return h >= 0 && h < 24 ? h : -1; }
  function clockOf(F) {
    var L = F.rows.map(function (r, i) { return { n: r.n, h: hourOf(r.n), v: Math.max(0, whole(r)), s: wsay(r), i: i }; }).filter(function (x) { return x.h >= 0; });
    if (L.length < 3 || L.length * 2 < F.rows.length) return null; L.sort(function (a, b) { return a.h - b.h || a.i - b.i; });
    var pk = L.reduce(function (b, x) { return x.v > b.v ? x : b; }, L[0]); return { list: L, peak: pk, max: pk.v || 1e-9 };
  }
  function beadsOf(F) {
    var P = bigFirst(F, 6); if (P.list.length < 2 || !(P.sum > 0)) return null; var unit = P.sum <= BEADS && P.list.every(function (x) { return Math.abs(x.v - Math.round(x.v)) < 1e-9; });
    return { list: P.list, n: unit ? P.list.map(function (x) { return Math.round(x.v); }) : deal(P.list, P.sum, BEADS), unit: unit, per: unit ? 1 : r3(P.sum / BEADS) };
  }
  function ridgesOf(F) {
    var n = F.months.length; if (n < 2 || F.rows.length < 2) return null;
    return F.rows.slice(0, 6).map(function (r, i) { var pk = 0; r.v.forEach(function (v, j) { if (v > r.v[pk]) pk = j; }); return { n: r.n, i: i, v: r.v.map(function (x) { return Math.max(0, x || 0); }), pk: pk, ps: r.s[pk], pn: F.names[pk] }; });
  }
  function linksOf(F) {
    if (!F.to) return []; var L = [];
    F.to.from.forEach(function (a, i) { F.to.names.forEach(function (b, j) { var v = F.to.v[i][j]; if (v > 0 && a !== b) L.push({ a: a, b: b, v: v, i: i, j: j }); }); });
    return L.sort(function (x, y) { return y.v - x.v || x.i - y.i || x.j - y.j; }).slice(0, 16);
  }
  function nodesOf(L) {
    var N = []; L.forEach(function (l) { [l.a, l.b].forEach(function (nm, s) { var x = N.filter(function (o) { return o.n === nm; })[0]; if (!x) { x = { n: nm, v: 0, out: 0, i: N.length }; N.push(x); } x.v += l.v; if (!s) x.out += l.v; }); });
    return N.slice(0, 12);
  }
  function arcsOf(F) {
    var at = {}; F.rows.forEach(function (r) { if (r.at) at[r.n] = r.at; }); var L = linksOf(F).filter(function (l) { return at[l.a] && at[l.b]; }).slice(0, 12);
    return L.length ? { at: at, links: L, max: L[0].v } : null;
  }
  function settleOf(F) {
    var L = linksOf(F); if (!L.length) return null; var N = nodesOf(L), n = N.length, ix = {}; N.forEach(function (x, i) { ix[x.n] = i; }); L = L.filter(function (l) { return ix[l.a] != null && ix[l.b] != null; });
    if (n < 2) return null; var mx = L[0].v, s0 = N.map(function (_, i) { var a = -Math.PI / 2 + 2 * Math.PI * i / n; return [0.5 + 0.4 * Math.cos(a), 0.5 + 0.4 * Math.sin(a)]; }), p = s0.map(function (x) { return x.slice(); });
    for (var it = 0; it < SETTLE; it++) {
      var f = p.map(function () { return [0, 0]; }), heat = 0.05 * (1 - it / SETTLE) + 0.004;
      for (var i = 0; i < n; i++) for (var j = i + 1; j < n; j++) { var dx = p[i][0] - p[j][0], dy = p[i][1] - p[j][1], d2 = Math.max(1e-4, dx * dx + dy * dy), r = 0.012 / d2; f[i][0] += dx * r; f[i][1] += dy * r; f[j][0] -= dx * r; f[j][1] -= dy * r; }
      L.forEach(function (l) { var a = ix[l.a], b = ix[l.b], dx = p[b][0] - p[a][0], dy = p[b][1] - p[a][1], d = Math.sqrt(dx * dx + dy * dy) || 1e-3, w = 0.3 + 0.7 * l.v / mx, s = (d - 0.22) * w; f[a][0] += dx / d * s; f[a][1] += dy / d * s; f[b][0] -= dx / d * s; f[b][1] -= dy / d * s; });
      for (var k = 0; k < n; k++) { f[k][0] += (0.5 - p[k][0]) * 0.05; f[k][1] += (0.5 - p[k][1]) * 0.05; var m = Math.sqrt(f[k][0] * f[k][0] + f[k][1] * f[k][1]) || 1, st = Math.min(heat, m); p[k][0] += f[k][0] / m * st; p[k][1] += f[k][1] / m * st; }
    }
    var x0 = Math.min.apply(null, p.map(function (x) { return x[0]; })), x1 = Math.max.apply(null, p.map(function (x) { return x[0]; })), y0 = Math.min.apply(null, p.map(function (x) { return x[1]; })), y1 = Math.max.apply(null, p.map(function (x) { return x[1]; }));
    var end = p.map(function (x) { return [r3(x1 > x0 ? (x[0] - x0) / (x1 - x0) : 0.5), r3(y1 > y0 ? (x[1] - y0) / (y1 - y0) : 0.5)]; });
    return { nodes: N, links: L, ix: ix, from: s0.map(function (x) { return [r3(x[0]), r3(x[1])]; }), to: end, max: mx };
  }
  function vennOf(F) {
    var rows = F.rows.map(function (r, i) { return { n: r.n, v: Math.max(0, whole(r)), s: wsay(r), i: i, parts: r.n.split(JOIN).map(function (x) { return x.trim(); }).filter(Boolean) }; });
    var sets = rows.filter(function (x) { return x.parts.length === 1; }).slice(0, 3), nm = sets.map(function (x) { return x.n; });
    var ov = rows.filter(function (x) { return x.parts.length >= 2 && x.parts.length <= sets.length && x.parts.every(function (p) { return nm.indexOf(p) >= 0; }); }).map(function (x) { x.of = x.parts.map(function (p) { return nm.indexOf(p); }).sort(); return x; });
    if (sets.length < 2 || !ov.length) return null;
    sets.forEach(function (s, i) { s.all = s.v + ov.filter(function (o) { return o.of.indexOf(i) >= 0; }).reduce(function (a, o) { return a + o.v; }, 0); });
    return { sets: sets, ov: ov };
  }
  function spansOf(F) {
    var n = F.months.length; if (n < 2 || !F.rows.length) return null;
    var L = F.rows.slice(0, 10).map(function (r, i) { var a = -1, b = -1; r.v.forEach(function (v, j) { if (v > 0) { if (a < 0) a = j; b = j; } }); return { n: r.n, i: i, a: a, b: b, s: wsay(r) }; }).filter(function (x) { return x.a >= 0; });
    return L.length ? L.sort(function (x, y) { return x.a - y.a || x.i - y.i; }) : null;
  }
  function globeAt(lon, lat, lon0, lat0) {
    var d = Math.PI / 180, l = (lon - lon0) * d, p = lat * d, p0 = lat0 * d;
    return [Math.cos(p) * Math.sin(l), Math.cos(p0) * Math.sin(p) - Math.sin(p0) * Math.cos(p) * Math.cos(l), Math.sin(p0) * Math.sin(p) + Math.cos(p0) * Math.cos(p) * Math.cos(l)];
  }
  function placed(F) { return F.rows.slice(0, LIM.rows).map(function (r, i) { return { n: r.n, i: i, at: r.at, v: Math.max(0, whole(r)), s: wsay(r), r: r }; }).filter(function (x) { return x.at; }); }
  function fillsOf(F) {
    var n = F.months.length, L = placed(F); if (n < 2 || L.length < 2) return null;
    L.forEach(function (x) { var c = 0, w = x.r.v.reduce(function (a, b) { return a + Math.max(0, b); }, 0); x.run = x.r.v.map(function (v) { c += Math.max(0, v); return w > 0 ? r3(c / w) : 0; }); x.first = x.r.v.findIndex ? x.r.v.findIndex(function (v) { return v > 0; }) : -1; });
    return { list: L, n: n };
  }
  function sinceOf(q, F) {
    var n = F.months.length, last = MK.exec(n ? F.months[n - 1] : ""); if (!last) return null; var end = civil(+last[1], +last[2] + 1, 1) - 1, th = q && q.tg > 0 ? q.tg : 0, ev = [];
    F.tot.v.forEach(function (v, j) { if ((v || 0) > th) ev.push(j); });
    var d = DD.exec(q && q.dd || ""); if (d) { var dd = civil(+d[1], +d[2], +d[3]); if (dd <= end) return { days: end - dd, from: q.dd, ev: ev, by: "date", none: false }; }
    if (!ev.length) { var f0 = MK.exec(F.months[0]); return f0 ? { days: end - civil(+f0[1], +f0[2], 1) + 1, from: F.names[0], ev: ev, by: "none", none: true } : null; }
    var j = ev[ev.length - 1], M = MK.exec(F.months[j]); if (!M) return null;
    return { days: end - (civil(+M[1], +M[2] + 1, 1) - 1), from: F.names[j], at: j, ev: ev, by: "month", none: false };
  }
  function cohortOf(F) {
    var n = F.months.length; if (n < 2 || F.rows.length < 2) return null; var C = [];
    F.rows.forEach(function (r) { var a = -1; r.v.forEach(function (v, j) { if (a < 0 && v > 0) a = j; }); if (a < 0) return; var c = C.filter(function (x) { return x.j === a; })[0]; if (!c) { c = { j: a, n: F.names[a], m: [] }; C.push(c); } c.m.push(r); });
    if (!C.length) return null; C.sort(function (a, b) { return a.j - b.j; });
    C.forEach(function (c) { c.size = c.m.length; c.back = []; for (var o = 0; c.j + o < n && o < 12; o++) c.back.push(r3(c.m.filter(function (r) { return (r.v[c.j + o] || 0) > 0; }).length / c.size)); });
    return { list: C.slice(-8), n: Math.min(12, n) };
  }
  function qpts(A, B, lift, f) { var mx = (A[0] + B[0]) / 2, my = (A[1] + B[1]) / 2 - lift, out = [], N = 18, e = Math.max(1, Math.ceil(N * c01(f))); for (var s = 0; s <= e; s++) { var t2 = Math.min(f, s / N), u = 1 - t2; out.push([u * u * A[0] + 2 * u * t2 * mx + t2 * t2 * B[0], u * u * A[1] + 2 * u * t2 * my + t2 * t2 * B[1]]); } return out; }
  function arcPts(cx, cy, r, a0, a1) { var n = Math.max(2, Math.ceil(Math.abs(a1 - a0) * 12)), out = []; for (var s = 0; s <= n; s++) { var a = a0 + (a1 - a0) * s / n; out.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); } return out; }
  function landBox(g, w) { var sc = Math.min(w / MAPW, g.bh / MAPH); return { x: g.x0 + (w - MAPW * sc) / 2, y: g.y0 + (g.bh - MAPH * sc) / 2, sc: sc, xy: function (at) { var p = spot(at[0], at[1]); return [this.x + p[0] * sc, this.y + p[1] * sc]; } }; }
  var WLD13 = {
    // a calendar that colours in: a cell a month, a row a year, each cell colouring in to its share of the largest month as the months pass
    cal: function (q, F, t, g, out) {
      head(g, out, ""); var C = calOf(F); if (!C) { why(g, out, "A calendar needs two months or more."); return; }
      var k = lit(t.k, t.flat), z = Math.max(7, g.z * 0.85), R = C.rows.length, lw = C.rows[0] ? z * 3 : 0, top = z * 1.4, s = Math.min((g.bw - lw) / 12, (g.bh - top - z * 1.6) / R), gp = Math.max(1, s * 0.08 * g.gx), at = t.flat || k >= 1 ? C.cells.length : k * C.cells.length, x0 = g.x0 + lw, y0 = g.y0 + top + Math.max(0, (g.bh - top - z * 1.6 - R * s) / 2);
      for (var c = 0; c < 12; c++) { var hc = C.cells.filter(function (x) { return x.mo === c; })[0]; if (hc) out.push({ i: "h" + c, t: "text", x: x0 + (c + 0.5) * s, y: y0 - z * 0.8, v: cut(hc.n, Math.max(1, s / (z * 0.56))), z: z * 0.8, a: "m", c: "mute" }); }
      C.rows.forEach(function (y, r) { if (y) out.push({ i: "y" + r, t: "text", x: g.x0, y: y0 + (r + 0.5) * s, v: y, z: z * 0.9, a: "l", c: "text", b: 1 }); });
      C.cells.forEach(function (x) { var f = c01(at - x.j), cx = x0 + x.mo * s, cy = y0 + x.r * s, rr = q.rd === "sq" ? 0 : q.rd === "rnd" ? s * 0.3 : s * 0.12;
        out.push({ i: "e" + x.j, t: "rect", x: cx + gp / 2, y: cy + gp / 2, w: s - gp, h: s - gp, r: rr, c: "track", o: 0.6 });
        if (f > 0.01) out.push({ i: "c" + x.j, t: "rect", x: cx + gp / 2, y: cy + gp / 2, w: s - gp, h: s - gp, r: rr, c: "brand", o: r3((0.15 + 0.85 * x.f) * f) });
        if (f >= 1 && x.j === C.best && (t.flat || k >= 1)) out.push({ i: "bo", t: "rect", x: cx + gp / 2, y: cy + gp / 2, w: s - gp, h: s - gp, r: rr, c: "text", ol: 1, sw: 1.4, top: 1 }); });
      var j = Math.max(0, Math.min(C.cells.length - 1, Math.ceil(at) - 1)), b = C.cells[t.flat || k >= 1 ? C.best : j], fy = y0 + R * s + z * 0.9;
      out.push({ i: "fw", t: "text", x: x0, y: fy, v: t.flat || k >= 1 ? "Best month" : "", z: z * 0.85, a: "l", c: "mute", tr: 1 });
      out.push({ i: "fv", t: "text", x: x0 + 12 * s, y: fy, v: b.n + "  " + b.s, z: z * 0.9, a: "r", c: "text", b: 1 });
    },
    // a clock of the day: an hour a spoke round a dial, each as long as its figure; a hand sweeps the day and the busiest hour is said
    clock: function (q, F, t, g, out) {
      head(g, out, ""); var K = clockOf(F); if (!K) { why(g, out, "A clock of the day needs a grouping by hour (0 to 23)."); return; }
      var k = lit(t.k, t.flat), z = Math.max(7, g.z * 0.85), lw = Math.min(g.bw * 0.36, z * 10), R = Math.max(14, Math.min(g.bh / 2 - z * 1.3, (g.bw - lw) / 2 - z * 1.3)), cx = g.x0 + (g.bw - lw) / 2, cy = g.y0 + g.bh / 2, r0 = R * 0.3, sw = Math.max(2, Math.min(R * 0.11, 2 * Math.PI * R / 24 * 0.55) * g.tk);
      out.push({ i: "face", t: "dot", x: cx, y: cy, r: R, c: "track", o: 0.35 });
      [0, 6, 12, 18].forEach(function (h) { var a = -Math.PI / 2 + h / 24 * 2 * Math.PI; out.push({ i: "q" + h, t: "text", x: cx + Math.cos(a) * (R + z * 0.75), y: cy + Math.sin(a) * (R + z * 0.75), v: String(h), z: z * 0.75, a: "m", c: "mute" }); });
      var hand = t.flat ? 24 : k * 24;
      K.list.forEach(function (x, i) { var a = -Math.PI / 2 + (x.h + 0.5) / 24 * 2 * Math.PI, p = c01((hand - x.h) * 1.5), r1x = r0 + (R - r0) * x.v / K.max * soft(p); g.m = x.n; if (p <= 0.01) return;
        out.push({ i: "s" + x.h, t: "path", d: poly([[cx + Math.cos(a) * r0, cy + Math.sin(a) * r0], [cx + Math.cos(a) * Math.max(r0 + 0.5, r1x), cy + Math.sin(a) * Math.max(r0 + 0.5, r1x)]]), c: x === K.peak && (t.flat || k >= 1) ? "brand" : hue(q, i), sw: sw, cap: 1, o: x === K.peak || q.pl ? 1 : 0.75 }); });
      g.m = null;
      if (!t.flat && k < 1) { var ha = -Math.PI / 2 + hand / 24 * 2 * Math.PI; out.push({ i: "hand", t: "path", d: poly([[cx, cy], [cx + Math.cos(ha) * R, cy + Math.sin(ha) * R]]), c: "text", sw: 1.2, o: 0.6 }); }
      out.push({ i: "hub", t: "dot", x: cx, y: cy, r: Math.max(2, r0 * 0.12), c: "text" });
      var lx = g.x0 + g.bw - lw + z, on = t.flat || k >= 1 ? 1 : 0;
      out.push({ i: "pw", t: "text", x: lx, y: cy - z * 1.2, v: "Busiest hour", z: z * 0.85, a: "l", c: "mute", tr: 1, o: on });
      out.push({ i: "pn", t: "text", x: lx, y: cy + z * 0.4, v: cut(K.peak.n, lw / (z * 0.7)), z: z * 1.4, a: "l", c: "brand", b: 1, o: on, mb: K.peak.n });
      out.push({ i: "pv", t: "text", x: lx, y: cy + z * 2, v: K.peak.s, z: z * 0.9, a: "l", c: "text", o: on });
    },
    // beads that fall: a tube a member; its beads fall in one by one and settle, a bead a unit (or sixty beads dealt by the shares)
    beads: function (q, F, t, g, out) {
      head(g, out, ""); var B = beadsOf(F); if (!B) { why(g, out, "Beads need a grouping's figures."); return; }
      var N = B.list.length, z = Math.max(7, g.z * 0.85), cw = g.bw / N, mxn = Math.max.apply(null, B.n.concat([1])), per = 2, rws = Math.ceil(mxn / per), bot = g.y0 + g.bh - z * 1.4, top = g.y0 + z * 1.2, rb = Math.max(1.4, Math.min(cw * 0.5 / per / 2, (bot - top) / rws / 2) * 0.9);
      B.list.forEach(function (x, i) {
        var p = seqk(q, t.k, i, N, 0.55), cx = g.x0 + (i + 0.5) * cw, tw = per * rb * 2 + rb, shown = 0; g.m = x.n;
        out.push({ i: "tb" + i, t: "rect", x: cx - tw / 2, y: top, w: tw, h: bot - top + rb * 0.4, r: rb, c: "text", ol: 1, sw: 1, o: 0.3 });
        for (var b = 0; b < B.n[i]; b++) { var f = t.flat ? 1 : c01(p * B.n[i] * 1.15 - b), row = Math.floor(b / per), col = b % per, ty = bot - rb - row * rb * 2, y = top + (ty - top) * soft(f); if (f <= 0.01) continue; shown++;
          out.push({ i: "b" + i + "_" + b, t: "dot", x: cx - tw / 2 + rb * 1.5 + col * rb * 2, y: y, r: rb, c: hue(q, i) }); }
        out.push({ i: "n" + i, t: "text", x: cx, y: bot + z * 0.85, v: cut(x.n, cw / (z * 0.56)), z: z * 0.85, a: "m", c: "mute" });
        out.push({ i: "v" + i, t: "text", x: cx, y: g.y0 + z * 0.5, v: String(t.flat ? B.n[i] : shown), z: z * 0.9, a: "m", c: "text", b: 1 });
      });
      g.m = null;
    },
    // ridges that rise: a ridge a member over the months, one behind another, each rising from flat to its months' shape in turn
    ridge: function (q, F, t, g, out) {
      head(g, out, ""); var L = ridgesOf(F); if (!L) { why(g, out, "Ridges need months and a grouping."); return; }
      var N = L.length, n = F.months.length, z = Math.max(7, Math.min(g.z * 0.85, g.bh / (N + 1.5) * 0.55)), nw = Math.min(g.bw * 0.24, z * 7), x0 = g.x0 + nw, aw = g.bw - nw - z * 0.5, step = (g.bh - z * 1.6) / (N + 0.6), mx = Math.max.apply(null, L.map(function (x) { return Math.max.apply(null, x.v.concat([1e-9])); }));
      var X = function (j) { return x0 + aw * j / (n - 1); }, labs = [];
      L.forEach(function (x, i) {
        var p = seqk(q, t.k, i, N, 0.5), base = g.y0 + (i + 1.4) * step, pts = x.v.map(function (v, j) { return [X(j), base - v / mx * step * 1.6 * p]; }); g.m = x.n;
        out.push({ i: "f" + i, t: "path", d: poly([[X(0), base]].concat(pts, [[X(n - 1), base]])) + "Z", fl: 1, c: hue(q, i), o: 0.75, s: "ground", sw: 1 });
        out.push({ i: "l" + i, t: "path", d: poly(pts), c: "ground", sw: Math.max(1, g.u * 0.004 * g.tk) });
        out.push({ i: "n" + i, t: "text", x: g.x0, y: base - z * 0.3, v: cut(x.n, nw / (z * 0.58)), z: z, a: "l", c: "text" });
        var lb = [X(x.pk) - z * 1.6, pts[x.pk][1] - z * 1.7, X(x.pk) + z * 1.6, pts[x.pk][1]];      // a peak said only where no other peak's figure stands
        if (p >= 0.99 && q.lv !== 0 && !labs.some(function (o) { return lb[0] < o[2] && lb[2] > o[0] && lb[1] < o[3] && lb[3] > o[1]; })) { labs.push(lb); out.push({ i: "p" + i, t: "text", x: X(x.pk), y: pts[x.pk][1] - z * 0.55, v: x.ps, z: z * 0.8, a: "m", c: "text", b: 1 }); }
      });
      g.m = null; ticks(g, out, { names: F.names }, F.months.map(function (_, j) { return X(j); }), g.y0 + g.bh - z * 0.3, z * 0.85);
    },
    // arcs across the world: the ties between places drawn as arcs on the map, growing from where they start; a dot travels each
    arcs: function (q, F, t, g, out) {
      head(g, out, ""); var A = arcsOf(F); if (!A) { why(g, out, "Arcs need two groupings of places: from where, to where."); return; }
      var k = lit(t.k, t.flat), z = Math.max(7, g.z * 0.85), B = landBox(g, g.bw), N = A.links.length, seen = {};
      out.push({ i: "land", t: "land", x: B.x, y: B.y, w: MAPW * B.sc, h: MAPH * B.sc, k: B.sc });
      A.links.forEach(function (l, i) {
        var p = seqk(q, t.k, i, N, 0.5), P0 = B.xy(A.at[l.a]), P1 = B.xy(A.at[l.b]), d = Math.sqrt((P1[0] - P0[0]) * (P1[0] - P0[0]) + (P1[1] - P0[1]) * (P1[1] - P0[1])), pts = qpts(P0, P1, d * 0.3, t.flat ? 1 : p); g.m = l.a;
        if (p > 0.01) out.push({ i: "a" + i, t: "path", d: poly(pts), c: i ? hue(q, i) : "brand", sw: Math.max(1, (0.8 + 2.6 * l.v / A.max) * g.tk), cap: 1, o: 0.85 });
        if (!t.flat && t.ms != null && p >= 0.99) { var tr = qpts(P0, P1, d * 0.3, frac(t.ms / 2600 + i * 0.13)); var e = tr[tr.length - 1]; out.push({ i: "tv" + i, t: "dot", x: e[0], y: e[1], r: Math.max(1.4, g.u * 0.01), c: "brand" }); }
        [[l.a, P0], [l.b, P1]].forEach(function (s) { if (seen[s[0]]) return; seen[s[0]] = 1; var o = Object.keys(seen).length; out.push({ i: "pd" + o, t: "dot", x: s[1][0], y: s[1][1], r: Math.max(2, g.u * 0.012), c: "text", mb: s[0] }); if (o <= 6) out.push({ i: "pn" + o, t: "text", x: s[1][0] + z * 0.4, y: s[1][1] - z * 0.5, v: cut(s[0], 14), z: z * 0.8, a: "l", c: "text" }); });
      });
      g.m = null; var L0 = A.links[0];
      out.push({ i: "big", t: "text", x: g.x0 + g.bw, y: g.y0 + g.bh - z * 0.4, v: cut(L0.a + " → " + L0.b, 30) + "  " + (F.to.s ? crossSay(F, L0.j, L0.v) : String(L0.v)), z: z * 0.9, a: "r", c: "text", b: 1, o: k >= 1 ? 1 : 0 });
    },
    // a wheel of ties: the names round a wheel, each arc as long as its ties; a band joins two names, as wide as what ties them
    ties: function (q, F, t, g, out) {
      head(g, out, ""); var L = linksOf(F), Nn = nodesOf(L); if (!L.length || Nn.length < 2) { why(g, out, "A wheel of ties needs two groupings: who is tied to whom."); return; }
      var k = lit(t.k, t.flat), z = Math.max(7, g.z * 0.8), R = Math.max(14, Math.min(g.bh / 2 - z * 1.2, g.bw / 2 - z * 6)), cx = g.x0 + g.bw / 2, cy = g.y0 + g.bh / 2, sum = Nn.reduce(function (a, x) { return a + x.v; }, 0), gap = 0.04, span = 2 * Math.PI - gap * Nn.length, a = -Math.PI / 2, grow = soft(c01(k / 0.4)), ix = {}, cur = {};
      Nn.forEach(function (x, i) { x.a0 = a; x.a1 = a + span * x.v / sum; a = x.a1 + gap; ix[x.n] = i; cur[x.n] = x.a0; g.m = x.n;
        var e = x.a0 + (x.a1 - x.a0) * grow, o = arcPts(cx, cy, R * 1.08, x.a0, e).concat(arcPts(cx, cy, R, e, x.a0)); out.push({ i: "n" + i, t: "path", d: poly(o) + "Z", fl: 1, c: hue(q, i) });
        var md = (x.a0 + x.a1) / 2, lx = cx + Math.cos(md) * (R * 1.08 + z * 0.6); if (x.a1 - x.a0 > 0.12) out.push({ i: "t" + i, t: "text", x: lx, y: cy + Math.sin(md) * (R * 1.08 + z * 0.8), v: cut(x.n, 14), z: z, a: Math.cos(md) > 0.2 ? "l" : Math.cos(md) < -0.2 ? "r" : "m", c: "text", o: grow }); });
      var kk = t.k == null || t.flat ? 1 : c01((k - 0.4) / 0.6);
      L.forEach(function (l, i) { if (ix[l.a] == null || ix[l.b] == null) return; var A = Nn[ix[l.a]], B = Nn[ix[l.b]], wa = (A.a1 - A.a0) * l.v / A.v, wb = (B.a1 - B.a0) * l.v / B.v, a0 = cur[l.a], b0 = cur[l.b]; cur[l.a] += wa; cur[l.b] += wb;
        var p = seqk(q, t.k == null ? null : kk, i, L.length, 0.5); if (p <= 0.01) return; g.m = l.a;
        var s1 = arcPts(cx, cy, R, a0, a0 + wa), s2 = arcPts(cx, cy, R, b0, b0 + wb), toB = qpts(s1[s1.length - 1], s2[0], 0, 1).map(function (pt, s, arr) { var f = s / (arr.length - 1), w = 1 - 4 * f * (1 - f); return [cx + (pt[0] - cx) * w, cy + (pt[1] - cy) * w]; }), toA = qpts(s2[s2.length - 1], s1[0], 0, 1).map(function (pt, s, arr) { var f = s / (arr.length - 1), w = 1 - 4 * f * (1 - f); return [cx + (pt[0] - cx) * w, cy + (pt[1] - cy) * w]; });
        out.push({ i: "r" + i, t: "path", d: poly(s1.concat(toB, s2, toA)) + "Z", fl: 1, c: hue(q, ix[l.a]), o: r3(0.55 * p) }); });
      g.m = null;
    },
    // a web that settles: the names start on a circle, the ties pull and the names push apart, and the web settles where it rests
    settle: function (q, F, t, g, out) {
      head(g, out, ""); var S = settleOf(F); if (!S) { why(g, out, "A web needs two groupings: who is tied to whom."); return; }
      var k = upTo(t.k, t.flat), z = Math.max(7, g.z * 0.8), pad = z * 3, W = g.bw - pad * 2, H = g.bh - z * 1.6, mxv = Math.max.apply(null, S.nodes.map(function (x) { return x.v; }).concat([1e-9]));
      var P = S.nodes.map(function (_, i) { return [g.x0 + pad + W * lerp(S.from[i][0], S.to[i][0], k), g.y0 + z * 0.8 + H * lerp(S.from[i][1], S.to[i][1], k)]; });
      S.links.forEach(function (l, i) { var a = P[S.ix[l.a]], b = P[S.ix[l.b]]; g.m = l.a; out.push({ i: "e" + i, t: "path", d: poly([a, b]), c: "mute", sw: Math.max(0.8, (0.6 + 2.4 * l.v / S.max) * g.tk), o: 0.55 }); });
      S.nodes.forEach(function (x, i) { var r = Math.max(3, g.u * (0.016 + 0.03 * Math.sqrt(x.v / mxv))); g.m = x.n; out.push({ i: "d" + i, t: "dot", x: P[i][0], y: P[i][1], r: r, c: x.out ? "brand" : hue(q, i + 1), s: "ground", sw: 1 });
        if (i < 8 && q.ln !== 0) out.push({ i: "l" + i, t: "text", x: P[i][0], y: P[i][1] + r + z * 0.6, v: cut(x.n, 14), z: z * 0.85, a: "m", c: "text", mb: x.n }); });
      g.m = null;
    },
    // circles that overlap: a circle a member alone, as large as all it holds; where they overlap, the members that join them are said
    overlap: function (q, F, t, g, out) {
      head(g, out, ""); var V = vennOf(F); if (!V) { why(g, out, "Circles that overlap need members that name their overlaps (A, B, A & B)."); return; }
      var N = V.sets.length, z = Math.max(7, g.z * 0.85), mx = Math.max.apply(null, V.sets.map(function (s) { return s.all; }).concat([1e-9])), R = Math.min(g.bh * (N === 3 ? 0.3 : 0.4), g.bw * (N === 3 ? 0.22 : 0.26)), cx = g.x0 + g.bw / 2, cy = g.y0 + g.bh / 2 + (N === 3 ? R * 0.12 : 0), d = R * 0.95;
      var C = V.sets.map(function (s, i) { var a = N === 3 ? -Math.PI / 2 + i * 2 * Math.PI / 3 + Math.PI : i ? 0 : Math.PI, rr = R * Math.max(0.45, Math.sqrt(s.all / mx)); return { x: cx + Math.cos(a) * d * (N === 3 ? 0.6 : 0.5), y: cy + Math.sin(a) * d * (N === 3 ? 0.6 : 0), r: rr, a: a }; });
      V.sets.forEach(function (s, i) { var p = seqk(q, t.k, i, N + 1, 0.5), c = C[i]; g.m = s.n; if (p <= 0.01) return;
        out.push({ i: "c" + i, t: "dot", x: c.x, y: c.y, r: c.r * p, c: hue(q, i), o: 0.3, s: hue(q, i), sw: Math.max(1, g.u * 0.004 * g.tk) });
        var ox = c.x + Math.cos(c.a) * c.r * 0.5, oy = c.y + Math.sin(c.a) * c.r * (N === 3 ? 0.5 : 0) ; out.push({ i: "n" + i, t: "text", x: ox, y: oy - z * 0.6, v: cut(s.n, c.r / (z * 0.5)), z: z, a: "m", c: "text", b: 1, o: p });
        out.push({ i: "v" + i, t: "text", x: ox, y: oy + z * 0.7, v: s.s, z: z * 0.9, a: "m", c: "text", o: p }); });
      var po = t.k == null || t.flat ? 1 : c01((c01(t.k) - N / (N + 1) * 0.5) * 2);
      // a pair's figure stands away from the third circle
      var mx3 = C.reduce(function (a, c) { return a + c.x; }, 0) / N, my3 = C.reduce(function (a, c) { return a + c.y; }, 0) / N;
      V.ov.forEach(function (o, i) { var x = 0, y = 0; o.of.forEach(function (j) { x += C[j].x; y += C[j].y; }); x /= o.of.length; y /= o.of.length; if (N === 3 && o.of.length === 2) { x += (x - mx3) * 0.7; y += (y - my3) * 0.7; } g.m = o.n; out.push({ i: "o" + i, t: "text", x: x, y: y + (N === 2 ? 0 : 0), v: o.s, z: z * (o.of.length === 3 ? 1.05 : 0.95), a: "m", c: "text", b: 1, o: po }); });
      g.m = null;
    },
    // a plan that unrolls: a bar a member from its first month with a figure to its last, unrolling month by month up to the latest
    unroll: function (q, F, t, g, out) {
      head(g, out, ""); var L = spansOf(F); if (!L) { why(g, out, "A plan needs months and a grouping."); return; }
      var n = F.months.length, N = L.length, k = lit(t.k, t.flat), at = k * n, z = Math.max(7, Math.min(g.z * 0.85, g.bh / (N + 1.5) * 0.55)), nw = Math.min(g.bw * 0.26, z * 7.5), x0 = g.x0 + nw, cw = (g.bw - nw) / n, rh = (g.bh - z * 1.6) / N, bh2 = Math.max(3, rh * 0.56 * g.gf);
      for (var j = 0; j < n; j++) if (j % 2) out.push({ i: "z" + j, t: "rect", x: x0 + j * cw, y: g.y0, w: cw, h: rh * N, c: "track", o: 0.35 });
      L.forEach(function (x, i) { var y = g.y0 + (i + 0.5) * rh, w = Math.max(0, Math.min(x.b + 1, at) - x.a) * cw; g.m = x.n;
        out.push({ i: "n" + i, t: "text", x: g.x0, y: y, v: cut(x.n, nw / (z * 0.58)), z: z, a: "l", c: w > 0 ? "text" : "mute" });
        if (w > 0.5) out.push({ i: "b" + i, t: "rect", x: x0 + x.a * cw + 1, y: y - bh2 / 2, w: Math.max(0.5, w - 2), h: bh2, r: q.rd === "sq" ? 0 : Math.min(bh2 / 2, q.rd === "rnd" ? bh2 / 2 : bh2 / 4), c: hue(q, i) }); });
      g.m = null; var xs = F.months.map(function (_, j) { return x0 + (j + 0.5) * cw; });
      ticks(g, out, { names: F.names }, xs, g.y0 + g.bh - z * 0.4, z * 0.85);
      var tx = x0 + Math.min(n, at) * cw; out.push({ i: "now", t: "rect", x: tx - 0.7, y: g.y0, w: 1.4, h: rh * N, c: "brand", o: k < 1 && !t.flat ? 0.9 : 0 });
    }
  };
  var WLD15 = {
    // a globe that turns: the places on a globe seen from above, each a dot as large as its figure; the globe keeps turning
    globe: function (q, F, t, g, out) {
      head(g, out, ""); var L = placed(F); if (L.length < 2) { why(g, out, "A globe needs a grouping of countries."); return; }
      var k = upTo(t.k, t.flat), z = Math.max(7, g.z * 0.85), R = Math.max(14, Math.min(g.bh / 2 * 0.94, g.bw / 2 * 0.6)), cx = g.x0 + g.bw / 2, cy = g.y0 + g.bh / 2, big = L.slice().sort(function (a, b) { return b.v - a.v || a.i - b.i; }), mx = big[0].v || 1e-9;
      var lon0 = big[0].at[0] + (!t.flat && t.ms != null ? -(t.ms / 1000 * 12) % 360 : 0), lat0 = 15;
      out.push({ i: "sea", t: "dot", x: cx, y: cy, r: R, c: "brand", o: 0.08, s: "mute", sw: 1 });
      var run = function (pts, id) { var seg = [], n2 = 0; pts.forEach(function (p) { if (p[2] > 0) seg.push([cx + p[0] * R, cy - p[1] * R]); else { if (seg.length > 1) out.push({ i: id + "_" + (n2++), t: "path", d: poly(seg), c: "mute", sw: 0.6, o: 0.35 }); seg = []; } }); if (seg.length > 1) out.push({ i: id + "_" + n2, t: "path", d: poly(seg), c: "mute", sw: 0.6, o: 0.35 }); };
      for (var m = -150; m <= 180; m += 30) { var ps = []; for (var la = -90; la <= 90; la += 7.5) ps.push(globeAt(m, la, lon0 - (lon0 % 30), lat0)); run(ps, "m" + (m + 180)); }
      [-60, -30, 0, 30, 60].forEach(function (la) { var ps = []; for (var lo = -180; lo <= 180; lo += 10) ps.push(globeAt(lo, la, 0, lat0)); run(ps, "p" + (la + 90)); });
      var shown = 0;
      big.forEach(function (x, o) { var p = globeAt(x.at[0], x.at[1], lon0, lat0); if (p[2] <= 0) return; var r = Math.max(2, R * (0.03 + 0.11 * Math.sqrt(x.v / mx)) * seqk(q, k, o, big.length, 0.5)), X = cx + p[0] * R, Y = cy - p[1] * R; g.m = x.n;
        out.push({ i: "d" + x.i, t: "dot", x: X, y: Y, r: r, c: o ? hue(q, o) : "brand", o: 0.85, s: "ground", sw: 1 });
        if (shown < 4 && q.ln !== 0) { shown++; out.push({ i: "l" + x.i, t: "text", x: X + r + z * 0.3, y: Y, v: cut(x.n, 14) + (q.lv === 0 ? "" : "  " + x.s), z: z * 0.85, a: "l", c: "text", b: o === 0 ? 1 : 0 }); } });
      g.m = null;
    },
    // a map that fills month by month: each place colours in from its first month with a figure, deeper as its running total grows
    mfill: function (q, F, t, g, out) {
      head(g, out, ""); var M = fillsOf(F); if (!M) { why(g, out, "A map that fills needs months and a grouping of countries."); return; }
      var k = lit(t.k, t.flat), z = Math.max(7, g.z * 0.85), lw = Math.min(g.bw * 0.22, z * 7), B = landBox(g, g.bw - lw), at = t.flat || k >= 1 ? M.n - 1 : k * (M.n - 1), j = Math.min(M.n - 1, Math.floor(at + 1e-9)), f = at - j, on = 0;
      out.push({ i: "land", t: "land", x: B.x, y: B.y, w: MAPW * B.sc, h: MAPH * B.sc, k: B.sc });
      M.list.forEach(function (x, o) { var run = j + 1 < M.n ? lerp(x.run[j], x.run[j + 1], f) : x.run[j], P = B.xy(x.at), r = Math.max(3, g.u * 0.03); g.m = x.n; if (run > 0) on++;
        out.push({ i: "e" + x.i, t: "dot", x: P[0], y: P[1], r: r, c: "text", ol: 1, sw: 1, o: 0.4 });
        if (run > 0) out.push({ i: "f" + x.i, t: "dot", x: P[0], y: P[1], r: r, c: hue(q, 0), o: r3(0.2 + 0.8 * run) }); });
      g.m = null; var lx = g.x0 + g.bw - lw + z;
      out.push({ i: "mo", t: "text", x: lx, y: g.y0 + g.bh * 0.35, v: F.names[Math.round(at)] || "", z: z * 1.4, a: "l", c: "text", b: 1 });
      out.push({ i: "on", t: "text", x: lx, y: g.y0 + g.bh * 0.35 + z * 1.8, v: on + " / " + M.list.length, z: z, a: "l", c: "brand", b: 1 });
      out.push({ i: "ow", t: "text", x: lx, y: g.y0 + g.bh * 0.35 + z * 3, v: "places so far", z: z * 0.85, a: "l", c: "mute", tr: 1 });
    },
    // countries that swell: each place a circle on the map, swelling in turn to as large as its figure; the largest named
    swell: function (q, F, t, g, out) {
      head(g, out, ""); var L = placed(F); if (L.length < 2) { why(g, out, "Countries that swell need a grouping of countries."); return; }
      var z = Math.max(7, g.z * 0.85), B = landBox(g, g.bw), big = L.slice().sort(function (a, b) { return b.v - a.v || a.i - b.i; }), mx = big[0].v || 1e-9, rmax = g.u * 0.085, rmin = g.u * 0.012;
      out.push({ i: "land", t: "land", x: B.x, y: B.y, w: MAPW * B.sc, h: MAPH * B.sc, k: B.sc });
      big.slice().reverse().forEach(function (x) { var o = big.indexOf(x), p = seqk(q, t.k, o, big.length, 0.5), P = B.xy(x.at), r = rmin + (rmax - rmin) * Math.sqrt(x.v / mx) * p; g.m = x.n; if (r <= 0.3) return;
        out.push({ i: "c" + x.i, t: "dot", x: P[0], y: P[1], r: r, c: o ? hue(q, o) : "brand", o: 0.6, s: "ground", sw: 1 });
        if (o < 5 && p > 0.6 && q.ln !== 0) out.push({ i: "l" + x.i, t: "text", x: P[0], y: P[1], v: cut(x.n, 12) + (q.lv === 0 ? "" : " " + x.s), z: z * (o ? 0.8 : 0.95), a: "m", c: "text", b: o ? 0 : 1, o: c01((p - 0.6) / 0.4) }); });
      g.m = null;
    },
    // a film strip of months: a frame a month, each the members' bars that month; the strip runs on, the frame in the gate lit
    film: function (q, F, t, g, out) {
      head(g, out, ""); var n = F.months.length; if (n < 2) { why(g, out, "A film strip needs two months or more."); return; }
      var a0 = Math.max(0, n - 12), N = n - a0, k = lit(t.k, t.flat), at = t.flat || k >= 1 ? N - 1 : k * (N - 1), vis = Math.min(N, 4), z = Math.max(7, g.z * 0.8), fw = g.bw / vis, hole = Math.max(2, Math.min(fw * 0.06, g.bh * 0.05)), fy = g.y0 + hole * 2.4, fh = g.bh - hole * 4.8, off = Math.max(0, at - (vis - 1));
      var rows = F.rows.slice(0, 4), mx = Math.max.apply(null, (rows.length ? rows.map(function (r) { return Math.max.apply(null, r.v.slice(a0)); }) : F.tot.v.slice(a0)).concat([1e-9]));
      out.push({ i: "strip", t: "rect", x: g.x0, y: g.y0, w: g.bw, h: g.bh, r: 2, c: "text", o: 0.85 });
      for (var h = 0; h < vis * 4; h++) { var hx = g.x0 + (h + 0.5) * g.bw / (vis * 4) - hole / 2 - ((off * 4) % 1) * g.bw / (vis * 4); if (hx < g.x0) continue; out.push({ i: "ht" + h, t: "rect", x: hx, y: g.y0 + hole * 0.7, w: hole, h: hole, r: hole * 0.25, c: "ground" }); out.push({ i: "hb" + h, t: "rect", x: hx, y: g.y0 + g.bh - hole * 1.7, w: hole, h: hole, r: hole * 0.25, c: "ground" }); }
      for (var j = 0; j < N; j++) {
        var x = g.x0 + (j - off) * fw; if (x < g.x0 - 0.5 || x + fw > g.x0 + g.bw + 0.5) continue; var m = a0 + j, cur = Math.abs(j - Math.round(at)) < 0.5, ix = x + fw * 0.06, iw = fw * 0.88;
        out.push({ i: "fr" + j, t: "rect", x: ix, y: fy, w: iw, h: fh, r: 1.5, c: "ground", o: cur ? 1 : 0.75 });
        var vals = rows.length ? rows.map(function (r) { return r.v[m] || 0; }) : [F.tot.v[m] || 0], bw2 = iw * 0.8 / vals.length, bt = fy + fh - z * 1.4;
        vals.forEach(function (v, b) { var bh2 = Math.max(0.5, (bt - fy - z * 1.2) * Math.max(0, v) / mx); g.m = rows[b] ? rows[b].n : null; out.push({ i: "b" + j + "_" + b, t: "rect", x: ix + iw * 0.1 + b * bw2 + bw2 * 0.1, y: bt - bh2, w: bw2 * 0.8, h: bh2, c: rows.length ? hue(q, b) : "brand", o: cur ? 1 : 0.55 }); });
        g.m = null; out.push({ i: "mn" + j, t: "text", x: ix + iw / 2, y: fy + z * 0.7, v: cut(F.names[m], iw / (z * 0.56)), z: z * 0.85, a: "m", c: cur ? "text" : "mute", b: cur ? 1 : 0 });
        out.push({ i: "mv" + j, t: "text", x: ix + iw / 2, y: fy + fh - z * 0.6, v: F.tot.s[m], z: z * 0.85, a: "m", c: "text", b: cur ? 1 : 0 });
        if (cur) out.push({ i: "gate", t: "rect", x: ix - 1, y: fy - 1, w: iw + 2, h: fh + 2, r: 2, c: "brand", ol: 1, sw: 2, top: 1 });
      }
    },
    // days since: the days from the last event (the last month past its threshold, or a date typed) to the latest month's end, counting up
    since: function (q, F, t, g, out) {
      head(g, out, ""); var S = sinceOf(q, F); if (!S) { why(g, out, "Days since needs months, or a date in Since the date."); return; }
      var k = upTo(t.k, t.flat), z = Math.max(7, g.z * 0.9), n = F.months.length, d = Math.round(S.days * k), big = Math.max(12, Math.min(g.bh * 0.42, g.bw / Math.max(3, String(S.days).length + 1) / 0.62));
      out.push({ i: "fig", t: "text", x: g.x0 + g.bw / 2, y: g.y0 + big * 0.62, v: String(d), z: big, a: "m", c: S.none ? "ok" : "text", b: 1 });
      out.push({ i: "w", t: "text", x: g.x0 + g.bw / 2, y: g.y0 + big * 1.2 + z * 0.2, v: S.none ? "days at least, with no event" : "days since", z: z, a: "m", c: "mute", tr: 1 });
      out.push({ i: "from", t: "text", x: g.x0 + g.bw / 2, y: g.y0 + big * 1.2 + z * 1.5, v: S.from, z: z, a: "m", c: "brand", b: 1, o: k >= 1 ? 1 : 0.5 });
      var sy = g.y0 + g.bh - z * 1.6, sh = Math.min(z * 1.1, g.bh - big * 1.2 - z * 3.4), a0 = Math.max(0, n - 12), cw = g.bw / (n - a0);
      if (sh > 3) for (var j = a0; j < n; j++) { var ev = S.ev.indexOf(j) >= 0, mk = S.at === j; out.push({ i: "m" + j, t: "rect", x: g.x0 + (j - a0) * cw + 1, y: sy - sh, w: cw - 2, h: sh, r: 2, c: ev ? (mk ? "warn" : "mute") : "track", o: ev ? 0.9 : 0.6 });
        if (cw > z * 1.6) out.push({ i: "mn" + j, t: "text", x: g.x0 + (j - a0 + 0.5) * cw, y: sy + z * 0.7, v: cut(F.names[j], cw / (z * 0.56)), z: z * 0.75, a: "m", c: "mute" }); }
    },
    // a table of returning customers: a row for those who began in a month, a column a month on; each cell coloured by the share still there
    cohort: function (q, F, t, g, out) {
      head(g, out, ""); var C = cohortOf(F); if (!C) { why(g, out, "Returning customers need months and a grouping of customers."); return; }
      var N = C.list.length, z = Math.max(7, Math.min(g.z * 0.8, g.bh / (N + 2) * 0.5)), nw = Math.min(g.bw * 0.26, z * 7.5), cw = (g.bw - nw) / C.n, rh = (g.bh - z * 1.6) / N, gp = Math.max(1, Math.min(cw, rh) * 0.06 * g.gx);
      for (var o = 0; o < C.n; o++) out.push({ i: "h" + o, t: "text", x: g.x0 + nw + (o + 0.5) * cw, y: g.y0 + z * 0.6, v: "+" + o, z: z * 0.8, a: "m", c: "mute" });
      C.list.forEach(function (c, i) { var p = seqk(q, t.k, i, N, 0.4), y = g.y0 + z * 1.4 + i * rh;
        out.push({ i: "n" + i, t: "text", x: g.x0, y: y + rh / 2, v: cut(c.n + "  (" + c.size + ")", nw / (z * 0.56)), z: z, a: "l", c: "text" });
        c.back.forEach(function (s, o) { var f = c01(p * c.back.length - o); if (f <= 0.01) return; var x = g.x0 + nw + o * cw;
          out.push({ i: "c" + i + "_" + o, t: "rect", x: x + gp / 2, y: y + gp / 2, w: cw - gp, h: rh - gp, r: q.rd === "sq" ? 0 : Math.min(cw, rh) * 0.1, c: "brand", o: r3((0.08 + 0.92 * s) * f) });
          if (cw > z * 2.2 && rh > z * 1.1) out.push({ i: "p" + i + "_" + o, t: "text", x: x + cw / 2, y: y + rh / 2, v: Math.round(s * 100) + "%", z: z * 0.8, a: "m", c: s > 0.55 ? "white" : "text", o: f }); }); });
    }
  };
  Object.keys(WLD13).forEach(function (k) { DRAW[k] = WLD13[k]; }); Object.keys(WLD15).forEach(function (k) { DRAW[k] = WLD15[k]; });
  var READ13P = {
    cal: function (q, F, t, out) { var C = calOf(F); if (!C) { out.too = 1; return; } var k = t.k == null ? 1 : c01(t.k); out.coloured = k >= 1 ? C.cells.length : Math.floor(k * C.cells.length); out.of = C.cells.length; out.best = C.cells[C.best].n; out.month = out.coloured ? C.cells[out.coloured - 1].n : ""; },
    clock: function (q, F, t, out) { var K = clockOf(F); if (!K) { out.too = 1; return; } out.hours = K.list.map(function (x) { return [x.h, r3(x.v)]; }); out.busiest = K.peak.n; out.hour = K.peak.h; out.month = ""; },
    beads: function (q, F, t, out) { var B = beadsOf(F); if (!B) { out.too = 1; return; } out.beads = B.list.map(function (x, i) { return [x.n, B.n[i]]; }); out.unit = B.unit; out.per = B.per; out.month = ""; },
    ridge: function (q, F, t, out) { var L = ridgesOf(F); if (!L) { out.too = 1; return; } out.peaks = L.map(function (x) { return [x.n, x.pn]; }); out.risen = L.filter(function (_, i) { return seqk(q, t.k, i, L.length, 0.5) >= 0.99; }).length; out.month = ""; },
    arcs: function (q, F, t, out) { var A = arcsOf(F); if (!A) { out.too = 1; return; } out.arcs = A.links.map(function (l) { return [l.a, l.b, r3(l.v)]; }); out.month = ""; },
    ties: function (q, F, t, out) { var L = linksOf(F), N = nodesOf(L); if (!L.length || N.length < 2) { out.too = 1; return; } out.names = N.map(function (x) { return [x.n, r3(x.v)]; }); out.ties = L.map(function (l) { return [l.a, l.b, r3(l.v)]; }); out.month = ""; },
    settle: function (q, F, t, out) { var S = settleOf(F); if (!S) { out.too = 1; return; } out.nodes = S.nodes.map(function (x, i) { return [x.n].concat(S.to[i]); }); out.settled = t.k == null || c01(t.k) >= 1; out.month = ""; },
    overlap: function (q, F, t, out) { var V = vennOf(F); if (!V) { out.too = 1; return; } out.sets = V.sets.map(function (s) { return [s.n, r3(s.v), r3(s.all)]; }); out.overlaps = V.ov.map(function (o) { return [o.n, r3(o.v)]; }); out.month = ""; },
    unroll: function (q, F, t, out) { var L = spansOf(F); if (!L) { out.too = 1; return; } out.spans = L.map(function (x) { return [x.n, F.names[x.a], F.names[x.b]]; }); var k = t.k == null ? 1 : c01(t.k); out.month = F.names[Math.max(0, Math.min(F.months.length - 1, Math.ceil(k * F.months.length) - 1))] || ""; }
  };
  var READ15 = {
    globe: function (q, F, t, out) { var L = placed(F); if (L.length < 2) { out.too = 1; return; } out.places = L.map(function (x) { return [x.n, r3(x.v)]; }).sort(function (a, b) { return b[1] - a[1]; }); out.month = ""; },
    mfill: function (q, F, t, out) { var M = fillsOf(F); if (!M) { out.too = 1; return; } var k = t.k == null ? 1 : c01(t.k), j = Math.round(k * (M.n - 1)); out.filled = M.list.filter(function (x) { return x.run[j] > 0; }).length; out.of = M.list.length; out.month = F.names[j] || ""; },
    swell: function (q, F, t, out) { var L = placed(F); if (L.length < 2) { out.too = 1; return; } var big = L.slice().sort(function (a, b) { return b.v - a.v || a.i - b.i; }); out.largest = big[0].n; out.places = big.map(function (x) { return [x.n, r3(x.v)]; }); out.month = ""; },
    film: function (q, F, t, out) { var n = F.months.length; if (n < 2) { out.too = 1; return; } var a0 = Math.max(0, n - 12), N = n - a0, k = t.k == null ? 1 : c01(t.k), j = a0 + Math.round(k * (N - 1)); out.frames = N; out.month = F.names[j] || ""; out.figure = F.tot.s[j]; },
    since: function (q, F, t, out) { var S = sinceOf(q, F); if (!S) { out.too = 1; return; } out.days = S.days; out.from = S.from; out.by = S.by; out.month = F.names[F.months.length - 1] || ""; },
    cohort: function (q, F, t, out) { var C = cohortOf(F); if (!C) { out.too = 1; return; } out.cohorts = C.list.map(function (c) { return [c.n, c.size, c.back]; }); out.month = ""; }
  };
  Object.keys(READ13P).forEach(function (k) { READ[k] = READ13P[k]; }); Object.keys(READ15).forEach(function (k) { READ[k] = READ15[k]; });
  // ---- more living blocks, the second batch, wave 3: stories and interaction (plan step L16), and the third batch: work, money,
  // customers (plan step L17; the owner's observation 163: "Add all 24", "Add all, cousins as looks"). Eighteen more rules of `DRAW` and
  // `READ`, in two families of the gallery of their own (`LBF`: "story", "work"). Each fixed rule is written once:
  //   leverOf(q, F, k)  a what-if lever: the dashboard's what-if, one rule (PORTAL.fileplay.what): each figure times (1 + per cent / 100);
  //                     the lever stands at its per cent (`wp`, −50 to 50, a whole number; none: +20) times its play, so a controller
  //                     that drives the block's Plays (L1) drags the lever
  //   zoomOf(q, F)      a zoom from whole to part: the whole, then the part highlighted (`hi`), else the largest, its share, its months
  //   morphOf(F)        a chart that changes shape: the same members as bars, then columns, then a ring; each mark one outline of
  //                     MORPH points, so one shape becomes the next point by point (beside L3's looks, never one of them)
  //   storyOf(q, F)     a story in steps: its steps are its Pinned notes (one rule with them: each note's moment and member); none:
  //                     the three largest members in turn, each said by its name and figure
  //   ticksOf(q, F)     a checklist that ticks itself: a line a member, ticked when its figure reaches the goal: the Target typed, else
  //                     the members' average
  //   queueOf(F)        a queue of tickets: the latest month's figures (none: the whole) dealt into cards by the members, a card a unit
  //                     up to QUEUE, else QUEUE cards by the shares (`apportion`)
  //   burnOf(q, F)      a burn-down: what is left of the scope month by month (the Target typed, else the round figure above the
  //                     months' whole, as a budget's) and the line that would end at nothing on time
  //   cardsOf(F)        a board where cards move: the members read as statuses by fixed words (STATUS: to do, doing, done), the cards
  //                     in each column month by month, a card worth the busiest month's whole over CARDS
  //   relayOf(F)        a relay of stages: the members in their order, each leg as long as its figure, a baton passed along
  //   benchOf(q, F)     seats on the bench: BENCH seats, as many filled as the whole's share of the Target (none: the target rule)
  //   spendOf(F)        where every hundred goes: the members' shares of a hundred (`apportion`), the largest first
  //   drainOf(q, F)     a budget that drains: the budget (the Target typed, else the round figure above the months' whole) less what each
  //                     month spends; the "runs out" rule: spent past it, the month it ran out; else what is left over the last three
  //                     months' pace a month, counted on from the latest month (no pace: it lasts)
  //   evenOf(q, F)      the break-even crossing: the running total against the Target typed, else the first member's running total
  //                     against the second's; the first month it reaches the other
  //   snowOf(F)         a snowball: the running total month by month, and its growth a month (compounded from the first to the last)
  //   paceOf(q, F)      pace to target: the latest month's year so far, its pace a month and where that pace ends the year; the sentence
  //                     rule: at or past the Target (none: the round figure above where the pace ends), "On pace for"; else "Needs … a
  //                     month" over the months left (none left: "Short by")
  //   bucketOf(F)       a leaky bucket: the first member pours in, the second leaks out, what is kept month by month
  //   basketOf(F)       a basket that fills: the members dropped in one by one, the largest first, the whole counting up
  //   reviewsOf(F)      a wall of reviews: the members whose names are words (four words or more) are reviews, at least two and half
  //                     the members, and not all ending in the same word (a label such as "… team"); a figure of 1 to 5 is said as stars
  var WL16 = ["lever", "zoom", "morph", "story", "ticks"], WL17 = ["queue", "burn", "cards", "relay", "bench", "spend", "drain", "even", "snow", "pace", "bucket", "basket", "reviews"];
  WL16.forEach(function (k) { LBF[k] = "story"; }); WL17.forEach(function (k) { LBF[k] = "work"; });
  var WP0 = 20, MORPH = 24, QUEUE = 30, CARDS = 24, BENCH = 30, MON3 = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  var STATUS = [/^(to ?do|backlog|new|open|queued|planned|waiting)\b/i, /^(doing|in progress|progress|active|in review|review|testing|started|working)\b/i, /^(done|closed|resolved|complete|completed|finished|shipped)\b/i];
  function wpOf(q) { return q && fin(q.wp) ? Math.max(-50, Math.min(50, Math.round(q.wp))) : WP0; }
  function leverOf(q, F, k) {
    var fp = P.fileplay; if (!fp || !fp.what) return null; var pct = Math.round(wpOf(q) * (k == null ? 1 : c01(k))), f = fp.what([["all", F.m || ""]], [pct]).f;
    var L = parts(F, 6).list; if (!L.length && F.all.v) L = [{ n: F.m, v: Math.max(0, F.all.v), s: F.all.s, i: 0 }];
    if (!L.length) return null;      // every figure moved by the lever, one below zero too, and the whole's own total (F417)
    return { pct: pct, f: f, list: L.map(function (x) { var tv = x.tv == null ? x.v : x.tv; return { n: x.n, v: x.v, s: x.s, w: x.v * f, ws: scaled(x.s, tv, tv * f), i: x.i }; }), real: F.all.v, now: F.all.v * f };
  }
  function zoomOf(q, F) {
    var P2 = bigFirst(F, 8); if (P2.list.length < 2 || !(P2.sum > 0)) return null;
    var part = (q && q.hi ? P2.list.filter(function (x) { return x.n === q.hi; })[0] : null) || P2.list[0], row = rowOf(F, part.n);
    return { list: P2.list, sum: P2.sum, part: part, share: part.v / P2.sum, months: F.months.length >= 2 && row ? row.v.map(function (v) { return Math.max(0, v || 0); }) : [] };
  }
  function morphOf(F) { var P2 = parts(F, 6), L = P2.list; if (L.length < 2) return null; var mx = Math.max.apply(null, L.map(function (x) { return x.v; }).concat([1e-9])), sum = P2.sum; return sum > 0 ? { list: L, max: mx, sum: sum } : null; }
  function storyOf(q, F) {
    var L = F.rows.slice(0, 8).map(function (r, i) { return { n: r.n, v: Math.max(0, whole(r)), s: wsay(r), i: i }; }); if (L.length < 2) return null;
    var nt = (q && q.nt || []).filter(function (n) { return n.t; }).slice().sort(function (a, b) { return a.at - b.at; });
    if (nt.length) return { list: L, steps: nt.map(function (n) { return { at: n.at, to: n.to || "", t: n.t, own: 1 }; }), own: 1 };
    var big = L.slice().sort(function (a, b) { return b.v - a.v || a.i - b.i; }).slice(0, 3);
    return { list: L, steps: big.map(function (x, j) { return { at: r3(0.25 + j * 0.25), to: x.n, t: x.n + "  " + x.s }; }), own: 0 };
  }
  function ticksOf(q, F) {
    var L = F.rows.slice(0, 8).map(function (r, i) { return { n: r.n, v: whole(r), s: wsay(r), i: i }; }); if (!L.length) return null;      // (one below zero counts in the average as it is)
    var avg = L.reduce(function (a, x) { return a + x.v; }, 0) / L.length, goal = q && q.tg > 0 ? q.tg : r3(avg), by = q && q.tg > 0 ? "target" : "average";
    L.forEach(function (x) { x.met = x.v >= goal - 1e-9; }); return { list: L, goal: goal, by: by, met: L.filter(function (x) { return x.met; }).length };
  }
  function queueOf(F) {
    var n = F.months.length, at = function (r) { return n ? r.v[n - 1] || 0 : whole(r); }, L = F.rows.slice(0, 4).map(function (r, i) { return { n: r.n, v: Math.max(0, at(r)), i: i }; });
    if (!L.length) { if (!(F.all.v > 0)) return null; L = [{ n: F.m, v: Math.max(0, n ? F.tot.v[n - 1] || 0 : F.all.v), i: 0 }]; }
    var got = L.reduce(function (a, x) { return a + x.v; }, 0), sum = F.rows.length ? F.rows.concat(F.out || []).reduce(function (a, r) { return a + Math.max(0, at(r)); }, 0) : got; if (!(got > 0)) return null; var unit = sum <= QUEUE && L.every(function (x) { return Math.abs(x.v - Math.round(x.v)) < 1e-9; });
    return { list: L, n: unit ? L.map(function (x) { return Math.round(x.v); }) : deal(L, sum, QUEUE), unit: unit, s: n ? F.tot.s[n - 1] : F.all.s, month: n ? F.names[n - 1] : "" };
  }
  // a running total as it runs: a month below zero brings it down (step HF9, point F417)
  var NOTUP = "The figures so far come to nothing above zero.";
  function runOf(v) { var c = 0; return v.map(function (x) { c += x || 0; return r3(c); }); }
  function burnOf(q, F) {
    var n = F.months.length; if (n < 2) return null; var run = runOf(F.tot.v), scope = q && q.tg > 0 ? q.tg : nice(run[n - 1] * 1.2); if (!(scope > 0)) return null;
    var left = run.map(function (c) { return r3(Math.max(0, scope - c)); }), ideal = F.months.map(function (_, j) { return r3(scope * (1 - (j + 1) / n)); });
    return { high: Math.max.apply(null, left.concat([scope])), scope: scope, left: left, ideal: ideal, end: left[n - 1], ahead: left[n - 1] <= ideal[n - 1] + 1e-9 };
  }
  function statusOf(nm) { for (var c = 0; c < STATUS.length; c++) if (STATUS[c].test(String(nm).trim())) return c; return -1; }
  function cardsOf(F) {
    var R = F.rows.map(function (r) { return { r: r, c: statusOf(r.n) }; }).filter(function (x) { return x.c >= 0; }), cols = [];
    if (R.length < 2 || R.length * 2 < F.rows.length) return null; R.forEach(function (x) { if (cols.indexOf(x.c) < 0) cols.push(x.c); }); if (cols.length < 2) return null; cols.sort();
    var n = Math.max(1, F.months.length), real = []; for (var j = 0; j < n; j++) real.push(cols.map(function (c) { return R.filter(function (x) { return x.c === c; }).reduce(function (a, x) { return a + (F.months.length ? x.r.v[j] || 0 : whole(x.r)); }, 0); }));
    var by = real.map(function (b) { return b.map(function (v) { return Math.max(0, v); }); });      // `real`: what a column holds, said over it; `by`: the cards it can show
    var busy = Math.max.apply(null, by.map(function (b) { return b.reduce(function (a, v) { return a + v; }, 0); }).concat([1e-9])), per = busy / CARDS;
    return { cols: cols.map(function (c) { var nm = R.filter(function (x) { return x.c === c; })[0].r.n; return { c: c, n: nm }; }), by: by, real: real, cards: by.map(function (b) { return b.map(function (v) { return Math.round(v / per); }); }), per: r3(per), n: n };
  }
  function relayOf(F) { var P2 = parts(F, 6), L = P2.list, sum = P2.sum; if (L.length < 2 || !(sum > 0)) return null; var c = 0; L.forEach(function (x) { x.a = c / sum; c += x.v; x.b = c / sum; }); return { list: L, sum: sum, longest: L.reduce(function (b, x) { return x.v > b.v ? x : b; }, L[0]) }; }
  function benchOf(q, F) {
    var V = Math.max(0, F.all.v), cap = q && q.tg > 0 ? q.tg : target(q, F); if (!(cap > 0) || !(V > 0)) return null; var full = Math.min(BENCH, Math.round(BENCH * V / cap));
    var P2 = parts(F, 6), L = P2.list.filter(function (x) { return x.v > 0; }), by = L.length ? deal(L, P2.sum, full) : [full], no = full - by.reduce(function (a, b) { return a + b; }, 0); if (no > 0) by.push(no);      // the seats of whoever is not drawn: taken, in no member's colour
    return { seats: BENCH, full: full, cap: cap, v: V, list: L, by: by };
  }
  function spendOf(F) { var P2 = bigFirst(F, 6); if (P2.list.length < 2 || !(P2.sum > 0)) return null; var h = deal(P2.list, P2.sum, 100); return { list: P2.list, of: h }; }
  function monthOn(key, m) { var M = MK.exec(key || ""); if (!M) return ""; var t = +M[1] * 12 + (+M[2] - 1) + m; return MON3[t % 12] + " " + Math.floor(t / 12); }
  function drainOf(q, F) {
    var n = F.months.length; if (!n) return null; var run = runOf(F.tot.v), budget = q && q.tg > 0 ? q.tg : nice(run[n - 1] * 1.2); if (!(budget > 0)) return null;
    var left = run.map(function (c) { return r3(budget - c); }), a = Math.max(0, n - 3), pace = F.tot.v.slice(a).reduce(function (s, v) { return s + (v || 0); }, 0) / (n - a), out = -1;
    for (var j = n - 1; j >= 0 && left[j] <= 0; j--) out = j;      // spent, and not above nothing again since: a month below zero gives some back
    if (out >= 0) return { budget: budget, left: left, pace: r3(pace), by: "spent", at: F.names[out], months: 0 };
    if (!(pace > 0)) return { budget: budget, left: left, pace: 0, by: "lasts", at: "", months: 0 };
    var m = Math.ceil(left[n - 1] / pace - 1e-9), on = monthOn(F.months[n - 1], m);
    return { budget: budget, left: left, pace: r3(pace), by: "runs", at: on || "", months: m };
  }
  function evenOf(q, F) {
    var n = F.months.length; if (n < 2) return null; var A, B, an, bn;
    if (q && q.tg > 0) { A = runOf(F.tot.v); B = F.months.map(function () { return q.tg; }); an = F.m; bn = ""; }
    else { if (F.rows.length < 2) return null; A = runOf(F.rows[0].v); B = runOf(F.rows[1].v); an = F.rows[0].n; bn = F.rows[1].n; }
    var at = -1; for (var j = 0; j < n; j++) if (A[j] >= B[j] - 1e-9) { at = j; break; }
    return { A: A, B: B, an: an, bn: bn, at: at, month: at >= 0 ? F.names[at] : "", by: q && q.tg > 0 ? "target" : "rows" };
  }
  function snowOf(F) {
    var n = F.months.length; if (n < 2) return null; var run = runOf(F.tot.v), i0 = run.findIndex ? run.findIndex(function (c) { return c > 0; }) : -1; if (i0 < 0 || i0 >= n - 1 || !(run[n - 1] > 0)) return null;
    var g = Math.pow(run[n - 1] / run[i0], 1 / (n - 1 - i0)) - 1; return { run: run, grow: r3(g), last: run[n - 1], high: Math.max.apply(null, run) };
  }
  function paceOf(q, F) {
    var n = F.months.length; if (!n) return null; var M = MK.exec(F.months[n - 1]), a = 0;
    if (M) { for (var j = n - 1; j >= 0; j--) { var K = MK.exec(F.months[j]); if (!K || K[1] !== M[1]) break; a = j; } }
    var done = M ? Math.min(12, +M[2]) : Math.min(12, n - a), so = F.tot.v.slice(a).reduce(function (s, v) { return s + (v || 0); }, 0); if (!(so > 0)) return null;
    var per = so / Math.max(1, n - a), end = so + per * (12 - done), tg = q && q.tg > 0 ? q.tg : nice(end), on = end >= tg - 1e-9, rest = 12 - done;
    return { so: r3(so), per: r3(per), end: r3(end), tg: tg, on: on, done: done, need: on || !rest ? 0 : r3((tg - so) / rest), short: on || rest ? 0 : r3(tg - so), year: M ? M[1] : "" };
  }
  function bucketOf(F) {
    var n = F.months.length; if (n < 2 || F.rows.length < 2) return null; var I = F.rows[0], O = F.rows[1], c = 0;
    var kept = F.months.map(function (_, j) { c += (I.v[j] || 0) - (O.v[j] || 0); return r3(c); });
    return { inn: I, out: O, kept: kept, max: Math.max.apply(null, kept.map(Math.abs).concat([1e-9])) };
  }
  function basketOf(F) { var P2 = bigFirst(F, 8); return P2.list.length >= 2 && P2.sum > 0 ? P2 : null; }
  function reviewsOf(F) {
    var ws = function (n) { return String(n).trim().split(/\s+/).filter(function (w) { return /[^\d&+\-–—.,;:!?'"“”()\/]/.test(w); }); }, R = F.rows.map(function (r, i) { return { n: r.n, v: whole(r), s: wsay(r), i: i, w: ws(r.n) }; }).filter(function (x) { return x.w.length >= 4; });
    if (R.length < 2 || R.length * 2 < F.rows.length) return null; var last = R[0].w[R[0].w.length - 1].toLowerCase(); if (R.every(function (x) { return x.w[x.w.length - 1].toLowerCase() === last; })) return null;      // names that all end alike are labels, not reviews
    var stars = R.every(function (x) { return x.v >= 1 && x.v <= 5; });
    return { list: R.slice(0, 6), stars: stars, avg: r3(R.reduce(function (a, x) { return a + x.v; }, 0) / R.length) };
  }
  // an outline of MORPH points round a rectangle (its top and right edges first, then its bottom and left) or round a slice of a ring
  // (its outer arc, then its inner arc): one shape becomes the next point by point
  function rectPts(x, y, w, h) { var o = [], q4 = MORPH / 4; for (var s = 0; s < q4; s++) o.push([x + w * s / q4, y]); for (s = 0; s < q4; s++) o.push([x + w, y + h * s / q4]); for (s = 0; s < q4; s++) o.push([x + w - w * s / q4, y + h]); for (s = 0; s < q4; s++) o.push([x, y + h - h * s / q4]); return o; }
  function slicePts(cx, cy, r0, r1, a0, a1) { var o = [], h2 = MORPH / 2; for (var s = 0; s < h2; s++) { var a = a0 + (a1 - a0) * s / (h2 - 1); o.push([cx + Math.cos(a) * r1, cy + Math.sin(a) * r1]); } for (s = 0; s < h2; s++) { var b = a1 - (a1 - a0) * s / (h2 - 1); o.push([cx + Math.cos(b) * r0, cy + Math.sin(b) * r0]); } return o; }
  function mix(A, B, f) { return A.map(function (p, i) { return [lerp(p[0], B[i][0], f), lerp(p[1], B[i][1], f)]; }); }
  function starRow(g, out, id, x, y, s, v, o) { for (var i = 0; i < 5; i++) out.push({ i: id + "s" + i, t: "icon", nm: "star", x: x + i * s, y: y - s / 2, s: s * 0.86, c: v >= i + 0.5 ? "brand" : "track", o: o }); }
  var WLD16 = {
    // a what-if lever: a handle that moves to its per cent; the members' bars recalculated by the dashboard's what-if, the real ones faint
    lever: function (q, F, t, g, out) {
      head(g, out, ""); var Lv = leverOf(q, F, t.flat ? 1 : t.k); if (!Lv) { why(g, out, "A lever needs figures to move."); return; }
      var z = Math.max(7, g.z * 0.85), lw = Math.min(g.bw * 0.3, z * 9), N = Lv.list.length, nw = Math.min((g.bw - lw) * 0.3, z * 6.5), x0 = g.x0 + nw, aw = g.bw - lw - nw - z * 3.4, rh = (g.bh - z * 1.4) / N, bh = Math.max(3, rh * 0.56 * g.gf), mx = Math.max.apply(null, Lv.list.map(function (x) { return Math.max(x.v, x.w); }).concat([1e-9]));
      Lv.list.forEach(function (x, i) { var y = g.y0 + i * rh + (rh - bh) / 2; g.m = x.n;
        out.push({ i: "g" + i, t: "rect", x: x0, y: y, w: Math.max(0.5, aw * x.v / mx), h: bh, r: q.rd === "sq" ? 0 : bh / 4, c: "text", ol: 1, sw: 1, o: 0.35 });
        out.push({ i: "b" + i, t: "rect", x: x0, y: y, w: Math.max(0.5, aw * x.w / mx), h: bh, r: q.rd === "sq" ? 0 : bh / 4, c: hue(q, i), o: 0.9 });
        out.push({ i: "n" + i, t: "text", x: g.x0, y: y + bh / 2, v: cut(x.n, nw / (z * 0.58)), z: z, a: "l", c: "text" });
        out.push({ i: "v" + i, t: "text", x: x0 + aw * Math.max(x.v, x.w) / mx + z * 0.4, y: y + bh / 2, v: x.ws, z: z * 0.9, a: "l", c: "text", b: 1 }); });
      g.m = null; var tx = g.x0 + g.bw - lw / 2, ty0 = g.y0 + z * 1.2, ty1 = g.y0 + g.bh - z * 2.6, ty = lerp(ty1, ty0, (Lv.pct + 50) / 100), mid = (ty0 + ty1) / 2;
      out.push({ i: "trk", t: "rect", x: tx - 2, y: ty0, w: 4, h: ty1 - ty0, r: 2, c: "track" });
      out.push({ i: "zero", t: "rect", x: tx - z * 0.7, y: mid - 0.6, w: z * 1.4, h: 1.2, c: "mute" });
      out.push({ i: "arm", t: "path", d: poly([[tx, mid], [tx, ty]]), c: "brand", sw: 4, cap: 1 });
      out.push({ i: "knob", t: "dot", x: tx, y: ty, r: Math.max(4, z * 0.7), c: "brand", s: "ground", sw: 2 });
      out.push({ i: "pc", t: "text", x: tx + z * 1.1, y: ty, v: (Lv.pct > 0 ? "+" : Lv.pct < 0 ? "−" : "") + Math.abs(Lv.pct) + "%", z: z, a: "l", c: "brand", b: 1 });
      out.push({ i: "ww", t: "text", x: tx, y: g.y0 + g.bh - z * 1.4, v: "What if", z: z * 0.85, a: "m", c: "mute", tr: 1 });
      out.push({ i: "wt", t: "text", x: tx, y: g.y0 + g.bh - z * 0.2, v: figure(F.all.s, F.all.v, Lv.now), z: z, a: "m", c: "text", b: 1 });
    },
    // a zoom from whole to part: the whole as one bar of its members; the part comes forward to the whole width, then opens into its months
    zoom: function (q, F, t, g, out) {
      head(g, out, ""); var Z = zoomOf(q, F); if (!Z) { why(g, out, "A zoom needs a grouping's figures."); return; }
      var k = lit(t.k, t.flat), a = soft(c01(k / 0.3)), b = soft(c01((k - 0.3) / 0.35)), c = soft(c01((k - 0.65) / 0.35)), z = Math.max(7, g.z * 0.85), by = g.y0 + z * 1.6, bh = Math.max(8, Math.min(g.bh * 0.22, z * 2.6)), x = g.x0;
      Z.list.forEach(function (m, i) { var w = g.bw * m.v / Z.sum * a, me = m === Z.part, px = lerp(x, g.x0, me ? b : 0), pw = me ? lerp(w, g.bw, b) : w; g.m = m.n;
        out.push({ i: "s" + i, t: "rect", x: px + 0.5, y: by, w: Math.max(0.5, pw - 1), h: bh, r: q.rd === "sq" ? 0 : 2, c: me ? "brand" : hue(q, i + 1), o: me ? 1 : r3(0.85 * (1 - b)) });
        if (!me && w > z * 3 && b < 0.5) out.push({ i: "n" + i, t: "text", x: x + w / 2, y: by + bh / 2, v: cut(m.n, w / (z * 0.56)), z: z * 0.8, a: "m", c: "white", o: r3(1 - b * 2) }); x += w; });
      g.m = null;
      out.push({ i: "wl", t: "text", x: g.x0, y: by - z * 0.7, v: b < 0.5 ? F.m + "  " + F.all.s : Z.part.n + "  " + Z.part.s, z: z, a: "l", c: "text", b: 1 });
      out.push({ i: "p0", t: "text", x: g.x0 + g.bw, y: by - z * 0.7, v: Math.round(Z.share * 100) + "%", z: z, a: "r", c: "brand", b: 1, o: r3(Math.max(b, a >= 1 ? 0.5 : 0)) });
      var M = Z.months, cy0 = by + bh + z * 1.2, ch = g.y0 + g.bh - z * 1.2 - cy0;
      if (M.length >= 2 && ch > 6) { var mx = Math.max.apply(null, M.concat([1e-9])), cw = g.bw / M.length; M.forEach(function (v, j) { var h = ch * v / mx * c; g.m = Z.part.n; if (h > 0.3) out.push({ i: "c" + j, t: "rect", x: g.x0 + j * cw + cw * 0.15, y: cy0 + ch - h, w: cw * 0.7, h: h, r: q.rd === "sq" ? 0 : 1.5, c: "brand", o: 0.8 }); });
        g.m = null; if (c > 0.05) ticks(g, out, { names: F.names }, M.map(function (_, j) { return g.x0 + (j + 0.5) * cw; }), g.y0 + g.bh - z * 0.3, z * 0.8); }
    },
    // a chart that changes shape: the same members as bars, then as columns, then as a ring; each one shape turning into the next
    morph: function (q, F, t, g, out) {
      head(g, out, ""); var Mo = morphOf(F); if (!Mo) { why(g, out, "A chart that changes shape needs a grouping's figures."); return; }
      var k = lit(t.k, t.flat), s = k < 0.15 ? 0 : k < 0.45 ? soft((k - 0.15) / 0.3) : k < 0.6 ? 1 : k < 0.9 ? 1 + soft((k - 0.6) / 0.3) : 2, N = Mo.list.length, z = Math.max(7, g.z * 0.8);
      var nw = Math.min(g.bw * 0.24, z * 6.5), rh = g.bh / N, bh = rh * 0.6 * g.gf, cw = g.bw / N, R = Math.min(g.bh / 2, g.bw / 2) * 0.92, r0 = R * 0.55, cx = g.x0 + g.bw / 2, cy = g.y0 + g.bh / 2, a = -Math.PI / 2;
      Mo.list.forEach(function (x, i) {
        var bar = rectPts(g.x0 + nw, g.y0 + i * rh + (rh - bh) / 2, Math.max(0.5, (g.bw - nw - z * 3) * x.v / Mo.max), bh), colh = Math.max(0.5, (g.bh - z * 1.6) * x.v / Mo.max), col = rectPts(g.x0 + i * cw + cw * 0.18, g.y0 + g.bh - z * 1.4 - colh, cw * 0.64, colh);
        var a1 = a + 2 * Math.PI * x.v / Mo.sum, ring = slicePts(cx, cy, r0, R, a + 0.01, a1 - 0.01), am = (a + a1) / 2; a = a1;
        var pts = s <= 1 ? mix(bar, col, s) : mix(col, ring, s - 1); g.m = x.n;
        out.push({ i: "m" + i, t: "path", d: poly(pts) + "Z", fl: 1, c: hue(q, i), o: 0.9 });
        var L0 = [g.x0, g.y0 + i * rh + rh / 2], L1 = [g.x0 + (i + 0.5) * cw, g.y0 + g.bh - z * 0.5], L2 = [cx + Math.cos(am) * (R + z * 0.9), cy + Math.sin(am) * (R + z * 0.9)], LP = s <= 1 ? [lerp(L0[0], L1[0], s), lerp(L0[1], L1[1], s)] : [lerp(L1[0], L2[0], s - 1), lerp(L1[1], L2[1], s - 1)];
        var al = s < 0.5 ? "l" : s < 1.5 ? "m" : Math.cos(am) > 0.2 ? "l" : Math.cos(am) < -0.2 ? "r" : "m", room = s < 0.5 ? nw : s < 1.5 ? cw : g.bw / 2 - R;
        out.push({ i: "n" + i, t: "text", x: LP[0], y: LP[1], v: cut(x.n, Math.max(3, room / (z * 0.56))), z: z, a: al, c: "text" }); });
      g.m = null;
    },
    // a story in steps: the members' bars; at each step its caption is said and its member lights, the others quiet (its Pinned notes)
    story: function (q, F, t, g, out) {
      head(g, out, ""); var S = storyOf(q, F); if (!S) { why(g, out, "A story needs a grouping's figures."); return; }
      var k = lit(t.k, t.flat), grow = soft(c01(k / 0.18)), st = null; S.steps.forEach(function (x) { if (k + 1e-6 >= x.at) st = x; }); if (t.flat) st = null;
      var N = S.list.length, z = Math.max(7, g.z * 0.85), capH = S.own ? 0 : z * 2.2, cw = g.bw / N, bot = g.y0 + g.bh - z * 1.4, top = g.y0 + capH + z * 0.8, mx = Math.max.apply(null, S.list.map(function (x) { return x.v; }).concat([1e-9]));
      S.list.forEach(function (x, i) { var on = !st || !st.to || st.to === x.n, h = Math.max(0.5, (bot - top) * x.v / mx * grow); g.m = x.n;
        out.push({ i: "b" + i, t: "rect", x: g.x0 + i * cw + cw * 0.16, y: bot - h, w: cw * 0.68, h: h, r: q.rd === "sq" ? 0 : 2, c: st && st.to === x.n ? "brand" : hue(q, i), o: on ? 1 : 0.28 });
        out.push({ i: "n" + i, t: "text", x: g.x0 + (i + 0.5) * cw, y: bot + z * 0.8, v: cut(x.n, cw / (z * 0.56)), z: z * 0.85, a: "m", c: on ? "text" : "mute" });
        if (on && grow >= 1) out.push({ i: "v" + i, t: "text", x: g.x0 + (i + 0.5) * cw, y: bot - h - z * 0.55, v: x.s, z: z * 0.85, a: "m", c: "text", b: 1 }); });
      g.m = null; if (S.own) return;
      var ix = st ? S.steps.indexOf(st) : -1; S.steps.forEach(function (_, j) { out.push({ i: "sd" + j, t: "dot", x: g.x0 + g.bw - (S.steps.length - j) * z * 1.1, y: g.y0 + z * 0.9, r: z * 0.28, c: j <= ix || t.flat ? "brand" : "track" }); });
      if (st) out.push({ i: "cap", t: "text", x: g.x0, y: g.y0 + z * 0.9, v: st.t, z: z * 1.1, a: "l", c: "text", b: 1 });
    },
    // a checklist that ticks itself: a line a member; each ticks in turn as its figure reaches the goal; the goals met counted
    ticks: function (q, F, t, g, out) {
      head(g, out, ""); var C = ticksOf(q, F); if (!C) { why(g, out, "A checklist needs a grouping's figures."); return; }
      var N = C.list.length, z = Math.max(7, Math.min(g.z * 0.9, (g.bh - g.z * 1.6) / (N + 1) * 0.55)), rh = (g.bh - z * 1.8) / N, bx = Math.max(6, Math.min(rh * 0.62, z * 1.3)), done = 0;
      C.list.forEach(function (x, i) { var p = seqk(q, t.k, i, N, 0.4), y = g.y0 + i * rh + rh / 2, on = x.met && p >= 0.99; if (on) done++; g.m = x.n;
        out.push({ i: "k" + i, t: "rect", x: g.x0, y: y - bx / 2, w: bx, h: bx, r: q.rd === "sq" ? 0 : q.rd === "rnd" ? bx / 2 : bx * 0.2, c: on ? "ok" : "text", ol: on ? 0 : 1, sw: 1.2, o: on ? 1 : 0.5 });
        if (on) out.push({ i: "tk" + i, t: "path", d: poly([[g.x0 + bx * 0.22, y], [g.x0 + bx * 0.43, y + bx * 0.22], [g.x0 + bx * 0.8, y - bx * 0.24]]), c: "white", sw: Math.max(1.4, bx * 0.14), cap: 1 });
        out.push({ i: "n" + i, t: "text", x: g.x0 + bx + z * 0.7, y: y, v: cut(x.n, (g.bw * 0.6) / (z * 0.56)), z: z, a: "l", c: on ? "text" : "mute", b: on ? 1 : 0 });
        out.push({ i: "v" + i, t: "text", x: g.x0 + g.bw, y: y, v: x.s, z: z * 0.9, a: "r", c: x.met && p >= 0.99 ? "text" : "mute", o: p > 0.1 ? 1 : 0.4 }); });
      g.m = null; var fy = g.y0 + g.bh - z * 0.4;
      out.push({ i: "fd", t: "text", x: g.x0, y: fy, v: done + " / " + N, z: z, a: "l", c: "brand", b: 1 });
      out.push({ i: "fw", t: "text", x: g.x0 + z * 4, y: fy, v: C.by === "target" ? "goals met" : "at or above the average", z: z * 0.85, a: "l", c: "mute", tr: 1 });
    }
  };
  var WLD17 = {
    // a queue of tickets: a lane a member; its cards slide in one by one and wait at the desk; the cards waiting counted
    queue: function (q, F, t, g, out) {
      head(g, out, ""); var Q = queueOf(F); if (!Q) { why(g, out, "A queue needs figures to count."); return; }
      var N = Q.list.length, z = Math.max(7, g.z * 0.85), nw = Math.min(g.bw * 0.22, z * 6.5), dw = z * 1.2, x1 = g.x0 + g.bw - dw, rh = (g.bh - z * 1.6) / N, mxn = Math.max.apply(null, Q.n.concat([1])), cw = Math.max(3, Math.min((x1 - g.x0 - nw - z * 3) / mxn, rh * 0.5)), ch = Math.min(rh * 0.6, cw * 1.6), waiting = 0;
      out.push({ i: "desk", t: "rect", x: x1, y: g.y0, w: dw, h: rh * N, r: 3, c: "brand", o: 0.85 });
      Q.list.forEach(function (x, i) { var p = seqk(q, t.k, i, N, 0.55), y = g.y0 + i * rh + (rh - ch) / 2; g.m = x.n; var shown = 0;
        for (var c = 0; c < Q.n[i]; c++) { var f = t.flat ? 1 : c01(p * Q.n[i] * 1.1 - c); if (f <= 0.01) continue; shown++; var to = x1 - z * 0.4 - (c + 1) * cw, from = g.x0 + nw; out.push({ i: "c" + i + "_" + c, t: "rect", x: lerp(from, to, soft(f)), y: y, w: cw * 0.82, h: ch, r: q.rd === "sq" ? 0 : Math.min(2, cw * 0.2), c: hue(q, i), o: r3(0.4 + 0.6 * f) }); }
        waiting += shown; out.push({ i: "n" + i, t: "text", x: g.x0, y: y + ch / 2, v: cut(x.n, nw / (z * 0.58)), z: z, a: "l", c: "text" }); });
      g.m = null; out.push({ i: "fv", t: "text", x: g.x0, y: g.y0 + g.bh - z * 0.4, v: Q.unit && !t.flat && t.k != null && t.k < 1 ? String(waiting) : (Q.month ? Q.month + "  " : "") + Q.s, z: z, a: "l", c: "text", b: 1 });
      out.push({ i: "fw", t: "text", x: g.x0 + g.bw, y: g.y0 + g.bh - z * 0.4, v: "waiting", z: z * 0.85, a: "r", c: "mute", tr: 1 });
    },
    // a burn-down: what is left of the work month by month, drawn down from the scope; the line that would end at nothing on time, dashed
    burn: function (q, F, t, g, out) {
      head(g, out, ""); var B = burnOf(q, F); if (!B) { why(g, out, "A burn-down needs months."); return; }
      var n = F.months.length, k = lit(t.k, t.flat), z = Math.max(7, g.z * 0.85), lw = Math.min(g.bw * 0.24, z * 7.5), aw = g.bw - lw, ah = g.bh - z * 1.8, X = function (j) { return g.x0 + aw * (j + 1) / n; }, Y = function (v) { return g.y0 + ah - ah * v / B.high; };
      out.push({ i: "ax", t: "path", d: poly([[g.x0, g.y0], [g.x0, g.y0 + ah], [g.x0 + aw, g.y0 + ah]]), c: "mute", sw: 1, o: 0.6 });
      out.push({ i: "id", t: "path", d: poly([[g.x0, Y(B.scope)]].concat(B.ideal.map(function (v, j) { return [X(j), Y(v)]; }))), c: "mute", sw: 1.2, dash: 1 });
      var pts = along([[g.x0, Y(B.scope)]].concat(B.left.map(function (v, j) { return [X(j), Y(v)]; })), k), e = pts[pts.length - 1];
      out.push({ i: "ar", t: "path", d: poly(pts.concat([[e[0], g.y0 + ah], [g.x0, g.y0 + ah]])) + "Z", fl: 1, c: "brand", o: 0.15 });
      out.push({ i: "ln", t: "path", d: poly(pts), c: "brand", sw: Math.max(1.6, g.u * 0.008 * g.tk), cap: 1 });
      out.push({ i: "hd", t: "dot", x: e[0], y: e[1], r: Math.max(2.4, g.u * 0.012), c: "brand" });
      ticks(g, out, { names: F.names }, F.months.map(function (_, j) { return X(j); }), g.y0 + g.bh - z * 0.3, z * 0.8);
      var j2 = Math.max(0, Math.min(n - 1, Math.ceil(k * n) - 1)), lx = g.x0 + aw + z;
      out.push({ i: "lw", t: "text", x: lx, y: g.y0 + g.bh * 0.3, v: "Still to do", z: z * 0.85, a: "l", c: "mute", tr: 1 });
      out.push({ i: "lv", t: "text", x: lx, y: g.y0 + g.bh * 0.3 + z * 1.5, v: like(F.tot.s, F.tot.v, B.left[j2]), z: z * 1.3, a: "l", c: "text", b: 1 });
      out.push({ i: "lo", t: "text", x: lx, y: g.y0 + g.bh * 0.3 + z * 3, v: B.ahead ? "on time" : "behind", z: z * 0.85, a: "l", c: B.ahead ? "ok" : "bad", tr: 1, o: k >= 1 ? 1 : 0 });
    },
    // a board where cards move: a column a status (to do, doing, done); month by month the cards move to where the work stands
    cards: function (q, F, t, g, out) {
      head(g, out, ""); var C = cardsOf(F); if (!C) { why(g, out, "A board needs a grouping by status (To do, Doing, Done)."); return; }
      var k = lit(t.k, t.flat), j = t.flat || k >= 1 ? C.n - 1 : Math.min(C.n - 1, Math.floor(k * C.n)), z = Math.max(7, g.z * 0.85), NC = C.cols.length, cw = g.bw / NC, top = g.y0 + z * 1.8, per = 3, cdw = (cw - z * 1.2) / per, cdh = Math.max(3, Math.min(cdw * 0.5, (g.bh - z * 2.2) / Math.ceil(CARDS / per) * 0.8));
      C.cols.forEach(function (c, i) { var x = g.x0 + i * cw, nk = C.cards[j][i]; g.m = c.n;
        out.push({ i: "col" + i, t: "rect", x: x + 2, y: g.y0, w: cw - 4, h: g.bh, r: 4, c: "track", o: 0.45 });
        out.push({ i: "n" + i, t: "text", x: x + z * 0.6, y: g.y0 + z * 0.8, v: cut(c.n, (cw - z * 3) / (z * 0.56)), z: z * 0.9, a: "l", c: "text", b: 1 });
        out.push({ i: "v" + i, t: "text", x: x + cw - z * 0.6, y: g.y0 + z * 0.8, v: bare(C.real[j][i]), z: z * 0.85, a: "r", c: "mute" });
        for (var d = 0; d < nk && d < CARDS; d++) out.push({ i: "d" + i + "_" + d, t: "rect", x: x + z * 0.6 + (d % per) * cdw, y: top + Math.floor(d / per) * cdh * 1.25, w: cdw * 0.86, h: cdh, r: q.rd === "sq" ? 0 : 1.5, c: c.c === 2 ? "ok" : hue(q, i), o: 0.9 }); });
      g.m = null; if (C.n > 1) out.push({ i: "mon", t: "text", x: g.x0 + g.bw, y: g.y0 + g.bh + z * 0.1, v: F.names[j] || "", z: z * 0.85, a: "r", c: "mute" });
    },
    // a relay of stages: a leg a stage, as long as its figure; the baton runs along and each leg lights as it is passed
    relay: function (q, F, t, g, out) {
      head(g, out, ""); var R = relayOf(F); if (!R) { why(g, out, "A relay needs stages in order."); return; }
      var k = lit(t.k, t.flat), z = Math.max(7, g.z * 0.85), y = g.y0 + g.bh * 0.5, th = Math.max(4, z * 0.9 * g.gf), bx = g.x0 + g.bw * k;
      R.list.forEach(function (x, i) { var a = g.x0 + g.bw * x.a, b = g.x0 + g.bw * x.b, on = k + 1e-6 >= x.b, run = k > x.a && !on; g.m = x.n;
        out.push({ i: "l" + i, t: "rect", x: a + 1, y: y - th / 2, w: Math.max(0.5, b - a - 2), h: th, r: q.rd === "sq" ? 0 : th / 2, c: on || run ? hue(q, i) : "track", o: on ? 1 : run ? 0.6 : 0.8 });
        out.push({ i: "n" + i, t: "text", x: (a + b) / 2, y: y + (i % 2 ? z * 1.6 : -z * 1.6), v: cut(x.n, Math.max(4, (b - a) / (z * 0.5))), z: z * 0.85, a: "m", c: on || run ? "text" : "mute" });
        out.push({ i: "v" + i, t: "text", x: (a + b) / 2, y: y + (i % 2 ? z * 2.8 : -z * 2.8), v: x.s, z: z * 0.8, a: "m", c: "text", b: 1, o: on ? 1 : 0.4 }); });
      g.m = null; out.push({ i: "baton", t: "rect", x: bx - z * 0.5, y: y - th, w: z, h: th * 2, r: 2, c: "text", o: k >= 1 || t.flat ? 0 : 1 });
      out.push({ i: "tot", t: "text", x: g.x0 + g.bw, y: g.y0 + g.bh - z * 0.3, v: allSay(F), z: z, a: "r", c: "text", b: 1, o: k >= 1 ? 1 : 0.3 });
    },
    // seats on the bench: a row of seats; they fill one by one, coloured by the members, as far as the whole's share of the capacity
    bench: function (q, F, t, g, out) {
      head(g, out, ""); var Bn = benchOf(q, F); if (!Bn) { why(g, out, "Seats need a figure and a capacity."); return; }
      var z = Math.max(7, g.z * 0.85), rows = 2, per = Bn.seats / rows, sw = g.bw / per, r = Math.max(2, Math.min(sw * 0.36, (g.bh - z * 3) / rows * 0.3)), seat = 0, n = 0;
      for (var rI = 0; rI < rows; rI++) { var y = g.y0 + z * 0.6 + (rI + 0.5) * (g.bh - z * 3) / rows; out.push({ i: "bn" + rI, t: "rect", x: g.x0, y: y + r * 1.1, w: g.bw, h: Math.max(1.5, r * 0.35), r: 1, c: "mute", o: 0.6 }); for (var s = 0; s < per; s++) out.push({ i: "e" + (rI * per + s), t: "dot", x: g.x0 + (s + 0.5) * sw, y: y, r: r, c: "track", o: 0.7 }); }
      Bn.by.forEach(function (cnt, i) { var m = Bn.list[i]; g.m = m ? m.n : null; for (var c = 0; c < cnt; c++, seat++) { var f = t.flat ? 1 : c01((t.k == null ? 1 : c01(t.k)) * Bn.full * 1.1 - seat), rI2 = Math.floor(seat / per), s2 = seat % per, y2 = g.y0 + z * 0.6 + (rI2 + 0.5) * (g.bh - z * 3) / rows; if (f <= 0.01) continue; n++;
        out.push({ i: "s" + seat, t: "dot", x: g.x0 + (s2 + 0.5) * sw, y: lerp(y2 - r * 3, y2, soft(f)), r: r, c: m ? hue(q, i) : Bn.list.length ? "mute" : "brand", o: r3(f) }); } });
      g.m = null; var fy = g.y0 + g.bh - z * 0.4;
      out.push({ i: "fv", t: "text", x: g.x0, y: fy, v: n + " / " + Bn.seats, z: z, a: "l", c: "brand", b: 1 });
      out.push({ i: "fw", t: "text", x: g.x0 + z * 4.2, y: fy, v: "seats taken", z: z * 0.85, a: "l", c: "mute", tr: 1 });
      out.push({ i: "fc", t: "text", x: g.x0 + g.bw, y: fy, v: F.all.s + " / " + like([F.all.s], [F.all.v], Bn.cap), z: z * 0.9, a: "r", c: "text" });
    },
    // where every hundred goes: a hundred at the left; a stream to each member as wide as its share, the largest first
    spend: function (q, F, t, g, out) {
      head(g, out, ""); var S = spendOf(F); if (!S) { why(g, out, "Where it goes needs a grouping's figures."); return; }
      var N = S.list.length, z = Math.max(7, g.z * 0.85), nw = g.bw * 0.34, x0 = g.x0 + g.bw * 0.2, x1 = g.x0 + g.bw - nw, rh = g.bh / N, hh = g.bh * 0.8, y0 = g.y0 + (g.bh - hh) / 2, c = 0;
      out.push({ i: "note", t: "rect", x: g.x0, y: y0, w: x0 - g.x0 - z * 0.4, h: hh, r: 4, c: "brand", o: 0.9 });
      out.push({ i: "hund", t: "text", x: (g.x0 + x0 - z * 0.4) / 2, y: g.y0 + g.bh / 2, v: "100", z: Math.min(z * 2, (x0 - g.x0) / 2.4), a: "m", c: "white", b: 1 });
      S.list.forEach(function (x, i) { var p = seqk(q, t.k, i, N, 0.5), a0 = y0 + hh * c / 100, a1 = y0 + hh * (c + S.of[i]) / 100, ty = g.y0 + i * rh + rh / 2, w2 = Math.max(1, rh * 0.5 * S.of[i] / Math.max.apply(null, S.of)); c += S.of[i]; g.m = x.n; if (p <= 0.01) { out.push({ i: "n" + i, t: "text", x: x1 + z * 2.6, y: ty, v: cut(x.n, (nw - z * 3) / (z * 0.56)), z: z, a: "l", c: "mute", o: 0.4 }); return; }
        var xe = lerp(x0, x1, p), top = [], bot = []; for (var s = 0; s <= 12; s++) { var f = s / 12, xx = lerp(x0, xe, f), e = soft(f); top.push([xx, lerp(a0, ty - w2 / 2, e)]); bot.push([xx, lerp(a1, ty + w2 / 2, e)]); }
        out.push({ i: "f" + i, t: "path", d: poly(top.concat(bot.reverse())) + "Z", fl: 1, c: hue(q, i), o: 0.75 });
        out.push({ i: "v" + i, t: "text", x: x1 + z * 0.5, y: ty, v: String(S.of[i]), z: z * 1.1, a: "l", c: "text", b: 1, o: p });
        out.push({ i: "n" + i, t: "text", x: x1 + z * 2.6, y: ty, v: cut(x.n, (nw - z * 3) / (z * 0.56)), z: z, a: "l", c: "text", o: p }); });
      g.m = null;
    },
    // a budget that drains: a tank as full as the budget, emptying month by month by what is spent; when it runs out, said
    drain: function (q, F, t, g, out) {
      head(g, out, ""); var D = drainOf(q, F); if (!D) { why(g, out, "A budget that drains needs months."); return; }
      var n = F.months.length, k = lit(t.k, t.flat), at = k * n, j = Math.max(0, Math.min(n - 1, Math.ceil(at) - 1)), z = Math.max(7, g.z * 0.85), tw = Math.min(g.bw * 0.34, g.bh * 0.9), th = g.bh - z * 1.4, tx = g.x0 + z * 0.4, ty = g.y0;
      var lv = at <= 0 ? D.budget : lerp(j ? D.left[j - 1] : D.budget, D.left[j], c01(at - j)), f = c01(lv / D.budget);
      out.push({ i: "tank", t: "rect", x: tx, y: ty, w: tw, h: th, r: 6, c: "text", ol: 1, sw: 1.4, o: 0.5 });
      if (f > 0) out.push({ i: "wat", t: "rect", x: tx + 2, y: ty + th - (th - 4) * f - 2, w: tw - 4, h: (th - 4) * f, r: 4, c: f < 0.2 ? "bad" : "brand", o: 0.8 });
      if (!t.flat && k < 1) out.push({ i: "drip", t: "dot", x: tx + tw / 2, y: ty + th + z * 0.2 + frac((t.ms || 0) / 700) * z, r: 2, c: "brand", o: 0.7 });
      out.push({ i: "mon", t: "text", x: tx + tw / 2, y: g.y0 + g.bh - z * 0.2, v: F.names[j] || "", z: z * 0.85, a: "m", c: "mute" });
      var lx = tx + tw + z * 1.2;
      out.push({ i: "lw", t: "text", x: lx, y: g.y0 + g.bh * 0.2, v: "Still in the budget", z: z * 0.85, a: "l", c: "mute", tr: 1 });
      out.push({ i: "lv", t: "text", x: lx, y: g.y0 + g.bh * 0.2 + z * 1.6, v: like(F.tot.s, F.tot.v, Math.max(0, lv)) + " / " + like(F.tot.s, F.tot.v, D.budget), z: z * 1.2, a: "l", c: "text", b: 1 });
      var on = k >= 1 || t.flat ? 1 : 0;
      out.push({ i: "rw", t: "text", x: lx, y: g.y0 + g.bh * 0.2 + z * 3.6, v: D.by === "spent" ? "Ran out in" : D.by === "runs" ? "Runs out in" : "Lasts at this pace", z: z * 0.85, a: "l", c: "mute", tr: 1, o: on });
      out.push({ i: "rv", t: "text", x: lx, y: g.y0 + g.bh * 0.2 + z * 5.1, v: D.at || "", z: z * 1.3, a: "l", c: D.by === "lasts" ? "ok" : "bad", b: 1, o: on });
    },
    // the break-even crossing: two running totals drawn together (or one against the Target); where the first reaches the other, marked
    even: function (q, F, t, g, out) {
      head(g, out, ""); var E2 = evenOf(q, F); if (!E2) { why(g, out, "Break-even needs months and two members, or a Target."); return; }
      var n = F.months.length, k = lit(t.k, t.flat), z = Math.max(7, g.z * 0.85), ah = g.bh - z * 1.8, mx = Math.max.apply(null, E2.A.concat(E2.B, [1e-9])), mn = Math.min.apply(null, E2.A.concat(E2.B, [0])), X = function (j) { return g.x0 + g.bw * j / (n - 1); }, Y = function (v) { return g.y0 + ah - ah * (v - mn) / (mx - mn); };
      var pa = along(E2.A.map(function (v, j) { return [X(j), Y(v)]; }), k), pb = along(E2.B.map(function (v, j) { return [X(j), Y(v)]; }), k);
      g.m = E2.bn || null; out.push({ i: "lb", t: "path", d: poly(pb), c: "mute", sw: Math.max(1.4, g.u * 0.006 * g.tk), cap: 1, dash: E2.by === "target" ? 1 : 0 });
      g.m = E2.an; out.push({ i: "la", t: "path", d: poly(pa), c: "brand", sw: Math.max(1.6, g.u * 0.008 * g.tk), cap: 1 }); g.m = null;
      out.push({ i: "n0", t: "text", x: g.x0, y: g.y0 + z * 0.3, v: cut(E2.an, 18), z: z * 0.85, a: "l", c: "brand", b: 1 });
      if (E2.bn) out.push({ i: "n1", t: "text", x: g.x0 + g.bw, y: g.y0 + z * 0.3, v: cut(E2.bn, 18), z: z * 0.85, a: "r", c: "mute", b: 1 });
      ticks(g, out, { names: F.names }, F.months.map(function (_, j) { return X(j); }), g.y0 + g.bh - z * 0.3, z * 0.8);
      var crossed = E2.at >= 0 && (t.flat || k * (n - 1) + 1e-6 >= E2.at);
      if (crossed) { var cx = X(E2.at), cy = Y(E2.A[E2.at]); out.push({ i: "x", t: "dot", x: cx, y: cy, r: Math.max(3, g.u * 0.016), c: "ok", s: "ground", sw: 1.5 }); var xa = cx < g.x0 + z * 4 ? "l" : cx > g.x0 + g.bw - z * 4 ? "r" : "m"; out.push({ i: "xw", t: "text", x: cx, y: cy - z * 1.9, v: "Break-even", z: z * 0.85, a: xa, c: "ok", b: 1, tr: 1 }); out.push({ i: "xm", t: "text", x: cx, y: cy - z * 0.9, v: E2.month, z: z * 0.85, a: xa, c: "text" }); }
      else if (k >= 1 || t.flat) out.push({ i: "xw", t: "text", x: g.x0 + g.bw / 2, y: g.y0 + z * 1.6, v: "Not yet", z: z, a: "m", c: "mute", tr: 1 });
    },
    // a snowball: the ball rolls down the slope month by month, growing to the running total; its growth a month said
    snow: function (q, F, t, g, out) {
      head(g, out, ""); var S = snowOf(F); if (!S) { why(g, out, F.months.length >= 2 ? NOTUP : "A snowball needs months."); return; }
      var n = F.months.length, k = lit(t.k, t.flat), at = k * (n - 1), j = Math.min(n - 1, Math.floor(at + 1e-9)), v = j + 1 < n ? lerp(S.run[j], S.run[j + 1], at - j) : S.run[j], z = Math.max(7, g.z * 0.85), Rm = Math.min(g.bh * 0.3, g.bw * 0.14), r = Math.max(2, Rm * Math.sqrt(Math.max(0, v) / S.high));
      var sx0 = g.x0, sy0 = g.y0 + z * 1.2, sx1 = g.x0 + g.bw * 0.78, sy1 = g.y0 + g.bh - z * 1.4, f = n > 1 ? at / (n - 1) : 1, bx = lerp(sx0 + Rm, sx1 - Rm, f), by = lerp(sy0, sy1, (bx - sx0) / (sx1 - sx0));
      out.push({ i: "hill", t: "path", d: poly([[sx0, sy0 + 2], [sx1, sy1 + 2], [sx0, sy1 + 2]]) + "Z", fl: 1, c: "track", o: 0.6 });
      out.push({ i: "ball", t: "dot", x: bx, y: by - r, r: r, c: "brand", o: 0.9, s: "ground", sw: 1.5 });
      out.push({ i: "tv", t: "text", x: bx, y: by - r * 2 - z * 0.6, v: like(F.tot.s, F.tot.v, v), z: z, a: "m", c: "text", b: 1 });
      out.push({ i: "mon", t: "text", x: sx0, y: g.y0 + g.bh - z * 0.3, v: F.names[Math.round(at)] || "", z: z * 0.85, a: "l", c: "mute" });
      var lx = g.x0 + g.bw;
      out.push({ i: "gv", t: "text", x: lx, y: g.y0 + g.bh * 0.35, v: (S.grow >= 0 ? "+" : "−") + Math.round(Math.abs(S.grow) * 1000) / 10 + "%", z: z * 1.4, a: "r", c: "brand", b: 1, o: k >= 1 || t.flat ? 1 : 0.4 });
      out.push({ i: "gw", t: "text", x: lx, y: g.y0 + g.bh * 0.35 + z * 1.5, v: "a month", z: z * 0.85, a: "r", c: "mute", tr: 1 });
    },
    // pace to target: the year so far filling a track to the target; where this pace ends the year marked; said in one sentence
    pace: function (q, F, t, g, out) {
      head(g, out, ""); var Pc = paceOf(q, F); if (!Pc) { why(g, out, F.months.length ? NOTUP : "Pace needs months."); return; }
      var k = upTo(t.k, t.flat), z = Math.max(7, g.z * 0.9), mx = Math.max(Pc.tg, Pc.end) * 1.05, ty = g.y0 + g.bh * 0.36, th = Math.max(6, Math.min(g.bh * 0.16, z * 1.6)), X = function (v) { return g.x0 + g.bw * v / mx; };
      out.push({ i: "trk", t: "rect", x: g.x0, y: ty, w: g.bw, h: th, r: q.rd === "sq" ? 0 : th / 2, c: "track" });
      out.push({ i: "so", t: "rect", x: g.x0, y: ty, w: Math.max(0.5, X(Pc.so * k) - g.x0), h: th, r: q.rd === "sq" ? 0 : th / 2, c: "brand" });
      out.push({ i: "pe", t: "rect", x: X(Pc.so), y: ty + th * 0.3, w: Math.max(0.5, (X(Pc.end) - X(Pc.so)) * k), h: th * 0.4, r: th * 0.2, c: Pc.on ? "ok" : "warn", o: 0.6 });
      out.push({ i: "tg", t: "rect", x: X(Pc.tg) - 1, y: ty - th * 0.5, w: 2, h: th * 2, c: "text" });
      out.push({ i: "tw", t: "text", x: X(Pc.tg), y: ty - th * 0.5 - z * 0.6, v: like(F.tot.s, F.tot.v, Pc.tg), z: z * 0.85, a: Pc.tg > mx * 0.8 ? "r" : "m", c: "text", b: 1 });
      out.push({ i: "sv", t: "text", x: g.x0, y: ty + th + z * 1.1, v: like(F.tot.s, F.tot.v, Pc.so * k), z: z, a: "l", c: "brand", b: 1 });
      var on = k >= 1 ? 1 : 0, sy = g.y0 + g.bh - z * 1.2;
      out.push({ i: "pw", t: "text", x: g.x0, y: sy, v: Pc.on ? "On pace for" : Pc.need ? "Needed each month" : "Short by", z: z * 0.9, a: "l", c: "mute", tr: 1, o: on });
      out.push({ i: "pv", t: "text", x: g.x0 + g.bw, y: sy, v: like(F.tot.s, F.tot.v, Pc.on ? Pc.end : Pc.need || Pc.short), z: z * 1.2, a: "r", c: Pc.on ? "ok" : "bad", b: 1, o: on });
    },
    // a leaky bucket: what pours in from the first member, what leaks out to the second; the water kept, month by month
    bucket: function (q, F, t, g, out) {
      head(g, out, ""); var Bk = bucketOf(F); if (!Bk) { why(g, out, "A leaky bucket needs months and two members: in and out."); return; }
      var n = F.months.length, k = lit(t.k, t.flat), at = k * (n - 1), j = Math.min(n - 1, Math.floor(at + 1e-9)), kept = j + 1 < n ? lerp(Bk.kept[j], Bk.kept[j + 1], at - j) : Bk.kept[j], z = Math.max(7, g.z * 0.85);
      var bw = Math.min(g.bw * 0.4, g.bh * 0.9), bx = g.x0 + (g.bw - bw) / 2, top = g.y0 + z * 2, bot = g.y0 + g.bh - z * 1.4, inset = bw * 0.14, f = c01(Math.max(0, kept) / Bk.max), wy = bot - (bot - top) * f * 0.92;
      out.push({ i: "wat", t: "path", d: poly([[bx + inset * (bot - wy) / (bot - top), wy], [bx + bw - inset * (bot - wy) / (bot - top), wy], [bx + bw - inset, bot], [bx + inset, bot]]) + "Z", fl: 1, c: "brand", o: 0.55 });
      out.push({ i: "pail", t: "path", d: poly([[bx, top], [bx + inset, bot], [bx + bw - inset, bot], [bx + bw, top]]), c: "text", sw: 1.6 });
      var iv = Bk.inn.v[j] || 0, ov = Bk.out.v[j] || 0, mxio = Math.max(Math.abs(iv), Math.abs(ov), 1e-9), ws = Math.max(1.5, bw * 0.12);
      g.m = Bk.inn.n; out.push({ i: "pin", t: "path", d: poly([[bx + bw * 0.3, g.y0 + z * 0.4], [bx + bw * 0.3, wy]]), c: "brand", sw: Math.max(1, ws * Math.abs(iv) / mxio), cap: 1, o: 0.8 });
      out.push({ i: "n0", t: "text", x: bx + bw * 0.3 - z * 0.6, y: g.y0 + z * 0.8, v: cut(Bk.inn.n, 14), z: z * 0.85, a: "r", c: "text" });
      out.push({ i: "v0", t: "text", x: bx + bw * 0.3 + ws + z * 0.4, y: g.y0 + z * 0.8, v: signed(Bk.inn.s[j] || "", iv), z: z * 0.85, a: "l", c: "ok", b: 1 });
      g.m = Bk.out.n; out.push({ i: "pout", t: "path", d: poly([[bx + bw - inset * 1.4, bot - z * 0.4], [bx + bw + z * 1.6, bot + z * 0.2]]), c: "bad", sw: Math.max(1, ws * Math.abs(ov) / mxio), cap: 1, o: 0.8 });
      out.push({ i: "n1", t: "text", x: bx + bw + z * 2, y: bot - z * 0.6, v: cut(Bk.out.n, 14), z: z * 0.85, a: "l", c: "text" });
      out.push({ i: "v1", t: "text", x: bx + bw + z * 2, y: bot + z * 0.6, v: signed(Bk.out.s[j] || "", -ov), z: z * 0.85, a: "l", c: "bad", b: 1 });
      g.m = null; out.push({ i: "kw", t: "text", x: g.x0, y: g.y0 + g.bh * 0.45, v: "Kept", z: z * 0.85, a: "l", c: "mute", tr: 1 });
      out.push({ i: "kv", t: "text", x: g.x0, y: g.y0 + g.bh * 0.45 + z * 1.5, v: like(Bk.inn.s, Bk.inn.v, kept), z: z * 1.3, a: "l", c: "text", b: 1 });
      out.push({ i: "mon", t: "text", x: g.x0, y: g.y0 + g.bh - z * 0.3, v: F.names[Math.round(at)] || "", z: z * 0.85, a: "l", c: "mute" });
    },
    // a basket that fills: a ball a member, as large as its figure, dropped in one by one, the largest first; the whole counts up
    basket: function (q, F, t, g, out) {
      head(g, out, ""); var Bs = basketOf(F); if (!Bs) { why(g, out, "A basket needs a grouping's figures."); return; }
      var N = Bs.list.length, z = Math.max(7, g.z * 0.85), bw = Math.min(g.bw * 0.6, g.bh * 1.4), bx = g.x0 + (g.bw - bw) / 2, bot = g.y0 + g.bh - z * 1.6, top = g.y0 + g.bh * 0.42, mx = Bs.list[0].v, Rm = Math.min(bw / 6, (bot - top) * 0.45), sum = 0;
      var slots = [], cx = bx + bw * 0.12, row = 0, ry = bot; Bs.list.forEach(function (x) { var r = Math.max(2.5, Rm * Math.sqrt(x.v / mx)); if (cx + 2 * r > bx + bw * 0.9) { row++; cx = bx + bw * 0.16 + row * Rm * 0.3; ry -= Rm * 1.4; } slots.push([cx + r, ry - r, r]); cx += 2 * r + 1; });
      Bs.list.forEach(function (x, i) { var p = seqk(q, t.k, i, N, 0.45), s = slots[i]; g.m = x.n; if (p <= 0.01) return; sum += x.v * (p >= 0.99 ? 1 : 0);
        out.push({ i: "b" + i, t: "dot", x: s[0], y: lerp(g.y0 + s[2], s[1], soft(p)), r: s[2], c: hue(q, i), o: 0.9, s: "ground", sw: 1 });
        if (s[2] > z * 1.2 && p >= 0.99) out.push({ i: "n" + i, t: "text", x: s[0], y: s[1], v: cut(x.n, s[2] * 2 / (z * 0.5)), z: z * 0.75, a: "m", c: "white" }); });
      g.m = null; out.push({ i: "bsk", t: "path", d: poly([[bx, top], [bx + bw * 0.08, bot], [bx + bw * 0.92, bot], [bx + bw, top]]), c: "text", sw: 2, cap: 1 });
      out.push({ i: "rim", t: "path", d: poly([[bx - z * 0.3, top], [bx + bw + z * 0.3, top]]), c: "text", sw: 3, cap: 1 });
      out.push({ i: "fv", t: "text", x: g.x0 + g.bw / 2, y: g.y0 + g.bh - z * 0.3, v: allSay(F, seqk(q, t.k, N - 1, N, 0.45) >= 0.99 || !(Bs.sum > 0) ? 1 : sum / Bs.sum), z: z * 1.1, a: "m", c: "text", b: 1 });
    },
    // a wall of reviews: a card a review, pinned up one by one; its words and its stars (a figure of 1 to 5) or its figure
    reviews: function (q, F, t, g, out) {
      head(g, out, ""); var Rv = reviewsOf(F); if (!Rv) { why(g, out, "A wall of reviews needs a column of text: a review a row."); return; }
      var N = Rv.list.length, z = Math.max(7, g.z * 0.8), cols = N > 4 ? 3 : 2, rws = Math.ceil(N / cols), cw = g.bw / cols, ch = (g.bh - z * 1.4) / rws;
      Rv.list.forEach(function (x, i) { var p = seqk(q, t.k, i, N, 0.5), cx = g.x0 + (i % cols) * cw, cy = g.y0 + Math.floor(i / cols) * ch, rot = ((i * 7) % 5) - 2; g.m = x.n;
        out.push({ i: "e" + i, t: "rect", x: cx + 3, y: cy + 3, w: cw - 6, h: ch - 6, r: q.rd === "sq" ? 0 : 4, c: "track", o: 0.25 }); if (p <= 0.01) return;
        out.push({ i: "c" + i, t: "rect", x: cx + 3, y: cy + 3 + (1 - soft(p)) * z, w: cw - 6, h: ch - 6, r: q.rd === "sq" ? 0 : 4, c: "ground", s: "track", sw: 1, o: p, rot: q.rd === "sq" ? 0 : rot });
        var ws = String(x.n).split(/\s+/), lim = Math.max(6, (cw - z * 1.4) / (z * 0.5)), l1 = "", l2 = ""; ws.forEach(function (w) { if (!l2 && (l1 + " " + w).trim().length <= lim) l1 = (l1 + " " + w).trim(); else l2 = (l2 + " " + w).trim(); });
        out.push({ i: "n" + i, t: "text", x: cx + z * 0.7, y: cy + z * 1.3, v: "“" + l1 + (l2 ? "" : "”"), z: z, a: "l", c: "text", o: p });
        if (l2) out.push({ i: "m" + i, t: "text", x: cx + z * 0.7, y: cy + z * 2.5, v: cut(l2, lim) + "”", z: z, a: "l", c: "text", o: p });
        if (Rv.stars) starRow(g, out, "r" + i, cx + z * 0.7, cy + ch - z * 1.2, z * 1.1, x.v, p); else out.push({ i: "v" + i, t: "text", x: cx + z * 0.7, y: cy + ch - z * 1.2, v: x.s, z: z, a: "l", c: "brand", b: 1, o: p }); });
      g.m = null; if (Rv.stars) out.push({ i: "avg", t: "text", x: g.x0 + g.bw, y: g.y0 + g.bh - z * 0.3, v: Rv.avg + " / 5", z: z, a: "r", c: "brand", b: 1 });
    }
  };
  Object.keys(WLD16).forEach(function (k) { DRAW[k] = WLD16[k]; }); Object.keys(WLD17).forEach(function (k) { DRAW[k] = WLD17[k]; });
  var READ16 = {
    lever: function (q, F, t, out) { var L = leverOf(q, F, t.k); if (!L) { out.too = 1; return; } out.pct = L.pct; out.f = r3(L.f); out.real = r3(L.real); out.now = r3(L.now); out.month = ""; },
    zoom: function (q, F, t, out) { var Z = zoomOf(q, F); if (!Z) { out.too = 1; return; } out.part = Z.part.n; out.share = r3(Z.share); out.months = Z.months.length; out.month = ""; },
    morph: function (q, F, t, out) { var M2 = morphOf(F); if (!M2) { out.too = 1; return; } var k = t.k == null ? 1 : c01(t.k); out.form = k < 0.3 ? "bars" : k < 0.75 ? "columns" : "ring"; out.names = M2.list.map(function (x) { return x.n; }); out.month = ""; },
    story: function (q, F, t, out) { var S = storyOf(q, F); if (!S) { out.too = 1; return; } var k = t.k == null ? 1 : c01(t.k), st = null; S.steps.forEach(function (x) { if (k + 1e-6 >= x.at) st = x; }); out.steps = S.steps.map(function (x) { return [x.at, x.to, x.t]; }); out.step = st ? S.steps.indexOf(st) + 1 : 0; out.lit = st ? st.to : ""; out.own = S.own; out.month = ""; },
    ticks: function (q, F, t, out) { var C = ticksOf(q, F); if (!C) { out.too = 1; return; } out.goal = C.goal; out.by = C.by; out.met = C.met; out.of = C.list.length; out.ticked = C.list.filter(function (x, i) { return x.met && seqk(q, t.k, i, C.list.length, 0.4) >= 0.99; }).map(function (x) { return x.n; }); out.month = ""; }
  };
  var READ17 = {
    queue: function (q, F, t, out) { var Q = queueOf(F); if (!Q) { out.too = 1; return; } out.cards = Q.list.map(function (x, i) { return [x.n, Q.n[i]]; }); out.unit = Q.unit; out.month = Q.month; },
    burn: function (q, F, t, out) { var B = burnOf(q, F); if (!B) { out.too = 1; return; } out.scope = B.scope; out.left = B.left; out.end = B.end; out.ahead = B.ahead; out.month = ""; },
    cards: function (q, F, t, out) { var C = cardsOf(F); if (!C) { out.too = 1; return; } var k = t.k == null ? 1 : c01(t.k), j = k >= 1 ? C.n - 1 : Math.min(C.n - 1, Math.floor(k * C.n)); out.cols = C.cols.map(function (c) { return c.n; }); out.cards = C.cards[j]; out.per = C.per; out.month = F.names[j] || ""; },
    relay: function (q, F, t, out) { var R = relayOf(F); if (!R) { out.too = 1; return; } var k = t.k == null ? 1 : c01(t.k); out.legs = R.list.map(function (x) { return [x.n, r3(x.v)]; }); out.passed = R.list.filter(function (x) { return k + 1e-6 >= x.b; }).length; out.longest = R.longest.n; out.month = ""; },
    bench: function (q, F, t, out) { var B = benchOf(q, F); if (!B) { out.too = 1; return; } out.seats = B.seats; out.full = B.full; out.cap = B.cap; out.month = ""; },
    spend: function (q, F, t, out) { var S = spendOf(F); if (!S) { out.too = 1; return; } out.of100 = S.list.map(function (x, i) { return [x.n, S.of[i]]; }); out.month = ""; },
    drain: function (q, F, t, out) { var D = drainOf(q, F); if (!D) { out.too = 1; return; } out.budget = D.budget; out.left = D.left[D.left.length - 1]; out.by = D.by; out.at = D.at; out.pace = D.pace; out.month = F.names[F.months.length - 1] || ""; },
    even: function (q, F, t, out) { var E2 = evenOf(q, F); if (!E2) { out.too = 1; return; } out.at = E2.month; out.by = E2.by; out.a = E2.an; out.b = E2.bn; out.month = ""; },
    snow: function (q, F, t, out) { var S = snowOf(F); if (!S) { out.too = 1; return; } out.total = S.last; out.grow = S.grow; out.month = F.names[F.months.length - 1] || ""; },
    pace: function (q, F, t, out) { var Pc = paceOf(q, F); if (!Pc) { out.too = 1; return; } out.so = Pc.so; out.end = Pc.end; out.tg = Pc.tg; out.on = Pc.on; out.need = Pc.need; out.short = Pc.short; out.done = Pc.done; out.month = F.names[F.months.length - 1] || ""; },
    bucket: function (q, F, t, out) { var Bk = bucketOf(F); if (!Bk) { out.too = 1; return; } out.inn = Bk.inn.n; out.out = Bk.out.n; out.kept = Bk.kept; out.month = ""; },
    basket: function (q, F, t, out) { var Bs = basketOf(F); if (!Bs) { out.too = 1; return; } out.order = Bs.list.map(function (x) { return x.n; }); out.sum = r3(F.all.v); out.month = ""; },
    reviews: function (q, F, t, out) { var Rv = reviewsOf(F); if (!Rv) { out.too = 1; return; } out.reviews = Rv.list.map(function (x) { return [x.n, r3(x.v)]; }); out.stars = Rv.stars; out.avg = Rv.avg; out.month = ""; }
  };
  Object.keys(READ16).forEach(function (k) { READ[k] = READ16[k]; }); Object.keys(READ17).forEach(function (k) { READ[k] = READ17[k]; });
  // each kind's small drawing (24 by 24, lines only): the Kind menu of a block's card and a block tile's head draw it (plan step L7: the
  // head of a block's tile, observation 230)
  var ART = { race: ["M3.25 8h8", "M3.25 13.5h13", "M3.25 19h6", "M17.75 5l.9 2.1 2.1.9-2.1.9-.9 2.1-.9-2.1-2.1-.9 2.1-.9z"], flow: ["M4 7c7 0 9 4 16 4", "M4 17c7 0 9-4 16-4", "M4 12h16"], count: ["M5 16a7 7 0 1 1 14 0", "M12 16l3.5-4.5"], wipe: ["M12 4v16", "M5 8v10h4V8z", "M15 11v7h4v-7z"],
    line: ["M3 12h18", "M6 10a2 2 0 1 0 0 4a2 2 0 1 0 0-4z", "M12 10a2 2 0 1 0 0 4a2 2 0 1 0 0-4z", "M18 10a2 2 0 1 0 0 4a2 2 0 1 0 0-4z"], map: ["M12 21s6-5.2 6-10a6 6 0 0 0-12 0c0 4.8 6 10 6 10z", "M12 9a2 2 0 1 0 0 4a2 2 0 1 0 0-4z"],
    wheel: ["M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18z", "M12 3v4", "M21 12h-4", "M12 21v-4", "M3 12h4"], funnel: ["M3 5h18l-7 8v6l-4 2v-8z"], tree: ["M3 5h6v4H3z", "M15 3h6v4h-6z", "M15 15h6v4h-6z", "M9 7h3v10h3", "M12 5h3"],
    icons: ["M8 8a2 2 0 1 0 0-4a2 2 0 1 0 0 4z", "M16 8a2 2 0 1 0 0-4a2 2 0 1 0 0 4z", "M4 15a4 4 0 0 1 8 0", "M12 15a4 4 0 0 1 8 0", "M4 20h16"], rings: ["M12 3a9 9 0 1 0 9 9", "M12 7a5 5 0 1 0 5 5"], thermo: ["M10 4a2 2 0 0 1 4 0v10a4 4 0 1 1-4 0z", "M12 9v8"],
    bridge: ["M3 20h18", "M4 20v-8h3v8", "M8 12V8h3v4", "M12 8v3h3V8", "M16 20V7h3v13"], duel: ["M3 16a5 5 0 0 1 8 0", "M13 16a5 5 0 0 1 8 0", "M7 16l1.5-3", "M17 16l2-2.5"], slope: ["M5 6v12", "M19 6v12", "M5 15l14-7", "M5 9l14 6"],
    bell: ["M4 7h16", "M4 12h16", "M4 17h16", "M7 7h7", "M10 12h8", "M5 17h5"], tug: ["M3 12h18", "M5 12a2 2 0 1 0 0 .01", "M19 12a2 2 0 1 0 0 .01", "M10.5 10h3v4h-3z", "M12 6v2", "M12 16v2"], cross: ["M4 7c5 0 6 10 16 10", "M4 17c5 0 6-10 16-10", "M4 12h16"],
    scale: ["M12 4v15", "M8 19h8", "M4 9l16-2", "M4 9v4h4V9", "M16 7v4h4V7"], pyr: ["M12 4v16", "M12 6H7", "M12 10H5", "M12 14H6", "M12 18H8", "M12 6h4", "M12 10h6", "M12 14h7", "M12 18h5"],
    bubble: ["M4 20h16", "M4 4v16", "M9 14a2 2 0 1 0 0 .01", "M15 9a3.5 3.5 0 1 0 0 .01", "M17 16a1.5 1.5 0 1 0 0 .01"], orbit: ["M12 4a8 8 0 1 0 8 8", "M12 8a4 4 0 1 0 4 4", "M12 12h.01"], podium: ["M3 20h18", "M9 20V9h6v11", "M3 20v-6h6", "M15 20v-8h6v8"],
    board: ["M3 7h5v10H3z", "M10 7h5v10h-5z", "M17 7h4v10h-4z", "M3 12h18"], runners: ["M3 6h14", "M3 12h10", "M3 18h16", "M20 4v16", "M17 6h.01", "M13 12h.01"], ticker: ["M2 8h20v8H2z", "M5 12h4", "M12 13l1.5-2 1.5 2", "M18 11l1.5 2 1.5-2"],
    lrace: ["M3 19l5-6 4 3 8-10", "M3 19l6-3 5 1 6-6"], reorder: ["M4 5h16v4H4z", "M4 11h16v4H4z", "M4 17h10", "M19 13l2 2-2 2"],
    waffle: ["M4 4h4v4H4z", "M10 4h4v4h-4z", "M16 4h4v4h-4z", "M4 10h4v4H4z", "M10 10h4v4h-4z", "M16 10h4v4h-4z", "M4 16h4v4H4z", "M10 16h4v4h-4z"], split: ["M2 9h7v6H2z", "M10.5 9h6v6h-6z", "M18 9h4v6h-4z"], cloud: ["M4 10h10", "M7 15h12", "M11 5h8", "M3 19h6"],
    tiles: ["M3 4h10v16H3z", "M13 4h8v9h-8z", "M13 13h8v7h-8z"], burst: ["M12 8a4 4 0 1 0 0 8a4 4 0 1 0 0-8z", "M12 3a9 9 0 0 1 9 9", "M3 12a9 9 0 0 1 4-7.5", "M12 21a9 9 0 0 1-7.5-4"], coins: ["M3 20h18", "M4 16h6v3H4z", "M4 12h6v3H4z", "M4 8h6v3H4z", "M14 16h6v3h-6z", "M14 12h6v3h-6z"],
    mosaic: ["M3 4h8v9H3z", "M3 13h8v7H3z", "M12 4h5v5h-5z", "M12 9h5v11h-5z", "M18 4h3v12h-3z", "M18 16h3v4h-3z"], seats: ["M4 18a8 8 0 0 1 16 0", "M8 18a4 4 0 0 1 8 0", "M12 18h.01"], stack: ["M3 17h18v3H3z", "M6 13h12v3H6z", "M8.5 9h7v3h-7z", "M10.5 5h3v3h-3z"],
    stream: ["M3 12c4-6 7 2 10-2s5-3 8-2", "M3 12c4 5 7-1 10 3s5 2 8 1", "M3 12h1"], road: ["M3 19c5-1 3-6 9-7s4-6 9-7", "M6 17.5h.01", "M12 12h.01", "M18 6h.01"], beat: ["M2 13h5l2-4 3 9 3-12 2 7h5"],
    spiral: ["M12 12a1.5 1.5 0 1 1 2 1.5", "M14 13.5a4 4 0 1 1-4-5", "M10 8.5a7 7 0 1 1-6 5"], cdown: ["M12 4a8 8 0 1 0 8 8", "M12 8v4l3 2", "M17 3l3 3"], stairs: ["M3 20h5v-4h4v-4h4V8h5", "M19 3v5", "M19 3l-3 1.5 3 1.5"],
    sand: ["M6 3h12", "M6 21h12", "M7 3c0 5 10 5 10 9s-10 4-10 9", "M17 3c0 5-10 5-10 9s10 4 10 9"], cone: ["M3 17l4-3 4 1 3-4", "M14 11l7-6", "M14 11l7 2", "M14 11l7-2"],
    web: ["M12 3l8 6-3 10H7L4 9z", "M12 8l4 3-1.5 5h-5L8 11z", "M12 3v9"], spotlit: ["M4 4v16h16", "M8 15h.01", "M11 12h.01", "M14 15h.01", "M17 7a2.5 2.5 0 1 0 0 .01"], lights: ["M4 4h4v4H4z", "M10 4h4v4h-4z", "M16 4h4v4h-4z", "M4 10h4v4H4z", "M10 10h4v4h-4z", "M4 16h4v4H4z"],
    corners: ["M12 3v18", "M3 12h18", "M7 7h.01", "M17 7h.01", "M8 16h.01", "M16 17h.01"], moons: ["M12 9a3 3 0 1 0 0 6a3 3 0 1 0 0-6z", "M12 4a8 8 0 1 0 8 8", "M19 6h.01", "M5 15h.01"],
    sent: ["M4 7h16", "M4 12h12", "M4 17h7", "M13 15v4"], hit: ["M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18z", "M12 8a4 4 0 1 0 0 8a4 4 0 1 0 0-8z", "M12 12l7-7", "M17 3v2h2"], record: ["M4 20h16", "M5 20v-6h3v6", "M10 20v-9h3v9", "M15 20V5h3v15", "M3 9h18"],
    few: ["M3 20h18", "M4 20V6h3v14", "M8 20v-9h3v9", "M12 20v-5h2v5", "M15 20v-3h2v3", "M5 5c4 -1 8 0 15 0"], smalls: ["M3 3h8v8H3z", "M13 3h8v8h-8z", "M3 13h8v8H3z", "M13 13h8v8h-8z", "M4 9l3-3 3 2", "M14 6l3 3 3-4"],
    lamps: ["M7 5a2 2 0 1 0 0 4a2 2 0 1 0 0-4z", "M7 10a2 2 0 1 0 0 4a2 2 0 1 0 0-4z", "M7 15a2 2 0 1 0 0 4a2 2 0 1 0 0-4z", "M12 7h8", "M12 12h8", "M12 17h8"], stars: ["M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6-5.3-3-5.3 3 1.2-6-4.5-4.1 6-.7z"],
    rate: ["M12 4a8 8 0 1 0 0 16a8 8 0 1 0 0-16z", "M12 12V7", "M12 12l3 2", "M19 4l2-2"], onein: ["M5 8a2 2 0 1 0 0-4a2 2 0 1 0 0 4z", "M12 8a2 2 0 1 0 0-4a2 2 0 1 0 0 4z", "M19 8a2 2 0 1 0 0-4a2 2 0 1 0 0 4z", "M2 15a3 3 0 0 1 6 0", "M9 15a3 3 0 0 1 6 0", "M16 15a3 3 0 0 1 6 0", "M10 20h4"],
    watch: ["M12 6a7 7 0 1 0 0 14a7 7 0 1 0 0-14z", "M12 13l3-3", "M10 3h4", "M12 3v3"], stock: ["M3 4h18v16H3z", "M3 9h18", "M8 4v16", "M13 4v16", "M8 14h5"],
    gap: ["M3 7c5 0 9 2 18 5", "M3 19c5 0 9-3 18-5", "M17 10v5"], h2h: ["M12 4v16", "M11 7H5", "M11 12H3", "M11 17H7", "M13 7h4", "M13 12h7", "M13 17h3"], band: ["M5 7h10", "M8 12h12", "M3 17h9", "M12 7h.01", "M17 12h.01", "M9 17h.01"],
    ice: ["M2 10h20", "M9 10l3-6 3 6", "M6 10l2 9h8l2-9"], balloon: ["M8 4a3 3 0 1 0 0 6a3 3 0 1 0 0-6z", "M16 8a3 3 0 1 0 0 6a3 3 0 1 0 0-6z", "M8 10v10", "M16 14v6", "M3 20h18"], photo: ["M19 3v18", "M4 7h13", "M4 12h14", "M4 17h10", "M16 5h6v9h-6z"],
    medal: ["M12 13a4 4 0 1 0 0 8a4 4 0 1 0 0-8z", "M9 13L6 3", "M15 13l3-10", "M10 3h4"], slice: ["M11 4a8 8 0 1 0 8 8h-8z", "M14 2a8 8 0 0 1 8 8h-8z"], puzzle: ["M4 4h7v3a2 2 0 1 0 0 4v2H4z", "M13 4h7v9h-3a2 2 0 1 0-4 0z", "M4 15h16v5H4z"],
    brick: ["M3 6h18v12H3z", "M3 10h18", "M3 14h18", "M9 6v4", "M15 6v4", "M6 10v4", "M12 10v4", "M18 10v4", "M9 14v4", "M15 14v4"], crowd: ["M6 8a2 2 0 1 0 0-4a2 2 0 1 0 0 4z", "M12 8a2 2 0 1 0 0-4a2 2 0 1 0 0 4z", "M18 8a2 2 0 1 0 0-4a2 2 0 1 0 0 4z", "M3 14a3 3 0 0 1 6 0", "M9 14a3 3 0 0 1 6 0", "M15 14a3 3 0 0 1 6 0", "M3 19h18"],
    nest: ["M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18z", "M12 9a6 6 0 1 0 0 12a6 6 0 1 0 0-12z", "M12 15a3 3 0 1 0 0 6a3 3 0 1 0 0-6z"], tring: ["M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18z", "M12 6.5a5.5 5.5 0 1 0 0 11a5.5 5.5 0 1 0 0-11z", "M12 10a2 2 0 1 0 0 4a2 2 0 1 0 0-4z"],
    cal: ["M3 5h18v15H3z", "M3 9h18", "M8 3v4", "M16 3v4", "M7 13h2", "M11 13h2", "M15 13h2", "M7 16h2"], clock: ["M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18z", "M12 12V6", "M12 12l4 2", "M12 3v2", "M21 12h-2"],
    beads: ["M5 4v16h5V4", "M14 4v16h5V4", "M7.5 17a1 1 0 1 0 0 .1", "M7.5 14a1 1 0 1 0 0 .1", "M16.5 17a1 1 0 1 0 0 .1", "M16.5 9a1 1 0 1 0 0 .1"], ridge: ["M3 9l4-4 3 3 4-3 3 3 4-2", "M3 14l4-3 3 2 4-4 3 3 4-1", "M3 19l4-3 3 1 4-3 3 2 4-1"],
    arcs: ["M4 18c3-10 13-10 16 0", "M8 18c2-5 6-5 8 0", "M4 18h.01", "M20 18h.01", "M3 21h18"], ties: ["M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18z", "M6 6c4 4 8 4 12 0", "M5 15c5-2 9 1 10 6"],
    settle: ["M6 6a2 2 0 1 0 0 .1", "M18 7a2 2 0 1 0 0 .1", "M12 13a2 2 0 1 0 0 .1", "M7 19a2 2 0 1 0 0 .1", "M18 18a2 2 0 1 0 0 .1", "M8 7l3 5", "M16 8l-3 4", "M11 15l-3 3", "M14 14l3 3"],
    overlap: ["M9 6a6 6 0 1 0 0 12a6 6 0 1 0 0-12z", "M15 6a6 6 0 1 0 0 12a6 6 0 1 0 0-12z"], unroll: ["M3 5h8", "M7 10h9", "M10 15h8", "M14 20h7", "M3 3v18"],
    globe: ["M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18z", "M3 12h18", "M12 3c-3 3-3 15 0 18", "M12 3c3 3 3 15 0 18"], mfill: ["M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2z", "M9 4v14", "M15 6v14", "M4 10l4-1"],
    swell: ["M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2z", "M8 11a2 2 0 1 0 0 .1", "M15 13a3.5 3.5 0 1 0 0 .1"], film: ["M2 6h20v12H2z", "M2 9h20", "M2 15h20", "M8 9v6", "M15 9v6", "M4 7.5h1", "M8 7.5h1", "M12 7.5h1", "M16 7.5h1", "M20 7.5h1"],
    since: ["M5 4h14v16H5z", "M5 8h14", "M9 13l2 2 4-4", "M9 2v4", "M15 2v4"], cohort: ["M3 4h18v16H3z", "M3 9h18", "M3 14h12", "M9 4v16", "M15 4v10", "M3 19h6"],
    lever: ["M4 8h9", "M4 13h12", "M4 18h7", "M19 4v16", "M19 9a2 2 0 1 0 0 .1"], zoom: ["M3 5h18v4H3z", "M3 9l3 5", "M11 9l10 5", "M6 14h15v6H6z"], morph: ["M4 6h8", "M4 10h12", "M4 14h6", "M17 13a4 4 0 1 0 4 4h-4z", "M13 19h2"],
    story: ["M5 20V12", "M10 20V8", "M15 20V14", "M20 20V5", "M3 3h11v4H3z"], ticks: ["M4 5h4v4H4z", "M5 7l1 1 2-2", "M11 7h9", "M4 15h4v4H4z", "M11 17h9"],
    queue: ["M3 8h3v8H3z", "M8 8h3v8H8z", "M13 8h3v8h-3z", "M19 5v14"], burn: ["M3 4v16h18", "M5 6l4 3 3 5 4 2 4 3", "M5 6l15 12"],
    cards: ["M3 4h5v16H3z", "M10 4h5v16h-5z", "M17 4h4v16h-4z", "M4 7h3", "M11 7h3", "M11 10h3", "M18 7h2"], relay: ["M2 12h6", "M10 12h5", "M17 12h5", "M8 10h2v4H8z"],
    bench: ["M3 14h18", "M5 14v4", "M19 14v4", "M7 11a1.5 1.5 0 1 0 0 .1", "M12 11a1.5 1.5 0 1 0 0 .1", "M17 11a1.5 1.5 0 1 0 0 .1"], spend: ["M3 6h5v12H3z", "M8 8c6 0 6-3 13-3", "M8 12h13", "M8 16c6 0 6 3 13 3"],
    drain: ["M6 3h12v15H6z", "M6 12h12", "M12 18v2", "M12 22h.01"], even: ["M3 20l18-14", "M3 8c6 0 12 4 18 10", "M12 13a1 1 0 1 0 0 .1"],
    snow: ["M3 6l18 14", "M16 13a3 3 0 1 0 0 .1", "M3 20h18"], pace: ["M3 11h18v4H3z", "M3 11h10v4H3z", "M17 8v10"],
    bucket: ["M5 7h14l-2 13H7z", "M5 7c0-2 14-2 14 0", "M12 2v3", "M17 17l3 2"], basket: ["M3 10h18l-2 10H5z", "M8 7a2 2 0 1 0 0 .1", "M13 6a2.5 2.5 0 1 0 0 .1", "M8 10l3-6"],
    reviews: ["M3 4h8v6H3z", "M13 4h8v6h-8z", "M3 13h8v6H3z", "M13 13h8v6h-8z", "M5 7h4", "M15 7h4"] };
  // a block given another kind (a block tile's head, plan step L7): what only its old kind read goes, the new kind's own time, the
  // design options the new kind takes; its figures, title and colour stay
  var OWNK = ["top", "tg", "sh", "pa", "pb", "st", "ly", "per", "ic", "as", "sd", "sa", "sb", "mx", "dd", "wp"];
  function retype(o, v) {
    if (!isObj(o) || KINDS.indexOf(v) < 0) return null; var b = JSON.parse(JSON.stringify(o)); if (b.bk === v) return b;
    b.bk = v; OWNK.forEach(function (x) { delete b[x]; }); if (v === "icons") b.ic = "user";
    var m = mo(v); if (m && (!isObj(b.mo) || (isObj(b.mo.by) && b.mo.by.d === "time"))) { if (isObj(b.mo) && ["play", "loop"].indexOf(b.mo.by.how) >= 0) m.by.how = b.mo.by.how; b.mo = m; } else if (!m) delete b.mo;
    var bd = own(b) || {}; DESIGN.forEach(function (x) { delete b[x]; if (bd[x] !== undefined) b[x] = bd[x]; }); return b;
  }
  // What a block does not draw it says in words (step HF9, point F417; decisions 10034 and 10037), one rule for every block, the ones to come too: a line under
  // the block with each member it leaves out and its figure. Two things put a member there: its figure stands below zero and is not written where the member
  // stands (it was dropped in silence, or drawn as nothing); or the block says a total or shares of the whole, and draws fewer members than the whole has.
  // The total is said once and is the page's own, over every member: a block that says it itself tells only that these are counted in it ("Below zero:
  // West -60. Counted in the total."), another has it at the line's end ("Below zero: West -60. Total with it: 2,390."; "Not drawn: ..." where one above zero
  // is among them). Read off what the block itself wrote and drew (`list`: its marks): -> { names, month, say(room) } or null
  function flatFig(x) { return String(x).replace(/\u2212/g, "-").replace(/\s+/g, ""); }
  function sameFig(text, fig) { var f = flatFig(fig), x = flatFig(text); if (!/\d/.test(f)) return false; for (var at = x.indexOf(f); at >= 0; at = x.indexOf(f, at + 1)) if (!/[\d.,]/.test(x.charAt(at + f.length)) && !(at && /[\d.,-]/.test(x.charAt(at - 1)))) return true; return false; }
  // CROSS: the kinds that draw the cells of two groupings; SHARES: those that say or draw shares of the whole without its total (tools/check-blocks.mjs holds both)
  var LOWS = typeof WeakMap === "function" ? new WeakMap() : null, CHANGES = { bridge: 1, ticker: 1 }, CROSS = { flow: 1, tree: 1, pyr: 1, burst: 1, mosaic: 1, arcs: 1, ties: 1, settle: 1 },
    SHARES = { waffle: 1, split: 1, few: 1, ice: 1, slice: 1, puzzle: 1, brick: 1, crowd: 1, beads: 1, spend: 1, morph: 1, zoom: 1, many: 1, mosaic: 1, bench: 1 },
    MONTHLY = { rebal: 1, layers: 1, queue: 1, bucket: 1 }, ROOMS = { cloud: 1 }, PICKS = { duel: 1, tug: 1, scale: 1, gap: 1, h2h: 1, even: 1, bucket: 1, onein: 1, sent: 1 };      // MONTHLY: those whose figures are their latest month's; ROOMS: those that stand their members where they find room, and name every one that found none (step R-Drawn-2, point F718), and those a person's own "how many" leaves out only where a total is said; PICKS: those that set one member or two apart by design, and say nothing of the others above zero
  // MONTHS: the kinds that draw their members month by month, and how far back: 0 every month, n the latest n, "l" the latest, "e" the first and the latest, "p" the two
  // they compare; HIDES: those of them that draw a month below zero as nothing. SPANS: those that draw the whole's months, a month below zero as nothing: how far
  // back, and whether the latest is written where it stands. Every kind answers for itself in tools/check-blocks.mjs, which holds the three: a cell that would show
  // above zero and shows as 0 below it, or empty, is said by the block (step HF9, point F417 to its end)
  var MONTHS = { bridge: "p", ticker: "p", cross: 0, bubble: 0, lrace: 0, stream: 0, spotlit: "e", corners: "e", lights: 12, sent: "l", smalls: 0, gap: 12, h2h: 12, band: 0, medal: 0, ridge: 0, unroll: 0, mfill: 0, film: 12, cohort: 0, zoom: 0, queue: "l", cards: 0, even: 0, bucket: 0, vitals: 0, layers: 0, rebal: 0, swarm: 12, punch: 12 },
    HIDES = { cross: 1, stream: 1, lights: 1, sent: 1, medal: 1, ridge: 1, unroll: 1, mfill: 1, film: 1, cohort: 1, zoom: 1, layers: 1, rebal: 1, swarm: 1, punch: 1 },
    SPANS = { tring: [24, 1], cal: [0, 1], record: [12, 0], since: [0, 1], hit: [2, 0], spiral: [0, 0] };
  function monthsOf(q, F) {
    var w = MONTHS[q.bk], n = F.months.length, out = []; if (w === undefined || n < 2) return out;
    if (w === "l") return [n - 1]; if (w === "e") return [0, n - 1]; if (w === "p") return pairOf(q, F);
    for (var i = w ? Math.max(0, n - w) : 0; i < n; i++) out.push(i); return out;
  }
  // the sentence in as many letters as there is room for: three of them by name, fewer, at last how many (`more`: those the page did not hand by name), what they
  // hold together beside it (`sum`: where the figures add up)
  function lowSay(L, by, more, over, total, sum) {
    var N = L.length + more, end = total === "" ? "" : total == null ? " Counted in the total." : " Total with " + (N === 1 ? "it" : "them") + ": " + total + ".";
    function line(w) { return (typeof over === "string" ? over : over ? "Not drawn: " : "Below zero: ") + w + "." + end; }
    function some(n, most, no) { var left = N - n, rest = left > 0 && sum && !no ? sum(n) : ""; return L.slice(0, n).map(function (x) { return (most ? cut(x[0], most) : x[0]) + (x[1] ? " " + x[1] : ""); }).join(by) + (left > 0 ? " and " + left + " more" + (rest ? " (" + rest + ")" : "") : ""); }
    return function (room) { var t = [[3], [2], [1], [3, 0, 1], [2, 0, 1], [1, 0, 1], [1, 12, 1], [1, 7, 1]].filter(function (x) { return x[0] <= L.length; }).map(function (x) { return line(some(x[0], x[1], x[2])); }).filter(function (x) { return x.length <= room; })[0]; return t || line(String(N)); };
  }
  // -> { say(room), none(room) }: the line, and at its other end whose figure is missing in a month the block draws; either may be null
  function lowOf(q, F, list) {
    if (!F) return null; var n = F.months.length, j = n - 1, own = (list || []).filter(function (m) { return !m.low; }), idle = own.some(function (m) { return m.i === "why"; }), rows = F.rows || [], A = null, L = [], none = [];
    function told(L, by, over) { return L.length ? lowSay(L, by, 0, over, "") : null; }
    // an empty cell of two groupings, by both its names: drawn as nothing by every block that crosses them (step BK1, point F565; decision 6147)
    if (!idle && F.to && F.to.no && CROSS[q.bk] && !(q.bk === "pyr" && q.sd === "ms")) F.to.no.forEach(function (c) { none.push([cut(F.to.from[c[0]], 14) + ", " + cut(F.to.names[c[1]], 14), ""]); });
    if (idle) {                                                           // it says what it needs and draws nothing: what it was given stands below zero
      if (F.all.v < 0 && (!rows.length || FIGK[q.bk])) L = [[F.m, F.all.s]]; else if (!FIGK[q.bk]) L = rows.filter(function (r) { return whole(r) < 0; }).map(function (r) { return [cut(r.n, 18), wsay(r)]; });
      if (!L.length && F.all.v < 0) L = [[F.m, F.all.s]]; return L.length ? { say: told(L, ", ", false), none: null } : null;
    }
    var sp = SPANS[q.bk]; if (sp && n > 1) {
      for (var i = sp[0] ? Math.max(0, n - sp[0]) : 0; i < n - (sp[1] ? 0 : 1); i++) if (F.tot.v[i] < 0) L.push([F.names[i], F.tot.s[i]]);
      return L.length ? { say: told(L, ", ", false), none: null } : null;
    }
    A = lowMember(q, F, list); var span = monthsOf(q, F);
    if (span.length) {
      var part = q.bk === "zoom" ? zoomOf(q, F) : null, tag = {}; own.forEach(function (m) { if (m.mb != null) (tag["_" + m.mb] = tag["_" + m.mb] || []).push(m.t === "text" && m.o !== 0 ? String(m.v) : ""); });
      rows.forEach(function (r, k) {
        if (r.rest || !(part ? part.part.n === r.n : tag["_" + r.n] || q.bk === "sent" || q.bk === "cohort" || (q.bk === "swarm" && k < 8))) return; var says = tag["_" + r.n] || [];
        span.forEach(function (i) {
          var at = cut(r.n, 14) + ", " + F.names[i];
          if (HIDES[q.bk] && r.v[i] < 0 && !(i === j && says.some(function (x) { return sameFig(x, r.s[i]); }))) L.push([at, r.s[i]]);
          if (r.s[i] === NONE && !(i === j && says.some(function (x) { return x.indexOf(NONE) >= 0; }))) none.push([at, ""]);
        });
      });
    }
    if (L.length && A) A = { say: lowSay(L.concat(A.off), "; ", A.more, A.more > 0 || A.up, "") }; else if (L.length) A = { say: told(L, "; ", false) };
    return A || none.length ? { say: A ? A.say : null, none: told(none, "; ", "No figure: ") } : null;
  }
  function lowMember(q, F, list) {
    if (!F || !F.rows || !F.rows.length) return null;
    var n = F.months.length, j = Math.max(0, n - 1), own = (list || []).filter(function (m) { return !m.low; }), texts = own.filter(function (m) { return m.t === "text" && m.v != null && m.o !== 0; }).map(function (m) { return String(m.v); }), by = q.bk === "lever" && F.all.v ? leverOf(q, F, 1).f : 1;
    var rows = ROOMS[q.bk] ? F.rows : F.rows.filter(function (r) { return !r.rest; }), every = rows.concat(F.out || []), here = {}, tags = false; own.forEach(function (m) { if (m.mb != null) here["_" + m.mb] = 1; });
    function named(r) { return !!r.n && texts.some(function (x) { return x.indexOf(cut(r.n, 6).replace(/\u2026$/, "")) >= 0; }); }
    tags = rows.some(function (r) { return here["_" + r.n]; });
    function drawn(r) { return tags ? !!here["_" + r.n] : named(r); }
    function fig(r) { return by === 1 ? wsay(r) : figure(wsay(r), whole(r), whole(r) * by); }
    function wrote(r) { return drawn(r) && (q.bk === "bucket" || texts.some(function (x) { return (whole(r) < 0 && sameFig(x, fig(r))) || (by === 1 && r.v.some(function (v, k) { return v < 0 && sameFig(x, r.s[k]); })); })); }      // (a bucket writes what leaks out with the sign it has for what is kept)
    var total = by === 1 ? F.all.s : figure(F.all.s, F.all.v, F.all.v * by), whole1 = texts.some(function (x) { return sameFig(x, total); }), month1 = !whole1 && n > 1 && !!MONTHLY[q.bk] && texts.some(function (x) { return sameFig(x, F.tot.s[j]); }), ok = adds(F), more = F.left ? F.left.n : 0, few = false;
    function bare2(list) { var v = r3(list.reduce(function (a, x) { return a + x.v; }, 0) + (more && !month1 && !MONTHLY[q.bk] ? F.left.v * by : 0)); return more && (month1 || MONTHLY[q.bk]) ? "" : figure(F.all.s, F.all.v, v); }      // what several hold together, written as the whole is
    if (CHANGES[q.bk]) return null;                                       // a block of the change between two months draws a fall as a fall and writes it
    if (F.to && CROSS[q.bk] && !(q.bk === "pyr" && q.sd === "ms")) {      // cells of two groupings: each below zero that the block does not write, by both its names; a pyramid writes each of its own, one that only says what it needs draws none
      if (q.bk === "pyr" || !texts.some(function (x) { return F.to.from.concat(F.to.names).some(function (n) { return x.indexOf(cut(n, 6).replace(/\u2026$/, "")) === 0; }); })) return null;
      var lo = (F.to.lo || []).filter(function (c) { return !texts.some(function (x) { return sameFig(x, crossSay(F, c.j, c.v)); }); }).map(function (c) { return { n: cut(F.to.from[c.i], 14) + ", " + cut(F.to.names[c.j], 14), s: crossSay(F, c.j, c.v), v: c.v }; });
      if (whole1 || SHARES[q.bk]) lo = lo.concat(cellsLeft(F).list.map(function (x) { return { n: cut(x.n, 14) + (x.part ? ", \u2026" : ""), s: x.s, v: x.v }; })); else more = 0;
      if (!lo.length) return null; return { names: lo.map(function (x) { return x.n; }), month: "", say: lowSay(lo.map(function (x) { return [x.n, x.s]; }), "; ", more, more > 0 || lo.some(function (x) { return x.v > 0; }), !ok ? "" : whole1 ? null : total, ok ? function (n) { return bare2(lo.slice(n)); } : null), off: [], more: more, up: false };
    }
    var low = every.filter(function (r) { return whole(r) < 0 || (r.v[j] || 0) < 0; }), says = whole1 || month1 || !!SHARES[q.bk] || !!ROOMS[q.bk]; if ((!low.length && !says) || !(MONTHLY[q.bk] || rows.some(named) || ROOMS[q.bk] || (q.bk === "bench" && tags))) return null;
    // which figures the block writes: its members' wholes, or their latest month
    var up = rows.filter(function (r) { return whole(r) > 0; }), month = month1 || (!!MONTHLY[q.bk] && n > 1) || (!whole1 && !SHARES[q.bk] && n > 1 && !rows.some(function (r) { return texts.some(function (x) { return sameFig(x, wsay(r)); }); }) && up.some(function (r) { return texts.some(function (x) { return sameFig(x, r.s[j]); }); }));
    var out = low.filter(function (r) { return !wrote(r); });
    function at(r) { return month ? r.v[j] || 0 : whole(r); }
    out = out.filter(function (r) { return at(r) < 0; }); if (!out.length && !says) return null;
    if (ROOMS[q.bk] && F.out && !(out.length && ok)) { few = true; ok = false; more = 0; }      // a person's own number and nobody below zero: no total is said, and those the number leaves out are not named; where one is said they stand with it, so that it adds up
    var no = PICKS[q.bk] ? [] : (few ? rows : every).filter(function (r) { return at(r) > 0 && !drawn(r); }).sort(function (a, b) { return at(b) - at(a); }); if (!out.length && !no.length && !more) return null;      // a total is said, here or in the line: whoever is not drawn stands with it
    var L = out.concat(no), said = month ? month1 : whole1;
    return { names: L.map(function (r) { return r.n; }), month: month ? F.names[j] || "" : "", say: lowSay(L.map(function (r) { return [cut(r.n, 18), month ? r.s[j] : fig(r)]; }), ", ", more, more > 0 || no.length > 0, !ok ? "" : said ? null : month ? F.tot.s[j] : total, ok ? function (n) { return bare2(L.slice(n).map(function (r) { return { v: at(r) * by, s: "" }; })); } : null),
      off: L.filter(function (r) { return !drawn(r); }).map(function (r) { return [cut(r.n, 18), month ? r.s[j] : fig(r)]; }), more: more, up: no.length > 0 };      // `off`: those it draws no mark for
  }
  // can this block leave someone out at all? Asked at every drawing and at every reading of it aloud, before anything is drawn for the answer (`F`: shaped and crossed)
  function lacks(q, F) {
    if (ROOMS[q.bk]) return true; if (small(q) >= 2) return false; if (F.all.v < 0) return true;
    if (SPANS[q.bk]) for (var i = 0; i < F.tot.v.length; i++) if (F.tot.v[i] < 0) return true;
    return !!(F.rows && (F.rows.length > (q.bk === "queue" ? 4 : 6) || F.out || F.left || (F.to && (F.to.lo || F.to.no || ((q.bk === "tree" || (CROSS[q.bk] && SHARES[q.bk]) || q.bk === "burst") && cellsLeft(F).list.length))) || under(F.rows) || (MONTHS[q.bk] !== undefined && gaps(F.rows))));
  }
  function gaps(rows) { for (var i = 0; i < rows.length; i++) for (var t = rows[i].s, j = 0; j < t.length; j++) if (t[j] === NONE) return true; return false; }      // a month that holds no figure, as its page writes one
  // under what the answer is kept (`LOWS`, by the figures): the side of its Compare switch and every option of the block but its place
  function lowKey(q, side) { return side + "|" + Object.keys(q).filter(function (x) { return x !== "fg" && x !== "kpi" && x !== "x" && x !== "y"; }).sort().map(function (x) { return x + ":" + JSON.stringify(q[x]); }).join("|"); }
  function lowRoom(q, F) { var g = geom(q, F, true); return (g.W - 2 * g.p) / (g.z * 0.45); }
  // its sentences, each in the room of a whole row
  function lowWords(LOW, room) { return [LOW.say, LOW.none].filter(Boolean).map(function (f) { return f(room); }); }
  // the rows its sentences take: one where both stand whole beside each other, else a row each, so neither is cut to a count for the other (step BK1); 0: nothing to say
  function lowRows(LOW, room) { var L = LOW ? lowWords(LOW, room) : []; return L.length < 2 ? L.length : L[0].length + L[1].length + 3 > room ? 2 : 1; }
  // the line as the block says it, for a reader of the screen: read from what the drawing kept, never drawn anew for it (a block that plays is read at every frame)
  function lowLine(q, F, F0, side, t) {
    if (!lacks(q, F)) return ""; var key = lowKey(q, side), has = function () { var m = LOWS ? LOWS.get(F0) : null; return m && Object.prototype.hasOwnProperty.call(m, key) ? m : null; }, memo = has();
    if (!memo) { var ms = marks(q, F0, { k: 1, flat: t.flat, cmp: t.cmp }); memo = has(); if (!memo) return ms.filter(function (m) { return m.low; }).map(function (m) { return m.v; }).join(" "); }
    return memo[key] ? lowWords(memo[key], lowRoom(q, F)).join(" ") : "";
  }
  function marks(q, F, t) {
    F = F || (q && q.fg) || null; t = t || {};
    if (!isObj(q) || !DRAW[q.bk] || !F) return [];
    var side = q.cmp ? sideOf(q, F, t) : -1, CP = side >= 0 ? cmpOf(q, F) : null, F0 = F; if (CP) F = compared(q, F, side);      // its Compare switch (plan step LO2): one side's figures
    F = crossed(shaped(q, F));
    if (q.hd && t.k != null) { var t2 = {}; Object.keys(t).forEach(function (x) { t2[x] = t[x]; }); t2.k = held(t.k, q); t = t2; }
    var out, g, kind = q.bk === "thermo" && q.as === "bar" ? "count" : q.bk, LOW = null;
    function draw(low) {
      out = []; g = geom(q, F, low);
      if (CP && g.sm < 2) g.cw = Math.min(g.W * 0.5, (CP.a.length + CP.b.length + 3) * g.z * 0.85 * 0.6 + g.z * 1.2);      // the room its switch takes in the title's row
      out.push = function (m) { if (g.m != null && m.mb === undefined) m.mb = g.m; return Array.prototype.push.call(this, m); };      // a mark made while a member is drawn says whose it is (`g.m`)
      if (kind !== q.bk) { var q2 = {}; Object.keys(q).forEach(function (x) { q2[x] = q[x]; }); q2.sh = "gauge"; q2.as = "bar"; DRAW.count(q2, F, t, g, out); } else DRAW[kind](q, F, t, g, out);
      g.m = null;
    }
    if (lacks(q, F)) {
      // (six members or fewer, all above zero, are drawn by every block that says a total or shares: nothing to ask; a queue draws four)
      // asked of the block as it stands finished, whatever moment is drawn (the line stays while it plays), and once for these figures and these options
      var key = lowKey(q, side), memo = LOWS ? LOWS.get(F0) : null;
      if (memo && Object.prototype.hasOwnProperty.call(memo, key)) LOW = memo[key];
      else { var t0 = t, tk = {}; Object.keys(t).forEach(function (x) { tk[x] = t[x]; }); tk.k = 1; delete tk.at; t = tk; draw(false); LOW = lowOf(q, F, out); if (LOW) { draw(true); LOW = lowOf(q, F, out) || LOW; } t = t0; if (LOWS) { if (!memo) LOWS.set(F0, memo = {}); memo[key] = LOW; } }
    }
    if (LOW || !out || t.k !== 1 || t.at !== undefined) draw(lowRows(LOW, lowRoom(q, F)));      // a line of its own under it: the drawing gives it the room (asked at this very moment and nothing to say: it stands drawn)
    out = dress(q, F, t, g, out);
    if (LOW) { var two = lowRows(LOW, lowRoom(q, F)) > 1; lowWords(LOW, lowRoom(q, F)).forEach(function (v, i) { out.push({ i: i ? "low2" : "low", t: "text", x: i && !two ? g.W - g.p : g.p, y: g.H - g.p - g.z * (two && !i ? 1.9 : 0.5) - (q.sy ? Math.round(g.z * 1.7) : 0), v: v, z: g.z * 0.85, a: i && !two ? "r" : "l", c: "mute", low: 1, tr: 1 }); }); }      // `tr`: said in the reader's language, as every word of a block's own
    if (CP && g.cw && !t.flat) {                                        // the switch itself: two words in the title's row, the side that stands filled; a press turns it (`hit`)
      var cz = g.z * 0.85, ch2 = cz * 1.7, wa = (CP.a.length + 1.5) * cz * 0.6, wb = (CP.b.length + 1.5) * cz * 0.6, cx0 = g.W - g.p - wa - wb, cy0 = g.p + g.z * 0.55 - ch2 / 2;
      out.push({ i: "cwt", t: "rect", x: cx0, y: cy0, w: wa + wb, h: ch2, r: ch2 / 2, c: "track", hit: "cmp" + (side ? 0 : 1), top: 1 });
      out.push({ i: "cwo", t: "rect", x: side ? cx0 + wa : cx0, y: cy0, w: side ? wb : wa, h: ch2, r: ch2 / 2, c: "brand", hit: "cmp" + side, top: 1 });
      out.push({ i: "ct0", t: "text", x: cx0 + wa / 2, y: cy0 + ch2 / 2, v: CP.a, z: cz, a: "m", c: side ? "text" : "white", b: side ? 0 : 1, hit: "cmp0", top: 1 });
      out.push({ i: "ct1", t: "text", x: cx0 + wa + wb / 2, y: cy0 + ch2 / 2, v: CP.b, z: cz, a: "m", c: side ? "white" : "text", b: side ? 1 : 0, hit: "cmp1", top: 1 });
    } else if (CP && t.flat) out.push({ i: "ct1", t: "text", x: g.W - g.p, y: g.p + g.z * 0.55, v: side ? CP.b : CP.a, z: g.z * 0.85, a: "r", c: "text", b: 1 });      // in a file: the side that stands, in words
    if (q.sy) { var sn = sentence(q, F, t.fr); if (sn) out.push({ i: "say", t: "text", x: g.p, y: g.H - g.p - g.z * 0.55, v: cut(sn, (g.W - 2 * g.p) / (g.z * 0.5)), z: g.z * 0.95, a: "l", c: "text", say: 1 }); }      // it says itself (plan step LO2): one sentence by fixed frames
    out.forEach(function (m) { ["x", "y", "w", "h", "r", "z", "sw", "s"].forEach(function (k) { if (typeof m[k] === "number") m[k] = Math.round(m[k] * 100) / 100; }); if (typeof m.o === "number") m.o = r3(c01(m.o)); });
    standing(out); return out;
  }
  // a word written white, or in the rule's good and bad, says which mark it stands on (`on`, its colour's name; `oo`, how faint): who draws it writes it so that it can
  // be read there (white on a theme's light colour cannot; step BK1, point F121; decision 6148). Told from where they stand, once the block is dressed, so no kind says it for itself
  function standing(out) {
    for (var i = 0; i < out.length; i++) {
      var m = out[i]; if (m.t !== "text" || (m.c !== "white" && m.c !== "ok" && m.c !== "bad")) continue; var x = m.x + (m.a === "l" ? m.z * 0.5 : m.a === "r" ? -m.z * 0.5 : 0);
      for (var j = i - 1; j >= 0; j--) {                                // the last one laid under it: one that passes over it for a moment (a moon) is not what it stands on
        var s = out[j]; if (s.ol || (s.top && !m.top) || (s.g && s.g !== m.g) || !(s.o == null || s.o > 0.3)) continue;
        if (s.t === "rect" ? x < s.x || x > s.x + s.w || m.y < s.y || m.y > s.y + s.h : s.t !== "dot" || (x - s.x) * (x - s.x) + (m.y - s.y) * (m.y - s.y) > s.r * s.r) continue;
        m.on = s.c; if (s.o != null && s.o < 1) m.oo = s.o; break;
      }
    }
  }
  // the same moment as plain figures: what a check reads, and what the drawing says of itself to a reader of the screen
  function read(q, F, t) {
    F = F || (q && q.fg) || null; t = t || {}; if (!isObj(q) || !F) return null; var F0 = F;
    var side = q.cmp ? sideOf(q, F, t) : -1, CP = side >= 0 ? cmpOf(q, F) : null; if (CP) F = compared(q, F, side); F = crossed(F);
    var p = place(F, t.k), out = { bk: q.bk, month: F.names[p.near] || "" };
    if (CP) out.cmp = { side: side, a: CP.a, b: CP.b }; if (q.sy) out.says = sentence(q, shaped(q, F), t.fr); var sm = small(q); if (sm) out.small = sm;
    var lw = lowLine(q, crossed(shaped(q, F)), F0, side, t); if (lw) out.low = lw;      // what it cannot draw, as it says it under itself (F417)
    if (q.bk === "race") { var e = soft(p.f), ra = ranks(F, p.i), rb = ranks(F, Math.min(p.i + 1, Math.max(0, p.n - 1))); out.order = F.rows.map(function (r, i) { return [r.n, p.n < 2 ? ra[i] : lerp(ra[i], rb[i], e)]; }).sort(function (a, b) { return a[1] - b[1]; }).map(function (x) { return x[0]; }); out.v = F.rows.map(function (r) { return r3(val(r.v, p, e)); }); }
    else if (q.bk === "count") { var tg = target(q, F); out.v = r3(F.all.v * soft(t.k)); out.fill = r3(c01(tg > 0 ? F.all.v / tg : 0) * soft(t.k)); out.target = tg; }
    else if (q.bk === "wipe") { var ab = pair(q, F); out.at = c01(t.at == null ? (t.k == null ? 0.5 : t.k) : t.at); out.before = F.names[ab[0]] || ""; out.after = F.names[ab[1]] || ""; }
    else if (q.bk === "line") { var M = F.months.length >= 2 ? Math.min(8, F.months.length) : Math.min(8, F.rows.length), lit = 0; for (var i = 0; i < M; i++) if (c01(t.k) + 1e-6 >= (M > 1 ? i / (M - 1) : 0)) lit++; out.lit = lit; out.of = M; }
    else if (q.bk === "wheel") { var ST = stages(q, F), N = ST.length, li = 0; for (var w = 0; w < N; w++) if (c01(t.k) + 1e-6 >= (N > 1 ? w / (N - 1) : 0)) li++; out.lit = li; out.of = N; out.on = li ? ST[li - 1].n : ""; out.month = ""; }
    else if (q.bk === "funnel") { var rs = F.rows.slice(0, LIM.st), NN = rs.length, kk = c01(t.k); out.fill = rs.map(function (r, i) { return kk >= 1 ? 1 : r3(soft(c01(kk * NN - i * (NN > 1 ? (NN - 0.001) / NN : 1)))); }); out.v = rs.map(whole); out.month = ""; }
    else if (q.bk === "tree") { var TT = treeOf(F), kt = c01(t.k); out.shown = TT.all.filter(function (n) { return unfold(TT.depth, kt, n.d) >= 0.999; }).length; out.coming = TT.all.filter(function (n) { var u = unfold(TT.depth, kt, n.d); return u > 0.01 && u < 0.999; }).length; out.of = TT.all.length; out.levels = TT.depth; out.month = ""; }      // nodes fully in, and coming in
    else if (q.bk === "icons") { var per = perOf(q, F), V = Math.max(0, F.all.v); out.per = per; out.of = Math.max(1, Math.min(LIM.icons, Math.ceil((q.tg > 0 ? q.tg : V) / per - 1e-9))); out.filled = r3(Math.min(out.of, V * soft(t.k) / per)); out.v = r3(V * soft(t.k)); out.month = ""; }
    else if (q.bk === "rings") { var tr = ringTarget(q, F); out.target = tr; out.names = ringsOf(F).map(function (x) { return x.n; }); out.fill = ringsOf(F).map(function (x) { return r3(c01(tr > 0 ? x.v / tr : 0) * soft(t.k)); }); out.month = ""; }
    else if (READ[q.bk]) { if (!(q.bk === "bubble" || q.bk === "orbit" || q.bk === "lrace" || q.bk === "reorder" || q.bk === "cross")) out.month = ""; READ[q.bk](q, shaped(q, F), t, out); }      // L7 and L8 (plan steps L7 and L8)
    else if (q.bk === "thermo") { var th = target(q, F); out.v = r3(Math.max(0, F.all.v) * soft(t.k)); out.fill = r3(c01(th > 0 ? F.all.v / th : 0) * soft(t.k)); out.target = th; out.month = ""; }
    else out.v = F.rows.map(function (r) { return r3(val(r.v, p)); });
    return out;
  }

  // ---- the presentation file's twin: each block as plain shapes and words, in its finished state
  var TOK = { brand: "brand", text: "dark", mute: "grey", track: "grey", ground: "panel", white: "white" };
  function twin(objs, o) {
    objs = (Array.isArray(objs) ? objs : []).filter(isObj); o = o || {};
    var used = {}, out = [], n = 0; objs.forEach(function (q) { if (typeof q.id === "string") used[q.id] = 1; });
    function hash(t) { var h = 11; for (var i = 0; i < String(t).length; i++) h = (h * 31 + String(t).charCodeAt(i)) % 60466176; return h; }
    objs.forEach(function (q) {
      if (q.k !== "blk") { out.push(q); return; }
      var F = ((o.figs || {})[q.id]) || q.fg || sample(q.bk), ms = marks(q, F, { k: 1, at: 1, flat: 1, fr: o.frames || null }), c = 0, own1 = q.c1 || "brand"; n++;
      function id() { var v; do { v = "o" + ("0000000" + (hash(q.id) + c++).toString(36)).slice(-7); } while (used[v]); used[v] = 1; return v; }
      function tk(c0) { return c0 === "brand" ? own1 : TOK[c0] || (HEX.test(c0) || TOKENS.indexOf(c0) >= 0 ? c0 : (isObj(o.palette) && HEX.test(o.palette[c0] || "") ? o.palette[c0] : "dark")); }      // a member's own colour, the rule's good and bad (plan step LO1)
      function turn(t) { if (m0.rot) t.rot = m0.rot; return t; }
      var m0 = {};
      function carry(t) { if (q.g) t.g = q.g; if (q.shows) t.shows = q.shows.slice(); if (q.rot) t.rot = q.rot; out.push(t); }
      ms.forEach(function (m) {
        m0 = m;
        var fa = m.o != null && m.o < 1 ? Math.round((1 - m.o) * 100) : m.c === "track" ? 75 : 0;
        if (m.t === "rect") { var f = m.ol ? { fill: "none", ln: tk(m.c), lw: 1.5 } : { fill: tk(m.c), ln: m.s ? tk(m.s) : "none" }; if (m.s && !m.ol) f.lw = 0.75; if (fa) f.fa = fa; carry(turn({ k: "shape", id: id(), p: m.r ? "roundRect" : "rect", x: r3(q.x + m.x / 100), y: r3(q.y + m.y / 100), w: Math.max(0.05, r3(m.w / 100)), h: Math.max(0.05, r3(m.h / 100)), f: f })); }
        else if (m.t === "pic" && PICSRC.test(m.src || "")) carry({ k: "pic", id: id(), src: m.src, fit: "fill", x: r3(q.x + m.x / 100), y: r3(q.y + m.y / 100), w: Math.max(0.05, r3(m.s / 100)), h: Math.max(0.05, r3(m.s / 100)) });      // a member's own picture, as a picture (plan step LO1)
        else if (m.t === "dot") { var f2 = m.ol ? { fill: "none", ln: tk(m.c), lw: 1 } : { fill: tk(m.c), ln: m.s ? tk(m.s) : "none" }; if (m.s && !m.ol) f2.lw = 1; if (fa) f2.fa = fa; carry({ k: "shape", id: id(), p: "ellipse", x: r3(q.x + (m.x - m.r) / 100), y: r3(q.y + (m.y - m.r) / 100), w: Math.max(0.05, r3(m.r * 2 / 100)), h: Math.max(0.05, r3(m.r * 2 / 100)), f: f2 }); }
        else if (m.t === "path" && /^M[\d.\s-]+(L[\d.\s-]+)+$/.test(m.d || "")) {      // a straight line of a block (plan steps L7 and L8: slopes, ranks, racing lines, a beam), as the format's own lines
          var pp = String(m.d).slice(1).split("L").map(function (x) { return x.trim().split(/\s+/).map(Number); });
          for (var pi = 1; pi < pp.length; pi++) { var a0 = pp[pi - 1], b0 = pp[pi]; if (!fin(a0[0]) || !fin(b0[0])) continue; var lt = { k: "shape", id: id(), p: "line", x: r3(q.x + Math.min(a0[0], b0[0]) / 100), y: r3(q.y + Math.min(a0[1], b0[1]) / 100), w: r3(Math.abs(b0[0] - a0[0]) / 100), h: r3(Math.abs(b0[1] - a0[1]) / 100), f: { ln: tk(m.c), lw: Math.max(0.5, Math.min(12, r1((m.sw || 1) * 0.72))) } };
            if ((b0[0] - a0[0]) * (b0[1] - a0[1]) < 0) lt.fv = 1; carry(lt); }
        }
        else if (m.t === "icon") { var fi = m.c === "track" ? 60 : 0; carry({ k: "icon", id: id(), ic: m.nm, x: r3(q.x + m.x / 100), y: r3(q.y + m.y / 100), w: Math.max(0.05, r3(m.s / 100)), h: Math.max(0.05, r3(m.s / 100)), f: fi ? { c: tk(m.c), fa: fi } : { c: tk(m.c) } }); }      // an icon of the one picker (step L5)
        else if (m.t === "text" && m.v) {
          var w = Math.max(0.3, (String(m.v).length * m.z * 0.62 + m.z) / 100), h = Math.max(0.12, m.z * 1.5 / 100), x = m.a === "m" ? m.x / 100 - w / 2 : m.a === "r" ? m.x / 100 - w : m.x / 100, ft = { pt: Math.max(5, Math.min(96, Math.round(m.z * 0.72 * 10) / 10)), al: m.a === "m" ? "center" : m.a === "r" ? "right" : "left", an: "m", c: tk(m.c), pad: 0 };
          if (m.b) ft.b = 1; if (fa) ft.op = 100 - fa;
          carry(turn({ k: "text", id: id(), x: r3(q.x + x), y: r3(q.y + m.y / 100 - h / 2), w: r3(w), h: r3(h), paras: [{ t: String(m.v) }], f: ft }));
        }
      });
    });
    return { objs: out, said: n ? [n === 1 ? "1 living block stands in its finished state, as plain shapes." : n + " living blocks stand in their finished state, as plain shapes."] : [], n: n };
  }

  // ---- a shape that fills to a figure (plan step SH7; the owner's observation 172, idea 5: "Tie a shape to a live figure and it fills like
  // a glass ... and moves when the data does"; observation 238, which figures: "Any dashboard's": every KPI of every dashboard and page, this
  // one's first; live; following that page's filters). ON THE BLOCKS' OWN ENGINE, never a second one: the figure is the counting figure's
  // (`F.all`, read as a block reads it, the page's filters with it) and its share is the gauge's (`target`). A shape keeps `kf`: { from,
  // kpi (the canvas keeps them as a block's), tg?: its own target, v?: how full while no page is named (0 to 100) }.
  //   shapeFig(o)       -> `kf`'s own values cleaned ({ tg?, v? }); where it comes from is the canvas's (a block's rule)
  //   shapeFill(kf, F)  -> { k: how full (0 to 1), v: the figure, s: as its page writes it, tg: the target }; no figures: `v` per cent
  var FILL_V = 72;
  // Step Y9 (data-driven shapes and icons): the same figure may move the shape another way, `fm` ("col": its colour by thresholds, a
  // traffic light; "size": it grows to its share; "turn": an arrow turns with the change on the month before; none: it fills, SH7's
  // rule). The thresholds are the shape's own (`gr` green from, `am` amber from;
  // green below amber: less is better); with none typed, the board's rule (LB-D's `lampOf`): green at or over the target, amber from 90%.
  var FMS = ["col", "size", "turn"];
  function shapeFig(o) {
    if (!isObj(o)) return null; var out = {};
    if (typeof o.tg === "number" && isFinite(o.tg) && o.tg > 0) out.tg = Math.min(LIM.tg[1], r3(o.tg));
    if (typeof o.v === "number" && isFinite(o.v)) out.v = Math.round(Math.max(0, Math.min(100, o.v)));
    if (FMS.indexOf(o.fm) >= 0) out.fm = o.fm;
    if (out.fm === "col") ["gr", "am"].forEach(function (k) { if (fin(o[k])) out[k] = Math.max(-LIM.tg[1], Math.min(LIM.tg[1], r3(o[k]))); });
    return out;
  }
  function ragOf(kf, v, k) {                                           // the shape's colour rule, on its own thresholds (a KPI's ranges, which it was modelled on, left the code with step CL7)
    var g = fin(kf.gr) ? kf.gr : null, a = fin(kf.am) ? kf.am : null;
    if (g == null && a == null) return k >= 1 ? "ok" : k >= 0.9 ? "warn" : "bad";
    if (g != null && a != null && g < a) return v <= g ? "ok" : v <= a ? "warn" : "bad";
    if (g != null && v >= g) return "ok"; if (a != null && v >= a) return g == null ? "ok" : "warn"; return "bad";
  }
  function shapeFill(kf, F) {
    kf = isObj(kf) ? kf : {}; F = F ? figs(F) : null; var out;
    if (F && F.all && isFinite(F.all.v)) {
      var V = Math.max(0, F.all.v), tg = target(kf, F), S = F.months.length >= 2 ? F.tot.v : null, b = S ? S[S.length - 2] : 0;
      out = { k: c01(tg > 0 ? V / tg : 0), v: F.all.v, s: String(F.all.s || ""), tg: tg, d: S && b ? r3((S[S.length - 1] - b) / Math.abs(b)) : 0 };
    } else {
      var v = typeof kf.v === "number" && isFinite(kf.v) ? Math.max(0, Math.min(100, kf.v)) : FILL_V;
      out = { k: v / 100, v: v, s: Math.round(v) + "%", tg: 100, d: r3((v - 50) / 100) };      // no page: the share against half, so the window's preview turns
    }
    out.fm = FMS.indexOf(kf.fm) >= 0 ? kf.fm : "";
    if (out.fm === "col") out.t = ragOf(kf, out.v, out.k);
    return out;
  }
  // where a shape that follows its figure stands (Y9; one rule for the slide, the tile and the file): "size" about its middle, from a
  // third of its box to all of it; "turn" by up to 45 degrees, a rise of a fifth or more pointing straight up the most
  // infographics picked and placed, filled from data (plan step Y10; the owner's idea J): what the studio already draws, offered under
  // its plain name, never a second drawing. A living block in a look of its own (`bk`, `ex`), or a chart's own form (`chart`)
  var INFO = { "ig:strip": { chart: "figs", name: "A KPI strip", line: "Each KPI's figure side by side, in a row: the chart's own row of figures" },
    "ig:bar": { bk: "thermo", ex: { as: "bar" }, name: "A progress bar", line: "A bar fills to its figure against its target" },
    "ig:time": { bk: "line", ex: { as: "flags" }, name: "A timeline", line: "Milestones along the months light up in turn, to today" },
    "ig:pair": { bk: "duel", ex: { as: "bar" }, name: "A comparison pair", line: "Two figures side by side against one target" } };
  // ---- the last living blocks: the third batch's sizes and time (plan step L18), the fourth batch's classic charts and tables (plan step
  // L19), and its pictures, journeys and maps with four for L13's orange wave (plan step L20; the owner's observation 163: "Add all, cousins
  // as looks"). Twenty-seven more rules of `DRAW` and `READ`, registered here into the tables above (`LBH`: a kind's family, what it
  // asks of a page, its first size, its own time), in the gallery's families they belong to. Where a chart form or a block already draws
  // it, it is offered under its own name and never drawn twice (`INFO` with a family: lollipops are racing bars drawn as lollipops, lines
  // side by side are the small charts drawn together, a bullet lane, a table that heats and a box that opens are the chart's own forms);
  // the third batch's other cousins were LO1's (the curtain, guess then reveal and the flip card are entrances, a stamp by a rule, Hand-drawn
  // a one-tap style). Each fixed rule is written once, and none reads a clock or a chance:
  //   weatherOf(F)     a month's weather: sun when it rose more than 3% on the month before, rain when it fell more than 3%, else cloud
  //   signalOf(q, F)   signal bars: five, lit to the figure's share of its target (rounded)
  //   rebalOf(F)       shares that rebalance: each member's share of the whole, month by month
  //   tallyOf(F)       tally marks: a mark a unit when the figure is sixty whole units or less, else forty marks' worth (`nice`) a mark
  //   lapOf(q, F)      laps of a track: a lap is the target typed, else a third of the figure (`nice`); the laps run
  //   streakOf(q, F)   a streak: a month counts when it reaches the target typed, else when it rose on the month before; the run to the latest
  //   swarmOf(F)       a swarm: every member's figure each month a dot across by its value, stacked up and down so none overlaps
  var WL18 = ["toscale", "many", "height", "petals", "weather", "sunq", "zoomtl", "vitals", "signal"], WL19 = ["layers", "rebal", "rose", "bartab"],
    WL20 = ["shapef", "tally", "abacus", "skyline", "climb", "levels", "badges", "streak", "laps", "domino", "pins", "swarm", "punch", "glow"];
  // [kind, family, what it asks ("grp" a grouping, "mon" months, "fig" a figure, "place" places), width, height, seconds, what it needs ("m2": two months)]
  var LBH = {}, LBHS = [["toscale", "cmp", "grp", 6.4, 3.4, 4], ["many", "parts", "grp", 6.4, 3.6, 4], ["height", "cmp", "grp", 6.4, 3.6, 4], ["petals", "time", "mon", 5.6, 3.8, 5, "m2"],
    ["weather", "time", "mon", 7.2, 2.8, 5, "m2"], ["sunq", "time", "mon", 6.4, 3.4, 4, "m2"], ["zoomtl", "time", "mon", 7.2, 3.2, 6, "m2"], ["vitals", "rates", "grp", 6.4, 3.4, 4], ["signal", "rates", "fig", 5, 3, 3],
    ["layers", "classic", "grp", 6.8, 3.6, 5, "m2"], ["rebal", "classic", "grp", 6.8, 3, 6], ["rose", "classic", "grp", 6, 3.8, 4], ["bartab", "classic", "grp", 6.4, 3.4, 4],
    ["shapef", "pics", "fig", 5.4, 3.4, 3], ["tally", "pics", "fig", 6.4, 3, 4], ["abacus", "pics", "grp", 6.4, 3.4, 4], ["skyline", "pics", "grp", 6.8, 3.6, 4], ["climb", "pics", "fig", 6.4, 3.6, 4],
    ["levels", "pics", "fig", 5.6, 3.4, 3], ["badges", "pics", "fig", 6.4, 3, 4], ["streak", "pics", "mon", 6.8, 2.8, 4, "m2"], ["laps", "pics", "fig", 6, 3.4, 5], ["domino", "pics", "grp", 6.8, 3.4, 5],
    ["pins", "places", "place", 7.2, 3.6, 4], ["swarm", "classic", "grp", 6.8, 3.4, 4], ["punch", "time", "grp", 6.8, 3.6, 5, "m2"], ["glow", "places", "place", 7.2, 3.6, 4]];
  Object.assign(NAMES, { toscale: "Side by side to scale", many: "One becomes many", height: "A height chart", petals: "A week of petals", weather: "A weather strip", sunq: "Sun across the quarter",
    zoomtl: "A timeline that zooms", vitals: "A wall of vital signs", signal: "Signal bars", layers: "Layers that pile up", rebal: "Shares that rebalance", rose: "A rose that blooms", bartab: "Bars inside a table",
    shapef: "A shape that fills", tally: "Tally marks", abacus: "An abacus", skyline: "A skyline", climb: "A mountain to climb", levels: "Levels reached", badges: "Badges that unlock", streak: "A streak",
    laps: "Laps of a track", domino: "Dominoes", pins: "Pins that drop", swarm: "A swarm that settles", punch: "A punch card", glow: "A glow of density" });
  Object.assign(LINES, { toscale: "A square a member, each as large as its figure, side by side to scale", many: "The whole as one circle, splitting into a circle a member", height: "A figure a member standing against a ruler, as tall as its figure",
    petals: "A petal a month round a flower, each as long as its figure", weather: "Sun, cloud or rain for each month, by how it moved on the month before", sunq: "The sun crossing the quarter's three months, as high as each month's figure",
    zoomtl: "The whole line drawn, then the view zooms into the latest quarter", vitals: "A small card a member: its figure and its months' line", signal: "Five bars, lit to the figure's share of its target",
    layers: "A layer a member over the months, piling up one on another", rebal: "One bar of the whole, its shares moving month by month", rose: "A petal a member round a centre, each blooming to its figure", bartab: "A row a member: its name, its figure and a bar growing",
    shapef: "One large icon filling to the figure's share of its target", tally: "The figure counted in tally marks, five at a time", abacus: "A rod a member, its beads slid across to its figure", skyline: "A building a member, rising to its figure, its windows lighting",
    climb: "A climber on the way up a mountain, as far as the figure's share of its target", levels: "Five levels, lit to the figure's share of its target", badges: "Four badges, each unlocking at a quarter of the target",
    streak: "A dot a month; the months in a row that reached the mark, counted", laps: "A runner round a track, a lap for each lap's worth of the figure", domino: "A domino a member, standing up one after another, as tall as its figure",
    pins: "A pin dropping on each place, as large as its figure", swarm: "A dot for each member's figure each month, settling across by its value", punch: "A circle for each member and month, as large as its figure", glow: "A glow on each place, as bright and wide as its figure" });
  LBHS.forEach(function (r) {
    var k = r[0]; LBH[k] = { f: r[1], w: r[2], n: r[6] || "" }; KINDS.push(k); PLAYS.push(k); OPT.cmp.push(k); SIZE[k] = [r[3], r[4]]; MO_S[k] = r[5];
    FORMS[k] = r[2] === "fig" ? ["figure"] : r[2] === "mon" ? ["line", "area", "columns", "bars"] : r[2] === "place" ? ["map", "bars", "columns"] : ["bars", "columns", "pie", "ring", "treemap"];
    STILL[k] = r[2] === "fig" ? "figure" : r[2] === "mon" ? "line" : r[2] === "place" ? "map" : k === "many" ? "pie" : k === "layers" || k === "punch" ? "line" : "bars";
    if (r[2] === "fig" || r[2] === "mon") { SOLO.push(k); FIGK[k] = 1; } if (r[6] === "m2") M2.push(k); if (r[2] === "mon" || k === "layers" || k === "rebal" || k === "punch") THRU.push(k);
    if (r[2] !== "fig" && r[2] !== "mon") { MEMB.push(k); OPT.ln.push(k); } OPT.lv.push(k); OPT.lw.push(k);
  });
  ["toscale", "height", "vitals", "layers", "rebal", "rose", "bartab", "abacus", "skyline", "domino", "punch", "swarm"].forEach(function (k) { OPT.tn.push(k); });
  ["toscale", "height", "petals", "weather", "vitals", "layers", "rose", "bartab", "abacus", "skyline", "domino", "pins", "punch", "glow"].forEach(function (k) { OPT.sq.push(k); });
  ["vitals", "bartab", "abacus", "skyline", "levels", "toscale"].forEach(function (k) { OPT.rd.push(k); }); ["petals", "sunq", "zoomtl", "rose", "climb", "laps", "layers"].forEach(function (k) { OPT.tk.push(k); });
  ["shapef", "signal", "climb", "levels", "badges", "laps", "streak"].forEach(function (k) { TARGET[k] = 1; });
  var SUNW = 0.03, TALLY = 60, TALLYN = 40;
  function nmOn(q) { return q.ln !== 0; }
  function like0(L, x) { var r = L.filter(function (m) { return m.v; })[0]; return r ? figure(r.s, r.v, x) : bare(x); }      // a number written as a member's figure is written
  function fvOn(q) { return q.lv !== 0; }
  function oval(cx, cy, rx, ry, n, a0) { var o = []; for (var s = 0; s <= n; s++) { var a = (a0 || 0) + 2 * Math.PI * s / n; o.push([cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]); } return o; }      // a closed outline (its first point again at its end): a file draws it as lines
  function petal(cx, cy, a, l, w) { var o = []; for (var s = 0; s <= 12; s++) { var th = 2 * Math.PI * s / 12, u = l / 2 - l / 2 * Math.cos(th), v = w / 2 * Math.sin(th); o.push([cx + Math.cos(a) * u - Math.sin(a) * v, cy + Math.sin(a) * u + Math.cos(a) * v]); } return o; }
  function memH(q, F) {
    var k = q.bk; if (LBH[k].w === "fig" || LBH[k].w === "mon") return [];
    if (k === "toscale" || k === "many") return bigFirst(F, 6).list.map(function (x) { return x.n; });
    if (k === "pins" || k === "glow") return placed(F).map(function (x) { return x.n; });
    return F.rows.slice(0, k === "height" || k === "abacus" || k === "vitals" || k === "layers" || k === "rebal" ? 6 : 8).map(function (r) { return r.n; });
  }
  function beatsH(q, F) {
    var k = q.bk, n = F ? F.months.length : 0, M = memH(q, F).length;
    if ((k === "petals" || k === "weather" || k === "streak") && F) { var S = series(F, k === "petals" ? 7 : 12); if (S.v.length > 1 && !(q.sq === "tog" && k !== "streak")) return { n: S.v.length, unit: S.by === "month" ? "month" : "stage" }; }
    if (k === "sunq" && n > 1) return { n: Math.min(3, n), unit: "month" };
    if (k === "rebal" && n > 1) return { n: n, unit: "month" };
    if (k === "punch" && n > 1 && q.sq !== "tog") return { n: Math.min(12, n), unit: "month" };
    if (M > 1 && q.sq !== "tog" && ["toscale", "height", "vitals", "layers", "rose", "bartab", "abacus", "skyline", "domino", "pins", "glow"].indexOf(k) >= 0) return { n: M, unit: "stage" };
    return { n: 0, unit: "" };
  }
  function weatherOf(F) {
    var S = series(F, 12); if (S.by !== "month" || S.v.length < 2) return null;
    return S.v.map(function (v, j) { var b = j ? S.v[j - 1] : null, d = b == null ? null : b ? (v - b) / Math.abs(b) : v > 0 ? 1 : v < 0 ? -1 : 0; return { n: S.names[j], s: S.s[j], v: v, d: d == null ? null : r3(d), w: d == null ? "cloud" : d > SUNW ? "sun" : d < -SUNW ? "rain" : "cloud" }; });
  }
  function signalOf(q, F) { var V = Math.max(0, F.all.v), tg = target(q, F); return { v: V, s: F.all.s, tg: tg, ts: V > 0 ? figure(F.all.s, V, tg) : String(tg), f: tg > 0 ? r3(Math.min(1, V / tg)) : 0, n: tg > 0 ? Math.round(5 * Math.min(1, V / tg)) : 0 }; }
  function rebalOf(F) {
    var L = F.rows.slice(0, 6); if (L.length < 2) return null; var n = Math.max(1, F.months.length);
    var sh = []; for (var j = 0; j < n; j++) { var tot = F.rows.concat(F.out || []).reduce(function (a, r) { return a + Math.max(0, r.v[j] || 0); }, 0); sh.push(L.map(function (r) { return tot > 0 ? r3(Math.max(0, r.v[j] || 0) / tot) : 0; })); }
    return { list: L.map(function (r) { return r.n; }), sh: sh, n: n };
  }
  function tallyOf(F) { var V = Math.max(0, F.all.v); if (!(V > 0)) return null; var unit = V <= TALLY && Math.abs(V - Math.round(V)) < 1e-9, per = unit ? 1 : nice(V / TALLYN); return { per: per, ps: figure(F.all.s, V, per), n: Math.max(1, Math.round(V / per)), s: F.all.s, unit: unit }; }
  function lapOf(q, F) { var V = Math.max(0, F.all.v); if (!(V > 0)) return null; var lap = q && q.tg > 0 ? q.tg : nice(V / 3); return { lap: lap, ls: figure(F.all.s, V, lap), laps: r3(V / lap), s: F.all.s }; }
  function streakOf(q, F) {
    var S = series(F, 12); if (S.by !== "month" || S.v.length < 2) return null; var tg = q && q.tg > 0 ? q.tg : 0;
    var on = S.v.map(function (v, j) { return tg ? v >= tg : j > 0 && v > S.v[j - 1]; }), run = 0, best = 0, cur = 0;
    on.forEach(function (o) { cur = o ? cur + 1 : 0; if (cur > best) best = cur; }); for (var j = on.length - 1; j >= 0 && on[j]; j--) run++;
    return { on: on, run: run, best: best, names: S.names, by: tg ? "target" : "rise", tg: tg };
  }
  function swarmOf(F) {
    var D = []; F.rows.slice(0, 8).forEach(function (r, i) { (F.months.length > 1 ? r.v.slice(-12) : [whole(r)]).forEach(function (v, j) { if (!(v < 0) && (F.months.length < 2 || r.s[Math.max(0, r.s.length - 12) + j] !== NONE)) D.push({ m: r.n, i: i, j: j, v: v || 0 }); }); });      // a dot stands for a figure from nothing up: one below zero or none at all has no place on its line, and is said
    if (D.length < 3) return null; var mx = Math.max.apply(null, D.map(function (d) { return d.v; }).concat([1e-9])), r = Math.max(0.006, Math.min(0.03, 0.7 / D.length)), put = [];
    D.slice().sort(function (a, b) { return a.v - b.v || a.i - b.i || a.j - b.j; }).forEach(function (d) {
      d.x = r3(d.v / mx); var y = 0, s = 0; while (put.some(function (o) { return Math.abs(o.x - d.x) < 2 * r && Math.abs(o.y - y) < 2; }) && s < 60) { s++; y = (s % 2 ? 1 : -1) * Math.ceil(s / 2) * 2; } d.y = y; put.push(d); });
    var span = Math.max.apply(null, D.map(function (d) { return Math.abs(d.y); }).concat([1])); return { dots: D, r: r, span: span, max: mx };
  }
  var WLD18 = {
    // side by side to scale: a square a member, each as large (in area) as its figure, growing in one after another
    toscale: function (q, F, t, g, out) {
      head(g, out, ""); var L = bigFirst(F, 6).list; if (L.length < 2) { why(g, out, "Side by side needs a grouping's figures."); return; }
      var N = L.length, z = Math.max(7, g.z * 0.85), gp = g.bw * 0.03 * g.gx, mx = L[0].v || 1e-9, base = g.y0 + g.bh - z * 1.4, H = g.bh - z * 3.2, S = L.map(function (x) { return Math.sqrt(x.v / mx); }), sum = S.reduce(function (a, b) { return a + b; }, 0);
      var u = Math.min(H, (g.bw - gp * (N - 1)) / sum), x = g.x0 + (g.bw - u * sum - gp * (N - 1)) / 2;
      L.forEach(function (m, i) { var p = seqk(q, t.k, i, N, 0.5), s = u * S[i], ss = s * p; g.m = m.n;
        if (ss > 0.5) out.push({ i: "s" + i, t: "rect", x: x + (s - ss) / 2, y: base - ss, w: ss, h: ss, r: q.rd === "rnd" ? ss * 0.2 : q.rd === "sq" ? 0 : ss * 0.04, c: hue(q, i) });
        if (fvOn(q)) out.push({ i: "v" + i, t: "text", x: x + s / 2, y: base - ss - z * 0.6, v: m.s, z: z * 0.9, a: "m", c: "text", b: 1, o: p });
        if (nmOn(q)) out.push({ i: "n" + i, t: "text", x: x + s / 2, y: base + z * 0.75, v: cut(m.n, Math.max(3, (s + gp) / (z * 0.56))), z: z * 0.85, a: "m", c: "mute" });
        x += s + gp; });
      g.m = null; out.push({ i: "gr", t: "path", d: poly([[g.x0, base], [g.x0 + g.bw, base]]), c: "text", sw: 1, o: 0.35 });
    },
    // one becomes many: the whole as one circle, which splits into a circle a member, each as large as its share
    many: function (q, F, t, g, out) {
      head(g, out, ""); var P = bigFirst(F, 6), L = P.list; if (L.length < 2 || !(P.sum > 0)) { why(g, out, "One becomes many needs a grouping's figures."); return; }
      var k = lit(t.k, t.flat), z = Math.max(7, g.z * 0.85), N = L.length, sS = L.reduce(function (a, x) { return a + 2 * Math.sqrt(x.v / P.sum); }, 0), R0 = Math.min(g.bh * 0.4, g.bw * 0.22, g.bw * 0.8 / sS), cy = g.y0 + (g.bh - z * 2.4) / 2 + z * 0.3, cx = g.x0 + g.bw / 2;
      var a = soft(c01(k / 0.3)), sp = soft(c01((k - 0.3) / 0.7)), rs = L.map(function (x) { return R0 * Math.sqrt(x.v / P.sum); }), gp = (g.bw - rs.reduce(function (s, r) { return s + 2 * r; }, 0)) / (N + 1), x = g.x0 + gp;
      out.push({ i: "wh", t: "dot", x: cx, y: cy, r: R0, c: "track", o: r3(0.6 * (1 - sp)) });
      if (sp < 1) out.push({ i: "one", t: "dot", x: cx, y: cy, r: R0 * a, c: "brand", o: r3(1 - sp) });
      if (sp < 1 && fvOn(q)) out.push({ i: "all", t: "text", x: cx, y: cy, v: F.all.s, z: Math.min(z * 1.5, R0 * 0.5), a: "m", c: "white", b: 1, o: r3(a * (1 - sp)) });
      L.forEach(function (m, i) { var tx = x + rs[i]; x += 2 * rs[i] + gp; if (sp <= 0) return; g.m = m.n; var px = lerp(cx, tx, sp);
        out.push({ i: "c" + i, t: "dot", x: px, y: cy, r: rs[i], c: hue(q, i) });
        if (fvOn(q)) out.push({ i: "p" + i, t: "text", x: px, y: cy + R0 * 0.62 + z * 0.4, v: Math.round(m.v / P.sum * 100) + "%", z: z * 0.9, a: "m", c: "text", b: 1, o: sp });
        if (nmOn(q)) out.push({ i: "n" + i, t: "text", x: px, y: cy + R0 * 0.62 + z * 1.6, v: cut(m.n, Math.max(3, (2 * rs[i] + gp) / (z * 0.56))), z: z * 0.85, a: "m", c: "mute", o: sp }); });
      g.m = null;
    },
    // a height chart: a figure a member standing against a ruler, rising to its height
    height: function (q, F, t, g, out) {
      head(g, out, ""); var L = parts(F, 6).list; if (L.length < 2) { why(g, out, "A height chart needs a grouping's figures."); return; }
      var N = L.length, z = Math.max(7, g.z * 0.85), top = nice(Math.max.apply(null, L.map(function (x) { return x.v; }).concat([1e-9]))), base = g.y0 + g.bh - z * 1.4, H = g.bh - z * 2.8, rw = z * 3.4, cw = (g.bw - rw) / N, rx = g.x0 + rw;
      for (var j = 0; j <= 4; j++) { var y = base - H * j / 4; out.push({ i: "rg" + j, t: "path", d: poly([[rx, y], [g.x0 + g.bw, y]]), c: "text", sw: 1, o: j ? 0.12 : 0.4 });
        out.push({ i: "rv" + j, t: "text", x: rx - z * 0.4, y: y, v: j ? like0(L, top * j / 4) : "0", z: z * 0.8, a: "r", c: "mute" }); }
      L.forEach(function (m, i) { var p = seqk(q, t.k, i, N, 0.5), h = H * m.v / top * p, cx = rx + (i + 0.5) * cw, bw = Math.min(cw * 0.34, Math.max(3, h * 0.3)), hr = Math.min(bw * 0.55, h * 0.12); g.m = m.n;
        if (h > 1) { out.push({ i: "b" + i, t: "rect", x: cx - bw / 2, y: base - h + hr * 2.2, w: bw, h: Math.max(0, h - hr * 2.2), r: bw * 0.35, c: hue(q, i) }); out.push({ i: "h" + i, t: "dot", x: cx, y: base - h + hr, r: hr, c: hue(q, i) }); }
        if (fvOn(q)) out.push({ i: "v" + i, t: "text", x: cx, y: base - h - z * 0.6, v: m.s, z: z * 0.9, a: "m", c: "text", b: 1, o: p });
        if (nmOn(q)) out.push({ i: "n" + i, t: "text", x: cx, y: base + z * 0.75, v: cut(m.n, cw / (z * 0.56)), z: z * 0.85, a: "m", c: "mute" }); });
      g.m = null;
    },
    // a week of petals: a petal a month (the last seven) round a flower, each opening to its figure in turn
    petals: function (q, F, t, g, out) {
      head(g, out, ""); var S = series(F, 7); if (S.v.length < 2) { why(g, out, "Petals need months or a grouping."); return; }
      var N = S.v.length, z = Math.max(7, g.z * 0.85), R = Math.max(12, Math.min(g.bh / 2 - z * 1.1, g.bw / 2 - z * 3.5)), cx = g.x0 + g.bw / 2, cy = g.y0 + g.bh / 2, mx = Math.max.apply(null, S.v.concat([1e-9])), w0 = Math.min(R * 0.6, 2 * Math.PI * R * 0.55 / N);
      S.v.forEach(function (v, j) { var p = seqk(q, t.k, j, N, 0.45), a = -Math.PI / 2 + 2 * Math.PI * j / N, l = R * (0.3 + 0.7 * Math.max(0, v) / mx) * p, c = j === N - 1 ? "brand" : "deep";
        if (l > 0.5) { var pp = petal(cx, cy, a, l, w0 * Math.max(0.2, p)); out.push({ i: "p" + j, t: "path", d: poly(pp) + "Z", fl: 1, c: c, o: r3(0.35 + 0.55 * Math.max(0, v) / mx) }); out.push({ i: "e" + j, t: "path", d: poly(pp), c: c, sw: Math.max(0.8, g.tk), o: 0.9 }); }
        var ca = Math.cos(a), lx = cx + ca * (R + z * 0.9), ly = cy + Math.sin(a) * (R + z * 0.9);
        out.push({ i: "n" + j, t: "text", x: lx, y: ly - (fvOn(q) ? z * 0.5 : 0), v: cut(S.names[j], 8), z: z * 0.85, a: ca > 0.25 ? "l" : ca < -0.25 ? "r" : "m", c: "mute" });
        if (fvOn(q)) out.push({ i: "v" + j, t: "text", x: lx, y: ly + z * 0.55, v: S.s[j], z: z * 0.85, a: ca > 0.25 ? "l" : ca < -0.25 ? "r" : "m", c: "text", b: 1, o: p }); });
      out.push({ i: "c", t: "dot", x: cx, y: cy, r: Math.max(3, R * 0.13), c: "ground", s: "brand", sw: 1.5 });
    },
    // a weather strip: sun, cloud or rain for each month, by how it moved on the month before (`weatherOf`)
    weather: function (q, F, t, g, out) {
      head(g, out, ""); var L = weatherOf(F); if (!L) { why(g, out, "A weather strip needs two months or more."); return; }
      var N = L.length, z = Math.max(7, Math.min(g.z * 0.85, g.bw / N * 0.3)), cw = g.bw / N, s = Math.max(8, Math.min(cw * 0.7, g.bh - z * 4.4)), y = g.y0 + z * 1.2 + Math.max(0, (g.bh - z * 4.4 - s) / 2);
      L.forEach(function (x, j) { var p = seqk(q, t.k, j, N, 0.4), cx = g.x0 + (j + 0.5) * cw, cy = y + s / 2, o = r3(p);
        if (x.w === "sun") { out.push({ i: "s" + j, t: "dot", x: cx, y: cy, r: s * 0.24 * Math.max(0.2, p), c: "brand", o: o }); for (var a = 0; a < 8; a++) { var an = a * Math.PI / 4; out.push({ i: "r" + j + "_" + a, t: "path", d: poly([[cx + Math.cos(an) * s * 0.33, cy + Math.sin(an) * s * 0.33], [cx + Math.cos(an) * s * 0.46, cy + Math.sin(an) * s * 0.46]]), c: "brand", sw: Math.max(1, s * 0.05), cap: 1, o: o }); } }
        else { out.push({ i: "k" + j, t: "icon", nm: "cloud", x: cx - s / 2, y: cy - s / 2 - (x.w === "rain" ? s * 0.12 : 0), s: s, c: x.w === "rain" ? "deep" : "mute", o: o });
          if (x.w === "rain") for (var d = 0; d < 3; d++) out.push({ i: "d" + j + "_" + d, t: "path", d: poly([[cx - s * 0.18 + d * s * 0.18, cy + s * 0.3], [cx - s * 0.24 + d * s * 0.18, cy + s * 0.46]]), c: "brand", sw: Math.max(1, s * 0.05), cap: 1, o: o }); }
        out.push({ i: "n" + j, t: "text", x: cx, y: y + s + z * 0.9, v: cut(x.n, cw / (z * 0.56)), z: z * 0.85, a: "m", c: "mute" });
        if (fvOn(q)) out.push({ i: "v" + j, t: "text", x: cx, y: y + s + z * 2.2, v: x.s, z: z * 0.9, a: "m", c: "text", b: 1, o: o });
        if (x.d != null && fvOn(q)) out.push({ i: "c" + j, t: "text", x: cx, y: g.y0 + z * 0.2, v: (x.d > 0 ? "+" : x.d < 0 ? "−" : "") + Math.abs(Math.round(x.d * 100)) + "%", z: z * 0.8, y: y - z * 0.9, a: "m", c: x.w === "rain" ? "bad" : x.w === "sun" ? "ok" : "mute", o: o }); });
    },
    // sun across the quarter: the latest three months; the sun crosses them, as high as each month's figure, and each is said as it passes
    sunq: function (q, F, t, g, out) {
      head(g, out, ""); var S = series(F, 3); if (S.by !== "month" || S.v.length < 2) { why(g, out, "Sun across the quarter needs two months or more."); return; }
      var N = S.v.length, k = upTo(t.k, t.flat), z = Math.max(7, g.z * 0.85), gy = g.y0 + g.bh - z * 1.6, top = g.y0 + z * 1.6, mx = Math.max.apply(null, S.v.concat([1e-9])), cw = g.bw / N;
      var P2 = S.v.map(function (v, j) { return [g.x0 + (j + 0.5) * cw, gy - (gy - top) * (0.2 + 0.8 * Math.max(0, v) / mx)]; }), way = [[g.x0, gy]].concat(P2, [[g.x0 + g.bw, gy]]), dense = [];
      for (var s2 = 0; s2 < way.length - 1; s2++) for (var u = 0; u < 8; u++) dense.push([lerp(way[s2][0], way[s2 + 1][0], u / 8), lerp(way[s2][1], way[s2 + 1][1], u / 8)]); dense.push(way[way.length - 1]);
      out.push({ i: "sky", t: "path", d: poly(dense), c: "mute", sw: 1, dash: 1, o: 0.6 });
      out.push({ i: "gr", t: "path", d: poly([[g.x0, gy], [g.x0 + g.bw, gy]]), c: "text", sw: 1, o: 0.4 });
      var to = dense.slice(0, dense.length - 8), at = along(to, k), sp = at[at.length - 1], r = Math.max(4, Math.min(g.u * 0.06, cw * 0.14));      // it rises over the first month's ground and stops over the latest month
      out.push({ i: "sun", t: "dot", x: sp[0], y: sp[1], r: r, c: "brand" });
      for (var a = 0; a < 8; a++) { var an = a * Math.PI / 4; out.push({ i: "ry" + a, t: "path", d: poly([[sp[0] + Math.cos(an) * r * 1.35, sp[1] + Math.sin(an) * r * 1.35], [sp[0] + Math.cos(an) * r * 1.8, sp[1] + Math.sin(an) * r * 1.8]]), c: "brand", sw: Math.max(1, r * 0.2 * g.tk), cap: 1 }); }
      P2.forEach(function (pt, j) { var on = sp[0] >= pt[0] - 0.5 ? 1 : 0;
        out.push({ i: "m" + j, t: "dot", x: pt[0], y: pt[1], r: Math.max(2, r * 0.3), c: "text", o: on ? 0.8 : 0.25 });
        if (fvOn(q)) out.push({ i: "v" + j, t: "text", x: pt[0], y: pt[1] - r * 2.2, v: S.s[j], z: z * 0.9, a: "m", c: "text", b: 1, o: on });
        out.push({ i: "n" + j, t: "text", x: pt[0], y: gy + z * 0.8, v: cut(S.names[j], cw / (z * 0.56)), z: z * 0.85, a: "m", c: "mute" }); });
    },
    // a timeline that zooms: the whole line drawn, then the view closes in on the latest quarter, the months spreading out
    zoomtl: function (q, F, t, g, out) {
      var n = F.months.length; if (n < 2) { head(g, out, ""); why(g, out, "A timeline that zooms needs two months or more."); return; }
      var k = lit(t.k, t.flat), z = Math.max(7, g.z * 0.85), dr = c01(k / 0.45), zm = t.flat ? 1 : soft(c01((k - 0.5) / 0.5)), lo0 = Math.max(0, n - (n > 4 ? 3 : 2)), lo = lerp(0, lo0, zm), hi = n - 1, v = F.tot.v;
      head(g, out, (F.names[Math.ceil(lo - 1e-6)] || "") + "–" + (F.names[hi] || ""));
      var mn = Math.min.apply(null, v.concat([0])), mx = Math.max.apply(null, v.concat([1e-9])), gy = g.y0 + g.bh - z * 1.5, H = g.bh - z * 3, X = function (j) { return g.x0 + g.bw * (j - lo) / Math.max(1e-6, hi - lo); }, Y = function (x) { return gy - H * (x - mn) / Math.max(1e-9, mx - mn); }; H = Math.max(4, H - z);
      var pts = v.map(function (x, j) { return [X(j), Y(x)]; }), drawn = t.flat ? pts.slice(lo0) : along(pts, dr);
      if (!t.flat) out.push({ i: "Z", t: "clip", x: g.x0 - 2, y: g.y0, w: g.bw + 4, h: g.bh });
      if (zm < 1 && !t.flat) out.push({ i: "qb", t: "rect", g: "Z", x: X(lo0), y: g.y0 + z * 0.4, w: Math.max(0, X(hi) - X(lo0)), h: gy - g.y0 - z * 0.4, c: "track", o: r3(0.6 * c01(k / 0.5)) });
      out.push({ i: "ln", t: "path", g: t.flat ? undefined : "Z", d: poly(drawn), c: "brand", sw: Math.max(1.2, g.u * 0.008 * g.tk), cap: 1 });
      v.forEach(function (x, j) { var vis = j >= Math.floor(lo) - 1 && (t.flat ? j >= lo0 : j <= dr * (n - 1) + 1e-6); if (!vis) return; var near = j >= lo0;
        out.push({ i: "d" + j, t: "dot", g: t.flat ? undefined : "Z", x: X(j), y: Y(x), r: Math.max(1.5, g.u * (near ? 0.012 : 0.007) * (0.6 + 0.4 * zm)), c: "brand" });
        if (near && zm > 0.6 && fvOn(q)) out.push({ i: "v" + j, t: "text", x: X(j), y: Y(x) - z * 0.9, v: F.tot.s[j], z: z * 0.9, a: j === lo0 ? "l" : j === hi ? "r" : "m", c: "text", b: 1, o: r3((zm - 0.6) / 0.4) }); });
      var every = Math.max(1, Math.ceil((hi - lo + 1) * z * 2.4 / g.bw));
      F.names.forEach(function (nm, j) { if (j < Math.ceil(lo) || (j - Math.ceil(lo)) % every) return; out.push({ i: "mo" + j, t: "text", x: X(j), y: gy + z * 0.8, v: cut(nm, 8), z: z * 0.85, a: "m", c: "mute" }); });
    },
    // a wall of vital signs: a small card a member, its figure and its months' line drawn in, one card after another (made for a tile)
    vitals: function (q, F, t, g, out) {
      head(g, out, ""); var L = F.rows.slice(0, 6); if (L.length < 2) { why(g, out, "Vital signs need a grouping's figures."); return; }
      var N = L.length, cols = N > 4 ? 3 : 2, rows = Math.ceil(N / cols), gp = Math.max(3, g.u * 0.02 * g.gx), cw = (g.bw - gp * (cols - 1)) / cols, ch = (g.bh - gp * (rows - 1)) / rows, z = Math.max(7, Math.min(g.z * 0.85, ch * 0.2)), n = F.months.length;
      L.forEach(function (r, i) { var p = seqk(q, t.k, i, N, 0.5), x = g.x0 + (i % cols) * (cw + gp), y = g.y0 + Math.floor(i / cols) * (ch + gp), rr = q.rd === "sq" ? 0 : q.rd === "rnd" ? ch * 0.2 : ch * 0.08; g.m = r.n;
        out.push({ i: "c" + i, t: "rect", x: x, y: y, w: cw, h: ch, r: rr, c: "track", o: r3(0.4 + 0.6 * p) });
        if (nmOn(q)) out.push({ i: "n" + i, t: "text", x: x + z * 0.6, y: y + z * 0.9, v: cut(r.n, cw / (z * 0.56) - 1), z: z * 0.85, a: "l", c: "mute" });
        if (fvOn(q)) out.push({ i: "v" + i, t: "text", x: x + z * 0.6, y: y + z * 2.3, v: n > 1 ? r.s[n - 1] : wsay(r), z: z * 1.25, a: "l", c: "text", b: 1, o: p });
        if (n > 1) { var mn = Math.min.apply(null, r.v), mx = Math.max.apply(null, r.v), sy = y + z * 3.4, sh = Math.max(4, ch - z * 3.9), pts = r.v.map(function (v, j) { return [x + z * 0.6 + (cw - z * 1.2) * j / (n - 1), sy + sh - sh * (mx > mn ? (v - mn) / (mx - mn) : 0.5)]; }), dr = along(pts, p);
          out.push({ i: "l" + i, t: "path", d: poly(dr), c: hue(q, i), sw: Math.max(1, g.tk * 1.2), cap: 1 }); var e = dr[dr.length - 1]; out.push({ i: "e" + i, t: "dot", x: e[0], y: e[1], r: Math.max(1.5, z * 0.22), c: hue(q, i) }); } });
      g.m = null;
    },
    // signal bars: five bars rising in height, lit one after another to the figure's share of its target (`signalOf`)
    signal: function (q, F, t, g, out) {
      head(g, out, ""); var A = signalOf(q, F); if (!(A.tg > 0) || !(A.v > 0)) { why(g, out, "Signal bars need a figure."); return; }
      var k = lit(t.k, t.flat), z = g.z, s = Math.min(g.bh, g.bw * 0.5), bw = s / 5 * 0.72, x0 = g.x0, base = g.y0 + (g.bh + s) / 2, on = k * A.n;
      for (var j = 0; j < 5; j++) { var h = s * (j + 1) / 5, x = x0 + j * s / 5, f = c01(on - j);
        out.push({ i: "b" + j, t: "rect", x: x, y: base - h, w: bw, h: h, r: q.rd === "sq" ? 0 : bw * 0.2, c: "track" });
        if (f > 0.01) out.push({ i: "f" + j, t: "rect", x: x, y: base - h, w: bw, h: h, r: q.rd === "sq" ? 0 : bw * 0.2, c: "brand", o: r3(f) }); }
      var lx = x0 + s + g.p, zz = Math.max(9, Math.min(s * 0.3, (g.x0 + g.bw - lx) / 4 / 0.6));
      out.push({ i: "fig", t: "text", x: lx, y: base - s * 0.62, v: String(Math.round(k * A.n)) + " / 5", z: zz, a: "l", c: "text", b: 1 });
      if (fvOn(q)) out.push({ i: "of", t: "text", x: lx, y: base - s * 0.62 + zz * 1.1, v: A.s + "  /  " + A.ts, z: z * 0.9, a: "l", c: "mute" });
    }
  };
  var WLD19 = {
    // layers that pile up: a layer a member over the months, each rising onto those under it in turn
    layers: function (q, F, t, g, out) {
      head(g, out, ""); var L = F.rows.slice(0, 6), n = F.months.length; if (L.length < 2 || n < 2) { why(g, out, "Layers need months and a grouping."); return; }
      var z = Math.max(7, g.z * 0.85), lw = Math.min(g.bw * 0.22, z * 7), aw = g.bw - lw, gy = g.y0 + g.bh - z * 1.4, H = g.bh - z * 2.2, X = function (j) { return g.x0 + aw * j / (n - 1); };
      var tot = []; for (var j = 0; j < n; j++) tot.push(L.reduce(function (a, r) { return a + Math.max(0, r.v[j] || 0); }, 0)); var mx = Math.max.apply(null, tot.concat([1e-9])), cum = tot.map(function () { return 0; });
      L.forEach(function (r, i) { var p = seqk(q, t.k, i, L.length, 0.5), lo = cum.slice(), hi = cum.map(function (c, j) { return c + Math.max(0, r.v[j] || 0) * p; }); cum = cum.map(function (c, j) { return c + Math.max(0, r.v[j] || 0) * p; }); g.m = r.n;
        var top = hi.map(function (v, j) { return [X(j), gy - H * v / mx]; }), bot = lo.map(function (v, j) { return [X(j), gy - H * v / mx]; }).reverse();
        if (p > 0.01) { out.push({ i: "a" + i, t: "path", d: poly(top.concat(bot)) + "Z", fl: 1, c: hue(q, i), o: 0.8 }); out.push({ i: "l" + i, t: "path", d: poly(top), c: hue(q, i), sw: Math.max(1, g.tk) }); }
        var my = (top[n - 1][1] + bot[0][1]) / 2; if (nmOn(q) && p >= 0.99 && bot[0][1] - top[n - 1][1] > z * 0.9) out.push({ i: "n" + i, t: "text", x: X(n - 1) + z * 0.5, y: my, v: cut(r.n, lw / (z * 0.56)), z: z * 0.85, a: "l", c: "text" }); });
      g.m = null; ticks(g, out, { names: F.names }, F.months.map(function (_, j) { return X(j); }), gy + z * 0.8, z * 0.85);
      if (fvOn(q)) out.push({ i: "tot", t: "text", x: X(n - 1), y: g.y0 + z * 0.2, v: F.tot.s[n - 1], z: z * 0.9, a: "r", c: "text", b: 1, o: r3(c01(lit(t.k, t.flat))) });
    },
    // shares that rebalance: one bar of the whole, its members' shares moving month by month; the first month stands faint above
    rebal: function (q, F, t, g, out) {
      head(g, out, ""); var R = rebalOf(F); if (!R) { why(g, out, "Shares need a grouping's figures."); return; }
      var pl = place(F, t.k), e = soft(pl.f), z = Math.max(7, g.z * 0.85), bh = Math.max(z * 2, g.bh * 0.3), y0 = g.y0 + z * 1.8, y1 = y0 + bh + z * 1.6, nw = z * 3.6, bw = g.bw - nw;
      var cur = R.list.map(function (_, i) { return R.n < 2 ? R.sh[0][i] : lerp(R.sh[pl.i][i], R.sh[Math.min(R.n - 1, pl.i + 1)][i], e); }), j = R.n < 2 ? 0 : pl.near;
      [[R.sh[0], y0, 0.35, F.names[0] || ""], [cur, y1, 1, F.names[j] || ""]].forEach(function (b, s) { var x = g.x0 + nw;
        out.push({ i: "m" + s, t: "text", x: g.x0, y: b[1] + bh / 2, v: cut(b[3], 6), z: z * 0.9, a: "l", c: s ? "text" : "mute", b: s });
        b[0].forEach(function (f, i) { var w = bw * f; g.m = R.list[i];
          if (w > 0.3) out.push({ i: "s" + s + "_" + i, t: "rect", x: x, y: b[1], w: Math.max(0, w - 1), h: bh, r: i === 0 || i === b[0].length - 1 ? bh * 0.12 : 0, c: hue(q, i), o: b[2] });
          if (s && fvOn(q) && w > z * 2.6) out.push({ i: "p" + i, t: "text", x: x + w / 2, y: b[1] + bh / 2, v: Math.round(f * 100) + "%", z: z * 0.9, a: "m", c: onInk(q), b: 1 });
          if (s && nmOn(q) && w > z * 2) out.push({ i: "n" + i, t: "text", x: x + w / 2, y: b[1] + bh + z * 0.8, v: cut(R.list[i], w / (z * 0.56)), z: z * 0.8, a: "m", c: "mute" });
          x += w; }); g.m = null; });
    },
    // a rose that blooms: a petal a member round a centre, each as long (in area) as its figure, opening one after another
    rose: function (q, F, t, g, out) {
      head(g, out, ""); var L = parts(F, 8).list; if (L.length < 2) { why(g, out, "A rose needs a grouping's figures."); return; }
      var N = L.length, z = Math.max(7, g.z * 0.85), R = Math.max(12, Math.min(g.bh / 2 - z * 1.1, g.bw / 2 - z * 4)), cx = g.x0 + g.bw / 2, cy = g.y0 + g.bh / 2, mx = Math.max.apply(null, L.map(function (x) { return x.v; }).concat([1e-9])), da = 2 * Math.PI / N, gp = da * 0.04 * g.gx;
      for (var c = 1; c <= 3; c++) out.push({ i: "g" + c, t: "path", d: poly(oval(cx, cy, R * c / 3, R * c / 3, 48)), c: "text", sw: 0.8, o: 0.12 });
      L.forEach(function (m, i) { var p = seqk(q, t.k, i, N, 0.45), a0 = -Math.PI / 2 + i * da + gp, a1 = a0 + da - 2 * gp, r = R * Math.sqrt(m.v / mx) * p; g.m = m.n;
        if (r > 0.5) { var o = [[cx, cy]].concat(arcPts(cx, cy, r, a0, a1), [[cx, cy]]); out.push({ i: "w" + i, t: "path", d: poly(o) + "Z", fl: 1, c: hue(q, i), o: 0.85 }); out.push({ i: "o" + i, t: "path", d: poly(o), c: hue(q, i), sw: Math.max(0.8, g.tk) }); }
        var md = (a0 + a1) / 2, ca = Math.cos(md), lx = cx + ca * (R + z * 0.8), ly = cy + Math.sin(md) * (R + z * 0.8), al = ca > 0.25 ? "l" : ca < -0.25 ? "r" : "m";
        if (nmOn(q)) out.push({ i: "n" + i, t: "text", x: lx, y: ly - (fvOn(q) ? z * 0.5 : 0), v: cut(m.n, 12), z: z * 0.85, a: al, c: "mute" });
        if (fvOn(q)) out.push({ i: "v" + i, t: "text", x: lx, y: ly + z * 0.55, v: m.s, z: z * 0.85, a: al, c: "text", b: 1, o: p }); });
      g.m = null;
    },
    // bars inside a table: a row a member, its name, its figure and a bar growing to its figure, one row after another
    bartab: function (q, F, t, g, out) {
      head(g, out, ""); var L = parts(F, 8).list; if (L.length < 2) { why(g, out, "A table needs a grouping's figures."); return; }
      var N = L.length, z = Math.max(7, Math.min(g.z * 0.85, g.bh / (N + 1) * 0.55)), rh = g.bh / (N + 1), nw = Math.min(g.bw * 0.32, z * 9), vw = z * 5, bx = g.x0 + nw + vw, bw = g.bw - nw - vw, mx = Math.max.apply(null, L.map(function (x) { return x.v; }).concat([1e-9]));
      out.push({ i: "hn", t: "text", x: g.x0, y: g.y0 + rh / 2, v: cut(F.by || "", nw / (z * 0.56)), z: z * 0.85, a: "l", c: "mute", b: 1 });
      out.push({ i: "hv", t: "text", x: g.x0 + nw + vw - z * 0.6, y: g.y0 + rh / 2, v: cut(F.m || "", vw / (z * 0.5)), z: z * 0.85, a: "r", c: "mute", b: 1 });
      out.push({ i: "hl", t: "path", d: poly([[g.x0, g.y0 + rh], [g.x0 + g.bw, g.y0 + rh]]), c: "text", sw: 1, o: 0.35 });
      L.forEach(function (m, i) { var p = seqk(q, t.k, i, N, 0.5), y = g.y0 + rh * (i + 1), bh = rh * 0.5 * g.gf; g.m = m.n;
        if (i % 2) out.push({ i: "z" + i, t: "rect", x: g.x0, y: y, w: g.bw, h: rh, c: "track", o: 0.5 });
        out.push({ i: "n" + i, t: "text", x: g.x0 + z * 0.3, y: y + rh / 2, v: cut(m.n, nw / (z * 0.56)), z: z, a: "l", c: "text" });
        if (fvOn(q)) out.push({ i: "v" + i, t: "text", x: g.x0 + nw + vw - z * 0.6, y: y + rh / 2, v: m.s, z: z, a: "r", c: "text", b: 1, o: r3(0.3 + 0.7 * p) });
        var w = bw * m.v / mx * p; if (w > 0.3) out.push({ i: "b" + i, t: "rect", x: bx, y: y + (rh - bh) / 2, w: w, h: bh, r: q.rd === "sq" ? 0 : q.rd === "rnd" ? bh / 2 : bh * 0.15, c: hue(q, i) }); });
      g.m = null;
    },
    // a swarm that settles: a dot for each member's figure each month; they start scattered and settle across by their value (`swarmOf`)
    swarm: function (q, F, t, g, out) {
      head(g, out, ""); var S = swarmOf(F); if (!S) { why(g, out, "A swarm needs three figures or more."); return; }
      var k = upTo(t.k, t.flat), z = Math.max(7, g.z * 0.85), ax = g.y0 + g.bh - z * 1.4, cy = g.y0 + (g.bh - z * 1.4) / 2, r = Math.max(2, Math.min(g.bw * S.r, (ax - g.y0 - z) / (S.span + 2) * 0.5)), X = function (f) { return g.x0 + r + (g.bw - 2 * r) * f; };
      out.push({ i: "ax", t: "path", d: poly([[g.x0, ax], [g.x0 + g.bw, ax]]), c: "text", sw: 1, o: 0.35 });
      out.push({ i: "a0", t: "text", x: g.x0, y: ax + z * 0.8, v: "0", z: z * 0.85, a: "l", c: "mute" });
      out.push({ i: "a1", t: "text", x: g.x0 + g.bw, y: ax + z * 0.8, v: like0(F.rows.map(function (r) { return { v: whole(r), s: wsay(r) }; }), S.max), z: z * 0.85, a: "r", c: "mute" });
      S.dots.forEach(function (d, i) { var sx = g.x0 + g.bw * (0.15 + 0.7 * rnd(i * 3 + 1)), sy = g.y0 + z + (ax - g.y0 - z * 2) * rnd(i * 3 + 2); g.m = d.m;
        out.push({ i: "d" + i, t: "dot", x: lerp(sx, X(d.x), k), y: lerp(sy, cy + d.y * r, k), r: r, c: hue(q, d.i), o: 0.85 }); });
      g.m = null;
    },
    // a punch card: a circle for each member and month, as large (in area) as its figure; the months punched in one after another
    punch: function (q, F, t, g, out) {
      head(g, out, ""); var L = F.rows.slice(0, 8), n = Math.min(12, F.months.length), a0 = F.months.length - n; if (L.length < 2 || n < 2) { why(g, out, "A punch card needs months and a grouping."); return; }
      var z = Math.max(7, Math.min(g.z * 0.85, g.bh / (L.length + 1) * 0.6)), nw = Math.min(g.bw * 0.24, z * 7), cw = (g.bw - nw) / n, rh = (g.bh - z * 1.4) / L.length, mx = Math.max.apply(null, L.map(function (r) { return Math.max.apply(null, r.v.slice(a0)); }).concat([1e-9])), R = Math.min(cw, rh) * 0.45;
      for (var j = 0; j < n; j++) out.push({ i: "m" + j, t: "text", x: g.x0 + nw + (j + 0.5) * cw, y: g.y0 + z * 0.5, v: cut(F.names[a0 + j], cw / (z * 0.56)), z: z * 0.8, a: "m", c: "mute" });
      L.forEach(function (r, i) { var y = g.y0 + z * 1.4 + (i + 0.5) * rh; g.m = r.n;
        if (nmOn(q)) out.push({ i: "n" + i, t: "text", x: g.x0, y: y, v: cut(r.n, nw / (z * 0.56)), z: z * 0.85, a: "l", c: "text" });
        for (var j2 = 0; j2 < n; j2++) { var p = seqk(q, t.k, j2, n, 0.4), v = Math.max(0, r.v[a0 + j2] || 0), rr = R * Math.sqrt(v / mx) * p; if (rr > 0.3) out.push({ i: "c" + i + "_" + j2, t: "dot", x: g.x0 + nw + (j2 + 0.5) * cw, y: y, r: rr, c: hue(q, i) }); } });
      g.m = null;
    }
  };
  var WLD20 = {
    // a shape that fills: one large icon (PORTAL.icons, the block's own `ic`) filling from the bottom to the figure's share of its target
    shapef: function (q, F, t, g, out) {
      head(g, out, ""); var A = signalOf(q, F); if (!(A.tg > 0) || !(A.v > 0)) { why(g, out, "A shape that fills needs a figure."); return; }
      var k = lit(t.k, t.flat), f = A.f * soft(k), s = Math.min(g.bh, g.bw * 0.55), x = g.x0, y = g.y0 + (g.bh - s) / 2, ic = q.ic || "user", z = g.z;
      out.push({ i: "bk", t: "icon", nm: ic, x: x, y: y, s: s, c: "track" });
      if (t.flat) out.push({ i: "bar", t: "rect", x: x, y: y + s + 2, w: s * A.f, h: Math.max(2, s * 0.04), c: "brand" });
      else if (f > 0.005) { out.push({ i: "SF", t: "clip", x: x - 2, y: y + s * (1 - f), w: s + 4, h: s * f + 2 }); out.push({ i: "fl", t: "icon", g: "SF", nm: ic, x: x, y: y, s: s, c: "brand" }); }
      var lx = x + s + g.p, zz = Math.max(9, Math.min(s * 0.32, (g.x0 + g.bw - lx) / 3.4 / 0.6));
      out.push({ i: "fig", t: "text", x: lx, y: y + s * 0.42, v: Math.round((t.flat ? A.f : f) * 100) + "%", z: zz, a: "l", c: "text", b: 1 });
      if (fvOn(q)) out.push({ i: "of", t: "text", x: lx, y: y + s * 0.42 + zz * 1.05, v: A.s + "  /  " + A.ts, z: z * 0.9, a: "l", c: "mute" });
    },
    // tally marks: the figure counted five marks at a time (`tallyOf`), a mark after another
    tally: function (q, F, t, g, out) {
      head(g, out, ""); var A = tallyOf(F); if (!A) { why(g, out, "Tally marks need a figure."); return; }
      var k = lit(t.k, t.flat), z = Math.max(7, g.z * 0.85), G5 = Math.ceil(A.n / 5), foot = z * 1.8, per = Math.max(1, Math.ceil(Math.sqrt(G5 * 2.2 * (g.bh - foot) / g.bw))), cols = Math.ceil(G5 / per), gw = g.bw / Math.max(cols, 4), gh = Math.min((g.bh - foot) / per, gw * 1.1), sh = gh * 0.7, st = gw * 0.16, shown = t.flat ? A.n : Math.floor(k * A.n + 1e-9), sw = Math.max(1, gw * 0.035 * g.tk);
      for (var m = 0; m < shown; m++) { var gi = Math.floor(m / 5), j = m % 5, cx = g.x0 + (gi % cols) * gw + gw * 0.12, cy = g.y0 + Math.floor(gi / cols) * gh + (gh - sh) / 2;
        out.push({ i: "m" + m, t: "path", d: j < 4 ? poly([[cx + j * st, cy], [cx + j * st, cy + sh]]) : poly([[cx - st * 0.4, cy + sh * 0.8], [cx + st * 3.4, cy + sh * 0.2]]), c: j < 4 ? "text" : "brand", sw: sw, cap: 1 }); }
      out.push({ i: "fig", t: "text", x: g.x0, y: g.y0 + g.bh - z * 0.6, v: A.unit ? String(shown) : A.s, z: z * 1.1, a: "l", c: "text", b: 1 });
      if (!A.unit) { out.push({ i: "pw", t: "text", x: g.x0 + g.bw - z * 4, y: g.y0 + g.bh - z * 0.6, v: "Each mark", z: z * 0.85, a: "r", c: "mute", tr: 1 }); out.push({ i: "pv", t: "text", x: g.x0 + g.bw, y: g.y0 + g.bh - z * 0.6, v: A.ps, z: z * 0.85, a: "r", c: "text", b: 1 }); }
    },
    // an abacus: a rod a member with ten beads; as many slide across as its figure's tenths of the largest's round number
    abacus: function (q, F, t, g, out) {
      head(g, out, ""); var L = parts(F, 6).list; if (L.length < 2) { why(g, out, "An abacus needs a grouping's figures."); return; }
      var N = L.length, z = Math.max(7, Math.min(g.z * 0.85, g.bh / N * 0.5)), top = nice(Math.max.apply(null, L.map(function (x) { return x.v; }).concat([1e-9]))), nw = Math.min(g.bw * 0.22, z * 7), vw = z * 4.4, x0 = g.x0 + nw, rw = g.bw - nw - vw, rh = g.bh / N, br = Math.max(2, Math.min(rh * 0.32, rw / 26));
      out.push({ i: "fr", t: "rect", x: x0 - br, y: g.y0, w: rw + br * 2, h: g.bh, r: q.rd === "sq" ? 0 : br, c: "text", ol: 1, sw: 1, o: 0.35 });
      L.forEach(function (m, i) { var p = seqk(q, t.k, i, N, 0.5), y = g.y0 + (i + 0.5) * rh, on = Math.round(10 * m.v / top); g.m = m.n;
        out.push({ i: "r" + i, t: "path", d: poly([[x0, y], [x0 + rw, y]]), c: "mute", sw: 1 });
        for (var b = 0; b < 10; b++) { var right = b >= 10 - on, xl = x0 + br * 1.1 + b * br * 2.05, xr = x0 + rw - br * 1.1 - (9 - b) * br * 2.05; out.push({ i: "b" + i + "_" + b, t: "dot", x: right ? lerp(xl, xr, p) : xl, y: y, r: br, c: right ? hue(q, i) : "track" }); }
        if (nmOn(q)) out.push({ i: "n" + i, t: "text", x: g.x0, y: y, v: cut(m.n, nw / (z * 0.56)), z: z * 0.9, a: "l", c: "text" });
        if (fvOn(q)) out.push({ i: "v" + i, t: "text", x: g.x0 + g.bw, y: y, v: m.s, z: z * 0.9, a: "r", c: "text", b: 1, o: p }); });
      g.m = null;
    },
    // a skyline: a building a member, rising to its figure one after another; its windows light once it stands
    skyline: function (q, F, t, g, out) {
      head(g, out, ""); var L = parts(F, 8).list; if (L.length < 2) { why(g, out, "A skyline needs a grouping's figures."); return; }
      var N = L.length, z = Math.max(7, g.z * 0.85), cw = g.bw / N, bw = cw * 0.78 * g.gf, gy = g.y0 + g.bh - z * 1.4, H = g.bh - z * 2.8, mx = Math.max.apply(null, L.map(function (x) { return x.v; }).concat([1e-9]));
      out.push({ i: "gr", t: "path", d: poly([[g.x0, gy], [g.x0 + g.bw, gy]]), c: "text", sw: 1, o: 0.5 });
      L.forEach(function (m, i) { var p = seqk(q, t.k, i, N, 0.5), h = H * m.v / mx * p, x = g.x0 + i * cw + (cw - bw) / 2; g.m = m.n;
        if (h > 0.5) out.push({ i: "b" + i, t: "rect", x: x, y: gy - h, w: bw, h: h, r: q.rd === "rnd" ? bw * 0.12 : 0, c: hue(q, i) });
        if (p >= 0.99 && !t.flat) { var ws = Math.max(2, bw * 0.16), cols = Math.max(1, Math.floor(bw / (ws * 2))), rws = Math.floor((h - ws) / (ws * 2)); for (var a = 0; a < rws && a < 12; a++) for (var c = 0; c < cols && c < 4; c++) if (rnd(i * 97 + a * 7 + c) > 0.45) out.push({ i: "w" + i + "_" + a + "_" + c, t: "rect", x: x + (bw - cols * ws * 2 + ws) / 2 + c * ws * 2, y: gy - h + ws + a * ws * 2, w: ws, h: ws, c: "ground", o: 0.75 }); }
        if (fvOn(q)) out.push({ i: "v" + i, t: "text", x: x + bw / 2, y: gy - h - z * 0.6, v: m.s, z: z * 0.85, a: "m", c: "text", b: 1, o: p });
        if (nmOn(q)) out.push({ i: "n" + i, t: "text", x: x + bw / 2, y: gy + z * 0.75, v: cut(m.n, cw / (z * 0.56)), z: z * 0.85, a: "m", c: "mute" }); });
      g.m = null;
    },
    // a mountain to climb: a climber goes up the path as far as the figure's share of its target; a flag at the top once it is reached
    climb: function (q, F, t, g, out) {
      head(g, out, ""); var A = signalOf(q, F); if (!(A.tg > 0) || !(A.v > 0)) { why(g, out, "A mountain to climb needs a figure."); return; }
      var k = upTo(t.k, t.flat), z = Math.max(7, g.z * 0.85), lw = Math.min(g.bw * 0.3, z * 9), mw = g.bw - lw, gy = g.y0 + g.bh - z * 0.4, top = g.y0 + z * 1.2, x0 = g.x0, sx = x0 + mw * 0.55;
      var hill = [[x0, gy], [x0 + mw * 0.18, gy - (gy - top) * 0.35], [x0 + mw * 0.3, gy - (gy - top) * 0.3], [sx, top], [x0 + mw * 0.72, gy - (gy - top) * 0.55], [x0 + mw * 0.82, gy - (gy - top) * 0.45], [x0 + mw, gy]];
      out.push({ i: "hl", t: "path", d: poly(hill) + "Z", fl: 1, c: "track" }); out.push({ i: "ho", t: "path", d: poly(hill), c: "mute", sw: Math.max(1, g.tk) });
      var way = [[x0 + mw * 0.04, gy - 2], [x0 + mw * 0.2, gy - (gy - top) * 0.3], [x0 + mw * 0.34, gy - (gy - top) * 0.36], [x0 + mw * 0.42, gy - (gy - top) * 0.62], [sx - mw * 0.04, gy - (gy - top) * 0.8], [sx, top]], dense = [];
      for (var s = 0; s < way.length - 1; s++) for (var u = 0; u < 6; u++) dense.push([lerp(way[s][0], way[s + 1][0], u / 6), lerp(way[s][1], way[s + 1][1], u / 6)]); dense.push(way[way.length - 1]);
      out.push({ i: "wy", t: "path", d: poly(dense), c: "text", sw: 1, dash: 1, o: 0.5 });
      var gone = along(dense, A.f * k), at = gone[gone.length - 1]; out.push({ i: "up", t: "path", d: poly(gone), c: "brand", sw: Math.max(1.5, g.u * 0.01 * g.tk), cap: 1 });
      out.push({ i: "cl", t: "dot", x: at[0], y: at[1], r: Math.max(3, g.u * 0.025), c: "brand", s: "ground", sw: 1.5 });
      var won = A.f >= 1 && k >= 0.999; out.push({ i: "fp", t: "path", d: poly([[sx, top], [sx, top - z * 1.6]]), c: "text", sw: 1.2, o: won ? 1 : 0.3 }); out.push({ i: "ff", t: "path", d: poly([[sx, top - z * 1.6], [sx + z * 1.1, top - z * 1.3], [sx, top - z]]) + "Z", fl: 1, c: won ? "brand" : "mute", o: won ? 1 : 0.3 });
      var lx = g.x0 + mw + g.p * 0.6, zz = Math.max(9, Math.min(g.bh * 0.24, (g.x0 + g.bw - lx) / 3 / 0.6));
      out.push({ i: "fig", t: "text", x: lx, y: g.y0 + g.bh * 0.45, v: Math.round(A.f * k * 100) + "%", z: zz, a: "l", c: "text", b: 1 });
      if (fvOn(q)) out.push({ i: "of", t: "text", x: lx, y: g.y0 + g.bh * 0.45 + zz * 1.05, v: A.s + "  /  " + A.ts, z: z * 0.9, a: "l", c: "mute" });
    },
    // levels reached: five levels, each a fifth of the target, lit from the first up to the level the figure reaches
    levels: function (q, F, t, g, out) {
      head(g, out, ""); var A = signalOf(q, F); if (!(A.tg > 0) || !(A.v > 0)) { why(g, out, "Levels need a figure."); return; }
      var k = lit(t.k, t.flat), z = Math.max(7, g.z * 0.85), lv = Math.floor(A.f * 5 + 1e-9), on = k * lv, lw = Math.min(g.bw * 0.4, z * 10), sw = g.bw - lw, rh = g.bh / 5, gp = rh * 0.16 * g.gx;
      for (var j = 0; j < 5; j++) { var y = g.y0 + g.bh - (j + 1) * rh, w = sw * (0.45 + 0.55 * (j + 1) / 5), x = g.x0 + (sw - w) / 2, f = c01(on - j), rr = q.rd === "sq" ? 0 : q.rd === "rnd" ? (rh - gp) / 2 : (rh - gp) * 0.15;
        out.push({ i: "l" + j, t: "rect", x: x, y: y + gp / 2, w: w, h: rh - gp, r: rr, c: "track" });
        if (f > 0.01) out.push({ i: "f" + j, t: "rect", x: x, y: y + gp / 2, w: w, h: rh - gp, r: rr, c: j === lv - 1 ? "brand" : "deep", o: r3(f) });
        out.push({ i: "n" + j, t: "text", x: x + w / 2, y: y + rh / 2, v: String(j + 1), z: Math.min(z, rh * 0.5), a: "m", c: f >= 0.5 ? onInk(q) : "mute", b: 1 }); }
      var lx = g.x0 + sw + g.p * 0.6, zz = Math.max(9, Math.min(g.bh * 0.3, (g.x0 + g.bw - lx) / 3 / 0.6));
      out.push({ i: "lw", t: "text", x: lx, y: g.y0 + g.bh * 0.3, v: "Level", z: z * 0.9, a: "l", c: "mute", tr: 1 });
      out.push({ i: "fig", t: "text", x: lx, y: g.y0 + g.bh * 0.3 + zz * 0.9, v: Math.round(on) + " / 5", z: zz, a: "l", c: "text", b: 1 });
      if (fvOn(q)) out.push({ i: "of", t: "text", x: lx, y: g.y0 + g.bh * 0.3 + zz * 1.9, v: A.s + "  /  " + A.ts, z: z * 0.85, a: "l", c: "mute" });
    },
    // badges that unlock: four badges, at a quarter, a half, three quarters and the whole of the target, unlocking in turn as it climbs
    badges: function (q, F, t, g, out) {
      head(g, out, ""); var A = signalOf(q, F); if (!(A.tg > 0) || !(A.v > 0)) { why(g, out, "Badges need a figure."); return; }
      var k = lit(t.k, t.flat), z = Math.max(7, g.z * 0.85), f = A.f * soft(k), cw = g.bw / 4, R = Math.max(6, Math.min(cw * 0.34, (g.bh - z * 4) / 2)), cy = g.y0 + R + z * 0.4;
      for (var j = 0; j < 4; j++) { var th = (j + 1) / 4, on = f >= th - 1e-9, cx = g.x0 + (j + 0.5) * cw;
        out.push({ i: "b" + j, t: "dot", x: cx, y: cy, r: R, c: on ? "brand" : "track", s: on ? "deep" : undefined, sw: on ? Math.max(1, R * 0.08) : undefined });
        out.push({ i: "i" + j, t: "icon", nm: on ? "star" : "lock", x: cx - R * 0.55, y: cy - R * 0.55, s: R * 1.1, c: on ? "white" : "mute" });
        out.push({ i: "p" + j, t: "text", x: cx, y: cy + R + z * 0.9, v: Math.round(th * 100) + "%", z: z * 0.9, a: "m", c: on ? "text" : "mute", b: on ? 1 : 0 }); }
      if (fvOn(q)) out.push({ i: "of", t: "text", x: g.x0 + g.bw / 2, y: g.y0 + g.bh - z * 0.5, v: A.s + "  /  " + A.ts, z: z * 0.9, a: "m", c: "mute" });
    },
    // a streak: a dot a month; a month reaching the mark (`streakOf`) lights, and the run to the latest month is ringed and counted
    streak: function (q, F, t, g, out) {
      head(g, out, ""); var S = streakOf(q, F); if (!S) { why(g, out, "A streak needs two months or more."); return; }
      var N = S.on.length, z = Math.max(7, g.z * 0.85), lw = Math.min(g.bw * 0.28, z * 8), cw = (g.bw - lw) / N, r = Math.max(3, Math.min(cw * 0.36, g.bh * 0.22)), cy = g.y0 + g.bh / 2 - z * 0.3;
      S.on.forEach(function (o, j) { var p = seqk(q, t.k, j, N, 0.4), cx = g.x0 + (j + 0.5) * cw, inRun = j >= N - S.run;
        out.push({ i: "d" + j, t: "dot", x: cx, y: cy, r: r, c: o ? "brand" : "track", o: o ? r3(0.3 + 0.7 * p) : 1 });
        if (inRun && p >= 0.99) out.push({ i: "o" + j, t: "dot", x: cx, y: cy, r: r * 1.3, c: "brand", ol: 1, sw: 1.4 });
        out.push({ i: "n" + j, t: "text", x: cx, y: cy + r * 1.3 + z * 0.8, v: cut(S.names[j], cw / (z * 0.56)), z: z * 0.8, a: "m", c: "mute" }); });
      var lx = g.x0 + g.bw - lw + g.p * 0.6, done = t.k == null || t.flat ? 1 : c01(t.k), zz = Math.max(9, Math.min(g.bh * 0.32, lw / 2.4 / 0.6));
      out.push({ i: "fig", t: "text", x: lx, y: cy - zz * 0.2, v: String(done >= 1 ? S.run : 0), z: zz, a: "l", c: "brand", b: 1 });
      out.push({ i: "lw", t: "text", x: lx, y: cy + zz * 0.75, v: "in a row", z: z * 0.9, a: "l", c: "mute", tr: 1 });
    },
    // laps of a track: a runner round an oval, a lap for each lap's worth of the figure (`lapOf`); the laps run are counted
    laps: function (q, F, t, g, out) {
      head(g, out, ""); var A = lapOf(q, F); if (!A) { why(g, out, "Laps need a figure."); return; }
      var k = upTo(t.k, t.flat), z = Math.max(7, g.z * 0.85), lw = Math.min(g.bw * 0.34, z * 9), tw = g.bw - lw, h = Math.min(g.bh, tw * 0.6), w = Math.min(tw, h * 1.9), x0 = g.x0, y0 = g.y0 + (g.bh - h) / 2, rr = h / 2, sw = Math.max(2, h * 0.08 * g.tk), run = A.laps * k;
      out.push({ i: "tr", t: "rect", x: x0, y: y0, w: w, h: h, r: rr, c: "track", ol: 1, sw: sw * 1.8 });
      out.push({ i: "ln", t: "rect", x: x0 + sw * 1.2, y: y0 + sw * 1.2, w: w - sw * 2.4, h: h - sw * 2.4, r: rr - sw * 1.2, c: "mute", ol: 1, sw: 0.8, o: 0.5 });
      var straight = w - h, per = 2 * straight + 2 * Math.PI * rr, at = function (f) { var d = frac(f) * per; if (d < straight) return [x0 + rr + d, y0 + h]; d -= straight; if (d < Math.PI * rr) { var a = Math.PI / 2 - d / rr; return [x0 + w - rr + Math.cos(a) * rr, y0 + rr + Math.sin(a) * rr]; } d -= Math.PI * rr; if (d < straight) return [x0 + w - rr - d, y0]; d -= straight; var b = -Math.PI / 2 - d / rr; return [x0 + rr + Math.cos(b) * rr, y0 + rr + Math.sin(b) * rr]; };
      out.push({ i: "st", t: "path", d: poly([[x0 + rr, y0 + h - sw * 1.6], [x0 + rr, y0 + h + sw * 0.6]]), c: "text", sw: 1.5 });
      var p = run >= A.laps - 1e-9 ? at(A.laps) : at(run); out.push({ i: "rn", t: "dot", x: p[0], y: p[1], r: Math.max(3, sw * 1.1), c: "brand", s: "ground", sw: 1.2 });
      var lx = x0 + w + g.p * 0.6, zz = Math.max(9, Math.min(g.bh * 0.3, (g.x0 + g.bw - lx) / 3 / 0.6));
      out.push({ i: "fig", t: "text", x: lx, y: g.y0 + g.bh * 0.38, v: String(r1(run)), z: zz, a: "l", c: "text", b: 1 });
      out.push({ i: "lw", t: "text", x: lx, y: g.y0 + g.bh * 0.38 + zz * 0.95, v: "laps", z: z * 0.9, a: "l", c: "mute", tr: 1 });
      if (fvOn(q)) out.push({ i: "of", t: "text", x: lx, y: g.y0 + g.bh * 0.38 + zz * 0.95 + z * 1.3, v: A.s + "  /  " + A.ls, z: z * 0.85, a: "l", c: "mute" });
    },
    // dominoes: a domino a member, lying down, standing up one after another (the one before nudging the next), as tall as its figure
    domino: function (q, F, t, g, out) {
      head(g, out, ""); var L = parts(F, 8).list; if (L.length < 2) { why(g, out, "Dominoes need a grouping's figures."); return; }
      var N = L.length, z = Math.max(7, g.z * 0.85), cw = g.bw / N, gy = g.y0 + g.bh - z * 1.4, H = g.bh - z * 2.8, mx = Math.max.apply(null, L.map(function (x) { return x.v; }).concat([1e-9])), dw = Math.min(cw * 0.34, H * 0.22);
      out.push({ i: "gr", t: "path", d: poly([[g.x0, gy], [g.x0 + g.bw, gy]]), c: "text", sw: 1, o: 0.4 });
      L.forEach(function (m, i) { var p = seqk(q, t.k, i, N, 0.4), h = Math.max(dw * 1.2, H * m.v / mx), a = (1 - p) * Math.PI / 2, x = g.x0 + (i + 0.5) * cw - dw / 2, rot = function (px, py) { return [x + dw + (px - dw) * Math.cos(a) + py * Math.sin(a), gy + (px - dw) * Math.sin(a) - py * Math.cos(a)]; };      // it stands up on its right foot: lying, it is on the ground, never over the names under it (step BK1, point F121)
        g.m = m.n;
        var c4 = [rot(0, 0), rot(dw, 0), rot(dw, h), rot(0, h)]; out.push({ i: "d" + i, t: "path", d: poly(c4) + "Z", fl: 1, c: hue(q, i) }); out.push({ i: "o" + i, t: "path", d: poly(c4.concat([c4[0]])), c: hue(q, i), sw: 1 });
        var mid = [rot(0, h / 2), rot(dw, h / 2)]; out.push({ i: "s" + i, t: "path", d: poly(mid), c: "ground", sw: 1, o: 0.8 });
        if (fvOn(q)) out.push({ i: "v" + i, t: "text", x: x + dw / 2, y: gy - h - z * 0.6, v: m.s, z: z * 0.85, a: "m", c: "text", b: 1, o: r3(c01((p - 0.8) * 5)) });
        if (nmOn(q)) out.push({ i: "n" + i, t: "text", x: x + dw / 2, y: gy + z * 0.75, v: cut(m.n, cw / (z * 0.56)), z: z * 0.85, a: "m", c: "mute" }); });
      g.m = null;
    },
    // pins that drop: a pin falls onto each place on the map, one after another, its head as large as its figure
    pins: function (q, F, t, g, out) {
      head(g, out, ""); var L = placed(F); if (L.length < 1) { why(g, out, "Pins need places: a grouping of countries."); return; }
      var z = Math.max(7, g.z * 0.85), B = landBox(g, g.bw), mx = Math.max.apply(null, L.map(function (x) { return x.v; }).concat([1e-9])), N = L.length;
      out.push({ i: "land", t: "land", x: B.x, y: B.y, w: MAPW * B.sc, h: MAPH * B.sc, k: B.sc });
      L.forEach(function (x, i) { var at = B.xy(x.at); out.push({ i: "at" + i, t: "dot", x: at[0], y: at[1], r: Math.max(1.5, g.u * 0.008), c: "mute", o: 0.6, mb: x.n }); });
      L.forEach(function (x, i) { var p = seqk(q, t.k, i, N, 0.4), at = B.xy(x.at), r = Math.max(2.5, g.u * 0.035 * Math.sqrt(x.v / mx)), st = r * 2.6, y = at[1] - (1 - p) * (at[1] - g.y0); g.m = x.n; if (p <= 0.01) return;
        out.push({ i: "sh" + i, t: "dot", x: at[0], y: at[1], r: Math.max(1, r * 0.35 * p), c: "text", o: 0.3 });
        out.push({ i: "st" + i, t: "path", d: poly([[at[0], y], [at[0], y - st]]), c: "text", sw: 1.2 });
        out.push({ i: "h" + i, t: "dot", x: at[0], y: y - st, r: r, c: hue(q, i), s: "ground", sw: 1 });
        if (i < 6 && nmOn(q) && p >= 0.99) out.push({ i: "n" + i, t: "text", x: at[0] + r + z * 0.3, y: y - st, v: cut(x.n, 14) + (fvOn(q) ? "  " + x.s : ""), z: z * 0.8, a: "l", c: "text" }); });
      g.m = null;
    },
    // a glow of density: a soft glow on each place, as wide and as bright as its figure, growing in one place after another
    glow: function (q, F, t, g, out) {
      head(g, out, ""); var L = placed(F); if (L.length < 1) { why(g, out, "A glow needs places: a grouping of countries."); return; }
      var z = Math.max(7, g.z * 0.85), B = landBox(g, g.bw), mx = Math.max.apply(null, L.map(function (x) { return x.v; }).concat([1e-9])), N = L.length;
      out.push({ i: "land", t: "land", x: B.x, y: B.y, w: MAPW * B.sc, h: MAPH * B.sc, k: B.sc });
      L.forEach(function (x, i) { var at = B.xy(x.at); out.push({ i: "at" + i, t: "dot", x: at[0], y: at[1], r: Math.max(1.5, g.u * 0.008), c: "mute", o: 0.6, mb: x.n }); });
      L.forEach(function (x, i) { var p = seqk(q, t.k, i, N, 0.4), at = B.xy(x.at), f = x.v / mx, R = Math.max(4, g.u * 0.12 * Math.sqrt(f)) * p; g.m = x.n; if (p <= 0.01) return;
        for (var c = 0; c < 4; c++) out.push({ i: "g" + i + "_" + c, t: "dot", x: at[0], y: at[1], r: R * (1 - c * 0.22), c: hue(q, i), o: r3((0.1 + 0.2 * f) * (c + 1) / 2.2) });
        if (i < 5 && nmOn(q) && p >= 0.99) out.push({ i: "n" + i, t: "text", x: at[0], y: at[1] + R + z * 0.5, v: cut(x.n, 14), z: z * 0.8, a: "m", c: "text" }); });
      g.m = null;
    }
  };
  [WLD18, WLD19, WLD20].forEach(function (W) { Object.keys(W).forEach(function (k) { DRAW[k] = W[k]; }); });
  var READH = {
    toscale: function (q, F, t, out) { var L = bigFirst(F, 6).list; if (L.length < 2) { out.too = 1; return; } var mx = L[0].v || 1; out.sides = L.map(function (x) { return [x.n, r3(Math.sqrt(x.v / mx))]; }); },
    many: function (q, F, t, out) { var P = bigFirst(F, 6); if (P.list.length < 2 || !(P.sum > 0)) { out.too = 1; return; } out.whole = F.all.s; out.shares = P.list.map(function (x) { return [x.n, r3(x.v / P.sum)]; }); out.split = t.k == null || c01(t.k) >= 1; },
    height: function (q, F, t, out) { var L = parts(F, 6).list; if (L.length < 2) { out.too = 1; return; } var top = nice(Math.max.apply(null, L.map(function (x) { return x.v; }))); out.ruler = top; out.heights = L.map(function (x) { return [x.n, r3(x.v / top)]; }); },
    petals: function (q, F, t, out) { var S = series(F, 7); if (S.v.length < 2) { out.too = 1; return; } out.petals = S.names.map(function (n, j) { return [n, S.s[j]]; }); out.open = S.v.filter(function (_, j) { return seqk(q, t.k, j, S.v.length, 0.45) >= 0.99; }).length; },
    weather: function (q, F, t, out) { var L = weatherOf(F); if (!L) { out.too = 1; return; } out.days = L.map(function (x) { return [x.n, x.w]; }); },
    sunq: function (q, F, t, out) { var S = series(F, 3); if (S.by !== "month" || S.v.length < 2) { out.too = 1; return; } out.quarter = S.names.slice(); out.figures = S.s.slice(); },
    zoomtl: function (q, F, t, out) { var n = F.months.length; if (n < 2) { out.too = 1; return; } var lo = Math.max(0, n - (n > 4 ? 3 : 2)), zm = t.k == null ? 1 : c01((c01(t.k) - 0.5) / 0.5); out.from = F.names[zm >= 1 ? lo : 0]; out.to = F.names[n - 1]; out.zoomed = zm >= 1; },
    vitals: function (q, F, t, out) { var L = F.rows.slice(0, 6), n = F.months.length; if (L.length < 2) { out.too = 1; return; } out.cards = L.map(function (r) { return [r.n, n > 1 ? r.s[n - 1] : wsay(r)]; }); },
    signal: function (q, F, t, out) { var A = signalOf(q, F); if (!(A.tg > 0) || !(A.v > 0)) { out.too = 1; return; } out.bars = A.n; out.target = A.tg; out.lit = Math.round((t.k == null ? 1 : c01(t.k)) * A.n); },
    layers: function (q, F, t, out) { var L = F.rows.slice(0, 6); if (L.length < 2 || F.months.length < 2) { out.too = 1; return; } out.layers = L.map(function (r) { return r.n; }); out.piled = L.filter(function (_, i) { return seqk(q, t.k, i, L.length, 0.5) >= 0.99; }).length; out.top = F.tot.s[F.months.length - 1]; },
    rebal: function (q, F, t, out) { var R = rebalOf(F); if (!R) { out.too = 1; return; } var pl = place(F, t.k == null ? 1 : t.k), j = R.n < 2 ? 0 : pl.near; out.month = F.names[j] || ""; out.shares = R.list.map(function (n, i) { return [n, R.sh[j][i]]; }); },
    rose: function (q, F, t, out) { var L = parts(F, 8).list; if (L.length < 2) { out.too = 1; return; } var mx = Math.max.apply(null, L.map(function (x) { return x.v; })); out.petals = L.map(function (x) { return [x.n, r3(Math.sqrt(x.v / mx))]; }); },
    bartab: function (q, F, t, out) { var L = parts(F, 8).list; if (L.length < 2) { out.too = 1; return; } out.rows = L.map(function (x) { return [x.n, x.s]; }); },
    swarm: function (q, F, t, out) { var S = swarmOf(F); if (!S) { out.too = 1; return; } out.dots = S.dots.length; out.max = S.max; out.settled = t.k == null || c01(t.k) >= 1; },
    punch: function (q, F, t, out) { var L = F.rows.slice(0, 8), n = Math.min(12, F.months.length); if (L.length < 2 || n < 2) { out.too = 1; return; } out.rows = L.length; out.months = F.names.slice(-n); },
    shapef: function (q, F, t, out) { var A = signalOf(q, F); if (!(A.tg > 0) || !(A.v > 0)) { out.too = 1; return; } out.icon = q.ic || "user"; out.share = A.f; out.target = A.tg; },
    tally: function (q, F, t, out) { var A = tallyOf(F); if (!A) { out.too = 1; return; } out.marks = A.n; out.per = A.per; out.drawn = t.k == null ? A.n : Math.floor(c01(t.k) * A.n + 1e-9); },
    abacus: function (q, F, t, out) { var L = parts(F, 6).list; if (L.length < 2) { out.too = 1; return; } var top = nice(Math.max.apply(null, L.map(function (x) { return x.v; }))); out.rod = top; out.beads = L.map(function (x) { return [x.n, Math.round(10 * x.v / top)]; }); },
    skyline: function (q, F, t, out) { var L = parts(F, 8).list; if (L.length < 2) { out.too = 1; return; } var mx = Math.max.apply(null, L.map(function (x) { return x.v; })); out.buildings = L.map(function (x) { return [x.n, r3(x.v / mx)]; }); },
    climb: function (q, F, t, out) { var A = signalOf(q, F); if (!(A.tg > 0) || !(A.v > 0)) { out.too = 1; return; } out.share = A.f; out.target = A.tg; out.top = A.f >= 1; },
    levels: function (q, F, t, out) { var A = signalOf(q, F); if (!(A.tg > 0) || !(A.v > 0)) { out.too = 1; return; } out.level = Math.floor(A.f * 5 + 1e-9); out.of = 5; out.target = A.tg; },
    badges: function (q, F, t, out) { var A = signalOf(q, F); if (!(A.tg > 0) || !(A.v > 0)) { out.too = 1; return; } out.unlocked = Math.floor(A.f * 4 + 1e-9); out.of = 4; out.target = A.tg; },
    streak: function (q, F, t, out) { var S = streakOf(q, F); if (!S) { out.too = 1; return; } out.run = S.run; out.best = S.best; out.by = S.by; out.month = S.names[S.names.length - 1]; },
    laps: function (q, F, t, out) { var A = lapOf(q, F); if (!A) { out.too = 1; return; } out.lap = A.lap; out.laps = r3(A.laps * (t.k == null ? 1 : soft(c01(t.k)))); },
    domino: function (q, F, t, out) { var L = parts(F, 8).list; if (L.length < 2) { out.too = 1; return; } out.standing = L.filter(function (_, i) { return seqk(q, t.k, i, L.length, 0.4) >= 0.99; }).map(function (x) { return x.n; }); },
    pins: function (q, F, t, out) { var L = placed(F); if (!L.length) { out.too = 1; return; } out.pins = L.map(function (x) { return [x.n, r3(x.v)]; }); },
    glow: function (q, F, t, out) { var L = placed(F); if (!L.length) { out.too = 1; return; } var mx = Math.max.apply(null, L.map(function (x) { return x.v; })); out.glows = L.map(function (x) { return [x.n, r3(x.v / mx)]; }).sort(function (a, b) { return b[1] - a[1]; }); }
  };
  Object.keys(READH).forEach(function (k) { READ[k] = READH[k]; });
  Object.assign(ART, { toscale: ["M3 20h18", "M4 16h4v4H4z", "M10 12h8v8h-8z"], many: ["M7 12a4 4 0 1 0 0 .1", "M16 6a2 2 0 1 0 0 .1", "M18 12a2 2 0 1 0 0 .1", "M16 18a2 2 0 1 0 0 .1"], height: ["M4 3v18", "M4 7h2", "M4 12h2", "M4 17h2", "M11 8a1.5 1.5 0 1 0 0 .1", "M11 11v9", "M17 12a1.5 1.5 0 1 0 0 .1", "M17 15v5"],
    petals: ["M12 12c-2-3-2-7 0-9c2 2 2 6 0 9z", "M12 12c3-2 7-2 9 0c-2 2-6 2-9 0z", "M12 12c2 3 2 7 0 9c-2-2-2-6 0-9z", "M12 12c-3 2-7 2-9 0c2-2 6-2 9 0z"], weather: ["M6 8a2.5 2.5 0 1 0 0 .1", "M6 3v1.5", "M2 8h1.5", "M14 10a3 3 0 0 1 5.8 1h.2a2 2 0 0 1 0 4h-6a2 2 0 0 1 0-5z", "M15 18l-1 2", "M18 18l-1 2"],
    sunq: ["M3 19h18", "M4 19c3-9 13-9 16 0", "M12 10a2 2 0 1 0 0 .1"], zoomtl: ["M3 17l4-4 3 2 4-5", "M14 4h7v7", "M17 7l4-3", "M3 20h11"], vitals: ["M3 4h8v7H3z", "M13 4h8v7h-8z", "M3 13h8v7H3z", "M13 13h8v7h-8z", "M5 9l2-2 2 1"], signal: ["M4 20v-3", "M8 20v-6", "M12 20v-9", "M16 20v-12", "M20 20v-15"],
    layers: ["M3 20l5-6 5 3 8-8v11z", "M3 20l5-3 5 2 8-4"], rebal: ["M3 8h18v8H3z", "M9 8v8", "M14 8v8"], rose: ["M12 12l-6-6a8 8 0 0 1 6-3z", "M12 12l8-2a8 8 0 0 0-4-6z", "M12 12l3 7a8 8 0 0 0 5-6z", "M12 12l-4 6a8 8 0 0 1-4-6z"], bartab: ["M3 5h18", "M3 10h5", "M10 10h9", "M3 15h5", "M10 15h6", "M3 20h5", "M10 20h4"],
    shapef: ["M12 4a3 3 0 1 0 0 6a3 3 0 1 0 0-6z", "M6 21a6 6 0 0 1 12 0", "M6 17h12"], tally: ["M5 5v14", "M9 5v14", "M13 5v14", "M17 5v14", "M3 16l17-8"], abacus: ["M3 3h18v18H3z", "M3 9h18", "M3 15h18", "M7 9a1.5 1.5 0 1 0 0 .1", "M16 9a1.5 1.5 0 1 0 0 .1", "M12 15a1.5 1.5 0 1 0 0 .1"],
    skyline: ["M2 21h20", "M4 21V11h4v10", "M10 21V5h5v16", "M17 21v-7h4v7", "M12 8h1", "M12 11h1"], climb: ["M2 20l7-12 4 6 3-4 6 10z", "M9 8V3l3 1-3 1"], levels: ["M4 20h16", "M6 16h12", "M8 12h8", "M10 8h4"], badges: ["M8 9a4 4 0 1 0 0 .1", "M18 9a4 4 0 1 0 0 .1", "M6 13l-1 7 3-2 3 2-1-6", "M16 13l-1 7 3-2 3 2-1-6"],
    streak: ["M4 12a1.5 1.5 0 1 0 0 .1", "M9 12a1.5 1.5 0 1 0 0 .1", "M14 12a1.5 1.5 0 1 0 0 .1", "M19 12a1.5 1.5 0 1 0 0 .1", "M12 9a6 4 0 1 0 0 .1"], laps: ["M7 6h10a6 6 0 0 1 0 12H7A6 6 0 0 1 7 6z", "M7 9h10a3 3 0 0 1 0 6H7a3 3 0 0 1 0-6z"], domino: ["M3 20h18", "M5 20V9h3v11", "M11 20l3-10 3 1-3 9", "M16 20l5-6"],
    pins: ["M12 21s6-6 6-11a6 6 0 0 0-12 0c0 5 6 11 6 11z", "M12 10a2 2 0 1 0 0 .1"], swarm: ["M3 20h18", "M5 14a1 1 0 1 0 0 .1", "M9 12a1 1 0 1 0 0 .1", "M9 16a1 1 0 1 0 0 .1", "M13 10a1 1 0 1 0 0 .1", "M13 14a1 1 0 1 0 0 .1", "M13 18a1 1 0 1 0 0 .1", "M17 14a1 1 0 1 0 0 .1"],
    punch: ["M5 6a1 1 0 1 0 0 .1", "M10 6a2 2 0 1 0 0 .1", "M16 6a1.5 1.5 0 1 0 0 .1", "M5 12a2 2 0 1 0 0 .1", "M10 12a1 1 0 1 0 0 .1", "M16 12a2.5 2.5 0 1 0 0 .1", "M5 18a1.5 1.5 0 1 0 0 .1", "M10 18a2.5 2.5 0 1 0 0 .1", "M16 18a1 1 0 1 0 0 .1"], glow: ["M12 12a8 8 0 1 0 0 .1", "M12 12a5 5 0 1 0 0 .1", "M12 12a2 2 0 1 0 0 .1"] });
  // the cousins offered under their own names in the families they belong to (never drawn twice): a block in a look of its own, or a chart's own form
  Object.assign(INFO, { "ig:lolly": { fam: "classic", bk: "race", ex: { as: "lolly" }, name: "Lollipops that pop up", line: "Racing bars drawn as lollipops, popping up to their figures" },
    "ig:lines": { fam: "classic", bk: "smalls", ex: {}, name: "Lines side by side", line: "A small line a member, side by side on one scale" },
    "ig:bullet": { fam: "classic", chart: "bullet", name: "A bullet lane", line: "The chart's own bullet: a figure against its target and its bands" },
    "ig:heat": { fam: "classic", chart: "heat", name: "A table that heats", line: "The chart's own heat table: each cell as deep as its figure" },
    "ig:box": { fam: "classic", chart: "whisker", name: "A box that opens", line: "The chart's own box and whisker: each group's spread, from two groupings" } });
  function shapeAt(q, fl) {
    var b = { x: q.x, y: q.y, w: q.w, h: q.h, rot: +q.rot || 0 }; if (!fl) return b;
    if (fl.fm === "size") { var s = 0.3 + 0.7 * c01(fl.k); b.w = r3(q.w * s); b.h = r3(q.h * s); b.x = r3(q.x + (q.w - b.w) / 2); b.y = r3(q.y + (q.h - b.h) / 2); }
    if (fl.fm === "turn") { var t = Math.max(-1, Math.min(1, (fl.d || 0) / 0.2)); b.rot = Math.round(b.rot - 45 * t); }
    return b;
  }
  // the name a block goes by: its card's in the gallery (step BK1, point F202; decision 6146). An offer that is a kind in a look of its own (`INFO` with `ex`: "A
  // progress bar" is the thermometer drawn as a bar) names every block that wears that look; any other goes by its kind's name. A title of one's own comes first, where it is read
  function called(q) {
    var x = isObj(q) ? Object.keys(INFO).filter(function (k) { var g = INFO[k], ex = g.bk === q.bk && g.ex ? Object.keys(g.ex) : []; return ex.length > 0 && ex.every(function (e) { return q[e] === g.ex[e]; }); })[0] : "";
    return x ? INFO[x].name : isObj(q) ? NAMES[q.bk] || "" : "";
  }
  P.blocks = { called: called, shapeFig: shapeFig, shapeFill: shapeFill, shapeAt: shapeAt, FMS: FMS, INFO: INFO, FILL_V: FILL_V, KINDS: KINDS, NAMES: NAMES, LINES: LINES, SIZE: SIZE, LIM: LIM, TARGET: TARGET, own: own, stages: stages, tree: treeOf, rings: ringsOf, per: perOf, ringTarget: ringTarget, figs: figs, sample: sample, wish: wish, mo: mo, loops: loops, place: place, ranks: ranks, target: target, pair: pair, nice: nice, spot: spot, marks: marks, read: read, twin: twin,
    retype: retype, FORMS: FORMS, forms: forms, OPT: OPT, OPTIONS: ["c1", "pl", "mc", "hi", "cr", "as", "ln", "lv", "lp", "lt", "lz", "lw", "tn", "ot", "or", "sq", "hd", "rd", "tk", "gp", "bg", "sty", "pic", "nt", "gh", "en", "stp", "vw", "cmp", "sy", "alive", "hear", "suit", "small"], DESIGN: DESIGN, AS: AS, STYLES: STYLES, PALS: PALS, RULES: RULES, ORDERS: ORDERS, SEQ: SEQ, ENTERS: ENTERS, STAMPS: STAMPS, HOLDS: HOLDS, LOOK: LOOK, takes: takes, fits: fits, members: members, shaped: shaped, held: held, styled: styled, styleOf: styleOf, look: look, wear: wear, ruled: ruled,
    alive: alive, chartOf: chartOf, suits: suits, small: small, CMPS: CMPS, cmpOf: cmpOf, compared: compared, sideOf: sideOf, sentence: sentence, FRAMES: FRAMES,
    W9: W9, W10: W10, W11: W11, W13: W13, WL12: WL12, WL21: WL21, WL14: WL14, WL13: WL13, WL15: WL15, LBF: LBF, WL16: WL16, WL17: WL17, WP0: WP0, wpOf: wpOf, leverOf: leverOf, zoomOf: zoomOf, morphOf: morphOf, storyOf: storyOf, ticksOf: ticksOf, queueOf: queueOf, burnOf: burnOf, statusOf: statusOf, cardsOf: cardsOf, relayOf: relayOf, benchOf: benchOf, spendOf: spendOf, drainOf: drainOf, evenOf: evenOf, snowOf: snowOf, paceOf: paceOf, bucketOf: bucketOf, basketOf: basketOf, reviewsOf: reviewsOf, calOf: calOf, hourOf: hourOf, clockOf: clockOf, beadsOf: beadsOf, ridgesOf: ridgesOf, linksOf: linksOf, arcsOf: arcsOf, settleOf: settleOf, vennOf: vennOf, spansOf: spansOf, globeAt: globeAt, fillsOf: fillsOf, sinceOf: sinceOf, cohortOf: cohortOf, twoOf: twoOf, gapOf: gapOf, h2hOf: h2hOf, bandOf: bandOf, iceOf: iceOf, photoOf: photoOf, medalOf: medalOf, sliceOf: sliceOf, pieces: pieces, nestOf: nestOf, ringsTree: ringsTree, phrase: phrase, aim: aim, hitOf: hitOf, recordOf: recordOf, fewOf: fewOf, lampOf: lampOf, starsOf: starsOf, rateOf: rateOf, oneIn: oneIn, lapsOf: lapsOf, stockOf: stockOf, series: series, ahead: ahead, apart: apart, quads: quads, pairs: pairs, daysTo: daysTo, parts: parts, apportion: apportion, cloud: cloudOf, treemap: tilesOf, coin: coinOf, seatsOf: seatsOf,
    ART: ART, W16: W16, MX: MX, SIDES: SIDES, PAIRS: PAIRS, pairOf: pairOf, sides: sides, bubbles: bubbles, movers: movers, bridge: bridgeOf, pyramid: pyrOf,
    SPEEDS: SPEEDS, PACE: PACE, PLACES: PLACES, secs: secs, beats: beats, speed: speed, paced: paced, tile: tile, box: box, thing: thing, still: still, ONLAND: ONLAND };
  Object.assign(P.blocks, { WL18: WL18, WL19: WL19, WL20: WL20, LBH: LBH, weatherOf: weatherOf, signalOf: signalOf, rebalOf: rebalOf, tallyOf: tallyOf, lapOf: lapOf, streakOf: streakOf, swarmOf: swarmOf });      // L18, L19 and L20
})();
