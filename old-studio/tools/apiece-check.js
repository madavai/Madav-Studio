// What compares two periods ranks each of them by itself, everything else as it is (step R-Filter-3, the point F684; decisions 10259 to 10261). Every form that takes a
// calculation (a figure, a gauge, a small trend, a figure with its goal, columns, a line, an area, small charts, a table, a table's Change, What changed, a pivot) by every
// comparison (the one before, a year before, the year to date on the year before, in figures and in %) by month, quarter, week, day and year, under every filter that ranks and
// under plain ones, on small sheets with ties, a month without rows, a member that appears once, figures below nought and an empty cell. The answers are worked out here from
// the rows alone, by none of the app's code; each tile is then read in the app and in the page it writes, as it opens and after each press.
//   node tools/apiece-check.js [<page>]   the checks' own page by default (tools/testpage.js)
//     --short            what the unit suite runs: a part of each (about a minute); without it every one of them (by hand)
//     --part <n>/<of>    one part of them, so that several run side by side
//     --away             the charts of another source and those on slides alone
//     --only <words>     the tiles whose name holds them ("a|b": one of them)       --say   every tile's figures, as they are and as they should be
//     --beside <page>    another build of the app: a tile that compares nothing, or names the members ranked, says word for word what it says there
"use strict";
const { chromium } = require("playwright"), ARGS = process.argv.slice(2), take = (k) => { const i = ARGS.indexOf(k); return i < 0 ? "" : ARGS.splice(i, 2)[1]; }, flag = (k) => { const i = ARGS.indexOf(k); return i >= 0 && !!ARGS.splice(i, 1); };
const ONLY = take("--only"), PART = take("--part").split("/").map(Number), AWAY = flag("--away"), BESIDE = take("--beside"), SHORT = flag("--short"), SAY = flag("--say");

// ---- the sheets: Day or Month, Land, Way, Shop, Sales, Units
const months = (a, n) => Array.from({ length: n }, (_, i) => { const m = +a.slice(5) - 1 + i, y = +a.slice(0, 4) + Math.floor(m / 12); return y + "-" + String(m % 12 + 1).padStart(2, "0"); });
const LANDS = ["Peru", "Chad", "Oman", "Fiji", "Mali"], WAYS = ["Shop", "Web"];
const SHEETS = {
  // sixteen months, whose two largest are others from month to month
  turns: () => [].concat(...months("2025-07", 16).map((m, i) => LANDS.map((l, j) => [m, l, WAYS[(i + j) % 2], "S" + (i * 3 + j) % 4, 10 + ((i * 37 + j * 53 + i * j * 11) % 90), 1 + (i * 5 + j * 7) % 9]))),
  // ties at the last place, a month without rows, a member and a way seen in one month alone, figures below nought, an empty cell, a month whose rows are all alike (none is above average)
  odd: () => [].concat(...months("2025-08", 15).filter((m) => m !== "2026-02").map((m, i) => LANDS.slice(0, 4).map((l, j) => [m, l, WAYS[(i * j + i) % 2], "S" + (i + j) % 3, m === "2026-05" ? 20 : j === 3 && i % 4 === 1 ? -(5 + i) : i % 3 === 0 && j > 1 ? 40 : m === "2026-07" && j === 1 ? "" : 12 + (i * 29 + j * 41) % 60, 1 + (i + j * 3) % 7]).concat(m === "2026-09" ? [[m, "Cuba", "Phone", "S9", 300, 4]] : m === "2026-04" ? [[m, "Mali", "Web", "S9", 55, 2]] : []))),
  // lands that end two months before another one does (the review of 27 December 2026, whose answers, worked out by hand, stand below as HAND): what is not chosen sells on, and is no part of the year so far
  ends: () => [].concat(...months("2025-01", 23).map((m, i) => [["Peru", i < 12 ? 100 : 150], ["Chad", 60], ["Oman", 10], ["Fiji", 500]].filter((x) => x[0] === "Fiji" || m <= "2026-09").map(([l, v], j) => [m + "-10", l, WAYS[(i + j) % 2], "S" + (i + j) % 3, v, 1 + (i * 5 + j) % 7]))),
  // days: some weeks of March and April in two years
  days: () => [].concat(...["2025-03-03", "2025-03-05", "2025-03-12", "2025-04-02", "2025-04-08", "2026-03-03", "2026-03-05", "2026-03-10", "2026-04-01", "2026-04-02", "2026-04-08"].map((d, i) => LANDS.map((l, j) => [d, l, WAYS[(i + j) % 2], "S" + j % 3, 5 + (i * 31 + j * 47 + i * j * 7) % 60, 1 + (i + j) % 5])))
};
const csv = (l) => ["Month,Land,Way,Shop,Sales,Units"].concat(l.map((r) => r.join())).join("\n") + "\n";

