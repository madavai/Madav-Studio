
(() => {
"use strict";
var isHolder = (x) => (typeof x === "object" || typeof x === "function") && x !== null;
function carry(shared, offered, list) {
if (!isHolder(shared)) throw new Error(`The bridge (${list.from}): the old shared name is not there.`);
for (const name of Object.keys(offered)) {
if (!list.carried.includes(name) && !list.dropped.includes(name)) {
throw new Error(`The bridge (${list.from}): "${name}" is not on the list of what existed. The bridge only carries what existed: nothing new is written against it.`);
}
}
const order2 = [...list.carried].sort((a, b) => a.split(".").length - b.split(".").length || (a < b ? -1 : a > b ? 1 : 0));
hang: for (const name of order2) {
if (!Object.prototype.hasOwnProperty.call(offered, name) || offered[name] === void 0) {
throw new Error(`The bridge (${list.from}): "${name}" is still asked for by an old script, and the moved part does not offer it.`);
}
const steps = name.split(".");
const last = steps.pop();
let holder = shared;
for (const [i, step] of steps.entries()) {
const next = holder[step];
if (!isHolder(next) && list.where.includes(name)) continue hang;
if (!isHolder(next)) {
throw new Error(`The bridge (${list.from}): "${name}" cannot be hung, because "${steps.slice(0, i + 1).join(".")}" is not there yet. What offers it must stand earlier in the page.`);
}
holder = next;
}
holder[last] = offered[name];
}
}
function sourcesRules(ask) {
function holds(o, k) {
return !!o && Object.prototype.hasOwnProperty.call(o, k);
}
function text(v, n) {
return String(v == null ? "" : v).replace(/[\u0000-\u001f<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, n);
}
function isCut(v) {
return !!v && typeof v === "object" && !Array.isArray(v) && v.n >= 0 && v.parts >= 0;
}
var TOTS = { sum: 1, avg: 1 };
var RANGES = { en: ["Below $1", "$1 to $2", "$1 and above"], fr: ["Moins de $1", "$1 \xE0 $2", "$1 et plus"], es: ["Menos de $1", "$1 a $2", "$1 y m\xE1s"] };
function ranges(e, l) {
var W = RANGES[l === "fr" || l === "es" ? l : "en"], f = function(i, a, b) {
return W[i].replace("$1", e[a].toLocaleString("en-US")).replace("$2", b == null ? "" : e[b].toLocaleString("en-US"));
}, out = [f(0, 0)];
for (var j = 1; j < e.length; j++) out.push(f(1, j - 1, j));
out.push(f(2, e.length - 1));
return out;
}
var PLAINF = /^=\{([^{}<:^]+)\}([-+*/])(?:\{([^{}<:^]+)\}|\(?-?\d+(?:\.\d+)?%?\)?)$/, OURS = /^(From|D\u2019apr\u00e8s|A partir de|Running total of|Total cumul\u00e9 de|Total acumulado de|Share of|Part de|Parte de) /;
function chosen(c, d) {
var t = d && d.look && d.look.tot, k = ask.ownKey(c);
return t && holds(t, k) && TOTS[t[k]] === 1 ? t[k] : perMade(d, k) ? "avg" : "";
}
function hand(c, d) {
var t = d && d.look && d.look.tot, k = ask.ownKey(c);
return !!t && holds(t, k) && TOTS[t[k]] === 1;
}
function perOf(d, k) {
var p = d && d.look && d.look.per;
return p && holds(p, k) ? p[k] : 0;
}
function perMade(d, k) {
return (perOf(d, k) & 1) === 1;
}
function handKind(d, k) {
var h = d && d.kinds, t = d && d.look && d.look.tot, l = String(((d || {}).labels || {})[k]);
return !!(h && holds(h, l) && !(perOf(d, k) & 2)) || !!(t && holds(t, k));
}
function isRate(c, d, deep) {
var IN = ask.page(), own = chosen(c, d), adds = function(k) {
var o = (d.calc || []).filter(function(x) {
return x && x !== c && x.id && x.name && ask.ownKey(x) === k;
})[0];
return !k || (o ? (deep || 0) > 20 || !isRate(o, d, (deep || 0) + 1) : (d.avg || []).indexOf(ask.keyNow(d, k) || k) < 0);
}, m;
if (own || c.is === "avg" || c.avg) return own !== "sum";
if (c.kind === "fm") {
m = PLAINF.exec(c.fm);
if (!m && OURS.test(c.name)) return false;
c = m ? { name: c.name, op: m[2], a: m[1], b: m[3] || "" } : { name: c.name };
}
return !!IN && ask.rated(String(c.name), { op: c.op, two: !!c.b, amount: adds(c.a) && adds(c.b) });
}
function ratio(text2) {
var T = String(text2 == null ? "" : text2).replace(/^\s*=/, "").match(/\s*(\{[^{}<:^]+\}|\d+(?:\.\d+)?(?:[eE][-+]?\d+)?|[-+*\/()%]|\S)/g) || [], i = 0, bad = false, X;
T = T.map(function(t) {
return t.trim();
});
function times(x, y, by) {
return { u: x.u.concat(by ? y.d : y.u), d: x.d.concat(by ? y.u : y.d), n: x.n * (by ? y.m : y.n), m: x.m * (by ? y.n : y.m) };
}
function one() {
var t = T[i++], x;
if (t === "-" || t === "+") {
x = one();
if (t === "-") x.n = -x.n;
return x;
}
if (t === "(") {
x = many();
if (T[i++] !== ")") bad = true;
} else if (t && t.charAt(0) === "{") x = { u: [t.slice(1, -1)], d: [], n: 1, m: 1 };
else if (t && /^\d/.test(t)) x = { u: [], d: [], n: +t, m: 1 };
else {
bad = true;
return { u: [], d: [], n: 1, m: 1 };
}
while (T[i] === "%") {
i++;
x.m *= 100;
}
return x;
}
function many() {
var x = one(), t;
while (!bad && (T[i] === "*" || T[i] === "/")) {
t = T[i++];
x = times(x, one(), t === "/");
}
return x;
}
X = many();
return bad || i !== T.length || X.u.length !== 1 || X.d.length !== 1 || !X.n || !X.m || !isFinite(X.n) || !isFinite(X.m) ? null : { a: X.u[0], b: X.d[0], n: X.n, m: X.m };
}
function divided(c, d, deep, any) {
if (!c || !d || c.kind !== "calc" && c.kind !== "fm" || c.is === "dim" || (deep || 0) > 20 || !any && hand(c, d)) return null;
var q = c.kind === "fm" ? ratio(c.fm) : c.op === "/" && c.b ? { a: c.a, b: c.b, n: 1, m: 1 } : null, k = 1;
if (!q) return null;
var own = function(y) {
return (d.calc || []).filter(function(x) {
return x && x !== c && x.id && x.name && ask.ownKey(x) === y;
})[0];
}, sums = d.sums || [];
var side = function(y) {
var o = own(y), z;
if (o) return (o.kind === "calc" || o.kind === "fm") && o.is !== "dim" && !divided(o, d, (deep || 0) + 1) && !isRate(o, d) ? y : null;
z = ask.keyNow(d, y) || y;
return sums.indexOf(z) >= 0 && (d.avg || []).indexOf(z) < 0 && !(d.mixed || {})[z] ? z : null;
};
q = { a: side(q.a), b: side(q.b), n: q.n, m: q.m, sn: q.n, sm: q.m };
if (!q.a || !q.b) return null;
if (!own(q.a) && ask.perKept(d, q.a)) {
if (c.kind === "fm") q.m *= 100;
else q.sn *= 100;
}
if (!own(q.b) && ask.perKept(d, q.b)) {
if (c.kind === "fm") q.n *= 100;
else q.sm *= 100;
}
return q;
}
function derive(d) {
d = ask.renamed(d);
var calc = (d.calc || []).filter(function(c) {
return c && c.id && c.name;
});
if (!calc.length) return d;
var C = {};
d.cols.forEach(function(n, i) {
C[n] = i;
});
var all = Array.isArray(d.rows), each = function(fn) {
if (all) out.rows.forEach(fn);
};
var days = Array.isArray(d.said) && d.said.length ? d.said : null, w = d.cols.length;
var out = { title: d.title, source: d.source, dims: {}, cols: d.cols.slice(), sums: d.sums.slice(), labels: {}, month: d.month, rows: all ? d.rows.map(function(r) {
return days ? r.slice(0, w) : r.slice();
}) : d.rows, links: d.links, own: {} }, k;
if (d.words) out.words = d.words;
if (d.filed) out.filed = Object.assign({}, d.filed);
if (Array.isArray(d.avg)) out.avg = d.avg.slice();
if (d.mixed) out.mixed = d.mixed;
if (Array.isArray(d.filters)) out.filters = d.filters.slice();
if (d.face) out.face = Object.assign({}, d.face);
if (d.look && d.look.mine) out.mine = d.look.mine;
for (k in d.dims) out.dims[k] = d.dims[k];
for (k in d.labels) out.labels[k] = d.labels[k];
var rate = function(c, key) {
var q = divided(c, d);
if (q || divided(c, d, 0, true)) (out.divs = out.divs || {})[key] = 1;
if (q) {
(out.over = out.over || {})[key] = q;
if (!isRate(c, d)) q.each = 1;
}
if (q || isRate(c, d)) out.avg = (out.avg || []).concat([key]);
};
calc.forEach(function(c) {
var key = ask.ownKey(c), i, j, names2, at;
if (c.kind === "group" && d.dims[c.of]) {
i = C[c.of];
names2 = [];
at = {};
var to = (Array.isArray(d.dims[c.of]) ? d.dims[c.of] : []).map(function(v) {
var n = c.map && Object.prototype.hasOwnProperty.call(c.map, v) ? c.map[v] : c.rest || v;
if (!Object.prototype.hasOwnProperty.call(at, n)) {
at[n] = names2.length;
names2.push(n);
}
return at[n];
});
if ((d.face || {})[c.of] === 1 && !c.rest && !Object.keys(c.map || {}).some(function(v) {
return ask.signed(c.map[v]);
})) out.face[key] = 1;
out.dims[key] = names2;
each(function(r) {
r.push(to[r[i]]);
});
} else if (c.kind === "band" && C[c.of] != null && d.sums.indexOf(c.of) >= 0 && c.edges && c.edges.length) {
i = C[c.of];
var e = c.edges, none = -1;
names2 = ranges(e, c.nl);
out.dims[key] = names2;
each(function(r) {
var x = r[i], b = 0;
if (x == null) {
if (none < 0) none = names2.push("Not given") - 1;
r.push(none);
return;
}
while (b < e.length && x >= e[b]) b++;
r.push(b);
});
} else if (c.kind === "calc" && C[c.a] != null && (c.b ? C[c.b] != null : typeof c.num === "number")) {
i = C[c.a];
j = c.b ? C[c.b] : -1;
each(function(r) {
var a = r[i], b = j < 0 ? c.num : r[j], v = c.op === "+" ? a + b : c.op === "-" ? a - b : c.op === "*" ? a * b : b ? a / b : null;
r.push(a == null || b == null || v === null ? null : Math.round(v * 1e4) / 1e4);
});
out.sums.push(key);
rate(c, key);
} else if (c.kind === "fm" && ask.fmStands(d, c)) {
var l = d.made && Array.isArray(d.made[c.id]) ? d.made[c.id] : [];
i = 0;
if (c.is === "dim") {
names2 = [];
at =   new Map();
each(function(r) {
var v = l[i++];
v = v == null || v === "" ? "Not given" : String(v);
j = at.get(v);
if (j === void 0) {
at.set(v, j = names2.length);
names2.push(v);
}
r.push(j);
});
out.dims[key] = names2;
} else {
each(function(r) {
var v = l[i++];
r.push(typeof v === "number" ? v : null);
});
out.sums.push(key);
rate(c, key);
if (c.is === "avg") (out.filed = out.filed || {})[key] = c.name + " %";
}
} else return;
out.cols.push(key);
out.labels[key] = c.name;
out.own[key] = c.id;
if (out.filters && out.dims[key]) out.filters.push(key);
});
Object.keys(out.over || {}).forEach(function(k2) {
if (out.sums.indexOf(out.over[k2].a) < 0 || out.sums.indexOf(out.over[k2].b) < 0) delete out.over[k2];
});
if (out.over && !Object.keys(out.over).length) delete out.over;
if (days) {
out.said = days;
if (d.told) out.told = d.told;
if (all) d.rows.forEach(function(r, i) {
for (var j = 0; j < days.length; j++) out.rows[i].push(r[w + j]);
});
}
return out;
}
function links(d, at) {
var C = {}, said2 = [];
d = d || {};
(d.cols || []).forEach(function(n, i) {
C[n] = i;
});
(d.links || []).forEach(function(l) {
var o = l && typeof at === "function" ? at(l.to) : null;
if (!o || C[l.a] == null || !d.dims[l.a] || !o.dims || !o.dims[l.b]) return;
said2.push({ id: l.id, text: text((d.labels || {})[l.a], 120) + " \u2192 " + text(o.title, 120) });
});
return said2;
}
function beside(a, b) {
var n = a.length, m = b.length, i = 0, j = 0, pairs = [], res = { pairs, out: 0, in: 0 }, d, t, hit;
while (i < n && j < m) {
if (a[i] === b[j]) {
pairs.push([i++, j++]);
continue;
}
hit = 0;
for (d = 1; !hit && (i + d < n || j + d < m); d++) {
if (i + d < n && a[i + d] === b[j]) hit = 1;
else if (j + d < m && a[i] === b[j + d]) hit = 2;
else if (i + d < n && j + d < m && a[i + d] === b[j + d]) hit = 3;
if (hit) break;
}
if (hit === 1) {
res.out += d;
i += d;
} else if (hit === 2) {
res.in += d;
j += d;
} else {
if (!hit) d = Math.min(n - i, m - j);
for (t = 0; t < d; t++) pairs.push([i + t, j + t]);
i += d;
j += d;
}
}
res.out += n - i;
res.in += m - j;
return res;
}
function alike(before, after) {
var B = Array.isArray(before) ? before : [], A = Array.isArray(after) ? after : [], cp = beside((B[0] || []).map(String), (A[0] || []).map(String)).pairs;
var ci = cp.map(function(q) {
return q[0];
}), cj = cp.map(function(q) {
return q[1];
}), s = function(v) {
return v == null ? "" : String(v);
};
return function(i, j) {
var rb = B[i + 1] || [], ra = A[j + 1] || [];
for (var c = 0; c < ci.length; c++) {
var x = rb[ci[c]], y = ra[cj[c]];
if (x !== y && s(x) !== s(y)) return false;
}
return true;
};
}
function edits(before, after, o) {
var B = Array.isArray(before) ? before : [], A = Array.isArray(after) ? after : [], w = function(r, i) {
var v = r ? r[i] : "";
return v == null ? "" : String(v);
};
var hb = (B[0] || []).map(String), ha = (A[0] || []).map(String), cm = beside(hb, ha), cp = cm.pairs, cells = 0, per = cp.map(function() {
return 0;
});
var key = function(r, side) {
var o2 = "";
for (var c = 0; c < cp.length; c++) o2 += w(r, cp[c][side]) + "";
return o2;
};
var same = alike(B, A), nb = Math.max(0, B.length - 1), na = Math.max(0, A.length - 1), most = Math.min(nb, na), top = 0, end = 0;
if (o && o.top >= 0 && o.end >= 0 && o.top + o.end <= most) {
top = Math.floor(o.top);
end = Math.floor(o.end);
} else {
while (top < most && same(top, top)) top++;
while (end < most - top && same(nb - 1 - end, na - 1 - end)) end++;
}
var Bm = B.slice(1 + top, 1 + nb - end), Am = A.slice(1 + top, 1 + na - end);
var kb = Bm.map(function(r) {
return key(r, 0);
}), ka = Am.map(function(r) {
return key(r, 1);
}), rm = beside(kb, ka);
cp.forEach(function(c, i) {
if (hb[c[0]] !== ha[c[1]]) {
cells++;
per[i]++;
}
});
rm.pairs.forEach(function(q) {
if (kb[q[0]] === ka[q[1]]) return;
var rb = Bm[q[0]], ra = Am[q[1]];
for (var c = 0; c < cp.length; c++) if (w(rb, cp[c][0]) !== w(ra, cp[c][1]) && !(o && o.follows && o.follows(1 + top + q[0], cp[c][0], 1 + top + q[1], cp[c][1]))) {
cells++;
per[c]++;
}
});
var out = { cells, rows: rm.out + rm.in, cols: cm.out + cm.in, out: { rows: rm.out, cols: cm.out }, in: { rows: rm.in, cols: cm.in } };
if (cells) {
hb = labelled(hb);
ha = labelled(ha);
out.at = [];
cp.forEach(function(c, i) {
if (per[i]) out.at.push([hb[c[0]], ha[c[1]], per[i]]);
});
}
return out;
}
function labelled(head) {
var used =   Object.create(null);
return head.map(function(t, i) {
var b = String(t).replace(/\s+/g, " ").trim().slice(0, 60) || "Column " + (i + 1), l = b, n = 1;
while (used[l.toLowerCase()]) l = b + " " + ++n;
used[l.toLowerCase()] = 1;
return l;
});
}
function piled(d) {
var t = d && d.typed, at = d && d.sheet && d.sheet.at, n = Array.isArray(at) ? at.length : 0, i, seen;
if (!Array.isArray(t) || !n || n !== t.length) return null;
for (i = 1; i < n; i++) if (!(at[i] > at[i - 1])) break;
if (i >= n) return null;
seen = new Set(at);
return seen.size < n ? { shown: seen.size, of: n } : null;
}
function piledSaid(p, d, edit) {
var held = d && Array.isArray(d.rows) && d.rows.length && d.rows.length <= p.of ? d.rows.length : p.of, n = function(v) {
return { own: " " + String(v).replace(/\B(?=(\d{3})+(?!\d))/g, ",") + ". " };
};
return ["Rows this sheet shows:", n(Math.max(0, held - (p.of - p.shown))), "Rows this data source holds:", n(held), edit ? "Its file was not read whole when it came in, so nothing typed here can be saved. Press Cancel, then Upload, choose the file again, then Replace the existing data." : "Its file was not read whole when it came in. Press Upload, choose the file again, then Replace the existing data: then every row is here."];
}
var PILED = "Nothing was saved: this sheet does not show every row this data source holds, and a save would take the others out. Press Cancel, then Upload, choose the file again, then Replace the existing data.";
var PILED_ADD = "Add is not offered: this data source was not read whole when it came in. Replace its data with the file first; a file can be added after that.";
var PILED_DOWN = ": every row this data source holds, one under the other; its sheet shows fewer";
function twins(d) {
if (!d || !Array.isArray(d.cols) || !Array.isArray(d.rows) || !d.rows.length) return [];
var kind = function(k) {
return k === "month" ? "month" : (d.sums || []).indexOf(k) >= 0 ? "sum" : "dim";
}, low = function(t) {
return String(t == null ? "" : t).toLowerCase();
};
return d.cols.filter(function(a, i) {
return d.cols.some(function(b, j) {
if (a === b || kind(a) === kind(b)) return false;
var x = low((d.labels || {})[a]), y = low((d.labels || {})[b]), one = 0, two = 0;
if (!x || !(x === y && i < j) && y !== x + " 2") return false;
var has = function(r, k, at) {
return kind(k) === "dim" ? ask.written(((d.dims || {})[k] || [])[r[at]]) !== "" : r[at] !== null && r[at] !== void 0 && r[at] !== "";
};
return d.rows.every(function(r) {
var p = has(r, a, i), q = has(r, b, j);
if (p) one++;
if (q) two++;
return !(p && q);
}) && one > 0 && two > 0;
});
}).map(function(k) {
return d.labels[k];
});
}
function anewHolds(old, d, k, by, heads) {
var name = function(r2, q) {
return String((r2.labels || {})[q]);
}, L = function(r2) {
return r2.cols.map(function(q) {
return name(r2, q);
});
}, word = function(x2) {
return x2 == null || x2 === "Not given" ? "" : String(x2);
};
if (k === void 0) return old.rows.length === d.rows.length && !old.counted === !d.counted && String(L(old)) === String(L(d)) && (old.month ? name(old, old.month) : "") === (d.month ? name(d, d.month) : "");
if (old.rows.length !== d.rows.length) return false;
var j = d.cols.indexOf(k), i = L(old).indexOf(name(d, k)), H = labelled(heads || []), c = H.indexOf(name(d, k)), most = 0, n = 0, a, b, r, x, y;
if (i < 0) return false;
H.forEach(function(t, z) {
if (z === c || c < 0) most += by[z] || 0;
});
a = (old.dims || {})[old.cols[i]];
b = (d.dims || {})[k];
for (r = 0; r < d.rows.length && n <= most; r++) {
x = old.rows[r][i];
y = d.rows[r][j];
if (a) x = a[x];
if (b) y = b[y];
if (x !== y && word(x) !== word(y)) n++;
}
return n <= most;
}
function twinsSaid(l) {
return ["The column " + l[0] + " stands here twice: rows added earlier hold it as another kind, so a chart by it counts only a part of the rows.", " ", "To put it right: Earlier versions, Bring back the one from before those rows, then add their file again."];
}
function headLow(d) {
if (!d || !d.source || !d.source.whole) return false;
var h = headAt(d), at = rowsAt(d);
return !(d.cols && d.cols.length) || (at ? at[h] : h) > 0;
}
function rowsAt(d) {
var t = d && d.typed, a = d && d.sheet && d.sheet.at;
return Array.isArray(t) && Array.isArray(a) && a.length === t.length ? a : null;
}
function headAt(d) {
var n = d && d.source ? d.source.head : null, t = d && d.typed;
if (!Array.isArray(t) || !t.length) return 0;
if (typeof n === "number" && n >= 0 && n < t.length) return n;
return ask.namesAt(t.slice(0, 25));
}
function laidOver(k) {
var one =   new Map(), tall = [], l = k && Array.isArray(k.ov) ? k.ov : [];
l.forEach(function(q) {
if (!Array.isArray(q)) return;
if (q[2] === 1) {
var x = one.get(q[0]);
if (x) x.push(q);
else one.set(q[0], [q]);
} else tall.push(q);
});
var on = function(q, r, c) {
return r >= q[0] && r < q[0] + q[2] && c >= q[1] && c < q[1] + q[3] && (r !== q[0] || c !== q[1]);
};
return function(r, c) {
if (!l.length) return false;
var x = one.get(r);
var is = function(q) {
return on(q, r, c);
};
return x && x.filter(is)[0] || tall.filter(is)[0] || false;
};
}
function fillSum(q, word) {
var h = 7, r, c, t, i;
for (r = 0; r < q[2]; r++) for (c = 0; c < q[3]; c++) {
if (!r && !c) continue;
t = String(word(q[0] + r, q[1] + c));
for (i = 0; i < t.length; i++) h = Math.imul(h, 31) + t.charCodeAt(i) | 0;
h = Math.imul(h, 31) + 1 | 0;
}
return h >>> 0;
}
function wordAt(k, g) {
var at = k && Array.isArray(k.at) && k.at.length === g.length ?   new Map() : null;
if (at) k.at.forEach(function(r, i) {
at.set(r, i);
});
return function(r, c) {
var i = at ? at.get(r) : r, t = i === void 0 || !g[i] ? "" : g[i][c];
return t == null ? "" : t;
};
}
function fillsKept(d) {
var k = d && d.sheet, l = k && Array.isArray(k.ov) ? k.ov : [], w, had = {}, out = [];
if (!l.length || !Array.isArray(d.typed)) return null;
w = wordAt(k, d.typed);
l.forEach(function(q) {
var x = [q[2], q[3], fillSum(q, w)], s = x.join();
if (!had[s] && out.length < 5e3) {
had[s] = 1;
out.push(x);
}
});
return out;
}
function refilled(k, g, built) {
var B = built && Array.isArray(built.fills) ? built.fills : null, w, out = [], fa = [];
if (!B || !k || k.ov || !Array.isArray(k.fm) || !ask.wides()) return null;
w = wordAt(k, g);
k.fm.forEach(function(q) {
if (q[3] || !ask.wide(q[2])) return;
for (var i = 0; i < B.length; i++) {
var b = [q[0], q[1], B[i][0], B[i][1]];
if (fillSum(b, w) === B[i][2]) {
out.push(b);
if (ask.before(q[2])) fa.push([q[0], q[1]]);
return;
}
}
});
return out.length ? { ov: out.sort(function(a, b) {
return a[0] - b[0] || a[1] - b[1];
}), fa } : null;
}
function sameFormula(a, b) {
var f = function(t) {
return String(t).replace(/(\$?[A-Za-z]{1,3})\$?\d+/g, "$1#");
};
return !!a && !!b && f(a) === f(b);
}
function headFirst(rows) {
var full = function(r) {
return r.filter(function(t) {
return String(t == null ? "" : t).trim();
}).length;
};
return full(rows[0] || []) < 2 && rows.some(function(r, i) {
return i && full(r) > 1;
}) ? -1 : 0;
}
function headRow(was, at, rows) {
var low = function(t) {
return String(t == null ? "" : t).replace(/\s+/g, " ").trim().toLowerCase();
}, full = function(r) {
return r.filter(function(t) {
return low(t);
}).length;
}, L =   Object.create(null), n = 0, i, k, best, most, top;
at = Math.min(Math.max(0, at | 0), Math.max(0, rows.length - 1));
(was || []).forEach(function(x) {
var t = low(x);
if (t && !L[t]) {
L[t] = 1;
n++;
}
});
if (!n || !rows.length) return at;
var same = function(r) {
var had =   Object.create(null), k2 = 0;
r.forEach(function(x) {
var t = low(x);
if (L[t] && !had[t]) {
had[t] = 1;
k2++;
}
});
return k2;
};
best = at;
most = same(rows[at]);
for (i = 0, k = Math.min(rows.length, at + 25); i < k; i++) {
var q = i === at ? 0 : same(rows[i]);
if (q > most && q * 2 >= n) {
best = i;
most = q;
}
}
if (best > at) {
for (top = full(rows[best]), i = at; i < best; i++) if (full(rows[i]) >= top) return i;
}
return best;
}
function headless(rows, h, o) {
var used =   Object.create(null), out = [], H = rows[h] || [], word = o.word || "Column", w = H.length;
var bare = function(c2) {
return !String(H[c2] == null ? "" : H[c2]).trim();
}, c, k, n;
for (c = 0; c < w; c++) if (!bare(c)) used[String(H[c]).trim().toLowerCase()] = 1;
for (c = 0; c < w; c++) {
k = bare(c) && o.known ? o.known(c) : "";
if (k) used[k.toLowerCase()] = 1;
}
for (c = 0; c < w; c++) {
if (!bare(c) || o.known && o.known(c)) continue;
if (!o.holds(c)) {
out.push({ c, out: true });
continue;
}
n = c;
do {
k = word + " " + ask.colAZ(n++);
} while (used[k.toLowerCase()]);
used[k.toLowerCase()] = 1;
out.push({ c, name: k });
}
return out;
}
function editsKept(old, now, e) {
var src = old && old.source || {}, had = src.edits || {}, n = function(v) {
return +v || 0;
}, out = { cells: n(had.cells) + n(e.cells), rows: n(had.rows) + n(e.rows), cols: n(had.cols) + n(e.cols) }, by = {}, was = {}, L = now.labels || {}, at = {};
if (n(had.cells) && !had.by) return out;
Object.keys(old && old.labels || {}).forEach(function(k) {
was[old.labels[k]] = k;
});
(e.at || []).forEach(function(x) {
at[x[1]] = x;
});
now.cols.forEach(function(k) {
var x = at[L[k]] || [L[k], L[k], 0], v = n((had.by || {})[was[x[0]]]) + x[2];
if (v) by[k] = v;
});
if (out.cells) out.by = by;
return out;
}
function editsSaid(e) {
var bits = [], n = function(v) {
return v.toLocaleString("en-US");
}, put = function(v, one, many) {
if (v > 0) bits.push(v === 1 ? one : n(v) + many);
};
e = e || {};
var o = e.out || {}, i = e.in || {};
put(+e.cells || 0, "1 cell changed", " cells changed");
put(+o.rows || 0, "1 row deleted", " rows deleted");
put(+i.rows || 0, "1 row added", " rows added");
put(+o.cols || 0, "1 column deleted", " columns deleted");
put(+i.cols || 0, "1 column added", " columns added");
if (!bits.length) return ["Nothing was changed."];
var out = [];
bits.forEach(function(b, k) {
if (k) out.push(", ");
out.push(b);
});
out.push(".");
return out;
}
function edited(d) {
var e = d && d.source && d.source.edits;
return e ? Math.max(0, Math.floor((+e.cells || 0) + (+e.rows || 0) + (+e.cols || 0))) : 0;
}
var KEEP_MINE = "Keep mine: the new file is set aside";
function replaceSaid(n) {
return n === 1 ? "Replace: your 1 change stays in Earlier versions" : "Replace: your " + Math.max(0, n).toLocaleString("en-US") + " changes stay in Earlier versions";
}
function editedSaid(n) {
return n > 0 ? "Edited by hand: " + (n === 1 ? "1 change" : n.toLocaleString("en-US") + " changes") + " since the file was loaded." : "";
}
function brief(d) {
if (!d || !Array.isArray(d.rows) || !Array.isArray(d.cols) || !d.cols.length) return null;
var C = {};
d.cols.forEach(function(n, i2) {
C[n] = i2;
});
var dims = d.dims && typeof d.dims === "object" ? d.dims : {}, avg = Array.isArray(d.avg) ? d.avg : [], labels = d.labels || {};
var ms = (Array.isArray(d.sums) ? d.sums : []).filter(function(m) {
return avg.indexOf(m) < 0 && C[m] != null;
}).slice(0, 40).concat(["rows"]);
var g = ask.first(Object.keys(dims).map(function(k2) {
return { k: k2, n: Array.isArray(dims[k2]) ? dims[k2].length : 0 };
}), d.rows.length), by = g || (C.month != null ? "month" : ""), at = C[by];
var tot = ms.map(function() {
return 0;
}), of = {}, i, s, r, k, v, sums;
for (i = 0; i < d.rows.length; i++) {
r = d.rows[i];
k = by ? r[at] : null;
sums = k == null || k === "" ? null : of[k] || (of[k] = tot.map(function() {
return 0;
}));
for (s = 0; s < ms.length; s++) {
v = ms[s] === "rows" ? 1 : +r[C[ms[s]]] || 0;
tot[s] += v;
if (sums) sums[s] += v;
}
}
var keys = Object.keys(of), figs = {};
if (!g) keys = keys.sort().slice(-12);
else keys = keys.filter(function(k2) {
return dims[g][k2] != null && dims[g][k2] !== "";
});
ms.forEach(function(m, s2) {
var top = keys.map(function(k2) {
return [g ? text(dims[g][k2], 120) : k2, of[k2][s2]];
});
figs[m] = { label: m === "rows" ? "Rows" : text(labels[m], 120) || "Total", total: tot[s2], top: g ? top.sort(function(a, b) {
return b[1] - a[1];
}).slice(0, 3) : top };
});
return { rows: d.rows.length, by, figs };
}
function briefOf(v) {
if (!v || typeof v !== "object" || !v.figs || typeof v.figs !== "object" || !(v.rows >= 0)) return null;
var figs = {};
Object.keys(v.figs).slice(0, 41).forEach(function(m) {
var f = v.figs[m];
if (!/^\w{1,40}$/.test(m) || !f || typeof f !== "object" || typeof f.total !== "number" || !isFinite(f.total)) return;
figs[m] = { label: text(f.label, 120) || "Total", total: f.total, top: (Array.isArray(f.top) ? f.top : []).slice(0, 12).filter(function(x) {
return Array.isArray(x) && typeof x[1] === "number" && isFinite(x[1]);
}).map(function(x) {
return [text(x[0], 120), x[1]];
}) };
});
return figs.rows ? { rows: Math.floor(v.rows), by: text(v.by, 40), figs } : null;
}
function rowsOf(d) {
var r = d && d.rows;
return Array.isArray(r) ? r.length : isCut(r) ? r.n : 0;
}
function issuesOf(d, table, checks) {
var DR = ask.datarules();
if (!DR || !d || !Array.isArray(d.rows)) return null;
var f = function() {
return { issues: DR.check(table || derive(d), checks) };
};
return ask.once(d.rows, "checks:" + JSON.stringify([checks, d.calc || 0]), f).issues;
}
function health(d) {
var DR = ask.datarules();
if (!DR || !d || !Array.isArray(d.rows) || !Array.isArray(d.cols) || !d.cols.length) return null;
var cs = DR.clean(d.checks);
if (!cs.length) return null;
var x = issuesOf(d, null, cs);
return x ? DR.health(x) : null;
}
function healthOf(v) {
var n = function(x) {
return typeof x === "number" && isFinite(x) && x >= 0 ? Math.floor(x) : -1;
};
if (!v || typeof v !== "object") return null;
var a = n(v.pass), b = n(v.found);
return a < 0 || b < 0 || !(a + b) ? null : { pass: a, found: b };
}
return { ranges, chosen, hand, perOf, perMade, handKind, isRate, ratio, divided, derive, links, beside, alike, edits, labelled, piled, piledSaid, PILED, PILED_ADD, PILED_DOWN, twins, anewHolds, twinsSaid, headLow, rowsAt, headAt, laidOver, fillsKept, refilled, sameFormula, headFirst, headRow, headless, editsKept, editsSaid, edited, KEEP_MINE, replaceSaid, editedSaid, brief, briefOf, rowsOf, issuesOf, health, healthOf };
}
var names = { cutSourcesColumnsChangesHeadings: { sourcesRules } };
carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/sources-columns-changes-headings.ts", "carried": ["cutSourcesColumnsChangesHeadings"], "dropped": [], "where": [] });
})();
(function(){var a=(window.PORTAL=window.PORTAL||{});var H=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];function b(a,b){return String(a==null?"":a).replace(/[\u0000-\u001f<>]/g," ").replace(/\s+/g," ").trim().slice(0,b);}
function aR(a){return/^[a-z0-9][a-z0-9-]{1,40}$/.test(String(a||""));}
function ct(b){var a=/^page-([a-z0-9]{4,12})$/.exec(String(b||""));return a?a[1]:"";}
function bv(a){a=a||{};var c=a.own&&aR(a.own.id)?{id:String(a.own.id),name:b(a.own.name,80)}:null,e={},d=[];if(c)e[c.id]=1;(Array.isArray(a.far)?a.far:[]).forEach(function(a){if(!a||!aR(a.id)||e[a.id])return;e[a.id]=1;d.push({id:String(a.id),name:b(a.name,80)||String(a.id)});});var f=d.map(function(a){return a.name;}).join(", ");return{on:c?c.id:null,from:d,line:d.length?(c?"Also figures from: ":"Figures from: ")+f:""};}
function T(c){var b=typeof c==="number"?c:Date.parse(String(c||"")),a=new Date(b);return!isFinite(b)||!b||isNaN(a)?"":a.getDate()+" "+H[a.getMonth()]+" "+a.getFullYear();}
function aY(a){a=Math.max(0,Math.floor(+a||0));return a.toLocaleString("en-US")+(a===1?" row":" rows");}
function aT(c){var d=b(c.file,200),e=Math.max(0,Math.floor(+c.rows||0)),a=T(c.when);return[d,aY(e),a?"loaded "+a:""];}
function aI(c){c=c||{};var e=c.w&&c.w.on?c.w:null;var g=aT(c).filter(function(a){return a;}).join(" · ");var d={},h=(Array.isArray(c.pages)?c.pages:[]).filter(function(a){if(!a||!a.key||d[a.key])return false;d[a.key]=1;return true;}).map(function(a){return{key:String(a.key),name:b(a.name,80)||String(a.key)};});var f="";if(e&&a.watch&&a.watch.line)f=a.watch.line(e);return{name:b(c.name,80),meta:g,pages:h,watch:f};}
function bH(k,n,g,c){if(!k||!Array.isArray(k.cols))return null;c=c||{};var a=k.cols.filter(function(a){return a&&a.key===String(n);})[0];if(!a)return null;var l=g&&g.by?g.by:g||{},b=l[a.key]||null;var f=c.count||function(a){return String(a);},h=c.figure||function(b,a){return String(a);},j=c.month||function(a){return String(a);};var e=Object.prototype.hasOwnProperty.call(a,"own"),i=e&&W[a.kind]!==1?null:G.filter(function(a){return!e||W[a[0]]===1;}).map(function(b){return{kind:b[0],words:b[1],icon:b[2],on:b[0]===a.kind&&!a.over};});if(i&&e&&a.div)i.push({kind:s[0],words:s[1],icon:s[2],on:!!a.over});var d=[];if(b){d.push({k:"given",words:"Values",value:f(b.given)},{k:"filled",words:"Filled",value:cv(b.given,b.given+b.empty)},Object.assign({k:"empty",words:"Empty",value:f(b.empty)},a1(a,"empty",b.empty,c.checks)),{k:"distinct",words:"Different",value:f(b.distinct)});if((a.kind==="sum"||a.kind==="avg")&&b.min!=null)d.push({k:"min",words:"Smallest",value:h(a.key,b.min)},{k:"max",words:"Largest",value:h(a.key,b.max)},{k:"mean",words:"Average",value:h(a.key,b.mean)});if(a.kind==="month"&&b.first)d.push({k:"first",words:"First",value:j(b.first)},{k:"last",words:"Last",value:j(b.last)});}
var m=(Array.isArray(c.checks)?c.checks:[]).filter(function(b){return b&&b.col===a.key;});return{key:a.key,name:a.label,kind:a.kind,over:!!a.over,what:a.what,icon:a.icon,own:e,kinds:i,facts:d,checks:m};}
function bO(a,b,name){var c=function(a){return String(Math.round(+a||0)).replace(/\B(?=(\d{3})+$)/g,",");};return a!=="{n}"&&(!(b>0)||a>=b)?"all of "+name:(a==="{n}"?a:c(a))+" of "+c(b)+(b===1?" row":" rows")+" of "+name+" found";}
function cv(c,b){var a=b?c/b*100:0;return!a||a>=1?Math.floor(a)+"%":"under 1%";}
var bk={dim:[["filled","distinct","empty"],[["twice"],["short","long"]]],fig:[["min","max","mean","filled","distinct","empty"],[["filled","total","mid"]]],month:[["first","last","filled","distinct","empty"],[["distinct","empty"]]]};function ci(e,g){var d=bk[e==="month"?e:af(e)==="fig"?"fig":"dim"],a={},c={};(g||[]).forEach(function(b){a[b.k]=b;});var f=function(b,d){return b.filter(function(b){return a[b]&&!c[b];}).slice(0,d).map(function(b){c[b]=1;return a[b];});},h=f(d[0],3),b=[];d[1].forEach(function(a){if(!b.length)b=f(a,2);});return{tiles:h,line:b,rest:(g||[]).filter(function(a){return!c[a.k];})};}
function a1(c,b,f,d){if(!f)return{};var e=b==="empty"?(c.kind==="month"?"date":"given"):b==="twice"?"unique":"";var a=(Array.isArray(d)?d:[]).filter(function(a){return a&&a.col===c.key&&a.kind===e&&a.n;})[0];return a?{check:a.id}:{show:b};}
function bR(i,j,g,a,e){var c=(i&&Array.isArray(i.cols)?i.cols:[]).filter(function(a){return a&&a.key===String(j);})[0],f=[];if(!c||!g||!a)return f;e=e||{};var d=e.count||String,h=e.figure||function(b,a){return String(a);};var b=function(b,h,g,a,d){f.push(Object.assign({k:b,words:h,value:g},a?a1(c,a,d,e.checks):{}));};if(c.kind==="dim"){if(a.id)b("twice","More than once",d(a.twice.n),"twice",a.twice.n);if(a.shortest.length!==a.longest.length){b("short","Shortest",a.shortest);b("long","Longest",a.longest);f.slice(-2).forEach(function(a){a.mine=true;});}}else if(c.kind!=="month"&&g.given){if(a.total!=null)b("total","Total",h(c.key,a.total));b("mid","Middle value",h(c.key,a.mid));b("zero","Zero",d(g.zero));b("below","Below zero",d(g.below));if(a.far)b("far","Far off",d(a.far.n),"far",a.far.n);}
if(a.words)b("words","Words, no figure",d(a.words),"words",a.words);return f;}
function d(a,b){return!!a&&Object.prototype.hasOwnProperty.call(a,b);}
function h(a){return(a.kind==="calc"||a.kind==="fm"?"f":"g")+a.id;}
function C(b){var a=[];String(b).replace(/"(?:[^"]|"")*"|\{([^{}<:^]+)[<:^]?\}/g,function(c,b){if(b&&a.indexOf(b)<0)a.push(b);return c;});return a;}
function cE(b,a){return!a?"":a.kind==="fm"?a.fm:a.kind==="calc"?"={"+a.a+"}"+a.op+(a.b?"{"+a.b+"}":a.num<0?"("+a.num+")":String(a.num)):"";}
function bA(c,a){if(!a||a.kind==="fm")return a?a.fm:"";if(a.kind!=="calc")return"";var h=c.cols.indexOf(a.a),d=a.b?c.cols.indexOf(a.b):-1,g=Array.isArray(c.rows)?c.rows:[];if(h<0||(a.b?d<0:typeof a.num!=="number"))return"";var f="{"+a.a+"}",b=a.b?"{"+a.b+"}":a.num<0?"("+a.num+")":String(a.num),e=f+a.op+b;if(a.op==="/"&&d>=0&&g.some(function(a){return a[d]===0;}))e="IF(COUNT("+f+","+b+')<2,"",IF('+b+'=0,"",'+e+"))";return"="+e;}
function aQ(a){return a.kind==="fm"?C(a.fm):[a.of,a.kind==="calc"?a.a:null,a.kind==="calc"?a.b:null].filter(Boolean).map(String);}
function aS(e,f){var a={},d=[],c=(e.calc||[]).filter(function(a){return a&&a.id&&a.name;}),b=true;f.forEach(function(b){a[b]=1;});while(b){b=false;c=c.filter(function(c){if(f.indexOf(h(c))>=0)return false;if(!aQ(c).some(function(b){return a[b]||a[g(e,b)];}))return true;a[h(c)]=1;d.push(c);b=true;return false;});}
return d;}
function dd(a,d){var b=aS(a,d).filter(function(a){return a.kind==="fm";});if(!b.length)return;var c=Object.assign({},a.made);b.forEach(function(a){delete c[a.id];});a.made=c;a.calc=a.calc.map(function(a){return b.indexOf(a)<0?a:ax(a);});}
function ax(b){var a=Object.assign({},b);if(a.is==="avg")a.avg=1;delete a.is;return a;}
function _(a,b,c){return C(b.fm).every(function(d){return(a.cols||[]).indexOf(g(a,d))>=0||(a.calc||[]).some(function(e){return e&&e!==b&&e.id&&e.name&&h(e)===d&&((c||0)>20||(e.kind==="fm"?_(a,e,(c||0)+1):aQ(e).every(function(b){return(a.cols||[]).indexOf(g(a,b))>=0;})));});});}
function bI(d,a){var b=function(a){return a.toLocaleString("en-US");},c=function(a){return{n:String(a)};};if(d==="group")return a&&a.a&&a.b?["Puts several values of one column under one name, for example ",c(a.a)," and ",c(a.b)," as one group."]:["Puts several values of one column under one name."];if(d==="band")return a&&a.lo?["Sorts a figure into ranges, for example ",c(a.label)," under ",b(a.lo),", ",b(a.lo)," to ",b(a.hi),", and more."]:["Sorts a figure into ranges."];return[];}
var at={"+":" plus ","-":" minus ","*":" times ","/":" divided by "};function b1(f,p){var a=(f&&Array.isArray(f.calc)?f.calc:[]).filter(function(a){return a&&a.id&&a.name&&h(a)===String(p);})[0];if(!a)return null;var m=(q(f)||{}).labels||{},j=function(a){return b(m[a]==null?a:m[a],120);},i=function(a){return{n:String(a)};},c={kind:a.kind,say:[],made:[],rest:"",reads:[]};if(a.kind==="group"){var k={};Object.keys(a.map||{}).forEach(function(e){var b=String(a.map[e]);if(!d(k,b)){k[b]=[];c.made.push({name:b,of:k[b]});}k[b].push(e);});c.say=["Puts the values of ",i(j(a.of))," into ",c.made.length===1?"1 group.":c.made.length+" groups."];c.rest=a.rest?String(a.rest):"";c.reads=[String(a.of)];}else if(a.kind==="band"){var n=Array.isArray(a.edges)?a.edges:[];if(n.length)c.made=aV(n,a.nl).map(function(a){return{name:a,of:[]};});c.say=["Sorts ",i(j(a.of))," into ",c.made.length+" ranges."];c.reads=[String(a.of)];}else if(a.kind==="fm"){var l={};f.calc.forEach(function(a){if(a&&a.id&&a.name)l[h(a)]=a.name;});c.reads=C(a.fm).map(function(a){return d(l,a)?a:g(f,a)||a;});var o={":":", every row","<":", the row above","^":", so far"},e="";c.say=["Worked out for every row: "];a.fm.replace(/"(?:[^"]|"")*"|\{([^{}<:^]+)([<:^]?)\}|[^"{]+|["{]/g,function(b,a,h){if(!a){e+=b;return b;}a=d(l,a)?l[a]:j(g(f,a)||a);e+="["+a;if(h){c.say.push(i(e),o[h]);e="";}e+="]";return b;});if(e)c.say.push(i(e));}else{c.say=[i(j(a.a)),at[a.op]||at["/"],a.b?i(j(a.b)):(+a.num||0).toLocaleString("en-US",{maximumFractionDigits:10}),", worked out for every row."];c.reads=[String(a.a)].concat(a.b&&a.b!==a.a?[String(a.b)]:[]);}
return c;}
function cu(a,h,f,g){var b=-1;(a&&Array.isArray(a.cols)?a.cols:[]).forEach(function(a,c){if(a&&a.key===String(h))b=c;});if(b<0)return null;var c=a.cols[b],e=d(c,"own");return{at:b+1,of:a.cols.length,was:c.was||"",own:e,file:e?"":a.file||"Typed or pasted figures",same:(Array.isArray(f)?f:[]).filter(function(a){return a.on.some(function(a){return a.a===c.key;})&&!(g||[]).some(function(b){return b.id===a.id;});}).map(function(a){return{id:a.id,name:a.title};})};}
var bt={id:1,tab:1,title:1,name:1,memo:1,uname:1,unit:1,lead:1,alt:1,src:1,t:1,lt:1,words:1,text:1},bs={spark:1,fcast:1,bridge:1};function r(a,c,e,b,f){if(typeof a==="string"){if(d(c,a))b[e]=1;return;}
if(!a||typeof a!=="object"||f>16)return;if(Array.isArray(a)){a.forEach(function(a){r(a,c,e,b,f+1);});return;}
if(f&&typeof a.from==="string")return;if(c.month&&(d(bs,a.form)||a.chg))b[e]=1;Object.keys(a).forEach(function(h){if(d(bt,h))return;var g=a[h];if((h==="f"||h==="F"||h==="only")&&g&&typeof g==="object"&&!Array.isArray(g)){Object.keys(g).forEach(function(a){if(d(c,a)&&g[a])b.filter=1;});if(h==="f"&&g.F)r({F:g.F},c,e,b,f+1);if(c.month&&Array.isArray(g.months)&&g.months.length)b.filter=1;return;}
if(d(c,h)&&g)b[e]=1;r(g,c,e,b,f+1);});}
function F(a){return["measure","grouping","filter"].filter(function(b){return a[b];});}
function S(b,c,e){if(!b||typeof b!=="object"||e>16)return;if(Array.isArray(b)){b.forEach(function(a){S(a,c,e+1);});return;}
if(Array.isArray(b.rows)&&a.formula){var d={};b.rows.forEach(function(b){(Array.isArray(b)?b:[]).forEach(function(b){if(b&&b.fm)a.formula.fars(b.fm).forEach(function(a){(d[a[0]]=d[a[0]]||{})[a[1]]=1;});});});Object.keys(d).forEach(function(a){c({is:"table",page:"page-"+a,x:b,keys:d[a]});});}
if(typeof b.from==="string")c({is:"chart",page:b.from,x:b});if(b.ln&&typeof b.ln==="object")c({is:"table",page:"page-"+b.ln.s,x:b});Object.keys(b).forEach(function(a){S(b[a],c,e+1);});}
function bW(c,b){var a={};S(c,function(d){if(b&&!(d.keys&&d.keys["!"]))return;var c=/^page-([a-z0-9]{4,12})$/.exec(d.page);if(c)a[c[1]]=(a[c[1]]||0)+1;},0);return a;}
function de(s,e,i){e=String(e);i=i||{};var o=(s&&Array.isArray(s.cols)?s.cols:[]).filter(function(a){return a&&a.key===e;})[0];if(!o)return null;var c=i.recs||{},j=w(s.id,c)[0],f={dashboards:[],places:[],joins:[],columns:[],formulas:[],none:true},k=o.kind==="sum"||o.kind==="avg"?"measure":"grouping";if(j==null)return f;var n=function(b){var a=c[b];return a&&a.of&&c[a.of]?String(a.of):String(b);},l=c[j],p={},m={};var y=(Array.isArray(i.pages)?i.pages:[]).filter(function(a){return a&&c[a.id];});y.forEach(function(a){p[a.id]=b(a.name,120);});al(j,c).forEach(function(d){var b={},a=n(d);if(a===j)b[e]=1;(c[a]&&Array.isArray(c[a].links)?c[a].links:[]).forEach(function(a){if(a&&n(a.to)===j)b["j"+a.id+"_"+e]=1;});m["page-"+d]=b;});var q=function(a){return(i.open&&Array.isArray(i.open[a])?i.open[a]:[]);};var t=function(b,a,c){if(a&&a.std)a=q(b.replace(/^page-/,"")).filter(function(b){return b&&b.id===a.std;})[0];if(a&&a.kpi&&m[b])r(a.kpi,m[b],k,c,0);};var u=function(b,a){S(b,function(b){var c=m[b.page];if(c&&(b.keys?b.keys[e]:b.is==="chart"||c[e]))a(b);},0);};y.forEach(function(h){if(h.alone)return;var w="page-"+h.id,n=m[w]||{},g=i.kept&&i.kept[w]||{},x=[],j={},z=[],y=Array.isArray(g.views)?g.views:Array.isArray(g.items)?[{items:g.items}]:[];var a=y.filter(function(a){return a&&(g.v>=3?!!a.id&&a.id===g.star:a.name===g.cur);})[0]||(Array.isArray(g.views)?null:y[0])||null;var D=function(a){var b={};if(!a||typeof a!=="object")return b;if(a.type!=="far"){var c=a.type?null:q(h.id).filter(function(b){return b.id===a.id;})[0];r(c?c.kpi:a,n,k,b,0);}
u(a,function(a){if(a.is==="table")b[k]=1;else t(a.page,a.x,b);});return b;};(a?a.items||[]:q(h.id).map(function(a){return Object.assign({type:"kpi",name:a.name},a.kpi,{id:a.id});})).concat(Array.isArray(g.inbox)?g.inbox:[]).forEach(function(a){var e=D(a),c=b(a&&a.tab,60);if(!F(e).length)return;if(a.type!=="kpi"&&!a.kpi)a=Object.assign({},q(h.id).filter(function(b){return b.id===a.id;})[0],a);z.push(b(a.title||a.name||(a.kpi&&a.kpi.title),120));if(!d(j,c)){j[c]={};x.push(c);}Object.keys(e).forEach(function(a){j[c][a]=1;});});var E=n[e]&&k==="grouping",v=null,B=c[h.id].of?c[h.id]:l,s=false;if(E){v=a&&Array.isArray(a.shown)?a.shown:Array.isArray(B.filters)?B.filters.concat(d(o,"own")?[e]:[]):null;s=!v||v.indexOf(e)>=0||(e==="month"&&!(a&&Array.isArray(a.shown)));}
if(a&&a.f){var A={};r({f:a.f},n,k,A,0);if(A.filter)s=true;}
var C=y.filter(function(b){if(!b||b===a)return false;if((b.items||[]).some(function(a){return F(D(a)).length;}))return true;var c={};r({f:b.f||null,shown:b.shown||null},n,k,c,0);return F(c).length>0;}).map(function(a){return b(a.name,80);});if(x.length||s||C.length)f.dashboards.push({key:w,name:p[h.id],tabs:x.map(function(a){return{tab:a,as:F(j[a])};}),filter:s,views:C,charts:z});});(Array.isArray(i.places)?i.places:[]).forEach(function(c){var d=[],e={};if(!c)return;u(c.v,function(c){var f={};if(c.is==="table")f[k]=1;else t(c.page,c.x,f);if(!F(f).length)return;var g={is:c.is,name:b(c.x.name||(c.x.kpi&&(a.farTitle?a.farTitle(c.x):c.x.kpi.title)),120)},h=g.is+g.name;if(!e[h]){e[h]=1;d.push(g);}});if(d.length)f.places.push({href:String(c.href),name:b(c.name,120),doc:b(c.doc,120),what:d});});var x={},v=function(a){a=n(a);if(c[a]&&a!==j&&!x[a]){x[a]=1;f.joins.push({id:a,name:p[a]||b(c[a].title,120)});}};(Array.isArray(l.links)?l.links:[]).forEach(function(a){if(a&&a.a===e)v(a.to);});Object.keys(c).forEach(function(a){if(c[a]&&!c[a].of)(Array.isArray(c[a].links)?c[a].links:[]).forEach(function(b){if(b&&b.b===e&&n(b.to)===j)v(a);});});(Array.isArray(l.calc)?l.calc:[]).forEach(function(a){if(a&&a.id&&a.name&&(a.of===e||a.a===e||a.b===e||(a.kind==="fm"&&C(a.fm).some(function(a){return a===e||g(l,a)===e;})))&&s.cols.some(function(b){return b.key===h(a);}))f.columns.push({key:h(a),name:b(a.name,120)});});aW(j,c,e).forEach(function(a){f.formulas.push({id:a.id,name:p[a.id]||a.name,cols:a.cols});});if(i.unread)f.unread=1;f.none=!(f.formulas.length||f.dashboards.length||f.places.length||f.joins.length||f.columns.length);return f;}
function cr(c){var e=c?c.dashboards:[],a=e.filter(function(a){return a.charts.length;})[0]||e[0],d=c&&c.places[0],b="";if(a&&a.charts.length)b=(a.charts[0]?"The chart \u201c"+a.charts[0]+"\u201d on ":"A chart on ")+a.name;else if(d)b=(d.what[0].name?"The chart \u201c"+d.what[0].name+"\u201d on ":"A chart or a table on ")+d.name;else if(a)b=a.filter?"A filter of "+a.name:"The saved view \u201c"+a.views[0]+"\u201d of "+a.name;return b?b+" would lose this column.":c&&c.unread?X:"";}
function cl(c,d){var a=function(a){return p(Object.assign({},a,{rows:{n:0,parts:0}})).cols;},b=a(d);return a(c).filter(function(a){return b.indexOf(a)<0;});}
function bG(c,d){var a=(c&&Array.isArray(c.cols)?c.cols:[]).filter(function(a){return a&&a.key===String(d);})[0],b=[];if(!a)return b;if(a.edits)b.push({k:"cells",n:a.edits});if(a.was)b.push({k:"was",name:a.was});if(a.fresh)b.push({k:"fresh"});if(a.missing)b.push({k:"missing"});return b;}
var G=[["month","Month",["M4 6h16v14H4z","M4 10h16","M8 3v5","M16 3v5"]],["dim","Grouping",["M3 12l8.5-8.5H20v8.5L11.5 20.5z","M15.5 8.5h.01"]],["sum","Figure, added up",["M17 5H7l6 7-6 7h10"]],["avg","Figure, averaged",["M4 18h16","M6 14l4-5 4 3 4-6"]],["off","Left out",["M3 3l18 18","M10.6 6.1A9.7 9.7 0 0 1 12 6c5 0 9 6 9 6a17 17 0 0 1-2.6 3.2","M6.6 6.6C4.2 8.2 3 12 3 12s4 6 9 6a8.7 8.7 0 0 0 4.4-1.2"]]];var s=["div","Figure, divided",["M12 5.500v.01","M5 12h14","M12 18.500v.01"]];var W={sum:1,avg:1};var ar=[["month","Month"],["dim","Grouping"],["fig","Figure"],["off","Left out"]];function af(a){return a==="sum"||a==="avg"||a==="div"?"fig":a;}
function cg(e,a){var d=String(a.q||"").toLowerCase().replace(/\s+/g," ").trim(),b=G.map(function(a){return a[0];});b.splice(b.indexOf("avg")+1,0,"div");var c=e.map(function(a,b){return{c:a,i:b};}).filter(function(b){return(!a.only||af(b.c.kind)===a.only)&&(!d||[b.c.label].concat(b.c.vals).some(function(a){return String(a).toLowerCase().indexOf(d)>=0;}));});if(a.sort)c.sort(function(c,d){return(a.sort==="kind"?b.indexOf(c.c.kind)-b.indexOf(d.c.kind):(a.sort==="za"?-1:1)*c.c.label.localeCompare(d.c.label,undefined,{numeric:true,sensitivity:"base"}))||c.i-d.i;});return c.map(function(a){return a.c;});}
function cf(b){var a={};ar.forEach(function(b){a[b[0]]=0;});b.forEach(function(b){a[af(b)]++;});return a;}
function Q(a){a=String(a||"");return/^[a-z0-9]{4,12}$/.test(a)?"data-"+a:"";}
function ae(b){var a=/^#?data-([a-z0-9]{4,12})$/.exec(String(b||""));return a?a[1]:"";}
var c=a.cutSourcesColumnsChangesHeadings.sourcesRules({ownKey:h,keyNow:g,renamed:q,fmStands:_,perKept:ak,written:z,page:function(){return!!(a.ingest&&a.ingest.page);},rated:function(name,b){return a.ingest.page.rated(name,b);},signed:function(b){return a.names&&!!a.names.sign(b);},namesAt:function(b){return a.ingest&&a.ingest.page&&a.ingest.page.namesAt?a.ingest.page.namesAt(b):0;},wides:function(){return!!(a.formula&&a.formula.wide);},wide:function(b){return a.formula.wide(b);},before:function(b){return a.formula.before(b);},colAZ:function(b){return a.formula.colAZ(b);},first:function(b,c){return a.inserts.first(b,c);},once:function(d,c,b){return a.ledger&&a.ledger.once?a.ledger.once(d,c,b):b();},datarules:function(){return a.datarules?{check:a.datarules.check,clean:a.datarules.clean,health:a.datarules.health}:null;}});var aV=c.ranges,di=c.chosen,dj=c.hand,cA=c.perOf,cz=c.perMade,aF=c.handKind,cc=c.isRate,cD=c.ratio,bS=c.divided,p=c.derive,aJ=c.links,dh=c.beside,bx=c.alike,bT=c.edits,v=c.labelled,cB=c.piled,cC=c.piledSaid,bn=c.PILED,bo=c.PILED_ADD,bp=c.PILED_DOWN,db=c.twins,by=c.anewHolds,dc=c.twinsSaid,b7=c.headLow,aZ=c.rowsAt,D=c.headAt,ch=c.laidOver,bX=c.fillsKept,cH=c.refilled,cL=c.sameFormula,b6=c.headFirst,b8=c.headRow,b9=c.headless,bU=c.editsKept,bV=c.editsSaid,K=c.edited,bj=c.KEEP_MINE,cI=c.replaceSaid,aC=c.editedSaid,bB=c.brief,bC=c.briefOf,R=c.rowsOf,cd=c.issuesOf,ca=c.health,ad=c.healthOf;function cy(b,n,o){var h=a.ingest.page,g=function(a){return/^f/.test(a);},i=function(){var a=(b.look&&b.look.per)||{};return(b.avg||[]).concat(Object.keys(a).filter(function(b){return g(b)&&a[b]&1;})).sort().join();};var m=i(),l=(b.look&&b.look.per)||{},j=h.bare(b),e=Object.assign({},n),f=e.per||{},c={},k=o?l:f;if(j.avg)b.avg=j.avg;else delete b.avg;b.look=Object.assign(e,{per:c});Object.keys(k).forEach(function(a){if(k[a]&2&&!g(a)&&d(b.kinds||{},String((b.labels||{})[a])))c[a]=2;});Object.keys(f).forEach(function(a){if(f[a]&1&&!aF(b,a)&&(g(a)||((b.sums||[]).indexOf(a)>=0&&(b.avg||[]).indexOf(a)<0)))c[a]=c[a]|1;});if(!Object.keys(c).length)delete e.per;if(!Object.keys(e).length)delete b.look;h.noted(b);return i()!==m;}
function cb(a){var d=Array.isArray(a.sums)?a.sums:[],b=Array.isArray(a.avg)?a.avg.filter(function(b){return!(a.over||{})[b];}):[],c=a.dims?Object.keys(a.dims).length:0;return[d.length+(d.length===1?" figure":" figures")+(b.length?" ("+b.length+" averaged)":""),c+(c===1?" grouping":" groupings"),a.month?"by month":"no month"].join(" \u00b7 ");}
function aA(a){var c=a.own||{},f=Array.isArray(a.sums)?a.sums:[],d=Array.isArray(a.avg)?a.avg:[],e=a.labels||{};return a.cols.map(function(g){var j=a.month&&g===a.month?"month":f.indexOf(g)>=0?(d.indexOf(g)>=0?"avg":"sum"):"dim",i=G.filter(function(a){return a[0]===j;})[0].slice();var h={key:String(g),label:b(e[g],120)||String(g),kind:j,what:i[1],icon:i[2]};if(j==="avg"&&a.over&&a.over[g]){h.over=true;h.what=i[1]=s[1];h.icon=s[2];}if(a.divs&&a.divs[g])h.div=true;if(Object.prototype.hasOwnProperty.call(c,g)){h.own=c[g];h.what=i[1]+", a column of your own";}
return h;});}
function cG(d){d=d||{};var l=d.page||{},c=d.data||{},o=ae(Q(l.id));if(!o||!Array.isArray(c.cols)||!(c.cols.length||d.fresh||(c.source&&c.source.whole)))return null;var h=ai(c),f=c,E=c.labels||{};c=q(c);if(Array.isArray(c.calc)&&c.calc.length&&Array.isArray(c.sums)&&c.dims&&c.labels){if(Array.isArray(c.rows)){var B={},n;for(n in c)if(Object.prototype.hasOwnProperty.call(c,n))B[n]=n==="rows"?{n:c.rows.length,parts:0}:c[n];c=B;}c=p(c);}
var x=R(c);var i=/^(Typed|Pasted) figures/.test(String(l.file||""))?"":b(l.file,200),I=!!c.typed||!i;var m=aA(c);m.forEach(function(a){if(h[a.key]&&ah(f,h,a.key))a.was=b(E[a.key],120);});var s=f.source||{},A=i&&s.edits&&s.edits.by||{},C=function(a,b){return Array.isArray(a)&&a.indexOf(b)>=0;},H=function(a){return Object.prototype.hasOwnProperty.call(a,"own");};m.forEach(function(a){if(H(a))return;if(+A[a.key]>0)a.edits=Math.floor(+A[a.key]);if(C(s.fresh,a.key))a.fresh=true;else if(C(s.missing,a.key))a.missing=true;});var u=c.source&&T(c.source.loaded)?c.source.loaded:l.when;var k=aI({name:l.title,file:i,rows:x,when:u,w:d.w,pages:d.pages}),D=aT({file:i||"Typed or pasted figures",rows:x,when:u});D.splice(2,0,m.length+(m.length===1?" column":" columns"));var r=Math.max(0,Math.floor(+d.far||0));var G=cb(c);var z=aw(l);if(z)k.pages=k.pages.filter(function(a){return a.key!=="page-"+o;});var F=a3(o,d.recs,{own:!z,far:r,tabs:d.tabs,unread:d.unread});var t=a.datarules,v=t?t.clean(f.checks):[],w=v.length&&Array.isArray(f.rows)&&typeof d.check==="function"?d.check(Array.isArray(c.rows)?c:null,v):null;var y=[];(Array.isArray(f.reads)?f.reads:[]).forEach(function(a){var c=(d.recs||{})[a.to],f=y.filter(function(b){return b.at===a.at&&b.to===a.to;})[0],h=c?g(c,a.key):"",e=h?aj(a.to,c.title,c).cols.filter(function(a){return a.key===h;})[0]:null;if(!f)y.push(f={at:a.at,to:a.to,name:c?b(c.title,120):b(a.name,120),route:c?Q(a.to):"",cols:[]});if(e||a.head)f.cols.push(e?e.label:b(a.head,120));});return{reads:y,checks:v,issues:w,health:w?t.health(w):null,alone:z,none:d.fresh?"Not saved yet.":k.pages.length?"":"No dashboard draws on this yet.",fresh:!!d.fresh,zeroed:bg(f),id:o,name:k.name,holds:G,file:i,typed:I,rows:x,cols:m,when:T(u),watch:k.watch,meta:D.filter(function(a){return a;}).join(" · "),links:aJ(c,d.at),renamed:Object.keys(h).map(function(a){return{key:a,from:h[a].from,to:h[a].to,waits:!ah(f,h,a)&&!(f.cols.indexOf(a)>=0&&j(e(E[a]))===j(h[a].to))};}),used:k.pages,also:r?(r===1?"a chart on a slide or another page":r+" charts on slides or other pages"):"",route:Q(o),state:d.recs?F.state:"",stateSaid:d.recs?a4(F):[],edits:i?K(f):0,edited:i?aC(K(f)):""};}
function a3(g,b,d){b=b||{};d=d||{};var c=w(g,b)[0],a={state:"draft",dashboards:[],linked:[],elsewhere:Math.max(0,Math.floor(+d.far||0))};if(d.unread)a.unread=1;if(c==null)return a;if(d.own)a.dashboards.push(c);var f=d.tabs||[],e=function(a){var d=b[a]&&b[a].of?String(b[a].of):a;return d!==c&&f.indexOf(d)>=0&&w(a,b,true).indexOf(c)<0;};al(c,b).forEach(function(d){if(d===c||e(d))return;(b[d]&&b[d].of?a.dashboards:a.linked).push(d);});if(a.dashboards.length||a.linked.length||a.elsewhere||a.unread)a.state="use";return a;}
var X="Your slides have not been read yet, and a chart on one may draw on this.";function a4(e){if(!e||e.state!=="use")return["Draft: nothing draws on this yet, so you can change anything."];var b=e.dashboards.length,d=e.linked.length,c=e.elsewhere,a=[];if(!(b+d+c))return[X];if(b)a.push(b===1?"1 dashboard":b+" dashboards");if(d)a.push(d===1?"1 linked data source":d+" linked data sources");if(c)a.push(c===1?"a chart on a slide or another page":c+" charts on slides or other pages");var f=["In use:"," "];a.forEach(function(c,b){if(b)f.push(b===a.length-1?" and ":", ");f.push(c);});return f.concat([" ",b+d+c===1?"draws on this.":"draw on this."]);}
function aX(e,b){var a=Object.keys(b||{}).filter(function(a){return/_$/.test(a);});function d(d){if(Object.prototype.hasOwnProperty.call(b,d))return b[d];for(var c=0;c<a.length;c++)if(d.indexOf(a[c])===0)return b[a[c]]+d.slice(a[c].length);return d;}
function c(a){if(typeof a==="string")return d(a);if(Array.isArray(a))return a.map(c);if(!a||typeof a!=="object")return a;var b={};Object.keys(a).forEach(function(e){b[d(e)]=c(a[e]);});return b;}
return a.length||Object.keys(b||{}).length?c(e):e;}
function bw(c,a){c=c||{};a=a||{};var n=(Array.isArray(a.calc)?a.calc:[]).filter(function(a){return a&&a.id&&a.name;}),r=(Array.isArray(a.links)?a.links:[]).filter(function(a){return a&&a.id;});if(!n.length&&!r.length&&a.calc==null&&a.calcN==null&&a.links==null)return{base:c,own:a,keys:{},moved:false};var k=function(a){return JSON.parse(JSON.stringify(a));},p=function(b,a){return b.some(function(b){return b&&b.id===a;});};var o=function(b){var a={};Object.keys(b).sort().forEach(function(c){if(c!=="id"&&c!=="name")a[c]=b[c];});return JSON.stringify(a);},m=h;var e=k(Array.isArray(c.calc)?c.calc:[]),g=k(Array.isArray(c.links)?c.links:[]),l={},s=b(a.title,60);var i=Math.max(0,Math.floor(+c.calcN||0),Math.floor(+a.calcN||0));e.concat(n).forEach(function(b){var a=/^c(\d+)$/.exec(String(b&&b.id));if(a)i=Math.max(i,+a[1]);});var q=function(a){return b(a.name+(s?" ("+s+")":" (2)"),100);};n.forEach(function(a){var b=e.filter(function(b){return b&&o(b)===o(a)&&(b.name===a.name||b.name===q(a));})[0],c=m(a);a=k(a);if(b)a=b;else{if(e.some(function(b){return b&&String(b.name).toLowerCase()===String(a.name).toLowerCase();}))a.name=q(a);if(p(e,a.id))a.id="c"+(++i);e.push(a);}
if(m(a)!==c)l[c]=m(a);});r.forEach(function(a){var b=g.filter(function(b){return b&&b.to===a.to&&b.a===a.a&&b.b===a.b;})[0],c=a.id;a=k(a);if(b)a=b;else{while(p(g,a.id))a.id+="b";g.push(a);}
if(a.id!==c)l["j"+c+"_"]="j"+a.id+"_";});var f={},j={},d;for(d in c)if(Object.prototype.hasOwnProperty.call(c,d))f[d]=c[d];for(d in a)if(Object.prototype.hasOwnProperty.call(a,d)&&d!=="calc"&&d!=="calcN"&&d!=="links")j[d]=a[d];if(e.length||c.calc)f.calc=e;if(i||c.calcN!=null)f.calcN=i;if(g.length||c.links)f.links=g;["filters","charts","tpl"].forEach(function(a){if(j[a]!=null)j[a]=aX(j[a],l);});return{base:f,own:j,keys:l,moved:true};}
function e(a){return String(a==null?"":a).replace(/[\u00ad\u200b-\u200f\u2060-\u2064\ufeff]/g,"").replace(/[\u0000-\u001f<>]/g," ").replace(/\s+/g," ").trim().slice(0,60);}
function j(a){return String(a==null?"":a).normalize("NFC").toLowerCase().replace(/[^\p{L}\p{M}\p{N}]/gu,"");}
function ai(h){var c={},b=h&&h.names,a,f=0;if(!b||typeof b!=="object")return c;for(a in b)if(Object.prototype.hasOwnProperty.call(b,a)&&/^(month|[dm]\d{1,4})$/.test(a)&&b[a]&&f<200){var d=e(b[a].from),g=e(b[a].to);if(d&&g){c[a]={from:d,to:g};f++;}}
return c;}
function cq(d,f,g){var a=e(g),c=j(a),b=a&&d.filter(function(a){return a.key!==f&&j(a.label)===c;})[0];return{t:a,why:!a||/^=/.test(a)?"Give the column a name.":b?"This data source already has a column "+b.label+".":""};}
function ah(a,c,b){return Object.prototype.hasOwnProperty.call(a.labels||{},b)&&(!Array.isArray(a.cols)||a.cols.indexOf(b)>=0)&&j(e(a.labels[b]))===j(c[b].from);}
function q(a){if(!a||!a.labels)return a;var d=ai(a),e=Object.keys(d).filter(function(b){return ah(a,d,b);}),c={},b;if(!e.length)return a;for(b in a)if(Object.prototype.hasOwnProperty.call(a,b))c[b]=a[b];c.labels={};for(b in a.labels)c.labels[b]=a.labels[b];c.filed={};e.forEach(function(b){c.filed[b]=String(a.labels[b]);c.labels[b]=d[b].to;});return c;}
function ac(f,g,a){a=q(a)||{};var e=Array.isArray(a.sums)?a.sums:[],d=a.dims||{},c=a.labels||{};return{id:String(f),title:b(g,120),cols:(Array.isArray(a.cols)?a.cols:[]).map(function(b){return{key:String(b),label:c[b]==null?String(b):String(c[b]),kind:a.month&&b===a.month?"month":e.indexOf(b)>=0?"sum":d[b]?"dim":"off"};})};}
function cj(a,g){var d=function(a){return(a&&Array.isArray(a.cols)?a.cols:[]).map(function(a){a=a||{};return{key:String(a.key),label:e(a.label),kind:a.kind,h:j(a.label)};}).filter(function(a){return a.h;});};var f=d(a),c=[];(Array.isArray(g)?g:[]).forEach(function(e){if(!e||(a&&e.id===a.id))return;var g=Object.create(null),h=[];d(e).forEach(function(a){if(!g[a.h])g[a.h]=a;});f.forEach(function(a){var b=g[a.h];if(b&&a.kind==="dim"&&b.kind==="dim")h.push({a:a.key,b:b.key,label:a.label,as:[a.label,b.label]});});if(h.length)c.push({id:String(e.id),title:b(e.title,120),on:h});});return{offers:c};}
function cs(c){if(!(c>0))return 0;var b=Math.pow(10,Math.floor(Math.log10(c))),a=c/b;return(a<1.5?1:a<3.5?2:a<7.5?5:10)*b;}
function bK(c,t){c=c||{};var g=c.dims&&typeof c.dims==="object"?c.dims:{},w=Array.isArray(c.sums)?c.sums:[],y=Array.isArray(c.avg)?c.avg:[],v=c.labels||{};var s=Array.isArray(c.cols)?c.cols:[],l=t&&typeof t==="object"?t:{},A=Array.isArray(c.rows)?c.rows.length:0;var u=function(a){return b(v[a]==null?a:v[a],120);};var q=s.filter(function(a){return Object.prototype.hasOwnProperty.call(g,a);});Object.keys(g).forEach(function(a){if(q.indexOf(a)<0)q.push(a);});var z=q.map(function(c,h){var b=l[c],d=b?b.distinct:Array.isArray(g[c])?g[c].length:0,e=b?b.given:A;var f=a.profile.id({distinct:d,given:e,unique:!!(b&&b.unique)});return{k:c,i:h,n:d,rank:f?2:d<2?1:0};}).sort(function(a,b){return a.rank-b.rank||a.n-b.n||a.i-b.i;});var p=z.map(function(a){return a.k;}),k=s.filter(function(a){return w.indexOf(a)>=0;});w.forEach(function(a){if(k.indexOf(a)<0)k.push(a);});var h=k.filter(function(a){return y.indexOf(a)<0;})[0]||k[0]||"",m={group:null,band:null};if(p.length){var i=p[0],n=l[i],x=(n&&Array.isArray(n.top)?n.top.map(function(a){return a.name;}):[]).concat(Array.isArray(g[i])?g[i]:[]).map(function(a){return b(a,60);}).filter(function(a,c,b){return a&&b.indexOf(a)===c;});m.group={key:i,label:u(i),a:x[0]||"",b:x[1]||""};}
if(h){var d=l[h],e=0,f=0;if(d&&isFinite(d.min)&&isFinite(d.max)&&d.max>d.min&&d.max>0){var o=d.min>0?d.min:0,r=d.max-o,j=cs(r/4);e=Math.round((o+r/4)/j)*j;f=Math.round((o+r/2)/j)*j;if(f<=e)f=e+j;e=+e.toPrecision(12);f=+f.toPrecision(12);if(!(e>d.min&&f<d.max&&e>0)){e=0;f=0;}}
m.band={key:h,label:u(h),lo:e,hi:f};}
return{group:p,band:h,eg:m};}
function aw(a){return!!a&&a.alone===true;}
function bc(name,f){var d=b(name,60)||"Dashboard",e={},c=d,a=1;(Array.isArray(f)?f:[]).forEach(function(a){e[String(a).toLowerCase()]=1;});while(e[c.toLowerCase()]){a++;c=d.slice(0,59-String(a).length)+" "+a;}
return c;}
function ay(a){a=a||{};var h=Array.isArray(a.cols)&&a.labels?aA(a):[],g=Array.isArray(a.rows)?a.rows:[],e=Array.isArray(a.filters)?a.filters:null,d=a.dims||{};var f=h.map(function(a,l){var i=[],j={},f,c,k=a.kind==="dim"?(Array.isArray(d[a.key])?d[a.key]:[]):null;for(f=0;f<g.length&&f<200&&i.length<3;f++){c=g[f][l];if(k)c=k[c];c=b(c,40);if(c&&!j[c]){j[c]=1;i.push(c);}}
var h={key:a.key,label:a.label,kind:a.kind,auto:a.kind,sample:i,note:""};if(a.own)h.own=true;if(a.kind==="dim")h.filter=!e||e.indexOf(a.key)>=0;return h;});var c=function(a){return f.filter(function(b){return b.kind===a||(a==="sum"&&b.kind==="avg");}).map(function(a){return a.label;});};return{rows:R(a),month:c("month")[0]||"",sums:c("sum"),dims:c("dim"),cols:f};}
function bY(a,c){var b={};(Array.isArray(c)?c:[]).forEach(function(a){b[String(a)]=1;});return ay(a).cols.filter(function(c){var d=(a&&a.dims||{})[c.key];return c.kind==="dim"&&!c.own&&!b[c.key]&&!(Array.isArray(d)&&d.length&&d.every(function(a){return a==="Not given";}));}).map(function(a){return a.key;});}
function c9(h,e){var c=[],d=[];e=e||{};(Array.isArray(h)?h:[]).forEach(function(e){if(!e||!ae(e.route))return;var f=ad(e.health);(e.older?d:c).push({id:String(e.id),name:b(e.name,80),meta:b(e.meta,400),watch:b(e.watch,200),health:f&&a.datarules?(e.healthAt?b(e.healthAt,60)+": ":"")+a.datarules.head(f):"",found:!!(f&&f.found),route:String(e.route),older:!!e.older,file:b(e.file,200),drawn:Math.max(0,Math.floor(+e.drawn||0)),alone:!!e.alone});if(Array.isArray(e.tabNames)&&e.tabNames.length)(e.older?d:c)[(e.older?d:c).length-1].tabs=e.tabNames.map(function(a){return b(a,60);});});var f=Math.max(0,Math.floor(+e.days||0)),g=Math.max(0,Math.floor(+e.max||0));return[{id:"mine",name:"Your figures",line:c.length?c.length+(c.length===1?" source":" sources")+", kept in this browser only":"",tiles:c},{id:"older",name:"Older sources",line:f&&g?"Not used for "+f+" days: kept whole and not counted among the "+g+". Nothing is removed unless you remove it.":"",tiles:d}].filter(function(a){return a.tiles.length;});}
function cn(b,c){var a=[{id:"open",name:"Open"}];if(!b||!c)return a;a.push({id:"copy",name:"Copy\u2026"});a.push({id:"versions",name:"Earlier versions"});if(b.older)a.push({id:"back",name:"Bring back"});a.push({id:"remove",name:"Remove",title:"Moves the source"+(b.older&&!b.alone?" and its dashboard":b.drawn===1?" and the dashboard drawn from it":b.drawn?" and the "+b.drawn+" dashboards drawn from it":"")+" to Recently deleted, for 30 days"});return a;}
function bZ(a,c){var b=String(c||"").toLowerCase().split(/\s+/).filter(function(a){return a;});return(Array.isArray(a)?a:[]).filter(function(a){var c=(a.name+" "+a.file+" "+(a.tabs||[]).join(" ")).toLowerCase();return!b.some(function(a){return c.indexOf(a)<0;});});}
var I=/^[-+]?(?:(?:0|[1-9][0-9]*)(?:\.[0-9]*)?|\.[0-9]+)$/;function bd(a){return!!a&&Math.abs(a.v)<1e15;}
var aq=new WeakMap();function cQ(g){var e=a.cells.rules,b=e.tnum(g),f=a.SIGNS||{},c,d;if(!b){d=e.tdate(g);return!d||d.day||!d.time?null:{v:d.v,nf:{k:"dur"}};}
if(!(b.pre||b.suf||b.pct||b.grp)||!bd(b))return null;if(b.pct)return{v:b.v,nf:{k:"pct",d:b.d}};c=(b.pre||b.suf).trim();if(c)c=Object.keys(f).filter(function(a){return String(f[a]).trim()===c;})[0]||(/^[A-Z]{3}$/.test(c)?c:"");return{v:b.v,nf:c?{k:"cur",cur:c,d:b.d}:{k:"num",d:b.d}};}
function aD(b){var g=b.kept||{},c=a.formula,j=a.cells.rules.tnum,d=function(a,b){return g[a]!==undefined?g[a]:(g[a]=b());},e=function(d,e){for(var a=b.from,c;a<b.n;a++){c=b.raw(a,d);if(c&&!b.text(a,d)&&e(c,a))return true;}return false;},f=function(a){return!/^=./.test(a)&&/\d/.test(a)&&!j(a)?c.dayOf(a):null;};var i=function(d){var a=typeof d==="string"&&/\d/.test(d)?c.dayOf(d):null,b;if(!a||a.q)return null;b=/^\s*\d{4}-(\d{1,2})\s*$/.exec(d);return{v:a.v,d:a.m?(b?(b[1].length>1?4:5):3):a.v%1?2:1};};var p=function(a){return a<b.m?d("l"+a,function(){var b={};e(a,function(a){a=String(a).trim().toLowerCase();if(!c.looks(a))return false;var d=f(a);if(d){b[d.v]=b[d.v]===undefined||b[d.v]===a?a:1;}return false;});return b;}):{};};var s=function(b){var a={};return b.some(function(c){var b=p(c);return Object.keys(b).some(function(c){if(b[c]===1||(a[c]!==undefined&&a[c]!==b[c]))return true;a[c]=b[c];return false;});});};var h=function(a){return a<b.m&&d(a,function(){var d=false;return!e(a,function(h,i){var e,g;if(/^=./.test(h)){e=b.res(i,a);return e?typeof e.v==="number"&&!c.day(e.t):!!j(String(b.was(i,a)||""));}if(j(String(h)))return true;if(!d){g=f(h);d=!!g&&!g.q;}return false;})&&d;});};var n=function(a){return h(a)||(a<b.m&&d("d"+a,function(){for(var c=b.from,d,e;c<b.n;c++){e=b.raw(c,a);d=/^=./.test(e)?b.res(c,a):e===""?b.lies(c,a):null;if(d&&typeof d.v==="string"&&i(d.v))return true;}return false;}));};var q=function(a){return a<b.m&&!h(a)&&d("m"+a,function(){return e(a,function(b){var a=f(b);return!!a&&!a.q;});});};var t=function(a){return a<b.m&&d("w"+a,function(){return e(a,function(c,e){if(/^=./.test(c)){c=(b.res(e,a)||{}).v;if(typeof c!=="string")return false;}var d=f(c);return!!d&&!!d.q;});});};var k=function(c,a){return function(f){return f<b.m&&d(c+f,function(){return e(f,function(c,d){if(/^=./.test(c))c=(b.res(d,f)||{}).v;return typeof c==="string"&&a(c);});});};},o=k("h",c.hour),l=k("c",c.code),r=k("p",c.part),m=function(a){return l(a)&&r(a);};return{of:i,cell:function(c,b){var a=i(c);return a&&h(b)?a:null;},alive:function(b,a){return!c.dayed||c.dayed(b,n,q,a,t,s,o,m);}};}
function cO(e){var b=a.cells,H=a.formula.out,c=e.sheet,j=b.cols(c),g=Math.max(0,b.rows(c)-1),f=Math.max(0,Math.floor(+e.from||0)),h=Math.min(g,e.to==null?g:Math.floor(+e.to||0));var x=b.body(c,1),z={n:g+1,a:x[0],z:x[1],total:b.values(c).total,fig:function(a){return a<j&&isFinite(parseFloat(b.shows(c,0,a)))&&!isNaN(+b.shows(c,0,a));}};var v=aq.get(c),m;if(!v)aq.set(c,v={});m=aD({n:g+1,m:j,from:1,kept:v,raw:function(d,a){return b.raw(c,d,a);},text:function(d,a){return(b.cell(c,d,a).nf||{}).k==="text";},res:function(d,a){return b.result(c,d,a);},was:function(d,a){return b.cell(c,d,a).t;},lies:function(d,a){return b.lies(c,d,a);}});var y=m.of;var s=0,d,l,k,t,n,o=new Array(Math.max(0,h-f)),A=[],C=[],G=!!b.outs&&b.outs(c);var w=function(f,g){var d=E(f,g),h=d&&typeof d==="object"?d.v:d,e=f&&typeof h==="number"&&!d.d?b.cell(c,f,g).nf:null;if(!e||!/^(cur|pct|acc|num|dur)$/.test(e.k))return d;if(d.nf||e.d==null){var i=a.cells.rules.tfig({t:String(b.shows(c,f,g)),nf:e});if(d.nf&&!i)return d;e=a.cells.rules.nfShown(e,i);}
return d&&typeof d==="object"?Object.assign({},d,{nf:e}):{v:h,nf:e};};var F=b.values(c).total&&b.footText?g:-1,r=b.adds?b.adds(c):{rows:[],has:function(){return false;}};var D=function(b){var a=b.indexOf("");if(a>=0&&!b.some(function(a){return typeof a==="string"&&a;}))b[a]="Total";};var E=function(g,h){var i,f=b.raw(c,g,h),p=g===F?b.footText(c,h):"",d=/^=./.test(f)?b.result(c,g,h):null;if(d){var o=a.formula.byCells(b.cell(c,g,h),d.box,d.v&&d.v.e)?d.box||[1,1]:null;n=b.sumsUnits(c,f)||(G&&/\b(SUBTOTAL|AGGREGATE)\s*\(/i.test(f))||d.far||p===null||!m.alive(f,a.formula.newly(b.cell(c,g,h)))?null:H(p||f,o?Object.assign({cells:1},z):z);i=y(typeof d.v==="number"?d.t:d.v);if(i&&typeof d.v==="number")i.v=d.v;if(d.v&&d.v.why&&a.formula.byWhy(d.v))n=null;if(n!==null)return Object.assign(i?{f:n,v:i.v,d:i.d}:{f:n,v:d.v},o?{ar:o}:null);s++;if(d.v&&d.v.why&&a.formula.byWhy(d.v))return{v:d.v};return i||(typeof d.v==="number"?d.v:d.t);}
if(/^=./.test(f)&&b.cell(c,g,h).ff){s++;f=b.cell(c,g,h).t;}
if(f===""&&(d=b.lies(c,g,h))){i=y(typeof d.v==="number"?d.t:d.v);if(i&&typeof d.v==="number")i.v=d.v;return i||(d.v&&typeof d.v==="object"?{v:d.v}:d.v===null?0:d.v);}
if(f===""||f==null)return"";if(g&&/\d[eE]/.test(f)&&isFinite(+f)&&(b.cell(c,g,h).t!==f||(String(+f)===f&&String(b.shows(c,g,h))!==f)))return+f;var l=(b.cell(c,g,h).nf||{}).k,j=String(f).trim();if(g&&l!=="text"&&!I.test(j)&&(i=m.cell(j,h)||(e.days&&e.days[h]?m.of(j):null)))return i;if(g&&e.figs&&e.figs[h]&&I.test(j))return+j;if(g&&l!=="text"&&!I.test(j)&&(k=cQ(j)))return k;return l!=="text"&&(I.test(j)?bd(a.cells.rules.tnum(j)):l==="sci"&&j&&isFinite(+j))?+j:String(f);};if(e.values){var i=e.rows||Array.from({length:g+1},function(b,a){return a;}),u=e.cols||Array.from({length:j},function(b,a){return a;});h=Math.min(i.length-1,e.to==null?Infinity:Math.floor(+e.to||0));var B=function(d,c){var a=w(d,c),b=a&&typeof a==="object"?a.v:a;if(b&&typeof b==="object")return String(b.e);if(typeof b==="boolean")return b?"TRUE":"FALSE";return a&&a.f!=null?(a.d?{v:a.v,d:a.d}:a.nf?{v:a.v,nf:a.nf}:a.v):a;};var q=i.slice(f+1,h+1).map(function(a){return u.map(function(b){return B(a,b);});}),p=q[q.length-1];if(p&&b.values(c).total&&i[h]===b.rows(c)-1&&!p.some(function(a){return typeof a==="string"&&a;})&&p.indexOf("")>=0)p[p.indexOf("")]="Total";if(r.rows.length)q.forEach(function(b,a){if(r.has(i[f+1+a]))D(b);});return{head:u.map(function(d){var a=B(i[0],d);return String(a&&typeof a==="object"?b.shows(c,i[0],d):a);}),rows:q,said:{rows:i.length-1,all:g,cols:u.length}};}
if(f===0)for(d=0;d<j;d++){k=w(0,d);if(k&&typeof k==="object"){s++;k=b.shows(c,0,d);}A.push(String(k));C.push(b.width(c,d));}
for(l=f;l<h;l++){t=new Array(j);for(d=0;d<j;d++)t[d]=w(l+1,d);if(r.rows.length&&r.has(l+1))D(t);o[l-f]=t;}
if(h===g&&h>f&&b.values(c).total&&!o[h-f-1].some(function(a){return typeof a==="string"&&a;})&&(d=o[h-f-1].indexOf(""))>=0)o[h-f-1][d]="Total";return{head:A,rows:o,widths:C,said:{rows:g,all:g,cols:j,results:s}};}
function bb(a){var c=a&&a.sheet&&a.sheet.tb&&a.sheet.tb.dv,b=a&&a.typed;if(!Array.isArray(c)||!Array.isArray(b)||!b.length)return[];var d=v(b[D(a)]||[]);return c.filter(function(a){return a&&a.k==="tick";}).map(function(b){return(a.cols||[]).filter(function(c){return(a.labels||{})[c]===d[b.c];})[0];}).filter(Boolean);}
function c8(b){var c=a.cells&&a.cells.rules,d=false;if(!c||!c.ttick||!b||!aM(b)||!Array.isArray(b.rows))return false;bb(b).forEach(function(i){var h=(b.dims||{})[i],a=b.cols.indexOf(i),g={},e=[],f=[];if(!Array.isArray(h)||a<0)return;h.forEach(function(h,d){var b=String(h==null?"":h),a=c.ttick(b)?"y":/\S/.test(b)&&c.tunticked(b)?"n":"";if(a&&g[a]!==undefined){e[d]=g[a];return;}e[d]=f.length;if(a)g[a]=e[d];f.push(h);});if(f.length===h.length)return;d=true;b.dims=Object.assign({},b.dims);b.dims[i]=f;b.rows=b.rows.map(function(b){if(b[a]==null||e[b[a]]===undefined||e[b[a]]===b[a])return b;b=b.slice();b[a]=e[b[a]];return b;});});return d;}
function cN(j,c){c=c||{};if(c.sheet)return cO(c);var b=(c.template?j:c.table||p(j))||{cols:[],rows:[]},f=b.cols||[],t=b.dims||{},v=b.labels||{},A=b.own||{};if(c.template)f=f.filter(function(a){return!Object.prototype.hasOwnProperty.call(A,a);});var i={};(b.cols||[]).forEach(function(b,a){i[b]=a;});var w=!c.template&&Array.isArray(c.cols);if(w)f=c.cols.filter(function(a){return i[a]!=null;});var l=Array.isArray(b.rows)?b.rows.length:0,k=c.template?null:Array.isArray(c.rows)?c.rows:null,o=c.template?Math.min(3,l):k?k.length:l;var n=Math.max(0,Math.floor(+c.from||0)),y=Math.min(o,c.to==null?o:Math.floor(+c.to||0));var r=f.map(function(d,q){var f=Array.isArray(t[d])?t[d]:null,k=!c.template&&c.at?c.at(w?i[d]:q):b.vals&&b.vals[d]?b.vals[d]:null,h=b.at&&b.at[d]!=null?b.at[d]:i[d];if(!d)return{get:function(){return null;}};var g=m(b,d),e=!f&&d!==b.month?aa(j||b,d):null,o=!f&&d!==b.month&&ak(j||b,d);if(e&&e.k!=="cur"&&e.k!=="pct"&&e.k!=="acc"&&e.k!=="num"&&e.k!=="dur")e=null;var p=B(j||b,d),n={},l=!e||e.d!=null?e:function(d){var c=String(d).split("."),b=c.length>1?c[1].length:0;return n[b]||(n[b]=a.cells?a.cells.rules.nfShown(e,a.cells.rules.tnum(L(d,e,p))):e);};if(g>=0&&!f&&d!==b.month)return{nf:l,per:o,fig:1,get:function(c){var a=b.rows[c];return a[g]!=null?a[g]:a[h];}};if(g>=0&&f&&Z(b,d)<0)return{get:function(c){var a=b.rows[c];return a[g]!=null?a[g]:z(f[a[h]]);}};if(g>=0)return{days:1,get:k?function(a){return k[a];}:function(e){var a=b.rows[e],c=a[g];return c!=null?c:f&&d!==b.month?z(f[a[h]]):a[h];}};return{get:k?function(a){return k[a];}:function(a){return b.rows[a][h];},nf:l,per:o,names:d===b.month?null:f,fig:d!==b.month&&!f};});var x=new Array(Math.max(0,y-n)),g,h,u,q,d,e,s;for(g=n;g<y;g++){u=k?k[g]:g;q=new Array(r.length);for(h=0;h<r.length;h++){e=r[h];d=e.get(u);q[h]=d==null||d===""?"":e.days?(typeof d==="number"?{v:d,d:d===Math.floor(d)?1:2}:String(d)):e.names?z(e.names[d]):e.fig&&typeof d==="number"?(s=e.per?+(d/100).toPrecision(15):d,e.nf?{v:s,nf:typeof e.nf==="function"?e.nf(d):e.nf}:s):e.fig?(isFinite(+d)&&String(d).trim()?+d:String(d)):String(d);}
x[g-n]=q;}
return{head:f.map(function(a){return v[a]==null?String(a):String(v[a]);}),rows:x,said:{rows:o,all:l,cols:f.length}};}
var t=100000,V=1250000;function a2(c,d){var b=[],a;for(a=0;a<c.length;a+=d)b.push(c.slice(a,a+d));return b;}
function f(a){return!!a&&typeof a==="object"&&!Array.isArray(a)&&a.n>=0&&a.parts>=0;}
var u=["fm","f","at","nf","bd","runs","r","mg","hr","wr","ov","fa"],A=["words","made"],av=25000;function be(b){var c=1,a;for(a=0;a<b.length&&a<50;a++)if(Array.isArray(b[a])&&b[a].length>c)c=b[a].length;return c;}
function aL(a){var b=[];if(a.dims&&typeof a.dims==="object"&&!Array.isArray(a.dims))Object.keys(a.dims).forEach(function(d){var c=a.dims[d];if(Array.isArray(c)&&c.length>t)b.push({at:"dims",g:d,list:c,per:t});});if(Array.isArray(a.typed)&&a.typed.length)b.push({at:"typed",list:a.typed,per:Math.max(1,Math.floor(V/be(a.typed)))});if(a.sheet&&typeof a.sheet==="object"&&Array.isArray(a.sheet.rows)&&a.sheet.rows.length)b.push({at:"sheet",list:a.sheet.rows,per:Math.max(1,Math.floor(V/4/be(a.sheet.rows)))});if(a.sheet&&typeof a.sheet==="object")u.forEach(function(d){var c=a.sheet[d];if(Array.isArray(c)&&c.length>av)b.push({at:"sheet",g:d,list:c,per:t});});A.forEach(function(c){if(a[c]&&typeof a[c]==="object")Object.keys(a[c]).forEach(function(e){var d=a[c][e];if(Array.isArray(d)&&d.length>av)b.push({at:c,g:e,list:d,per:t});});});return b;}
function bD(c){var a=c&&typeof c==="object"?c.data:null,b=a&&typeof a==="object"&&Array.isArray(a.rows)?a.rows:null;return b&&b.length?[b].concat(aL(a).map(function(a){return a.list;})):[];}
function bP(d){var a=d&&typeof d==="object"?d.data:null,e=a&&typeof a==="object"&&Array.isArray(a.rows)?a.rows:null;if(!e||!e.length)return{head:d,parts:[]};var i=Math.max(1,Math.min(t,Math.floor(V/Math.max(1,Array.isArray(a.cols)?a.cols.length:(e[0]||[]).length)))),f=a2(e,i);var g={},b={},h=f.length,c={};aL(a).forEach(function(a){var b=a2(a.list,a.per);c[a.at+(a.g==null?"":":"+a.g)]={n:a.list.length,parts:b.length};f=f.concat(b);});Object.keys(a).forEach(function(d){if(d==="rows"){b.rows={n:e.length,parts:h};return;}
if(d==="typed"&&c.typed){b.typed=c.typed;return;}
if(d==="sheet"&&a.sheet&&typeof a.sheet==="object"&&(c.sheet||u.some(function(a){return c["sheet:"+a];}))){b.sheet={};Object.keys(a.sheet).forEach(function(d){b.sheet[d]=d==="rows"&&c.sheet?c.sheet:c["sheet:"+d]||a.sheet[d];});return;}
if(A.indexOf(d)>=0&&a[d]&&typeof a[d]==="object"){b[d]={};Object.keys(a[d]).forEach(function(e){b[d][e]=c[d+":"+e]||a[d][e];});return;}
if(d!=="dims"||!a.dims||typeof a.dims!=="object"||Array.isArray(a.dims)){b[d]=a[d];return;}
b.dims={};Object.keys(a.dims).forEach(function(d){b.dims[d]=c["dims:"+d]||a.dims[d];});});Object.keys(d).forEach(function(a){g[a]=a==="data"?b:d[a];});return{head:g,parts:f};}
function aU(c){var a=c&&typeof c==="object"?c.data:null,b=0;if(!a||typeof a!=="object"||!f(a.rows))return 0;b=a.rows.parts;if(a.dims&&typeof a.dims==="object")Object.keys(a.dims).forEach(function(c){if(f(a.dims[c]))b+=a.dims[c].parts;});if(f(a.typed))b+=a.typed.parts;if(a.sheet&&typeof a.sheet==="object"&&f(a.sheet.rows))b+=a.sheet.rows.parts;if(a.sheet&&typeof a.sheet==="object")u.forEach(function(c){if(f(a.sheet[c]))b+=a.sheet[c].parts;});A.forEach(function(c){if(a[c]&&typeof a[c]==="object")Object.keys(a[c]).forEach(function(d){if(f(a[c][d]))b+=a[c][d].parts;});});return b;}
function df(d,n){if(!aU(d))return d;var a=d.data,l=0,k={},j={};var b=function(f){var c=new Array(f.n),e=0,b,a,d;for(b=0;b<f.parts;b++){d=n[l++]||[];for(a=0;a<d.length;a++)c[e++]=d[a];}c.length=e;return c;};var m=b(a.rows),c=null,i=null,g=null,e={};if(a.dims&&typeof a.dims==="object"&&!Array.isArray(a.dims)){c={};Object.keys(a.dims).forEach(function(d){c[d]=f(a.dims[d])?b(a.dims[d]):a.dims[d];});}
if(f(a.typed))i=b(a.typed);if(a.sheet&&typeof a.sheet==="object"&&(f(a.sheet.rows)||u.some(function(b){return f(a.sheet[b]);}))){var h={};if(f(a.sheet.rows))h.rows=b(a.sheet.rows);u.forEach(function(c){if(f(a.sheet[c]))h[c]=b(a.sheet[c]);});g={};Object.keys(a.sheet).forEach(function(b){g[b]=h[b]||a.sheet[b];});}
A.forEach(function(c){if(a[c]&&typeof a[c]==="object"){e[c]={};Object.keys(a[c]).forEach(function(d){e[c][d]=f(a[c][d])?b(a[c][d]):a[c][d];});}});Object.keys(a).forEach(function(b){j[b]=b==="rows"?m:e[b]?e[b]:b==="dims"&&c?c:b==="typed"&&i?i:b==="sheet"&&g?g:a[b];});Object.keys(d).forEach(function(a){k[a]=a==="data"?j:d[a];});return k;}
function w(b,a,i){a=a||{};var c=function(b){return Object.prototype.hasOwnProperty.call(a,b)&&!!a[b]&&typeof a[b]==="object";};b=String(b==null?"":b);if(!c(b))return[];var d=function(d){var b=a[d];return b.of&&c(String(b.of))?String(b.of):d;},f=[],h={};var g=function(a){if(c(a)&&!h[a]){h[a]=1;f.push(a);}};var e=d(b);g(e);[a[e],a[b]].forEach(function(a){(Array.isArray(a.links)?a.links:[]).concat(!i&&Array.isArray(a.reads)?a.reads:[]).forEach(function(a){if(a&&a.to!=null&&c(String(a.to)))g(d(String(a.to)));});});return f;}
function al(c,b){var a=w(c,b)[0];if(a==null)return[];return[a].concat(Object.keys(b).filter(function(c){return c!==a&&w(c,b).indexOf(a)>=0;}));}
function aH(b){var c={},a;for(a in b)if(Object.prototype.hasOwnProperty.call(b,a))c[a]=a==="rows"?{n:R(b),parts:0}:b[a];return c;}
function aj(d,e,a){var c=a&&Array.isArray(a.cols)&&Array.isArray(a.sums)&&a.dims&&a.labels?ac(d,e,p(aH(a))):{id:String(d),cols:[]};return{id:c.id,name:b(e,120),cols:c.cols};}
function g(b,f){var e=0,a=String(f),c=function(a){return(b.cols||[]).indexOf(a)>=0||(b.calc||[]).some(function(b){return b&&b.id&&b.name&&h(b)===a;});};while(!c(a)&&b.keys&&d(b.keys,a)&&e++<20)a=String(b.keys[a]);return c(a)?a:"";}
var bh=20;function O(a){var b={};if(a&&Array.isArray(a.cols)&&Array.isArray(a.sums)&&a.dims&&a.labels)ac("","",p(aH(a))).cols.forEach(function(a){b[a.key]=a.label;});return b;}
function az(a){return(a&&Array.isArray(a.called)?a.called:[]).filter(function(a){return a&&typeof a==="object"&&!Array.isArray(a);});}
function bF(e,a,b){if(!e||!a||(e===a&&!b)||e.of||a.of)return a;b=b||O(e);var g=O(a),f={},c=az(e);Object.keys(g).forEach(function(a){if(d(b,a)&&b[a]!==g[a])f[a]=b[a];});if(Object.keys(f).length)c=[f].concat(c).slice(0,bh);if(c.length)a.called=c;else delete a.called;return a;}
function bE(c){var a=O(c);return az(c).map(function(c){a=Object.assign({},a);Object.keys(c).forEach(function(e){if(d(a,e))a[e]=b(c[e],120);});return a;});}
function bJ(d,c){var f=d.typed,b,i,k,j=d.cols.indexOf(c)<0,e=j?p(Object.assign({},d,{calc:d.calc.filter(function(a){return a&&(a.kind==="fm"||h(a)===c);})})):d;b=!j&&Array.isArray(f)&&f.length===d.rows.length+1?v(f[0]).indexOf(d.labels[c]):-1;var n=b>=0&&(d.sums||[]).indexOf(c)>=0&&a.cells&&a.cells.powered;if(b>=0)return{vals:f.slice(1).map(function(a){return a[b]===""||a[b]==null?null:n?n(a[b]):a[b];})};b=e.cols.indexOf(c);if(b<0)return{vals:[]};i=e.dims[c];var r=a.names&&(e.face||{})[c]===1;var o=(e.sums||[]).indexOf(c)>=0&&ak(d,c)?B(d,c):null;var g=m(e,c),l=e.month===c?function(a){return/^\d{4}-\d{2}$/.test(String(a[b]))?H[+String(a[b]).slice(5,7)-1]+" "+String(a[b]).slice(0,4):null;}:i?function(d){var c=i[d[b]];return c==null||c==="Not given"?null:r?a.names.bare(c):String(c);}:function(a){return a[b]==null?null:o?L(a[b],o):a[b];};k=e.rows.map(g<0?l:function(a){return a[g]==null?l(a):$(a[g]);});var q=!j&&a.ingest&&a.ingest.page&&a.ingest.page.under?a.ingest.page.under(d,c):null;if(q)q.forEach(function(b,a){k[a]=null;});return{vals:k};}
function aP(c,e,f){var b=[String(e)],d={},a;c=String(c);while(b.length){a=b.pop();if(a===c)return true;if(d[a])continue;d[a]=1;((f[a]||{}).reads||[]).forEach(function(a){if(a)b.push(String(a.to));});}return false;}
function aW(d,c,a){var e=c[d]||{};return Object.keys(c).map(function(j){var f=c[j],h=f&&!f.of&&Array.isArray(f.reads)?f.reads.filter(function(b){return b&&b.to===d&&(a==null||b.key===a||g(e,b.key)===a);}):[],i=h.length?(q(f)||{}).labels||{}:{};return h.length?{id:j,name:b(f.title,120),cols:h.map(function(a){return b(i[a.at],120);}).filter(function(a,c,b){return a&&b.indexOf(a)===c;}),cells:h.some(function(a){return a.key==="!";})}:null;}).filter(Boolean);}
function b_(f,a){a=a||{};var b={},c=[],d=[String(f)],e;b[String(f)]=1;var g=function(f){var g=a[f];if(b[f]||!g||g.of||!Array.isArray(g.reads)||!g.reads.some(function(a){return a&&String(a.to)===e;}))return;b[f]=1;c.push(f);d.push(f);};while(d.length){e=d.shift();Object.keys(a).forEach(g);}
return{tabs:c,pages:Object.keys(a).filter(function(b){return!!a[b]&&!!a[b].of&&c.indexOf(String(a[b].of))>=0;})};}
function aK(a){return a.length<2?a.join(""):a.length<=3?a.slice(0,-1).join(", ")+" and "+a[a.length-1]:a.slice(0,2).join(", ")+" and "+(a.length-2)+" more";}
function b0(c,b,d,f){var a=[],e=f?"data source":"tab";if(!c||!c.length)return"";a.push("When you save, the "+(c.length===1?e+" "+c[0]+" follows.":e+"s "+aK(c)+" follow."));if(b&&b.length)a.push(b.length===1?"So does the dashboard "+b[0]+".":"So do the dashboards "+aK(b)+".");if(d>0)a.push(d===1?"So does 1 chart on a slide or another page.":"So do "+d+" charts on slides or other pages.");return a.join(" ");}
function aG(c,d,a){return(c||[]).map(function(c){var e=d[c.to],i=e&&!e.of?g(e,c.key):"",f;if(c&&c.key==="!"){if(!e||e.of)return c;f=a?a(String(c.to))||{}:c;return Object.assign({},c,{name:b(e.title,120),head:"!"},f.tab&&f.book?{tab:b(f.tab,120),book:b(f.book,12)}:null);}
var h=i?aj(c.to,e.title,e).cols.filter(function(a){return a.key===i;})[0]:null;return h?Object.assign({},c,{name:b(e.title,120),head:b(h.label,120)}):c;});}
function a0(a){var b=a&&a.source?a.source.shape:"";return typeof b==="string"?b.slice(0,12):"";}
function cM(a,d,e){a=String(a||"");if(!d)return a;var c=(a||"0000000000").slice(0,5),b=(String(e||"")+"0000000000").replace(/[^a-z0-9]/g,"0");return(d&2?b.slice(5,10):c)+b.slice(0,5);}
function P(a){var b=a&&a.typed;if(Array.isArray(b)&&b.length&&(b.length>1||(a.source&&a.source.whole))){var e=aZ(a),f=/^[-+(]?[^\p{L}\d]{0,3}\d[\d\s.,'\u2019]*[^\p{L}\d]{0,3}\)?$/u;return{n:b.length,h:a.cols&&a.cols.length?D(a):-1,m:b.reduce(function(a,b){return Math.max(a,b.length);},0),at:function(a){return e?e[a]:a;},cell:function(c,d){var a=b[c][d];a=a==null?"":String(a).trim();return f.test(a)?"\u0001"+a:a;}};}
if(!a||!Array.isArray(a.cols)||!Array.isArray(a.rows))return null;var c=a.labels||{},d={};(a.sums||[]).forEach(function(a){d[a]=1;});return{n:a.rows.length+1,h:0,m:a.cols.length,at:function(a){return a;},cell:function(f,g){var b=a.cols[g],e;if(!f)return String(c[b]==null?b:c[b]).trim();e=a.rows[f-1][g];if(e==null)return"";if(d[b]||(b!=="month"&&!(a.dims||{})[b]))return"\u0001"+e;return b==="month"?String(e):String(a.dims[b][e]==null?"":a.dims[b][e]);}};}
var bf=(function(){var a="(?:19|2[01])\\d\\d",b="(?:(?:FY|CY|AY|GJ|EF|AF)[ '\u2019.-]?(?:"+a+"|\\d\\d)|['\u2019]\\d\\d)",g=new RegExp("^(?:(?:FY|CY|AY|GJ|EF|AF)[ .-]?)?("+a+"|\\d\\d) ?[/\u2013-] ?("+a+"|\\d\\d)$","i"),c="(?:Q|H|T|S|W|KW|CW|P|M)\\d{1,2}",e="(?:jan|feb|mar|apr|may|jun|jul|aug|sept?|oct|nov|dec|janv|f\u00e9vr?|mars|avr|mai|juin|juil|ao\u00fbt|d\u00e9c|ene|abr|ago|dic|m\u00e4rz?|okt|dez)\\.?";var h=new RegExp("^(?:"+a+"|"+b+"|"+c+"[ /-]?(?:"+a+"|"+b+")|(?:"+a+"|"+b+")[ /-]?"+c+"|(?:"+a+"|"+b+") ?[AEBFP]|"+c+"[ /'\u2019-]{1,2}\\d\\d ?[AEBFP]?|"+e+"[ /'\u2019-]{1,2}\\d\\d)$","i"),f=new RegExp("^(?=.*(?:^|[ (])(?:"+a+"|"+b+")(?:$|[ ),:]))(?:[\\p{L}.&(),:'\u2019-]+|\\(?(?:"+a+"|"+b+")[),:]*)(?: (?:[\\p{L}.&(),:'\u2019-]+|\\(?(?:"+a+"|"+b+")[),:]*))+$","iu");var i=/^(?:(?:fiscal|financial|calendar|business|school|budget) )?(?:year|yr|fy|cy)$|^(?:ann\u00e9e|exercice)(?: (?:fiscale?|comptable|civile|budg\u00e9taire))?$|^(?:a\u00f1o|ejercicio)(?: (?:fiscal|natural|contable))?$/i;var d=/^(?:\d{1,4}([.\/-])\d{1,2}\1\d{1,4}|(?:19|2[01])\d\d[-\/]\d{1,2}|\d{1,2}[-\/](?:19|2[01])\d\d|(?:\d{1,2}\.?\s+)?\p{L}{3,}\.?,?\s+(?:\d{1,2},?\s+)?(?:19|2[01])\d\d)(?:[T\s]+\d{1,2}:\d\d(?::\d\d)?)?$/u;return function(c,e){var a=c.replace("\u0001","").replace(/\s+/g," "),b;if(h.test(a)||d.test(a)||(/^\d\d$/.test(a)&&i.test(e)))return true;if(c.charAt(0)==="\u0001")return false;b=g.exec(a);return b?(+b[2]%100)===(+b[1]+1)%100:f.test(a);};})();var au=/^(?:(?:Q|H|T|S|W|KW|CW|P|M)[ .-]?\d{1,2}|\d{1,2}|\d{1,2}(?:st|nd|rd|th|er|e|\.|\u00ba|\u00aa)? ?(?:quarter|quartal|trimestre|trim\.?|half|halbjahr|semestre|semester)|(?:jan(?:uary|uar|vier|v)?|ene(?:ro)?|feb(?:ruary|ruar|rero)?|f\u00e9v(?:rier|r)?|mar(?:ch|s|zo)?|m\u00e4rz?|apr(?:il)?|avr(?:il)?|abr(?:il)?|may(?:o)?|mai|june?|juni?|juin|junio|july?|juli|juillet|juil|julio|aug(?:ust)?|ao\u00fbt|ago(?:sto)?|sept?(?:ember|embre|tembre|tiembre)?|oct(?:ober|obre|ubre)?|okt(?:ober)?|nov(?:ember|embre|iembre)?|dec(?:ember)?|d\u00e9c(?:embre)?|dic(?:iembre)?|dez(?:ember)?)\.?)$/i;function M(c){var d=[],a,b;for(a=c.h+1;a<c.n;a++)for(b=0;b<c.m;b++)if(c.cell(a,b)){d.push(a);break;}return d;}
function cJ(d,r,b,w){var l=d.m,e=function(a,c,b){return b<a.m?a.cell(c,b):"";},g=function(a){return a.charAt(0)==="\u0001"||/^[-+]?\d/.test(a);},n=function(b){var a=/^[^\p{L}\d]*0*(\d+)[^\p{L}\d]*$/u.exec(b.replace("\u0001",""));return a?+a[1]:NaN;};var s=function(h){var f=null,c,a;for(c=0;c<b.length;c++){a=e(d,b[c],h);if(!a||!g(a))continue;if(f===null?n(a)!==1:n(a)!==f+1)return false;f=n(a);}return f!==null;};var o=[],m=function(a){if(o[a]===undefined)o[a]=t(a);return o[a];},t=function(i){var f=false,a,c,h=d.h>=0?d.cell(d.h,i).replace("\u0001",""):"";for(a=0;a<b.length;a++){c=e(d,b[a],i);if(!c)continue;if(bf(c,h))f=true;else if(g(c)||a<b.length-1)return false;}return f;};var v=function(){var f,a,c,h;for(f=0;f<l;f++){for(a=0;a<b.length;a++){c=e(d,b[a],f);if(c&&!g(c))break;}if(a===b.length||m(f))continue;h=new Set();for(a=0;a<b.length;a++){c=e(d,b[a],f);if(!c||g(c)||h.has(c))return-1;h.add(c);}return f;}return-1;};var i=[],f=[],h=[],a,u=v(),p=function(d,h){for(var c="",a=0,b;a<f.length;a++){b=e(d,h,f[a]);c+=(i[f[a]]&&g(b)?"":b)+"\u0002";}return c;};var q=function(e,d){var c=new Set(),a,b;for(a=0;a<d.length;a++){b=p(e,d[a]);if(c.has(b))return d[a];c.add(b);}return-1;},j="",c,k;for(a=0;a<l;a++)if(m(a)||a===u)h.push(a);if(b.length===1)for(a=0,c=-1;a<l;a++)if(e(d,b[0],a)){if(c>=0&&h.indexOf(c)<0)h.push(c);c=a;}
for(a=0;a<l;a++){i[a]=h.indexOf(a)<0&&!(a&&m(a-1))&&s(a);f.push(a);c=q(d,b);k=c<0?q(r,w):-1;if(c<0&&k<0&&f.some(function(a){return!i[a];})){h.forEach(function(a){if(f.indexOf(a)<0)f.push(a);});return{cols:f.filter(function(a){return!i[a];}),key:p,twice:j};}
if(!j&&!i[a]&&(c>=0||k>=0))j=String(c>=0?e(d,c,a):e(r,k,a)).replace("\u0001","");}
return{cols:null,key:null,twice:j};}
function a5(p,o){var a=P(p),b=P(o),j,c,f;if(!a||!b)return{went:a||b?3:0};if((a.h<0)!==(b.h<0))return{went:3};if(a.h>=0){for(c=0;c<a.m;c++)if(c>=b.m?a.cell(a.h,c):a.cell(a.h,c)!==b.cell(b.h,c))return{went:3};if(a.at(a.h)!==b.at(b.h))return{went:1};}
var d=M(a),h=M(b),e=d.length?cJ(a,b,d,h):null,i=new Map(),k=new Set(),g=e?{went:0,by:e.cols?e.cols.map(function(b){return a.h>=0?a.cell(a.h,b).replace("\u0001",""):"";}):null,twice:e.twice}:{went:0};h.forEach(function(a){i.set(b.at(a),a);});var n=function(d,f){if(e.key)return e.key(a,d)===e.key(b,f);for(var c=0;c<a.m;c++)if(a.cell(d,c)!==(c<b.m?b.cell(f,c):""))return false;return true;};var l=function(){var c=e.cols[0];return d.every(function(e){var d=i.get(a.at(e));return d!==undefined&&a.cell(e,c)===(c<b.m?b.cell(d,c):"");});};var m=function(k){var h=null,j=function(a){return a.charAt(0)==="\u0001"?null:a.match(/\d+/g);},c,e,f,g;for(c=0;c<d.length;c++){e=j(a.cell(d[c],k));f=j(b.cell(i.get(a.at(d[c])),k));if(!e&&!f)continue;if(!e||!f||e.length!==f.length)return false;g=e.map(function(b,a){return+f[a]-+b;}).join();if(h===null)h=g;if(g!==h||!/[1-9]/.test(g))return false;}return h!==null;};for(f=0;f<d.length;f++){j=i.get(a.at(d[f]));if(j===undefined||!n(d[f],j)){g.went=1;if(e.cols&&!l())g.twice="";return g;}k.add(a.at(d[f]));}
if(e&&e.cols&&d.every(function(b){return e.cols.every(function(c){return au.test(a.cell(b,c).replace("\u0001",""));});}))for(c=0;c<Math.min(a.m,b.m);c++)if(e.cols.indexOf(c)<0&&m(c)){g.went=1;g.by.push(a.h>=0?a.cell(a.h,c).replace("\u0001",""):"");return g;}
if(d.length){c=a.at(d[d.length-1]);for(f=0;f<h.length;f++)if(b.at(h[f])<c&&!k.has(b.at(h[f]))){g.went=1;break;}}return g;}
function cR(b,a){return a5(b,a).went;}
function bz(r,q){var a=P(r),c=P(q),i=[],b,f,k=new Map(),g=new Map(),h=new Map(),n,o=new Map(),d,j=false,m=function(a){return a.charAt(0)==="\u0001"||/^[-+]?\d/.test(a);};if(!a||!c||a.h<0||c.h<0)return null;b=M(a);f=M(c);var name=function(g,h){var d="",e=false;for(var c=0;c<a.m;c++){var b=c<g.m?g.cell(h,c):"",f=!!b&&bf(b,a.cell(a.h,c).replace("\u0001",""));if(b&&!m(b)&&!f)e=true;d+=(b&&(!m(b)||f)?b:"")+"\u0002";}return e?d:"";},l=function(b,a){b.set(a,(b.get(a)||0)+1);};b.forEach(function(b){l(g,name(a,b));});f.forEach(function(a){l(h,name(c,a));k.set(c.at(a),a);});if(!b.length||g.has("")||h.has(""))return null;for(d=0;d<b.length;d++){var e=name(a,b[d]),p=k.get(a.at(b[d]));o.set(a.at(b[d]),1);if(g.get(e)>1||h.get(e)>1){i.push(a.at(b[d]));continue;}if(p===undefined||name(c,p)!==e)return null;j=true;if(au.test(e.split("\u0002").filter(Boolean)[0]||""))return null;}
n=a.at(b[b.length-1]);return j&&i.length&&!f.some(function(a){return c.at(a)<n&&!o.has(c.at(a));})?i:null;}
function cx(a,c,b){return(Array.isArray(a)?a:[]).concat([{w:String(c||""),out:[]}]).slice(-8).map(function(a){return{w:a.w,out:a.out.concat(b).filter(function(c,a,b){return b.indexOf(c)===a;}).sort(function(a,b){return a-b;})};});}
function cw(b,c,a){return(Array.isArray(b)?b:[]).some(function(b){return b&&b.w===String(c||"")&&Array.isArray(b.out)&&!b.out.some(function(b){return b>=a[0]&&b<=a[1];});});}
function cT(a){var d=function(a){return b(a,40).replace(/[\u201c\u201d]/g,"'");},c=a.by&&a.by.length&&a.by.every(function(a){return a;})?a.by.slice(0,4).map(d).join(", "):"",e=a.twice?", because \u201c"+d(a.twice)+"\u201d stands more than once. Give each row a name of its own, and a newer file is followed":"";if(a.went!==1||(!c&&!(e&&a.by===null)))return"";return"In the newer file not every row stands where it stood. "+(c?"Its rows are named by \u201c"+c+"\u201d":"Nothing names its rows")+e+". Write the formula again.";}
function b5(d){var c=[],a={};Object.keys(d).forEach(function(e){((d[e]||{}).reads||[]).forEach(function(e){var f=e&&d[e.to],h=e&&e.to+"|"+e.key;if(!e||!e.name||!e.head||a[h]||(f&&!f.of&&(e.key==="!"||g(f,e.key))))return;a[h]=1;c.push(Object.assign({id:String(e.to),key:String(e.key),name:f&&!f.of?b(f.title,120):e.name,head:e.head},e.key==="!"&&e.tab&&e.book?{tab:String(e.tab),book:String(e.book)}:null));});});return c;}
function cF(e,f,c,g,d,h){var b=v(f||[]),a=[];e.forEach(function(e){if(aP(g,e.to,d))return;var f=c.cols.filter(function(a){return c.labels[a]===b[e.c];})[0]||"";if(!a.some(function(a){return a.at===f&&a.to===e.to&&a.key===e.key;}))a.push(Object.assign({},(h||[]).filter(function(a){return a.to===e.to&&a.key===e.key;})[0],{at:f,to:e.to,key:e.key}));});return aG(a,d);}
var bi={tpl:1,charts:1,filters:1,of:1,rows:1,dims:1,typed:1,title:1};function aB(a){return a==null||typeof a!=="object"?a:JSON.parse(JSON.stringify(a));}
function z(name){return name==null||name==="Not given"?"":name==="Not given\u200b"?"Not given":String(name);}
function m(a,c){var b=a&&Array.isArray(a.said)?a.said.indexOf(c):-1;return b<0?-1:a.cols.length+b;}
function Z(a,b){return(a&&a.told||[]).indexOf(b)>=0||(a&&a.sums||[]).indexOf(b)>=0?-1:m(a,b);}
function $(b){if(typeof b!=="number")return String(b==null?"":b);var c=Math.floor(b),a=Math.round((b-c)*86400),d=function(a){return(a<10?"0":"")+a;};if(a===86400){c++;a=0;}
var e=new Date((c-25569)*86400000);return e.getUTCDate()+" "+H[e.getUTCMonth()]+" "+e.getUTCFullYear()+(a?" "+d(Math.floor(a/3600))+":"+d(Math.floor(a/60)%60)+(a%60?":"+d(a%60):""):"");}
function aa(a,c){if(!a)return null;var e=a.look&&a.look.wear,f=a.sheet,g=a.typed,b,h;if(e&&d(e,c)&&e[c].nf)return e[c].nf;if(f&&Array.isArray(f.wr)&&Array.isArray(g)&&g.length){h=v(g[D(a)]||[]).indexOf((a.labels||{})[c]);b=f.wr.filter(function(a){return Array.isArray(a)&&a[0]===h;})[0];b=b&&b[1]&&b[1].nf||null;if(!a.source||!a.source.whole||JSON.stringify(b)!==JSON.stringify((a.source.wear||{})[c]||null))return b;}
return a.forms&&d(a.forms,c)?a.forms[c]:null;}
function dg(a){var c=v((a.typed||[])[D(a)]||[]),b={};(a.sums||[]).forEach(function(e){var d=c.indexOf((a.labels||{})[e]);a.sheet.wr.forEach(function(a){if(d>=0&&a[0]===d)b[e]=a[1].nf;});});return Object.keys(b).length?b:null;}
function L(b,c,d){return(c||d)&&a.cells?a.cells.rules.figWords(b,c,d):b==null?"":String(b);}
function B(a,b){return a&&a.forms&&d(a.forms,b)?a.forms[b]:null;}
function ak(b,c){var a=B(b,c);return!!a&&a.k==="pct";}
function bQ(b,a){return!!b&&!!a&&(a.said||[]).some(function(c){return Z(a,c)>=0&&(b.cols||[]).indexOf(c)>=0&&(b.said||[]).indexOf(c)<0;});}
function co(a){return new Date((Math.floor(a)-25569)*86400000).toISOString().slice(0,7);}
function b$(a){return Date.UTC(+a.slice(0,4),+a.slice(5)-1,1)/86400000+25569;}
function bg(a){var c=[],b,d;if(!a||!Array.isArray(a.rows)||!Array.isArray(a.cols))return c;b=q(a).labels;d=Array.isArray(a.typed)&&a.typed.length>1?"Change a cell in Edit and save to have them read again.":"Upload the file again or bring back an earlier version to have them as they were.";a.cols.forEach(function(g){var k=a.cols.indexOf(g),h=m(a,g),f=0,e,j,n=(a.dims||{})[g],o=Array.isArray(n)?n.indexOf("null"):-1,i=(a.sums||[]).indexOf(g)>=0,l=i?(a.words||{})[g]:null,p={};if(i&&Array.isArray(l))l.forEach(function(c){var b=a.rows[c];if(b&&b[k]===0&&(h<0||b[h]==null)){f++;p[c]=1;}});if(i&&h>=0)for(e=0;e<a.rows.length;e++){j=a.rows[e];if(j[k]===0&&!p[e]&&(typeof j[h]==="number"||(typeof j[h]==="string"&&!/[0-9]/.test(j[h]))))f++;}
if(!i&&o>=0)for(e=0;e<a.rows.length;e++)if(a.rows[e][k]===o)f++;if(f)c.push({key:g,name:String(b[g]==null?g:b[g]),n:f,said:(i?(f===1?"1 cell that held no figure stands as 0":f+" cells that held no figure stand as 0")+" since its kind was changed, and its empty cells may too. ":(f===1?"1 empty cell is named null":f+" empty cells are named null")+" since its kind was changed. ")+d});});return c;}
function a_(b,a){var c=m(b,a),i=Array.isArray(b.sums)?b.sums:[],f=Array.isArray((b.dims||{})[a])?b.dims[a]:[],d=a!=="month"&&i.indexOf(a)>=0,g=d?aa(b,a):null,h=d?B(b,a):null;var e=a==="month"?function(a){return/^\d{4}-\d{2}$/.test(String(a))?H[+String(a).slice(5,7)-1]+" "+String(a).slice(0,4):"";}:d?function(a){return L(a,g,h);}:function(a){return z(f[a]);};return c<0?e:function(b,a){return a[c]==null?e(b):$(a[c]);};}
function Y(a,c){c=c||{};if(!a||!Array.isArray(a.cols)||!Array.isArray(a.rows))return null;var g=a.cols,h=a.labels||{},i=a.rows.length;var l=Math.max(0,Math.floor(+c.from||0)),m=Math.min(i,c.to==null?i:Math.floor(+c.to||0)),j=c.head===false?[]:[g.map(function(a){return String(h[a]==null?a:h[a]);})];var e=g.map(function(b){return a_(a,b);});for(var d=l;d<m;d++){var k=a.rows[d],f=new Array(e.length);for(var b=0;b<e.length;b++)f[b]=e[b](k[b],k);j.push(f);}
return j;}
function bN(a,b){b=b||{};if(!a||typeof a!=="object"||a.of||!Array.isArray(a.cols)||!a.cols.length)return[];if(b.typed)return[{as:"file",name:"A copy",line:""}];return[{as:"sheet",name:"A free sheet",line:"Every cell is yours to change, with formulas anywhere."},{as:"file",name:"Another file source",line:"Keeps the file's columns as they are read; a newer file can be loaded into it later."}];}
function bM(name,a){return bc((b(name,55)||"Data source")+" copy",a);}
function bL(a,i,d){d=d||{};if(!a||typeof a!=="object"||a.of||!Array.isArray(a.cols)||!a.cols.length||!Array.isArray(a.rows))return null;var h=i==="sheet",c={};Object.keys(a).forEach(function(b){if(!bi[b])c[b]=aB(a[b]);});c.title=b(d.title,60)||b(a.title,60);var g=c.source&&typeof c.source==="object"?c.source:{file:"",rows:a.rows.length};if(!g.loaded&&d.loaded)g.loaded=String(d.loaded);if(h){delete c.reads;c.typed=Array.isArray(d.typed)?d.typed:Y(a);c.rows=[];c.dims={};Object.keys(a.dims||{}).forEach(function(a){c.dims[a]=[];});delete c.sheet;c.source={file:"Typed figures.csv",rows:a.rows.length};return c;}
c.source=g;var f=new Array(a.rows.length);for(var e=0;e<f.length;e++)f[e]=a.rows[e].slice();c.rows=f;c.dims={};Object.keys(a.dims||{}).forEach(function(b){c.dims[b]=Array.isArray(a.dims[b])?a.dims[b].slice():aB(a.dims[b]);});if(Array.isArray(a.typed))c.typed=a.typed.map(function(a){return Array.isArray(a)?a.slice():a;});return c;}
var as=4,bm={compact:1,tall:1};function ag(a){return Array.isArray(a)?a.map(function(a){return String(a&&typeof a==="object"?a.key:a);}):null;}
function N(k,u){var b=k&&typeof k==="object"?k:{},c=ag(u),f={},e={},r={},t=function(b){var a={};return(Array.isArray(b)?b:[]).filter(function(b){if(typeof b!=="string"||b.length>120||a["k"+b]||(c&&!f["k"+b]))return false;a["k"+b]=1;return true;}).slice(0,2000);};if(c)c.forEach(function(a){f["k"+a]=1;});var g=t(b.order),h=t(b.hide),j={},m=0;if(c){g.forEach(function(a){r["k"+a]=1;});g=g.concat(c.filter(function(a){return!r["k"+a];}));if(g.join("\n")===c.join("\n"))g=[];if(h.length>=c.length)h=[];}
Object.keys(b.cw&&typeof b.cw==="object"?b.cw:{}).slice(0,2000).forEach(function(a){var d=+b.cw[a];if(a.length>120||(c&&!f["k"+a])||!(d>0)||!isFinite(d))return;j[a]=Math.max(0.4,Math.min(12,Math.round(d*100)/100));m++;});var i=Math.floor(+b.hold)||0;i=Math.max(0,c?Math.min(i,c.length-h.length-1):Math.min(i,2000));var l={},n=0;Object.keys(b.mine&&typeof b.mine==="object"?b.mine:{}).slice(0,200).forEach(function(a){var d={},e=(Array.isArray(b.mine[a])?b.mine[a]:[]).map(String).filter(function(a){if(!a||a.length>500||d["k"+a])return false;return(d["k"+a]=1);}).slice(0,1000);if(a.length>120||(c&&!f["k"+a])||e.length<2)return;l[a]=e;n++;});if(n)e.mine=l;var s={},p=0;Object.keys(b.tot&&typeof b.tot==="object"?b.tot:{}).slice(0,200).forEach(function(a){if(!/^f[a-z0-9]{1,24}$/i.test(a)||(c&&!f["k"+a])||typeof b.tot[a]!=="string"||!d(W,b.tot[a]))return;s[a]=b.tot[a];p++;});if(p)e.tot=s;var q={},o=0;Object.keys(b.per&&typeof b.per==="object"?b.per:{}).slice(0,2000).forEach(function(a){if(a.length>120||(c&&!f["k"+a])||!(b.per[a]===1||b.per[a]===2||b.per[a]===3))return;q[a]=b.per[a];o++;});if(o)e.per=q;if(g.length)e.order=g;if(h.length)e.hide=h;if(m)e.cw=j;if(i>0)e.hold=i;if(bm[b.rows]===1)e.rows=b.rows;if(a.cells&&a.cells.wornKept)Object.assign(e,a.cells.wornKept(b,c?function(a){return!!f["k"+a];}:null));return e;}
function aN(e,f){var b=ag(e)||[],a=N(f,b),d={},c={};b.forEach(function(b,a){d["k"+b]=a;});(a.hide||[]).forEach(function(a){c["k"+a]=1;});return{cols:(a.order||b).filter(function(a){return!c["k"+a];}).map(function(b){return{key:b,at:d["k"+b],w:(a.cw&&a.cw[b])||0};}),hold:a.hold||0,rows:a.rows||"normal",hidden:b.filter(function(a){return c["k"+a];})};}
function l(a){return function(e,d){var b=ag(d)||[],c=JSON.parse(JSON.stringify(N(e,b)));a.apply(null,[c,b,aN(b,c).cols.map(function(a){return a.key;})].concat(Array.prototype.slice.call(arguments,2)));return N(c,b);};}
var aO=function(a,d,e,b,c){a.cw=a.cw||{};if(+c>0)a.cw[String(b)]=+c;else delete a.cw[String(b)];};function ck(e,d){var a=e&&typeof e==="object"?e:{},c=function(a){return typeof a==="string"&&Object.prototype.hasOwnProperty.call(d,a)?d[a]:a;},b;if(!d||!Object.keys(d).length)return a;b=Object.assign({},a);["order","hide"].forEach(function(d){if(Array.isArray(a[d]))b[d]=a[d].map(c);});["cw","wear","top","end","mine","per"].forEach(function(f){var d=a[f],e={};if(!d||typeof d!=="object")return;Object.keys(d).forEach(function(a){e[c(a)]=d[a];});b[f]=e;});if(a.tb&&typeof a.tb==="object"){b.tb=Object.assign({},a.tb);["cv","fl"].forEach(function(d){if(Array.isArray(a.tb[d]))b.tb[d]=a.tb[d].map(function(a){if(!a||typeof a!=="object")return a;var b=Object.assign({},a,{c:c(a.c)});if(d==="cv"&&a.f!==undefined)b.f=c(a.f);return b;});});}
return b;}
var bl={clean:N,apply:aN,follow:ck,FIT:as,hide:l(function(a,e,d,c){var b=d.indexOf(String(c));if(b<0||d.length<2)return;a.hide=(a.hide||[]).concat([String(c)]);if(b<(a.hold||0))a.hold--;}),show:l(function(a,c,d,b){a.hide=(a.hide||[]).filter(function(a){return a!==String(b);});}),showAll:l(function(a){delete a.hide;}),move:l(function(g,h,e,c,b){c=String(c);var d=e.indexOf(c),a=g.order||h.slice();b=Math.max(0,Math.min(e.length,Math.floor(+b)||0));if(d<0||b===d||b===d+1)return;var f=b<e.length?e[b]:null;a=a.filter(function(a){return a!==c;});a.splice(f==null?a.length:a.indexOf(f),0,c);g.order=a;}),size:l(aO),fit:l(function(c,b,d,a,e){aO(c,b,d,a,Math.min(as,+e||0));}),hold:l(function(a,c,d,b){a.hold=Math.floor(+b)||0;}),rows:l(function(b,c,d,a){b.rows=a;})};function aM(a){return!a||!f(a.rows);}
function ce(e){var a=(e.used||[]).map(function(a){return b(a,60);}).filter(function(a,c,b){return a&&b.indexOf(a)===c;}),c=a.length,d=+e.far||0;return{why:"Its data is kept as it was brought in"+(c===1?", because "+a[0]+" reads it":c===2?", because "+a[0]+" and "+a[1]+" read it":c>2?", because "+a[0]+", "+a[1]+" and "+(c-2)+" more read it":d?(d===1?", because a chart on a slide or another page reads it":", because charts on slides or other pages read it"):e.unread?", because your slides have not been read yet and one may read it":"")+".",way:"To change it, copy this data source or correct the file."};}
function cP(name,b,c){return a.ingest.sheets(name,b,c).then(function(c){var b=a.formula;return b&&b.ready&&!b.born()&&c.some(function(c){var a=c.notes&&c.notes.fm;return!!a&&b.later(JSON.stringify(a.list));})?b.ready(true).then(function(){return c;}):c;}).then(function(d){var b=a.formula,c=d.filter(function(a){return a.notes&&a.notes.grid;});if(!b||!b.tongues)return d;var e={},f=c.map(function(a,b){e[String(a.sheet).toLowerCase()]={id:"sheet"+b};return a.sheet;});b.tongues(c.map(function(b,c){var a=b.notes.grid;return{list:b.notes.fm?b.notes.fm.list:[],rows:a.rows,at:a.at,n:a.n,m:a.m,id:"sheet"+c,round:am({id:"sheet"+c,sheet:b.sheet,book:b.notes.book},e,f,{})};})).forEach(function(b,d){var a=c[d].notes;a.tg=b;if(a.fm)a.fm.tg=b;});return d;});}
function ap(b,a){if(a&&a.id&&a.id!=="en"&&a.id!=="?")b.tg=a.id;return b;}
function ab(f,d,b,j){var e=a.formula;if(!e||!e.come||!f||!d||!Array.isArray(d.list)||!d.list.length||!Array.isArray(d.rows)||!Array.isArray(d.cols))return null;var o=d.tg||(b&&e.tongues?e.tongues([Object.assign({list:d.list},b)])[0]:{id:"en"}),x=new Map(),p=new Map(),y={},i=[],v=0,r={},k={},z=f.cols.indexOf("month"),q=[];if(!b)d.rows.forEach(function(b,a){x.set(b,a);});d.cols.forEach(function(a,b){p.set(a,b);});var w=b?function(a){return p.has(a)?p.get(a):-1;}:function(a){return a;},t=function(a){return!!u[w(a)];};var c=b?{row:function(a){return a>=0&&a<b.n?a:-1;},col:function(a){return a>=0&&a<b.m?a:-1;},days:t}:{row:function(a){return x.has(a)?x.get(a):-1;},col:function(a){return p.has(a)?p.get(a):-1;},days:t};var u={};if(z>=0&&m(f,"month")<0)u[z]=1;f.cols.forEach(function(b,c){if(m(f,b)>=0)return;var a=(f.dims||{})[b];if(Array.isArray(a)&&a.length&&a.every(function(a){return a==null||a==="Not given"||/^\d{4}-\d{2}(-\d{2})?$/.test(String(a));})&&a.some(function(a){return/^\d{4}-\d{2}/.test(String(a));}))u[c]=1;});var h=b?null:Y(f),C=b?new Map(b.at.map(function(c,a){return[c,b.rows[a]];})):null;c.text=function(c,d){var a=b?C.get(c):h[c];return(a&&a[d])||"";};if(j&&b){c.name=j.name;c.table=j.table;c.sheet=j.sheet;c.run=j.run;c.all=j.all;c.named=j.named;}
c.stands=!!b||(d.rows.every(function(b,a){return b===a;})&&d.cols.every(function(a,b){return a===b;}));c.asks=[];var D=function(d){if(!Array.isArray(d))return;var u=d[2],B=d[3],z;if(B!=null){if(typeof u==="string")y[B]={r:d[0],c:d[1],t:u};else{z=y[B];u=z?e.shift("="+z.t.replace(/^=/,""),d[0]-z.r,d[1]-z.c):null;}}
var m=c.row(d[0]),j=c.col(d[1]);if(m<(b?0:1)||j<0||typeof u!=="string"||!u)return;c.at=[d[0],d[1],m,j];c.names=false;c.asks=[];var s=Array.isArray(d[4])?d[4]:null;c.arr=d[4]?1:0;var a=d[4]===1||d[4]===true?{fm:("="+u.replace(/^=/,"")).slice(0,2000),ff:1,why:"array"}:e.come(u,c);if(!a.ff&&t(j))a={fm:a.fm,ff:1,why:"day"};if(!a.ff&&e.later(a.fm)&&Math.abs(Number(c.text(m,j)))>1e15)a={fm:a.fm,ff:1,why:"big"};if(!a.ff&&c.names&&(o.id==="?"||(o.still||[]).indexOf(d[1])>=0))a={fm:a.fm,ff:1,why:o.why||"tongue"};if((d[4]===2||s)&&!a.ff&&a.fm.indexOf("'#")>=0)a={fm:("="+u.replace(/^=/,"")).slice(0,2000),ff:1,why:"array1"};if(a.ff){v++;r[a.why]=(r[a.why]||0)+1;var A=f.cols[w(j)];if(A&&!/^(fn|name|sheet):|^sheet$/.test(a.why)&&!k[A])k[A]=a.why;}
else if(a.fm.indexOf("'#")>=0)e.fars(a.fm).forEach(function(a){if(q.indexOf(a[0])<0)q.push(a[0]);});if(!a.ff)c.asks.forEach(function(a){if(q.indexOf(a)<0)q.push(a);});if(a.ff&&d[5]&&h&&h[m]&&!h[m][j])h[m][j]=String(d[5]);i.push(a.ff?[m,j,a.fm,1]:[m,j,a.fm]);if(a.ff)return;if(d[4]&&e.before(a.fm))l.push([m,j]);if(s){var x=m+s[0]<=(b?b.n:h.length)&&j+s[1]<=Math.max(b?b.m:0,f.cols.length);for(var p=1;x&&p<s[0];p++)x=c.row(d[0]+p)===m+p;for(p=1;x&&p<s[1];p++)x=c.col(d[1]+p)===j+p;(x?g:n).push([m,j,s[0],s[1]]);}},l=[],g=[],n=[];d.list.forEach(D);if(!i.length)return null;if(g.length||n.length){var s=a.cells,B=s&&s.sheet?s.sheet(ap(Object.assign({v:2,plain:1,own:"~"},b?{rows:b.rows,at:b.at,n:b.n,m:b.m}:{rows:h},{fm:i,fa:l,ov:g}),o)):null;n=n.concat(g.filter(function(b){var a=B?s.result(B,b[0],b[1]):null;return!a||!a.box||a.box[0]!==b[2]||a.box[1]!==b[3];}));g=g.filter(function(a){return n.indexOf(a)<0;});n.forEach(function(a){l=l.filter(function(b){return b[0]!==a[0]||b[1]!==a[1];});i.forEach(function(c){if(c[0]===a[0]&&c[1]===a[1]&&!c[3]){c[3]=1;v++;r.array=(r.array||0)+1;var b=f.cols[w(a[1])];if(b&&!k[b])k[b]="array";}});});}
i.sort(function(a,b){return a[0]-b[0]||a[1]-b[1];});var A={n:i.length,kept:v,why:r,at:1,tg:o.id};if(Object.keys(k).length)A.by=k;return{typed:h,sheet:ap(Object.assign({v:2,fm:i},g.length?{ov:g.sort(function(a,b){return a[0]-b[0]||a[1]-b[1];})}:null,l.length?{fa:l}:null),o),said:A,reads:q};}
function a$(e,i,h){var g=function(c){var b=c?c.v:null;return b===null||b===undefined?"":typeof b==="object"?(b.e?b.e:b.w!==undefined?b.w:b):typeof b==="number"&&h&&h.k==="text"?a.formula.numSay(b):b;},b=g(e),c=g(i),f,d;if(b===c)return true;if(typeof b!=="number"||typeof c!=="number")return false;f=Math.abs(b-c);if(f<=1e-12*(b&&c?Math.max(Math.abs(b),Math.abs(c)):1))return true;if(e.t!==i.t||a.cells.rules.tnum(e.t))return false;d=a.cells.rules.tdate(e.t);return!!d&&Math.abs(d.v-b)>1e-12*Math.abs(b);}
function cS(i,c){var n=a.formula,k=a.cells,j=Array.isArray(i.fm)?i.fm:[],q=i.ov||[],t=i.fa||[],p=c.at.length,e=new Map(),f=new Map(),b,m,r,d={fm:[],ov:[],fa:[],by:{}},l={},h=[],v,g=function(a){return a[0]+","+a[1];};if(!c.head&&c.n<=p+1&&c.at.every(function(b,a){return b===a+1;})&&c.cols.every(function(a,b){return a===b;}))return{fm:j,ov:q,fa:t,by:{},same:true};e.set(c.head,0);c.at.forEach(function(b,a){e.set(b,a+1);});c.cols.forEach(function(a,b){if(a>=0)f.set(a,b);});var w=function(e,f,g,h){var a=[];for(b=0;b<f;b++){var d=e.has(b)?e.get(b)-b:null,c=a[a.length-1];if(c&&c[2]===d)c[1]=b;else a.push([b,b,d]);}a.push([f,g,h]);a.still=1;return a;},x=function(b){var a=-1;return Array.from(b.keys()).sort(function(a,b){return a-b;}).every(function(e){var c=b.get(e),d=c>a;a=c;return d;});};var z=w(e,c.n,9999999,p+1-c.n),y=w(f,c.m,99999,null);if(!x(e)||!x(f))return d;var A=function(d,e){var b=d?c.at[d-1]:c.head,a=c.cols[e];return a<0?"":String(c.words(b,a));},u=function(b,a){return c.was(c.at[b-1],c.cols[a]);},o=function(a){return c.nf?c.nf(a[0],a[1]):null;};var s={};q.forEach(function(a){s[g(a)]=a;});j.forEach(function(a){var t=e.get(a[0]),q=f.get(a[1]),w,j,v;if(!t||q===undefined)return;if(a[3]){d.fm.push([t,q,a[2],1]);return;}
w=n.moved(a[2],z,y,10000000,100000);j=w.split("#REF!").length>a[2].split("#REF!").length?null:w;v=s[g(a)];if(j&&v){for(b=1;b<v[2];b++)if(e.get(a[0]+b)!==t+b)j=null;for(b=1;b<v[3];b++)if(f.get(a[1]+b)!==q+b)j=null;}
if(j&&!/\bRAND(BETWEEN|ARRAY)?\(/i.test(j)&&!(n.lex(j)||[]).some(function(a){return a.k==="ref"&&a.all==="col";})){if(!r){m=[];for(b=0;b<=p;b++)m.push(c.cols.map(function(c,a){return A(b,a);}));r=k.sheet({rows:m,plain:1,own:c.own,tg:i.tg});}
var x=function(d){var b,c=k.trial(r,d,t,q,o(a));b=u(t,q);return!!c&&(!!c.aw||!!(b&&b.aw)||a$(b,c,o(a)));};if(!x(j)){if(/\b(ROW|COLUMN)\(/i.test(j)&&(v=n.here(a[2],j,[a[0],a[1],t,q]))&&x(v))j=v;else h.push([t,q,a]);}}
if(j)d.fm.push([t,q,j]);else{d.fm.push([t,q,a[2],1]);d.by[q]="cell";l[g(a)]=1;}});if(h.length){v=k.sheet({v:2,rows:m,plain:1,own:c.own,tg:i.tg,fm:d.fm});h=h.filter(function(a){return!a$(u(a[0],a[1]),k.result(v,a[0],a[1]),o(a[2]));});j={};h.forEach(function(a){j[g(a)]=a[2];});d.fm=d.fm.map(function(a){var b=j[g(a)];if(!b)return a;d.by[a[1]]="cell";l[g(b)]=1;return[a[0],a[1],b[2],1];});}
q.forEach(function(a){if(!l[g(a)]&&e.get(a[0])&&f.has(a[1]))d.ov.push([e.get(a[0]),f.get(a[1]),a[2],a[3]]);});t.forEach(function(a){if(!l[g(a)]&&e.get(a[0])&&f.has(a[1]))d.fa.push([e.get(a[0]),f.get(a[1])]);});return d;}
function am(c,g,h,i){var a=function(a){return String(a==null?"":a).toLowerCase();},b=c.book||{},f=(b.tables||[]),e=b.sheets||h;return{all:e.every(function(b){return!!g[a(b)];}),named:!!b.names&&Object.keys(b.names).length>0,name:function(c){var a=b.names;return a&&d(a,c)?a[c]:null;},table:function(d,b){return(d?f.filter(function(a){return String(a.name).toUpperCase()===d;})[0]:f.filter(function(d){return a(d.sheet)===a(c.sheet)&&!!b&&b[0]>=d.r0&&b[0]<=d.r1&&b[1]>=d.c0&&b[1]<d.c0+d.cols.length;})[0])||null;},sheet:function(d){if(a(d)===a(c.sheet))return{own:true};var b=g[a(d)];if(!b)return null;return(i[c.id]||{})[b.id]?{circle:true}:{id:b.id,mark:a0(b.d)};},run:function(f,g){var d=e.map(a),b=d.indexOf(a(f)),c=d.indexOf(a(g));return b<0||c<0?null:e.slice(Math.min(b,c),Math.max(b,c)+1);}};}
function b2(g){var b={},a={},d={},c=[],e=g.map(function(a){return a.sheet;});g.forEach(function(a){if(a&&a.d&&a.whole&&a.id)b[String(a.sheet==null?"":a.sheet).toLowerCase()]=a;});var f=function(a,c,b){if(a===c)return true;if(b[a])return false;b[a]=1;return(d[a]||[]).some(function(a){return f(a,c,b);});};g.forEach(function(g,j){if(!g||!g.fm){c[j]=null;return;}var h=ab(g.d,g.fm,g.whole,am(g,b,e,a)),i=false;(h?h.reads:[]).forEach(function(b){if(b!==g.id&&f(b,g.id,{})){(a[g.id]||(a[g.id]={}))[b]=1;i=true;}});if(i)h=ab(g.d,g.fm,g.whole,am(g,b,e,a));d[g.id]=h?h.reads.slice():[];c[j]=h;});return c;}
function b4(b){var c=(b&&b.why)||{},f=function(a){return Object.keys(c).filter(function(b){return a.test(b);}).map(function(b){return b.replace(a,"");}).sort();},d=function(a){return a.slice(0,12).join(", ")+(a.length>12?" and "+(a.length-12)+" more":"");};var e=f(/^fn:/),g=f(/^sheet:/),a=[];if(e.length)a.push("Not known here: "+d(e)+".");if(g.length)a.push("Not read, no tab here: "+d(g)+".");if(c.sheet)a.push("Another file is not read.");if(c.circle)a.push("Sheets that read each other in a circle keep the file's figures.");if(b&&b.other)a.unshift(aE(b.other));return a.join(" ");}
function cK(a){var b=a&&a.source&&a.source.fm,c=a&&a.sheet&&a.sheet.fm;return!!b&&!b.at&&!a.source.whole&&Array.isArray(c)&&c.some(function(a){return!a[3]&&/(^|[^A-Z0-9_.])(ROW|COLUMN)\s*\(/i.test(a[2]);});}
var U=new WeakMap(),bu={fr:"This file writes its months and days in French.",es:"This file writes its months and days in Spanish.",de:"This file writes its months and days in German.",en:"This file writes its months and days in English.","?":"This file writes its months and days in a language the app does not know."};function da(e,b){var f=e&&e.source&&e.source.fm&&e.source.fm.tg,c=b&&b.source&&b.source.fm&&b.source.fm.tg,d=a.formula,g=b&&b.sheet&&b.sheet.fm;if(!f||!c||f.slice(0,2)===c.slice(0,2))return"";return c==="en"&&!(d&&d.dayNames&&Array.isArray(g)&&g.some(function(a){return d.dayNames(a[2]);}))?"":bu[c.slice(0,2)]||"";}
function cp(b){var f=b&&b.source&&b.source.fm,c=b&&b.sheet,e=a.formula,d;if(!f||f.tg||!b.source.whole||!c||!Array.isArray(c.fm)||!Array.isArray(b.typed)||!e||!e.tongues)return false;if(U.has(b))return U.get(b);d=c.fm.some(function(a){return!a[3]&&e.dayNames(a[2]);});if(d&&!K(b))d=e.tongues([{list:c.fm.filter(function(a){return!a[3];}),rows:b.typed,at:Array.isArray(c.at)?c.at:b.typed.map(function(b,a){return a;}),n:c.n||b.typed.length,m:b.typed.reduce(function(a,b){return Math.max(a,b.length);},1)}])[0].id!=="en";U.set(b,d);return d;}
function cm(name){return/\.xlsm$/i.test(String(name||""))?"Its macros did not come along.":"";}
function b3(c){var a=c?Math.floor(+c.n||0):0,b=c?Math.floor(+c.kept||0):0;if(a<1)return"";return(a===1?"1 formula came in":a.toLocaleString("en-US")+" formulas came in")+(b?"; "+(b===a&&a===1?"it keeps":b===1?"1 keeps":b.toLocaleString("en-US")+" keep")+" the file's figure.":".");}
function aE(a,b){a=Math.floor(+a||0);return a<1?"":(a===1?"1 figure":a.toLocaleString("en-US")+" figures")+(b?" of "+b:"")+(a===1?" differs":" differ")+" from the file: the app\u2019s own "+(a===1?"stands":"stand")+", in the cells, the totals and the charts.";}
var J=100,br=" \u00b7 ";function x(a){return/^[a-z0-9]{4,12}$/.test(String(a==null?"":a));}
function k(b){var a={};(Array.isArray(b)?b:[]).forEach(function(b){if(b&&x(b.id))a[b.id]=b;});return a;}
function o(a){return e(a).toLowerCase();}
function i(e,d,c){c=c||k(e);var a=c[String(d)],b;if(!a)return null;b=a.tab&&typeof a.tab==="object"?c[String(a.tab.of)]:null;return b&&Array.isArray(b.tabs)&&b.tabs.indexOf(a.id)>=0?b:a;}
function n(c,d,b){b=b||k(c);var a=i(c,d,b);if(!a)return[];if(!Array.isArray(a.tabs))return[{id:String(a.id),name:"",title:String(a.title)}];return a.tabs.filter(function(d,f,e){var c=b[d];return c&&c.tab&&typeof c.tab==="object"&&c.tab.of===a.id&&e.indexOf(d)===f;}).map(function(a){return{id:String(a),name:e(b[a].tab.name),title:String(b[a].title)};});}
function c$(a){var b=k(a),c=[];(Array.isArray(a)?a:[]).forEach(function(d){if(!d||!b[d.id]||i(a,d.id,b)!==d)return;var e=n(a,d.id,b);if(e.length)c.push({id:String(d.id),first:e[0].id,n:e.length,p:d});});return c;}
function cW(a){var b=k(a);return(Array.isArray(a)?a:[]).filter(function(c){return c&&(!b[c.id]||i(a,c.id,b)===c);});}
function a8(d,c,b){var a=i(d,c,b);return a&&typeof a.deck==="string"?a.deck:"";}
function cU(a){var b=k(a);return(Array.isArray(a)?a:[]).filter(function(c){return c&&!a8(a,c.id,b);});}
function cX(a,d,c){var b=i(a,d);return(Array.isArray(a)?a:[]).map(function(d){if(!b||d!==b)return d;var a=Object.assign({},d);if(x(c))a.deck=String(c);else delete a.deck;return a;});}
function ba(a,b,c){a=e(a);b=e(b);return c>1&&b?a+br+b:a;}
function y(a){var b=k(a);return(Array.isArray(a)?a:[]).map(function(c){var d=c&&b[c.id]?i(a,c.id,b):null;if(!d||d===c)return c;var e=ba(d.title,c.tab.name,n(a,d.id,b).length);return e===c.title?c:Object.assign({},c,{title:e});});}
function E(f,g){var d={},c=e(g)||"Sheet",b=c,a=1;(Array.isArray(f)?f:[]).forEach(function(a){d[o(a)]=1;});while(d[b.toLowerCase()]){a++;b=c.slice(0,59-String(a).length)+" "+a;}return b;}
function a9(c,a,d){return{id:String(a.id),title:e(a.name),file:b(a.file,200),when:a.when||d,alone:true,tab:{of:String(c),name:e(a.name)}};}
function c_(f,a,c){var d=(Array.isArray(f)?f:[]).slice();c=(Array.isArray(c)?c:[]).filter(function(a){return a&&x(a.id)&&e(a.name);});if(!a||!x(a.id)||!c.length)return d;d.push({id:String(a.id),title:e(a.title),file:b(a.file,200),when:a.when,alone:true,tabs:c.map(function(a){return String(a.id);})});c.forEach(function(b){d.push(a9(a.id,b,a.when));});return y(d);}
function a6(m,p,c,b){b=b||{};var d=(Array.isArray(m)?m:[]).slice(),f=k(d),a=i(d,p,f),e=a?n(d,a.id,f):[];if(!a||!c||!x(c.id)||f[c.id])return{why:"none"};if(e.length>=J)return{why:"full",said:"A data source holds up to "+J+" tabs."};var name=E(e.map(function(a){return a.name;}),c.name),l=d.indexOf(a);if(!Array.isArray(a.tabs)){if(!x(b.owner)||f[b.owner])return{why:"none"};var h=E([name],b.first||"Sheet 1"),g={id:String(b.owner),title:String(a.title),file:a.file,when:a.when,alone:true,tabs:[a.id]},j=Object.assign({},a,{tab:{of:g.id,name:h}});["seen","aside","back","deck"].forEach(function(b){if(a[b]){g[b]=a[b];delete j[b];}});d.splice(l,1,g,j);a=g;e=[{id:j.id,name:h}];name=E([h],c.name);}else{a=Object.assign({},a,{tabs:e.map(function(a){return a.id;})});d[l]=a;}
var o=b.at>=0&&b.at<=e.length?Math.floor(b.at):e.length;a.tabs=a.tabs.slice();a.tabs.splice(o,0,String(c.id));d.push(Object.assign(a9(a.id,{id:c.id,name:name,file:c.file,when:c.when},a.when),b.keep||{},{id:String(c.id),tab:{of:a.id,name:name}}));return{list:y(d),owner:a.id,name:name};}
function c2(j,h){var a=(Array.isArray(j)?j:[]).slice(),d=k(a),b=d[String(h)],c=b?i(a,h,d):null,g=c?n(a,c.id,d):[];if(!b||c===b||g.length<2)return{why:"last",said:"A data source has at least one tab."};var e=g.map(function(a){return a.id;}),f=e.indexOf(b.id);e.splice(f,1);a[a.indexOf(c)]=Object.assign({},c,{tabs:e});a.splice(a.indexOf(b),1);return{list:y(a),at:f,was:b};}
function cV(b,a,d){var c=a&&a.tab?a6(b,a.tab.of,{id:a.id,name:a.tab.name,file:a.file,when:a.when},{at:d,keep:a}):{why:"none"};return c.list||(Array.isArray(b)?b:[]);}
function c0(h,g,e){var a=(Array.isArray(h)?h:[]).slice(),f=k(a),c=i(a,g,f);if(!c||!Array.isArray(c.tabs))return a;var b=n(a,c.id,f).map(function(a){return a.id;}),d=b.indexOf(String(g));e=Math.max(0,Math.min(b.length-1,Math.floor(+e)||0));if(d<0||d===e)return a;b.splice(d,1);b.splice(e,0,String(g));a[a.indexOf(c)]=Object.assign({},c,{tabs:b});return a;}
function c5(h,g,name){var b=(Array.isArray(h)?h:[]).slice(),d=k(b),a=d[String(g)],c=a?i(b,g,d):null;name=e(name);if(!a||!c||c===a)return{why:"none"};if(!name)return{why:"empty"};var f=n(b,c.id,d).filter(function(b){return b.id!==a.id&&b.name.toLowerCase()===name.toLowerCase();})[0];if(f)return{why:"taken",said:"Another tab is called "+f.name+"."};b[b.indexOf(a)]=Object.assign({},a,{tab:Object.assign({},a.tab,{of:c.id,name:name})});return{list:y(b),name:name};}
function c6(d,f,c){var a=(Array.isArray(d)?d:[]).slice(),b=i(a,f);c=e(c);if(!b||!c)return a;a[a.indexOf(b)]=Object.assign({},b,{title:c});return y(a);}
function cZ(b,d,a,e){var c=n(b,d).map(function(a){return a.id;});a=Array.isArray(a)?a:[];return(Array.isArray(b)?b:[]).map(function(b){if(!b||c.indexOf(b.id)<0||!b.tab)return b;var f=a.indexOf(b.id)>=0;if(f===!!b.tab.gone)return b;var d=Object.assign({},b.tab);if(f)d.gone=String(e);else delete d.gone;return Object.assign({},b,{tab:d});});}
function c7(f,d){var c=d[0].rec,e=0,a=null;d.forEach(function(c){e+=c.rec.rows;var b=ad(c.health);if(b&&(!a||b.found>a.h.found))a={h:b,name:c.name};});return Object.assign({},c,{id:String(f.id),name:b(f.title,80),rows:e,tabs:d.length,health:a?a.h:null,healthAt:a&&a.h.found?a.name:"",tabNames:d.map(function(a){return a.name;}),meta:[c.file||"",an(d.length,"tab","tabs"),aY(e),c.when?"loaded "+c.when:""].filter(function(a){return a;}).join(" \u00b7 ")});}
function an(a,c,b){return a.toLocaleString("en-US")+" "+(a===1?c:b);}
function a7(e,f){var c=[],a=e&&e.pivot,d=Math.max(0,Math.floor(+(e&&e.drawn)||0));if(a&&a.alone)c.push("A summary made from "+(a.inside?(a.from?"the sheet "+b(a.from,120):"a table of this file"):"data outside this file")+(f?": it comes in as the values it shows.":". It comes in as the values it shows."));else if(a&&a.beside)c.push(a.beside===1?"1 summary beside the table is left out.":Math.floor(+a.beside)+" summaries beside the table are left out.");if(d)c.push(d===1?"1 chart on this sheet is not brought in.":d+" charts on this sheet are not brought in.");return c;}
function c1(i,f){var a=f&&f.max>=0?f.max:J,d=0,c=[],g=[];var h=(Array.isArray(i)?i:[]).map(function(f,o){f=f||{};var i=!!f.data,p=!!(f.pivot&&f.pivot.alone),h={at:o,sheet:String(f.sheet==null?"":f.sheet),can:i,on:i&&!f.offered&&d<a,hidden:!!f.hidden,why:i?"":b(f.why,300)||"This sheet could not be read.",name:"",line:"",notes:a7(f)};if(p)h.summary=true;if(!i)return h;if(h.on)d++;var k=e(h.sheet)||"Sheet "+(o+1);h.name=E(c,k);c.push(h.name);if(h.name!==k)g.push("The sheet \u201c"+k+"\u201d comes in as \u201c"+h.name+"\u201d: \u201c"+c.filter(function(a){return a.toLowerCase()===k.toLowerCase();})[0]+"\u201d is the same name but for capitals.");var n=f.hid||{},m=Math.max(0,Math.floor(+n.rows||0)),l=Math.max(0,Math.floor(+n.cols||0)),j=[];if(m)j.push(an(m,"hidden row","hidden rows"));if(l)j.push(an(l,"hidden column","hidden columns"));if(j.length)h.line=j.join(" and ")+(m+l===1?" is":" are")+" read too.";return h;});return{items:h,said:g,max:a,full:"A data source holds up to "+a+" tabs. Leave one out first."};}
function ao(c,d){var a=(c||[]).map(j).filter(Boolean).sort().join("\u0001"),b=(d||[]).map(j).filter(Boolean).sort().join("\u0001");return!!a&&a===b;}
function c3(b,a){b=Array.isArray(b)?b:[];a=Array.isArray(a)?a:[];var d={same:[],asked:[],fresh:[],gone:[]},j={},c={},f=function(b){return!j[b]&&a[b]&&Array.isArray(a[b].heads);};var e=function(a){return String(a.sheet||a.name||"");},g=function(b,a,e){j[a]=c[b.id]=1;d.same.push(e?{id:b.id,at:a,first:true}:{id:b.id,at:a});};b.forEach(function(d){var c=e(d),b;if(!c)return;for(b=0;b<a.length;b++)if(f(b)&&String(a[b].sheet)===c){g(d,b);return;}});b.forEach(function(d){if(c[d.id]||!e(d))return;var h=o(e(d)),j=b.filter(function(a){return!c[a.id]&&o(e(a))===h;}),i=a.map(function(b,a){return a;}).filter(function(b){return f(b)&&o(a[b].sheet)===h;});if(j.length===1&&i.length===1)g(d,i[0]);});b.forEach(function(h){var d=o(String(h.name||""));if(c[h.id]||!d||d===o(e(h))||b.filter(function(a){return!c[a.id]&&o(String(a.name||""))===d;}).length!==1)return;var i=a.map(function(b,a){return a;}).filter(function(b){return f(b)&&o(a[b].sheet)===d;});if(i.length===1)g(h,i[0]);});var h={};b.forEach(function(b,a){h[b.id]=a;});d.same.sort(function(a,b){return h[a.id]-h[b.id];});var i=function(b){return f(b)&&!a[b].pivot;};if(b.length===1&&!d.same.length){var k=a.map(function(b,a){return a;}).filter(i)[0];if(k!=null)g(b[0],k,true);}
b.forEach(function(f){if(c[f.id])return;var e=a.map(function(b,a){return a;}).filter(function(b){return i(b)&&ao(a[b].heads,f.heads);});if(e.length!==1||b.filter(function(b){return!c[b.id]&&ao(a[e[0]].heads,b.heads);}).length!==1)return;d.asked.push({id:f.id,at:e[0]});});d.asked.forEach(function(a){j[a.at]=c[a.id]=1;});a.forEach(function(b,a){if(i(a))d.fresh.push(a);});b.forEach(function(a){if(!c[a.id])d.gone.push(a.id);});return d;}
function c4(d,f,e){var b={};(f||[]).forEach(function(a){b[a.id]=a.name||a.sheet||"";});var c=d.gone.map(function(a){return b[a];}),a=d.fresh.map(function(a){return String(e[a].sheet);});return{gone:c.length?"No longer in the file: "+c.join(", ")+(c.length===1?". It keeps its last rows.":". They keep their last rows."):"",fresh:a.length?"New in this file: the "+(a.length===1?"sheet "+a[0]+". Tick it to add it as a tab.":"sheets "+a.join(", ")+". Tick one to add it as a tab."):"",asked:d.asked.map(function(a){return{id:a.id,at:a.at,said:"The sheet "+e[a.at].sheet+" has the same columns as the tab "+b[a.id]+", which is not in this file. Is it the same, under a new name?"};})};}
function cY(b){var a={};return(Array.isArray(b)?b:[]).map(function(f,g){var e=String(f==null?"":f),d=e.replace(/[\[\]:*?\/\\"']/g," ").replace(/\s+/g," ").trim().slice(0,30).trim()||"Sheet "+(g+1),b=d,c=1;while(a[b.toLowerCase()]){c++;b=d.slice(0,29-String(c).length).trim()+" "+c;}a[b.toLowerCase()]=1;return{name:b,cut:b!==e};});}
var bq={MAX:J,owner:function(b,a){return i(b,a);},list:function(b,a){return n(b,a);},heads:c$,counted:cW,deck:function(b,a){return a8(b,a);},apart:cU,decked:cX,named:ba,titled:y,make:c_,add:a6,out:c2,back:cV,move:c0,rename:c5,retitle:c6,free:E,gone:cZ,tile:c7,offer:c1,beside:a7,plan:c3,planSaid:c4,same:ao,fileNames:cY};a.sources={UNREAD:X,fileDays:aD,rowsAt:aZ,shapeOf:a0,shapeNext:cM,stood:cR,stoodBy:a5,stoodSaid:cT,rowsOld:cK,namesOld:cp,sheets:cP,tongueSaid:da,tongued:ap,filed:B,covers:bO,isRate:cc,perOf:cA,perMade:cz,perLaid:cy,handKind:aF,readAs:cE,ownReaders:aS,unmade:dd,anew:ax,ownKey:h,ranges:aV,stoodFm:cS,fmKeys:C,fmStands:_,asFormula:bA,lost:cl,TYPED:{k:"num",th:0},says:a_,zeroed:bg,saidAt:m,dayAt:Z,dayWords:$,formOf:aa,worn:dg,figWords:L,monthIn:co,firstDay:b$,daysCome:bQ,kept:ce,labelled:v,headAt:D,headLow:b7,headFirst:b6,headRow:b8,headless:b9,offered:aj,keyNow:g,columnOf:bJ,loops:aP,readBy:aW,readsOf:cF,written:z,known:aG,gone:b5,uses:de,elsewhere:bW,needed:cr,deeper:bR,leads:ci,changes:bG,editsKept:bU,formula:b1,origin:cu,columnLine:bI,look:bl,asked:ay,filters:bY,parts:bP,whole:df,pieces:aU,bulk:bD,SHEET_LISTS:u,MAPS:A,PART:t,needs:w,readers:al,rowsOf:R,loaded:aM,brief:bB,briefOf:bC,issuesOf:cd,health:ca,healthOf:ad,sheet:cN,of:ct,acts:bv,line:aI,when:T,KINDS:G,DIVIDED:s,ratio:cD,divided:bS,KIND_SETS:ar,kindRows:cg,kindCounts:cf,route:Q,idOf:ae,record:cG,derive:p,header:j,tidy:e,heads:ac,linkable:cj,columnStart:bK,names:ai,naming:cq,renamed:q,links:aJ,adopt:bw,rekey:aX,tiles:c9,menu:cn,find:bZ,alone:aw,titled:bc,column:bH,cells:Y,copy:bL,copyWays:bN,copyName:bM,state:a3,stateSaid:a4,edits:bT,alike:bx,editsSaid:bV,edited:K,editedSaid:aC,replaceSaid:cI,KEEP_MINE:bj};a.sources.ticked=bb;a.sources.tickOnes=c8;a.sources.sameFormula=cL;a.sources.laidOver=ch;a.sources.fillsKept=bX;a.sources.refilled=cH;a.sources.formulas=ab;a.sources.formulasOther=aE;a.sources.formulasAll=b2;a.sources.formulasSaid=b3;a.sources.macros=cm;a.sources.formulasWhy=b4;a.sources.calledNext=bF;a.sources.namesNow=O;a.sources.calledBy=bE;a.sources.follows=b_;a.sources.followsSaid=b0;a.sources.tabs=bq;a.sources.apartRows=bz;a.sources.pastNext=cx;a.sources.pastFits=cw;a.sources.twins=db;a.sources.twinsSaid=dc;a.sources.anewHolds=by;a.sources.piled=cB;a.sources.piledSaid=cC;a.sources.PILED=bn;a.sources.PILED_ADD=bo;a.sources.PILED_DOWN=bp;})();
