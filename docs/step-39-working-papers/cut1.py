# Cuts rows 6, 10, 2 and 3 by hand, in the program's own form. The old lines are taken as they stand, never typed again.
import re, pathlib
T = pathlib.Path("/home/user/Madav-Studio/old-studio/templates")
HEAD = '''// Cut out of {of} (step 39, tools/move.mjs): {what}. Cut by hand. What it does is not changed.
(function () {{
  "use strict";
  var SHARED_NAME = (typeof window !== "undefined" ? (window.PORTAL = window.PORTAL || {{}}) : (globalThis.PORTAL = globalThis.PORTAL || {{}}));
'''
def read(f): return (T / f).read_text(encoding="utf-8").split("\n")
def write(f, l): (T / f).write_text("\n".join(l), encoding="utf-8", newline="\n")
def make(f, of, what, body, tail): write(f, (HEAD.format(of=of, what=what) + "\n".join(body) + "\n" + tail + "\n})();\n").split("\n"))
def one(l, a, b):
    n = [i for i, x in enumerate(l) if a in x]; assert len(n) == 1, (a, len(n)); l[n[0]] = l[n[0]].replace(a, b, 1); return n[0]

# row 6
L = read("timeplay.js"); a, b = 27 - 1, 60
body = L[a:b]; assert body[0].startswith("  var SPEEDS") and body[-1].startswith("  function keyOf")
C = "cutTimeplayMonthsFrameShows"
names = ["clean", "secs", "months", "name", "frame", "place", "next", "keyOf"]
make("timeplay-months-frame-shows.js", "timeplay.js", "which months a frame shows, what each act does", body,
     "  SHARED_NAME.%s = { PLAY_SPEEDS: SPEEDS, PLAY_USUAL: S0, PLAY_KEYS: KEYS, playClean: clean, playSecs: secs, playMonths: months, playName: name, playFrame: frame, playPlace: place, playNext: next, playKeyOf: keyOf };" % C)
sig = {n: re.search(r"function %s\(([^)]*)\)" % n, "\n".join(body)).group(1) for n in names}
hung = {"clean": "playClean", "secs": "playSecs", "months": "playMonths", "name": "playName", "frame": "playFrame", "place": "playPlace", "next": "playNext", "keyOf": "playKeyOf"}
L[a:b] = ["  // the rules stand in timeplay-months-frame-shows.js (step 39), reached through the bridge",
          "  var SPEEDS = G.PORTAL.%s.PLAY_SPEEDS, S0 = G.PORTAL.%s.PLAY_USUAL, KEYS = G.PORTAL.%s.PLAY_KEYS;" % (C, C, C)] + \
         ["  function %s(%s) { return G.PORTAL.%s.%s.apply(this, arguments); }" % (n, sig[n], C, hung[n]) for n in names]
write("timeplay.js", L)

# row 10
F = "views/lib/widgets/beside.js"; L = read(F); a, b = 24 - 1, 32
body = L[a:b]; assert body[0].startswith("  var FORMS") and body[-1].startswith("  function rest(q)")
C = "cutWidgetsBesideFiguresSeveralMeasures"
body[0] = body[0].replace(", NAMES = {};", ";"); assert "NAMES" not in body[0]
i = one(body, "function cube(q, L) {", "function cube(q, L, named) {")
one(body, "NAMES = {};", "var NAMES = {}; named(NAMES);")
make("views/lib/widgets-beside-figures-several-measures.js", F, "figures of several measures or years side by side", body,
     "  SHARED_NAME.%s = { BESIDE_FORMS: FORMS, BESIDE_MORE: MORE, besideOn: on, besideKeep: keep, besideCube: cube, besideYears: years, besideRest: rest };" % C)
L[a:b] = ["  // the figures stand in widgets-beside-figures-several-measures.js (step 39), reached through the bridge; the names a chart is drawn with stay here",
          "  var FORMS = PORTAL.%s.BESIDE_FORMS, MORE = PORTAL.%s.BESIDE_MORE, NAMES = {};" % (C, C),
          "  function on(d) { return PORTAL.%s.besideOn.apply(this, arguments); }" % C,
          "  function keep(list, m, has) { return PORTAL.%s.besideKeep.apply(this, arguments); }" % C,
          "  function cube(q, L) { return PORTAL.%s.besideCube(q, L, function (n) { NAMES = n; }); }" % C,
          "  function years(q, all, m) { return PORTAL.%s.besideYears.apply(this, arguments); }" % C,
          "  function rest(q) { return PORTAL.%s.besideRest.apply(this, arguments); }" % C]
write(F, L)

# row 2
L = read("notice.js"); a, b = 32 - 1, 104
body = L[a:b]; assert body[0].startswith("  var KINDS") and body[-1].strip() == "}" and L[b].startswith("  function say(")
C = "cutNoticeCountsSpikeRecord"
F0 = [x for x in body if x.startswith("  var F0")]; assert len(F0) == 1
helpers = {n: [x for x in body if x.startswith("  function %s(" % n)][0] for n in ("isObj", "txt")}
piece = [x for x in body if not x.startswith("  var F0")]
one(piece, "function over(stamps, g) {", "function over(stamps, g, periods) {"); one(piece, "var P = G.PORTAL.periods, far", "var P = periods, far")
make("notice-counts-spike-record.js", "notice.js", "what counts as a spike or a record, and which period is over", piece,
     "  SHARED_NAME.%s = { NOTICE_KINDS: KINDS, noticeFind: find, noticePick: pick, noticeOver: over };" % C)
L[a:b] = ["  // what counts as one stands in notice-counts-spike-record.js (step 39), reached through the bridge",
          "  var KINDS = G.PORTAL.%s.NOTICE_KINDS;" % C, F0[0], helpers["isObj"], helpers["txt"],
          "  function find(F) { return G.PORTAL.%s.noticeFind.apply(this, arguments); }" % C,
          "  function pick(F, time) { return G.PORTAL.%s.noticePick.apply(this, arguments); }" % C,
          "  function over(stamps, g) { return G.PORTAL.%s.noticeOver(stamps, g, G.PORTAL.periods); }" % C]
write("notice.js", L)

# row 3
L = read("sortcard.js"); a, b = 12 - 1, 20
body = L[a:b]; assert body[0].startswith("  var P = PORTAL, MOST = 200, RUNS") and body[-1].startswith("  function kept(")
C = "cutSortcardOrderBegunLaid"
body[0] = body[0].replace("var P = PORTAL, MOST = 200, RUNS", "var RUNS", 1)
one(body, "function begin(names) {", "function begin(names, P) {"); one(body, "function laid(own, now) { var l = begin(now),", "function laid(own, now, P) { var l = begin(now, P),")
make("sortcard-order-begun-laid.js", "sortcard.js", "an own order begun, laid on the values there are now, and kept", body,
     "  SHARED_NAME.%s = { orderBegin: begin, orderLaid: laid, orderKept: kept };" % C)
L[a:b] = ["  // an own order's rules stand in sortcard-order-begun-laid.js (step 39), reached through the bridge; what a name is compared by is handed to them",
          "  var P = PORTAL, MOST = 200;",
          "  function begin(names) { return PORTAL.%s.orderBegin(names, P); }" % C,
          "  function laid(own, now) { return PORTAL.%s.orderLaid(own, now, P); }" % C,
          "  function kept(list, own) { return PORTAL.%s.orderKept.apply(this, arguments); }" % C]
write("sortcard.js", L)
print("cut")