// ---- the answers, from the rows
const sum = (l) => l && l.length && l.some((r) => r[4] !== "") ? l.reduce((t, r) => t + (+r[4] || 0), 0) : null;
const week = (d) => { const t = new Date(d + "T00:00:00Z"); t.setUTCDate(t.getUTCDate() + 4 - (t.getUTCDay() || 7)); const y = t.getUTCFullYear(); return y + "-W" + String(Math.ceil(((t - Date.UTC(y, 0, 1)) / 864e5 + 1) / 7)).padStart(2, "0"); };
const PER = { m: (r) => r[0].slice(0, 7), q: (r) => r[0].slice(0, 4) + "-Q" + Math.ceil(+r[0].slice(5, 7) / 3), y: (r) => r[0].slice(0, 4), w: (r) => week(r[0]), d: (r) => r[0] };
const by = (l, f) => { const m = new Map(); l.forEach((r) => { const k = f(r); if (!m.has(k)) m.set(k, []); m.get(k).push(r); }); return m; };
// a tile's own filter on some rows: each plain part first, then what ranks among those it leaves
const FILTERS = {
  "the 2 largest": { f: { d0: { top: 2 } }, col: 1, of: (l) => { const t = [...by(l, (r) => r[1])].map(([k, v]) => [k, v.reduce((a, r) => a + (+r[4] || 0), 0)]).sort((a, b) => b[1] - a[1]), last = t.length ? t[Math.min(2, t.length) - 1][1] : 0, on = new Set(t.filter((x) => x[1] >= last).map((x) => x[0])); return l.filter((r) => on.has(r[1])); } },
  "the largest by Units": { f: { d0: { top: 1, by: "m1" } }, col: 1, of: (l) => { const t = [...by(l, (r) => r[1])].map(([k, v]) => [k, v.reduce((a, r) => a + r[5], 0)]), hi = Math.max(...t.map((x) => x[1])), on = new Set(t.filter((x) => x[1] >= hi).map((x) => x[0])); return l.filter((r) => on.has(r[1])); } },
  "the 5 largest rows": { f: { m0: { most: 5 } }, of: (l) => { const v = l.filter((r) => r[4] !== "").map((r) => r[4]).sort((a, b) => b - a), lo = v[Math.min(5, v.length) - 1]; return l.filter((r) => r[4] !== "" && r[4] >= lo); } },
  "above average": { f: { m0: { over: 1 } }, of: (l) => { const v = l.filter((r) => r[4] !== "").map((r) => r[4]), a = v.reduce((x, y) => x + y, 0) / v.length; return l.filter((r) => r[4] !== "" && r[4] > a); } },
  "the 2 largest of the web": { f: { d0: { top: 2 }, d1: ["Web"] }, col: 1, pre: (r) => r[2] === "Web" },
  // a column that names some and ranks among them: the ranking alone is asked anew in each period, what the rule names holds everywhere
  "the 2 largest of three": { f: { d0: { in: ["Chad", "Oman", "Peru"], top: 2 } }, col: 1, both: 1, pre: (r) => ["Peru", "Chad", "Oman"].includes(r[1]) },
  "the largest of all but some": { f: { d0: { in: ["Peru"], not: 1, lack: "ij", top: 1, by: "m1" } }, col: 1, both: 1, pre: (r) => r[1] !== "Peru" && !/ij/.test(r[1]) },
  "names": { f: { d0: ["Peru", "Oman"] }, pre: (r) => r[1] === "Peru" || r[1] === "Oman", of: (l) => l, plain: 1 },
  "at least": { f: { m0: { min: 30 } }, pre: (r) => r[4] !== "" && r[4] >= 30, of: (l) => l, plain: 1 }
};
FILTERS["the 2 largest of the web"].of = FILTERS["the 2 largest of three"].of = FILTERS["the 2 largest"].of; FILTERS["the largest of all but some"].of = FILTERS["the largest by Units"].of;
const last = (k) => (+k.slice(0, 4) - 1) + k.slice(4), chg = (a, b, pct) => a == null || b == null || pct === 2 ? null : pct ? (a ? (b / a - 1) * 100 : null) : b - a;
// what a tile should say: a list of figures, null where it has none. `rows`: those the page's filters leave
function answer(t, rows, every) {
  if (every && t.def.cw) { const w = answer(t, every), F = FILTERS[t.filter], b = every.filter(F.pre || (() => true)), m = {}; by(b, PER.m).forEach((l, p) => { const x = F.of(l); if (x.length) m[p] = x; }); const at = rows[0] && PER.m(rows[0]), was = Object.keys(m).filter((k) => k < at).sort().pop(); w[0] = sum(F.of(rows.filter(F.pre || (() => true)))); return [w[0], was && m[at] ? chg(sum(m[was]), sum(m[at]), 1) : null, null, null]; }      // a month pressed: compared with the one before it all the same
  const F = FILTERS[t.filter], base = rows.filter(F.pre || (() => true)), all = F.of(base), named = t.names, rank = (l) => named ? l.filter((r) => all.includes(r)) : F.of(l), k = t.def, keys = (g, l) => [...new Set(l.map(PER[g]))].sort();
  const each = (g) => { const m = {}; by(base, PER[g]).forEach((l, p) => { const x = rank(l); if (x.length) m[p] = x; }); return m; }, mo = each("m"), ms = Object.keys(mo).sort(), pct = /p$/.test(k.calc || ""), z = ms[ms.length - 1], y = ms[ms.length - 2];
  // the year so far on the same months a year before, each as one
  const far = (l0) => { if (!l0.length) return [[], []]; const l = l0.map(PER.m).sort(), e = l[l.length - 1], now = new Set(l.filter((m) => m.slice(0, 4) === e.slice(0, 4))), was = new Set([...now].map(last)); return [rank(base.filter((r) => was.has(PER.m(r)))), rank(base.filter((r) => now.has(PER.m(r))))]; };
  if (k.form === "figure" || k.form === "gauge") {
    if (k.cw) return [sum(all), y ? chg(sum(mo[y]), sum(mo[z]), 1) : null, ms.length > 1 ? sum(mo[ms[0]]) : null, ms.length > 1 ? sum(mo[z]) : null];
    if (!k.calc) return [sum(all)]; if (/^prev/.test(k.calc)) return [y ? chg(sum(mo[y]), sum(mo[z]), pct) : null];
    const b0 = named ? all : base; if (!b0.length) return [null]; const [a, b] = far(b0); return [a.length ? chg(sum(a), sum(b), pct) : null];
  }
  if (k.form === "spark") return [sum(all), y ? chg(sum(mo[y]), sum(mo[z]), 1) : null, ms.length > 1 ? sum(mo[ms[0]]) : null, ms.length > 1 ? sum(mo[z]) : null];
  if (t.per) {
    const g = t.per, m = each(g), ps = Object.keys(m).sort(), v = (p) => m[p] ? sum(m[p]) : null;
    if (k.form === "pivot") { const cs = t.mixed ? [...new Set(ps.concat(keys(g, all)))].sort() : ps, dif = (p) => { const i = ps.indexOf(p); return i > 0 ? chg(v(ps[i - 1]), v(p), k.pv.v[t.mixed ? 1 : 0].as === "pdf" ? (v(ps[i - 1]) > 0 ? 1 : 2) : 0) : null; }; return [].concat(...cs.map((p) => t.mixed ? [sum(all.filter((r) => PER[g](r) === p)), dif(p)] : [dif(p)])); }
    if (!k.calc) return keys(g, all).map((p) => sum(all.filter((r) => PER[g](r) === p)));
    if (/^prev/.test(k.calc)) return ps.map((p, i) => i ? chg(v(ps[i - 1]), v(p), pct) : null);
    if (/^yoy/.test(k.calc)) return ps.filter((p) => m[last(p)]).map((p) => chg(v(last(p)), v(p), pct));
    const b0 = named ? all : base, ks = keys(g, b0), so = (p) => sum(rank(b0.filter((r) => PER[g](r).slice(0, 4) === p.slice(0, 4) && PER[g](r) <= p)));
    if (k.calc === "ytdy") return ks.filter((p) => ks.includes(last(p)) && so(p) !== null && so(last(p)) !== null).map((p) => so(p) - so(last(p)));      // (a year with nothing ranked so far is no nought)
    let run = 0, yr = ""; return keys(g, all).map((p) => { if (k.calc === "ytd" && p.slice(0, 4) !== yr) { yr = p.slice(0, 4); run = 0; } return (run += sum(all.filter((r) => PER[g](r) === p)) || 0); });
  }
  // by Way or by Land: each one's part of the change, then in all
  const c = k.dims[0] === "d0" ? 1 : 2; let A = mo[y] || [], B = mo[z] || []; if (!y && k.cmp !== "ytd") return ["none"];
  if (k.cmp === "yoy") A = mo[last(z)] || []; if (k.cmp === "ytd") [A, B] = far(named ? all : base); if (k.form === "bridge" && !A.length) return ["none"];
  const mem = [...new Set((k.form === "bridge" ? [] : all).concat(A, B).map((r) => r[c]))].sort(), one = (x, b9) => sum(b9.filter((r) => r[c] === x)) || 0, d = {}; mem.forEach((x) => { d[x] = one(x, B) - one(x, A); });
  return k.form === "bridge" ? [sum(A), sum(B)].concat(mem.filter((x) => d[x]).map((x) => x + " " + d[x])) : mem.filter((x) => d[x]).map((x) => x + " " + d[x]).concat("Total " + ((sum(B) || 0) - (sum(A) || 0)));
}

// ---- the tiles
const TILES = [], CALCS = ["prev", "prevp", "yoy", "yoyp"], add = (sheet, filter, name, def, x) => { const F = FILTERS[filter]; TILES.push(Object.assign({ sheet, filter, name: "T" + TILES.length + " " + name + ", " + filter, def: Object.assign({ type: "kpi", size: "w12", split: "", m: "m0", dims: [], n: 20, f: F.f }, def) }, x)); };
Object.keys(SHEETS).forEach((s) => Object.keys(FILTERS).filter((f) => s === "ends" ? FILTERS[f].both || f === "the 2 largest" : s === "odd" || !FILTERS[f].both).forEach((f) => {
  const G = s === "days" || s === "ends" ? ["d", "w", "m", "q", "y"] : ["m", "q", "y"], R = FILTERS[f].col === 1;
  CALCS.forEach((c) => { add(s, f, "figure " + c, { form: "figure", calc: c }); }); add(s, f, "gauge prev", { form: "gauge", calc: "prev", target: 50 }); add(s, f, "figure", { form: "figure" }, { still: 1 });
  add(s, f, "goal on the month", { form: "figure", cw: "month" }, { goal: 1 }); add(s, f, "small trend", { form: "spark", chg: 1 }, { goal: 1 });
  G.forEach((g) => {
    const pg = g === (s === "days" ? "m" : "m") ? {} : { pg: { month: g } };
    ["columns", "line", "area", "table"].forEach((form) => CALCS.concat("ytdy", "ytd", "run", "").forEach((c) => { if ((g === "y" && /yoy|ytd/.test(c)) || (form !== "columns" && (c === "yoyp" || c === "run")) || (form === "area" && c !== "prev")) return; add(s, f, form + " " + (c || "plain") + " by " + g, Object.assign({ form, dims: ["month"], calc: c }, pg), { per: g, still: /^(ytd|run|)$/.test(c) }); }));
    ["dif", "pdf"].forEach((as) => [0, 1].forEach((mixed) => { [["d1", ""], ["d0", " by land"]].forEach(([k, w]) => add(s, f, "pivot " + as + (mixed ? " beside the figure" : "") + w + " by " + g, { form: "pivot", dims: [k], pv: { r: [{ k }], c: [Object.assign({ k: "month" }, g === "m" ? {} : { g })], v: (mixed ? [{ m: "m0" }] : []).concat({ m: "m0", as }), f: [] } }, { per: g, mixed, names: k === "d0" && R, still: k === "d0" && R })); }));
  });
  ["d1", "d0"].forEach((k) => { const names = k === "d0" && R, w = k === "d0" ? " by land" : " by way"; add(s, f, "table change" + w, { form: "table", dims: [k], chg: 1, tot: "sum" }, { names, still: names }); ["", "yoy", "ytd"].forEach((cmp) => add(s, f, "what changed " + (cmp || "latest") + w, { form: "bridge", dims: [k], cmp }, { names, still: names })); });
}));
// a row a day for two years: the year to date on the year before, day by day. Every figure as the others, and how many rows one press walks (the lists over a hundred long it goes through): some
// times those there are, however many days the axis has (each day asked for by itself froze the page at 250,000 rows, the review of 27 December 2026)
SHEETS.many = () => Array.from({ length: 900 }, (_, i) => { const d = new Date(Date.UTC(2025, 0, 1 + Math.floor(i * 700 / 900))).toISOString().slice(0, 10); return [d, LANDS[(i * 7 + Math.floor(i / 9)) % 5], WAYS[i * 5 % 3 % 2], "S" + i % 3, (i * 37 + Math.floor(i / 7) * 11) % 90 - 12, 1 + i % 7]; });
["the 2 largest", "the 5 largest rows", "above average"].forEach((f) => add("many", f, "line ytdy by d", { form: "line", dims: ["month"], calc: "ytdy", pg: { month: "d" } }, { per: "d", many: 1 })); const MANY = 150;      // (7 to 20 times in the app and 34 to 82 in the page; asked day by day 1,449 to 2,276 and 393 to 926)
TILES.forEach((t, i) => { t.def.id = "zq" + String(i).padStart(5, "0") + "a"; t.def.title = t.name; if (FILTERS[t.filter].plain) t.still = 1; });

// answers worked out by hand, beside those the check works out from the rows
const HAND = { "figure yoy, the 2 largest of three": [450], "figure yoyp, the 2 largest of three": [31.25], "what changed ytd by way, the 2 largest of three": [1440, 1890, "Shop 250", "Web 200"], "columns ytdy by m, the 2 largest of three": [50, 100, 150, 200, 250, 300, 350, 400, 450] };
Object.keys(HAND).forEach((k) => { const t = TILES.find((x) => x.sheet === "ends" && x.name.endsWith(" " + k)), a = JSON.stringify(answer(t, SHEETS.ends())); t.hand = 1; if (a !== JSON.stringify(HAND[k])) { console.error("the check's own answer is not the one worked out by hand: " + k + " " + a); process.exit(1); } });

const shown20 = (t, want) => { if (t.sheet === "ends" && t.def.form === "table" && t.per && want.length > 20) want.length = 20; return want; };      // a table shows its first twenty rows

// ---- what a tile says, in the app and in a page alike: figures as written, in the order of the answers
const read = (pg, file, slide) => pg.evaluate(async ([file, slide]) => {
  const root = file && !slide ? document.getElementById("v").shadowRoot : PORTAL.shell.shown.host.shadowRoot, t0 = Date.now(); while (root.querySelector("[data-wl]") && Date.now() - t0 < 30000) await new Promise((ok) => setTimeout(ok, 50));
  const txt = (n) => n ? n.textContent.replace(/\s+/g, " ").trim() : "", NT = (n) => { const x = n.querySelector(".nt-say"); return x ? txt(x) : "\u0000"; }, out = {};
  (slide ? root.querySelectorAll(".wg-kpi, .wg-bad") : root.querySelectorAll("[data-wg]")).forEach((n) => {
    const t = txt(n.querySelector("h3, h4")).replace(/ \(\d+\)$/, ""); if (!/^T\d+ /.test(t)) return; const form = t.split(" ")[1].replace(",", ""), per = / by [mqwdy],/.test(t), figs = [];
    const marks = [...n.querySelectorAll("[aria-label]")].map((x) => x.getAttribute("aria-label")).filter((x) => /: [+\u2212-]?[\d.,]+(%|\b)|: No figure/.test(x) && !/ideas?: /.test(x)), val = (x) => /: No figure/.test(x) ? "\u2013" : x.replace(/^.*?: /, "").split(/[ ,](?=[^\d])/)[0];
    if (/^(figure|gauge)$/.test(form)) figs.push(txt(n.querySelector(".wg-fig b, .wg-gmid b")) || "\u2013");
    else if (/^(goal|small)$/.test(form)) { figs.push(txt(n.querySelector(".wg-fig b, .gl-fig b, b"))); const c = [...n.querySelectorAll("*")].map((x) => /^([\u2191\u2193\u2197\u2198\u25b2\u25bc\u2192]?)\s*([+\u2212-]?[\d.,]+%|No change) on [A-Z][a-z]{2}( \d{4})?$/.exec(txt(x))).filter(Boolean)[0]; figs.push(c ? (/[\u2193\u2198\u25bc]/.test(c[1]) && !/^[-\u2212]/.test(c[2]) ? "-" : "") + c[2].replace("No change", "0%") : "\u2013"); const e = [...n.querySelectorAll(".wg-spends span, .gl-ends span")].map((x) => txt(x).replace(/^[A-Z][a-z]{2} ?(\d{4} )?/, "")); figs.push(e[0] || "\u2013", e[e.length - 1] || "\u2013"); }
    else if (form === "pivot") { const tr = [...n.querySelectorAll("tr")].filter((x) => x.querySelector("td[data-c]")).pop(), cs = tr ? [...tr.querySelectorAll("td[data-c]")] : []; const cols = n.querySelectorAll("td[data-c]").length ? cs : []; const grand = [...new Set(cols.map((x) => x.dataset.c.split("|")[1]))].pop(); cols.filter((x) => x.dataset.c.split("|")[1] !== grand).forEach((x) => figs.push(txt(x) || "\u2013")); }
    else if (form === "table" && per) [...n.querySelectorAll("tbody tr")].forEach((r) => figs.push(txt(r.cells[1]) || "\u2013"));
    else if (form === "table") { const h = [...n.querySelectorAll("thead th")].findIndex((x) => /\u2192/.test(txt(x))); if (h < 0) figs.push("none"); else [...n.querySelectorAll("tbody tr, tfoot tr")].forEach((r) => { const v = txt(r.cells[h]).split(/\s/)[0]; if (v && v !== "\u2013") figs.push(txt(r.cells[0]) + " " + v); else if (txt(r.cells[0]) === "Total") figs.push("Total 0"); }); }
    else if (form === "what") { const m = marks.map((x) => [x.replace(/: .*$/, ""), val(x)]); if (!m.length) figs.push("none"); else { figs.push(m[0][1], m[m.length - 1][1]); m.slice(1, -1).forEach((x) => figs.push(x[0] + " " + x[1])); } }
    else marks.forEach((x) => figs.push(val(x)));
    const cells = form === "table" && !per ? [...n.querySelectorAll("tbody tr, tfoot tr")].map((r) => [...r.cells].map(txt).join(" | ")).sort() : null;      // every cell of a table by members, whatever order its rows stand in
    out[t] = { figs, cells, only: slide ? (/Only .*?\.( The change ranks each [a-z]+ by itself\.)?/.exec(txt(n)) || [""])[0] : [...n.querySelectorAll(".wg-only")].map(txt).join(" "), text: txt(n).replace(NT(n), ""), stood: !!n.querySelector(".v-stood") };
  }); return out;
}, [file, !!slide]);
// a figure as written beside the one worked out: to the last place it shows
function same(w, v) {
  if (typeof v === "string") { if (v === "none") return w === "none"; const a = /^(.*) (\S+)$/.exec(w || ""), b = /^(.*) (\S+)$/.exec(v); return !!a && a[1] === b[1] && same(a[2], +b[2]); }
  if (v == null) return /^(|\u2013|-|No figure)$/.test(w || "\u2013"); const s = String(w).replace(/[,%]/g, "").replace(/\u2212/g, "-"), n = parseFloat(s), d = (s.split(".")[1] || "").replace(/\D/g, "").length; return isFinite(n) && Math.abs(n - v) <= 0.5 * Math.pow(10, -d) + 1e-7;
}
const agree = (t, figs, want) => { if (!figs.length && want.every((v) => v === null)) return true; const s = /^what changed|^table change/.test(t.name.replace(/^T\d+ /, "")), k = s ? (l) => l.slice().sort((a, b) => String(a) < String(b) ? -1 : 1) : (l) => l, n = s && t.def.form === "bridge" && want[0] !== "none" ? 2 : 0, a = figs.slice(0, n).concat(k(figs.slice(n))), b = want.slice(0, n).concat(k(want.slice(n))); return a.length === b.length && b.every((v, i) => same(a[i], v)); };

// whether anything is compared there at all: only then the tile says that each period is ranked by itself
const compared = (t, want) => t.def.cw || t.def.form === "spark" ? want[1] != null : want[0] !== "none" && want.some((v, i) => v != null && (!t.mixed || i % 2 === 1));
const PRESS = [["Month", "2026-04", (r) => r[0].slice(0, 7) === "2026-04"], ["Month", "2026-04", null], ["Way", "Web", (r) => r[2] === "Web"], ["Way", "Web", null], ["Land", "Peru", (r) => r[1] === "Peru"], ["Land", "Peru", null], ["Shop", "S1", (r) => r[3] === "S1"]];
const press = (pg, file, a) => pg.evaluate(async ([file, a]) => {
  const R = () => file ? document.getElementById("v").shadowRoot : PORTAL.shell.shown.host.shadowRoot, wait = (n) => new Promise((ok) => setTimeout(ok, n)), txt = (n) => n.textContent.replace(/\s+/g, " ").trim();
  const chip = a[2] ? null : [...R().querySelectorAll(".chips .chipx")].find((x) => txt(x).indexOf(a[3]) >= 0); if (chip) { chip.click(); await wait(250); return; }
  const b = [...R().querySelectorAll(".ddb")].find((x) => txt(x).indexOf(a[0]) === 0); if (!b) throw new Error("no filter " + a[0]); b.click(); await wait(120); const o = [...R().querySelectorAll(".pop .opt, .pop [role=option]")].find((x) => txt(x).replace(/^✓\s*/, "").indexOf(a[3]) === 0); if (!o) throw new Error("no name " + a[1]); o.click(); await wait(120);
  const d = [...R().querySelectorAll(".pop .popf button")].find((x) => txt(x) === "Done"); if (d) d.click(); await wait(250);
}, [file, [a[0], a[1], !!a[2], a[0] === "Month" ? "Apr 2026" : a[1]]]);

(async () => {
  const whole = require("./whole.js").whole, raw = whole(ARGS[0] || require("./testpage.js").file()), raw2 = BESIDE ? whole(BESIDE) : null, b = await chromium.launch(), off = [], errors = []; let n = 0, stood = 0;
  const T = AWAY ? [] : TILES.filter((t, i) => t.many ? PART.length < 2 || PART[0] === 1 : (PART.length < 2 || i % PART[1] === PART[0] - 1) && (!ONLY || ONLY.split("|").some((w) => t.name.indexOf(w) >= 0)) && (!SHORT || ONLY || t.hand || (i * 7 + Math.floor(i / 11)) % 17 === 0)).filter((t) => !t.many || !ONLY || ONLY.split("|").some((w) => t.name.indexOf(w) >= 0)), jobs = [];
  Object.keys(SHEETS).forEach((s) => { const l = T.filter((t) => t.sheet === s); for (let i = 0; i < l.length; i += 45) jobs.push([s, l.slice(i, i + 45)]); });
  const board = async (c, html, s, l) => {
    const p = await c.newPage(); p.on("pageerror", (e) => errors.push("app: " + e.message)); await p.route("https://portal.test/**", (r) => r.fulfill({ contentType: "text/html", body: html })); await p.goto("https://portal.test/index.html#home");
    const up = () => p.waitForFunction(() => window.PORTAL && PORTAL.shell && PORTAL.shell.pages && PORTAL.shell.pages.make && PORTAL.shell.shown, null, { timeout: 60000 }); await up(); await p.waitForTimeout(400);
    const key = await p.evaluate(async (t) => (await PORTAL.shell.pages.make("lands.csv", new TextEncoder().encode(t), "Lands")).key, csv(SHEETS[s]()));
    await p.evaluate(([k, items]) => { localStorage.setItem("portal.widgets", JSON.stringify({ [k]: { v: 2, cur: "E", star: "e1", views: [{ id: "e1", name: "E", seen: items.map((x) => x.id), items }] } })); location.hash = "#" + k; }, [key, l.map((t) => t.def)]);
    await p.reload(); await up(); await p.waitForFunction((n9) => { const q = PORTAL.shell.shown, r = q && q.host && q.host.shadowRoot; return !!r && r.querySelectorAll("[data-wg]").length >= n9 && !!PORTAL.pivot; }, l.length, { timeout: 60000 }).catch(async (e) => { throw new Error("its tiles do not stand: " + await p.evaluate(() => { const q = PORTAL.shell.shown, r = q && q.host && q.host.shadowRoot; return location.hash + " " + (r ? r.querySelectorAll("[data-wg]").length + " " + r.textContent.replace(/\s+/g, " ").slice(0, 200) : "no root") + " " + !!PORTAL.pivot; })); }); await p.evaluate(() => { PORTAL.lateTiles = false; }); await p.waitForTimeout(500); return p;
  };
  const run = async ([s, l]) => {
    const fresh = async () => { const c = await b.newContext({ viewport: { width: 1500, height: 1000 }, reducedMotion: "reduce" }); await c.addInitScript(() => { window.__html = []; try { localStorage.setItem("portal-normal", "1"); localStorage.setItem("portal.sample", "1"); } catch (e) {} window.claude = { use: (k) => Promise.resolve(k === "downloads" ? { save: (r) => { window.__html.push(r); return Promise.resolve({ status: "saved" }); } } : k === "user" ? { canEdit: () => Promise.resolve(true) } : null) }; }); return c; };
    const c = await fresh(), p = await board(c, raw, s, l), c2 = raw2 ? await fresh() : null, p2 = raw2 ? await board(c2, raw2, s, l) : null;
    await p.click("#portal-save"); await p.waitForSelector("#dl-go"); await p.waitForTimeout(300); await p.evaluate(() => [...document.querySelectorAll(".pz-kinds [data-k]")].find((x) => x.textContent.trim() === "HTML").click()); await p.waitForTimeout(200); await p.click("#dl-go"); await p.waitForFunction(() => window.__html.length > 0, null, { timeout: 60000 });
    const text = await p.evaluate(async () => { const f = window.__html.pop(); return typeof f.data === "string" ? f.data : await new Response(f.data).text(); }); await p.keyboard.press("Escape"); await p.waitForTimeout(200);
    const q = await c.newPage(); q.on("pageerror", (e) => errors.push("page: " + e.message + " " + (process.env.STACK ? e.stack : ""))); await q.route("https://file.test/**", (r) => r.fulfill({ contentType: "text/html", body: text })); await q.goto("https://file.test/f.html"); await q.waitForFunction((k) => { const v = document.getElementById("v"); return !!v && !!v.shadowRoot && v.shadowRoot.querySelectorAll("[data-wg]").length >= k; }, l.length, { timeout: 60000 }); await q.waitForTimeout(500);
    if (s === "many") for (const x of [p, q]) await x.evaluate(() => { window.__walked = 0; ["filter", "forEach", "map", "reduce"].forEach((k) => { const was = Array.prototype[k]; Array.prototype[k] = function () { if (this.length > 100) window.__walked += this.length; return was.apply(this, arguments); }; }); });
    for (const a of [null].concat(SHORT ? PRESS.slice(0, 3) : PRESS)) {
      if (a) { await press(p, false, a); await press(q, true, a); if (p2) await press(p2, false, a); }
      if (a && s === "many") for (const [x, w] of [[p, "the app"], [q, "the page"]]) { const n9 = await x.evaluate(() => { const v = window.__walked; window.__walked = 0; return v; }), all = SHEETS[s]().length * l.length; if (SAY) console.log("rows walked, " + w + ", " + a[1] + ": " + (n9 / all).toFixed(1) + " times those there are, a tile"); if (n9 > MANY * all) off.push("many, " + w + ", " + a[0] + " " + a[1] + ": a press walked the rows " + Math.round(n9 / all) + " times a tile"); }
      // the page's filter on a column the tile filters by itself does not reach it
      const at = a ? a[0] + " " + a[1] + (a[2] ? "" : " off") : "as it opens", A = await read(p, false), B = await read(q, true), Z = p2 ? await read(p2, false) : null;
      for (const t of l) {
        const own = { Land: "d0", Way: "d1" }[a && a[0]], rows = SHEETS[s]().filter((r) => !a || !a[2] || (own && t.def.f[own]) || a[2](r)), want = answer(t, rows, a && a[2] && a[0] === "Month" ? SHEETS[s]() : null), x = A[t.name], y = B[t.name], where = t.name + " | " + s + ", " + at; if (t.many && x && x.figs.length > 19) want.length = Math.min(want.length, x.figs.length); shown20(t, want);      /* (a line of hundreds of points names its first ones) */ if (!x || !y) { off.push(where + ": not there"); continue; }
        if (SAY) console.log(where + "\n   rows  " + JSON.stringify(want.map((v) => typeof v === "number" ? Math.round(v * 100) / 100 : v)) + "\n   app   " + JSON.stringify(x.figs) + " " + x.only + (SAY > 1 || !agree(t, x.figs, want) ? "\n         " + x.text.slice(0, 700) : "") + "\n   page  " + JSON.stringify(y.figs) + (y.stood ? " STOOD" : ""));
        n++; const empty = !rows.filter(FILTERS[t.filter].pre || (() => true)).length; if (empty) continue;
        if (!agree(t, x.figs, want)) off.push(where + ", the app: " + JSON.stringify(x.figs) + " for " + JSON.stringify(want.map((v) => typeof v === "number" ? Math.round(v * 100) / 100 : v)) + (x.figs.length ? "" : " (" + x.text.slice(0, 160) + ")"));
        if (y.stood) { if (a) stood++; } else if (JSON.stringify(x.cells) !== JSON.stringify(y.cells)) off.push(where + ", the page's cells: " + JSON.stringify(y.cells) + " beside the app's " + JSON.stringify(x.cells)); else if (JSON.stringify(x.figs) !== JSON.stringify(y.figs) || x.only !== y.only) off.push(where + ", the page: " + JSON.stringify(y.figs) + " " + y.only + " beside the app's " + JSON.stringify(x.figs) + " " + x.only);
        if ((!t.still && compared(t, want)) !== /The change ranks each/.test(x.only)) off.push(where + ", its words: " + x.only);
        if (Z && t.still && Z[t.name] && Z[t.name].text !== x.text) off.push(where + ", other than the other build: " + x.text.slice(0, 200) + "  <>  " + Z[t.name].text.slice(0, 200));
      }
    }
    await c.close(); if (c2) await c2.close();
  };
  // the same tiles as charts of another source on a dashboard with none of its own (`far`), and on slides, there after a press on a mark and back too: the app, then the file it writes
  const away = async ([s, l, how]) => {
    const c = await b.newContext({ viewport: { width: 1500, height: 1000 }, reducedMotion: "reduce" }), p = await c.newPage(); p.on("pageerror", (e) => errors.push(how + ": " + e.message));
    await c.addInitScript(() => { window.__html = []; try { localStorage.setItem("portal-normal", "1"); localStorage.setItem("portal.sample", "1"); } catch (e) {} window.claude = { use: (k) => Promise.resolve(k === "downloads" ? { save: (r) => { window.__html.push(r); return Promise.resolve({ status: "saved" }); } } : k === "user" ? { canEdit: () => Promise.resolve(true) } : null) }; });
    await p.route("https://portal.test/**", (r) => r.fulfill({ contentType: "text/html", body: raw })); await p.goto("https://portal.test/index.html#home"); const up = () => p.waitForFunction(() => window.PORTAL && PORTAL.shell && PORTAL.shell.pages && PORTAL.shell.pages.make && PORTAL.shell.shown, null, { timeout: 60000 }); await up(); await p.waitForTimeout(400);
    const key = await p.evaluate(async (t) => (await PORTAL.shell.pages.make("lands.csv", new TextEncoder().encode(t), "Lands")).key, csv(SHEETS[s]())), slide = how === "slide", at = "apsl01";
    if (slide) await p.evaluate(([id, key, defs]) => { const put = (n, v) => localStorage.setItem(n, JSON.stringify(v)), when = "2026-06-30T08:00:00.000Z", o = (id, kpi, i) => ({ id, k: "chart", from: key, x: 0.3 + 0.01 * i, y: 1, w: 9, h: 4.2, kpi: Object.assign({}, kpi, { id }) }); put("portal.slides", [{ id, title: "Lands", lead: "", when }]); put("portal.decks", [{ id: "apdeck1", title: "Own", slides: [id], when }]); put("portal.canvas", { v: 1, slides: { [id]: { objs: defs.map((d, i) => o("oap" + String(i).padStart(5, "0"), d, i)).concat(o("oapbars1", { type: "kpi", form: "bars", m: "m0", dims: ["d1"], size: "w6", title: "Bars" }, 0)) } } }); location.hash = "#slide-" + id; }, [at, key, l.map((t) => t.def)]);
    else await p.evaluate(async ([key, defs]) => { const k = "page-" + await PORTAL.shell.pages.blank("Together"), items = defs.map((d) => ({ id: d.id, type: "far", from: key, size: "w12", kpi: d, name: d.title })); localStorage.setItem("portal.widgets", JSON.stringify({ [k]: { v: 2, cur: "E", star: "e1", views: [{ id: "e1", name: "E", seen: items.map((x) => x.id), items }] } })); location.hash = "#" + k; }, [key, l.map((t) => t.def)]);
    await p.reload(); await up(); const full = (pg, sel) => pg.waitForFunction(([n9, sel]) => { const v = document.getElementById("v"), q = window.PORTAL && PORTAL.shell && PORTAL.shell.shown, r = q && q.host ? q.host.shadowRoot : v && v.shadowRoot; return !!r && [...r.querySelectorAll(sel)].filter((x) => /^T\d+ /.test((x.querySelector("h3, h4") || x).textContent.trim()) && !x.querySelector("[data-due]")).length >= n9; }, [l.length, sel], { timeout: 60000 });
    const sel = slide ? ".wg-kpi, .wg-bad" : "[data-wg]"; await full(p, sel); await p.waitForTimeout(700);
    await p.click("#portal-save"); await p.waitForSelector("#dl-go"); await p.waitForTimeout(300); await p.evaluate(() => [...document.querySelectorAll(".pz-kinds [data-k]")].find((x) => x.textContent.trim() === "HTML").click()); await p.waitForTimeout(200); await p.click("#dl-go"); await p.waitForFunction(() => window.__html.length > 0, null, { timeout: 60000 });
    const text = await p.evaluate(async () => { const f = window.__html.pop(); return typeof f.data === "string" ? f.data : await new Response(f.data).text(); }), c2 = await b.newContext({ viewport: { width: 1500, height: 1000 }, reducedMotion: "reduce" }), q = await c2.newPage(); q.on("pageerror", (e) => errors.push(how + ", its file: " + e.message)); await p.keyboard.press("Escape");
    await q.route("https://file.test/**", (r) => r.fulfill({ contentType: "text/html", body: text })); await q.goto("https://file.test/f.html" + (slide ? "#slide-" + at : "")); await full(q, sel); await q.waitForTimeout(700);
    const tap = (pg) => pg.evaluate(async () => { const r = PORTAL.shell.shown.host.shadowRoot, t = [...r.querySelectorAll(".wg-kpi")].find((x) => (x.querySelector("h3, h4") || x).textContent.trim() === "Bars"), m = [...t.querySelectorAll(".rk")].find((x) => /Web/.test(x.textContent)); m.dispatchEvent(new MouseEvent("click", { bubbles: true, composed: true })); await new Promise((ok) => setTimeout(ok, 500)); });
    for (const a of slide ? ["as it opens", "Web pressed", "and back"] : ["as it opens"]) {
      if (a !== "as it opens") { await tap(p); await tap(q); } const A = await read(p, false, slide), B = await read(q, true, slide);
      for (const t of l) { const rows = SHEETS[s]().filter((r) => a !== "Web pressed" || t.def.f.d1 || r[2] === "Web"), want = shown20(t, answer(t, rows)), x = A[t.name], y = B[t.name], where = how + ", " + t.name + " | " + s + ", " + a; if (!x || !y) { off.push(where + ": not there"); continue; } n++; if (SAY) console.log(where + "\n   rows  " + JSON.stringify(want) + "\n   app   " + JSON.stringify(x.figs) + " " + x.only + "\n   file  " + JSON.stringify(y.figs));
        if (!agree(t, x.figs, want)) off.push(where + ", the app: " + JSON.stringify(x.figs) + " for " + JSON.stringify(want) + " " + x.text.slice(0, 200)); if (JSON.stringify(x.figs) !== JSON.stringify(y.figs)) off.push(where + ", its file: " + JSON.stringify(y.figs) + " beside the app's " + JSON.stringify(x.figs)); if ((!t.still && compared(t, want)) !== /The change ranks each/.test(x.text)) off.push(where + ", its words: " + x.text.slice(-200)); }
    }
    await c.close(); await c2.close();
  };
  if (!BESIDE) ["far", "slide"].forEach((how, h9) => Object.keys(SHEETS).forEach((s, k9) => { const l = TILES.filter((t, i) => t.sheet === s && !t.many && (!ONLY || ONLY.split("|").some((w) => t.name.indexOf(w) >= 0)) && !/^names|^at least/.test(t.filter) && (i * 5 + h9 * 3 + PART[0]) % (SHORT ? 61 : 13) === 0).slice(0, SHORT ? 10 : 24); if (l.length && (!SHORT || (h9 + k9) % 2 === 0)) jobs.push([s, l, how]); }));
  let i = 0; await Promise.all([0, 1, 2, 3].map(async () => { while (i < jobs.length) { const j = jobs[i++]; try { await (j[2] ? away : run)(j); } catch (e) { off.push(j[0] + ": stopped: " + e.message.split("\n")[0]); } } })); await b.close();
  off.slice(0, 60).forEach((x) => console.log("  FAIL  " + x)); if (off.length > 60) console.log("  ... " + (off.length - 60) + " more"); [...new Set(errors)].slice(0, 8).forEach((x) => console.log("  FAIL  an error: " + x));
  console.log(n + " tiles read, " + T.length + " kinds, the rows beside the app and its downloaded page" + (stood ? ", " + stood + " stand there as they stood" : "") + ": " + (off.length || errors.length ? off.length + " say otherwise" : "each says what its rows say")); process.exit(off.length || errors.length ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
